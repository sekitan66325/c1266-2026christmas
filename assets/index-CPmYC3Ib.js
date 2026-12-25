(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sc="174",As={ROTATE:0,DOLLY:1,PAN:2},bs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hd=0,Lc=1,Gd=2,_u=1,Vd=2,ti=3,li=0,Xe=1,Ke=2,Ei=0,ws=1,Pc=2,Dc=3,Ic=4,Wd=5,zi=100,Xd=101,Yd=102,qd=103,jd=104,Kd=200,Zd=201,Jd=202,$d=203,rl=204,ol=205,Qd=206,tf=207,ef=208,nf=209,sf=210,rf=211,of=212,af=213,lf=214,al=0,ll=1,cl=2,Is=3,hl=4,ul=5,dl=6,fl=7,vu=0,cf=1,hf=2,Ai=0,uf=1,df=2,ff=3,Mu=4,pf=5,mf=6,gf=7,Nc="attached",_f="detached",xu=300,Ns=301,Us=302,pl=303,ml=304,ta=306,Vi=1e3,Si=1001,Ho=1002,rn=1003,yu=1004,ur=1005,gn=1006,Lo=1007,si=1008,ci=1009,Su=1010,bu=1011,Sr=1012,rc=1013,Wi=1014,Pn=1015,Dr=1016,oc=1017,ac=1018,Os=1020,Tu=35902,Eu=1021,Au=1022,Sn=1023,wu=1024,Ru=1025,Rs=1026,Fs=1027,lc=1028,cc=1029,Cu=1030,hc=1031,uc=1033,Po=33776,Do=33777,Io=33778,No=33779,gl=35840,_l=35841,vl=35842,Ml=35843,xl=36196,yl=37492,Sl=37496,bl=37808,Tl=37809,El=37810,Al=37811,wl=37812,Rl=37813,Cl=37814,Ll=37815,Pl=37816,Dl=37817,Il=37818,Nl=37819,Ul=37820,Ol=37821,Uo=36492,Fl=36494,Bl=36495,Lu=36283,kl=36284,zl=36285,Hl=36286,br=2300,Tr=2301,ha=2302,Uc=2400,Oc=2401,Fc=2402,vf=2500,Mf=0,Pu=1,Gl=2,xf=3200,yf=3201,Du=0,Sf=1,xi="",be="srgb",Je="srgb-linear",Go="linear",_e="srgb",es=7680,Bc=519,bf=512,Tf=513,Ef=514,Iu=515,Af=516,wf=517,Rf=518,Cf=519,Vl=35044,kc="300 es",ri=2e3,Vo=2001;class Ji{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zc=1234567;const fr=Math.PI/180,Bs=180/Math.PI;function bn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[s&255]+qe[s>>8&255]+qe[s>>16&255]+qe[s>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function ne(s,t,e){return Math.max(t,Math.min(e,s))}function dc(s,t){return(s%t+t)%t}function Lf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Pf(s,t,e){return s!==t?(e-s)/(t-s):0}function pr(s,t,e){return(1-e)*s+e*t}function Df(s,t,e,n){return pr(s,t,1-Math.exp(-e*n))}function If(s,t=1){return t-Math.abs(dc(s,t*2)-t)}function Nf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Uf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Of(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Ff(s,t){return s+Math.random()*(t-s)}function Bf(s){return s*(.5-Math.random())}function kf(s){s!==void 0&&(zc=s);let t=zc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zf(s){return s*fr}function Hf(s){return s*Bs}function Gf(s){return(s&s-1)===0&&s!==0}function Vf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Wf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Xf(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ln(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function pe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Nu={DEG2RAD:fr,RAD2DEG:Bs,generateUUID:bn,clamp:ne,euclideanModulo:dc,mapLinear:Lf,inverseLerp:Pf,lerp:pr,damp:Df,pingpong:If,smoothstep:Nf,smootherstep:Uf,randInt:Of,randFloat:Ff,randFloatSpread:Bf,seededRandom:kf,degToRad:zf,radToDeg:Hf,isPowerOfTwo:Gf,ceilPowerOfTwo:Vf,floorPowerOfTwo:Wf,setQuaternionFromProperEuler:Xf,normalize:pe,denormalize:Ln};class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(t,e,n,i,r,o,a,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],y=i[1],x=i[4],M=i[7],L=i[2],b=i[5],A=i[8];return r[0]=o*_+a*y+l*L,r[3]=o*m+a*x+l*b,r[6]=o*p+a*M+l*A,r[1]=c*_+h*y+u*L,r[4]=c*m+h*x+u*b,r[7]=c*p+h*M+u*A,r[2]=d*_+f*y+g*L,r[5]=d*m+f*x+g*b,r[8]=d*p+f*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ua.makeScale(t,e)),this}rotate(t){return this.premultiply(ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ua=new ee;function Uu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Er(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Yf(){const s=Er("canvas");return s.style.display="block",s}const Hc={};function Bi(s){s in Hc||(Hc[s]=!0,console.warn(s))}function qf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function jf(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kf(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Gc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zf(){const s={enabled:!0,workingColorSpace:Je,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(i.r=Cs(i.r),i.g=Cs(i.g),i.b=Cs(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xi?Go:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Je]:{primaries:t,whitePoint:n,transfer:Go,toXYZ:Gc,fromXYZ:Vc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Gc,fromXYZ:Vc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:be}}}),s}const ae=Zf();function ai(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ns;class Jf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ns===void 0&&(ns=Er("canvas")),ns.width=t.width,ns.height=t.height;const n=ns.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ns}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Er("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $f=0;class fc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=bn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(da(i[o].image)):r.push(da(i[o]))}else r=da(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function da(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Jf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qf=0;class Ue extends Ji{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=Si,i=Si,r=gn,o=si,a=Sn,l=ci,c=Ue.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=bn(),this.name="",this.source=new fc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vi:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vi:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=xu;Ue.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,i=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(f+1)/2,L=(p+1)/2,b=(h+d)/4,A=(u+_)/4,N=(g+m)/4;return x>M&&x>L?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=b/n,r=A/n):M>L?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=N/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=A/r,i=N/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tp extends Ji{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ue(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new fc(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xi extends tp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ou extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ep extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const L=Math.sqrt(x),b=Math.atan2(L,p*y);m=Math.sin(m*b)/L,a=Math.sin(a*b)/L}const M=a*y;if(l=l*m+d*M,c=c*m+f*M,h=h*m+g*M,u=u*m+_*M,m===1-a){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fa.copy(this).projectOnVector(t),this.sub(fa)}reflect(t){return this.sub(fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fa=new I,Wc=new Tn;class Ze{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($s),Vr.subVectors(this.max,$s),is.subVectors(t.a,$s),ss.subVectors(t.b,$s),rs.subVectors(t.c,$s),ui.subVectors(ss,is),di.subVectors(rs,ss),Li.subVectors(is,rs);let e=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Li.z,Li.y,ui.z,0,-ui.x,di.z,0,-di.x,Li.z,0,-Li.x,-ui.y,ui.x,0,-di.y,di.x,0,-Li.y,Li.x,0];return!pa(e,is,ss,rs,Vr)||(e=[1,0,0,0,1,0,0,0,1],!pa(e,is,ss,rs,Vr))?!1:(Wr.crossVectors(ui,di),e=[Wr.x,Wr.y,Wr.z],pa(e,is,ss,rs,Vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const jn=[new I,new I,new I,new I,new I,new I,new I,new I],wn=new I,Gr=new Ze,is=new I,ss=new I,rs=new I,ui=new I,di=new I,Li=new I,$s=new I,Vr=new I,Wr=new I,Pi=new I;function pa(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Pi.fromArray(s,r);const a=i.x*Math.abs(Pi.x)+i.y*Math.abs(Pi.y)+i.z*Math.abs(Pi.z),l=t.dot(Pi),c=e.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const np=new Ze,Qs=new I,ma=new I;class Wn{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):np.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);const e=Qs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Qs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ma.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(ma)),this.expandByPoint(Qs.copy(t.center).sub(ma))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Kn=new I,ga=new I,Xr=new I,fi=new I,_a=new I,Yr=new I,va=new I;class Ir{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ga.copy(t).add(e).multiplyScalar(.5),Xr.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(ga);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Xr),a=fi.dot(this.direction),l=-fi.dot(Xr),c=fi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ga).addScaledVector(Xr,d),f}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);const n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,i,r){_a.subVectors(e,t),Yr.subVectors(n,t),va.crossVectors(_a,Yr);let o=this.direction.dot(va),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fi.subVectors(this.origin,t);const l=a*this.direction.dot(Yr.crossVectors(fi,Yr));if(l<0)return null;const c=a*this.direction.dot(_a.cross(fi));if(c<0||l+c>o)return null;const h=-a*fi.dot(va);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yt{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,g,_,m){Yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,g,_,m)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),o=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ip,t,sp)}lookAt(t,e,n){const i=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),pi.crossVectors(n,dn),pi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),pi.crossVectors(n,dn)),pi.normalize(),qr.crossVectors(dn,pi),i[0]=pi.x,i[4]=qr.x,i[8]=dn.x,i[1]=pi.y,i[5]=qr.y,i[9]=dn.y,i[2]=pi.z,i[6]=qr.z,i[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],x=n[7],M=n[11],L=n[15],b=i[0],A=i[4],N=i[8],E=i[12],v=i[1],w=i[5],D=i[9],U=i[13],O=i[2],B=i[6],S=i[10],j=i[14],k=i[3],K=i[7],F=i[11],W=i[15];return r[0]=o*b+a*v+l*O+c*k,r[4]=o*A+a*w+l*B+c*K,r[8]=o*N+a*D+l*S+c*F,r[12]=o*E+a*U+l*j+c*W,r[1]=h*b+u*v+d*O+f*k,r[5]=h*A+u*w+d*B+f*K,r[9]=h*N+u*D+d*S+f*F,r[13]=h*E+u*U+d*j+f*W,r[2]=g*b+_*v+m*O+p*k,r[6]=g*A+_*w+m*B+p*K,r[10]=g*N+_*D+m*S+p*F,r[14]=g*E+_*U+m*j+p*W,r[3]=y*b+x*v+M*O+L*k,r[7]=y*A+x*w+M*B+L*K,r[11]=y*N+x*D+M*S+L*F,r[15]=y*E+x*U+M*j+L*W,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+_*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,x=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,M=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,L=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,b=e*y+n*x+i*M+r*L;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return t[0]=y*A,t[1]=(_*d*r-u*m*r-_*i*f+n*m*f+u*i*p-n*d*p)*A,t[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*p+n*l*p)*A,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*A,t[4]=x*A,t[5]=(h*m*r-g*d*r+g*i*f-e*m*f-h*i*p+e*d*p)*A,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*p-e*l*p)*A,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*f+e*l*f)*A,t[8]=M*A,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*A,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*A,t[12]=L*A,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*A,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*m-e*a*m)*A,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,y=l*c,x=l*h,M=l*u,L=n.x,b=n.y,A=n.z;return i[0]=(1-(_+p))*L,i[1]=(f+M)*L,i[2]=(g-x)*L,i[3]=0,i[4]=(f-M)*b,i[5]=(1-(d+p))*b,i[6]=(m+y)*b,i[7]=0,i[8]=(g+x)*A,i[9]=(m-y)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=os.set(i[0],i[1],i[2]).length();const o=os.set(i[4],i[5],i[6]).length(),a=os.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Rn.copy(this);const c=1/r,h=1/o,u=1/a;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,e.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ri){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(a===ri)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Vo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ri){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*c,f=(n+i)*h;let g,_;if(a===ri)g=(o+r)*u,_=-2*u;else if(a===Vo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const os=new I,Rn=new Yt,ip=new I(0,0,0),sp=new I(1,1,1),pi=new I,qr=new I,dn=new I,Xc=new Yt,Yc=new Tn;class Hn{constructor(t=0,e=0,n=0,i=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class Fu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let rp=0;const qc=new I,as=new Tn,Zn=new Yt,jr=new I,tr=new I,op=new I,ap=new Tn,jc=new I(1,0,0),Kc=new I(0,1,0),Zc=new I(0,0,1),Jc={type:"added"},lp={type:"removed"},ls={type:"childadded",child:null},Ma={type:"childremoved",child:null};class Me extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new I,e=new Hn,n=new Tn,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Yt},normalMatrix:{value:new ee}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(jc,t)}rotateY(t){return this.rotateOnAxis(Kc,t)}rotateZ(t){return this.rotateOnAxis(Zc,t)}translateOnAxis(t,e){return qc.copy(t).applyQuaternion(this.quaternion),this.position.add(qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jc,t)}translateY(t){return this.translateOnAxis(Kc,t)}translateZ(t){return this.translateOnAxis(Zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jr.copy(t):jr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(tr,jr,this.up):Zn.lookAt(jr,tr,this.up),this.quaternion.setFromRotationMatrix(Zn),i&&(Zn.extractRotation(i.matrixWorld),as.setFromRotationMatrix(Zn),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jc),ls.child=t,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lp),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jc),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Me.DEFAULT_UP=new I(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new I,Jn=new I,xa=new I,$n=new I,cs=new I,hs=new I,$c=new I,ya=new I,Sa=new I,ba=new I,Ta=new de,Ea=new de,Aa=new de;class yn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Cn.subVectors(t,e),i.cross(Cn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Cn.subVectors(i,e),Jn.subVectors(n,e),xa.subVectors(t,e);const o=Cn.dot(Cn),a=Cn.dot(Jn),l=Cn.dot(xa),c=Jn.dot(Jn),h=Jn.dot(xa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(o,$n.y),l.addScaledVector(a,$n.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Ta.setScalar(0),Ea.setScalar(0),Aa.setScalar(0),Ta.fromBufferAttribute(t,e),Ea.fromBufferAttribute(t,n),Aa.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ta,r.x),o.addScaledVector(Ea,r.y),o.addScaledVector(Aa,r.z),o}static isFrontFacing(t,e,n,i){return Cn.subVectors(n,e),Jn.subVectors(t,e),Cn.cross(Jn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Cn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return yn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;cs.subVectors(i,n),hs.subVectors(r,n),ya.subVectors(t,n);const l=cs.dot(ya),c=hs.dot(ya);if(l<=0&&c<=0)return e.copy(n);Sa.subVectors(t,i);const h=cs.dot(Sa),u=hs.dot(Sa);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(cs,o);ba.subVectors(t,r);const f=cs.dot(ba),g=hs.dot(ba);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(hs,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return $c.subVectors(r,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector($c,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(cs,o).addScaledVector(hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function wa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=dc(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=wa(o,r,t+1/3),this.g=wa(o,r,t),this.b=wa(o,r,t-1/3)}return ae.toWorkingColorSpace(this,i),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){const n=Bu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return ae.fromWorkingColorSpace(je.copy(this),t),Math.round(ne(je.r*255,0,255))*65536+Math.round(ne(je.g*255,0,255))*256+Math.round(ne(je.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(je.copy(this),e);const n=je.r,i=je.g,r=je.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=be){ae.fromWorkingColorSpace(je.copy(this),t);const e=je.r,n=je.g,i=je.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Kr);const n=pr(mi.h,Kr.h,e),i=pr(mi.s,Kr.s,e),r=pr(mi.l,Kr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const je=new kt;kt.NAMES=Bu;let cp=0;class Dn extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=bn(),this.name="",this.type="Material",this.blending=ws,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=ol,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rl&&(n.blendSrc=this.blendSrc),this.blendDst!==ol&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Gi extends Dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new I,Zr=new mt;let hp=0;class Ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vl,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zr.fromBufferAttribute(this,e),Zr.applyMatrix3(t),this.setXY(e,Zr.x,Zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vl&&(t.usage=this.usage),t}}class ku extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class zu extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let up=0;const Mn=new Yt,Ra=new Me,us=new I,fn=new Ze,er=new Ze,ke=new I;class Re extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uu(t)?zu:ku)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Ra.lookAt(t),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ze);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];er.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(fn.min,er.min),fn.expandByPoint(ke),ke.addVectors(fn.max,er.max),fn.expandByPoint(ke)):(fn.expandByPoint(er.min),fn.expandByPoint(er.max))}fn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ke.fromBufferAttribute(a,c),l&&(us.fromBufferAttribute(t,c),ke.add(us)),i=Math.max(i,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new I,l[N]=new I;const c=new I,h=new I,u=new I,d=new mt,f=new mt,g=new mt,_=new I,m=new I;function p(N,E,v){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(w),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(w),a[N].add(_),a[E].add(_),a[v].add(_),l[N].add(m),l[E].add(m),l[v].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let N=0,E=y.length;N<E;++N){const v=y[N],w=v.start,D=v.count;for(let U=w,O=w+D;U<O;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const x=new I,M=new I,L=new I,b=new I;function A(N){L.fromBufferAttribute(i,N),b.copy(L);const E=a[N];x.copy(E),x.sub(L.multiplyScalar(L.dot(E))).normalize(),M.crossVectors(b,E);const w=M.dot(l[N])<0?-1:1;o.setXYZW(N,x.x,x.y,x.z,w)}for(let N=0,E=y.length;N<E;++N){const v=y[N],w=v.start,D=v.count;for(let U=w,O=w+D;U<O;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qc=new Yt,Di=new Ir,Jr=new Wn,th=new I,$r=new I,Qr=new I,to=new I,Ca=new I,eo=new I,eh=new I,no=new I;class Ct extends Me{constructor(t=new Re,e=new Gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){eo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Ca.fromBufferAttribute(u,t),o?eo.addScaledVector(Ca,h):eo.addScaledVector(Ca.sub(e),h))}e.add(eo)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(Jr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Jr,th)===null||Di.origin.distanceToSquared(th)>(t.far-t.near)**2))&&(Qc.copy(r).invert(),Di.copy(t.ray).applyMatrix4(Qc),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,L=x;M<L;M+=3){const b=a.getX(M),A=a.getX(M+1),N=a.getX(M+2);i=io(this,p,t,n,c,h,u,b,A,N),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=a.getX(m),x=a.getX(m+1),M=a.getX(m+2);i=io(this,o,t,n,c,h,u,y,x,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,L=x;M<L;M+=3){const b=M,A=M+1,N=M+2;i=io(this,p,t,n,c,h,u,b,A,N),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=m,x=m+1,M=m+2;i=io(this,o,t,n,c,h,u,y,x,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function dp(s,t,e,n,i,r,o,a){let l;if(t.side===Xe?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===li,a),l===null)return null;no.copy(a),no.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(no);return c<e.near||c>e.far?null:{distance:c,point:no.clone(),object:s}}function io(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,$r),s.getVertexPosition(l,Qr),s.getVertexPosition(c,to);const h=dp(s,t,e,n,$r,Qr,to,eh);if(h){const u=new I;yn.getBarycoord(eh,$r,Qr,to,u),i&&(h.uv=yn.getInterpolatedAttribute(i,a,l,c,u,new mt)),r&&(h.uv1=yn.getInterpolatedAttribute(r,a,l,c,u,new mt)),o&&(h.normal=yn.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new I,materialIndex:0};yn.getNormal($r,Qr,to,d.normal),h.face=d,h.barycoord=u}return h}class Ft extends Re{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function g(_,m,p,y,x,M,L,b,A,N,E){const v=M/A,w=L/N,D=M/2,U=L/2,O=b/2,B=A+1,S=N+1;let j=0,k=0;const K=new I;for(let F=0;F<S;F++){const W=F*w-U;for(let st=0;st<B;st++){const ft=st*v-D;K[_]=ft*y,K[m]=W*x,K[p]=O,c.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[p]=b>0?1:-1,h.push(K.x,K.y,K.z),u.push(st/A),u.push(1-F/N),j+=1}}for(let F=0;F<N;F++)for(let W=0;W<A;W++){const st=d+W+B*F,ft=d+W+B*(F+1),G=d+(W+1)+B*(F+1),$=d+(W+1)+B*F;l.push(st,ft,$),l.push(ft,G,$),k+=6}a.addGroup(f,k,E),f+=k,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ft(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ks(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function nn(s){const t={};for(let e=0;e<s.length;e++){const n=ks(s[e]);for(const i in n)t[i]=n[i]}return t}function fp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Hu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const pp={clone:ks,merge:nn};var mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gn extends Dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Gu extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gi=new I,nh=new mt,ih=new mt;class sn extends Gu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,nh,ih),e.subVectors(ih,nh)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ds=-90,fs=1;class _p extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new sn(ds,fs,t,e);i.layers=this.layers,this.add(i);const r=new sn(ds,fs,t,e);r.layers=this.layers,this.add(r);const o=new sn(ds,fs,t,e);o.layers=this.layers,this.add(o);const a=new sn(ds,fs,t,e);a.layers=this.layers,this.add(a);const l=new sn(ds,fs,t,e);l.layers=this.layers,this.add(l);const c=new sn(ds,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Vu extends Ue{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ns,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vp extends Xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Vu(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ft(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Ei});r.uniforms.tEquirect.value=e;const o=new Ct(i,r),a=e.minFilter;return e.minFilter===si&&(e.minFilter=gn),new _p(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class Ne extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mp={type:"move"};class La{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class mr{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new mr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class sh extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Wu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vl,this.updateRanges=[],this.version=0,this.uuid=bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qe=new I;class Ar{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ln(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ar(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Xu extends Dn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ps;const nr=new I,ms=new I,gs=new I,_s=new mt,ir=new mt,Yu=new Yt,so=new I,sr=new I,ro=new I,rh=new mt,Pa=new mt,oh=new mt;class xp extends Me{constructor(t=new Xu){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wu(e,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new Ar(n,3,0,!1)),ps.setAttribute("uv",new Ar(n,2,3,!1))}this.geometry=ps,this.material=t,this.center=new mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),Yu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;oo(so.set(-.5,-.5,0),gs,o,ms,i,r),oo(sr.set(.5,-.5,0),gs,o,ms,i,r),oo(ro.set(.5,.5,0),gs,o,ms,i,r),rh.set(0,0),Pa.set(1,0),oh.set(1,1);let a=t.ray.intersectTriangle(so,sr,ro,!1,nr);if(a===null&&(oo(sr.set(-.5,.5,0),gs,o,ms,i,r),Pa.set(0,1),a=t.ray.intersectTriangle(so,ro,sr,!1,nr),a===null))return;const l=t.ray.origin.distanceTo(nr);l<t.near||l>t.far||e.push({distance:l,point:nr.clone(),uv:yn.getInterpolation(nr,so,sr,ro,rh,Pa,oh,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function oo(s,t,e,n,i,r){_s.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ir.x=r*_s.x-i*_s.y,ir.y=i*_s.x+r*_s.y):ir.copy(_s),s.copy(t),s.x+=ir.x,s.y+=ir.y,s.applyMatrix4(Yu)}const ah=new I,lh=new de,ch=new de,yp=new I,hh=new Yt,ao=new I,Da=new Wn,uh=new Yt,Ia=new Ir;class Sp extends Ct{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nc,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ze),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ao),this.boundingBox.expandByPoint(ao)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ao),this.boundingSphere.expandByPoint(ao)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(i),t.ray.intersectsSphere(Da)!==!1&&(uh.copy(i).invert(),Ia.copy(t.ray).applyMatrix4(uh),!(this.boundingBox!==null&&Ia.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ia)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new de,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Nc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_f?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;lh.fromBufferAttribute(i.attributes.skinIndex,t),ch.fromBufferAttribute(i.attributes.skinWeight,t),ah.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=ch.getComponent(r);if(o!==0){const a=lh.getComponent(r);hh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(yp.copy(ah).applyMatrix4(hh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class qu extends Me{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ju extends Ue{constructor(t=null,e=1,n=1,i,r,o,a,l,c=rn,h=rn,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const dh=new Yt,bp=new Yt;class pc{constructor(t=[],e=[]){this.uuid=bn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:bp;dh.multiplyMatrices(a,e[r]),dh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new pc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new ju(e,t,t,Sn,Pn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new qu),this.bones.push(o),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Wl extends Ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const vs=new Yt,fh=new Yt,lo=[],ph=new Ze,Tp=new Yt,rr=new Ct,or=new Wn;class gr extends Ct{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Tp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ze),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),ph.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(ph)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),or.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(n),t.ray.intersectsSphere(or)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,vs),fh.multiplyMatrices(n,vs),rr.matrixWorld=fh,rr.raycast(t,lo);for(let o=0,a=lo.length;o<a;o++){const l=lo[o];l.instanceId=r,l.object=this,e.push(l)}lo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Wl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ju(new Float32Array(i*this.count),i,this.count,lc,Pn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Na=new I,Ep=new I,Ap=new ee;class Mi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Na.subVectors(n,e).cross(Ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Na),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ap.getNormalMatrix(t),i=this.coplanarPoint(Na).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new Wn,co=new I;class mc{constructor(t=new Mi,e=new Mi,n=new Mi,i=new Mi,r=new Mi,o=new Mi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],y=i[13],x=i[14],M=i[15];if(n[0].setComponents(l-r,d-c,m-f,M-p).normalize(),n[1].setComponents(l+r,d+c,m+f,M+p).normalize(),n[2].setComponents(l+o,d+h,m+g,M+y).normalize(),n[3].setComponents(l-o,d-h,m-g,M-y).normalize(),n[4].setComponents(l-a,d-u,m-_,M-x).normalize(),e===ri)n[5].setComponents(l+a,d+u,m+_,M+x).normalize();else if(e===Vo)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(co.x=i.normal.x>0?t.max.x:t.min.x,co.y=i.normal.y>0?t.max.y:t.min.y,co.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(co)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ku extends Dn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Wo=new I,Xo=new I,mh=new Yt,ar=new Ir,ho=new Wn,Ua=new I,gh=new I;class gc extends Me{constructor(t=new Re,e=new Ku){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Wo.fromBufferAttribute(e,i-1),Xo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Wo.distanceTo(Xo);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(i),ho.radius+=r,t.ray.intersectsSphere(ho)===!1)return;mh.copy(i).invert(),ar.copy(t.ray).applyMatrix4(mh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),y=h.getX(_+1),x=uo(this,t,ar,l,p,y,_);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=uo(this,t,ar,l,_,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=uo(this,t,ar,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=uo(this,t,ar,l,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function uo(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(Wo.fromBufferAttribute(a,i),Xo.fromBufferAttribute(a,r),e.distanceSqToSegment(Wo,Xo,Ua,gh)>n)return;Ua.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Ua);if(!(c<t.near||c>t.far))return{distance:c,point:gh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const _h=new I,vh=new I;class wp extends gc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)_h.fromBufferAttribute(e,i),vh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_h.distanceTo(vh);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Rp extends gc{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Zu extends Dn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Mh=new Yt,Xl=new Ir,fo=new Wn,po=new I;class Cp extends Me{constructor(t=new Re,e=new Zu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(i),fo.radius+=r,t.ray.intersectsSphere(fo)===!1)return;Mh.copy(i).invert(),Xl.copy(t.ray).applyMatrix4(Mh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);po.fromBufferAttribute(u,m),xh(po,m,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)po.fromBufferAttribute(u,g),xh(po,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function xh(s,t,e,n,i,r,o){const a=Xl.distanceSqToPoint(s);if(a<e){const l=new I;Xl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Ju extends Ue{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $u extends Ue{constructor(t,e,n,i,r,o,a,l,c,h=Rs){if(h!==Rs&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Rs&&(n=Wi),n===void 0&&h===Fs&&(n=Os),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:rn,this.minFilter=l!==void 0?l:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Xn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new mt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,i=[],r=[],o=[],a=new I,l=new Yt;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ne(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ne(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class _c extends Xn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new mt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Lp extends _c{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function vc(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const mo=new I,Oa=new vc,Fa=new vc,Ba=new vc;class Pp extends Xn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(mo.subVectors(i[0],i[1]).add(i[0]),c=mo);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(mo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=mo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Oa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Fa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Ba.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Oa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Fa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ba.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Oa.calc(l),Fa.calc(l),Ba.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function yh(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Dp(s,t){const e=1-s;return e*e*t}function Ip(s,t){return 2*(1-s)*s*t}function Np(s,t){return s*s*t}function _r(s,t,e,n){return Dp(s,t)+Ip(s,e)+Np(s,n)}function Up(s,t){const e=1-s;return e*e*e*t}function Op(s,t){const e=1-s;return 3*e*e*s*t}function Fp(s,t){return 3*(1-s)*s*s*t}function Bp(s,t){return s*s*s*t}function vr(s,t,e,n,i){return Up(s,t)+Op(s,e)+Fp(s,n)+Bp(s,i)}class Qu extends Xn{constructor(t=new mt,e=new mt,n=new mt,i=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new mt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vr(t,i.x,r.x,o.x,a.x),vr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kp extends Xn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vr(t,i.x,r.x,o.x,a.x),vr(t,i.y,r.y,o.y,a.y),vr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class td extends Xn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zp extends Xn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ed extends Xn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(_r(t,i.x,r.x,o.x),_r(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hp extends Xn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(_r(t,i.x,r.x,o.x),_r(t,i.y,r.y,o.y),_r(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nd extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(yh(a,l.x,c.x,h.x,u.x),yh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new mt().fromArray(i))}return this}}var Yl=Object.freeze({__proto__:null,ArcCurve:Lp,CatmullRomCurve3:Pp,CubicBezierCurve:Qu,CubicBezierCurve3:kp,EllipseCurve:_c,LineCurve:td,LineCurve3:zp,QuadraticBezierCurve:ed,QuadraticBezierCurve3:Hp,SplineCurve:nd});class Gp extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Yl[i.type]().fromJSON(i))}return this}}class ql extends Gp{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new td(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new ed(this.currentPoint.clone(),new mt(t,e),new mt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Qu(this.currentPoint.clone(),new mt(t,e),new mt(n,i),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new nd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new _c(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Nr extends Re{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new I,h=new mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ae extends Re{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function y(){const M=new I,L=new I;let b=0;const A=(e-t)/n;for(let N=0;N<=r;N++){const E=[],v=N/r,w=v*(e-t)+t;for(let D=0;D<=i;D++){const U=D/i,O=U*l+a,B=Math.sin(O),S=Math.cos(O);L.x=w*B,L.y=-v*n+m,L.z=w*S,u.push(L.x,L.y,L.z),M.set(B,A,S).normalize(),d.push(M.x,M.y,M.z),f.push(U,1-v),E.push(g++)}_.push(E)}for(let N=0;N<i;N++)for(let E=0;E<r;E++){const v=_[E][N],w=_[E+1][N],D=_[E+1][N+1],U=_[E][N+1];(t>0||E!==0)&&(h.push(v,w,U),b+=3),(e>0||E!==r-1)&&(h.push(w,D,U),b+=3)}c.addGroup(p,b,0),p+=b}function x(M){const L=g,b=new mt,A=new I;let N=0;const E=M===!0?t:e,v=M===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;const w=g;for(let D=0;D<=i;D++){const O=D/i*l+a,B=Math.cos(O),S=Math.sin(O);A.x=E*S,A.y=m*v,A.z=E*B,u.push(A.x,A.y,A.z),d.push(0,v,0),b.x=B*.5+.5,b.y=S*.5*v+.5,f.push(b.x,b.y),g++}for(let D=0;D<i;D++){const U=L+D,O=w+D;M===!0?h.push(O,O+1,U):h.push(O+1,O,U),N+=3}c.addGroup(p,N,M===!0?1:2),p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mc extends Re{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new I,M=new I,L=new I;for(let b=0;b<e.length;b+=3)f(e[b+0],x),f(e[b+1],M),f(e[b+2],L),l(x,M,L,y)}function l(y,x,M,L){const b=L+1,A=[];for(let N=0;N<=b;N++){A[N]=[];const E=y.clone().lerp(M,N/b),v=x.clone().lerp(M,N/b),w=b-N;for(let D=0;D<=w;D++)D===0&&N===b?A[N][D]=E:A[N][D]=E.clone().lerp(v,D/w)}for(let N=0;N<b;N++)for(let E=0;E<2*(b-N)-1;E++){const v=Math.floor(E/2);E%2===0?(d(A[N][v+1]),d(A[N+1][v]),d(A[N][v])):(d(A[N][v+1]),d(A[N+1][v+1]),d(A[N+1][v]))}}function c(y){const x=new I;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(y),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){const y=new I;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const M=m(y)/2/Math.PI+.5,L=p(y)/Math.PI+.5;o.push(M,1-L)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const x=o[y+0],M=o[y+2],L=o[y+4],b=Math.max(x,M,L),A=Math.min(x,M,L);b>.9&&A<.1&&(x<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),L<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,x){const M=y*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function g(){const y=new I,x=new I,M=new I,L=new I,b=new mt,A=new mt,N=new mt;for(let E=0,v=0;E<r.length;E+=9,v+=6){y.set(r[E+0],r[E+1],r[E+2]),x.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),b.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),N.set(o[v+4],o[v+5]),L.copy(y).add(x).add(M).divideScalar(3);const w=m(L);_(b,v+0,y,w),_(A,v+2,x,w),_(N,v+4,M,w)}}function _(y,x,M,L){L<0&&y.x===1&&(o[x]=y.x-1),M.x===0&&M.z===0&&(o[x]=L/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mc(t.vertices,t.indices,t.radius,t.details)}}class Mr extends ql{constructor(t){super(t),this.uuid=bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new ql().fromJSON(i))}return this}}class Vp{static triangulate(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let o=id(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let l,c,h,u,d,f,g;if(i&&(o=jp(t,e,o,n)),t.length>80*n){l=h=t[0],c=u=t[1];for(let _=n;_<r;_+=n)d=t[_],f=t[_+1],d<l&&(l=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return wr(o,a,n,l,c,g,0),a}}function id(s,t,e,n,i){let r,o;if(i===rm(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Sh(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Sh(r,s[r],s[r+1],o);return o&&ea(o,o.next)&&(Cr(o),o=o.next),o}function Yi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ea(e,e.next)||Te(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function wr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Qp(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Xp(s,n,i,r):Wp(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Cr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Yp(Yi(s),t,e),wr(s,t,e,n,i,r,2)):o===2&&qp(s,t,e,n,i,r):wr(Yi(s),t,e,n,i,r,1);break}}}function Wp(s){const t=s.prev,e=s,n=s.next;if(Te(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ts(i,a,r,l,o,c,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Xp(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Te(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=jl(f,g,t,e,n),y=jl(_,m,t,e,n);let x=s.prevZ,M=s.nextZ;for(;x&&x.z>=p&&M&&M.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Ts(a,h,l,u,c,d,x.x,x.y)&&Te(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&Ts(a,h,l,u,c,d,M.x,M.y)&&Te(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Ts(a,h,l,u,c,d,x.x,x.y)&&Te(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&Ts(a,h,l,u,c,d,M.x,M.y)&&Te(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Yp(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!ea(i,r)&&sd(i,n,n.next,r)&&Rr(i,r)&&Rr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Cr(n),Cr(n.next),n=s=r),n=n.next}while(n!==s);return Yi(n)}function qp(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nm(o,a)){let l=rd(o,a);o=Yi(o,o.next),l=Yi(l,l.next),wr(o,t,e,n,i,r,0),wr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function jp(s,t,e,n){const i=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=id(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(em(c));for(i.sort(Kp),r=0;r<i.length;r++)e=Zp(i[r],e);return e}function Kp(s,t){return s.x-t.x}function Zp(s,t){const e=Jp(s,t);if(!e)return t;const n=rd(e,s);return Yi(n,n.next),Yi(e,e.next)}function Jp(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Ts(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Rr(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&$p(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function $p(s,t){return Te(s.prev,s,t.prev)<0&&Te(t.next,s,s.next)<0}function Qp(s,t,e,n){let i=s;do i.z===0&&(i.z=jl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,tm(i)}function tm(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function jl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function em(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ts(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function nm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!im(s,t)&&(Rr(s,t)&&Rr(t,s)&&sm(s,t)&&(Te(s.prev,s,t.prev)||Te(s,t.prev,t))||ea(s,t)&&Te(s.prev,s,s.next)>0&&Te(t.prev,t,t.next)>0)}function Te(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ea(s,t){return s.x===t.x&&s.y===t.y}function sd(s,t,e,n){const i=_o(Te(s,t,e)),r=_o(Te(s,t,n)),o=_o(Te(e,n,s)),a=_o(Te(e,n,t));return!!(i!==r&&o!==a||i===0&&go(s,e,t)||r===0&&go(s,n,t)||o===0&&go(e,s,n)||a===0&&go(e,t,n))}function go(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function _o(s){return s>0?1:s<0?-1:0}function im(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&sd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Rr(s,t){return Te(s.prev,s,s.next)<0?Te(s,t,s.next)>=0&&Te(s,s.prev,t)>=0:Te(s,t,s.prev)<0||Te(s,s.next,t)<0}function sm(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function rd(s,t){const e=new Kl(s.i,s.x,s.y),n=new Kl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Sh(s,t,e,n){const i=new Kl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Cr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Kl(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function rm(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class wi{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return wi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];bh(t),Th(n,t);let o=t.length;e.forEach(bh);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Th(n,e[l]);const a=Vp.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function bh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Th(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Yo extends Re{constructor(t=new Mr([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new fe(i,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:om;let x,M=!1,L,b,A,N;p&&(x=p.getSpacedPoints(h),M=!0,d=!1,L=p.computeFrenetFrames(h,!1),b=new I,A=new I,N=new I),d||(m=0,f=0,g=0,_=0);const E=a.extractPoints(c);let v=E.shape;const w=E.holes;if(!wi.isClockWise(v)){v=v.reverse();for(let nt=0,ct=w.length;nt<ct;nt++){const P=w[nt];wi.isClockWise(P)&&(w[nt]=P.reverse())}}const U=wi.triangulateShape(v,w),O=v;for(let nt=0,ct=w.length;nt<ct;nt++){const P=w[nt];v=v.concat(P)}function B(nt,ct,P){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ct,P)}const S=v.length,j=U.length;function k(nt,ct,P){let Tt,dt,yt;const lt=nt.x-ct.x,It=nt.y-ct.y,_t=P.x-nt.x,C=P.y-nt.y,T=lt*lt+It*It,X=lt*C-It*_t;if(Math.abs(X)>Number.EPSILON){const tt=Math.sqrt(T),Q=Math.sqrt(_t*_t+C*C),it=ct.x-It/tt,Pt=ct.y+lt/tt,St=P.x-C/Q,bt=P.y+_t/Q,Xt=((St-it)*C-(bt-Pt)*_t)/(lt*C-It*_t);Tt=it+lt*Xt-nt.x,dt=Pt+It*Xt-nt.y;const ht=Tt*Tt+dt*dt;if(ht<=2)return new mt(Tt,dt);yt=Math.sqrt(ht/2)}else{let tt=!1;lt>Number.EPSILON?_t>Number.EPSILON&&(tt=!0):lt<-Number.EPSILON?_t<-Number.EPSILON&&(tt=!0):Math.sign(It)===Math.sign(C)&&(tt=!0),tt?(Tt=-It,dt=lt,yt=Math.sqrt(T)):(Tt=lt,dt=It,yt=Math.sqrt(T/2))}return new mt(Tt/yt,dt/yt)}const K=[];for(let nt=0,ct=O.length,P=ct-1,Tt=nt+1;nt<ct;nt++,P++,Tt++)P===ct&&(P=0),Tt===ct&&(Tt=0),K[nt]=k(O[nt],O[P],O[Tt]);const F=[];let W,st=K.concat();for(let nt=0,ct=w.length;nt<ct;nt++){const P=w[nt];W=[];for(let Tt=0,dt=P.length,yt=dt-1,lt=Tt+1;Tt<dt;Tt++,yt++,lt++)yt===dt&&(yt=0),lt===dt&&(lt=0),W[Tt]=k(P[Tt],P[yt],P[lt]);F.push(W),st=st.concat(W)}for(let nt=0;nt<m;nt++){const ct=nt/m,P=f*Math.cos(ct*Math.PI/2),Tt=g*Math.sin(ct*Math.PI/2)+_;for(let dt=0,yt=O.length;dt<yt;dt++){const lt=B(O[dt],K[dt],Tt);z(lt.x,lt.y,-P)}for(let dt=0,yt=w.length;dt<yt;dt++){const lt=w[dt];W=F[dt];for(let It=0,_t=lt.length;It<_t;It++){const C=B(lt[It],W[It],Tt);z(C.x,C.y,-P)}}}const ft=g+_;for(let nt=0;nt<S;nt++){const ct=d?B(v[nt],st[nt],ft):v[nt];M?(A.copy(L.normals[0]).multiplyScalar(ct.x),b.copy(L.binormals[0]).multiplyScalar(ct.y),N.copy(x[0]).add(A).add(b),z(N.x,N.y,N.z)):z(ct.x,ct.y,0)}for(let nt=1;nt<=h;nt++)for(let ct=0;ct<S;ct++){const P=d?B(v[ct],st[ct],ft):v[ct];M?(A.copy(L.normals[nt]).multiplyScalar(P.x),b.copy(L.binormals[nt]).multiplyScalar(P.y),N.copy(x[nt]).add(A).add(b),z(N.x,N.y,N.z)):z(P.x,P.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){const ct=nt/m,P=f*Math.cos(ct*Math.PI/2),Tt=g*Math.sin(ct*Math.PI/2)+_;for(let dt=0,yt=O.length;dt<yt;dt++){const lt=B(O[dt],K[dt],Tt);z(lt.x,lt.y,u+P)}for(let dt=0,yt=w.length;dt<yt;dt++){const lt=w[dt];W=F[dt];for(let It=0,_t=lt.length;It<_t;It++){const C=B(lt[It],W[It],Tt);M?z(C.x,C.y+x[h-1].y,x[h-1].x+P):z(C.x,C.y,u+P)}}}G(),$();function G(){const nt=i.length/3;if(d){let ct=0,P=S*ct;for(let Tt=0;Tt<j;Tt++){const dt=U[Tt];at(dt[2]+P,dt[1]+P,dt[0]+P)}ct=h+m*2,P=S*ct;for(let Tt=0;Tt<j;Tt++){const dt=U[Tt];at(dt[0]+P,dt[1]+P,dt[2]+P)}}else{for(let ct=0;ct<j;ct++){const P=U[ct];at(P[2],P[1],P[0])}for(let ct=0;ct<j;ct++){const P=U[ct];at(P[0]+S*h,P[1]+S*h,P[2]+S*h)}}n.addGroup(nt,i.length/3-nt,0)}function $(){const nt=i.length/3;let ct=0;pt(O,ct),ct+=O.length;for(let P=0,Tt=w.length;P<Tt;P++){const dt=w[P];pt(dt,ct),ct+=dt.length}n.addGroup(nt,i.length/3-nt,1)}function pt(nt,ct){let P=nt.length;for(;--P>=0;){const Tt=P;let dt=P-1;dt<0&&(dt=nt.length-1);for(let yt=0,lt=h+m*2;yt<lt;yt++){const It=S*yt,_t=S*(yt+1),C=ct+Tt+It,T=ct+dt+It,X=ct+dt+_t,tt=ct+Tt+_t;gt(C,T,X,tt)}}}function z(nt,ct,P){l.push(nt),l.push(ct),l.push(P)}function at(nt,ct,P){et(nt),et(ct),et(P);const Tt=i.length/3,dt=y.generateTopUV(n,i,Tt-3,Tt-2,Tt-1);Et(dt[0]),Et(dt[1]),Et(dt[2])}function gt(nt,ct,P,Tt){et(nt),et(ct),et(Tt),et(ct),et(P),et(Tt);const dt=i.length/3,yt=y.generateSideWallUV(n,i,dt-6,dt-3,dt-2,dt-1);Et(yt[0]),Et(yt[1]),Et(yt[3]),Et(yt[1]),Et(yt[2]),Et(yt[3])}function et(nt){i.push(l[nt*3+0]),i.push(l[nt*3+1]),i.push(l[nt*3+2])}function Et(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return am(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Yl[i.type]().fromJSON(i)),new Yo(n,t.options)}}const om={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new mt(r,o),new mt(a,l),new mt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new mt(o,1-l),new mt(c,1-u),new mt(d,1-g),new mt(_,1-p)]:[new mt(a,1-l),new mt(h,1-u),new mt(f,1-g),new mt(m,1-p)]}};function am(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class xc extends Mc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xc(t.radius,t.detail)}}class ii extends Re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const y=p*d-o;for(let x=0;x<c;x++){const M=x*u-r;g.push(M,-y,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const x=y+c*p,M=y+c*(p+1),L=y+1+c*(p+1),b=y+1+c*p;f.push(x,M,b),f.push(M,L,b)}this.setIndex(f),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ii(t.width,t.height,t.widthSegments,t.heightSegments)}}class yc extends Re{constructor(t=new Mr([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new fe(i,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function c(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;wi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];wi.isClockWise(y)===!0&&(g[m]=y.reverse())}const _=wi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=_.length;m<p;m++){const y=_[m],x=y[0]+u,M=y[1]+u,L=y[2]+u;n.push(x,M,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return lm(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new yc(n,t.curveSegments)}}function lm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class qi extends Re{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new I,d=new I,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let M=0;p===0&&o===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let L=0;L<=e;L++){const b=L/e;u.x=-t*Math.cos(i+b*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+b*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(b+M,1-x),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const x=h[p][y+1],M=h[p][y],L=h[p+1][y],b=h[p+1][y+1];(p!==0||o>0)&&f.push(x,M,b),(p!==n-1||l<Math.PI)&&f.push(M,L,b)}this.setIndex(f),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Sc extends Re{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,y=(i+1)*f+g;o.push(_,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Bt extends Dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Du,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Yn extends Bt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class cm extends Dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hm extends Dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function vo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function um(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function dm(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Eh(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function od(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}class Ur{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class fm extends Ur{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oc:r=t,a=2*e-n;break;case Fc:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:o=t,l=2*n-e;break;case Fc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,M=f*m-f*_;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+y*o[c+L]+x*o[l+L]+M*o[u+L];return r}}class pm extends Ur{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}}class mm extends Ur{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class qn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vo(e,this.TimeBufferType),this.values=vo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vo(t.times,Array),values:vo(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mm(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pm(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fm(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case br:e=this.InterpolantFactoryMethodDiscrete;break;case Tr:e=this.InterpolantFactoryMethodLinear;break;case ha:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return Tr;case this.InterpolantFactoryMethodSmooth:return ha}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&um(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ha,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Tr;class Ws extends qn{constructor(t,e,n){super(t,e,n)}}Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=br;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;class ad extends qn{}ad.prototype.ValueTypeName="color";class zs extends qn{}zs.prototype.ValueTypeName="number";class gm extends Ur{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)Tn.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Hs extends qn{InterpolantFactoryMethodLinear(t){return new gm(this.times,this.values,this.getValueSize(),t)}}Hs.prototype.ValueTypeName="quaternion";Hs.prototype.InterpolantFactoryMethodSmooth=void 0;class Xs extends qn{constructor(t,e,n){super(t,e,n)}}Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=br;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;class Gs extends qn{}Gs.prototype.ValueTypeName="vector";class _m{constructor(t="",e=-1,n=[],i=vf){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=bn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Mm(n[o]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(qn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=dm(l);l=Eh(l,1,h),c=Eh(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new zs(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,_){if(f.length!==0){const m=[],p=[];od(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){const x=d[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}i.push(new zs(".morphTargetInfluence["+_+"]",m,p))}l=f.length*o}else{const f=".bones["+e[u].name+"]";n(Gs,f+".position",d,"pos",i),n(Hs,f+".quaternion",d,"rot",i),n(Gs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function vm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return zs;case"vector":case"vector2":case"vector3":case"vector4":return Gs;case"color":return ad;case"quaternion":return Hs;case"bool":case"boolean":return Ws;case"string":return Xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Mm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=vm(s.type);if(s.times===void 0){const e=[],n=[];od(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const bi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class xm{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const ym=new xm;class $i{constructor(t){this.manager=t!==void 0?t:ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}$i.DEFAULT_MATERIAL_NAME="__DEFAULT";const Qn={};class Sm extends Error{constructor(t,e){super(t),this.response=e}}class qo extends $i{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=bi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Qn[t]!==void 0){Qn[t].push({onLoad:e,onProgress:n,onError:i});return}Qn[t]=[],Qn[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Qn[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){y();function y(){u.read().then(({done:x,value:M})=>{if(x)p.close();else{_+=M.byteLength;const L=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let b=0,A=h.length;b<A;b++){const N=h[b];N.onProgress&&N.onProgress(L)}p.enqueue(M),y()}},x=>{p.error(x)})}}});return new Response(m)}else throw new Sm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{bi.add(t,c);const h=Qn[t];delete Qn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Qn[t];if(h===void 0)throw this.manager.itemError(t),c;delete Qn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class bm extends $i{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=bi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=Er("img");function l(){h(),bi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class ld extends $i{constructor(t){super(t)}load(t,e,n,i){const r=new Ue,o=new bm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class na extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Tm extends na{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ka=new Yt,Ah=new I,wh=new I;class bc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mc,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ah),wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wh),e.updateMatrixWorld(),ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Em extends bc{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Bs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class cd extends na{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Em}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Rh=new Yt,lr=new I,za=new I;class Am extends bc{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lr.setFromMatrixPosition(t.matrixWorld),n.position.copy(lr),za.copy(n.position),za.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(za),n.updateMatrixWorld(),i.makeTranslation(-lr.x,-lr.y,-lr.z),Rh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rh)}}class hd extends na{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Am}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Tc extends Gu{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class wm extends bc{constructor(){super(new Tc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zl extends na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new wm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class xr{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Rm extends $i{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=bi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return bi.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),bi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});bi.add(t,l),r.manager.itemStart(t)}}class Cm extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const Ec="\\[\\]\\.:\\/",Lm=new RegExp("["+Ec+"]","g"),Ac="[^"+Ec+"]",Pm="[^"+Ec.replace("\\.","")+"]",Dm=/((?:WC+[\/:])*)/.source.replace("WC",Ac),Im=/(WCOD+)?/.source.replace("WCOD",Pm),Nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),Um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),Om=new RegExp("^"+Dm+Im+Nm+Um+"$"),Fm=["material","materials","bones","map"];class Bm{constructor(t,e,n){const i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class me{constructor(t,e,n){this.path=e,this.parsedPath=n||me.parseTrackName(e),this.node=me.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new me.Composite(t,e,n):new me(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lm,"")}static parseTrackName(t){const e=Om.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Fm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=me.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}me.Composite=Bm;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Ch{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class km extends Ji{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Lh(s,t,e,n){const i=zm(n);switch(e){case Eu:return s*t;case wu:return s*t;case Ru:return s*t*2;case lc:return s*t/i.components*i.byteLength;case cc:return s*t/i.components*i.byteLength;case Cu:return s*t*2/i.components*i.byteLength;case hc:return s*t*2/i.components*i.byteLength;case Au:return s*t*3/i.components*i.byteLength;case Sn:return s*t*4/i.components*i.byteLength;case uc:return s*t*4/i.components*i.byteLength;case Po:case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Io:case No:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _l:case Ml:return Math.max(s,16)*Math.max(t,8)/4;case gl:case vl:return Math.max(s,8)*Math.max(t,8)/2;case xl:case yl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case El:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case wl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Il:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Uo:case Fl:case Bl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Lu:case kl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case zl:case Hl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zm(s){switch(s){case ci:case Su:return{byteLength:1,components:1};case Sr:case bu:case Dr:return{byteLength:2,components:1};case oc:case ac:return{byteLength:2,components:4};case Wi:case rc:case Pn:return{byteLength:4,components:1};case Tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ud(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Hm(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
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
#endif`,Wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jm=`#ifdef USE_AOMAP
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
#endif`,Km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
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
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,n0=`#ifdef USE_BUMPMAP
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,u0=`#define PI 3.141592653589793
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
} // validated`,d0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,f0=`vec3 transformedNormal = objectNormal;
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
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v0="gl_FragColor = linearToOutputTexel( gl_FragColor );",M0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C0=`#ifdef USE_GRADIENTMAP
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
}`,L0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I0=`uniform bool receiveShadow;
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
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k0=`PhysicalMaterial material;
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
#endif`,z0=`struct PhysicalMaterial {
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
}`,H0=`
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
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
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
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
#endif`,ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ag=`float getShadowMask() {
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
}`,wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`#include <common>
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
}`,jg=`#if DEPTH_PACKING == 3200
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
}`,Kg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`uniform float scale;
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
}`,t_=`uniform vec3 diffuse;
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
}`,e_=`#include <common>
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
}`,n_=`uniform vec3 diffuse;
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
}`,i_=`#define LAMBERT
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
}`,s_=`#define LAMBERT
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
}`,r_=`#define MATCAP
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
}`,o_=`#define MATCAP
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
}`,a_=`#define NORMAL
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
}`,l_=`#define NORMAL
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
}`,c_=`#define PHONG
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
}`,h_=`#define PHONG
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
}`,u_=`#define STANDARD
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
}`,d_=`#define STANDARD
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
}`,f_=`#define TOON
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
}`,p_=`#define TOON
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
}`,m_=`uniform float size;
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
}`,g_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,v_=`uniform vec3 color;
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
}`,M_=`uniform float rotation;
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
}`,x_=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Gm,alphahash_pars_fragment:Vm,alphamap_fragment:Wm,alphamap_pars_fragment:Xm,alphatest_fragment:Ym,alphatest_pars_fragment:qm,aomap_fragment:jm,aomap_pars_fragment:Km,batching_pars_vertex:Zm,batching_vertex:Jm,begin_vertex:$m,beginnormal_vertex:Qm,bsdfs:t0,iridescence_fragment:e0,bumpmap_pars_fragment:n0,clipping_planes_fragment:i0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:r0,clipping_planes_vertex:o0,color_fragment:a0,color_pars_fragment:l0,color_pars_vertex:c0,color_vertex:h0,common:u0,cube_uv_reflection_fragment:d0,defaultnormal_vertex:f0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:g0,emissivemap_pars_fragment:_0,colorspace_fragment:v0,colorspace_pars_fragment:M0,envmap_fragment:x0,envmap_common_pars_fragment:y0,envmap_pars_fragment:S0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:N0,envmap_vertex:T0,fog_vertex:E0,fog_pars_vertex:A0,fog_fragment:w0,fog_pars_fragment:R0,gradientmap_pars_fragment:C0,lightmap_pars_fragment:L0,lights_lambert_fragment:P0,lights_lambert_pars_fragment:D0,lights_pars_begin:I0,lights_toon_fragment:U0,lights_toon_pars_fragment:O0,lights_phong_fragment:F0,lights_phong_pars_fragment:B0,lights_physical_fragment:k0,lights_physical_pars_fragment:z0,lights_fragment_begin:H0,lights_fragment_maps:G0,lights_fragment_end:V0,logdepthbuf_fragment:W0,logdepthbuf_pars_fragment:X0,logdepthbuf_pars_vertex:Y0,logdepthbuf_vertex:q0,map_fragment:j0,map_pars_fragment:K0,map_particle_fragment:Z0,map_particle_pars_fragment:J0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:tg,morphcolor_vertex:eg,morphnormal_vertex:ng,morphtarget_pars_vertex:ig,morphtarget_vertex:sg,normal_fragment_begin:rg,normal_fragment_maps:og,normal_pars_fragment:ag,normal_pars_vertex:lg,normal_vertex:cg,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:dg,clearcoat_pars_fragment:fg,iridescence_pars_fragment:pg,opaque_fragment:mg,packing:gg,premultiplied_alpha_fragment:_g,project_vertex:vg,dithering_fragment:Mg,dithering_pars_fragment:xg,roughnessmap_fragment:yg,roughnessmap_pars_fragment:Sg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:Tg,shadowmap_vertex:Eg,shadowmask_pars_fragment:Ag,skinbase_vertex:wg,skinning_pars_vertex:Rg,skinning_vertex:Cg,skinnormal_vertex:Lg,specularmap_fragment:Pg,specularmap_pars_fragment:Dg,tonemapping_fragment:Ig,tonemapping_pars_fragment:Ng,transmission_fragment:Ug,transmission_pars_fragment:Og,uv_pars_fragment:Fg,uv_pars_vertex:Bg,uv_vertex:kg,worldpos_vertex:zg,background_vert:Hg,background_frag:Gg,backgroundCube_vert:Vg,backgroundCube_frag:Wg,cube_vert:Xg,cube_frag:Yg,depth_vert:qg,depth_frag:jg,distanceRGBA_vert:Kg,distanceRGBA_frag:Zg,equirect_vert:Jg,equirect_frag:$g,linedashed_vert:Qg,linedashed_frag:t_,meshbasic_vert:e_,meshbasic_frag:n_,meshlambert_vert:i_,meshlambert_frag:s_,meshmatcap_vert:r_,meshmatcap_frag:o_,meshnormal_vert:a_,meshnormal_frag:l_,meshphong_vert:c_,meshphong_frag:h_,meshphysical_vert:u_,meshphysical_frag:d_,meshtoon_vert:f_,meshtoon_frag:p_,points_vert:m_,points_frag:g_,shadow_vert:__,shadow_frag:v_,sprite_vert:M_,sprite_frag:x_},Rt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Fn={basic:{uniforms:nn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:nn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new kt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:nn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:nn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:nn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new kt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:nn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:nn([Rt.points,Rt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:nn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:nn([Rt.common,Rt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:nn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:nn([Rt.sprite,Rt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:nn([Rt.common,Rt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:nn([Rt.lights,Rt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Fn.physical={uniforms:nn([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Mo={r:0,b:0,g:0},Ni=new Hn,y_=new Yt;function S_(s,t,e,n,i,r,o){const a=new kt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const L=g(x);L===null?p(a,l):L&&L.isColor&&(p(L,1),M=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,M){const L=g(M);L&&(L.isCubeTexture||L.mapping===ta)?(h===void 0&&(h=new Ct(new Ft(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:ks(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ni.copy(M.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(y_.makeRotationFromEuler(Ni)),h.material.toneMapped=ae.getTransfer(L.colorSpace)!==_e,(u!==L||d!==L.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=L,d=L.version,f=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new Ct(new ii(2,2),new Gn({name:"BackgroundMaterial",uniforms:ks(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ae.getTransfer(L.colorSpace)!==_e,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||d!==L.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=L,d=L.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,M){x.getRGB(Mo,Hu(s)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,M,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:m,dispose:y}}function b_(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(v,w,D,U,O){let B=!1;const S=u(U,D,w);r!==S&&(r=S,c(r.object)),B=f(v,U,D,O),B&&g(v,U,D,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,M(v,w,D,U),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,w,D){const U=D.wireframe===!0;let O=n[v.id];O===void 0&&(O={},n[v.id]=O);let B=O[w.id];B===void 0&&(B={},O[w.id]=B);let S=B[U];return S===void 0&&(S=d(l()),B[U]=S),S}function d(v){const w=[],D=[],U=[];for(let O=0;O<e;O++)w[O]=0,D[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:D,attributeDivisors:U,object:v,attributes:{},index:null}}function f(v,w,D,U){const O=r.attributes,B=w.attributes;let S=0;const j=D.getAttributes();for(const k in j)if(j[k].location>=0){const F=O[k];let W=B[k];if(W===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(W=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(W=v.instanceColor)),F===void 0||F.attribute!==W||W&&F.data!==W.data)return!0;S++}return r.attributesNum!==S||r.index!==U}function g(v,w,D,U){const O={},B=w.attributes;let S=0;const j=D.getAttributes();for(const k in j)if(j[k].location>=0){let F=B[k];F===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(F=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(F=v.instanceColor));const W={};W.attribute=F,F&&F.data&&(W.data=F.data),O[k]=W,S++}r.attributes=O,r.attributesNum=S,r.index=U}function _(){const v=r.newAttributes;for(let w=0,D=v.length;w<D;w++)v[w]=0}function m(v){p(v,0)}function p(v,w){const D=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;D[v]=1,U[v]===0&&(s.enableVertexAttribArray(v),U[v]=1),O[v]!==w&&(s.vertexAttribDivisor(v,w),O[v]=w)}function y(){const v=r.newAttributes,w=r.enabledAttributes;for(let D=0,U=w.length;D<U;D++)w[D]!==v[D]&&(s.disableVertexAttribArray(D),w[D]=0)}function x(v,w,D,U,O,B,S){S===!0?s.vertexAttribIPointer(v,w,D,O,B):s.vertexAttribPointer(v,w,D,U,O,B)}function M(v,w,D,U){_();const O=U.attributes,B=D.getAttributes(),S=w.defaultAttributeValues;for(const j in B){const k=B[j];if(k.location>=0){let K=O[j];if(K===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(K=v.instanceColor)),K!==void 0){const F=K.normalized,W=K.itemSize,st=t.get(K);if(st===void 0)continue;const ft=st.buffer,G=st.type,$=st.bytesPerElement,pt=G===s.INT||G===s.UNSIGNED_INT||K.gpuType===rc;if(K.isInterleavedBufferAttribute){const z=K.data,at=z.stride,gt=K.offset;if(z.isInstancedInterleavedBuffer){for(let et=0;et<k.locationSize;et++)p(k.location+et,z.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let et=0;et<k.locationSize;et++)m(k.location+et);s.bindBuffer(s.ARRAY_BUFFER,ft);for(let et=0;et<k.locationSize;et++)x(k.location+et,W/k.locationSize,G,F,at*$,(gt+W/k.locationSize*et)*$,pt)}else{if(K.isInstancedBufferAttribute){for(let z=0;z<k.locationSize;z++)p(k.location+z,K.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let z=0;z<k.locationSize;z++)m(k.location+z);s.bindBuffer(s.ARRAY_BUFFER,ft);for(let z=0;z<k.locationSize;z++)x(k.location+z,W/k.locationSize,G,F,W*$,W/k.locationSize*z*$,pt)}}else if(S!==void 0){const F=S[j];if(F!==void 0)switch(F.length){case 2:s.vertexAttrib2fv(k.location,F);break;case 3:s.vertexAttrib3fv(k.location,F);break;case 4:s.vertexAttrib4fv(k.location,F);break;default:s.vertexAttrib1fv(k.location,F)}}}}y()}function L(){N();for(const v in n){const w=n[v];for(const D in w){const U=w[D];for(const O in U)h(U[O].object),delete U[O];delete w[D]}delete n[v]}}function b(v){if(n[v.id]===void 0)return;const w=n[v.id];for(const D in w){const U=w[D];for(const O in U)h(U[O].object),delete U[O];delete w[D]}delete n[v.id]}function A(v){for(const w in n){const D=n[w];if(D[v.id]===void 0)continue;const U=D[v.id];for(const O in U)h(U[O].object),delete U[O];delete D[v.id]}}function N(){E(),o=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:N,resetDefaultState:E,dispose:L,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function T_(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function E_(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==Sn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const N=A===Dr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ci&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Pn&&!N)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:L,maxSamples:b}}function A_(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Mi,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const y=r?0:n,x=y*4;let M=p.clippingState||null;l.value=M,M=h(g,d,x,f);for(let L=0;L!==x;++L)M[L]=e[L];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,M=f;x!==_;++x,M+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function w_(s){let t=new WeakMap;function e(o,a){return a===pl?o.mapping=Ns:a===ml&&(o.mapping=Us),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===pl||a===ml)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new vp(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Es=4,Ph=[.125,.215,.35,.446,.526,.582],Hi=20,Ha=new Tc,Dh=new kt;let Ga=null,Va=0,Wa=0,Xa=!1;const ki=(1+Math.sqrt(5))/2,Ms=1/ki,Ih=[new I(-ki,Ms,0),new I(ki,Ms,0),new I(-Ms,0,ki),new I(Ms,0,ki),new I(0,ki,-Ms),new I(0,ki,Ms),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],R_=new I;class Jl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=R_}=r;Ga=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ga,Va,Wa),this._renderer.xr.enabled=Xa,t.scissorTest=!1,xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ns||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ga=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Dr,format:Sn,colorSpace:Je,depthBuffer:!1},i=Nh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C_(r)),this._blurMaterial=L_(r,t,e)}return i}_compileMaterial(t){const e=new Ct(this._lodPlanes[0],t);this._renderer.compile(e,Ha)}_sceneToCubeUV(t,e,n,i,r){const l=new sn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Dh),u.toneMapping=Ai,u.autoClear=!1;const g=new Gi({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),_=new Ct(new Ft,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Dh),m=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const M=this._cubeSize;xo(i,x*M,y>2?M:0,M,M),u.setRenderTarget(i),m&&u.render(_,l),u.render(t,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ns||t.mapping===Us;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uh());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;xo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ha)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ih[(i-r-1)%Ih.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ct(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Hi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Hi;m>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hi}`);const p=[];let y=0;for(let A=0;A<Hi;++A){const N=A/_,E=Math.exp(-N*N/2);p.push(E),A===0?y+=E:A<m&&(y+=2*E)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const M=this._sizeLods[i],L=3*M*(i>x-Es?i-x+Es:0),b=4*(this._cubeSize-M);xo(e,L,b,3*M,2*M),l.setRenderTarget(e),l.render(u,Ha)}}function C_(s){const t=[],e=[],n=[];let i=s;const r=s-Es+1+Ph.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Es?l=Ph[o-s+Es-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),x=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let b=0;b<f;b++){const A=b%3*2/3-1,N=b>2?0:-1,E=[A,N,0,A+2/3,N,0,A+2/3,N+1,0,A,N,0,A+2/3,N+1,0,A,N+1,0];y.set(E,_*g*b),x.set(d,m*g*b);const v=[b,b,b,b,b,b];M.set(v,p*g*b)}const L=new Re;L.setAttribute("position",new Ve(y,_)),L.setAttribute("uv",new Ve(x,m)),L.setAttribute("faceIndex",new Ve(M,p)),t.push(L),i>Es&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Nh(s,t,e){const n=new Xi(s,t,e);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function L_(s,t,e){const n=new Float32Array(Hi),i=new I(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:wc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Uh(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Oh(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function wc(){return`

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
	`}function P_(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===pl||l===ml,h=l===Ns||l===Us;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Jl(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Jl(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function D_(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Bi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function I_(s,t,e,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let x=0,M=y.length;x<M;x+=3){const L=y[x+0],b=y[x+1],A=y[x+2];d.push(L,b,b,A,A,L)}}else if(g!==void 0){const y=g.array;_=g.version;for(let x=0,M=y.length/3-1;x<M;x+=3){const L=x+0,b=x+1,A=x+2;d.push(L,b,b,A,A,L)}}else return;const m=new(Uu(d)?zu:ku)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function N_(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*_[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function U_(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function O_(s,t,e){const n=new WeakMap,i=new de;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let E=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let M=a.attributes.position.count*x,L=1;M>t.maxTextureSize&&(L=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const b=new Float32Array(M*L*4*u),A=new Ou(b,M,L,u);A.type=Pn,A.needsUpdate=!0;const N=x*4;for(let v=0;v<u;v++){const w=m[v],D=p[v],U=y[v],O=M*L*4*v;for(let B=0;B<w.count;B++){const S=B*N;f===!0&&(i.fromBufferAttribute(w,B),b[O+S+0]=i.x,b[O+S+1]=i.y,b[O+S+2]=i.z,b[O+S+3]=0),g===!0&&(i.fromBufferAttribute(D,B),b[O+S+4]=i.x,b[O+S+5]=i.y,b[O+S+6]=i.z,b[O+S+7]=0),_===!0&&(i.fromBufferAttribute(U,B),b[O+S+8]=i.x,b[O+S+9]=i.y,b[O+S+10]=i.z,b[O+S+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new mt(M,L)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function F_(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const dd=new Ue,Fh=new $u(1,1),fd=new Ou,pd=new ep,md=new Vu,Bh=[],kh=[],zh=new Float32Array(16),Hh=new Float32Array(9),Gh=new Float32Array(4);function Ys(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Bh[i];if(r===void 0&&(r=new Float32Array(i),Bh[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Oe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Fe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ia(s,t){let e=kh[t];e===void 0&&(e=new Int32Array(t),kh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function B_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function k_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2fv(this.addr,t),Fe(e,t)}}function z_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;s.uniform3fv(this.addr,t),Fe(e,t)}}function H_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4fv(this.addr,t),Fe(e,t)}}function G_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;Gh.set(n),s.uniformMatrix2fv(this.addr,!1,Gh),Fe(e,n)}}function V_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;Hh.set(n),s.uniformMatrix3fv(this.addr,!1,Hh),Fe(e,n)}}function W_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;zh.set(n),s.uniformMatrix4fv(this.addr,!1,zh),Fe(e,n)}}function X_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Y_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2iv(this.addr,t),Fe(e,t)}}function q_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3iv(this.addr,t),Fe(e,t)}}function j_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4iv(this.addr,t),Fe(e,t)}}function K_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Z_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2uiv(this.addr,t),Fe(e,t)}}function J_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3uiv(this.addr,t),Fe(e,t)}}function $_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4uiv(this.addr,t),Fe(e,t)}}function Q_(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Fh.compareFunction=Iu,r=Fh):r=dd,e.setTexture2D(t||r,i)}function tv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||pd,i)}function ev(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||md,i)}function nv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||fd,i)}function iv(s){switch(s){case 5126:return B_;case 35664:return k_;case 35665:return z_;case 35666:return H_;case 35674:return G_;case 35675:return V_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return Y_;case 35668:case 35672:return q_;case 35669:case 35673:return j_;case 5125:return K_;case 36294:return Z_;case 36295:return J_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}function sv(s,t){s.uniform1fv(this.addr,t)}function rv(s,t){const e=Ys(t,this.size,2);s.uniform2fv(this.addr,e)}function ov(s,t){const e=Ys(t,this.size,3);s.uniform3fv(this.addr,e)}function av(s,t){const e=Ys(t,this.size,4);s.uniform4fv(this.addr,e)}function lv(s,t){const e=Ys(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function cv(s,t){const e=Ys(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function hv(s,t){const e=Ys(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function uv(s,t){s.uniform1iv(this.addr,t)}function dv(s,t){s.uniform2iv(this.addr,t)}function fv(s,t){s.uniform3iv(this.addr,t)}function pv(s,t){s.uniform4iv(this.addr,t)}function mv(s,t){s.uniform1uiv(this.addr,t)}function gv(s,t){s.uniform2uiv(this.addr,t)}function _v(s,t){s.uniform3uiv(this.addr,t)}function vv(s,t){s.uniform4uiv(this.addr,t)}function Mv(s,t,e){const n=this.cache,i=t.length,r=ia(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||dd,r[o])}function xv(s,t,e){const n=this.cache,i=t.length,r=ia(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||pd,r[o])}function yv(s,t,e){const n=this.cache,i=t.length,r=ia(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||md,r[o])}function Sv(s,t,e){const n=this.cache,i=t.length,r=ia(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||fd,r[o])}function bv(s){switch(s){case 5126:return sv;case 35664:return rv;case 35665:return ov;case 35666:return av;case 35674:return lv;case 35675:return cv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return dv;case 35668:case 35672:return fv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return _v;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return Sv}}class Tv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=iv(e.type)}}class Ev{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bv(e.type)}}class Av{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Ya=/(\w+)(\])?(\[|\.)?/g;function Vh(s,t){s.seq.push(t),s.map[t.id]=t}function wv(s,t,e){const n=s.name,i=n.length;for(Ya.lastIndex=0;;){const r=Ya.exec(n),o=Ya.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Vh(e,c===void 0?new Tv(a,s,t):new Ev(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Av(a),Vh(e,u)),e=u}}}class Oo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);wv(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Wh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Rv=37297;let Cv=0;function Lv(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Xh=new ee;function Pv(s){ae._getMatrix(Xh,ae.workingColorSpace,s);const t=`mat3( ${Xh.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(s)){case Go:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Yh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Lv(s.getShaderSource(t),o)}else return i}function Dv(s,t){const e=Pv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Iv(s,t){let e;switch(t){case uf:e="Linear";break;case df:e="Reinhard";break;case ff:e="Cineon";break;case Mu:e="ACESFilmic";break;case mf:e="AgX";break;case gf:e="Neutral";break;case pf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const yo=new I;function Nv(){ae.getLuminanceCoefficients(yo);const s=yo.x.toFixed(4),t=yo.y.toFixed(4),e=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function Ov(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fv(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function dr(s){return s!==""}function qh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(s){return s.replace(Bv,zv)}const kv=new Map;function zv(s,t){let e=ie[t];if(e===void 0){const n=kv.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $l(e)}const Hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(s){return s.replace(Hv,Gv)}function Gv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Vv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===_u?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Vd?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function Wv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ns:case Us:t="ENVMAP_TYPE_CUBE";break;case ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xv(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Us:t="ENVMAP_MODE_REFRACTION";break}return t}function Yv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case vu:t="ENVMAP_BLENDING_MULTIPLY";break;case cf:t="ENVMAP_BLENDING_MIX";break;case hf:t="ENVMAP_BLENDING_ADD";break}return t}function qv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function jv(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Vv(e),c=Wv(e),h=Xv(e),u=Yv(e),d=qv(e),f=Uv(e),g=Ov(r),_=i.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),p.length>0&&(p+=`
`)):(m=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),p=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?ie.tonemapping_pars_fragment:"",e.toneMapping!==Ai?Iv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Dv("linearToOutputTexel",e.outputColorSpace),Nv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dr).join(`
`)),o=$l(o),o=qh(o,e),o=jh(o,e),a=$l(a),a=qh(a,e),a=jh(a,e),o=Kh(o),a=Kh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+o,M=y+p+a,L=Wh(i,i.VERTEX_SHADER,x),b=Wh(i,i.FRAGMENT_SHADER,M);i.attachShader(_,L),i.attachShader(_,b),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(w){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(L).trim(),O=i.getShaderInfoLog(b).trim();let B=!0,S=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,L,b);else{const j=Yh(i,L,"vertex"),k=Yh(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+j+`
`+k)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||O==="")&&(S=!1);S&&(w.diagnostics={runnable:B,programLog:D,vertexShader:{log:U,prefix:m},fragmentShader:{log:O,prefix:p}})}i.deleteShader(L),i.deleteShader(b),N=new Oo(i,_),E=Fv(i,_)}let N;this.getUniforms=function(){return N===void 0&&A(this),N};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,Rv)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=b,this}let Kv=0;class Zv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Jv(t),e.set(t,n)),n}}class Jv{constructor(t){this.id=Kv++,this.code=t,this.usedTimes=0}}function $v(s,t,e,n,i,r,o){const a=new Fu,l=new Zv,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,v,w,D,U){const O=D.fog,B=U.geometry,S=E.isMeshStandardMaterial?D.environment:null,j=(E.isMeshStandardMaterial?e:t).get(E.envMap||S),k=j&&j.mapping===ta?j.image.height:null,K=g[E.type];E.precision!==null&&(f=i.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const F=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,W=F!==void 0?F.length:0;let st=0;B.morphAttributes.position!==void 0&&(st=1),B.morphAttributes.normal!==void 0&&(st=2),B.morphAttributes.color!==void 0&&(st=3);let ft,G,$,pt;if(K){const Jt=Fn[K];ft=Jt.vertexShader,G=Jt.fragmentShader}else ft=E.vertexShader,G=E.fragmentShader,l.update(E),$=l.getVertexShaderID(E),pt=l.getFragmentShaderID(E);const z=s.getRenderTarget(),at=s.state.buffers.depth.getReversed(),gt=U.isInstancedMesh===!0,et=U.isBatchedMesh===!0,Et=!!E.map,nt=!!E.matcap,ct=!!j,P=!!E.aoMap,Tt=!!E.lightMap,dt=!!E.bumpMap,yt=!!E.normalMap,lt=!!E.displacementMap,It=!!E.emissiveMap,_t=!!E.metalnessMap,C=!!E.roughnessMap,T=E.anisotropy>0,X=E.clearcoat>0,tt=E.dispersion>0,Q=E.iridescence>0,it=E.sheen>0,Pt=E.transmission>0,St=T&&!!E.anisotropyMap,bt=X&&!!E.clearcoatMap,Xt=X&&!!E.clearcoatNormalMap,ht=X&&!!E.clearcoatRoughnessMap,vt=Q&&!!E.iridescenceMap,zt=Q&&!!E.iridescenceThicknessMap,Ht=it&&!!E.sheenColorMap,wt=it&&!!E.sheenRoughnessMap,te=!!E.specularMap,Kt=!!E.specularColorMap,le=!!E.specularIntensityMap,H=Pt&&!!E.transmissionMap,At=Pt&&!!E.thicknessMap,rt=!!E.gradientMap,q=!!E.alphaMap,ut=E.alphaTest>0,ot=!!E.alphaHash,Ot=!!E.extensions;let Dt=Ai;E.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Dt=s.toneMapping);const qt={shaderID:K,shaderType:E.type,shaderName:E.name,vertexShader:ft,fragmentShader:G,defines:E.defines,customVertexShaderID:$,customFragmentShaderID:pt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:et,batchingColor:et&&U._colorsTexture!==null,instancing:gt,instancingColor:gt&&U.instanceColor!==null,instancingMorph:gt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:z===null?s.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Je,alphaToCoverage:!!E.alphaToCoverage,map:Et,matcap:nt,envMap:ct,envMapMode:ct&&j.mapping,envMapCubeUVHeight:k,aoMap:P,lightMap:Tt,bumpMap:dt,normalMap:yt,displacementMap:d&&lt,emissiveMap:It,normalMapObjectSpace:yt&&E.normalMapType===Sf,normalMapTangentSpace:yt&&E.normalMapType===Du,metalnessMap:_t,roughnessMap:C,anisotropy:T,anisotropyMap:St,clearcoat:X,clearcoatMap:bt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:ht,dispersion:tt,iridescence:Q,iridescenceMap:vt,iridescenceThicknessMap:zt,sheen:it,sheenColorMap:Ht,sheenRoughnessMap:wt,specularMap:te,specularColorMap:Kt,specularIntensityMap:le,transmission:Pt,transmissionMap:H,thicknessMap:At,gradientMap:rt,opaque:E.transparent===!1&&E.blending===ws&&E.alphaToCoverage===!1,alphaMap:q,alphaTest:ut,alphaHash:ot,combine:E.combine,mapUv:Et&&_(E.map.channel),aoMapUv:P&&_(E.aoMap.channel),lightMapUv:Tt&&_(E.lightMap.channel),bumpMapUv:dt&&_(E.bumpMap.channel),normalMapUv:yt&&_(E.normalMap.channel),displacementMapUv:lt&&_(E.displacementMap.channel),emissiveMapUv:It&&_(E.emissiveMap.channel),metalnessMapUv:_t&&_(E.metalnessMap.channel),roughnessMapUv:C&&_(E.roughnessMap.channel),anisotropyMapUv:St&&_(E.anisotropyMap.channel),clearcoatMapUv:bt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:wt&&_(E.sheenRoughnessMap.channel),specularMapUv:te&&_(E.specularMap.channel),specularColorMapUv:Kt&&_(E.specularColorMap.channel),specularIntensityMapUv:le&&_(E.specularIntensityMap.channel),transmissionMapUv:H&&_(E.transmissionMap.channel),thicknessMapUv:At&&_(E.thicknessMap.channel),alphaMapUv:q&&_(E.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(yt||T),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Et||q),fog:!!O,useFog:E.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:at,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:st,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:Dt,decodeVideoTexture:Et&&E.map.isVideoTexture===!0&&ae.getTransfer(E.map.colorSpace)===_e,decodeVideoTextureEmissive:It&&E.emissiveMap.isVideoTexture===!0&&ae.getTransfer(E.emissiveMap.colorSpace)===_e,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ke,flipSided:E.side===Xe,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ot&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&E.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function p(E){const v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(const w in E.defines)v.push(w),v.push(E.defines[w]);return E.isRawShaderMaterial===!1&&(y(v,E),x(v,E),v.push(s.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function y(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function x(E,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){const v=g[E.type];let w;if(v){const D=Fn[v];w=pp.clone(D.uniforms)}else w=E.uniforms;return w}function L(E,v){let w;for(let D=0,U=h.length;D<U;D++){const O=h[D];if(O.cacheKey===v){w=O,++w.usedTimes;break}}return w===void 0&&(w=new jv(s,v,E,r),h.push(w)),w}function b(E){if(--E.usedTimes===0){const v=h.indexOf(E);h[v]=h[h.length-1],h.pop(),E.destroy()}}function A(E){l.remove(E)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:L,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:N}}function Qv(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function tM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Jh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function $h(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||tM),n.length>1&&n.sort(d||Jh),i.length>1&&i.sort(d||Jh)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function eM(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new $h,s.set(n,[o])):i>=r.length?(o=new $h,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function nM(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new kt};break;case"SpotLight":e={position:new I,direction:new I,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function iM(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let sM=0;function rM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function oM(s){const t=new nM,e=iM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,r=new Yt,o=new Yt;function a(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,y=0,x=0,M=0,L=0,b=0,A=0;c.sort(rM);for(let E=0,v=c.length;E<v;E++){const w=c[E],D=w.color,U=w.intensity,O=w.distance,B=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=D.r*U,u+=D.g*U,d+=D.b*U;else if(w.isLightProbe){for(let S=0;S<9;S++)n.probe[S].addScaledVector(w.sh.coefficients[S],U);A++}else if(w.isDirectionalLight){const S=t.get(w);if(S.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const j=w.shadow,k=e.get(w);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=w.shadow.matrix,y++}n.directional[f]=S,f++}else if(w.isSpotLight){const S=t.get(w);S.position.setFromMatrixPosition(w.matrixWorld),S.color.copy(D).multiplyScalar(U),S.distance=O,S.coneCos=Math.cos(w.angle),S.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),S.decay=w.decay,n.spot[_]=S;const j=w.shadow;if(w.map&&(n.spotLightMap[L]=w.map,L++,j.updateMatrices(w),w.castShadow&&b++),n.spotLightMatrix[_]=j.matrix,w.castShadow){const k=e.get(w);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=B,M++}_++}else if(w.isRectAreaLight){const S=t.get(w);S.color.copy(D).multiplyScalar(U),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=S,m++}else if(w.isPointLight){const S=t.get(w);if(S.color.copy(w.color).multiplyScalar(w.intensity),S.distance=w.distance,S.decay=w.decay,w.castShadow){const j=w.shadow,k=e.get(w);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,k.shadowCameraNear=j.camera.near,k.shadowCameraFar=j.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=w.shadow.matrix,x++}n.point[g]=S,g++}else if(w.isHemisphereLight){const S=t.get(w);S.skyColor.copy(w.color).multiplyScalar(U),S.groundColor.copy(w.groundColor).multiplyScalar(U),n.hemi[p]=S,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const N=n.hash;(N.directionalLength!==f||N.pointLength!==g||N.spotLength!==_||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==y||N.numPointShadows!==x||N.numSpotShadows!==M||N.numSpotMaps!==L||N.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+L-b,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,N.directionalLength=f,N.pointLength=g,N.spotLength=_,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=y,N.numPointShadows=x,N.numSpotShadows=M,N.numSpotMaps=L,N.numLightProbes=A,n.version=sM++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const x=c[p];if(x.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),u++}else if(x.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Qh(s){const t=new oM(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function aM(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Qh(s),t.set(i,[a])):r>=o.length?(a=new Qh(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const lM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cM=`uniform sampler2D shadow_pass;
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
}`;function hM(s,t,e){let n=new mc;const i=new mt,r=new mt,o=new de,a=new cm({depthPacking:yf}),l=new hm,c={},h=e.maxTextureSize,u={[li]:Xe,[Xe]:li,[Ke]:Ke},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:lM,fragmentShader:cM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Re;g.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ct(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_u;let p=this.type;this.render=function(b,A,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const E=s.getRenderTarget(),v=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Ei),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=p!==ti&&this.type===ti,O=p===ti&&this.type!==ti;for(let B=0,S=b.length;B<S;B++){const j=b[B],k=j.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const K=k.getFrameExtents();if(i.multiply(K),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/K.x),i.x=r.x*K.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/K.y),i.y=r.y*K.y,k.mapSize.y=r.y)),k.map===null||U===!0||O===!0){const W=this.type!==ti?{minFilter:rn,magFilter:rn}:{};k.map!==null&&k.map.dispose(),k.map=new Xi(i.x,i.y,W),k.map.texture.name=j.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();const F=k.getViewportCount();for(let W=0;W<F;W++){const st=k.getViewport(W);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),D.viewport(o),k.updateMatrices(j,W),n=k.getFrustum(),M(A,N,k.camera,j,this.type)}k.isPointLightShadow!==!0&&this.type===ti&&y(k,N),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(E,v,w)};function y(b,A){const N=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Xi(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(A,null,N,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(A,null,N,f,_,null)}function x(b,A,N,E){let v=null;const w=N.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)v=w;else if(v=N.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const D=v.uuid,U=A.uuid;let O=c[D];O===void 0&&(O={},c[D]=O);let B=O[U];B===void 0&&(B=v.clone(),O[U]=B,A.addEventListener("dispose",L)),v=B}if(v.visible=A.visible,v.wireframe=A.wireframe,E===ti?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,N.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const D=s.properties.get(v);D.light=N}return v}function M(b,A,N,E,v){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===ti)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,b.matrixWorld);const U=t.update(b),O=b.material;if(Array.isArray(O)){const B=U.groups;for(let S=0,j=B.length;S<j;S++){const k=B[S],K=O[k.materialIndex];if(K&&K.visible){const F=x(b,K,E,v);b.onBeforeShadow(s,b,A,N,U,F,k),s.renderBufferDirect(N,null,U,F,b,k),b.onAfterShadow(s,b,A,N,U,F,k)}}}else if(O.visible){const B=x(b,O,E,v);b.onBeforeShadow(s,b,A,N,U,B,null),s.renderBufferDirect(N,null,U,B,b,null),b.onAfterShadow(s,b,A,N,U,B,null)}}const D=b.children;for(let U=0,O=D.length;U<O;U++)M(D[U],A,N,E,v)}function L(b){b.target.removeEventListener("dispose",L);for(const N in c){const E=c[N],v=b.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}const uM={[al]:ll,[cl]:dl,[hl]:fl,[Is]:ul,[ll]:al,[dl]:cl,[fl]:hl,[ul]:Is};function dM(s,t){function e(){let H=!1;const At=new de;let rt=null;const q=new de(0,0,0,0);return{setMask:function(ut){rt!==ut&&!H&&(s.colorMask(ut,ut,ut,ut),rt=ut)},setLocked:function(ut){H=ut},setClear:function(ut,ot,Ot,Dt,qt){qt===!0&&(ut*=Dt,ot*=Dt,Ot*=Dt),At.set(ut,ot,Ot,Dt),q.equals(At)===!1&&(s.clearColor(ut,ot,Ot,Dt),q.copy(At))},reset:function(){H=!1,rt=null,q.set(-1,0,0,0)}}}function n(){let H=!1,At=!1,rt=null,q=null,ut=null;return{setReversed:function(ot){if(At!==ot){const Ot=t.get("EXT_clip_control");At?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);const Dt=ut;ut=null,this.setClear(Dt)}At=ot},getReversed:function(){return At},setTest:function(ot){ot?z(s.DEPTH_TEST):at(s.DEPTH_TEST)},setMask:function(ot){rt!==ot&&!H&&(s.depthMask(ot),rt=ot)},setFunc:function(ot){if(At&&(ot=uM[ot]),q!==ot){switch(ot){case al:s.depthFunc(s.NEVER);break;case ll:s.depthFunc(s.ALWAYS);break;case cl:s.depthFunc(s.LESS);break;case Is:s.depthFunc(s.LEQUAL);break;case hl:s.depthFunc(s.EQUAL);break;case ul:s.depthFunc(s.GEQUAL);break;case dl:s.depthFunc(s.GREATER);break;case fl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}q=ot}},setLocked:function(ot){H=ot},setClear:function(ot){ut!==ot&&(At&&(ot=1-ot),s.clearDepth(ot),ut=ot)},reset:function(){H=!1,rt=null,q=null,ut=null,At=!1}}}function i(){let H=!1,At=null,rt=null,q=null,ut=null,ot=null,Ot=null,Dt=null,qt=null;return{setTest:function(Jt){H||(Jt?z(s.STENCIL_TEST):at(s.STENCIL_TEST))},setMask:function(Jt){At!==Jt&&!H&&(s.stencilMask(Jt),At=Jt)},setFunc:function(Jt,ce,Ce){(rt!==Jt||q!==ce||ut!==Ce)&&(s.stencilFunc(Jt,ce,Ce),rt=Jt,q=ce,ut=Ce)},setOp:function(Jt,ce,Ce){(ot!==Jt||Ot!==ce||Dt!==Ce)&&(s.stencilOp(Jt,ce,Ce),ot=Jt,Ot=ce,Dt=Ce)},setLocked:function(Jt){H=Jt},setClear:function(Jt){qt!==Jt&&(s.clearStencil(Jt),qt=Jt)},reset:function(){H=!1,At=null,rt=null,q=null,ut=null,ot=null,Ot=null,Dt=null,qt=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,x=null,M=null,L=null,b=null,A=new kt(0,0,0),N=0,E=!1,v=null,w=null,D=null,U=null,O=null;const B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let S=!1,j=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(k)[1]),S=j>=1):k.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),S=j>=2);let K=null,F={};const W=s.getParameter(s.SCISSOR_BOX),st=s.getParameter(s.VIEWPORT),ft=new de().fromArray(W),G=new de().fromArray(st);function $(H,At,rt,q){const ut=new Uint8Array(4),ot=s.createTexture();s.bindTexture(H,ot),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ot=0;Ot<rt;Ot++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(At,0,s.RGBA,1,1,q,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(At+Ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return ot}const pt={};pt[s.TEXTURE_2D]=$(s.TEXTURE_2D,s.TEXTURE_2D,1),pt[s.TEXTURE_CUBE_MAP]=$(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[s.TEXTURE_2D_ARRAY]=$(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pt[s.TEXTURE_3D]=$(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(s.DEPTH_TEST),o.setFunc(Is),dt(!1),yt(Lc),z(s.CULL_FACE),P(Ei);function z(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function at(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function gt(H,At){return u[H]!==At?(s.bindFramebuffer(H,At),u[H]=At,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=At),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=At),!0):!1}function et(H,At){let rt=f,q=!1;if(H){rt=d.get(At),rt===void 0&&(rt=[],d.set(At,rt));const ut=H.textures;if(rt.length!==ut.length||rt[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,Ot=ut.length;ot<Ot;ot++)rt[ot]=s.COLOR_ATTACHMENT0+ot;rt.length=ut.length,q=!0}}else rt[0]!==s.BACK&&(rt[0]=s.BACK,q=!0);q&&s.drawBuffers(rt)}function Et(H){return g!==H?(s.useProgram(H),g=H,!0):!1}const nt={[zi]:s.FUNC_ADD,[Xd]:s.FUNC_SUBTRACT,[Yd]:s.FUNC_REVERSE_SUBTRACT};nt[qd]=s.MIN,nt[jd]=s.MAX;const ct={[Kd]:s.ZERO,[Zd]:s.ONE,[Jd]:s.SRC_COLOR,[rl]:s.SRC_ALPHA,[sf]:s.SRC_ALPHA_SATURATE,[ef]:s.DST_COLOR,[Qd]:s.DST_ALPHA,[$d]:s.ONE_MINUS_SRC_COLOR,[ol]:s.ONE_MINUS_SRC_ALPHA,[nf]:s.ONE_MINUS_DST_COLOR,[tf]:s.ONE_MINUS_DST_ALPHA,[rf]:s.CONSTANT_COLOR,[of]:s.ONE_MINUS_CONSTANT_COLOR,[af]:s.CONSTANT_ALPHA,[lf]:s.ONE_MINUS_CONSTANT_ALPHA};function P(H,At,rt,q,ut,ot,Ot,Dt,qt,Jt){if(H===Ei){_===!0&&(at(s.BLEND),_=!1);return}if(_===!1&&(z(s.BLEND),_=!0),H!==Wd){if(H!==m||Jt!==E){if((p!==zi||M!==zi)&&(s.blendEquation(s.FUNC_ADD),p=zi,M=zi),Jt)switch(H){case ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pc:s.blendFunc(s.ONE,s.ONE);break;case Dc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ic:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Dc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ic:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,x=null,L=null,b=null,A.set(0,0,0),N=0,m=H,E=Jt}return}ut=ut||At,ot=ot||rt,Ot=Ot||q,(At!==p||ut!==M)&&(s.blendEquationSeparate(nt[At],nt[ut]),p=At,M=ut),(rt!==y||q!==x||ot!==L||Ot!==b)&&(s.blendFuncSeparate(ct[rt],ct[q],ct[ot],ct[Ot]),y=rt,x=q,L=ot,b=Ot),(Dt.equals(A)===!1||qt!==N)&&(s.blendColor(Dt.r,Dt.g,Dt.b,qt),A.copy(Dt),N=qt),m=H,E=!1}function Tt(H,At){H.side===Ke?at(s.CULL_FACE):z(s.CULL_FACE);let rt=H.side===Xe;At&&(rt=!rt),dt(rt),H.blending===ws&&H.transparent===!1?P(Ei):P(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const q=H.stencilWrite;a.setTest(q),q&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),It(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?z(s.SAMPLE_ALPHA_TO_COVERAGE):at(s.SAMPLE_ALPHA_TO_COVERAGE)}function dt(H){v!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),v=H)}function yt(H){H!==Hd?(z(s.CULL_FACE),H!==w&&(H===Lc?s.cullFace(s.BACK):H===Gd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):at(s.CULL_FACE),w=H}function lt(H){H!==D&&(S&&s.lineWidth(H),D=H)}function It(H,At,rt){H?(z(s.POLYGON_OFFSET_FILL),(U!==At||O!==rt)&&(s.polygonOffset(At,rt),U=At,O=rt)):at(s.POLYGON_OFFSET_FILL)}function _t(H){H?z(s.SCISSOR_TEST):at(s.SCISSOR_TEST)}function C(H){H===void 0&&(H=s.TEXTURE0+B-1),K!==H&&(s.activeTexture(H),K=H)}function T(H,At,rt){rt===void 0&&(K===null?rt=s.TEXTURE0+B-1:rt=K);let q=F[rt];q===void 0&&(q={type:void 0,texture:void 0},F[rt]=q),(q.type!==H||q.texture!==At)&&(K!==rt&&(s.activeTexture(rt),K=rt),s.bindTexture(H,At||pt[H]),q.type=H,q.texture=At)}function X(){const H=F[K];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function tt(){try{s.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{s.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function it(){try{s.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pt(){try{s.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function St(){try{s.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(){try{s.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Xt(){try{s.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ht(){try{s.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{s.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function zt(){try{s.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ht(H){ft.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),ft.copy(H))}function wt(H){G.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),G.copy(H))}function te(H,At){let rt=c.get(At);rt===void 0&&(rt=new WeakMap,c.set(At,rt));let q=rt.get(H);q===void 0&&(q=s.getUniformBlockIndex(At,H.name),rt.set(H,q))}function Kt(H,At){const q=c.get(At).get(H);l.get(At)!==q&&(s.uniformBlockBinding(At,q,H.__bindingPointIndex),l.set(At,q))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},K=null,F={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,x=null,M=null,L=null,b=null,A=new kt(0,0,0),N=0,E=!1,v=null,w=null,D=null,U=null,O=null,ft.set(0,0,s.canvas.width,s.canvas.height),G.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:at,bindFramebuffer:gt,drawBuffers:et,useProgram:Et,setBlending:P,setMaterial:Tt,setFlipSided:dt,setCullFace:yt,setLineWidth:lt,setPolygonOffset:It,setScissorTest:_t,activeTexture:C,bindTexture:T,unbindTexture:X,compressedTexImage2D:tt,compressedTexImage3D:Q,texImage2D:vt,texImage3D:zt,updateUBOMapping:te,uniformBlockBinding:Kt,texStorage2D:Xt,texStorage3D:ht,texSubImage2D:it,texSubImage3D:Pt,compressedTexSubImage2D:St,compressedTexSubImage3D:bt,scissor:Ht,viewport:wt,reset:le}}function fM(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return f?new OffscreenCanvas(C,T):Er("canvas")}function _(C,T,X){let tt=1;const Q=_t(C);if((Q.width>X||Q.height>X)&&(tt=X/Math.max(Q.width,Q.height)),tt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const it=Math.floor(tt*Q.width),Pt=Math.floor(tt*Q.height);u===void 0&&(u=g(it,Pt));const St=T?g(it,Pt):u;return St.width=it,St.height=Pt,St.getContext("2d").drawImage(C,0,0,it,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+it+"x"+Pt+")."),St}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(C,T,X,tt,Q=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let it=T;if(T===s.RED&&(X===s.FLOAT&&(it=s.R32F),X===s.HALF_FLOAT&&(it=s.R16F),X===s.UNSIGNED_BYTE&&(it=s.R8)),T===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(it=s.R8UI),X===s.UNSIGNED_SHORT&&(it=s.R16UI),X===s.UNSIGNED_INT&&(it=s.R32UI),X===s.BYTE&&(it=s.R8I),X===s.SHORT&&(it=s.R16I),X===s.INT&&(it=s.R32I)),T===s.RG&&(X===s.FLOAT&&(it=s.RG32F),X===s.HALF_FLOAT&&(it=s.RG16F),X===s.UNSIGNED_BYTE&&(it=s.RG8)),T===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(it=s.RG8UI),X===s.UNSIGNED_SHORT&&(it=s.RG16UI),X===s.UNSIGNED_INT&&(it=s.RG32UI),X===s.BYTE&&(it=s.RG8I),X===s.SHORT&&(it=s.RG16I),X===s.INT&&(it=s.RG32I)),T===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(it=s.RGB8UI),X===s.UNSIGNED_SHORT&&(it=s.RGB16UI),X===s.UNSIGNED_INT&&(it=s.RGB32UI),X===s.BYTE&&(it=s.RGB8I),X===s.SHORT&&(it=s.RGB16I),X===s.INT&&(it=s.RGB32I)),T===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),X===s.UNSIGNED_INT&&(it=s.RGBA32UI),X===s.BYTE&&(it=s.RGBA8I),X===s.SHORT&&(it=s.RGBA16I),X===s.INT&&(it=s.RGBA32I)),T===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),T===s.RGBA){const Pt=Q?Go:ae.getTransfer(tt);X===s.FLOAT&&(it=s.RGBA32F),X===s.HALF_FLOAT&&(it=s.RGBA16F),X===s.UNSIGNED_BYTE&&(it=Pt===_e?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function M(C,T){let X;return C?T===null||T===Wi||T===Os?X=s.DEPTH24_STENCIL8:T===Pn?X=s.DEPTH32F_STENCIL8:T===Sr&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Wi||T===Os?X=s.DEPTH_COMPONENT24:T===Pn?X=s.DEPTH_COMPONENT32F:T===Sr&&(X=s.DEPTH_COMPONENT16),X}function L(C,T){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==rn&&C.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function b(C){const T=C.target;T.removeEventListener("dispose",b),N(T),T.isVideoTexture&&h.delete(T)}function A(C){const T=C.target;T.removeEventListener("dispose",A),v(T)}function N(C){const T=n.get(C);if(T.__webglInit===void 0)return;const X=C.source,tt=d.get(X);if(tt){const Q=tt[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(C),Object.keys(tt).length===0&&d.delete(X)}n.remove(C)}function E(C){const T=n.get(C);s.deleteTexture(T.__webglTexture);const X=C.source,tt=d.get(X);delete tt[T.__cacheKey],o.memory.textures--}function v(C){const T=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(T.__webglFramebuffer[tt]))for(let Q=0;Q<T.__webglFramebuffer[tt].length;Q++)s.deleteFramebuffer(T.__webglFramebuffer[tt][Q]);else s.deleteFramebuffer(T.__webglFramebuffer[tt]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[tt])}else{if(Array.isArray(T.__webglFramebuffer))for(let tt=0;tt<T.__webglFramebuffer.length;tt++)s.deleteFramebuffer(T.__webglFramebuffer[tt]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let tt=0;tt<T.__webglColorRenderbuffer.length;tt++)T.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[tt]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const X=C.textures;for(let tt=0,Q=X.length;tt<Q;tt++){const it=n.get(X[tt]);it.__webglTexture&&(s.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(X[tt])}n.remove(C)}let w=0;function D(){w=0}function U(){const C=w;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),w+=1,C}function O(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function B(C,T){const X=n.get(C);if(C.isVideoTexture&&lt(C),C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){const tt=C.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(X,C,T);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+T)}function S(C,T){const X=n.get(C);if(C.version>0&&X.__version!==C.version){G(X,C,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+T)}function j(C,T){const X=n.get(C);if(C.version>0&&X.__version!==C.version){G(X,C,T);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+T)}function k(C,T){const X=n.get(C);if(C.version>0&&X.__version!==C.version){$(X,C,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+T)}const K={[Vi]:s.REPEAT,[Si]:s.CLAMP_TO_EDGE,[Ho]:s.MIRRORED_REPEAT},F={[rn]:s.NEAREST,[yu]:s.NEAREST_MIPMAP_NEAREST,[ur]:s.NEAREST_MIPMAP_LINEAR,[gn]:s.LINEAR,[Lo]:s.LINEAR_MIPMAP_NEAREST,[si]:s.LINEAR_MIPMAP_LINEAR},W={[bf]:s.NEVER,[Cf]:s.ALWAYS,[Tf]:s.LESS,[Iu]:s.LEQUAL,[Ef]:s.EQUAL,[Rf]:s.GEQUAL,[Af]:s.GREATER,[wf]:s.NOTEQUAL};function st(C,T){if(T.type===Pn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===gn||T.magFilter===Lo||T.magFilter===ur||T.magFilter===si||T.minFilter===gn||T.minFilter===Lo||T.minFilter===ur||T.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,K[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,K[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,K[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,F[T.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,F[T.minFilter]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,W[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===rn||T.minFilter!==ur&&T.minFilter!==si||T.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ft(C,T){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",b));const tt=T.source;let Q=d.get(tt);Q===void 0&&(Q={},d.set(tt,Q));const it=O(T);if(it!==C.__cacheKey){Q[it]===void 0&&(Q[it]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),Q[it].usedTimes++;const Pt=Q[C.__cacheKey];Pt!==void 0&&(Q[C.__cacheKey].usedTimes--,Pt.usedTimes===0&&E(T)),C.__cacheKey=it,C.__webglTexture=Q[it].texture}return X}function G(C,T,X){let tt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(tt=s.TEXTURE_3D);const Q=ft(C,T),it=T.source;e.bindTexture(tt,C.__webglTexture,s.TEXTURE0+X);const Pt=n.get(it);if(it.version!==Pt.__version||Q===!0){e.activeTexture(s.TEXTURE0+X);const St=ae.getPrimaries(ae.workingColorSpace),bt=T.colorSpace===xi?null:ae.getPrimaries(T.colorSpace),Xt=T.colorSpace===xi||St===bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let ht=_(T.image,!1,i.maxTextureSize);ht=It(T,ht);const vt=r.convert(T.format,T.colorSpace),zt=r.convert(T.type);let Ht=x(T.internalFormat,vt,zt,T.colorSpace,T.isVideoTexture);st(tt,T);let wt;const te=T.mipmaps,Kt=T.isVideoTexture!==!0,le=Pt.__version===void 0||Q===!0,H=it.dataReady,At=L(T,ht);if(T.isDepthTexture)Ht=M(T.format===Fs,T.type),le&&(Kt?e.texStorage2D(s.TEXTURE_2D,1,Ht,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,Ht,ht.width,ht.height,0,vt,zt,null));else if(T.isDataTexture)if(te.length>0){Kt&&le&&e.texStorage2D(s.TEXTURE_2D,At,Ht,te[0].width,te[0].height);for(let rt=0,q=te.length;rt<q;rt++)wt=te[rt],Kt?H&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,wt.width,wt.height,vt,zt,wt.data):e.texImage2D(s.TEXTURE_2D,rt,Ht,wt.width,wt.height,0,vt,zt,wt.data);T.generateMipmaps=!1}else Kt?(le&&e.texStorage2D(s.TEXTURE_2D,At,Ht,ht.width,ht.height),H&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht.width,ht.height,vt,zt,ht.data)):e.texImage2D(s.TEXTURE_2D,0,Ht,ht.width,ht.height,0,vt,zt,ht.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Kt&&le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,At,Ht,te[0].width,te[0].height,ht.depth);for(let rt=0,q=te.length;rt<q;rt++)if(wt=te[rt],T.format!==Sn)if(vt!==null)if(Kt){if(H)if(T.layerUpdates.size>0){const ut=Lh(wt.width,wt.height,T.format,T.type);for(const ot of T.layerUpdates){const Ot=wt.data.subarray(ot*ut/wt.data.BYTES_PER_ELEMENT,(ot+1)*ut/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,ot,wt.width,wt.height,1,vt,Ot)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,wt.width,wt.height,ht.depth,vt,wt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,Ht,wt.width,wt.height,ht.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?H&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,wt.width,wt.height,ht.depth,vt,zt,wt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,Ht,wt.width,wt.height,ht.depth,0,vt,zt,wt.data)}else{Kt&&le&&e.texStorage2D(s.TEXTURE_2D,At,Ht,te[0].width,te[0].height);for(let rt=0,q=te.length;rt<q;rt++)wt=te[rt],T.format!==Sn?vt!==null?Kt?H&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,wt.width,wt.height,vt,wt.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,Ht,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?H&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,wt.width,wt.height,vt,zt,wt.data):e.texImage2D(s.TEXTURE_2D,rt,Ht,wt.width,wt.height,0,vt,zt,wt.data)}else if(T.isDataArrayTexture)if(Kt){if(le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,At,Ht,ht.width,ht.height,ht.depth),H)if(T.layerUpdates.size>0){const rt=Lh(ht.width,ht.height,T.format,T.type);for(const q of T.layerUpdates){const ut=ht.data.subarray(q*rt/ht.data.BYTES_PER_ELEMENT,(q+1)*rt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,q,ht.width,ht.height,1,vt,zt,ut)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,vt,zt,ht.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,ht.width,ht.height,ht.depth,0,vt,zt,ht.data);else if(T.isData3DTexture)Kt?(le&&e.texStorage3D(s.TEXTURE_3D,At,Ht,ht.width,ht.height,ht.depth),H&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,vt,zt,ht.data)):e.texImage3D(s.TEXTURE_3D,0,Ht,ht.width,ht.height,ht.depth,0,vt,zt,ht.data);else if(T.isFramebufferTexture){if(le)if(Kt)e.texStorage2D(s.TEXTURE_2D,At,Ht,ht.width,ht.height);else{let rt=ht.width,q=ht.height;for(let ut=0;ut<At;ut++)e.texImage2D(s.TEXTURE_2D,ut,Ht,rt,q,0,vt,zt,null),rt>>=1,q>>=1}}else if(te.length>0){if(Kt&&le){const rt=_t(te[0]);e.texStorage2D(s.TEXTURE_2D,At,Ht,rt.width,rt.height)}for(let rt=0,q=te.length;rt<q;rt++)wt=te[rt],Kt?H&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,vt,zt,wt):e.texImage2D(s.TEXTURE_2D,rt,Ht,vt,zt,wt);T.generateMipmaps=!1}else if(Kt){if(le){const rt=_t(ht);e.texStorage2D(s.TEXTURE_2D,At,Ht,rt.width,rt.height)}H&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,zt,ht)}else e.texImage2D(s.TEXTURE_2D,0,Ht,vt,zt,ht);m(T)&&p(tt),Pt.__version=it.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function $(C,T,X){if(T.image.length!==6)return;const tt=ft(C,T),Q=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+X);const it=n.get(Q);if(Q.version!==it.__version||tt===!0){e.activeTexture(s.TEXTURE0+X);const Pt=ae.getPrimaries(ae.workingColorSpace),St=T.colorSpace===xi?null:ae.getPrimaries(T.colorSpace),bt=T.colorSpace===xi||Pt===St?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Xt=T.isCompressedTexture||T.image[0].isCompressedTexture,ht=T.image[0]&&T.image[0].isDataTexture,vt=[];for(let q=0;q<6;q++)!Xt&&!ht?vt[q]=_(T.image[q],!0,i.maxCubemapSize):vt[q]=ht?T.image[q].image:T.image[q],vt[q]=It(T,vt[q]);const zt=vt[0],Ht=r.convert(T.format,T.colorSpace),wt=r.convert(T.type),te=x(T.internalFormat,Ht,wt,T.colorSpace),Kt=T.isVideoTexture!==!0,le=it.__version===void 0||tt===!0,H=Q.dataReady;let At=L(T,zt);st(s.TEXTURE_CUBE_MAP,T);let rt;if(Xt){Kt&&le&&e.texStorage2D(s.TEXTURE_CUBE_MAP,At,te,zt.width,zt.height);for(let q=0;q<6;q++){rt=vt[q].mipmaps;for(let ut=0;ut<rt.length;ut++){const ot=rt[ut];T.format!==Sn?Ht!==null?Kt?H&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut,0,0,ot.width,ot.height,Ht,ot.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut,te,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut,0,0,ot.width,ot.height,Ht,wt,ot.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut,te,ot.width,ot.height,0,Ht,wt,ot.data)}}}else{if(rt=T.mipmaps,Kt&&le){rt.length>0&&At++;const q=_t(vt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,At,te,q.width,q.height)}for(let q=0;q<6;q++)if(ht){Kt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,vt[q].width,vt[q].height,Ht,wt,vt[q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,te,vt[q].width,vt[q].height,0,Ht,wt,vt[q].data);for(let ut=0;ut<rt.length;ut++){const Ot=rt[ut].image[q].image;Kt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut+1,0,0,Ot.width,Ot.height,Ht,wt,Ot.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut+1,te,Ot.width,Ot.height,0,Ht,wt,Ot.data)}}else{Kt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Ht,wt,vt[q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,te,Ht,wt,vt[q]);for(let ut=0;ut<rt.length;ut++){const ot=rt[ut];Kt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut+1,0,0,Ht,wt,ot.image[q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut+1,te,Ht,wt,ot.image[q])}}}m(T)&&p(s.TEXTURE_CUBE_MAP),it.__version=Q.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function pt(C,T,X,tt,Q,it){const Pt=r.convert(X.format,X.colorSpace),St=r.convert(X.type),bt=x(X.internalFormat,Pt,St,X.colorSpace),Xt=n.get(T),ht=n.get(X);if(ht.__renderTarget=T,!Xt.__hasExternalTextures){const vt=Math.max(1,T.width>>it),zt=Math.max(1,T.height>>it);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,it,bt,vt,zt,T.depth,0,Pt,St,null):e.texImage2D(Q,it,bt,vt,zt,0,Pt,St,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),yt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,Q,ht.__webglTexture,0,dt(T)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,Q,ht.__webglTexture,it),e.bindFramebuffer(s.FRAMEBUFFER,null)}function z(C,T,X){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){const tt=T.depthTexture,Q=tt&&tt.isDepthTexture?tt.type:null,it=M(T.stencilBuffer,Q),Pt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=dt(T);yt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St,it,T.width,T.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,St,it,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,it,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pt,s.RENDERBUFFER,C)}else{const tt=T.textures;for(let Q=0;Q<tt.length;Q++){const it=tt[Q],Pt=r.convert(it.format,it.colorSpace),St=r.convert(it.type),bt=x(it.internalFormat,Pt,St,it.colorSpace),Xt=dt(T);X&&yt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,bt,T.width,T.height):yt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt,bt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,bt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function at(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(T.depthTexture);tt.__renderTarget=T,(!tt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);const Q=tt.__webglTexture,it=dt(T);if(T.depthTexture.format===Rs)yt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(T.depthTexture.format===Fs)yt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function gt(C){const T=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const tt=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),tt){const Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,tt.removeEventListener("dispose",Q)};tt.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=tt}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");at(T.__webglFramebuffer,C)}else if(X){T.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[tt]),T.__webglDepthbuffer[tt]===void 0)T.__webglDepthbuffer[tt]=s.createRenderbuffer(),z(T.__webglDepthbuffer[tt],C,!1);else{const Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=T.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,it)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),z(T.__webglDepthbuffer,C,!1);else{const tt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function et(C,T,X){const tt=n.get(C);T!==void 0&&pt(tt.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&gt(C)}function Et(C){const T=C.texture,X=n.get(C),tt=n.get(T);C.addEventListener("dispose",A);const Q=C.textures,it=C.isWebGLCubeRenderTarget===!0,Pt=Q.length>1;if(Pt||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=T.version,o.memory.textures++),it){X.__webglFramebuffer=[];for(let St=0;St<6;St++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[St]=[];for(let bt=0;bt<T.mipmaps.length;bt++)X.__webglFramebuffer[St][bt]=s.createFramebuffer()}else X.__webglFramebuffer[St]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let St=0;St<T.mipmaps.length;St++)X.__webglFramebuffer[St]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Pt)for(let St=0,bt=Q.length;St<bt;St++){const Xt=n.get(Q[St]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&yt(C)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let St=0;St<Q.length;St++){const bt=Q[St];X.__webglColorRenderbuffer[St]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[St]);const Xt=r.convert(bt.format,bt.colorSpace),ht=r.convert(bt.type),vt=x(bt.internalFormat,Xt,ht,bt.colorSpace,C.isXRRenderTarget===!0),zt=dt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,zt,vt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,X.__webglColorRenderbuffer[St])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),z(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(it){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),st(s.TEXTURE_CUBE_MAP,T);for(let St=0;St<6;St++)if(T.mipmaps&&T.mipmaps.length>0)for(let bt=0;bt<T.mipmaps.length;bt++)pt(X.__webglFramebuffer[St][bt],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+St,bt);else pt(X.__webglFramebuffer[St],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(T)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let St=0,bt=Q.length;St<bt;St++){const Xt=Q[St],ht=n.get(Xt);e.bindTexture(s.TEXTURE_2D,ht.__webglTexture),st(s.TEXTURE_2D,Xt),pt(X.__webglFramebuffer,C,Xt,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,0),m(Xt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let St=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(St=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(St,tt.__webglTexture),st(St,T),T.mipmaps&&T.mipmaps.length>0)for(let bt=0;bt<T.mipmaps.length;bt++)pt(X.__webglFramebuffer[bt],C,T,s.COLOR_ATTACHMENT0,St,bt);else pt(X.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,St,0);m(T)&&p(St),e.unbindTexture()}C.depthBuffer&&gt(C)}function nt(C){const T=C.textures;for(let X=0,tt=T.length;X<tt;X++){const Q=T[X];if(m(Q)){const it=y(C),Pt=n.get(Q).__webglTexture;e.bindTexture(it,Pt),p(it),e.unbindTexture()}}}const ct=[],P=[];function Tt(C){if(C.samples>0){if(yt(C)===!1){const T=C.textures,X=C.width,tt=C.height;let Q=s.COLOR_BUFFER_BIT;const it=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pt=n.get(C),St=T.length>1;if(St)for(let bt=0;bt<T.length;bt++)e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let bt=0;bt<T.length;bt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),St){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[bt]);const Xt=n.get(T[bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xt,0)}s.blitFramebuffer(0,0,X,tt,0,0,X,tt,Q,s.NEAREST),l===!0&&(ct.length=0,P.length=0,ct.push(s.COLOR_ATTACHMENT0+bt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ct.push(it),P.push(it),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),St)for(let bt=0;bt<T.length;bt++){e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[bt]);const Xt=n.get(T[bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,Xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function dt(C){return Math.min(i.maxSamples,C.samples)}function yt(C){const T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function lt(C){const T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function It(C,T){const X=C.colorSpace,tt=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Je&&X!==xi&&(ae.getTransfer(X)===_e?(tt!==Sn||Q!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),T}function _t(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=B,this.setTexture2DArray=S,this.setTexture3D=j,this.setTextureCube=k,this.rebindTextures=et,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=yt}function pM(s,t){function e(n,i=xi){let r;const o=ae.getTransfer(i);if(n===ci)return s.UNSIGNED_BYTE;if(n===oc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ac)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Tu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Su)return s.BYTE;if(n===bu)return s.SHORT;if(n===Sr)return s.UNSIGNED_SHORT;if(n===rc)return s.INT;if(n===Wi)return s.UNSIGNED_INT;if(n===Pn)return s.FLOAT;if(n===Dr)return s.HALF_FLOAT;if(n===Eu)return s.ALPHA;if(n===Au)return s.RGB;if(n===Sn)return s.RGBA;if(n===wu)return s.LUMINANCE;if(n===Ru)return s.LUMINANCE_ALPHA;if(n===Rs)return s.DEPTH_COMPONENT;if(n===Fs)return s.DEPTH_STENCIL;if(n===lc)return s.RED;if(n===cc)return s.RED_INTEGER;if(n===Cu)return s.RG;if(n===hc)return s.RG_INTEGER;if(n===uc)return s.RGBA_INTEGER;if(n===Po||n===Do||n===Io||n===No)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===_l||n===vl||n===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xl||n===yl||n===Sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xl||n===yl)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bl||n===Tl||n===El||n===Al||n===wl||n===Rl||n===Cl||n===Ll||n===Pl||n===Dl||n===Il||n===Nl||n===Ul||n===Ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===Fl||n===Bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Uo)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lu||n===kl||n===zl||n===Hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const mM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gM=`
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

}`;class _M{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ue,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Gn({vertexShader:mM,fragmentShader:gM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ct(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vM extends Ji{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new _M,m=e.getContextAttributes();let p=null,y=null;const x=[],M=[],L=new mt;let b=null;const A=new sn;A.viewport=new de;const N=new sn;N.viewport=new de;const E=[A,N],v=new Cm;let w=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let $=x[G];return $===void 0&&($=new La,x[G]=$),$.getTargetRaySpace()},this.getControllerGrip=function(G){let $=x[G];return $===void 0&&($=new La,x[G]=$),$.getGripSpace()},this.getHand=function(G){let $=x[G];return $===void 0&&($=new La,x[G]=$),$.getHandSpace()};function U(G){const $=M.indexOf(G.inputSource);if($===-1)return;const pt=x[$];pt!==void 0&&(pt.update(G.inputSource,G.frame,c||o),pt.dispatchEvent({type:G.type,data:G.inputSource}))}function O(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",B);for(let G=0;G<x.length;G++){const $=M[G];$!==null&&(M[G]=null,x[G].disconnect($))}w=null,D=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,y=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",O),i.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,z=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=m.stencil?Fs:Rs,z=m.stencil?Os:Wi);const gt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(gt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Xi(d.textureWidth,d.textureHeight,{format:Sn,type:ci,depthTexture:new $u(d.textureWidth,d.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const pt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,pt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Xi(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ft.setContext(i),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function B(G){for(let $=0;$<G.removed.length;$++){const pt=G.removed[$],z=M.indexOf(pt);z>=0&&(M[z]=null,x[z].disconnect(pt))}for(let $=0;$<G.added.length;$++){const pt=G.added[$];let z=M.indexOf(pt);if(z===-1){for(let gt=0;gt<x.length;gt++)if(gt>=M.length){M.push(pt),z=gt;break}else if(M[gt]===null){M[gt]=pt,z=gt;break}if(z===-1)break}const at=x[z];at&&at.connect(pt)}}const S=new I,j=new I;function k(G,$,pt){S.setFromMatrixPosition($.matrixWorld),j.setFromMatrixPosition(pt.matrixWorld);const z=S.distanceTo(j),at=$.projectionMatrix.elements,gt=pt.projectionMatrix.elements,et=at[14]/(at[10]-1),Et=at[14]/(at[10]+1),nt=(at[9]+1)/at[5],ct=(at[9]-1)/at[5],P=(at[8]-1)/at[0],Tt=(gt[8]+1)/gt[0],dt=et*P,yt=et*Tt,lt=z/(-P+Tt),It=lt*-P;if($.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(It),G.translateZ(lt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),at[10]===-1)G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const _t=et+lt,C=Et+lt,T=dt-It,X=yt+(z-It),tt=nt*Et/C*_t,Q=ct*Et/C*_t;G.projectionMatrix.makePerspective(T,X,tt,Q,_t,C),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function K(G,$){$===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices($.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let $=G.near,pt=G.far;_.texture!==null&&(_.depthNear>0&&($=_.depthNear),_.depthFar>0&&(pt=_.depthFar)),v.near=N.near=A.near=$,v.far=N.far=A.far=pt,(w!==v.near||D!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,D=v.far),A.layers.mask=G.layers.mask|2,N.layers.mask=G.layers.mask|4,v.layers.mask=A.layers.mask|N.layers.mask;const z=G.parent,at=v.cameras;K(v,z);for(let gt=0;gt<at.length;gt++)K(at[gt],z);at.length===2?k(v,A,N):v.projectionMatrix.copy(A.projectionMatrix),F(G,v,z)};function F(G,$,pt){pt===null?G.matrix.copy($.matrixWorld):(G.matrix.copy(pt.matrixWorld),G.matrix.invert(),G.matrix.multiply($.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Bs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let W=null;function st(G,$){if(h=$.getViewerPose(c||o),g=$,h!==null){const pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let z=!1;pt.length!==v.cameras.length&&(v.cameras.length=0,z=!0);for(let et=0;et<pt.length;et++){const Et=pt[et];let nt=null;if(f!==null)nt=f.getViewport(Et);else{const P=u.getViewSubImage(d,Et);nt=P.viewport,et===0&&(t.setRenderTargetTextures(y,P.colorTexture,d.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(y))}let ct=E[et];ct===void 0&&(ct=new sn,ct.layers.enable(et),ct.viewport=new de,E[et]=ct),ct.matrix.fromArray(Et.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Et.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(nt.x,nt.y,nt.width,nt.height),et===0&&(v.matrix.copy(ct.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),z===!0&&v.cameras.push(ct)}const at=i.enabledFeatures;if(at&&at.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const et=u.getDepthInformation(pt[0]);et&&et.isValid&&et.texture&&_.init(t,et,i.renderState)}}for(let pt=0;pt<x.length;pt++){const z=M[pt],at=x[pt];z!==null&&at!==void 0&&at.update(z,$,c||o)}W&&W(G,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}const ft=new ud;ft.setAnimationLoop(st),this.setAnimationLoop=function(G){W=G},this.dispose=function(){}}}const Ui=new Hn,MM=new Yt;function xM(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,M=y.envMapRotation;x&&(m.envMap.value=x,Ui.copy(M),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),m.envMapRotation.value.setFromMatrix4(MM.makeRotationFromEuler(Ui)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function yM(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const M=x.program;n.uniformBlockBinding(y,M)}function c(y,x){let M=i[y.id];M===void 0&&(g(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",m));const L=x.program;n.updateUBOMapping(y,L);const b=t.render.frame;r[y.id]!==b&&(d(y),r[y.id]=b)}function h(y){const x=u();y.__bindingPointIndex=x;const M=s.createBuffer(),L=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,L,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,M),M}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=i[y.id],M=y.uniforms,L=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let b=0,A=M.length;b<A;b++){const N=Array.isArray(M[b])?M[b]:[M[b]];for(let E=0,v=N.length;E<v;E++){const w=N[E];if(f(w,b,E,L)===!0){const D=w.__offset,U=Array.isArray(w.value)?w.value:[w.value];let O=0;for(let B=0;B<U.length;B++){const S=U[B],j=_(S);typeof S=="number"||typeof S=="boolean"?(w.__data[0]=S,s.bufferSubData(s.UNIFORM_BUFFER,D+O,w.__data)):S.isMatrix3?(w.__data[0]=S.elements[0],w.__data[1]=S.elements[1],w.__data[2]=S.elements[2],w.__data[3]=0,w.__data[4]=S.elements[3],w.__data[5]=S.elements[4],w.__data[6]=S.elements[5],w.__data[7]=0,w.__data[8]=S.elements[6],w.__data[9]=S.elements[7],w.__data[10]=S.elements[8],w.__data[11]=0):(S.toArray(w.__data,O),O+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,x,M,L){const b=y.value,A=x+"_"+M;if(L[A]===void 0)return typeof b=="number"||typeof b=="boolean"?L[A]=b:L[A]=b.clone(),!0;{const N=L[A];if(typeof b=="number"||typeof b=="boolean"){if(N!==b)return L[A]=b,!0}else if(N.equals(b)===!1)return N.copy(b),!0}return!1}function g(y){const x=y.uniforms;let M=0;const L=16;for(let A=0,N=x.length;A<N;A++){const E=Array.isArray(x[A])?x[A]:[x[A]];for(let v=0,w=E.length;v<w;v++){const D=E[v],U=Array.isArray(D.value)?D.value:[D.value];for(let O=0,B=U.length;O<B;O++){const S=U[O],j=_(S),k=M%L,K=k%j.boundary,F=k+K;M+=K,F!==0&&L-F<j.storage&&(M+=L-F),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=j.storage}}}const b=M%L;return b>0&&(M+=L-b),y.__size=M,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class SM{constructor(t={}){const{canvas:e=Yf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this.toneMapping=Ai,this.toneMappingExposure=1;const M=this;let L=!1,b=0,A=0,N=null,E=-1,v=null;const w=new de,D=new de;let U=null;const O=new kt(0);let B=0,S=e.width,j=e.height,k=1,K=null,F=null;const W=new de(0,0,S,j),st=new de(0,0,S,j);let ft=!1;const G=new mc;let $=!1,pt=!1;this.transmissionResolutionScale=1;const z=new Yt,at=new Yt,gt=new I,et=new de,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function ct(){return N===null?k:1}let P=n;function Tt(R,V){return e.getContext(R,V)}try{const R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sc}`),e.addEventListener("webglcontextlost",q,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ot,!1),P===null){const V="webgl2";if(P=Tt(V,R),P===null)throw Tt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let dt,yt,lt,It,_t,C,T,X,tt,Q,it,Pt,St,bt,Xt,ht,vt,zt,Ht,wt,te,Kt,le,H;function At(){dt=new D_(P),dt.init(),Kt=new pM(P,dt),yt=new E_(P,dt,t,Kt),lt=new dM(P,dt),yt.reverseDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),It=new U_(P),_t=new Qv,C=new fM(P,dt,lt,_t,yt,Kt,It),T=new w_(M),X=new P_(M),tt=new Hm(P),le=new b_(P,tt),Q=new I_(P,tt,It,le),it=new F_(P,Q,tt,It),Ht=new O_(P,yt,C),ht=new A_(_t),Pt=new $v(M,T,X,dt,yt,le,ht),St=new xM(M,_t),bt=new eM,Xt=new aM(dt),zt=new S_(M,T,X,lt,it,f,l),vt=new hM(M,it,yt),H=new yM(P,It,yt,lt),wt=new T_(P,dt,It),te=new N_(P,dt,It),It.programs=Pt.programs,M.capabilities=yt,M.extensions=dt,M.properties=_t,M.renderLists=bt,M.shadowMap=vt,M.state=lt,M.info=It}At();const rt=new vM(M,P);this.xr=rt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const R=dt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=dt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(S,j,!1))},this.getSize=function(R){return R.set(S,j)},this.setSize=function(R,V,Z=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}S=R,j=V,e.width=Math.floor(R*k),e.height=Math.floor(V*k),Z===!0&&(e.style.width=R+"px",e.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(S*k,j*k).floor()},this.setDrawingBufferSize=function(R,V,Z){S=R,j=V,k=Z,e.width=Math.floor(R*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(w)},this.getViewport=function(R){return R.copy(W)},this.setViewport=function(R,V,Z,J){R.isVector4?W.set(R.x,R.y,R.z,R.w):W.set(R,V,Z,J),lt.viewport(w.copy(W).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(st)},this.setScissor=function(R,V,Z,J){R.isVector4?st.set(R.x,R.y,R.z,R.w):st.set(R,V,Z,J),lt.scissor(D.copy(st).multiplyScalar(k).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(R){lt.setScissorTest(ft=R)},this.setOpaqueSort=function(R){K=R},this.setTransparentSort=function(R){F=R},this.getClearColor=function(R){return R.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,Z=!0){let J=0;if(R){let Y=!1;if(N!==null){const Mt=N.texture.format;Y=Mt===uc||Mt===hc||Mt===cc}if(Y){const Mt=N.texture.type,Lt=Mt===ci||Mt===Wi||Mt===Sr||Mt===Os||Mt===oc||Mt===ac,Nt=zt.getClearColor(),Ut=zt.getClearAlpha(),jt=Nt.r,Zt=Nt.g,Wt=Nt.b;Lt?(g[0]=jt,g[1]=Zt,g[2]=Wt,g[3]=Ut,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=jt,_[1]=Zt,_[2]=Wt,_[3]=Ut,P.clearBufferiv(P.COLOR,0,_))}else J|=P.COLOR_BUFFER_BIT}V&&(J|=P.DEPTH_BUFFER_BIT),Z&&(J|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",q,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),zt.dispose(),bt.dispose(),Xt.dispose(),_t.dispose(),T.dispose(),X.dispose(),it.dispose(),le.dispose(),H.dispose(),Pt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",En),rt.removeEventListener("sessionend",Be),on.stop()};function q(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const R=It.autoReset,V=vt.enabled,Z=vt.autoUpdate,J=vt.needsUpdate,Y=vt.type;At(),It.autoReset=R,vt.enabled=V,vt.autoUpdate=Z,vt.needsUpdate=J,vt.type=Y}function ot(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ot(R){const V=R.target;V.removeEventListener("dispose",Ot),Dt(V)}function Dt(R){qt(R),_t.remove(R)}function qt(R){const V=_t.get(R).programs;V!==void 0&&(V.forEach(function(Z){Pt.releaseProgram(Z)}),R.isShaderMaterial&&Pt.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,Z,J,Y,Mt){V===null&&(V=Et);const Lt=Y.isMesh&&Y.matrixWorld.determinant()<0,Nt=qs(R,V,Z,J,Y);lt.setMaterial(J,Lt);let Ut=Z.index,jt=1;if(J.wireframe===!0){if(Ut=Q.getWireframeAttribute(Z),Ut===void 0)return;jt=2}const Zt=Z.drawRange,Wt=Z.attributes.position;let oe=Zt.start*jt,he=(Zt.start+Zt.count)*jt;Mt!==null&&(oe=Math.max(oe,Mt.start*jt),he=Math.min(he,(Mt.start+Mt.count)*jt)),Ut!==null?(oe=Math.max(oe,0),he=Math.min(he,Ut.count)):Wt!=null&&(oe=Math.max(oe,0),he=Math.min(he,Wt.count));const ye=he-oe;if(ye<0||ye===1/0)return;le.setup(Y,J,Nt,Z,Ut);let xe,se=wt;if(Ut!==null&&(xe=tt.get(Ut),se=te,se.setIndex(xe)),Y.isMesh)J.wireframe===!0?(lt.setLineWidth(J.wireframeLinewidth*ct()),se.setMode(P.LINES)):se.setMode(P.TRIANGLES);else if(Y.isLine){let Vt=J.linewidth;Vt===void 0&&(Vt=1),lt.setLineWidth(Vt*ct()),Y.isLineSegments?se.setMode(P.LINES):Y.isLineLoop?se.setMode(P.LINE_LOOP):se.setMode(P.LINE_STRIP)}else Y.isPoints?se.setMode(P.POINTS):Y.isSprite&&se.setMode(P.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Bi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),se.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))se.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Vt=Y._multiDrawStarts,Le=Y._multiDrawCounts,ue=Y._multiDrawCount,un=Ut?tt.get(Ut).bytesPerElement:1,hi=_t.get(J).currentProgram.getUniforms();for(let $e=0;$e<ue;$e++)hi.setValue(P,"_gl_DrawID",$e),se.render(Vt[$e]/un,Le[$e])}else if(Y.isInstancedMesh)se.renderInstances(oe,ye,Y.count);else if(Z.isInstancedBufferGeometry){const Vt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Le=Math.min(Z.instanceCount,Vt);se.renderInstances(oe,ye,Le)}else se.render(oe,ye)};function Jt(R,V,Z){R.transparent===!0&&R.side===Ke&&R.forceSinglePass===!1?(R.side=Xe,R.needsUpdate=!0,Nn(R,V,Z),R.side=li,R.needsUpdate=!0,Nn(R,V,Z),R.side=Ke):Nn(R,V,Z)}this.compile=function(R,V,Z=null){Z===null&&(Z=R),p=Xt.get(Z),p.init(V),x.push(p),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),R!==Z&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();const J=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Mt=Y.material;if(Mt)if(Array.isArray(Mt))for(let Lt=0;Lt<Mt.length;Lt++){const Nt=Mt[Lt];Jt(Nt,Z,Y),J.add(Nt)}else Jt(Mt,Z,Y),J.add(Mt)}),p=x.pop(),J},this.compileAsync=function(R,V,Z=null){const J=this.compile(R,V,Z);return new Promise(Y=>{function Mt(){if(J.forEach(function(Lt){_t.get(Lt).currentProgram.isReady()&&J.delete(Lt)}),J.size===0){Y(R);return}setTimeout(Mt,10)}dt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let ce=null;function Ce(R){ce&&ce(R)}function En(){on.stop()}function Be(){on.start()}const on=new ud;on.setAnimationLoop(Ce),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(R){ce=R,rt.setAnimationLoop(R),R===null?on.stop():on.start()},rt.addEventListener("sessionstart",En),rt.addEventListener("sessionend",Be),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(V),V=rt.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,V,N),p=Xt.get(R,x.length),p.init(V),x.push(p),at.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),G.setFromProjectionMatrix(at),pt=this.localClippingEnabled,$=ht.init(this.clippingPlanes,pt),m=bt.get(R,y.length),m.init(),y.push(m),rt.enabled===!0&&rt.isPresenting===!0){const Mt=M.xr.getDepthSensingMesh();Mt!==null&&an(Mt,V,-1/0,M.sortObjects)}an(R,V,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(K,F),nt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,nt&&zt.addToRenderList(m,R),this.info.render.frame++,$===!0&&ht.beginShadows();const Z=p.state.shadowsArray;vt.render(Z,R,V),$===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,Y=m.transmissive;if(p.setupLights(),V.isArrayCamera){const Mt=V.cameras;if(Y.length>0)for(let Lt=0,Nt=Mt.length;Lt<Nt;Lt++){const Ut=Mt[Lt];_n(J,Y,R,Ut)}nt&&zt.render(R);for(let Lt=0,Nt=Mt.length;Lt<Nt;Lt++){const Ut=Mt[Lt];In(m,R,Ut,Ut.viewport)}}else Y.length>0&&_n(J,Y,R,V),nt&&zt.render(R),In(m,R,V);N!==null&&A===0&&(C.updateMultisampleRenderTarget(N),C.updateRenderTargetMipmap(N)),R.isScene===!0&&R.onAfterRender(M,R,V),le.resetDefaultState(),E=-1,v=null,x.pop(),x.length>0?(p=x[x.length-1],$===!0&&ht.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function an(R,V,Z,J){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||G.intersectsSprite(R)){J&&et.setFromMatrixPosition(R.matrixWorld).applyMatrix4(at);const Lt=it.update(R),Nt=R.material;Nt.visible&&m.push(R,Lt,Nt,Z,et.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||G.intersectsObject(R))){const Lt=it.update(R),Nt=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),et.copy(R.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),et.copy(Lt.boundingSphere.center)),et.applyMatrix4(R.matrixWorld).applyMatrix4(at)),Array.isArray(Nt)){const Ut=Lt.groups;for(let jt=0,Zt=Ut.length;jt<Zt;jt++){const Wt=Ut[jt],oe=Nt[Wt.materialIndex];oe&&oe.visible&&m.push(R,Lt,oe,Z,et.z,Wt)}}else Nt.visible&&m.push(R,Lt,Nt,Z,et.z,null)}}const Mt=R.children;for(let Lt=0,Nt=Mt.length;Lt<Nt;Lt++)an(Mt[Lt],V,Z,J)}function In(R,V,Z,J){const Y=R.opaque,Mt=R.transmissive,Lt=R.transparent;p.setupLightsView(Z),$===!0&&ht.setGlobalState(M.clippingPlanes,Z),J&&lt.viewport(w.copy(J)),Y.length>0&&vn(Y,V,Z),Mt.length>0&&vn(Mt,V,Z),Lt.length>0&&vn(Lt,V,Z),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function _n(R,V,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Xi(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?Dr:ci,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const Mt=p.state.transmissionRenderTarget[J.id],Lt=J.viewport||w;Mt.setSize(Lt.z*M.transmissionResolutionScale,Lt.w*M.transmissionResolutionScale);const Nt=M.getRenderTarget();M.setRenderTarget(Mt),M.getClearColor(O),B=M.getClearAlpha(),B<1&&M.setClearColor(16777215,.5),M.clear(),nt&&zt.render(Z);const Ut=M.toneMapping;M.toneMapping=Ai;const jt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),$===!0&&ht.setGlobalState(M.clippingPlanes,J),vn(R,Z,J),C.updateMultisampleRenderTarget(Mt),C.updateRenderTargetMipmap(Mt),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Wt=0,oe=V.length;Wt<oe;Wt++){const he=V[Wt],ye=he.object,xe=he.geometry,se=he.material,Vt=he.group;if(se.side===Ke&&ye.layers.test(J.layers)){const Le=se.side;se.side=Xe,se.needsUpdate=!0,Ri(ye,Z,J,xe,se,Vt),se.side=Le,se.needsUpdate=!0,Zt=!0}}Zt===!0&&(C.updateMultisampleRenderTarget(Mt),C.updateRenderTargetMipmap(Mt))}M.setRenderTarget(Nt),M.setClearColor(O,B),jt!==void 0&&(J.viewport=jt),M.toneMapping=Ut}function vn(R,V,Z){const J=V.isScene===!0?V.overrideMaterial:null;for(let Y=0,Mt=R.length;Y<Mt;Y++){const Lt=R[Y],Nt=Lt.object,Ut=Lt.geometry,jt=J===null?Lt.material:J,Zt=Lt.group;Nt.layers.test(Z.layers)&&Ri(Nt,V,Z,Ut,jt,Zt)}}function Ri(R,V,Z,J,Y,Mt){R.onBeforeRender(M,V,Z,J,Y,Mt),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(M,V,Z,J,R,Mt),Y.transparent===!0&&Y.side===Ke&&Y.forceSinglePass===!1?(Y.side=Xe,Y.needsUpdate=!0,M.renderBufferDirect(Z,V,J,Y,R,Mt),Y.side=li,Y.needsUpdate=!0,M.renderBufferDirect(Z,V,J,Y,R,Mt),Y.side=Ke):M.renderBufferDirect(Z,V,J,Y,R,Mt),R.onAfterRender(M,V,Z,J,Y,Mt)}function Nn(R,V,Z){V.isScene!==!0&&(V=Et);const J=_t.get(R),Y=p.state.lights,Mt=p.state.shadowsArray,Lt=Y.state.version,Nt=Pt.getParameters(R,Y.state,Mt,V,Z),Ut=Pt.getProgramCacheKey(Nt);let jt=J.programs;J.environment=R.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(R.isMeshStandardMaterial?X:T).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,jt===void 0&&(R.addEventListener("dispose",Ot),jt=new Map,J.programs=jt);let Zt=jt.get(Ut);if(Zt!==void 0){if(J.currentProgram===Zt&&J.lightsStateVersion===Lt)return Qi(R,Nt),Zt}else Nt.uniforms=Pt.getUniforms(R),R.onBeforeCompile(Nt,M),Zt=Pt.acquireProgram(Nt,Ut),jt.set(Ut,Zt),J.uniforms=Nt.uniforms;const Wt=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Wt.clippingPlanes=ht.uniform),Qi(R,Nt),J.needsLights=Ks(R),J.lightsStateVersion=Lt,J.needsLights&&(Wt.ambientLightColor.value=Y.state.ambient,Wt.lightProbe.value=Y.state.probe,Wt.directionalLights.value=Y.state.directional,Wt.directionalLightShadows.value=Y.state.directionalShadow,Wt.spotLights.value=Y.state.spot,Wt.spotLightShadows.value=Y.state.spotShadow,Wt.rectAreaLights.value=Y.state.rectArea,Wt.ltc_1.value=Y.state.rectAreaLTC1,Wt.ltc_2.value=Y.state.rectAreaLTC2,Wt.pointLights.value=Y.state.point,Wt.pointLightShadows.value=Y.state.pointShadow,Wt.hemisphereLights.value=Y.state.hemi,Wt.directionalShadowMap.value=Y.state.directionalShadowMap,Wt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Wt.spotShadowMap.value=Y.state.spotShadowMap,Wt.spotLightMatrix.value=Y.state.spotLightMatrix,Wt.spotLightMap.value=Y.state.spotLightMap,Wt.pointShadowMap.value=Y.state.pointShadowMap,Wt.pointShadowMatrix.value=Y.state.pointShadowMatrix),J.currentProgram=Zt,J.uniformsList=null,Zt}function Ci(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=Oo.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Qi(R,V){const Z=_t.get(R);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function qs(R,V,Z,J,Y){V.isScene!==!0&&(V=Et),C.resetTextureUnits();const Mt=V.fog,Lt=J.isMeshStandardMaterial?V.environment:null,Nt=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Je,Ut=(J.isMeshStandardMaterial?X:T).get(J.envMap||Lt),jt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Zt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Wt=!!Z.morphAttributes.position,oe=!!Z.morphAttributes.normal,he=!!Z.morphAttributes.color;let ye=Ai;J.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(ye=M.toneMapping);const xe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,se=xe!==void 0?xe.length:0,Vt=_t.get(J),Le=p.state.lights;if($===!0&&(pt===!0||R!==v)){const We=R===v&&J.id===E;ht.setState(J,R,We)}let ue=!1;J.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Le.state.version||Vt.outputColorSpace!==Nt||Y.isBatchedMesh&&Vt.batching===!1||!Y.isBatchedMesh&&Vt.batching===!0||Y.isBatchedMesh&&Vt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Vt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Vt.instancing===!1||!Y.isInstancedMesh&&Vt.instancing===!0||Y.isSkinnedMesh&&Vt.skinning===!1||!Y.isSkinnedMesh&&Vt.skinning===!0||Y.isInstancedMesh&&Vt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Vt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Vt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Vt.instancingMorph===!1&&Y.morphTexture!==null||Vt.envMap!==Ut||J.fog===!0&&Vt.fog!==Mt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ht.numPlanes||Vt.numIntersection!==ht.numIntersection)||Vt.vertexAlphas!==jt||Vt.vertexTangents!==Zt||Vt.morphTargets!==Wt||Vt.morphNormals!==oe||Vt.morphColors!==he||Vt.toneMapping!==ye||Vt.morphTargetsCount!==se)&&(ue=!0):(ue=!0,Vt.__version=J.version);let un=Vt.currentProgram;ue===!0&&(un=Nn(J,V,Y));let hi=!1,$e=!1,ts=!1;const ge=un.getUniforms(),ln=Vt.uniforms;if(lt.useProgram(un.program)&&(hi=!0,$e=!0,ts=!0),J.id!==E&&(E=J.id,$e=!0),hi||v!==R){lt.buffers.depth.getReversed()?(z.copy(R.projectionMatrix),jf(z),Kf(z),ge.setValue(P,"projectionMatrix",z)):ge.setValue(P,"projectionMatrix",R.projectionMatrix),ge.setValue(P,"viewMatrix",R.matrixWorldInverse);const Ye=ge.map.cameraPosition;Ye!==void 0&&Ye.setValue(P,gt.setFromMatrixPosition(R.matrixWorld)),yt.logarithmicDepthBuffer&&ge.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ge.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,$e=!0,ts=!0)}if(Y.isSkinnedMesh){ge.setOptional(P,Y,"bindMatrix"),ge.setOptional(P,Y,"bindMatrixInverse");const We=Y.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),ge.setValue(P,"boneTexture",We.boneTexture,C))}Y.isBatchedMesh&&(ge.setOptional(P,Y,"batchingTexture"),ge.setValue(P,"batchingTexture",Y._matricesTexture,C),ge.setOptional(P,Y,"batchingIdTexture"),ge.setValue(P,"batchingIdTexture",Y._indirectTexture,C),ge.setOptional(P,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ge.setValue(P,"batchingColorTexture",Y._colorsTexture,C));const cn=Z.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&Ht.update(Y,Z,un),($e||Vt.receiveShadow!==Y.receiveShadow)&&(Vt.receiveShadow=Y.receiveShadow,ge.setValue(P,"receiveShadow",Y.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(ln.envMap.value=Ut,ln.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(ln.envMapIntensity.value=V.environmentIntensity),$e&&(ge.setValue(P,"toneMappingExposure",M.toneMappingExposure),Vt.needsLights&&js(ln,ts),Mt&&J.fog===!0&&St.refreshFogUniforms(ln,Mt),St.refreshMaterialUniforms(ln,J,k,j,p.state.transmissionRenderTarget[R.id]),Oo.upload(P,Ci(Vt),ln,C)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Oo.upload(P,Ci(Vt),ln,C),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ge.setValue(P,"center",Y.center),ge.setValue(P,"modelViewMatrix",Y.modelViewMatrix),ge.setValue(P,"normalMatrix",Y.normalMatrix),ge.setValue(P,"modelMatrix",Y.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const We=J.uniformsGroups;for(let Ye=0,Zs=We.length;Ye<Zs;Ye++){const An=We[Ye];H.update(An,un),H.bind(An,un)}}return un}function js(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Ks(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(R,V,Z){_t.get(R.texture).__webglTexture=V,_t.get(R.depthTexture).__webglTexture=Z;const J=_t.get(R);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Z===void 0,J.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,V){const Z=_t.get(R);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};const aa=P.createFramebuffer();this.setRenderTarget=function(R,V=0,Z=0){N=R,b=V,A=Z;let J=!0,Y=null,Mt=!1,Lt=!1;if(R){const Ut=_t.get(R);if(Ut.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(P.FRAMEBUFFER,null),J=!1;else if(Ut.__webglFramebuffer===void 0)C.setupRenderTarget(R);else if(Ut.__hasExternalTextures)C.rebindTextures(R,_t.get(R.texture).__webglTexture,_t.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Wt=R.depthTexture;if(Ut.__boundDepthTexture!==Wt){if(Wt!==null&&_t.has(Wt)&&(R.width!==Wt.image.width||R.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(R)}}const jt=R.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Lt=!0);const Zt=_t.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Zt[V])?Y=Zt[V][Z]:Y=Zt[V],Mt=!0):R.samples>0&&C.useMultisampledRTT(R)===!1?Y=_t.get(R).__webglMultisampledFramebuffer:Array.isArray(Zt)?Y=Zt[Z]:Y=Zt,w.copy(R.viewport),D.copy(R.scissor),U=R.scissorTest}else w.copy(W).multiplyScalar(k).floor(),D.copy(st).multiplyScalar(k).floor(),U=ft;if(Z!==0&&(Y=aa),lt.bindFramebuffer(P.FRAMEBUFFER,Y)&&J&&lt.drawBuffers(R,Y),lt.viewport(w),lt.scissor(D),lt.setScissorTest(U),Mt){const Ut=_t.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ut.__webglTexture,Z)}else if(Lt){const Ut=_t.get(R.texture),jt=V;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ut.__webglTexture,Z,jt)}else if(R!==null&&Z!==0){const Ut=_t.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ut.__webglTexture,Z)}E=-1},this.readRenderTargetPixels=function(R,V,Z,J,Y,Mt,Lt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=_t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Lt!==void 0&&(Nt=Nt[Lt]),Nt){lt.bindFramebuffer(P.FRAMEBUFFER,Nt);try{const Ut=R.texture,jt=Ut.format,Zt=Ut.type;if(!yt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-J&&Z>=0&&Z<=R.height-Y&&P.readPixels(V,Z,J,Y,Kt.convert(jt),Kt.convert(Zt),Mt)}finally{const Ut=N!==null?_t.get(N).__webglFramebuffer:null;lt.bindFramebuffer(P.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(R,V,Z,J,Y,Mt,Lt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=_t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Lt!==void 0&&(Nt=Nt[Lt]),Nt){const Ut=R.texture,jt=Ut.format,Zt=Ut.type;if(!yt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=R.width-J&&Z>=0&&Z<=R.height-Y){lt.bindFramebuffer(P.FRAMEBUFFER,Nt);const Wt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Wt),P.bufferData(P.PIXEL_PACK_BUFFER,Mt.byteLength,P.STREAM_READ),P.readPixels(V,Z,J,Y,Kt.convert(jt),Kt.convert(Zt),0);const oe=N!==null?_t.get(N).__webglFramebuffer:null;lt.bindFramebuffer(P.FRAMEBUFFER,oe);const he=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await qf(P,he,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Wt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Mt),P.deleteBuffer(Wt),P.deleteSync(he),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,V=null,Z=0){R.isTexture!==!0&&(Bi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,R=arguments[1]);const J=Math.pow(2,-Z),Y=Math.floor(R.image.width*J),Mt=Math.floor(R.image.height*J),Lt=V!==null?V.x:0,Nt=V!==null?V.y:0;C.setTexture2D(R,0),P.copyTexSubImage2D(P.TEXTURE_2D,Z,0,0,Lt,Nt,Y,Mt),lt.unbindTexture()};const la=P.createFramebuffer(),ca=P.createFramebuffer();this.copyTextureToTexture=function(R,V,Z=null,J=null,Y=0,Mt=null){R.isTexture!==!0&&(Bi("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1],V=arguments[2],Mt=arguments[3]||0,Z=null),Mt===null&&(Y!==0?(Bi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=Y,Y=0):Mt=0);let Lt,Nt,Ut,jt,Zt,Wt,oe,he,ye;const xe=R.isCompressedTexture?R.mipmaps[Mt]:R.image;if(Z!==null)Lt=Z.max.x-Z.min.x,Nt=Z.max.y-Z.min.y,Ut=Z.isBox3?Z.max.z-Z.min.z:1,jt=Z.min.x,Zt=Z.min.y,Wt=Z.isBox3?Z.min.z:0;else{const cn=Math.pow(2,-Y);Lt=Math.floor(xe.width*cn),Nt=Math.floor(xe.height*cn),R.isDataArrayTexture?Ut=xe.depth:R.isData3DTexture?Ut=Math.floor(xe.depth*cn):Ut=1,jt=0,Zt=0,Wt=0}J!==null?(oe=J.x,he=J.y,ye=J.z):(oe=0,he=0,ye=0);const se=Kt.convert(V.format),Vt=Kt.convert(V.type);let Le;V.isData3DTexture?(C.setTexture3D(V,0),Le=P.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(C.setTexture2DArray(V,0),Le=P.TEXTURE_2D_ARRAY):(C.setTexture2D(V,0),Le=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);const ue=P.getParameter(P.UNPACK_ROW_LENGTH),un=P.getParameter(P.UNPACK_IMAGE_HEIGHT),hi=P.getParameter(P.UNPACK_SKIP_PIXELS),$e=P.getParameter(P.UNPACK_SKIP_ROWS),ts=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,xe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,jt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Zt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Wt);const ge=R.isDataArrayTexture||R.isData3DTexture,ln=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){const cn=_t.get(R),We=_t.get(V),Ye=_t.get(cn.__renderTarget),Zs=_t.get(We.__renderTarget);lt.bindFramebuffer(P.READ_FRAMEBUFFER,Ye.__webglFramebuffer),lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Zs.__webglFramebuffer);for(let An=0;An<Ut;An++)ge&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_t.get(R).__webglTexture,Y,Wt+An),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_t.get(V).__webglTexture,Mt,ye+An)),P.blitFramebuffer(jt,Zt,Lt,Nt,oe,he,Lt,Nt,P.DEPTH_BUFFER_BIT,P.NEAREST);lt.bindFramebuffer(P.READ_FRAMEBUFFER,null),lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||_t.has(R)){const cn=_t.get(R),We=_t.get(V);lt.bindFramebuffer(P.READ_FRAMEBUFFER,la),lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,ca);for(let Ye=0;Ye<Ut;Ye++)ge?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,cn.__webglTexture,Y,Wt+Ye):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,cn.__webglTexture,Y),ln?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,We.__webglTexture,Mt,ye+Ye):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,We.__webglTexture,Mt),Y!==0?P.blitFramebuffer(jt,Zt,Lt,Nt,oe,he,Lt,Nt,P.COLOR_BUFFER_BIT,P.NEAREST):ln?P.copyTexSubImage3D(Le,Mt,oe,he,ye+Ye,jt,Zt,Lt,Nt):P.copyTexSubImage2D(Le,Mt,oe,he,jt,Zt,Lt,Nt);lt.bindFramebuffer(P.READ_FRAMEBUFFER,null),lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ln?R.isDataTexture||R.isData3DTexture?P.texSubImage3D(Le,Mt,oe,he,ye,Lt,Nt,Ut,se,Vt,xe.data):V.isCompressedArrayTexture?P.compressedTexSubImage3D(Le,Mt,oe,he,ye,Lt,Nt,Ut,se,xe.data):P.texSubImage3D(Le,Mt,oe,he,ye,Lt,Nt,Ut,se,Vt,xe):R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Mt,oe,he,Lt,Nt,se,Vt,xe.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Mt,oe,he,xe.width,xe.height,se,xe.data):P.texSubImage2D(P.TEXTURE_2D,Mt,oe,he,Lt,Nt,se,Vt,xe);P.pixelStorei(P.UNPACK_ROW_LENGTH,ue),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,un),P.pixelStorei(P.UNPACK_SKIP_PIXELS,hi),P.pixelStorei(P.UNPACK_SKIP_ROWS,$e),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ts),Mt===0&&V.generateMipmaps&&P.generateMipmap(Le),lt.unbindTexture()},this.copyTextureToTexture3D=function(R,V,Z=null,J=null,Y=0){return R.isTexture!==!0&&(Bi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,J=arguments[1]||null,R=arguments[2],V=arguments[3],Y=arguments[4]||0),Bi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,V,Z,J,Y)},this.initRenderTarget=function(R){_t.get(R).__webglFramebuffer===void 0&&C.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),lt.unbindTexture()},this.resetState=function(){b=0,A=0,N=null,lt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const tu={type:"change"},Rc={type:"start"},gd={type:"end"},So=new Ir,eu=new Mi,bM=Math.cos(70*Nu.DEG2RAD),Pe=new I,hn=2*Math.PI,ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},qa=1e-6;class TM extends km{constructor(t,e=null){super(t,e),this.state=ve.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:As.ROTATE,MIDDLE:As.DOLLY,RIGHT:As.PAN},this.touches={ONE:bs.ROTATE,TWO:bs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Tn,this._lastTargetPosition=new I,this._quat=new Tn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ch,this._sphericalDelta=new Ch,this._scale=1,this._panOffset=new I,this._rotateStart=new mt,this._rotateEnd=new mt,this._rotateDelta=new mt,this._panStart=new mt,this._panEnd=new mt,this._panDelta=new mt,this._dollyStart=new mt,this._dollyEnd=new mt,this._dollyDelta=new mt,this._dollyDirection=new I,this._mouse=new mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=AM.bind(this),this._onPointerDown=EM.bind(this),this._onPointerUp=wM.bind(this),this._onContextMenu=NM.bind(this),this._onMouseWheel=LM.bind(this),this._onKeyDown=PM.bind(this),this._onTouchStart=DM.bind(this),this._onTouchMove=IM.bind(this),this._onMouseDown=RM.bind(this),this._onMouseMove=CM.bind(this),this._interceptControlDown=UM.bind(this),this._interceptControlUp=OM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(tu),this.update(),this.state=ve.NONE}update(t=null){const e=this.object.position;Pe.copy(e).sub(this.target),Pe.applyQuaternion(this._quat),this._spherical.setFromVector3(Pe),this.autoRotate&&this.state===ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=hn:n>Math.PI&&(n-=hn),i<-Math.PI?i+=hn:i>Math.PI&&(i-=hn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Pe.setFromSpherical(this._spherical),Pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Pe.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(So.origin.copy(this.object.position),So.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(So.direction))<bM?this.object.lookAt(this.target):(eu.setFromNormalAndCoplanarPoint(this.object.up,this.target),So.intersectPlane(eu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>qa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>qa||this._lastTargetPosition.distanceToSquared(this.target)>qa?(this.dispatchEvent(tu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?hn/60*this.autoRotateSpeed*t:hn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Pe.setFromMatrixColumn(e,0),Pe.multiplyScalar(-t),this._panOffset.add(Pe)}_panUp(t,e){this.screenSpacePanning===!0?Pe.setFromMatrixColumn(e,1):(Pe.setFromMatrixColumn(e,0),Pe.crossVectors(this.object.up,Pe)),Pe.multiplyScalar(t),this._panOffset.add(Pe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Pe.copy(i).sub(this.target);let r=Pe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function EM(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function AM(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function wM(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gd),this.state=ve.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function RM(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case As.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ve.DOLLY;break;case As.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ve.ROTATE}break;case As.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ve.PAN}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(Rc)}function CM(s){switch(this.state){case ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function LM(s){this.enabled===!1||this.enableZoom===!1||this.state!==ve.NONE||(s.preventDefault(),this.dispatchEvent(Rc),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(gd))}function PM(s){this.enabled!==!1&&this._handleKeyDown(s)}function DM(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case bs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ve.TOUCH_ROTATE;break;case bs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ve.TOUCH_PAN;break;default:this.state=ve.NONE}break;case 2:switch(this.touches.TWO){case bs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ve.TOUCH_DOLLY_PAN;break;case bs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ve.TOUCH_DOLLY_ROTATE;break;default:this.state=ve.NONE}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(Rc)}function IM(s){switch(this._trackPointer(s),this.state){case ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ve.NONE}}function NM(s){this.enabled!==!1&&s.preventDefault()}function UM(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function OM(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nu(s,t){if(t===Mf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Gl||t===Pu){let e=s.getIndex();if(e===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===Gl)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}class FM extends $i{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new GM(e)}),this.register(function(e){return new VM(e)}),this.register(function(e){return new $M(e)}),this.register(function(e){return new QM(e)}),this.register(function(e){return new tx(e)}),this.register(function(e){return new XM(e)}),this.register(function(e){return new YM(e)}),this.register(function(e){return new qM(e)}),this.register(function(e){return new jM(e)}),this.register(function(e){return new HM(e)}),this.register(function(e){return new KM(e)}),this.register(function(e){return new WM(e)}),this.register(function(e){return new JM(e)}),this.register(function(e){return new ZM(e)}),this.register(function(e){return new kM(e)}),this.register(function(e){return new ex(e)}),this.register(function(e){return new nx(e)})}load(t,e,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=xr.extractUrlBase(t);o=xr.resolveURL(c,this.path)}else o=xr.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new qo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===_d){try{o[re.KHR_BINARY_GLTF]=new ix(t)}catch(u){i&&i(u);return}r=JSON.parse(o[re.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new gx(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case re.KHR_MATERIALS_UNLIT:o[u]=new zM;break;case re.KHR_DRACO_MESH_COMPRESSION:o[u]=new sx(r,this.dracoLoader);break;case re.KHR_TEXTURE_TRANSFORM:o[u]=new rx;break;case re.KHR_MESH_QUANTIZATION:o[u]=new ox;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}}function BM(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const re={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class kM{constructor(t){this.parser=t,this.name=re.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const h=new kt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Je);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Zl(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new hd(h),c.distance=u;break;case"spot":c=new cd(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ni(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class zM{constructor(){this.name=re.KHR_MATERIALS_UNLIT}getMaterialType(){return Gi}extendParams(t,e,n){const i=[];t.color=new kt(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Je),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,be))}return Promise.all(i)}}class HM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class GM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new mt(a,a)}return Promise.all(r)}}class VM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class WM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class XM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new kt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Je)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,be)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class YM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class qM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new kt().setRGB(a[0],a[1],a[2],Je),Promise.all(r)}}class jM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class KM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new kt().setRGB(a[0],a[1],a[2],Je),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,be)),Promise.all(r)}}class ZM{constructor(t){this.parser=t,this.name=re.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}}class JM{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class $M{constructor(t){this.parser=t,this.name=re.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class QM{constructor(t){this.parser=t,this.name=re.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class tx{constructor(t){this.parser=t,this.name=re.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class ex{constructor(t){this.name=re.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class nx{constructor(t){this.name=re.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==xn.TRIANGLES&&c.mode!==xn.TRIANGLE_STRIP&&c.mode!==xn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const _=new Yt,m=new I,p=new Tn,y=new I(1,1,1),x=new gr(g.geometry,g.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&y.fromBufferAttribute(l.SCALE,M),x.setMatrixAt(M,_.compose(m,p,y));for(const M in l)if(M==="_COLOR_0"){const L=l[M];x.instanceColor=new Wl(L.array,L.itemSize,L.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,l[M]);Me.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const _d="glTF",cr=12,iu={JSON:1313821514,BIN:5130562};class ix{constructor(t){this.name=re.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,cr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==_d)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-cr,r=new DataView(t,cr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===iu.JSON){const c=new Uint8Array(t,cr+o,a);this.content=n.decode(c)}else if(l===iu.BIN){const c=cr+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class sx{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=re.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Ql[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=Ql[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Ls[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(f)},a,c,Je,d)})})}}class rx{constructor(){this.name=re.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class ox{constructor(){this.name=re.KHR_MESH_QUANTIZATION}}class vd extends Ur{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,g=t*c,_=g-c,m=-2*f+3*d,p=f-d,y=1-m,x=p-d+u;for(let M=0;M!==a;M++){const L=o[_+M+a],b=o[_+M+l]*h,A=o[g+M+a],N=o[g+M]*h;r[M]=y*L+x*b+m*A+p*N}return r}}const ax=new Tn;class lx extends vd{interpolate_(t,e,n,i){const r=super.interpolate_(t,e,n,i);return ax.fromArray(r).normalize().toArray(r),r}}const xn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ls={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},su={9728:rn,9729:gn,9984:yu,9985:Lo,9986:ur,9987:si},ru={33071:Si,33648:Ho,10497:Vi},ja={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ql={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_i={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},cx={CUBICSPLINE:void 0,LINEAR:Tr,STEP:br},Ka={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function hx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Bt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:li})),s.DefaultMaterial}function Oi(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ni(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function ux(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function dx(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function fx(s){let t;const e=s.extensions&&s.extensions[re.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Za(e.attributes):t=s.indices+":"+Za(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Za(s.targets[n]);return t}function Za(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function tc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function px(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const mx=new Yt;class gx{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new BM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new ld(this.options.manager):this.textureLoader=new Rm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Oi(r,a,i),ni(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[re.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(xr.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=ja[i.type],a=Ls[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ve(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=ja[i.type],c=Ls[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==u){const p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let x=e.cache.get(y);x||(_=new c(a,p*f,i.count*f/h),x=new Wu(_,f/h),e.cache.add(y,x)),m=new Ar(x,l,d%f/h,g)}else a===null?_=new c(i.count*l):_=new c(a,d,i.count*l),m=new Ve(_,l,g);if(i.sparse!==void 0){const p=ja.SCALAR,y=Ls[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,L=new y(o[1],x,i.sparse.count*p),b=new c(o[2],M,i.sparse.count*l);a!==null&&(m=new Ve(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,N=L.length;A<N;A++){const E=L[A];if(m.setX(E,b[A*l]),l>=2&&m.setY(E,b[A*l+1]),l>=3&&m.setZ(E,b[A*l+2]),l>=4&&m.setW(E,b[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=su[d.magFilter]||gn,h.minFilter=su[d.minFilter]||si,h.wrapS=ru[d.wrapS]||Vi,h.wrapT=ru[d.wrapT]||Vi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==rn&&h.minFilter!==gn,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(_){const m=new Ue(_);m.needsUpdate=!0,d(m)}),e.load(xr.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ni(u,o),u.userData.mimeType=o.mimeType||px(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[re.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[re.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[re.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Zu,Dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Ku,Dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Bt}loadMaterial(t){const e=this,n=this.json,i=this.extensions,r=n.materials[t];let o;const a={},l=r.extensions||{},c=[];if(l[re.KHR_MATERIALS_UNLIT]){const u=i[re.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new kt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Je),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,be)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Ke);const h=r.alphaMode||Ka.OPAQUE;if(h===Ka.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ka.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Gi&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new mt(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Gi&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Gi){const u=r.emissiveFactor;a.emissive=new kt().setRGB(u[0],u[1],u[2],Je)}return r.emissiveTexture!==void 0&&o!==Gi&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,be)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),ni(u,r),e.associations.set(u,{materials:t}),r.extensions&&Oi(i,u,r),u})}createUniqueName(t){const e=me.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[re.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return ou(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=fx(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[re.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=ou(new Re,c,e),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?hx(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],m=o[f];let p;const y=c[f];if(m.mode===xn.TRIANGLES||m.mode===xn.TRIANGLE_STRIP||m.mode===xn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Sp(_,y):new Ct(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===xn.TRIANGLE_STRIP?p.geometry=nu(p.geometry,Pu):m.mode===xn.TRIANGLE_FAN&&(p.geometry=nu(p.geometry,Gl));else if(m.mode===xn.LINES)p=new wp(_,y);else if(m.mode===xn.LINE_STRIP)p=new gc(_,y);else if(m.mode===xn.LINE_LOOP)p=new Rp(_,y);else if(m.mode===xn.POINTS)p=new Cp(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&dx(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),ni(p,r),m.extensions&&Oi(i,p,m),e.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&Oi(i,u[0],r),u[0];const d=new Ne;r.extensions&&Oi(i,d,r),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new sn(Nu.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Tc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ni(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new Yt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new pc(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let y=0,x=d.length;y<x;y++){const M=d[y],L=f[y],b=g[y],A=_[y],N=m[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const E=n._createAnimationTracks(M,L,b,A,N);if(E)for(let v=0;v<E.length;v++)p.push(E[v])}return new _m(r,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,mx)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new qu:c.length>1?h=new Ne:c.length===1?h=c[0]:h=new Me,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ni(h,r),r.extensions&&Oi(n,h,r),r.matrix!==void 0){const u=new Yt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,r=new Ne;n.name&&(r.name=i.createUniqueName(n.name)),ni(r,n),n.extensions&&Oi(e,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Dn||d instanceof Ue)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){const o=[],a=t.name?t.name:t.uuid,l=[];_i[r.path]===_i.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(_i[r.path]){case _i.weights:c=zs;break;case _i.rotation:c=Hs;break;case _i.position:case _i.scale:c=Gs;break;default:switch(n.itemSize){case 1:c=zs;break;case 2:case 3:default:c=Gs;break}break}const h=i.interpolation!==void 0?cx[i.interpolation]:Tr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+_i[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=tc(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Hs?lx:vd;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function _x(s,t,e){const n=t.attributes,i=new Ze;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){const h=tc(Ls[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new I,l=new I;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=tc(Ls[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Wn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function ou(s,t,e){const n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=Ql[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){const o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return ae.workingColorSpace!==Je&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ae.workingColorSpace}" not supported.`),ni(s,t),_x(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?ux(s,t.targets,e):s})}const Ja=new WeakMap;class vx extends $i{constructor(t){super(t),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(t){return this.decoderPath=t,this}setDecoderConfig(t){return this.decoderConfig=t,this}setWorkerLimit(t){return this.workerLimit=t,this}load(t,e,n,i){const r=new qo(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(t,o=>{this.parse(o,e,i)},n,i)}parse(t,e,n=()=>{}){this.decodeDracoFile(t,e,null,null,be,n).catch(n)}decodeDracoFile(t,e,n,i,r=Je,o=()=>{}){const a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(t,a).then(e).catch(o)}decodeGeometry(t,e){const n=JSON.stringify(e);if(Ja.has(t)){const l=Ja.get(t);if(l.key===n)return l.promise;if(t.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i;const r=this.workerNextTaskID++,o=t.byteLength,a=this._getWorker(r,o).then(l=>(i=l,new Promise((c,h)=>{i._callbacks[r]={resolve:c,reject:h},i.postMessage({type:"decode",id:r,taskConfig:e,buffer:t},[t])}))).then(l=>this._createGeometry(l.geometry));return a.catch(()=>!0).then(()=>{i&&r&&this._releaseTask(i,r)}),Ja.set(t,{key:n,promise:a}),a}_createGeometry(t){const e=new Re;t.index&&e.setIndex(new Ve(t.index.array,1));for(let n=0;n<t.attributes.length;n++){const i=t.attributes[n],r=i.name,o=i.array,a=i.itemSize,l=new Ve(o,a);r==="color"&&(this._assignVertexColorSpace(l,i.vertexColorSpace),l.normalized=!(o instanceof Float32Array)),e.setAttribute(r,l)}return e}_assignVertexColorSpace(t,e){if(e!==be)return;const n=new kt;for(let i=0,r=t.count;i<r;i++)n.fromBufferAttribute(t,i),ae.toWorkingColorSpace(n,be),t.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(t,e){const n=new qo(this.manager);return n.setPath(this.decoderPath),n.setResponseType(e),n.setWithCredentials(this.withCredentials),new Promise((i,r)=>{n.load(t,i,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const t=typeof WebAssembly!="object"||this.decoderConfig.type==="js",e=[];return t?e.push(this._loadLibrary("draco_decoder.js","text")):(e.push(this._loadLibrary("draco_wasm_wrapper.js","text")),e.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(e).then(n=>{const i=n[0];t||(this.decoderConfig.wasmBinary=n[1]);const r=Mx.toString(),o=["/* draco decoder */",i,"","/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(t,e){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(r){const o=r.data;switch(o.type){case"decode":i._callbacks[o.id].resolve(o);break;case"error":i._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,r){return i._taskLoad>r._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[t]=e,n._taskLoad+=e,n})}_releaseTask(t,e){t._taskLoad-=t._taskCosts[e],delete t._callbacks[e],delete t._taskCosts[e]}debug(){console.log("Task load: ",this.workerPool.map(t=>t._taskLoad))}dispose(){for(let t=0;t<this.workerPool.length;++t)this.workerPool[t].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function Mx(){let s,t;onmessage=function(o){const a=o.data;switch(a.type){case"init":s=a.decoderConfig,t=new Promise(function(h){s.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(s)});break;case"decode":const l=a.buffer,c=a.taskConfig;t.then(h=>{const u=h.draco,d=new u.Decoder;try{const f=e(u,d,new Int8Array(l),c),g=f.attributes.map(_=>_.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:a.id,error:f.message})}finally{u.destroy(d)}});break}};function e(o,a,l,c){const h=c.attributeIDs,u=c.attributeTypes;let d,f;const g=a.GetEncodedGeometryType(l);if(g===o.TRIANGULAR_MESH)d=new o.Mesh,f=a.DecodeArrayToMesh(l,l.byteLength,d);else if(g===o.POINT_CLOUD)d=new o.PointCloud,f=a.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());const _={index:null,attributes:[]};for(const m in h){const p=self[u[m]];let y,x;if(c.useUniqueIDs)x=h[m],y=a.GetAttributeByUniqueId(d,x);else{if(x=a.GetAttributeId(d,o[h[m]]),x===-1)continue;y=a.GetAttribute(d,x)}const M=i(o,a,d,m,p,y);m==="color"&&(M.vertexColorSpace=c.vertexColorSpace),_.attributes.push(M)}return g===o.TRIANGULAR_MESH&&(_.index=n(o,a,d)),o.destroy(d),_}function n(o,a,l){const h=l.num_faces()*3,u=h*4,d=o._malloc(u);a.GetTrianglesUInt32Array(l,u,d);const f=new Uint32Array(o.HEAPF32.buffer,d,h).slice();return o._free(d),{array:f,itemSize:1}}function i(o,a,l,c,h,u){const d=u.num_components(),g=l.num_points()*d,_=g*h.BYTES_PER_ELEMENT,m=r(o,h),p=o._malloc(_);a.GetAttributeDataArrayForAllPoints(l,u,m,_,p);const y=new h(o.HEAPF32.buffer,p,g).slice();return o._free(p),{name:c,array:y,itemSize:d}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}const $a=101325,Qa=1270,ec=2048,yi=ec-1,xx=[[0,.42,.25,.18,.15],[.4,0,.34,.16,.1],[.24,.34,0,.28,.14],[.16,.18,.3,0,.36],[.14,.12,.18,.36,0]],yx=[[1980,3120],[2360,3680],[2680,4320],[3040,4950],[3480,5780]];function Se(s){return!Number.isFinite(s)||s>-1e-20&&s<1e-20?0:s}function Gt(s,t,e){return s<t?t:s>e?e:s}function ei(s){const t=Gt(s,0,1);return t*t*(3-2*t)}function bo(s,t,e){const n=Gt(e,3,yi-4),i=n|0,r=n-i,o=s[t-i+1&yi],a=s[t-i&yi],l=s[t-i-1&yi],c=s[t-i-2&yi],h=-r*(r-1)*(r-2)*(1/6),u=(r+1)*(r-1)*(r-2)*.5,d=-(r+1)*r*(r-2)*.5,f=(r+1)*r*(r-1)*(1/6);return h*o+u*a+d*l+f*c}function Sx(s,t,e){const n=Gt(2*Math.PI*t/e,1e-4,Math.PI*.85);return Math.atan2(s*Math.sin(n),1-s*Math.cos(n))/n}function tn(s,t,e,n,i){const r=2*Math.PI*Gt(t,20,i*.46)/i,o=Math.cos(r),l=Math.sin(r)/(2*Math.max(.15,e)),c=Math.pow(10,n/40);let h=1,u=0,d=0,f=1,g=0,_=0;if(s==="peaking")h=1+l*c,u=-2*o,d=1-l*c,f=1+l/c,g=-2*o,_=1-l/c;else if(s==="highshelf"){const p=2*Math.sqrt(c)*l;h=c*(c+1+(c-1)*o+p),u=-2*c*(c-1+(c+1)*o),d=c*(c+1+(c-1)*o-p),f=c+1-(c-1)*o+p,g=2*(c-1-(c+1)*o),_=c+1-(c-1)*o-p}else s==="lowpass"?(h=(1-o)*.5,u=1-o,d=(1-o)*.5,f=1+l,g=-2*o,_=1-l):s==="highpass"?(h=(1+o)*.5,u=-(1+o),d=(1+o)*.5,f=1+l,g=-2*o,_=1-l):s==="bandpass"&&(h=l,u=0,d=-l,f=1+l,g=-2*o,_=1-l);const m=1/f;return{b0:h*m,b1:u*m,b2:d*m,a1:g*m,a2:_*m}}function bx(s,t){const e=s-t,n=e/Math.sqrt(1+e*e*.88),i=t/Math.sqrt(1+t*t*.88);return n+i}function au(s){const t=Gt(s,0,1);if(t<=.001)return 0;const e=.028*ei(t/.1),n=.472*Math.pow(Gt((t-.05)/.6,0,1),1.25),i=.5*Math.pow(Gt((t-.62)/.38,0,1),1.5);return Gt(e+n+i,0,1)}function Md(){return[{index:1,fNominal:358.5,fSteamFull:394,overblow3x:!1,mode2Drive:.68,pOnset:.058,pLock:.145,bendLowCents:-28,bendHighCents:14,y0:.09,gain:.96,breathGain:1.3,tauPurgeRise:.8,tauPurgeCool:7.5,cutupW:.046,solo:!1,mute:!1},{index:2,fNominal:452,fSteamFull:532.5,overblow3x:!1,mode2Drive:.68,pOnset:.09,pLock:.195,bendLowCents:-34,bendHighCents:16,y0:.07,gain:1.12,breathGain:1.22,tauPurgeRise:.76,tauPurgeCool:7.2,cutupW:.041,solo:!1,mute:!1},{index:3,fNominal:556,fSteamFull:583.5,overblow3x:!0,mode2Drive:.9,pOnset:.145,pLock:.278,bendLowCents:-36,bendHighCents:19,y0:.14,gain:.76,breathGain:1.26,tauPurgeRise:.72,tauPurgeCool:6.8,cutupW:.039,solo:!1,mute:!1},{index:4,fNominal:580,fSteamFull:725.5,overblow3x:!1,mode2Drive:.72,pOnset:.205,pLock:.34,bendLowCents:-32,bendHighCents:18,y0:.14,gain:1.08,breathGain:1.1,tauPurgeRise:.58,tauPurgeCool:6.5,cutupW:.036,solo:!1,mute:!1},{index:5,fNominal:682,fSteamFull:817.5,overblow3x:!1,mode2Drive:.74,pOnset:.315,pLock:.485,bendLowCents:-36,bendHighCents:20,y0:.32,gain:1.12,breathGain:1.05,tauPurgeRise:.66,tauPurgeCool:6.2,cutupW:.033,solo:!1,mute:!1}]}class Tx{constructor(t=48e3,e=null){this.sampleRate=t,this.oversample=2,this.fsInt=this.sampleRate*this.oversample,this.dtInt=1/this.fsInt,this.leverTarget=0,this.leverSmooth=0,this.boilerPressureKpaG=Qa,this.bowlKpaG=0,this.prevBowlKpaG=0,this.plenumP=$a,this.pNorm=0,this.jetVelocity=0,this.massFlowOut=0,this.condensateWet=.85,this.bowlAcFeedback=0,this.plenumTauScale=1,this.jetGain=1,this.turbulenceGain=1,this.sputterGain=.42,this.couplingCoeff=.016,this.overblowEnabled=!0,this.rngState=308724006,this.sputterFast=0,this.sputterSlow=0,this.boilFast=0,this.boilSlow=0,this.slotJetLow={z1:0,z2:0,c:null},this.slotJetBp1={z1:0,z2:0,c:null},this.slotJetBp2={z1:0,z2:0,c:null},this.slotJetLp={z1:0,z2:0,c:null},this.crackPuffEnv=0,this.hpSub1={z1:0,z2:0,c:null},this.hpSub2={z1:0,z2:0,c:null},this.bodyBowlLow={z1:0,z2:0,c:null},this.bodyBowlMid={z1:0,z2:0,c:null},this.radMidPresence={z1:0,z2:0,c:null},this.radShelf={z1:0,z2:0,c:null},this.bellHornLp1={z1:0,z2:0,c:null},this.bellHornLp2={z1:0,z2:0,c:null},this.aaFilter={z1:0,z2:0,c:null},this.mixDcX1=0,this.mixDcY1=0,this.sleeping=!0,this.quietSamples=0,this.bypass=!1,this.chambers=[],this.prevChamberPressures=new Float64Array(5),this.telemetry={lever:0,valveCv:0,plenumKpaG:0,jetVelocity:0,massFlow:0,overblowBlend:0,condensateWet:0,steamReplace:[0,0,0,0,0],chamberOnset:[0,0,0,0,0],chamberRmsDb:[-96,-96,-96,-96,-96],chamberFreqs:[358.5,452,556,580,682]},this._initChambers(Md()),this._updateFilterCoefficients(),e&&this.applyConfig(e)}_initChambers(t){this.chambers=t.map((e,n)=>{const i=e.fNominal??e.fMid??440,r=e.fSteamFull??e.fFull??i*1.12;return{index:n+1,fNominal:i,fSteamFull:r,overblow3x:!!e.overblow3x,mode2Drive:e.mode2Drive??.72,pOnset:e.pOnset??.06+n*.06,pLock:e.pLock??.15+n*.08,bendLowCents:e.bendLowCents??-34,bendHighCents:e.bendHighCents??18,y0:e.y0??.14,gain:e.gain??1.05,breathGain:e.breathGain??1.15,tauPurgeRise:e.tauPurgeRise??.74,tauPurgeCool:e.tauPurgeCool??6.8,cutupW:e.cutupW??.04,solo:!!e.solo,mute:!!e.mute,fcBoreFixed:n===2?4100:Gt(r*5.2,2100,4300),boreBuf:new Float64Array(ec),jetBuf:new Float64Array(ec),wIdx:0,yGas:0,yWall:0,ySteam:0,onsetSmooth:0,overblowBlend:0,fSmooth:i*.98,tau1Smooth:80,tau3Smooth:27,rBoreSmooth:.84,lpState:0,dcX1:0,dcY1:0,radShearLp1:0,radShearLp2:0,puffMean:0,lipEnvSmooth:0,prevMouthFlow:0,formantZ1:0,formantZ2:0,formant3Z1:0,formant3Z2:0,edgeLp:0,edgeHp:0,hfJetLp:0,hfJetHp:0,shell1:{z1:0,z2:0,c:null},shell2:{z1:0,z2:0,c:null},eddyFast:0,eddySlow:0,boilChFast:0,boilChSlow:0,rmsAcc:0,rmsCount:0,lastOut:0,lastFreq:i}})}_runBiquad(t,e){const n=t.c,i=n.b0*e+t.z1;return t.z1=Se(n.b1*e-n.a1*i+t.z2),t.z2=Se(n.b2*e-n.a2*i),Se(i)}_updateFilterCoefficients(){this.fsInt=this.sampleRate*this.oversample,this.dtInt=1/this.fsInt;const t=this.fsInt;this.dcR=Math.exp(-2*Math.PI*28/t),this.mixDcR=Math.exp(-2*Math.PI*24/t),this.aPuffDc=1-Math.exp(-2*Math.PI*24/t),this.aLipEnv=1-Math.exp(-2*Math.PI*1800/t),this.aSputFast=1-Math.exp(-2*Math.PI*26/t),this.aSputSlow=1-Math.exp(-2*Math.PI*7/t),this.sputScale=Math.sqrt(t*3/42),this.aEddyFast=1-Math.exp(-2*Math.PI*5.8/t),this.aEddySlow=1-Math.exp(-2*Math.PI*.9/t),this.eddyScale=Math.sqrt(t*3/10.5),this.aBoilChFast=1-Math.exp(-2*Math.PI*18/t),this.aBoilChSlow=1-Math.exp(-2*Math.PI*4.5/t),this.boilChScale=Math.sqrt(t*3/30),this.aEdgeLp=Math.exp(-2*Math.PI*2850/t),this.aEdgeHp=Math.exp(-2*Math.PI*820/t),this.aHfJetLp=Math.exp(-2*Math.PI*5500/t),this.aHfJetHp=Math.exp(-2*Math.PI*1350/t),this.slotJetLow.c=tn("bandpass",500,.4,0,t),this.slotJetBp1.c=tn("bandpass",1180,.72,0,t),this.slotJetBp2.c=tn("bandpass",2450,.82,0,t),this.slotJetLp.c=tn("lowpass",3850,.72,0,t);for(let e=0;e<this.chambers.length;e++){const n=this.chambers[e],[i,r]=yx[e]||[2400,4200];n.shell1.c=tn("bandpass",i,3,0,t),n.shell2.c=tn("bandpass",r,3.4,0,t),n.lpBoreA=Math.exp(-2*Math.PI*n.fcBoreFixed/t)}this.hpSub1.c=tn("highpass",346,.76,0,t),this.hpSub2.c=tn("highpass",320,.73,0,t),this.bodyBowlLow.c=tn("peaking",404,1.05,.6,t),this.bodyBowlMid.c=tn("peaking",635,1.15,-1.2,t),this.radMidPresence.c=tn("peaking",1680,.88,6.2,t),this.radShelf.c=tn("highshelf",1620,.65,7.2,t),this.bellHornLp1.c=tn("lowpass",3960,.71,0,t),this.bellHornLp2.c=tn("lowpass",6150,.71,0,t),this.aaFilter.c=tn("lowpass",.43*this.sampleRate,Math.SQRT1_2,0,t)}setOversample(t){const e=t===1?1:2;e!==this.oversample&&(this.oversample=e,this._updateFilterCoefficients(),this.resetStates())}resetStates(){for(let t=0;t<this.chambers.length;t++){const e=this.chambers[t];e.boreBuf.fill(0),e.jetBuf.fill(0),e.wIdx=0,e.yGas=0,e.yWall=0,e.ySteam=0,e.onsetSmooth=0,e.overblowBlend=0,e.fSmooth=e.fNominal*.98,e.rBoreSmooth=.84,e.lpState=0,e.dcX1=0,e.dcY1=0,e.radShearLp1=0,e.radShearLp2=0,e.puffMean=0,e.lipEnvSmooth=0,e.prevMouthFlow=0,e.formantZ1=0,e.formantZ2=0,e.formant3Z1=0,e.formant3Z2=0,e.edgeLp=0,e.edgeHp=0,e.hfJetLp=0,e.hfJetHp=0,e.shell1.z1=0,e.shell1.z2=0,e.shell2.z1=0,e.shell2.z2=0,e.eddyFast=0,e.eddySlow=0,e.boilChFast=0,e.boilChSlow=0,e.rmsAcc=0,e.rmsCount=0,e.lastOut=0,this.prevChamberPressures[t]=0}this.bowlKpaG=0,this.prevBowlKpaG=0,this.plenumP=$a,this.pNorm=0,this.jetVelocity=0,this.condensateWet=.85,this.bowlAcFeedback=0,this.crackPuffEnv=0,this.sputterFast=0,this.sputterSlow=0,this.boilFast=0,this.boilSlow=0;for(const t of[this.slotJetLow,this.slotJetBp1,this.slotJetBp2,this.slotJetLp,this.hpSub1,this.hpSub2,this.bodyBowlLow,this.bodyBowlMid,this.radMidPresence,this.radShelf,this.bellHornLp1,this.bellHornLp2,this.aaFilter])t.z1=0,t.z2=0;this.mixDcX1=0,this.mixDcY1=0}applyConfig(t){if(!(!t||typeof t!="object")&&(t.boilerPressureKpaG!==void 0&&(this.boilerPressureKpaG=Gt(Number(t.boilerPressureKpaG),500,1500)),t.oversample!==void 0&&this.setOversample(Number(t.oversample)),t.plenumTauScale!==void 0&&(this.plenumTauScale=Gt(Number(t.plenumTauScale),.35,3.5)),t.jetGain!==void 0&&(this.jetGain=Gt(Number(t.jetGain),.3,2)),t.turbulenceGain!==void 0&&(this.turbulenceGain=Gt(Number(t.turbulenceGain),0,2.5)),t.sputterGain!==void 0&&(this.sputterGain=Gt(Number(t.sputterGain),0,1.5)),t.couplingCoeff!==void 0&&(this.couplingCoeff=Gt(Number(t.couplingCoeff),0,.06)),t.overblowEnabled!==void 0&&(this.overblowEnabled=!!t.overblowEnabled),Array.isArray(t.chambers)))for(let e=0;e<Math.min(5,t.chambers.length);e++){const n=t.chambers[e],i=this.chambers[e];!n||!i||((n.fNominal!==void 0||n.fMid!==void 0)&&(i.fNominal=Gt(Number(n.fNominal??n.fMid),200,1400)),(n.fSteamFull!==void 0||n.fFull!==void 0)&&(i.fSteamFull=Gt(Number(n.fSteamFull??n.fFull),200,1600),i.fcBoreFixed=e===2?4100:Gt(i.fSteamFull*5.2,2100,4300),i.lpBoreA=Math.exp(-2*Math.PI*i.fcBoreFixed/this.fsInt)),n.overblow3x!==void 0&&(i.overblow3x=!!n.overblow3x),n.mode2Drive!==void 0&&(i.mode2Drive=Gt(Number(n.mode2Drive),0,1.5)),n.pOnset!==void 0&&(i.pOnset=Gt(Number(n.pOnset),.02,.75)),n.pLock!==void 0&&(i.pLock=Gt(Number(n.pLock),i.pOnset+.03,.92)),n.y0!==void 0&&(i.y0=Gt(Number(n.y0),-.45,.45)),n.gain!==void 0&&(i.gain=Gt(Number(n.gain),0,2.5)),n.cutupW!==void 0&&(i.cutupW=Gt(Number(n.cutupW),.018,.08)),n.solo!==void 0&&(i.solo=!!n.solo),n.mute!==void 0&&(i.mute=!!n.mute))}}setLever(t){this.leverTarget=Gt(Number(t)||0,0,1),this.leverTarget>1e-4&&(this.sleeping=!1,this.quietSamples=0)}_nextRand(){let t=this.rngState|0;return t^=t<<13,t^=t>>>17,t^=t<<5,this.rngState=t,(t>>>0)/2147483648-1}_stepPhysicsSample(){const t=this.dtInt,e=this.fsInt,n=this.leverTarget>this.leverSmooth?.016:.024;this.leverSmooth+=(this.leverTarget-this.leverSmooth)*(1-Math.exp(-t/n));const i=au(this.leverSmooth),r=this.boilerPressureKpaG/Qa,o=this.boilerPressureKpaG*.88*(1.35*i/(1+.35*i)),l=(o>this.bowlKpaG?.048-.018*i:.155)*this.plenumTauScale;this.prevBowlKpaG=this.bowlKpaG,this.bowlKpaG+=(o-this.bowlKpaG)*(1-Math.exp(-t/Math.max(.008,l))),this.bowlKpaG<1e-4&&this.leverSmooth<1e-4&&(this.bowlKpaG=0);const c=Math.max(0,(this.bowlKpaG-this.prevBowlKpaG)/(t*9500)),h=Gt(c*(.55+.65*this.condensateWet),0,1.35),u=h>this.crackPuffEnv?.01:.095;this.crackPuffEnv+=(h-this.crackPuffEnv)*(1-Math.exp(-t/u)),this.plenumP=$a+this.bowlKpaG*1e3;const d=this.bowlKpaG/(.88*Qa),f=Math.max(0,d*(1+this.bowlAcFeedback));if(this.pNorm=f,d>.06){const B=(.75+2.1*d)/.28;this.condensateWet+=(0-this.condensateWet)*(1-Math.exp(-t*B))}else this.condensateWet+=(.85-this.condensateWet)*(1-Math.exp(-t/5.5));const g=this._nextRand();this.sputterFast+=(g-this.sputterFast)*this.aSputFast,this.sputterSlow+=(this.sputterFast-this.sputterSlow)*this.aSputSlow;const _=Gt((this.sputterFast-this.sputterSlow)*this.sputScale,-1.2,1.2);this.boilFast+=(g-this.boilFast)*this.aEddyFast,this.boilSlow+=(this.boilFast-this.boilSlow)*this.aEddySlow;const m=Gt((this.boilFast-this.boilSlow)*this.eddyScale,-1.2,1.2),p=this.sputterGain*this.condensateWet*ei(d/.07)*(1-.35*ei((d-.7)/.3)),y=1+.14*p*_;this.jetVelocity=312*Math.pow(Gt(f,0,1.25),.54)*(1+.004*m*this.turbulenceGain)*(1+.04*p*_),this.massFlowOut=.245*r*Math.pow(Gt(d,0,1.25),.82);const x=this._nextRand(),M=this._runBiquad(this.slotJetLow,x),L=this._runBiquad(this.slotJetLp,.74*this._runBiquad(this.slotJetBp1,x)+.54*this._runBiquad(this.slotJetBp2,x)),b=Gt(1+this.bowlAcFeedback*16,.65,1.42),A=.016*Math.pow(Gt(f,0,1.2),.7)+.128*Math.pow(Gt(f,0,1.2),1.85),N=.012*Math.pow(Gt(f,0,1.2),.68)+.016*Math.pow(Gt(f,0,1.2),1.85),E=this.turbulenceGain*y*b*(A*M+(N+.038*this.crackPuffEnv)*L);let v=!1;for(let B=0;B<5;B++)if(this.chambers[B].solo){v=!0;break}let w=v?0:E,D=0;for(let B=0;B<5;B++){const S=this.chambers[B],j=S.wIdx,k=Gt((f-S.pOnset)/Math.max(.03,S.pLock-S.pOnset),0,1),K=ei(k),F=K>S.onsetSmooth?.022:.052;S.onsetSmooth+=(K-S.onsetSmooth)*(1-Math.exp(-t/F));const W=S.onsetSmooth,st=4*W*(1-W);let ft=0;d>.2&&(ft=Math.pow(Gt((d-.2)/.72,0,1),1.2));const $=ft>=S.yGas?S.tauPurgeRise/(.36+.78*Math.min(1.2,d)):d<.22?.3:.8;S.yGas+=(ft-S.yGas)*(1-Math.exp(-t/Math.max(.06,$))),S.yGas=Gt(S.yGas,0,1);const pt=ft>=S.yWall?1.45:S.tauPurgeCool;S.yWall+=(ft-S.yWall)*(1-Math.exp(-t/pt)),S.yWall=Gt(S.yWall,0,1),S.ySteam=Gt(.86*S.yGas+.14*S.yWall,0,1);const z=1-ei((f-S.pOnset)/Math.max(.15,.5-S.pOnset)),at=ei((f-.96)/.14),gt=S.bendLowCents*z+S.bendHighCents*at,et=Math.pow(2,gt/1200),nt=(S.fNominal+(S.fSteamFull-S.fNominal)*S.ySteam)*et;S.fSmooth+=(nt-S.fSmooth)*(1-Math.exp(-t/.016));const ct=this._nextRand();S.eddyFast+=(ct-S.eddyFast)*this.aEddyFast,S.eddySlow+=(S.eddyFast-S.eddySlow)*this.aEddySlow;const P=Gt((S.eddyFast-S.eddySlow)*this.eddyScale,-1.4,1.4);S.boilChFast+=(ct-S.boilChFast)*this.aBoilChFast,S.boilChSlow+=(S.boilChFast-S.boilChSlow)*this.aBoilChSlow;const Tt=Gt((S.boilChFast-S.boilChSlow)*this.boilChScale,-1.4,1.4),dt=Gt(f,0,1.15),yt=this.turbulenceGain,lt=(.0014+.0016*dt+.0028*st)*yt,It=(5e-4+9e-4*dt)*yt,_t=Gt(S.fSmooth*(1+P*lt+Tt*It),160,1600),T=S.overblow3x&&this.overblowEnabled?ei((f-.66)/.2)*ei((S.ySteam-.32)/.38):0,X=T>S.overblowBlend?.16:.42;S.overblowBlend+=(T-S.overblowBlend)*(1-Math.exp(-t/X));const tt=S.overblowBlend*Gt(.88+yt*(.22*P+.14*Tt),.52,1.22),Q=ei((f-.5)/.42),it=S.lpBoreA,Pt=_t*(1+1.984*S.overblowBlend),St=Sx(it,Pt,e),bt=e/(2*_t)-St,Xt=.844+.072*W,ht=Xt>S.rBoreSmooth?.016:.09;S.rBoreSmooth+=(Xt-S.rBoreSmooth)*(1-Math.exp(-t/ht));const vt=bo(S.boreBuf,j,bt);S.lpState=Se((1-it)*vt+it*S.lpState);const zt=-S.rBoreSmooth*S.lpState,Ht=vt-S.lpState*.65;S.jetBuf[j&yi]=S.lpState;const wt=e/(2*_t),te=e/(2*_t*2.984),Kt=Gt(1.05-.12*dt,.89,1.11),le=1+yt*(.025*st*P+.008*dt*Tt),H=1+yt*(.016*P+.012*dt*Tt),At=Gt(wt*Kt*le,wt*.82,wt*1.2),rt=Gt(te*(.98+.02*Kt)*H,te*.8,te*1.22),q=1-Math.exp(-t/.0025);S.tau1Smooth+=(At-S.tau1Smooth)*q,S.tau3Smooth+=(rt-S.tau3Smooth)*q;const ut=bo(S.jetBuf,j,S.tau1Smooth),ot=bo(S.jetBuf,j,S.tau3Smooth),Ot=bo(S.jetBuf,j,S.tau3Smooth*2),Dt=(ot-S.lpState-Ot)*.62;S.edgeLp=Se(this.aEdgeLp*S.edgeLp+(1-this.aEdgeLp)*ct),S.edgeHp=Se(this.aEdgeHp*S.edgeHp+(1-this.aEdgeHp)*S.edgeLp);const qt=S.edgeLp-S.edgeHp,Jt=2*Math.PI*Gt(_t,200,1800)/e,ce=1-Jt/6.5,Ce=(1-ce)*qt+2*ce*Math.cos(Jt)*S.formantZ1-ce*ce*S.formantZ2;S.formantZ2=Se(S.formantZ1),S.formantZ1=Se(Ce);const En=2*Math.PI*Gt(_t*2.98,600,4600)/e,Be=1-En/4,on=(1-Be)*qt+2*Be*Math.cos(En)*S.formant3Z1-Be*Be*S.formant3Z2;S.formant3Z2=Se(S.formant3Z1),S.formant3Z1=Se(on);const an=(.88*S.formantZ1+.26*S.formant3Z1)*S.breathGain,In=Math.pow(Gt(f/.18,0,1.5),.7),_n=Math.max(.04,1-.68*W-.28*Q)+.62*st,vn=Gt(.26+1.45*Math.max(0,S.lpState*2.5)+.75*Math.abs(Ht*2),.2,2.15),Ri=yt*y*(.082*In*_n*an+.017*W*(.42+.45*dt)*(1-.48*Q)*vn*(.65*an+.35*qt));let Nn=0;if(this.couplingCoeff>0){const zd=xx[B];for(let Js=0;Js<5;Js++)Js!==B&&(Nn+=zd[Js]*this.prevChamberPressures[Js]);Nn*=this.couplingCoeff}const Ci=Gt(1+yt*(.16*P+.14*Tt),.68,1.34),Qi=S.mode2Drive*Math.pow(Q,1.15)*Ci,qs=1-.91*S.overblowBlend,js=ut*qs+Dt*(tt*1.45+Qi*(1-.78*S.overblowBlend)),Ks=2.35+2*Math.pow(Q,1.1)+.4*tt,aa=S.y0*(.08+.92*Q)+yt*(.018*st*P+.015*dt*Tt),la=Ks*(js+Nn*1.35)+Ri*1.25,ca=bx(la,aa),R=1+yt*((.18*st+.028*dt)*P+.024*dt*Tt),J=.064*(1.18-.16*Q)*this.jetGain*W*R*y*(.98+.26*Math.pow(dt,.75))*ca+Ri,Y=zt+J,Mt=Y-S.dcX1+this.dcR*S.dcY1;S.dcX1=Se(Y),S.dcY1=Se(Mt);const Lt=1+yt*(.14*P+.12*Tt),Nt=(S.lpState*2+J*2.3)*Lt,Ut=.5*(Nt+Math.sqrt(Nt*Nt+.24));S.puffMean+=(Ut-S.puffMean)*this.aPuffDc;const jt=(Ut-S.puffMean)*(.03+.88*Math.pow(Q,1.15)),Zt=B===4?.56:B===3?.34:.24,Wt=B===0?1.48:B===1?1.52:B===3?.56:.24,oe=-Dt*(Wt*Math.pow(Q,1.08)*Ci)*(1-.72*S.overblowBlend),he=.96*S.lpState+J*(1.02+.68*Q)+jt*Zt+oe,ye=_t*(1+1.984*S.overblowBlend),xe=Gt(ye*(1.28+3.25*Math.pow(Q,1.12)),460,4350),se=Math.exp(-2*Math.PI*xe/e);S.radShearLp1=Se(se*S.radShearLp1+(1-se)*he),S.radShearLp2=Se(se*S.radShearLp2+(1-se)*S.radShearLp1);const Vt=S.radShearLp2,Le=520/Math.max(360,ye)*(e/96e3),ue=(Vt-S.prevMouthFlow)*Le;S.prevMouthFlow=Se(Vt);const un=Math.max(0,Ut)+.65*Math.abs(Ht*2.4);S.lipEnvSmooth+=(un-S.lipEnvSmooth)*this.aLipEnv;const hi=Gt(.22+2.35*S.lipEnvSmooth,.18,2.8),$e=this._nextRand();S.hfJetLp=Se(this.aHfJetLp*S.hfJetLp+(1-this.aHfJetLp)*$e),S.hfJetHp=Se(this.aHfJetHp*S.hfJetHp+(1-this.aHfJetHp)*S.hfJetLp);const ge=(S.hfJetLp-S.hfJetHp)*hi,ln=.78*this._runBiquad(S.shell1,ge)+.54*this._runBiquad(S.shell2,ge)+.34*ge,cn=(.35+.65*yt)*y*W*(.004+.185*Math.pow(Q,1.2))*ln,We=.4+.6*Gt(vn*.6,0,1.45),Ye=yt*y*(In+.55*this.crackPuffEnv)*(.13*_n+.055*W*(1-.55*Q))*We*(.68*an+.32*qt),Zs=B===0?1.02-.12*Q:B===1?1.04+.08*Q:B===2?.34+1.16*S.overblowBlend:B===3?1.32-.32*Q:.78+.5*Q,An=((1.44-.82*Q)*Vt+(.1+4.85*Math.pow(Q,1.1))*ue+Ye*(1-.58*Q)+cn*1.35)*S.gain*Zs;!Number.isFinite(Mt)||!Number.isFinite(S.lpState)||!Number.isFinite(An)?(S.boreBuf.fill(0),S.jetBuf.fill(0),S.lpState=0,S.dcX1=0,S.dcY1=0,S.radShearLp1=0,S.radShearLp2=0,S.puffMean=0,S.lipEnvSmooth=0,S.prevMouthFlow=0):S.boreBuf[j&yi]=Se(Gt(Mt,-3.5,3.5)),S.wIdx=j+1&yi;const Hr=Number.isFinite(An)?An*.095:0;S.lastOut=Hr,S.lastFreq=S.fSmooth*(1+1.984*S.overblowBlend),S.rmsAcc+=Hr*Hr*24,S.rmsCount++,D+=S.lpState,!S.mute&&(!v||S.solo)&&(w+=Hr)}for(let B=0;B<5;B++)this.prevChamberPressures[B]=this.chambers[B].lpState;this.bowlAcFeedback=Se(Gt(D*this.couplingCoeff*.35,-.025,.025));const U=w-this.mixDcX1+this.mixDcR*this.mixDcY1;this.mixDcX1=Se(w),this.mixDcY1=Se(U);let O=this._runBiquad(this.hpSub1,this.mixDcY1);return O=this._runBiquad(this.hpSub2,O),O=this._runBiquad(this.bodyBowlLow,O),O=this._runBiquad(this.bodyBowlMid,O),O=this._runBiquad(this.radMidPresence,O),O=this._runBiquad(this.radShelf,O),O=this._runBiquad(this.bellHornLp1,O),O=this._runBiquad(this.bellHornLp2,O),this.oversample===2&&(O=this._runBiquad(this.aaFilter,O)),Number.isFinite(O)?O:0}process(t,e,n){if(this.bypass||this.sleeping){t.fill(0),e&&e!==t&&e.fill(0);return}const i=this.oversample;let r=0;for(let o=0;o<n;o++){let a=0;i===2?(this._stepPhysicsSample(),a=this._stepPhysicsSample()):a=this._stepPhysicsSample();const l=e&&e!==t?(this.chambers[0].lastOut+.6*this.chambers[1].lastOut-.6*this.chambers[3].lastOut-this.chambers[4].lastOut)*.035:0,c=a+l,h=Math.abs(c),u=h<=.94?c:(c<0?-1:1)*(.94+.05*Math.tanh((h-.94)/.05));if(t[o]=Se(u),h>r&&(r=h),e&&e!==t){const d=a-l,f=Math.abs(d),g=f<=.94?d:(d<0?-1:1)*(.94+.05*Math.tanh((f-.94)/.05));e[o]=Se(g),f>r&&(r=f)}}this.leverTarget<=1e-4&&this.leverSmooth<=1e-4&&r<1e-6?(this.quietSamples+=n,this.quietSamples>=Math.round(.5*this.sampleRate)&&(this.resetStates(),this.sleeping=!0,this.quietSamples=0)):this.quietSamples=0}consumeTelemetry(){for(let t=0;t<5;t++){const e=this.chambers[t],n=e.rmsCount>0?e.rmsAcc/e.rmsCount:0;e.rmsAcc=0,e.rmsCount=0,this.telemetry.steamReplace[t]=e.ySteam,this.telemetry.chamberOnset[t]=e.onsetSmooth,this.telemetry.chamberRmsDb[t]=10*Math.log10(n+1e-12),this.telemetry.chamberFreqs[t]=e.lastFreq}return this.telemetry.lever=this.leverSmooth,this.telemetry.valveCv=au(this.leverSmooth),this.telemetry.plenumKpaG=this.bowlKpaG,this.telemetry.jetVelocity=this.jetVelocity,this.telemetry.massFlow=this.massFlowOut,this.telemetry.overblowBlend=this.chambers[2].overblowBlend,this.telemetry.condensateWet=this.condensateWet,this.telemetry}}if(typeof AudioWorkletProcessor<"u"&&typeof registerProcessor=="function"){class s extends AudioWorkletProcessor{constructor(e){super();const n=e?.processorOptions?.config??null;this.core=new Tx(sampleRate,n),this.framesSinceTelemetry=0,this.procAvgMs=0,this.procMaxMs=0,this.port.onmessage=i=>{const r=i.data;r&&(r.type==="lever"?this.core.setLever(r.value):r.type==="config"?this.core.applyConfig(r.config):r.type==="reset"?(this.core.resetStates(),this.core.sleeping=!0,this.core.quietSamples=0):r.type==="bypass"?this.core.bypass=!!r.value:r.type==="getDiag"&&(this.port.postMessage({type:"diag",sleeping:this.core.sleeping,bypass:this.core.bypass,avgMs:this.procAvgMs,maxMs:this.procMaxMs}),this.procMaxMs=0))}}process(e,n){const i=n[0];if(!i||i.length===0)return!0;const r=i[0],o=i.length>1?i[1]:i[0],a=typeof performance<"u"?performance.now():0;if(this.core.process(r,o,r.length),typeof performance<"u"){const l=performance.now()-a;this.procAvgMs=this.procAvgMs*.96+l*.04,l>this.procMaxMs&&(this.procMaxMs=l)}if(!this.core.sleeping&&!this.core.bypass&&(this.framesSinceTelemetry+=r.length,this.framesSinceTelemetry>=1536)){this.framesSinceTelemetry=0;const l=this.core.consumeTelemetry();this.port.postMessage({type:"telemetry",lever:l.lever,valveCv:l.valveCv,plenumKpaG:l.plenumKpaG,jetVelocity:l.jetVelocity,massFlow:l.massFlow,overblowBlend:l.overblowBlend,condensateWet:l.condensateWet,steamReplace:[...l.steamReplace],chamberOnset:[...l.chamberOnset],chamberRmsDb:[...l.chamberRmsDb],chamberFreqs:[...l.chamberFreqs]})}return!0}}registerProcessor("c1266-whistle-processor",s)}const Ex=Md(),ji={id:"c1266_calibrated",name:"C12 66 実車DSP較正標準 (F6jbPoRi57E準拠)",description:"真岡鐵道 C12 66 基準録音(区間A/B/C)のスペクトル・過渡応答・山裾残響に厳密一致",boilerPressureKpaG:1270,oversample:2,plenumTauScale:1,jetGain:1,turbulenceGain:1,sputterGain:.42,couplingCoeff:.018,overblowEnabled:!0,ambienceAmount:.45,distanceMeters:16,masterVolume:.84,chambers:Ex.map((s,t)=>({...s,name:["第1音室 (最低音・胴鳴り基幹)","第2音室 (長三度・中低域核)","第3音室 (五度・強吹き3f開花)","第4音室 (長六度・倍音支柱)","第5音室 (最高音・高開度ロック)"][t]}))};({...ji,chambers:ji.chambers.map(s=>({...s}))});const xd={...ji,id:"c1266_cab_dry_3d",name:"C12 66 キャブ横近接ドライ (Web 3D音源直結用)",description:"区間C(13m15s)相当の純粋近接ドライ出力 (Three.js PannerNode統合基準)",ambienceAmount:0,distanceMeters:2,chambers:ji.chambers.map(s=>({...s}))};({...ji,chambers:ji.chambers.map(s=>({...s}))});function tl(s,t,e){return s<t?t:s>e?e:s}function Ax(s=.45,t=12){const e=tl(Number(s)??.45,0,1),n=tl(Number(t)||12,1.5,300);if(e<=.001)return{ambienceAmount:0,distanceMeters:n,fc:2e4,dryGain:1,wetGain:0};const i=2+(n-2)*(.25+.75*e),r=2e4*Math.pow(2/Math.max(2,i),.22),o=tl(r,4200,2e4),a=Math.min(1,Math.pow(10/Math.max(10,i),.2)),l=a*(1-.18*e),c=a*(.54*Math.pow(e,.93));return{ambienceAmount:e,distanceMeters:n,fc:o,dryGain:l,wetGain:c}}function wx(s,t=3.2){const e=Math.max(8e3,Number(s)||48e3),n=Math.max(1,Math.floor(e*t)),i=new Float32Array(n),r=new Float32Array(n),o=[{t:.135,gL:.065,gR:.055,spreadMs:24},{t:.235,gL:.095,gR:-.085,spreadMs:36},{t:.355,gL:.125,gR:.11,spreadMs:48},{t:.465,gL:-.095,gR:.105,spreadMs:56},{t:.76,gL:.078,gR:.07,spreadMs:72},{t:1.05,gL:-.052,gR:.056,spreadMs:85},{t:1.33,gL:.036,gR:-.04,spreadMs:96}],a=4.1/6.9078,l=3.5/6.9078,c=1.65/6.9078,h=Math.exp(-2*Math.PI*1200/e),u=Math.exp(-2*Math.PI*3e3/e),d=Math.exp(-2*Math.PI*6500/e),f=Math.exp(-2*Math.PI*240/e),g=[1813145249,2654435769],_=[i,r];for(let x=0;x<2;x++){const M=_[x];let L=g[x],b=0,A=0,N=0,E=0;for(let v=0;v<n;v++){L^=L<<13,L^=L>>>17,L^=L<<5;const w=(L>>>0)/2147483648-1,D=v/e,U=D<.075?D/.075*(D/.075):1;b=h*b+(1-h)*w,A=u*A+(1-u)*w,N=d*N+(1-d)*w,E=f*E+(1-f)*b;const O=b-E,B=A-b,S=N-A,j=1+.42*Math.exp(-Math.pow((D-.36)/.16,2))+.26*Math.exp(-Math.pow((D-.78)/.22,2)),k=Math.exp(-D/a)*.46*j,K=Math.exp(-D/l)*.3*j,F=Math.exp(-D/c)*.12;M[v]=U*(O*k+B*K+S*F)}for(let v=0;v<o.length;v++){const w=o[v],D=x===0?w.gL:w.gR,U=Math.floor((w.t+(x===0?-1:1)*.0031*(v%3+1))*e),O=Math.max(8,Math.floor(w.spreadMs*5e-4*e));let B=0;for(let k=-O;k<=O;k++){const K=.5*(1+Math.cos(Math.PI*k/(O+1)));B+=K*K}const S=D/Math.sqrt(Math.max(1,B));let j=0;for(let k=-O;k<=O;k++){const K=U+k;if(K>=1&&K<n){L^=L<<13,L^=L>>>17,L^=L<<5;const F=(L>>>0)/2147483648-1;j=u*j+(1-u)*F;const W=.5*(1+Math.cos(Math.PI*k/(O+1)));M[K]+=S*W*j*1.75}}}}let m=0;for(let x=0;x<n;x++)m+=.5*(i[x]*i[x]+r[x]*r[x]);const p=m>1e-8?1/Math.sqrt(m):1,y=Math.min(1.8,p*.54);for(let x=0;x<n;x++)i[x]*=y,r[x]*=y;return{length:n,left:i,right:r,durationSec:t}}let yd=class{constructor(t,e={}){this.ctx=t,this.workletUrl=e.workletUrl??new URL(""+new URL("whistle-worklet-DSU0Umza.js",import.meta.url).href,import.meta.url).href,this.config=JSON.parse(JSON.stringify(e.config??ji)),this.onTelemetry=e.onTelemetry??null,this.workletNode=null,this.dryOutputNode=null,this.distFilter=null,this.convolverNode=null,this.dryGain=null,this.wetGain=null,this.outputNode=null,this._readyPromise=null}async init(){return this._readyPromise?this._readyPromise:(this._readyPromise=(async()=>(await this.ctx.audioWorklet.addModule(this.workletUrl),this.workletNode=new AudioWorkletNode(this.ctx,"c1266-whistle-processor",{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2],processorOptions:{config:this.config}}),this.workletNode.port.onmessage=t=>{t.data?.type==="telemetry"&&typeof this.onTelemetry=="function"&&this.onTelemetry(t.data)},this.dryOutputNode=this.ctx.createGain(),this.dryOutputNode.gain.value=1,this.distFilter=this.ctx.createBiquadFilter(),this.distFilter.type="lowpass",this.distFilter.Q.value=.65,this.dryGain=this.ctx.createGain(),this.wetGain=this.ctx.createGain(),this.convolverNode=this.ctx.createConvolver(),this.convolverNode.buffer=this._buildOutdoorImpulseBuffer(3.6),this.outputNode=this.ctx.createGain(),this.outputNode.gain.value=this.config.masterVolume??.84,this.workletNode.connect(this.dryOutputNode),this.dryOutputNode.connect(this.distFilter),this.distFilter.connect(this.dryGain),this.distFilter.connect(this.convolverNode),this.convolverNode.connect(this.wetGain),this.dryGain.connect(this.outputNode),this.wetGain.connect(this.outputNode),this.updateAmbienceRouting(),this))(),this._readyPromise)}_buildOutdoorImpulseBuffer(t=3.6){const e=this.ctx.sampleRate,n=wx(e,t),i=this.ctx.createBuffer(2,n.length,e);return i.getChannelData(0).set(n.left),i.getChannelData(1).set(n.right),i}connectDryTo(t){if(!this.dryOutputNode)throw new Error("Call await engine.init() before connectDryTo().");return this.dryOutputNode.connect(t),t}connectOutputTo(t){if(!this.outputNode)throw new Error("Call await engine.init() before connectOutputTo().");return this.outputNode.connect(t),t}setLever(t){const e=Math.max(0,Math.min(1,Number(t)||0));this.workletNode&&this.workletNode.port.postMessage({type:"lever",value:e})}setMasterVolume(t){const e=Math.max(0,Math.min(1.5,Number(t)??.84));this.config.masterVolume=e,this.outputNode&&this.outputNode.gain.setTargetAtTime(e,this.ctx.currentTime,.02)}setAmbience(t,e=this.config.distanceMeters){this.config.ambienceAmount=Math.max(0,Math.min(1,Number(t)??.45)),e!==void 0&&(this.config.distanceMeters=Math.max(1.5,Math.min(300,Number(e)||16))),this.updateAmbienceRouting()}updateAmbienceRouting(){if(!this.distFilter||!this.dryGain||!this.wetGain)return;const t=Ax(this.config.ambienceAmount??.45,this.config.distanceMeters??16),e=this.ctx.currentTime;return this.distFilter.frequency.setTargetAtTime(t.fc,e,.03),this.dryGain.gain.setTargetAtTime(t.dryGain,e,.03),this.wetGain.gain.setTargetAtTime(t.wetGain,e,.03),t}applyConfig(t){Object.assign(this.config,t),this.workletNode&&this.workletNode.port.postMessage({type:"config",config:this.config}),(t.ambienceAmount!==void 0||t.distanceMeters!==void 0)&&this.updateAmbienceRouting(),t.masterVolume!==void 0&&this.setMasterVolume(t.masterVolume)}reset(){this.workletNode&&this.workletNode.port.postMessage({type:"reset"})}};class Rx{ctx;engine;ready=!1;pendingLever=0;deferredTootOpening=0;deferredTootTimer=null;onCtxStateChange;lastDiag={sleeping:!0,bypass:!1,avgMs:0,maxMs:0};constructor(t,e){this.ctx=t,this.onCtxStateChange=()=>this.flushDeferredToot(),this.ctx.addEventListener("statechange",this.onCtxStateChange),this.engine=new yd(t,{workletUrl:"./audio/c1266-whistle-worklet.js?v=2",config:xd}),this.engine.init().then(()=>{this.engine.connectDryTo(e);const n=this.engine.workletNode?.port;n&&(n.addEventListener("message",i=>{i.data?.type==="diag"&&(this.lastDiag={sleeping:!!i.data.sleeping,bypass:!!i.data.bypass,avgMs:Number(i.data.avgMs)||0,maxMs:Number(i.data.maxMs)||0})}),n.start?.()),this.ready=!0,this.engine.setLever(this.pendingLever),this.flushDeferredToot()}).catch(()=>{this.ready=!1})}flushDeferredToot(){if(!(!this.ready||this.ctx.state!=="running")){if(this.pendingLever>0){this.deferredTootOpening=0,this.engine.setLever(this.pendingLever);return}if(this.deferredTootOpening>0){const t=this.deferredTootOpening;this.deferredTootOpening=0,this.engine.setLever(t),this.deferredTootTimer!==null&&clearTimeout(this.deferredTootTimer),this.deferredTootTimer=setTimeout(()=>{this.deferredTootTimer=null,this.ready&&this.pendingLever===0&&this.engine.setLever(0)},280)}}}setValveOpening(t){if(this.pendingLever=t,t>0&&(this.deferredTootTimer!==null&&(clearTimeout(this.deferredTootTimer),this.deferredTootTimer=null),!this.ready||this.ctx.state!=="running"?this.deferredTootOpening=Math.max(this.deferredTootOpening,t):this.deferredTootOpening=0),this.ready){if(t===0&&this.deferredTootTimer!==null)return;this.engine.setLever(t)}}setBypass(t){this.engine.workletNode?.port.postMessage({type:"bypass",value:t}),this.lastDiag.bypass=t}requestDiag(){return this.engine.workletNode?.port.postMessage({type:"getDiag"}),{...this.lastDiag}}reset(){this.engine.reset()}dispose(){this.deferredTootTimer!==null&&(clearTimeout(this.deferredTootTimer),this.deferredTootTimer=null),this.ctx.removeEventListener("statechange",this.onCtxStateChange);try{this.engine.workletNode?.disconnect(),this.engine.dryOutputNode?.disconnect()}catch{}}}const pn={clocksPerTick:20480,ticksPerLoop:96,fClkMotegi2010:114630,tauAttackS:.00387,tauDecayS:.2281,sustainFloor:.0218,satDrive:.32,satBias:.065,hornMakeupGain:.030161,hornSectionsSpec:[{type:"highpass",f0:615,Q:3.0617,gainDb:0},{type:"highpass",f0:615,Q:.4,gainDb:0},{type:"highpass",f0:595,Q:.4,gainDb:0},{type:"lowpass",f0:5599.96,Q:.4269,gainDb:0},{type:"lowpass",f0:8499.17,Q:.4962,gainDb:0},{type:"peaking",f0:561.74,Q:4.6145,gainDb:24},{type:"peaking",f0:858.61,Q:2.3579,gainDb:16},{type:"peaking",f0:927.21,Q:18,gainDb:-12.643},{type:"peaking",f0:1102.84,Q:3.5898,gainDb:24},{type:"peaking",f0:1523.81,Q:6.2454,gainDb:-26},{type:"peaking",f0:1612.67,Q:4.6499,gainDb:19.58},{type:"peaking",f0:2076.39,Q:16,gainDb:-8.927},{type:"peaking",f0:2316.3,Q:1.5,gainDb:22},{type:"peaking",f0:2541.74,Q:16,gainDb:-18.732},{type:"peaking",f0:3260.33,Q:5.5444,gainDb:12.977},{type:"peaking",f0:4803.71,Q:12,gainDb:-11.682},{type:"peaking",f0:7999.13,Q:18,gainDb:12.506}],ambience:{lowpassHz:3400,taps:[{delayMs:17.5,gain:.36,panL:.85,panR:1.12},{delayMs:34,gain:.25,panL:1.12,panR:.85},{delayMs:58.5,gain:.17,panL:.88,panR:1.1},{delayMs:93,gain:.11,panL:1.08,panR:.9},{delayMs:141,gain:.06,panL:.95,panR:1.05}]},dividerTable:[{note:"Ab6",N:68,measHz:1649.18,theoHz:1649.69,devCents:.91},{note:"G6",N:72,measHz:1558.35,theoHz:1558.04,devCents:1.96},{note:"F6",N:81,measHz:1384.87,theoHz:1384.92,devCents:-1.96},{note:"Eb6",N:91,measHz:1233.04,theoHz:1232.73,devCents:-3.49},{note:"D6",N:96,measHz:1168.66,theoHz:1168.53,devCents:3.91},{note:"C6",N:108,measHz:1038.67,theoHz:1038.69,devCents:0},{note:"Bb5",N:121,measHz:927.15,theoHz:927.1,devCents:3.23},{note:"Ab5",N:136,measHz:824.8,theoHz:824.84,devCents:.91},{note:"G5",N:144,measHz:778.73,theoHz:779.02,devCents:1.96},{note:"Eb5",N:182,measHz:616.06,theoHz:616.37,devCents:-3.49},{note:"D5",N:192,measHz:584.34,theoHz:584.26,devCents:3.91},{note:"C5",N:216,measHz:519.65,theoHz:519.35,devCents:0},{note:"Bb4",N:242,measHz:463.56,theoHz:463.55,devCents:3.23},{note:"Ab4",N:272,measHz:412.43,theoHz:412.42,devCents:.91},{note:"G4",N:288,measHz:389.5,theoHz:389.51,devCents:1.96}]},Cx={0:"REST"},Lx={0:0};pn.dividerTable.forEach(function(s){Cx[s.N]=s.note,Lx[s.N]=s.devCents});const Px=[[0,1,0],[1,1,121],[2,1,91],[3,1,144],[4,1,121],[5,1,91],[6,3,72],[9,2,121],[11,1,81],[12,2,81],[14,1,91],[15,1,91],[16,1,96],[17,1,108],[18,7,108],[25,1,136],[26,1,121],[27,1,96],[28,1,81],[29,1,68],[30,3,96],[33,2,136],[35,1,108],[36,2,108],[38,1,121],[39,1,121],[40,1,136],[41,1,144],[42,3,144],[45,3,121],[48,1,0],[49,1,121],[50,1,91],[51,1,144],[52,1,121],[53,1,91],[54,3,72],[57,2,121],[59,1,81],[60,2,81],[62,1,91],[63,1,91],[64,1,96],[65,1,108],[66,7,108],[73,1,96],[74,1,81],[75,1,68],[76,1,121],[77,2,96],[79,1,144],[80,1,121],[81,1,91],[82,1,144],[83,2,121],[85,1,136],[86,1,121],[87,2,72],[89,1,81],[90,3,91],[93,3,144]],Dx=[[0,3,182],[3,3,242],[6,3,288],[9,3,288],[12,3,272],[15,3,216],[18,3,272],[21,3,216],[24,3,242],[27,3,272],[30,3,192],[33,3,242],[36,3,182],[39,3,288],[42,3,242],[45,3,288],[48,3,182],[51,3,242],[54,3,288],[57,3,288],[60,3,272],[63,3,216],[66,3,272],[69,3,216],[72,3,242],[75,3,192],[78,3,288],[81,3,182],[84,3,242],[87,3,192],[90,1,182],[91,5,242]],Vs=new Array(96);for(let s=0;s<96;s++)Vs[s]={tick:s,N1:0,trig1:!1,N2:0,trig2:!1};Px.forEach(function(s){const t=s[0],e=s[1],n=s[2];for(let i=0;i<e;i++)Vs[t+i].N1=n,Vs[t+i].trig1=i===0&&n>0});Dx.forEach(function(s){const t=s[0],e=s[1],n=s[2];for(let i=0;i<e;i++)Vs[t+i].N2=n,Vs[t+i].trig2=i===0&&n>0});function Sd(s,t){const e=Math.min(s.f0,t*.475),n=2*Math.PI*e/t,i=Math.cos(n),o=Math.sin(n)/(2*s.Q);let a,l,c,h,u,d;if(s.type==="highpass")a=(1+i)*.5,l=-(1+i),c=(1+i)*.5,h=1+o,u=-2*i,d=1-o;else if(s.type==="lowpass")a=(1-i)*.5,l=1-i,c=(1-i)*.5,h=1+o,u=-2*i,d=1-o;else{const f=Math.pow(10,s.gainDb/40);a=1+o*f,l=-2*i,c=1-o*f,h=1+o/f,u=-2*i,d=1-o/f}return[a/h,l/h,c/h,u/h,d/h]}function Ix(s){return pn.hornSectionsSpec.map(function(t){return Sd(t,s)})}const lu=3,Nx=.88,bd=.45,nc=.95,Ux=10;function Td(s=48e3){const t=Math.max(8e3,Math.round(s)),e=pn.fClkMotegi2010,n=pn.clocksPerTick,i=pn.ticksPerLoop,r=i*n,o=e/t,a=(i-lu)*n,l=Math.round(a/o),c=Math.round(r/o),h=l+c,u=new Float32Array(new ArrayBuffer(h*4)),d=new Float32Array(new ArrayBuffer(h*4)),f=1/t,g=1-Math.exp(-f/Math.max(1e-5,pn.tauAttackS)),_=1-Math.exp(-f/Math.max(1e-4,pn.tauDecayS)),m=1-Math.exp(-f/.004),p=pn.sustainFloor,y=pn.satDrive,x=pn.satBias,M=Math.tanh(y),L=Math.tanh(x),b=.24,A=.8,N=Ix(t),E=new Float64Array(N.length),v=new Float64Array(N.length),w=Sd({type:"lowpass",f0:pn.ambience.lowpassHz,Q:.7071,gainDb:0},t);let D=0,U=0;const O=Math.ceil(.2*t)+8,B=new Float32Array(O);let S=0;const j=pn.ambience.taps.map(lt=>({dSamp:Math.max(1,Math.round(lt.delayMs*.001*t)),gain:lt.gain,panL:lt.panL,panR:lt.panR}));let k=lu*n,K=-1,F=0,W=.37,st=0,ft=0,G=144,$=182,pt=0,z=0,at=!1,gt=!1;for(let lt=0;lt<h;lt++){k>=r&&(k-=r,K=-1);const It=Math.floor(k/n)%i;if(It!==K){K=It;const ht=Vs[It];st=ht.N1,ft=ht.N2,ht.trig1&&st>0&&(at=!0),ht.trig2&&ft>0&&(gt=!0)}k+=o,st===0?pt+=(0-pt)*m:at?(pt+=(1.03-pt)*g,pt>=1&&(pt=1,at=!1)):pt+=(p-pt)*_,ft===0?z+=(0-z)*m:gt?(z+=(1.03-z)*g,z>=1&&(z=1,gt=!1)):z+=(p-z)*_,st>0&&(G=st),ft>0&&($=ft);let _t=0;if(pt>1e-5&&G>0){const ht=2*o/G,vt=(F+ht)%2;_t=(Math.abs(F-1)-Math.abs(vt-1))/ht,F=vt}let C=0;if(z>1e-5&&$>0){const ht=2*o/$,vt=(W+ht)%2;C=(Math.abs(W-1)-Math.abs(vt-1))/ht,W=vt}const T=_t*pt+C*z;let X=(Math.tanh(y*T+x)-L)/M,tt=X;for(let ht=0;ht<N.length;ht++){const vt=N[ht],zt=vt[0]*tt+E[ht];E[ht]=vt[1]*tt-vt[3]*zt+v[ht],v[ht]=vt[2]*tt-vt[4]*zt,tt=zt}X=tt*pn.hornMakeupGain*.76;const Q=w[0]*X+D;D=w[1]*X-w[3]*Q+U,U=w[2]*X-w[4]*Q,B[S]=Q;let it=0,Pt=0;for(let ht=0;ht<j.length;ht++){const vt=j[ht];let zt=S-vt.dSamp;zt<0&&(zt+=O);const Ht=B[zt];it+=Ht*vt.gain*vt.panL,Pt+=Ht*vt.gain*vt.panR}S=(S+1)%O;const St=1-.35*b;let bt=(St*X+b*it)*A,Xt=(St*X+b*Pt)*A;Math.abs(bt)>.85&&(bt=.98*Math.tanh(bt/.98)),Math.abs(Xt)>.85&&(Xt=.98*Math.tanh(Xt/.98)),u[lt]=Number.isFinite(bt)?bt:0,d[lt]=Number.isFinite(Xt)?Xt:0}const et=Math.min(Math.round(.003*t),Math.floor(c/16)),Et=l;for(let lt=0;lt<et;lt++){const It=lt/et,_t=h-et+lt,C=Et+lt,T=u[_t],X=d[_t];u[_t]=T*(1-It)+u[C]*It,d[_t]=X*(1-It)+d[C]*It}let nt=0;for(let lt=0;lt<h;lt++){const It=Math.abs(u[lt]),_t=Math.abs(d[lt]);It>nt&&(nt=It),_t>nt&&(nt=_t)}const ct=nt>1e-6?Nx/nt:1;for(let lt=0;lt<h;lt++)u[lt]*=ct,d[lt]*=ct;const P=new Float32Array(new ArrayBuffer(l*4)),Tt=new Float32Array(new ArrayBuffer(l*4));P.set(u.subarray(0,l)),Tt.set(d.subarray(0,l));const dt=new Float32Array(new ArrayBuffer(c*4)),yt=new Float32Array(new ArrayBuffer(c*4));return dt.set(u.subarray(l)),yt.set(d.subarray(l)),{introL:P,introR:Tt,fullL:dt,fullR:yt,sampleRate:t,loopStartSec:l/t,loopEndSec:h/t}}function jo(s,t,e){let n=0;for(let u=0;u<t.length;u++)n+=t[u].length;const i=2,r=2,o=n*i*r,a=new ArrayBuffer(44+o),l=new DataView(a),c=(u,d)=>{for(let f=0;f<d.length;f++)l.setUint8(u+f,d.charCodeAt(f))};c(0,"RIFF"),l.setUint32(4,36+o,!0),c(8,"WAVE"),c(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,i,!0),l.setUint32(24,s,!0),l.setUint32(28,s*i*r,!0),l.setUint16(32,i*r,!0),l.setUint16(34,16,!0),c(36,"data"),l.setUint32(40,o,!0);let h=44;for(let u=0;u<t.length;u++){const d=t[u],f=e[u];for(let g=0;g<d.length;g++){const _=Math.max(-1,Math.min(1,d[g])),m=Math.max(-1,Math.min(1,f[g]));l.setInt16(h,_<0?_*32768:_*32767,!0),l.setInt16(h+2,m<0?m*32768:m*32767,!0),h+=4}}return a}function Ed(s){const t=Number.isFinite(s)?Math.max(0,s):12,e=Math.min(1,Math.max(0,(t-10)/80));return nc-e*(nc-bd)}class Ox{introEl=null;loopEl=null;introUrl=null;loopUrl=null;activeEl=null;desired=!1;playing=!1;primed=!1;disposed=!1;standaloneActive=!1;turntableActive=!1;muted=!1;targetVolume=.88;renderReady=!1;statsSummary={ready:!1};readyPromise;constructor(){this.initWavElements(),this.readyPromise=Promise.resolve()}initWavElements(){if(typeof window>"u"||typeof Blob>"u"||typeof URL>"u")return;const t=48e3,e=Td(t),n=[e.introL],i=[e.introR],r=[],o=[];for(let f=0;f<Ux;f++)n.push(e.fullL),i.push(e.fullR),r.push(e.fullL),o.push(e.fullR);const a=jo(t,n,i),l=jo(t,r,o);this.introUrl=URL.createObjectURL(new Blob([a],{type:"audio/wav"})),this.loopUrl=URL.createObjectURL(new Blob([l],{type:"audio/wav"}));const c=new Audio(this.introUrl);c.preload="auto",c.loop=!1,c.setAttribute("playsinline",""),c.setAttribute("webkit-playsinline",""),c.volume=this.targetVolume,c.muted=this.muted;const h=new Audio(this.loopUrl);h.preload="auto",h.loop=!0,h.setAttribute("playsinline",""),h.setAttribute("webkit-playsinline",""),h.volume=this.targetVolume,h.muted=this.muted,c.addEventListener("ended",()=>{this.disposed||!this.desired||(this.activeEl=h,h.currentTime=0,h.volume=this.targetVolume,h.muted=this.muted,h.play().catch(()=>{}))}),this.introEl=c,this.loopEl=h;let u=0,d=0;for(let f=0;f<e.fullL.length;f++){const g=Math.abs(e.fullL[f]);g>u&&(u=g),d+=e.fullL[f]*e.fullL[f]}this.statsSummary={ready:!0,nodeType:"HTMLAudioElement (standalone PCM WAV, AudioCategory_Media)",sampleRate:t,introWavMB:Number((a.byteLength/1e6).toFixed(2)),loopWavMB:Number((l.byteLength/1e6).toFixed(2)),maxAbs:Number(u.toFixed(4)),rms:Number(Math.sqrt(d/e.fullL.length).toFixed(4)),volumeRange:[bd,nc]},this.renderReady=!0,this.syncPlayback()}setMuted(t){this.muted=t,this.introEl&&(this.introEl.muted=t),this.loopEl&&(this.loopEl.muted=t)}setDistance(t){const e=Ed(t);Math.abs(e-this.targetVolume)<.01||(this.targetVolume=e,this.introEl&&(this.introEl.volume=e),this.loopEl&&(this.loopEl.volume=e))}getStats(){return{...this.statsSummary,playing:this.playing,muted:this.muted,volume:Number(this.targetVolume.toFixed(3)),currentTime:this.activeEl?Number(this.activeEl.currentTime.toFixed(2)):0,paused:this.activeEl?this.activeEl.paused:!0}}startPlayback(){!this.introEl||!this.loopEl||(this.loopEl.pause(),this.loopEl.currentTime=0,this.introEl.currentTime=0,this.introEl.volume=this.targetVolume,this.introEl.muted=this.muted,this.activeEl=this.introEl,this.introEl.play().catch(()=>{this.playing=!1}))}stopPlayback(){this.introEl&&(this.introEl.pause(),this.introEl.currentTime=0),this.loopEl&&(this.loopEl.pause(),this.loopEl.currentTime=0),this.activeEl=null}primeFromUserGesture(){if(this.disposed||!this.renderReady)return;if(this.desired){this.primed=!0,this.syncPlayback();return}if(this.primed||this.playing)return;const t=[this.introEl,this.loopEl].filter(e=>e!==null);if(t.length!==0){this.primed=!0;for(const e of t){e.muted=!0;try{const n=e.play();n&&typeof n.then=="function"?n.then(()=>{this.disposed||(this.desired&&this.activeEl===e||(e.pause(),e.currentTime=0),e.muted=this.muted)}).catch(()=>{this.primed=!1,e.muted=this.muted}):(e.pause(),e.currentTime=0,e.muted=this.muted)}catch{this.primed=!1,e.muted=this.muted}}}}syncPlayback(){this.disposed||!this.renderReady||(this.desired&&(!this.playing||this.activeEl!==null&&this.activeEl.paused)?(this.playing=!0,this.startPlayback()):!this.desired&&this.playing&&(this.playing=!1,this.stopPlayback()))}setModeState(t,e){t==="standalone"?this.standaloneActive=e:this.turntableActive=e,this.desired=this.standaloneActive||this.turntableActive,this.syncPlayback()}isPlaying(){return this.playing}dispose(){this.disposed=!0,this.desired=!1,this.playing=!1,this.stopPlayback(),this.introUrl&&typeof URL<"u"&&URL.revokeObjectURL(this.introUrl),this.loopUrl&&typeof URL<"u"&&URL.revokeObjectURL(this.loopUrl),this.introUrl=null,this.loopUrl=null,this.introEl=null,this.loopEl=null}}const Cc="c12-steam-draft-processor",Ad=`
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

registerProcessor('${Cc}', SteamDraftProcessor);
`;function wd(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Or(s){const t=Math.max(1e-12,s()),e=s();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*e)}function sa(s,t){const e=new Float64Array(t);for(let n=0;n<t;n++)e[n]=Or(s);return e}function cu(s,t){const e=new Float64Array(t);let n=0,i=0,r=0,o=0,a=0,l=0,c=0;for(let h=0;h<t;h++){const u=Or(s);n=.99886*n+u*.0555179,i=.99332*i+u*.0750759,r=.969*r+u*.153852,o=.8665*o+u*.3104856,a=.55*a+u*.5329522,l=-.7616*l-u*.016898,e[h]=(n+i+r+o+a+l+c+u*.5362)*.11,c=u*.115926}return e}function kn(s,t,e,n,i){const r=Math.min(Math.max(e,10),i*.45),o=2*Math.PI*r/i,a=Math.cos(o),l=Math.sin(o)/(2*Math.max(.1,n));let c,h,u;t==="lowpass"?(c=(1-a)*.5,h=1-a,u=(1-a)*.5):t==="highpass"?(c=(1+a)*.5,h=-(1+a),u=(1+a)*.5):(c=l,h=0,u=-l);const d=1+l,f=-2*a,g=1-l,_=c/d,m=h/d,p=u/d,y=f/d,x=g/d;let M=0,L=0;for(let b=0;b<s.length;b++){const A=s[b],N=_*A+M;M=m*A-y*N+L,L=p*A-x*N,s[b]=N}return s}const Ko=Math.SQRT1_2;function Ki(s,t,e,n){return kn(s,"highpass",t,Ko,n),kn(s,"lowpass",e,Ko,n),s}function Fo(s,t,e){const n=Math.min(1,Math.max(0,(e-s)/Math.max(t-s,1e-9)));return n*n*(3-2*n)}function Fr(s,t){let e=1e-9;for(let i=0;i<s.length;i++)e=Math.max(e,Math.abs(s[i]));const n=new Float32Array(s.length);for(let i=0;i<s.length;i++)n[i]=s[i]/e*t;return n}function Zi(s){let t=0;for(let n=0;n<s.length;n++)t+=s[n]*s[n];const e=Math.sqrt(t/Math.max(1,s.length))+1e-9;for(let n=0;n<s.length;n++)s[n]/=e;return s}function Rd(s,t,e=2.9){const n=Math.round(e*s),i=[[100,.18],[200,.1],[369.1,.24],[398.4,.8],[621.1,.16],[796.9,.48],[1218.8,.24],[1593.8,.19],[1957,.13],[2015.6,.34],[2308.6,.2],[2408.2,.32],[2584,.13]],r=i.map(()=>t()*2*Math.PI),o=new Float64Array(n);let a=0;for(let c=0;c<n;c++){const h=c/s;let u=.91+.09*Fo(0,.14,h);u*=1+.0022*Math.sin(2*Math.PI*2.1*h)+.0012*Math.sin(2*Math.PI*5.7*h),a+=2*Math.PI*u/s;let d=0;for(let f=0;f<i.length;f++)d+=i[f][1]*Math.sin(i[f][0]*a+r[f]);o[c]=d}const l=Ki(sa(t,n),1850,2750,s);Zi(l);for(let c=0;c<n;c++){const h=c/s,u=Fo(0,.065,h)*(1-Fo(e-.055,e,h));o[c]=(o[c]+l[c]*.08)*u}Ki(o,85,2950,s);for(let c=0;c<n;c++)o[c]=Math.tanh(o[c]*.82);return Fr(o,.68)}function Zo(s,t,e){const n=Math.round(.11*s),i=new Float64Array(n),r=e?[[0,1,1],[.022,.58,1.24]]:[[0,.92,1.05]];for(const[o,a,l]of r){const c=Math.round(o*s);for(let h=c;h<n;h++){const u=(h-c)/s;i[h]+=a*(.55*Math.sin(2*Math.PI*1280*l*u)*Math.exp(-u/.0055)+.72*Math.sin(2*Math.PI*2760*l*u)*Math.exp(-u/.0038)+.45*Or(t)*Math.exp(-u/.0022))}}return Ki(i,420,6800,s),Fr(i,.62)}function Jo(s,t,e){const n=Math.round(.32*s),i=new Float64Array(n);for(let r=0;r<n;r++){const o=r/s;i[r]=.92*Math.sin(2*Math.PI*148*o)*Math.exp(-o/.038)+.62*Math.sin(2*Math.PI*392*o)*Math.exp(-o/.025)+.36*Math.sin(2*Math.PI*1180*o)*Math.exp(-o/.014)+.35*Or(t)*Math.exp(-o/.007)}return Ki(i,70,4200,s),Fr(i,e?.85:.66)}function Cd(s,t,e,n,i=.6){const r=Math.min(.3,Math.max(.09,e*.6)),o=Math.max(.012,.022+.018*Math.min(1,Math.max(0,i))),a=Math.min(.85,Math.max(.18,o+r*3)),l=Math.round(a*s),c=Math.min(l,Math.round(.035*s)),h=new Float64Array(l),u=new Float64Array(l);let d=1e-6,f=1e-6;for(let x=0;x<l;x++){const M=x/s,L=.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,M/o)));if(h[x]=L*Math.exp(-Math.max(0,M-o*.7)/r),u[x]=Fo(o*.2,o*1.15,M)*Math.exp(-Math.max(0,M-o*.8)/(r*1.15)),x>=l-c){const b=1-(x-(l-c))/Math.max(1,c-1);h[x]*=b,u[x]*=b}d=Math.max(d,h[x]),f=Math.max(f,u[x])}const g=cu(t,l),_=200+t()*140,m=Float64Array.from(g);kn(m,"bandpass",_,.8,s);const p=cu(t,l);kn(p,"highpass",700,.6,s),kn(p,"lowpass",2800,.6,s),Zi(m),Zi(p);const y=new Float64Array(l);for(let x=0;x<l;x++)y[x]=.52*m[x]*(h[x]/d)+.68*p[x]*(u[x]/f);return kn(y,"highpass",120,Ko,s),kn(y,"lowpass",3400,Ko,s),Fr(y,Math.min(1,Math.max(.05,n)))}function Ld(s,t){const e=Math.round(.22*s),n=sa(t,e);for(let l=0;l<e;l++)n[l]*=Math.exp(-(l/s)/.035);kn(n,"lowpass",160,.7,s);const i=new Float64Array(e),r=[[0,1],[.02,.62]];for(const[l,c]of r){const h=Math.round(l*s);for(let u=h;u<e;u++)i[u]+=c*Or(t)*Math.exp(-((u-h)/s)/.055)}kn(i,"highpass",300,.7,s),kn(i,"lowpass",1200,.7,s),Zi(n),Zi(i);const o=new Float64Array(e);for(let l=0;l<e;l++)o[l]=.78*n[l]+.42*i[l];const a=Math.round(.006*s);for(let l=0;l<a;l++)o[e-1-l]*=l/a;return Fr(o,1)}function Pd(s,t,e=2){const n=Math.round(e*s),i=sa(t,n),r=Ki(Float64Array.from(i),950,7400,s),o=Ki(Float64Array.from(i),340,1250,s),a=new Float64Array(n);for(let h=0;h<n;h++)a[h]=.78*r[h]+.42*o[h];Zi(a);const l=Math.round(.04*s);for(let h=0;h<l;h++){const u=h/l;a[h]=a[h]*u+a[n-l+h]*(1-u)}const c=new Float32Array(n-l);for(let h=0;h<c.length;h++)c[h]=a[h]*.3;return c}function $o(s,t,e=2){const n=Math.round(e*s),i=Ki(sa(t,n),55,210,s);Zi(i);const r=Math.round(.05*s);for(let a=0;a<r;a++){const l=a/r;i[a]=i[a]*l+i[n-r+a]*(1-l)}const o=new Float32Array(n-r);for(let a=0;a<o.length;a++)o[a]=i[a]*.3;return o}const zn={WHISTLE_PEAK:.82,DRAFT_MAX:.24,DRAFT_COAST_MAX:.015,DRAIN_PEAK:.15,JOINT_NORMAL:.06,JOINT_SOFT:.03,JOINT_OFF:0},Fx={normal:zn.JOINT_NORMAL,soft:zn.JOINT_SOFT,off:zn.JOINT_OFF},Bx=.12;function Dd(s,t){const e=Number.isFinite(t)?Math.max(0,Math.min(1,t)):0;return Fx[s]*(.12+.88*e)}function Id(s,t,e){const n=Math.max(0,Math.min(1,Number.isFinite(s)?s:0)),i=Math.max(0,Math.min(1,Number.isFinite(t)?t:0)),r=Math.abs(Number.isFinite(e)?e:0);if(r<.06)return 0;if(n<=.02&&i<=.05)return zn.DRAFT_COAST_MAX*Math.min(1,r/4)*.3;const o=Math.max(n*.85,i),a=.35+.65*Math.min(1,r/6);return Math.min(zn.DRAFT_MAX,zn.DRAFT_MAX*o*a)}const hu=new WeakMap;function ze(s,t,e,n=.04,i=.001){if(!s||!Number.isFinite(t)||!Number.isFinite(e))return;const r=hu.get(s);r!==void 0&&Math.abs(r-t)<i||(hu.set(s,t),s.setTargetAtTime(t,e,n))}function en(s,t){return Number.isFinite(s)?s:t}function uu(s,t,e,n,i,r,o=.55){const a=n-s,l=i-t,c=r-e,h=a*a+l*l+c*c;if(h>=o*o)return[n,i,r];const u=Math.sqrt(Math.max(1e-6,h));if(u<.001)return[s,t+o,e];const d=o/u;return[s+a*d,t+l*d,e+c*d]}function Un(s,t){const e=s.createBuffer(1,t.length,s.sampleRate);return e.getChannelData(0).set(t),e}function kx(){if(typeof navigator>"u")return!1;const s=navigator.userAgent||"";return/iPhone|iPad|iPod/i.test(s)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}function zx(){if(typeof navigator>"u")return;const s=navigator;if(s.audioSession)try{s.audioSession.type!=="playback"&&(s.audioSession.type="playback")}catch{}}function Hx(s){try{const t=s.createBuffer(1,1,s.sampleRate),e=s.createBufferSource();e.buffer=t,e.connect(s.destination),e.start(0)}catch{}}class Gx{ctx=null;masterGain=null;locoPanner=null;whistlePanner=null;hornPanner=null;lockPanner=null;drainGain=null;rollGain=null;ttRumbleGain=null;lockBus=null;jointBus=null;chuffBus=null;bufLockMotor=null;bufRelayOn=null;bufRelayOk=null;bufStopUnlock=null;bufStopLock=null;bufChuffs=[];bufJoints=[];lockMotorSrc=null;lockDirection="unlock";melodySynth=null;whistle=null;draftWorklet=null;draftOmegaParam=null;draftIntensityParam=null;draftWorkletUrl=null;draftDiag={sleeping:!0,bypass:!1,avgMs:0,maxMs:0};lastQuarterIdx=0;chuffCounter=0;lastJointTime=-1;jointCounter=0;lastSpatialUpdate=0;lastContinuousUpdate=0;prevWheelAngleRad=0;prevWheelAngleTime=-1;ttRotateStable=!1;ttRotateChangeTime=-1;jointLevel="normal";muted=!1;initialized=!1;draftLoading=!1;standaloneMelody=!1;iosSilentBridgeEl=null;iosSilentBridgeUrl=null;runningListeners=[];isRunning(){return this.ctx?.state==="running"}isMuted(){return this.muted}onRunningChange(t){this.runningListeners.push(t),this.isRunning()&&t(!0)}notifyRunningState(){const t=this.isRunning();for(const e of this.runningListeners)e(t)}unlock(){if(zx(),this.initialized||this.buildAudioGraphSync(),this.syncIosSilentBridge(),this.melodySynth?.primeFromUserGesture(),this.ctx){if(this.ctx.state!=="running")return Hx(this.ctx),this.ctx.resume().then(()=>{this.melodySynth?.syncPlayback(),this.notifyRunningState()}).catch(()=>{});this.notifyRunningState()}return this.melodySynth?.syncPlayback(),Promise.resolve()}syncIosSilentBridge(){if(!(!kx()||typeof window>"u"||typeof Blob>"u"||typeof URL>"u")){if(!this.iosSilentBridgeEl){const t=new Float32Array(2e3),e=jo(8e3,[t],[t]);this.iosSilentBridgeUrl=URL.createObjectURL(new Blob([e],{type:"audio/wav"}));const n=new Audio(this.iosSilentBridgeUrl);n.loop=!0,n.preload="auto",n.setAttribute("playsinline",""),n.setAttribute("webkit-playsinline",""),n.volume=.01,this.iosSilentBridgeEl=n}this.muted?this.iosSilentBridgeEl.pause():this.iosSilentBridgeEl.paused&&this.iosSilentBridgeEl.play().catch(()=>{})}}buildAudioGraphSync(){if(this.initialized||typeof window>"u")return;const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t({latencyHint:"playback"});this.ctx=e,e.addEventListener("statechange",()=>{e.state==="running"&&this.melodySynth?.syncPlayback(),this.notifyRunningState()});const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=35,n.Q.value=.707;const i=e.createDynamicsCompressor();i.threshold.value=-6,i.knee.value=10,i.ratio.value=6,i.attack.value=.004,i.release.value=.14,this.masterGain=e.createGain(),this.masterGain.gain.value=this.muted?0:.92,n.connect(i),i.connect(this.masterGain),this.masterGain.connect(e.destination);const r=(g,_,m,p)=>{const y=e.createPanner();return y.panningModel="equalpower",y.distanceModel="inverse",y.refDistance=p,y.maxDistance=220,y.rolloffFactor=.72,y.positionX.value=g,y.positionY.value=_,y.positionZ.value=m,y.connect(n),y};this.locoPanner=r(0,2.4,-20,10),this.whistlePanner=r(0,3.35,-19,12),this.hornPanner=r(-1.955,4.445,6.925,10),this.lockPanner=r(0,0,-6,14);const o=e.sampleRate,a=wd(19960322);this.bufLockMotor=Un(e,Rd(o,a,2.9)),this.bufRelayOn=Un(e,Zo(o,a,!1)),this.bufRelayOk=Un(e,Zo(o,a,!0)),this.bufStopUnlock=Un(e,Jo(o,a,!1)),this.bufStopLock=Un(e,Jo(o,a,!0));const l=[1,.9,.95,.87];this.bufChuffs=[];for(let g=0;g<8;g++)this.bufChuffs.push(Un(e,Cd(o,a,.45,l[g%4],.55)));this.bufJoints=[];for(let g=0;g<4;g++)this.bufJoints.push(Un(e,Ld(o,a)));this.lockBus=e.createGain(),this.lockBus.gain.value=.95,this.lockBus.connect(this.lockPanner),this.chuffBus=e.createGain(),this.chuffBus.gain.value=1,this.chuffBus.connect(this.locoPanner),this.jointBus=e.createGain(),this.jointBus.gain.value=1,this.jointBus.connect(this.locoPanner);const c=e.createBufferSource();c.buffer=Un(e,Pd(o,a)),c.loop=!0,this.drainGain=e.createGain(),this.drainGain.gain.value=0,c.connect(this.drainGain),this.drainGain.connect(this.locoPanner),c.start();const h=e.createBufferSource();h.buffer=Un(e,$o(o,a)),h.loop=!0,this.rollGain=e.createGain(),this.rollGain.gain.value=0,h.connect(this.rollGain),this.rollGain.connect(this.locoPanner),h.start();const u=e.createBufferSource();u.buffer=Un(e,$o(o,a)),u.loop=!0;const d=e.createBiquadFilter();d.type="bandpass",d.frequency.value=125,d.Q.value=.75,this.ttRumbleGain=e.createGain(),this.ttRumbleGain.gain.value=0,u.connect(d),d.connect(this.ttRumbleGain),this.ttRumbleGain.connect(this.lockPanner),u.start(),this.melodySynth=new Ox,this.melodySynth.setMuted(this.muted),this.standaloneMelody&&this.melodySynth.setModeState("standalone",!0);const f=e.createGain();f.gain.value=zn.WHISTLE_PEAK,f.connect(this.whistlePanner),this.whistle=new Rx(e,f),this.installWindowDiag(),this.initialized=!0,this.melodySynth.syncPlayback(),this.loadDraftWorklet(e)}async loadDraftWorklet(t){if(!(this.draftLoading||!t.audioWorklet||typeof Blob>"u"||typeof URL>"u")){this.draftLoading=!0;try{const e=new Blob([Ad],{type:"application/javascript"});if(this.draftWorkletUrl=URL.createObjectURL(e),await t.audioWorklet.addModule(this.draftWorkletUrl),!this.chuffBus)return;const n=new AudioWorkletNode(t,Cc,{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]});n.port.addEventListener("message",i=>{i.data?.type==="diag"&&(this.draftDiag={sleeping:!!i.data.sleeping,bypass:!!i.data.bypass,avgMs:Number(i.data.avgMs)||0,maxMs:Number(i.data.maxMs)||0})}),n.port.start?.(),n.connect(this.chuffBus),this.draftWorklet=n,this.draftOmegaParam=n.parameters.get("omega")??null,this.draftIntensityParam=n.parameters.get("intensity")??null}catch{}}}installWindowDiag(){if(typeof window>"u")return;const t=this;window.__audioDiag={status(){const e=t.ctx;t.draftWorklet?.port.postMessage({type:"getDiag"});const n=t.whistle?.requestDiag()??null;return{state:e?.state??"uninitialized",sampleRate:e?.sampleRate??0,baseLatency:e?.baseLatency??0,outputLatency:e?.outputLatency??0,whistle:n,draft:{...t.draftDiag},melody:t.melodySynth?.getStats()??null}},setWhistleBypass(e){return t.whistle?.setBypass(!!e),{whistleBypass:!!e}},setDraftBypass(e){const n=!!e;return t.draftWorklet?.port.postMessage({type:"bypass",value:n}),t.draftDiag.bypass=n,{draftBypass:n}},playRawMelodyTest(){const e=t.melodySynth?.getStats()??{ready:!1};return t.melodySynth&&t.melodySynth.setModeState("standalone",!0),{ok:!0,mode:"standalone HTMLAudioElement (already bypasses AudioContext/Panner/Compressor)",stats:e}}}}playOneShot(t,e,n,i){if(!this.ctx||!t||!e||!(i>0))return null;const r=this.ctx.createBufferSource();r.buffer=t;const o=this.ctx.createGain();return o.gain.value=i,r.connect(o),o.connect(e),r.onended=()=>{try{r.disconnect(),o.disconnect()}catch{}},r.start(Math.max(this.ctx.currentTime,n)),r}setMuted(t){this.muted=t,this.melodySynth?.setMuted(t),this.syncIosSilentBridge(),this.masterGain&&this.ctx&&ze(this.masterGain.gain,t?0:.92,this.ctx.currentTime,.02)}setJointSoundLevel(t){this.jointLevel=t}getJointSoundLevel(){return this.jointLevel}setWhistleOpening(t){const e=en(t,0);this.whistle?.setValveOpening(Math.max(0,Math.min(1,e)))}toggleStandaloneMelody(){return this.standaloneMelody=!this.standaloneMelody,this.melodySynth?.setModeState("standalone",this.standaloneMelody),this.standaloneMelody}isStandaloneMelodyPlaying(){return this.standaloneMelody}updateSpatial(t,e,n,i=0){if(!this.ctx||!this.locoPanner||!this.whistlePanner||this.ctx.state!=="running")return;const r=this.ctx.currentTime;if(r-this.lastSpatialUpdate<1/30)return;this.lastSpatialUpdate=r;const o=en(t.x,0),a=en(t.y,2),l=en(t.z,-10);let c=en(e.x,0),h=en(e.y,0),u=en(e.z,-1);const d=Math.hypot(c,h,u);d<1e-4?(c=0,h=0,u=-1):(c/=d,h/=d,u/=d);const f=this.ctx.listener;f.positionX&&(ze(f.positionX,o,r,.04,.08),ze(f.positionY,a,r,.04,.08),ze(f.positionZ,l,r,.04,.08),ze(f.forwardX,c,r,.04,.02),ze(f.forwardY,h,r,.04,.02),ze(f.forwardZ,u,r,.04,.02));const g=en(n.x,0),_=en(n.y,0),m=en(n.z,0),[p,y,x]=uu(o,a,l,g,_+2.4,m);ze(this.locoPanner.positionX,p,r,.04,.08),ze(this.locoPanner.positionY,y,r,.04,.08),ze(this.locoPanner.positionZ,x,r,.04,.08);const M=en(i,0),[L,b,A]=uu(o,a,l,g-Math.sin(M)*.9,_+3.35,m-Math.cos(M)*.9,.65);if(ze(this.whistlePanner.positionX,L,r,.04,.08),ze(this.whistlePanner.positionY,b,r,.04,.08),ze(this.whistlePanner.positionZ,A,r,.04,.08),this.hornPanner){const N=Math.hypot(o-this.hornPanner.positionX.value,a-this.hornPanner.positionY.value,l-this.hornPanner.positionZ.value);this.melodySynth?.setDistance(N)}}updateContinuous(t,e,n,i,r,o=1){if(!this.ctx||!this.drainGain||!this.rollGain||!this.melodySynth)return;const a=this.ctx.currentTime;if(r!==this.ttRotateStable?this.ttRotateChangeTime<0?this.ttRotateChangeTime=a:a-this.ttRotateChangeTime>=.12&&(this.ttRotateStable=r,this.ttRotateChangeTime=-1,this.melodySynth.setModeState("turntable",r)):this.ttRotateChangeTime=-1,this.ttRumbleGain&&ze(this.ttRumbleGain.gain,this.ttRotateStable?.24:0,a,.06,.001),this.ctx.state!=="running")return;const l=en(t,0),c=Math.abs(en(e,0)),h=Math.max(0,Math.min(1,en(n,0))),u=Math.max(0,Math.min(1,en(o,0))),d=Id(h,u,c);if(this.draftWorklet&&this.draftOmegaParam&&this.draftIntensityParam){let _=c/.7;if(this.prevWheelAngleTime>=0){const m=a-this.prevWheelAngleTime;if(m>.004&&m<.25){const p=Math.abs(l-this.prevWheelAngleRad);p<Math.PI&&(_=p/m)}}this.prevWheelAngleRad=l,this.prevWheelAngleTime=a,ze(this.draftOmegaParam,c<.04?0:Math.min(40,_),a,.035,.02),ze(this.draftIntensityParam,d,a,.04,.001)}else{const _=Math.floor(Math.abs(l)/(Math.PI*.5));if(_!==this.lastQuarterIdx&&(this.lastQuarterIdx=_,d>.002)){const m=this.bufChuffs[this.chuffCounter%this.bufChuffs.length];this.chuffCounter++,this.playOneShot(m,this.chuffBus,a,d)}}if(a-this.lastContinuousUpdate<1/30)return;this.lastContinuousUpdate=a;const f=i&&u>.03?zn.DRAIN_PEAK*(.35+.65*u):0;ze(this.drainGain.gain,f,a,.04,.001);const g=Math.pow(Math.min(1,c/2.2),1.1)*.09;ze(this.rollGain.gain,g,a,.04,.001)}triggerRailJoint(t,e){if(!this.ctx||this.ctx.state!=="running")return;const n=this.ctx.currentTime;if(this.lastJointTime>=0&&n-this.lastJointTime<Bx)return;const i=Dd(this.jointLevel,t)*(e?1:.78);if(i<=0)return;this.lastJointTime=n;const r=this.bufJoints[this.jointCounter%this.bufJoints.length];this.jointCounter++,this.playOneShot(r,this.jointBus,n,i)}startLockMotor(t="unlock"){if(!this.ctx)return;const e=this.ctx.currentTime;this.lockDirection=t;try{this.lockMotorSrc?.stop()}catch{}this.playOneShot(this.bufRelayOn,this.lockBus,e,.36),this.lockMotorSrc=this.playOneShot(this.bufLockMotor,this.lockBus,e+.025,.88)}stopLockMotor(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.lockDirection==="lock";this.playOneShot(e?this.bufStopLock:this.bufStopUnlock,this.lockBus,t,e?.52:.44),this.playOneShot(this.bufRelayOk,this.lockBus,t+(e?.055:.045),e?.4:.42),this.lockMotorSrc=null}dispose(){try{this.lockMotorSrc?.stop()}catch{}try{this.draftWorklet?.disconnect()}catch{}if(this.draftWorkletUrl&&typeof URL<"u"){try{URL.revokeObjectURL(this.draftWorkletUrl)}catch{}this.draftWorkletUrl=null}if(this.iosSilentBridgeEl&&(this.iosSilentBridgeEl.pause(),this.iosSilentBridgeEl=null),this.iosSilentBridgeUrl&&typeof URL<"u"){try{URL.revokeObjectURL(this.iosSilentBridgeUrl)}catch{}this.iosSilentBridgeUrl=null}this.whistle?.dispose(),this.melodySynth?.dispose(),this.ctx?.close()}}function Vx(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,4,128/2,128/2,128/2);n.addColorStop(0,"rgba(248, 250, 252, 0.94)"),n.addColorStop(.36,"rgba(232, 237, 242, 0.62)"),n.addColorStop(.74,"rgba(205, 214, 224, 0.18)"),n.addColorStop(1,"rgba(190, 200, 210, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const i=new Ju(t);return i.needsUpdate=!0,i}class Wx{group=new Ne;puffs=[];tex;idleTimer=0;drainTimer=0;lastQuarterIdx=0;nextSlot=0;maxPuffs=150;constructor(){this.group.name="C12_SteamSystem",this.tex=Vx();for(let t=0;t<this.maxPuffs;t++){const e=new Xu({map:this.tex,transparent:!0,depthWrite:!1,opacity:0,color:16777215}),n=new xp(e);n.visible=!1,this.group.add(n),this.puffs.push({alive:!1,pos:new I,vel:new I,age:0,life:1,sizeStart:.4,sizeEnd:2,alpha:.5,sprite:n})}}clear(){this.idleTimer=0,this.drainTimer=0;for(const t of this.puffs)t.alive=!1,t.sprite.visible=!1}spawn(t,e,n,i,r,o){const a=this.puffs[this.nextSlot];this.nextSlot=(this.nextSlot+1)%this.maxPuffs,a.alive=!0,a.pos.copy(t),a.vel.copy(e),a.age=0,a.life=n,a.sizeStart=i,a.sizeEnd=r,a.alpha=o,a.sprite.visible=!0,a.sprite.position.copy(t),a.sprite.scale.setScalar(i),a.sprite.material.opacity=o}update(t,e,n,i,r,o,a=1){const l=Math.min(Math.max(t,0),.05),c=new I(0,3.92,-3.48).applyMatrix4(e),h=new I(-.98,.34,-3.35).applyMatrix4(e),u=new I(.98,.34,-3.35).applyMatrix4(e),d=new Yt().extractRotation(e),f=new I(.55,0,.28),_=new I(0,0,-1).applyMatrix4(d).normalize().clone().multiplyScalar(-i*.42);if(this.idleTimer+=l,this.idleTimer>=.19){this.idleTimer=0;const p=new I(f.x+_.x*.45+(Math.random()-.5)*.28,1.45+Math.random()*.35,f.z+_.z*.45+(Math.random()-.5)*.28);this.spawn(c,p,3.6,.38,2.5,.24+r*.14)}const m=Math.floor(Math.abs(n)/(Math.PI*.5));if(m!==this.lastQuarterIdx&&(this.lastQuarterIdx=m,Math.abs(i)>.08&&r>.04)){const p=3.2+r*4.4+Math.min(2.2,Math.abs(i)*.18),y=new I(f.x+_.x+(Math.random()-.5)*.45,p,f.z+_.z+(Math.random()-.5)*.45);this.spawn(c,y,3.2,.46,3.8+r*1.4,.58+r*.3)}if(o&&a>.03&&(this.drainTimer+=l,this.drainTimer>=.065)){this.drainTimer=0;const p=.45+.75*Math.min(1,a),y=new I(-3.8*p-Math.random()*1,.22,(Math.random()-.5)*.7).applyMatrix4(d),x=new I(3.8*p+Math.random()*1,.22,(Math.random()-.5)*.7).applyMatrix4(d);this.spawn(h,y,1.05,.28,1.75*p,.46*Math.min(1,a+.2)),this.spawn(u,x,1.05,.28,1.75*p,.46*Math.min(1,a+.2))}for(const p of this.puffs){if(!p.alive)continue;if(p.age+=l,p.age>=p.life){p.alive=!1,p.sprite.visible=!1;continue}const y=p.age/p.life;p.pos.addScaledVector(p.vel,l),p.vel.x+=(f.x-p.vel.x)*Math.min(.6,l*.42),p.vel.z+=(f.z-p.vel.z)*Math.min(.6,l*.42),p.vel.y=p.vel.y*(1-Math.min(.7,l*.85))+.38*l,p.sprite.position.copy(p.pos);const x=p.sizeStart+(p.sizeEnd-p.sizeStart)*Math.pow(y,.72);p.sprite.scale.setScalar(x);const M=y<.14?y/.14:1-(y-.14)/.86;p.sprite.material.opacity=Math.max(0,p.alpha*M)}}dispose(){this.tex.dispose();for(const t of this.puffs)t.sprite.material.dispose()}}const Xx={Rw:.7,Rlead:.43,Zw:.7,Rc:.305,phiR:0,phiL:-Math.PI*.5,zCyl0:.7,lMain:2.1,dKy:0,dKz:-.205,Re:.15,deltaE:-98.8487*Math.PI/180,lEcc:1.16,yT:1.19,zT:1.265,lFoot:.403496,psi0:-95.918*Math.PI/180,sigmaF:1,rSlot:1.3,hSlotMax:.2,zVal0:1.18,lRad:1.3,lVA:.09,lVU:.71,sigmaAdm:1,lUnion:.39,yQ:1.19,zQ:1.765,rLift:.4,lLift:.35,muH:350/1300,xSideRod:.695,xMainRod:.825,xValveGear:.965,xLifting:1.038,yLead:4.35,yD1:1.9,yD2:0,yD3:-1.9,yTrail:-4.35};function xs(s,t,e){return s<t?t:s>e?e:s}class Yx{k;spec=null;fy0;fz0;denom;constructor(t={}){this.k={...Xx,...t},this.fy0=Math.cos(this.k.psi0),this.fz0=Math.sin(this.k.psi0),this.denom=this.k.sigmaAdm*this.k.lVA+this.k.lVU}setSpec(t){this.spec=t}solve(t,e,n=0){const i=this.k,r=xs(e,-1,1)*.75,o=t/i.Rw+n*Math.PI/180,a=t/i.Rlead+n*Math.PI/180,l=Math.asin(xs(r*i.hSlotMax/i.rSlot,-.95,.95)),c=i.yT+i.rSlot*(1-Math.cos(l))+i.muH*(2.49-i.yT-i.rSlot*(1-Math.cos(l)))-i.yQ,h=i.zT-i.rSlot*Math.sin(l)+i.muH*(1.27-i.zT+i.rSlot*Math.sin(l))-i.zQ,u=Math.hypot(c,h),f=Math.atan2(h,c)+Math.acos(xs((i.rLift*i.rLift-i.lLift*i.lLift+u*u)/(2*i.rLift*Math.max(u,1e-4)),-1,1)),g=i.yQ+i.rLift*Math.cos(f),_=i.zQ+i.rLift*Math.sin(f),m=this.solveSide(o,i.phiR,r,g,_),p=this.solveSide(o,i.phiL,r,g,_);let y=o*180/Math.PI%360;return y<0&&(y+=360),{wheelAngleRad:o,wheelAngleDeg:y,leadingWheelAngleRad:a,reverserCutoff:r,alphaRev:f,My:g,Mz:_,R:m,L:p}}solveSide(t,e,n,i,r){const o=this.k,a=o.Rc*Math.cos(t+e),l=o.Zw-o.Rc*Math.sin(t+e),c=o.Re*Math.cos(t+e+o.deltaE),h=o.Zw-o.Re*Math.sin(t+e+o.deltaE),u=l-o.zCyl0,d=a+Math.sqrt(Math.max(0,o.lMain*o.lMain-u*u)),f=o.zCyl0,g=d+o.dKy,_=f+o.dKz,m=c-o.yT,p=h-o.zT,y=Math.max(Math.hypot(m,p),1e-4),x=xs((o.lFoot*o.lFoot-o.lEcc*o.lEcc+y*y)/(2*o.lFoot*y),-1,1),M=Math.sqrt(Math.max(0,1-x*x)),L=(x*m-o.sigmaF*M*p)/y,b=(o.sigmaF*M*m+x*p)/y,A=o.yT+o.lFoot*L,N=o.zT+o.lFoot*b,E=Math.atan2(this.fy0*b-this.fz0*L,this.fy0*L+this.fz0*b),v=Math.asin(xs(n*o.hSlotMax/o.rSlot,-.95,.95)),w=o.yT+o.rSlot*(1-Math.cos(v))*Math.cos(E)+o.rSlot*Math.sin(v)*Math.sin(E),D=o.zT+o.rSlot*(1-Math.cos(v))*Math.sin(E)-o.rSlot*Math.sin(v)*Math.cos(E),U=o.lRad*o.lRad,O=o.lUnion*o.lUnion,B=o.sigmaAdm*o.lVA;let S=0,j=1;for(let z=0;z<3;z++){const at=B*j-D+o.zVal0,gt=-o.lVU*j-_+o.zVal0,et=w+Math.sqrt(Math.max(0,U-at*at)),Et=g+Math.sqrt(Math.max(0,O-gt*gt));S=xs((et-Et)/this.denom,-.95,.95),j=Math.sqrt(Math.max(0,1-S*S))}const k=B*j-D+o.zVal0,K=w+Math.sqrt(Math.max(0,U-k*k))-B*S,F=o.zVal0,W=K+B*S,st=F+B*j,ft=K-o.lVU*S,G=F-o.lVU*j,$=w+o.muH*(W-w),pt=D+o.muH*(st-D);return{Cy:a,Cz:l,Ey:c,Ez:h,Wy:d,Wz:f,Ky:g,Kz:_,Fy:A,Fz:N,beta:E,eta:v,By:w,Bz:D,Vy:K,Vz:F,Ay:W,Az:st,Uy:ft,Uz:G,Hy:$,Hz:pt,mainRodAngleX:Math.atan2(f-l,d-a),eccCrankAngleX:Math.atan2(h-l,c-a),eccRodAngleX:Math.atan2(N-h,A-c),dieBlockAngleX:E+v,radiusRodAngleX:Math.atan2(st-D,W-w),liftingLinkAngleX:Math.atan2(pt-r,$-i),combLeverAngleX:Math.atan2(st-G,W-ft)-Math.PI*.5,unionLinkAngleX:Math.atan2(G-_,ft-g)}}}const Vn=-1,ic=6.268,Nd=100,Lr=.566,Pr=0,Ie=9,ra=-14,oa=135,Ud=-200,qx=400,Ps=2.5,Ds=19;function Od(s,t,e,n,i){const r=Math.abs(e-t),o=Math.sign(e-t)||1,a=Math.acos(1-r/(2*n)),l=2*n*Math.sin(a),c=s+i*l,h=l/2;return{s0:s,s1:c,x0:t,x1:e,radius:n,offsetAt:f=>{const g=Math.min(l,Math.max(0,(f-s)*i));if(g<=h)return t+o*(n-Math.sqrt(n*n-g*g));const _=l-g;return e-o*(n-Math.sqrt(n*n-_*_))},slopeAt:f=>{const g=Math.min(l,Math.max(0,(f-s)*i));if(g<=h)return i*o*(g/Math.sqrt(n*n-g*g));const _=l-g;return i*o*(_/Math.sqrt(n*n-_*_))}}}const Br=Od(ra,Pr,Ie,Nd,-1),kr=Od(oa,Pr,Ie,Nd,1),He=Br.s1,Ge=kr.s1;function jx(s){return s<ra?Br.offsetAt(s):s>oa?kr.offsetAt(s):Pr}function Kx(s){return s<ra?Br.slopeAt(s):s>oa?kr.slopeAt(s):0}const To={id:16,sToe:He,sHeel:He+Ds,singleDir:-1,lockMin:Math.min(He,He+Ds)-Ps,lockMax:Math.max(He,He+Ds)+Ps,clearS:He-Ps},Eo={id:11,sToe:Ge,sHeel:Ge-Ds,singleDir:1,lockMin:Math.min(Ge,Ge-Ds)-Ps,lockMax:Math.max(Ge,Ge-Ds)+Ps,clearS:Ge+Ps};function Zx(s,t){return t<=He||t>=Ge||s==="main"?Ie:jx(t)}function Jx(s,t){return t<=He||t>=Ge||s==="main"?0:Kx(t)}function $x(s,t){return Math.atan2(-Vn*Jx(s,t),1)}function oi(s,t){return{x:Vn*Zx(s,t),z:-t,yaw:$x(s,t)}}const xt={BRIDGE_HALF_LEN_M:6.25,PIT_GAP_Y_M:6.268,APPROACH_END_M:400,STUB_BUFFER_M:Ud,INITIAL_APPROACH_POS_M:20,COUPLE_BUTTON_MAX_GAP_M:.6,MAX_COUPLE_LAT_GAP_M:.35,LOCO_HALF_LEN_M:5.675,LOCO_OUTER_AXLE_HALF_M:4.35,CAR_SPACING_M:20,CAR_BOGIE_HALF_SPAN_M:7,BRIDGE_MAX_CENTER_OFFSET_M:1.55,ALIGN_TOL_DEG:.05,STOP_SPEED_EPS_MS:.01,LOCK_DURATION_S:2.9,MAX_SPEED_MS:45/3.6,MASS_KG:50050,CARS50_MASS_KG:102e3,CARS50_HALF_LEN_M:30,CARS50_PARK_CENTER_M:98,MAX_COUPLE_SPEED_MS:4/3.6,MAX_TRACTIVE_N:68500,MAX_BRAKE_N:58e3,MAX_TURN_SPEED_DEG_S:4.8,INCH_ZONE_DEG:10,INCH_SPEED_DEG_S:.9};function Bn(s){let t=s%360;return t<0&&(t+=360),t}function Fi(s,t){const e=Math.abs(Bn(s)-Bn(t));return Math.min(e,360-e)}function Qx(s,t){let e=Bn(t)-Bn(s);return e>180&&(e-=360),e<-180&&(e+=360),e}function Ss(s,t){const e=xt.CAR_BOGIE_HALF_SPAN_M,n=xt.CAR_SPACING_M;return[[{trackId:t,s:s-n-e},{trackId:t,s:s-n+e}],[{trackId:t,s:s-e},{trackId:t,s:s+e}],[{trackId:t,s:s+n-e},{trackId:t,s:s+n+e}]]}function ys(s,t){const e=xt.LOCO_HALF_LEN_M,n=xt.CARS50_HALF_LEN_M;if(t===-1){const i=oi(s.locoFrontBogie.trackId,s.locoPosY+e).x,r=oi(s.carBogies[0][0].trackId,s.consistPosY-n).x;return Math.abs(i-r)}else{const i=oi(s.locoRearBogie.trackId,s.locoPosY-e).x,r=oi(s.carBogies[2][1].trackId,s.consistPosY+n).x;return Math.abs(i-r)}}function yr(s){let t=0,e=0,n=0;if(s.onBridge){const r=-(s.bridgeAngleDeg*Math.PI)/180,o=-Math.sin(r),a=-Math.cos(r);t=s.uBridge*o,e=s.uBridge*a,n=r+(s.dirOnBridge===1?0:Math.PI)}else{const r=xt.LOCO_OUTER_AXLE_HALF_M,o=.5*(s.locoFrontBogie.s+s.locoRearBogie.s),a=Math.abs(o-s.locoPosY)<.001,l=a?s.locoFrontBogie.s:s.locoPosY+r,c=a?s.locoRearBogie.s:s.locoPosY-r,h=oi(s.locoFrontBogie.trackId,l),u=oi(s.locoRearBogie.trackId,c);t=.5*(h.x+u.x),e=.5*(h.z+u.z),n=Math.atan2(-(h.x-u.x),-(h.z-u.z))+(s.trackDir===1?0:Math.PI)}const i=n*.5;return{x:t,y:0,z:e,yawRad:n,quatX:0,quatY:Math.sin(i),quatZ:0,quatW:Math.cos(i)}}class ty{state;prevAxleJointBucket=new Map;axleOffsets=[4.35,1.9,0,-1.9,-4.35];constructor(){this.state=this.createInitialState("approach")}createInitialState(t){const e=t==="approach"?xt.INITIAL_APPROACH_POS_M:t==="on_bridge"?0:210,n=t==="on_bridge",i=t==="mainline"?1:-1,r=t==="mainline"?"main":"track1",o=xt.LOCO_OUTER_AXLE_HALF_M,a={locoPosY:e,trackDir:i,velocityMs:t==="mainline"?4.5:0,travelDistanceM:0,steamChestPressure:t==="mainline"?.65:0,onBridge:n,uBridge:0,dirOnBridge:i,bridgeLocalY:0,locoFacingDeg:i===1?0:180,turnout11:"track1",turnout16:"track1",activeBranch:r,turnoutStatus11:{id:11,locked:!1,pulloutCleared:!1,remainingClearM:0,statusText:"[転換可能]"},turnoutStatus16:{id:16,locked:!1,pulloutCleared:!1,remainingClearM:0,statusText:"[転換可能]"},turnoutLockMessage:"",locoFrontBogie:{trackId:r,s:e+o},locoRearBogie:{trackId:r,s:e-o},carBogies:Ss(xt.CARS50_PARK_CENTER_M,"track1"),consistPosY:xt.CARS50_PARK_CENTER_M,consistWheelTravelM:0,coupledToCars50:!1,canCoupleCars50:!1,consistEndSide:0,bridgeAngleDeg:0,bridgeAngularVelDegS:0,lockEngaged:1,lockTarget:1,lockActuating:!1,lockProgress:1,autoTurnActive:!1,autoTurnTargetDeg:180,autoAlignMode:!1,bridgeAligned:!0,locoWithinBridgeBounds:n,canUnlock:n,canLock:!1,canRotate:!1,entryBlocked:!1,interlockMessage:n?"転車台中央で停車・施錠中（ロック解除可能）":"施錠中・直線位置（0.00°）",events:[]};return this.updateTurnoutStatusesOnState(a),a}allBogies(t){return[t.locoRearBogie,t.locoFrontBogie,...t.carBogies.flat()]}coupledBogies(t){return t.coupledToCars50?this.allBogies(t):[t.locoRearBogie,t.locoFrontBogie]}syncBogiesIfExternallyMutated(t){const e=xt.LOCO_OUTER_AXLE_HALF_M,n=.5*(t.locoFrontBogie.s+t.locoRearBogie.s);!t.onBridge&&Math.abs(n-t.locoPosY)>.001&&(t.locoFrontBogie.s=t.locoPosY+e,t.locoRearBogie.s=t.locoPosY-e,(t.locoFrontBogie.s<=He||t.locoFrontBogie.s>=Ge)&&(t.locoFrontBogie.trackId="main"),(t.locoRearBogie.s<=He||t.locoRearBogie.s>=Ge)&&(t.locoRearBogie.trackId="main"));const i=.5*(t.carBogies[1][0].s+t.carBogies[1][1].s);if(Math.abs(i-t.consistPosY)>.001){const r=xt.CAR_SPACING_M,o=xt.CAR_BOGIE_HALF_SPAN_M,a=[[-r-o,-r+o],[-o,o],[r-o,r+o]];for(let l=0;l<3;l++)for(let c=0;c<2;c++){const h=t.consistPosY+a[l][c];t.carBogies[l][c].s=h,(h<=He||h>=Ge)&&(t.carBogies[l][c].trackId="main")}}}evaluateTurnoutStatus(t,e){const n=this.allBogies(t);let i=!1;for(const u of n)if(u.s>=e.lockMin&&u.s<=e.lockMax){i=!0;break}let r=!1,o=0,a=!1,l=!1;if(t.coupledToCars50){const u=this.coupledBogies(t);let d=1/0,f=-1/0;for(const g of u)g.s<d&&(d=g.s),g.s>f&&(f=g.s);r=d<=e.sToe&&f>=e.sToe,e.singleDir===1?f>=e.lockMin&&(l=!0,o=Math.max(0,e.clearS-d),o<=0&&(a=!0)):d<=e.lockMax&&(l=!0,o=Math.max(0,f-e.clearS),o<=0&&(a=!0))}const c=i||r;let h="[転換可能]";return l&&o>0?h=`[分岐器鎖錠中：編成最後部クリアまで残り ${o.toFixed(1)} m]`:c?h="[分岐器鎖錠中：車両在線]":l&&a&&(h="[引き上げ完了：分岐器転換可能]"),{id:e.id,locked:c,pulloutCleared:a,remainingClearM:o,statusText:h}}updateTurnoutStatusesOnState(t){t.turnoutStatus11=this.evaluateTurnoutStatus(t,Eo),t.turnoutStatus16=this.evaluateTurnoutStatus(t,To),t.turnoutStatus11.locked&&t.turnoutStatus11.remainingClearM>0?t.turnoutLockMessage=t.turnoutStatus11.statusText:t.turnoutStatus16.locked&&t.turnoutStatus16.remainingClearM>0?t.turnoutLockMessage=t.turnoutStatus16.statusText:t.turnoutStatus11.locked?t.turnoutLockMessage=t.turnoutStatus11.statusText:t.turnoutStatus16.locked?t.turnoutLockMessage=t.turnoutStatus16.statusText:t.turnoutStatus11.pulloutCleared?t.turnoutLockMessage=t.turnoutStatus11.statusText:t.turnoutStatus16.pulloutCleared?t.turnoutLockMessage=t.turnoutStatus16.statusText:t.turnoutLockMessage=""}canToggleTurnout(t){const e=this.state;this.syncBogiesIfExternallyMutated(e);const n=t===11?Eo:To;return!this.evaluateTurnoutStatus(e,n).locked}toggleTurnout(t){if(!this.canToggleTurnout(t))return null;const e=this.state;return t===11?(e.turnout11=e.turnout11==="track1"?"main":"track1",this.updateTurnoutStatusesOnState(e),e.turnout11):(e.turnout16=e.turnout16==="track1"?"main":"track1",this.updateTurnoutStatusesOnState(e),e.turnout16)}setTurnout(t,e){return this.canToggleTurnout(t)?(t===11?this.state.turnout11=e:this.state.turnout16=e,this.updateTurnoutStatusesOnState(this.state),!0):!1}advanceBogieThroughTurnouts(t,e,n,i){const r=this.allBogies(t),o=(a,l)=>r.some(c=>c!==e&&c.s>=a.lockMin&&c.s<=a.lockMax&&c.trackId!==l);n>He&&i<=He?e.trackId="main":n<=He&&i>He?e.trackId=t.turnout16:i<n&&i>He&&i<=To.lockMax&&(o(To,e.trackId)||(t.turnout16=e.trackId)),n<Ge&&i>=Ge?e.trackId="main":n>=Ge&&i<Ge?e.trackId=t.turnout11:i>n&&i<Ge&&i>=Eo.lockMin&&(o(Eo,e.trackId)||(t.turnout11=e.trackId)),e.s=i}resetToPreset(t){this.state=this.createInitialState(t),this.prevAxleJointBucket.clear()}requestToggleLock(){const t=this.state;return t.lockActuating?!1:t.lockTarget===1?t.canUnlock?(t.lockTarget=0,t.lockActuating=!0,t.lockProgress=0,t.autoTurnActive=!1,t.autoAlignMode=!1,t.events.push({type:"lock_motor_start",direction:"unlock"}),!0):!1:t.canLock?(t.lockTarget=1,t.lockActuating=!0,t.lockProgress=0,t.autoTurnActive=!1,t.autoAlignMode=!1,t.events.push({type:"lock_motor_start",direction:"lock"}),!0):!1}requestAutoTurn180(){const t=this.state;if(!t.canRotate)return!1;const e=Fi(t.bridgeAngleDeg,0)<90?180:0;return t.autoTurnActive=!0,t.autoAlignMode=!1,t.autoTurnTargetDeg=e,!0}requestAutoAlign(){const t=this.state;if(!t.canRotate)return!1;const e=Fi(t.bridgeAngleDeg,0),n=Fi(t.bridgeAngleDeg,180);return t.autoTurnTargetDeg=e<=n?0:180,t.autoTurnActive=!0,t.autoAlignMode=!0,!0}cancelAutoTurn(){this.state.autoTurnActive=!1,this.state.autoAlignMode=!1}gapToCars50(){const t=this.state;if(t.onBridge||t.coupledToCars50)return 1/0;this.syncBogiesIfExternallyMutated(t);const e=t.consistPosY-xt.CARS50_HALF_LEN_M,n=t.consistPosY+xt.CARS50_HALF_LEN_M,i=e-(t.locoPosY+xt.LOCO_HALF_LEN_M),r=t.locoPosY-xt.LOCO_HALF_LEN_M-n,o=[];return i>=-.05&&ys(t,-1)<xt.MAX_COUPLE_LAT_GAP_M&&o.push(i),r>=-.05&&ys(t,1)<xt.MAX_COUPLE_LAT_GAP_M&&o.push(r),o.length?Math.min(...o):1/0}requestCouple(){const t=this.state;if(t.coupledToCars50||t.onBridge||Math.abs(t.velocityMs)>xt.MAX_COUPLE_SPEED_MS)return!1;this.syncBogiesIfExternallyMutated(t);const e=t.consistPosY-xt.CARS50_HALF_LEN_M,n=t.consistPosY+xt.CARS50_HALF_LEN_M,i=e-(t.locoPosY+xt.LOCO_HALF_LEN_M),r=t.locoPosY-xt.LOCO_HALF_LEN_M-n,o=xt.COUPLE_BUTTON_MAX_GAP_M,a=xt.MAX_COUPLE_LAT_GAP_M;if(i>=-.05&&i<=o&&ys(t,-1)<a){const l=e-xt.LOCO_HALF_LEN_M,c=l-t.locoPosY;t.locoPosY=l,t.locoFrontBogie.s+=c,t.locoRearBogie.s+=c,t.consistEndSide=-1}else if(r>=-.05&&r<=o&&ys(t,1)<a){const l=n+xt.LOCO_HALF_LEN_M,c=l-t.locoPosY;t.locoPosY=l,t.locoFrontBogie.s+=c,t.locoRearBogie.s+=c,t.consistEndSide=1}else return!1;return t.coupledToCars50=!0,t.velocityMs=0,this.updateTurnoutStatusesOnState(t),t.events.push({type:"couple"}),!0}requestUncouple(){const t=this.state;return t.coupledToCars50?(t.coupledToCars50=!1,t.consistEndSide=0,this.updateTurnoutStatusesOnState(t),t.events.push({type:"uncouple"}),!0):!1}placeOnBridge(t,e=-1){const n=this.state;n.onBridge=!0,n.uBridge=t,n.bridgeLocalY=t,n.dirOnBridge=e;const i=-(n.bridgeAngleDeg*Math.PI)/180;Math.cos(i)>=0?(n.locoPosY=t,n.trackDir=e):(n.locoPosY=-t,n.trackDir=e===1?-1:1);const r=xt.LOCO_OUTER_AXLE_HALF_M;n.locoFrontBogie={trackId:"track1",s:n.locoPosY+r},n.locoRearBogie={trackId:"track1",s:n.locoPosY-r},n.activeBranch="track1",n.velocityMs=0,n.locoFacingDeg=n.trackDir===1?0:180,this.updateTurnoutStatusesOnState(n)}step(t,e,n){const i=Math.min(Math.max(t,0),.05),r=this.state;r.events=[],this.syncBogiesIfExternallyMutated(r);const o=e.throttle>.02&&Math.abs(e.reverser)>.02?Math.min(1,e.throttle*1.15):0,a=o>r.steamChestPressure?1.8:e.drainOpen?1.2:.35;if(r.steamChestPressure+=(o-r.steamChestPressure)*Math.min(1,a*i),r.steamChestPressure<.005&&(r.steamChestPressure=0),r.lockActuating){const z=1/xt.LOCK_DURATION_S;r.lockProgress=Math.min(1,r.lockProgress+z*i),r.lockEngaged=r.lockTarget===1?r.lockProgress:1-r.lockProgress,r.lockProgress>=1&&(r.lockActuating=!1,r.lockEngaged=r.lockTarget,r.events.push({type:"lock_motor_stop",direction:r.lockTarget===1?"lock":"unlock"}))}const l=Fi(r.bridgeAngleDeg,0),c=Fi(r.bridgeAngleDeg,180);r.bridgeAligned=Math.min(l,c)<=xt.ALIGN_TOL_DEG;const h=Math.abs(r.velocityMs)<xt.STOP_SPEED_EPS_MS,u=r.onBridge?Math.abs(r.uBridge)<=xt.BRIDGE_MAX_CENTER_OFFSET_M:Math.abs(r.locoPosY)<=xt.BRIDGE_MAX_CENTER_OFFSET_M,d=!r.onBridge&&Math.abs(r.locoPosY)-xt.LOCO_OUTER_AXLE_HALF_M>=xt.PIT_GAP_Y_M+.15;r.locoWithinBridgeBounds=u,r.canUnlock=r.lockEngaged>=.999&&!r.lockActuating&&h&&(u||d),r.canLock=r.lockEngaged<=.001&&!r.lockActuating&&r.bridgeAligned&&Math.abs(r.bridgeAngularVelDegS)<.05,r.canRotate=r.lockEngaged<=.001&&!r.lockActuating;let f=0;if(r.canRotate){if(n!==0)r.autoTurnActive=!1,r.autoAlignMode=!1,f=n*xt.MAX_TURN_SPEED_DEG_S,r.bridgeAngleDeg=Bn(r.bridgeAngleDeg+f*i);else if(r.autoTurnActive)if(r.autoAlignMode){const z=Qx(r.bridgeAngleDeg,r.autoTurnTargetDeg),at=Math.abs(z);if(at<=.015)r.bridgeAngleDeg=Bn(r.autoTurnTargetDeg),r.autoTurnActive=!1,r.autoAlignMode=!1,f=0;else{const gt=Math.min(1,at/xt.INCH_ZONE_DEG),et=xt.INCH_SPEED_DEG_S+(xt.MAX_TURN_SPEED_DEG_S-xt.INCH_SPEED_DEG_S)*gt*gt,Et=Math.sign(z)*Math.min(at,et*i);f=Et/Math.max(i,1e-4),r.bridgeAngleDeg=Bn(r.bridgeAngleDeg+Et)}}else{let z=Bn(r.autoTurnTargetDeg-r.bridgeAngleDeg);if(z>359.98&&(z=0),z<=.02)r.bridgeAngleDeg=Bn(r.autoTurnTargetDeg),r.autoTurnActive=!1,f=0;else{let at=xt.MAX_TURN_SPEED_DEG_S;if(z<xt.INCH_ZONE_DEG){const et=z/xt.INCH_ZONE_DEG;at=xt.INCH_SPEED_DEG_S+(xt.MAX_TURN_SPEED_DEG_S-xt.INCH_SPEED_DEG_S)*et*et}const gt=Math.min(z,at*i);f=gt/Math.max(i,1e-4),r.bridgeAngleDeg=Bn(r.bridgeAngleDeg+gt)}}}else r.autoTurnActive=!1,r.autoAlignMode=!1;r.bridgeAngularVelDegS=f;const g=Fi(r.bridgeAngleDeg,0),_=Fi(r.bridgeAngleDeg,180);r.bridgeAligned=Math.min(g,_)<=xt.ALIGN_TOL_DEG,r.canLock=r.lockEngaged<=.001&&!r.lockActuating&&r.bridgeAligned&&Math.abs(r.bridgeAngularVelDegS)<.05;const m=-(r.bridgeAngleDeg*Math.PI)/180,p=Math.cos(m);if(r.onBridge){const z=p>=0?r.dirOnBridge:r.dirOnBridge===1?-1:1;r.locoFacingDeg=z===1?0:180,r.bridgeLocalY=r.uBridge,r.locoPosY=p>=0?r.uBridge:-r.uBridge,r.trackDir=z}else r.locoFacingDeg=r.trackDir===1?0:180;const y=r.bridgeAligned&&r.lockEngaged>=.999&&!r.lockActuating;if(!y&&r.onBridge)return r.velocityMs=0,r.entryBlocked=!0,r.interlockMessage=r.lockActuating?`ロック駆動中（${(r.lockProgress*100).toFixed(0)}%）`:r.bridgeAligned?"解錠中・機関車安全拘束中":`時計回り旋回中（${r.bridgeAngleDeg.toFixed(2)}°）`,r;r.entryBlocked=!1;const x=r.locoPosY,M=Math.abs(r.velocityMs),L=Math.min(M/xt.MAX_SPEED_MS,1),b=Math.abs(e.reverser),A=xt.MAX_TRACTIVE_N*e.throttle*(.25+.75*b)*(1-.58*L),N=Math.abs(e.reverser)<.02?0:e.reverser>=0?1:-1,E=r.onBridge?p>=0?r.dirOnBridge:r.dirOnBridge===1?-1:1:r.trackDir,v=A*N*E,w=xt.MASS_KG+(r.coupledToCars50?xt.CARS50_MASS_KG:0),D=M>1e-4?(1450+95*M+14*M*M)*(r.coupledToCars50?2.4:1)*Math.sign(r.velocityMs):0,U=e.brake*xt.MAX_BRAKE_N*(r.coupledToCars50?1.35:1),O=(v-D)/w;let B=r.velocityMs+O*i;if(U>0){const z=U/w*i;Math.abs(B)<=z?B=0:B-=Math.sign(B)*z}e.throttle<.01&&Math.abs(B)<.03&&(B=0),B=Math.max(-12.5,Math.min(xt.MAX_SPEED_MS,B));let S=x+B*i;const j=r.locoFrontBogie.trackId==="track1"||r.locoRearBogie.trackId==="track1",k=xt.PIT_GAP_Y_M+xt.LOCO_OUTER_AXLE_HALF_M+.12;if(j&&!y&&(x>=k&&S<k?(S=k,B=0,r.entryBlocked=!0,r.events.push({type:"interlock_stop"})):x<=-k&&S>-k&&(S=-k,B=0,r.entryBlocked=!0,r.events.push({type:"interlock_stop"}))),r.canCoupleCars50=!1,!r.coupledToCars50&&!r.onBridge){const z=r.consistPosY-xt.CARS50_HALF_LEN_M,at=r.consistPosY+xt.CARS50_HALF_LEN_M,gt=z-xt.LOCO_HALF_LEN_M,et=at+xt.LOCO_HALF_LEN_M,Et=xt.MAX_COUPLE_LAT_GAP_M;ys(r,-1)<Et&&x<=gt+.05&&S>=gt-.35?(r.canCoupleCars50=!0,S>=gt&&(Math.abs(B)<=xt.MAX_COUPLE_SPEED_MS?(S=gt,r.coupledToCars50=!0,r.consistEndSide=-1,r.events.push({type:"couple"})):(S=gt,B=0,r.entryBlocked=!0,r.events.push({type:"buffer_stop"})))):ys(r,1)<Et&&x>=et-.05&&S<=et+.35&&(r.canCoupleCars50=!0,S<=et&&(Math.abs(B)<=xt.MAX_COUPLE_SPEED_MS?(S=et,r.coupledToCars50=!0,r.consistEndSide=1,r.events.push({type:"couple"})):(S=et,B=0,r.entryBlocked=!0,r.events.push({type:"buffer_stop"}))))}const K=xt.APPROACH_END_M-xt.LOCO_HALF_LEN_M,F=xt.STUB_BUFFER_M+xt.LOCO_HALF_LEN_M;if(S>K?(S=K,B=0):S<F&&(S=F,B<-.1&&r.events.push({type:"buffer_stop"}),B=0),r.coupledToCars50){const z=S-r.consistEndSide*(xt.CARS50_HALF_LEN_M+xt.LOCO_HALF_LEN_M),at=xt.STUB_BUFFER_M+xt.CARS50_HALF_LEN_M+.5,gt=xt.APPROACH_END_M-xt.CARS50_HALF_LEN_M-.5;if(z<at){const et=at-z;S+=et,B=0}else if(z>gt){const et=z-gt;S-=et,B=0}}const W=S-x;r.velocityMs=B,r.travelDistanceM+=W*E;const st=r.locoFrontBogie.s,ft=r.locoRearBogie.s,G=st+W,$=ft+W;if(r.onBridge?(r.locoFrontBogie.s=G,r.locoRearBogie.s=$):(this.advanceBogieThroughTurnouts(r,r.locoFrontBogie,st,G),this.advanceBogieThroughTurnouts(r,r.locoRearBogie,ft,$)),r.coupledToCars50){const z=S-r.consistEndSide*(xt.CARS50_HALF_LEN_M+xt.LOCO_HALF_LEN_M),at=z-r.consistPosY;r.consistPosY=z,r.consistWheelTravelM+=at;for(const gt of r.carBogies)for(const et of gt)this.advanceBogieThroughTurnouts(r,et,et.s,et.s+at)}if(r.onBridge||(S>=Ge||S<=He?r.activeBranch="main":r.activeBranch=r.locoFrontBogie.trackId==="main"&&r.locoRearBogie.trackId==="main"?"main":"track1"),this.updateTurnoutStatusesOnState(r),r.onBridge){const z=p>=0?W:-W,at=r.uBridge+z;Math.abs(at)>xt.BRIDGE_HALF_LEN_M?(r.onBridge=!1,r.locoPosY=p>=0?at:-at,r.trackDir=p>=0?r.dirOnBridge:r.dirOnBridge===1?-1:1,r.uBridge=0,r.bridgeLocalY=0):(r.uBridge=at,r.bridgeLocalY=at,r.locoPosY=p>=0?at:-at,r.trackDir=p>=0?r.dirOnBridge:r.dirOnBridge===1?-1:1)}else r.locoPosY=S,r.activeBranch==="track1"&&Math.abs(S)<=xt.BRIDGE_HALF_LEN_M&&y&&(r.onBridge=!0,r.uBridge=p>=0?S:-S,r.bridgeLocalY=r.uBridge,r.dirOnBridge=p>=0?r.trackDir:r.trackDir===1?-1:1);if(Math.abs(B)>.12)for(const z of this.axleOffsets){const at=r.locoPosY+z,gt=this.prevAxleJointBucket.get(z)??at;for(const et of[xt.PIT_GAP_Y_M,-6.268])(gt<et&&at>=et||gt>et&&at<=et)&&r.events.push({type:"rail_joint",intensity:Math.min(1,Math.abs(B)/2.5),isBridgeGap:!0});at>12&&Math.floor(gt/25)!==Math.floor(at/25)&&r.events.push({type:"rail_joint",intensity:Math.min(1,Math.abs(B)/8),isBridgeGap:!1}),this.prevAxleJointBucket.set(z,at)}const pt=r.onBridge?`（桁中央まで ${r.uBridge>=0?"+":""}${r.uBridge.toFixed(2)} m）`:"";return r.entryBlocked?r.interlockMessage=r.canCoupleCars50?"衝撃停止：4 km/h以下で接近すると連結します":"インターロック停止：転車台が施錠されていません":r.coupledToCars50?r.interlockMessage="50系客車3両と連結中（解放ボタンで分離）":r.lockActuating?r.interlockMessage=`ロック${r.lockTarget===1?"施錠":"解除"}駆動中（${(r.lockProgress*100).toFixed(0)}%）`:y?e.throttle>.03&&e.brake>.05&&Math.abs(r.velocityMs)<.05?r.interlockMessage="ブレーキを緩解（0%）すると発車します":r.onBridge&&Math.abs(r.uBridge)<=xt.BRIDGE_MAX_CENTER_OFFSET_M?r.interlockMessage=`転車台中央で停車・施錠中${pt}`:!h&&!r.canUnlock?r.interlockMessage=`走行中のためロック解除不可${pt}`:!u&&!d?r.interlockMessage=`機関車がピット境界上のためロック解除不可${pt}`:r.interlockMessage=`施錠中・直線位置（${g<90?"0.00":"180.00"}°）`:r.interlockMessage=r.bridgeAligned?"解錠中：旋回可能（直線位置に戻すと施錠可）":`旋回中：${r.bridgeAngleDeg.toFixed(2)}°（ピット進入禁止）`,r}syncFacingToBridgeAfterTurn(){}}function hr(s,t,e,n){const i=new Ne;i.name=t;const r=new Ct(new Ae(.08,.08,1.38,16),e);r.rotation.z=Math.PI*.5,i.add(r);for(const o of[-.566,.566]){const a=new Ct(new Ae(s,s,.13,32),e);a.rotation.z=Math.PI*.5,a.position.x=o,i.add(a);const l=new Ct(new Ae(s+.028,s+.028,.026,32),n);l.rotation.z=Math.PI*.5,l.position.x=o-Math.sign(o)*.068,i.add(l);const c=new Ct(new Ft(.04,s*.92,.09),n);c.position.set(o+Math.sign(o)*.075,s*.36,0),i.add(c)}return i}function ey(){const s=new Ne;s.name="C12_66_Proxy";const t=new Bt({color:1974822,roughness:.42,metalness:.72}),e=new Bt({color:1382427,roughness:.58,metalness:.65}),n=new Bt({color:12107462,roughness:.28,metalness:.92}),i=new Bt({color:13673036,roughness:.35,metalness:.85}),r=new Bt({color:12752958,roughness:.28,metalness:.9}),o=new Bt({color:10074316,transparent:!0,opacity:.35,roughness:.1}),a=new Bt({color:4460560,emissive:0,roughness:.3}),l=new Ct(new Ft(.88,.55,10.3),e);l.position.set(0,.86,0),s.add(l);const c=new Ct(new Ft(2.55,.44,.18),t);c.position.set(0,.85,-5.15),s.add(c);const h=new Ct(new Ft(2.3,.61,.18),t);h.position.set(0,.99,5.15),s.add(h);const u=new Ct(new Ae(.656,.656,6.78,36),t);u.rotation.x=Math.PI*.5,u.position.set(0,2.45,-.73),s.add(u);const d=new Ct(new Ae(.222,.26,.82,24),t);d.position.set(0,3.49,-3.48),s.add(d);const f=new Ct(new Ae(.382,.43,.78,28),t);f.position.set(0,3.45,-1.985),s.add(f);const g=new Ct(new Ae(.432,.48,.79,28),t);g.position.set(0,3.46,-.44),s.add(g);for(const ft of[-.96,.96]){const G=new Ct(new Ft(.62,1.11,2.815),t);G.position.set(ft,1.895,.517),s.add(G)}const _=new Ct(new Ft(2.8,2.05,2.21),t);_.position.set(0,2.33,3.045),s.add(_);const m=new Ct(new Ft(2.84,.68,.92),o);m.position.set(0,2.75,2.95),s.add(m);const p=new Ct(new Ft(2.9,.14,2.6),t);p.position.set(0,3.46,3.12),s.add(p);const y=new Ct(new Ft(2.38,1.95,1),t);y.position.set(0,2.28,4.65),s.add(y);const x=new Bt({color:14209728,emissive:0,emissiveIntensity:0}),M=new Ct(new Ae(.16,.16,.3,20),t);M.rotation.x=Math.PI*.5,M.position.set(0,3.42,-4.18),s.add(M);const L=new Ct(new Nr(.135,20),x);L.position.set(0,3.42,-4.34),L.rotation.y=Math.PI,s.add(L);const b=[],A=[];for(const ft of[-.95,.95]){const G=new Ct(new qi(.065,12,12),a.clone());G.position.set(ft,1.18,-5.22),s.add(G),b.push(G);const $=new Ct(new qi(.065,12,12),a.clone());$.position.set(ft,1.42,5.22),s.add($),A.push($)}for(const ft of[-.825,.825]){const G=new Ct(new Ae(.28,.28,.82,24),t);G.rotation.x=Math.PI*.5,G.position.set(ft,.7,-3.35),s.add(G)}const N=new Ae(.328,.328,.016,40);N.rotateX(Math.PI*.5);const E=new Bt({color:4104830,roughness:.35,metalness:.1});new ld().load("./models/c12_headmark_custom.png",ft=>{ft.colorSpace=be,E.map=ft,E.color.set(16777215),E.needsUpdate=!0});const w=new Ct(N,E);w.name="C12_Headmark_Santa",w.position.set(0,1.814,-4.764),s.add(w);const D=new Ct(new Ft(.685,.2,.02),r);D.position.set(0,2.796,-4.24),s.add(D);const U=hr(.43,"C12_Wheelset_Leading",e,n);U.position.set(0,.43,-4.35),s.add(U);const O=hr(.7,"C12_Wheelset_D1",e,n);O.position.set(0,.7,-1.9),s.add(O);const B=hr(.7,"C12_Wheelset_D2",e,n);B.position.set(0,.7,0),s.add(B);const S=hr(.7,"C12_Wheelset_D3",e,n);S.position.set(0,.7,1.9),s.add(S);const j=hr(.43,"C12_Wheelset_Trailing",e,n);j.position.set(0,.43,4.35),s.add(j);const k=(ft,G,$,pt,z)=>{const at=new Ct(new Ft($,G,ft),pt);return at.name=z,at},K=(ft,G)=>{const $=k(2.12,.085,.045,n,`C12_SideRod_Front_${ft}`);$.position.set(G*.695,.7,-.84),s.add($);const pt=k(1.68,.085,.045,n,`C12_SideRod_Rear_${ft}`);pt.position.set(G*.695,.7,1.06),s.add(pt);const z=k(2.1,.095,.055,n,`C12_MainRod_${ft}`);s.add(z);const at=new Ct(new Ft(.11,.24,.28),n);at.name=`C12_Crosshead_${ft}`,at.position.set(G*.825,.7,-2.1),s.add(at);const gt=k(.65,.05,.05,i,`C12_ValveSpindle_${ft}`);s.add(gt);const et=k(.36,.055,.036,i,`C12_EccentricCrank_${ft}`);s.add(et);const Et=k(1.16,.05,.034,i,`C12_EccentricRod_${ft}`);s.add(Et);const nt=new Ct(new Ft(.055,.62,.14),i);nt.name=`C12_ExpansionLink_${ft}`,nt.position.set(G*.965,1.265,-1.19),s.add(nt);const ct=new Ct(new Ft(.068,.09,.09),r);ct.name=`C12_DieBlock_${ft}`,s.add(ct);const P=k(1.3,.048,.032,i,`C12_RadiusRod_${ft}`);s.add(P);const Tt=k(.35,.04,.03,i,`C12_LiftingLink_${ft}`);s.add(Tt);const dt=k(.8,.042,.032,i,`C12_CombinationLever_${ft}`);s.add(dt);const yt=k(.39,.038,.028,i,`C12_UnionLink_${ft}`);return s.add(yt),{srF:$,srR:pt,mr:z,xh:at,vs:gt,ec:et,er:Et,el:nt,db:ct,rr:P,ll:Tt,cl:dt,ul:yt}},F=K("R",1),W=K("L",-1),st=new Ct(new Ae(.042,.042,2.08,12),e);return st.rotation.z=Math.PI*.5,st.position.set(0,1.765,-1.19),st.name="C12_ReversingShaft",s.add(st),{root:s,headmark:w,headlightLensFront:L,headlightLensRear:null,taillightFront:b,taillightRear:A,wheelsets:{leading:U,d1:O,d2:B,d3:S,trailing:j},sideRodsFront:{R:F.srF,L:W.srF},sideRodsRear:{R:F.srR,L:W.srR},mainRods:{R:F.mr,L:W.mr},crossheads:{R:F.xh,L:W.xh},valveSpindles:{R:F.vs,L:W.vs},eccCranks:{R:F.ec,L:W.ec},eccRods:{R:F.er,L:W.er},expLinks:{R:F.el,L:W.el},dieBlocks:{R:F.db,L:W.db},radiusRods:{R:F.rr,L:W.rr},liftingLinks:{R:F.ll,L:W.ll},combLevers:{R:F.cl,L:W.cl},unionLinks:{R:F.ul,L:W.ul},reversingShaft:st}}function ny(){const s=new Ne;s.name="Motegi_Turntable_Proxy";const t=new Ne;t.name="Motegi_Turntable_Pit_Static",s.add(t);const e=new Bt({color:6052178,roughness:.9}),n=new Bt({color:2499617,roughness:.96}),i=new Bt({color:4926243,roughness:.56,metalness:.35}),r=new Bt({color:5923432,roughness:.44,metalness:.72}),o=new Bt({color:8817810,roughness:.28,metalness:.92}),a=new Bt({color:13673010,roughness:.35,metalness:.75}),l=new Ae(6.32,6.32,1.05,72,1,!0),c=new Ct(l,e);c.material=e.clone(),c.material.side=Xe,c.position.y=-.68,t.add(c);const h=new Ct(new Nr(6.34,72),n);h.rotation.x=-Math.PI*.5,h.position.y=-1.16,t.add(h);const u=new Ct(new Sc(5.65,.065,10,96),o);u.rotation.x=Math.PI*.5,u.position.y=-.78,t.add(u);const d=new Ne;d.name="Motegi_Turntable_Bridge",s.add(d);for(const y of[-.566,.566]){const x=new Ct(new Ft(.28,.72,12.48),i);x.position.set(y,-.56,0),d.add(x);const M=new Ct(new Ft(.068,.153,12.5),o);M.position.set(y,-.0765,0),d.add(M)}for(const y of[-1.16,1.16]){const x=new Ct(new Ft(.96,.04,11.9),r);x.position.set(y,-.185,0),d.add(x)}for(const y of[-1.62,1.62]){for(const x of[.185,.555,.925]){const M=new Ct(new Ft(.048,.052,11.76),i);M.position.set(y,x,0),d.add(M)}for(let x=-5.88;x<=5.89;x+=1.47){const M=new Ct(new Ft(.052,1.12,.052),i);M.position.set(y,.38,x),d.add(M)}}for(const y of[-1.635,1.635]){const x=new Ct(new Ft(.085,3.85,.12),i);x.position.set(y,1.78,0),d.add(x);const M=new Ct(new Ae(.045,.045,1.25,12),i);M.position.set(y*.72,3.98,0),M.rotation.z=Math.sign(y)*.78,d.add(M)}const f=new Ct(new Ft(1.75,.1,.24),i);f.position.set(0,4.42,0),d.add(f);const g=new Ct(new Ft(.52,.85,.62),i);g.position.set(-2.03,.58,-5.12),d.add(g);const _=[];for(const[y,x]of[[-1.67,2.94],[1.67,-2.94]]){const M=new Bt({color:16747546,emissive:16742144,emissiveIntensity:.4,transparent:!0,opacity:.86,roughness:.15}),L=new Ct(new Ae(.055,.06,.14,18),M);L.position.set(y,1.18,x),d.add(L),_.push(M)}const m=new Ct(new Ft(.176,.068,.56),a);m.position.set(0,-.135,-6.16),d.add(m);const p=new Ct(new Ft(.176,.068,.56),a);return p.position.set(0,-.135,6.16),d.add(p),{root:s,pitStatic:t,bridge:d,lockBarPos:m,lockBarNeg:p,beaconAmberMats:_}}const el=(s,t,e,n)=>({name:s,sStart:Math.min(e,n),sEnd:Math.max(e,n),offsetAt:()=>t,slopeAt:()=>0}),du=(s,t)=>({name:s,sStart:Math.min(t.s0,t.s1),sEnd:Math.max(t.s0,t.s1),offsetAt:t.offsetAt,slopeAt:t.slopeAt});function iy(){return[el("Main",Ie,Ud-.8,qx),el("Track1_North",Pr,ra,-ic),el("Track1_South",Pr,ic,oa),du("Track1_NorthCurve_T16",Br),du("Track1_SouthCurve_T11",kr)]}function Qo(s,t,e=0){const n=s.offsetAt(t),i=s.slopeAt(t),r=Math.hypot(1,i),o=t-e*i/r,a=n+e/r;return{x:Vn*a,z:-o,yaw:Math.atan2(-Vn*i,1)}}function fu(s,t,e,n,i,r,o=n){const a=[],l=[],c=[[-n/2,i],[-o/2,i+r],[o/2,i+r],[n/2,i]],h=Math.max(1,Math.ceil((s.sEnd-s.sStart)/t));for(let d=0;d<=h;d++){const f=s.sStart+(s.sEnd-s.sStart)*d/h;for(const[g,_]of c){const m=Qo(s,f,e+g);a.push(m.x,_,m.z)}}for(let d=0;d<h;d++){const f=d*4,g=(d+1)*4;for(let _=0;_<3;_++)l.push(f+_,g+_,f+_+1,f+_+1,g+_,g+_+1)}const u=new Re;return u.setAttribute("position",new fe(a,3)),u.setIndex(l),u.computeVertexNormals(),u}function sy(s,t){const e=new Ne,n=new Ct(new Ft(2.1,.3,.24),s);n.position.set(0,.88,0),e.add(n);const i=new Ft(.1,1.3,.1);for(const r of[-Lr,Lr]){const o=new Ct(i,s);o.position.set(r,.48,-.32*t),o.rotation.x=.62*t,e.add(o);const a=new Ct(i,s);a.position.set(r,.48,.3*t),a.rotation.x=-.5*t,e.add(a)}return e}function ry(s,t,e,n){const i=Math.sign(t.offsetAt(e+n*20)-s)||1,r=2*Lr;let o=e;for(let a=0;a<6e3;a++){if((t.offsetAt(o)-s)*i>=r)return o;o+=n*.01}return o}function oy(){const s=new Ne;s.name="Motegi_Yard_Tracks";const t=new Bt({color:6116425,roughness:.97,side:Ke}),e=new Bt({color:3812900,roughness:.92}),n=new Bt({color:7301732,roughness:.38,metalness:.85,side:Ke}),i=new Bt({color:1907739,roughness:.6,metalness:.55}),r=iy(),o=y=>r.find(x=>x.name===y),a=o("Main"),l=o("Track1_NorthCurve_T16"),c=o("Track1_SouthCurve_T11"),h=(y,x,M,L)=>{const b=ry(y.offsetAt(M),x,M,L),A=M-L*.6,N=b+L*4;return{straight:y,branch:x,sToe:M,dir:L,sFrog:b,timberMin:Math.min(A,N),timberMax:Math.max(A,N)}},u=[h(a,l,Br.s1,1),h(a,c,kr.s1,-1)],d=(y,x)=>u.some(M=>(M.straight===y||M.branch===y)&&x>=M.timberMin&&x<=M.timberMax),f=new Ft(2.1,.14,.2),g=[],_=new Me;for(const y of r){const M=y===c||y===l?.5:4;s.add(new Ct(fu(y,M,0,3.4,-.37,.217,2.5),t));for(const L of[-1,1])s.add(new Ct(fu(y,M,L*Lr,.068,-.153,.153,.06),n));for(let L=y.sStart+.31;L<y.sEnd;L+=.62){if(d(y,L))continue;const b=Qo(y,L);_.position.set(b.x,-.223,b.z),_.rotation.set(0,b.yaw,0),_.updateMatrix(),g.push(_.matrix.clone())}}const m=new gr(f,e,g.length);g.forEach((y,x)=>m.setMatrixAt(x,y)),m.instanceMatrix.needsUpdate=!0,s.add(m);for(const y of u)ay(s,y,n,e);const p=sy(i,1);return p.position.set(Vn*Ie,0,200.25),s.add(p),s}function ay(s,t,e,n){const{straight:i,branch:r,sToe:o,dir:a,sFrog:l}=t,c=i.offsetAt(o),h=Math.sign(r.offsetAt(o+a*20)-c)||1,u=Lr,d=(f,g,_,m,p,y,x)=>{const M=new Ct(new Ft(g,_,f),e),L=Qo(m,p,y);M.position.set(L.x,x,L.z),M.rotation.y=L.yaw,s.add(M)};d(7,.05,.13,r,o+a*3.6,u-.05,-.065),d(7,.05,.13,r,o+a*3.6,-.5159999999999999,-.065),d(2.6,.07,.14,i,l+a*1.3,h*u,-.07),d(2.6,.07,.14,r,l+a*1.3,-h*u,-.07),d(3,.06,.13,i,l-a*.4,h*(u+.075),-.065),d(3,.06,.13,r,l-a*.4,-h*(u+.075),-.065),d(4.2,.06,.12,i,l,-h*(u-.045),-.06),d(4.2,.06,.12,r,l,h*(u-.045),-.06);for(let f=t.timberMin+.3;f<=t.timberMax;f+=.6){const g=Vn*i.offsetAt(f),_=Math.min(r.sEnd,Math.max(r.sStart,f)),m=Vn*r.offsetAt(_),p=Math.abs(m-g)+2.3,y=new Ct(new Ft(p,.14,.22),n);y.position.set((g+m)*.5,-.223,-f),y.rotation.y=Qo(r,_).yaw*.5,s.add(y)}}const nl=[{id:"Tower_1",kind:"tower",offset:4.6,s:40,radius:.14},{id:"Tower_2",kind:"tower",offset:12.8,s:140,radius:.14},{id:"Tower_4",kind:"tower",offset:Ie+4.8,s:2,radius:.14},{id:"Tower_5",kind:"tower",offset:Ie+4.8,s:44,radius:.14},{id:"Tower_6",kind:"tower",offset:12.8,s:110,radius:.14},{id:"Tower_7",kind:"tower",offset:26.5,s:-5,radius:.14},{id:"Signal_2R",kind:"signal",offset:Ie+2.2,s:215,radius:.08},{id:"Signal_2L",kind:"signal",offset:Ie+2.2,s:168,radius:.08},{id:"Stop_TT",kind:"stop_board",offset:-2.3,s:9,radius:.04},{id:"Stop_Main",kind:"stop_board",offset:Ie-2.25,s:46,radius:.04}],$t=s=>Vn*s,Qt=s=>-s;function Ee(s,t){const e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function il(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,o=i*i*(3-2*i),a=r*r*(3-2*r),l=Ee(e,n),c=Ee(e+1,n),h=Ee(e,n+1),u=Ee(e+1,n+1);return l+(c-l)*o+(h-l)*a+(l-c-h+u)*o*a}function Bo(s,t){return .5*il(s,t)+.3*il(s*2.1,t*2.1)+.2*il(s*4.3,t*4.3)}function zr(s,t,e,n){const i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"));const r=new Ju(i);return r.colorSpace=be,n&&(r.wrapS=r.wrapT=Vi,r.repeat.set(n[0],n[1])),r}function ly(s){return zr(256,256,t=>{t.fillStyle="#6b5a47",t.fillRect(0,0,256,256);const e=["#5a4a3a","#7a6650","#83705a","#4c3f33","#8a5f3e","#6f6253"];for(let n=0;n<5200;n++){t.fillStyle=e[n%e.length];const i=.6+Ee(n,7)*1.8;t.fillRect(Ee(n,1)*256,Ee(n,2)*256,i,i)}},s)}function cy(){return zr(512,192,s=>{s.fillStyle="#f3f4f2",s.fillRect(0,0,512,192),s.fillStyle="#1f5a38",s.fillRect(0,124,512,18),s.strokeStyle="#22272c",s.lineWidth=8,s.strokeRect(4,4,504,184),s.fillStyle="#15181c",s.textAlign="center",s.font='bold 66px "Yu Gothic UI", "Meiryo", sans-serif',s.fillText("もてぎ",256,92),s.font="bold 26px sans-serif",s.fillText("茂木  Motegi",256,176)})}function hy(){return zr(128,128,s=>{s.fillStyle="#f2f3f1",s.fillRect(0,0,128,128),s.strokeStyle="#1e2226",s.lineWidth=6,s.strokeRect(4,4,120,120),s.fillStyle="#c42e22",s.textAlign="center",s.font="bold 50px sans-serif",s.fillText("SL",64,60),s.fillStyle="#16191c",s.font="bold 30px sans-serif",s.fillText("停 止",64,104)})}function uy(){return zr(128,128,s=>{s.fillStyle="#6a4c34",s.fillRect(0,0,128,128);for(let t=0;t<128;t+=16)s.fillStyle=t%32===0?"#5d422d":"#735238",s.fillRect(0,t,128,14),s.fillStyle="#3e2c1f",s.fillRect(0,t+14,128,2);for(let t=0;t<400;t++)s.fillStyle="rgba(40,28,18,0.25)",s.fillRect(Ee(t,3)*128,Ee(t,4)*128,6,1)},[3,1])}function dy(){return zr(64,64,t=>{t.clearRect(0,0,64,64),t.strokeStyle="rgba(150,158,164,1)",t.lineWidth=2;for(let e=-64;e<=64;e+=16)t.beginPath(),t.moveTo(e,0),t.lineTo(e+64,64),t.stroke(),t.beginPath(),t.moveTo(e+64,0),t.lineTo(e,64),t.stroke()},[6,2])}function fy(){const s={uTopColor:{value:new kt(5998264)},uHorizonColor:{value:new kt(14016744)},uBottomColor:{value:new kt(10134434)}},t=new Gn({side:Xe,depthWrite:!1,fog:!1,uniforms:s,vertexShader:`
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
    `}),e=new Ct(new qi(800,32,20),t);return e.name="Motegi_SkyDome",e.position.set(0,0,-150),e.renderOrder=-10,{mesh:e,uniforms:s}}function Ao(s,t){const e=-s-10.5;if(e<=0)return-.3;const n=32*(1-Math.exp(-e/14))+.18*e,i=4.5*(Bo(t*.025,e*.05)-.5);return n+i*Math.min(1,e/6)}function py(){const s=new Ne;s.name="Motegi_Station_Yard";const t=[],e=v=>(t.push(v),v),n=(v,w,D,U,O,B=0)=>{const S=new Ct(e(v),w);return S.position.set(D,U,O),S.rotation.y=B,s.add(S),S},i=fy();e(i.mesh.geometry),e(i.mesh.material),s.add(i.mesh);const r=$t(-12),o=$t(36),a=-240,l=430,c=new Mr;c.moveTo(Math.min(r,o),a),c.lineTo(Math.max(r,o),a),c.lineTo(Math.max(r,o),l),c.lineTo(Math.min(r,o),l),c.closePath();const h=new ql;h.absarc(0,0,ic+.12,0,Math.PI*2,!0),c.holes.push(h);const u=e(new yc(c,48));u.rotateX(Math.PI/2),u.scale(1,1,-1);const d=u.attributes.uv,f=u.attributes.position,g=u.attributes.normal;for(let v=0;v<d.count;v++)d.setXY(v,f.getX(v)/6,f.getZ(v)/6),g.setXYZ(v,0,1,0);const _=e(new Bt({map:e(ly([1,1])),roughness:.98,side:Ke,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2})),m=new Ct(u,_);m.position.y=-.24,s.add(m);const p=e(new Bt({color:5919552,roughness:1})),y=n(new ii(900,1100),p,$t(120),-.35,-140);y.rotation.x=-Math.PI/2;{const S=e(new ii(1,1,60,160)),j=S.attributes.position,k=new Float32Array(j.count*3),K=new kt(3424298),F=new kt(5593402),W=new kt(13617848),st=new kt(7035460),ft=new kt;for(let C=0;C<j.count;C++){const T=j.getX(C)+.5,X=j.getY(C)+.5,tt=-95+85*T,Q=-200+660*X,it=Ao(tt,Q);j.setXYZ(C,$t(tt),it,Qt(Q));const Pt=Math.abs(Ao(tt-1,Q)-it),St=Bo(Q*.05,tt*.08);ft.copy(K).lerp(F,St),Pt>1.35&&St>.55&&it>2&&it<26?ft.copy(W).lerp(st,.15*Bo(Q*.2,tt*.2)):-tt<12.5&&ft.copy(st).lerp(F,.4),k[C*3]=ft.r,k[C*3+1]=ft.g,k[C*3+2]=ft.b}S.setAttribute("color",new Ve(k,3)),S.computeVertexNormals();const G=e(new Bt({vertexColors:!0,roughness:.96,side:Ke}));s.add(new Ct(S,G));const $=e(new xc(1,1)),pt=e(new Bt({roughness:.92,flatShading:!0})),z=[],at=[3095846,3885611,4870707,5658938,3489833,6315068].map(C=>new kt(C));let gt=0;for(let C=-196;C<460;C+=5.5)for(let T=-12.2;T>-80;T-=4.2+Ee(C,T)*3){if(gt++,Bo(C*.04,T*.06)>.72&&T<-16)continue;const tt=2.2+Ee(gt,9)*2.6,Q=C+(Ee(gt,1)-.5)*4;z.push({x:$t(T),y:Ao(T,Q)+tt*.85,z:Qt(Q),r:tt,c:at[gt%at.length].clone().multiplyScalar(.9+.2*Ee(gt,5))})}const et=new gr($,pt,z.length),Et=new Me;z.forEach((C,T)=>{Et.position.set(C.x,C.y,C.z),Et.scale.set(C.r,C.r*.82,C.r),Et.rotation.set(Ee(T,2)*3,Ee(T,3)*3,0),Et.updateMatrix(),et.setMatrixAt(T,Et.matrix),et.setColorAt(T,C.c)}),et.instanceMatrix.needsUpdate=!0,et.instanceColor&&(et.instanceColor.needsUpdate=!0),s.add(et);const nt=e(new Ae(.05,.065,1,5)),ct=e(new Bt({color:9214554,roughness:.7})),P=e(new Bt({color:7307328,roughness:.85,flatShading:!0})),Tt=[[-60,-40],[30,55],[140,170],[-140,-115]],dt=[],yt=[];let lt=0;for(const[C,T]of Tt)for(let X=C;X<T;X+=.9)for(let tt=0;tt<3;tt++){lt++;const Q=-11-Ee(lt,1)*4.5,it=7+Ee(lt,2)*5,Pt=Ao(Q,X),St=(Ee(lt,3)-.5)*.12;Et.position.set($t(Q),Pt+it/2,Qt(X+(Ee(lt,4)-.5))),Et.scale.set(1,it,1),Et.rotation.set(St,0,St*.6),Et.updateMatrix(),dt.push(Et.matrix.clone());{Et.position.set($t(Q),Pt+it*.92,Qt(X));const bt=.7+Ee(lt,6)*.5;Et.scale.set(bt,bt*1.5,bt),Et.rotation.set(0,Ee(lt,7)*3,0),Et.updateMatrix(),yt.push(Et.matrix.clone())}}const It=new gr(nt,ct,dt.length);dt.forEach((C,T)=>It.setMatrixAt(T,C)),It.instanceMatrix.needsUpdate=!0,s.add(It);const _t=new gr($,P,yt.length);yt.forEach((C,T)=>_t.setMatrixAt(T,C)),_t.instanceMatrix.needsUpdate=!0,s.add(_t)}{const v=e(new Bt({color:4674367,roughness:1})),w=e(new qi(1,28,10,0,Math.PI*2,0,Math.PI/2)),D=[[70,-520,180,46,80],[-40,560,220,40,90],[140,120,90,30,260],[190,-260,120,38,140],[-150,-380,140,52,90],[-170,300,150,48,120]];for(const[U,O,B,S,j]of D){const k=new Ct(w,v);k.position.set($t(U),-1,Qt(O)),k.scale.set(B,S,j),s.add(k)}}const x=e(new Bt({color:2892832,roughness:.55,metalness:.45}));{const O=e(new Bt({color:3882303,roughness:.9})),B=n(new Ft(6.9-3,.1,-6.6- -26),O,$t((3+6.9)/2),-.15,Qt((-26+-6.6)/2));B.receiveShadow=!0;const S=e(new Ft(.06,1.1,.06)),j=[[3,-26,3,-6.6],[6.9,-26,6.9,-6.6],[3,-26,6.9,-26],[3,-6.6,6.9,-6.6]];for(const[k,K,F,W]of j){const st=Math.hypot(F-k,W-K),ft=Math.max(1,Math.round(st/2));for(let $=0;$<=ft;$++){const pt=$/ft,z=new Ct(S,x);z.position.set($t(k+(F-k)*pt),.45,Qt(K+(W-K)*pt)),s.add(z)}const G=Math.abs(W-K)>Math.abs(F-k);for(const $ of[.35,.65,.95]){const pt=n(new Ft(G?.04:st,.04,G?st:.04),x,$t((k+F)/2),$,Qt((K+W)/2));pt.castShadow=!1}}}{const v=e(new Bt({color:4086316,roughness:.95}));n(new Ft(.9,.85,11.5),v,$t(2.9),.25,Qt(16)),n(new Ft(3.2,.85,.9),v,$t(4.3),.25,Qt(10.6));const w=e(new Bt({color:10133666,roughness:.6,metalness:.3}));n(new Ft(1.4,1.9,2.2),w,$t(5.4),.75,Qt(17.5));const D=e(dy()),U=e(new Bt({map:D,alphaTest:.4,transparent:!0,side:Ke,roughness:.5,metalness:.6})),O=e(new Ae(.03,.03,1.9,6)),B=4.1,S=6.7,j=15.6,k=19.4,K=[[B,j,B,k],[S,j,S,k],[B,j,S,j],[B,k,S,k]];for(const[F,W,st,ft]of K){const G=Math.hypot(st-F,ft-W),$=Math.abs(ft-W)>Math.abs(st-F);n(new ii(G,1.8),U,$t((F+st)/2),.7,Qt((W+ft)/2),$?Math.PI/2:0);for(const[pt,z]of[[F,W],[st,ft]]){const at=new Ct(O,x);at.position.set($t(pt),.75,Qt(z)),s.add(at)}}}{const v=e(new Bt({map:e(uy()),roughness:.95})),w=e(new Bt({color:4864560,roughness:.8,metalness:.2})),D=-6.2;n(new Ft(4,2.7,11),v,$t(D),1.15,Qt(20));const U=new Mr;U.moveTo(-2.35,0),U.lineTo(2.35,0),U.lineTo(0,1.2),U.closePath();const O=e(new Yo(U,{depth:11.6,bevelEnabled:!1}));O.translate(0,0,-5.8),n(O,w,$t(D),2.5,Qt(20));const B=e(new Bt({color:3811870,roughness:.9}));n(new Ft(.05,1.9,1.1),B,$t(D+2.02),.75,Qt(22))}const M=e(new Bt({color:3877408,roughness:.6,metalness:.5}));{const v=Ie+1.55,w=Ie+5.3,D=-25,U=55,O=e(new Bt({color:8222314,roughness:.92})),B=e(new Bt({color:10131600,roughness:.85})),S=e(new Bt({color:15724522,roughness:.6})),j=e(new Bt({color:14201386,roughness:.7}));n(new Ft(.35,1.12,U-D),O,$t(v+.175),.36,Qt((D+U)/2)),n(new Ft(w-v,1,U-D),B,$t((v+w)/2),.42,Qt((D+U)/2)),n(new Ft(.1,.012,U-D),S,$t(v+.8),.926,Qt((D+U)/2)),n(new Ft(.3,.014,U-D),j,$t(v+1.1),.927,Qt((D+U)/2));const k=-8,K=34;for(let $=k;$<=K;$+=7)n(new Ft(.16,3,.16),M,$t(Ie+3.9),2.42,Qt($));const F=n(new Ft(3.6,.12,K-k+2),M,$t(Ie+3.5),3.98,Qt((k+K)/2));F.rotation.z=Vn*.05,n(new Ft(.1,.25,K-k+2),M,$t(Ie+1.75),3.86,Qt((k+K)/2));const W=e(new Bt({map:e(cy()),roughness:.5})),st=$t(Ie+3.5),ft=n(new ii(2.4,.9),W,st,2.55,Qt(12),Math.PI/2);ft.material=W;const G=n(new ii(2.4,.9),W,st,2.55,Qt(12),-Math.PI/2);G.position.x+=.01*-Vn;for(const $ of[-1.05,1.05])n(new Ft(.06,2.1,.06),M,st,1.95,Qt(12+$))}{const v=Ie+7.5,w=Ie+15.5,D=-14,U=20,O=e(new Bt({color:15658730,roughness:.75})),B=e(new Bt({color:2964036,roughness:.2,metalness:.4})),S=e(new Bt({color:3094854,roughness:.55,metalness:.35})),j=e(new Bt({color:12896460,roughness:.3,metalness:.9})),k=w-v,K=U-D,F=6.4;n(new Ft(k,F,K),O,$t((v+w)/2),F/2-.2,Qt((D+U)/2));for(const G of[1.6,4.6])for(let $=D+2.5;$<U-1.5;$+=3.2)n(new Ft(.06,1.2,2),B,$t(v-.02),G,Qt($));const W=e(new Bt({color:14210768,roughness:.7}));n(new Ft(2,.2,K-4),W,$t(v-1),3.3,Qt((D+U)/2));for(let G=D+2;G<=U-2;G+=1.6)n(new Ft(.04,1.05,.04),j,$t(v-1.95),3.92,Qt(G));for(const G of[3.9,4.42])n(new Ft(.05,.05,K-4),j,$t(v-1.95),G,Qt((D+U)/2));for(const G of[D+2,U-2])n(new Ft(1.95,.05,.05),j,$t(v-1),4.42,Qt(G));const st=new Mr;st.moveTo(-k/2-.6,0),st.lineTo(k/2+.6,0),st.lineTo(0,2.6),st.closePath();const ft=e(new Yo(st,{depth:K+1.2,bevelEnabled:!1}));ft.translate(0,0,-35.2/2),n(ft,S,$t((v+w)/2),F-.2,Qt((D+U)/2))}const L=e(new Bt({color:6251624,roughness:.6,metalness:.5})),b=[],A=[],N=nl.filter(v=>v.kind==="tower");for(const v of N){const{offset:w,s:D}=v;n(new Ae(.09,v.radius,9,10),L,$t(w),4.3,Qt(D)),n(new Ft(.08,.08,1.2),L,$t(w),8.75,Qt(D)+.5);const U=e(new Bt({color:15262418,emissive:16765578,emissiveIntensity:0,roughness:.3}));b.push(U),n(new Ft(.45,.18,.6),U,$t(w),8.62,Qt(D)+1.05);const O=new hd(16764808,0,55,1.4);O.position.set($t(w),8.4,Qt(D)+1.05),s.add(O),A.push(O)}{const v=e(new Bt({color:1842978,roughness:.55})),w=e(new Bt({color:2085236,emissive:1423458,emissiveIntensity:1.4}));for(const U of nl.filter(O=>O.kind==="signal")){const{offset:O,s:B}=U;n(new Ae(.06,U.radius,4.4,8),L,$t(O),2,Qt(B)),n(new Ft(.42,1,.34),v,$t(O),4.15,Qt(B)),n(new Nr(.1,14),w,$t(O),3.92,Qt(B)+.18)}const D=e(new Bt({map:e(hy()),roughness:.45}));for(const U of nl.filter(O=>O.kind==="stop_board")){const{offset:O,s:B}=U;n(new Ae(U.radius,U.radius,1.9,8),L,$t(O),.75,Qt(B)),n(new Ft(.5,.5,.04),D,$t(O),1.65,Qt(B)+.03)}}const E=v=>{v==="day"?(i.uniforms.uTopColor.value.setHex(5998264),i.uniforms.uHorizonColor.value.setHex(14016744),i.uniforms.uBottomColor.value.setHex(10134434),b.forEach(w=>w.emissiveIntensity=0),A.forEach(w=>w.intensity=0)):v==="sunset"?(i.uniforms.uTopColor.value.setHex(2767716),i.uniforms.uHorizonColor.value.setHex(14977612),i.uniforms.uBottomColor.value.setHex(6966336),b.forEach(w=>w.emissiveIntensity=1.8),A.forEach(w=>w.intensity=18)):(i.uniforms.uTopColor.value.setHex(396054),i.uniforms.uHorizonColor.value.setHex(1450552),i.uniforms.uBottomColor.value.setHex(790808),b.forEach(w=>w.emissiveIntensity=3),A.forEach(w=>w.intensity=34))};return E("day"),{group:s,applyTimeOfDay:E,dispose:()=>t.forEach(v=>v.dispose())}}function my(s,t){return!Number.isFinite(s)||Math.abs(s)<.02?t:s>0?"forward":"reverse"}function gy(s,t,e,n){const i=s==="forward";return{frontHeadlight:t&&i&&n.frontHeadlight,rearHeadlight:t&&!i&&n.rearHeadlight,frontMarker:e&&!i&&n.frontMarker,rearMarker:e&&i&&n.rearMarker}}function _y(s,t){return s==="cab"?{translate:!0,rotate:!0}:s==="pit"?{translate:!1,rotate:!1}:{translate:!t,rotate:!1}}const vy=/pipe|hose|\bbp\b|\bmr\b|bp_|mr_|cock|brake|coupler|sanding|injector|step|handrail|bogie|tr230|frame|under|vent|pulley|anchor|spring/i;function My(s){s.updateMatrixWorld(!0);const t=[],e=new Ze,n=new I,i=new I,r=new Yt().copy(s.matrixWorld).invert(),o=new Yt,a=[];s.traverse(l=>{l.isMesh&&a.push(l)});for(const l of a){const c=l.name||"",h=l.parent?.name||"";if(vy.test(c)||!(/wheelset|wheel/i.test(c)||/_wheelset_\d+$/i.test(h)))continue;l.updateWorldMatrix(!0,!1),l.geometry.boundingBox||l.geometry.computeBoundingBox();const d=l.geometry.boundingBox;if(!d)continue;o.multiplyMatrices(r,l.matrixWorld),e.copy(d).applyMatrix4(o),e.getSize(n),e.getCenter(i);const f=n.y>=.78&&n.y<=.96&&n.z>=.78&&n.z<=.96&&Math.abs(n.y-n.z)<.05,g=i.y>=.3&&i.y<=.65;if(!f||!g)continue;const _=new I;d.getCenter(_),_.applyMatrix4(l.matrixWorld);const m=l.parent;if(!m){t.push(l);continue}const p=new Ne;p.name=`${c}_AxlePivot`;const y=m.worldToLocal(_.clone());p.position.copy(y),m.add(p),p.updateMatrixWorld(!0),p.attach(l),t.push(p)}return t}function xy(s){s.updateMatrixWorld(!0);let t=0;const e=new Ze,n=new I,i=new I,r=new I,o=new I;return s.traverse(a=>{if(a!==s&&/buf|stop|bumper|車止/i.test(a.name||"")){const u=new I;a.getWorldPosition(u),u.z>-22&&u.z<22&&(a.visible=!1,t++);return}if(!a.isMesh)return;const l=a;if(!(l.parent?.name||"").includes("Pit_Approach_Tracks")&&!l.name.includes("Pit_Approach_Tracks"))return;const h=l.geometry;if(h.boundingBox||h.computeBoundingBox(),!!h.boundingBox){if(e.copy(h.boundingBox).applyMatrix4(l.matrixWorld),e.min.z>8&&e.max.z<22&&e.max.y>.05){l.visible=!1,t++;return}if(e.max.z>8.5&&e.max.y>.05){const u=h.getAttribute("position"),d=h.getIndex();if(!u)return;const f=l.matrixWorld,g=[],_=Math.floor(d?d.count/3:u.count/3);let m=0;for(let p=0;p<_;p++){const y=d?d.getX(p*3):p*3,x=d?d.getX(p*3+1):p*3+1,M=d?d.getX(p*3+2):p*3+2;n.fromBufferAttribute(u,y).applyMatrix4(f),i.fromBufferAttribute(u,x).applyMatrix4(f),r.fromBufferAttribute(u,M).applyMatrix4(f),o.copy(n).add(i).add(r).multiplyScalar(1/3),o.z>8.5&&o.z<22?m++:g.push(y,x,M)}if(m>0){const p=h.clone();p.setIndex(g),p.computeBoundingBox(),l.geometry=p,t++}}}}),t}function yy(s){s.updateMatrixWorld(!0);let t=0;const e=new I,n=new I,i=new I,r=new I;return s.traverse(o=>{if(!o.isMesh)return;const a=o;if(!(a.parent?.name||"").includes("Pit_Poles_And_ECH24F_Horn")&&!a.name.includes("Pit_Poles_And_ECH24F_Horn"))return;const c=a.geometry,h=c.getAttribute("position");if(!h)return;const u=c.getIndex(),d=a.matrixWorld,f=[],g=Math.floor(u?u.count/3:h.count/3);let _=0;for(let m=0;m<g;m++){const p=u?u.getX(m*3):m*3,y=u?u.getX(m*3+1):m*3+1,x=u?u.getX(m*3+2):m*3+2;e.fromBufferAttribute(h,p).applyMatrix4(d),n.fromBufferAttribute(h,y).applyMatrix4(d),i.fromBufferAttribute(h,x).applyMatrix4(d),r.copy(e).add(n).add(i).multiplyScalar(1/3),r.z>0&&r.y>.05?_++:f.push(p,y,x)}if(_>0){if(f.length===0)a.visible=!1;else{const m=c.clone();m.setIndex(f),m.computeBoundingBox(),a.geometry=m}t++}}),t}const pu=30,Sy=56,wo=new I(0,1,0),by=16757867,Ty=16720914,Ro={x:1.62,yMin:-.1,yMax:4.3,z:31};function Ey(s){s.updateMatrixWorld(!0);const t=a=>a.min.x>=-1.62&&a.max.x<=Ro.x&&a.min.y>=Ro.yMin&&a.max.y<=Ro.yMax&&a.min.z>=-31&&a.max.z<=Ro.z,e=[];s.traverse(a=>{a.isMesh&&e.push(a)});const n=new Set,i=new Ze,r=new Yt,o=new Yt;for(const a of e){a.geometry.boundingBox||a.geometry.computeBoundingBox();const l=a.geometry.boundingBox;if(a.updateWorldMatrix(!0,!1),t(i.copy(l).applyMatrix4(a.matrixWorld)))continue;let c=a.parent;for(;c&&c!==s;){if(o.copy(c.matrixWorld).invert(),r.copy(c.matrix).multiply(o).multiply(a.matrixWorld),t(i.copy(l).applyMatrix4(r))){!n.has(c)&&c.parent&&(new Yt().copy(c.parent.matrixWorld).invert().multiply(c.matrix).decompose(c.position,c.quaternion,c.scale),c.updateMatrixWorld(!0),n.add(c));break}c=c.parent}}return n.size}const Ay=/cutter|bool|(^|[_.\s-])(cut|helper|guide)([_.\s\d-]|$)/i;class wy{physics=new ty;kinematics=new Yx;audio=new Gx;steam=new Wx;renderer;scene=new sh;camera;controls;container;pmremGenerator;envRT;yard;hemiLight;sunLight;rimLight;c12;tt;cars50Root;cars50Wheels=[];cars50Rigs=[];cars50Loaded=!1;lamps={frontHead:null,rearHead:null,frontMarker:null,rearMarker:null};headlightOn=!0;taillightOn=!1;travelDir="forward";appliedLampKey="";cameraPreset="orbit";cabLeanOut=!1;assetMode="PROXY";rafId=0;lastTime=performance.now();beaconPhase=0;prevLocoPos=new I;prevLocoYaw=0;hasPrevLocoPose=!1;controlInput={throttle:0,reverser:65/80,brake:.4,drainOpen:!1};manualJogDir=0;headmarkVisible=!0;onTelemetry;telemetryTimer=0;externalStepMode=!1;lockedRenderSize=!1;lastWheelAngleRad=0;constructor(t,e){this.container=t,this.onTelemetry=e;const n=typeof window<"u"&&/[?&]promo=/.test(window.location.search);this.renderer=new SM({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:n}),this.renderer.setPixelRatio(n?1:Math.min(window.devicePixelRatio,2)),this.renderer.setSize(t.clientWidth,t.clientHeight),this.renderer.toneMapping=Mu,this.renderer.toneMappingExposure=.98,this.renderer.outputColorSpace=be,t.appendChild(this.renderer.domElement),this.pmremGenerator=new Jl(this.renderer),this.envRT=this.buildOutdoorGradientEnv(),this.scene.environment=this.envRT.texture,"environmentIntensity"in this.scene&&(this.scene.environmentIntensity=.48),this.camera=new sn(pu,t.clientWidth/Math.max(t.clientHeight,1),.08,1600),this.controls=new TM(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.07,this.controls.maxDistance=220,this.controls.minDistance=1,this.controls.maxPolarAngle=Math.PI*.48,this.hemiLight=new Tm(14280950,4537906,.85),this.scene.add(this.hemiLight),this.sunLight=new Zl(16774368,2.35),this.scene.add(this.sunLight),this.rimLight=new Zl(8956624,.65),this.rimLight.position.set(-28,16,28),this.scene.add(this.rimLight),this.scene.add(oy()),this.yard=py(),this.scene.add(this.yard.group),this.tt=ny(),this.scene.add(this.tt.root),this.c12=ey(),this.bindProxyLamps(),this.scene.add(this.c12.root),this.scene.add(this.steam.group),this.cars50Root=this.buildCars50Proxy(),this.collectCarRigs(this.cars50Root,/^ProxyCar_/),this.placeCars(this.physics.state.consistPosY),this.scene.add(this.cars50Root),this.setTimeOfDay("day"),this.placeCameraAtPreset("orbit"),this.applyLampPlan(!0),this.tryLoadExportedAssets();const i=()=>{this.audio.unlock()};window.addEventListener("pointerdown",i,{capture:!0,passive:!0}),window.addEventListener("pointerup",i,{capture:!0,passive:!0}),window.addEventListener("touchend",i,{capture:!0,passive:!0}),window.addEventListener("click",i,{capture:!0}),window.addEventListener("keydown",i,{capture:!0}),window.addEventListener("resize",this.handleResize),this.animate()}buildOutdoorGradientEnv(){const t=new sh,e=new qi(50,32,16),n=new Gn({side:Xe,uniforms:{topColor:{value:new kt(10468568)},horizonColor:{value:new kt(14014676)},groundColor:{value:new kt(5982778)}},vertexShader:`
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
      `}),i=new Ct(e,n);t.add(i);const r=this.pmremGenerator.fromScene(t,.04);return e.dispose(),n.dispose(),r}makeSpot(t,e,n){const i=new cd(16765600,0,110,Math.PI*.12,.55,1.3);i.position.copy(e);const r=new Me;return r.position.set(e.x,.3,e.z+n*45),i.target=r,t.add(i,r),{spot:i,target:r}}disposeLamps(){for(const t of Object.values(this.lamps))t?.spot&&t.spot.parent?.remove(t.spot),t?.target&&t.target.parent?.remove(t.target);this.lamps={frontHead:null,rearHead:null,frontMarker:null,rearMarker:null}}bindProxyLamps(){this.disposeLamps();const t=this.c12.root,e=this.c12.headlightLensFront;if(e){const i=e.material,{spot:r,target:o}=this.makeSpot(t,e.position.clone().add(new I(0,0,-.03)),-1);this.lamps.frontHead={mats:[i],spot:r,target:o}}const n=i=>i.length?{mats:i.map(r=>r.material),spot:null,target:null}:null;this.lamps.frontMarker=n(this.c12.taillightFront),this.lamps.rearMarker=n(this.c12.taillightRear),this.appliedLampKey=""}bindGlbLamps(t){this.disposeLamps(),t.updateMatrixWorld(!0);const e=(a,l)=>{const c=t.getObjectByName(a);if(!c)return null;const h=[],u=new Ze;if(c.traverse(f=>{const g=f;if(!g.isMesh)return;const _=Array.isArray(g.material)?g.material:[g.material];let m=!1;const p=_.map(y=>{if(y instanceof Bt&&l.test(y.name)){m=!0;const x=y.clone();return h.push(x),x}return y});m&&(g.material=Array.isArray(g.material)?p:p[0],u.union(new Ze().setFromObject(g)))}),!h.length)return null;const d=u.isEmpty()?new Ze().setFromObject(c):u;return{mats:h,box:d}},n=e("C12_Headlight_Front",/Headlight_(Lens|Bulb)_Front/i);if(n){const a=n.box.getCenter(new I),{spot:l,target:c}=this.makeSpot(t,new I(a.x,a.y,n.box.min.z-.02),-1);this.lamps.frontHead={mats:n.mats,spot:l,target:c}}const i=e("C12_Headlight_Rear",/Headlight_(Lens|Bulb)_Rear/i);if(i){const a=i.box.getCenter(new I),{spot:l,target:c}=this.makeSpot(t,new I(a.x,a.y,i.box.max.z+.02),1);this.lamps.rearHead={mats:i.mats,spot:l,target:c}}const r=e("C12_MarkerLight_Front_R",/Marker_(Bulb|Fresnel)_Front/i);r&&(this.lamps.frontMarker={mats:r.mats,spot:null,target:null});const o=e("C12_MarkerLight_Rear_L",/Marker_(Bulb|Fresnel)_Rear/i);o&&(this.lamps.rearMarker={mats:o.mats,spot:null,target:null}),this.appliedLampKey=""}setLampUnit(t,e,n){if(t){for(const i of t.mats)i.emissive.setHex(e?n==="head"?by:Ty:0),i.emissiveIntensity=e?n==="head"?3.2:1.3:0;t.spot&&(t.spot.intensity=e?120:0)}}applyLampPlan(t=!1){const e=gy(this.travelDir,this.headlightOn,this.taillightOn,{frontHeadlight:!!this.lamps.frontHead,rearHeadlight:!!this.lamps.rearHead,frontMarker:!!this.lamps.frontMarker,rearMarker:!!this.lamps.rearMarker}),n=`${e.frontHeadlight}${e.rearHeadlight}${e.frontMarker}${e.rearMarker}`;!t&&n===this.appliedLampKey||(this.appliedLampKey=n,this.setLampUnit(this.lamps.frontHead,e.frontHeadlight,"head"),this.setLampUnit(this.lamps.rearHead,e.rearHeadlight,"head"),this.setLampUnit(this.lamps.frontMarker,e.frontMarker,"marker"),this.setLampUnit(this.lamps.rearMarker,e.rearMarker,"marker"))}setLights(t,e){this.headlightOn=t,this.taillightOn=e,this.applyLampPlan(!0)}buildCars50Proxy(){const t=new Ne;t.name="Cars50_Proxy";const e=new Bt({color:5906202,roughness:.45,metalness:.2}),n=new Bt({color:15790836,roughness:.45}),i=new Bt({color:6975090,roughness:.72}),r=new Bt({color:1711135,roughness:.65,metalness:.5});for(const o of[-20,0,20]){const a=new Ne;a.name=`ProxyCar_${o}`,a.position.set(0,0,o),t.add(a);const l=new Ct(new Ft(2.85,2.7,19.5),e);l.position.set(0,2.2,0),a.add(l);const c=new Ct(new Ft(2.87,.12,19.52),n);c.position.set(0,1.62,0),a.add(c);const h=new Ct(new Ft(2.8,.36,19.5),i);h.position.set(0,3.73,0),a.add(h);for(const u of[-6.8,6.8]){const d=new Ct(new Ft(2.2,.72,2.5),r);d.position.set(0,.48,u),a.add(d)}}return t}collectCarRigs(t,e){t.updateMatrixWorld(!0);const n=[];t.traverse(i=>{e.test(i.name)&&n.push(i)}),this.cars50Rigs=n.map(i=>({node:i,baseZ:i.position.z,baseY:i.position.y,baseQuat:i.quaternion.clone()}))}placeCars(t){const e=new Tn,n=this.physics.state.carBogies,i=[...this.cars50Rigs].sort((r,o)=>o.baseZ-r.baseZ);for(let r=0;r<i.length;r++){const o=i[r],a=n[r];if(a){const l=oi(a[0].trackId,a[0].s),c=oi(a[1].trackId,a[1].s),h=.5*(l.x+c.x),u=.5*(l.z+c.z),d=Math.atan2(-(c.x-l.x),-(c.z-l.z));o.node.position.set(h,o.baseY,u),e.setFromAxisAngle(wo,d),o.node.quaternion.copy(e).multiply(o.baseQuat)}else{const l=t-o.baseZ,c=oi("track1",l);o.node.position.set(c.x,o.baseY,c.z),e.setFromAxisAngle(wo,c.yaw),o.node.quaternion.copy(e).multiply(o.baseQuat)}}}configureC12Glass(t){t.traverse(e=>{const n=e;if(!n.isMesh)return;const i=Array.isArray(n.material)?n.material:[n.material];for(const r of i){if(!(r instanceof Bt))continue;const o=r.name.toLowerCase();o.includes("cab_glass")&&!o.includes("gauge")&&(r.transparent=!0,r.opacity=.1,r.roughness=.04,r.metalness=.05,r.depthWrite=!1,r.side=Ke,r.color.setHex(14215922),r.needsUpdate=!0)}})}async tryLoadExportedAssets(){try{const n=await fetch("./specs/c12_kinematics_spec.json");n.ok&&this.kinematics.setSpec(await n.json())}catch{}const t=new vx;t.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");const e=new FM;e.setDRACOLoader(t);try{if((await fetch("./models/c12_66.glb",{method:"HEAD"})).ok){const r=(await e.loadAsync("./models/c12_66.glb")).scene;this.configureC12Glass(r),r.traverse(a=>{const l=a;if(!l.isMesh)return;const c=Array.isArray(l.material)?l.material:[l.material];for(const h of c)h instanceof Bt&&!/glass|lens|bulb/i.test(h.name)&&(h.envMapIntensity=.48)});const o=a=>r.getObjectByName(a)??null;this.disposeLamps(),this.scene.remove(this.c12.root),this.c12={...this.c12,root:r,headmark:o("C12_Headmark_Santa"),headlightLensFront:null,headlightLensRear:null,taillightFront:[],taillightRear:[],wheelsets:{leading:o("C12_Wheelset_Lead")??o("C12_Wheelset_Leading"),d1:o("C12_Wheelset_D1"),d2:o("C12_Wheelset_D2"),d3:o("C12_Wheelset_D3"),trailing:o("C12_Wheelset_Trail")??o("C12_Wheelset_Trailing")},sideRodsFront:{R:o("C12_SideRod_Front_R"),L:o("C12_SideRod_Front_L")},sideRodsRear:{R:o("C12_SideRod_Rear_R"),L:o("C12_SideRod_Rear_L")},mainRods:{R:o("C12_MainRod_R"),L:o("C12_MainRod_L")},crossheads:{R:o("C12_Crosshead_R"),L:o("C12_Crosshead_L")},valveSpindles:{R:o("C12_ValveSpindle_R"),L:o("C12_ValveSpindle_L")},eccCranks:{R:o("C12_EccentricCrank_R"),L:o("C12_EccentricCrank_L")},eccRods:{R:o("C12_EccentricRod_R"),L:o("C12_EccentricRod_L")},expLinks:{R:o("C12_ExpansionLink_R"),L:o("C12_ExpansionLink_L")},dieBlocks:{R:o("C12_DieBlock_R"),L:o("C12_DieBlock_L")},radiusRods:{R:o("C12_RadiusRod_R"),L:o("C12_RadiusRod_L")},liftingLinks:{R:o("C12_LiftingLink_R"),L:o("C12_LiftingLink_L")},combLevers:{R:o("C12_CombinationLever_R"),L:o("C12_CombinationLever_L")},unionLinks:{R:o("C12_UnionLink_R"),L:o("C12_UnionLink_L")},reversingShaft:o("C12_ReversingShaft")},this.bindGlbLamps(r),this.scene.add(this.c12.root),this.setHeadmarkVisible(this.headmarkVisible),this.applyLampPlan(!0),this.assetMode="GLB"}}catch{}try{if((await fetch("./models/motegi_turntable.glb",{method:"HEAD"})).ok){const i=(await e.loadAsync("./models/motegi_turntable.glb")).scene,r=i.getObjectByName("Motegi_Turntable_Pit_Static"),o=i.getObjectByName("Motegi_Turntable_Bridge");if(r&&o){const a=xy(i),l=yy(i);(a>0||l>0)&&console.info(`[Turntable] Removed ${a} buffer-stop pieces and ${l} turnout-#16-side pole meshes.`),this.scene.remove(this.tt.root),this.tt={root:i,pitStatic:r,bridge:o,lockBarPos:i.getObjectByName("Motegi_Turntable_LockBar_PosY")??null,lockBarNeg:i.getObjectByName("Motegi_Turntable_LockBar_NegY")??null,beaconAmberMats:[]},this.scene.add(this.tt.root)}}}catch{}try{if((await fetch("./models/moka_50series_3car.glb",{method:"HEAD"})).ok){const i=(await e.loadAsync("./models/moka_50series_3car.glb")).scene,r=Ey(i),o=[],a=new Ze;i.updateMatrixWorld(!0),i.traverse(d=>{if(/C12/i.test(d.name)||Ay.test(d.name)){o.push(d);return}const f=d;if(f.isMesh){if(f.geometry.boundingBox||f.geometry.computeBoundingBox(),f.geometry.boundingBox&&(a.copy(f.geometry.boundingBox).applyMatrix4(f.matrixWorld),(Math.abs(a.min.x)>1.56||Math.abs(a.max.x)>1.56||a.min.z<-30.5||a.max.z>30.5||a.max.y>4.4)&&/pipe|hose|bp|sanding|p8b/i.test(f.name+" "+(f.parent?.name||"")))){o.push(f);return}const g=Array.isArray(f.material)?f.material:[f.material];for(const _ of g)_ instanceof Bt&&(/window_glass_clear/i.test(_.name)?(_.transparent=!0,_.opacity=.22,_.depthWrite=!1):_.envMapIntensity=.45)}});for(const d of o)d.removeFromParent();const l=My(i);(r>0||l.length>0||o.length>0)&&console.info(`[Cars50] Repaired ${r} nested-instance transforms; removed ${o.length} stray/cutter/hose nodes; normalized ${l.length} wheel pivots.`);const c=/^(Oha50_11|Oha50_22|Ohafu50_33)_RigController$/,h=[];i.traverse(d=>{c.test(d.name)&&h.push(d)}),i.updateMatrixWorld(!0);const u=new I;for(const d of[...i.children]){if(!/^P8b_/.test(d.name)||h.length===0)continue;d.getWorldPosition(u);let f=h[0],g=1/0;for(const _ of h){const m=Math.abs(_.getWorldPosition(new I).z-u.z);m<g&&(g=m,f=_)}f.attach(d)}this.scene.remove(this.cars50Root),this.cars50Root=i,this.collectCarRigs(i,c),this.placeCars(this.physics.state.consistPosY),this.cars50Wheels=l,this.cars50Loaded=!0,this.scene.add(this.cars50Root)}}catch{}}isFullyLoaded(){return this.assetMode==="GLB"&&this.cars50Loaded}setExternalStepMode(t){this.externalStepMode=t}setExactRenderSize(t,e){this.lockedRenderSize=!0,this.renderer.setPixelRatio(1),this.renderer.setSize(t,e,!1),this.camera.aspect=t/Math.max(e,1),this.camera.updateProjectionMatrix()}getCanvas(){return this.renderer.domElement}clearSteam(){this.steam.clear()}getLastWheelAngleRad(){return this.lastWheelAngleRad}getCameraForward(){const t=new I;return this.camera.getWorldDirection(t),t}updateSteamOnly(t){const{k:e}=this.applyKinematics(this.physics.state);this.steam.update(t,this.c12.root.matrixWorld,e.wheelAngleRad,this.physics.state.velocityMs,this.controlInput.throttle,this.controlInput.drainOpen,this.physics.state.steamChestPressure)}setControlInput(t){this.controlInput={...this.controlInput,...t}}setManualJog(t){this.manualJogDir=t}setHeadmarkVisible(t){this.headmarkVisible=t,this.c12.headmark&&(this.c12.headmark.visible=t)}setTimeOfDay(t){this.yard.applyTimeOfDay(t),t==="day"?(this.scene.background=new kt(13228002),this.scene.fog=new mr(13227484,140,760),this.hemiLight.color.setHex(14412022),this.hemiLight.groundColor.setHex(4866614),this.hemiLight.intensity=.88,this.sunLight.color.setHex(16774626),this.sunLight.intensity=2.35,this.sunLight.position.set(-30,46,-40),this.rimLight.intensity=.65,this.renderer.toneMappingExposure=.98):t==="sunset"?(this.scene.background=new kt(10116930),this.scene.fog=new mr(12089164,110,620),this.hemiLight.color.setHex(16036482),this.hemiLight.groundColor.setHex(2760476),this.hemiLight.intensity=.52,this.sunLight.color.setHex(16751442),this.sunLight.intensity=1.95,this.sunLight.position.set(48,12,-32),this.rimLight.intensity=.4,this.renderer.toneMappingExposure=.92):(this.scene.background=new kt(593692),this.scene.fog=new mr(791588,70,460),this.hemiLight.color.setHex(2637414),this.hemiLight.groundColor.setHex(790034),this.hemiLight.intensity=.34,this.sunLight.color.setHex(8168148),this.sunLight.intensity=.48,this.sunLight.position.set(22,34,24),this.rimLight.intensity=.25,this.renderer.toneMappingExposure=.95)}setCabLeanOut(t){this.cabLeanOut=t,this.cameraPreset==="cab"&&this.placeCameraAtPreset("cab")}placeCameraAtPreset(t){const e=yr(this.physics.state),n=new Tn(e.quatX,e.quatY,e.quatZ,e.quatW),i=new I(e.x,e.y,e.z);if(t==="pit")this.camera.position.set(-26,15.5,21),this.controls.target.set(0,.6,0);else if(t==="orbit")this.camera.position.copy(i).add(new I(-17.5,5.8,-15.5)),this.controls.target.copy(i).add(new I(0,1.8,0));else if(t==="valve_gear"){const r=new I(6.8,1.45,-1.2).applyQuaternion(n);this.camera.position.copy(i).add(r),this.controls.target.copy(i).add(new I(.85,.95,0).applyQuaternion(n))}else{const r=this.cabLeanOut?new I(-1.56,2.74,2.65):new I(-.78,2.7,2.58),o=this.cabLeanOut?new I(-1.35,2.25,-12):new I(-.62,2.48,-16),a=i.clone().add(r.applyQuaternion(n)),l=o.applyQuaternion(n).add(i).sub(a).normalize();this.camera.position.copy(a),this.controls.target.copy(a).addScaledVector(l,.45)}this.prevLocoPos.copy(i),this.prevLocoYaw=e.yawRad,this.hasPrevLocoPose=!0}setCameraPreset(t){this.cameraPreset=t;const e=t==="cab"?Sy:pu;this.camera.fov!==e&&(this.camera.fov=e,this.camera.updateProjectionMatrix()),this.controls.minDistance=t==="cab"?.15:1,this.controls.maxDistance=t==="cab"?2.5:220,this.controls.maxPolarAngle=t==="cab"?Math.PI:Math.PI*.48,this.placeCameraAtPreset(t)}resetScenePreset(t){this.physics.resetToPreset(t),t==="mainline"?this.setControlInput({throttle:.35,reverser:65/80,brake:0}):this.setControlInput({throttle:0,reverser:65/80,brake:.4}),this.cameraPreset==="pit"&&(this.cameraPreset="orbit"),this.placeCameraAtPreset(this.cameraPreset)}applyGlbSide(t,e,n){const i=t==="R"?n.R:n.L,r=this.c12;r.sideRodsFront[t]?.position.set(e*.695,i.Cz,-i.Cy),r.sideRodsRear[t]?.position.set(e*.695,i.Cz,-i.Cy);const o=r.mainRods[t];o&&(o.position.set(e*.825,i.Cz,-i.Cy),o.rotation.x=i.mainRodAngleX),r.crossheads[t]?.position.set(e*.825,i.Wz,-i.Wy),r.valveSpindles[t]?.position.set(e*.965,i.Vz,-i.Vy);const a=r.eccCranks[t];a&&(a.position.set(e*.965,i.Cz,-i.Cy),a.rotation.x=i.eccCrankAngleX);const l=r.eccRods[t];l&&(l.position.set(e*.965,i.Ez,-i.Ey),l.rotation.x=i.eccRodAngleX);const c=r.expLinks[t];c&&(c.rotation.x=i.beta);const h=r.dieBlocks[t];h&&(h.position.set(e*.965,i.Bz,-i.By),h.rotation.x=i.dieBlockAngleX);const u=r.radiusRods[t];u&&(u.position.set(e*.965,i.Bz,-i.By),u.rotation.x=i.radiusRodAngleX);const d=r.liftingLinks[t];d&&(d.position.set(e*1.038,n.Mz,-n.My),d.rotation.x=i.liftingLinkAngleX);const f=r.combLevers[t];f&&(f.position.set(e*.965,i.Vz,-i.Vy),f.rotation.x=i.combLeverAngleX);const g=r.unionLinks[t];g&&(g.position.set(e*.965,i.Kz,-i.Ky),g.rotation.x=i.unionLinkAngleX)}applyProxySide(t,e,n){const i=t==="R"?n.R:n.L,r=this.c12;r.sideRodsFront[t]?.position.set(e*.695,i.Cz,-(i.Cy+.84)),r.sideRodsRear[t]?.position.set(e*.695,i.Cz,-(i.Cy-1.06));const o=r.mainRods[t];o&&(o.position.set(e*.825,.5*(i.Cz+i.Wz),-.5*(i.Cy+i.Wy)),o.rotation.x=i.mainRodAngleX),r.crossheads[t]?.position.set(e*.825,i.Wz,-i.Wy),r.valveSpindles[t]?.position.set(e*.965,i.Vz,-(i.Vy+.32));const a=r.eccCranks[t];a&&(a.position.set(e*.965,.5*(i.Cz+i.Ez),-.5*(i.Cy+i.Ey)),a.rotation.x=i.eccCrankAngleX);const l=r.eccRods[t];l&&(l.position.set(e*.965,.5*(i.Ez+i.Fz),-.5*(i.Ey+i.Fy)),l.rotation.x=i.eccRodAngleX);const c=r.expLinks[t];c&&(c.rotation.x=i.beta);const h=r.dieBlocks[t];h&&(h.position.set(e*.965,i.Bz,-i.By),h.rotation.x=i.dieBlockAngleX);const u=r.radiusRods[t];u&&(u.position.set(e*.965,.5*(i.Bz+i.Az),-.5*(i.By+i.Ay)),u.rotation.x=i.radiusRodAngleX);const d=r.liftingLinks[t];d&&(d.position.set(e*1.038,.5*(n.Mz+i.Hz),-.5*(n.My+i.Hy)),d.rotation.x=i.liftingLinkAngleX);const f=r.combLevers[t];f&&(f.position.set(e*.965,.5*(i.Az+i.Uz),-.5*(i.Ay+i.Uy)),f.rotation.x=i.combLeverAngleX);const g=r.unionLinks[t];g&&(g.position.set(e*.965,.5*(i.Kz+i.Uz),-.5*(i.Ky+i.Uy)),g.rotation.x=i.unionLinkAngleX)}applyKinematics(t){const e=this.kinematics.solve(t.travelDistanceM,this.controlInput.reverser,0);this.lastWheelAngleRad=e.wheelAngleRad;const n=this.c12.wheelsets;n.d1&&(n.d1.rotation.x=-e.wheelAngleRad),n.d2&&(n.d2.rotation.x=-e.wheelAngleRad),n.d3&&(n.d3.rotation.x=-e.wheelAngleRad),n.leading&&(n.leading.rotation.x=-e.leadingWheelAngleRad),n.trailing&&(n.trailing.rotation.x=-e.leadingWheelAngleRad),this.c12.reversingShaft&&(this.c12.reversingShaft.rotation.x=e.alphaRev),this.assetMode==="GLB"?(this.applyGlbSide("R",1,e),this.applyGlbSide("L",-1,e)):(this.applyProxySide("R",1,e),this.applyProxySide("L",-1,e)),this.tt.bridge.rotation.y=-(t.bridgeAngleDeg*Math.PI)/180;const i=.24*t.lockEngaged;this.tt.lockBarPos&&(this.tt.lockBarPos.position.z=-(5.92+i)),this.tt.lockBarNeg&&(this.tt.lockBarNeg.position.z=5.92+i);const r=yr(t);this.c12.root.position.set(r.x,r.y,r.z),this.c12.root.quaternion.set(r.quatX,r.quatY,r.quatZ,r.quatW),this.c12.root.updateMatrixWorld(!0),this.placeCars(t.consistPosY);const o=t.consistWheelTravelM/.43;for(const a of this.cars50Wheels)a.rotation.x=-o;return{k:e,yawRad:r.yawRad}}applyCameraFollow(t,e,n){if(!this.hasPrevLocoPose){this.prevLocoPos.copy(t),this.prevLocoYaw=e,this.hasPrevLocoPose=!0;return}const i=_y(this.cameraPreset,n);if(i.translate){const r=t.clone().sub(this.prevLocoPos);this.camera.position.add(r),this.controls.target.add(r)}if(i.rotate){let r=e-this.prevLocoYaw;if(r>Math.PI&&(r-=Math.PI*2),r<-Math.PI&&(r+=Math.PI*2),Math.abs(r)>1e-9){const o=this.camera.position.clone().sub(t).applyAxisAngle(wo,r),a=this.controls.target.clone().sub(t).applyAxisAngle(wo,r);this.camera.position.copy(t).add(o),this.controls.target.copy(t).add(a)}}this.prevLocoPos.copy(t),this.prevLocoYaw=e}stepSimulation(t,e,n=!1){const i=this.physics.step(t,this.controlInput,this.manualJogDir);if(!this.externalStepMode)for(const l of i.events)l.type==="lock_motor_start"?this.audio.startLockMotor(l.direction):l.type==="lock_motor_stop"?this.audio.stopLockMotor():l.type==="rail_joint"?this.audio.triggerRailJoint(l.intensity,l.isBridgeGap):l.type==="couple"?this.audio.triggerRailJoint(.7,!0):l.type==="uncouple"&&this.audio.triggerRailJoint(.35,!1);this.travelDir=my(this.controlInput.reverser,this.travelDir),this.applyLampPlan();const{k:r,yawRad:o}=this.applyKinematics(i),a=Math.abs(i.bridgeAngularVelDegS)>.05;e?(Math.abs(this.camera.fov-e.fov)>.001&&(this.camera.fov=e.fov,this.camera.updateProjectionMatrix()),this.camera.position.copy(e.pos),this.controls.target.copy(e.lookAt),this.camera.lookAt(e.lookAt),this.prevLocoPos.copy(this.c12.root.position),this.prevLocoYaw=o,this.hasPrevLocoPose=!0):(this.applyCameraFollow(this.c12.root.position,o,a&&i.onBridge),this.controls.update()),this.beaconPhase+=t*(a?2.2:.35);for(const l of this.tt.beaconAmberMats)l.emissiveIntensity=a?.8+2.8*(.5+.5*Math.sin(this.beaconPhase*Math.PI*2)):.15;if(this.steam.update(t,this.c12.root.matrixWorld,r.wheelAngleRad,i.velocityMs,this.controlInput.throttle,this.controlInput.drainOpen,i.steamChestPressure),!this.externalStepMode){const l=new I;this.camera.getWorldDirection(l),this.audio.updateSpatial(this.camera.position,l,this.c12.root.position,o),this.audio.updateContinuous(r.wheelAngleRad,i.velocityMs,this.controlInput.throttle,this.controlInput.drainOpen,a,i.steamChestPressure)}if(this.renderer.render(this.scene,this.camera),this.telemetryTimer+=t,(n||this.telemetryTimer>=.05)&&this.onTelemetry){this.telemetryTimer=0;const l=this.physics.gapToCars50();this.onTelemetry({speedKmh:Math.abs(i.velocityMs)*3.6,distanceM:i.locoPosY,uBridgeM:i.uBridge,onBridge:i.onBridge,crankDeg:r.wheelAngleDeg,bridgeAngleDeg:i.bridgeAngleDeg,lockEngaged:i.lockEngaged,lockActuating:i.lockActuating,lockProgress:i.lockProgress,canUnlock:i.canUnlock,canLock:i.canLock,canRotate:i.canRotate,interlockMessage:i.interlockMessage,entryBlocked:i.entryBlocked,autoTurnActive:i.autoTurnActive,coupledToCars50:i.coupledToCars50,canCoupleNow:!i.coupledToCars50&&l<=xt.COUPLE_BUTTON_MAX_GAP_M&&Math.abs(i.velocityMs)<=xt.MAX_COUPLE_SPEED_MS,turnout11:i.turnout11,turnout16:i.turnout16,activeBranch:i.activeBranch,canToggle11:this.physics.canToggleTurnout(11),canToggle16:this.physics.canToggleTurnout(16),turnoutStatus11Text:i.turnoutStatus11.statusText,turnoutStatus16Text:i.turnoutStatus16.statusText,turnoutLockMessage:i.turnoutLockMessage,travelDir:this.travelDir,assetMode:this.assetMode,cars50Loaded:this.cars50Loaded})}return i}animate=()=>{this.rafId=requestAnimationFrame(this.animate);const t=performance.now(),e=Math.min((t-this.lastTime)*.001,.05);this.lastTime=t,!this.externalStepMode&&this.stepSimulation(e)};handleResize=()=>{if(this.lockedRenderSize)return;const t=this.container.clientWidth,e=this.container.clientHeight;this.camera.aspect=t/Math.max(e,1),this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e)};dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.yard.dispose(),this.audio.dispose(),this.steam.dispose(),this.controls.dispose(),this.envRT.dispose(),this.pmremGenerator.dispose(),this.renderer.dispose()}}function Ry(s,t){s.innerHTML=`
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

    <div class="panel control-rack">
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
  `;const e=F=>s.querySelector(`#${F}`);let n=!1,i=!1,r=0;const o=()=>{if(i||(i=!0,r=performance.now()),!n){const F=e("btn-audio");F.textContent="音声: 稼働",F.classList.add("active")}};t.audio.onRunningChange(F=>{F&&o()});const a=()=>{t.audio.unlock(),o()};e("btn-audio").addEventListener("click",()=>{if(!i){n=!1,t.audio.setMuted(!1),a();return}if(performance.now()-r<450&&!n){a();return}n=!n,t.audio.setMuted(n),e("btn-audio").textContent=n?"音声: 消音":"音声: 稼働",e("btn-audio").classList.toggle("active",!n)});const l=Array.from(s.querySelectorAll("[data-tod]"));l.forEach(F=>{F.addEventListener("click",()=>{l.forEach(W=>W.classList.remove("on")),F.classList.add("on"),t.setTimeOfDay(F.dataset.tod)})});const c=e("sl-thr"),h=e("sl-rev"),u=e("sl-brk"),d=e("sl-wh"),f=e("rev-fill"),g=e("btn-rev-r50"),_=e("btn-rev-0"),m=e("btn-rev-f65"),p=F=>{const W=Math.max(0,Math.min(100,Math.round(F)));c.value=String(W),e("lbl-thr").textContent=`${W}%`,t.setControlInput({throttle:W/100})},y=F=>{const W=Math.max(0,Math.min(100,Math.round(F)));u.value=String(W),e("lbl-brk").textContent=`${W}%`,t.setControlInput({brake:W/100})},x=F=>{const W=Math.max(-80,Math.min(80,Math.round(F)));h.value=String(W),e("lbl-rev").textContent=W>0?`前進 ${W}`:W<0?`後進 ${Math.abs(W)}`:"中立 0";const st=Math.abs(W)/80*50;W>=0?(f.classList.remove("rev"),f.style.left="50%",f.style.width=`${st}%`):(f.classList.add("rev"),f.style.left=`${50-st}%`,f.style.width=`${st}%`),g.classList.toggle("on",W===-50),_.classList.toggle("on",W===0),m.classList.toggle("on",W===65),t.setControlInput({reverser:W/80})};x(65),t.setControlInput({throttle:0,reverser:65/80,brake:.4}),c.addEventListener("input",()=>{a(),p(Number(c.value))}),h.addEventListener("input",()=>x(Number(h.value))),g.addEventListener("click",()=>x(-50)),_.addEventListener("click",()=>x(0)),m.addEventListener("click",()=>x(65)),u.addEventListener("input",()=>y(Number(u.value))),e("btn-brk-rel").addEventListener("click",()=>{a(),y(0)}),e("btn-stop").addEventListener("click",()=>{p(0),y(100)});let M=!1;const L=()=>{a(),M=!M,t.setControlInput({drainOpen:M}),e("btn-drain").textContent=M?"ドレン弁: 開 (C)":"ドレン弁: 閉 (C)",e("btn-drain").classList.toggle("warn-on",M)};e("btn-drain").addEventListener("click",L),e("btn-uncouple").addEventListener("click",()=>{a(),t.physics.requestUncouple()}),e("btn-couple").addEventListener("click",()=>{a(),t.physics.requestCouple()});const b=["normal","soft","off"],A={normal:"継目音: 標準",soft:"継目音: 控えめ",off:"継目音: OFF"};e("btn-joint").addEventListener("click",()=>{const F=t.audio.getJointSoundLevel(),W=b[(b.indexOf(F)+1)%b.length];t.audio.setJointSoundLevel(W),e("btn-joint").textContent=A[W],e("btn-joint").classList.toggle("warn-on",W!=="normal")});const N=e("btn-whistle"),E=F=>{const W=Math.max(0,Math.min(100,Math.round(F)));W>0&&a(),d.value=String(W),e("lbl-wh").textContent=`${W}%`,t.audio.setWhistleOpening(W/100),N.classList.toggle("pressed",W>0)};d.addEventListener("input",()=>E(Number(d.value))),N.addEventListener("contextmenu",F=>F.preventDefault()),N.addEventListener("pointerdown",F=>{try{N.setPointerCapture(F.pointerId)}catch{}E(100)});const v=()=>{N.classList.contains("pressed")&&E(0)};N.addEventListener("pointerup",v),N.addEventListener("pointercancel",v),N.addEventListener("lostpointercapture",v),N.addEventListener("pointerleave",v),e("btn-lock").addEventListener("click",()=>{a(),t.physics.requestToggleLock()}),e("btn-auto180").addEventListener("click",()=>{a(),t.physics.requestAutoTurn180()}),e("btn-turn-stop").addEventListener("click",()=>t.physics.cancelAutoTurn()),e("btn-auto-align").addEventListener("click",()=>{a(),t.physics.requestAutoAlign()});const w=(F,W)=>{const st=e(F);st.addEventListener("contextmenu",G=>G.preventDefault()),st.addEventListener("pointerdown",G=>{try{st.setPointerCapture(G.pointerId)}catch{}a(),t.setManualJog(W)});const ft=()=>t.setManualJog(0);st.addEventListener("pointerup",ft),st.addEventListener("pointercancel",ft),st.addEventListener("lostpointercapture",ft),st.addEventListener("pointerleave",ft)};w("btn-jog-l",-1),w("btn-jog-r",1),e("btn-to11").addEventListener("click",()=>{a(),t.physics.toggleTurnout(11)}),e("btn-to16").addEventListener("click",()=>{a(),t.physics.toggleTurnout(16)});const D=e("btn-melody");D.addEventListener("click",()=>{a();const F=t.audio.toggleStandaloneMelody();D.textContent=F?"乙女の祈り 停止":"乙女の祈り 単体再生",D.classList.toggle("on",F)});let U=!0,O=!0,B=!1;const S=()=>{O=!O,t.setLights(O,B),e("btn-hl").classList.toggle("on",O)};e("btn-hm").addEventListener("click",()=>{U=!U,t.setHeadmarkVisible(U),e("btn-hm").classList.toggle("on",U)}),e("btn-hl").addEventListener("click",S),e("btn-tl").addEventListener("click",()=>{B=!B,t.setLights(O,B),e("btn-tl").classList.toggle("warn-on",B)});const j=Array.from(s.querySelectorAll("[data-cam]")),k=F=>{j.forEach(W=>W.classList.toggle("on",W.dataset.cam===F)),t.setCameraPreset(F)};j.forEach(F=>{F.addEventListener("click",()=>k(F.dataset.cam))});let K=!1;return e("btn-lean").addEventListener("click",()=>{K=!K,K&&k("cab"),t.setCabLeanOut(K),e("btn-lean").textContent=K?"窓から顔出し確認: ON":"窓から顔出し確認: OFF",e("btn-lean").classList.toggle("on",K)}),s.querySelectorAll("[data-rst]").forEach(F=>{F.addEventListener("click",()=>{const W=F.dataset.rst;t.resetScenePreset(W),x(65),W==="mainline"?(p(35),y(0)):(p(0),y(40))})}),window.addEventListener("keydown",F=>{if(!(F.target instanceof HTMLInputElement&&F.target.type!=="range")){if(F.code==="Space"&&!F.repeat){F.preventDefault(),E(100);return}F.code==="KeyW"?(a(),p(Number(c.value)+5)):F.code==="KeyS"?p(Number(c.value)-5):F.code==="KeyA"?(a(),y(Number(u.value)-10)):F.code==="KeyD"?y(Number(u.value)+10):F.code==="KeyR"?x(Number(h.value)+5):F.code==="KeyF"?x(Number(h.value)-5):F.code==="KeyC"&&!F.repeat?L():F.code==="KeyH"&&!F.repeat?S():F.code==="Digit1"?k("orbit"):F.code==="Digit2"?k("pit"):F.code==="Digit3"?k("valve_gear"):F.code==="Digit4"&&k("cab")}}),window.addEventListener("keyup",F=>{F.code==="Space"&&E(0)}),F=>{const W=F.cars50Loaded?"+50系GLB":"+50系PROXY";e("tm-mode").textContent=`モデル: ${F.assetMode==="GLB"?"実GLB":"PROXY"} ${W}`,e("tm-spd").textContent=`${F.speedKmh.toFixed(1)} km/h`,e("tm-dist").textContent=F.onBridge?`桁 ${F.uBridgeM>=0?"+":""}${F.uBridgeM.toFixed(2)} m`:`${F.distanceM.toFixed(2)} m`,e("tm-crank").textContent=`${F.crankDeg.toFixed(1)}°`,e("tm-bang").textContent=`${F.bridgeAngleDeg.toFixed(2)}°`,e("tm-msg").textContent=F.turnoutLockMessage?`${F.interlockMessage} ${F.turnoutLockMessage}`:F.interlockMessage;const st=e("tm-lock"),ft=e("tm-led"),G=e("btn-lock"),$=e("lock-prog");F.lockActuating?(st.textContent="駆動中",st.className="t-val warn",ft.className="led amber",G.disabled=!0,G.textContent=`ロック駆動中 ${(F.lockProgress*100).toFixed(0)}%`,$.style.width=`${(F.lockProgress*100).toFixed(1)}%`):F.lockEngaged>=.999?(st.textContent="施錠中",st.className="t-val ok",ft.className=F.entryBlocked?"led red":"led green",G.disabled=!F.canUnlock,G.textContent="ロック解除 (2.9秒)",$.style.width="100%"):(st.textContent="解錠中",st.className="t-val warn",ft.className="led amber",G.disabled=!F.canLock,G.textContent="ロック施錠 (2.9秒)",$.style.width="0%"),e("btn-jog-l").disabled=!F.canRotate,e("btn-jog-r").disabled=!F.canRotate,e("btn-auto180").disabled=!F.canRotate,e("btn-auto-align").disabled=!F.canRotate,e("btn-turn-stop").disabled=!F.autoTurnActive,e("btn-uncouple").disabled=!F.coupledToCars50,e("btn-couple").disabled=!F.canCoupleNow;const pt=e("btn-to11");pt.disabled=!F.canToggle11,pt.textContent=F.turnout11==="main"?"#11 下館方: 本線":"#11 下館方: 1番線",pt.classList.toggle("warn-on",F.turnout11==="main");const z=e("btn-to16");z.disabled=!F.canToggle16,z.textContent=F.turnout16==="main"?"#16 終端方: 本線":"#16 終端方: 1番線",z.classList.toggle("warn-on",F.turnout16==="main");const at=e("lbl-turnout-status");at.textContent=F.turnoutLockMessage,at.style.color=F.turnoutLockMessage.includes("引き上げ完了")?"#7ee787":"#ffd080"}}const ko=60,zo=40,mu=Math.round(ko*zo),Cy=new I(0,1,0),vi='"Yu Gothic UI", "Meiryo", "Segoe UI", sans-serif',Co='"JetBrains Mono", "Consolas", "Courier New", monospace';function mn(s){return Math.max(0,Math.min(1,s))}function Ti(s,t,e){const n=mn((e-s)/Math.max(1e-6,t-s));return n*n*(3-2*n)}function De(s,t,e){return s+(t-s)*e}function Ly(s,t,e,n=.105){const i=t.clone().sub(s),r=Math.max(.5,i.length());i.divideScalar(r);const o=new I().crossVectors(i,Cy).normalize(),l=r*Math.tan(e*Math.PI/360)*(16/9);return t.clone().addScaledVector(o,l*n*2)}function sl(s,t,e,n,i,r,o=.3){if(s<=t||s>=r)return 0;const a=Math.min(e,t+.38);return s<a?o*Ti(t,a,s):s<e?o+.03*Ti(a,e,s):s<n?De(o+.03,1,Ti(e,n,s)):s<i?1:1*(1-Ti(i,r,s))}function Py(s,t){const e=p=>s.querySelector(`#${p}`),n=e("btn-audio");n&&(n.textContent="音声: 稼働",n.classList.add("active"));const i=Math.round(mn(t.throttle)*100),r=e("sl-thr"),o=e("lbl-thr");r&&(r.value=String(i)),o&&(o.textContent=`${i}%`);const a=Math.round(mn(t.brake)*100),l=e("sl-brk"),c=e("lbl-brk");l&&(l.value=String(a)),c&&(c.textContent=`${a}%`);const h=Math.max(-80,Math.min(80,Math.round(t.reverser80))),u=e("sl-rev"),d=e("lbl-rev");u&&(u.value=String(h)),d&&(d.textContent=h>0?`前進 ${h}`:h<0?`後進 ${Math.abs(h)}`:"中立 0");const f=Math.round(mn(t.whistle)*100),g=e("sl-wh"),_=e("lbl-wh"),m=e("btn-whistle");g&&(g.value=String(f)),_&&(_.textContent=`${f}%`),m&&m.classList.toggle("pressed",f>0)}function Dy(s,t){const e=t.physics,n="rgba(17, 19, 21, 0.94)",i="#1b1f23",r="#343b42",o="#dce2e8",a="#8b96a3",l="#e69d24",c="#2fb86e",h="#d94338",u=(z,at,gt,et,Et,nt=r)=>{s.fillStyle=Et,s.fillRect(z,at,gt,et),s.strokeStyle=nt,s.lineWidth=1,s.strokeRect(z+.5,at+.5,gt-1,et-1)},d=(z,at,gt,et,Et,nt="normal")=>{s.save(),nt==="disabled"&&(s.globalAlpha=.4);const ct=nt==="green"?"#1c2e24":nt==="amber"?"#2f2414":nt==="amberSolid"?l:i,P=nt==="green"?c:nt==="amber"||nt==="amberSolid"?l:nt==="danger"?"#7d302a":r,Tt=nt==="green"?c:nt==="amber"?l:nt==="amberSolid"?"#111315":nt==="danger"?"#f08a82":o;u(z,at,gt,et,ct,P),s.fillStyle=Tt,s.font=`600 11px ${vi}`,s.textAlign="center",s.textBaseline="middle",s.fillText(Et,z+gt*.5,at+et*.5+.5),s.restore()},f=(z,at,gt,et)=>{u(z,at,gt,16,i,r);const Et=mn(et),nt=z+2+Et*(gt-14);u(nt,at+1,10,14,l,"#000000")};u(10,10,1900,46,n,r);let g=10;const _=z=>{s.strokeStyle=r,s.beginPath(),s.moveTo(z+.5,10),s.lineTo(z+.5,56),s.stroke()};s.textAlign="left",s.textBaseline="alphabetic",s.fillStyle=o,s.font=`700 13px ${vi}`,s.fillText("C12 66 ／ 茂木駅転車台",g+14,29),s.fillStyle=a,s.font=`10px ${Co}`,s.fillText(t.glbLoaded?"モデル: 実GLB +50系GLB":"モデル: PROXY",g+14,45),g+=206,_(g);const m=[{label:"速度",val:`${(Math.abs(e.velocityMs)*3.6).toFixed(1)} km/h`,w:112},{label:"位置 / 桁中央差",val:e.onBridge?`桁 ${e.uBridge>=0?"+":""}${e.uBridge.toFixed(2)} m`:`${e.locoPosY.toFixed(2)} m`,w:122},{label:"動輪角",val:`${((t.crankDeg%360+360)%360).toFixed(1)}°`,w:104},{label:"転車台角",val:`${e.bridgeAngleDeg.toFixed(2)}°`,w:108},{label:"ロック機構",val:e.lockActuating?"駆動中":e.lockEngaged>=.999?"施錠中":"解錠中",color:e.lockActuating||e.lockEngaged<.999?l:c,w:104}];for(const z of m)s.fillStyle=a,s.font=`9.5px ${vi}`,s.fillText(z.label,g+12,26),s.fillStyle=z.color||o,s.font=`600 14px ${Co}`,s.fillText(z.val,g+12,45),g+=z.w,_(g);const p=e.lockActuating||e.lockEngaged<.999?l:e.entryBlocked?h:c;s.save(),s.fillStyle=p,s.shadowColor=p,s.shadowBlur=6,s.fillRect(g+14,29,8,8),s.restore(),s.fillStyle=o,s.font=`600 11.5px ${vi}`;const y=e.turnoutLockMessage?`${e.interlockMessage}  ${e.turnoutLockMessage}`:e.interlockMessage;s.fillText(y,g+31,37);const x=94,M=[48,48,86],L=1910-x-M[0]-M[1]-M[2];_(L);let b=L;const A=["昼晴","夕景","夜間・構内灯"];for(let z=0;z<3;z++)s.fillStyle=z===0?"#1c2e24":i,s.fillRect(b+1,11,M[z]-1,44),s.fillStyle=z===0?c:a,s.font=`600 11px ${vi}`,s.textAlign="center",s.textBaseline="middle",s.fillText(A[z],b+M[z]*.5,33),b+=M[z],_(b);s.fillStyle=i,s.fillRect(b+1,11,x-2,44),s.fillStyle=c,s.font=`700 11px ${vi}`,s.textAlign="center",s.textBaseline="middle",s.fillText("音声: 稼働",b+x*.5,33);const N=1598,E=312,v=N+12,w=E-24;u(N,66,E,654,n,r);let D=78;const U=z=>{s.textAlign="left",s.textBaseline="alphabetic",s.fillStyle=l,s.font=`700 11px ${vi}`,s.fillText(z,v,D+10),D+=19},O=(z,at)=>{s.textAlign="left",s.textBaseline="alphabetic",s.fillStyle=o,s.font=`11px ${vi}`,s.fillText(z,v,D+10),s.textAlign="right",s.font=`600 11px ${Co}`,s.fillText(at,v+w,D+10),D+=14},B=()=>{D+=8,s.strokeStyle=r,s.beginPath(),s.moveTo(N+1,D+.5),s.lineTo(N+E-1,D+.5),s.stroke(),D+=10};U("【機関車運転】");const S=Math.round(t.reverser80);O("逆転機（R/F）",S>0?`前進 ${S}`:S<0?`後進 ${Math.abs(S)}`:"中立 0"),u(v,D,w,18,i,r);const j=Math.abs(S)/80*(w*.5-2);S>0?(s.fillStyle="rgba(47, 184, 110, 0.48)",s.fillRect(v+w*.5,D+2,j,14)):S<0&&(s.fillStyle="rgba(230, 157, 36, 0.48)",s.fillRect(v+w*.5-j,D+2,j,14)),s.fillStyle=a,s.fillRect(v+w*.5,D+1,1,16);const k=v+2+(S+80)/160*(w-14);u(k,D+2,10,14,l,"#000000"),D+=20,s.fillStyle=a,s.font=`9.5px ${Co}`,s.textBaseline="alphabetic",s.textAlign="left",s.fillText("後進 80",v,D+9),s.textAlign="center",s.fillText("中立 0",v+w*.5,D+9),s.textAlign="right",s.fillText("前進 80",v+w,D+9),D+=14;const K=Math.floor((w-10)/3);d(v,D,K,24,"後進 50",S<0?"green":"normal"),d(v+K+5,D,K,24,"中立 0",S===0?"green":"normal"),d(v+(K+5)*2,D,w-(K+5)*2,24,"前進 65",S>0?"green":"normal"),D+=31;const F=Math.round(mn(t.throttle)*100);O("加減弁（W/S）",`${F}%`),f(v,D,w,t.throttle),D+=23;const W=Math.round(mn(t.brake)*100);O("ブレーキ弁（A/D）",`${W}%`),f(v,D,w,t.brake),D+=20;const st=Math.floor((w-5)/2);d(v,D,st,24,"緩解（0%）"),d(v+st+5,D,w-st-5,24,"非常停止","danger"),D+=30,d(v,D,st,24,t.drainOpen?"ドレン弁: 開 (C)":"ドレン弁: 閉 (C)",t.drainOpen?"amber":"normal"),d(v+st+5,D,w-st-5,24,"継目音: 標準"),D+=29,d(v,D,st,24,"客車連結",e.canCoupleCars50?"green":"disabled"),d(v+st+5,D,w-st-5,24,"50系 解放",e.coupledToCars50?"amber":"disabled"),D+=31;const ft=Math.round(mn(t.whistle)*100);O("五室汽笛レバー開度",`${ft}%`),f(v,D,w,t.whistle),D+=20,d(v,D,w,27,"五室汽笛 吹鳴（押下 / Space）",ft>0?"amberSolid":"amber"),D+=28,B(),U("【茂木駅転車台・メロディ】");const G=e.lockActuating?`ロック駆動中 ${(e.lockProgress*100).toFixed(0)}%`:e.lockEngaged>=.999?"ロック解除 (2.9秒)":"ロック施錠 (2.9秒)";d(v,D,w,24,G,e.lockActuating?"amber":"normal"),D+=28,u(v,D,w,6,i,r);const $=e.lockActuating?e.lockProgress:e.lockEngaged>=.999?1:0;$>0&&(s.fillStyle=l,s.fillRect(v+1,D+1,Math.max(0,(w-2)*$),4)),D+=12,d(v,D,st,24,"180° 自動転回",e.autoTurnActive?"green":e.canRotate?"normal":"disabled"),d(v+st+5,D,w-st-5,24,"■ 旋回停止",e.autoTurnActive?"danger":"disabled"),D+=29,d(v,D,st,24,e.turnout11==="main"?"#11 下館方: 本線":"#11 下館方: 1番線",e.turnout11==="main"?"amber":"normal"),d(v+st+5,D,w-st-5,24,e.turnout16==="main"?"#16 終端方: 本線":"#16 終端方: 1番線",e.turnout16==="main"?"amber":"normal"),D+=29;const pt=Math.abs(e.bridgeAngularVelDegS)>.05&&e.onBridge;d(v,D,w,24,pt?"乙女の祈り 旋回連動吹鳴中":"乙女の祈り 単体再生",pt?"green":"normal"),D+=25,B(),U("【装備・視点・位置（キー 1〜4）】"),d(v,D,K,24,"ヘッドマーク","green"),d(v+K+5,D,K,24,"前照灯 (H)","green"),d(v+(K+5)*2,D,w-(K+5)*2,24,"尾灯"),D+=29,d(v,D,st,24,"1 自由外観","green"),d(v+st+5,D,w-st-5,24,"3 動輪・弁装置")}function On(s,t){const e=s.createBuffer(1,t.length,s.sampleRate);return e.getChannelData(0).set(t),e}function gu(s,t,e,n,i,r,o=.65){const a=n-s,l=i-t,c=r-e,h=a*a+l*l+c*c;if(h>=o*o)return[n,i,r];const u=Math.sqrt(Math.max(1e-6,h)),d=o/u;return[s+a*d,t+l*d,e+c*d]}function Iy(s,t){if(!new URLSearchParams(window.location.search).get("promo"))return;s.setExternalStepMode(!0);const i=[];let r=-1,o=0,a=0,l=null;const c=new I;let h=null,u=null,d=null;const f=async(L=25e3)=>{const b=performance.now();for(;performance.now()-b<L;){if(s.isFullyLoaded())return!0;await new Promise(A=>setTimeout(A,80))}return s.isFullyLoaded()},g=async()=>{const L=await f();t.style.display="none",s.setExactRenderSize(1200,630),s.setTimeOfDay("day"),s.setHeadmarkVisible(!0),s.setLights(!0,!1),s.clearSteam();const b=s.physics;b.resetToPreset("on_bridge"),b.placeOnBridge(.15,-1),b.state.bridgeAngleDeg=24,b.state.consistPosY=58,b.state.carBogies=Ss(58,"track1"),b.state.steamChestPressure=.55,s.setControlInput({throttle:.25,reverser:65/80,brake:.5,drainOpen:!0});const A={pos:new I(-7.4,1.32,13.6),lookAt:new I(-.55,1.78,-5.8),fov:31};for(let E=0;E<105;E++)b.state.steamChestPressure=.48,s.updateSteamOnly(1/30);s.stepSimulation(1/60,A,!0);const N=s.getCanvas().toDataURL("image/png");return{glbReady:L,base64:N.split(",")[1]||""}},_=async()=>{const L=await f();return s.setExactRenderSize(1920,1080),h=document.createElement("canvas"),h.width=1920,h.height=1080,u=h.getContext("2d",{alpha:!1}),{glbReady:L}},m=L=>{r=L;const b=s.physics;if(s.setTimeOfDay("day"),s.setHeadmarkVisible(!0),s.setLights(!0,!1),s.clearSteam(),L===1){b.resetToPreset("mainline"),b.state.locoPosY=205,b.state.locoFrontBogie={trackId:"main",s:205+xt.LOCO_OUTER_AXLE_HALF_M},b.state.locoRearBogie={trackId:"main",s:205-xt.LOCO_OUTER_AXLE_HALF_M},b.state.velocityMs=5.8,b.state.steamChestPressure=.72,s.setControlInput({throttle:.58,reverser:65/80,brake:0,drainOpen:!0});for(let A=0;A<150;A++)s.stepSimulation(1/60);a=s.getLastWheelAngleRad()}else if(L===2){b.resetToPreset("on_bridge"),b.placeOnBridge(0,-1),b.state.consistPosY=66,b.state.carBogies=Ss(66,"track1"),s.setControlInput({throttle:0,reverser:65/80,brake:.5,drainOpen:!1});for(let A=0;A<90;A++)s.updateSteamOnly(1/30);b.requestToggleLock(),b.state.lockProgress=.68,b.state.lockEngaged=.32,a=s.getLastWheelAngleRad()}else if(L===3){b.resetToPreset("approach"),b.state.turnout11="track1",b.state.turnout16="track1",b.state.trackDir=1,b.state.consistPosY=98,b.state.carBogies=Ss(98,"track1"),b.state.locoPosY=135.45,b.state.locoFrontBogie={trackId:"track1",s:135.45+xt.LOCO_OUTER_AXLE_HALF_M},b.state.locoRearBogie={trackId:"track1",s:135.45-xt.LOCO_OUTER_AXLE_HALF_M},b.state.velocityMs=-.82,b.state.steamChestPressure=.25,s.setControlInput({throttle:.14,reverser:-50/80,brake:0,drainOpen:!1});for(let A=0;A<45;A++)s.updateSteamOnly(1/30);a=s.getLastWheelAngleRad()}else if(L===35){b.resetToPreset("approach"),b.state.turnout11="main",b.state.turnout16="track1",b.state.trackDir=1,b.state.coupledToCars50=!0,b.state.consistEndSide=1;const A=152,N=A-(xt.CARS50_HALF_LEN_M+xt.LOCO_HALF_LEN_M);b.state.locoPosY=A,b.state.locoFrontBogie={trackId:"main",s:A+xt.LOCO_OUTER_AXLE_HALF_M},b.state.locoRearBogie={trackId:"main",s:A-xt.LOCO_OUTER_AXLE_HALF_M},b.state.consistPosY=N,b.state.carBogies=Ss(N,"main"),b.state.activeBranch="main",b.state.velocityMs=-4.2,b.state.steamChestPressure=.35,s.setControlInput({throttle:.22,reverser:-50/80,brake:0,drainOpen:!1});for(let E=0;E<45;E++)s.updateSteamOnly(1/30);a=s.getLastWheelAngleRad()}else if(L===4){b.resetToPreset("approach"),b.state.turnout11="main",b.state.turnout16="track1",b.state.trackDir=1,b.state.coupledToCars50=!0,b.state.consistEndSide=1;const A=122,N=A-(xt.CARS50_HALF_LEN_M+xt.LOCO_HALF_LEN_M);b.state.locoPosY=A,b.state.locoFrontBogie={trackId:"main",s:A+xt.LOCO_OUTER_AXLE_HALF_M},b.state.locoRearBogie={trackId:"main",s:A-xt.LOCO_OUTER_AXLE_HALF_M},b.state.consistPosY=N,b.state.carBogies=Ss(N,"main"),b.state.activeBranch="main",b.state.velocityMs=5.4,b.state.steamChestPressure=.88,s.setControlInput({throttle:.84,reverser:70/80,brake:0,drainOpen:!0});for(let v=0;v<90;v++)s.stepSimulation(1/60);const E=yr(b.state);c.set(E.x,1.75,E.z),a=s.getLastWheelAngleRad()}},p=()=>{const L=1/ko,b=o*L,A=b<9?1:b<20.5?2:b<24.5?3:b<29.5?35:4,N=A!==r;N&&m(A);const E=s.physics;let v=0,w=0,D=65,U=!1,O=0;if(A===1)v=.58,w=0,D=65,U=b<2.35,O=sl(b,.85,1.85,3.25,5.55,6.05,.3);else if(A===2)v=0,w=.5,D=65,U=!1,O=0,E.state.canRotate&&!E.state.autoTurnActive&&E.state.bridgeAngleDeg<5&&E.requestAutoTurn180();else if(A===3)D=-50,U=!1,E.state.coupledToCars50?(v=0,w=.65):(v=.12,w=0),O=sl(b,23.15,23.35,23.55,23.85,24.15,.34)*.72;else if(A===35){const gt=(b-24.5)/5;D=-50,v=gt<.72?.2:0,w=gt<.72?0:.35,U=!1,O=0}else D=70,v=.84,w=0,U=b<32.1,O=sl(b,30.85,31.75,33.15,34.85,35.4,.32);s.setControlInput({throttle:v,brake:w,reverser:D/80,drainOpen:U}),Py(t,{throttle:v,brake:w,reverser80:D,whistle:O});const B=yr(E.state),S=new I(B.x,B.y,B.z),j=new I,k=new I;let K=32;if(A===1){const gt=mn(b/9),et=Ti(0,1,gt);K=33;const Et=S.z-E.state.velocityMs*L;j.set(S.x+De(4.45,5.15,et),De(.84,1.18,et),Et+De(1.55,-2.35,et)),k.set(S.x+.65,De(1.02,1.38,et),Et+De(-.55,-1.85,et))}else if(A===2){const gt=mn((b-9)/11.5),et=Ti(0,1,gt);K=31.5,j.set(De(-6.8,-10.6,et),De(1.08,1.54,et),De(13.6,8.6,et)),k.set(De(-.2,.15,et),De(1.68,1.86,et),De(-1.2,-.4,et))}else if(A===3){const gt=mn((b-20.5)/4),et=Ti(0,1,gt);K=31,j.set(De(-4.9,-4.3,et),De(1.16,1.08,et),De(-139.2,-137,et)),k.set(0,1.54,-129.2)}else if(A===35){const gt=mn((b-24.5)/5),et=Ti(0,1,gt);K=30.5,j.set(-4.75,De(1.26,1.38,et),De(-66,-62,et)),k.set(-9,1.82,De(-108,-96,et))}else{K=31.5,j.set(-4.75,1.06,-176);const gt=S.z-E.state.velocityMs*L,et=mn((-156-gt)/42),Et=et*et*(3-2*et)*30,nt=new I(-9,De(1.78,1.95,et),gt+Et);c.lerp(nt,.22),k.copy(c)}const F=Ly(j,k,K,.105),W=s.stepSimulation(L,{pos:j,lookAt:F,fov:K},!0),st=[...W.events];N&&A===2&&st.push({type:"lock_motor_start",direction:"unlock"});const ft=yr(W),G=s.getLastWheelAngleRad();let $=Math.abs(G-a);$>Math.PI&&($=Math.abs(W.velocityMs)*L/.7);const pt=N?Math.abs(W.velocityMs)/.7:Math.min(40,$/L);a=G;const z=s.getCameraForward(),at=Math.abs(W.bridgeAngularVelDegS)>.05&&W.onBridge;return d={physics:W,crankDeg:G*180/Math.PI,glbLoaded:s.isFullyLoaded(),throttle:v,brake:w,reverser80:D,whistle:O,drainOpen:U},i.push({t:b,cutIdx:A,whistle:O,wheelAngleRad:G,omega:pt,speedMs:W.velocityMs,throttle:v,steamChestPressure:W.steamChestPressure,drainOpen:U,isRotating:at,camPos:[j.x,j.y,j.z],camFwd:[z.x,z.y,z.z],locoPos:[ft.x,ft.y,ft.z],locoYaw:ft.yawRad,events:st}),o++,{done:o>=mu,frame:o,t:b,cut:A}},y=()=>(p(),(!h||!u)&&(h=document.createElement("canvas"),h.width=1920,h.height=1080,u=h.getContext("2d",{alpha:!1})),u.drawImage(s.getCanvas(),0,0,1920,1080),d&&Dy(u,d),h.toDataURL("image/jpeg",.93).split(",")[1]||""),x=async()=>{const b=Math.round(zo*48e3),A=new OfflineAudioContext(2,b,48e3),N=A.createBiquadFilter();N.type="highpass",N.frequency.value=35,N.Q.value=.707;const E=A.createDynamicsCompressor();E.threshold.value=-6,E.knee.value=10,E.ratio.value=6,E.attack.value=.004,E.release.value=.14;const v=A.createGain();v.gain.value=.92,N.connect(E),E.connect(v),v.connect(A.destination);const w=(q,ut,ot,Ot)=>{const Dt=A.createPanner();return Dt.panningModel="equalpower",Dt.distanceModel="inverse",Dt.refDistance=Ot,Dt.maxDistance=220,Dt.rolloffFactor=.72,Dt.positionX.value=q,Dt.positionY.value=ut,Dt.positionZ.value=ot,Dt.connect(N),Dt},D=w(0,2.4,-20,10),U=w(0,3.35,-19,12),O=w(0,0,-6,14),B=[-1.955,4.445,6.925],S=wd(19960322),j=On(A,Rd(48e3,S,2.9)),k=On(A,Zo(48e3,S,!1)),K=On(A,Zo(48e3,S,!0)),F=On(A,Jo(48e3,S,!1)),W=On(A,Jo(48e3,S,!0)),st=[1,.9,.95,.87],ft=[];for(let q=0;q<8;q++)ft.push(On(A,Cd(48e3,S,.45,st[q%4],.55)));const G=[];for(let q=0;q<4;q++)G.push(On(A,Ld(48e3,S)));const $=A.createGain();$.gain.value=.95,$.connect(O);const pt=A.createGain();pt.gain.value=1,pt.connect(D);const z=A.createGain();z.gain.value=1,z.connect(D);const at=A.createBufferSource();at.buffer=On(A,Pd(48e3,S)),at.loop=!0;const gt=A.createGain();gt.gain.value=0,at.connect(gt),gt.connect(D),at.start(0);const et=A.createBufferSource();et.buffer=On(A,$o(48e3,S)),et.loop=!0;const Et=A.createGain();Et.gain.value=0,et.connect(Et),Et.connect(D),et.start(0);const nt=A.createBufferSource();nt.buffer=On(A,$o(48e3,S)),nt.loop=!0;const ct=A.createBiquadFilter();ct.type="bandpass",ct.frequency.value=125,ct.Q.value=.75;const P=A.createGain();P.gain.value=0,nt.connect(ct),ct.connect(P),P.connect(O),nt.start(0);const Tt=A.createGain();Tt.gain.value=zn.WHISTLE_PEAK,Tt.connect(U);let dt=null;const yt=A.resume.bind(A);A.resume=()=>Promise.resolve();try{const q=new yd(A,{workletUrl:"./audio/c1266-whistle-worklet.js?v=2",config:xd});await q.init(),q.connectDryTo(Tt),q.setLever(0),dt=q}catch(q){console.warn("[PromoAudio] Whistle offline init warning:",q)}finally{A.resume=yt}let lt=null,It=null,_t=null;try{const q=URL.createObjectURL(new Blob([Ad],{type:"application/javascript"}));await A.audioWorklet.addModule(q),lt=new AudioWorkletNode(A,Cc,{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]}),lt.connect(pt),It=lt.parameters.get("omega")??null,_t=lt.parameters.get("intensity")??null}catch{lt=null}const C=(q,ut,ot,Ot,Dt=0)=>{if(!(Ot>0)||ot>=zo)return null;const qt=A.createBufferSource();qt.buffer=q;const Jt=A.createGain();return Jt.gain.value=Ot,qt.connect(Jt),Jt.connect(ut),qt.start(Math.max(0,ot),Dt),qt};let T=-1,X=0,tt=0,Q=0,it=null;const Pt=new Set;let St=0,bt=!1,Xt=-1;const ht=[];let vt=-1;for(let q=0;q<i.length;q++){const ut=i[q],ot=ut.t;if(ut.isRotating!==bt?Xt<0?Xt=ot:ot-Xt>=.12&&(bt=ut.isRotating,Xt=-1,bt&&vt<0?vt=Math.round(ot*48e3):!bt&&vt>=0&&(ht.push({startSample:vt,endSample:Math.round(ot*48e3)}),vt=-1)):Xt=-1,vt>=0&&ut.cutIdx!==2&&(ht.push({startSample:vt,endSample:Math.round(ot*48e3)}),vt=-1,bt=!1),q%2===0){const[Dt,qt,Jt]=ut.camPos,[ce,Ce,En]=ut.camFwd,Be=A.listener;Be.positionX?.setValueAtTime(Dt,ot),Be.positionY?.setValueAtTime(qt,ot),Be.positionZ?.setValueAtTime(Jt,ot),Be.forwardX?.setValueAtTime(ce,ot),Be.forwardY?.setValueAtTime(Ce,ot),Be.forwardZ?.setValueAtTime(En,ot);const[on,an,In]=ut.locoPos,[_n,vn,Ri]=gu(Dt,qt,Jt,on,an+2.4,In,.55);D.positionX.setValueAtTime(_n,ot),D.positionY.setValueAtTime(vn,ot),D.positionZ.setValueAtTime(Ri,ot);const[Nn,Ci,Qi]=gu(Dt,qt,Jt,on-Math.sin(ut.locoYaw)*.9,an+3.35,In-Math.cos(ut.locoYaw)*.9,.65);U.positionX.setValueAtTime(Nn,ot),U.positionY.setValueAtTime(Ci,ot),U.positionZ.setValueAtTime(Qi,ot);const qs=Math.abs(ut.speedMs),js=ut.drainOpen&&ut.steamChestPressure>.03?zn.DRAIN_PEAK*(.35+.65*ut.steamChestPressure):0;gt.gain.setTargetAtTime(js,ot,.03);const Ks=Math.pow(Math.min(1,qs/2.2),1.1)*.09;Et.gain.setTargetAtTime(Ks,ot,.03),P.gain.setTargetAtTime(bt?.24:0,ot,.05)}const Ot=Id(ut.throttle,ut.steamChestPressure,ut.speedMs);if(lt&&It&&_t){const Dt=Math.abs(ut.speedMs)<.04?0:ut.omega;It.setTargetAtTime(Dt,ot,.025),_t.setTargetAtTime(Ot,ot,.03)}else{const Dt=Math.floor(Math.abs(ut.wheelAngleRad)/(Math.PI*.5));Dt!==Q&&(Q=Dt,Ot>.002&&C(ft[tt++%ft.length],pt,ot,Ot))}if(dt&&(Math.abs(ut.whistle-St)>.0025||St>0&&ut.whistle===0)){St=ut.whistle;const Dt=Math.max(1,Math.min(Math.floor(b/128)-2,Math.round(ot*48e3/128)));if(!Pt.has(Dt)){Pt.add(Dt);const qt=ut.whistle,Jt=Dt*128/48e3,ce=dt;A.suspend(Jt).then(()=>{ce.setLever(qt),A.resume()})}}for(const Dt of ut.events)if(Dt.type==="lock_motor_start"){const qt=ut.cutIdx===2&&Math.abs(ot-9)<.05;qt||C(k,$,ot,.36),it=C(j,$,ot+(qt?0:.025),.88,qt?1.92:0)}else if(Dt.type==="lock_motor_stop"){try{it?.stop(ot)}catch{}const qt=Dt.direction==="lock";C(qt?W:F,$,ot,qt?.52:.44),C(K,$,ot+.048,.42)}else if(Dt.type==="rail_joint"){if(T<0||ot-T>=.12){T=ot;const qt=Dd("normal",Dt.intensity)*(Dt.isBridgeGap?1:.78);C(G[X++%G.length],z,ot,qt)}}else Dt.type==="couple"&&(C(G[X++%G.length],z,ot,.095),C(W,z,ot+.012,.38))}vt>=0&&ht.push({startSample:vt,endSample:b});const zt=await A.startRendering(),Ht=new Float32Array(zt.getChannelData(0)),wt=new Float32Array(zt.getChannelData(1));if(ht.length>0){const q=Td(48e3),ut=q.introL.length,ot=q.fullL.length;for(const Ot of ht){const Dt=Ot.endSample-Ot.startSample;if(Dt<=0)continue;const qt=Math.min(Math.round(.015*48e3),Math.floor(Dt/4)),Jt=Math.min(Math.round(.055*48e3),Math.floor(Dt/4));for(let ce=0;ce<Dt;ce++){const Ce=Ot.startSample+ce;if(Ce<0||Ce>=b)continue;let En=0,Be=0;if(ce<ut)En=q.introL[ce],Be=q.introR[ce];else{const vn=(ce-ut)%ot;En=q.fullL[vn],Be=q.fullR[vn]}const on=Math.min(i.length-1,Math.floor(Ce/48e3*ko)),an=i[on].camPos,In=Math.hypot(an[0]-B[0],an[1]-B[1],an[2]-B[2]);let _n=Ed(In)*.72;ce<qt&&(_n*=ce/Math.max(1,qt)),ce>Dt-Jt&&(_n*=(Dt-ce)/Math.max(1,Jt)),Ht[Ce]+=En*_n,wt[Ce]+=Be*_n}}}for(const q of[9,20.5,24.5,29.5]){const ut=Math.round(q*48e3),ot=Math.round(.022*48e3);for(let Ot=-ot;Ot<=ot;Ot++){const Dt=ut+Ot;if(Dt>=0&&Dt<b){const qt=.25+.75*(Math.abs(Ot)/ot);Ht[Dt]*=qt,wt[Dt]*=qt}}}const te=Math.round(.02*48e3);for(let q=0;q<te;q++){const ut=q/te;Ht[q]*=ut,wt[q]*=ut}const Kt=Math.round(.65*48e3);for(let q=0;q<Kt;q++){const ut=b-1-q,ot=q/Kt;Ht[ut]*=ot,wt[ut]*=ot}let le=0,H=0;for(let q=0;q<b;q++){let ut=Ht[q],ot=wt[q];Math.abs(ut)>.88&&(ut=.94*Math.tanh(ut/.94)),Math.abs(ot)>.88&&(ot=.94*Math.tanh(ot/.94)),Ht[q]=ut,wt[q]=ot;const Ot=Math.max(Math.abs(ut),Math.abs(ot));Ot>le&&(le=Ot),H+=.5*(ut*ut+ot*ot)}const At=Math.sqrt(H/b),rt=jo(48e3,[Ht],[wt]);return l=new Uint8Array(rt),{bytes:l.byteLength,peak:le,rms:At}},M=(L,b)=>{if(!l)return"";const A=l.subarray(L,Math.min(l.length,L+b));let N="";const E=32768;for(let v=0;v<A.length;v+=E)N+=String.fromCharCode(...A.subarray(v,v+E));return btoa(N)};window.__promo={waitForGlbAssets:f,captureOgpPngBase64:g,initPvCapture:_,stepPromoFrame:p,stepAndCaptureJpegBase64:y,renderOfflineAudioWav:x,getWavChunkBase64:M,totalFrames:mu,fps:ko,durationS:zo}}const Ny=document.getElementById("canvas-root"),Fd=document.getElementById("hud-root");let Bd=null;const kd=new wy(Ny,s=>{Bd?.(s)});Bd=Ry(Fd,kd);Iy(kd,Fd);
