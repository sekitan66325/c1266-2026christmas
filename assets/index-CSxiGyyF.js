(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const oc="174",Rs={ROTATE:0,DOLLY:1,PAN:2},Es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zd=0,Dc=1,Jd=2,xu=1,$d=2,ni=3,hi=0,Xe=1,Ze=2,Ci=0,Cs=1,Ic=2,Nc=3,Uc=4,Qd=5,Gi=100,tf=101,ef=102,nf=103,sf=104,rf=200,of=201,af=202,lf=203,al=204,ll=205,cf=206,hf=207,uf=208,df=209,ff=210,pf=211,mf=212,gf=213,_f=214,cl=0,hl=1,ul=2,Us=3,dl=4,fl=5,pl=6,ml=7,yu=0,vf=1,Mf=2,Li=0,xf=1,yf=2,Sf=3,Su=4,bf=5,Tf=6,Ef=7,Oc="attached",Af="detached",bu=300,Os=301,Fs=302,gl=303,_l=304,ia=306,Xi=1e3,Ai=1001,Xo=1002,an=1003,Tu=1004,dr=1005,mn=1006,No=1007,oi=1008,ui=1009,Eu=1010,Au=1011,Tr=1012,ac=1013,qi=1014,Cn=1015,Nr=1016,lc=1017,cc=1018,Bs=1020,wu=35902,Ru=1021,Cu=1022,yn=1023,Lu=1024,Pu=1025,Ls=1026,ks=1027,hc=1028,uc=1029,Du=1030,dc=1031,fc=1033,Uo=33776,Oo=33777,Fo=33778,Bo=33779,vl=35840,Ml=35841,xl=35842,yl=35843,Sl=36196,bl=37492,Tl=37496,El=37808,Al=37809,wl=37810,Rl=37811,Cl=37812,Ll=37813,Pl=37814,Dl=37815,Il=37816,Nl=37817,Ul=37818,Ol=37819,Fl=37820,Bl=37821,ko=36492,kl=36494,zl=36495,Iu=36283,Hl=36284,Gl=36285,Vl=36286,Er=2300,Ar=2301,da=2302,Fc=2400,Bc=2401,kc=2402,wf=2500,Rf=0,Nu=1,Wl=2,Cf=3200,Lf=3201,Uu=0,Pf=1,Ti="",be="srgb",$e="srgb-linear",qo="linear",ge="srgb",is=7680,zc=519,Df=512,If=513,Nf=514,Ou=515,Uf=516,Of=517,Ff=518,Bf=519,Xl=35044,Hc="300 es",ai=2e3,Yo=2001;class Qi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gc=1234567;const pr=Math.PI/180,zs=180/Math.PI;function Sn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[s&255]+je[s>>8&255]+je[s>>16&255]+je[s>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function ee(s,t,e){return Math.max(t,Math.min(e,s))}function pc(s,t){return(s%t+t)%t}function kf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function zf(s,t,e){return s!==t?(e-s)/(t-s):0}function mr(s,t,e){return(1-e)*s+e*t}function Hf(s,t,e,n){return mr(s,t,1-Math.exp(-e*n))}function Gf(s,t=1){return t-Math.abs(pc(s,t*2)-t)}function Vf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Wf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Xf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function qf(s,t){return s+Math.random()*(t-s)}function Yf(s){return s*(.5-Math.random())}function jf(s){s!==void 0&&(Gc=s);let t=Gc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kf(s){return s*pr}function Zf(s){return s*zs}function Jf(s){return(s&s-1)===0&&s!==0}function $f(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Qf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function tp(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Rn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function pe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Fu={DEG2RAD:pr,RAD2DEG:zs,generateUUID:Sn,clamp:ee,euclideanModulo:pc,mapLinear:kf,inverseLerp:zf,lerp:mr,damp:Hf,pingpong:Gf,smoothstep:Vf,smootherstep:Wf,randInt:Xf,randFloat:qf,randFloatSpread:Yf,seededRandom:jf,degToRad:Kf,radToDeg:Zf,isPowerOfTwo:Jf,ceilPowerOfTwo:$f,floorPowerOfTwo:Qf,setQuaternionFromProperEuler:tp,normalize:pe,denormalize:Rn};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class te{constructor(t,e,n,i,r,o,a,l,c){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],y=i[1],x=i[4],M=i[7],L=i[2],b=i[5],A=i[8];return r[0]=o*_+a*y+l*L,r[3]=o*m+a*x+l*b,r[6]=o*p+a*M+l*A,r[1]=c*_+h*y+u*L,r[4]=c*m+h*x+u*b,r[7]=c*p+h*M+u*A,r[2]=d*_+f*y+g*L,r[5]=d*m+f*x+g*b,r[8]=d*p+f*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fa.makeScale(t,e)),this}rotate(t){return this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const fa=new te;function Bu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ep(){const s=wr("canvas");return s.style.display="block",s}const Vc={};function zi(s){s in Vc||(Vc[s]=!0,console.warn(s))}function np(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ip(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function sp(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Wc=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rp(){const s={enabled:!0,workingColorSpace:$e,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(i.r=ci(i.r),i.g=ci(i.g),i.b=ci(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(i.r=Ps(i.r),i.g=Ps(i.g),i.b=Ps(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ti?qo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[$e]:{primaries:t,whitePoint:n,transfer:qo,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:be}}}),s}const ae=rp();function ci(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ps(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ss;class op{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ss===void 0&&(ss=wr("canvas")),ss.width=t.width,ss.height=t.height;const n=ss.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ss}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=wr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ap=0;class mc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Sn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(pa(i[o].image)):r.push(pa(i[o]))}else r=pa(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function pa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?op.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lp=0;class Ue extends Qi{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=Ai,i=Ai,r=mn,o=oi,a=yn,l=ui,c=Ue.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Sn(),this.name="",this.source=new mc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=bu;Ue.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,i=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(f+1)/2,L=(p+1)/2,b=(h+d)/4,A=(u+_)/4,N=(g+m)/4;return x>M&&x>L?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=b/n,r=A/n):M>L?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=N/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=A/r,i=N/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cp extends Qi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ue(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new mc(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends cp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ku extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hp extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const L=Math.sqrt(x),b=Math.atan2(L,p*y);m=Math.sin(m*b)/L,a=Math.sin(a*b)/L}const M=a*y;if(l=l*m+d*M,c=c*m+f*M,h=h*m+g*M,u=u*m+_*M,m===1-a){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ma.copy(this).projectOnVector(t),this.sub(ma)}reflect(t){return this.sub(ma.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ma=new D,qc=new bn;class Je{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qr.copy(n.boundingBox)),qr.applyMatrix4(t.matrixWorld),this.union(qr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qs),Yr.subVectors(this.max,Qs),rs.subVectors(t.a,Qs),os.subVectors(t.b,Qs),as.subVectors(t.c,Qs),mi.subVectors(os,rs),gi.subVectors(as,os),Di.subVectors(rs,as);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Di.z,Di.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Di.z,0,-Di.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Di.y,Di.x,0];return!ga(e,rs,os,as,Yr)||(e=[1,0,0,0,1,0,0,0,1],!ga(e,rs,os,as,Yr))?!1:(jr.crossVectors(mi,gi),e=[jr.x,jr.y,jr.z],ga(e,rs,os,as,Yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Zn=[new D,new D,new D,new D,new D,new D,new D,new D],En=new D,qr=new Je,rs=new D,os=new D,as=new D,mi=new D,gi=new D,Di=new D,Qs=new D,Yr=new D,jr=new D,Ii=new D;function ga(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ii.fromArray(s,r);const a=i.x*Math.abs(Ii.x)+i.y*Math.abs(Ii.y)+i.z*Math.abs(Ii.z),l=t.dot(Ii),c=e.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const up=new Je,tr=new D,_a=new D;class Hn{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):up.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);const e=tr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(tr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(_a)),this.expandByPoint(tr.copy(t.center).sub(_a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Jn=new D,va=new D,Kr=new D,_i=new D,Ma=new D,Zr=new D,xa=new D;class Ur{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){va.copy(t).add(e).multiplyScalar(.5),Kr.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(va);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Kr),a=_i.dot(this.direction),l=-_i.dot(Kr),c=_i.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(va).addScaledVector(Kr,d),f}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);const n=Jn.dot(this.direction),i=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,i,r){Ma.subVectors(e,t),Zr.subVectors(n,t),xa.crossVectors(Ma,Zr);let o=this.direction.dot(xa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,t);const l=a*this.direction.dot(Zr.crossVectors(_i,Zr));if(l<0)return null;const c=a*this.direction.dot(Ma.cross(_i));if(c<0||l+c>o)return null;const h=-a*_i.dot(xa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qt{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,g,_,m){qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,g,_,m)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),o=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dp,t,fp)}lookAt(t,e,n){const i=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),vi.crossVectors(n,un),vi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),vi.crossVectors(n,un)),vi.normalize(),Jr.crossVectors(un,vi),i[0]=vi.x,i[4]=Jr.x,i[8]=un.x,i[1]=vi.y,i[5]=Jr.y,i[9]=un.y,i[2]=vi.z,i[6]=Jr.z,i[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],x=n[7],M=n[11],L=n[15],b=i[0],A=i[4],N=i[8],E=i[12],v=i[1],R=i[5],P=i[9],O=i[13],B=i[2],z=i[6],U=i[10],Y=i[14],F=i[3],K=i[7],Z=i[11],st=i[15];return r[0]=o*b+a*v+l*B+c*F,r[4]=o*A+a*R+l*z+c*K,r[8]=o*N+a*P+l*U+c*Z,r[12]=o*E+a*O+l*Y+c*st,r[1]=h*b+u*v+d*B+f*F,r[5]=h*A+u*R+d*z+f*K,r[9]=h*N+u*P+d*U+f*Z,r[13]=h*E+u*O+d*Y+f*st,r[2]=g*b+_*v+m*B+p*F,r[6]=g*A+_*R+m*z+p*K,r[10]=g*N+_*P+m*U+p*Z,r[14]=g*E+_*O+m*Y+p*st,r[3]=y*b+x*v+M*B+L*F,r[7]=y*A+x*R+M*z+L*K,r[11]=y*N+x*P+M*U+L*Z,r[15]=y*E+x*O+M*Y+L*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+_*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,x=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,M=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,L=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,b=e*y+n*x+i*M+r*L;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return t[0]=y*A,t[1]=(_*d*r-u*m*r-_*i*f+n*m*f+u*i*p-n*d*p)*A,t[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*p+n*l*p)*A,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*A,t[4]=x*A,t[5]=(h*m*r-g*d*r+g*i*f-e*m*f-h*i*p+e*d*p)*A,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*p-e*l*p)*A,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*f+e*l*f)*A,t[8]=M*A,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*A,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*A,t[12]=L*A,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*A,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*m-e*a*m)*A,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,y=l*c,x=l*h,M=l*u,L=n.x,b=n.y,A=n.z;return i[0]=(1-(_+p))*L,i[1]=(f+M)*L,i[2]=(g-x)*L,i[3]=0,i[4]=(f-M)*b,i[5]=(1-(d+p))*b,i[6]=(m+y)*b,i[7]=0,i[8]=(g+x)*A,i[9]=(m-y)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ls.set(i[0],i[1],i[2]).length();const o=ls.set(i[4],i[5],i[6]).length(),a=ls.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],An.copy(this);const c=1/r,h=1/o,u=1/a;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,e.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ai){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(a===ai)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Yo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ai){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*c,f=(n+i)*h;let g,_;if(a===ai)g=(o+r)*u,_=-2*u;else if(a===Yo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ls=new D,An=new qt,dp=new D(0,0,0),fp=new D(1,1,1),vi=new D,Jr=new D,un=new D,Yc=new qt,jc=new bn;class Bn{constructor(t=0,e=0,n=0,i=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jc.setFromEuler(this),this.setFromQuaternion(jc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class zu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pp=0;const Kc=new D,cs=new bn,$n=new qt,$r=new D,er=new D,mp=new D,gp=new bn,Zc=new D(1,0,0),Jc=new D(0,1,0),$c=new D(0,0,1),Qc={type:"added"},_p={type:"removed"},hs={type:"childadded",child:null},ya={type:"childremoved",child:null};class ve extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new D,e=new Bn,n=new bn,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qt},normalMatrix:{value:new te}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(Zc,t)}rotateY(t){return this.rotateOnAxis(Jc,t)}rotateZ(t){return this.rotateOnAxis($c,t)}translateOnAxis(t,e){return Kc.copy(t).applyQuaternion(this.quaternion),this.position.add(Kc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zc,t)}translateY(t){return this.translateOnAxis(Jc,t)}translateZ(t){return this.translateOnAxis($c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$r.copy(t):$r.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(er,$r,this.up):$n.lookAt($r,er,this.up),this.quaternion.setFromRotationMatrix($n),i&&($n.extractRotation(i.matrixWorld),cs.setFromRotationMatrix($n),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qc),hs.child=t,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_p),ya.child=t,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qc),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ve.DEFAULT_UP=new D(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new D,Qn=new D,Sa=new D,ti=new D,us=new D,ds=new D,th=new D,ba=new D,Ta=new D,Ea=new D,Aa=new de,wa=new de,Ra=new de;class xn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),wn.subVectors(t,e),i.cross(wn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){wn.subVectors(i,e),Qn.subVectors(n,e),Sa.subVectors(t,e);const o=wn.dot(wn),a=wn.dot(Qn),l=wn.dot(Sa),c=Qn.dot(Qn),h=Qn.dot(Sa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(o,ti.y),l.addScaledVector(a,ti.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Aa.setScalar(0),wa.setScalar(0),Ra.setScalar(0),Aa.fromBufferAttribute(t,e),wa.fromBufferAttribute(t,n),Ra.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Aa,r.x),o.addScaledVector(wa,r.y),o.addScaledVector(Ra,r.z),o}static isFrontFacing(t,e,n,i){return wn.subVectors(n,e),Qn.subVectors(t,e),wn.cross(Qn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),wn.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return xn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;us.subVectors(i,n),ds.subVectors(r,n),ba.subVectors(t,n);const l=us.dot(ba),c=ds.dot(ba);if(l<=0&&c<=0)return e.copy(n);Ta.subVectors(t,i);const h=us.dot(Ta),u=ds.dot(Ta);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(us,o);Ea.subVectors(t,r);const f=us.dot(Ea),g=ds.dot(Ea);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ds,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return th.subVectors(r,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(th,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(us,o).addScaledVector(ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function Ca(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=pc(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ca(o,r,t+1/3),this.g=Ca(o,r,t),this.b=Ca(o,r,t-1/3)}return ae.toWorkingColorSpace(this,i),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){const n=Hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return ae.fromWorkingColorSpace(Ke.copy(this),t),Math.round(ee(Ke.r*255,0,255))*65536+Math.round(ee(Ke.g*255,0,255))*256+Math.round(ee(Ke.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Ke.copy(this),e);const n=Ke.r,i=Ke.g,r=Ke.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=be){ae.fromWorkingColorSpace(Ke.copy(this),t);const e=Ke.r,n=Ke.g,i=Ke.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(Qr);const n=mr(Mi.h,Qr.h,e),i=mr(Mi.s,Qr.s,e),r=mr(Mi.l,Qr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ke=new zt;zt.NAMES=Hu;let vp=0;class Ln extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Sn(),this.name="",this.type="Material",this.blending=Cs,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=ll,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==al&&(n.blendSrc=this.blendSrc),this.blendDst!==ll&&(n.blendDst=this.blendDst),this.blendEquation!==Gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Wi extends Ln{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new D,to=new gt;let Mp=0;class Ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xl,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)to.fromBufferAttribute(this,e),to.applyMatrix3(t),this.setXY(e,to.x,to.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xl&&(t.usage=this.usage),t}}class Gu extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Vu extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let xp=0;const vn=new qt,La=new ve,fs=new D,dn=new Je,nr=new Je,Be=new D;class Re extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bu(t)?Vu:Gu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return La.lookAt(t),La.updateMatrix(),this.applyMatrix4(La.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Je);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(dn.min,nr.min),dn.expandByPoint(Be),Be.addVectors(dn.max,nr.max),dn.expandByPoint(Be)):(dn.expandByPoint(nr.min),dn.expandByPoint(nr.max))}dn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Be.fromBufferAttribute(a,c),l&&(fs.fromBufferAttribute(t,c),Be.add(fs)),i=Math.max(i,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new D,l[N]=new D;const c=new D,h=new D,u=new D,d=new gt,f=new gt,g=new gt,_=new D,m=new D;function p(N,E,v){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[N].add(_),a[E].add(_),a[v].add(_),l[N].add(m),l[E].add(m),l[v].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let N=0,E=y.length;N<E;++N){const v=y[N],R=v.start,P=v.count;for(let O=R,B=R+P;O<B;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const x=new D,M=new D,L=new D,b=new D;function A(N){L.fromBufferAttribute(i,N),b.copy(L);const E=a[N];x.copy(E),x.sub(L.multiplyScalar(L.dot(E))).normalize(),M.crossVectors(b,E);const R=M.dot(l[N])<0?-1:1;o.setXYZW(N,x.x,x.y,x.z,R)}for(let N=0,E=y.length;N<E;++N){const v=y[N],R=v.start,P=v.count;for(let O=R,B=R+P;O<B;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const eh=new qt,Ni=new Ur,eo=new Hn,nh=new D,no=new D,io=new D,so=new D,Pa=new D,ro=new D,ih=new D,oo=new D;class Ct extends ve{constructor(t=new Re,e=new Wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Pa.fromBufferAttribute(u,t),o?ro.addScaledVector(Pa,h):ro.addScaledVector(Pa.sub(e),h))}e.add(ro)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(eo.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(eo,nh)===null||Ni.origin.distanceToSquared(nh)>(t.far-t.near)**2))&&(eh.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(eh),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,L=x;M<L;M+=3){const b=a.getX(M),A=a.getX(M+1),N=a.getX(M+2);i=ao(this,p,t,n,c,h,u,b,A,N),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=a.getX(m),x=a.getX(m+1),M=a.getX(m+2);i=ao(this,o,t,n,c,h,u,y,x,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,L=x;M<L;M+=3){const b=M,A=M+1,N=M+2;i=ao(this,p,t,n,c,h,u,b,A,N),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=m,x=m+1,M=m+2;i=ao(this,o,t,n,c,h,u,y,x,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function yp(s,t,e,n,i,r,o,a){let l;if(t.side===Xe?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===hi,a),l===null)return null;oo.copy(a),oo.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(oo);return c<e.near||c>e.far?null:{distance:c,point:oo.clone(),object:s}}function ao(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,no),s.getVertexPosition(l,io),s.getVertexPosition(c,so);const h=yp(s,t,e,n,no,io,so,ih);if(h){const u=new D;xn.getBarycoord(ih,no,io,so,u),i&&(h.uv=xn.getInterpolatedAttribute(i,a,l,c,u,new gt)),r&&(h.uv1=xn.getInterpolatedAttribute(r,a,l,c,u,new gt)),o&&(h.normal=xn.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new D,materialIndex:0};xn.getNormal(no,io,so,d.normal),h.face=d,h.barycoord=u}return h}class Bt extends Re{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function g(_,m,p,y,x,M,L,b,A,N,E){const v=M/A,R=L/N,P=M/2,O=L/2,B=b/2,z=A+1,U=N+1;let Y=0,F=0;const K=new D;for(let Z=0;Z<U;Z++){const st=Z*R-O;for(let dt=0;dt<z;dt++){const ft=dt*v-P;K[_]=ft*y,K[m]=st*x,K[p]=B,c.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[p]=b>0?1:-1,h.push(K.x,K.y,K.z),u.push(dt/A),u.push(1-Z/N),Y+=1}}for(let Z=0;Z<N;Z++)for(let st=0;st<A;st++){const dt=d+st+z*Z,ft=d+st+z*(Z+1),I=d+(st+1)+z*(Z+1),V=d+(st+1)+z*Z;l.push(dt,ft,V),l.push(ft,I,V),F+=6}a.addGroup(f,F,E),f+=F,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Hs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function rn(s){const t={};for(let e=0;e<s.length;e++){const n=Hs(s[e]);for(const i in n)t[i]=n[i]}return t}function Sp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Wu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const bp={clone:Hs,merge:rn};var Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends Ln{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=Sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Xu extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new D,sh=new gt,rh=new gt;class on extends Xu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,sh,rh),e.subVectors(rh,sh)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(pr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ps=-90,ms=1;class Ap extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new on(ps,ms,t,e);i.layers=this.layers,this.add(i);const r=new on(ps,ms,t,e);r.layers=this.layers,this.add(r);const o=new on(ps,ms,t,e);o.layers=this.layers,this.add(o);const a=new on(ps,ms,t,e);a.layers=this.layers,this.add(a);const l=new on(ps,ms,t,e);l.layers=this.layers,this.add(l);const c=new on(ps,ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class qu extends Ue{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Os,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wp extends Yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new qu(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bt(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Ci});r.uniforms.tEquirect.value=e;const o=new Ct(i,r),a=e.minFilter;return e.minFilter===oi&&(e.minFilter=mn),new Ap(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class Ne extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rp={type:"move"};class Da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class gr{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new gr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class oh extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Yu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=Sn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const en=new D;class Rr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Rn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Rr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ju extends Ln{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let gs;const ir=new D,_s=new D,vs=new D,Ms=new gt,sr=new gt,Ku=new qt,lo=new D,rr=new D,co=new D,ah=new gt,Ia=new gt,lh=new gt;class Cp extends ve{constructor(t=new ju){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yu(e,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new Rr(n,3,0,!1)),gs.setAttribute("uv",new Rr(n,2,3,!1))}this.geometry=gs,this.material=t,this.center=new gt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_s.setFromMatrixScale(this.matrixWorld),Ku.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_s.multiplyScalar(-vs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;ho(lo.set(-.5,-.5,0),vs,o,_s,i,r),ho(rr.set(.5,-.5,0),vs,o,_s,i,r),ho(co.set(.5,.5,0),vs,o,_s,i,r),ah.set(0,0),Ia.set(1,0),lh.set(1,1);let a=t.ray.intersectTriangle(lo,rr,co,!1,ir);if(a===null&&(ho(rr.set(-.5,.5,0),vs,o,_s,i,r),Ia.set(0,1),a=t.ray.intersectTriangle(lo,co,rr,!1,ir),a===null))return;const l=t.ray.origin.distanceTo(ir);l<t.near||l>t.far||e.push({distance:l,point:ir.clone(),uv:xn.getInterpolation(ir,lo,rr,co,ah,Ia,lh,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ho(s,t,e,n,i,r){Ms.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(sr.x=r*Ms.x-i*Ms.y,sr.y=i*Ms.x+r*Ms.y):sr.copy(Ms),s.copy(t),s.x+=sr.x,s.y+=sr.y,s.applyMatrix4(Ku)}const ch=new D,hh=new de,uh=new de,Lp=new D,dh=new qt,uo=new D,Na=new Hn,fh=new qt,Ua=new Ur;class Pp extends Ct{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Oc,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Je),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,uo),this.boundingBox.expandByPoint(uo)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,uo),this.boundingSphere.expandByPoint(uo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(i),t.ray.intersectsSphere(Na)!==!1&&(fh.copy(i).invert(),Ua.copy(t.ray).applyMatrix4(fh),!(this.boundingBox!==null&&Ua.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ua)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new de,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Oc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Af?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;hh.fromBufferAttribute(i.attributes.skinIndex,t),uh.fromBufferAttribute(i.attributes.skinWeight,t),ch.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=uh.getComponent(r);if(o!==0){const a=hh.getComponent(r);dh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Lp.copy(ch).applyMatrix4(dh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Zu extends ve{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ju extends Ue{constructor(t=null,e=1,n=1,i,r,o,a,l,c=an,h=an,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ph=new qt,Dp=new qt;class gc{constructor(t=[],e=[]){this.uuid=Sn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:Dp;ph.multiplyMatrices(a,e[r]),ph.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new gc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Ju(e,t,t,yn,Cn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Zu),this.bones.push(o),this.boneInverses.push(new qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class ql extends Ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xs=new qt,mh=new qt,fo=[],gh=new Je,Ip=new qt,or=new Ct,ar=new Hn;class _r extends Ct{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ql(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ip)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Je),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),gh.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(gh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),ar.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),t.ray.intersectsSphere(ar)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,xs),mh.multiplyMatrices(n,xs),or.matrixWorld=mh,or.raycast(t,fo);for(let o=0,a=fo.length;o<a;o++){const l=fo[o];l.instanceId=r,l.object=this,e.push(l)}fo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ql(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ju(new Float32Array(i*this.count),i,this.count,hc,Cn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Oa=new D,Np=new D,Up=new te;class bi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Oa.subVectors(n,e).cross(Np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Oa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Up.getNormalMatrix(t),i=this.coplanarPoint(Oa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ui=new Hn,po=new D;class _c{constructor(t=new bi,e=new bi,n=new bi,i=new bi,r=new bi,o=new bi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],y=i[13],x=i[14],M=i[15];if(n[0].setComponents(l-r,d-c,m-f,M-p).normalize(),n[1].setComponents(l+r,d+c,m+f,M+p).normalize(),n[2].setComponents(l+o,d+h,m+g,M+y).normalize(),n[3].setComponents(l-o,d-h,m-g,M-y).normalize(),n[4].setComponents(l-a,d-u,m-_,M-x).normalize(),e===ai)n[5].setComponents(l+a,d+u,m+_,M+x).normalize();else if(e===Yo)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(po.x=i.normal.x>0?t.max.x:t.min.x,po.y=i.normal.y>0?t.max.y:t.min.y,po.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(po)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $u extends Ln{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const jo=new D,Ko=new D,_h=new qt,lr=new Ur,mo=new Hn,Fa=new D,vh=new D;class vc extends ve{constructor(t=new Re,e=new $u){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)jo.fromBufferAttribute(e,i-1),Ko.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=jo.distanceTo(Ko);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(i),mo.radius+=r,t.ray.intersectsSphere(mo)===!1)return;_h.copy(i).invert(),lr.copy(t.ray).applyMatrix4(_h);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),y=h.getX(_+1),x=go(this,t,lr,l,p,y,_);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=go(this,t,lr,l,_,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=go(this,t,lr,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=go(this,t,lr,l,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function go(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(jo.fromBufferAttribute(a,i),Ko.fromBufferAttribute(a,r),e.distanceSqToSegment(jo,Ko,Fa,vh)>n)return;Fa.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Fa);if(!(c<t.near||c>t.far))return{distance:c,point:vh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Mh=new D,xh=new D;class Op extends vc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Mh.fromBufferAttribute(e,i),xh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Mh.distanceTo(xh);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fp extends vc{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Qu extends Ln{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const yh=new qt,Yl=new Ur,_o=new Hn,vo=new D;class Bp extends ve{constructor(t=new Re,e=new Qu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(i),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;yh.copy(i).invert(),Yl.copy(t.ray).applyMatrix4(yh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);vo.fromBufferAttribute(u,m),Sh(vo,m,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)vo.fromBufferAttribute(u,g),Sh(vo,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Sh(s,t,e,n,i,r,o){const a=Yl.distanceSqToPoint(s);if(a<e){const l=new D;Yl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class td extends Ue{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ed extends Ue{constructor(t,e,n,i,r,o,a,l,c,h=Ls){if(h!==Ls&&h!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ls&&(n=qi),n===void 0&&h===ks&&(n=Bs),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Gn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new gt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,i=[],r=[],o=[],a=new D,l=new qt;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ee(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ee(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Mc extends Gn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class kp extends Mc{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function xc(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Mo=new D,Ba=new xc,ka=new xc,za=new xc;class zp extends Gn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Mo.subVectors(i[0],i[1]).add(i[0]),c=Mo);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Mo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Mo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ba.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),ka.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),za.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Ba.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ka.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),za.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ba.calc(l),ka.calc(l),za.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function bh(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Hp(s,t){const e=1-s;return e*e*t}function Gp(s,t){return 2*(1-s)*s*t}function Vp(s,t){return s*s*t}function vr(s,t,e,n){return Hp(s,t)+Gp(s,e)+Vp(s,n)}function Wp(s,t){const e=1-s;return e*e*e*t}function Xp(s,t){const e=1-s;return 3*e*e*s*t}function qp(s,t){return 3*(1-s)*s*s*t}function Yp(s,t){return s*s*s*t}function Mr(s,t,e,n,i){return Wp(s,t)+Xp(s,e)+qp(s,n)+Yp(s,i)}class nd extends Gn{constructor(t=new gt,e=new gt,n=new gt,i=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new gt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mr(t,i.x,r.x,o.x,a.x),Mr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class jp extends Gn{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mr(t,i.x,r.x,o.x,a.x),Mr(t,i.y,r.y,o.y,a.y),Mr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class id extends Gn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kp extends Gn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sd extends Gn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(vr(t,i.x,r.x,o.x),vr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zp extends Gn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(vr(t,i.x,r.x,o.x),vr(t,i.y,r.y,o.y),vr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rd extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(bh(a,l.x,c.x,h.x,u.x),bh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new gt().fromArray(i))}return this}}var jl=Object.freeze({__proto__:null,ArcCurve:kp,CatmullRomCurve3:zp,CubicBezierCurve:nd,CubicBezierCurve3:jp,EllipseCurve:Mc,LineCurve:id,LineCurve3:Kp,QuadraticBezierCurve:sd,QuadraticBezierCurve3:Zp,SplineCurve:rd});class Jp extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new jl[i.type]().fromJSON(i))}return this}}class Kl extends Jp{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new id(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new sd(this.currentPoint.clone(),new gt(t,e),new gt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new nd(this.currentPoint.clone(),new gt(t,e),new gt(n,i),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new rd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new Mc(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Or extends Re{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new D,h=new gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Or(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ae extends Re{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function y(){const M=new D,L=new D;let b=0;const A=(e-t)/n;for(let N=0;N<=r;N++){const E=[],v=N/r,R=v*(e-t)+t;for(let P=0;P<=i;P++){const O=P/i,B=O*l+a,z=Math.sin(B),U=Math.cos(B);L.x=R*z,L.y=-v*n+m,L.z=R*U,u.push(L.x,L.y,L.z),M.set(z,A,U).normalize(),d.push(M.x,M.y,M.z),f.push(O,1-v),E.push(g++)}_.push(E)}for(let N=0;N<i;N++)for(let E=0;E<r;E++){const v=_[E][N],R=_[E+1][N],P=_[E+1][N+1],O=_[E][N+1];(t>0||E!==0)&&(h.push(v,R,O),b+=3),(e>0||E!==r-1)&&(h.push(R,P,O),b+=3)}c.addGroup(p,b,0),p+=b}function x(M){const L=g,b=new gt,A=new D;let N=0;const E=M===!0?t:e,v=M===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;const R=g;for(let P=0;P<=i;P++){const B=P/i*l+a,z=Math.cos(B),U=Math.sin(B);A.x=E*U,A.y=m*v,A.z=E*z,u.push(A.x,A.y,A.z),d.push(0,v,0),b.x=z*.5+.5,b.y=U*.5*v+.5,f.push(b.x,b.y),g++}for(let P=0;P<i;P++){const O=L+P,B=R+P;M===!0?h.push(B,B+1,O):h.push(B+1,B,O),N+=3}c.addGroup(p,N,M===!0?1:2),p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yc extends Re{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new D,M=new D,L=new D;for(let b=0;b<e.length;b+=3)f(e[b+0],x),f(e[b+1],M),f(e[b+2],L),l(x,M,L,y)}function l(y,x,M,L){const b=L+1,A=[];for(let N=0;N<=b;N++){A[N]=[];const E=y.clone().lerp(M,N/b),v=x.clone().lerp(M,N/b),R=b-N;for(let P=0;P<=R;P++)P===0&&N===b?A[N][P]=E:A[N][P]=E.clone().lerp(v,P/R)}for(let N=0;N<b;N++)for(let E=0;E<2*(b-N)-1;E++){const v=Math.floor(E/2);E%2===0?(d(A[N][v+1]),d(A[N+1][v]),d(A[N][v])):(d(A[N][v+1]),d(A[N+1][v+1]),d(A[N+1][v]))}}function c(y){const x=new D;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(y),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){const y=new D;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const M=m(y)/2/Math.PI+.5,L=p(y)/Math.PI+.5;o.push(M,1-L)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const x=o[y+0],M=o[y+2],L=o[y+4],b=Math.max(x,M,L),A=Math.min(x,M,L);b>.9&&A<.1&&(x<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),L<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,x){const M=y*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function g(){const y=new D,x=new D,M=new D,L=new D,b=new gt,A=new gt,N=new gt;for(let E=0,v=0;E<r.length;E+=9,v+=6){y.set(r[E+0],r[E+1],r[E+2]),x.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),b.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),N.set(o[v+4],o[v+5]),L.copy(y).add(x).add(M).divideScalar(3);const R=m(L);_(b,v+0,y,R),_(A,v+2,x,R),_(N,v+4,M,R)}}function _(y,x,M,L){L<0&&y.x===1&&(o[x]=y.x-1),M.x===0&&M.z===0&&(o[x]=L/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yc(t.vertices,t.indices,t.radius,t.details)}}class xr extends Kl{constructor(t){super(t),this.uuid=Sn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Kl().fromJSON(i))}return this}}class $p{static triangulate(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let o=od(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let l,c,h,u,d,f,g;if(i&&(o=im(t,e,o,n)),t.length>80*n){l=h=t[0],c=u=t[1];for(let _=n;_<r;_+=n)d=t[_],f=t[_+1],d<l&&(l=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return Cr(o,a,n,l,c,g,0),a}}function od(s,t,e,n,i){let r,o;if(i===pm(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Th(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Th(r,s[r],s[r+1],o);return o&&sa(o,o.next)&&(Pr(o),o=o.next),o}function ji(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(sa(e,e.next)||Te(e.prev,e,e.next)===0)){if(Pr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Cr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&lm(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?tm(s,n,i,r):Qp(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Pr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=em(ji(s),t,e),Cr(s,t,e,n,i,r,2)):o===2&&nm(s,t,e,n,i,r):Cr(ji(s),t,e,n,i,r,1);break}}}function Qp(s){const t=s.prev,e=s,n=s.next;if(Te(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&As(i,a,r,l,o,c,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tm(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Te(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Zl(f,g,t,e,n),y=Zl(_,m,t,e,n);let x=s.prevZ,M=s.nextZ;for(;x&&x.z>=p&&M&&M.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&As(a,h,l,u,c,d,x.x,x.y)&&Te(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&As(a,h,l,u,c,d,M.x,M.y)&&Te(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&As(a,h,l,u,c,d,x.x,x.y)&&Te(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&As(a,h,l,u,c,d,M.x,M.y)&&Te(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function em(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!sa(i,r)&&ad(i,n,n.next,r)&&Lr(i,r)&&Lr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Pr(n),Pr(n.next),n=s=r),n=n.next}while(n!==s);return ji(n)}function nm(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&um(o,a)){let l=ld(o,a);o=ji(o,o.next),l=ji(l,l.next),Cr(o,t,e,n,i,r,0),Cr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function im(s,t,e,n){const i=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=od(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(hm(c));for(i.sort(sm),r=0;r<i.length;r++)e=rm(i[r],e);return e}function sm(s,t){return s.x-t.x}function rm(s,t){const e=om(s,t);if(!e)return t;const n=ld(e,s);return ji(n,n.next),ji(e,e.next)}function om(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&As(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Lr(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&am(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function am(s,t){return Te(s.prev,s,t.prev)<0&&Te(t.next,s,s.next)<0}function lm(s,t,e,n){let i=s;do i.z===0&&(i.z=Zl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,cm(i)}function cm(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function Zl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function hm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function As(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function um(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!dm(s,t)&&(Lr(s,t)&&Lr(t,s)&&fm(s,t)&&(Te(s.prev,s,t.prev)||Te(s,t.prev,t))||sa(s,t)&&Te(s.prev,s,s.next)>0&&Te(t.prev,t,t.next)>0)}function Te(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function sa(s,t){return s.x===t.x&&s.y===t.y}function ad(s,t,e,n){const i=yo(Te(s,t,e)),r=yo(Te(s,t,n)),o=yo(Te(e,n,s)),a=yo(Te(e,n,t));return!!(i!==r&&o!==a||i===0&&xo(s,e,t)||r===0&&xo(s,n,t)||o===0&&xo(e,s,n)||a===0&&xo(e,t,n))}function xo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function yo(s){return s>0?1:s<0?-1:0}function dm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ad(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Lr(s,t){return Te(s.prev,s,s.next)<0?Te(s,t,s.next)>=0&&Te(s,s.prev,t)>=0:Te(s,t,s.prev)<0||Te(s,s.next,t)<0}function fm(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function ld(s,t){const e=new Jl(s.i,s.x,s.y),n=new Jl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Th(s,t,e,n){const i=new Jl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Pr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Jl(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function pm(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Pi{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Pi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Eh(t),Ah(n,t);let o=t.length;e.forEach(Eh);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Ah(n,e[l]);const a=$p.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Eh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Ah(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Zo extends Re{constructor(t=new xr([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new fe(i,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:mm;let x,M=!1,L,b,A,N;p&&(x=p.getSpacedPoints(h),M=!0,d=!1,L=p.computeFrenetFrames(h,!1),b=new D,A=new D,N=new D),d||(m=0,f=0,g=0,_=0);const E=a.extractPoints(c);let v=E.shape;const R=E.holes;if(!Pi.isClockWise(v)){v=v.reverse();for(let j=0,tt=R.length;j<tt;j++){const S=R[j];Pi.isClockWise(S)&&(R[j]=S.reverse())}}const O=Pi.triangulateShape(v,R),B=v;for(let j=0,tt=R.length;j<tt;j++){const S=R[j];v=v.concat(S)}function z(j,tt,S){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(tt,S)}const U=v.length,Y=O.length;function F(j,tt,S){let Et,pt,Tt;const ct=j.x-tt.x,At=j.y-tt.y,_t=S.x-j.x,C=S.y-j.y,T=ct*ct+At*At,W=ct*C-At*_t;if(Math.abs(W)>Number.EPSILON){const et=Math.sqrt(T),ht=Math.sqrt(_t*_t+C*C),it=tt.x-At/et,Dt=tt.y+ct/et,yt=S.x-C/ht,St=S.y+_t/ht,Gt=((yt-it)*C-(St-Dt)*_t)/(ct*C-At*_t);Et=it+ct*Gt-j.x,pt=Dt+At*Gt-j.y;const lt=Et*Et+pt*pt;if(lt<=2)return new gt(Et,pt);Tt=Math.sqrt(lt/2)}else{let et=!1;ct>Number.EPSILON?_t>Number.EPSILON&&(et=!0):ct<-Number.EPSILON?_t<-Number.EPSILON&&(et=!0):Math.sign(At)===Math.sign(C)&&(et=!0),et?(Et=-At,pt=ct,Tt=Math.sqrt(T)):(Et=ct,pt=At,Tt=Math.sqrt(T/2))}return new gt(Et/Tt,pt/Tt)}const K=[];for(let j=0,tt=B.length,S=tt-1,Et=j+1;j<tt;j++,S++,Et++)S===tt&&(S=0),Et===tt&&(Et=0),K[j]=F(B[j],B[S],B[Et]);const Z=[];let st,dt=K.concat();for(let j=0,tt=R.length;j<tt;j++){const S=R[j];st=[];for(let Et=0,pt=S.length,Tt=pt-1,ct=Et+1;Et<pt;Et++,Tt++,ct++)Tt===pt&&(Tt=0),ct===pt&&(ct=0),st[Et]=F(S[Et],S[Tt],S[ct]);Z.push(st),dt=dt.concat(st)}for(let j=0;j<m;j++){const tt=j/m,S=f*Math.cos(tt*Math.PI/2),Et=g*Math.sin(tt*Math.PI/2)+_;for(let pt=0,Tt=B.length;pt<Tt;pt++){const ct=z(B[pt],K[pt],Et);k(ct.x,ct.y,-S)}for(let pt=0,Tt=R.length;pt<Tt;pt++){const ct=R[pt];st=Z[pt];for(let At=0,_t=ct.length;At<_t;At++){const C=z(ct[At],st[At],Et);k(C.x,C.y,-S)}}}const ft=g+_;for(let j=0;j<U;j++){const tt=d?z(v[j],dt[j],ft):v[j];M?(A.copy(L.normals[0]).multiplyScalar(tt.x),b.copy(L.binormals[0]).multiplyScalar(tt.y),N.copy(x[0]).add(A).add(b),k(N.x,N.y,N.z)):k(tt.x,tt.y,0)}for(let j=1;j<=h;j++)for(let tt=0;tt<U;tt++){const S=d?z(v[tt],dt[tt],ft):v[tt];M?(A.copy(L.normals[j]).multiplyScalar(S.x),b.copy(L.binormals[j]).multiplyScalar(S.y),N.copy(x[j]).add(A).add(b),k(N.x,N.y,N.z)):k(S.x,S.y,u/h*j)}for(let j=m-1;j>=0;j--){const tt=j/m,S=f*Math.cos(tt*Math.PI/2),Et=g*Math.sin(tt*Math.PI/2)+_;for(let pt=0,Tt=B.length;pt<Tt;pt++){const ct=z(B[pt],K[pt],Et);k(ct.x,ct.y,u+S)}for(let pt=0,Tt=R.length;pt<Tt;pt++){const ct=R[pt];st=Z[pt];for(let At=0,_t=ct.length;At<_t;At++){const C=z(ct[At],st[At],Et);M?k(C.x,C.y+x[h-1].y,x[h-1].x+S):k(C.x,C.y,u+S)}}}I(),V();function I(){const j=i.length/3;if(d){let tt=0,S=U*tt;for(let Et=0;Et<Y;Et++){const pt=O[Et];nt(pt[2]+S,pt[1]+S,pt[0]+S)}tt=h+m*2,S=U*tt;for(let Et=0;Et<Y;Et++){const pt=O[Et];nt(pt[0]+S,pt[1]+S,pt[2]+S)}}else{for(let tt=0;tt<Y;tt++){const S=O[tt];nt(S[2],S[1],S[0])}for(let tt=0;tt<Y;tt++){const S=O[tt];nt(S[0]+U*h,S[1]+U*h,S[2]+U*h)}}n.addGroup(j,i.length/3-j,0)}function V(){const j=i.length/3;let tt=0;at(B,tt),tt+=B.length;for(let S=0,Et=R.length;S<Et;S++){const pt=R[S];at(pt,tt),tt+=pt.length}n.addGroup(j,i.length/3-j,1)}function at(j,tt){let S=j.length;for(;--S>=0;){const Et=S;let pt=S-1;pt<0&&(pt=j.length-1);for(let Tt=0,ct=h+m*2;Tt<ct;Tt++){const At=U*Tt,_t=U*(Tt+1),C=tt+Et+At,T=tt+pt+At,W=tt+pt+_t,et=tt+Et+_t;mt(C,T,W,et)}}}function k(j,tt,S){l.push(j),l.push(tt),l.push(S)}function nt(j,tt,S){Q(j),Q(tt),Q(S);const Et=i.length/3,pt=y.generateTopUV(n,i,Et-3,Et-2,Et-1);bt(pt[0]),bt(pt[1]),bt(pt[2])}function mt(j,tt,S,Et){Q(j),Q(tt),Q(Et),Q(tt),Q(S),Q(Et);const pt=i.length/3,Tt=y.generateSideWallUV(n,i,pt-6,pt-3,pt-2,pt-1);bt(Tt[0]),bt(Tt[1]),bt(Tt[3]),bt(Tt[1]),bt(Tt[2]),bt(Tt[3])}function Q(j){i.push(l[j*3+0]),i.push(l[j*3+1]),i.push(l[j*3+2])}function bt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return gm(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new jl[i.type]().fromJSON(i)),new Zo(n,t.options)}}const mm={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new gt(r,o),new gt(a,l),new gt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new gt(o,1-l),new gt(c,1-u),new gt(d,1-g),new gt(_,1-p)]:[new gt(a,1-l),new gt(h,1-u),new gt(f,1-g),new gt(m,1-p)]}};function gm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Sc extends yc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sc(t.radius,t.detail)}}class ri extends Re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const y=p*d-o;for(let x=0;x<c;x++){const M=x*u-r;g.push(M,-y,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const x=y+c*p,M=y+c*(p+1),L=y+1+c*(p+1),b=y+1+c*p;f.push(x,M,b),f.push(M,L,b)}this.setIndex(f),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.width,t.height,t.widthSegments,t.heightSegments)}}class bc extends Re{constructor(t=new xr([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new fe(i,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function c(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;Pi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];Pi.isClockWise(y)===!0&&(g[m]=y.reverse())}const _=Pi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=_.length;m<p;m++){const y=_[m],x=y[0]+u,M=y[1]+u,L=y[2]+u;n.push(x,M,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return _m(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new bc(n,t.curveSegments)}}function _m(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class Ki extends Re{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new D,d=new D,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let M=0;p===0&&o===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let L=0;L<=e;L++){const b=L/e;u.x=-t*Math.cos(i+b*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+b*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(b+M,1-x),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const x=h[p][y+1],M=h[p][y],L=h[p+1][y],b=h[p+1][y+1];(p!==0||o>0)&&f.push(x,M,b),(p!==n-1||l<Math.PI)&&f.push(M,L,b)}this.setIndex(f),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ki(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Tc extends Re{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,y=(i+1)*f+g;o.push(_,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class kt extends Ln{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uu,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vn extends kt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class vm extends Ln{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Mm extends Ln{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function So(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function xm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ym(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function wh(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function cd(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}class Fr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Sm extends Fr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bc:r=t,a=2*e-n;break;case kc:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bc:o=t,l=2*n-e;break;case kc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,M=f*m-f*_;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+y*o[c+L]+x*o[l+L]+M*o[u+L];return r}}class bm extends Fr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}}class Tm extends Fr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Wn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=So(e,this.TimeBufferType),this.values=So(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:So(t.times,Array),values:So(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Tm(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bm(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sm(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Er:e=this.InterpolantFactoryMethodDiscrete;break;case Ar:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return Ar;case this.InterpolantFactoryMethodSmooth:return da}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&xm(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===da,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Ar;class qs extends Wn{constructor(t,e,n){super(t,e,n)}}qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Er;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;class hd extends Wn{}hd.prototype.ValueTypeName="color";class Gs extends Wn{}Gs.prototype.ValueTypeName="number";class Em extends Fr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)bn.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Vs extends Wn{InterpolantFactoryMethodLinear(t){return new Em(this.times,this.values,this.getValueSize(),t)}}Vs.prototype.ValueTypeName="quaternion";Vs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ys extends Wn{constructor(t,e,n){super(t,e,n)}}Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=Er;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;class Ws extends Wn{}Ws.prototype.ValueTypeName="vector";class Am{constructor(t="",e=-1,n=[],i=wf){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Sn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Rm(n[o]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Wn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=ym(l);l=wh(l,1,h),c=wh(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Gs(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,_){if(f.length!==0){const m=[],p=[];cd(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){const x=d[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}i.push(new Gs(".morphTargetInfluence["+_+"]",m,p))}l=f.length*o}else{const f=".bones["+e[u].name+"]";n(Ws,f+".position",d,"pos",i),n(Vs,f+".quaternion",d,"rot",i),n(Ws,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function wm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gs;case"vector":case"vector2":case"vector3":case"vector4":return Ws;case"color":return hd;case"quaternion":return Vs;case"bool":case"boolean":return qs;case"string":return Ys}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Rm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=wm(s.type);if(s.times===void 0){const e=[],n=[];cd(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const wi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Cm{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const Lm=new Cm;class ts{constructor(t){this.manager=t!==void 0?t:Lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ts.DEFAULT_MATERIAL_NAME="__DEFAULT";const ei={};class Pm extends Error{constructor(t,e){super(t),this.response=e}}class Jo extends ts{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=wi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(ei[t]!==void 0){ei[t].push({onLoad:e,onProgress:n,onError:i});return}ei[t]=[],ei[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ei[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){y();function y(){u.read().then(({done:x,value:M})=>{if(x)p.close();else{_+=M.byteLength;const L=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let b=0,A=h.length;b<A;b++){const N=h[b];N.onProgress&&N.onProgress(L)}p.enqueue(M),y()}},x=>{p.error(x)})}}});return new Response(m)}else throw new Pm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{wi.add(t,c);const h=ei[t];delete ei[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=ei[t];if(h===void 0)throw this.manager.itemError(t),c;delete ei[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Dm extends ts{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=wi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=wr("img");function l(){h(),wi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class ud extends ts{constructor(t){super(t)}load(t,e,n,i){const r=new Ue,o=new Dm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class ra extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Im extends ra{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ha=new qt,Rh=new D,Ch=new D;class Ec{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _c,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rh),Ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ch),e.updateMatrixWorld(),Ha.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ha),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ha)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Nm extends Ec{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=zs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class dd extends ra{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Nm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Lh=new qt,cr=new D,Ga=new D;class Um extends Ec{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),cr.setFromMatrixPosition(t.matrixWorld),n.position.copy(cr),Ga.copy(n.position),Ga.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ga),n.updateMatrixWorld(),i.makeTranslation(-cr.x,-cr.y,-cr.z),Lh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh)}}class fd extends ra{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Um}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ac extends Xu{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Om extends Ec{constructor(){super(new Ac(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $l extends ra{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new Om}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class yr{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Fm extends ts{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=wi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return wi.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),wi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});wi.add(t,l),r.manager.itemStart(t)}}class Bm extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const wc="\\[\\]\\.:\\/",km=new RegExp("["+wc+"]","g"),Rc="[^"+wc+"]",zm="[^"+wc.replace("\\.","")+"]",Hm=/((?:WC+[\/:])*)/.source.replace("WC",Rc),Gm=/(WCOD+)?/.source.replace("WCOD",zm),Vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),Wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),Xm=new RegExp("^"+Hm+Gm+Vm+Wm+"$"),qm=["material","materials","bones","map"];class Ym{constructor(t,e,n){const i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class me{constructor(t,e,n){this.path=e,this.parsedPath=n||me.parseTrackName(e),this.node=me.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new me.Composite(t,e,n):new me(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(km,"")}static parseTrackName(t){const e=Xm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);qm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=me.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}me.Composite=Ym;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Ph{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class jm extends Qi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Dh(s,t,e,n){const i=Km(n);switch(e){case Ru:return s*t;case Lu:return s*t;case Pu:return s*t*2;case hc:return s*t/i.components*i.byteLength;case uc:return s*t/i.components*i.byteLength;case Du:return s*t*2/i.components*i.byteLength;case dc:return s*t*2/i.components*i.byteLength;case Cu:return s*t*3/i.components*i.byteLength;case yn:return s*t*4/i.components*i.byteLength;case fc:return s*t*4/i.components*i.byteLength;case Uo:case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fo:case Bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ml:case yl:return Math.max(s,16)*Math.max(t,8)/4;case vl:case xl:return Math.max(s,8)*Math.max(t,8)/2;case Sl:case bl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Tl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case wl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Il:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ko:case kl:case zl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Iu:case Hl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Gl:case Vl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Km(s){switch(s){case ui:case Eu:return{byteLength:1,components:1};case Tr:case Au:case Nr:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case qi:case ac:case Cn:return{byteLength:4,components:1};case wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pd(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Zm(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$m=`#ifdef USE_ALPHAHASH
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
#endif`,Qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i0=`#ifdef USE_AOMAP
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
#endif`,s0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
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
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h0=`#ifdef USE_IRIDESCENCE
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
#endif`,u0=`#ifdef USE_BUMPMAP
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,x0=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,y0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,S0=`vec3 transformedNormal = objectNormal;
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
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B0=`#ifdef USE_GRADIENTMAP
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
}`,k0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G0=`uniform bool receiveShadow;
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
#endif`,V0=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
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
#endif`,K0=`struct PhysicalMaterial {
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,Z0=`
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,og=`#if defined( USE_POINTS_UV )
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
#endif`,ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`#ifdef USE_MORPHTARGETS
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
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ug=`float getShadowMask() {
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
}`,Og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`#include <common>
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
}`,i_=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,s_=`#define DISTANCE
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
}`,r_=`#define DISTANCE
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`uniform float scale;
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 diffuse;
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
}`,d_=`#define LAMBERT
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
}`,f_=`#define LAMBERT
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
}`,p_=`#define MATCAP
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
}`,m_=`#define MATCAP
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
}`,g_=`#define NORMAL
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
}`,__=`#define NORMAL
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
}`,v_=`#define PHONG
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
}`,M_=`#define PHONG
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
}`,x_=`#define STANDARD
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
}`,y_=`#define STANDARD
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
}`,S_=`#define TOON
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
}`,b_=`#define TOON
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
}`,T_=`uniform float size;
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
}`,E_=`uniform vec3 diffuse;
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
}`,A_=`#include <common>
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
}`,w_=`uniform vec3 color;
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
}`,R_=`uniform float rotation;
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
}`,C_=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Jm,alphahash_pars_fragment:$m,alphamap_fragment:Qm,alphamap_pars_fragment:t0,alphatest_fragment:e0,alphatest_pars_fragment:n0,aomap_fragment:i0,aomap_pars_fragment:s0,batching_pars_vertex:r0,batching_vertex:o0,begin_vertex:a0,beginnormal_vertex:l0,bsdfs:c0,iridescence_fragment:h0,bumpmap_pars_fragment:u0,clipping_planes_fragment:d0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:m0,color_fragment:g0,color_pars_fragment:_0,color_pars_vertex:v0,color_vertex:M0,common:x0,cube_uv_reflection_fragment:y0,defaultnormal_vertex:S0,displacementmap_pars_vertex:b0,displacementmap_vertex:T0,emissivemap_fragment:E0,emissivemap_pars_fragment:A0,colorspace_fragment:w0,colorspace_pars_fragment:R0,envmap_fragment:C0,envmap_common_pars_fragment:L0,envmap_pars_fragment:P0,envmap_pars_vertex:D0,envmap_physical_pars_fragment:V0,envmap_vertex:I0,fog_vertex:N0,fog_pars_vertex:U0,fog_fragment:O0,fog_pars_fragment:F0,gradientmap_pars_fragment:B0,lightmap_pars_fragment:k0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:H0,lights_pars_begin:G0,lights_toon_fragment:W0,lights_toon_pars_fragment:X0,lights_phong_fragment:q0,lights_phong_pars_fragment:Y0,lights_physical_fragment:j0,lights_physical_pars_fragment:K0,lights_fragment_begin:Z0,lights_fragment_maps:J0,lights_fragment_end:$0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:tg,logdepthbuf_pars_vertex:eg,logdepthbuf_vertex:ng,map_fragment:ig,map_pars_fragment:sg,map_particle_fragment:rg,map_particle_pars_fragment:og,metalnessmap_fragment:ag,metalnessmap_pars_fragment:lg,morphinstance_vertex:cg,morphcolor_vertex:hg,morphnormal_vertex:ug,morphtarget_pars_vertex:dg,morphtarget_vertex:fg,normal_fragment_begin:pg,normal_fragment_maps:mg,normal_pars_fragment:gg,normal_pars_vertex:_g,normal_vertex:vg,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:Sg,iridescence_pars_fragment:bg,opaque_fragment:Tg,packing:Eg,premultiplied_alpha_fragment:Ag,project_vertex:wg,dithering_fragment:Rg,dithering_pars_fragment:Cg,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Pg,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Ig,shadowmap_vertex:Ng,shadowmask_pars_fragment:Ug,skinbase_vertex:Og,skinning_pars_vertex:Fg,skinning_vertex:Bg,skinnormal_vertex:kg,specularmap_fragment:zg,specularmap_pars_fragment:Hg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Vg,transmission_fragment:Wg,transmission_pars_fragment:Xg,uv_pars_fragment:qg,uv_pars_vertex:Yg,uv_vertex:jg,worldpos_vertex:Kg,background_vert:Zg,background_frag:Jg,backgroundCube_vert:$g,backgroundCube_frag:Qg,cube_vert:t_,cube_frag:e_,depth_vert:n_,depth_frag:i_,distanceRGBA_vert:s_,distanceRGBA_frag:r_,equirect_vert:o_,equirect_frag:a_,linedashed_vert:l_,linedashed_frag:c_,meshbasic_vert:h_,meshbasic_frag:u_,meshlambert_vert:d_,meshlambert_frag:f_,meshmatcap_vert:p_,meshmatcap_frag:m_,meshnormal_vert:g_,meshnormal_frag:__,meshphong_vert:v_,meshphong_frag:M_,meshphysical_vert:x_,meshphysical_frag:y_,meshtoon_vert:S_,meshtoon_frag:b_,points_vert:T_,points_frag:E_,shadow_vert:A_,shadow_frag:w_,sprite_vert:R_,sprite_frag:C_},Rt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Nn={basic:{uniforms:rn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:rn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:rn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:rn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:rn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:rn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:rn([Rt.points,Rt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:rn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:rn([Rt.common,Rt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:rn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:rn([Rt.sprite,Rt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:rn([Rt.common,Rt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:rn([Rt.lights,Rt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Nn.physical={uniforms:rn([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const bo={r:0,b:0,g:0},Oi=new Bn,L_=new qt;function P_(s,t,e,n,i,r,o){const a=new zt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const L=g(x);L===null?p(a,l):L&&L.isColor&&(p(L,1),M=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,M){const L=g(M);L&&(L.isCubeTexture||L.mapping===ia)?(h===void 0&&(h=new Ct(new Bt(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Hs(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Oi.copy(M.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(L_.makeRotationFromEuler(Oi)),h.material.toneMapped=ae.getTransfer(L.colorSpace)!==ge,(u!==L||d!==L.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=L,d=L.version,f=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new Ct(new ri(2,2),new kn({name:"BackgroundMaterial",uniforms:Hs(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ae.getTransfer(L.colorSpace)!==ge,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||d!==L.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=L,d=L.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,M){x.getRGB(bo,Wu(s)),n.buffers.color.setClear(bo.r,bo.g,bo.b,M,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:m,dispose:y}}function D_(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(v,R,P,O,B){let z=!1;const U=u(O,P,R);r!==U&&(r=U,c(r.object)),z=f(v,O,P,B),z&&g(v,O,P,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(v,R,P,O),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,R,P){const O=P.wireframe===!0;let B=n[v.id];B===void 0&&(B={},n[v.id]=B);let z=B[R.id];z===void 0&&(z={},B[R.id]=z);let U=z[O];return U===void 0&&(U=d(l()),z[O]=U),U}function d(v){const R=[],P=[],O=[];for(let B=0;B<e;B++)R[B]=0,P[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:O,object:v,attributes:{},index:null}}function f(v,R,P,O){const B=r.attributes,z=R.attributes;let U=0;const Y=P.getAttributes();for(const F in Y)if(Y[F].location>=0){const Z=B[F];let st=z[F];if(st===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(st=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(st=v.instanceColor)),Z===void 0||Z.attribute!==st||st&&Z.data!==st.data)return!0;U++}return r.attributesNum!==U||r.index!==O}function g(v,R,P,O){const B={},z=R.attributes;let U=0;const Y=P.getAttributes();for(const F in Y)if(Y[F].location>=0){let Z=z[F];Z===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor));const st={};st.attribute=Z,Z&&Z.data&&(st.data=Z.data),B[F]=st,U++}r.attributes=B,r.attributesNum=U,r.index=O}function _(){const v=r.newAttributes;for(let R=0,P=v.length;R<P;R++)v[R]=0}function m(v){p(v,0)}function p(v,R){const P=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;P[v]=1,O[v]===0&&(s.enableVertexAttribArray(v),O[v]=1),B[v]!==R&&(s.vertexAttribDivisor(v,R),B[v]=R)}function y(){const v=r.newAttributes,R=r.enabledAttributes;for(let P=0,O=R.length;P<O;P++)R[P]!==v[P]&&(s.disableVertexAttribArray(P),R[P]=0)}function x(v,R,P,O,B,z,U){U===!0?s.vertexAttribIPointer(v,R,P,B,z):s.vertexAttribPointer(v,R,P,O,B,z)}function M(v,R,P,O){_();const B=O.attributes,z=P.getAttributes(),U=R.defaultAttributeValues;for(const Y in z){const F=z[Y];if(F.location>=0){let K=B[Y];if(K===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(K=v.instanceColor)),K!==void 0){const Z=K.normalized,st=K.itemSize,dt=t.get(K);if(dt===void 0)continue;const ft=dt.buffer,I=dt.type,V=dt.bytesPerElement,at=I===s.INT||I===s.UNSIGNED_INT||K.gpuType===ac;if(K.isInterleavedBufferAttribute){const k=K.data,nt=k.stride,mt=K.offset;if(k.isInstancedInterleavedBuffer){for(let Q=0;Q<F.locationSize;Q++)p(F.location+Q,k.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Q=0;Q<F.locationSize;Q++)m(F.location+Q);s.bindBuffer(s.ARRAY_BUFFER,ft);for(let Q=0;Q<F.locationSize;Q++)x(F.location+Q,st/F.locationSize,I,Z,nt*V,(mt+st/F.locationSize*Q)*V,at)}else{if(K.isInstancedBufferAttribute){for(let k=0;k<F.locationSize;k++)p(F.location+k,K.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let k=0;k<F.locationSize;k++)m(F.location+k);s.bindBuffer(s.ARRAY_BUFFER,ft);for(let k=0;k<F.locationSize;k++)x(F.location+k,st/F.locationSize,I,Z,st*V,st/F.locationSize*k*V,at)}}else if(U!==void 0){const Z=U[Y];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(F.location,Z);break;case 3:s.vertexAttrib3fv(F.location,Z);break;case 4:s.vertexAttrib4fv(F.location,Z);break;default:s.vertexAttrib1fv(F.location,Z)}}}}y()}function L(){N();for(const v in n){const R=n[v];for(const P in R){const O=R[P];for(const B in O)h(O[B].object),delete O[B];delete R[P]}delete n[v]}}function b(v){if(n[v.id]===void 0)return;const R=n[v.id];for(const P in R){const O=R[P];for(const B in O)h(O[B].object),delete O[B];delete R[P]}delete n[v.id]}function A(v){for(const R in n){const P=n[R];if(P[v.id]===void 0)continue;const O=P[v.id];for(const B in O)h(O[B].object),delete O[B];delete P[v.id]}}function N(){E(),o=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:N,resetDefaultState:E,dispose:L,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function I_(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function N_(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==yn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const N=A===Nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ui&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Cn&&!N)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:L,maxSamples:b}}function U_(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new bi,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const y=r?0:n,x=y*4;let M=p.clippingState||null;l.value=M,M=h(g,d,x,f);for(let L=0;L!==x;++L)M[L]=e[L];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,M=f;x!==_;++x,M+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function O_(s){let t=new WeakMap;function e(o,a){return a===gl?o.mapping=Os:a===_l&&(o.mapping=Fs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===gl||a===_l)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new wp(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ws=4,Ih=[.125,.215,.35,.446,.526,.582],Vi=20,Va=new Ac,Nh=new zt;let Wa=null,Xa=0,qa=0,Ya=!1;const Hi=(1+Math.sqrt(5))/2,ys=1/Hi,Uh=[new D(-Hi,ys,0),new D(Hi,ys,0),new D(-ys,0,Hi),new D(ys,0,Hi),new D(0,Hi,-ys),new D(0,Hi,ys),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],F_=new D;class Ql{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=F_}=r;Wa=this._renderer.getRenderTarget(),Xa=this._renderer.getActiveCubeFace(),qa=this._renderer.getActiveMipmapLevel(),Ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wa,Xa,qa),this._renderer.xr.enabled=Ya,t.scissorTest=!1,To(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Os||t.mapping===Fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wa=this._renderer.getRenderTarget(),Xa=this._renderer.getActiveCubeFace(),qa=this._renderer.getActiveMipmapLevel(),Ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Nr,format:yn,colorSpace:$e,depthBuffer:!1},i=Oh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B_(r)),this._blurMaterial=k_(r,t,e)}return i}_compileMaterial(t){const e=new Ct(this._lodPlanes[0],t);this._renderer.compile(e,Va)}_sceneToCubeUV(t,e,n,i,r){const l=new on(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Nh),u.toneMapping=Li,u.autoClear=!1;const g=new Wi({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),_=new Ct(new Bt,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Nh),m=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const M=this._cubeSize;To(i,x*M,y>2?M:0,M,M),u.setRenderTarget(i),m&&u.render(_,l),u.render(t,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Os||t.mapping===Fs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fh());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;To(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Va)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Uh[(i-r-1)%Uh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ct(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Vi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Vi;m>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vi}`);const p=[];let y=0;for(let A=0;A<Vi;++A){const N=A/_,E=Math.exp(-N*N/2);p.push(E),A===0?y+=E:A<m&&(y+=2*E)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const M=this._sizeLods[i],L=3*M*(i>x-ws?i-x+ws:0),b=4*(this._cubeSize-M);To(e,L,b,3*M,2*M),l.setRenderTarget(e),l.render(u,Va)}}function B_(s){const t=[],e=[],n=[];let i=s;const r=s-ws+1+Ih.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-ws?l=Ih[o-s+ws-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),x=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let b=0;b<f;b++){const A=b%3*2/3-1,N=b>2?0:-1,E=[A,N,0,A+2/3,N,0,A+2/3,N+1,0,A,N,0,A+2/3,N+1,0,A,N+1,0];y.set(E,_*g*b),x.set(d,m*g*b);const v=[b,b,b,b,b,b];M.set(v,p*g*b)}const L=new Re;L.setAttribute("position",new Ge(y,_)),L.setAttribute("uv",new Ge(x,m)),L.setAttribute("faceIndex",new Ge(M,p)),t.push(L),i>ws&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Oh(s,t,e){const n=new Yi(s,t,e);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function To(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function k_(s,t,e){const n=new Float32Array(Vi),i=new D(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Fh(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Bh(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Cc(){return`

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
	`}function z_(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===gl||l===_l,h=l===Os||l===Fs;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ql(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Ql(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function H_(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&zi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function G_(s,t,e,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let x=0,M=y.length;x<M;x+=3){const L=y[x+0],b=y[x+1],A=y[x+2];d.push(L,b,b,A,A,L)}}else if(g!==void 0){const y=g.array;_=g.version;for(let x=0,M=y.length/3-1;x<M;x+=3){const L=x+0,b=x+1,A=x+2;d.push(L,b,b,A,A,L)}}else return;const m=new(Bu(d)?Vu:Gu)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function V_(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*_[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function W_(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function X_(s,t,e){const n=new WeakMap,i=new de;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let E=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let M=a.attributes.position.count*x,L=1;M>t.maxTextureSize&&(L=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const b=new Float32Array(M*L*4*u),A=new ku(b,M,L,u);A.type=Cn,A.needsUpdate=!0;const N=x*4;for(let v=0;v<u;v++){const R=m[v],P=p[v],O=y[v],B=M*L*4*v;for(let z=0;z<R.count;z++){const U=z*N;f===!0&&(i.fromBufferAttribute(R,z),b[B+U+0]=i.x,b[B+U+1]=i.y,b[B+U+2]=i.z,b[B+U+3]=0),g===!0&&(i.fromBufferAttribute(P,z),b[B+U+4]=i.x,b[B+U+5]=i.y,b[B+U+6]=i.z,b[B+U+7]=0),_===!0&&(i.fromBufferAttribute(O,z),b[B+U+8]=i.x,b[B+U+9]=i.y,b[B+U+10]=i.z,b[B+U+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new gt(M,L)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function q_(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const md=new Ue,kh=new ed(1,1),gd=new ku,_d=new hp,vd=new qu,zh=[],Hh=[],Gh=new Float32Array(16),Vh=new Float32Array(9),Wh=new Float32Array(4);function js(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=zh[i];if(r===void 0&&(r=new Float32Array(i),zh[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Oe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Fe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function oa(s,t){let e=Hh[t];e===void 0&&(e=new Int32Array(t),Hh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Y_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function j_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2fv(this.addr,t),Fe(e,t)}}function K_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;s.uniform3fv(this.addr,t),Fe(e,t)}}function Z_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4fv(this.addr,t),Fe(e,t)}}function J_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;Wh.set(n),s.uniformMatrix2fv(this.addr,!1,Wh),Fe(e,n)}}function $_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;Vh.set(n),s.uniformMatrix3fv(this.addr,!1,Vh),Fe(e,n)}}function Q_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;Gh.set(n),s.uniformMatrix4fv(this.addr,!1,Gh),Fe(e,n)}}function tv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ev(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2iv(this.addr,t),Fe(e,t)}}function nv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3iv(this.addr,t),Fe(e,t)}}function iv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4iv(this.addr,t),Fe(e,t)}}function sv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function rv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2uiv(this.addr,t),Fe(e,t)}}function ov(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3uiv(this.addr,t),Fe(e,t)}}function av(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4uiv(this.addr,t),Fe(e,t)}}function lv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(kh.compareFunction=Ou,r=kh):r=md,e.setTexture2D(t||r,i)}function cv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||_d,i)}function hv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||vd,i)}function uv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||gd,i)}function dv(s){switch(s){case 5126:return Y_;case 35664:return j_;case 35665:return K_;case 35666:return Z_;case 35674:return J_;case 35675:return $_;case 35676:return Q_;case 5124:case 35670:return tv;case 35667:case 35671:return ev;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return sv;case 36294:return rv;case 36295:return ov;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return uv}}function fv(s,t){s.uniform1fv(this.addr,t)}function pv(s,t){const e=js(t,this.size,2);s.uniform2fv(this.addr,e)}function mv(s,t){const e=js(t,this.size,3);s.uniform3fv(this.addr,e)}function gv(s,t){const e=js(t,this.size,4);s.uniform4fv(this.addr,e)}function _v(s,t){const e=js(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function vv(s,t){const e=js(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Mv(s,t){const e=js(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function xv(s,t){s.uniform1iv(this.addr,t)}function yv(s,t){s.uniform2iv(this.addr,t)}function Sv(s,t){s.uniform3iv(this.addr,t)}function bv(s,t){s.uniform4iv(this.addr,t)}function Tv(s,t){s.uniform1uiv(this.addr,t)}function Ev(s,t){s.uniform2uiv(this.addr,t)}function Av(s,t){s.uniform3uiv(this.addr,t)}function wv(s,t){s.uniform4uiv(this.addr,t)}function Rv(s,t,e){const n=this.cache,i=t.length,r=oa(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||md,r[o])}function Cv(s,t,e){const n=this.cache,i=t.length,r=oa(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||_d,r[o])}function Lv(s,t,e){const n=this.cache,i=t.length,r=oa(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||vd,r[o])}function Pv(s,t,e){const n=this.cache,i=t.length,r=oa(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||gd,r[o])}function Dv(s){switch(s){case 5126:return fv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return _v;case 35675:return vv;case 35676:return Mv;case 5124:case 35670:return xv;case 35667:case 35671:return yv;case 35668:case 35672:return Sv;case 35669:case 35673:return bv;case 5125:return Tv;case 36294:return Ev;case 36295:return Av;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Pv}}class Iv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dv(e.type)}}class Nv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dv(e.type)}}class Uv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const ja=/(\w+)(\])?(\[|\.)?/g;function Xh(s,t){s.seq.push(t),s.map[t.id]=t}function Ov(s,t,e){const n=s.name,i=n.length;for(ja.lastIndex=0;;){const r=ja.exec(n),o=ja.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Xh(e,c===void 0?new Iv(a,s,t):new Nv(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Uv(a),Xh(e,u)),e=u}}}class zo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Ov(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function qh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Fv=37297;let Bv=0;function kv(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Yh=new te;function zv(s){ae._getMatrix(Yh,ae.workingColorSpace,s);const t=`mat3( ${Yh.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(s)){case qo:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function jh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+kv(s.getShaderSource(t),o)}else return i}function Hv(s,t){const e=zv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gv(s,t){let e;switch(t){case xf:e="Linear";break;case yf:e="Reinhard";break;case Sf:e="Cineon";break;case Su:e="ACESFilmic";break;case Tf:e="AgX";break;case Ef:e="Neutral";break;case bf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Eo=new D;function Vv(){ae.getLuminanceCoefficients(Eo);const s=Eo.x.toFixed(4),t=Eo.y.toFixed(4),e=Eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function Xv(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qv(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function fr(s){return s!==""}function Kh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(s){return s.replace(Yv,Kv)}const jv=new Map;function Kv(s,t){let e=ie[t];if(e===void 0){const n=jv.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tc(e)}const Zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jh(s){return s.replace(Zv,Jv)}function Jv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function $h(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function $v(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===xu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===$d?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function Qv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Os:case Fs:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tM(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Fs:t="ENVMAP_MODE_REFRACTION";break}return t}function eM(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case yu:t="ENVMAP_BLENDING_MULTIPLY";break;case vf:t="ENVMAP_BLENDING_MIX";break;case Mf:t="ENVMAP_BLENDING_ADD";break}return t}function nM(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function iM(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=$v(e),c=Qv(e),h=tM(e),u=eM(e),d=nM(e),f=Wv(e),g=Xv(r),_=i.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fr).join(`
`),p.length>0&&(p+=`
`)):(m=[$h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),p=[$h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?ie.tonemapping_pars_fragment:"",e.toneMapping!==Li?Gv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Hv("linearToOutputTexel",e.outputColorSpace),Vv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),o=tc(o),o=Kh(o,e),o=Zh(o,e),a=tc(a),a=Kh(a,e),a=Zh(a,e),o=Jh(o),a=Jh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+o,M=y+p+a,L=qh(i,i.VERTEX_SHADER,x),b=qh(i,i.FRAGMENT_SHADER,M);i.attachShader(_,L),i.attachShader(_,b),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(R){if(s.debug.checkShaderErrors){const P=i.getProgramInfoLog(_).trim(),O=i.getShaderInfoLog(L).trim(),B=i.getShaderInfoLog(b).trim();let z=!0,U=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,L,b);else{const Y=jh(i,L,"vertex"),F=jh(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+Y+`
`+F)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(O===""||B==="")&&(U=!1);U&&(R.diagnostics={runnable:z,programLog:P,vertexShader:{log:O,prefix:m},fragmentShader:{log:B,prefix:p}})}i.deleteShader(L),i.deleteShader(b),N=new zo(i,_),E=qv(i,_)}let N;this.getUniforms=function(){return N===void 0&&A(this),N};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,Fv)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=b,this}let sM=0;class rM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new oM(t),e.set(t,n)),n}}class oM{constructor(t){this.id=sM++,this.code=t,this.usedTimes=0}}function aM(s,t,e,n,i,r,o){const a=new zu,l=new rM,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,v,R,P,O){const B=P.fog,z=O.geometry,U=E.isMeshStandardMaterial?P.environment:null,Y=(E.isMeshStandardMaterial?e:t).get(E.envMap||U),F=Y&&Y.mapping===ia?Y.image.height:null,K=g[E.type];E.precision!==null&&(f=i.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const Z=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,st=Z!==void 0?Z.length:0;let dt=0;z.morphAttributes.position!==void 0&&(dt=1),z.morphAttributes.normal!==void 0&&(dt=2),z.morphAttributes.color!==void 0&&(dt=3);let ft,I,V,at;if(K){const jt=Nn[K];ft=jt.vertexShader,I=jt.fragmentShader}else ft=E.vertexShader,I=E.fragmentShader,l.update(E),V=l.getVertexShaderID(E),at=l.getFragmentShaderID(E);const k=s.getRenderTarget(),nt=s.state.buffers.depth.getReversed(),mt=O.isInstancedMesh===!0,Q=O.isBatchedMesh===!0,bt=!!E.map,j=!!E.matcap,tt=!!Y,S=!!E.aoMap,Et=!!E.lightMap,pt=!!E.bumpMap,Tt=!!E.normalMap,ct=!!E.displacementMap,At=!!E.emissiveMap,_t=!!E.metalnessMap,C=!!E.roughnessMap,T=E.anisotropy>0,W=E.clearcoat>0,et=E.dispersion>0,ht=E.iridescence>0,it=E.sheen>0,Dt=E.transmission>0,yt=T&&!!E.anisotropyMap,St=W&&!!E.clearcoatMap,Gt=W&&!!E.clearcoatNormalMap,lt=W&&!!E.clearcoatRoughnessMap,vt=ht&&!!E.iridescenceMap,Ht=ht&&!!E.iridescenceThicknessMap,Ft=it&&!!E.sheenColorMap,Pt=it&&!!E.sheenRoughnessMap,ne=!!E.specularMap,Zt=!!E.specularColorMap,le=!!E.specularIntensityMap,H=Dt&&!!E.transmissionMap,wt=Dt&&!!E.thicknessMap,rt=!!E.gradientMap,q=!!E.alphaMap,ut=E.alphaTest>0,ot=!!E.alphaHash,Ut=!!E.extensions;let It=Li;E.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(It=s.toneMapping);const Jt={shaderID:K,shaderType:E.type,shaderName:E.name,vertexShader:ft,fragmentShader:I,defines:E.defines,customVertexShaderID:V,customFragmentShaderID:at,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Q,batchingColor:Q&&O._colorsTexture!==null,instancing:mt,instancingColor:mt&&O.instanceColor!==null,instancingMorph:mt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:k===null?s.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:$e,alphaToCoverage:!!E.alphaToCoverage,map:bt,matcap:j,envMap:tt,envMapMode:tt&&Y.mapping,envMapCubeUVHeight:F,aoMap:S,lightMap:Et,bumpMap:pt,normalMap:Tt,displacementMap:d&&ct,emissiveMap:At,normalMapObjectSpace:Tt&&E.normalMapType===Pf,normalMapTangentSpace:Tt&&E.normalMapType===Uu,metalnessMap:_t,roughnessMap:C,anisotropy:T,anisotropyMap:yt,clearcoat:W,clearcoatMap:St,clearcoatNormalMap:Gt,clearcoatRoughnessMap:lt,dispersion:et,iridescence:ht,iridescenceMap:vt,iridescenceThicknessMap:Ht,sheen:it,sheenColorMap:Ft,sheenRoughnessMap:Pt,specularMap:ne,specularColorMap:Zt,specularIntensityMap:le,transmission:Dt,transmissionMap:H,thicknessMap:wt,gradientMap:rt,opaque:E.transparent===!1&&E.blending===Cs&&E.alphaToCoverage===!1,alphaMap:q,alphaTest:ut,alphaHash:ot,combine:E.combine,mapUv:bt&&_(E.map.channel),aoMapUv:S&&_(E.aoMap.channel),lightMapUv:Et&&_(E.lightMap.channel),bumpMapUv:pt&&_(E.bumpMap.channel),normalMapUv:Tt&&_(E.normalMap.channel),displacementMapUv:ct&&_(E.displacementMap.channel),emissiveMapUv:At&&_(E.emissiveMap.channel),metalnessMapUv:_t&&_(E.metalnessMap.channel),roughnessMapUv:C&&_(E.roughnessMap.channel),anisotropyMapUv:yt&&_(E.anisotropyMap.channel),clearcoatMapUv:St&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&_(E.sheenRoughnessMap.channel),specularMapUv:ne&&_(E.specularMap.channel),specularColorMapUv:Zt&&_(E.specularColorMap.channel),specularIntensityMapUv:le&&_(E.specularIntensityMap.channel),transmissionMapUv:H&&_(E.transmissionMap.channel),thicknessMapUv:wt&&_(E.thicknessMap.channel),alphaMapUv:q&&_(E.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Tt||T),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(bt||q),fog:!!B,useFog:E.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:nt,skinning:O.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:dt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:It,decodeVideoTexture:bt&&E.map.isVideoTexture===!0&&ae.getTransfer(E.map.colorSpace)===ge,decodeVideoTextureEmissive:At&&E.emissiveMap.isVideoTexture===!0&&ae.getTransfer(E.emissiveMap.colorSpace)===ge,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ze,flipSided:E.side===Xe,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ut&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&E.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function p(E){const v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(const R in E.defines)v.push(R),v.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(y(v,E),x(v,E),v.push(s.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function y(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function x(E,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){const v=g[E.type];let R;if(v){const P=Nn[v];R=bp.clone(P.uniforms)}else R=E.uniforms;return R}function L(E,v){let R;for(let P=0,O=h.length;P<O;P++){const B=h[P];if(B.cacheKey===v){R=B,++R.usedTimes;break}}return R===void 0&&(R=new iM(s,v,E,r),h.push(R)),R}function b(E){if(--E.usedTimes===0){const v=h.indexOf(E);h[v]=h[h.length-1],h.pop(),E.destroy()}}function A(E){l.remove(E)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:L,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:N}}function lM(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function cM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Qh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function tu(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||cM),n.length>1&&n.sort(d||Qh),i.length>1&&i.sort(d||Qh)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function hM(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new tu,s.set(n,[o])):i>=r.length?(o=new tu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function uM(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new zt};break;case"SpotLight":e={position:new D,direction:new D,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function dM(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let fM=0;function pM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function mM(s){const t=new uM,e=dM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,r=new qt,o=new qt;function a(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,y=0,x=0,M=0,L=0,b=0,A=0;c.sort(pM);for(let E=0,v=c.length;E<v;E++){const R=c[E],P=R.color,O=R.intensity,B=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=P.r*O,u+=P.g*O,d+=P.b*O;else if(R.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(R.sh.coefficients[U],O);A++}else if(R.isDirectionalLight){const U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Y=R.shadow,F=e.get(R);F.shadowIntensity=Y.intensity,F.shadowBias=Y.bias,F.shadowNormalBias=Y.normalBias,F.shadowRadius=Y.radius,F.shadowMapSize=Y.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=U,f++}else if(R.isSpotLight){const U=t.get(R);U.position.setFromMatrixPosition(R.matrixWorld),U.color.copy(P).multiplyScalar(O),U.distance=B,U.coneCos=Math.cos(R.angle),U.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),U.decay=R.decay,n.spot[_]=U;const Y=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,Y.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[_]=Y.matrix,R.castShadow){const F=e.get(R);F.shadowIntensity=Y.intensity,F.shadowBias=Y.bias,F.shadowNormalBias=Y.normalBias,F.shadowRadius=Y.radius,F.shadowMapSize=Y.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=z,M++}_++}else if(R.isRectAreaLight){const U=t.get(R);U.color.copy(P).multiplyScalar(O),U.halfWidth.set(R.width*.5,0,0),U.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=U,m++}else if(R.isPointLight){const U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),U.distance=R.distance,U.decay=R.decay,R.castShadow){const Y=R.shadow,F=e.get(R);F.shadowIntensity=Y.intensity,F.shadowBias=Y.bias,F.shadowNormalBias=Y.normalBias,F.shadowRadius=Y.radius,F.shadowMapSize=Y.mapSize,F.shadowCameraNear=Y.camera.near,F.shadowCameraFar=Y.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=R.shadow.matrix,x++}n.point[g]=U,g++}else if(R.isHemisphereLight){const U=t.get(R);U.skyColor.copy(R.color).multiplyScalar(O),U.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[p]=U,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const N=n.hash;(N.directionalLength!==f||N.pointLength!==g||N.spotLength!==_||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==y||N.numPointShadows!==x||N.numSpotShadows!==M||N.numSpotMaps!==L||N.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+L-b,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,N.directionalLength=f,N.pointLength=g,N.spotLength=_,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=y,N.numPointShadows=x,N.numSpotShadows=M,N.numSpotMaps=L,N.numLightProbes=A,n.version=fM++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const x=c[p];if(x.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),u++}else if(x.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function eu(s){const t=new mM(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function gM(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new eu(s),t.set(i,[a])):r>=o.length?(a=new eu(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const _M=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vM=`uniform sampler2D shadow_pass;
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
}`;function MM(s,t,e){let n=new _c;const i=new gt,r=new gt,o=new de,a=new vm({depthPacking:Lf}),l=new Mm,c={},h=e.maxTextureSize,u={[hi]:Xe,[Xe]:hi,[Ze]:Ze},d=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:_M,fragmentShader:vM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Re;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ct(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xu;let p=this.type;this.render=function(b,A,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const E=s.getRenderTarget(),v=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Ci),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const O=p!==ni&&this.type===ni,B=p===ni&&this.type!==ni;for(let z=0,U=b.length;z<U;z++){const Y=b[z],F=Y.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const K=F.getFrameExtents();if(i.multiply(K),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/K.x),i.x=r.x*K.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/K.y),i.y=r.y*K.y,F.mapSize.y=r.y)),F.map===null||O===!0||B===!0){const st=this.type!==ni?{minFilter:an,magFilter:an}:{};F.map!==null&&F.map.dispose(),F.map=new Yi(i.x,i.y,st),F.map.texture.name=Y.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();const Z=F.getViewportCount();for(let st=0;st<Z;st++){const dt=F.getViewport(st);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),P.viewport(o),F.updateMatrices(Y,st),n=F.getFrustum(),M(A,N,F.camera,Y,this.type)}F.isPointLightShadow!==!0&&this.type===ni&&y(F,N),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(E,v,R)};function y(b,A){const N=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Yi(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(A,null,N,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(A,null,N,f,_,null)}function x(b,A,N,E){let v=null;const R=N.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)v=R;else if(v=N.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const P=v.uuid,O=A.uuid;let B=c[P];B===void 0&&(B={},c[P]=B);let z=B[O];z===void 0&&(z=v.clone(),B[O]=z,A.addEventListener("dispose",L)),v=z}if(v.visible=A.visible,v.wireframe=A.wireframe,E===ni?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,N.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const P=s.properties.get(v);P.light=N}return v}function M(b,A,N,E,v){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===ni)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,b.matrixWorld);const O=t.update(b),B=b.material;if(Array.isArray(B)){const z=O.groups;for(let U=0,Y=z.length;U<Y;U++){const F=z[U],K=B[F.materialIndex];if(K&&K.visible){const Z=x(b,K,E,v);b.onBeforeShadow(s,b,A,N,O,Z,F),s.renderBufferDirect(N,null,O,Z,b,F),b.onAfterShadow(s,b,A,N,O,Z,F)}}}else if(B.visible){const z=x(b,B,E,v);b.onBeforeShadow(s,b,A,N,O,z,null),s.renderBufferDirect(N,null,O,z,b,null),b.onAfterShadow(s,b,A,N,O,z,null)}}const P=b.children;for(let O=0,B=P.length;O<B;O++)M(P[O],A,N,E,v)}function L(b){b.target.removeEventListener("dispose",L);for(const N in c){const E=c[N],v=b.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}const xM={[cl]:hl,[ul]:pl,[dl]:ml,[Us]:fl,[hl]:cl,[pl]:ul,[ml]:dl,[fl]:Us};function yM(s,t){function e(){let H=!1;const wt=new de;let rt=null;const q=new de(0,0,0,0);return{setMask:function(ut){rt!==ut&&!H&&(s.colorMask(ut,ut,ut,ut),rt=ut)},setLocked:function(ut){H=ut},setClear:function(ut,ot,Ut,It,Jt){Jt===!0&&(ut*=It,ot*=It,Ut*=It),wt.set(ut,ot,Ut,It),q.equals(wt)===!1&&(s.clearColor(ut,ot,Ut,It),q.copy(wt))},reset:function(){H=!1,rt=null,q.set(-1,0,0,0)}}}function n(){let H=!1,wt=!1,rt=null,q=null,ut=null;return{setReversed:function(ot){if(wt!==ot){const Ut=t.get("EXT_clip_control");wt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);const It=ut;ut=null,this.setClear(It)}wt=ot},getReversed:function(){return wt},setTest:function(ot){ot?k(s.DEPTH_TEST):nt(s.DEPTH_TEST)},setMask:function(ot){rt!==ot&&!H&&(s.depthMask(ot),rt=ot)},setFunc:function(ot){if(wt&&(ot=xM[ot]),q!==ot){switch(ot){case cl:s.depthFunc(s.NEVER);break;case hl:s.depthFunc(s.ALWAYS);break;case ul:s.depthFunc(s.LESS);break;case Us:s.depthFunc(s.LEQUAL);break;case dl:s.depthFunc(s.EQUAL);break;case fl:s.depthFunc(s.GEQUAL);break;case pl:s.depthFunc(s.GREATER);break;case ml:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}q=ot}},setLocked:function(ot){H=ot},setClear:function(ot){ut!==ot&&(wt&&(ot=1-ot),s.clearDepth(ot),ut=ot)},reset:function(){H=!1,rt=null,q=null,ut=null,wt=!1}}}function i(){let H=!1,wt=null,rt=null,q=null,ut=null,ot=null,Ut=null,It=null,Jt=null;return{setTest:function(jt){H||(jt?k(s.STENCIL_TEST):nt(s.STENCIL_TEST))},setMask:function(jt){wt!==jt&&!H&&(s.stencilMask(jt),wt=jt)},setFunc:function(jt,ue,Ce){(rt!==jt||q!==ue||ut!==Ce)&&(s.stencilFunc(jt,ue,Ce),rt=jt,q=ue,ut=Ce)},setOp:function(jt,ue,Ce){(ot!==jt||Ut!==ue||It!==Ce)&&(s.stencilOp(jt,ue,Ce),ot=jt,Ut=ue,It=Ce)},setLocked:function(jt){H=jt},setClear:function(jt){Jt!==jt&&(s.clearStencil(jt),Jt=jt)},reset:function(){H=!1,wt=null,rt=null,q=null,ut=null,ot=null,Ut=null,It=null,Jt=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,x=null,M=null,L=null,b=null,A=new zt(0,0,0),N=0,E=!1,v=null,R=null,P=null,O=null,B=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,Y=0;const F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=Y>=1):F.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=Y>=2);let K=null,Z={};const st=s.getParameter(s.SCISSOR_BOX),dt=s.getParameter(s.VIEWPORT),ft=new de().fromArray(st),I=new de().fromArray(dt);function V(H,wt,rt,q){const ut=new Uint8Array(4),ot=s.createTexture();s.bindTexture(H,ot),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<rt;Ut++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(wt,0,s.RGBA,1,1,q,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(wt+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return ot}const at={};at[s.TEXTURE_2D]=V(s.TEXTURE_2D,s.TEXTURE_2D,1),at[s.TEXTURE_CUBE_MAP]=V(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[s.TEXTURE_2D_ARRAY]=V(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),at[s.TEXTURE_3D]=V(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(s.DEPTH_TEST),o.setFunc(Us),pt(!1),Tt(Dc),k(s.CULL_FACE),S(Ci);function k(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function nt(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function mt(H,wt){return u[H]!==wt?(s.bindFramebuffer(H,wt),u[H]=wt,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=wt),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=wt),!0):!1}function Q(H,wt){let rt=f,q=!1;if(H){rt=d.get(wt),rt===void 0&&(rt=[],d.set(wt,rt));const ut=H.textures;if(rt.length!==ut.length||rt[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,Ut=ut.length;ot<Ut;ot++)rt[ot]=s.COLOR_ATTACHMENT0+ot;rt.length=ut.length,q=!0}}else rt[0]!==s.BACK&&(rt[0]=s.BACK,q=!0);q&&s.drawBuffers(rt)}function bt(H){return g!==H?(s.useProgram(H),g=H,!0):!1}const j={[Gi]:s.FUNC_ADD,[tf]:s.FUNC_SUBTRACT,[ef]:s.FUNC_REVERSE_SUBTRACT};j[nf]=s.MIN,j[sf]=s.MAX;const tt={[rf]:s.ZERO,[of]:s.ONE,[af]:s.SRC_COLOR,[al]:s.SRC_ALPHA,[ff]:s.SRC_ALPHA_SATURATE,[uf]:s.DST_COLOR,[cf]:s.DST_ALPHA,[lf]:s.ONE_MINUS_SRC_COLOR,[ll]:s.ONE_MINUS_SRC_ALPHA,[df]:s.ONE_MINUS_DST_COLOR,[hf]:s.ONE_MINUS_DST_ALPHA,[pf]:s.CONSTANT_COLOR,[mf]:s.ONE_MINUS_CONSTANT_COLOR,[gf]:s.CONSTANT_ALPHA,[_f]:s.ONE_MINUS_CONSTANT_ALPHA};function S(H,wt,rt,q,ut,ot,Ut,It,Jt,jt){if(H===Ci){_===!0&&(nt(s.BLEND),_=!1);return}if(_===!1&&(k(s.BLEND),_=!0),H!==Qd){if(H!==m||jt!==E){if((p!==Gi||M!==Gi)&&(s.blendEquation(s.FUNC_ADD),p=Gi,M=Gi),jt)switch(H){case Cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ic:s.blendFunc(s.ONE,s.ONE);break;case Nc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ic:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Nc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,x=null,L=null,b=null,A.set(0,0,0),N=0,m=H,E=jt}return}ut=ut||wt,ot=ot||rt,Ut=Ut||q,(wt!==p||ut!==M)&&(s.blendEquationSeparate(j[wt],j[ut]),p=wt,M=ut),(rt!==y||q!==x||ot!==L||Ut!==b)&&(s.blendFuncSeparate(tt[rt],tt[q],tt[ot],tt[Ut]),y=rt,x=q,L=ot,b=Ut),(It.equals(A)===!1||Jt!==N)&&(s.blendColor(It.r,It.g,It.b,Jt),A.copy(It),N=Jt),m=H,E=!1}function Et(H,wt){H.side===Ze?nt(s.CULL_FACE):k(s.CULL_FACE);let rt=H.side===Xe;wt&&(rt=!rt),pt(rt),H.blending===Cs&&H.transparent===!1?S(Ci):S(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const q=H.stencilWrite;a.setTest(q),q&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),At(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?k(s.SAMPLE_ALPHA_TO_COVERAGE):nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function pt(H){v!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),v=H)}function Tt(H){H!==Zd?(k(s.CULL_FACE),H!==R&&(H===Dc?s.cullFace(s.BACK):H===Jd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):nt(s.CULL_FACE),R=H}function ct(H){H!==P&&(U&&s.lineWidth(H),P=H)}function At(H,wt,rt){H?(k(s.POLYGON_OFFSET_FILL),(O!==wt||B!==rt)&&(s.polygonOffset(wt,rt),O=wt,B=rt)):nt(s.POLYGON_OFFSET_FILL)}function _t(H){H?k(s.SCISSOR_TEST):nt(s.SCISSOR_TEST)}function C(H){H===void 0&&(H=s.TEXTURE0+z-1),K!==H&&(s.activeTexture(H),K=H)}function T(H,wt,rt){rt===void 0&&(K===null?rt=s.TEXTURE0+z-1:rt=K);let q=Z[rt];q===void 0&&(q={type:void 0,texture:void 0},Z[rt]=q),(q.type!==H||q.texture!==wt)&&(K!==rt&&(s.activeTexture(rt),K=rt),s.bindTexture(H,wt||at[H]),q.type=H,q.texture=wt)}function W(){const H=Z[K];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function et(){try{s.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ht(){try{s.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function it(){try{s.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Dt(){try{s.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(){try{s.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function St(){try{s.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Gt(){try{s.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{s.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{s.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ht(){try{s.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ft(H){ft.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),ft.copy(H))}function Pt(H){I.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),I.copy(H))}function ne(H,wt){let rt=c.get(wt);rt===void 0&&(rt=new WeakMap,c.set(wt,rt));let q=rt.get(H);q===void 0&&(q=s.getUniformBlockIndex(wt,H.name),rt.set(H,q))}function Zt(H,wt){const q=c.get(wt).get(H);l.get(wt)!==q&&(s.uniformBlockBinding(wt,q,H.__bindingPointIndex),l.set(wt,q))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},K=null,Z={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,x=null,M=null,L=null,b=null,A=new zt(0,0,0),N=0,E=!1,v=null,R=null,P=null,O=null,B=null,ft.set(0,0,s.canvas.width,s.canvas.height),I.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:k,disable:nt,bindFramebuffer:mt,drawBuffers:Q,useProgram:bt,setBlending:S,setMaterial:Et,setFlipSided:pt,setCullFace:Tt,setLineWidth:ct,setPolygonOffset:At,setScissorTest:_t,activeTexture:C,bindTexture:T,unbindTexture:W,compressedTexImage2D:et,compressedTexImage3D:ht,texImage2D:vt,texImage3D:Ht,updateUBOMapping:ne,uniformBlockBinding:Zt,texStorage2D:Gt,texStorage3D:lt,texSubImage2D:it,texSubImage3D:Dt,compressedTexSubImage2D:yt,compressedTexSubImage3D:St,scissor:Ft,viewport:Pt,reset:le}}function SM(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return f?new OffscreenCanvas(C,T):wr("canvas")}function _(C,T,W){let et=1;const ht=_t(C);if((ht.width>W||ht.height>W)&&(et=W/Math.max(ht.width,ht.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const it=Math.floor(et*ht.width),Dt=Math.floor(et*ht.height);u===void 0&&(u=g(it,Dt));const yt=T?g(it,Dt):u;return yt.width=it,yt.height=Dt,yt.getContext("2d").drawImage(C,0,0,it,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+it+"x"+Dt+")."),yt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(C,T,W,et,ht=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let it=T;if(T===s.RED&&(W===s.FLOAT&&(it=s.R32F),W===s.HALF_FLOAT&&(it=s.R16F),W===s.UNSIGNED_BYTE&&(it=s.R8)),T===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(it=s.R8UI),W===s.UNSIGNED_SHORT&&(it=s.R16UI),W===s.UNSIGNED_INT&&(it=s.R32UI),W===s.BYTE&&(it=s.R8I),W===s.SHORT&&(it=s.R16I),W===s.INT&&(it=s.R32I)),T===s.RG&&(W===s.FLOAT&&(it=s.RG32F),W===s.HALF_FLOAT&&(it=s.RG16F),W===s.UNSIGNED_BYTE&&(it=s.RG8)),T===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(it=s.RG8UI),W===s.UNSIGNED_SHORT&&(it=s.RG16UI),W===s.UNSIGNED_INT&&(it=s.RG32UI),W===s.BYTE&&(it=s.RG8I),W===s.SHORT&&(it=s.RG16I),W===s.INT&&(it=s.RG32I)),T===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(it=s.RGB8UI),W===s.UNSIGNED_SHORT&&(it=s.RGB16UI),W===s.UNSIGNED_INT&&(it=s.RGB32UI),W===s.BYTE&&(it=s.RGB8I),W===s.SHORT&&(it=s.RGB16I),W===s.INT&&(it=s.RGB32I)),T===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),W===s.UNSIGNED_INT&&(it=s.RGBA32UI),W===s.BYTE&&(it=s.RGBA8I),W===s.SHORT&&(it=s.RGBA16I),W===s.INT&&(it=s.RGBA32I)),T===s.RGB&&W===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),T===s.RGBA){const Dt=ht?qo:ae.getTransfer(et);W===s.FLOAT&&(it=s.RGBA32F),W===s.HALF_FLOAT&&(it=s.RGBA16F),W===s.UNSIGNED_BYTE&&(it=Dt===ge?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function M(C,T){let W;return C?T===null||T===qi||T===Bs?W=s.DEPTH24_STENCIL8:T===Cn?W=s.DEPTH32F_STENCIL8:T===Tr&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qi||T===Bs?W=s.DEPTH_COMPONENT24:T===Cn?W=s.DEPTH_COMPONENT32F:T===Tr&&(W=s.DEPTH_COMPONENT16),W}function L(C,T){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==an&&C.minFilter!==mn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function b(C){const T=C.target;T.removeEventListener("dispose",b),N(T),T.isVideoTexture&&h.delete(T)}function A(C){const T=C.target;T.removeEventListener("dispose",A),v(T)}function N(C){const T=n.get(C);if(T.__webglInit===void 0)return;const W=C.source,et=d.get(W);if(et){const ht=et[T.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&E(C),Object.keys(et).length===0&&d.delete(W)}n.remove(C)}function E(C){const T=n.get(C);s.deleteTexture(T.__webglTexture);const W=C.source,et=d.get(W);delete et[T.__cacheKey],o.memory.textures--}function v(C){const T=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(T.__webglFramebuffer[et]))for(let ht=0;ht<T.__webglFramebuffer[et].length;ht++)s.deleteFramebuffer(T.__webglFramebuffer[et][ht]);else s.deleteFramebuffer(T.__webglFramebuffer[et]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[et])}else{if(Array.isArray(T.__webglFramebuffer))for(let et=0;et<T.__webglFramebuffer.length;et++)s.deleteFramebuffer(T.__webglFramebuffer[et]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let et=0;et<T.__webglColorRenderbuffer.length;et++)T.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[et]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const W=C.textures;for(let et=0,ht=W.length;et<ht;et++){const it=n.get(W[et]);it.__webglTexture&&(s.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(W[et])}n.remove(C)}let R=0;function P(){R=0}function O(){const C=R;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),R+=1,C}function B(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function z(C,T){const W=n.get(C);if(C.isVideoTexture&&ct(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){const et=C.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(W,C,T);return}}e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+T)}function U(C,T){const W=n.get(C);if(C.version>0&&W.__version!==C.version){I(W,C,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+T)}function Y(C,T){const W=n.get(C);if(C.version>0&&W.__version!==C.version){I(W,C,T);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+T)}function F(C,T){const W=n.get(C);if(C.version>0&&W.__version!==C.version){V(W,C,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+T)}const K={[Xi]:s.REPEAT,[Ai]:s.CLAMP_TO_EDGE,[Xo]:s.MIRRORED_REPEAT},Z={[an]:s.NEAREST,[Tu]:s.NEAREST_MIPMAP_NEAREST,[dr]:s.NEAREST_MIPMAP_LINEAR,[mn]:s.LINEAR,[No]:s.LINEAR_MIPMAP_NEAREST,[oi]:s.LINEAR_MIPMAP_LINEAR},st={[Df]:s.NEVER,[Bf]:s.ALWAYS,[If]:s.LESS,[Ou]:s.LEQUAL,[Nf]:s.EQUAL,[Ff]:s.GEQUAL,[Uf]:s.GREATER,[Of]:s.NOTEQUAL};function dt(C,T){if(T.type===Cn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===mn||T.magFilter===No||T.magFilter===dr||T.magFilter===oi||T.minFilter===mn||T.minFilter===No||T.minFilter===dr||T.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,K[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,K[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,K[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Z[T.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Z[T.minFilter]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,st[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===an||T.minFilter!==dr&&T.minFilter!==oi||T.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ft(C,T){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",b));const et=T.source;let ht=d.get(et);ht===void 0&&(ht={},d.set(et,ht));const it=B(T);if(it!==C.__cacheKey){ht[it]===void 0&&(ht[it]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ht[it].usedTimes++;const Dt=ht[C.__cacheKey];Dt!==void 0&&(ht[C.__cacheKey].usedTimes--,Dt.usedTimes===0&&E(T)),C.__cacheKey=it,C.__webglTexture=ht[it].texture}return W}function I(C,T,W){let et=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=s.TEXTURE_3D);const ht=ft(C,T),it=T.source;e.bindTexture(et,C.__webglTexture,s.TEXTURE0+W);const Dt=n.get(it);if(it.version!==Dt.__version||ht===!0){e.activeTexture(s.TEXTURE0+W);const yt=ae.getPrimaries(ae.workingColorSpace),St=T.colorSpace===Ti?null:ae.getPrimaries(T.colorSpace),Gt=T.colorSpace===Ti||yt===St?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let lt=_(T.image,!1,i.maxTextureSize);lt=At(T,lt);const vt=r.convert(T.format,T.colorSpace),Ht=r.convert(T.type);let Ft=x(T.internalFormat,vt,Ht,T.colorSpace,T.isVideoTexture);dt(et,T);let Pt;const ne=T.mipmaps,Zt=T.isVideoTexture!==!0,le=Dt.__version===void 0||ht===!0,H=it.dataReady,wt=L(T,lt);if(T.isDepthTexture)Ft=M(T.format===ks,T.type),le&&(Zt?e.texStorage2D(s.TEXTURE_2D,1,Ft,lt.width,lt.height):e.texImage2D(s.TEXTURE_2D,0,Ft,lt.width,lt.height,0,vt,Ht,null));else if(T.isDataTexture)if(ne.length>0){Zt&&le&&e.texStorage2D(s.TEXTURE_2D,wt,Ft,ne[0].width,ne[0].height);for(let rt=0,q=ne.length;rt<q;rt++)Pt=ne[rt],Zt?H&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Pt.width,Pt.height,vt,Ht,Pt.data):e.texImage2D(s.TEXTURE_2D,rt,Ft,Pt.width,Pt.height,0,vt,Ht,Pt.data);T.generateMipmaps=!1}else Zt?(le&&e.texStorage2D(s.TEXTURE_2D,wt,Ft,lt.width,lt.height),H&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt.width,lt.height,vt,Ht,lt.data)):e.texImage2D(s.TEXTURE_2D,0,Ft,lt.width,lt.height,0,vt,Ht,lt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Zt&&le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,wt,Ft,ne[0].width,ne[0].height,lt.depth);for(let rt=0,q=ne.length;rt<q;rt++)if(Pt=ne[rt],T.format!==yn)if(vt!==null)if(Zt){if(H)if(T.layerUpdates.size>0){const ut=Dh(Pt.width,Pt.height,T.format,T.type);for(const ot of T.layerUpdates){const Ut=Pt.data.subarray(ot*ut/Pt.data.BYTES_PER_ELEMENT,(ot+1)*ut/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,ot,Pt.width,Pt.height,1,vt,Ut)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,Pt.width,Pt.height,lt.depth,vt,Pt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,Ft,Pt.width,Pt.height,lt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?H&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,Pt.width,Pt.height,lt.depth,vt,Ht,Pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,Ft,Pt.width,Pt.height,lt.depth,0,vt,Ht,Pt.data)}else{Zt&&le&&e.texStorage2D(s.TEXTURE_2D,wt,Ft,ne[0].width,ne[0].height);for(let rt=0,q=ne.length;rt<q;rt++)Pt=ne[rt],T.format!==yn?vt!==null?Zt?H&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,Pt.width,Pt.height,vt,Pt.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,Ft,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?H&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Pt.width,Pt.height,vt,Ht,Pt.data):e.texImage2D(s.TEXTURE_2D,rt,Ft,Pt.width,Pt.height,0,vt,Ht,Pt.data)}else if(T.isDataArrayTexture)if(Zt){if(le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,wt,Ft,lt.width,lt.height,lt.depth),H)if(T.layerUpdates.size>0){const rt=Dh(lt.width,lt.height,T.format,T.type);for(const q of T.layerUpdates){const ut=lt.data.subarray(q*rt/lt.data.BYTES_PER_ELEMENT,(q+1)*rt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,q,lt.width,lt.height,1,vt,Ht,ut)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,vt,Ht,lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ft,lt.width,lt.height,lt.depth,0,vt,Ht,lt.data);else if(T.isData3DTexture)Zt?(le&&e.texStorage3D(s.TEXTURE_3D,wt,Ft,lt.width,lt.height,lt.depth),H&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,vt,Ht,lt.data)):e.texImage3D(s.TEXTURE_3D,0,Ft,lt.width,lt.height,lt.depth,0,vt,Ht,lt.data);else if(T.isFramebufferTexture){if(le)if(Zt)e.texStorage2D(s.TEXTURE_2D,wt,Ft,lt.width,lt.height);else{let rt=lt.width,q=lt.height;for(let ut=0;ut<wt;ut++)e.texImage2D(s.TEXTURE_2D,ut,Ft,rt,q,0,vt,Ht,null),rt>>=1,q>>=1}}else if(ne.length>0){if(Zt&&le){const rt=_t(ne[0]);e.texStorage2D(s.TEXTURE_2D,wt,Ft,rt.width,rt.height)}for(let rt=0,q=ne.length;rt<q;rt++)Pt=ne[rt],Zt?H&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,vt,Ht,Pt):e.texImage2D(s.TEXTURE_2D,rt,Ft,vt,Ht,Pt);T.generateMipmaps=!1}else if(Zt){if(le){const rt=_t(lt);e.texStorage2D(s.TEXTURE_2D,wt,Ft,rt.width,rt.height)}H&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,Ht,lt)}else e.texImage2D(s.TEXTURE_2D,0,Ft,vt,Ht,lt);m(T)&&p(et),Dt.__version=it.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function V(C,T,W){if(T.image.length!==6)return;const et=ft(C,T),ht=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+W);const it=n.get(ht);if(ht.version!==it.__version||et===!0){e.activeTexture(s.TEXTURE0+W);const Dt=ae.getPrimaries(ae.workingColorSpace),yt=T.colorSpace===Ti?null:ae.getPrimaries(T.colorSpace),St=T.colorSpace===Ti||Dt===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Gt=T.isCompressedTexture||T.image[0].isCompressedTexture,lt=T.image[0]&&T.image[0].isDataTexture,vt=[];for(let q=0;q<6;q++)!Gt&&!lt?vt[q]=_(T.image[q],!0,i.maxCubemapSize):vt[q]=lt?T.image[q].image:T.image[q],vt[q]=At(T,vt[q]);const Ht=vt[0],Ft=r.convert(T.format,T.colorSpace),Pt=r.convert(T.type),ne=x(T.internalFormat,Ft,Pt,T.colorSpace),Zt=T.isVideoTexture!==!0,le=it.__version===void 0||et===!0,H=ht.dataReady;let wt=L(T,Ht);dt(s.TEXTURE_CUBE_MAP,T);let rt;if(Gt){Zt&&le&&e.texStorage2D(s.TEXTURE_CUBE_MAP,wt,ne,Ht.width,Ht.height);for(let q=0;q<6;q++){rt=vt[q].mipmaps;for(let ut=0;ut<rt.length;ut++){const ot=rt[ut];T.format!==yn?Ft!==null?Zt?H&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut,0,0,ot.width,ot.height,Ft,ot.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut,ne,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut,0,0,ot.width,ot.height,Ft,Pt,ot.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut,ne,ot.width,ot.height,0,Ft,Pt,ot.data)}}}else{if(rt=T.mipmaps,Zt&&le){rt.length>0&&wt++;const q=_t(vt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,wt,ne,q.width,q.height)}for(let q=0;q<6;q++)if(lt){Zt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,vt[q].width,vt[q].height,Ft,Pt,vt[q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,ne,vt[q].width,vt[q].height,0,Ft,Pt,vt[q].data);for(let ut=0;ut<rt.length;ut++){const Ut=rt[ut].image[q].image;Zt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut+1,0,0,Ut.width,Ut.height,Ft,Pt,Ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut+1,ne,Ut.width,Ut.height,0,Ft,Pt,Ut.data)}}else{Zt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Ft,Pt,vt[q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,ne,Ft,Pt,vt[q]);for(let ut=0;ut<rt.length;ut++){const ot=rt[ut];Zt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut+1,0,0,Ft,Pt,ot.image[q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut+1,ne,Ft,Pt,ot.image[q])}}}m(T)&&p(s.TEXTURE_CUBE_MAP),it.__version=ht.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function at(C,T,W,et,ht,it){const Dt=r.convert(W.format,W.colorSpace),yt=r.convert(W.type),St=x(W.internalFormat,Dt,yt,W.colorSpace),Gt=n.get(T),lt=n.get(W);if(lt.__renderTarget=T,!Gt.__hasExternalTextures){const vt=Math.max(1,T.width>>it),Ht=Math.max(1,T.height>>it);ht===s.TEXTURE_3D||ht===s.TEXTURE_2D_ARRAY?e.texImage3D(ht,it,St,vt,Ht,T.depth,0,Dt,yt,null):e.texImage2D(ht,it,St,vt,Ht,0,Dt,yt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),Tt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,ht,lt.__webglTexture,0,pt(T)):(ht===s.TEXTURE_2D||ht>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,ht,lt.__webglTexture,it),e.bindFramebuffer(s.FRAMEBUFFER,null)}function k(C,T,W){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){const et=T.depthTexture,ht=et&&et.isDepthTexture?et.type:null,it=M(T.stencilBuffer,ht),Dt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=pt(T);Tt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,yt,it,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,yt,it,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,it,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,C)}else{const et=T.textures;for(let ht=0;ht<et.length;ht++){const it=et[ht],Dt=r.convert(it.format,it.colorSpace),yt=r.convert(it.type),St=x(it.internalFormat,Dt,yt,it.colorSpace),Gt=pt(T);W&&Tt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt,St,T.width,T.height):Tt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Gt,St,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,St,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function nt(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(T.depthTexture);et.__renderTarget=T,(!et.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),z(T.depthTexture,0);const ht=et.__webglTexture,it=pt(T);if(T.depthTexture.format===Ls)Tt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ht,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ht,0);else if(T.depthTexture.format===ks)Tt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ht,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function mt(C){const T=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const et=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){const ht=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",ht)};et.addEventListener("dispose",ht),T.__depthDisposeCallback=ht}T.__boundDepthTexture=et}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");nt(T.__webglFramebuffer,C)}else if(W){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=s.createRenderbuffer(),k(T.__webglDepthbuffer[et],C,!1);else{const ht=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=T.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,it)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),k(T.__webglDepthbuffer,C,!1);else{const et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Q(C,T,W){const et=n.get(C);T!==void 0&&at(et.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&mt(C)}function bt(C){const T=C.texture,W=n.get(C),et=n.get(T);C.addEventListener("dispose",A);const ht=C.textures,it=C.isWebGLCubeRenderTarget===!0,Dt=ht.length>1;if(Dt||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=T.version,o.memory.textures++),it){W.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[yt]=[];for(let St=0;St<T.mipmaps.length;St++)W.__webglFramebuffer[yt][St]=s.createFramebuffer()}else W.__webglFramebuffer[yt]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let yt=0;yt<T.mipmaps.length;yt++)W.__webglFramebuffer[yt]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let yt=0,St=ht.length;yt<St;yt++){const Gt=n.get(ht[yt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&Tt(C)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let yt=0;yt<ht.length;yt++){const St=ht[yt];W.__webglColorRenderbuffer[yt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[yt]);const Gt=r.convert(St.format,St.colorSpace),lt=r.convert(St.type),vt=x(St.internalFormat,Gt,lt,St.colorSpace,C.isXRRenderTarget===!0),Ht=pt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht,vt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,W.__webglColorRenderbuffer[yt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),k(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(it){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),dt(s.TEXTURE_CUBE_MAP,T);for(let yt=0;yt<6;yt++)if(T.mipmaps&&T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)at(W.__webglFramebuffer[yt][St],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,St);else at(W.__webglFramebuffer[yt],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(T)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let yt=0,St=ht.length;yt<St;yt++){const Gt=ht[yt],lt=n.get(Gt);e.bindTexture(s.TEXTURE_2D,lt.__webglTexture),dt(s.TEXTURE_2D,Gt),at(W.__webglFramebuffer,C,Gt,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,0),m(Gt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let yt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(yt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(yt,et.__webglTexture),dt(yt,T),T.mipmaps&&T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)at(W.__webglFramebuffer[St],C,T,s.COLOR_ATTACHMENT0,yt,St);else at(W.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,yt,0);m(T)&&p(yt),e.unbindTexture()}C.depthBuffer&&mt(C)}function j(C){const T=C.textures;for(let W=0,et=T.length;W<et;W++){const ht=T[W];if(m(ht)){const it=y(C),Dt=n.get(ht).__webglTexture;e.bindTexture(it,Dt),p(it),e.unbindTexture()}}}const tt=[],S=[];function Et(C){if(C.samples>0){if(Tt(C)===!1){const T=C.textures,W=C.width,et=C.height;let ht=s.COLOR_BUFFER_BIT;const it=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=n.get(C),yt=T.length>1;if(yt)for(let St=0;St<T.length;St++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let St=0;St<T.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ht|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ht|=s.STENCIL_BUFFER_BIT)),yt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[St]);const Gt=n.get(T[St]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Gt,0)}s.blitFramebuffer(0,0,W,et,0,0,W,et,ht,s.NEAREST),l===!0&&(tt.length=0,S.length=0,tt.push(s.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.resolveDepthBuffer===!1&&(tt.push(it),S.push(it),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,S)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),yt)for(let St=0;St<T.length;St++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[St]);const Gt=n.get(T[St]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,Gt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function pt(C){return Math.min(i.maxSamples,C.samples)}function Tt(C){const T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ct(C){const T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function At(C,T){const W=C.colorSpace,et=C.format,ht=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==$e&&W!==Ti&&(ae.getTransfer(W)===ge?(et!==yn||ht!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),T}function _t(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=P,this.setTexture2D=z,this.setTexture2DArray=U,this.setTexture3D=Y,this.setTextureCube=F,this.rebindTextures=Q,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Tt}function bM(s,t){function e(n,i=Ti){let r;const o=ae.getTransfer(i);if(n===ui)return s.UNSIGNED_BYTE;if(n===lc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===wu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Eu)return s.BYTE;if(n===Au)return s.SHORT;if(n===Tr)return s.UNSIGNED_SHORT;if(n===ac)return s.INT;if(n===qi)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===Nr)return s.HALF_FLOAT;if(n===Ru)return s.ALPHA;if(n===Cu)return s.RGB;if(n===yn)return s.RGBA;if(n===Lu)return s.LUMINANCE;if(n===Pu)return s.LUMINANCE_ALPHA;if(n===Ls)return s.DEPTH_COMPONENT;if(n===ks)return s.DEPTH_STENCIL;if(n===hc)return s.RED;if(n===uc)return s.RED_INTEGER;if(n===Du)return s.RG;if(n===dc)return s.RG_INTEGER;if(n===fc)return s.RGBA_INTEGER;if(n===Uo||n===Oo||n===Fo||n===Bo)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===Ml||n===xl||n===yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===bl||n===Tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===bl)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===El||n===Al||n===wl||n===Rl||n===Cl||n===Ll||n===Pl||n===Dl||n===Il||n===Nl||n===Ul||n===Ol||n===Fl||n===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===kl||n===zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Iu||n===Hl||n===Gl||n===Vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const TM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,EM=`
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

}`;class AM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ue,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new kn({vertexShader:TM,fragmentShader:EM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ct(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wM extends Qi{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new AM,m=e.getContextAttributes();let p=null,y=null;const x=[],M=[],L=new gt;let b=null;const A=new on;A.viewport=new de;const N=new on;N.viewport=new de;const E=[A,N],v=new Bm;let R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let V=x[I];return V===void 0&&(V=new Da,x[I]=V),V.getTargetRaySpace()},this.getControllerGrip=function(I){let V=x[I];return V===void 0&&(V=new Da,x[I]=V),V.getGripSpace()},this.getHand=function(I){let V=x[I];return V===void 0&&(V=new Da,x[I]=V),V.getHandSpace()};function O(I){const V=M.indexOf(I.inputSource);if(V===-1)return;const at=x[V];at!==void 0&&(at.update(I.inputSource,I.frame,c||o),at.dispatchEvent({type:I.type,data:I.inputSource}))}function B(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",z);for(let I=0;I<x.length;I++){const V=M[I];V!==null&&(M[I]=null,x[I].disconnect(V))}R=null,P=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,y=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(I){if(i=I,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",B),i.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,k=null,nt=null;m.depth&&(nt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=m.stencil?ks:Ls,k=m.stencil?Bs:qi);const mt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(mt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Yi(d.textureWidth,d.textureHeight,{format:yn,type:ui,depthTexture:new ed(d.textureWidth,d.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const at={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,at),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Yi(f.framebufferWidth,f.framebufferHeight,{format:yn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ft.setContext(i),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(I){for(let V=0;V<I.removed.length;V++){const at=I.removed[V],k=M.indexOf(at);k>=0&&(M[k]=null,x[k].disconnect(at))}for(let V=0;V<I.added.length;V++){const at=I.added[V];let k=M.indexOf(at);if(k===-1){for(let mt=0;mt<x.length;mt++)if(mt>=M.length){M.push(at),k=mt;break}else if(M[mt]===null){M[mt]=at,k=mt;break}if(k===-1)break}const nt=x[k];nt&&nt.connect(at)}}const U=new D,Y=new D;function F(I,V,at){U.setFromMatrixPosition(V.matrixWorld),Y.setFromMatrixPosition(at.matrixWorld);const k=U.distanceTo(Y),nt=V.projectionMatrix.elements,mt=at.projectionMatrix.elements,Q=nt[14]/(nt[10]-1),bt=nt[14]/(nt[10]+1),j=(nt[9]+1)/nt[5],tt=(nt[9]-1)/nt[5],S=(nt[8]-1)/nt[0],Et=(mt[8]+1)/mt[0],pt=Q*S,Tt=Q*Et,ct=k/(-S+Et),At=ct*-S;if(V.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(At),I.translateZ(ct),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),nt[10]===-1)I.projectionMatrix.copy(V.projectionMatrix),I.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const _t=Q+ct,C=bt+ct,T=pt-At,W=Tt+(k-At),et=j*bt/C*_t,ht=tt*bt/C*_t;I.projectionMatrix.makePerspective(T,W,et,ht,_t,C),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function K(I,V){V===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(V.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(i===null)return;let V=I.near,at=I.far;_.texture!==null&&(_.depthNear>0&&(V=_.depthNear),_.depthFar>0&&(at=_.depthFar)),v.near=N.near=A.near=V,v.far=N.far=A.far=at,(R!==v.near||P!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,P=v.far),A.layers.mask=I.layers.mask|2,N.layers.mask=I.layers.mask|4,v.layers.mask=A.layers.mask|N.layers.mask;const k=I.parent,nt=v.cameras;K(v,k);for(let mt=0;mt<nt.length;mt++)K(nt[mt],k);nt.length===2?F(v,A,N):v.projectionMatrix.copy(A.projectionMatrix),Z(I,v,k)};function Z(I,V,at){at===null?I.matrix.copy(V.matrixWorld):(I.matrix.copy(at.matrixWorld),I.matrix.invert(),I.matrix.multiply(V.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(V.projectionMatrix),I.projectionMatrixInverse.copy(V.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=zs*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(I){l=I,d!==null&&(d.fixedFoveation=I),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=I)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let st=null;function dt(I,V){if(h=V.getViewerPose(c||o),g=V,h!==null){const at=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let k=!1;at.length!==v.cameras.length&&(v.cameras.length=0,k=!0);for(let Q=0;Q<at.length;Q++){const bt=at[Q];let j=null;if(f!==null)j=f.getViewport(bt);else{const S=u.getViewSubImage(d,bt);j=S.viewport,Q===0&&(t.setRenderTargetTextures(y,S.colorTexture,d.ignoreDepthValues?void 0:S.depthStencilTexture),t.setRenderTarget(y))}let tt=E[Q];tt===void 0&&(tt=new on,tt.layers.enable(Q),tt.viewport=new de,E[Q]=tt),tt.matrix.fromArray(bt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(bt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(j.x,j.y,j.width,j.height),Q===0&&(v.matrix.copy(tt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),k===!0&&v.cameras.push(tt)}const nt=i.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Q=u.getDepthInformation(at[0]);Q&&Q.isValid&&Q.texture&&_.init(t,Q,i.renderState)}}for(let at=0;at<x.length;at++){const k=M[at],nt=x[at];k!==null&&nt!==void 0&&nt.update(k,V,c||o)}st&&st(I,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),g=null}const ft=new pd;ft.setAnimationLoop(dt),this.setAnimationLoop=function(I){st=I},this.dispose=function(){}}}const Fi=new Bn,RM=new qt;function CM(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,M=y.envMapRotation;x&&(m.envMap.value=x,Fi.copy(M),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),m.envMapRotation.value.setFromMatrix4(RM.makeRotationFromEuler(Fi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function LM(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const M=x.program;n.uniformBlockBinding(y,M)}function c(y,x){let M=i[y.id];M===void 0&&(g(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",m));const L=x.program;n.updateUBOMapping(y,L);const b=t.render.frame;r[y.id]!==b&&(d(y),r[y.id]=b)}function h(y){const x=u();y.__bindingPointIndex=x;const M=s.createBuffer(),L=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,L,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,M),M}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=i[y.id],M=y.uniforms,L=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let b=0,A=M.length;b<A;b++){const N=Array.isArray(M[b])?M[b]:[M[b]];for(let E=0,v=N.length;E<v;E++){const R=N[E];if(f(R,b,E,L)===!0){const P=R.__offset,O=Array.isArray(R.value)?R.value:[R.value];let B=0;for(let z=0;z<O.length;z++){const U=O[z],Y=_(U);typeof U=="number"||typeof U=="boolean"?(R.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,P+B,R.__data)):U.isMatrix3?(R.__data[0]=U.elements[0],R.__data[1]=U.elements[1],R.__data[2]=U.elements[2],R.__data[3]=0,R.__data[4]=U.elements[3],R.__data[5]=U.elements[4],R.__data[6]=U.elements[5],R.__data[7]=0,R.__data[8]=U.elements[6],R.__data[9]=U.elements[7],R.__data[10]=U.elements[8],R.__data[11]=0):(U.toArray(R.__data,B),B+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,x,M,L){const b=y.value,A=x+"_"+M;if(L[A]===void 0)return typeof b=="number"||typeof b=="boolean"?L[A]=b:L[A]=b.clone(),!0;{const N=L[A];if(typeof b=="number"||typeof b=="boolean"){if(N!==b)return L[A]=b,!0}else if(N.equals(b)===!1)return N.copy(b),!0}return!1}function g(y){const x=y.uniforms;let M=0;const L=16;for(let A=0,N=x.length;A<N;A++){const E=Array.isArray(x[A])?x[A]:[x[A]];for(let v=0,R=E.length;v<R;v++){const P=E[v],O=Array.isArray(P.value)?P.value:[P.value];for(let B=0,z=O.length;B<z;B++){const U=O[B],Y=_(U),F=M%L,K=F%Y.boundary,Z=F+K;M+=K,Z!==0&&L-Z<Y.storage&&(M+=L-Z),P.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=Y.storage}}}const b=M%L;return b>0&&(M+=L-b),y.__size=M,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class PM{constructor(t={}){const{canvas:e=ep(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this.toneMapping=Li,this.toneMappingExposure=1;const M=this;let L=!1,b=0,A=0,N=null,E=-1,v=null;const R=new de,P=new de;let O=null;const B=new zt(0);let z=0,U=e.width,Y=e.height,F=1,K=null,Z=null;const st=new de(0,0,U,Y),dt=new de(0,0,U,Y);let ft=!1;const I=new _c;let V=!1,at=!1;this.transmissionResolutionScale=1;const k=new qt,nt=new qt,mt=new D,Q=new de,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function tt(){return N===null?F:1}let S=n;function Et(w,G){return e.getContext(w,G)}try{const w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${oc}`),e.addEventListener("webglcontextlost",q,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ot,!1),S===null){const G="webgl2";if(S=Et(G,w),S===null)throw Et(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let pt,Tt,ct,At,_t,C,T,W,et,ht,it,Dt,yt,St,Gt,lt,vt,Ht,Ft,Pt,ne,Zt,le,H;function wt(){pt=new H_(S),pt.init(),Zt=new bM(S,pt),Tt=new N_(S,pt,t,Zt),ct=new yM(S,pt),Tt.reverseDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),At=new W_(S),_t=new lM,C=new SM(S,pt,ct,_t,Tt,Zt,At),T=new O_(M),W=new z_(M),et=new Zm(S),le=new D_(S,et),ht=new G_(S,et,At,le),it=new q_(S,ht,et,At),Ft=new X_(S,Tt,C),lt=new U_(_t),Dt=new aM(M,T,W,pt,Tt,le,lt),yt=new CM(M,_t),St=new hM,Gt=new gM(pt),Ht=new P_(M,T,W,ct,it,f,l),vt=new MM(M,it,Tt),H=new LM(S,At,Tt,ct),Pt=new I_(S,pt,At),ne=new V_(S,pt,At),At.programs=Dt.programs,M.capabilities=Tt,M.extensions=pt,M.properties=_t,M.renderLists=St,M.shadowMap=vt,M.state=ct,M.info=At}wt();const rt=new wM(M,S);this.xr=rt,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){const w=pt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=pt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(w){w!==void 0&&(F=w,this.setSize(U,Y,!1))},this.getSize=function(w){return w.set(U,Y)},this.setSize=function(w,G,J=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=w,Y=G,e.width=Math.floor(w*F),e.height=Math.floor(G*F),J===!0&&(e.style.width=w+"px",e.style.height=G+"px"),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(U*F,Y*F).floor()},this.setDrawingBufferSize=function(w,G,J){U=w,Y=G,F=J,e.width=Math.floor(w*J),e.height=Math.floor(G*J),this.setViewport(0,0,w,G)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(st)},this.setViewport=function(w,G,J,$){w.isVector4?st.set(w.x,w.y,w.z,w.w):st.set(w,G,J,$),ct.viewport(R.copy(st).multiplyScalar(F).round())},this.getScissor=function(w){return w.copy(dt)},this.setScissor=function(w,G,J,$){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,G,J,$),ct.scissor(P.copy(dt).multiplyScalar(F).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(w){ct.setScissorTest(ft=w)},this.setOpaqueSort=function(w){K=w},this.setTransparentSort=function(w){Z=w},this.getClearColor=function(w){return w.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,J=!0){let $=0;if(w){let X=!1;if(N!==null){const Mt=N.texture.format;X=Mt===fc||Mt===dc||Mt===uc}if(X){const Mt=N.texture.type,Lt=Mt===ui||Mt===qi||Mt===Tr||Mt===Bs||Mt===lc||Mt===cc,Nt=Ht.getClearColor(),Ot=Ht.getClearAlpha(),Yt=Nt.r,Kt=Nt.g,Xt=Nt.b;Lt?(g[0]=Yt,g[1]=Kt,g[2]=Xt,g[3]=Ot,S.clearBufferuiv(S.COLOR,0,g)):(_[0]=Yt,_[1]=Kt,_[2]=Xt,_[3]=Ot,S.clearBufferiv(S.COLOR,0,_))}else $|=S.COLOR_BUFFER_BIT}G&&($|=S.DEPTH_BUFFER_BIT),J&&($|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",q,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),Ht.dispose(),St.dispose(),Gt.dispose(),_t.dispose(),T.dispose(),W.dispose(),it.dispose(),le.dispose(),H.dispose(),Dt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Pn),rt.removeEventListener("sessionend",Qe),ln.stop()};function q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const w=At.autoReset,G=vt.enabled,J=vt.autoUpdate,$=vt.needsUpdate,X=vt.type;wt(),At.autoReset=w,vt.enabled=G,vt.autoUpdate=J,vt.needsUpdate=$,vt.type=X}function ot(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ut(w){const G=w.target;G.removeEventListener("dispose",Ut),It(G)}function It(w){Jt(w),_t.remove(w)}function Jt(w){const G=_t.get(w).programs;G!==void 0&&(G.forEach(function(J){Dt.releaseProgram(J)}),w.isShaderMaterial&&Dt.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,J,$,X,Mt){G===null&&(G=bt);const Lt=X.isMesh&&X.matrixWorld.determinant()<0,Nt=ns(w,G,J,$,X);ct.setMaterial($,Lt);let Ot=J.index,Yt=1;if($.wireframe===!0){if(Ot=ht.getWireframeAttribute(J),Ot===void 0)return;Yt=2}const Kt=J.drawRange,Xt=J.attributes.position;let se=Kt.start*Yt,ce=(Kt.start+Kt.count)*Yt;Mt!==null&&(se=Math.max(se,Mt.start*Yt),ce=Math.min(ce,(Mt.start+Mt.count)*Yt)),Ot!==null?(se=Math.max(se,0),ce=Math.min(ce,Ot.count)):Xt!=null&&(se=Math.max(se,0),ce=Math.min(ce,Xt.count));const xe=ce-se;if(xe<0||xe===1/0)return;le.setup(X,$,Nt,J,Ot);let ye,oe=Pt;if(Ot!==null&&(ye=et.get(Ot),oe=ne,oe.setIndex(ye)),X.isMesh)$.wireframe===!0?(ct.setLineWidth($.wireframeLinewidth*tt()),oe.setMode(S.LINES)):oe.setMode(S.TRIANGLES);else if(X.isLine){let Vt=$.linewidth;Vt===void 0&&(Vt=1),ct.setLineWidth(Vt*tt()),X.isLineSegments?oe.setMode(S.LINES):X.isLineLoop?oe.setMode(S.LINE_LOOP):oe.setMode(S.LINE_STRIP)}else X.isPoints?oe.setMode(S.POINTS):X.isSprite&&oe.setMode(S.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)zi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))oe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Vt=X._multiDrawStarts,Le=X._multiDrawCounts,he=X._multiDrawCount,hn=Ot?et.get(Ot).bytesPerElement:1,fi=_t.get($).currentProgram.getUniforms();for(let tn=0;tn<he;tn++)fi.setValue(S,"_gl_DrawID",tn),oe.render(Vt[tn]/hn,Le[tn])}else if(X.isInstancedMesh)oe.renderInstances(se,xe,X.count);else if(J.isInstancedBufferGeometry){const Vt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Le=Math.min(J.instanceCount,Vt);oe.renderInstances(se,xe,Le)}else oe.render(se,xe)};function jt(w,G,J){w.transparent===!0&&w.side===Ze&&w.forceSinglePass===!1?(w.side=Xe,w.needsUpdate=!0,Yn(w,G,J),w.side=hi,w.needsUpdate=!0,Yn(w,G,J),w.side=Ze):Yn(w,G,J)}this.compile=function(w,G,J=null){J===null&&(J=w),p=Gt.get(J),p.init(G),x.push(p),J.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),w!==J&&w.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const $=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Mt=X.material;if(Mt)if(Array.isArray(Mt))for(let Lt=0;Lt<Mt.length;Lt++){const Nt=Mt[Lt];jt(Nt,J,X),$.add(Nt)}else jt(Mt,J,X),$.add(Mt)}),p=x.pop(),$},this.compileAsync=function(w,G,J=null){const $=this.compile(w,G,J);return new Promise(X=>{function Mt(){if($.forEach(function(Lt){_t.get(Lt).currentProgram.isReady()&&$.delete(Lt)}),$.size===0){X(w);return}setTimeout(Mt,10)}pt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let ue=null;function Ce(w){ue&&ue(w)}function Pn(){ln.stop()}function Qe(){ln.start()}const ln=new pd;ln.setAnimationLoop(Ce),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(w){ue=w,rt.setAnimationLoop(w),w===null?ln.stop():ln.start()},rt.addEventListener("sessionstart",Pn),rt.addEventListener("sessionend",Qe),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(G),G=rt.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,G,N),p=Gt.get(w,x.length),p.init(G),x.push(p),nt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),I.setFromProjectionMatrix(nt),at=this.localClippingEnabled,V=lt.init(this.clippingPlanes,at),m=St.get(w,y.length),m.init(),y.push(m),rt.enabled===!0&&rt.isPresenting===!0){const Mt=M.xr.getDepthSensingMesh();Mt!==null&&gn(Mt,G,-1/0,M.sortObjects)}gn(w,G,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(K,Z),j=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,j&&Ht.addToRenderList(m,w),this.info.render.frame++,V===!0&&lt.beginShadows();const J=p.state.shadowsArray;vt.render(J,w,G),V===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,X=m.transmissive;if(p.setupLights(),G.isArrayCamera){const Mt=G.cameras;if(X.length>0)for(let Lt=0,Nt=Mt.length;Lt<Nt;Lt++){const Ot=Mt[Lt];Tn($,X,w,Ot)}j&&Ht.render(w);for(let Lt=0,Nt=Mt.length;Lt<Nt;Lt++){const Ot=Mt[Lt];Xn(m,w,Ot,Ot.viewport)}}else X.length>0&&Tn($,X,w,G),j&&Ht.render(w),Xn(m,w,G);N!==null&&A===0&&(C.updateMultisampleRenderTarget(N),C.updateRenderTargetMipmap(N)),w.isScene===!0&&w.onAfterRender(M,w,G),le.resetDefaultState(),E=-1,v=null,x.pop(),x.length>0?(p=x[x.length-1],V===!0&&lt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function gn(w,G,J,$){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||I.intersectsSprite(w)){$&&Q.setFromMatrixPosition(w.matrixWorld).applyMatrix4(nt);const Lt=it.update(w),Nt=w.material;Nt.visible&&m.push(w,Lt,Nt,J,Q.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||I.intersectsObject(w))){const Lt=it.update(w),Nt=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Q.copy(w.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Q.copy(Lt.boundingSphere.center)),Q.applyMatrix4(w.matrixWorld).applyMatrix4(nt)),Array.isArray(Nt)){const Ot=Lt.groups;for(let Yt=0,Kt=Ot.length;Yt<Kt;Yt++){const Xt=Ot[Yt],se=Nt[Xt.materialIndex];se&&se.visible&&m.push(w,Lt,se,J,Q.z,Xt)}}else Nt.visible&&m.push(w,Lt,Nt,J,Q.z,null)}}const Mt=w.children;for(let Lt=0,Nt=Mt.length;Lt<Nt;Lt++)gn(Mt[Lt],G,J,$)}function Xn(w,G,J,$){const X=w.opaque,Mt=w.transmissive,Lt=w.transparent;p.setupLightsView(J),V===!0&&lt.setGlobalState(M.clippingPlanes,J),$&&ct.viewport(R.copy($)),X.length>0&&_n(X,G,J),Mt.length>0&&_n(Mt,G,J),Lt.length>0&&_n(Lt,G,J),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Tn(w,G,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Yi(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Nr:ui,minFilter:oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const Mt=p.state.transmissionRenderTarget[$.id],Lt=$.viewport||R;Mt.setSize(Lt.z*M.transmissionResolutionScale,Lt.w*M.transmissionResolutionScale);const Nt=M.getRenderTarget();M.setRenderTarget(Mt),M.getClearColor(B),z=M.getClearAlpha(),z<1&&M.setClearColor(16777215,.5),M.clear(),j&&Ht.render(J);const Ot=M.toneMapping;M.toneMapping=Li;const Yt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),V===!0&&lt.setGlobalState(M.clippingPlanes,$),_n(w,J,$),C.updateMultisampleRenderTarget(Mt),C.updateRenderTargetMipmap(Mt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Xt=0,se=G.length;Xt<se;Xt++){const ce=G[Xt],xe=ce.object,ye=ce.geometry,oe=ce.material,Vt=ce.group;if(oe.side===Ze&&xe.layers.test($.layers)){const Le=oe.side;oe.side=Xe,oe.needsUpdate=!0,qn(xe,J,$,ye,oe,Vt),oe.side=Le,oe.needsUpdate=!0,Kt=!0}}Kt===!0&&(C.updateMultisampleRenderTarget(Mt),C.updateRenderTargetMipmap(Mt))}M.setRenderTarget(Nt),M.setClearColor(B,z),Yt!==void 0&&($.viewport=Yt),M.toneMapping=Ot}function _n(w,G,J){const $=G.isScene===!0?G.overrideMaterial:null;for(let X=0,Mt=w.length;X<Mt;X++){const Lt=w[X],Nt=Lt.object,Ot=Lt.geometry,Yt=$===null?Lt.material:$,Kt=Lt.group;Nt.layers.test(J.layers)&&qn(Nt,G,J,Ot,Yt,Kt)}}function qn(w,G,J,$,X,Mt){w.onBeforeRender(M,G,J,$,X,Mt),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(M,G,J,$,w,Mt),X.transparent===!0&&X.side===Ze&&X.forceSinglePass===!1?(X.side=Xe,X.needsUpdate=!0,M.renderBufferDirect(J,G,$,X,w,Mt),X.side=hi,X.needsUpdate=!0,M.renderBufferDirect(J,G,$,X,w,Mt),X.side=Ze):M.renderBufferDirect(J,G,$,X,w,Mt),w.onAfterRender(M,G,J,$,X,Mt)}function Yn(w,G,J){G.isScene!==!0&&(G=bt);const $=_t.get(w),X=p.state.lights,Mt=p.state.shadowsArray,Lt=X.state.version,Nt=Dt.getParameters(w,X.state,Mt,G,J),Ot=Dt.getProgramCacheKey(Nt);let Yt=$.programs;$.environment=w.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(w.isMeshStandardMaterial?W:T).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,Yt===void 0&&(w.addEventListener("dispose",Ut),Yt=new Map,$.programs=Yt);let Kt=Yt.get(Ot);if(Kt!==void 0){if($.currentProgram===Kt&&$.lightsStateVersion===Lt)return es(w,Nt),Kt}else Nt.uniforms=Dt.getUniforms(w),w.onBeforeCompile(Nt,M),Kt=Dt.acquireProgram(Nt,Ot),Yt.set(Ot,Kt),$.uniforms=Nt.uniforms;const Xt=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Xt.clippingPlanes=lt.uniform),es(w,Nt),$.needsLights=Ks(w),$.lightsStateVersion=Lt,$.needsLights&&(Xt.ambientLightColor.value=X.state.ambient,Xt.lightProbe.value=X.state.probe,Xt.directionalLights.value=X.state.directional,Xt.directionalLightShadows.value=X.state.directionalShadow,Xt.spotLights.value=X.state.spot,Xt.spotLightShadows.value=X.state.spotShadow,Xt.rectAreaLights.value=X.state.rectArea,Xt.ltc_1.value=X.state.rectAreaLTC1,Xt.ltc_2.value=X.state.rectAreaLTC2,Xt.pointLights.value=X.state.point,Xt.pointLightShadows.value=X.state.pointShadow,Xt.hemisphereLights.value=X.state.hemi,Xt.directionalShadowMap.value=X.state.directionalShadowMap,Xt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Xt.spotShadowMap.value=X.state.spotShadowMap,Xt.spotLightMatrix.value=X.state.spotLightMatrix,Xt.spotLightMap.value=X.state.spotLightMap,Xt.pointShadowMap.value=X.state.pointShadowMap,Xt.pointShadowMatrix.value=X.state.pointShadowMatrix),$.currentProgram=Kt,$.uniformsList=null,Kt}function jn(w){if(w.uniformsList===null){const G=w.currentProgram.getUniforms();w.uniformsList=zo.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function es(w,G){const J=_t.get(w);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function ns(w,G,J,$,X){G.isScene!==!0&&(G=bt),C.resetTextureUnits();const Mt=G.fog,Lt=$.isMeshStandardMaterial?G.environment:null,Nt=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:$e,Ot=($.isMeshStandardMaterial?W:T).get($.envMap||Lt),Yt=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Kt=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xt=!!J.morphAttributes.position,se=!!J.morphAttributes.normal,ce=!!J.morphAttributes.color;let xe=Li;$.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(xe=M.toneMapping);const ye=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,oe=ye!==void 0?ye.length:0,Vt=_t.get($),Le=p.state.lights;if(V===!0&&(at===!0||w!==v)){const We=w===v&&$.id===E;lt.setState($,w,We)}let he=!1;$.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Le.state.version||Vt.outputColorSpace!==Nt||X.isBatchedMesh&&Vt.batching===!1||!X.isBatchedMesh&&Vt.batching===!0||X.isBatchedMesh&&Vt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Vt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Vt.instancing===!1||!X.isInstancedMesh&&Vt.instancing===!0||X.isSkinnedMesh&&Vt.skinning===!1||!X.isSkinnedMesh&&Vt.skinning===!0||X.isInstancedMesh&&Vt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Vt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Vt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Vt.instancingMorph===!1&&X.morphTexture!==null||Vt.envMap!==Ot||$.fog===!0&&Vt.fog!==Mt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==lt.numPlanes||Vt.numIntersection!==lt.numIntersection)||Vt.vertexAlphas!==Yt||Vt.vertexTangents!==Kt||Vt.morphTargets!==Xt||Vt.morphNormals!==se||Vt.morphColors!==ce||Vt.toneMapping!==xe||Vt.morphTargetsCount!==oe)&&(he=!0):(he=!0,Vt.__version=$.version);let hn=Vt.currentProgram;he===!0&&(hn=Yn($,G,X));let fi=!1,tn=!1,pi=!1;const Me=hn.getUniforms(),Ve=Vt.uniforms;if(ct.useProgram(hn.program)&&(fi=!0,tn=!0,pi=!0),$.id!==E&&(E=$.id,tn=!0),fi||v!==w){ct.buffers.depth.getReversed()?(k.copy(w.projectionMatrix),ip(k),sp(k),Me.setValue(S,"projectionMatrix",k)):Me.setValue(S,"projectionMatrix",w.projectionMatrix),Me.setValue(S,"viewMatrix",w.matrixWorldInverse);const Ye=Me.map.cameraPosition;Ye!==void 0&&Ye.setValue(S,mt.setFromMatrixPosition(w.matrixWorld)),Tt.logarithmicDepthBuffer&&Me.setValue(S,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Me.setValue(S,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,tn=!0,pi=!0)}if(X.isSkinnedMesh){Me.setOptional(S,X,"bindMatrix"),Me.setOptional(S,X,"bindMatrixInverse");const We=X.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Me.setValue(S,"boneTexture",We.boneTexture,C))}X.isBatchedMesh&&(Me.setOptional(S,X,"batchingTexture"),Me.setValue(S,"batchingTexture",X._matricesTexture,C),Me.setOptional(S,X,"batchingIdTexture"),Me.setValue(S,"batchingIdTexture",X._indirectTexture,C),Me.setOptional(S,X,"batchingColorTexture"),X._colorsTexture!==null&&Me.setValue(S,"batchingColorTexture",X._colorsTexture,C));const qe=J.morphAttributes;if((qe.position!==void 0||qe.normal!==void 0||qe.color!==void 0)&&Ft.update(X,J,hn),(tn||Vt.receiveShadow!==X.receiveShadow)&&(Vt.receiveShadow=X.receiveShadow,Me.setValue(S,"receiveShadow",X.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Ve.envMap.value=Ot,Ve.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(Ve.envMapIntensity.value=G.environmentIntensity),tn&&(Me.setValue(S,"toneMappingExposure",M.toneMappingExposure),Vt.needsLights&&di(Ve,pi),Mt&&$.fog===!0&&yt.refreshFogUniforms(Ve,Mt),yt.refreshMaterialUniforms(Ve,$,F,Y,p.state.transmissionRenderTarget[w.id]),zo.upload(S,jn(Vt),Ve,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(zo.upload(S,jn(Vt),Ve,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Me.setValue(S,"center",X.center),Me.setValue(S,"modelViewMatrix",X.modelViewMatrix),Me.setValue(S,"normalMatrix",X.normalMatrix),Me.setValue(S,"modelMatrix",X.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const We=$.uniformsGroups;for(let Ye=0,Js=We.length;Ye<Js;Ye++){const Kn=We[Ye];H.update(Kn,hn),H.bind(Kn,hn)}}return hn}function di(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function Ks(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(w,G,J){_t.get(w.texture).__webglTexture=G,_t.get(w.depthTexture).__webglTexture=J;const $=_t.get(w);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=J===void 0,$.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,G){const J=_t.get(w);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0};const Zs=S.createFramebuffer();this.setRenderTarget=function(w,G=0,J=0){N=w,b=G,A=J;let $=!0,X=null,Mt=!1,Lt=!1;if(w){const Ot=_t.get(w);if(Ot.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(S.FRAMEBUFFER,null),$=!1;else if(Ot.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(Ot.__hasExternalTextures)C.rebindTextures(w,_t.get(w.texture).__webglTexture,_t.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Xt=w.depthTexture;if(Ot.__boundDepthTexture!==Xt){if(Xt!==null&&_t.has(Xt)&&(w.width!==Xt.image.width||w.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}const Yt=w.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Lt=!0);const Kt=_t.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Kt[G])?X=Kt[G][J]:X=Kt[G],Mt=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?X=_t.get(w).__webglMultisampledFramebuffer:Array.isArray(Kt)?X=Kt[J]:X=Kt,R.copy(w.viewport),P.copy(w.scissor),O=w.scissorTest}else R.copy(st).multiplyScalar(F).floor(),P.copy(dt).multiplyScalar(F).floor(),O=ft;if(J!==0&&(X=Zs),ct.bindFramebuffer(S.FRAMEBUFFER,X)&&$&&ct.drawBuffers(w,X),ct.viewport(R),ct.scissor(P),ct.setScissorTest(O),Mt){const Ot=_t.get(w.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ot.__webglTexture,J)}else if(Lt){const Ot=_t.get(w.texture),Yt=G;S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,Ot.__webglTexture,J,Yt)}else if(w!==null&&J!==0){const Ot=_t.get(w.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Ot.__webglTexture,J)}E=-1},this.readRenderTargetPixels=function(w,G,J,$,X,Mt,Lt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=_t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Lt!==void 0&&(Nt=Nt[Lt]),Nt){ct.bindFramebuffer(S.FRAMEBUFFER,Nt);try{const Ot=w.texture,Yt=Ot.format,Kt=Ot.type;if(!Tt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-$&&J>=0&&J<=w.height-X&&S.readPixels(G,J,$,X,Zt.convert(Yt),Zt.convert(Kt),Mt)}finally{const Ot=N!==null?_t.get(N).__webglFramebuffer:null;ct.bindFramebuffer(S.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(w,G,J,$,X,Mt,Lt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=_t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Lt!==void 0&&(Nt=Nt[Lt]),Nt){const Ot=w.texture,Yt=Ot.format,Kt=Ot.type;if(!Tt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=w.width-$&&J>=0&&J<=w.height-X){ct.bindFramebuffer(S.FRAMEBUFFER,Nt);const Xt=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,Xt),S.bufferData(S.PIXEL_PACK_BUFFER,Mt.byteLength,S.STREAM_READ),S.readPixels(G,J,$,X,Zt.convert(Yt),Zt.convert(Kt),0);const se=N!==null?_t.get(N).__webglFramebuffer:null;ct.bindFramebuffer(S.FRAMEBUFFER,se);const ce=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await np(S,ce,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,Xt),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,Mt),S.deleteBuffer(Xt),S.deleteSync(ce),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,G=null,J=0){w.isTexture!==!0&&(zi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1]);const $=Math.pow(2,-J),X=Math.floor(w.image.width*$),Mt=Math.floor(w.image.height*$),Lt=G!==null?G.x:0,Nt=G!==null?G.y:0;C.setTexture2D(w,0),S.copyTexSubImage2D(S.TEXTURE_2D,J,0,0,Lt,Nt,X,Mt),ct.unbindTexture()};const Vr=S.createFramebuffer(),Wr=S.createFramebuffer();this.copyTextureToTexture=function(w,G,J=null,$=null,X=0,Mt=null){w.isTexture!==!0&&(zi("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,w=arguments[1],G=arguments[2],Mt=arguments[3]||0,J=null),Mt===null&&(X!==0?(zi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=X,X=0):Mt=0);let Lt,Nt,Ot,Yt,Kt,Xt,se,ce,xe;const ye=w.isCompressedTexture?w.mipmaps[Mt]:w.image;if(J!==null)Lt=J.max.x-J.min.x,Nt=J.max.y-J.min.y,Ot=J.isBox3?J.max.z-J.min.z:1,Yt=J.min.x,Kt=J.min.y,Xt=J.isBox3?J.min.z:0;else{const qe=Math.pow(2,-X);Lt=Math.floor(ye.width*qe),Nt=Math.floor(ye.height*qe),w.isDataArrayTexture?Ot=ye.depth:w.isData3DTexture?Ot=Math.floor(ye.depth*qe):Ot=1,Yt=0,Kt=0,Xt=0}$!==null?(se=$.x,ce=$.y,xe=$.z):(se=0,ce=0,xe=0);const oe=Zt.convert(G.format),Vt=Zt.convert(G.type);let Le;G.isData3DTexture?(C.setTexture3D(G,0),Le=S.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(C.setTexture2DArray(G,0),Le=S.TEXTURE_2D_ARRAY):(C.setTexture2D(G,0),Le=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,G.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,G.unpackAlignment);const he=S.getParameter(S.UNPACK_ROW_LENGTH),hn=S.getParameter(S.UNPACK_IMAGE_HEIGHT),fi=S.getParameter(S.UNPACK_SKIP_PIXELS),tn=S.getParameter(S.UNPACK_SKIP_ROWS),pi=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,ye.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,ye.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Yt),S.pixelStorei(S.UNPACK_SKIP_ROWS,Kt),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Xt);const Me=w.isDataArrayTexture||w.isData3DTexture,Ve=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){const qe=_t.get(w),We=_t.get(G),Ye=_t.get(qe.__renderTarget),Js=_t.get(We.__renderTarget);ct.bindFramebuffer(S.READ_FRAMEBUFFER,Ye.__webglFramebuffer),ct.bindFramebuffer(S.DRAW_FRAMEBUFFER,Js.__webglFramebuffer);for(let Kn=0;Kn<Ot;Kn++)Me&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,_t.get(w).__webglTexture,X,Xt+Kn),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,_t.get(G).__webglTexture,Mt,xe+Kn)),S.blitFramebuffer(Yt,Kt,Lt,Nt,se,ce,Lt,Nt,S.DEPTH_BUFFER_BIT,S.NEAREST);ct.bindFramebuffer(S.READ_FRAMEBUFFER,null),ct.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||_t.has(w)){const qe=_t.get(w),We=_t.get(G);ct.bindFramebuffer(S.READ_FRAMEBUFFER,Vr),ct.bindFramebuffer(S.DRAW_FRAMEBUFFER,Wr);for(let Ye=0;Ye<Ot;Ye++)Me?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,qe.__webglTexture,X,Xt+Ye):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,qe.__webglTexture,X),Ve?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,We.__webglTexture,Mt,xe+Ye):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,We.__webglTexture,Mt),X!==0?S.blitFramebuffer(Yt,Kt,Lt,Nt,se,ce,Lt,Nt,S.COLOR_BUFFER_BIT,S.NEAREST):Ve?S.copyTexSubImage3D(Le,Mt,se,ce,xe+Ye,Yt,Kt,Lt,Nt):S.copyTexSubImage2D(Le,Mt,se,ce,Yt,Kt,Lt,Nt);ct.bindFramebuffer(S.READ_FRAMEBUFFER,null),ct.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else Ve?w.isDataTexture||w.isData3DTexture?S.texSubImage3D(Le,Mt,se,ce,xe,Lt,Nt,Ot,oe,Vt,ye.data):G.isCompressedArrayTexture?S.compressedTexSubImage3D(Le,Mt,se,ce,xe,Lt,Nt,Ot,oe,ye.data):S.texSubImage3D(Le,Mt,se,ce,xe,Lt,Nt,Ot,oe,Vt,ye):w.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,Mt,se,ce,Lt,Nt,oe,Vt,ye.data):w.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,Mt,se,ce,ye.width,ye.height,oe,ye.data):S.texSubImage2D(S.TEXTURE_2D,Mt,se,ce,Lt,Nt,oe,Vt,ye);S.pixelStorei(S.UNPACK_ROW_LENGTH,he),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,hn),S.pixelStorei(S.UNPACK_SKIP_PIXELS,fi),S.pixelStorei(S.UNPACK_SKIP_ROWS,tn),S.pixelStorei(S.UNPACK_SKIP_IMAGES,pi),Mt===0&&G.generateMipmaps&&S.generateMipmap(Le),ct.unbindTexture()},this.copyTextureToTexture3D=function(w,G,J=null,$=null,X=0){return w.isTexture!==!0&&(zi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,$=arguments[1]||null,w=arguments[2],G=arguments[3],X=arguments[4]||0),zi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,G,J,$,X)},this.initRenderTarget=function(w){_t.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),ct.unbindTexture()},this.resetState=function(){b=0,A=0,N=null,ct.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const nu={type:"change"},Lc={type:"start"},Md={type:"end"},Ao=new Ur,iu=new bi,DM=Math.cos(70*Fu.DEG2RAD),Pe=new D,cn=2*Math.PI,_e={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ka=1e-6;class IM extends jm{constructor(t,e=null){super(t,e),this.state=_e.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Rs.ROTATE,MIDDLE:Rs.DOLLY,RIGHT:Rs.PAN},this.touches={ONE:Es.ROTATE,TWO:Es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new bn,this._lastTargetPosition=new D,this._quat=new bn().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ph,this._sphericalDelta=new Ph,this._scale=1,this._panOffset=new D,this._rotateStart=new gt,this._rotateEnd=new gt,this._rotateDelta=new gt,this._panStart=new gt,this._panEnd=new gt,this._panDelta=new gt,this._dollyStart=new gt,this._dollyEnd=new gt,this._dollyDelta=new gt,this._dollyDirection=new D,this._mouse=new gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=UM.bind(this),this._onPointerDown=NM.bind(this),this._onPointerUp=OM.bind(this),this._onContextMenu=VM.bind(this),this._onMouseWheel=kM.bind(this),this._onKeyDown=zM.bind(this),this._onTouchStart=HM.bind(this),this._onTouchMove=GM.bind(this),this._onMouseDown=FM.bind(this),this._onMouseMove=BM.bind(this),this._interceptControlDown=WM.bind(this),this._interceptControlUp=XM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(nu),this.update(),this.state=_e.NONE}update(t=null){const e=this.object.position;Pe.copy(e).sub(this.target),Pe.applyQuaternion(this._quat),this._spherical.setFromVector3(Pe),this.autoRotate&&this.state===_e.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=cn:n>Math.PI&&(n-=cn),i<-Math.PI?i+=cn:i>Math.PI&&(i-=cn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Pe.setFromSpherical(this._spherical),Pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Pe.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ao.origin.copy(this.object.position),Ao.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ao.direction))<DM?this.object.lookAt(this.target):(iu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ao.intersectPlane(iu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ka||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ka||this._lastTargetPosition.distanceToSquared(this.target)>Ka?(this.dispatchEvent(nu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?cn/60*this.autoRotateSpeed*t:cn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Pe.setFromMatrixColumn(e,0),Pe.multiplyScalar(-t),this._panOffset.add(Pe)}_panUp(t,e){this.screenSpacePanning===!0?Pe.setFromMatrixColumn(e,1):(Pe.setFromMatrixColumn(e,0),Pe.crossVectors(this.object.up,Pe)),Pe.multiplyScalar(t),this._panOffset.add(Pe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Pe.copy(i).sub(this.target);let r=Pe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new gt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function NM(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function UM(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function OM(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Md),this.state=_e.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function FM(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Rs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=_e.DOLLY;break;case Rs.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=_e.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=_e.ROTATE}break;case Rs.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=_e.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=_e.PAN}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(Lc)}function BM(s){switch(this.state){case _e.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case _e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case _e.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function kM(s){this.enabled===!1||this.enableZoom===!1||this.state!==_e.NONE||(s.preventDefault(),this.dispatchEvent(Lc),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Md))}function zM(s){this.enabled!==!1&&this._handleKeyDown(s)}function HM(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Es.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=_e.TOUCH_ROTATE;break;case Es.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=_e.TOUCH_PAN;break;default:this.state=_e.NONE}break;case 2:switch(this.touches.TWO){case Es.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=_e.TOUCH_DOLLY_PAN;break;case Es.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=_e.TOUCH_DOLLY_ROTATE;break;default:this.state=_e.NONE}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(Lc)}function GM(s){switch(this._trackPointer(s),this.state){case _e.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case _e.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case _e.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case _e.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=_e.NONE}}function VM(s){this.enabled!==!1&&s.preventDefault()}function WM(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function XM(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function su(s,t){if(t===Rf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Wl||t===Nu){let e=s.getIndex();if(e===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===Wl)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}class qM extends ts{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new JM(e)}),this.register(function(e){return new $M(e)}),this.register(function(e){return new ax(e)}),this.register(function(e){return new lx(e)}),this.register(function(e){return new cx(e)}),this.register(function(e){return new tx(e)}),this.register(function(e){return new ex(e)}),this.register(function(e){return new nx(e)}),this.register(function(e){return new ix(e)}),this.register(function(e){return new ZM(e)}),this.register(function(e){return new sx(e)}),this.register(function(e){return new QM(e)}),this.register(function(e){return new ox(e)}),this.register(function(e){return new rx(e)}),this.register(function(e){return new jM(e)}),this.register(function(e){return new hx(e)}),this.register(function(e){return new ux(e)})}load(t,e,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=yr.extractUrlBase(t);o=yr.resolveURL(c,this.path)}else o=yr.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Jo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===xd){try{o[re.KHR_BINARY_GLTF]=new dx(t)}catch(u){i&&i(u);return}r=JSON.parse(o[re.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Ex(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case re.KHR_MATERIALS_UNLIT:o[u]=new KM;break;case re.KHR_DRACO_MESH_COMPRESSION:o[u]=new fx(r,this.dracoLoader);break;case re.KHR_TEXTURE_TRANSFORM:o[u]=new px;break;case re.KHR_MESH_QUANTIZATION:o[u]=new mx;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}}function YM(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const re={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class jM{constructor(t){this.parser=t,this.name=re.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const h=new zt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],$e);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new $l(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new fd(h),c.distance=u;break;case"spot":c=new dd(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),si(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class KM{constructor(){this.name=re.KHR_MATERIALS_UNLIT}getMaterialType(){return Wi}extendParams(t,e,n){const i=[];t.color=new zt(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],$e),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,be))}return Promise.all(i)}}class ZM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class JM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new gt(a,a)}return Promise.all(r)}}class $M{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class QM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class tx{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new zt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],$e)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,be)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class ex{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class nx{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new zt().setRGB(a[0],a[1],a[2],$e),Promise.all(r)}}class ix{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class sx{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new zt().setRGB(a[0],a[1],a[2],$e),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,be)),Promise.all(r)}}class rx{constructor(t){this.parser=t,this.name=re.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}}class ox{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class ax{constructor(t){this.parser=t,this.name=re.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class lx{constructor(t){this.parser=t,this.name=re.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class cx{constructor(t){this.parser=t,this.name=re.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class hx{constructor(t){this.name=re.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class ux{constructor(t){this.name=re.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Mn.TRIANGLES&&c.mode!==Mn.TRIANGLE_STRIP&&c.mode!==Mn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const _=new qt,m=new D,p=new bn,y=new D(1,1,1),x=new _r(g.geometry,g.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&y.fromBufferAttribute(l.SCALE,M),x.setMatrixAt(M,_.compose(m,p,y));for(const M in l)if(M==="_COLOR_0"){const L=l[M];x.instanceColor=new ql(L.array,L.itemSize,L.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,l[M]);ve.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const xd="glTF",hr=12,ru={JSON:1313821514,BIN:5130562};class dx{constructor(t){this.name=re.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,hr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==xd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-hr,r=new DataView(t,hr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===ru.JSON){const c=new Uint8Array(t,hr+o,a);this.content=n.decode(c)}else if(l===ru.BIN){const c=hr+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class fx{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=re.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=ec[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=ec[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Ds[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(f)},a,c,$e,d)})})}}class px{constructor(){this.name=re.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class mx{constructor(){this.name=re.KHR_MESH_QUANTIZATION}}class yd extends Fr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,g=t*c,_=g-c,m=-2*f+3*d,p=f-d,y=1-m,x=p-d+u;for(let M=0;M!==a;M++){const L=o[_+M+a],b=o[_+M+l]*h,A=o[g+M+a],N=o[g+M]*h;r[M]=y*L+x*b+m*A+p*N}return r}}const gx=new bn;class _x extends yd{interpolate_(t,e,n,i){const r=super.interpolate_(t,e,n,i);return gx.fromArray(r).normalize().toArray(r),r}}const Mn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ds={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ou={9728:an,9729:mn,9984:Tu,9985:No,9986:dr,9987:oi},au={33071:Ai,33648:Xo,10497:Xi},Za={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ec={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},vx={CUBICSPLINE:void 0,LINEAR:Ar,STEP:Er},Ja={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Mx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new kt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hi})),s.DefaultMaterial}function Bi(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function si(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function xx(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function yx(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Sx(s){let t;const e=s.extensions&&s.extensions[re.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+$a(e.attributes):t=s.indices+":"+$a(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+$a(s.targets[n]);return t}function $a(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function nc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function bx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Tx=new qt;class Ex{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new YM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new ud(this.options.manager):this.textureLoader=new Fm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Jo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Bi(r,a,i),si(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[re.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(yr.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=Za[i.type],a=Ds[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ge(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Za[i.type],c=Ds[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==u){const p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let x=e.cache.get(y);x||(_=new c(a,p*f,i.count*f/h),x=new Yu(_,f/h),e.cache.add(y,x)),m=new Rr(x,l,d%f/h,g)}else a===null?_=new c(i.count*l):_=new c(a,d,i.count*l),m=new Ge(_,l,g);if(i.sparse!==void 0){const p=Za.SCALAR,y=Ds[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,L=new y(o[1],x,i.sparse.count*p),b=new c(o[2],M,i.sparse.count*l);a!==null&&(m=new Ge(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,N=L.length;A<N;A++){const E=L[A];if(m.setX(E,b[A*l]),l>=2&&m.setY(E,b[A*l+1]),l>=3&&m.setZ(E,b[A*l+2]),l>=4&&m.setW(E,b[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=ou[d.magFilter]||mn,h.minFilter=ou[d.minFilter]||oi,h.wrapS=au[d.wrapS]||Xi,h.wrapT=au[d.wrapT]||Xi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==an&&h.minFilter!==mn,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(_){const m=new Ue(_);m.needsUpdate=!0,d(m)}),e.load(yr.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),si(u,o),u.userData.mimeType=o.mimeType||bx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[re.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[re.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[re.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Qu,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new $u,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return kt}loadMaterial(t){const e=this,n=this.json,i=this.extensions,r=n.materials[t];let o;const a={},l=r.extensions||{},c=[];if(l[re.KHR_MATERIALS_UNLIT]){const u=i[re.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new zt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],$e),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,be)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Ze);const h=r.alphaMode||Ja.OPAQUE;if(h===Ja.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ja.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Wi&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new gt(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Wi&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Wi){const u=r.emissiveFactor;a.emissive=new zt().setRGB(u[0],u[1],u[2],$e)}return r.emissiveTexture!==void 0&&o!==Wi&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,be)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),si(u,r),e.associations.set(u,{materials:t}),r.extensions&&Bi(i,u,r),u})}createUniqueName(t){const e=me.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[re.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return lu(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=Sx(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[re.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=lu(new Re,c,e),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?Mx(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],m=o[f];let p;const y=c[f];if(m.mode===Mn.TRIANGLES||m.mode===Mn.TRIANGLE_STRIP||m.mode===Mn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Pp(_,y):new Ct(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Mn.TRIANGLE_STRIP?p.geometry=su(p.geometry,Nu):m.mode===Mn.TRIANGLE_FAN&&(p.geometry=su(p.geometry,Wl));else if(m.mode===Mn.LINES)p=new Op(_,y);else if(m.mode===Mn.LINE_STRIP)p=new vc(_,y);else if(m.mode===Mn.LINE_LOOP)p=new Fp(_,y);else if(m.mode===Mn.POINTS)p=new Bp(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&yx(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),si(p,r),m.extensions&&Bi(i,p,m),e.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&Bi(i,u[0],r),u[0];const d=new Ne;r.extensions&&Bi(i,d,r),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new on(Fu.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Ac(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),si(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new qt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new gc(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let y=0,x=d.length;y<x;y++){const M=d[y],L=f[y],b=g[y],A=_[y],N=m[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const E=n._createAnimationTracks(M,L,b,A,N);if(E)for(let v=0;v<E.length;v++)p.push(E[v])}return new Am(r,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Tx)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Zu:c.length>1?h=new Ne:c.length===1?h=c[0]:h=new ve,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),si(h,r),r.extensions&&Bi(n,h,r),r.matrix!==void 0){const u=new qt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,r=new Ne;n.name&&(r.name=i.createUniqueName(n.name)),si(r,n),n.extensions&&Bi(e,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Ln||d instanceof Ue)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){const o=[],a=t.name?t.name:t.uuid,l=[];yi[r.path]===yi.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(yi[r.path]){case yi.weights:c=Gs;break;case yi.rotation:c=Vs;break;case yi.position:case yi.scale:c=Ws;break;default:switch(n.itemSize){case 1:c=Gs;break;case 2:case 3:default:c=Ws;break}break}const h=i.interpolation!==void 0?vx[i.interpolation]:Ar,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+yi[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=nc(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Vs?_x:yd;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Ax(s,t,e){const n=t.attributes,i=new Je;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){const h=nc(Ds[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=nc(Ds[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Hn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function lu(s,t,e){const n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=ec[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){const o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return ae.workingColorSpace!==$e&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ae.workingColorSpace}" not supported.`),si(s,t),Ax(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?xx(s,t.targets,e):s})}const Qa=new WeakMap;class wx extends ts{constructor(t){super(t),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(t){return this.decoderPath=t,this}setDecoderConfig(t){return this.decoderConfig=t,this}setWorkerLimit(t){return this.workerLimit=t,this}load(t,e,n,i){const r=new Jo(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(t,o=>{this.parse(o,e,i)},n,i)}parse(t,e,n=()=>{}){this.decodeDracoFile(t,e,null,null,be,n).catch(n)}decodeDracoFile(t,e,n,i,r=$e,o=()=>{}){const a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(t,a).then(e).catch(o)}decodeGeometry(t,e){const n=JSON.stringify(e);if(Qa.has(t)){const l=Qa.get(t);if(l.key===n)return l.promise;if(t.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i;const r=this.workerNextTaskID++,o=t.byteLength,a=this._getWorker(r,o).then(l=>(i=l,new Promise((c,h)=>{i._callbacks[r]={resolve:c,reject:h},i.postMessage({type:"decode",id:r,taskConfig:e,buffer:t},[t])}))).then(l=>this._createGeometry(l.geometry));return a.catch(()=>!0).then(()=>{i&&r&&this._releaseTask(i,r)}),Qa.set(t,{key:n,promise:a}),a}_createGeometry(t){const e=new Re;t.index&&e.setIndex(new Ge(t.index.array,1));for(let n=0;n<t.attributes.length;n++){const i=t.attributes[n],r=i.name,o=i.array,a=i.itemSize,l=new Ge(o,a);r==="color"&&(this._assignVertexColorSpace(l,i.vertexColorSpace),l.normalized=!(o instanceof Float32Array)),e.setAttribute(r,l)}return e}_assignVertexColorSpace(t,e){if(e!==be)return;const n=new zt;for(let i=0,r=t.count;i<r;i++)n.fromBufferAttribute(t,i),ae.toWorkingColorSpace(n,be),t.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(t,e){const n=new Jo(this.manager);return n.setPath(this.decoderPath),n.setResponseType(e),n.setWithCredentials(this.withCredentials),new Promise((i,r)=>{n.load(t,i,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const t=typeof WebAssembly!="object"||this.decoderConfig.type==="js",e=[];return t?e.push(this._loadLibrary("draco_decoder.js","text")):(e.push(this._loadLibrary("draco_wasm_wrapper.js","text")),e.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(e).then(n=>{const i=n[0];t||(this.decoderConfig.wasmBinary=n[1]);const r=Rx.toString(),o=["/* draco decoder */",i,"","/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(t,e){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(r){const o=r.data;switch(o.type){case"decode":i._callbacks[o.id].resolve(o);break;case"error":i._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,r){return i._taskLoad>r._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[t]=e,n._taskLoad+=e,n})}_releaseTask(t,e){t._taskLoad-=t._taskCosts[e],delete t._callbacks[e],delete t._taskCosts[e]}debug(){console.log("Task load: ",this.workerPool.map(t=>t._taskLoad))}dispose(){for(let t=0;t<this.workerPool.length;++t)this.workerPool[t].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function Rx(){let s,t;onmessage=function(o){const a=o.data;switch(a.type){case"init":s=a.decoderConfig,t=new Promise(function(h){s.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(s)});break;case"decode":const l=a.buffer,c=a.taskConfig;t.then(h=>{const u=h.draco,d=new u.Decoder;try{const f=e(u,d,new Int8Array(l),c),g=f.attributes.map(_=>_.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:a.id,error:f.message})}finally{u.destroy(d)}});break}};function e(o,a,l,c){const h=c.attributeIDs,u=c.attributeTypes;let d,f;const g=a.GetEncodedGeometryType(l);if(g===o.TRIANGULAR_MESH)d=new o.Mesh,f=a.DecodeArrayToMesh(l,l.byteLength,d);else if(g===o.POINT_CLOUD)d=new o.PointCloud,f=a.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());const _={index:null,attributes:[]};for(const m in h){const p=self[u[m]];let y,x;if(c.useUniqueIDs)x=h[m],y=a.GetAttributeByUniqueId(d,x);else{if(x=a.GetAttributeId(d,o[h[m]]),x===-1)continue;y=a.GetAttribute(d,x)}const M=i(o,a,d,m,p,y);m==="color"&&(M.vertexColorSpace=c.vertexColorSpace),_.attributes.push(M)}return g===o.TRIANGULAR_MESH&&(_.index=n(o,a,d)),o.destroy(d),_}function n(o,a,l){const h=l.num_faces()*3,u=h*4,d=o._malloc(u);a.GetTrianglesUInt32Array(l,u,d);const f=new Uint32Array(o.HEAPF32.buffer,d,h).slice();return o._free(d),{array:f,itemSize:1}}function i(o,a,l,c,h,u){const d=u.num_components(),g=l.num_points()*d,_=g*h.BYTES_PER_ELEMENT,m=r(o,h),p=o._malloc(_);a.GetAttributeDataArrayForAllPoints(l,u,m,_,p);const y=new h(o.HEAPF32.buffer,p,g).slice();return o._free(p),{name:c,array:y,itemSize:d}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}const tl=101325,el=1270,ic=2048,Ei=ic-1,Cx=[[0,.42,.25,.18,.15],[.4,0,.34,.16,.1],[.24,.34,0,.28,.14],[.16,.18,.3,0,.36],[.14,.12,.18,.36,0]],Lx=[[1980,3120],[2360,3680],[2680,4320],[3040,4950],[3480,5780]];function Se(s){return!Number.isFinite(s)||s>-1e-20&&s<1e-20?0:s}function Wt(s,t,e){return s<t?t:s>e?e:s}function ii(s){const t=Wt(s,0,1);return t*t*(3-2*t)}function wo(s,t,e){const n=Wt(e,3,Ei-4),i=n|0,r=n-i,o=s[t-i+1&Ei],a=s[t-i&Ei],l=s[t-i-1&Ei],c=s[t-i-2&Ei],h=-r*(r-1)*(r-2)*(1/6),u=(r+1)*(r-1)*(r-2)*.5,d=-(r+1)*r*(r-2)*.5,f=(r+1)*r*(r-1)*(1/6);return h*o+u*a+d*l+f*c}function Px(s,t,e){const n=Wt(2*Math.PI*t/e,1e-4,Math.PI*.85);return Math.atan2(s*Math.sin(n),1-s*Math.cos(n))/n}function nn(s,t,e,n,i){const r=2*Math.PI*Wt(t,20,i*.46)/i,o=Math.cos(r),l=Math.sin(r)/(2*Math.max(.15,e)),c=Math.pow(10,n/40);let h=1,u=0,d=0,f=1,g=0,_=0;if(s==="peaking")h=1+l*c,u=-2*o,d=1-l*c,f=1+l/c,g=-2*o,_=1-l/c;else if(s==="highshelf"){const p=2*Math.sqrt(c)*l;h=c*(c+1+(c-1)*o+p),u=-2*c*(c-1+(c+1)*o),d=c*(c+1+(c-1)*o-p),f=c+1-(c-1)*o+p,g=2*(c-1-(c+1)*o),_=c+1-(c-1)*o-p}else s==="lowpass"?(h=(1-o)*.5,u=1-o,d=(1-o)*.5,f=1+l,g=-2*o,_=1-l):s==="highpass"?(h=(1+o)*.5,u=-(1+o),d=(1+o)*.5,f=1+l,g=-2*o,_=1-l):s==="bandpass"&&(h=l,u=0,d=-l,f=1+l,g=-2*o,_=1-l);const m=1/f;return{b0:h*m,b1:u*m,b2:d*m,a1:g*m,a2:_*m}}function Dx(s,t){const e=s-t,n=e/Math.sqrt(1+e*e*.88),i=t/Math.sqrt(1+t*t*.88);return n+i}function cu(s){const t=Wt(s,0,1);if(t<=.001)return 0;const e=.028*ii(t/.1),n=.472*Math.pow(Wt((t-.05)/.6,0,1),1.25),i=.5*Math.pow(Wt((t-.62)/.38,0,1),1.5);return Wt(e+n+i,0,1)}function Sd(){return[{index:1,fNominal:358.5,fSteamFull:394,overblow3x:!1,mode2Drive:.68,pOnset:.058,pLock:.145,bendLowCents:-28,bendHighCents:14,y0:.09,gain:.96,breathGain:1.3,tauPurgeRise:.8,tauPurgeCool:7.5,cutupW:.046,solo:!1,mute:!1},{index:2,fNominal:452,fSteamFull:532.5,overblow3x:!1,mode2Drive:.68,pOnset:.09,pLock:.195,bendLowCents:-34,bendHighCents:16,y0:.07,gain:1.12,breathGain:1.22,tauPurgeRise:.76,tauPurgeCool:7.2,cutupW:.041,solo:!1,mute:!1},{index:3,fNominal:556,fSteamFull:583.5,overblow3x:!0,mode2Drive:.9,pOnset:.145,pLock:.278,bendLowCents:-36,bendHighCents:19,y0:.14,gain:.76,breathGain:1.26,tauPurgeRise:.72,tauPurgeCool:6.8,cutupW:.039,solo:!1,mute:!1},{index:4,fNominal:580,fSteamFull:725.5,overblow3x:!1,mode2Drive:.72,pOnset:.205,pLock:.34,bendLowCents:-32,bendHighCents:18,y0:.14,gain:1.08,breathGain:1.1,tauPurgeRise:.58,tauPurgeCool:6.5,cutupW:.036,solo:!1,mute:!1},{index:5,fNominal:682,fSteamFull:817.5,overblow3x:!1,mode2Drive:.74,pOnset:.315,pLock:.485,bendLowCents:-36,bendHighCents:20,y0:.32,gain:1.12,breathGain:1.05,tauPurgeRise:.66,tauPurgeCool:6.2,cutupW:.033,solo:!1,mute:!1}]}class Ix{constructor(t=48e3,e=null){this.sampleRate=t,this.oversample=2,this.fsInt=this.sampleRate*this.oversample,this.dtInt=1/this.fsInt,this.leverTarget=0,this.leverSmooth=0,this.boilerPressureKpaG=el,this.bowlKpaG=0,this.prevBowlKpaG=0,this.plenumP=tl,this.pNorm=0,this.jetVelocity=0,this.massFlowOut=0,this.condensateWet=.85,this.bowlAcFeedback=0,this.plenumTauScale=1,this.jetGain=1,this.turbulenceGain=1,this.sputterGain=.42,this.couplingCoeff=.016,this.overblowEnabled=!0,this.rngState=308724006,this.sputterFast=0,this.sputterSlow=0,this.boilFast=0,this.boilSlow=0,this.slotJetLow={z1:0,z2:0,c:null},this.slotJetBp1={z1:0,z2:0,c:null},this.slotJetBp2={z1:0,z2:0,c:null},this.slotJetLp={z1:0,z2:0,c:null},this.crackPuffEnv=0,this.hpSub1={z1:0,z2:0,c:null},this.hpSub2={z1:0,z2:0,c:null},this.bodyBowlLow={z1:0,z2:0,c:null},this.bodyBowlMid={z1:0,z2:0,c:null},this.radMidPresence={z1:0,z2:0,c:null},this.radShelf={z1:0,z2:0,c:null},this.bellHornLp1={z1:0,z2:0,c:null},this.bellHornLp2={z1:0,z2:0,c:null},this.aaFilter={z1:0,z2:0,c:null},this.mixDcX1=0,this.mixDcY1=0,this.sleeping=!0,this.quietSamples=0,this.bypass=!1,this.chambers=[],this.prevChamberPressures=new Float64Array(5),this.telemetry={lever:0,valveCv:0,plenumKpaG:0,jetVelocity:0,massFlow:0,overblowBlend:0,condensateWet:0,steamReplace:[0,0,0,0,0],chamberOnset:[0,0,0,0,0],chamberRmsDb:[-96,-96,-96,-96,-96],chamberFreqs:[358.5,452,556,580,682]},this._initChambers(Sd()),this._updateFilterCoefficients(),e&&this.applyConfig(e)}_initChambers(t){this.chambers=t.map((e,n)=>{const i=e.fNominal??e.fMid??440,r=e.fSteamFull??e.fFull??i*1.12;return{index:n+1,fNominal:i,fSteamFull:r,overblow3x:!!e.overblow3x,mode2Drive:e.mode2Drive??.72,pOnset:e.pOnset??.06+n*.06,pLock:e.pLock??.15+n*.08,bendLowCents:e.bendLowCents??-34,bendHighCents:e.bendHighCents??18,y0:e.y0??.14,gain:e.gain??1.05,breathGain:e.breathGain??1.15,tauPurgeRise:e.tauPurgeRise??.74,tauPurgeCool:e.tauPurgeCool??6.8,cutupW:e.cutupW??.04,solo:!!e.solo,mute:!!e.mute,fcBoreFixed:n===2?4100:Wt(r*5.2,2100,4300),boreBuf:new Float64Array(ic),jetBuf:new Float64Array(ic),wIdx:0,yGas:0,yWall:0,ySteam:0,onsetSmooth:0,overblowBlend:0,fSmooth:i*.98,tau1Smooth:80,tau3Smooth:27,rBoreSmooth:.84,lpState:0,dcX1:0,dcY1:0,radShearLp1:0,radShearLp2:0,puffMean:0,lipEnvSmooth:0,prevMouthFlow:0,formantZ1:0,formantZ2:0,formant3Z1:0,formant3Z2:0,edgeLp:0,edgeHp:0,hfJetLp:0,hfJetHp:0,shell1:{z1:0,z2:0,c:null},shell2:{z1:0,z2:0,c:null},eddyFast:0,eddySlow:0,boilChFast:0,boilChSlow:0,rmsAcc:0,rmsCount:0,lastOut:0,lastFreq:i}})}_runBiquad(t,e){const n=t.c,i=n.b0*e+t.z1;return t.z1=Se(n.b1*e-n.a1*i+t.z2),t.z2=Se(n.b2*e-n.a2*i),Se(i)}_updateFilterCoefficients(){this.fsInt=this.sampleRate*this.oversample,this.dtInt=1/this.fsInt;const t=this.fsInt,e=this.dtInt;this.aLeverOpen=1-Math.exp(-e/.016),this.aLeverClose=1-Math.exp(-e/.024),this.aPuffAtk=1-Math.exp(-e/.01),this.aPuffRel=1-Math.exp(-e/.095),this.aCondCool=1-Math.exp(-e/5.5),this.aFreqSmooth=1-Math.exp(-e/.016),this.aTau=1-Math.exp(-e/.0025),this.aOnsetAtk=1-Math.exp(-e/.022),this.aOnsetRel=1-Math.exp(-e/.052),this.aGasCoolFast=1-Math.exp(-e/.3),this.aGasCoolSlow=1-Math.exp(-e/.8),this.aWallRise=1-Math.exp(-e/1.45),this.aOverAtk=1-Math.exp(-e/.16),this.aOverRel=1-Math.exp(-e/.42),this.aRAtk=1-Math.exp(-e/.016),this.aRRel=1-Math.exp(-e/.09),this.radFsScale=t/96e3,this.negTwoPiOverFs=-2*Math.PI/t,this.dcR=Math.exp(-2*Math.PI*28/t),this.mixDcR=Math.exp(-2*Math.PI*24/t),this.aPuffDc=1-Math.exp(-2*Math.PI*24/t),this.aLipEnv=1-Math.exp(-2*Math.PI*1800/t),this.aSputFast=1-Math.exp(-2*Math.PI*26/t),this.aSputSlow=1-Math.exp(-2*Math.PI*7/t),this.sputScale=Math.sqrt(t*3/42),this.aEddyFast=1-Math.exp(-2*Math.PI*5.8/t),this.aEddySlow=1-Math.exp(-2*Math.PI*.9/t),this.eddyScale=Math.sqrt(t*3/10.5),this.aBoilChFast=1-Math.exp(-2*Math.PI*18/t),this.aBoilChSlow=1-Math.exp(-2*Math.PI*4.5/t),this.boilChScale=Math.sqrt(t*3/30),this.aEdgeLp=Math.exp(-2*Math.PI*2850/t),this.aEdgeHp=Math.exp(-2*Math.PI*820/t),this.aHfJetLp=Math.exp(-2*Math.PI*5500/t),this.aHfJetHp=Math.exp(-2*Math.PI*1350/t),this.slotJetLow.c=nn("bandpass",500,.4,0,t),this.slotJetBp1.c=nn("bandpass",1180,.72,0,t),this.slotJetBp2.c=nn("bandpass",2450,.82,0,t),this.slotJetLp.c=nn("lowpass",3850,.72,0,t);for(let n=0;n<this.chambers.length;n++){const i=this.chambers[n],[r,o]=Lx[n]||[2400,4200];i.shell1.c=nn("bandpass",r,3,0,t),i.shell2.c=nn("bandpass",o,3.4,0,t),i.lpBoreA=Math.exp(-2*Math.PI*i.fcBoreFixed/t),i.aWallCool=1-Math.exp(-e/i.tauPurgeCool)}this.hpSub1.c=nn("highpass",346,.76,0,t),this.hpSub2.c=nn("highpass",320,.73,0,t),this.bodyBowlLow.c=nn("peaking",404,1.05,.6,t),this.bodyBowlMid.c=nn("peaking",635,1.15,-1.2,t),this.radMidPresence.c=nn("peaking",1680,.88,6.2,t),this.radShelf.c=nn("highshelf",1620,.65,7.2,t),this.bellHornLp1.c=nn("lowpass",3960,.71,0,t),this.bellHornLp2.c=nn("lowpass",6150,.71,0,t),this.aaFilter.c=nn("lowpass",.43*this.sampleRate,Math.SQRT1_2,0,t)}setOversample(t){const e=t===1?1:2;e!==this.oversample&&(this.oversample=e,this._updateFilterCoefficients(),this.resetStates())}resetStates(){for(let t=0;t<this.chambers.length;t++){const e=this.chambers[t];e.boreBuf.fill(0),e.jetBuf.fill(0),e.wIdx=0,e.yGas=0,e.yWall=0,e.ySteam=0,e.onsetSmooth=0,e.overblowBlend=0,e.fSmooth=e.fNominal*.98,e.rBoreSmooth=.84,e.lpState=0,e.dcX1=0,e.dcY1=0,e.radShearLp1=0,e.radShearLp2=0,e.puffMean=0,e.lipEnvSmooth=0,e.prevMouthFlow=0,e.formantZ1=0,e.formantZ2=0,e.formant3Z1=0,e.formant3Z2=0,e.edgeLp=0,e.edgeHp=0,e.hfJetLp=0,e.hfJetHp=0,e.shell1.z1=0,e.shell1.z2=0,e.shell2.z1=0,e.shell2.z2=0,e.eddyFast=0,e.eddySlow=0,e.boilChFast=0,e.boilChSlow=0,e.rmsAcc=0,e.rmsCount=0,e.lastOut=0,this.prevChamberPressures[t]=0}this.bowlKpaG=0,this.prevBowlKpaG=0,this.plenumP=tl,this.pNorm=0,this.jetVelocity=0,this.condensateWet=.85,this.bowlAcFeedback=0,this.crackPuffEnv=0,this.sputterFast=0,this.sputterSlow=0,this.boilFast=0,this.boilSlow=0;for(const t of[this.slotJetLow,this.slotJetBp1,this.slotJetBp2,this.slotJetLp,this.hpSub1,this.hpSub2,this.bodyBowlLow,this.bodyBowlMid,this.radMidPresence,this.radShelf,this.bellHornLp1,this.bellHornLp2,this.aaFilter])t.z1=0,t.z2=0;this.mixDcX1=0,this.mixDcY1=0}applyConfig(t){if(!(!t||typeof t!="object")&&(t.boilerPressureKpaG!==void 0&&(this.boilerPressureKpaG=Wt(Number(t.boilerPressureKpaG),500,1500)),t.oversample!==void 0&&this.setOversample(Number(t.oversample)),t.plenumTauScale!==void 0&&(this.plenumTauScale=Wt(Number(t.plenumTauScale),.35,3.5)),t.jetGain!==void 0&&(this.jetGain=Wt(Number(t.jetGain),.3,2)),t.turbulenceGain!==void 0&&(this.turbulenceGain=Wt(Number(t.turbulenceGain),0,2.5)),t.sputterGain!==void 0&&(this.sputterGain=Wt(Number(t.sputterGain),0,1.5)),t.couplingCoeff!==void 0&&(this.couplingCoeff=Wt(Number(t.couplingCoeff),0,.06)),t.overblowEnabled!==void 0&&(this.overblowEnabled=!!t.overblowEnabled),Array.isArray(t.chambers)))for(let e=0;e<Math.min(5,t.chambers.length);e++){const n=t.chambers[e],i=this.chambers[e];!n||!i||((n.fNominal!==void 0||n.fMid!==void 0)&&(i.fNominal=Wt(Number(n.fNominal??n.fMid),200,1400)),(n.fSteamFull!==void 0||n.fFull!==void 0)&&(i.fSteamFull=Wt(Number(n.fSteamFull??n.fFull),200,1600),i.fcBoreFixed=e===2?4100:Wt(i.fSteamFull*5.2,2100,4300),i.lpBoreA=Math.exp(-2*Math.PI*i.fcBoreFixed/this.fsInt)),n.overblow3x!==void 0&&(i.overblow3x=!!n.overblow3x),n.mode2Drive!==void 0&&(i.mode2Drive=Wt(Number(n.mode2Drive),0,1.5)),n.pOnset!==void 0&&(i.pOnset=Wt(Number(n.pOnset),.02,.75)),n.pLock!==void 0&&(i.pLock=Wt(Number(n.pLock),i.pOnset+.03,.92)),n.y0!==void 0&&(i.y0=Wt(Number(n.y0),-.45,.45)),n.gain!==void 0&&(i.gain=Wt(Number(n.gain),0,2.5)),n.cutupW!==void 0&&(i.cutupW=Wt(Number(n.cutupW),.018,.08)),n.solo!==void 0&&(i.solo=!!n.solo),n.mute!==void 0&&(i.mute=!!n.mute))}}setLever(t){this.leverTarget=Wt(Number(t)||0,0,1),this.leverTarget>1e-4&&(this.sleeping=!1,this.quietSamples=0)}_nextRand(){let t=this.rngState|0;return t^=t<<13,t^=t>>>17,t^=t<<5,this.rngState=t,(t>>>0)/2147483648-1}_stepPhysicsSample(){const t=this.dtInt,e=this.fsInt,n=this.leverTarget>this.leverSmooth?this.aLeverOpen:this.aLeverClose;this.leverSmooth+=(this.leverTarget-this.leverSmooth)*n;const i=cu(this.leverSmooth),r=this.boilerPressureKpaG/el,o=this.boilerPressureKpaG*.88*(1.35*i/(1+.35*i)),l=(o>this.bowlKpaG?.048-.018*i:.155)*this.plenumTauScale;this.prevBowlKpaG=this.bowlKpaG,this.bowlKpaG+=(o-this.bowlKpaG)*(1-Math.exp(-t/Math.max(.008,l))),this.bowlKpaG<1e-4&&this.leverSmooth<1e-4&&(this.bowlKpaG=0);const c=Math.max(0,(this.bowlKpaG-this.prevBowlKpaG)/(t*9500)),h=Wt(c*(.55+.65*this.condensateWet),0,1.35),u=h>this.crackPuffEnv?this.aPuffAtk:this.aPuffRel;this.crackPuffEnv+=(h-this.crackPuffEnv)*u,this.plenumP=tl+this.bowlKpaG*1e3;const d=this.bowlKpaG/(.88*el),f=Math.max(0,d*(1+this.bowlAcFeedback));if(this.pNorm=f,d>.06){const tt=(.75+2.1*d)/.28;this.condensateWet+=(0-this.condensateWet)*(1-Math.exp(-t*tt))}else this.condensateWet+=(.85-this.condensateWet)*this.aCondCool;const g=this._nextRand();this.sputterFast+=(g-this.sputterFast)*this.aSputFast,this.sputterSlow+=(this.sputterFast-this.sputterSlow)*this.aSputSlow;const _=Wt((this.sputterFast-this.sputterSlow)*this.sputScale,-1.2,1.2);this.boilFast+=(g-this.boilFast)*this.aEddyFast,this.boilSlow+=(this.boilFast-this.boilSlow)*this.aEddySlow;const m=Wt((this.boilFast-this.boilSlow)*this.eddyScale,-1.2,1.2),p=this.sputterGain*this.condensateWet*ii(d/.07)*(1-.35*ii((d-.7)/.3)),y=1+.14*p*_;this.jetVelocity=312*Math.pow(Wt(f,0,1.25),.54)*(1+.004*m*this.turbulenceGain)*(1+.04*p*_),this.massFlowOut=.245*r*Math.pow(Wt(d,0,1.25),.82);const x=this._nextRand(),M=this._runBiquad(this.slotJetLow,x),L=this._runBiquad(this.slotJetLp,.74*this._runBiquad(this.slotJetBp1,x)+.54*this._runBiquad(this.slotJetBp2,x)),b=Wt(1+this.bowlAcFeedback*16,.65,1.42),A=Wt(f,0,1.2),N=A>0?Math.pow(A,1.85):0,E=.016*(A>0?Math.pow(A,.7):0)+.128*N,v=.012*(A>0?Math.pow(A,.68):0)+.016*N,R=this.turbulenceGain*y*b*(E*M+(v+.038*this.crackPuffEnv)*L);let P=!1;for(let tt=0;tt<5;tt++)if(this.chambers[tt].solo){P=!0;break}const O=d>.2?Math.pow(Wt((d-.2)/.72,0,1),1.2):0,B=.36+.78*Math.min(1.2,d),z=d<.22?this.aGasCoolFast:this.aGasCoolSlow,U=Wt(f,0,1.15),Y=U>0?Math.pow(U,.75):0,F=this.turbulenceGain,K=ii((f-.96)/.14),Z=ii((f-.5)/.42),st=Z>0?Math.pow(Z,1.08):0,dt=Z>0?Math.pow(Z,1.1):0,ft=Z>0?Math.pow(Z,1.12):0,I=Z>0?Math.pow(Z,1.15):0,V=Z>0?Math.pow(Z,1.2):0,at=f>0?Math.pow(Wt(f/.18,0,1.5),.7):0,k=Wt(1.05-.12*U,.89,1.11),nt=1.18-.16*Z;let mt=P?0:R,Q=0;for(let tt=0;tt<5;tt++){const S=this.chambers[tt],Et=S.wIdx,pt=Wt((f-S.pOnset)/Math.max(.03,S.pLock-S.pOnset),0,1),Tt=ii(pt),ct=Tt>S.onsetSmooth?this.aOnsetAtk:this.aOnsetRel;S.onsetSmooth+=(Tt-S.onsetSmooth)*ct;const At=S.onsetSmooth,_t=4*At*(1-At),T=O>=S.yGas?1-Math.exp(-t/Math.max(.06,S.tauPurgeRise/B)):z;S.yGas+=(O-S.yGas)*T,S.yGas=Wt(S.yGas,0,1);const W=O>=S.yWall?this.aWallRise:S.aWallCool;S.yWall+=(O-S.yWall)*W,S.yWall=Wt(S.yWall,0,1),S.ySteam=Wt(.86*S.yGas+.14*S.yWall,0,1);const et=1-ii((f-S.pOnset)/Math.max(.15,.5-S.pOnset)),ht=S.bendLowCents*et+S.bendHighCents*K,it=Math.pow(2,ht/1200),yt=(S.fNominal+(S.fSteamFull-S.fNominal)*S.ySteam)*it;S.fSmooth+=(yt-S.fSmooth)*this.aFreqSmooth;const St=this._nextRand();S.eddyFast+=(St-S.eddyFast)*this.aEddyFast,S.eddySlow+=(S.eddyFast-S.eddySlow)*this.aEddySlow;const Gt=Wt((S.eddyFast-S.eddySlow)*this.eddyScale,-1.4,1.4);S.boilChFast+=(St-S.boilChFast)*this.aBoilChFast,S.boilChSlow+=(S.boilChFast-S.boilChSlow)*this.aBoilChSlow;const lt=Wt((S.boilChFast-S.boilChSlow)*this.boilChScale,-1.4,1.4),vt=(.0014+.0016*U+.0028*_t)*F,Ht=(5e-4+9e-4*U)*F,Ft=Wt(S.fSmooth*(1+Gt*vt+lt*Ht),160,1600),ne=S.overblow3x&&this.overblowEnabled?ii((f-.66)/.2)*ii((S.ySteam-.32)/.38):0,Zt=ne>S.overblowBlend?this.aOverAtk:this.aOverRel;S.overblowBlend+=(ne-S.overblowBlend)*Zt;const le=S.overblowBlend*Wt(.88+F*(.22*Gt+.14*lt),.52,1.22),H=S.lpBoreA,wt=Ft*(1+1.984*S.overblowBlend),rt=Px(H,wt,e),q=e/(2*Ft)-rt,ut=.844+.072*At,ot=ut>S.rBoreSmooth?this.aRAtk:this.aRRel;S.rBoreSmooth+=(ut-S.rBoreSmooth)*ot;const Ut=wo(S.boreBuf,Et,q);S.lpState=Se((1-H)*Ut+H*S.lpState);const It=-S.rBoreSmooth*S.lpState,Jt=Ut-S.lpState*.65;S.jetBuf[Et&Ei]=S.lpState;const jt=e/(2*Ft),ue=e/(2*Ft*2.984),Ce=1+F*(.025*_t*Gt+.008*U*lt),Pn=1+F*(.016*Gt+.012*U*lt),Qe=Wt(jt*k*Ce,jt*.82,jt*1.2),ln=Wt(ue*(.98+.02*k)*Pn,ue*.8,ue*1.22);S.tau1Smooth+=(Qe-S.tau1Smooth)*this.aTau,S.tau3Smooth+=(ln-S.tau3Smooth)*this.aTau;const gn=wo(S.jetBuf,Et,S.tau1Smooth),Xn=wo(S.jetBuf,Et,S.tau3Smooth),Tn=wo(S.jetBuf,Et,S.tau3Smooth*2),_n=(Xn-S.lpState-Tn)*.62;S.edgeLp=Se(this.aEdgeLp*S.edgeLp+(1-this.aEdgeLp)*St),S.edgeHp=Se(this.aEdgeHp*S.edgeHp+(1-this.aEdgeHp)*S.edgeLp);const qn=S.edgeLp-S.edgeHp,Yn=2*Math.PI*Wt(Ft,200,1800)/e,jn=1-Yn/6.5,es=(1-jn)*qn+2*jn*Math.cos(Yn)*S.formantZ1-jn*jn*S.formantZ2;S.formantZ2=Se(S.formantZ1),S.formantZ1=Se(es);const ns=2*Math.PI*Wt(Ft*2.98,600,4600)/e,di=1-ns/4,Ks=(1-di)*qn+2*di*Math.cos(ns)*S.formant3Z1-di*di*S.formant3Z2;S.formant3Z2=Se(S.formant3Z1),S.formant3Z1=Se(Ks);const Zs=(.88*S.formantZ1+.26*S.formant3Z1)*S.breathGain,Vr=Math.max(.04,1-.68*At-.28*Z)+.62*_t,Wr=Wt(.26+1.45*Math.max(0,S.lpState*2.5)+.75*Math.abs(Jt*2),.2,2.15),w=F*y*(.082*at*Vr*Zs+.017*At*(.42+.45*U)*(1-.48*Z)*Wr*(.65*Zs+.35*qn));let G=0;if(this.couplingCoeff>0){const Kd=Cx[tt];for(let $s=0;$s<5;$s++)$s!==tt&&(G+=Kd[$s]*this.prevChamberPressures[$s]);G*=this.couplingCoeff}const J=Wt(1+F*(.16*Gt+.14*lt),.68,1.34),$=S.mode2Drive*I*J,X=1-.91*S.overblowBlend,Mt=gn*X+_n*(le*1.45+$*(1-.78*S.overblowBlend)),Lt=2.35+2*dt+.4*le,Nt=S.y0*(.08+.92*Z)+F*(.018*_t*Gt+.015*U*lt),Ot=Lt*(Mt+G*1.35)+w*1.25,Yt=Dx(Ot,Nt),Kt=1+F*((.18*_t+.028*U)*Gt+.024*U*lt),se=.064*nt*this.jetGain*At*Kt*y*(.98+.26*Y)*Yt+w,ce=It+se,xe=ce-S.dcX1+this.dcR*S.dcY1;S.dcX1=Se(ce),S.dcY1=Se(xe);const ye=1+F*(.14*Gt+.12*lt),oe=(S.lpState*2+se*2.3)*ye,Vt=.5*(oe+Math.sqrt(oe*oe+.24));S.puffMean+=(Vt-S.puffMean)*this.aPuffDc;const Le=(Vt-S.puffMean)*(.03+.88*I),he=tt===4?.56:tt===3?.34:.24,hn=tt===0?1.48:tt===1?1.52:tt===3?.56:.24,fi=-_n*(hn*st*J)*(1-.72*S.overblowBlend),tn=.96*S.lpState+se*(1.02+.68*Z)+Le*he+fi,pi=Ft*(1+1.984*S.overblowBlend),Me=Wt(pi*(1.28+3.25*ft),460,4350),Ve=Math.exp(this.negTwoPiOverFs*Me);S.radShearLp1=Se(Ve*S.radShearLp1+(1-Ve)*tn),S.radShearLp2=Se(Ve*S.radShearLp2+(1-Ve)*S.radShearLp1);const qe=S.radShearLp2,We=520/Math.max(360,pi)*this.radFsScale,Ye=(qe-S.prevMouthFlow)*We;S.prevMouthFlow=Se(qe);const Js=Math.max(0,Vt)+.65*Math.abs(Jt*2.4);S.lipEnvSmooth+=(Js-S.lipEnvSmooth)*this.aLipEnv;const Kn=Wt(.22+2.35*S.lipEnvSmooth,.18,2.8),Vd=this._nextRand();S.hfJetLp=Se(this.aHfJetLp*S.hfJetLp+(1-this.aHfJetLp)*Vd),S.hfJetHp=Se(this.aHfJetHp*S.hfJetHp+(1-this.aHfJetHp)*S.hfJetLp);const ha=(S.hfJetLp-S.hfJetHp)*Kn,Wd=.78*this._runBiquad(S.shell1,ha)+.54*this._runBiquad(S.shell2,ha)+.34*ha,Xd=(.35+.65*F)*y*At*(.004+.185*V)*Wd,qd=.4+.6*Wt(Wr*.6,0,1.45),Yd=F*y*(at+.55*this.crackPuffEnv)*(.13*Vr+.055*At*(1-.55*Z))*qd*(.68*Zs+.32*qn),jd=tt===0?1.02-.12*Z:tt===1?1.04+.08*Z:tt===2?.34+1.16*S.overblowBlend:tt===3?1.32-.32*Z:.78+.5*Z,ua=((1.44-.82*Z)*qe+(.1+4.85*dt)*Ye+Yd*(1-.58*Z)+Xd*1.35)*S.gain*jd;!Number.isFinite(xe)||!Number.isFinite(S.lpState)||!Number.isFinite(ua)?(S.boreBuf.fill(0),S.jetBuf.fill(0),S.lpState=0,S.dcX1=0,S.dcY1=0,S.radShearLp1=0,S.radShearLp2=0,S.puffMean=0,S.lipEnvSmooth=0,S.prevMouthFlow=0):S.boreBuf[Et&Ei]=Se(Wt(xe,-3.5,3.5)),S.wIdx=Et+1&Ei;const Xr=Number.isFinite(ua)?ua*.095:0;S.lastOut=Xr,S.lastFreq=S.fSmooth*(1+1.984*S.overblowBlend),S.rmsAcc+=Xr*Xr*24,S.rmsCount++,Q+=S.lpState,!S.mute&&(!P||S.solo)&&(mt+=Xr)}for(let tt=0;tt<5;tt++)this.prevChamberPressures[tt]=this.chambers[tt].lpState;this.bowlAcFeedback=Se(Wt(Q*this.couplingCoeff*.35,-.025,.025));const bt=mt-this.mixDcX1+this.mixDcR*this.mixDcY1;this.mixDcX1=Se(mt),this.mixDcY1=Se(bt);let j=this._runBiquad(this.hpSub1,this.mixDcY1);return j=this._runBiquad(this.hpSub2,j),j=this._runBiquad(this.bodyBowlLow,j),j=this._runBiquad(this.bodyBowlMid,j),j=this._runBiquad(this.radMidPresence,j),j=this._runBiquad(this.radShelf,j),j=this._runBiquad(this.bellHornLp1,j),j=this._runBiquad(this.bellHornLp2,j),this.oversample===2&&(j=this._runBiquad(this.aaFilter,j)),Number.isFinite(j)?j:0}process(t,e,n){if(this.bypass||this.sleeping){t.fill(0),e&&e!==t&&e.fill(0);return}const i=this.oversample;let r=0;for(let o=0;o<n;o++){let a=0;i===2?(this._stepPhysicsSample(),a=this._stepPhysicsSample()):a=this._stepPhysicsSample();const l=e&&e!==t?(this.chambers[0].lastOut+.6*this.chambers[1].lastOut-.6*this.chambers[3].lastOut-this.chambers[4].lastOut)*.035:0,c=a+l,h=Math.abs(c),u=h<=.94?c:(c<0?-1:1)*(.94+.05*Math.tanh((h-.94)/.05));if(t[o]=Se(u),h>r&&(r=h),e&&e!==t){const d=a-l,f=Math.abs(d),g=f<=.94?d:(d<0?-1:1)*(.94+.05*Math.tanh((f-.94)/.05));e[o]=Se(g),f>r&&(r=f)}}this.leverTarget<=1e-4&&this.leverSmooth<=1e-4&&r<1e-6?(this.quietSamples+=n,this.quietSamples>=Math.round(.5*this.sampleRate)&&(this.resetStates(),this.sleeping=!0,this.quietSamples=0)):this.quietSamples=0}consumeTelemetry(){for(let t=0;t<5;t++){const e=this.chambers[t],n=e.rmsCount>0?e.rmsAcc/e.rmsCount:0;e.rmsAcc=0,e.rmsCount=0,this.telemetry.steamReplace[t]=e.ySteam,this.telemetry.chamberOnset[t]=e.onsetSmooth,this.telemetry.chamberRmsDb[t]=10*Math.log10(n+1e-12),this.telemetry.chamberFreqs[t]=e.lastFreq}return this.telemetry.lever=this.leverSmooth,this.telemetry.valveCv=cu(this.leverSmooth),this.telemetry.plenumKpaG=this.bowlKpaG,this.telemetry.jetVelocity=this.jetVelocity,this.telemetry.massFlow=this.massFlowOut,this.telemetry.overblowBlend=this.chambers[2].overblowBlend,this.telemetry.condensateWet=this.condensateWet,this.telemetry}}if(typeof AudioWorkletProcessor<"u"&&typeof registerProcessor=="function"){class s extends AudioWorkletProcessor{constructor(e){super();const n=e?.processorOptions?.config??null;this.core=new Ix(sampleRate,n),this.telemetryEnabled=n?.telemetryEnabled!==!1,this.framesSinceTelemetry=0,this.procAvgMs=0,this.procMaxMs=0,this.port.onmessage=i=>{const r=i.data;r&&(r.type==="lever"?this.core.setLever(r.value):r.type==="config"?(r.config?.telemetryEnabled!==void 0&&(this.telemetryEnabled=!!r.config.telemetryEnabled),this.core.applyConfig(r.config)):r.type==="reset"?(this.core.resetStates(),this.core.sleeping=!0,this.core.quietSamples=0):r.type==="bypass"?this.core.bypass=!!r.value:r.type==="getDiag"&&(this.port.postMessage({type:"diag",sleeping:this.core.sleeping,bypass:this.core.bypass,oversample:this.core.oversample,avgMs:this.procAvgMs,maxMs:this.procMaxMs}),this.procMaxMs=0))}}process(e,n){const i=n[0];if(!i||i.length===0)return!0;const r=i[0],o=i.length>1?i[1]:i[0],a=typeof performance<"u"?performance.now():0;if(this.core.process(r,o,r.length),typeof performance<"u"){const l=performance.now()-a;this.procAvgMs=this.procAvgMs*.96+l*.04,l>this.procMaxMs&&(this.procMaxMs=l)}if(this.telemetryEnabled&&!this.core.sleeping&&!this.core.bypass&&(this.framesSinceTelemetry+=r.length,this.framesSinceTelemetry>=1536)){this.framesSinceTelemetry=0;const l=this.core.consumeTelemetry();this.port.postMessage({type:"telemetry",lever:l.lever,valveCv:l.valveCv,plenumKpaG:l.plenumKpaG,jetVelocity:l.jetVelocity,massFlow:l.massFlow,overblowBlend:l.overblowBlend,condensateWet:l.condensateWet,steamReplace:[...l.steamReplace],chamberOnset:[...l.chamberOnset],chamberRmsDb:[...l.chamberRmsDb],chamberFreqs:[...l.chamberFreqs]})}return!0}}registerProcessor("c1266-whistle-processor",s)}const Nx=Sd(),Zi={id:"c1266_calibrated",name:"C12 66 実車DSP較正標準 (F6jbPoRi57E準拠)",description:"真岡鐵道 C12 66 基準録音(区間A/B/C)のスペクトル・過渡応答・山裾残響に厳密一致",boilerPressureKpaG:1270,oversample:2,plenumTauScale:1,jetGain:1,turbulenceGain:1,sputterGain:.42,couplingCoeff:.018,overblowEnabled:!0,ambienceAmount:.45,distanceMeters:16,masterVolume:.84,chambers:Nx.map((s,t)=>({...s,name:["第1音室 (最低音・胴鳴り基幹)","第2音室 (長三度・中低域核)","第3音室 (五度・強吹き3f開花)","第4音室 (長六度・倍音支柱)","第5音室 (最高音・高開度ロック)"][t]}))};({...Zi,chambers:Zi.chambers.map(s=>({...s}))});const bd={...Zi,id:"c1266_cab_dry_3d",name:"C12 66 キャブ横近接ドライ (Web 3D音源直結用)",description:"区間C(13m15s)相当の純粋近接ドライ出力 (Three.js PannerNode統合基準)",ambienceAmount:0,distanceMeters:2,chambers:Zi.chambers.map(s=>({...s}))};({...Zi,chambers:Zi.chambers.map(s=>({...s}))});function nl(s,t,e){return s<t?t:s>e?e:s}function Ux(s=.45,t=12){const e=nl(Number(s)??.45,0,1),n=nl(Number(t)||12,1.5,300);if(e<=.001)return{ambienceAmount:0,distanceMeters:n,fc:2e4,dryGain:1,wetGain:0};const i=2+(n-2)*(.25+.75*e),r=2e4*Math.pow(2/Math.max(2,i),.22),o=nl(r,4200,2e4),a=Math.min(1,Math.pow(10/Math.max(10,i),.2)),l=a*(1-.18*e),c=a*(.54*Math.pow(e,.93));return{ambienceAmount:e,distanceMeters:n,fc:o,dryGain:l,wetGain:c}}function Ox(s,t=3.2){const e=Math.max(8e3,Number(s)||48e3),n=Math.max(1,Math.floor(e*t)),i=new Float32Array(n),r=new Float32Array(n),o=[{t:.135,gL:.065,gR:.055,spreadMs:24},{t:.235,gL:.095,gR:-.085,spreadMs:36},{t:.355,gL:.125,gR:.11,spreadMs:48},{t:.465,gL:-.095,gR:.105,spreadMs:56},{t:.76,gL:.078,gR:.07,spreadMs:72},{t:1.05,gL:-.052,gR:.056,spreadMs:85},{t:1.33,gL:.036,gR:-.04,spreadMs:96}],a=4.1/6.9078,l=3.5/6.9078,c=1.65/6.9078,h=Math.exp(-2*Math.PI*1200/e),u=Math.exp(-2*Math.PI*3e3/e),d=Math.exp(-2*Math.PI*6500/e),f=Math.exp(-2*Math.PI*240/e),g=[1813145249,2654435769],_=[i,r];for(let x=0;x<2;x++){const M=_[x];let L=g[x],b=0,A=0,N=0,E=0;for(let v=0;v<n;v++){L^=L<<13,L^=L>>>17,L^=L<<5;const R=(L>>>0)/2147483648-1,P=v/e,O=P<.075?P/.075*(P/.075):1;b=h*b+(1-h)*R,A=u*A+(1-u)*R,N=d*N+(1-d)*R,E=f*E+(1-f)*b;const B=b-E,z=A-b,U=N-A,Y=1+.42*Math.exp(-Math.pow((P-.36)/.16,2))+.26*Math.exp(-Math.pow((P-.78)/.22,2)),F=Math.exp(-P/a)*.46*Y,K=Math.exp(-P/l)*.3*Y,Z=Math.exp(-P/c)*.12;M[v]=O*(B*F+z*K+U*Z)}for(let v=0;v<o.length;v++){const R=o[v],P=x===0?R.gL:R.gR,O=Math.floor((R.t+(x===0?-1:1)*.0031*(v%3+1))*e),B=Math.max(8,Math.floor(R.spreadMs*5e-4*e));let z=0;for(let F=-B;F<=B;F++){const K=.5*(1+Math.cos(Math.PI*F/(B+1)));z+=K*K}const U=P/Math.sqrt(Math.max(1,z));let Y=0;for(let F=-B;F<=B;F++){const K=O+F;if(K>=1&&K<n){L^=L<<13,L^=L>>>17,L^=L<<5;const Z=(L>>>0)/2147483648-1;Y=u*Y+(1-u)*Z;const st=.5*(1+Math.cos(Math.PI*F/(B+1)));M[K]+=U*st*Y*1.75}}}}let m=0;for(let x=0;x<n;x++)m+=.5*(i[x]*i[x]+r[x]*r[x]);const p=m>1e-8?1/Math.sqrt(m):1,y=Math.min(1.8,p*.54);for(let x=0;x<n;x++)i[x]*=y,r[x]*=y;return{length:n,left:i,right:r,durationSec:t}}let Td=class{constructor(t,e={}){this.ctx=t,this.workletUrl=e.workletUrl??new URL(""+new URL("whistle-worklet-H_Ob0Fns.js",import.meta.url).href,import.meta.url).href,this.config=JSON.parse(JSON.stringify(e.config??Zi)),this.onTelemetry=e.onTelemetry??null,this.workletNode=null,this.dryOutputNode=null,this.distFilter=null,this.convolverNode=null,this.dryGain=null,this.wetGain=null,this.outputNode=null,this._readyPromise=null}async init(){return this._readyPromise?this._readyPromise:(this._readyPromise=(async()=>(await this.ctx.audioWorklet.addModule(this.workletUrl),this.workletNode=new AudioWorkletNode(this.ctx,"c1266-whistle-processor",{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2],processorOptions:{config:this.config}}),this.workletNode.port.onmessage=t=>{t.data?.type==="telemetry"&&typeof this.onTelemetry=="function"&&this.onTelemetry(t.data)},this.dryOutputNode=this.ctx.createGain(),this.dryOutputNode.gain.value=1,this.workletNode.connect(this.dryOutputNode),(this.config.ambienceAmount??.45)>0&&this._ensureAmbienceGraph(),this))(),this._readyPromise)}_ensureAmbienceGraph(){this.outputNode||!this.dryOutputNode||(this.distFilter=this.ctx.createBiquadFilter(),this.distFilter.type="lowpass",this.distFilter.Q.value=.65,this.dryGain=this.ctx.createGain(),this.wetGain=this.ctx.createGain(),this.convolverNode=this.ctx.createConvolver(),this.convolverNode.buffer=this._buildOutdoorImpulseBuffer(3.6),this.outputNode=this.ctx.createGain(),this.outputNode.gain.value=this.config.masterVolume??.84,this.dryOutputNode.connect(this.distFilter),this.distFilter.connect(this.dryGain),this.distFilter.connect(this.convolverNode),this.convolverNode.connect(this.wetGain),this.dryGain.connect(this.outputNode),this.wetGain.connect(this.outputNode),this.updateAmbienceRouting())}_buildOutdoorImpulseBuffer(t=3.6){const e=this.ctx.sampleRate,n=Ox(e,t),i=this.ctx.createBuffer(2,n.length,e);return i.getChannelData(0).set(n.left),i.getChannelData(1).set(n.right),i}connectDryTo(t){if(!this.dryOutputNode)throw new Error("Call await engine.init() before connectDryTo().");return this.dryOutputNode.connect(t),t}connectOutputTo(t){if(!this.dryOutputNode)throw new Error("Call await engine.init() before connectOutputTo().");return this._ensureAmbienceGraph(),this.outputNode.connect(t),t}setLever(t){const e=Math.max(0,Math.min(1,Number(t)||0));this.workletNode&&this.workletNode.port.postMessage({type:"lever",value:e})}setMasterVolume(t){const e=Math.max(0,Math.min(1.5,Number(t)??.84));this.config.masterVolume=e,this.outputNode&&this.outputNode.gain.setTargetAtTime(e,this.ctx.currentTime,.02)}setAmbience(t,e=this.config.distanceMeters){this.config.ambienceAmount=Math.max(0,Math.min(1,Number(t)??.45)),e!==void 0&&(this.config.distanceMeters=Math.max(1.5,Math.min(300,Number(e)||16))),this.config.ambienceAmount>0&&this._ensureAmbienceGraph(),this.updateAmbienceRouting()}updateAmbienceRouting(){if(!this.distFilter||!this.dryGain||!this.wetGain)return;const t=Ux(this.config.ambienceAmount??.45,this.config.distanceMeters??16),e=this.ctx.currentTime;return this.distFilter.frequency.setTargetAtTime(t.fc,e,.03),this.dryGain.gain.setTargetAtTime(t.dryGain,e,.03),this.wetGain.gain.setTargetAtTime(t.wetGain,e,.03),t}applyConfig(t){Object.assign(this.config,t),this.workletNode&&this.workletNode.port.postMessage({type:"config",config:this.config}),(t.ambienceAmount!==void 0||t.distanceMeters!==void 0)&&this.updateAmbienceRouting(),t.masterVolume!==void 0&&this.setMasterVolume(t.masterVolume)}reset(){this.workletNode&&this.workletNode.port.postMessage({type:"reset"})}};function Fx(){if(typeof navigator>"u")return!1;const s=navigator.userAgent||"";return/iPhone|iPad|iPod|Android/i.test(s)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}class Bx{ctx;engine;ready=!1;pendingLever=0;deferredTootOpening=0;deferredTootTimer=null;onCtxStateChange;lastDiag={sleeping:!0,bypass:!1,avgMs:0,maxMs:0};constructor(t,e){this.ctx=t,this.onCtxStateChange=()=>this.flushDeferredToot(),this.ctx.addEventListener("statechange",this.onCtxStateChange);const n=Fx();this.engine=new Td(t,{workletUrl:"./audio/c1266-whistle-worklet.js?v=3",config:{...bd,oversample:n?1:2,telemetryEnabled:!1}}),this.engine.init().then(()=>{this.engine.connectDryTo(e);const i=this.engine.workletNode?.port;i&&(i.addEventListener("message",r=>{r.data?.type==="diag"&&(this.lastDiag={sleeping:!!r.data.sleeping,bypass:!!r.data.bypass,avgMs:Number(r.data.avgMs)||0,maxMs:Number(r.data.maxMs)||0})}),i.start?.()),this.ready=!0,this.engine.setLever(this.pendingLever),this.flushDeferredToot()}).catch(()=>{this.ready=!1})}flushDeferredToot(){if(!(!this.ready||this.ctx.state!=="running")){if(this.pendingLever>0){this.deferredTootOpening=0,this.engine.setLever(this.pendingLever);return}if(this.deferredTootOpening>0){const t=this.deferredTootOpening;this.deferredTootOpening=0,this.engine.setLever(t),this.deferredTootTimer!==null&&clearTimeout(this.deferredTootTimer),this.deferredTootTimer=setTimeout(()=>{this.deferredTootTimer=null,this.ready&&this.pendingLever===0&&this.engine.setLever(0)},280)}}}setValveOpening(t){if(this.pendingLever=t,t>0&&(this.deferredTootTimer!==null&&(clearTimeout(this.deferredTootTimer),this.deferredTootTimer=null),!this.ready||this.ctx.state!=="running"?this.deferredTootOpening=Math.max(this.deferredTootOpening,t):this.deferredTootOpening=0),this.ready){if(t===0&&this.deferredTootTimer!==null)return;this.engine.setLever(t)}}setBypass(t){this.engine.workletNode?.port.postMessage({type:"bypass",value:t}),this.lastDiag.bypass=t}requestDiag(){return this.engine.workletNode?.port.postMessage({type:"getDiag"}),{...this.lastDiag}}reset(){this.engine.reset()}dispose(){this.deferredTootTimer!==null&&(clearTimeout(this.deferredTootTimer),this.deferredTootTimer=null),this.ctx.removeEventListener("statechange",this.onCtxStateChange);try{this.engine.workletNode?.disconnect(),this.engine.dryOutputNode?.disconnect()}catch{}}}const fn={clocksPerTick:20480,ticksPerLoop:96,fClkMotegi2010:114630,tauAttackS:.00387,tauDecayS:.2281,sustainFloor:.0218,satDrive:.32,satBias:.065,hornMakeupGain:.030161,hornSectionsSpec:[{type:"highpass",f0:615,Q:3.0617,gainDb:0},{type:"highpass",f0:615,Q:.4,gainDb:0},{type:"highpass",f0:595,Q:.4,gainDb:0},{type:"lowpass",f0:5599.96,Q:.4269,gainDb:0},{type:"lowpass",f0:8499.17,Q:.4962,gainDb:0},{type:"peaking",f0:561.74,Q:4.6145,gainDb:24},{type:"peaking",f0:858.61,Q:2.3579,gainDb:16},{type:"peaking",f0:927.21,Q:18,gainDb:-12.643},{type:"peaking",f0:1102.84,Q:3.5898,gainDb:24},{type:"peaking",f0:1523.81,Q:6.2454,gainDb:-26},{type:"peaking",f0:1612.67,Q:4.6499,gainDb:19.58},{type:"peaking",f0:2076.39,Q:16,gainDb:-8.927},{type:"peaking",f0:2316.3,Q:1.5,gainDb:22},{type:"peaking",f0:2541.74,Q:16,gainDb:-18.732},{type:"peaking",f0:3260.33,Q:5.5444,gainDb:12.977},{type:"peaking",f0:4803.71,Q:12,gainDb:-11.682},{type:"peaking",f0:7999.13,Q:18,gainDb:12.506}],ambience:{lowpassHz:3400,taps:[{delayMs:17.5,gain:.36,panL:.85,panR:1.12},{delayMs:34,gain:.25,panL:1.12,panR:.85},{delayMs:58.5,gain:.17,panL:.88,panR:1.1},{delayMs:93,gain:.11,panL:1.08,panR:.9},{delayMs:141,gain:.06,panL:.95,panR:1.05}]},dividerTable:[{note:"Ab6",N:68,measHz:1649.18,theoHz:1649.69,devCents:.91},{note:"G6",N:72,measHz:1558.35,theoHz:1558.04,devCents:1.96},{note:"F6",N:81,measHz:1384.87,theoHz:1384.92,devCents:-1.96},{note:"Eb6",N:91,measHz:1233.04,theoHz:1232.73,devCents:-3.49},{note:"D6",N:96,measHz:1168.66,theoHz:1168.53,devCents:3.91},{note:"C6",N:108,measHz:1038.67,theoHz:1038.69,devCents:0},{note:"Bb5",N:121,measHz:927.15,theoHz:927.1,devCents:3.23},{note:"Ab5",N:136,measHz:824.8,theoHz:824.84,devCents:.91},{note:"G5",N:144,measHz:778.73,theoHz:779.02,devCents:1.96},{note:"Eb5",N:182,measHz:616.06,theoHz:616.37,devCents:-3.49},{note:"D5",N:192,measHz:584.34,theoHz:584.26,devCents:3.91},{note:"C5",N:216,measHz:519.65,theoHz:519.35,devCents:0},{note:"Bb4",N:242,measHz:463.56,theoHz:463.55,devCents:3.23},{note:"Ab4",N:272,measHz:412.43,theoHz:412.42,devCents:.91},{note:"G4",N:288,measHz:389.5,theoHz:389.51,devCents:1.96}]},kx={0:"REST"},zx={0:0};fn.dividerTable.forEach(function(s){kx[s.N]=s.note,zx[s.N]=s.devCents});const Hx=[[0,1,0],[1,1,121],[2,1,91],[3,1,144],[4,1,121],[5,1,91],[6,3,72],[9,2,121],[11,1,81],[12,2,81],[14,1,91],[15,1,91],[16,1,96],[17,1,108],[18,7,108],[25,1,136],[26,1,121],[27,1,96],[28,1,81],[29,1,68],[30,3,96],[33,2,136],[35,1,108],[36,2,108],[38,1,121],[39,1,121],[40,1,136],[41,1,144],[42,3,144],[45,3,121],[48,1,0],[49,1,121],[50,1,91],[51,1,144],[52,1,121],[53,1,91],[54,3,72],[57,2,121],[59,1,81],[60,2,81],[62,1,91],[63,1,91],[64,1,96],[65,1,108],[66,7,108],[73,1,96],[74,1,81],[75,1,68],[76,1,121],[77,2,96],[79,1,144],[80,1,121],[81,1,91],[82,1,144],[83,2,121],[85,1,136],[86,1,121],[87,2,72],[89,1,81],[90,3,91],[93,3,144]],Gx=[[0,3,182],[3,3,242],[6,3,288],[9,3,288],[12,3,272],[15,3,216],[18,3,272],[21,3,216],[24,3,242],[27,3,272],[30,3,192],[33,3,242],[36,3,182],[39,3,288],[42,3,242],[45,3,288],[48,3,182],[51,3,242],[54,3,288],[57,3,288],[60,3,272],[63,3,216],[66,3,272],[69,3,216],[72,3,242],[75,3,192],[78,3,288],[81,3,182],[84,3,242],[87,3,192],[90,1,182],[91,5,242]],Xs=new Array(96);for(let s=0;s<96;s++)Xs[s]={tick:s,N1:0,trig1:!1,N2:0,trig2:!1};Hx.forEach(function(s){const t=s[0],e=s[1],n=s[2];for(let i=0;i<e;i++)Xs[t+i].N1=n,Xs[t+i].trig1=i===0&&n>0});Gx.forEach(function(s){const t=s[0],e=s[1],n=s[2];for(let i=0;i<e;i++)Xs[t+i].N2=n,Xs[t+i].trig2=i===0&&n>0});function Ed(s,t){const e=Math.min(s.f0,t*.475),n=2*Math.PI*e/t,i=Math.cos(n),o=Math.sin(n)/(2*s.Q);let a,l,c,h,u,d;if(s.type==="highpass")a=(1+i)*.5,l=-(1+i),c=(1+i)*.5,h=1+o,u=-2*i,d=1-o;else if(s.type==="lowpass")a=(1-i)*.5,l=1-i,c=(1-i)*.5,h=1+o,u=-2*i,d=1-o;else{const f=Math.pow(10,s.gainDb/40);a=1+o*f,l=-2*i,c=1-o*f,h=1+o/f,u=-2*i,d=1-o/f}return[a/h,l/h,c/h,u/h,d/h]}function Vx(s){return fn.hornSectionsSpec.map(function(t){return Ed(t,s)})}const hu=3,Wx=.88,Ad=.45,sc=.95,Xx=10;function wd(s=48e3){const t=Math.max(8e3,Math.round(s)),e=fn.fClkMotegi2010,n=fn.clocksPerTick,i=fn.ticksPerLoop,r=i*n,o=e/t,a=(i-hu)*n,l=Math.round(a/o),c=Math.round(r/o),h=l+c,u=new Float32Array(new ArrayBuffer(h*4)),d=new Float32Array(new ArrayBuffer(h*4)),f=1/t,g=1-Math.exp(-f/Math.max(1e-5,fn.tauAttackS)),_=1-Math.exp(-f/Math.max(1e-4,fn.tauDecayS)),m=1-Math.exp(-f/.004),p=fn.sustainFloor,y=fn.satDrive,x=fn.satBias,M=Math.tanh(y),L=Math.tanh(x),b=.24,A=.8,N=Vx(t),E=new Float64Array(N.length),v=new Float64Array(N.length),R=Ed({type:"lowpass",f0:fn.ambience.lowpassHz,Q:.7071,gainDb:0},t);let P=0,O=0;const B=Math.ceil(.2*t)+8,z=new Float32Array(B);let U=0;const Y=fn.ambience.taps.map(ct=>({dSamp:Math.max(1,Math.round(ct.delayMs*.001*t)),gain:ct.gain,panL:ct.panL,panR:ct.panR}));let F=hu*n,K=-1,Z=0,st=.37,dt=0,ft=0,I=144,V=182,at=0,k=0,nt=!1,mt=!1;for(let ct=0;ct<h;ct++){F>=r&&(F-=r,K=-1);const At=Math.floor(F/n)%i;if(At!==K){K=At;const lt=Xs[At];dt=lt.N1,ft=lt.N2,lt.trig1&&dt>0&&(nt=!0),lt.trig2&&ft>0&&(mt=!0)}F+=o,dt===0?at+=(0-at)*m:nt?(at+=(1.03-at)*g,at>=1&&(at=1,nt=!1)):at+=(p-at)*_,ft===0?k+=(0-k)*m:mt?(k+=(1.03-k)*g,k>=1&&(k=1,mt=!1)):k+=(p-k)*_,dt>0&&(I=dt),ft>0&&(V=ft);let _t=0;if(at>1e-5&&I>0){const lt=2*o/I,vt=(Z+lt)%2;_t=(Math.abs(Z-1)-Math.abs(vt-1))/lt,Z=vt}let C=0;if(k>1e-5&&V>0){const lt=2*o/V,vt=(st+lt)%2;C=(Math.abs(st-1)-Math.abs(vt-1))/lt,st=vt}const T=_t*at+C*k;let W=(Math.tanh(y*T+x)-L)/M,et=W;for(let lt=0;lt<N.length;lt++){const vt=N[lt],Ht=vt[0]*et+E[lt];E[lt]=vt[1]*et-vt[3]*Ht+v[lt],v[lt]=vt[2]*et-vt[4]*Ht,et=Ht}W=et*fn.hornMakeupGain*.76;const ht=R[0]*W+P;P=R[1]*W-R[3]*ht+O,O=R[2]*W-R[4]*ht,z[U]=ht;let it=0,Dt=0;for(let lt=0;lt<Y.length;lt++){const vt=Y[lt];let Ht=U-vt.dSamp;Ht<0&&(Ht+=B);const Ft=z[Ht];it+=Ft*vt.gain*vt.panL,Dt+=Ft*vt.gain*vt.panR}U=(U+1)%B;const yt=1-.35*b;let St=(yt*W+b*it)*A,Gt=(yt*W+b*Dt)*A;Math.abs(St)>.85&&(St=.98*Math.tanh(St/.98)),Math.abs(Gt)>.85&&(Gt=.98*Math.tanh(Gt/.98)),u[ct]=Number.isFinite(St)?St:0,d[ct]=Number.isFinite(Gt)?Gt:0}const Q=Math.min(Math.round(.003*t),Math.floor(c/16)),bt=l;for(let ct=0;ct<Q;ct++){const At=ct/Q,_t=h-Q+ct,C=bt+ct,T=u[_t],W=d[_t];u[_t]=T*(1-At)+u[C]*At,d[_t]=W*(1-At)+d[C]*At}let j=0;for(let ct=0;ct<h;ct++){const At=Math.abs(u[ct]),_t=Math.abs(d[ct]);At>j&&(j=At),_t>j&&(j=_t)}const tt=j>1e-6?Wx/j:1;for(let ct=0;ct<h;ct++)u[ct]*=tt,d[ct]*=tt;const S=new Float32Array(new ArrayBuffer(l*4)),Et=new Float32Array(new ArrayBuffer(l*4));S.set(u.subarray(0,l)),Et.set(d.subarray(0,l));const pt=new Float32Array(new ArrayBuffer(c*4)),Tt=new Float32Array(new ArrayBuffer(c*4));return pt.set(u.subarray(l)),Tt.set(d.subarray(l)),{introL:S,introR:Et,fullL:pt,fullR:Tt,sampleRate:t,loopStartSec:l/t,loopEndSec:h/t}}function Sr(s,t,e){let n=0;for(let u=0;u<t.length;u++)n+=t[u].length;const i=2,r=2,o=n*i*r,a=new ArrayBuffer(44+o),l=new DataView(a),c=(u,d)=>{for(let f=0;f<d.length;f++)l.setUint8(u+f,d.charCodeAt(f))};c(0,"RIFF"),l.setUint32(4,36+o,!0),c(8,"WAVE"),c(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,i,!0),l.setUint32(24,s,!0),l.setUint32(28,s*i*r,!0),l.setUint16(32,i*r,!0),l.setUint16(34,16,!0),c(36,"data"),l.setUint32(40,o,!0);let h=44;for(let u=0;u<t.length;u++){const d=t[u],f=e[u];for(let g=0;g<d.length;g++){const _=Math.max(-1,Math.min(1,d[g])),m=Math.max(-1,Math.min(1,f[g]));l.setInt16(h,_<0?_*32768:_*32767,!0),l.setInt16(h+2,m<0?m*32768:m*32767,!0),h+=4}}return a}function Rd(s){const t=Number.isFinite(s)?Math.max(0,s):12,e=Math.min(1,Math.max(0,(t-10)/80));return sc-e*(sc-Ad)}class qx{el=null;silentUrl=null;introUrl=null;loopUrl=null;phase="silent";playToken=0;desired=!1;playing=!1;primed=!1;primingInFlight=!1;disposed=!1;standaloneActive=!1;turntableActive=!1;muted=!1;targetVolume=.88;renderReady=!1;statsSummary={ready:!1};readyPromise;constructor(){this.initWavElements(),this.readyPromise=Promise.resolve()}initWavElements(){if(typeof window>"u"||typeof Blob>"u"||typeof URL>"u")return;const t=48e3,e=wd(t),n=new Float32Array(480),i=Sr(t,[n],[n]);this.silentUrl=URL.createObjectURL(new Blob([i],{type:"audio/wav"}));const r=[e.introL],o=[e.introR],a=[],l=[];for(let g=0;g<Xx;g++)r.push(e.fullL),o.push(e.fullR),a.push(e.fullL),l.push(e.fullR);const c=Sr(t,r,o),h=Sr(t,a,l);this.introUrl=URL.createObjectURL(new Blob([c],{type:"audio/wav"})),this.loopUrl=URL.createObjectURL(new Blob([h],{type:"audio/wav"}));const u=new Audio(this.silentUrl);u.preload="auto",u.loop=!1,u.setAttribute("playsinline",""),u.setAttribute("webkit-playsinline",""),u.volume=0,u.muted=!0,u.addEventListener("ended",()=>{this.disposed||!this.desired||!this.playing||this.phase!=="intro"||!this.loopUrl||(this.phase="loop",u.loop=!0,u.src=this.loopUrl,u.currentTime=0,u.volume=this.targetVolume,u.muted=this.muted,u.play().catch(()=>{this.playing=!1}))}),this.el=u;let d=0,f=0;for(let g=0;g<e.fullL.length;g++){const _=Math.abs(e.fullL[g]);_>d&&(d=_),f+=e.fullL[g]*e.fullL[g]}this.statsSummary={ready:!0,nodeType:"Single HTMLAudioElement (standalone PCM WAV, zero-leak silent primer)",sampleRate:t,introWavMB:Number((c.byteLength/1e6).toFixed(2)),loopWavMB:Number((h.byteLength/1e6).toFixed(2)),maxAbs:Number(d.toFixed(4)),rms:Number(Math.sqrt(f/e.fullL.length).toFixed(4)),volumeRange:[Ad,sc]},this.renderReady=!0,this.syncPlayback()}setMuted(t){this.muted=t,this.el&&this.phase!=="silent"&&(this.el.muted=t)}setDistance(t){const e=Rd(t);Math.abs(e-this.targetVolume)<.01||(this.targetVolume=e,this.el&&this.phase!=="silent"&&(this.el.volume=e))}getStats(){return{...this.statsSummary,phase:this.phase,primed:this.primed,playing:this.playing,muted:this.muted,volume:Number(this.targetVolume.toFixed(3)),currentTime:this.el&&this.phase!=="silent"?Number(this.el.currentTime.toFixed(2)):0,paused:this.el?this.el.paused:!0}}startPlayback(){if(!this.el||!this.introUrl)return;const t=++this.playToken;this.primingInFlight=!1,this.phase="intro",this.el.pause(),this.el.loop=!1,this.el.src=this.introUrl,this.el.currentTime=0,this.el.volume=this.targetVolume,this.el.muted=this.muted,this.el.play().then(()=>{this.playToken===t&&(this.primed=!0)}).catch(()=>{this.playToken===t&&(this.playing=!1)})}stopPlayback(){++this.playToken,this.primingInFlight=!1,this.phase="silent",this.el&&(this.el.pause(),this.el.loop=!1,this.el.volume=0,this.el.muted=!0,this.silentUrl&&(this.el.src=this.silentUrl))}primeFromUserGesture(){if(this.disposed||!this.renderReady||!this.el||!this.silentUrl)return;if(this.desired){this.syncPlayback();return}if(this.primed||this.primingInFlight||this.playing)return;const t=this.el,e=++this.playToken;this.primingInFlight=!0,this.phase="silent",t.src!==this.silentUrl&&(t.src=this.silentUrl),t.loop=!1,t.volume=0,t.muted=!0;try{const n=t.play();n&&typeof n.then=="function"?n.then(()=>{this.primingInFlight=!1,!(this.disposed||this.playToken!==e||this.desired)&&(this.primed=!0,t.pause(),t.currentTime=0)}).catch(()=>{this.playToken===e&&(this.primingInFlight=!1)}):(this.primingInFlight=!1,this.primed=!0,t.pause())}catch{this.primingInFlight=!1}}syncPlayback(){this.disposed||!this.renderReady||(this.desired&&(!this.playing||this.el!==null&&this.el.paused)?(this.playing=!0,this.startPlayback()):!this.desired&&(this.playing||this.phase!=="silent")&&(this.playing=!1,this.stopPlayback()))}setModeState(t,e){t==="standalone"?this.standaloneActive=e:this.turntableActive=e,this.desired=this.standaloneActive||this.turntableActive,this.syncPlayback()}isPlaying(){return this.playing}dispose(){this.disposed=!0,this.desired=!1,this.playing=!1,this.stopPlayback(),this.silentUrl&&typeof URL<"u"&&URL.revokeObjectURL(this.silentUrl),this.introUrl&&typeof URL<"u"&&URL.revokeObjectURL(this.introUrl),this.loopUrl&&typeof URL<"u"&&URL.revokeObjectURL(this.loopUrl),this.silentUrl=null,this.introUrl=null,this.loopUrl=null,this.el=null}}const Pc="c12-steam-draft-processor",Cd=`
function makeRbj(type, f0, Q, gainDb, fs) {
  const fc = Math.min(Math.max(f0, 20.0), fs * 0.45);
  const w0 = (2.0 * Math.PI * fc) / fs;
  const cw = Math.cos(w0);
  const sw = Math.sin(w0);
  const alpha = sw / (2.0 * Q);
  let b0, b1, b2, a0, a1, a2;
  if (type === 'highpass') {
    b0 = (1.0 + cw) * 0.5;
    b1 = -(1.0 + cw);
    b2 = (1.0 + cw) * 0.5;
    a0 = 1.0 + alpha;
    a1 = -2.0 * cw;
    a2 = 1.0 - alpha;
  } else {
    // peaking EQ
    const A = Math.pow(10.0, gainDb / 40.0);
    b0 = 1.0 + alpha * A;
    b1 = -2.0 * cw;
    b2 = 1.0 - alpha * A;
    a0 = 1.0 + alpha / A;
    a1 = -2.0 * cw;
    a2 = 1.0 - alpha / A;
  }
  return [b0 / a0, b1 / a0, b2 / a0, a1 / a0, a2 / a0];
}

function flushDenormal(x) {
  return (!Number.isFinite(x) || (x > -1e-20 && x < 1e-20)) ? 0.0 : x;
}

class SteamDraftProcessor extends AudioWorkletProcessor {
  static get parameterDescriptors() {
    return [
      { name: 'omega', defaultValue: 0, minValue: 0, maxValue: 60, automationRate: 'k-rate' },
      { name: 'intensity', defaultValue: 0, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
    ];
  }

  constructor() {
    super();
    this.fs = sampleRate;
    this.phase = 0.0;
    this.beatIdx = 0;

    // 8-slot overlapping puff voices (zero tail cutting)
    this.NUM_VOICES = 8;
    this.vActive = new Uint8Array(this.NUM_VOICES);
    this.vAge = new Float64Array(this.NUM_VOICES);
    this.vAmp = new Float32Array(this.NUM_VOICES);
    this.vAtk = new Float32Array(this.NUM_VOICES);
    this.vDec = new Float32Array(this.NUM_VOICES);
    this.vWrite = 0;

    // Xorshift32 PRNG (allocation-free, deterministic)
    this.rng = 0x4c1266a5 | 0;

    // Smoothed intensity
    this.smoothInt = 0.0;
    this.intAlpha = 1.0 - Math.exp(-1.0 / (0.045 * this.fs));

    // Pink-ish noise smoothing state
    this.lpState = 0.0;

    // 120 Hz HPF + 240 Hz smokebox resonance + 1,100 Hz chimney steam jet
    this.cHp = makeRbj('highpass', 120.0, 0.7071, 0.0, this.fs);
    this.cBox = makeRbj('peaking', 240.0, 1.55, 7.5, this.fs);
    this.cJet = makeRbj('peaking', 1100.0, 1.35, 4.5, this.fs);
    this.z1 = new Float64Array(3);
    this.z2 = new Float64Array(3);

    this.beatAccents = [1.0, 0.90, 0.96, 0.87];
    this.halfPi = Math.PI * 0.5;

    // Idle sleep & diagnostic state
    this.sleeping = true;
    this.quietSamples = 0;
    this.bypass = false;
    this.procAvgMs = 0.0;
    this.procMaxMs = 0.0;

    this.port.onmessage = (ev) => {
      const msg = ev.data;
      if (!msg) return;
      if (msg.type === 'bypass') {
        this.bypass = Boolean(msg.value);
      } else if (msg.type === 'getDiag') {
        this.port.postMessage({
          type: 'diag',
          sleeping: this.sleeping,
          bypass: this.bypass,
          avgMs: this.procAvgMs,
          maxMs: this.procMaxMs,
        });
        this.procMaxMs = 0.0;
      }
    };
  }

  flushFilters() {
    this.z1.fill(0);
    this.z2.fill(0);
    this.lpState = 0.0;
    this.smoothInt = 0.0;
  }

  nextNoise() {
    let x = this.rng;
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    this.rng = x;
    return (x / 2147483648.0);
  }

  triggerPuff(intensity, omega) {
    const slot = this.vWrite;
    this.vWrite = (this.vWrite + 1) % this.NUM_VOICES;
    const accent = this.beatAccents[this.beatIdx & 3];
    this.beatIdx = (this.beatIdx + 1) & 3;

    // Soft attack 20–35 ms (slightly tighter at high speed, still click-free)
    const speedNorm = Math.min(1.0, omega / 18.0);
    const atkS = 0.033 - 0.011 * speedNorm;
    const decTauS = 0.135 - 0.048 * speedNorm;

    this.vActive[slot] = 1;
    this.vAge[slot] = 0.0;
    this.vAmp[slot] = intensity * accent;
    this.vAtk[slot] = atkS;
    this.vDec[slot] = decTauS;
  }

  biquad(c, x, idx) {
    const y = c[0] * x + this.z1[idx];
    this.z1[idx] = flushDenormal(c[1] * x - c[3] * y + this.z2[idx]);
    this.z2[idx] = flushDenormal(c[2] * x - c[4] * y);
    return flushDenormal(y);
  }

  process(_inputs, outputs, parameters) {
    const out = outputs[0];
    if (!out || out.length === 0) return true;
    const ch0 = out[0];
    const ch1 = out.length > 1 ? out[1] : null;
    const len = ch0.length;

    const t0 = typeof performance !== 'undefined' ? performance.now() : 0;
    const omega = parameters.omega[0] || 0;
    const targetInt = parameters.intensity[0] || 0;

    if (this.bypass) {
      ch0.fill(0);
      if (ch1) ch1.fill(0);
      return true;
    }

    if (this.sleeping) {
      if (omega > 0.04 && targetInt > 0.002) {
        this.sleeping = false;
        this.quietSamples = 0;
      } else {
        ch0.fill(0);
        if (ch1) ch1.fill(0);
        return true;
      }
    }

    const dt = 1.0 / this.fs;
    let anyVoice = false;
    let blockPeak = 0.0;

    for (let i = 0; i < len; i++) {
      this.smoothInt = flushDenormal(this.smoothInt + (targetInt - this.smoothInt) * this.intAlpha);

      // Sample-accurate wheel phase integration
      if (omega > 0.04) {
        this.phase += omega * dt;
        while (this.phase >= this.halfPi) {
          this.phase -= this.halfPi;
          if (this.smoothInt > 0.004) {
            this.triggerPuff(this.smoothInt, omega);
          }
        }
      }

      // Overlap-add all active puff envelopes
      let envSum = 0.0;
      for (let v = 0; v < this.NUM_VOICES; v++) {
        if (!this.vActive[v]) continue;
        anyVoice = true;
        const age = this.vAge[v];
        this.vAge[v] = age + dt;
        const atk = this.vAtk[v];
        const dec = this.vDec[v];
        let env = 0.0;
        if (age < atk) {
          // Raised-cosine soft attack
          const u = age / atk;
          env = 0.5 * (1.0 - Math.cos(Math.PI * u));
        } else {
          env = Math.exp(-(age - atk) / dec);
          if (env < 0.0005) {
            this.vActive[v] = 0;
            continue;
          }
        }
        envSum += env * this.vAmp[v];
      }

      // Filter white/pinkish breath noise through smokebox + chimney stack
      const wn = this.nextNoise();
      this.lpState = flushDenormal(this.lpState + (wn - this.lpState) * 0.35);
      const raw = (0.62 * this.lpState + 0.38 * wn) * envSum;

      let y = this.biquad(this.cHp, raw, 0);
      y = this.biquad(this.cBox, y, 1);
      y = this.biquad(this.cJet, y, 2);

      // Gentle soft clip to avoid any spike when overlapping at high speed
      y *= 0.85;
      if (y > 0.7 || y < -0.7) y = 0.95 * Math.tanh(y / 0.95);
      y = flushDenormal(y);
      const ay = Math.abs(y);
      if (ay > blockPeak) blockPeak = ay;

      ch0[i] = y;
      if (ch1) ch1[i] = y;
    }

    if (!anyVoice && omega <= 0.04 && targetInt <= 0.002 && blockPeak < 1e-6) {
      this.quietSamples += len;
      if (this.quietSamples >= Math.round(0.5 * this.fs)) {
        this.flushFilters();
        this.sleeping = true;
        this.quietSamples = 0;
      }
    } else {
      this.quietSamples = 0;
    }

    if (typeof performance !== 'undefined') {
      const dtMs = performance.now() - t0;
      this.procAvgMs = this.procAvgMs * 0.96 + dtMs * 0.04;
      if (dtMs > this.procMaxMs) this.procMaxMs = dtMs;
    }

    return true;
  }
}

registerProcessor('${Pc}', SteamDraftProcessor);
`;function Ld(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Br(s){const t=Math.max(1e-12,s()),e=s();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*e)}function aa(s,t){const e=new Float64Array(t);for(let n=0;n<t;n++)e[n]=Br(s);return e}function uu(s,t){const e=new Float64Array(t);let n=0,i=0,r=0,o=0,a=0,l=0,c=0;for(let h=0;h<t;h++){const u=Br(s);n=.99886*n+u*.0555179,i=.99332*i+u*.0750759,r=.969*r+u*.153852,o=.8665*o+u*.3104856,a=.55*a+u*.5329522,l=-.7616*l-u*.016898,e[h]=(n+i+r+o+a+l+c+u*.5362)*.11,c=u*.115926}return e}function On(s,t,e,n,i){const r=Math.min(Math.max(e,10),i*.45),o=2*Math.PI*r/i,a=Math.cos(o),l=Math.sin(o)/(2*Math.max(.1,n));let c,h,u;t==="lowpass"?(c=(1-a)*.5,h=1-a,u=(1-a)*.5):t==="highpass"?(c=(1+a)*.5,h=-(1+a),u=(1+a)*.5):(c=l,h=0,u=-l);const d=1+l,f=-2*a,g=1-l,_=c/d,m=h/d,p=u/d,y=f/d,x=g/d;let M=0,L=0;for(let b=0;b<s.length;b++){const A=s[b],N=_*A+M;M=m*A-y*N+L,L=p*A-x*N,s[b]=N}return s}const $o=Math.SQRT1_2;function Ji(s,t,e,n){return On(s,"highpass",t,$o,n),On(s,"lowpass",e,$o,n),s}function Ho(s,t,e){const n=Math.min(1,Math.max(0,(e-s)/Math.max(t-s,1e-9)));return n*n*(3-2*n)}function kr(s,t){let e=1e-9;for(let i=0;i<s.length;i++)e=Math.max(e,Math.abs(s[i]));const n=new Float32Array(s.length);for(let i=0;i<s.length;i++)n[i]=s[i]/e*t;return n}function $i(s){let t=0;for(let n=0;n<s.length;n++)t+=s[n]*s[n];const e=Math.sqrt(t/Math.max(1,s.length))+1e-9;for(let n=0;n<s.length;n++)s[n]/=e;return s}function Pd(s,t,e=2.9){const n=Math.round(e*s),i=[[100,.18],[200,.1],[369.1,.24],[398.4,.8],[621.1,.16],[796.9,.48],[1218.8,.24],[1593.8,.19],[1957,.13],[2015.6,.34],[2308.6,.2],[2408.2,.32],[2584,.13]],r=i.map(()=>t()*2*Math.PI),o=new Float64Array(n);let a=0;for(let c=0;c<n;c++){const h=c/s;let u=.91+.09*Ho(0,.14,h);u*=1+.0022*Math.sin(2*Math.PI*2.1*h)+.0012*Math.sin(2*Math.PI*5.7*h),a+=2*Math.PI*u/s;let d=0;for(let f=0;f<i.length;f++)d+=i[f][1]*Math.sin(i[f][0]*a+r[f]);o[c]=d}const l=Ji(aa(t,n),1850,2750,s);$i(l);for(let c=0;c<n;c++){const h=c/s,u=Ho(0,.065,h)*(1-Ho(e-.055,e,h));o[c]=(o[c]+l[c]*.08)*u}Ji(o,85,2950,s);for(let c=0;c<n;c++)o[c]=Math.tanh(o[c]*.82);return kr(o,.68)}function Qo(s,t,e){const n=Math.round(.11*s),i=new Float64Array(n),r=e?[[0,1,1],[.022,.58,1.24]]:[[0,.92,1.05]];for(const[o,a,l]of r){const c=Math.round(o*s);for(let h=c;h<n;h++){const u=(h-c)/s;i[h]+=a*(.55*Math.sin(2*Math.PI*1280*l*u)*Math.exp(-u/.0055)+.72*Math.sin(2*Math.PI*2760*l*u)*Math.exp(-u/.0038)+.45*Br(t)*Math.exp(-u/.0022))}}return Ji(i,420,6800,s),kr(i,.62)}function ta(s,t,e){const n=Math.round(.32*s),i=new Float64Array(n);for(let r=0;r<n;r++){const o=r/s;i[r]=.92*Math.sin(2*Math.PI*148*o)*Math.exp(-o/.038)+.62*Math.sin(2*Math.PI*392*o)*Math.exp(-o/.025)+.36*Math.sin(2*Math.PI*1180*o)*Math.exp(-o/.014)+.35*Br(t)*Math.exp(-o/.007)}return Ji(i,70,4200,s),kr(i,e?.85:.66)}function Dd(s,t,e,n,i=.6){const r=Math.min(.3,Math.max(.09,e*.6)),o=Math.max(.012,.022+.018*Math.min(1,Math.max(0,i))),a=Math.min(.85,Math.max(.18,o+r*3)),l=Math.round(a*s),c=Math.min(l,Math.round(.035*s)),h=new Float64Array(l),u=new Float64Array(l);let d=1e-6,f=1e-6;for(let x=0;x<l;x++){const M=x/s,L=.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,M/o)));if(h[x]=L*Math.exp(-Math.max(0,M-o*.7)/r),u[x]=Ho(o*.2,o*1.15,M)*Math.exp(-Math.max(0,M-o*.8)/(r*1.15)),x>=l-c){const b=1-(x-(l-c))/Math.max(1,c-1);h[x]*=b,u[x]*=b}d=Math.max(d,h[x]),f=Math.max(f,u[x])}const g=uu(t,l),_=200+t()*140,m=Float64Array.from(g);On(m,"bandpass",_,.8,s);const p=uu(t,l);On(p,"highpass",700,.6,s),On(p,"lowpass",2800,.6,s),$i(m),$i(p);const y=new Float64Array(l);for(let x=0;x<l;x++)y[x]=.52*m[x]*(h[x]/d)+.68*p[x]*(u[x]/f);return On(y,"highpass",120,$o,s),On(y,"lowpass",3400,$o,s),kr(y,Math.min(1,Math.max(.05,n)))}function Id(s,t){const e=Math.round(.22*s),n=aa(t,e);for(let l=0;l<e;l++)n[l]*=Math.exp(-(l/s)/.035);On(n,"lowpass",160,.7,s);const i=new Float64Array(e),r=[[0,1],[.02,.62]];for(const[l,c]of r){const h=Math.round(l*s);for(let u=h;u<e;u++)i[u]+=c*Br(t)*Math.exp(-((u-h)/s)/.055)}On(i,"highpass",300,.7,s),On(i,"lowpass",1200,.7,s),$i(n),$i(i);const o=new Float64Array(e);for(let l=0;l<e;l++)o[l]=.78*n[l]+.42*i[l];const a=Math.round(.006*s);for(let l=0;l<a;l++)o[e-1-l]*=l/a;return kr(o,1)}function Nd(s,t,e=2){const n=Math.round(e*s),i=aa(t,n),r=Ji(Float64Array.from(i),950,7400,s),o=Ji(Float64Array.from(i),340,1250,s),a=new Float64Array(n);for(let h=0;h<n;h++)a[h]=.78*r[h]+.42*o[h];$i(a);const l=Math.round(.04*s);for(let h=0;h<l;h++){const u=h/l;a[h]=a[h]*u+a[n-l+h]*(1-u)}const c=new Float32Array(n-l);for(let h=0;h<c.length;h++)c[h]=a[h]*.3;return c}function ea(s,t,e=2){const n=Math.round(e*s),i=Ji(aa(t,n),55,210,s);$i(i);const r=Math.round(.05*s);for(let a=0;a<r;a++){const l=a/r;i[a]=i[a]*l+i[n-r+a]*(1-l)}const o=new Float32Array(n-r);for(let a=0;a<o.length;a++)o[a]=i[a]*.3;return o}const Fn={WHISTLE_PEAK:.82,DRAFT_MAX:.24,DRAFT_COAST_MAX:.015,DRAIN_PEAK:.15,JOINT_NORMAL:.06,JOINT_SOFT:.03,JOINT_OFF:0},Yx={normal:Fn.JOINT_NORMAL,soft:Fn.JOINT_SOFT,off:Fn.JOINT_OFF},jx=.12;function Ud(s,t){const e=Number.isFinite(t)?Math.max(0,Math.min(1,t)):0;return Yx[s]*(.12+.88*e)}function Od(s,t,e){const n=Math.max(0,Math.min(1,Number.isFinite(s)?s:0)),i=Math.max(0,Math.min(1,Number.isFinite(t)?t:0)),r=Math.abs(Number.isFinite(e)?e:0);if(r<.06)return 0;if(n<=.02&&i<=.05)return Fn.DRAFT_COAST_MAX*Math.min(1,r/4)*.3;const o=Math.max(n*.85,i),a=.35+.65*Math.min(1,r/6);return Math.min(Fn.DRAFT_MAX,Fn.DRAFT_MAX*o*a)}const du=new WeakMap;function ke(s,t,e,n=.04,i=.001){if(!s||!Number.isFinite(t)||!Number.isFinite(e))return;const r=du.get(s);r!==void 0&&Math.abs(r-t)<i||(du.set(s,t),s.setTargetAtTime(t,e,n))}function sn(s,t){return Number.isFinite(s)?s:t}function fu(s,t,e,n,i,r,o=.55){const a=n-s,l=i-t,c=r-e,h=a*a+l*l+c*c;if(h>=o*o)return[n,i,r];const u=Math.sqrt(Math.max(1e-6,h));if(u<.001)return[s,t+o,e];const d=o/u;return[s+a*d,t+l*d,e+c*d]}function Dn(s,t){const e=s.createBuffer(1,t.length,s.sampleRate);return e.getChannelData(0).set(t),e}function Kx(){if(typeof navigator>"u")return!1;const s=navigator.userAgent||"";return/iPhone|iPad|iPod/i.test(s)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}function Zx(){return typeof navigator<"u"&&"audioSession"in navigator}let pu=!1;function Jx(){if(pu||typeof navigator>"u")return;const s=navigator;if(s.audioSession)try{s.audioSession.type="playback",s.audioSession.type==="playback"&&(pu=!0)}catch{}}function $x(s){try{const t=s.createBuffer(1,1,s.sampleRate),e=s.createBufferSource();e.buffer=t,e.connect(s.destination),e.start(0)}catch{}}class Qx{ctx=null;masterGain=null;locoPanner=null;whistlePanner=null;hornPanner=null;lockPanner=null;drainGain=null;rollGain=null;ttRumbleGain=null;lockBus=null;jointBus=null;chuffBus=null;bufLockMotor=null;bufRelayOn=null;bufRelayOk=null;bufStopUnlock=null;bufStopLock=null;bufChuffs=[];bufJoints=[];lockMotorSrc=null;lockDirection="unlock";melodySynth=null;whistle=null;draftWorklet=null;draftOmegaParam=null;draftIntensityParam=null;draftWorkletUrl=null;draftDiag={sleeping:!0,bypass:!1,avgMs:0,maxMs:0};lastQuarterIdx=0;chuffCounter=0;lastJointTime=-1;jointCounter=0;lastSpatialUpdate=0;lastContinuousUpdate=0;prevWheelAngleRad=0;prevWheelAngleTime=-1;ttRotateStable=!1;ttRotateChangeTime=-1;jointLevel="normal";muted=!1;initialized=!1;draftLoading=!1;standaloneMelody=!1;iosSilentBridgeEl=null;iosSilentBridgeUrl=null;runningListeners=[];isRunning(){return this.ctx?.state==="running"}isMuted(){return this.muted}onRunningChange(t){this.runningListeners.push(t),this.isRunning()&&t(!0)}notifyRunningState(){const t=this.isRunning();for(const e of this.runningListeners)e(t)}unlock(){if(Jx(),this.initialized||this.buildAudioGraphSync(),this.syncIosSilentBridge(),this.melodySynth?.primeFromUserGesture(),this.ctx){if(this.ctx.state!=="running")return $x(this.ctx),this.ctx.resume().then(()=>{this.melodySynth?.syncPlayback(),this.notifyRunningState()}).catch(()=>{});this.notifyRunningState()}return this.melodySynth?.syncPlayback(),Promise.resolve()}syncIosSilentBridge(){if(!Zx()&&!(!Kx()||typeof window>"u"||typeof Blob>"u"||typeof URL>"u")){if(!this.iosSilentBridgeEl){const t=this.ctx?.sampleRate||48e3,e=new Float32Array(t*16),n=Sr(t,[e],[e]);this.iosSilentBridgeUrl=URL.createObjectURL(new Blob([n],{type:"audio/wav"}));const i=new Audio(this.iosSilentBridgeUrl);i.loop=!0,i.preload="auto",i.setAttribute("playsinline",""),i.setAttribute("webkit-playsinline",""),i.volume=.01,this.iosSilentBridgeEl=i}this.muted?this.iosSilentBridgeEl.pause():this.iosSilentBridgeEl.paused&&this.iosSilentBridgeEl.play().catch(()=>{})}}buildAudioGraphSync(){if(this.initialized||typeof window>"u")return;const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t({latencyHint:"playback"});this.ctx=e,e.addEventListener("statechange",()=>{e.state==="running"&&this.melodySynth?.syncPlayback(),this.notifyRunningState()});const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=35,n.Q.value=.707;const i=e.createDynamicsCompressor();i.threshold.value=-6,i.knee.value=10,i.ratio.value=6,i.attack.value=.004,i.release.value=.14,this.masterGain=e.createGain(),this.masterGain.gain.value=this.muted?0:.92,n.connect(i),i.connect(this.masterGain),this.masterGain.connect(e.destination);const r=(g,_,m,p)=>{const y=e.createPanner();return y.panningModel="equalpower",y.distanceModel="inverse",y.refDistance=p,y.maxDistance=220,y.rolloffFactor=.72,y.positionX.value=g,y.positionY.value=_,y.positionZ.value=m,y.connect(n),y};this.locoPanner=r(0,2.4,-20,10),this.whistlePanner=r(0,3.35,-19,12),this.hornPanner=r(-1.955,4.445,6.925,10),this.lockPanner=r(0,0,-6,14);const o=e.sampleRate,a=Ld(19960322);this.bufLockMotor=Dn(e,Pd(o,a,2.9)),this.bufRelayOn=Dn(e,Qo(o,a,!1)),this.bufRelayOk=Dn(e,Qo(o,a,!0)),this.bufStopUnlock=Dn(e,ta(o,a,!1)),this.bufStopLock=Dn(e,ta(o,a,!0));const l=[1,.9,.95,.87];this.bufChuffs=[];for(let g=0;g<8;g++)this.bufChuffs.push(Dn(e,Dd(o,a,.45,l[g%4],.55)));this.bufJoints=[];for(let g=0;g<4;g++)this.bufJoints.push(Dn(e,Id(o,a)));this.lockBus=e.createGain(),this.lockBus.gain.value=.95,this.lockBus.connect(this.lockPanner),this.chuffBus=e.createGain(),this.chuffBus.gain.value=1,this.chuffBus.connect(this.locoPanner),this.jointBus=e.createGain(),this.jointBus.gain.value=1,this.jointBus.connect(this.locoPanner);const c=e.createBufferSource();c.buffer=Dn(e,Nd(o,a)),c.loop=!0,this.drainGain=e.createGain(),this.drainGain.gain.value=0,c.connect(this.drainGain),this.drainGain.connect(this.locoPanner),c.start();const h=e.createBufferSource();h.buffer=Dn(e,ea(o,a)),h.loop=!0,this.rollGain=e.createGain(),this.rollGain.gain.value=0,h.connect(this.rollGain),this.rollGain.connect(this.locoPanner),h.start();const u=e.createBufferSource();u.buffer=Dn(e,ea(o,a)),u.loop=!0;const d=e.createBiquadFilter();d.type="bandpass",d.frequency.value=125,d.Q.value=.75,this.ttRumbleGain=e.createGain(),this.ttRumbleGain.gain.value=0,u.connect(d),d.connect(this.ttRumbleGain),this.ttRumbleGain.connect(this.lockPanner),u.start(),this.melodySynth=new qx,this.melodySynth.setMuted(this.muted),this.standaloneMelody&&this.melodySynth.setModeState("standalone",!0);const f=e.createGain();f.gain.value=Fn.WHISTLE_PEAK,f.connect(this.whistlePanner),this.whistle=new Bx(e,f),this.installWindowDiag(),this.initialized=!0,this.melodySynth.syncPlayback(),this.loadDraftWorklet(e)}async loadDraftWorklet(t){if(!(this.draftLoading||!t.audioWorklet||typeof Blob>"u"||typeof URL>"u")){this.draftLoading=!0;try{const e=new Blob([Cd],{type:"application/javascript"});if(this.draftWorkletUrl=URL.createObjectURL(e),await t.audioWorklet.addModule(this.draftWorkletUrl),!this.chuffBus)return;const n=new AudioWorkletNode(t,Pc,{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]});n.port.addEventListener("message",i=>{i.data?.type==="diag"&&(this.draftDiag={sleeping:!!i.data.sleeping,bypass:!!i.data.bypass,avgMs:Number(i.data.avgMs)||0,maxMs:Number(i.data.maxMs)||0})}),n.port.start?.(),n.connect(this.chuffBus),this.draftWorklet=n,this.draftOmegaParam=n.parameters.get("omega")??null,this.draftIntensityParam=n.parameters.get("intensity")??null}catch{}}}installWindowDiag(){if(typeof window>"u")return;const t=this;window.__audioDiag={status(){const e=t.ctx;t.draftWorklet?.port.postMessage({type:"getDiag"});const n=t.whistle?.requestDiag()??null;return{state:e?.state??"uninitialized",sampleRate:e?.sampleRate??0,baseLatency:e?.baseLatency??0,outputLatency:e?.outputLatency??0,whistle:n,draft:{...t.draftDiag},melody:t.melodySynth?.getStats()??null}},setWhistleBypass(e){return t.whistle?.setBypass(!!e),{whistleBypass:!!e}},setDraftBypass(e){const n=!!e;return t.draftWorklet?.port.postMessage({type:"bypass",value:n}),t.draftDiag.bypass=n,{draftBypass:n}},playRawMelodyTest(){const e=t.melodySynth?.getStats()??{ready:!1};return t.melodySynth&&t.melodySynth.setModeState("standalone",!0),{ok:!0,mode:"standalone HTMLAudioElement (already bypasses AudioContext/Panner/Compressor)",stats:e}}}}playOneShot(t,e,n,i){if(!this.ctx||!t||!e||!(i>0))return null;const r=this.ctx.createBufferSource();r.buffer=t;const o=this.ctx.createGain();return o.gain.value=i,r.connect(o),o.connect(e),r.onended=()=>{try{r.disconnect(),o.disconnect()}catch{}},r.start(Math.max(this.ctx.currentTime,n)),r}setMuted(t){this.muted=t,this.melodySynth?.setMuted(t),this.syncIosSilentBridge(),this.masterGain&&this.ctx&&ke(this.masterGain.gain,t?0:.92,this.ctx.currentTime,.02)}setJointSoundLevel(t){this.jointLevel=t}getJointSoundLevel(){return this.jointLevel}setWhistleOpening(t){const e=sn(t,0);this.whistle?.setValveOpening(Math.max(0,Math.min(1,e)))}toggleStandaloneMelody(){return this.standaloneMelody=!this.standaloneMelody,this.melodySynth?.setModeState("standalone",this.standaloneMelody),this.standaloneMelody}isStandaloneMelodyPlaying(){return this.standaloneMelody}updateSpatial(t,e,n,i=0){if(!this.ctx||!this.locoPanner||!this.whistlePanner||this.ctx.state!=="running")return;const r=this.ctx.currentTime;if(r-this.lastSpatialUpdate<1/30)return;this.lastSpatialUpdate=r;const o=sn(t.x,0),a=sn(t.y,2),l=sn(t.z,-10);let c=sn(e.x,0),h=sn(e.y,0),u=sn(e.z,-1);const d=Math.hypot(c,h,u);d<1e-4?(c=0,h=0,u=-1):(c/=d,h/=d,u/=d);const f=this.ctx.listener;f.positionX&&(ke(f.positionX,o,r,.04,.08),ke(f.positionY,a,r,.04,.08),ke(f.positionZ,l,r,.04,.08),ke(f.forwardX,c,r,.04,.02),ke(f.forwardY,h,r,.04,.02),ke(f.forwardZ,u,r,.04,.02));const g=sn(n.x,0),_=sn(n.y,0),m=sn(n.z,0),[p,y,x]=fu(o,a,l,g,_+2.4,m);ke(this.locoPanner.positionX,p,r,.04,.08),ke(this.locoPanner.positionY,y,r,.04,.08),ke(this.locoPanner.positionZ,x,r,.04,.08);const M=sn(i,0),[L,b,A]=fu(o,a,l,g-Math.sin(M)*.9,_+3.35,m-Math.cos(M)*.9,.65);if(ke(this.whistlePanner.positionX,L,r,.04,.08),ke(this.whistlePanner.positionY,b,r,.04,.08),ke(this.whistlePanner.positionZ,A,r,.04,.08),this.hornPanner){const N=Math.hypot(o-this.hornPanner.positionX.value,a-this.hornPanner.positionY.value,l-this.hornPanner.positionZ.value);this.melodySynth?.setDistance(N)}}updateContinuous(t,e,n,i,r,o=1){if(!this.ctx||!this.drainGain||!this.rollGain||!this.melodySynth)return;const a=this.ctx.currentTime;if(r!==this.ttRotateStable?this.ttRotateChangeTime<0?this.ttRotateChangeTime=a:a-this.ttRotateChangeTime>=.12&&(this.ttRotateStable=r,this.ttRotateChangeTime=-1,this.melodySynth.setModeState("turntable",r)):this.ttRotateChangeTime=-1,this.ttRumbleGain&&ke(this.ttRumbleGain.gain,this.ttRotateStable?.24:0,a,.06,.001),this.ctx.state!=="running")return;const l=sn(t,0),c=Math.abs(sn(e,0)),h=Math.max(0,Math.min(1,sn(n,0))),u=Math.max(0,Math.min(1,sn(o,0))),d=Od(h,u,c);if(this.draftWorklet&&this.draftOmegaParam&&this.draftIntensityParam){let _=c/.7;if(this.prevWheelAngleTime>=0){const m=a-this.prevWheelAngleTime;if(m>.004&&m<.25){const p=Math.abs(l-this.prevWheelAngleRad);p<Math.PI&&(_=p/m)}}this.prevWheelAngleRad=l,this.prevWheelAngleTime=a,ke(this.draftOmegaParam,c<.04?0:Math.min(40,_),a,.035,.02),ke(this.draftIntensityParam,d,a,.04,.001)}else{const _=Math.floor(Math.abs(l)/(Math.PI*.5));if(_!==this.lastQuarterIdx&&(this.lastQuarterIdx=_,d>.002)){const m=this.bufChuffs[this.chuffCounter%this.bufChuffs.length];this.chuffCounter++,this.playOneShot(m,this.chuffBus,a,d)}}if(a-this.lastContinuousUpdate<1/30)return;this.lastContinuousUpdate=a;const f=i&&u>.03?Fn.DRAIN_PEAK*(.35+.65*u):0;ke(this.drainGain.gain,f,a,.04,.001);const g=Math.pow(Math.min(1,c/2.2),1.1)*.09;ke(this.rollGain.gain,g,a,.04,.001)}triggerRailJoint(t,e){if(!this.ctx||this.ctx.state!=="running")return;const n=this.ctx.currentTime;if(this.lastJointTime>=0&&n-this.lastJointTime<jx)return;const i=Ud(this.jointLevel,t)*(e?1:.78);if(i<=0)return;this.lastJointTime=n;const r=this.bufJoints[this.jointCounter%this.bufJoints.length];this.jointCounter++,this.playOneShot(r,this.jointBus,n,i)}startLockMotor(t="unlock"){if(!this.ctx)return;const e=this.ctx.currentTime;this.lockDirection=t;try{this.lockMotorSrc?.stop()}catch{}this.playOneShot(this.bufRelayOn,this.lockBus,e,.36),this.lockMotorSrc=this.playOneShot(this.bufLockMotor,this.lockBus,e+.025,.88)}stopLockMotor(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.lockDirection==="lock";this.playOneShot(e?this.bufStopLock:this.bufStopUnlock,this.lockBus,t,e?.52:.44),this.playOneShot(this.bufRelayOk,this.lockBus,t+(e?.055:.045),e?.4:.42),this.lockMotorSrc=null}dispose(){try{this.lockMotorSrc?.stop()}catch{}try{this.draftWorklet?.disconnect()}catch{}if(this.draftWorkletUrl&&typeof URL<"u"){try{URL.revokeObjectURL(this.draftWorkletUrl)}catch{}this.draftWorkletUrl=null}if(this.iosSilentBridgeEl&&(this.iosSilentBridgeEl.pause(),this.iosSilentBridgeEl=null),this.iosSilentBridgeUrl&&typeof URL<"u"){try{URL.revokeObjectURL(this.iosSilentBridgeUrl)}catch{}this.iosSilentBridgeUrl=null}this.whistle?.dispose(),this.melodySynth?.dispose(),this.ctx?.close()}}function ty(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,4,128/2,128/2,128/2);n.addColorStop(0,"rgba(248, 250, 252, 0.94)"),n.addColorStop(.36,"rgba(232, 237, 242, 0.62)"),n.addColorStop(.74,"rgba(205, 214, 224, 0.18)"),n.addColorStop(1,"rgba(190, 200, 210, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const i=new td(t);return i.needsUpdate=!0,i}class ey{group=new Ne;puffs=[];tex;idleTimer=0;drainTimer=0;lastQuarterIdx=0;nextSlot=0;maxPuffs=150;constructor(){this.group.name="C12_SteamSystem",this.tex=ty();for(let t=0;t<this.maxPuffs;t++){const e=new ju({map:this.tex,transparent:!0,depthWrite:!1,opacity:0,color:16777215}),n=new Cp(e);n.visible=!1,this.group.add(n),this.puffs.push({alive:!1,pos:new D,vel:new D,age:0,life:1,sizeStart:.4,sizeEnd:2,alpha:.5,sprite:n})}}clear(){this.idleTimer=0,this.drainTimer=0;for(const t of this.puffs)t.alive=!1,t.sprite.visible=!1}spawn(t,e,n,i,r,o){const a=this.puffs[this.nextSlot];this.nextSlot=(this.nextSlot+1)%this.maxPuffs,a.alive=!0,a.pos.copy(t),a.vel.copy(e),a.age=0,a.life=n,a.sizeStart=i,a.sizeEnd=r,a.alpha=o,a.sprite.visible=!0,a.sprite.position.copy(t),a.sprite.scale.setScalar(i),a.sprite.material.opacity=o}update(t,e,n,i,r,o,a=1){const l=Math.min(Math.max(t,0),.05),c=new D(0,3.92,-3.48).applyMatrix4(e),h=new D(-.98,.34,-3.35).applyMatrix4(e),u=new D(.98,.34,-3.35).applyMatrix4(e),d=new qt().extractRotation(e),f=new D(.55,0,.28),_=new D(0,0,-1).applyMatrix4(d).normalize().clone().multiplyScalar(-i*.42);if(this.idleTimer+=l,this.idleTimer>=.19){this.idleTimer=0;const p=new D(f.x+_.x*.45+(Math.random()-.5)*.28,1.45+Math.random()*.35,f.z+_.z*.45+(Math.random()-.5)*.28);this.spawn(c,p,3.6,.38,2.5,.24+r*.14)}const m=Math.floor(Math.abs(n)/(Math.PI*.5));if(m!==this.lastQuarterIdx&&(this.lastQuarterIdx=m,Math.abs(i)>.08&&r>.04)){const p=3.2+r*4.4+Math.min(2.2,Math.abs(i)*.18),y=new D(f.x+_.x+(Math.random()-.5)*.45,p,f.z+_.z+(Math.random()-.5)*.45);this.spawn(c,y,3.2,.46,3.8+r*1.4,.58+r*.3)}if(o&&a>.03&&(this.drainTimer+=l,this.drainTimer>=.065)){this.drainTimer=0;const p=.45+.75*Math.min(1,a),y=new D(-3.8*p-Math.random()*1,.22,(Math.random()-.5)*.7).applyMatrix4(d),x=new D(3.8*p+Math.random()*1,.22,(Math.random()-.5)*.7).applyMatrix4(d);this.spawn(h,y,1.05,.28,1.75*p,.46*Math.min(1,a+.2)),this.spawn(u,x,1.05,.28,1.75*p,.46*Math.min(1,a+.2))}for(const p of this.puffs){if(!p.alive)continue;if(p.age+=l,p.age>=p.life){p.alive=!1,p.sprite.visible=!1;continue}const y=p.age/p.life;p.pos.addScaledVector(p.vel,l),p.vel.x+=(f.x-p.vel.x)*Math.min(.6,l*.42),p.vel.z+=(f.z-p.vel.z)*Math.min(.6,l*.42),p.vel.y=p.vel.y*(1-Math.min(.7,l*.85))+.38*l,p.sprite.position.copy(p.pos);const x=p.sizeStart+(p.sizeEnd-p.sizeStart)*Math.pow(y,.72);p.sprite.scale.setScalar(x);const M=y<.14?y/.14:1-(y-.14)/.86;p.sprite.material.opacity=Math.max(0,p.alpha*M)}}dispose(){this.tex.dispose();for(const t of this.puffs)t.sprite.material.dispose()}}const ny={Rw:.7,Rlead:.43,Zw:.7,Rc:.305,phiR:0,phiL:-Math.PI*.5,zCyl0:.7,lMain:2.1,dKy:0,dKz:-.205,Re:.15,deltaE:-98.8487*Math.PI/180,lEcc:1.16,yT:1.19,zT:1.265,lFoot:.403496,psi0:-95.918*Math.PI/180,sigmaF:1,rSlot:1.3,hSlotMax:.2,zVal0:1.18,lRad:1.3,lVA:.09,lVU:.71,sigmaAdm:1,lUnion:.39,yQ:1.19,zQ:1.765,rLift:.4,lLift:.35,muH:350/1300,xSideRod:.695,xMainRod:.825,xValveGear:.965,xLifting:1.038,yLead:4.35,yD1:1.9,yD2:0,yD3:-1.9,yTrail:-4.35};function Ss(s,t,e){return s<t?t:s>e?e:s}class iy{k;spec=null;fy0;fz0;denom;constructor(t={}){this.k={...ny,...t},this.fy0=Math.cos(this.k.psi0),this.fz0=Math.sin(this.k.psi0),this.denom=this.k.sigmaAdm*this.k.lVA+this.k.lVU}setSpec(t){this.spec=t}solve(t,e,n=0){const i=this.k,r=Ss(e,-1,1)*.75,o=t/i.Rw+n*Math.PI/180,a=t/i.Rlead+n*Math.PI/180,l=Math.asin(Ss(r*i.hSlotMax/i.rSlot,-.95,.95)),c=i.yT+i.rSlot*(1-Math.cos(l))+i.muH*(2.49-i.yT-i.rSlot*(1-Math.cos(l)))-i.yQ,h=i.zT-i.rSlot*Math.sin(l)+i.muH*(1.27-i.zT+i.rSlot*Math.sin(l))-i.zQ,u=Math.hypot(c,h),f=Math.atan2(h,c)+Math.acos(Ss((i.rLift*i.rLift-i.lLift*i.lLift+u*u)/(2*i.rLift*Math.max(u,1e-4)),-1,1)),g=i.yQ+i.rLift*Math.cos(f),_=i.zQ+i.rLift*Math.sin(f),m=this.solveSide(o,i.phiR,r,g,_),p=this.solveSide(o,i.phiL,r,g,_);let y=o*180/Math.PI%360;return y<0&&(y+=360),{wheelAngleRad:o,wheelAngleDeg:y,leadingWheelAngleRad:a,reverserCutoff:r,alphaRev:f,My:g,Mz:_,R:m,L:p}}solveSide(t,e,n,i,r){const o=this.k,a=o.Rc*Math.cos(t+e),l=o.Zw-o.Rc*Math.sin(t+e),c=o.Re*Math.cos(t+e+o.deltaE),h=o.Zw-o.Re*Math.sin(t+e+o.deltaE),u=l-o.zCyl0,d=a+Math.sqrt(Math.max(0,o.lMain*o.lMain-u*u)),f=o.zCyl0,g=d+o.dKy,_=f+o.dKz,m=c-o.yT,p=h-o.zT,y=Math.max(Math.hypot(m,p),1e-4),x=Ss((o.lFoot*o.lFoot-o.lEcc*o.lEcc+y*y)/(2*o.lFoot*y),-1,1),M=Math.sqrt(Math.max(0,1-x*x)),L=(x*m-o.sigmaF*M*p)/y,b=(o.sigmaF*M*m+x*p)/y,A=o.yT+o.lFoot*L,N=o.zT+o.lFoot*b,E=Math.atan2(this.fy0*b-this.fz0*L,this.fy0*L+this.fz0*b),v=Math.asin(Ss(n*o.hSlotMax/o.rSlot,-.95,.95)),R=o.yT+o.rSlot*(1-Math.cos(v))*Math.cos(E)+o.rSlot*Math.sin(v)*Math.sin(E),P=o.zT+o.rSlot*(1-Math.cos(v))*Math.sin(E)-o.rSlot*Math.sin(v)*Math.cos(E),O=o.lRad*o.lRad,B=o.lUnion*o.lUnion,z=o.sigmaAdm*o.lVA;let U=0,Y=1;for(let k=0;k<3;k++){const nt=z*Y-P+o.zVal0,mt=-o.lVU*Y-_+o.zVal0,Q=R+Math.sqrt(Math.max(0,O-nt*nt)),bt=g+Math.sqrt(Math.max(0,B-mt*mt));U=Ss((Q-bt)/this.denom,-.95,.95),Y=Math.sqrt(Math.max(0,1-U*U))}const F=z*Y-P+o.zVal0,K=R+Math.sqrt(Math.max(0,O-F*F))-z*U,Z=o.zVal0,st=K+z*U,dt=Z+z*Y,ft=K-o.lVU*U,I=Z-o.lVU*Y,V=R+o.muH*(st-R),at=P+o.muH*(dt-P);return{Cy:a,Cz:l,Ey:c,Ez:h,Wy:d,Wz:f,Ky:g,Kz:_,Fy:A,Fz:N,beta:E,eta:v,By:R,Bz:P,Vy:K,Vz:Z,Ay:st,Az:dt,Uy:ft,Uz:I,Hy:V,Hz:at,mainRodAngleX:Math.atan2(f-l,d-a),eccCrankAngleX:Math.atan2(h-l,c-a),eccRodAngleX:Math.atan2(N-h,A-c),dieBlockAngleX:E+v,radiusRodAngleX:Math.atan2(dt-P,st-R),liftingLinkAngleX:Math.atan2(at-r,V-i),combLeverAngleX:Math.atan2(dt-I,st-ft)-Math.PI*.5,unionLinkAngleX:Math.atan2(I-_,ft-g)}}}const zn=-1,rc=6.268,Fd=100,Dr=.566,Ir=0,Ie=9,la=-14,ca=135,Bd=-200,sy=400,Is=2.5,Ns=19;function kd(s,t,e,n,i){const r=Math.abs(e-t),o=Math.sign(e-t)||1,a=Math.acos(1-r/(2*n)),l=2*n*Math.sin(a),c=s+i*l,h=l/2;return{s0:s,s1:c,x0:t,x1:e,radius:n,offsetAt:f=>{const g=Math.min(l,Math.max(0,(f-s)*i));if(g<=h)return t+o*(n-Math.sqrt(n*n-g*g));const _=l-g;return e-o*(n-Math.sqrt(n*n-_*_))},slopeAt:f=>{const g=Math.min(l,Math.max(0,(f-s)*i));if(g<=h)return i*o*(g/Math.sqrt(n*n-g*g));const _=l-g;return i*o*(_/Math.sqrt(n*n-_*_))}}}const zr=kd(la,Ir,Ie,Fd,-1),Hr=kd(ca,Ir,Ie,Fd,1),ze=zr.s1,He=Hr.s1;function ry(s){return s<la?zr.offsetAt(s):s>ca?Hr.offsetAt(s):Ir}function oy(s){return s<la?zr.slopeAt(s):s>ca?Hr.slopeAt(s):0}const Ro={id:16,sToe:ze,sHeel:ze+Ns,singleDir:-1,lockMin:Math.min(ze,ze+Ns)-Is,lockMax:Math.max(ze,ze+Ns)+Is,clearS:ze-Is},Co={id:11,sToe:He,sHeel:He-Ns,singleDir:1,lockMin:Math.min(He,He-Ns)-Is,lockMax:Math.max(He,He-Ns)+Is,clearS:He+Is};function ay(s,t){return t<=ze||t>=He||s==="main"?Ie:ry(t)}function ly(s,t){return t<=ze||t>=He||s==="main"?0:oy(t)}function cy(s,t){return Math.atan2(-zn*ly(s,t),1)}function li(s,t){return{x:zn*ay(s,t),z:-t,yaw:cy(s,t)}}const xt={BRIDGE_HALF_LEN_M:6.25,PIT_GAP_Y_M:6.268,APPROACH_END_M:400,STUB_BUFFER_M:Bd,INITIAL_APPROACH_POS_M:20,COUPLE_BUTTON_MAX_GAP_M:.6,MAX_COUPLE_LAT_GAP_M:.35,LOCO_HALF_LEN_M:5.675,LOCO_OUTER_AXLE_HALF_M:4.35,CAR_SPACING_M:20,CAR_BOGIE_HALF_SPAN_M:7,BRIDGE_MAX_CENTER_OFFSET_M:1.55,ALIGN_TOL_DEG:.05,STOP_SPEED_EPS_MS:.01,LOCK_DURATION_S:2.9,MAX_SPEED_MS:45/3.6,MASS_KG:50050,CARS50_MASS_KG:102e3,CARS50_HALF_LEN_M:30,CARS50_PARK_CENTER_M:98,MAX_COUPLE_SPEED_MS:4/3.6,MAX_TRACTIVE_N:68500,MAX_BRAKE_N:58e3,MAX_TURN_SPEED_DEG_S:4.8,INCH_ZONE_DEG:10,INCH_SPEED_DEG_S:.9};function Un(s){let t=s%360;return t<0&&(t+=360),t}function ki(s,t){const e=Math.abs(Un(s)-Un(t));return Math.min(e,360-e)}function hy(s,t){let e=Un(t)-Un(s);return e>180&&(e-=360),e<-180&&(e+=360),e}function Ts(s,t){const e=xt.CAR_BOGIE_HALF_SPAN_M,n=xt.CAR_SPACING_M;return[[{trackId:t,s:s-n-e},{trackId:t,s:s-n+e}],[{trackId:t,s:s-e},{trackId:t,s:s+e}],[{trackId:t,s:s+n-e},{trackId:t,s:s+n+e}]]}function bs(s,t){const e=xt.LOCO_HALF_LEN_M,n=xt.CARS50_HALF_LEN_M;if(t===-1){const i=li(s.locoFrontBogie.trackId,s.locoPosY+e).x,r=li(s.carBogies[0][0].trackId,s.consistPosY-n).x;return Math.abs(i-r)}else{const i=li(s.locoRearBogie.trackId,s.locoPosY-e).x,r=li(s.carBogies[2][1].trackId,s.consistPosY+n).x;return Math.abs(i-r)}}function br(s){let t=0,e=0,n=0;if(s.onBridge){const r=-(s.bridgeAngleDeg*Math.PI)/180,o=-Math.sin(r),a=-Math.cos(r);t=s.uBridge*o,e=s.uBridge*a,n=r+(s.dirOnBridge===1?0:Math.PI)}else{const r=xt.LOCO_OUTER_AXLE_HALF_M,o=.5*(s.locoFrontBogie.s+s.locoRearBogie.s),a=Math.abs(o-s.locoPosY)<.001,l=a?s.locoFrontBogie.s:s.locoPosY+r,c=a?s.locoRearBogie.s:s.locoPosY-r,h=li(s.locoFrontBogie.trackId,l),u=li(s.locoRearBogie.trackId,c);t=.5*(h.x+u.x),e=.5*(h.z+u.z),n=Math.atan2(-(h.x-u.x),-(h.z-u.z))+(s.trackDir===1?0:Math.PI)}const i=n*.5;return{x:t,y:0,z:e,yawRad:n,quatX:0,quatY:Math.sin(i),quatZ:0,quatW:Math.cos(i)}}class uy{state;prevAxleJointBucket=new Map;axleOffsets=[4.35,1.9,0,-1.9,-4.35];constructor(){this.state=this.createInitialState("approach")}createInitialState(t){const e=t==="approach"?xt.INITIAL_APPROACH_POS_M:t==="on_bridge"?0:210,n=t==="on_bridge",i=t==="mainline"?1:-1,r=t==="mainline"?"main":"track1",o=xt.LOCO_OUTER_AXLE_HALF_M,a={locoPosY:e,trackDir:i,velocityMs:t==="mainline"?4.5:0,travelDistanceM:0,steamChestPressure:t==="mainline"?.65:0,onBridge:n,uBridge:0,dirOnBridge:i,bridgeLocalY:0,locoFacingDeg:i===1?0:180,turnout11:"track1",turnout16:"track1",activeBranch:r,turnoutStatus11:{id:11,locked:!1,pulloutCleared:!1,remainingClearM:0,statusText:"[転換可能]"},turnoutStatus16:{id:16,locked:!1,pulloutCleared:!1,remainingClearM:0,statusText:"[転換可能]"},turnoutLockMessage:"",locoFrontBogie:{trackId:r,s:e+o},locoRearBogie:{trackId:r,s:e-o},carBogies:Ts(xt.CARS50_PARK_CENTER_M,"track1"),consistPosY:xt.CARS50_PARK_CENTER_M,consistWheelTravelM:0,coupledToCars50:!1,canCoupleCars50:!1,consistEndSide:0,bridgeAngleDeg:0,bridgeAngularVelDegS:0,lockEngaged:1,lockTarget:1,lockActuating:!1,lockProgress:1,autoTurnActive:!1,autoTurnTargetDeg:180,autoAlignMode:!1,bridgeAligned:!0,locoWithinBridgeBounds:n,canUnlock:n,canLock:!1,canRotate:!1,entryBlocked:!1,interlockMessage:n?"転車台中央で停車・施錠中（ロック解除可能）":"施錠中・直線位置（0.00°）",events:[]};return this.updateTurnoutStatusesOnState(a),a}allBogies(t){return[t.locoRearBogie,t.locoFrontBogie,...t.carBogies.flat()]}coupledBogies(t){return t.coupledToCars50?this.allBogies(t):[t.locoRearBogie,t.locoFrontBogie]}syncBogiesIfExternallyMutated(t){const e=xt.LOCO_OUTER_AXLE_HALF_M,n=.5*(t.locoFrontBogie.s+t.locoRearBogie.s);!t.onBridge&&Math.abs(n-t.locoPosY)>.001&&(t.locoFrontBogie.s=t.locoPosY+e,t.locoRearBogie.s=t.locoPosY-e,(t.locoFrontBogie.s<=ze||t.locoFrontBogie.s>=He)&&(t.locoFrontBogie.trackId="main"),(t.locoRearBogie.s<=ze||t.locoRearBogie.s>=He)&&(t.locoRearBogie.trackId="main"));const i=.5*(t.carBogies[1][0].s+t.carBogies[1][1].s);if(Math.abs(i-t.consistPosY)>.001){const r=xt.CAR_SPACING_M,o=xt.CAR_BOGIE_HALF_SPAN_M,a=[[-r-o,-r+o],[-o,o],[r-o,r+o]];for(let l=0;l<3;l++)for(let c=0;c<2;c++){const h=t.consistPosY+a[l][c];t.carBogies[l][c].s=h,(h<=ze||h>=He)&&(t.carBogies[l][c].trackId="main")}}}evaluateTurnoutStatus(t,e){const n=this.allBogies(t);let i=!1;for(const u of n)if(u.s>=e.lockMin&&u.s<=e.lockMax){i=!0;break}let r=!1,o=0,a=!1,l=!1;if(t.coupledToCars50){const u=this.coupledBogies(t);let d=1/0,f=-1/0;for(const g of u)g.s<d&&(d=g.s),g.s>f&&(f=g.s);r=d<=e.sToe&&f>=e.sToe,e.singleDir===1?f>=e.lockMin&&(l=!0,o=Math.max(0,e.clearS-d),o<=0&&(a=!0)):d<=e.lockMax&&(l=!0,o=Math.max(0,f-e.clearS),o<=0&&(a=!0))}const c=i||r;let h="[転換可能]";return l&&o>0?h=`[分岐器鎖錠中：編成最後部クリアまで残り ${o.toFixed(1)} m]`:c?h="[分岐器鎖錠中：車両在線]":l&&a&&(h="[引き上げ完了：分岐器転換可能]"),{id:e.id,locked:c,pulloutCleared:a,remainingClearM:o,statusText:h}}updateTurnoutStatusesOnState(t){t.turnoutStatus11=this.evaluateTurnoutStatus(t,Co),t.turnoutStatus16=this.evaluateTurnoutStatus(t,Ro),t.turnoutStatus11.locked&&t.turnoutStatus11.remainingClearM>0?t.turnoutLockMessage=t.turnoutStatus11.statusText:t.turnoutStatus16.locked&&t.turnoutStatus16.remainingClearM>0?t.turnoutLockMessage=t.turnoutStatus16.statusText:t.turnoutStatus11.locked?t.turnoutLockMessage=t.turnoutStatus11.statusText:t.turnoutStatus16.locked?t.turnoutLockMessage=t.turnoutStatus16.statusText:t.turnoutStatus11.pulloutCleared?t.turnoutLockMessage=t.turnoutStatus11.statusText:t.turnoutStatus16.pulloutCleared?t.turnoutLockMessage=t.turnoutStatus16.statusText:t.turnoutLockMessage=""}canToggleTurnout(t){const e=this.state;this.syncBogiesIfExternallyMutated(e);const n=t===11?Co:Ro;return!this.evaluateTurnoutStatus(e,n).locked}toggleTurnout(t){if(!this.canToggleTurnout(t))return null;const e=this.state;return t===11?(e.turnout11=e.turnout11==="track1"?"main":"track1",this.updateTurnoutStatusesOnState(e),e.turnout11):(e.turnout16=e.turnout16==="track1"?"main":"track1",this.updateTurnoutStatusesOnState(e),e.turnout16)}setTurnout(t,e){return this.canToggleTurnout(t)?(t===11?this.state.turnout11=e:this.state.turnout16=e,this.updateTurnoutStatusesOnState(this.state),!0):!1}advanceBogieThroughTurnouts(t,e,n,i){const r=this.allBogies(t),o=(a,l)=>r.some(c=>c!==e&&c.s>=a.lockMin&&c.s<=a.lockMax&&c.trackId!==l);n>ze&&i<=ze?e.trackId="main":n<=ze&&i>ze?e.trackId=t.turnout16:i<n&&i>ze&&i<=Ro.lockMax&&(o(Ro,e.trackId)||(t.turnout16=e.trackId)),n<He&&i>=He?e.trackId="main":n>=He&&i<He?e.trackId=t.turnout11:i>n&&i<He&&i>=Co.lockMin&&(o(Co,e.trackId)||(t.turnout11=e.trackId)),e.s=i}resetToPreset(t){this.state=this.createInitialState(t),this.prevAxleJointBucket.clear()}requestToggleLock(){const t=this.state;return t.lockActuating?!1:t.lockTarget===1?t.canUnlock?(t.lockTarget=0,t.lockActuating=!0,t.lockProgress=0,t.autoTurnActive=!1,t.autoAlignMode=!1,t.events.push({type:"lock_motor_start",direction:"unlock"}),!0):!1:t.canLock?(t.lockTarget=1,t.lockActuating=!0,t.lockProgress=0,t.autoTurnActive=!1,t.autoAlignMode=!1,t.events.push({type:"lock_motor_start",direction:"lock"}),!0):!1}requestAutoTurn180(){const t=this.state;if(!t.canRotate)return!1;const e=ki(t.bridgeAngleDeg,0)<90?180:0;return t.autoTurnActive=!0,t.autoAlignMode=!1,t.autoTurnTargetDeg=e,!0}requestAutoAlign(){const t=this.state;if(!t.canRotate)return!1;const e=ki(t.bridgeAngleDeg,0),n=ki(t.bridgeAngleDeg,180);return t.autoTurnTargetDeg=e<=n?0:180,t.autoTurnActive=!0,t.autoAlignMode=!0,!0}cancelAutoTurn(){this.state.autoTurnActive=!1,this.state.autoAlignMode=!1}gapToCars50(){const t=this.state;if(t.onBridge||t.coupledToCars50)return 1/0;this.syncBogiesIfExternallyMutated(t);const e=t.consistPosY-xt.CARS50_HALF_LEN_M,n=t.consistPosY+xt.CARS50_HALF_LEN_M,i=e-(t.locoPosY+xt.LOCO_HALF_LEN_M),r=t.locoPosY-xt.LOCO_HALF_LEN_M-n,o=[];return i>=-.05&&bs(t,-1)<xt.MAX_COUPLE_LAT_GAP_M&&o.push(i),r>=-.05&&bs(t,1)<xt.MAX_COUPLE_LAT_GAP_M&&o.push(r),o.length?Math.min(...o):1/0}requestCouple(){const t=this.state;if(t.coupledToCars50||t.onBridge||Math.abs(t.velocityMs)>xt.MAX_COUPLE_SPEED_MS)return!1;this.syncBogiesIfExternallyMutated(t);const e=t.consistPosY-xt.CARS50_HALF_LEN_M,n=t.consistPosY+xt.CARS50_HALF_LEN_M,i=e-(t.locoPosY+xt.LOCO_HALF_LEN_M),r=t.locoPosY-xt.LOCO_HALF_LEN_M-n,o=xt.COUPLE_BUTTON_MAX_GAP_M,a=xt.MAX_COUPLE_LAT_GAP_M;if(i>=-.05&&i<=o&&bs(t,-1)<a){const l=e-xt.LOCO_HALF_LEN_M,c=l-t.locoPosY;t.locoPosY=l,t.locoFrontBogie.s+=c,t.locoRearBogie.s+=c,t.consistEndSide=-1}else if(r>=-.05&&r<=o&&bs(t,1)<a){const l=n+xt.LOCO_HALF_LEN_M,c=l-t.locoPosY;t.locoPosY=l,t.locoFrontBogie.s+=c,t.locoRearBogie.s+=c,t.consistEndSide=1}else return!1;return t.coupledToCars50=!0,t.velocityMs=0,this.updateTurnoutStatusesOnState(t),t.events.push({type:"couple"}),!0}requestUncouple(){const t=this.state;return t.coupledToCars50?(t.coupledToCars50=!1,t.consistEndSide=0,this.updateTurnoutStatusesOnState(t),t.events.push({type:"uncouple"}),!0):!1}placeOnBridge(t,e=-1){const n=this.state;n.onBridge=!0,n.uBridge=t,n.bridgeLocalY=t,n.dirOnBridge=e;const i=-(n.bridgeAngleDeg*Math.PI)/180;Math.cos(i)>=0?(n.locoPosY=t,n.trackDir=e):(n.locoPosY=-t,n.trackDir=e===1?-1:1);const r=xt.LOCO_OUTER_AXLE_HALF_M;n.locoFrontBogie={trackId:"track1",s:n.locoPosY+r},n.locoRearBogie={trackId:"track1",s:n.locoPosY-r},n.activeBranch="track1",n.velocityMs=0,n.locoFacingDeg=n.trackDir===1?0:180,this.updateTurnoutStatusesOnState(n)}step(t,e,n){const i=Math.min(Math.max(t,0),.05),r=this.state;r.events=[],this.syncBogiesIfExternallyMutated(r);const o=e.throttle>.02&&Math.abs(e.reverser)>.02?Math.min(1,e.throttle*1.15):0,a=o>r.steamChestPressure?1.8:e.drainOpen?1.2:.35;if(r.steamChestPressure+=(o-r.steamChestPressure)*Math.min(1,a*i),r.steamChestPressure<.005&&(r.steamChestPressure=0),r.lockActuating){const k=1/xt.LOCK_DURATION_S;r.lockProgress=Math.min(1,r.lockProgress+k*i),r.lockEngaged=r.lockTarget===1?r.lockProgress:1-r.lockProgress,r.lockProgress>=1&&(r.lockActuating=!1,r.lockEngaged=r.lockTarget,r.events.push({type:"lock_motor_stop",direction:r.lockTarget===1?"lock":"unlock"}))}const l=ki(r.bridgeAngleDeg,0),c=ki(r.bridgeAngleDeg,180);r.bridgeAligned=Math.min(l,c)<=xt.ALIGN_TOL_DEG;const h=Math.abs(r.velocityMs)<xt.STOP_SPEED_EPS_MS,u=r.onBridge?Math.abs(r.uBridge)<=xt.BRIDGE_MAX_CENTER_OFFSET_M:Math.abs(r.locoPosY)<=xt.BRIDGE_MAX_CENTER_OFFSET_M,d=!r.onBridge&&Math.abs(r.locoPosY)-xt.LOCO_OUTER_AXLE_HALF_M>=xt.PIT_GAP_Y_M+.15;r.locoWithinBridgeBounds=u,r.canUnlock=r.lockEngaged>=.999&&!r.lockActuating&&h&&(u||d),r.canLock=r.lockEngaged<=.001&&!r.lockActuating&&r.bridgeAligned&&Math.abs(r.bridgeAngularVelDegS)<.05,r.canRotate=r.lockEngaged<=.001&&!r.lockActuating;let f=0;if(r.canRotate){if(n!==0)r.autoTurnActive=!1,r.autoAlignMode=!1,f=n*xt.MAX_TURN_SPEED_DEG_S,r.bridgeAngleDeg=Un(r.bridgeAngleDeg+f*i);else if(r.autoTurnActive)if(r.autoAlignMode){const k=hy(r.bridgeAngleDeg,r.autoTurnTargetDeg),nt=Math.abs(k);if(nt<=.015)r.bridgeAngleDeg=Un(r.autoTurnTargetDeg),r.autoTurnActive=!1,r.autoAlignMode=!1,f=0;else{const mt=Math.min(1,nt/xt.INCH_ZONE_DEG),Q=xt.INCH_SPEED_DEG_S+(xt.MAX_TURN_SPEED_DEG_S-xt.INCH_SPEED_DEG_S)*mt*mt,bt=Math.sign(k)*Math.min(nt,Q*i);f=bt/Math.max(i,1e-4),r.bridgeAngleDeg=Un(r.bridgeAngleDeg+bt)}}else{let k=Un(r.autoTurnTargetDeg-r.bridgeAngleDeg);if(k>359.98&&(k=0),k<=.02)r.bridgeAngleDeg=Un(r.autoTurnTargetDeg),r.autoTurnActive=!1,f=0;else{let nt=xt.MAX_TURN_SPEED_DEG_S;if(k<xt.INCH_ZONE_DEG){const Q=k/xt.INCH_ZONE_DEG;nt=xt.INCH_SPEED_DEG_S+(xt.MAX_TURN_SPEED_DEG_S-xt.INCH_SPEED_DEG_S)*Q*Q}const mt=Math.min(k,nt*i);f=mt/Math.max(i,1e-4),r.bridgeAngleDeg=Un(r.bridgeAngleDeg+mt)}}}else r.autoTurnActive=!1,r.autoAlignMode=!1;r.bridgeAngularVelDegS=f;const g=ki(r.bridgeAngleDeg,0),_=ki(r.bridgeAngleDeg,180);r.bridgeAligned=Math.min(g,_)<=xt.ALIGN_TOL_DEG,r.canLock=r.lockEngaged<=.001&&!r.lockActuating&&r.bridgeAligned&&Math.abs(r.bridgeAngularVelDegS)<.05;const m=-(r.bridgeAngleDeg*Math.PI)/180,p=Math.cos(m);if(r.onBridge){const k=p>=0?r.dirOnBridge:r.dirOnBridge===1?-1:1;r.locoFacingDeg=k===1?0:180,r.bridgeLocalY=r.uBridge,r.locoPosY=p>=0?r.uBridge:-r.uBridge,r.trackDir=k}else r.locoFacingDeg=r.trackDir===1?0:180;const y=r.bridgeAligned&&r.lockEngaged>=.999&&!r.lockActuating;if(!y&&r.onBridge)return r.velocityMs=0,r.entryBlocked=!0,r.interlockMessage=r.lockActuating?`ロック駆動中（${(r.lockProgress*100).toFixed(0)}%）`:r.bridgeAligned?"解錠中・機関車安全拘束中":`時計回り旋回中（${r.bridgeAngleDeg.toFixed(2)}°）`,r;r.entryBlocked=!1;const x=r.locoPosY,M=Math.abs(r.velocityMs),L=Math.min(M/xt.MAX_SPEED_MS,1),b=Math.abs(e.reverser),A=xt.MAX_TRACTIVE_N*e.throttle*(.25+.75*b)*(1-.58*L),N=Math.abs(e.reverser)<.02?0:e.reverser>=0?1:-1,E=r.onBridge?p>=0?r.dirOnBridge:r.dirOnBridge===1?-1:1:r.trackDir,v=A*N*E,R=xt.MASS_KG+(r.coupledToCars50?xt.CARS50_MASS_KG:0),P=M>1e-4?(1450+95*M+14*M*M)*(r.coupledToCars50?2.4:1)*Math.sign(r.velocityMs):0,O=e.brake*xt.MAX_BRAKE_N*(r.coupledToCars50?1.35:1),B=(v-P)/R;let z=r.velocityMs+B*i;if(O>0){const k=O/R*i;Math.abs(z)<=k?z=0:z-=Math.sign(z)*k}e.throttle<.01&&Math.abs(z)<.03&&(z=0),z=Math.max(-12.5,Math.min(xt.MAX_SPEED_MS,z));let U=x+z*i;const Y=r.locoFrontBogie.trackId==="track1"||r.locoRearBogie.trackId==="track1",F=xt.PIT_GAP_Y_M+xt.LOCO_OUTER_AXLE_HALF_M+.12;if(Y&&!y&&(x>=F&&U<F?(U=F,z=0,r.entryBlocked=!0,r.events.push({type:"interlock_stop"})):x<=-F&&U>-F&&(U=-F,z=0,r.entryBlocked=!0,r.events.push({type:"interlock_stop"}))),r.canCoupleCars50=!1,!r.coupledToCars50&&!r.onBridge){const k=r.consistPosY-xt.CARS50_HALF_LEN_M,nt=r.consistPosY+xt.CARS50_HALF_LEN_M,mt=k-xt.LOCO_HALF_LEN_M,Q=nt+xt.LOCO_HALF_LEN_M,bt=xt.MAX_COUPLE_LAT_GAP_M;bs(r,-1)<bt&&x<=mt+.05&&U>=mt-.35?(r.canCoupleCars50=!0,U>=mt&&(Math.abs(z)<=xt.MAX_COUPLE_SPEED_MS?(U=mt,r.coupledToCars50=!0,r.consistEndSide=-1,r.events.push({type:"couple"})):(U=mt,z=0,r.entryBlocked=!0,r.events.push({type:"buffer_stop"})))):bs(r,1)<bt&&x>=Q-.05&&U<=Q+.35&&(r.canCoupleCars50=!0,U<=Q&&(Math.abs(z)<=xt.MAX_COUPLE_SPEED_MS?(U=Q,r.coupledToCars50=!0,r.consistEndSide=1,r.events.push({type:"couple"})):(U=Q,z=0,r.entryBlocked=!0,r.events.push({type:"buffer_stop"}))))}const K=xt.APPROACH_END_M-xt.LOCO_HALF_LEN_M,Z=xt.STUB_BUFFER_M+xt.LOCO_HALF_LEN_M;if(U>K?(U=K,z=0):U<Z&&(U=Z,z<-.1&&r.events.push({type:"buffer_stop"}),z=0),r.coupledToCars50){const k=U-r.consistEndSide*(xt.CARS50_HALF_LEN_M+xt.LOCO_HALF_LEN_M),nt=xt.STUB_BUFFER_M+xt.CARS50_HALF_LEN_M+.5,mt=xt.APPROACH_END_M-xt.CARS50_HALF_LEN_M-.5;if(k<nt){const Q=nt-k;U+=Q,z=0}else if(k>mt){const Q=k-mt;U-=Q,z=0}}const st=U-x;r.velocityMs=z,r.travelDistanceM+=st*E;const dt=r.locoFrontBogie.s,ft=r.locoRearBogie.s,I=dt+st,V=ft+st;if(r.onBridge?(r.locoFrontBogie.s=I,r.locoRearBogie.s=V):(this.advanceBogieThroughTurnouts(r,r.locoFrontBogie,dt,I),this.advanceBogieThroughTurnouts(r,r.locoRearBogie,ft,V)),r.coupledToCars50){const k=U-r.consistEndSide*(xt.CARS50_HALF_LEN_M+xt.LOCO_HALF_LEN_M),nt=k-r.consistPosY;r.consistPosY=k,r.consistWheelTravelM+=nt;for(const mt of r.carBogies)for(const Q of mt)this.advanceBogieThroughTurnouts(r,Q,Q.s,Q.s+nt)}if(r.onBridge||(U>=He||U<=ze?r.activeBranch="main":r.activeBranch=r.locoFrontBogie.trackId==="main"&&r.locoRearBogie.trackId==="main"?"main":"track1"),this.updateTurnoutStatusesOnState(r),r.onBridge){const k=p>=0?st:-st,nt=r.uBridge+k;Math.abs(nt)>xt.BRIDGE_HALF_LEN_M?(r.onBridge=!1,r.locoPosY=p>=0?nt:-nt,r.trackDir=p>=0?r.dirOnBridge:r.dirOnBridge===1?-1:1,r.uBridge=0,r.bridgeLocalY=0):(r.uBridge=nt,r.bridgeLocalY=nt,r.locoPosY=p>=0?nt:-nt,r.trackDir=p>=0?r.dirOnBridge:r.dirOnBridge===1?-1:1)}else r.locoPosY=U,r.activeBranch==="track1"&&Math.abs(U)<=xt.BRIDGE_HALF_LEN_M&&y&&(r.onBridge=!0,r.uBridge=p>=0?U:-U,r.bridgeLocalY=r.uBridge,r.dirOnBridge=p>=0?r.trackDir:r.trackDir===1?-1:1);if(Math.abs(z)>.12)for(const k of this.axleOffsets){const nt=r.locoPosY+k,mt=this.prevAxleJointBucket.get(k)??nt;for(const Q of[xt.PIT_GAP_Y_M,-6.268])(mt<Q&&nt>=Q||mt>Q&&nt<=Q)&&r.events.push({type:"rail_joint",intensity:Math.min(1,Math.abs(z)/2.5),isBridgeGap:!0});nt>12&&Math.floor(mt/25)!==Math.floor(nt/25)&&r.events.push({type:"rail_joint",intensity:Math.min(1,Math.abs(z)/8),isBridgeGap:!1}),this.prevAxleJointBucket.set(k,nt)}const at=r.onBridge?`（桁中央まで ${r.uBridge>=0?"+":""}${r.uBridge.toFixed(2)} m）`:"";return r.entryBlocked?r.interlockMessage=r.canCoupleCars50?"衝撃停止：4 km/h以下で接近すると連結します":"インターロック停止：転車台が施錠されていません":r.coupledToCars50?r.interlockMessage="50系客車3両と連結中（解放ボタンで分離）":r.lockActuating?r.interlockMessage=`ロック${r.lockTarget===1?"施錠":"解除"}駆動中（${(r.lockProgress*100).toFixed(0)}%）`:y?e.throttle>.03&&e.brake>.05&&Math.abs(r.velocityMs)<.05?r.interlockMessage="ブレーキを緩解（0%）すると発車します":r.onBridge&&Math.abs(r.uBridge)<=xt.BRIDGE_MAX_CENTER_OFFSET_M?r.interlockMessage=`転車台中央で停車・施錠中${at}`:!h&&!r.canUnlock?r.interlockMessage=`走行中のためロック解除不可${at}`:!u&&!d?r.interlockMessage=`機関車がピット境界上のためロック解除不可${at}`:r.interlockMessage=`施錠中・直線位置（${g<90?"0.00":"180.00"}°）`:r.interlockMessage=r.bridgeAligned?"解錠中：旋回可能（直線位置に戻すと施錠可）":`旋回中：${r.bridgeAngleDeg.toFixed(2)}°（ピット進入禁止）`,r}syncFacingToBridgeAfterTurn(){}}function ur(s,t,e,n){const i=new Ne;i.name=t;const r=new Ct(new Ae(.08,.08,1.38,16),e);r.rotation.z=Math.PI*.5,i.add(r);for(const o of[-.566,.566]){const a=new Ct(new Ae(s,s,.13,32),e);a.rotation.z=Math.PI*.5,a.position.x=o,i.add(a);const l=new Ct(new Ae(s+.028,s+.028,.026,32),n);l.rotation.z=Math.PI*.5,l.position.x=o-Math.sign(o)*.068,i.add(l);const c=new Ct(new Bt(.04,s*.92,.09),n);c.position.set(o+Math.sign(o)*.075,s*.36,0),i.add(c)}return i}function dy(){const s=new Ne;s.name="C12_66_Proxy";const t=new kt({color:1974822,roughness:.42,metalness:.72}),e=new kt({color:1382427,roughness:.58,metalness:.65}),n=new kt({color:12107462,roughness:.28,metalness:.92}),i=new kt({color:13673036,roughness:.35,metalness:.85}),r=new kt({color:12752958,roughness:.28,metalness:.9}),o=new kt({color:10074316,transparent:!0,opacity:.35,roughness:.1}),a=new kt({color:4460560,emissive:0,roughness:.3}),l=new Ct(new Bt(.88,.55,10.3),e);l.position.set(0,.86,0),s.add(l);const c=new Ct(new Bt(2.55,.44,.18),t);c.position.set(0,.85,-5.15),s.add(c);const h=new Ct(new Bt(2.3,.61,.18),t);h.position.set(0,.99,5.15),s.add(h);const u=new Ct(new Ae(.656,.656,6.78,36),t);u.rotation.x=Math.PI*.5,u.position.set(0,2.45,-.73),s.add(u);const d=new Ct(new Ae(.222,.26,.82,24),t);d.position.set(0,3.49,-3.48),s.add(d);const f=new Ct(new Ae(.382,.43,.78,28),t);f.position.set(0,3.45,-1.985),s.add(f);const g=new Ct(new Ae(.432,.48,.79,28),t);g.position.set(0,3.46,-.44),s.add(g);for(const ft of[-.96,.96]){const I=new Ct(new Bt(.62,1.11,2.815),t);I.position.set(ft,1.895,.517),s.add(I)}const _=new Ct(new Bt(2.8,2.05,2.21),t);_.position.set(0,2.33,3.045),s.add(_);const m=new Ct(new Bt(2.84,.68,.92),o);m.position.set(0,2.75,2.95),s.add(m);const p=new Ct(new Bt(2.9,.14,2.6),t);p.position.set(0,3.46,3.12),s.add(p);const y=new Ct(new Bt(2.38,1.95,1),t);y.position.set(0,2.28,4.65),s.add(y);const x=new kt({color:14209728,emissive:0,emissiveIntensity:0}),M=new Ct(new Ae(.16,.16,.3,20),t);M.rotation.x=Math.PI*.5,M.position.set(0,3.42,-4.18),s.add(M);const L=new Ct(new Or(.135,20),x);L.position.set(0,3.42,-4.34),L.rotation.y=Math.PI,s.add(L);const b=[],A=[];for(const ft of[-.95,.95]){const I=new Ct(new Ki(.065,12,12),a.clone());I.position.set(ft,1.18,-5.22),s.add(I),b.push(I);const V=new Ct(new Ki(.065,12,12),a.clone());V.position.set(ft,1.42,5.22),s.add(V),A.push(V)}for(const ft of[-.825,.825]){const I=new Ct(new Ae(.28,.28,.82,24),t);I.rotation.x=Math.PI*.5,I.position.set(ft,.7,-3.35),s.add(I)}const N=new Ae(.328,.328,.016,40);N.rotateX(Math.PI*.5);const E=new kt({color:4104830,roughness:.35,metalness:.1});new ud().load("./models/c12_headmark_custom.png",ft=>{ft.colorSpace=be,E.map=ft,E.color.set(16777215),E.needsUpdate=!0});const R=new Ct(N,E);R.name="C12_Headmark_Santa",R.position.set(0,1.814,-4.764),s.add(R);const P=new Ct(new Bt(.685,.2,.02),r);P.position.set(0,2.796,-4.24),s.add(P);const O=ur(.43,"C12_Wheelset_Leading",e,n);O.position.set(0,.43,-4.35),s.add(O);const B=ur(.7,"C12_Wheelset_D1",e,n);B.position.set(0,.7,-1.9),s.add(B);const z=ur(.7,"C12_Wheelset_D2",e,n);z.position.set(0,.7,0),s.add(z);const U=ur(.7,"C12_Wheelset_D3",e,n);U.position.set(0,.7,1.9),s.add(U);const Y=ur(.43,"C12_Wheelset_Trailing",e,n);Y.position.set(0,.43,4.35),s.add(Y);const F=(ft,I,V,at,k)=>{const nt=new Ct(new Bt(V,I,ft),at);return nt.name=k,nt},K=(ft,I)=>{const V=F(2.12,.085,.045,n,`C12_SideRod_Front_${ft}`);V.position.set(I*.695,.7,-.84),s.add(V);const at=F(1.68,.085,.045,n,`C12_SideRod_Rear_${ft}`);at.position.set(I*.695,.7,1.06),s.add(at);const k=F(2.1,.095,.055,n,`C12_MainRod_${ft}`);s.add(k);const nt=new Ct(new Bt(.11,.24,.28),n);nt.name=`C12_Crosshead_${ft}`,nt.position.set(I*.825,.7,-2.1),s.add(nt);const mt=F(.65,.05,.05,i,`C12_ValveSpindle_${ft}`);s.add(mt);const Q=F(.36,.055,.036,i,`C12_EccentricCrank_${ft}`);s.add(Q);const bt=F(1.16,.05,.034,i,`C12_EccentricRod_${ft}`);s.add(bt);const j=new Ct(new Bt(.055,.62,.14),i);j.name=`C12_ExpansionLink_${ft}`,j.position.set(I*.965,1.265,-1.19),s.add(j);const tt=new Ct(new Bt(.068,.09,.09),r);tt.name=`C12_DieBlock_${ft}`,s.add(tt);const S=F(1.3,.048,.032,i,`C12_RadiusRod_${ft}`);s.add(S);const Et=F(.35,.04,.03,i,`C12_LiftingLink_${ft}`);s.add(Et);const pt=F(.8,.042,.032,i,`C12_CombinationLever_${ft}`);s.add(pt);const Tt=F(.39,.038,.028,i,`C12_UnionLink_${ft}`);return s.add(Tt),{srF:V,srR:at,mr:k,xh:nt,vs:mt,ec:Q,er:bt,el:j,db:tt,rr:S,ll:Et,cl:pt,ul:Tt}},Z=K("R",1),st=K("L",-1),dt=new Ct(new Ae(.042,.042,2.08,12),e);return dt.rotation.z=Math.PI*.5,dt.position.set(0,1.765,-1.19),dt.name="C12_ReversingShaft",s.add(dt),{root:s,headmark:R,headlightLensFront:L,headlightLensRear:null,taillightFront:b,taillightRear:A,wheelsets:{leading:O,d1:B,d2:z,d3:U,trailing:Y},sideRodsFront:{R:Z.srF,L:st.srF},sideRodsRear:{R:Z.srR,L:st.srR},mainRods:{R:Z.mr,L:st.mr},crossheads:{R:Z.xh,L:st.xh},valveSpindles:{R:Z.vs,L:st.vs},eccCranks:{R:Z.ec,L:st.ec},eccRods:{R:Z.er,L:st.er},expLinks:{R:Z.el,L:st.el},dieBlocks:{R:Z.db,L:st.db},radiusRods:{R:Z.rr,L:st.rr},liftingLinks:{R:Z.ll,L:st.ll},combLevers:{R:Z.cl,L:st.cl},unionLinks:{R:Z.ul,L:st.ul},reversingShaft:dt}}function fy(){const s=new Ne;s.name="Motegi_Turntable_Proxy";const t=new Ne;t.name="Motegi_Turntable_Pit_Static",s.add(t);const e=new kt({color:6052178,roughness:.9}),n=new kt({color:2499617,roughness:.96}),i=new kt({color:4926243,roughness:.56,metalness:.35}),r=new kt({color:5923432,roughness:.44,metalness:.72}),o=new kt({color:8817810,roughness:.28,metalness:.92}),a=new kt({color:13673010,roughness:.35,metalness:.75}),l=new Ae(6.32,6.32,1.05,72,1,!0),c=new Ct(l,e);c.material=e.clone(),c.material.side=Xe,c.position.y=-.68,t.add(c);const h=new Ct(new Or(6.34,72),n);h.rotation.x=-Math.PI*.5,h.position.y=-1.16,t.add(h);const u=new Ct(new Tc(5.65,.065,10,96),o);u.rotation.x=Math.PI*.5,u.position.y=-.78,t.add(u);const d=new Ne;d.name="Motegi_Turntable_Bridge",s.add(d);for(const y of[-.566,.566]){const x=new Ct(new Bt(.28,.72,12.48),i);x.position.set(y,-.56,0),d.add(x);const M=new Ct(new Bt(.068,.153,12.5),o);M.position.set(y,-.0765,0),d.add(M)}for(const y of[-1.16,1.16]){const x=new Ct(new Bt(.96,.04,11.9),r);x.position.set(y,-.185,0),d.add(x)}for(const y of[-1.62,1.62]){for(const x of[.185,.555,.925]){const M=new Ct(new Bt(.048,.052,11.76),i);M.position.set(y,x,0),d.add(M)}for(let x=-5.88;x<=5.89;x+=1.47){const M=new Ct(new Bt(.052,1.12,.052),i);M.position.set(y,.38,x),d.add(M)}}for(const y of[-1.635,1.635]){const x=new Ct(new Bt(.085,3.85,.12),i);x.position.set(y,1.78,0),d.add(x);const M=new Ct(new Ae(.045,.045,1.25,12),i);M.position.set(y*.72,3.98,0),M.rotation.z=Math.sign(y)*.78,d.add(M)}const f=new Ct(new Bt(1.75,.1,.24),i);f.position.set(0,4.42,0),d.add(f);const g=new Ct(new Bt(.52,.85,.62),i);g.position.set(-2.03,.58,-5.12),d.add(g);const _=[];for(const[y,x]of[[-1.67,2.94],[1.67,-2.94]]){const M=new kt({color:16747546,emissive:16742144,emissiveIntensity:.4,transparent:!0,opacity:.86,roughness:.15}),L=new Ct(new Ae(.055,.06,.14,18),M);L.position.set(y,1.18,x),d.add(L),_.push(M)}const m=new Ct(new Bt(.176,.068,.56),a);m.position.set(0,-.135,-6.16),d.add(m);const p=new Ct(new Bt(.176,.068,.56),a);return p.position.set(0,-.135,6.16),d.add(p),{root:s,pitStatic:t,bridge:d,lockBarPos:m,lockBarNeg:p,beaconAmberMats:_}}const il=(s,t,e,n)=>({name:s,sStart:Math.min(e,n),sEnd:Math.max(e,n),offsetAt:()=>t,slopeAt:()=>0}),mu=(s,t)=>({name:s,sStart:Math.min(t.s0,t.s1),sEnd:Math.max(t.s0,t.s1),offsetAt:t.offsetAt,slopeAt:t.slopeAt});function py(){return[il("Main",Ie,Bd-.8,sy),il("Track1_North",Ir,la,-rc),il("Track1_South",Ir,rc,ca),mu("Track1_NorthCurve_T16",zr),mu("Track1_SouthCurve_T11",Hr)]}function na(s,t,e=0){const n=s.offsetAt(t),i=s.slopeAt(t),r=Math.hypot(1,i),o=t-e*i/r,a=n+e/r;return{x:zn*a,z:-o,yaw:Math.atan2(-zn*i,1)}}function gu(s,t,e,n,i,r,o=n){const a=[],l=[],c=[[-n/2,i],[-o/2,i+r],[o/2,i+r],[n/2,i]],h=Math.max(1,Math.ceil((s.sEnd-s.sStart)/t));for(let d=0;d<=h;d++){const f=s.sStart+(s.sEnd-s.sStart)*d/h;for(const[g,_]of c){const m=na(s,f,e+g);a.push(m.x,_,m.z)}}for(let d=0;d<h;d++){const f=d*4,g=(d+1)*4;for(let _=0;_<3;_++)l.push(f+_,g+_,f+_+1,f+_+1,g+_,g+_+1)}const u=new Re;return u.setAttribute("position",new fe(a,3)),u.setIndex(l),u.computeVertexNormals(),u}function my(s,t){const e=new Ne,n=new Ct(new Bt(2.1,.3,.24),s);n.position.set(0,.88,0),e.add(n);const i=new Bt(.1,1.3,.1);for(const r of[-Dr,Dr]){const o=new Ct(i,s);o.position.set(r,.48,-.32*t),o.rotation.x=.62*t,e.add(o);const a=new Ct(i,s);a.position.set(r,.48,.3*t),a.rotation.x=-.5*t,e.add(a)}return e}function gy(s,t,e,n){const i=Math.sign(t.offsetAt(e+n*20)-s)||1,r=2*Dr;let o=e;for(let a=0;a<6e3;a++){if((t.offsetAt(o)-s)*i>=r)return o;o+=n*.01}return o}function _y(){const s=new Ne;s.name="Motegi_Yard_Tracks";const t=new kt({color:6116425,roughness:.97,side:Ze}),e=new kt({color:3812900,roughness:.92}),n=new kt({color:7301732,roughness:.38,metalness:.85,side:Ze}),i=new kt({color:1907739,roughness:.6,metalness:.55}),r=py(),o=y=>r.find(x=>x.name===y),a=o("Main"),l=o("Track1_NorthCurve_T16"),c=o("Track1_SouthCurve_T11"),h=(y,x,M,L)=>{const b=gy(y.offsetAt(M),x,M,L),A=M-L*.6,N=b+L*4;return{straight:y,branch:x,sToe:M,dir:L,sFrog:b,timberMin:Math.min(A,N),timberMax:Math.max(A,N)}},u=[h(a,l,zr.s1,1),h(a,c,Hr.s1,-1)],d=(y,x)=>u.some(M=>(M.straight===y||M.branch===y)&&x>=M.timberMin&&x<=M.timberMax),f=new Bt(2.1,.14,.2),g=[],_=new ve;for(const y of r){const M=y===c||y===l?.5:4;s.add(new Ct(gu(y,M,0,3.4,-.37,.217,2.5),t));for(const L of[-1,1])s.add(new Ct(gu(y,M,L*Dr,.068,-.153,.153,.06),n));for(let L=y.sStart+.31;L<y.sEnd;L+=.62){if(d(y,L))continue;const b=na(y,L);_.position.set(b.x,-.223,b.z),_.rotation.set(0,b.yaw,0),_.updateMatrix(),g.push(_.matrix.clone())}}const m=new _r(f,e,g.length);g.forEach((y,x)=>m.setMatrixAt(x,y)),m.instanceMatrix.needsUpdate=!0,s.add(m);for(const y of u)vy(s,y,n,e);const p=my(i,1);return p.position.set(zn*Ie,0,200.25),s.add(p),s}function vy(s,t,e,n){const{straight:i,branch:r,sToe:o,dir:a,sFrog:l}=t,c=i.offsetAt(o),h=Math.sign(r.offsetAt(o+a*20)-c)||1,u=Dr,d=(f,g,_,m,p,y,x)=>{const M=new Ct(new Bt(g,_,f),e),L=na(m,p,y);M.position.set(L.x,x,L.z),M.rotation.y=L.yaw,s.add(M)};d(7,.05,.13,r,o+a*3.6,u-.05,-.065),d(7,.05,.13,r,o+a*3.6,-.5159999999999999,-.065),d(2.6,.07,.14,i,l+a*1.3,h*u,-.07),d(2.6,.07,.14,r,l+a*1.3,-h*u,-.07),d(3,.06,.13,i,l-a*.4,h*(u+.075),-.065),d(3,.06,.13,r,l-a*.4,-h*(u+.075),-.065),d(4.2,.06,.12,i,l,-h*(u-.045),-.06),d(4.2,.06,.12,r,l,h*(u-.045),-.06);for(let f=t.timberMin+.3;f<=t.timberMax;f+=.6){const g=zn*i.offsetAt(f),_=Math.min(r.sEnd,Math.max(r.sStart,f)),m=zn*r.offsetAt(_),p=Math.abs(m-g)+2.3,y=new Ct(new Bt(p,.14,.22),n);y.position.set((g+m)*.5,-.223,-f),y.rotation.y=na(r,_).yaw*.5,s.add(y)}}const sl=[{id:"Tower_1",kind:"tower",offset:4.6,s:40,radius:.14},{id:"Tower_2",kind:"tower",offset:12.8,s:140,radius:.14},{id:"Tower_4",kind:"tower",offset:Ie+4.8,s:2,radius:.14},{id:"Tower_5",kind:"tower",offset:Ie+4.8,s:44,radius:.14},{id:"Tower_6",kind:"tower",offset:12.8,s:110,radius:.14},{id:"Tower_7",kind:"tower",offset:26.5,s:-5,radius:.14},{id:"Signal_2R",kind:"signal",offset:Ie+2.2,s:215,radius:.08},{id:"Signal_2L",kind:"signal",offset:Ie+2.2,s:168,radius:.08},{id:"Stop_TT",kind:"stop_board",offset:-2.3,s:9,radius:.04},{id:"Stop_Main",kind:"stop_board",offset:Ie-2.25,s:46,radius:.04}],$t=s=>zn*s,Qt=s=>-s;function Ee(s,t){const e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function rl(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,o=i*i*(3-2*i),a=r*r*(3-2*r),l=Ee(e,n),c=Ee(e+1,n),h=Ee(e,n+1),u=Ee(e+1,n+1);return l+(c-l)*o+(h-l)*a+(l-c-h+u)*o*a}function Go(s,t){return .5*rl(s,t)+.3*rl(s*2.1,t*2.1)+.2*rl(s*4.3,t*4.3)}function Gr(s,t,e,n){const i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"));const r=new td(i);return r.colorSpace=be,n&&(r.wrapS=r.wrapT=Xi,r.repeat.set(n[0],n[1])),r}function My(s){return Gr(256,256,t=>{t.fillStyle="#6b5a47",t.fillRect(0,0,256,256);const e=["#5a4a3a","#7a6650","#83705a","#4c3f33","#8a5f3e","#6f6253"];for(let n=0;n<5200;n++){t.fillStyle=e[n%e.length];const i=.6+Ee(n,7)*1.8;t.fillRect(Ee(n,1)*256,Ee(n,2)*256,i,i)}},s)}function xy(){return Gr(512,192,s=>{s.fillStyle="#f3f4f2",s.fillRect(0,0,512,192),s.fillStyle="#1f5a38",s.fillRect(0,124,512,18),s.strokeStyle="#22272c",s.lineWidth=8,s.strokeRect(4,4,504,184),s.fillStyle="#15181c",s.textAlign="center",s.font='bold 66px "Yu Gothic UI", "Meiryo", sans-serif',s.fillText("もてぎ",256,92),s.font="bold 26px sans-serif",s.fillText("茂木  Motegi",256,176)})}function yy(){return Gr(128,128,s=>{s.fillStyle="#f2f3f1",s.fillRect(0,0,128,128),s.strokeStyle="#1e2226",s.lineWidth=6,s.strokeRect(4,4,120,120),s.fillStyle="#c42e22",s.textAlign="center",s.font="bold 50px sans-serif",s.fillText("SL",64,60),s.fillStyle="#16191c",s.font="bold 30px sans-serif",s.fillText("停 止",64,104)})}function Sy(){return Gr(128,128,s=>{s.fillStyle="#6a4c34",s.fillRect(0,0,128,128);for(let t=0;t<128;t+=16)s.fillStyle=t%32===0?"#5d422d":"#735238",s.fillRect(0,t,128,14),s.fillStyle="#3e2c1f",s.fillRect(0,t+14,128,2);for(let t=0;t<400;t++)s.fillStyle="rgba(40,28,18,0.25)",s.fillRect(Ee(t,3)*128,Ee(t,4)*128,6,1)},[3,1])}function by(){return Gr(64,64,t=>{t.clearRect(0,0,64,64),t.strokeStyle="rgba(150,158,164,1)",t.lineWidth=2;for(let e=-64;e<=64;e+=16)t.beginPath(),t.moveTo(e,0),t.lineTo(e+64,64),t.stroke(),t.beginPath(),t.moveTo(e+64,0),t.lineTo(e,64),t.stroke()},[6,2])}function Ty(){const s={uTopColor:{value:new zt(5998264)},uHorizonColor:{value:new zt(14016744)},uBottomColor:{value:new zt(10134434)}},t=new kn({side:Xe,depthWrite:!1,fog:!1,uniforms:s,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uTopColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uBottomColor;
      varying vec3 vDir;
      void main() {
        float h = vDir.y;
        vec3 col = h >= 0.0
          ? mix(uHorizonColor, uTopColor, pow(clamp(h, 0.0, 1.0), 0.55))
          : mix(uHorizonColor, uBottomColor, pow(clamp(-h, 0.0, 1.0), 0.45));
        gl_FragColor = vec4(col, 1.0);
      }
    `}),e=new Ct(new Ki(800,32,20),t);return e.name="Motegi_SkyDome",e.position.set(0,0,-150),e.renderOrder=-10,{mesh:e,uniforms:s}}function Lo(s,t){const e=-s-10.5;if(e<=0)return-.3;const n=32*(1-Math.exp(-e/14))+.18*e,i=4.5*(Go(t*.025,e*.05)-.5);return n+i*Math.min(1,e/6)}function Ey(){const s=new Ne;s.name="Motegi_Station_Yard";const t=[],e=v=>(t.push(v),v),n=(v,R,P,O,B,z=0)=>{const U=new Ct(e(v),R);return U.position.set(P,O,B),U.rotation.y=z,s.add(U),U},i=Ty();e(i.mesh.geometry),e(i.mesh.material),s.add(i.mesh);const r=$t(-12),o=$t(36),a=-240,l=430,c=new xr;c.moveTo(Math.min(r,o),a),c.lineTo(Math.max(r,o),a),c.lineTo(Math.max(r,o),l),c.lineTo(Math.min(r,o),l),c.closePath();const h=new Kl;h.absarc(0,0,rc+.12,0,Math.PI*2,!0),c.holes.push(h);const u=e(new bc(c,48));u.rotateX(Math.PI/2),u.scale(1,1,-1);const d=u.attributes.uv,f=u.attributes.position,g=u.attributes.normal;for(let v=0;v<d.count;v++)d.setXY(v,f.getX(v)/6,f.getZ(v)/6),g.setXYZ(v,0,1,0);const _=e(new kt({map:e(My([1,1])),roughness:.98,side:Ze,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2})),m=new Ct(u,_);m.position.y=-.24,s.add(m);const p=e(new kt({color:5919552,roughness:1})),y=n(new ri(900,1100),p,$t(120),-.35,-140);y.rotation.x=-Math.PI/2;{const U=e(new ri(1,1,60,160)),Y=U.attributes.position,F=new Float32Array(Y.count*3),K=new zt(3424298),Z=new zt(5593402),st=new zt(13617848),dt=new zt(7035460),ft=new zt;for(let C=0;C<Y.count;C++){const T=Y.getX(C)+.5,W=Y.getY(C)+.5,et=-95+85*T,ht=-200+660*W,it=Lo(et,ht);Y.setXYZ(C,$t(et),it,Qt(ht));const Dt=Math.abs(Lo(et-1,ht)-it),yt=Go(ht*.05,et*.08);ft.copy(K).lerp(Z,yt),Dt>1.35&&yt>.55&&it>2&&it<26?ft.copy(st).lerp(dt,.15*Go(ht*.2,et*.2)):-et<12.5&&ft.copy(dt).lerp(Z,.4),F[C*3]=ft.r,F[C*3+1]=ft.g,F[C*3+2]=ft.b}U.setAttribute("color",new Ge(F,3)),U.computeVertexNormals();const I=e(new kt({vertexColors:!0,roughness:.96,side:Ze}));s.add(new Ct(U,I));const V=e(new Sc(1,1)),at=e(new kt({roughness:.92,flatShading:!0})),k=[],nt=[3095846,3885611,4870707,5658938,3489833,6315068].map(C=>new zt(C));let mt=0;for(let C=-196;C<460;C+=5.5)for(let T=-12.2;T>-80;T-=4.2+Ee(C,T)*3){if(mt++,Go(C*.04,T*.06)>.72&&T<-16)continue;const et=2.2+Ee(mt,9)*2.6,ht=C+(Ee(mt,1)-.5)*4;k.push({x:$t(T),y:Lo(T,ht)+et*.85,z:Qt(ht),r:et,c:nt[mt%nt.length].clone().multiplyScalar(.9+.2*Ee(mt,5))})}const Q=new _r(V,at,k.length),bt=new ve;k.forEach((C,T)=>{bt.position.set(C.x,C.y,C.z),bt.scale.set(C.r,C.r*.82,C.r),bt.rotation.set(Ee(T,2)*3,Ee(T,3)*3,0),bt.updateMatrix(),Q.setMatrixAt(T,bt.matrix),Q.setColorAt(T,C.c)}),Q.instanceMatrix.needsUpdate=!0,Q.instanceColor&&(Q.instanceColor.needsUpdate=!0),s.add(Q);const j=e(new Ae(.05,.065,1,5)),tt=e(new kt({color:9214554,roughness:.7})),S=e(new kt({color:7307328,roughness:.85,flatShading:!0})),Et=[[-60,-40],[30,55],[140,170],[-140,-115]],pt=[],Tt=[];let ct=0;for(const[C,T]of Et)for(let W=C;W<T;W+=.9)for(let et=0;et<3;et++){ct++;const ht=-11-Ee(ct,1)*4.5,it=7+Ee(ct,2)*5,Dt=Lo(ht,W),yt=(Ee(ct,3)-.5)*.12;bt.position.set($t(ht),Dt+it/2,Qt(W+(Ee(ct,4)-.5))),bt.scale.set(1,it,1),bt.rotation.set(yt,0,yt*.6),bt.updateMatrix(),pt.push(bt.matrix.clone());{bt.position.set($t(ht),Dt+it*.92,Qt(W));const St=.7+Ee(ct,6)*.5;bt.scale.set(St,St*1.5,St),bt.rotation.set(0,Ee(ct,7)*3,0),bt.updateMatrix(),Tt.push(bt.matrix.clone())}}const At=new _r(j,tt,pt.length);pt.forEach((C,T)=>At.setMatrixAt(T,C)),At.instanceMatrix.needsUpdate=!0,s.add(At);const _t=new _r(V,S,Tt.length);Tt.forEach((C,T)=>_t.setMatrixAt(T,C)),_t.instanceMatrix.needsUpdate=!0,s.add(_t)}{const v=e(new kt({color:4674367,roughness:1})),R=e(new Ki(1,28,10,0,Math.PI*2,0,Math.PI/2)),P=[[70,-520,180,46,80],[-40,560,220,40,90],[140,120,90,30,260],[190,-260,120,38,140],[-150,-380,140,52,90],[-170,300,150,48,120]];for(const[O,B,z,U,Y]of P){const F=new Ct(R,v);F.position.set($t(O),-1,Qt(B)),F.scale.set(z,U,Y),s.add(F)}}const x=e(new kt({color:2892832,roughness:.55,metalness:.45}));{const B=e(new kt({color:3882303,roughness:.9})),z=n(new Bt(6.9-3,.1,-6.6- -26),B,$t((3+6.9)/2),-.15,Qt((-26+-6.6)/2));z.receiveShadow=!0;const U=e(new Bt(.06,1.1,.06)),Y=[[3,-26,3,-6.6],[6.9,-26,6.9,-6.6],[3,-26,6.9,-26],[3,-6.6,6.9,-6.6]];for(const[F,K,Z,st]of Y){const dt=Math.hypot(Z-F,st-K),ft=Math.max(1,Math.round(dt/2));for(let V=0;V<=ft;V++){const at=V/ft,k=new Ct(U,x);k.position.set($t(F+(Z-F)*at),.45,Qt(K+(st-K)*at)),s.add(k)}const I=Math.abs(st-K)>Math.abs(Z-F);for(const V of[.35,.65,.95]){const at=n(new Bt(I?.04:dt,.04,I?dt:.04),x,$t((F+Z)/2),V,Qt((K+st)/2));at.castShadow=!1}}}{const v=e(new kt({color:4086316,roughness:.95}));n(new Bt(.9,.85,11.5),v,$t(2.9),.25,Qt(16)),n(new Bt(3.2,.85,.9),v,$t(4.3),.25,Qt(10.6));const R=e(new kt({color:10133666,roughness:.6,metalness:.3}));n(new Bt(1.4,1.9,2.2),R,$t(5.4),.75,Qt(17.5));const P=e(by()),O=e(new kt({map:P,alphaTest:.4,transparent:!0,side:Ze,roughness:.5,metalness:.6})),B=e(new Ae(.03,.03,1.9,6)),z=4.1,U=6.7,Y=15.6,F=19.4,K=[[z,Y,z,F],[U,Y,U,F],[z,Y,U,Y],[z,F,U,F]];for(const[Z,st,dt,ft]of K){const I=Math.hypot(dt-Z,ft-st),V=Math.abs(ft-st)>Math.abs(dt-Z);n(new ri(I,1.8),O,$t((Z+dt)/2),.7,Qt((st+ft)/2),V?Math.PI/2:0);for(const[at,k]of[[Z,st],[dt,ft]]){const nt=new Ct(B,x);nt.position.set($t(at),.75,Qt(k)),s.add(nt)}}}{const v=e(new kt({map:e(Sy()),roughness:.95})),R=e(new kt({color:4864560,roughness:.8,metalness:.2})),P=-6.2;n(new Bt(4,2.7,11),v,$t(P),1.15,Qt(20));const O=new xr;O.moveTo(-2.35,0),O.lineTo(2.35,0),O.lineTo(0,1.2),O.closePath();const B=e(new Zo(O,{depth:11.6,bevelEnabled:!1}));B.translate(0,0,-5.8),n(B,R,$t(P),2.5,Qt(20));const z=e(new kt({color:3811870,roughness:.9}));n(new Bt(.05,1.9,1.1),z,$t(P+2.02),.75,Qt(22))}const M=e(new kt({color:3877408,roughness:.6,metalness:.5}));{const v=Ie+1.55,R=Ie+5.3,P=-25,O=55,B=e(new kt({color:8222314,roughness:.92})),z=e(new kt({color:10131600,roughness:.85})),U=e(new kt({color:15724522,roughness:.6})),Y=e(new kt({color:14201386,roughness:.7}));n(new Bt(.35,1.12,O-P),B,$t(v+.175),.36,Qt((P+O)/2)),n(new Bt(R-v,1,O-P),z,$t((v+R)/2),.42,Qt((P+O)/2)),n(new Bt(.1,.012,O-P),U,$t(v+.8),.926,Qt((P+O)/2)),n(new Bt(.3,.014,O-P),Y,$t(v+1.1),.927,Qt((P+O)/2));const F=-8,K=34;for(let V=F;V<=K;V+=7)n(new Bt(.16,3,.16),M,$t(Ie+3.9),2.42,Qt(V));const Z=n(new Bt(3.6,.12,K-F+2),M,$t(Ie+3.5),3.98,Qt((F+K)/2));Z.rotation.z=zn*.05,n(new Bt(.1,.25,K-F+2),M,$t(Ie+1.75),3.86,Qt((F+K)/2));const st=e(new kt({map:e(xy()),roughness:.5})),dt=$t(Ie+3.5),ft=n(new ri(2.4,.9),st,dt,2.55,Qt(12),Math.PI/2);ft.material=st;const I=n(new ri(2.4,.9),st,dt,2.55,Qt(12),-Math.PI/2);I.position.x+=.01*-zn;for(const V of[-1.05,1.05])n(new Bt(.06,2.1,.06),M,dt,1.95,Qt(12+V))}{const v=Ie+7.5,R=Ie+15.5,P=-14,O=20,B=e(new kt({color:15658730,roughness:.75})),z=e(new kt({color:2964036,roughness:.2,metalness:.4})),U=e(new kt({color:3094854,roughness:.55,metalness:.35})),Y=e(new kt({color:12896460,roughness:.3,metalness:.9})),F=R-v,K=O-P,Z=6.4;n(new Bt(F,Z,K),B,$t((v+R)/2),Z/2-.2,Qt((P+O)/2));for(const I of[1.6,4.6])for(let V=P+2.5;V<O-1.5;V+=3.2)n(new Bt(.06,1.2,2),z,$t(v-.02),I,Qt(V));const st=e(new kt({color:14210768,roughness:.7}));n(new Bt(2,.2,K-4),st,$t(v-1),3.3,Qt((P+O)/2));for(let I=P+2;I<=O-2;I+=1.6)n(new Bt(.04,1.05,.04),Y,$t(v-1.95),3.92,Qt(I));for(const I of[3.9,4.42])n(new Bt(.05,.05,K-4),Y,$t(v-1.95),I,Qt((P+O)/2));for(const I of[P+2,O-2])n(new Bt(1.95,.05,.05),Y,$t(v-1),4.42,Qt(I));const dt=new xr;dt.moveTo(-F/2-.6,0),dt.lineTo(F/2+.6,0),dt.lineTo(0,2.6),dt.closePath();const ft=e(new Zo(dt,{depth:K+1.2,bevelEnabled:!1}));ft.translate(0,0,-35.2/2),n(ft,U,$t((v+R)/2),Z-.2,Qt((P+O)/2))}const L=e(new kt({color:6251624,roughness:.6,metalness:.5})),b=[],A=[],N=sl.filter(v=>v.kind==="tower");for(const v of N){const{offset:R,s:P}=v;n(new Ae(.09,v.radius,9,10),L,$t(R),4.3,Qt(P)),n(new Bt(.08,.08,1.2),L,$t(R),8.75,Qt(P)+.5);const O=e(new kt({color:15262418,emissive:16765578,emissiveIntensity:0,roughness:.3}));b.push(O),n(new Bt(.45,.18,.6),O,$t(R),8.62,Qt(P)+1.05);const B=new fd(16764808,0,55,1.4);B.position.set($t(R),8.4,Qt(P)+1.05),s.add(B),A.push(B)}{const v=e(new kt({color:1842978,roughness:.55})),R=e(new kt({color:2085236,emissive:1423458,emissiveIntensity:1.4}));for(const O of sl.filter(B=>B.kind==="signal")){const{offset:B,s:z}=O;n(new Ae(.06,O.radius,4.4,8),L,$t(B),2,Qt(z)),n(new Bt(.42,1,.34),v,$t(B),4.15,Qt(z)),n(new Or(.1,14),R,$t(B),3.92,Qt(z)+.18)}const P=e(new kt({map:e(yy()),roughness:.45}));for(const O of sl.filter(B=>B.kind==="stop_board")){const{offset:B,s:z}=O;n(new Ae(O.radius,O.radius,1.9,8),L,$t(B),.75,Qt(z)),n(new Bt(.5,.5,.04),P,$t(B),1.65,Qt(z)+.03)}}const E=v=>{v==="day"?(i.uniforms.uTopColor.value.setHex(5998264),i.uniforms.uHorizonColor.value.setHex(14016744),i.uniforms.uBottomColor.value.setHex(10134434),b.forEach(R=>R.emissiveIntensity=0),A.forEach(R=>R.intensity=0)):v==="sunset"?(i.uniforms.uTopColor.value.setHex(2767716),i.uniforms.uHorizonColor.value.setHex(14977612),i.uniforms.uBottomColor.value.setHex(6966336),b.forEach(R=>R.emissiveIntensity=1.8),A.forEach(R=>R.intensity=18)):(i.uniforms.uTopColor.value.setHex(396054),i.uniforms.uHorizonColor.value.setHex(1450552),i.uniforms.uBottomColor.value.setHex(790808),b.forEach(R=>R.emissiveIntensity=3),A.forEach(R=>R.intensity=34))};return E("day"),{group:s,applyTimeOfDay:E,dispose:()=>t.forEach(v=>v.dispose())}}function Ay(s,t){return!Number.isFinite(s)||Math.abs(s)<.02?t:s>0?"forward":"reverse"}function wy(s,t,e,n){const i=s==="forward";return{frontHeadlight:t&&i&&n.frontHeadlight,rearHeadlight:t&&!i&&n.rearHeadlight,frontMarker:e&&!i&&n.frontMarker,rearMarker:e&&i&&n.rearMarker}}function Ry(s,t){return s==="cab"?{translate:!0,rotate:!0}:s==="pit"?{translate:!1,rotate:!1}:{translate:!t,rotate:!1}}const Cy=/pipe|hose|\bbp\b|\bmr\b|bp_|mr_|cock|brake|coupler|sanding|injector|step|handrail|bogie|tr230|frame|under|vent|pulley|anchor|spring/i;function Ly(s){s.updateMatrixWorld(!0);const t=[],e=new Je,n=new D,i=new D,r=new qt().copy(s.matrixWorld).invert(),o=new qt,a=[];s.traverse(l=>{l.isMesh&&a.push(l)});for(const l of a){const c=l.name||"",h=l.parent?.name||"";if(Cy.test(c)||!(/wheelset|wheel/i.test(c)||/_wheelset_\d+$/i.test(h)))continue;l.updateWorldMatrix(!0,!1),l.geometry.boundingBox||l.geometry.computeBoundingBox();const d=l.geometry.boundingBox;if(!d)continue;o.multiplyMatrices(r,l.matrixWorld),e.copy(d).applyMatrix4(o),e.getSize(n),e.getCenter(i);const f=n.y>=.78&&n.y<=.96&&n.z>=.78&&n.z<=.96&&Math.abs(n.y-n.z)<.05,g=i.y>=.3&&i.y<=.65;if(!f||!g)continue;const _=new D;d.getCenter(_),_.applyMatrix4(l.matrixWorld);const m=l.parent;if(!m){t.push(l);continue}const p=new Ne;p.name=`${c}_AxlePivot`;const y=m.worldToLocal(_.clone());p.position.copy(y),m.add(p),p.updateMatrixWorld(!0),p.attach(l),t.push(p)}return t}function Py(s){s.updateMatrixWorld(!0);let t=0;const e=new Je,n=new D,i=new D,r=new D,o=new D;return s.traverse(a=>{if(a!==s&&/buf|stop|bumper|車止/i.test(a.name||"")){const u=new D;a.getWorldPosition(u),u.z>-22&&u.z<22&&(a.visible=!1,t++);return}if(!a.isMesh)return;const l=a;if(!(l.parent?.name||"").includes("Pit_Approach_Tracks")&&!l.name.includes("Pit_Approach_Tracks"))return;const h=l.geometry;if(h.boundingBox||h.computeBoundingBox(),!!h.boundingBox){if(e.copy(h.boundingBox).applyMatrix4(l.matrixWorld),e.min.z>8&&e.max.z<22&&e.max.y>.05){l.visible=!1,t++;return}if(e.max.z>8.5&&e.max.y>.05){const u=h.getAttribute("position"),d=h.getIndex();if(!u)return;const f=l.matrixWorld,g=[],_=Math.floor(d?d.count/3:u.count/3);let m=0;for(let p=0;p<_;p++){const y=d?d.getX(p*3):p*3,x=d?d.getX(p*3+1):p*3+1,M=d?d.getX(p*3+2):p*3+2;n.fromBufferAttribute(u,y).applyMatrix4(f),i.fromBufferAttribute(u,x).applyMatrix4(f),r.fromBufferAttribute(u,M).applyMatrix4(f),o.copy(n).add(i).add(r).multiplyScalar(1/3),o.z>8.5&&o.z<22?m++:g.push(y,x,M)}if(m>0){const p=h.clone();p.setIndex(g),p.computeBoundingBox(),l.geometry=p,t++}}}}),t}function Dy(s){s.updateMatrixWorld(!0);let t=0;const e=new D,n=new D,i=new D,r=new D;return s.traverse(o=>{if(!o.isMesh)return;const a=o;if(!(a.parent?.name||"").includes("Pit_Poles_And_ECH24F_Horn")&&!a.name.includes("Pit_Poles_And_ECH24F_Horn"))return;const c=a.geometry,h=c.getAttribute("position");if(!h)return;const u=c.getIndex(),d=a.matrixWorld,f=[],g=Math.floor(u?u.count/3:h.count/3);let _=0;for(let m=0;m<g;m++){const p=u?u.getX(m*3):m*3,y=u?u.getX(m*3+1):m*3+1,x=u?u.getX(m*3+2):m*3+2;e.fromBufferAttribute(h,p).applyMatrix4(d),n.fromBufferAttribute(h,y).applyMatrix4(d),i.fromBufferAttribute(h,x).applyMatrix4(d),r.copy(e).add(n).add(i).multiplyScalar(1/3),r.z>0&&r.y>.05?_++:f.push(p,y,x)}if(_>0){if(f.length===0)a.visible=!1;else{const m=c.clone();m.setIndex(f),m.computeBoundingBox(),a.geometry=m}t++}}),t}const _u=30,Iy=56,Po=new D(0,1,0),Ny=16757867,Uy=16720914,Do={x:1.62,yMin:-.1,yMax:4.3,z:31};function Oy(s){s.updateMatrixWorld(!0);const t=a=>a.min.x>=-1.62&&a.max.x<=Do.x&&a.min.y>=Do.yMin&&a.max.y<=Do.yMax&&a.min.z>=-31&&a.max.z<=Do.z,e=[];s.traverse(a=>{a.isMesh&&e.push(a)});const n=new Set,i=new Je,r=new qt,o=new qt;for(const a of e){a.geometry.boundingBox||a.geometry.computeBoundingBox();const l=a.geometry.boundingBox;if(a.updateWorldMatrix(!0,!1),t(i.copy(l).applyMatrix4(a.matrixWorld)))continue;let c=a.parent;for(;c&&c!==s;){if(o.copy(c.matrixWorld).invert(),r.copy(c.matrix).multiply(o).multiply(a.matrixWorld),t(i.copy(l).applyMatrix4(r))){!n.has(c)&&c.parent&&(new qt().copy(c.parent.matrixWorld).invert().multiply(c.matrix).decompose(c.position,c.quaternion,c.scale),c.updateMatrixWorld(!0),n.add(c));break}c=c.parent}}return n.size}const Fy=/cutter|bool|(^|[_.\s-])(cut|helper|guide)([_.\s\d-]|$)/i;class By{physics=new uy;kinematics=new iy;audio=new Qx;steam=new ey;renderer;scene=new oh;camera;controls;container;pmremGenerator;envRT;yard;hemiLight;sunLight;rimLight;c12;tt;cars50Root;cars50Wheels=[];cars50Rigs=[];cars50Loaded=!1;lamps={frontHead:null,rearHead:null,frontMarker:null,rearMarker:null};headlightOn=!0;taillightOn=!1;travelDir="forward";appliedLampKey="";cameraPreset="orbit";cabLeanOut=!1;assetMode="PROXY";rafId=0;lastTime=performance.now();beaconPhase=0;prevLocoPos=new D;prevLocoYaw=0;hasPrevLocoPose=!1;controlInput={throttle:0,reverser:65/80,brake:.4,drainOpen:!1};manualJogDir=0;headmarkVisible=!0;onTelemetry;telemetryTimer=0;externalStepMode=!1;lockedRenderSize=!1;lastWheelAngleRad=0;constructor(t,e){this.container=t,this.onTelemetry=e;const n=typeof window<"u"&&/[?&]promo=/.test(window.location.search);this.renderer=new PM({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:n}),this.renderer.setPixelRatio(n?1:Math.min(window.devicePixelRatio,2)),this.renderer.setSize(t.clientWidth,t.clientHeight),this.renderer.toneMapping=Su,this.renderer.toneMappingExposure=.98,this.renderer.outputColorSpace=be,t.appendChild(this.renderer.domElement),this.pmremGenerator=new Ql(this.renderer),this.envRT=this.buildOutdoorGradientEnv(),this.scene.environment=this.envRT.texture,"environmentIntensity"in this.scene&&(this.scene.environmentIntensity=.48),this.camera=new on(_u,t.clientWidth/Math.max(t.clientHeight,1),.08,1600),this.controls=new IM(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.07,this.controls.maxDistance=220,this.controls.minDistance=1,this.controls.maxPolarAngle=Math.PI*.48,this.hemiLight=new Im(14280950,4537906,.85),this.scene.add(this.hemiLight),this.sunLight=new $l(16774368,2.35),this.scene.add(this.sunLight),this.rimLight=new $l(8956624,.65),this.rimLight.position.set(-28,16,28),this.scene.add(this.rimLight),this.scene.add(_y()),this.yard=Ey(),this.scene.add(this.yard.group),this.tt=fy(),this.scene.add(this.tt.root),this.c12=dy(),this.bindProxyLamps(),this.scene.add(this.c12.root),this.scene.add(this.steam.group),this.cars50Root=this.buildCars50Proxy(),this.collectCarRigs(this.cars50Root,/^ProxyCar_/),this.placeCars(this.physics.state.consistPosY),this.scene.add(this.cars50Root),this.setTimeOfDay("day"),this.placeCameraAtPreset("orbit"),this.applyLampPlan(!0),this.tryLoadExportedAssets();const i=()=>{this.audio.unlock()};window.addEventListener("pointerdown",i,{capture:!0,passive:!0}),window.addEventListener("pointerup",i,{capture:!0,passive:!0}),window.addEventListener("touchend",i,{capture:!0,passive:!0}),window.addEventListener("click",i,{capture:!0}),window.addEventListener("keydown",i,{capture:!0}),window.addEventListener("resize",this.handleResize),this.animate()}buildOutdoorGradientEnv(){const t=new oh,e=new Ki(50,32,16),n=new kn({side:Xe,uniforms:{topColor:{value:new zt(10468568)},horizonColor:{value:new zt(14014676)},groundColor:{value:new zt(5982778)}},vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 topColor;
        uniform vec3 horizonColor;
        uniform vec3 groundColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          vec3 col = h >= 0.0
            ? mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.65))
            : mix(horizonColor, groundColor, pow(clamp(-h, 0.0, 1.0), 0.55));
          gl_FragColor = vec4(col, 1.0);
        }
      `}),i=new Ct(e,n);t.add(i);const r=this.pmremGenerator.fromScene(t,.04);return e.dispose(),n.dispose(),r}makeSpot(t,e,n){const i=new dd(16765600,0,110,Math.PI*.12,.55,1.3);i.position.copy(e);const r=new ve;return r.position.set(e.x,.3,e.z+n*45),i.target=r,t.add(i,r),{spot:i,target:r}}disposeLamps(){for(const t of Object.values(this.lamps))t?.spot&&t.spot.parent?.remove(t.spot),t?.target&&t.target.parent?.remove(t.target);this.lamps={frontHead:null,rearHead:null,frontMarker:null,rearMarker:null}}bindProxyLamps(){this.disposeLamps();const t=this.c12.root,e=this.c12.headlightLensFront;if(e){const i=e.material,{spot:r,target:o}=this.makeSpot(t,e.position.clone().add(new D(0,0,-.03)),-1);this.lamps.frontHead={mats:[i],spot:r,target:o}}const n=i=>i.length?{mats:i.map(r=>r.material),spot:null,target:null}:null;this.lamps.frontMarker=n(this.c12.taillightFront),this.lamps.rearMarker=n(this.c12.taillightRear),this.appliedLampKey=""}bindGlbLamps(t){this.disposeLamps(),t.updateMatrixWorld(!0);const e=(a,l)=>{const c=t.getObjectByName(a);if(!c)return null;const h=[],u=new Je;if(c.traverse(f=>{const g=f;if(!g.isMesh)return;const _=Array.isArray(g.material)?g.material:[g.material];let m=!1;const p=_.map(y=>{if(y instanceof kt&&l.test(y.name)){m=!0;const x=y.clone();return h.push(x),x}return y});m&&(g.material=Array.isArray(g.material)?p:p[0],u.union(new Je().setFromObject(g)))}),!h.length)return null;const d=u.isEmpty()?new Je().setFromObject(c):u;return{mats:h,box:d}},n=e("C12_Headlight_Front",/Headlight_(Lens|Bulb)_Front/i);if(n){const a=n.box.getCenter(new D),{spot:l,target:c}=this.makeSpot(t,new D(a.x,a.y,n.box.min.z-.02),-1);this.lamps.frontHead={mats:n.mats,spot:l,target:c}}const i=e("C12_Headlight_Rear",/Headlight_(Lens|Bulb)_Rear/i);if(i){const a=i.box.getCenter(new D),{spot:l,target:c}=this.makeSpot(t,new D(a.x,a.y,i.box.max.z+.02),1);this.lamps.rearHead={mats:i.mats,spot:l,target:c}}const r=e("C12_MarkerLight_Front_R",/Marker_(Bulb|Fresnel)_Front/i);r&&(this.lamps.frontMarker={mats:r.mats,spot:null,target:null});const o=e("C12_MarkerLight_Rear_L",/Marker_(Bulb|Fresnel)_Rear/i);o&&(this.lamps.rearMarker={mats:o.mats,spot:null,target:null}),this.appliedLampKey=""}setLampUnit(t,e,n){if(t){for(const i of t.mats)i.emissive.setHex(e?n==="head"?Ny:Uy:0),i.emissiveIntensity=e?n==="head"?3.2:1.3:0;t.spot&&(t.spot.intensity=e?120:0)}}applyLampPlan(t=!1){const e=wy(this.travelDir,this.headlightOn,this.taillightOn,{frontHeadlight:!!this.lamps.frontHead,rearHeadlight:!!this.lamps.rearHead,frontMarker:!!this.lamps.frontMarker,rearMarker:!!this.lamps.rearMarker}),n=`${e.frontHeadlight}${e.rearHeadlight}${e.frontMarker}${e.rearMarker}`;!t&&n===this.appliedLampKey||(this.appliedLampKey=n,this.setLampUnit(this.lamps.frontHead,e.frontHeadlight,"head"),this.setLampUnit(this.lamps.rearHead,e.rearHeadlight,"head"),this.setLampUnit(this.lamps.frontMarker,e.frontMarker,"marker"),this.setLampUnit(this.lamps.rearMarker,e.rearMarker,"marker"))}setLights(t,e){this.headlightOn=t,this.taillightOn=e,this.applyLampPlan(!0)}buildCars50Proxy(){const t=new Ne;t.name="Cars50_Proxy";const e=new kt({color:5906202,roughness:.45,metalness:.2}),n=new kt({color:15790836,roughness:.45}),i=new kt({color:6975090,roughness:.72}),r=new kt({color:1711135,roughness:.65,metalness:.5});for(const o of[-20,0,20]){const a=new Ne;a.name=`ProxyCar_${o}`,a.position.set(0,0,o),t.add(a);const l=new Ct(new Bt(2.85,2.7,19.5),e);l.position.set(0,2.2,0),a.add(l);const c=new Ct(new Bt(2.87,.12,19.52),n);c.position.set(0,1.62,0),a.add(c);const h=new Ct(new Bt(2.8,.36,19.5),i);h.position.set(0,3.73,0),a.add(h);for(const u of[-6.8,6.8]){const d=new Ct(new Bt(2.2,.72,2.5),r);d.position.set(0,.48,u),a.add(d)}}return t}collectCarRigs(t,e){t.updateMatrixWorld(!0);const n=[];t.traverse(i=>{e.test(i.name)&&n.push(i)}),this.cars50Rigs=n.map(i=>({node:i,baseZ:i.position.z,baseY:i.position.y,baseQuat:i.quaternion.clone()}))}placeCars(t){const e=new bn,n=this.physics.state.carBogies,i=[...this.cars50Rigs].sort((r,o)=>o.baseZ-r.baseZ);for(let r=0;r<i.length;r++){const o=i[r],a=n[r];if(a){const l=li(a[0].trackId,a[0].s),c=li(a[1].trackId,a[1].s),h=.5*(l.x+c.x),u=.5*(l.z+c.z),d=Math.atan2(-(c.x-l.x),-(c.z-l.z));o.node.position.set(h,o.baseY,u),e.setFromAxisAngle(Po,d),o.node.quaternion.copy(e).multiply(o.baseQuat)}else{const l=t-o.baseZ,c=li("track1",l);o.node.position.set(c.x,o.baseY,c.z),e.setFromAxisAngle(Po,c.yaw),o.node.quaternion.copy(e).multiply(o.baseQuat)}}}configureC12Glass(t){t.traverse(e=>{const n=e;if(!n.isMesh)return;const i=Array.isArray(n.material)?n.material:[n.material];for(const r of i){if(!(r instanceof kt))continue;const o=r.name.toLowerCase();o.includes("cab_glass")&&!o.includes("gauge")&&(r.transparent=!0,r.opacity=.1,r.roughness=.04,r.metalness=.05,r.depthWrite=!1,r.side=Ze,r.color.setHex(14215922),r.needsUpdate=!0)}})}async tryLoadExportedAssets(){try{const n=await fetch("./specs/c12_kinematics_spec.json");n.ok&&this.kinematics.setSpec(await n.json())}catch{}const t=new wx;t.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");const e=new qM;e.setDRACOLoader(t);try{if((await fetch("./models/c12_66.glb",{method:"HEAD"})).ok){const r=(await e.loadAsync("./models/c12_66.glb")).scene;this.configureC12Glass(r),r.traverse(a=>{const l=a;if(!l.isMesh)return;const c=Array.isArray(l.material)?l.material:[l.material];for(const h of c)h instanceof kt&&!/glass|lens|bulb/i.test(h.name)&&(h.envMapIntensity=.48)});const o=a=>r.getObjectByName(a)??null;this.disposeLamps(),this.scene.remove(this.c12.root),this.c12={...this.c12,root:r,headmark:o("C12_Headmark_Santa"),headlightLensFront:null,headlightLensRear:null,taillightFront:[],taillightRear:[],wheelsets:{leading:o("C12_Wheelset_Lead")??o("C12_Wheelset_Leading"),d1:o("C12_Wheelset_D1"),d2:o("C12_Wheelset_D2"),d3:o("C12_Wheelset_D3"),trailing:o("C12_Wheelset_Trail")??o("C12_Wheelset_Trailing")},sideRodsFront:{R:o("C12_SideRod_Front_R"),L:o("C12_SideRod_Front_L")},sideRodsRear:{R:o("C12_SideRod_Rear_R"),L:o("C12_SideRod_Rear_L")},mainRods:{R:o("C12_MainRod_R"),L:o("C12_MainRod_L")},crossheads:{R:o("C12_Crosshead_R"),L:o("C12_Crosshead_L")},valveSpindles:{R:o("C12_ValveSpindle_R"),L:o("C12_ValveSpindle_L")},eccCranks:{R:o("C12_EccentricCrank_R"),L:o("C12_EccentricCrank_L")},eccRods:{R:o("C12_EccentricRod_R"),L:o("C12_EccentricRod_L")},expLinks:{R:o("C12_ExpansionLink_R"),L:o("C12_ExpansionLink_L")},dieBlocks:{R:o("C12_DieBlock_R"),L:o("C12_DieBlock_L")},radiusRods:{R:o("C12_RadiusRod_R"),L:o("C12_RadiusRod_L")},liftingLinks:{R:o("C12_LiftingLink_R"),L:o("C12_LiftingLink_L")},combLevers:{R:o("C12_CombinationLever_R"),L:o("C12_CombinationLever_L")},unionLinks:{R:o("C12_UnionLink_R"),L:o("C12_UnionLink_L")},reversingShaft:o("C12_ReversingShaft")},this.bindGlbLamps(r),this.scene.add(this.c12.root),this.setHeadmarkVisible(this.headmarkVisible),this.applyLampPlan(!0),this.assetMode="GLB"}}catch{}try{if((await fetch("./models/motegi_turntable.glb",{method:"HEAD"})).ok){const i=(await e.loadAsync("./models/motegi_turntable.glb")).scene,r=i.getObjectByName("Motegi_Turntable_Pit_Static"),o=i.getObjectByName("Motegi_Turntable_Bridge");if(r&&o){const a=Py(i),l=Dy(i);(a>0||l>0)&&console.info(`[Turntable] Removed ${a} buffer-stop pieces and ${l} turnout-#16-side pole meshes.`),this.scene.remove(this.tt.root),this.tt={root:i,pitStatic:r,bridge:o,lockBarPos:i.getObjectByName("Motegi_Turntable_LockBar_PosY")??null,lockBarNeg:i.getObjectByName("Motegi_Turntable_LockBar_NegY")??null,beaconAmberMats:[]},this.scene.add(this.tt.root)}}}catch{}try{if((await fetch("./models/moka_50series_3car.glb",{method:"HEAD"})).ok){const i=(await e.loadAsync("./models/moka_50series_3car.glb")).scene,r=Oy(i),o=[],a=new Je;i.updateMatrixWorld(!0),i.traverse(d=>{if(/C12/i.test(d.name)||Fy.test(d.name)){o.push(d);return}const f=d;if(f.isMesh){if(f.geometry.boundingBox||f.geometry.computeBoundingBox(),f.geometry.boundingBox&&(a.copy(f.geometry.boundingBox).applyMatrix4(f.matrixWorld),(Math.abs(a.min.x)>1.56||Math.abs(a.max.x)>1.56||a.min.z<-30.5||a.max.z>30.5||a.max.y>4.4)&&/pipe|hose|bp|sanding|p8b/i.test(f.name+" "+(f.parent?.name||"")))){o.push(f);return}const g=Array.isArray(f.material)?f.material:[f.material];for(const _ of g)_ instanceof kt&&(/window_glass_clear/i.test(_.name)?(_.transparent=!0,_.opacity=.22,_.depthWrite=!1):_.envMapIntensity=.45)}});for(const d of o)d.removeFromParent();const l=Ly(i);(r>0||l.length>0||o.length>0)&&console.info(`[Cars50] Repaired ${r} nested-instance transforms; removed ${o.length} stray/cutter/hose nodes; normalized ${l.length} wheel pivots.`);const c=/^(Oha50_11|Oha50_22|Ohafu50_33)_RigController$/,h=[];i.traverse(d=>{c.test(d.name)&&h.push(d)}),i.updateMatrixWorld(!0);const u=new D;for(const d of[...i.children]){if(!/^P8b_/.test(d.name)||h.length===0)continue;d.getWorldPosition(u);let f=h[0],g=1/0;for(const _ of h){const m=Math.abs(_.getWorldPosition(new D).z-u.z);m<g&&(g=m,f=_)}f.attach(d)}this.scene.remove(this.cars50Root),this.cars50Root=i,this.collectCarRigs(i,c),this.placeCars(this.physics.state.consistPosY),this.cars50Wheels=l,this.cars50Loaded=!0,this.scene.add(this.cars50Root)}}catch{}}isFullyLoaded(){return this.assetMode==="GLB"&&this.cars50Loaded}setExternalStepMode(t){this.externalStepMode=t}setExactRenderSize(t,e){this.lockedRenderSize=!0,this.renderer.setPixelRatio(1),this.renderer.setSize(t,e,!1),this.camera.aspect=t/Math.max(e,1),this.camera.updateProjectionMatrix()}getCanvas(){return this.renderer.domElement}clearSteam(){this.steam.clear()}getLastWheelAngleRad(){return this.lastWheelAngleRad}getCameraForward(){const t=new D;return this.camera.getWorldDirection(t),t}updateSteamOnly(t){const{k:e}=this.applyKinematics(this.physics.state);this.steam.update(t,this.c12.root.matrixWorld,e.wheelAngleRad,this.physics.state.velocityMs,this.controlInput.throttle,this.controlInput.drainOpen,this.physics.state.steamChestPressure)}setControlInput(t){this.controlInput={...this.controlInput,...t}}setManualJog(t){this.manualJogDir=t}setHeadmarkVisible(t){this.headmarkVisible=t,this.c12.headmark&&(this.c12.headmark.visible=t)}setTimeOfDay(t){this.yard.applyTimeOfDay(t),t==="day"?(this.scene.background=new zt(13228002),this.scene.fog=new gr(13227484,140,760),this.hemiLight.color.setHex(14412022),this.hemiLight.groundColor.setHex(4866614),this.hemiLight.intensity=.88,this.sunLight.color.setHex(16774626),this.sunLight.intensity=2.35,this.sunLight.position.set(-30,46,-40),this.rimLight.intensity=.65,this.renderer.toneMappingExposure=.98):t==="sunset"?(this.scene.background=new zt(10116930),this.scene.fog=new gr(12089164,110,620),this.hemiLight.color.setHex(16036482),this.hemiLight.groundColor.setHex(2760476),this.hemiLight.intensity=.52,this.sunLight.color.setHex(16751442),this.sunLight.intensity=1.95,this.sunLight.position.set(48,12,-32),this.rimLight.intensity=.4,this.renderer.toneMappingExposure=.92):(this.scene.background=new zt(593692),this.scene.fog=new gr(791588,70,460),this.hemiLight.color.setHex(2637414),this.hemiLight.groundColor.setHex(790034),this.hemiLight.intensity=.34,this.sunLight.color.setHex(8168148),this.sunLight.intensity=.48,this.sunLight.position.set(22,34,24),this.rimLight.intensity=.25,this.renderer.toneMappingExposure=.95)}setCabLeanOut(t){this.cabLeanOut=t,this.cameraPreset==="cab"&&this.placeCameraAtPreset("cab")}placeCameraAtPreset(t){const e=br(this.physics.state),n=new bn(e.quatX,e.quatY,e.quatZ,e.quatW),i=new D(e.x,e.y,e.z);if(t==="pit")this.camera.position.set(-26,15.5,21),this.controls.target.set(0,.6,0);else if(t==="orbit")this.camera.position.copy(i).add(new D(-17.5,5.8,-15.5)),this.controls.target.copy(i).add(new D(0,1.8,0));else if(t==="valve_gear"){const r=new D(6.8,1.45,-1.2).applyQuaternion(n);this.camera.position.copy(i).add(r),this.controls.target.copy(i).add(new D(.85,.95,0).applyQuaternion(n))}else{const r=this.cabLeanOut?new D(-1.56,2.74,2.65):new D(-.78,2.7,2.58),o=this.cabLeanOut?new D(-1.35,2.25,-12):new D(-.62,2.48,-16),a=i.clone().add(r.applyQuaternion(n)),l=o.applyQuaternion(n).add(i).sub(a).normalize();this.camera.position.copy(a),this.controls.target.copy(a).addScaledVector(l,.45)}this.prevLocoPos.copy(i),this.prevLocoYaw=e.yawRad,this.hasPrevLocoPose=!0}setCameraPreset(t){this.cameraPreset=t;const e=t==="cab"?Iy:_u;this.camera.fov!==e&&(this.camera.fov=e,this.camera.updateProjectionMatrix()),this.controls.minDistance=t==="cab"?.15:1,this.controls.maxDistance=t==="cab"?2.5:220,this.controls.maxPolarAngle=t==="cab"?Math.PI:Math.PI*.48,this.placeCameraAtPreset(t)}resetScenePreset(t){this.physics.resetToPreset(t),t==="mainline"?this.setControlInput({throttle:.35,reverser:65/80,brake:0}):this.setControlInput({throttle:0,reverser:65/80,brake:.4}),this.cameraPreset==="pit"&&(this.cameraPreset="orbit"),this.placeCameraAtPreset(this.cameraPreset)}applyGlbSide(t,e,n){const i=t==="R"?n.R:n.L,r=this.c12;r.sideRodsFront[t]?.position.set(e*.695,i.Cz,-i.Cy),r.sideRodsRear[t]?.position.set(e*.695,i.Cz,-i.Cy);const o=r.mainRods[t];o&&(o.position.set(e*.825,i.Cz,-i.Cy),o.rotation.x=i.mainRodAngleX),r.crossheads[t]?.position.set(e*.825,i.Wz,-i.Wy),r.valveSpindles[t]?.position.set(e*.965,i.Vz,-i.Vy);const a=r.eccCranks[t];a&&(a.position.set(e*.965,i.Cz,-i.Cy),a.rotation.x=i.eccCrankAngleX);const l=r.eccRods[t];l&&(l.position.set(e*.965,i.Ez,-i.Ey),l.rotation.x=i.eccRodAngleX);const c=r.expLinks[t];c&&(c.rotation.x=i.beta);const h=r.dieBlocks[t];h&&(h.position.set(e*.965,i.Bz,-i.By),h.rotation.x=i.dieBlockAngleX);const u=r.radiusRods[t];u&&(u.position.set(e*.965,i.Bz,-i.By),u.rotation.x=i.radiusRodAngleX);const d=r.liftingLinks[t];d&&(d.position.set(e*1.038,n.Mz,-n.My),d.rotation.x=i.liftingLinkAngleX);const f=r.combLevers[t];f&&(f.position.set(e*.965,i.Vz,-i.Vy),f.rotation.x=i.combLeverAngleX);const g=r.unionLinks[t];g&&(g.position.set(e*.965,i.Kz,-i.Ky),g.rotation.x=i.unionLinkAngleX)}applyProxySide(t,e,n){const i=t==="R"?n.R:n.L,r=this.c12;r.sideRodsFront[t]?.position.set(e*.695,i.Cz,-(i.Cy+.84)),r.sideRodsRear[t]?.position.set(e*.695,i.Cz,-(i.Cy-1.06));const o=r.mainRods[t];o&&(o.position.set(e*.825,.5*(i.Cz+i.Wz),-.5*(i.Cy+i.Wy)),o.rotation.x=i.mainRodAngleX),r.crossheads[t]?.position.set(e*.825,i.Wz,-i.Wy),r.valveSpindles[t]?.position.set(e*.965,i.Vz,-(i.Vy+.32));const a=r.eccCranks[t];a&&(a.position.set(e*.965,.5*(i.Cz+i.Ez),-.5*(i.Cy+i.Ey)),a.rotation.x=i.eccCrankAngleX);const l=r.eccRods[t];l&&(l.position.set(e*.965,.5*(i.Ez+i.Fz),-.5*(i.Ey+i.Fy)),l.rotation.x=i.eccRodAngleX);const c=r.expLinks[t];c&&(c.rotation.x=i.beta);const h=r.dieBlocks[t];h&&(h.position.set(e*.965,i.Bz,-i.By),h.rotation.x=i.dieBlockAngleX);const u=r.radiusRods[t];u&&(u.position.set(e*.965,.5*(i.Bz+i.Az),-.5*(i.By+i.Ay)),u.rotation.x=i.radiusRodAngleX);const d=r.liftingLinks[t];d&&(d.position.set(e*1.038,.5*(n.Mz+i.Hz),-.5*(n.My+i.Hy)),d.rotation.x=i.liftingLinkAngleX);const f=r.combLevers[t];f&&(f.position.set(e*.965,.5*(i.Az+i.Uz),-.5*(i.Ay+i.Uy)),f.rotation.x=i.combLeverAngleX);const g=r.unionLinks[t];g&&(g.position.set(e*.965,.5*(i.Kz+i.Uz),-.5*(i.Ky+i.Uy)),g.rotation.x=i.unionLinkAngleX)}applyKinematics(t){const e=this.kinematics.solve(t.travelDistanceM,this.controlInput.reverser,0);this.lastWheelAngleRad=e.wheelAngleRad;const n=this.c12.wheelsets;n.d1&&(n.d1.rotation.x=-e.wheelAngleRad),n.d2&&(n.d2.rotation.x=-e.wheelAngleRad),n.d3&&(n.d3.rotation.x=-e.wheelAngleRad),n.leading&&(n.leading.rotation.x=-e.leadingWheelAngleRad),n.trailing&&(n.trailing.rotation.x=-e.leadingWheelAngleRad),this.c12.reversingShaft&&(this.c12.reversingShaft.rotation.x=e.alphaRev),this.assetMode==="GLB"?(this.applyGlbSide("R",1,e),this.applyGlbSide("L",-1,e)):(this.applyProxySide("R",1,e),this.applyProxySide("L",-1,e)),this.tt.bridge.rotation.y=-(t.bridgeAngleDeg*Math.PI)/180;const i=.24*t.lockEngaged;this.tt.lockBarPos&&(this.tt.lockBarPos.position.z=-(5.92+i)),this.tt.lockBarNeg&&(this.tt.lockBarNeg.position.z=5.92+i);const r=br(t);this.c12.root.position.set(r.x,r.y,r.z),this.c12.root.quaternion.set(r.quatX,r.quatY,r.quatZ,r.quatW),this.c12.root.updateMatrixWorld(!0),this.placeCars(t.consistPosY);const o=t.consistWheelTravelM/.43;for(const a of this.cars50Wheels)a.rotation.x=-o;return{k:e,yawRad:r.yawRad}}applyCameraFollow(t,e,n){if(!this.hasPrevLocoPose){this.prevLocoPos.copy(t),this.prevLocoYaw=e,this.hasPrevLocoPose=!0;return}const i=Ry(this.cameraPreset,n);if(i.translate){const r=t.clone().sub(this.prevLocoPos);this.camera.position.add(r),this.controls.target.add(r)}if(i.rotate){let r=e-this.prevLocoYaw;if(r>Math.PI&&(r-=Math.PI*2),r<-Math.PI&&(r+=Math.PI*2),Math.abs(r)>1e-9){const o=this.camera.position.clone().sub(t).applyAxisAngle(Po,r),a=this.controls.target.clone().sub(t).applyAxisAngle(Po,r);this.camera.position.copy(t).add(o),this.controls.target.copy(t).add(a)}}this.prevLocoPos.copy(t),this.prevLocoYaw=e}stepSimulation(t,e,n=!1){const i=this.physics.step(t,this.controlInput,this.manualJogDir);if(!this.externalStepMode)for(const l of i.events)l.type==="lock_motor_start"?this.audio.startLockMotor(l.direction):l.type==="lock_motor_stop"?this.audio.stopLockMotor():l.type==="rail_joint"?this.audio.triggerRailJoint(l.intensity,l.isBridgeGap):l.type==="couple"?this.audio.triggerRailJoint(.7,!0):l.type==="uncouple"&&this.audio.triggerRailJoint(.35,!1);this.travelDir=Ay(this.controlInput.reverser,this.travelDir),this.applyLampPlan();const{k:r,yawRad:o}=this.applyKinematics(i),a=Math.abs(i.bridgeAngularVelDegS)>.05;e?(Math.abs(this.camera.fov-e.fov)>.001&&(this.camera.fov=e.fov,this.camera.updateProjectionMatrix()),this.camera.position.copy(e.pos),this.controls.target.copy(e.lookAt),this.camera.lookAt(e.lookAt),this.prevLocoPos.copy(this.c12.root.position),this.prevLocoYaw=o,this.hasPrevLocoPose=!0):(this.applyCameraFollow(this.c12.root.position,o,a&&i.onBridge),this.controls.update()),this.beaconPhase+=t*(a?2.2:.35);for(const l of this.tt.beaconAmberMats)l.emissiveIntensity=a?.8+2.8*(.5+.5*Math.sin(this.beaconPhase*Math.PI*2)):.15;if(this.steam.update(t,this.c12.root.matrixWorld,r.wheelAngleRad,i.velocityMs,this.controlInput.throttle,this.controlInput.drainOpen,i.steamChestPressure),!this.externalStepMode){const l=new D;this.camera.getWorldDirection(l),this.audio.updateSpatial(this.camera.position,l,this.c12.root.position,o),this.audio.updateContinuous(r.wheelAngleRad,i.velocityMs,this.controlInput.throttle,this.controlInput.drainOpen,a,i.steamChestPressure)}if(this.renderer.render(this.scene,this.camera),this.telemetryTimer+=t,(n||this.telemetryTimer>=.05)&&this.onTelemetry){this.telemetryTimer=0;const l=this.physics.gapToCars50();this.onTelemetry({speedKmh:Math.abs(i.velocityMs)*3.6,distanceM:i.locoPosY,uBridgeM:i.uBridge,onBridge:i.onBridge,crankDeg:r.wheelAngleDeg,bridgeAngleDeg:i.bridgeAngleDeg,lockEngaged:i.lockEngaged,lockActuating:i.lockActuating,lockProgress:i.lockProgress,canUnlock:i.canUnlock,canLock:i.canLock,canRotate:i.canRotate,interlockMessage:i.interlockMessage,entryBlocked:i.entryBlocked,autoTurnActive:i.autoTurnActive,coupledToCars50:i.coupledToCars50,canCoupleNow:!i.coupledToCars50&&l<=xt.COUPLE_BUTTON_MAX_GAP_M&&Math.abs(i.velocityMs)<=xt.MAX_COUPLE_SPEED_MS,turnout11:i.turnout11,turnout16:i.turnout16,activeBranch:i.activeBranch,canToggle11:this.physics.canToggleTurnout(11),canToggle16:this.physics.canToggleTurnout(16),turnoutStatus11Text:i.turnoutStatus11.statusText,turnoutStatus16Text:i.turnoutStatus16.statusText,turnoutLockMessage:i.turnoutLockMessage,travelDir:this.travelDir,assetMode:this.assetMode,cars50Loaded:this.cars50Loaded})}return i}animate=()=>{this.rafId=requestAnimationFrame(this.animate);const t=performance.now(),e=Math.min((t-this.lastTime)*.001,.05);this.lastTime=t,!this.externalStepMode&&this.stepSimulation(e)};handleResize=()=>{if(this.lockedRenderSize)return;const t=this.container.clientWidth,e=this.container.clientHeight;this.camera.aspect=t/Math.max(e,1),this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e)};dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.yard.dispose(),this.audio.dispose(),this.steam.dispose(),this.controls.dispose(),this.envRT.dispose(),this.pmremGenerator.dispose(),this.renderer.dispose()}}function ky(s,t){s.innerHTML=`
    <div class="panel telemetry-bar">
      <div class="t-brand">
        <div class="title">C12 66 ／ 茂木駅転車台</div>
        <div class="sub" id="tm-mode">モデル: PROXY</div>
      </div>
      <div class="t-cell">
        <div class="t-label">速度</div>
        <div class="t-val" id="tm-spd">0.0 km/h</div>
      </div>
      <div class="t-cell">
        <div class="t-label">位置 / 桁中央差</div>
        <div class="t-val" id="tm-dist">14.50 m</div>
      </div>
      <div class="t-cell">
        <div class="t-label">動輪角</div>
        <div class="t-val" id="tm-crank">0.0°</div>
      </div>
      <div class="t-cell">
        <div class="t-label">転車台角</div>
        <div class="t-val" id="tm-bang">0.00°</div>
      </div>
      <div class="t-cell">
        <div class="t-label">ロック機構</div>
        <div class="t-val ok" id="tm-lock">施錠中</div>
      </div>
      <div class="t-interlock">
        <div class="led green" id="tm-led"></div>
        <span id="tm-msg">施錠中・直線位置（0.00°）</span>
      </div>
      <div class="t-tod-group">
        <button class="t-tod-btn on" data-tod="day">昼晴</button>
        <button class="t-tod-btn" data-tod="sunset">夕景</button>
        <button class="t-tod-btn" data-tod="night">夜間・構内灯</button>
      </div>
      <button class="t-audio-btn" id="btn-audio">音声: 停止</button>
    </div>

    <div class="panel control-rack" id="control-rack">
      <button type="button" class="rack-collapse-bar" id="btn-rack-toggle" aria-expanded="true">
        <span class="rack-collapse-title">操作盤</span>
        <span class="rack-collapse-state" id="lbl-rack-toggle">収納 ▼</span>
      </button>
      <div class="rack-body" id="rack-body">
      <div class="sec">
        <div class="sec-hdr">【機関車運転】</div>
        <div class="ctrl-row">
          <div class="ctrl-head">
            <span>逆転機（R/F）</span>
            <span class="num" id="lbl-rev">前進 65</span>
          </div>
          <div class="rev-bar-wrap">
            <div class="rev-fill" id="rev-fill"></div>
            <div class="rev-center-tick"></div>
            <input id="sl-rev" class="cad-slider rev-slider" type="range" min="-80" max="80" value="65" />
          </div>
          <div class="rev-scale-labels">
            <span>後進 80</span>
            <span>中立 0</span>
            <span>前進 80</span>
          </div>
          <div class="btn-grid-3" style="margin-top:4px;">
            <button class="btn" id="btn-rev-r50">後進 50</button>
            <button class="btn" id="btn-rev-0">中立 0</button>
            <button class="btn on" id="btn-rev-f65">前進 65</button>
          </div>
        </div>

        <div class="ctrl-row">
          <div class="ctrl-head"><span>加減弁（W/S）</span><span class="num" id="lbl-thr">0%</span></div>
          <input id="sl-thr" class="cad-slider" type="range" min="0" max="100" value="0" />
        </div>

        <div class="ctrl-row">
          <div class="ctrl-head"><span>ブレーキ弁（A/D）</span><span class="num" id="lbl-brk">40%</span></div>
          <input id="sl-brk" class="cad-slider" type="range" min="0" max="100" value="40" />
          <div class="btn-grid" style="margin-top:4px;">
            <button class="btn" id="btn-brk-rel">緩解（0%）</button>
            <button class="btn danger" id="btn-stop">非常停止</button>
          </div>
        </div>

        <div class="ctrl-row btn-grid">
          <button class="btn" id="btn-drain">ドレン弁: 閉 (C)</button>
          <button class="btn" id="btn-joint">継目音: 標準</button>
        </div>
        <div class="ctrl-row btn-grid">
          <button class="btn" id="btn-couple" disabled>客車連結</button>
          <button class="btn" id="btn-uncouple" disabled>50系 解放</button>
        </div>

        <div class="ctrl-row">
          <div class="ctrl-head"><span>五室汽笛レバー開度</span><span class="num" id="lbl-wh">0%</span></div>
          <input id="sl-wh" class="cad-slider" type="range" min="0" max="100" value="0" />
          <button class="btn whistle" id="btn-whistle" style="margin-top:4px;">五室汽笛 吹鳴（押下 / Space）</button>
        </div>
      </div>

      <div class="sec">
        <div class="sec-hdr">【茂木駅転車台・メロディ】</div>
        <div class="ctrl-row">
          <button class="btn" id="btn-lock" style="width:100%">ロック解除 (2.9秒)</button>
          <div class="progress-track"><div class="progress-fill" id="lock-prog"></div></div>
        </div>
        <div class="ctrl-row btn-grid">
          <button class="btn" id="btn-auto180">180° 自動転回</button>
          <button class="btn danger" id="btn-turn-stop" disabled>■ 旋回停止</button>
        </div>
        <div class="ctrl-row">
          <button class="btn" id="btn-auto-align" style="width:100%">レール芯 自動目合わせ</button>
        </div>
        <div class="ctrl-row btn-grid">
          <button class="btn" id="btn-jog-l">◀ 反時計</button>
          <button class="btn" id="btn-jog-r">時計回り ▶</button>
        </div>
        <div class="ctrl-row btn-grid">
          <button class="btn" id="btn-to11">#11 下館方: 1番線</button>
          <button class="btn" id="btn-to16">#16 終端方: 1番線</button>
        </div>
        <div class="ctrl-row" style="margin-top:3px;font-size:11px;color:#ffd080;" id="lbl-turnout-status"></div>
        <div class="ctrl-row">
          <button class="btn" id="btn-melody" style="width:100%">乙女の祈り 単体再生</button>
        </div>
      </div>

      <div class="sec">
        <div class="sec-hdr">【装備・視点・位置（キー 1〜4）】</div>
        <div class="ctrl-row btn-grid-3">
          <button class="btn on" id="btn-hm">ヘッドマーク</button>
          <button class="btn on" id="btn-hl">前照灯 (H)</button>
          <button class="btn" id="btn-tl">尾灯</button>
        </div>
        <div class="ctrl-row btn-grid" style="margin-top:6px;">
          <button class="btn on" data-cam="orbit">1 自由外観</button>
          <button class="btn" data-cam="pit">2 転車台全景</button>
          <button class="btn" data-cam="valve_gear">3 動輪・弁装置</button>
          <button class="btn" data-cam="cab">4 機関士席</button>
        </div>
        <div class="ctrl-row" style="margin-top:5px;">
          <button class="btn" id="btn-lean" style="width:100%;">窓から顔出し確認: OFF</button>
        </div>
        <div class="ctrl-row btn-grid-3" style="margin-top:6px;">
          <button class="btn" data-rst="approach">転車台手前</button>
          <button class="btn" data-rst="on_bridge">転車台中央</button>
          <button class="btn" data-rst="mainline">延長線走行</button>
        </div>
      </div>
      </div>
    </div>
  `;const e=I=>s.querySelector(`#${I}`),n=e("control-rack"),i=e("btn-rack-toggle"),r=e("lbl-rack-toggle");let o=!1;i.addEventListener("click",()=>{o=!o,n.classList.toggle("collapsed",o),i.setAttribute("aria-expanded",String(!o)),r.textContent=o?"操作盤を展開 ▲":"収納 ▼"});let a=!1,l=!1,c=0;const h=()=>{if(l||(l=!0,c=performance.now()),!a){const I=e("btn-audio");I.textContent="音声: 稼働",I.classList.add("active")}};t.audio.onRunningChange(I=>{I&&h()});const u=()=>{t.audio.unlock(),h()};e("btn-audio").addEventListener("click",()=>{if(!l){a=!1,t.audio.setMuted(!1),u();return}if(performance.now()-c<450&&!a){u();return}a=!a,t.audio.setMuted(a),e("btn-audio").textContent=a?"音声: 消音":"音声: 稼働",e("btn-audio").classList.toggle("active",!a)});const d=Array.from(s.querySelectorAll("[data-tod]"));d.forEach(I=>{I.addEventListener("click",()=>{d.forEach(V=>V.classList.remove("on")),I.classList.add("on"),t.setTimeOfDay(I.dataset.tod)})});const f=e("sl-thr"),g=e("sl-rev"),_=e("sl-brk"),m=e("sl-wh"),p=e("rev-fill"),y=e("btn-rev-r50"),x=e("btn-rev-0"),M=e("btn-rev-f65"),L=I=>{const V=Math.max(0,Math.min(100,Math.round(I)));f.value=String(V),e("lbl-thr").textContent=`${V}%`,t.setControlInput({throttle:V/100})},b=I=>{const V=Math.max(0,Math.min(100,Math.round(I)));_.value=String(V),e("lbl-brk").textContent=`${V}%`,t.setControlInput({brake:V/100})},A=I=>{const V=Math.max(-80,Math.min(80,Math.round(I)));g.value=String(V),e("lbl-rev").textContent=V>0?`前進 ${V}`:V<0?`後進 ${Math.abs(V)}`:"中立 0";const at=Math.abs(V)/80*50;V>=0?(p.classList.remove("rev"),p.style.left="50%",p.style.width=`${at}%`):(p.classList.add("rev"),p.style.left=`${50-at}%`,p.style.width=`${at}%`),y.classList.toggle("on",V===-50),x.classList.toggle("on",V===0),M.classList.toggle("on",V===65),t.setControlInput({reverser:V/80})};A(65),t.setControlInput({throttle:0,reverser:65/80,brake:.4}),f.addEventListener("input",()=>{u(),L(Number(f.value))}),g.addEventListener("input",()=>A(Number(g.value))),y.addEventListener("click",()=>A(-50)),x.addEventListener("click",()=>A(0)),M.addEventListener("click",()=>A(65)),_.addEventListener("input",()=>b(Number(_.value))),e("btn-brk-rel").addEventListener("click",()=>{u(),b(0)}),e("btn-stop").addEventListener("click",()=>{L(0),b(100)});let N=!1;const E=()=>{u(),N=!N,t.setControlInput({drainOpen:N}),e("btn-drain").textContent=N?"ドレン弁: 開 (C)":"ドレン弁: 閉 (C)",e("btn-drain").classList.toggle("warn-on",N)};e("btn-drain").addEventListener("click",E),e("btn-uncouple").addEventListener("click",()=>{u(),t.physics.requestUncouple()}),e("btn-couple").addEventListener("click",()=>{u(),t.physics.requestCouple()});const v=["normal","soft","off"],R={normal:"継目音: 標準",soft:"継目音: 控えめ",off:"継目音: OFF"};e("btn-joint").addEventListener("click",()=>{const I=t.audio.getJointSoundLevel(),V=v[(v.indexOf(I)+1)%v.length];t.audio.setJointSoundLevel(V),e("btn-joint").textContent=R[V],e("btn-joint").classList.toggle("warn-on",V!=="normal")});const P=e("btn-whistle"),O=I=>{const V=Math.max(0,Math.min(100,Math.round(I)));V>0&&u(),m.value=String(V),e("lbl-wh").textContent=`${V}%`,t.audio.setWhistleOpening(V/100),P.classList.toggle("pressed",V>0)};m.addEventListener("input",()=>O(Number(m.value))),P.addEventListener("contextmenu",I=>I.preventDefault()),P.addEventListener("pointerdown",I=>{try{P.setPointerCapture(I.pointerId)}catch{}O(100)});const B=()=>{P.classList.contains("pressed")&&O(0)};P.addEventListener("pointerup",B),P.addEventListener("pointercancel",B),P.addEventListener("lostpointercapture",B),P.addEventListener("pointerleave",B),e("btn-lock").addEventListener("click",()=>{u(),t.physics.requestToggleLock()}),e("btn-auto180").addEventListener("click",()=>{u(),t.physics.requestAutoTurn180()}),e("btn-turn-stop").addEventListener("click",()=>t.physics.cancelAutoTurn()),e("btn-auto-align").addEventListener("click",()=>{u(),t.physics.requestAutoAlign()});const z=(I,V)=>{const at=e(I);at.addEventListener("contextmenu",nt=>nt.preventDefault()),at.addEventListener("pointerdown",nt=>{try{at.setPointerCapture(nt.pointerId)}catch{}u(),t.setManualJog(V)});const k=()=>t.setManualJog(0);at.addEventListener("pointerup",k),at.addEventListener("pointercancel",k),at.addEventListener("lostpointercapture",k),at.addEventListener("pointerleave",k)};z("btn-jog-l",-1),z("btn-jog-r",1),e("btn-to11").addEventListener("click",()=>{u(),t.physics.toggleTurnout(11)}),e("btn-to16").addEventListener("click",()=>{u(),t.physics.toggleTurnout(16)});const U=e("btn-melody");U.addEventListener("click",()=>{u();const I=t.audio.toggleStandaloneMelody();U.textContent=I?"乙女の祈り 停止":"乙女の祈り 単体再生",U.classList.toggle("on",I)});let Y=!0,F=!0,K=!1;const Z=()=>{F=!F,t.setLights(F,K),e("btn-hl").classList.toggle("on",F)};e("btn-hm").addEventListener("click",()=>{Y=!Y,t.setHeadmarkVisible(Y),e("btn-hm").classList.toggle("on",Y)}),e("btn-hl").addEventListener("click",Z),e("btn-tl").addEventListener("click",()=>{K=!K,t.setLights(F,K),e("btn-tl").classList.toggle("warn-on",K)});const st=Array.from(s.querySelectorAll("[data-cam]")),dt=I=>{st.forEach(V=>V.classList.toggle("on",V.dataset.cam===I)),t.setCameraPreset(I)};st.forEach(I=>{I.addEventListener("click",()=>dt(I.dataset.cam))});let ft=!1;return e("btn-lean").addEventListener("click",()=>{ft=!ft,ft&&dt("cab"),t.setCabLeanOut(ft),e("btn-lean").textContent=ft?"窓から顔出し確認: ON":"窓から顔出し確認: OFF",e("btn-lean").classList.toggle("on",ft)}),s.querySelectorAll("[data-rst]").forEach(I=>{I.addEventListener("click",()=>{const V=I.dataset.rst;t.resetScenePreset(V),A(65),V==="mainline"?(L(35),b(0)):(L(0),b(40))})}),window.addEventListener("keydown",I=>{if(!(I.target instanceof HTMLInputElement&&I.target.type!=="range")){if(I.code==="Space"&&!I.repeat){I.preventDefault(),O(100);return}I.code==="KeyW"?(u(),L(Number(f.value)+5)):I.code==="KeyS"?L(Number(f.value)-5):I.code==="KeyA"?(u(),b(Number(_.value)-10)):I.code==="KeyD"?b(Number(_.value)+10):I.code==="KeyR"?A(Number(g.value)+5):I.code==="KeyF"?A(Number(g.value)-5):I.code==="KeyC"&&!I.repeat?E():I.code==="KeyH"&&!I.repeat?Z():I.code==="Digit1"?dt("orbit"):I.code==="Digit2"?dt("pit"):I.code==="Digit3"?dt("valve_gear"):I.code==="Digit4"&&dt("cab")}}),window.addEventListener("keyup",I=>{I.code==="Space"&&O(0)}),I=>{const V=I.cars50Loaded?"+50系GLB":"+50系PROXY";e("tm-mode").textContent=`モデル: ${I.assetMode==="GLB"?"実GLB":"PROXY"} ${V}`,e("tm-spd").textContent=`${I.speedKmh.toFixed(1)} km/h`,e("tm-dist").textContent=I.onBridge?`桁 ${I.uBridgeM>=0?"+":""}${I.uBridgeM.toFixed(2)} m`:`${I.distanceM.toFixed(2)} m`,e("tm-crank").textContent=`${I.crankDeg.toFixed(1)}°`,e("tm-bang").textContent=`${I.bridgeAngleDeg.toFixed(2)}°`,e("tm-msg").textContent=I.turnoutLockMessage?`${I.interlockMessage} ${I.turnoutLockMessage}`:I.interlockMessage;const at=e("tm-lock"),k=e("tm-led"),nt=e("btn-lock"),mt=e("lock-prog");I.lockActuating?(at.textContent="駆動中",at.className="t-val warn",k.className="led amber",nt.disabled=!0,nt.textContent=`ロック駆動中 ${(I.lockProgress*100).toFixed(0)}%`,mt.style.width=`${(I.lockProgress*100).toFixed(1)}%`):I.lockEngaged>=.999?(at.textContent="施錠中",at.className="t-val ok",k.className=I.entryBlocked?"led red":"led green",nt.disabled=!I.canUnlock,nt.textContent="ロック解除 (2.9秒)",mt.style.width="100%"):(at.textContent="解錠中",at.className="t-val warn",k.className="led amber",nt.disabled=!I.canLock,nt.textContent="ロック施錠 (2.9秒)",mt.style.width="0%"),e("btn-jog-l").disabled=!I.canRotate,e("btn-jog-r").disabled=!I.canRotate,e("btn-auto180").disabled=!I.canRotate,e("btn-auto-align").disabled=!I.canRotate,e("btn-turn-stop").disabled=!I.autoTurnActive,e("btn-uncouple").disabled=!I.coupledToCars50,e("btn-couple").disabled=!I.canCoupleNow;const Q=e("btn-to11");Q.disabled=!I.canToggle11,Q.textContent=I.turnout11==="main"?"#11 下館方: 本線":"#11 下館方: 1番線",Q.classList.toggle("warn-on",I.turnout11==="main");const bt=e("btn-to16");bt.disabled=!I.canToggle16,bt.textContent=I.turnout16==="main"?"#16 終端方: 本線":"#16 終端方: 1番線",bt.classList.toggle("warn-on",I.turnout16==="main");const j=e("lbl-turnout-status");j.textContent=I.turnoutLockMessage,j.style.color=I.turnoutLockMessage.includes("引き上げ完了")?"#7ee787":"#ffd080"}}const Vo=60,Wo=40,vu=Math.round(Vo*Wo),zy=new D(0,1,0),Si='"Yu Gothic UI", "Meiryo", "Segoe UI", sans-serif',Io='"JetBrains Mono", "Consolas", "Courier New", monospace';function pn(s){return Math.max(0,Math.min(1,s))}function Ri(s,t,e){const n=pn((e-s)/Math.max(1e-6,t-s));return n*n*(3-2*n)}function De(s,t,e){return s+(t-s)*e}function Hy(s,t,e,n=.105){const i=t.clone().sub(s),r=Math.max(.5,i.length());i.divideScalar(r);const o=new D().crossVectors(i,zy).normalize(),l=r*Math.tan(e*Math.PI/360)*(16/9);return t.clone().addScaledVector(o,l*n*2)}function ol(s,t,e,n,i,r,o=.3){if(s<=t||s>=r)return 0;const a=Math.min(e,t+.38);return s<a?o*Ri(t,a,s):s<e?o+.03*Ri(a,e,s):s<n?De(o+.03,1,Ri(e,n,s)):s<i?1:1*(1-Ri(i,r,s))}function Gy(s,t){const e=p=>s.querySelector(`#${p}`),n=e("btn-audio");n&&(n.textContent="音声: 稼働",n.classList.add("active"));const i=Math.round(pn(t.throttle)*100),r=e("sl-thr"),o=e("lbl-thr");r&&(r.value=String(i)),o&&(o.textContent=`${i}%`);const a=Math.round(pn(t.brake)*100),l=e("sl-brk"),c=e("lbl-brk");l&&(l.value=String(a)),c&&(c.textContent=`${a}%`);const h=Math.max(-80,Math.min(80,Math.round(t.reverser80))),u=e("sl-rev"),d=e("lbl-rev");u&&(u.value=String(h)),d&&(d.textContent=h>0?`前進 ${h}`:h<0?`後進 ${Math.abs(h)}`:"中立 0");const f=Math.round(pn(t.whistle)*100),g=e("sl-wh"),_=e("lbl-wh"),m=e("btn-whistle");g&&(g.value=String(f)),_&&(_.textContent=`${f}%`),m&&m.classList.toggle("pressed",f>0)}function Vy(s,t){const e=t.physics,n="rgba(17, 19, 21, 0.94)",i="#1b1f23",r="#343b42",o="#dce2e8",a="#8b96a3",l="#e69d24",c="#2fb86e",h="#d94338",u=(k,nt,mt,Q,bt,j=r)=>{s.fillStyle=bt,s.fillRect(k,nt,mt,Q),s.strokeStyle=j,s.lineWidth=1,s.strokeRect(k+.5,nt+.5,mt-1,Q-1)},d=(k,nt,mt,Q,bt,j="normal")=>{s.save(),j==="disabled"&&(s.globalAlpha=.4);const tt=j==="green"?"#1c2e24":j==="amber"?"#2f2414":j==="amberSolid"?l:i,S=j==="green"?c:j==="amber"||j==="amberSolid"?l:j==="danger"?"#7d302a":r,Et=j==="green"?c:j==="amber"?l:j==="amberSolid"?"#111315":j==="danger"?"#f08a82":o;u(k,nt,mt,Q,tt,S),s.fillStyle=Et,s.font=`600 11px ${Si}`,s.textAlign="center",s.textBaseline="middle",s.fillText(bt,k+mt*.5,nt+Q*.5+.5),s.restore()},f=(k,nt,mt,Q)=>{u(k,nt,mt,16,i,r);const bt=pn(Q),j=k+2+bt*(mt-14);u(j,nt+1,10,14,l,"#000000")};u(10,10,1900,46,n,r);let g=10;const _=k=>{s.strokeStyle=r,s.beginPath(),s.moveTo(k+.5,10),s.lineTo(k+.5,56),s.stroke()};s.textAlign="left",s.textBaseline="alphabetic",s.fillStyle=o,s.font=`700 13px ${Si}`,s.fillText("C12 66 ／ 茂木駅転車台",g+14,29),s.fillStyle=a,s.font=`10px ${Io}`,s.fillText(t.glbLoaded?"モデル: 実GLB +50系GLB":"モデル: PROXY",g+14,45),g+=206,_(g);const m=[{label:"速度",val:`${(Math.abs(e.velocityMs)*3.6).toFixed(1)} km/h`,w:112},{label:"位置 / 桁中央差",val:e.onBridge?`桁 ${e.uBridge>=0?"+":""}${e.uBridge.toFixed(2)} m`:`${e.locoPosY.toFixed(2)} m`,w:122},{label:"動輪角",val:`${((t.crankDeg%360+360)%360).toFixed(1)}°`,w:104},{label:"転車台角",val:`${e.bridgeAngleDeg.toFixed(2)}°`,w:108},{label:"ロック機構",val:e.lockActuating?"駆動中":e.lockEngaged>=.999?"施錠中":"解錠中",color:e.lockActuating||e.lockEngaged<.999?l:c,w:104}];for(const k of m)s.fillStyle=a,s.font=`9.5px ${Si}`,s.fillText(k.label,g+12,26),s.fillStyle=k.color||o,s.font=`600 14px ${Io}`,s.fillText(k.val,g+12,45),g+=k.w,_(g);const p=e.lockActuating||e.lockEngaged<.999?l:e.entryBlocked?h:c;s.save(),s.fillStyle=p,s.shadowColor=p,s.shadowBlur=6,s.fillRect(g+14,29,8,8),s.restore(),s.fillStyle=o,s.font=`600 11.5px ${Si}`;const y=e.turnoutLockMessage?`${e.interlockMessage}  ${e.turnoutLockMessage}`:e.interlockMessage;s.fillText(y,g+31,37);const x=94,M=[48,48,86],L=1910-x-M[0]-M[1]-M[2];_(L);let b=L;const A=["昼晴","夕景","夜間・構内灯"];for(let k=0;k<3;k++)s.fillStyle=k===0?"#1c2e24":i,s.fillRect(b+1,11,M[k]-1,44),s.fillStyle=k===0?c:a,s.font=`600 11px ${Si}`,s.textAlign="center",s.textBaseline="middle",s.fillText(A[k],b+M[k]*.5,33),b+=M[k],_(b);s.fillStyle=i,s.fillRect(b+1,11,x-2,44),s.fillStyle=c,s.font=`700 11px ${Si}`,s.textAlign="center",s.textBaseline="middle",s.fillText("音声: 稼働",b+x*.5,33);const N=1598,E=312,v=N+12,R=E-24;u(N,66,E,654,n,r);let P=78;const O=k=>{s.textAlign="left",s.textBaseline="alphabetic",s.fillStyle=l,s.font=`700 11px ${Si}`,s.fillText(k,v,P+10),P+=19},B=(k,nt)=>{s.textAlign="left",s.textBaseline="alphabetic",s.fillStyle=o,s.font=`11px ${Si}`,s.fillText(k,v,P+10),s.textAlign="right",s.font=`600 11px ${Io}`,s.fillText(nt,v+R,P+10),P+=14},z=()=>{P+=8,s.strokeStyle=r,s.beginPath(),s.moveTo(N+1,P+.5),s.lineTo(N+E-1,P+.5),s.stroke(),P+=10};O("【機関車運転】");const U=Math.round(t.reverser80);B("逆転機（R/F）",U>0?`前進 ${U}`:U<0?`後進 ${Math.abs(U)}`:"中立 0"),u(v,P,R,18,i,r);const Y=Math.abs(U)/80*(R*.5-2);U>0?(s.fillStyle="rgba(47, 184, 110, 0.48)",s.fillRect(v+R*.5,P+2,Y,14)):U<0&&(s.fillStyle="rgba(230, 157, 36, 0.48)",s.fillRect(v+R*.5-Y,P+2,Y,14)),s.fillStyle=a,s.fillRect(v+R*.5,P+1,1,16);const F=v+2+(U+80)/160*(R-14);u(F,P+2,10,14,l,"#000000"),P+=20,s.fillStyle=a,s.font=`9.5px ${Io}`,s.textBaseline="alphabetic",s.textAlign="left",s.fillText("後進 80",v,P+9),s.textAlign="center",s.fillText("中立 0",v+R*.5,P+9),s.textAlign="right",s.fillText("前進 80",v+R,P+9),P+=14;const K=Math.floor((R-10)/3);d(v,P,K,24,"後進 50",U<0?"green":"normal"),d(v+K+5,P,K,24,"中立 0",U===0?"green":"normal"),d(v+(K+5)*2,P,R-(K+5)*2,24,"前進 65",U>0?"green":"normal"),P+=31;const Z=Math.round(pn(t.throttle)*100);B("加減弁（W/S）",`${Z}%`),f(v,P,R,t.throttle),P+=23;const st=Math.round(pn(t.brake)*100);B("ブレーキ弁（A/D）",`${st}%`),f(v,P,R,t.brake),P+=20;const dt=Math.floor((R-5)/2);d(v,P,dt,24,"緩解（0%）"),d(v+dt+5,P,R-dt-5,24,"非常停止","danger"),P+=30,d(v,P,dt,24,t.drainOpen?"ドレン弁: 開 (C)":"ドレン弁: 閉 (C)",t.drainOpen?"amber":"normal"),d(v+dt+5,P,R-dt-5,24,"継目音: 標準"),P+=29,d(v,P,dt,24,"客車連結",e.canCoupleCars50?"green":"disabled"),d(v+dt+5,P,R-dt-5,24,"50系 解放",e.coupledToCars50?"amber":"disabled"),P+=31;const ft=Math.round(pn(t.whistle)*100);B("五室汽笛レバー開度",`${ft}%`),f(v,P,R,t.whistle),P+=20,d(v,P,R,27,"五室汽笛 吹鳴（押下 / Space）",ft>0?"amberSolid":"amber"),P+=28,z(),O("【茂木駅転車台・メロディ】");const I=e.lockActuating?`ロック駆動中 ${(e.lockProgress*100).toFixed(0)}%`:e.lockEngaged>=.999?"ロック解除 (2.9秒)":"ロック施錠 (2.9秒)";d(v,P,R,24,I,e.lockActuating?"amber":"normal"),P+=28,u(v,P,R,6,i,r);const V=e.lockActuating?e.lockProgress:e.lockEngaged>=.999?1:0;V>0&&(s.fillStyle=l,s.fillRect(v+1,P+1,Math.max(0,(R-2)*V),4)),P+=12,d(v,P,dt,24,"180° 自動転回",e.autoTurnActive?"green":e.canRotate?"normal":"disabled"),d(v+dt+5,P,R-dt-5,24,"■ 旋回停止",e.autoTurnActive?"danger":"disabled"),P+=29,d(v,P,dt,24,e.turnout11==="main"?"#11 下館方: 本線":"#11 下館方: 1番線",e.turnout11==="main"?"amber":"normal"),d(v+dt+5,P,R-dt-5,24,e.turnout16==="main"?"#16 終端方: 本線":"#16 終端方: 1番線",e.turnout16==="main"?"amber":"normal"),P+=29;const at=Math.abs(e.bridgeAngularVelDegS)>.05&&e.onBridge;d(v,P,R,24,at?"乙女の祈り 旋回連動吹鳴中":"乙女の祈り 単体再生",at?"green":"normal"),P+=25,z(),O("【装備・視点・位置（キー 1〜4）】"),d(v,P,K,24,"ヘッドマーク","green"),d(v+K+5,P,K,24,"前照灯 (H)","green"),d(v+(K+5)*2,P,R-(K+5)*2,24,"尾灯"),P+=29,d(v,P,dt,24,"1 自由外観","green"),d(v+dt+5,P,R-dt-5,24,"3 動輪・弁装置")}function In(s,t){const e=s.createBuffer(1,t.length,s.sampleRate);return e.getChannelData(0).set(t),e}function Mu(s,t,e,n,i,r,o=.65){const a=n-s,l=i-t,c=r-e,h=a*a+l*l+c*c;if(h>=o*o)return[n,i,r];const u=Math.sqrt(Math.max(1e-6,h)),d=o/u;return[s+a*d,t+l*d,e+c*d]}function Wy(s,t){if(!new URLSearchParams(window.location.search).get("promo"))return;s.setExternalStepMode(!0);const i=[];let r=-1,o=0,a=0,l=null;const c=new D;let h=null,u=null,d=null;const f=async(L=25e3)=>{const b=performance.now();for(;performance.now()-b<L;){if(s.isFullyLoaded())return!0;await new Promise(A=>setTimeout(A,80))}return s.isFullyLoaded()},g=async()=>{const L=await f();t.style.display="none",s.setExactRenderSize(1200,630),s.setTimeOfDay("day"),s.setHeadmarkVisible(!0),s.setLights(!0,!1),s.clearSteam();const b=s.physics;b.resetToPreset("on_bridge"),b.placeOnBridge(.15,-1),b.state.bridgeAngleDeg=24,b.state.consistPosY=58,b.state.carBogies=Ts(58,"track1"),b.state.steamChestPressure=.55,s.setControlInput({throttle:.25,reverser:65/80,brake:.5,drainOpen:!0});const A={pos:new D(-7.4,1.32,13.6),lookAt:new D(-.55,1.78,-5.8),fov:31};for(let E=0;E<105;E++)b.state.steamChestPressure=.48,s.updateSteamOnly(1/30);s.stepSimulation(1/60,A,!0);const N=s.getCanvas().toDataURL("image/png");return{glbReady:L,base64:N.split(",")[1]||""}},_=async()=>{const L=await f();return s.setExactRenderSize(1920,1080),h=document.createElement("canvas"),h.width=1920,h.height=1080,u=h.getContext("2d",{alpha:!1}),{glbReady:L}},m=L=>{r=L;const b=s.physics;if(s.setTimeOfDay("day"),s.setHeadmarkVisible(!0),s.setLights(!0,!1),s.clearSteam(),L===1){b.resetToPreset("mainline"),b.state.locoPosY=205,b.state.locoFrontBogie={trackId:"main",s:205+xt.LOCO_OUTER_AXLE_HALF_M},b.state.locoRearBogie={trackId:"main",s:205-xt.LOCO_OUTER_AXLE_HALF_M},b.state.velocityMs=5.8,b.state.steamChestPressure=.72,s.setControlInput({throttle:.58,reverser:65/80,brake:0,drainOpen:!0});for(let A=0;A<150;A++)s.stepSimulation(1/60);a=s.getLastWheelAngleRad()}else if(L===2){b.resetToPreset("on_bridge"),b.placeOnBridge(0,-1),b.state.consistPosY=66,b.state.carBogies=Ts(66,"track1"),s.setControlInput({throttle:0,reverser:65/80,brake:.5,drainOpen:!1});for(let A=0;A<90;A++)s.updateSteamOnly(1/30);b.requestToggleLock(),b.state.lockProgress=.68,b.state.lockEngaged=.32,a=s.getLastWheelAngleRad()}else if(L===3){b.resetToPreset("approach"),b.state.turnout11="track1",b.state.turnout16="track1",b.state.trackDir=1,b.state.consistPosY=98,b.state.carBogies=Ts(98,"track1"),b.state.locoPosY=135.45,b.state.locoFrontBogie={trackId:"track1",s:135.45+xt.LOCO_OUTER_AXLE_HALF_M},b.state.locoRearBogie={trackId:"track1",s:135.45-xt.LOCO_OUTER_AXLE_HALF_M},b.state.velocityMs=-.82,b.state.steamChestPressure=.25,s.setControlInput({throttle:.14,reverser:-50/80,brake:0,drainOpen:!1});for(let A=0;A<45;A++)s.updateSteamOnly(1/30);a=s.getLastWheelAngleRad()}else if(L===35){b.resetToPreset("approach"),b.state.turnout11="main",b.state.turnout16="track1",b.state.trackDir=1,b.state.coupledToCars50=!0,b.state.consistEndSide=1;const A=152,N=A-(xt.CARS50_HALF_LEN_M+xt.LOCO_HALF_LEN_M);b.state.locoPosY=A,b.state.locoFrontBogie={trackId:"main",s:A+xt.LOCO_OUTER_AXLE_HALF_M},b.state.locoRearBogie={trackId:"main",s:A-xt.LOCO_OUTER_AXLE_HALF_M},b.state.consistPosY=N,b.state.carBogies=Ts(N,"main"),b.state.activeBranch="main",b.state.velocityMs=-4.2,b.state.steamChestPressure=.35,s.setControlInput({throttle:.22,reverser:-50/80,brake:0,drainOpen:!1});for(let E=0;E<45;E++)s.updateSteamOnly(1/30);a=s.getLastWheelAngleRad()}else if(L===4){b.resetToPreset("approach"),b.state.turnout11="main",b.state.turnout16="track1",b.state.trackDir=1,b.state.coupledToCars50=!0,b.state.consistEndSide=1;const A=122,N=A-(xt.CARS50_HALF_LEN_M+xt.LOCO_HALF_LEN_M);b.state.locoPosY=A,b.state.locoFrontBogie={trackId:"main",s:A+xt.LOCO_OUTER_AXLE_HALF_M},b.state.locoRearBogie={trackId:"main",s:A-xt.LOCO_OUTER_AXLE_HALF_M},b.state.consistPosY=N,b.state.carBogies=Ts(N,"main"),b.state.activeBranch="main",b.state.velocityMs=5.4,b.state.steamChestPressure=.88,s.setControlInput({throttle:.84,reverser:70/80,brake:0,drainOpen:!0});for(let v=0;v<90;v++)s.stepSimulation(1/60);const E=br(b.state);c.set(E.x,1.75,E.z),a=s.getLastWheelAngleRad()}},p=()=>{const L=1/Vo,b=o*L,A=b<9?1:b<20.5?2:b<24.5?3:b<29.5?35:4,N=A!==r;N&&m(A);const E=s.physics;let v=0,R=0,P=65,O=!1,B=0;if(A===1)v=.58,R=0,P=65,O=b<2.35,B=ol(b,.85,1.85,3.25,5.55,6.05,.3);else if(A===2)v=0,R=.5,P=65,O=!1,B=0,E.state.canRotate&&!E.state.autoTurnActive&&E.state.bridgeAngleDeg<5&&E.requestAutoTurn180();else if(A===3)P=-50,O=!1,E.state.coupledToCars50?(v=0,R=.65):(v=.12,R=0),B=ol(b,23.15,23.35,23.55,23.85,24.15,.34)*.72;else if(A===35){const mt=(b-24.5)/5;P=-50,v=mt<.72?.2:0,R=mt<.72?0:.35,O=!1,B=0}else P=70,v=.84,R=0,O=b<32.1,B=ol(b,30.85,31.75,33.15,34.85,35.4,.32);s.setControlInput({throttle:v,brake:R,reverser:P/80,drainOpen:O}),Gy(t,{throttle:v,brake:R,reverser80:P,whistle:B});const z=br(E.state),U=new D(z.x,z.y,z.z),Y=new D,F=new D;let K=32;if(A===1){const mt=pn(b/9),Q=Ri(0,1,mt);K=33;const bt=U.z-E.state.velocityMs*L;Y.set(U.x+De(4.45,5.15,Q),De(.84,1.18,Q),bt+De(1.55,-2.35,Q)),F.set(U.x+.65,De(1.02,1.38,Q),bt+De(-.55,-1.85,Q))}else if(A===2){const mt=pn((b-9)/11.5),Q=Ri(0,1,mt);K=31.5,Y.set(De(-6.8,-10.6,Q),De(1.08,1.54,Q),De(13.6,8.6,Q)),F.set(De(-.2,.15,Q),De(1.68,1.86,Q),De(-1.2,-.4,Q))}else if(A===3){const mt=pn((b-20.5)/4),Q=Ri(0,1,mt);K=31,Y.set(De(-4.9,-4.3,Q),De(1.16,1.08,Q),De(-139.2,-137,Q)),F.set(0,1.54,-129.2)}else if(A===35){const mt=pn((b-24.5)/5),Q=Ri(0,1,mt);K=30.5,Y.set(-4.75,De(1.26,1.38,Q),De(-66,-62,Q)),F.set(-9,1.82,De(-108,-96,Q))}else{K=31.5,Y.set(-4.75,1.06,-176);const mt=U.z-E.state.velocityMs*L,Q=pn((-156-mt)/42),bt=Q*Q*(3-2*Q)*30,j=new D(-9,De(1.78,1.95,Q),mt+bt);c.lerp(j,.22),F.copy(c)}const Z=Hy(Y,F,K,.105),st=s.stepSimulation(L,{pos:Y,lookAt:Z,fov:K},!0),dt=[...st.events];N&&A===2&&dt.push({type:"lock_motor_start",direction:"unlock"});const ft=br(st),I=s.getLastWheelAngleRad();let V=Math.abs(I-a);V>Math.PI&&(V=Math.abs(st.velocityMs)*L/.7);const at=N?Math.abs(st.velocityMs)/.7:Math.min(40,V/L);a=I;const k=s.getCameraForward(),nt=Math.abs(st.bridgeAngularVelDegS)>.05&&st.onBridge;return d={physics:st,crankDeg:I*180/Math.PI,glbLoaded:s.isFullyLoaded(),throttle:v,brake:R,reverser80:P,whistle:B,drainOpen:O},i.push({t:b,cutIdx:A,whistle:B,wheelAngleRad:I,omega:at,speedMs:st.velocityMs,throttle:v,steamChestPressure:st.steamChestPressure,drainOpen:O,isRotating:nt,camPos:[Y.x,Y.y,Y.z],camFwd:[k.x,k.y,k.z],locoPos:[ft.x,ft.y,ft.z],locoYaw:ft.yawRad,events:dt}),o++,{done:o>=vu,frame:o,t:b,cut:A}},y=()=>(p(),(!h||!u)&&(h=document.createElement("canvas"),h.width=1920,h.height=1080,u=h.getContext("2d",{alpha:!1})),u.drawImage(s.getCanvas(),0,0,1920,1080),d&&Vy(u,d),h.toDataURL("image/jpeg",.93).split(",")[1]||""),x=async()=>{const b=Math.round(Wo*48e3),A=new OfflineAudioContext(2,b,48e3),N=A.createBiquadFilter();N.type="highpass",N.frequency.value=35,N.Q.value=.707;const E=A.createDynamicsCompressor();E.threshold.value=-6,E.knee.value=10,E.ratio.value=6,E.attack.value=.004,E.release.value=.14;const v=A.createGain();v.gain.value=.92,N.connect(E),E.connect(v),v.connect(A.destination);const R=(q,ut,ot,Ut)=>{const It=A.createPanner();return It.panningModel="equalpower",It.distanceModel="inverse",It.refDistance=Ut,It.maxDistance=220,It.rolloffFactor=.72,It.positionX.value=q,It.positionY.value=ut,It.positionZ.value=ot,It.connect(N),It},P=R(0,2.4,-20,10),O=R(0,3.35,-19,12),B=R(0,0,-6,14),z=[-1.955,4.445,6.925],U=Ld(19960322),Y=In(A,Pd(48e3,U,2.9)),F=In(A,Qo(48e3,U,!1)),K=In(A,Qo(48e3,U,!0)),Z=In(A,ta(48e3,U,!1)),st=In(A,ta(48e3,U,!0)),dt=[1,.9,.95,.87],ft=[];for(let q=0;q<8;q++)ft.push(In(A,Dd(48e3,U,.45,dt[q%4],.55)));const I=[];for(let q=0;q<4;q++)I.push(In(A,Id(48e3,U)));const V=A.createGain();V.gain.value=.95,V.connect(B);const at=A.createGain();at.gain.value=1,at.connect(P);const k=A.createGain();k.gain.value=1,k.connect(P);const nt=A.createBufferSource();nt.buffer=In(A,Nd(48e3,U)),nt.loop=!0;const mt=A.createGain();mt.gain.value=0,nt.connect(mt),mt.connect(P),nt.start(0);const Q=A.createBufferSource();Q.buffer=In(A,ea(48e3,U)),Q.loop=!0;const bt=A.createGain();bt.gain.value=0,Q.connect(bt),bt.connect(P),Q.start(0);const j=A.createBufferSource();j.buffer=In(A,ea(48e3,U)),j.loop=!0;const tt=A.createBiquadFilter();tt.type="bandpass",tt.frequency.value=125,tt.Q.value=.75;const S=A.createGain();S.gain.value=0,j.connect(tt),tt.connect(S),S.connect(B),j.start(0);const Et=A.createGain();Et.gain.value=Fn.WHISTLE_PEAK,Et.connect(O);let pt=null;const Tt=A.resume.bind(A);A.resume=()=>Promise.resolve();try{const q=new Td(A,{workletUrl:"./audio/c1266-whistle-worklet.js?v=2",config:bd});await q.init(),q.connectDryTo(Et),q.setLever(0),pt=q}catch(q){console.warn("[PromoAudio] Whistle offline init warning:",q)}finally{A.resume=Tt}let ct=null,At=null,_t=null;try{const q=URL.createObjectURL(new Blob([Cd],{type:"application/javascript"}));await A.audioWorklet.addModule(q),ct=new AudioWorkletNode(A,Pc,{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]}),ct.connect(at),At=ct.parameters.get("omega")??null,_t=ct.parameters.get("intensity")??null}catch{ct=null}const C=(q,ut,ot,Ut,It=0)=>{if(!(Ut>0)||ot>=Wo)return null;const Jt=A.createBufferSource();Jt.buffer=q;const jt=A.createGain();return jt.gain.value=Ut,Jt.connect(jt),jt.connect(ut),Jt.start(Math.max(0,ot),It),Jt};let T=-1,W=0,et=0,ht=0,it=null;const Dt=new Set;let yt=0,St=!1,Gt=-1;const lt=[];let vt=-1;for(let q=0;q<i.length;q++){const ut=i[q],ot=ut.t;if(ut.isRotating!==St?Gt<0?Gt=ot:ot-Gt>=.12&&(St=ut.isRotating,Gt=-1,St&&vt<0?vt=Math.round(ot*48e3):!St&&vt>=0&&(lt.push({startSample:vt,endSample:Math.round(ot*48e3)}),vt=-1)):Gt=-1,vt>=0&&ut.cutIdx!==2&&(lt.push({startSample:vt,endSample:Math.round(ot*48e3)}),vt=-1,St=!1),q%2===0){const[It,Jt,jt]=ut.camPos,[ue,Ce,Pn]=ut.camFwd,Qe=A.listener;Qe.positionX?.setValueAtTime(It,ot),Qe.positionY?.setValueAtTime(Jt,ot),Qe.positionZ?.setValueAtTime(jt,ot),Qe.forwardX?.setValueAtTime(ue,ot),Qe.forwardY?.setValueAtTime(Ce,ot),Qe.forwardZ?.setValueAtTime(Pn,ot);const[ln,gn,Xn]=ut.locoPos,[Tn,_n,qn]=Mu(It,Jt,jt,ln,gn+2.4,Xn,.55);P.positionX.setValueAtTime(Tn,ot),P.positionY.setValueAtTime(_n,ot),P.positionZ.setValueAtTime(qn,ot);const[Yn,jn,es]=Mu(It,Jt,jt,ln-Math.sin(ut.locoYaw)*.9,gn+3.35,Xn-Math.cos(ut.locoYaw)*.9,.65);O.positionX.setValueAtTime(Yn,ot),O.positionY.setValueAtTime(jn,ot),O.positionZ.setValueAtTime(es,ot);const ns=Math.abs(ut.speedMs),di=ut.drainOpen&&ut.steamChestPressure>.03?Fn.DRAIN_PEAK*(.35+.65*ut.steamChestPressure):0;mt.gain.setTargetAtTime(di,ot,.03);const Ks=Math.pow(Math.min(1,ns/2.2),1.1)*.09;bt.gain.setTargetAtTime(Ks,ot,.03),S.gain.setTargetAtTime(St?.24:0,ot,.05)}const Ut=Od(ut.throttle,ut.steamChestPressure,ut.speedMs);if(ct&&At&&_t){const It=Math.abs(ut.speedMs)<.04?0:ut.omega;At.setTargetAtTime(It,ot,.025),_t.setTargetAtTime(Ut,ot,.03)}else{const It=Math.floor(Math.abs(ut.wheelAngleRad)/(Math.PI*.5));It!==ht&&(ht=It,Ut>.002&&C(ft[et++%ft.length],at,ot,Ut))}if(pt&&(Math.abs(ut.whistle-yt)>.0025||yt>0&&ut.whistle===0)){yt=ut.whistle;const It=Math.max(1,Math.min(Math.floor(b/128)-2,Math.round(ot*48e3/128)));if(!Dt.has(It)){Dt.add(It);const Jt=ut.whistle,jt=It*128/48e3,ue=pt;A.suspend(jt).then(()=>{ue.setLever(Jt),A.resume()})}}for(const It of ut.events)if(It.type==="lock_motor_start"){const Jt=ut.cutIdx===2&&Math.abs(ot-9)<.05;Jt||C(F,V,ot,.36),it=C(Y,V,ot+(Jt?0:.025),.88,Jt?1.92:0)}else if(It.type==="lock_motor_stop"){try{it?.stop(ot)}catch{}const Jt=It.direction==="lock";C(Jt?st:Z,V,ot,Jt?.52:.44),C(K,V,ot+.048,.42)}else if(It.type==="rail_joint"){if(T<0||ot-T>=.12){T=ot;const Jt=Ud("normal",It.intensity)*(It.isBridgeGap?1:.78);C(I[W++%I.length],k,ot,Jt)}}else It.type==="couple"&&(C(I[W++%I.length],k,ot,.095),C(st,k,ot+.012,.38))}vt>=0&&lt.push({startSample:vt,endSample:b});const Ht=await A.startRendering(),Ft=new Float32Array(Ht.getChannelData(0)),Pt=new Float32Array(Ht.getChannelData(1));if(lt.length>0){const q=wd(48e3),ut=q.introL.length,ot=q.fullL.length;for(const Ut of lt){const It=Ut.endSample-Ut.startSample;if(It<=0)continue;const Jt=Math.min(Math.round(.015*48e3),Math.floor(It/4)),jt=Math.min(Math.round(.055*48e3),Math.floor(It/4));for(let ue=0;ue<It;ue++){const Ce=Ut.startSample+ue;if(Ce<0||Ce>=b)continue;let Pn=0,Qe=0;if(ue<ut)Pn=q.introL[ue],Qe=q.introR[ue];else{const _n=(ue-ut)%ot;Pn=q.fullL[_n],Qe=q.fullR[_n]}const ln=Math.min(i.length-1,Math.floor(Ce/48e3*Vo)),gn=i[ln].camPos,Xn=Math.hypot(gn[0]-z[0],gn[1]-z[1],gn[2]-z[2]);let Tn=Rd(Xn)*.72;ue<Jt&&(Tn*=ue/Math.max(1,Jt)),ue>It-jt&&(Tn*=(It-ue)/Math.max(1,jt)),Ft[Ce]+=Pn*Tn,Pt[Ce]+=Qe*Tn}}}for(const q of[9,20.5,24.5,29.5]){const ut=Math.round(q*48e3),ot=Math.round(.022*48e3);for(let Ut=-ot;Ut<=ot;Ut++){const It=ut+Ut;if(It>=0&&It<b){const Jt=.25+.75*(Math.abs(Ut)/ot);Ft[It]*=Jt,Pt[It]*=Jt}}}const ne=Math.round(.02*48e3);for(let q=0;q<ne;q++){const ut=q/ne;Ft[q]*=ut,Pt[q]*=ut}const Zt=Math.round(.65*48e3);for(let q=0;q<Zt;q++){const ut=b-1-q,ot=q/Zt;Ft[ut]*=ot,Pt[ut]*=ot}let le=0,H=0;for(let q=0;q<b;q++){let ut=Ft[q],ot=Pt[q];Math.abs(ut)>.88&&(ut=.94*Math.tanh(ut/.94)),Math.abs(ot)>.88&&(ot=.94*Math.tanh(ot/.94)),Ft[q]=ut,Pt[q]=ot;const Ut=Math.max(Math.abs(ut),Math.abs(ot));Ut>le&&(le=Ut),H+=.5*(ut*ut+ot*ot)}const wt=Math.sqrt(H/b),rt=Sr(48e3,[Ft],[Pt]);return l=new Uint8Array(rt),{bytes:l.byteLength,peak:le,rms:wt}},M=(L,b)=>{if(!l)return"";const A=l.subarray(L,Math.min(l.length,L+b));let N="";const E=32768;for(let v=0;v<A.length;v+=E)N+=String.fromCharCode(...A.subarray(v,v+E));return btoa(N)};window.__promo={waitForGlbAssets:f,captureOgpPngBase64:g,initPvCapture:_,stepPromoFrame:p,stepAndCaptureJpegBase64:y,renderOfflineAudioWav:x,getWavChunkBase64:M,totalFrames:vu,fps:Vo,durationS:Wo}}const Xy=document.getElementById("canvas-root"),zd=document.getElementById("hud-root");let Hd=null;const Gd=new By(Xy,s=>{Hd?.(s)});Hd=ky(zd,Gd);Wy(Gd,zd);
