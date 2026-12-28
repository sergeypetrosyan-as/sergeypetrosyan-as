var Od=Object.defineProperty;var Bd=(i,t,e)=>t in i?Od(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var M=(i,t,e)=>Bd(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Hd="modulepreload",Vd=function(i,t){return new URL(i,t).href},mc={},ae=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=Promise.allSettled(e.map(h=>{if(h=Vd(h,n),h in mc)return;mc[h]=!0;const c=h.endsWith(".css"),u=c?'[rel="stylesheet"]':"";if(!!n)for(let m=a.length-1;m>=0;m--){const v=a[m];if(v.href===h&&(!c||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const f=document.createElement("link");if(f.rel=c?"stylesheet":Hd,c||(f.as="script"),f.crossOrigin="",f.href=h,l&&f.setAttribute("nonce",l),document.head.appendChild(f),c)return new Promise((m,v)=>{f.addEventListener("load",m),f.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ll="170",Gd=0,gc=1,Wd=2,du=1,fu=2,Vn=3,Mi=0,Ae=1,Ke=2,$n=0,_i=1,Ye=2,vc=3,xc=4,Xd=5,Ni=100,$d=101,qd=102,Yd=103,jd=104,Zd=200,Kd=201,Jd=202,Qd=203,Po=204,Lo=205,tf=206,ef=207,nf=208,sf=209,rf=210,af=211,of=212,lf=213,cf=214,Do=0,Io=1,Uo=2,Ts=3,No=4,ko=5,Fo=6,zo=7,pu=0,hf=1,uf=2,yi=0,mu=1,gu=2,vu=3,Dl=4,df=5,xu=6,_u=7,yu=300,As=301,Cs=302,Oo=303,Bo=304,Ta=306,Rs=1e3,Fi=1001,Ho=1002,rn=1003,ff=1004,_r=1005,Pn=1006,Oa=1007,zi=1008,Zn=1009,Mu=1010,bu=1011,or=1012,Il=1013,Hi=1014,Ln=1015,qn=1016,Ul=1017,Nl=1018,Ps=1020,Su=35902,wu=1021,Eu=1022,_n=1023,Tu=1024,Au=1025,ys=1026,Ls=1027,kl=1028,Fl=1029,Cu=1030,zl=1031,Ol=1033,sa=33776,ra=33777,aa=33778,oa=33779,Vo=35840,Go=35841,Wo=35842,Xo=35843,$o=36196,qo=37492,Yo=37496,jo=37808,Zo=37809,Ko=37810,Jo=37811,Qo=37812,tl=37813,el=37814,nl=37815,il=37816,sl=37817,rl=37818,al=37819,ol=37820,ll=37821,la=36492,cl=36494,hl=36495,Ru=36283,ul=36284,dl=36285,fl=36286,pf=3200,mf=3201,Pu=0,gf=1,pi="",qe="srgb",Ns="srgb-linear",Aa="linear",ce="srgb",qi=7680,_c=519,vf=512,xf=513,_f=514,Lu=515,yf=516,Mf=517,bf=518,Sf=519,pl=35044,vs=35048,yc="300 es",Gn=2e3,da=2001;class ks{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ba=Math.PI/180,fa=180/Math.PI;function Yn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Fe(i,t,e){return Math.max(t,Math.min(e,i))}function wf(i,t){return(i%t+t)%t}function Ha(i,t,e){return(1-e)*i+e*t}function Rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function he(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class et{constructor(t=0,e=0){et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $t{constructor(t,e,n,s,r,a,o,l,h){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){const c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=s[0],g=s[3],p=s[6],y=s[1],x=s[4],_=s[7],R=s[2],T=s[5],C=s[8];return r[0]=a*v+o*y+l*R,r[3]=a*g+o*x+l*T,r[6]=a*p+o*_+l*C,r[1]=h*v+c*y+u*R,r[4]=h*g+c*x+u*T,r[7]=h*p+c*_+u*C,r[2]=d*v+f*y+m*R,r[5]=d*g+f*x+m*T,r[8]=d*p+f*_+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,d=o*l-c*r,f=h*r-a*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=u*v,t[1]=(s*h-c*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(c*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Va.makeScale(t,e)),this}rotate(t){return this.premultiply(Va.makeRotation(-t)),this}translate(t,e){return this.premultiply(Va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Va=new $t;function Du(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ef(){const i=pa("canvas");return i.style.display="block",i}const Mc={};function tr(i){i in Mc||(Mc[i]=!0,console.warn(i))}function Tf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Af(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Cf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jt={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(i.r=jn(i.r),i.g=jn(i.g),i.b=jn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(i.r=Ms(i.r),i.g=Ms(i.g),i.b=Ms(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?Aa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const bc=[.64,.33,.3,.6,.15,.06],Sc=[.2126,.7152,.0722],wc=[.3127,.329],Ec=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[Ns]:{primaries:bc,whitePoint:wc,transfer:Aa,toXYZ:Ec,fromXYZ:Tc,luminanceCoefficients:Sc,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:bc,whitePoint:wc,transfer:ce,toXYZ:Ec,fromXYZ:Tc,luminanceCoefficients:Sc,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}});let Yi;class Rf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yi===void 0&&(Yi=pa("canvas")),Yi.width=t.width,Yi.height=t.height;const n=Yi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Yi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=pa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Pf=0;class Iu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Yn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ga(s[a].image)):r.push(Ga(s[a]))}else r=Ga(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ga(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lf=0;class Ve extends ks{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=Fi,s=Fi,r=Pn,a=zi,o=_n,l=Zn,h=Ve.DEFAULT_ANISOTROPY,c=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Yn(),this.name="",this.source=new Iu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rs:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rs:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=yu;Ve.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,s=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(h+1)/2,_=(f+1)/2,R=(p+1)/2,T=(c+d)/4,C=(u+v)/4,I=(m+g)/4;return x>_&&x>R?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=C/n):_>R?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=I/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=C/r,s=I/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-c)*(d-c));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-v)/y,this.z=(d-c)/y,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Df extends ks{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ve(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Iu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mn extends Df{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Uu extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class If extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(u!==v||l!==d||h!==f||c!==m){let g=1-o;const p=l*d+h*f+c*m+u*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const R=Math.sqrt(x),T=Math.atan2(R,p*y);g=Math.sin(g*T)/R,o=Math.sin(o*T)/R}const _=o*y;if(l=l*g+d*_,h=h*g+f*_,c=c*g+m*_,u=u*g+v*_,g===1-o){const R=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=R,h*=R,c*=R,u*=R}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+c*u+l*f-h*d,t[e+1]=l*m+c*d+h*u-o*f,t[e+2]=h*m+c*f+o*d-l*u,t[e+3]=c*m-o*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*c*u+h*f*m,this._y=h*f*u-d*c*m,this._z=h*c*m+d*f*u,this._w=h*c*u-d*f*m;break;case"YXZ":this._x=d*c*u+h*f*m,this._y=h*f*u-d*c*m,this._z=h*c*m-d*f*u,this._w=h*c*u+d*f*m;break;case"ZXY":this._x=d*c*u-h*f*m,this._y=h*f*u+d*c*m,this._z=h*c*m+d*f*u,this._w=h*c*u-d*f*m;break;case"ZYX":this._x=d*c*u-h*f*m,this._y=h*f*u+d*c*m,this._z=h*c*m-d*f*u,this._w=h*c*u+d*f*m;break;case"YZX":this._x=d*c*u+h*f*m,this._y=h*f*u+d*c*m,this._z=h*c*m-d*f*u,this._w=h*c*u-d*f*m;break;case"XZY":this._x=d*c*u-h*f*m,this._y=h*f*u-d*c*m,this._z=h*c*m+d*f*u,this._w=h*c*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ac.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ac.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*h+a*u-o*c,this.y=n+l*c+o*h-r*u,this.z=s+l*u+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wa.copy(this).projectOnVector(t),this.sub(Wa)}reflect(t){return this.sub(Wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wa=new D,Ac=new Fs;class Gi{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gn):gn.fromBufferAttribute(r,a),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)),yr.applyMatrix4(t.matrixWorld),this.union(yr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gs),Mr.subVectors(this.max,Gs),ji.subVectors(t.a,Gs),Zi.subVectors(t.b,Gs),Ki.subVectors(t.c,Gs),ei.subVectors(Zi,ji),ni.subVectors(Ki,Zi),wi.subVectors(ji,Ki);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-wi.z,wi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,wi.z,0,-wi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-wi.y,wi.x,0];return!Xa(e,ji,Zi,Ki,Mr)||(e=[1,0,0,0,1,0,0,0,1],!Xa(e,ji,Zi,Ki,Mr))?!1:(br.crossVectors(ei,ni),e=[br.x,br.y,br.z],Xa(e,ji,Zi,Ki,Mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Fn=[new D,new D,new D,new D,new D,new D,new D,new D],gn=new D,yr=new Gi,ji=new D,Zi=new D,Ki=new D,ei=new D,ni=new D,wi=new D,Gs=new D,Mr=new D,br=new D,Ei=new D;function Xa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ei.fromArray(i,r);const o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=t.dot(Ei),h=e.dot(Ei),c=n.dot(Ei);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const Uf=new Gi,Ws=new D,$a=new D;class Wi{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Uf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);const e=Ws.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add($a)),this.expandByPoint(Ws.copy(t.center).sub($a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zn=new D,qa=new D,Sr=new D,ii=new D,Ya=new D,wr=new D,ja=new D;class Nu{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qa.copy(t).add(e).multiplyScalar(.5),Sr.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(qa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Sr),o=ii.dot(this.direction),l=-ii.dot(Sr),h=ii.lengthSq(),c=Math.abs(1-a*a);let u,d,f,m;if(c>0)if(u=a*l-o,d=a*o-l,m=r*c,u>=0)if(d>=-m)if(d<=m){const v=1/c;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qa).addScaledVector(Sr,d),f}intersectSphere(t,e){zn.subVectors(t.center,this.origin);const n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){Ya.subVectors(e,t),wr.subVectors(n,t),ja.crossVectors(Ya,wr);let a=this.direction.dot(ja),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ii.subVectors(this.origin,t);const l=o*this.direction.dot(wr.crossVectors(ii,wr));if(l<0)return null;const h=o*this.direction.dot(Ya.cross(ii));if(h<0||l+h>a)return null;const c=-o*ii.dot(ja);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,n,s,r,a,o,l,h,c,u,d,f,m,v,g){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,u,d,f,m,v,g)}set(t,e,n,s,r,a,o,l,h,c,u,d,f,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ji.setFromMatrixColumn(t,0).length(),r=1/Ji.setFromMatrixColumn(t,1).length(),a=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*c,f=a*u,m=o*c,v=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+m*h,e[5]=d-v*h,e[9]=-o*l,e[2]=v-d*h,e[6]=m+f*h,e[10]=a*l}else if(t.order==="YXZ"){const d=l*c,f=l*u,m=h*c,v=h*u;e[0]=d+v*o,e[4]=m*o-f,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=f*o-m,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*c,f=l*u,m=h*c,v=h*u;e[0]=d-v*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*c,e[9]=v-d*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*c,f=a*u,m=o*c,v=o*u;e[0]=l*c,e[4]=m*h-f,e[8]=d*h+v,e[1]=l*u,e[5]=v*h+d,e[9]=f*h-m,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*h,m=o*l,v=o*h;e[0]=l*c,e[4]=v-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*u+m,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,f=a*h,m=o*l,v=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+v,e[5]=a*c,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*c,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nf,t,kf)}lookAt(t,e,n){const s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),si.crossVectors(n,en),si.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),si.crossVectors(n,en)),si.normalize(),Er.crossVectors(en,si),s[0]=si.x,s[4]=Er.x,s[8]=en.x,s[1]=si.y,s[5]=Er.y,s[9]=en.y,s[2]=si.z,s[6]=Er.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],x=n[7],_=n[11],R=n[15],T=s[0],C=s[4],I=s[8],w=s[12],b=s[1],L=s[5],O=s[9],z=s[13],V=s[2],j=s[6],G=s[10],it=s[14],W=s[3],ut=s[7],yt=s[11],Tt=s[15];return r[0]=a*T+o*b+l*V+h*W,r[4]=a*C+o*L+l*j+h*ut,r[8]=a*I+o*O+l*G+h*yt,r[12]=a*w+o*z+l*it+h*Tt,r[1]=c*T+u*b+d*V+f*W,r[5]=c*C+u*L+d*j+f*ut,r[9]=c*I+u*O+d*G+f*yt,r[13]=c*w+u*z+d*it+f*Tt,r[2]=m*T+v*b+g*V+p*W,r[6]=m*C+v*L+g*j+p*ut,r[10]=m*I+v*O+g*G+p*yt,r[14]=m*w+v*z+g*it+p*Tt,r[3]=y*T+x*b+_*V+R*W,r[7]=y*C+x*L+_*j+R*ut,r[11]=y*I+x*O+_*G+R*yt,r[15]=y*w+x*z+_*it+R*Tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*h*u-r*o*d+n*h*d+s*o*f-n*l*f)+v*(+e*l*f-e*h*d+r*a*d-s*a*f+s*h*c-r*l*c)+g*(+e*h*u-e*o*f-r*a*u+n*a*f+r*o*c-n*h*c)+p*(-s*o*c-e*l*u+e*o*d+s*a*u-n*a*d+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=u*g*h-v*d*h+v*l*f-o*g*f-u*l*p+o*d*p,x=m*d*h-c*g*h-m*l*f+a*g*f+c*l*p-a*d*p,_=c*v*h-m*u*h+m*o*f-a*v*f-c*o*p+a*u*p,R=m*u*l-c*v*l-m*o*d+a*v*d+c*o*g-a*u*g,T=e*y+n*x+s*_+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=y*C,t[1]=(v*d*r-u*g*r-v*s*f+n*g*f+u*s*p-n*d*p)*C,t[2]=(o*g*r-v*l*r+v*s*h-n*g*h-o*s*p+n*l*p)*C,t[3]=(u*l*r-o*d*r-u*s*h+n*d*h+o*s*f-n*l*f)*C,t[4]=x*C,t[5]=(c*g*r-m*d*r+m*s*f-e*g*f-c*s*p+e*d*p)*C,t[6]=(m*l*r-a*g*r-m*s*h+e*g*h+a*s*p-e*l*p)*C,t[7]=(a*d*r-c*l*r+c*s*h-e*d*h-a*s*f+e*l*f)*C,t[8]=_*C,t[9]=(m*u*r-c*v*r-m*n*f+e*v*f+c*n*p-e*u*p)*C,t[10]=(a*v*r-m*o*r+m*n*h-e*v*h-a*n*p+e*o*p)*C,t[11]=(c*o*r-a*u*r-c*n*h+e*u*h+a*n*f-e*o*f)*C,t[12]=R*C,t[13]=(c*v*s-m*u*s+m*n*d-e*v*d-c*n*g+e*u*g)*C,t[14]=(m*o*s-a*v*s-m*n*l+e*v*l+a*n*g-e*o*g)*C,t[15]=(a*u*s-c*o*s+c*n*l-e*u*l-a*n*d+e*o*d)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,u=o+o,d=r*h,f=r*c,m=r*u,v=a*c,g=a*u,p=o*u,y=l*h,x=l*c,_=l*u,R=n.x,T=n.y,C=n.z;return s[0]=(1-(v+p))*R,s[1]=(f+_)*R,s[2]=(m-x)*R,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(d+p))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(m+x)*C,s[9]=(g-y)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ji.set(s[0],s[1],s[2]).length();const a=Ji.set(s[4],s[5],s[6]).length(),o=Ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vn.copy(this);const h=1/r,c=1/a,u=1/o;return vn.elements[0]*=h,vn.elements[1]*=h,vn.elements[2]*=h,vn.elements[4]*=c,vn.elements[5]*=c,vn.elements[6]*=c,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,e.setFromRotationMatrix(vn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Gn){const l=this.elements,h=2*r/(e-t),c=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,m;if(o===Gn)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===da)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Gn){const l=this.elements,h=1/(e-t),c=1/(n-s),u=1/(a-r),d=(e+t)*h,f=(n+s)*c;let m,v;if(o===Gn)m=(a+r)*u,v=-2*u;else if(o===da)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ji=new D,vn=new oe,Nf=new D(0,0,0),kf=new D(1,1,1),si=new D,Er=new D,en=new D,Cc=new oe,Rc=new Fs;class In{constructor(t=0,e=0,n=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rc.setFromEuler(this),this.setFromQuaternion(Rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class ku{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ff=0;const Pc=new D,Qi=new Fs,On=new oe,Tr=new D,Xs=new D,zf=new D,Of=new Fs,Lc=new D(1,0,0),Dc=new D(0,1,0),Ic=new D(0,0,1),Uc={type:"added"},Bf={type:"removed"},ts={type:"childadded",child:null},Za={type:"childremoved",child:null};class Me extends ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new D,e=new In,n=new Fs,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new $t}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ku,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(Lc,t)}rotateY(t){return this.rotateOnAxis(Dc,t)}rotateZ(t){return this.rotateOnAxis(Ic,t)}translateOnAxis(t,e){return Pc.copy(t).applyQuaternion(this.quaternion),this.position.add(Pc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lc,t)}translateY(t){return this.translateOnAxis(Dc,t)}translateZ(t){return this.translateOnAxis(Ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tr.copy(t):Tr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Xs,Tr,this.up):On.lookAt(Tr,Xs,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(On),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uc),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bf),Za.child=t,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uc),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,zf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Me.DEFAULT_UP=new D(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new D,Bn=new D,Ka=new D,Hn=new D,es=new D,ns=new D,Nc=new D,Ja=new D,Qa=new D,to=new D,eo=new ue,no=new ue,io=new ue;class un{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xn.subVectors(s,e),Bn.subVectors(n,e),Ka.subVectors(t,e);const a=xn.dot(xn),o=xn.dot(Bn),l=xn.dot(Ka),h=Bn.dot(Bn),c=Bn.dot(Ka),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(h*l-o*c)*d,m=(a*c-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return eo.setScalar(0),no.setScalar(0),io.setScalar(0),eo.fromBufferAttribute(t,e),no.fromBufferAttribute(t,n),io.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(eo,r.x),a.addScaledVector(no,r.y),a.addScaledVector(io,r.z),a}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),Bn.subVectors(t,e),xn.cross(Bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),xn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;es.subVectors(s,n),ns.subVectors(r,n),Ja.subVectors(t,n);const l=es.dot(Ja),h=ns.dot(Ja);if(l<=0&&h<=0)return e.copy(n);Qa.subVectors(t,s);const c=es.dot(Qa),u=ns.dot(Qa);if(c>=0&&u<=c)return e.copy(s);const d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(es,a);to.subVectors(t,r);const f=es.dot(to),m=ns.dot(to);if(m>=0&&f<=m)return e.copy(r);const v=f*h-l*m;if(v<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(n).addScaledVector(ns,o);const g=c*m-f*u;if(g<=0&&u-c>=0&&f-m>=0)return Nc.subVectors(r,s),o=(u-c)/(u-c+(f-m)),e.copy(s).addScaledVector(Nc,o);const p=1/(g+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(es,a).addScaledVector(ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function so(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=wf(t,1),e=Fe(e,0,1),n=Fe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=so(a,r,t+1/3),this.g=so(a,r,t),this.b=so(a,r,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){const n=Fu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return Jt.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Fe(Ne.r*255,0,255))*65536+Math.round(Fe(Ne.g*255,0,255))*256+Math.round(Fe(Ne.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Ne.copy(this),e);const n=Ne.r,s=Ne.g,r=Ne.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=qe){Jt.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,s=Ne.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Ar);const n=Ha(ri.h,Ar.h,e),s=Ha(ri.s,Ar.s,e),r=Ha(ri.l,Ar.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new vt;vt.NAMES=Fu;let Hf=0;class Xi extends ks{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Yn(),this.name="",this.blending=_i,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Po,this.blendDst=Lo,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_i&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Po&&(n.blendSrc=this.blendSrc),this.blendDst!==Lo&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_c&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Te extends Xi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new D,Cr=new et;class De{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pl,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cr.fromBufferAttribute(this,e),Cr.applyMatrix3(t),this.setXY(e,Cr.x,Cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pl&&(t.usage=this.usage),t}}class zu extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ou extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Vf=0;const on=new oe,ro=new Me,is=new D,nn=new Gi,$s=new Gi,Pe=new D;class we extends ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Du(t)?Ou:zu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return ro.lookAt(t),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];$s.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(nn.min,$s.min),nn.expandByPoint(Pe),Pe.addVectors(nn.max,$s.max),nn.expandByPoint(Pe)):(nn.expandByPoint($s.min),nn.expandByPoint($s.max))}nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Pe.fromBufferAttribute(o,h),l&&(is.fromBufferAttribute(t,h),Pe.add(is)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new D,l[I]=new D;const h=new D,c=new D,u=new D,d=new et,f=new et,m=new et,v=new D,g=new D;function p(I,w,b){h.fromBufferAttribute(n,I),c.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,b),c.sub(h),u.sub(h),f.sub(d),m.sub(d);const L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(v.copy(c).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(L),g.copy(u).multiplyScalar(f.x).addScaledVector(c,-m.x).multiplyScalar(L),o[I].add(v),o[w].add(v),o[b].add(v),l[I].add(g),l[w].add(g),l[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,w=y.length;I<w;++I){const b=y[I],L=b.start,O=b.count;for(let z=L,V=L+O;z<V;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const x=new D,_=new D,R=new D,T=new D;function C(I){R.fromBufferAttribute(s,I),T.copy(R);const w=o[I];x.copy(w),x.sub(R.multiplyScalar(R.dot(w))).normalize(),_.crossVectors(T,w);const L=_.dot(l[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,L)}for(let I=0,w=y.length;I<w;++I){const b=y[I],L=b.start,O=b.count;for(let z=L,V=L+O;z<V;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,h=new D,c=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,g),o.add(c),l.add(c),h.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c);let f=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*c;for(let p=0;p<c;p++)d[m++]=h[f++]}return new De(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],h=t(l,n);e.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){const d=h[c],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){const f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(e))}const r=t.morphAttributes;for(const h in r){const c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,c=a.length;h<c;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kc=new oe,Ti=new Nu,Rr=new Wi,Fc=new D,Pr=new D,Lr=new D,Dr=new D,ao=new D,Ir=new D,zc=new D,Ur=new D;class Nt extends Me{constructor(t=new we,e=new Te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ir.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=o[l],u=r[l];c!==0&&(ao.fromBufferAttribute(u,t),a?Ir.addScaledVector(ao,c):Ir.addScaledVector(ao.sub(e),c))}e.add(Ir)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(Rr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Rr,Fc)===null||Ti.origin.distanceToSquared(Fc)>(t.far-t.near)**2))&&(kc.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(kc),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,R=x;_<R;_+=3){const T=o.getX(_),C=o.getX(_+1),I=o.getX(_+2);s=Nr(this,p,t,n,h,c,u,T,C,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const y=o.getX(g),x=o.getX(g+1),_=o.getX(g+2);s=Nr(this,a,t,n,h,c,u,y,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,R=x;_<R;_+=3){const T=_,C=_+1,I=_+2;s=Nr(this,p,t,n,h,c,u,T,C,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const y=g,x=g+1,_=g+2;s=Nr(this,a,t,n,h,c,u,y,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Gf(i,t,e,n,s,r,a,o){let l;if(t.side===Ae?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Mi,o),l===null)return null;Ur.copy(o),Ur.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(Ur);return h<e.near||h>e.far?null:{distance:h,point:Ur.clone(),object:i}}function Nr(i,t,e,n,s,r,a,o,l,h){i.getVertexPosition(o,Pr),i.getVertexPosition(l,Lr),i.getVertexPosition(h,Dr);const c=Gf(i,t,e,n,Pr,Lr,Dr,zc);if(c){const u=new D;un.getBarycoord(zc,Pr,Lr,Dr,u),s&&(c.uv=un.getInterpolatedAttribute(s,o,l,h,u,new et)),r&&(c.uv1=un.getInterpolatedAttribute(r,o,l,h,u,new et)),a&&(c.normal=un.getInterpolatedAttribute(a,o,l,h,u,new D),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const d={a:o,b:l,c:h,normal:new D,materialIndex:0};un.getNormal(Pr,Lr,Dr,d.normal),c.face=d,c.barycoord=u}return c}class Be extends we{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],c=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(u,2));function m(v,g,p,y,x,_,R,T,C,I,w){const b=_/C,L=R/I,O=_/2,z=R/2,V=T/2,j=C+1,G=I+1;let it=0,W=0;const ut=new D;for(let yt=0;yt<G;yt++){const Tt=yt*L-z;for(let Gt=0;Gt<j;Gt++){const ie=Gt*b-O;ut[v]=ie*y,ut[g]=Tt*x,ut[p]=V,h.push(ut.x,ut.y,ut.z),ut[v]=0,ut[g]=0,ut[p]=T>0?1:-1,c.push(ut.x,ut.y,ut.z),u.push(Gt/C),u.push(1-yt/I),it+=1}}for(let yt=0;yt<I;yt++)for(let Tt=0;Tt<C;Tt++){const Gt=d+Tt+j*yt,ie=d+Tt+j*(yt+1),Z=d+(Tt+1)+j*(yt+1),ot=d+(Tt+1)+j*yt;l.push(Gt,ie,ot),l.push(ie,Z,ot),W+=6}o.addGroup(f,W,w),f+=W,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ds(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Xe(i){const t={};for(let e=0;e<i.length;e++){const n=Ds(i[e]);for(const s in n)t[s]=n[s]}return t}function Wf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const lr={clone:Ds,merge:Xe};var Xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ye extends Xi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=Wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Hu extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new D,Oc=new et,Bc=new et;class ze extends Hu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Oc,Bc),e.subVectors(Bc,Oc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ss=-90,rs=1;class qf extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ze(ss,rs,t,e);s.layers=this.layers,this.add(s);const r=new ze(ss,rs,t,e);r.layers=this.layers,this.add(r);const a=new ze(ss,rs,t,e);a.layers=this.layers,this.add(a);const o=new ze(ss,rs,t,e);o.layers=this.layers,this.add(o);const l=new ze(ss,rs,t,e);l.layers=this.layers,this.add(l);const h=new ze(ss,rs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const h of e)this.remove(h);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Vu extends Ve{constructor(t,e,n,s,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:As,super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Yf extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ae,blending:$n});r.uniforms.tEquirect.value=e;const a=new Nt(s,r),o=e.minFilter;return e.minFilter===zi&&(e.minFilter=Pn),new qf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const oo=new D,jf=new D,Zf=new $t;class Pi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=oo.subVectors(n,e).cross(jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(oo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Zf.getNormalMatrix(t),s=this.coplanarPoint(oo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ai=new Wi,kr=new D;class Bl{constructor(t=new Pi,e=new Pi,n=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],f=s[8],m=s[9],v=s[10],g=s[11],p=s[12],y=s[13],x=s[14],_=s[15];if(n[0].setComponents(l-r,d-h,g-f,_-p).normalize(),n[1].setComponents(l+r,d+h,g+f,_+p).normalize(),n[2].setComponents(l+a,d+c,g+m,_+y).normalize(),n[3].setComponents(l-a,d-c,g-m,_-y).normalize(),n[4].setComponents(l-o,d-u,g-v,_-x).normalize(),e===Gn)n[5].setComponents(l+o,d+u,g+v,_+x).normalize();else if(e===da)n[5].setComponents(o,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(kr.x=s.normal.x>0?t.max.x:t.min.x,kr.y=s.normal.y>0?t.max.y:t.min.y,kr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Kf(i){const t=new WeakMap;function e(o,l){const h=o.array,c=o.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,h){const c=l.array,u=l.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,c);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const v=u[f];i.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}class yn extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,u=t/o,d=e/l,f=[],m=[],v=[],g=[];for(let p=0;p<c;p++){const y=p*d-a;for(let x=0;x<h;x++){const _=x*u-r;m.push(_,-y,0),v.push(0,0,1),g.push(x/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const x=y+h*p,_=y+h*(p+1),R=y+1+h*(p+1),T=y+1+h*p;f.push(x,_,T),f.push(_,R,T)}this.setIndex(f),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qf=`#ifdef USE_ALPHAHASH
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
#endif`,tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sp=`#ifdef USE_AOMAP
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
#endif`,rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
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
#endif`,op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,up=`#ifdef USE_IRIDESCENCE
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
#endif`,dp=`#ifdef USE_BUMPMAP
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mp=`#define PI 3.141592653589793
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
} // validated`,bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sp=`vec3 transformedNormal = objectNormal;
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
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gp=`uniform bool receiveShadow;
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
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jp=`PhysicalMaterial material;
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
#endif`,Zp=`struct PhysicalMaterial {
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
}`,Kp=`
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,em=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,om=`#if defined( USE_POINTS_UV )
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
#endif`,lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`#ifdef USE_MORPHTARGETS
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
#endif`,pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ym=`#ifdef USE_NORMALMAP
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
#endif`,Mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,km=`float getShadowMask() {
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
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,Hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jm=`uniform sampler2D t2D;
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`#include <common>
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
}`,s0=`#if DEPTH_PACKING == 3200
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
}`,r0=`#define DISTANCE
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
}`,a0=`#define DISTANCE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`uniform float scale;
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
}`,h0=`uniform vec3 diffuse;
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
}`,u0=`#include <common>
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
}`,d0=`uniform vec3 diffuse;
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
}`,f0=`#define LAMBERT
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
}`,p0=`#define LAMBERT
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
}`,m0=`#define MATCAP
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
}`,g0=`#define MATCAP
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
}`,v0=`#define NORMAL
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
}`,x0=`#define NORMAL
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
}`,_0=`#define PHONG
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
}`,y0=`#define PHONG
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
}`,M0=`#define STANDARD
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
}`,b0=`#define STANDARD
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
}`,S0=`#define TOON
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
}`,w0=`#define TOON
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
}`,E0=`uniform float size;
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
}`,T0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,C0=`uniform vec3 color;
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
}`,R0=`uniform float rotation;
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
}`,P0=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Jf,alphahash_pars_fragment:Qf,alphamap_fragment:tp,alphamap_pars_fragment:ep,alphatest_fragment:np,alphatest_pars_fragment:ip,aomap_fragment:sp,aomap_pars_fragment:rp,batching_pars_vertex:ap,batching_vertex:op,begin_vertex:lp,beginnormal_vertex:cp,bsdfs:hp,iridescence_fragment:up,bumpmap_pars_fragment:dp,clipping_planes_fragment:fp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:gp,color_fragment:vp,color_pars_fragment:xp,color_pars_vertex:_p,color_vertex:yp,common:Mp,cube_uv_reflection_fragment:bp,defaultnormal_vertex:Sp,displacementmap_pars_vertex:wp,displacementmap_vertex:Ep,emissivemap_fragment:Tp,emissivemap_pars_fragment:Ap,colorspace_fragment:Cp,colorspace_pars_fragment:Rp,envmap_fragment:Pp,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Dp,envmap_pars_vertex:Ip,envmap_physical_pars_fragment:Wp,envmap_vertex:Up,fog_vertex:Np,fog_pars_vertex:kp,fog_fragment:Fp,fog_pars_fragment:zp,gradientmap_pars_fragment:Op,lightmap_pars_fragment:Bp,lights_lambert_fragment:Hp,lights_lambert_pars_fragment:Vp,lights_pars_begin:Gp,lights_toon_fragment:Xp,lights_toon_pars_fragment:$p,lights_phong_fragment:qp,lights_phong_pars_fragment:Yp,lights_physical_fragment:jp,lights_physical_pars_fragment:Zp,lights_fragment_begin:Kp,lights_fragment_maps:Jp,lights_fragment_end:Qp,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:im,map_fragment:sm,map_pars_fragment:rm,map_particle_fragment:am,map_particle_pars_fragment:om,metalnessmap_fragment:lm,metalnessmap_pars_fragment:cm,morphinstance_vertex:hm,morphcolor_vertex:um,morphnormal_vertex:dm,morphtarget_pars_vertex:fm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:gm,normal_pars_fragment:vm,normal_pars_vertex:xm,normal_vertex:_m,normalmap_pars_fragment:ym,clearcoat_normal_fragment_begin:Mm,clearcoat_normal_fragment_maps:bm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:wm,opaque_fragment:Em,packing:Tm,premultiplied_alpha_fragment:Am,project_vertex:Cm,dithering_fragment:Rm,dithering_pars_fragment:Pm,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Dm,shadowmap_pars_fragment:Im,shadowmap_pars_vertex:Um,shadowmap_vertex:Nm,shadowmask_pars_fragment:km,skinbase_vertex:Fm,skinning_pars_vertex:zm,skinning_vertex:Om,skinnormal_vertex:Bm,specularmap_fragment:Hm,specularmap_pars_fragment:Vm,tonemapping_fragment:Gm,tonemapping_pars_fragment:Wm,transmission_fragment:Xm,transmission_pars_fragment:$m,uv_pars_fragment:qm,uv_pars_vertex:Ym,uv_vertex:jm,worldpos_vertex:Zm,background_vert:Km,background_frag:Jm,backgroundCube_vert:Qm,backgroundCube_frag:t0,cube_vert:e0,cube_frag:n0,depth_vert:i0,depth_frag:s0,distanceRGBA_vert:r0,distanceRGBA_frag:a0,equirect_vert:o0,equirect_frag:l0,linedashed_vert:c0,linedashed_frag:h0,meshbasic_vert:u0,meshbasic_frag:d0,meshlambert_vert:f0,meshlambert_frag:p0,meshmatcap_vert:m0,meshmatcap_frag:g0,meshnormal_vert:v0,meshnormal_frag:x0,meshphong_vert:_0,meshphong_frag:y0,meshphysical_vert:M0,meshphysical_frag:b0,meshtoon_vert:S0,meshtoon_frag:w0,points_vert:E0,points_frag:T0,shadow_vert:A0,shadow_frag:C0,sprite_vert:R0,sprite_frag:P0},dt={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Cn={basic:{uniforms:Xe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Xe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new vt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Xe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Xe([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Xe([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new vt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Xe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Xe([dt.points,dt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Xe([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Xe([dt.common,dt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Xe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Xe([dt.sprite,dt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Xe([dt.common,dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Xe([dt.lights,dt.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Cn.physical={uniforms:Xe([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Fr={r:0,b:0,g:0},Ci=new In,L0=new oe;function D0(i,t,e,n,s,r,a){const o=new vt(0);let l=r===!0?0:1,h,c,u=null,d=0,f=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const _=m(y);_===null?p(o,l):_&&_.isColor&&(p(_,1),x=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,x){const _=m(x);_&&(_.isCubeTexture||_.mapping===Ta)?(c===void 0&&(c=new Nt(new Be(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:Ds(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Ae,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Ci.copy(x.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(L0.makeRotationFromEuler(Ci)),c.material.toneMapped=Jt.getTransfer(_.colorSpace)!==ce,(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Nt(new yn(2,2),new ye({name:"BackgroundMaterial",uniforms:Ds(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=Jt.getTransfer(_.colorSpace)!==ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function p(y,x){y.getRGB(Fr,Bu(i)),n.buffers.color.setClear(Fr.r,Fr.g,Fr.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:g}}function I0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(b,L,O,z,V){let j=!1;const G=u(z,O,L);r!==G&&(r=G,h(r.object)),j=f(b,z,O,V),j&&m(b,z,O,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,_(b,L,O,z),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function h(b){return i.bindVertexArray(b)}function c(b){return i.deleteVertexArray(b)}function u(b,L,O){const z=O.wireframe===!0;let V=n[b.id];V===void 0&&(V={},n[b.id]=V);let j=V[L.id];j===void 0&&(j={},V[L.id]=j);let G=j[z];return G===void 0&&(G=d(l()),j[z]=G),G}function d(b){const L=[],O=[],z=[];for(let V=0;V<e;V++)L[V]=0,O[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:z,object:b,attributes:{},index:null}}function f(b,L,O,z){const V=r.attributes,j=L.attributes;let G=0;const it=O.getAttributes();for(const W in it)if(it[W].location>=0){const yt=V[W];let Tt=j[W];if(Tt===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(Tt=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(Tt=b.instanceColor)),yt===void 0||yt.attribute!==Tt||Tt&&yt.data!==Tt.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function m(b,L,O,z){const V={},j=L.attributes;let G=0;const it=O.getAttributes();for(const W in it)if(it[W].location>=0){let yt=j[W];yt===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor));const Tt={};Tt.attribute=yt,yt&&yt.data&&(Tt.data=yt.data),V[W]=Tt,G++}r.attributes=V,r.attributesNum=G,r.index=z}function v(){const b=r.newAttributes;for(let L=0,O=b.length;L<O;L++)b[L]=0}function g(b){p(b,0)}function p(b,L){const O=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;O[b]=1,z[b]===0&&(i.enableVertexAttribArray(b),z[b]=1),V[b]!==L&&(i.vertexAttribDivisor(b,L),V[b]=L)}function y(){const b=r.newAttributes,L=r.enabledAttributes;for(let O=0,z=L.length;O<z;O++)L[O]!==b[O]&&(i.disableVertexAttribArray(O),L[O]=0)}function x(b,L,O,z,V,j,G){G===!0?i.vertexAttribIPointer(b,L,O,V,j):i.vertexAttribPointer(b,L,O,z,V,j)}function _(b,L,O,z){v();const V=z.attributes,j=O.getAttributes(),G=L.defaultAttributeValues;for(const it in j){const W=j[it];if(W.location>=0){let ut=V[it];if(ut===void 0&&(it==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),it==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),ut!==void 0){const yt=ut.normalized,Tt=ut.itemSize,Gt=t.get(ut);if(Gt===void 0)continue;const ie=Gt.buffer,Z=Gt.type,ot=Gt.bytesPerElement,At=Z===i.INT||Z===i.UNSIGNED_INT||ut.gpuType===Il;if(ut.isInterleavedBufferAttribute){const ct=ut.data,Ut=ct.stride,Ht=ut.offset;if(ct.isInstancedInterleavedBuffer){for(let Ot=0;Ot<W.locationSize;Ot++)p(W.location+Ot,ct.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ot=0;Ot<W.locationSize;Ot++)g(W.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Ot=0;Ot<W.locationSize;Ot++)x(W.location+Ot,Tt/W.locationSize,Z,yt,Ut*ot,(Ht+Tt/W.locationSize*Ot)*ot,At)}else{if(ut.isInstancedBufferAttribute){for(let ct=0;ct<W.locationSize;ct++)p(W.location+ct,ut.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let ct=0;ct<W.locationSize;ct++)g(W.location+ct);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let ct=0;ct<W.locationSize;ct++)x(W.location+ct,Tt/W.locationSize,Z,yt,Tt*ot,Tt/W.locationSize*ct*ot,At)}}else if(G!==void 0){const yt=G[it];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(W.location,yt);break;case 3:i.vertexAttrib3fv(W.location,yt);break;case 4:i.vertexAttrib4fv(W.location,yt);break;default:i.vertexAttrib1fv(W.location,yt)}}}}y()}function R(){I();for(const b in n){const L=n[b];for(const O in L){const z=L[O];for(const V in z)c(z[V].object),delete z[V];delete L[O]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;const L=n[b.id];for(const O in L){const z=L[O];for(const V in z)c(z[V].object),delete z[V];delete L[O]}delete n[b.id]}function C(b){for(const L in n){const O=n[L];if(O[b.id]===void 0)continue;const z=O[b.id];for(const V in z)c(z[V].object),delete z[V];delete O[b.id]}}function I(){w(),a=!0,r!==s&&(r=s,h(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function U0(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),e.update(c,n,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let f=0;for(let m=0;m<u;m++)f+=c[m];e.update(f,n,1)}function l(h,c,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<h.length;m++)a(h[m],c[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,c,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=c[v]*d[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function N0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==_n&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const I=C===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Zn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ln&&!I)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:R,maxSamples:T}}function k0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Pi,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?c(null):h();else{const y=r?0:n,x=y*4;let _=p.clippingState||null;l.value=_,_=c(m,d,x,f);for(let R=0;R!==x;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,f,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,_=f;x!==v;++x,_+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function F0(i){let t=new WeakMap;function e(a,o){return o===Oo?a.mapping=As:o===Bo&&(a.mapping=Cs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Oo||o===Bo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new Yf(l.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Hl extends Hu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const xs=4,Hc=[.125,.215,.35,.446,.526,.582],ki=20,lo=new Hl,Vc=new vt;let co=null,ho=0,uo=0,fo=!1;const Li=(1+Math.sqrt(5))/2,as=1/Li,Gc=[new D(-Li,as,0),new D(Li,as,0),new D(-as,0,Li),new D(as,0,Li),new D(0,Li,-as),new D(0,Li,as),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class ml{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){co=this._renderer.getRenderTarget(),ho=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(co,ho,uo),this._renderer.xr.enabled=fo,t.scissorTest=!1,zr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),co=this._renderer.getRenderTarget(),ho=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:qn,format:_n,colorSpace:Ns,depthBuffer:!1},s=Wc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z0(r)),this._blurMaterial=O0(r,t,e)}return s}_compileMaterial(t){const e=new Nt(this._lodPlanes[0],t);this._renderer.compile(e,lo)}_sceneToCubeUV(t,e,n,s){const o=new ze(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(Vc),c.toneMapping=yi,c.autoClear=!1;const f=new Te({name:"PMREM.Background",side:Ae,depthWrite:!1,depthTest:!1}),m=new Nt(new Be,f);let v=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(Vc),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));const x=this._cubeSize;zr(s,y*x,p>2?x:0,x,x),c.setRenderTarget(s),v&&c.render(m,o),c.render(t,o)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=d,c.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===As||t.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$c()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Nt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;zr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,lo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Gc[(s-r-1)%Gc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,u=new Nt(this._lodPlanes[s],h),d=h.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ki-1),v=r/m,g=isFinite(r)?1+Math.floor(c*v):ki;g>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ki}`);const p=[];let y=0;for(let C=0;C<ki;++C){const I=C/v,w=Math.exp(-I*I/2);p.push(w),C===0?y+=w:C<g&&(y+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-n;const _=this._sizeLods[s],R=3*_*(s>x-xs?s-x+xs:0),T=4*(this._cubeSize-_);zr(e,R,T,3*_,2*_),l.setRenderTarget(e),l.render(u,lo)}}function z0(i){const t=[],e=[],n=[];let s=i;const r=i-xs+1+Hc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-xs?l=Hc[a-i+xs-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*f),x=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,I=T>2?0:-1,w=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];y.set(w,v*m*T),x.set(d,g*m*T);const b=[T,T,T,T,T,T];_.set(b,p*m*T)}const R=new we;R.setAttribute("position",new De(y,v)),R.setAttribute("uv",new De(x,g)),R.setAttribute("faceIndex",new De(_,p)),t.push(R),s>xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wc(i,t,e){const n=new Mn(i,t,e);return n.texture.mapping=Ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function O0(i,t,e){const n=new Float32Array(ki),s=new D(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vl(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Xc(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vl(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function $c(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Vl(){return`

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
	`}function B0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===Oo||l===Bo,c=l===As||l===Cs;if(h||c){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ml(i)),u=h?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return h&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new ml(i)),u=h?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){const l=o.target;l.removeEventListener("dispose",r);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function H0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function V0(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);for(const m in d.morphAttributes){const v=d.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const m in d)t.update(d[m],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const m in f){const v=f[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],i.ARRAY_BUFFER)}}function h(u){const d=[],f=u.index,m=u.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let x=0,_=y.length;x<_;x+=3){const R=y[x+0],T=y[x+1],C=y[x+2];d.push(R,T,T,C,C,R)}}else if(m!==void 0){const y=m.array;v=m.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const R=x+0,T=x+1,C=x+2;d.push(R,T,T,C,C,R)}}else return;const g=new(Du(d)?Ou:zu)(d,1);g.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function c(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function G0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function h(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),e.update(f,n,m))}function c(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)h(d[p]/a,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*v[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function W0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function X0(i,t,e){const n=new WeakMap,s=new ue;function r(a,o,l){const h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let w=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;f===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let _=o.attributes.position.count*x,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const T=new Float32Array(_*R*4*u),C=new Uu(T,_,R,u);C.type=Ln,C.needsUpdate=!0;const I=x*4;for(let b=0;b<u;b++){const L=g[b],O=p[b],z=y[b],V=_*R*4*b;for(let j=0;j<L.count;j++){const G=j*I;f===!0&&(s.fromBufferAttribute(L,j),T[V+G+0]=s.x,T[V+G+1]=s.y,T[V+G+2]=s.z,T[V+G+3]=0),m===!0&&(s.fromBufferAttribute(O,j),T[V+G+4]=s.x,T[V+G+5]=s.y,T[V+G+6]=s.z,T[V+G+7]=0),v===!0&&(s.fromBufferAttribute(z,j),T[V+G+8]=s.x,T[V+G+9]=s.y,T[V+G+10]=s.z,T[V+G+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new et(_,R)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];const m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function $0(i,t,e,n){let s=new WeakMap;function r(l){const h=n.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function a(){s=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}class Wu extends Ve{constructor(t,e,n,s,r,a,o,l,h,c=ys){if(c!==ys&&c!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===ys&&(n=Hi),n===void 0&&c===Ls&&(n=Ps),super(null,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:rn,this.minFilter=l!==void 0?l:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Xu=new Ve,qc=new Wu(1,1),$u=new Uu,qu=new If,Yu=new Vu,Yc=[],jc=[],Zc=new Float32Array(16),Kc=new Float32Array(9),Jc=new Float32Array(4);function zs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Yc[s];if(r===void 0&&(r=new Float32Array(s),Yc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ca(i,t){let e=jc[t];e===void 0&&(e=new Int32Array(t),jc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function q0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function j0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function Z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function K0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Jc.set(n),i.uniformMatrix2fv(this.addr,!1,Jc),Re(e,n)}}function J0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Kc.set(n),i.uniformMatrix3fv(this.addr,!1,Kc),Re(e,n)}}function Q0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Zc.set(n),i.uniformMatrix4fv(this.addr,!1,Zc),Re(e,n)}}function tg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function sg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function lg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qc.compareFunction=Lu,r=qc):r=Xu,e.setTexture2D(t||r,s)}function cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qu,s)}function hg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Yu,s)}function ug(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$u,s)}function dg(i){switch(i){case 5126:return q0;case 35664:return Y0;case 35665:return j0;case 35666:return Z0;case 35674:return K0;case 35675:return J0;case 35676:return Q0;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return ug}}function fg(i,t){i.uniform1fv(this.addr,t)}function pg(i,t){const e=zs(t,this.size,2);i.uniform2fv(this.addr,e)}function mg(i,t){const e=zs(t,this.size,3);i.uniform3fv(this.addr,e)}function gg(i,t){const e=zs(t,this.size,4);i.uniform4fv(this.addr,e)}function vg(i,t){const e=zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function xg(i,t){const e=zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _g(i,t){const e=zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function yg(i,t){i.uniform1iv(this.addr,t)}function Mg(i,t){i.uniform2iv(this.addr,t)}function bg(i,t){i.uniform3iv(this.addr,t)}function Sg(i,t){i.uniform4iv(this.addr,t)}function wg(i,t){i.uniform1uiv(this.addr,t)}function Eg(i,t){i.uniform2uiv(this.addr,t)}function Tg(i,t){i.uniform3uiv(this.addr,t)}function Ag(i,t){i.uniform4uiv(this.addr,t)}function Cg(i,t,e){const n=this.cache,s=t.length,r=Ca(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Xu,r[a])}function Rg(i,t,e){const n=this.cache,s=t.length,r=Ca(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||qu,r[a])}function Pg(i,t,e){const n=this.cache,s=t.length,r=Ca(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Yu,r[a])}function Lg(i,t,e){const n=this.cache,s=t.length,r=Ca(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$u,r[a])}function Dg(i){switch(i){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return vg;case 35675:return xg;case 35676:return _g;case 5124:case 35670:return yg;case 35667:case 35671:return Mg;case 35668:case 35672:return bg;case 35669:case 35673:return Sg;case 5125:return wg;case 36294:return Eg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Lg}}class Ig{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dg(e.type)}}class Ug{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dg(e.type)}}class Ng{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const po=/(\w+)(\])?(\[|\.)?/g;function Qc(i,t){i.seq.push(t),i.map[t.id]=t}function kg(i,t,e){const n=i.name,s=n.length;for(po.lastIndex=0;;){const r=po.exec(n),a=po.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Qc(e,h===void 0?new Ig(o,i,t):new Ug(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ng(o),Qc(e,u)),e=u}}}class ca{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);kg(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function th(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Fg=37297;let zg=0;function Og(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const eh=new $t;function Bg(i){Jt._getMatrix(eh,Jt.workingColorSpace,i);const t=`mat3( ${eh.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case Aa:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Og(i.getShaderSource(t),a)}else return s}function Hg(i,t){const e=Bg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vg(i,t){let e;switch(t){case mu:e="Linear";break;case gu:e="Reinhard";break;case vu:e="Cineon";break;case Dl:e="ACESFilmic";break;case xu:e="AgX";break;case _u:e="Neutral";break;case df:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Or=new D;function Gg(){Jt.getLuminanceCoefficients(Or);const i=Or.x.toFixed(4),t=Or.y.toFixed(4),e=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function Xg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $g(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function er(i){return i!==""}function ih(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(i){return i.replace(qg,jg)}const Yg=new Map;function jg(i,t){let e=Yt[t];if(e===void 0){const n=Yg.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gl(e)}const Zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rh(i){return i.replace(Zg,Kg)}function Kg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ah(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Jg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===du?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===fu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function Qg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Cs:t="ENVMAP_TYPE_CUBE";break;case Ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Cs:t="ENVMAP_MODE_REFRACTION";break}return t}function ev(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pu:t="ENVMAP_BLENDING_MULTIPLY";break;case hf:t="ENVMAP_BLENDING_MIX";break;case uf:t="ENVMAP_BLENDING_ADD";break}return t}function nv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function iv(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Jg(e),h=Qg(e),c=tv(e),u=ev(e),d=nv(e),f=Wg(e),m=Xg(r),v=s.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(er).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(er).join(`
`),p.length>0&&(p+=`
`)):(g=[ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),p=[ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==yi?Vg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Hg("linearToOutputTexel",e.outputColorSpace),Gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),a=gl(a),a=ih(a,e),a=sh(a,e),o=gl(o),o=ih(o,e),o=sh(o,e),a=rh(a),o=rh(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+g+a,_=y+p+o,R=th(s,s.VERTEX_SHADER,x),T=th(s,s.FRAGMENT_SHADER,_);s.attachShader(v,R),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(L){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(R).trim(),V=s.getShaderInfoLog(T).trim();let j=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,T);else{const it=nh(s,R,"vertex"),W=nh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+it+`
`+W)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(z===""||V==="")&&(G=!1);G&&(L.diagnostics={runnable:j,programLog:O,vertexShader:{log:z,prefix:g},fragmentShader:{log:V,prefix:p}})}s.deleteShader(R),s.deleteShader(T),I=new ca(s,v),w=$g(s,v)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,Fg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=T,this}let sv=0;class rv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new av(t),e.set(t,n)),n}}class av{constructor(t){this.id=sv++,this.code=t,this.usedTimes=0}}function ov(i,t,e,n,s,r,a){const o=new ku,l=new rv,h=new Set,c=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return h.add(w),w===0?"uv":`uv${w}`}function g(w,b,L,O,z){const V=O.fog,j=z.geometry,G=w.isMeshStandardMaterial?O.environment:null,it=(w.isMeshStandardMaterial?e:t).get(w.envMap||G),W=it&&it.mapping===Ta?it.image.height:null,ut=m[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const yt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Tt=yt!==void 0?yt.length:0;let Gt=0;j.morphAttributes.position!==void 0&&(Gt=1),j.morphAttributes.normal!==void 0&&(Gt=2),j.morphAttributes.color!==void 0&&(Gt=3);let ie,Z,ot,At;if(ut){const le=Cn[ut];ie=le.vertexShader,Z=le.fragmentShader}else ie=w.vertexShader,Z=w.fragmentShader,l.update(w),ot=l.getVertexShaderID(w),At=l.getFragmentShaderID(w);const ct=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),Ht=z.isInstancedMesh===!0,Ot=z.isBatchedMesh===!0,Qt=!!w.map,J=!!w.matcap,at=!!it,P=!!w.aoMap,Dt=!!w.lightMap,nt=!!w.bumpMap,St=!!w.normalMap,ht=!!w.displacementMap,kt=!!w.emissiveMap,Mt=!!w.metalnessMap,A=!!w.roughnessMap,S=w.anisotropy>0,F=w.clearcoat>0,q=w.dispersion>0,Q=w.iridescence>0,Y=w.sheen>0,Ct=w.transmission>0,ft=S&&!!w.anisotropyMap,bt=F&&!!w.clearcoatMap,jt=F&&!!w.clearcoatNormalMap,st=F&&!!w.clearcoatRoughnessMap,wt=Q&&!!w.iridescenceMap,Ft=Q&&!!w.iridescenceThicknessMap,Bt=Y&&!!w.sheenColorMap,Et=Y&&!!w.sheenRoughnessMap,Kt=!!w.specularMap,qt=!!w.specularColorMap,fe=!!w.specularIntensityMap,U=Ct&&!!w.transmissionMap,pt=Ct&&!!w.thicknessMap,X=!!w.gradientMap,K=!!w.alphaMap,xt=w.alphaTest>0,mt=!!w.alphaHash,Wt=!!w.extensions;let xe=yi;w.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(xe=i.toneMapping);const Ie={shaderID:ut,shaderType:w.type,shaderName:w.name,vertexShader:ie,fragmentShader:Z,defines:w.defines,customVertexShaderID:ot,customFragmentShaderID:At,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&z._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&z.instanceColor!==null,instancingMorph:Ht&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ns,alphaToCoverage:!!w.alphaToCoverage,map:Qt,matcap:J,envMap:at,envMapMode:at&&it.mapping,envMapCubeUVHeight:W,aoMap:P,lightMap:Dt,bumpMap:nt,normalMap:St,displacementMap:d&&ht,emissiveMap:kt,normalMapObjectSpace:St&&w.normalMapType===gf,normalMapTangentSpace:St&&w.normalMapType===Pu,metalnessMap:Mt,roughnessMap:A,anisotropy:S,anisotropyMap:ft,clearcoat:F,clearcoatMap:bt,clearcoatNormalMap:jt,clearcoatRoughnessMap:st,dispersion:q,iridescence:Q,iridescenceMap:wt,iridescenceThicknessMap:Ft,sheen:Y,sheenColorMap:Bt,sheenRoughnessMap:Et,specularMap:Kt,specularColorMap:qt,specularIntensityMap:fe,transmission:Ct,transmissionMap:U,thicknessMap:pt,gradientMap:X,opaque:w.transparent===!1&&w.blending===_i&&w.alphaToCoverage===!1,alphaMap:K,alphaTest:xt,alphaHash:mt,combine:w.combine,mapUv:Qt&&v(w.map.channel),aoMapUv:P&&v(w.aoMap.channel),lightMapUv:Dt&&v(w.lightMap.channel),bumpMapUv:nt&&v(w.bumpMap.channel),normalMapUv:St&&v(w.normalMap.channel),displacementMapUv:ht&&v(w.displacementMap.channel),emissiveMapUv:kt&&v(w.emissiveMap.channel),metalnessMapUv:Mt&&v(w.metalnessMap.channel),roughnessMapUv:A&&v(w.roughnessMap.channel),anisotropyMapUv:ft&&v(w.anisotropyMap.channel),clearcoatMapUv:bt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:jt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Et&&v(w.sheenRoughnessMap.channel),specularMapUv:Kt&&v(w.specularMap.channel),specularColorMapUv:qt&&v(w.specularColorMap.channel),specularIntensityMapUv:fe&&v(w.specularIntensityMap.channel),transmissionMapUv:U&&v(w.transmissionMap.channel),thicknessMapUv:pt&&v(w.thicknessMap.channel),alphaMapUv:K&&v(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(St||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!j.attributes.uv&&(Qt||K),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ut,skinning:z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Gt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Qt&&w.map.isVideoTexture===!0&&Jt.getTransfer(w.map.colorSpace)===ce,decodeVideoTextureEmissive:kt&&w.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(w.emissiveMap.colorSpace)===ce,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ke,flipSided:w.side===Ae,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Wt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&w.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ie.vertexUv1s=h.has(1),Ie.vertexUv2s=h.has(2),Ie.vertexUv3s=h.has(3),h.clear(),Ie}function p(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)b.push(L),b.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(y(b,w),x(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function y(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function x(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){const b=m[w.type];let L;if(b){const O=Cn[b];L=lr.clone(O.uniforms)}else L=w.uniforms;return L}function R(w,b){let L;for(let O=0,z=c.length;O<z;O++){const V=c[O];if(V.cacheKey===b){L=V,++L.usedTimes;break}}return L===void 0&&(L=new iv(i,b,w,r),c.push(L)),L}function T(w){if(--w.usedTimes===0){const b=c.indexOf(w);c[b]=c[c.length-1],c.pop(),w.destroy()}}function C(w){l.remove(w)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:T,releaseShaderCache:C,programs:c,dispose:I}}function lv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function oh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,m,v,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),t++,p}function o(u,d,f,m,v,g){const p=a(u,d,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,v,g){const p=a(u,d,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function h(u,d){e.length>1&&e.sort(u||cv),n.length>1&&n.sort(d||oh),s.length>1&&s.sort(d||oh)}function c(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function hv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new lh,i.set(n,[a])):s>=r.length?(a=new lh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function uv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new vt};break;case"SpotLight":e={position:new D,direction:new D,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function dv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let fv=0;function pv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mv(i){const t=new uv,e=dv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new D);const s=new D,r=new oe,a=new oe;function o(h){let c=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,y=0,x=0,_=0,R=0,T=0,C=0;h.sort(pv);for(let w=0,b=h.length;w<b;w++){const L=h[w],O=L.color,z=L.intensity,V=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)c+=O.r*z,u+=O.g*z,d+=O.b*z;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],z);C++}else if(L.isDirectionalLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const it=L.shadow,W=e.get(L);W.shadowIntensity=it.intensity,W.shadowBias=it.bias,W.shadowNormalBias=it.normalBias,W.shadowRadius=it.radius,W.shadowMapSize=it.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=L.shadow.matrix,y++}n.directional[f]=G,f++}else if(L.isSpotLight){const G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(O).multiplyScalar(z),G.distance=V,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[v]=G;const it=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,it.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[v]=it.matrix,L.castShadow){const W=e.get(L);W.shadowIntensity=it.intensity,W.shadowBias=it.bias,W.shadowNormalBias=it.normalBias,W.shadowRadius=it.radius,W.shadowMapSize=it.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=j,_++}v++}else if(L.isRectAreaLight){const G=t.get(L);G.color.copy(O).multiplyScalar(z),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=G,g++}else if(L.isPointLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const it=L.shadow,W=e.get(L);W.shadowIntensity=it.intensity,W.shadowBias=it.bias,W.shadowNormalBias=it.normalBias,W.shadowRadius=it.radius,W.shadowMapSize=it.mapSize,W.shadowCameraNear=it.camera.near,W.shadowCameraFar=it.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=L.shadow.matrix,x++}n.point[m]=G,m++}else if(L.isHemisphereLight){const G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(z),G.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=G,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==x||I.numSpotShadows!==_||I.numSpotMaps!==R||I.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,I.directionalLength=f,I.pointLength=m,I.spotLength=v,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=x,I.numSpotShadows=_,I.numSpotMaps=R,I.numLightProbes=C,n.version=fv++)}function l(h,c){let u=0,d=0,f=0,m=0,v=0;const g=c.matrixWorldInverse;for(let p=0,y=h.length;p<y;p++){const x=h[p];if(x.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(x.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function ch(i){const t=new mv(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function a(c){n.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function gv(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new ch(i),t.set(s,[o])):r>=a.length?(o=new ch(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class vv extends Xi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class xv extends Xi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yv=`uniform sampler2D shadow_pass;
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
}`;function Mv(i,t,e){let n=new Bl;const s=new et,r=new et,a=new ue,o=new vv({depthPacking:mf}),l=new xv,h={},c=e.maxTextureSize,u={[Mi]:Ae,[Ae]:Mi,[Ke]:Ke},d=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:_v,fragmentShader:yv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new we;m.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Nt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let p=this.type;this.render=function(T,C,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const w=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending($n),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const z=p!==Vn&&this.type===Vn,V=p===Vn&&this.type!==Vn;for(let j=0,G=T.length;j<G;j++){const it=T[j],W=it.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ut=W.getFrameExtents();if(s.multiply(ut),r.copy(W.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ut.x),s.x=r.x*ut.x,W.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ut.y),s.y=r.y*ut.y,W.mapSize.y=r.y)),W.map===null||z===!0||V===!0){const Tt=this.type!==Vn?{minFilter:rn,magFilter:rn}:{};W.map!==null&&W.map.dispose(),W.map=new Mn(s.x,s.y,Tt),W.map.texture.name=it.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const yt=W.getViewportCount();for(let Tt=0;Tt<yt;Tt++){const Gt=W.getViewport(Tt);a.set(r.x*Gt.x,r.y*Gt.y,r.x*Gt.z,r.y*Gt.w),O.viewport(a),W.updateMatrices(it,Tt),n=W.getFrustum(),_(C,I,W.camera,it,this.type)}W.isPointLightShadow!==!0&&this.type===Vn&&y(W,I),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,b,L)};function y(T,C){const I=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Mn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,I,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,I,f,v,null)}function x(T,C,I,w){let b=null;const L=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)b=L;else if(b=I.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const O=b.uuid,z=C.uuid;let V=h[O];V===void 0&&(V={},h[O]=V);let j=V[z];j===void 0&&(j=b.clone(),V[z]=j,C.addEventListener("dispose",R)),b=j}if(b.visible=C.visible,b.wireframe=C.wireframe,w===Vn?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=i.properties.get(b);O.light=I}return b}function _(T,C,I,w,b){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Vn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const z=t.update(T),V=T.material;if(Array.isArray(V)){const j=z.groups;for(let G=0,it=j.length;G<it;G++){const W=j[G],ut=V[W.materialIndex];if(ut&&ut.visible){const yt=x(T,ut,w,b);T.onBeforeShadow(i,T,C,I,z,yt,W),i.renderBufferDirect(I,null,z,yt,T,W),T.onAfterShadow(i,T,C,I,z,yt,W)}}}else if(V.visible){const j=x(T,V,w,b);T.onBeforeShadow(i,T,C,I,z,j,null),i.renderBufferDirect(I,null,z,j,T,null),T.onAfterShadow(i,T,C,I,z,j,null)}}const O=T.children;for(let z=0,V=O.length;z<V;z++)_(O[z],C,I,w,b)}function R(T){T.target.removeEventListener("dispose",R);for(const I in h){const w=h[I],b=T.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const bv={[Do]:Io,[Uo]:Fo,[No]:zo,[Ts]:ko,[Io]:Do,[Fo]:Uo,[zo]:No,[ko]:Ts};function Sv(i,t){function e(){let U=!1;const pt=new ue;let X=null;const K=new ue(0,0,0,0);return{setMask:function(xt){X!==xt&&!U&&(i.colorMask(xt,xt,xt,xt),X=xt)},setLocked:function(xt){U=xt},setClear:function(xt,mt,Wt,xe,Ie){Ie===!0&&(xt*=xe,mt*=xe,Wt*=xe),pt.set(xt,mt,Wt,xe),K.equals(pt)===!1&&(i.clearColor(xt,mt,Wt,xe),K.copy(pt))},reset:function(){U=!1,X=null,K.set(-1,0,0,0)}}}function n(){let U=!1,pt=!1,X=null,K=null,xt=null;return{setReversed:function(mt){if(pt!==mt){const Wt=t.get("EXT_clip_control");pt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);const xe=xt;xt=null,this.setClear(xe)}pt=mt},getReversed:function(){return pt},setTest:function(mt){mt?ct(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(mt){X!==mt&&!U&&(i.depthMask(mt),X=mt)},setFunc:function(mt){if(pt&&(mt=bv[mt]),K!==mt){switch(mt){case Do:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=mt}},setLocked:function(mt){U=mt},setClear:function(mt){xt!==mt&&(pt&&(mt=1-mt),i.clearDepth(mt),xt=mt)},reset:function(){U=!1,X=null,K=null,xt=null,pt=!1}}}function s(){let U=!1,pt=null,X=null,K=null,xt=null,mt=null,Wt=null,xe=null,Ie=null;return{setTest:function(le){U||(le?ct(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(le){pt!==le&&!U&&(i.stencilMask(le),pt=le)},setFunc:function(le,pn,Nn){(X!==le||K!==pn||xt!==Nn)&&(i.stencilFunc(le,pn,Nn),X=le,K=pn,xt=Nn)},setOp:function(le,pn,Nn){(mt!==le||Wt!==pn||xe!==Nn)&&(i.stencilOp(le,pn,Nn),mt=le,Wt=pn,xe=Nn)},setLocked:function(le){U=le},setClear:function(le){Ie!==le&&(i.clearStencil(le),Ie=le)},reset:function(){U=!1,pt=null,X=null,K=null,xt=null,mt=null,Wt=null,xe=null,Ie=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,h=new WeakMap;let c={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,y=null,x=null,_=null,R=null,T=null,C=new vt(0,0,0),I=0,w=!1,b=null,L=null,O=null,z=null,V=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,it=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=it>=1):W.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=it>=2);let ut=null,yt={};const Tt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),ie=new ue().fromArray(Tt),Z=new ue().fromArray(Gt);function ot(U,pt,X,K){const xt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(U,mt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<X;Wt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(pt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return mt}const At={};At[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(Ts),nt(!1),St(gc),ct(i.CULL_FACE),P($n);function ct(U){c[U]!==!0&&(i.enable(U),c[U]=!0)}function Ut(U){c[U]!==!1&&(i.disable(U),c[U]=!1)}function Ht(U,pt){return u[U]!==pt?(i.bindFramebuffer(U,pt),u[U]=pt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function Ot(U,pt){let X=f,K=!1;if(U){X=d.get(pt),X===void 0&&(X=[],d.set(pt,X));const xt=U.textures;if(X.length!==xt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Wt=xt.length;mt<Wt;mt++)X[mt]=i.COLOR_ATTACHMENT0+mt;X.length=xt.length,K=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,K=!0);K&&i.drawBuffers(X)}function Qt(U){return m!==U?(i.useProgram(U),m=U,!0):!1}const J={[Ni]:i.FUNC_ADD,[$d]:i.FUNC_SUBTRACT,[qd]:i.FUNC_REVERSE_SUBTRACT};J[Yd]=i.MIN,J[jd]=i.MAX;const at={[Zd]:i.ZERO,[Kd]:i.ONE,[Jd]:i.SRC_COLOR,[Po]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[nf]:i.DST_COLOR,[tf]:i.DST_ALPHA,[Qd]:i.ONE_MINUS_SRC_COLOR,[Lo]:i.ONE_MINUS_SRC_ALPHA,[sf]:i.ONE_MINUS_DST_COLOR,[ef]:i.ONE_MINUS_DST_ALPHA,[af]:i.CONSTANT_COLOR,[of]:i.ONE_MINUS_CONSTANT_COLOR,[lf]:i.CONSTANT_ALPHA,[cf]:i.ONE_MINUS_CONSTANT_ALPHA};function P(U,pt,X,K,xt,mt,Wt,xe,Ie,le){if(U===$n){v===!0&&(Ut(i.BLEND),v=!1);return}if(v===!1&&(ct(i.BLEND),v=!0),U!==Xd){if(U!==g||le!==w){if((p!==Ni||_!==Ni)&&(i.blendEquation(i.FUNC_ADD),p=Ni,_=Ni),le)switch(U){case _i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ye:i.blendFunc(i.ONE,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ye:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,x=null,R=null,T=null,C.set(0,0,0),I=0,g=U,w=le}return}xt=xt||pt,mt=mt||X,Wt=Wt||K,(pt!==p||xt!==_)&&(i.blendEquationSeparate(J[pt],J[xt]),p=pt,_=xt),(X!==y||K!==x||mt!==R||Wt!==T)&&(i.blendFuncSeparate(at[X],at[K],at[mt],at[Wt]),y=X,x=K,R=mt,T=Wt),(xe.equals(C)===!1||Ie!==I)&&(i.blendColor(xe.r,xe.g,xe.b,Ie),C.copy(xe),I=Ie),g=U,w=!1}function Dt(U,pt){U.side===Ke?Ut(i.CULL_FACE):ct(i.CULL_FACE);let X=U.side===Ae;pt&&(X=!X),nt(X),U.blending===_i&&U.transparent===!1?P($n):P(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const K=U.stencilWrite;o.setTest(K),K&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),kt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(U){b!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),b=U)}function St(U){U!==Gd?(ct(i.CULL_FACE),U!==L&&(U===gc?i.cullFace(i.BACK):U===Wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),L=U}function ht(U){U!==O&&(G&&i.lineWidth(U),O=U)}function kt(U,pt,X){U?(ct(i.POLYGON_OFFSET_FILL),(z!==pt||V!==X)&&(i.polygonOffset(pt,X),z=pt,V=X)):Ut(i.POLYGON_OFFSET_FILL)}function Mt(U){U?ct(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function A(U){U===void 0&&(U=i.TEXTURE0+j-1),ut!==U&&(i.activeTexture(U),ut=U)}function S(U,pt,X){X===void 0&&(ut===null?X=i.TEXTURE0+j-1:X=ut);let K=yt[X];K===void 0&&(K={type:void 0,texture:void 0},yt[X]=K),(K.type!==U||K.texture!==pt)&&(ut!==X&&(i.activeTexture(X),ut=X),i.bindTexture(U,pt||At[U]),K.type=U,K.texture=pt)}function F(){const U=yt[ut];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(U){ie.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ie.copy(U))}function Et(U){Z.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function Kt(U,pt){let X=h.get(pt);X===void 0&&(X=new WeakMap,h.set(pt,X));let K=X.get(U);K===void 0&&(K=i.getUniformBlockIndex(pt,U.name),X.set(U,K))}function qt(U,pt){const K=h.get(pt).get(U);l.get(pt)!==K&&(i.uniformBlockBinding(pt,K,U.__bindingPointIndex),l.set(pt,K))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},ut=null,yt={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,y=null,x=null,_=null,R=null,T=null,C=new vt(0,0,0),I=0,w=!1,b=null,L=null,O=null,z=null,V=null,ie.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Ut,bindFramebuffer:Ht,drawBuffers:Ot,useProgram:Qt,setBlending:P,setMaterial:Dt,setFlipSided:nt,setCullFace:St,setLineWidth:ht,setPolygonOffset:kt,setScissorTest:Mt,activeTexture:A,bindTexture:S,unbindTexture:F,compressedTexImage2D:q,compressedTexImage3D:Q,texImage2D:wt,texImage3D:Ft,updateUBOMapping:Kt,uniformBlockBinding:qt,texStorage2D:jt,texStorage3D:st,texSubImage2D:Y,texSubImage3D:Ct,compressedTexSubImage2D:ft,compressedTexSubImage3D:bt,scissor:Bt,viewport:Et,reset:fe}}function hh(i,t,e,n){const s=wv(n);switch(e){case wu:return i*t;case Tu:return i*t;case Au:return i*t*2;case kl:return i*t/s.components*s.byteLength;case Fl:return i*t/s.components*s.byteLength;case Cu:return i*t*2/s.components*s.byteLength;case zl:return i*t*2/s.components*s.byteLength;case Eu:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case Ol:return i*t*4/s.components*s.byteLength;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case aa:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:case Xo:return Math.max(i,16)*Math.max(t,8)/4;case Vo:case Wo:return Math.max(i,8)*Math.max(t,8)/2;case $o:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case la:case cl:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ru:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dl:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wv(i){switch(i){case Zn:case Mu:return{byteLength:1,components:1};case or:case bu:case qn:return{byteLength:2,components:1};case Ul:case Nl:return{byteLength:2,components:4};case Hi:case Il:case Ln:return{byteLength:4,components:1};case Su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ev(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new et,c=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return f?new OffscreenCanvas(A,S):pa("canvas")}function v(A,S,F){let q=1;const Q=Mt(A);if((Q.width>F||Q.height>F)&&(q=F/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Y=Math.floor(q*Q.width),Ct=Math.floor(q*Q.height);u===void 0&&(u=m(Y,Ct));const ft=S?m(Y,Ct):u;return ft.width=Y,ft.height=Ct,ft.getContext("2d").drawImage(A,0,0,Y,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Ct+")."),ft}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(A,S,F,q,Q=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=S;if(S===i.RED&&(F===i.FLOAT&&(Y=i.R32F),F===i.HALF_FLOAT&&(Y=i.R16F),F===i.UNSIGNED_BYTE&&(Y=i.R8)),S===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.R8UI),F===i.UNSIGNED_SHORT&&(Y=i.R16UI),F===i.UNSIGNED_INT&&(Y=i.R32UI),F===i.BYTE&&(Y=i.R8I),F===i.SHORT&&(Y=i.R16I),F===i.INT&&(Y=i.R32I)),S===i.RG&&(F===i.FLOAT&&(Y=i.RG32F),F===i.HALF_FLOAT&&(Y=i.RG16F),F===i.UNSIGNED_BYTE&&(Y=i.RG8)),S===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RG8UI),F===i.UNSIGNED_SHORT&&(Y=i.RG16UI),F===i.UNSIGNED_INT&&(Y=i.RG32UI),F===i.BYTE&&(Y=i.RG8I),F===i.SHORT&&(Y=i.RG16I),F===i.INT&&(Y=i.RG32I)),S===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),F===i.UNSIGNED_INT&&(Y=i.RGB32UI),F===i.BYTE&&(Y=i.RGB8I),F===i.SHORT&&(Y=i.RGB16I),F===i.INT&&(Y=i.RGB32I)),S===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),F===i.UNSIGNED_INT&&(Y=i.RGBA32UI),F===i.BYTE&&(Y=i.RGBA8I),F===i.SHORT&&(Y=i.RGBA16I),F===i.INT&&(Y=i.RGBA32I)),S===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),S===i.RGBA){const Ct=Q?Aa:Jt.getTransfer(q);F===i.FLOAT&&(Y=i.RGBA32F),F===i.HALF_FLOAT&&(Y=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Y=Ct===ce?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(A,S){let F;return A?S===null||S===Hi||S===Ps?F=i.DEPTH24_STENCIL8:S===Ln?F=i.DEPTH32F_STENCIL8:S===or&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Hi||S===Ps?F=i.DEPTH_COMPONENT24:S===Ln?F=i.DEPTH_COMPONENT32F:S===or&&(F=i.DEPTH_COMPONENT16),F}function R(A,S){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==rn&&A.minFilter!==Pn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function T(A){const S=A.target;S.removeEventListener("dispose",T),I(S),S.isVideoTexture&&c.delete(S)}function C(A){const S=A.target;S.removeEventListener("dispose",C),b(S)}function I(A){const S=n.get(A);if(S.__webglInit===void 0)return;const F=A.source,q=d.get(F);if(q){const Q=q[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(A),Object.keys(q).length===0&&d.delete(F)}n.remove(A)}function w(A){const S=n.get(A);i.deleteTexture(S.__webglTexture);const F=A.source,q=d.get(F);delete q[S.__cacheKey],a.memory.textures--}function b(A){const S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let Q=0;Q<S.__webglFramebuffer[q].length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[q][Q]);else i.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)i.deleteFramebuffer(S.__webglFramebuffer[q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const F=A.textures;for(let q=0,Q=F.length;q<Q;q++){const Y=n.get(F[q]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(F[q])}n.remove(A)}let L=0;function O(){L=0}function z(){const A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function V(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function j(A,S){const F=n.get(A);if(A.isVideoTexture&&ht(A),A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){const q=A.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(F,A,S);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+S)}function G(A,S){const F=n.get(A);if(A.version>0&&F.__version!==A.version){Z(F,A,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+S)}function it(A,S){const F=n.get(A);if(A.version>0&&F.__version!==A.version){Z(F,A,S);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+S)}function W(A,S){const F=n.get(A);if(A.version>0&&F.__version!==A.version){ot(F,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+S)}const ut={[Rs]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},yt={[rn]:i.NEAREST,[ff]:i.NEAREST_MIPMAP_NEAREST,[_r]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[Oa]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},Tt={[vf]:i.NEVER,[Sf]:i.ALWAYS,[xf]:i.LESS,[Lu]:i.LEQUAL,[_f]:i.EQUAL,[bf]:i.GEQUAL,[yf]:i.GREATER,[Mf]:i.NOTEQUAL};function Gt(A,S){if(S.type===Ln&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Pn||S.magFilter===Oa||S.magFilter===_r||S.magFilter===zi||S.minFilter===Pn||S.minFilter===Oa||S.minFilter===_r||S.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ut[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ut[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ut[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,yt[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,yt[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Tt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===rn||S.minFilter!==_r&&S.minFilter!==zi||S.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ie(A,S){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",T));const q=S.source;let Q=d.get(q);Q===void 0&&(Q={},d.set(q,Q));const Y=V(S);if(Y!==A.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Q[Y].usedTimes++;const Ct=Q[A.__cacheKey];Ct!==void 0&&(Q[A.__cacheKey].usedTimes--,Ct.usedTimes===0&&w(S)),A.__cacheKey=Y,A.__webglTexture=Q[Y].texture}return F}function Z(A,S,F){let q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=i.TEXTURE_3D);const Q=ie(A,S),Y=S.source;e.bindTexture(q,A.__webglTexture,i.TEXTURE0+F);const Ct=n.get(Y);if(Y.version!==Ct.__version||Q===!0){e.activeTexture(i.TEXTURE0+F);const ft=Jt.getPrimaries(Jt.workingColorSpace),bt=S.colorSpace===pi?null:Jt.getPrimaries(S.colorSpace),jt=S.colorSpace===pi||ft===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let st=v(S.image,!1,s.maxTextureSize);st=kt(S,st);const wt=r.convert(S.format,S.colorSpace),Ft=r.convert(S.type);let Bt=x(S.internalFormat,wt,Ft,S.colorSpace,S.isVideoTexture);Gt(q,S);let Et;const Kt=S.mipmaps,qt=S.isVideoTexture!==!0,fe=Ct.__version===void 0||Q===!0,U=Y.dataReady,pt=R(S,st);if(S.isDepthTexture)Bt=_(S.format===Ls,S.type),fe&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Bt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Bt,st.width,st.height,0,wt,Ft,null));else if(S.isDataTexture)if(Kt.length>0){qt&&fe&&e.texStorage2D(i.TEXTURE_2D,pt,Bt,Kt[0].width,Kt[0].height);for(let X=0,K=Kt.length;X<K;X++)Et=Kt[X],qt?U&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Et.width,Et.height,wt,Ft,Et.data):e.texImage2D(i.TEXTURE_2D,X,Bt,Et.width,Et.height,0,wt,Ft,Et.data);S.generateMipmaps=!1}else qt?(fe&&e.texStorage2D(i.TEXTURE_2D,pt,Bt,st.width,st.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,wt,Ft,st.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,st.width,st.height,0,wt,Ft,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){qt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Bt,Kt[0].width,Kt[0].height,st.depth);for(let X=0,K=Kt.length;X<K;X++)if(Et=Kt[X],S.format!==_n)if(wt!==null)if(qt){if(U)if(S.layerUpdates.size>0){const xt=hh(Et.width,Et.height,S.format,S.type);for(const mt of S.layerUpdates){const Wt=Et.data.subarray(mt*xt/Et.data.BYTES_PER_ELEMENT,(mt+1)*xt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,mt,Et.width,Et.height,1,wt,Wt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Et.width,Et.height,st.depth,wt,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Bt,Et.width,Et.height,st.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Et.width,Et.height,st.depth,wt,Ft,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,Bt,Et.width,Et.height,st.depth,0,wt,Ft,Et.data)}else{qt&&fe&&e.texStorage2D(i.TEXTURE_2D,pt,Bt,Kt[0].width,Kt[0].height);for(let X=0,K=Kt.length;X<K;X++)Et=Kt[X],S.format!==_n?wt!==null?qt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Et.width,Et.height,wt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,X,Bt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?U&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Et.width,Et.height,wt,Ft,Et.data):e.texImage2D(i.TEXTURE_2D,X,Bt,Et.width,Et.height,0,wt,Ft,Et.data)}else if(S.isDataArrayTexture)if(qt){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Bt,st.width,st.height,st.depth),U)if(S.layerUpdates.size>0){const X=hh(st.width,st.height,S.format,S.type);for(const K of S.layerUpdates){const xt=st.data.subarray(K*X/st.data.BYTES_PER_ELEMENT,(K+1)*X/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,st.width,st.height,1,wt,Ft,xt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,wt,Ft,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,st.width,st.height,st.depth,0,wt,Ft,st.data);else if(S.isData3DTexture)qt?(fe&&e.texStorage3D(i.TEXTURE_3D,pt,Bt,st.width,st.height,st.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,wt,Ft,st.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,st.width,st.height,st.depth,0,wt,Ft,st.data);else if(S.isFramebufferTexture){if(fe)if(qt)e.texStorage2D(i.TEXTURE_2D,pt,Bt,st.width,st.height);else{let X=st.width,K=st.height;for(let xt=0;xt<pt;xt++)e.texImage2D(i.TEXTURE_2D,xt,Bt,X,K,0,wt,Ft,null),X>>=1,K>>=1}}else if(Kt.length>0){if(qt&&fe){const X=Mt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,pt,Bt,X.width,X.height)}for(let X=0,K=Kt.length;X<K;X++)Et=Kt[X],qt?U&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,wt,Ft,Et):e.texImage2D(i.TEXTURE_2D,X,Bt,wt,Ft,Et);S.generateMipmaps=!1}else if(qt){if(fe){const X=Mt(st);e.texStorage2D(i.TEXTURE_2D,pt,Bt,X.width,X.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Ft,st)}else e.texImage2D(i.TEXTURE_2D,0,Bt,wt,Ft,st);g(S)&&p(q),Ct.__version=Y.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ot(A,S,F){if(S.image.length!==6)return;const q=ie(A,S),Q=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+F);const Y=n.get(Q);if(Q.version!==Y.__version||q===!0){e.activeTexture(i.TEXTURE0+F);const Ct=Jt.getPrimaries(Jt.workingColorSpace),ft=S.colorSpace===pi?null:Jt.getPrimaries(S.colorSpace),bt=S.colorSpace===pi||Ct===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const jt=S.isCompressedTexture||S.image[0].isCompressedTexture,st=S.image[0]&&S.image[0].isDataTexture,wt=[];for(let K=0;K<6;K++)!jt&&!st?wt[K]=v(S.image[K],!0,s.maxCubemapSize):wt[K]=st?S.image[K].image:S.image[K],wt[K]=kt(S,wt[K]);const Ft=wt[0],Bt=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),Kt=x(S.internalFormat,Bt,Et,S.colorSpace),qt=S.isVideoTexture!==!0,fe=Y.__version===void 0||q===!0,U=Q.dataReady;let pt=R(S,Ft);Gt(i.TEXTURE_CUBE_MAP,S);let X;if(jt){qt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Kt,Ft.width,Ft.height);for(let K=0;K<6;K++){X=wt[K].mipmaps;for(let xt=0;xt<X.length;xt++){const mt=X[xt];S.format!==_n?Bt!==null?qt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt,0,0,mt.width,mt.height,Bt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt,Kt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt,0,0,mt.width,mt.height,Bt,Et,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt,Kt,mt.width,mt.height,0,Bt,Et,mt.data)}}}else{if(X=S.mipmaps,qt&&fe){X.length>0&&pt++;const K=Mt(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Kt,K.width,K.height)}for(let K=0;K<6;K++)if(st){qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,wt[K].width,wt[K].height,Bt,Et,wt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Kt,wt[K].width,wt[K].height,0,Bt,Et,wt[K].data);for(let xt=0;xt<X.length;xt++){const Wt=X[xt].image[K].image;qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt+1,0,0,Wt.width,Wt.height,Bt,Et,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt+1,Kt,Wt.width,Wt.height,0,Bt,Et,Wt.data)}}else{qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Bt,Et,wt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Kt,Bt,Et,wt[K]);for(let xt=0;xt<X.length;xt++){const mt=X[xt];qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt+1,0,0,Bt,Et,mt.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt+1,Kt,Bt,Et,mt.image[K])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),Y.__version=Q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function At(A,S,F,q,Q,Y){const Ct=r.convert(F.format,F.colorSpace),ft=r.convert(F.type),bt=x(F.internalFormat,Ct,ft,F.colorSpace),jt=n.get(S),st=n.get(F);if(st.__renderTarget=S,!jt.__hasExternalTextures){const wt=Math.max(1,S.width>>Y),Ft=Math.max(1,S.height>>Y);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,bt,wt,Ft,S.depth,0,Ct,ft,null):e.texImage2D(Q,Y,bt,wt,Ft,0,Ct,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),St(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Q,st.__webglTexture,0,nt(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Q,st.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(A,S,F){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){const q=S.depthTexture,Q=q&&q.isDepthTexture?q.type:null,Y=_(S.stencilBuffer,Q),Ct=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=nt(S);St(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,Y,S.width,S.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,Y,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Y,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,A)}else{const q=S.textures;for(let Q=0;Q<q.length;Q++){const Y=q[Q],Ct=r.convert(Y.format,Y.colorSpace),ft=r.convert(Y.type),bt=x(Y.internalFormat,Ct,ft,Y.colorSpace),jt=nt(S);F&&St(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,bt,S.width,S.height):St(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,bt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,bt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),j(S.depthTexture,0);const Q=q.__webglTexture,Y=nt(S);if(S.depthTexture.format===ys)St(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(S.depthTexture.format===Ls)St(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ht(A){const S=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const q=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){const Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=q}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ut(S.__webglFramebuffer,A)}else if(F){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=i.createRenderbuffer(),ct(S.__webglDepthbuffer[q],A,!1);else{const Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ct(S.__webglDepthbuffer,A,!1);else{const q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(A,S,F){const q=n.get(A);S!==void 0&&At(q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ht(A)}function Qt(A){const S=A.texture,F=n.get(A),q=n.get(S);A.addEventListener("dispose",C);const Q=A.textures,Y=A.isWebGLCubeRenderTarget===!0,Ct=Q.length>1;if(Ct||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=S.version,a.memory.textures++),Y){F.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[ft]=[];for(let bt=0;bt<S.mipmaps.length;bt++)F.__webglFramebuffer[ft][bt]=i.createFramebuffer()}else F.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let ft=0;ft<S.mipmaps.length;ft++)F.__webglFramebuffer[ft]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let ft=0,bt=Q.length;ft<bt;ft++){const jt=n.get(Q[ft]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&St(A)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ft=0;ft<Q.length;ft++){const bt=Q[ft];F.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ft]);const jt=r.convert(bt.format,bt.colorSpace),st=r.convert(bt.type),wt=x(bt.internalFormat,jt,st,bt.colorSpace,A.isXRRenderTarget===!0),Ft=nt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,wt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,F.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(F.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,S);for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)At(F.__webglFramebuffer[ft][bt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt);else At(F.__webglFramebuffer[ft],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let ft=0,bt=Q.length;ft<bt;ft++){const jt=Q[ft],st=n.get(jt);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),Gt(i.TEXTURE_2D,jt),At(F.__webglFramebuffer,A,jt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),g(jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ft=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,q.__webglTexture),Gt(ft,S),S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)At(F.__webglFramebuffer[bt],A,S,i.COLOR_ATTACHMENT0,ft,bt);else At(F.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,ft,0);g(S)&&p(ft),e.unbindTexture()}A.depthBuffer&&Ht(A)}function J(A){const S=A.textures;for(let F=0,q=S.length;F<q;F++){const Q=S[F];if(g(Q)){const Y=y(A),Ct=n.get(Q).__webglTexture;e.bindTexture(Y,Ct),p(Y),e.unbindTexture()}}}const at=[],P=[];function Dt(A){if(A.samples>0){if(St(A)===!1){const S=A.textures,F=A.width,q=A.height;let Q=i.COLOR_BUFFER_BIT;const Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(A),ft=S.length>1;if(ft)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[bt]);const jt=n.get(S[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,F,q,0,0,F,q,Q,i.NEAREST),l===!0&&(at.length=0,P.length=0,at.push(i.COLOR_ATTACHMENT0+bt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(at.push(Y),P.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[bt]);const jt=n.get(S[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function nt(A){return Math.min(s.maxSamples,A.samples)}function St(A){const S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ht(A){const S=a.render.frame;c.get(A)!==S&&(c.set(A,S),A.update())}function kt(A,S){const F=A.colorSpace,q=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==Ns&&F!==pi&&(Jt.getTransfer(F)===ce?(q!==_n||Q!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),S}function Mt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=j,this.setTexture2DArray=G,this.setTexture3D=it,this.setTextureCube=W,this.rebindTextures=Ot,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=At,this.useMultisampledRTT=St}function Tv(i,t){function e(n,s=pi){let r;const a=Jt.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return i.BYTE;if(n===bu)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===wu)return i.ALPHA;if(n===Eu)return i.RGB;if(n===_n)return i.RGBA;if(n===Tu)return i.LUMINANCE;if(n===Au)return i.LUMINANCE_ALPHA;if(n===ys)return i.DEPTH_COMPONENT;if(n===Ls)return i.DEPTH_STENCIL;if(n===kl)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===Cu)return i.RG;if(n===zl)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===sa||n===ra||n===aa||n===oa)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Go||n===Wo||n===Xo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$o||n===qo||n===Yo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$o||n===qo)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jo||n===Zo||n===Ko||n===Jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ko)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===la||n===cl||n===hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===la)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ru||n===ul||n===dl||n===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===la)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Av extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class He extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cv={type:"move"};class mo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(h,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,m=.005;h.inputState.pinching&&d>f+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new He;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pv=`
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

}`;class Lv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ve,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ye({vertexShader:Rv,fragmentShader:Pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dv extends ks{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,m=null;const v=new Lv,g=e.getContextAttributes();let p=null,y=null;const x=[],_=[],R=new et;let T=null;const C=new ze;C.viewport=new ue;const I=new ze;I.viewport=new ue;const w=[C,I],b=new Av;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ot=x[Z];return ot===void 0&&(ot=new mo,x[Z]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Z){let ot=x[Z];return ot===void 0&&(ot=new mo,x[Z]=ot),ot.getGripSpace()},this.getHand=function(Z){let ot=x[Z];return ot===void 0&&(ot=new mo,x[Z]=ot),ot.getHandSpace()};function z(Z){const ot=_.indexOf(Z.inputSource);if(ot===-1)return;const At=x[ot];At!==void 0&&(At.update(Z.inputSource,Z.frame,h||a),At.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<x.length;Z++){const ot=_[Z];ot!==null&&(_[Z]=null,x[Z].disconnect(ot))}L=null,O=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,y=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const ot={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Mn(f.framebufferWidth,f.framebufferHeight,{format:_n,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ot=null,At=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=g.stencil?Ls:ys,At=g.stencil?Ps:Hi);const Ut={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Mn(d.textureWidth,d.textureHeight,{format:_n,type:Zn,depthTexture:new Wu(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function j(Z){for(let ot=0;ot<Z.removed.length;ot++){const At=Z.removed[ot],ct=_.indexOf(At);ct>=0&&(_[ct]=null,x[ct].disconnect(At))}for(let ot=0;ot<Z.added.length;ot++){const At=Z.added[ot];let ct=_.indexOf(At);if(ct===-1){for(let Ht=0;Ht<x.length;Ht++)if(Ht>=_.length){_.push(At),ct=Ht;break}else if(_[Ht]===null){_[Ht]=At,ct=Ht;break}if(ct===-1)break}const Ut=x[ct];Ut&&Ut.connect(At)}}const G=new D,it=new D;function W(Z,ot,At){G.setFromMatrixPosition(ot.matrixWorld),it.setFromMatrixPosition(At.matrixWorld);const ct=G.distanceTo(it),Ut=ot.projectionMatrix.elements,Ht=At.projectionMatrix.elements,Ot=Ut[14]/(Ut[10]-1),Qt=Ut[14]/(Ut[10]+1),J=(Ut[9]+1)/Ut[5],at=(Ut[9]-1)/Ut[5],P=(Ut[8]-1)/Ut[0],Dt=(Ht[8]+1)/Ht[0],nt=Ot*P,St=Ot*Dt,ht=ct/(-P+Dt),kt=ht*-P;if(ot.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(kt),Z.translateZ(ht),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ut[10]===-1)Z.projectionMatrix.copy(ot.projectionMatrix),Z.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const Mt=Ot+ht,A=Qt+ht,S=nt-kt,F=St+(ct-kt),q=J*Qt/A*Mt,Q=at*Qt/A*Mt;Z.projectionMatrix.makePerspective(S,F,q,Q,Mt,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ut(Z,ot){ot===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ot.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ot=Z.near,At=Z.far;v.texture!==null&&(v.depthNear>0&&(ot=v.depthNear),v.depthFar>0&&(At=v.depthFar)),b.near=I.near=C.near=ot,b.far=I.far=C.far=At,(L!==b.near||O!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,O=b.far),C.layers.mask=Z.layers.mask|2,I.layers.mask=Z.layers.mask|4,b.layers.mask=C.layers.mask|I.layers.mask;const ct=Z.parent,Ut=b.cameras;ut(b,ct);for(let Ht=0;Ht<Ut.length;Ht++)ut(Ut[Ht],ct);Ut.length===2?W(b,C,I):b.projectionMatrix.copy(C.projectionMatrix),yt(Z,b,ct)};function yt(Z,ot,At){At===null?Z.matrix.copy(ot.matrixWorld):(Z.matrix.copy(At.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ot.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ot.projectionMatrix),Z.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=fa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let Tt=null;function Gt(Z,ot){if(c=ot.getViewerPose(h||a),m=ot,c!==null){const At=c.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ct=!1;At.length!==b.cameras.length&&(b.cameras.length=0,ct=!0);for(let Ht=0;Ht<At.length;Ht++){const Ot=At[Ht];let Qt=null;if(f!==null)Qt=f.getViewport(Ot);else{const at=u.getViewSubImage(d,Ot);Qt=at.viewport,Ht===0&&(t.setRenderTargetTextures(y,at.colorTexture,d.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(y))}let J=w[Ht];J===void 0&&(J=new ze,J.layers.enable(Ht),J.viewport=new ue,w[Ht]=J),J.matrix.fromArray(Ot.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Ot.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Ht===0&&(b.matrix.copy(J.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ct===!0&&b.cameras.push(J)}const Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){const Ht=u.getDepthInformation(At[0]);Ht&&Ht.isValid&&Ht.texture&&v.init(t,Ht,s.renderState)}}for(let At=0;At<x.length;At++){const ct=_[At],Ut=x[At];ct!==null&&Ut!==void 0&&Ut.update(ct,ot,h||a)}Tt&&Tt(Z,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),m=null}const ie=new Gu;ie.setAnimationLoop(Gt),this.setAnimationLoop=function(Z){Tt=Z},this.dispose=function(){}}}const Ri=new In,Iv=new oe;function Uv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Bu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),c(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,x):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ae&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ae&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,_=y.envMapRotation;x&&(g.envMap.value=x,Ri.copy(_),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),g.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(Ri)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ae&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nv(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function h(y,x){let _=s[y.id];_===void 0&&(m(y),_=c(y),s[y.id]=_,y.addEventListener("dispose",g));const R=x.program;n.updateUBOMapping(y,R);const T=t.render.frame;r[y.id]!==T&&(d(y),r[y.id]=T)}function c(y){const x=u();y.__bindingPointIndex=x;const _=i.createBuffer(),R=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=s[y.id],_=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,C=_.length;T<C;T++){const I=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,b=I.length;w<b;w++){const L=I[w];if(f(L,T,w,R)===!0){const O=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let V=0;for(let j=0;j<z.length;j++){const G=z[j],it=v(G);typeof G=="number"||typeof G=="boolean"?(L.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,O+V,L.__data)):G.isMatrix3?(L.__data[0]=G.elements[0],L.__data[1]=G.elements[1],L.__data[2]=G.elements[2],L.__data[3]=0,L.__data[4]=G.elements[3],L.__data[5]=G.elements[4],L.__data[6]=G.elements[5],L.__data[7]=0,L.__data[8]=G.elements[6],L.__data[9]=G.elements[7],L.__data[10]=G.elements[8],L.__data[11]=0):(G.toArray(L.__data,V),V+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,x,_,R){const T=y.value,C=x+"_"+_;if(R[C]===void 0)return typeof T=="number"||typeof T=="boolean"?R[C]=T:R[C]=T.clone(),!0;{const I=R[C];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return R[C]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function m(y){const x=y.uniforms;let _=0;const R=16;for(let C=0,I=x.length;C<I;C++){const w=Array.isArray(x[C])?x[C]:[x[C]];for(let b=0,L=w.length;b<L;b++){const O=w[b],z=Array.isArray(O.value)?O.value:[O.value];for(let V=0,j=z.length;V<j;V++){const G=z[V],it=v(G),W=_%R,ut=W%it.boundary,yt=W+ut;_+=ut,yt!==0&&R-yt<it.storage&&(_+=R-yt),O.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=it.storage}}}const T=_%R;return T>0&&(_+=R-T),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}class kv{constructor(t={}){const{canvas:e=Ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this.toneMapping=yi,this.toneMappingExposure=1;const _=this;let R=!1,T=0,C=0,I=null,w=-1,b=null;const L=new ue,O=new ue;let z=null;const V=new vt(0);let j=0,G=e.width,it=e.height,W=1,ut=null,yt=null;const Tt=new ue(0,0,G,it),Gt=new ue(0,0,G,it);let ie=!1;const Z=new Bl;let ot=!1,At=!1;const ct=new oe,Ut=new oe,Ht=new D,Ot=new ue,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function at(){return I===null?W:1}let P=n;function Dt(E,N){return e.getContext(E,N)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ll}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),P===null){const N="webgl2";if(P=Dt(N,E),P===null)throw Dt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let nt,St,ht,kt,Mt,A,S,F,q,Q,Y,Ct,ft,bt,jt,st,wt,Ft,Bt,Et,Kt,qt,fe,U;function pt(){nt=new H0(P),nt.init(),qt=new Tv(P,nt),St=new N0(P,nt,t,qt),ht=new Sv(P,nt),St.reverseDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),kt=new W0(P),Mt=new lv,A=new Ev(P,nt,ht,Mt,St,qt,kt),S=new F0(_),F=new B0(_),q=new Kf(P),fe=new I0(P,q),Q=new V0(P,q,kt,fe),Y=new $0(P,Q,q,kt),Bt=new X0(P,St,A),st=new k0(Mt),Ct=new ov(_,S,F,nt,St,fe,st),ft=new Uv(_,Mt),bt=new hv,jt=new gv(nt),Ft=new D0(_,S,F,ht,Y,f,l),wt=new Mv(_,Y,St),U=new Nv(P,kt,St,ht),Et=new U0(P,nt,kt),Kt=new G0(P,nt,kt),kt.programs=Ct.programs,_.capabilities=St,_.extensions=nt,_.properties=Mt,_.renderLists=bt,_.shadowMap=wt,_.state=ht,_.info=kt}pt();const X=new Dv(_,P);this.xr=X,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=nt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=nt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(G,it,!1))},this.getSize=function(E){return E.set(G,it)},this.setSize=function(E,N,B=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,it=N,e.width=Math.floor(E*W),e.height=Math.floor(N*W),B===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(G*W,it*W).floor()},this.setDrawingBufferSize=function(E,N,B){G=E,it=N,W=B,e.width=Math.floor(E*B),e.height=Math.floor(N*B),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(Tt)},this.setViewport=function(E,N,B,H){E.isVector4?Tt.set(E.x,E.y,E.z,E.w):Tt.set(E,N,B,H),ht.viewport(L.copy(Tt).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(Gt)},this.setScissor=function(E,N,B,H){E.isVector4?Gt.set(E.x,E.y,E.z,E.w):Gt.set(E,N,B,H),ht.scissor(O.copy(Gt).multiplyScalar(W).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(E){ht.setScissorTest(ie=E)},this.setOpaqueSort=function(E){ut=E},this.setTransparentSort=function(E){yt=E},this.getClearColor=function(E){return E.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(E=!0,N=!0,B=!0){let H=0;if(E){let k=!1;if(I!==null){const lt=I.texture.format;k=lt===Ol||lt===zl||lt===Fl}if(k){const lt=I.texture.type,gt=lt===Zn||lt===Hi||lt===or||lt===Ps||lt===Ul||lt===Nl,Rt=Ft.getClearColor(),Pt=Ft.getClearAlpha(),Vt=Rt.r,Xt=Rt.g,Lt=Rt.b;gt?(m[0]=Vt,m[1]=Xt,m[2]=Lt,m[3]=Pt,P.clearBufferuiv(P.COLOR,0,m)):(v[0]=Vt,v[1]=Xt,v[2]=Lt,v[3]=Pt,P.clearBufferiv(P.COLOR,0,v))}else H|=P.COLOR_BUFFER_BIT}N&&(H|=P.DEPTH_BUFFER_BIT),B&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),bt.dispose(),jt.dispose(),Mt.dispose(),S.dispose(),F.dispose(),Y.dispose(),fe.dispose(),U.dispose(),Ct.dispose(),X.dispose(),X.removeEventListener("sessionstart",oc),X.removeEventListener("sessionend",lc),Si.stop()};function K(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=kt.autoReset,N=wt.enabled,B=wt.autoUpdate,H=wt.needsUpdate,k=wt.type;pt(),kt.autoReset=E,wt.enabled=N,wt.autoUpdate=B,wt.needsUpdate=H,wt.type=k}function mt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Wt(E){const N=E.target;N.removeEventListener("dispose",Wt),xe(N)}function xe(E){Ie(E),Mt.remove(E)}function Ie(E){const N=Mt.get(E).programs;N!==void 0&&(N.forEach(function(B){Ct.releaseProgram(B)}),E.isShaderMaterial&&Ct.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,B,H,k,lt){N===null&&(N=Qt);const gt=k.isMesh&&k.matrixWorld.determinant()<0,Rt=kd(E,N,B,H,k);ht.setMaterial(H,gt);let Pt=B.index,Vt=1;if(H.wireframe===!0){if(Pt=Q.getWireframeAttribute(B),Pt===void 0)return;Vt=2}const Xt=B.drawRange,Lt=B.attributes.position;let te=Xt.start*Vt,pe=(Xt.start+Xt.count)*Vt;lt!==null&&(te=Math.max(te,lt.start*Vt),pe=Math.min(pe,(lt.start+lt.count)*Vt)),Pt!==null?(te=Math.max(te,0),pe=Math.min(pe,Pt.count)):Lt!=null&&(te=Math.max(te,0),pe=Math.min(pe,Lt.count));const me=pe-te;if(me<0||me===1/0)return;fe.setup(k,H,Rt,B,Pt);let je,se=Et;if(Pt!==null&&(je=q.get(Pt),se=Kt,se.setIndex(je)),k.isMesh)H.wireframe===!0?(ht.setLineWidth(H.wireframeLinewidth*at()),se.setMode(P.LINES)):se.setMode(P.TRIANGLES);else if(k.isLine){let It=H.linewidth;It===void 0&&(It=1),ht.setLineWidth(It*at()),k.isLineSegments?se.setMode(P.LINES):k.isLineLoop?se.setMode(P.LINE_LOOP):se.setMode(P.LINE_STRIP)}else k.isPoints?se.setMode(P.POINTS):k.isSprite&&se.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)se.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))se.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const It=k._multiDrawStarts,kn=k._multiDrawCounts,re=k._multiDrawCount,mn=Pt?q.get(Pt).bytesPerElement:1,$i=Mt.get(H).currentProgram.getUniforms();for(let tn=0;tn<re;tn++)$i.setValue(P,"_gl_DrawID",tn),se.render(It[tn]/mn,kn[tn])}else if(k.isInstancedMesh)se.renderInstances(te,me,k.count);else if(B.isInstancedBufferGeometry){const It=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,kn=Math.min(B.instanceCount,It);se.renderInstances(te,me,kn)}else se.render(te,me)};function le(E,N,B){E.transparent===!0&&E.side===Ke&&E.forceSinglePass===!1?(E.side=Ae,E.needsUpdate=!0,xr(E,N,B),E.side=Mi,E.needsUpdate=!0,xr(E,N,B),E.side=Ke):xr(E,N,B)}this.compile=function(E,N,B=null){B===null&&(B=E),p=jt.get(B),p.init(N),x.push(p),B.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==B&&E.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const H=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const lt=k.material;if(lt)if(Array.isArray(lt))for(let gt=0;gt<lt.length;gt++){const Rt=lt[gt];le(Rt,B,k),H.add(Rt)}else le(lt,B,k),H.add(lt)}),x.pop(),p=null,H},this.compileAsync=function(E,N,B=null){const H=this.compile(E,N,B);return new Promise(k=>{function lt(){if(H.forEach(function(gt){Mt.get(gt).currentProgram.isReady()&&H.delete(gt)}),H.size===0){k(E);return}setTimeout(lt,10)}nt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let pn=null;function Nn(E){pn&&pn(E)}function oc(){Si.stop()}function lc(){Si.start()}const Si=new Gu;Si.setAnimationLoop(Nn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(E){pn=E,X.setAnimationLoop(E),E===null?Si.stop():Si.start()},X.addEventListener("sessionstart",oc),X.addEventListener("sessionend",lc),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,N,I),p=jt.get(E,x.length),p.init(N),x.push(p),Ut.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Z.setFromProjectionMatrix(Ut),At=this.localClippingEnabled,ot=st.init(this.clippingPlanes,At),g=bt.get(E,y.length),g.init(),y.push(g),X.enabled===!0&&X.isPresenting===!0){const lt=_.xr.getDepthSensingMesh();lt!==null&&za(lt,N,-1/0,_.sortObjects)}za(E,N,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(ut,yt),J=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,J&&Ft.addToRenderList(g,E),this.info.render.frame++,ot===!0&&st.beginShadows();const B=p.state.shadowsArray;wt.render(B,E,N),ot===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=g.opaque,k=g.transmissive;if(p.setupLights(),N.isArrayCamera){const lt=N.cameras;if(k.length>0)for(let gt=0,Rt=lt.length;gt<Rt;gt++){const Pt=lt[gt];hc(H,k,E,Pt)}J&&Ft.render(E);for(let gt=0,Rt=lt.length;gt<Rt;gt++){const Pt=lt[gt];cc(g,E,Pt,Pt.viewport)}}else k.length>0&&hc(H,k,E,N),J&&Ft.render(E),cc(g,E,N);I!==null&&(A.updateMultisampleRenderTarget(I),A.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(_,E,N),fe.resetDefaultState(),w=-1,b=null,x.pop(),x.length>0?(p=x[x.length-1],ot===!0&&st.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function za(E,N,B,H){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)B=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){H&&Ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ut);const gt=Y.update(E),Rt=E.material;Rt.visible&&g.push(E,gt,Rt,B,Ot.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){const gt=Y.update(E),Rt=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ot.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ot.copy(gt.boundingSphere.center)),Ot.applyMatrix4(E.matrixWorld).applyMatrix4(Ut)),Array.isArray(Rt)){const Pt=gt.groups;for(let Vt=0,Xt=Pt.length;Vt<Xt;Vt++){const Lt=Pt[Vt],te=Rt[Lt.materialIndex];te&&te.visible&&g.push(E,gt,te,B,Ot.z,Lt)}}else Rt.visible&&g.push(E,gt,Rt,B,Ot.z,null)}}const lt=E.children;for(let gt=0,Rt=lt.length;gt<Rt;gt++)za(lt[gt],N,B,H)}function cc(E,N,B,H){const k=E.opaque,lt=E.transmissive,gt=E.transparent;p.setupLightsView(B),ot===!0&&st.setGlobalState(_.clippingPlanes,B),H&&ht.viewport(L.copy(H)),k.length>0&&vr(k,N,B),lt.length>0&&vr(lt,N,B),gt.length>0&&vr(gt,N,B),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function hc(E,N,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Mn(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?qn:Zn,minFilter:zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const lt=p.state.transmissionRenderTarget[H.id],gt=H.viewport||L;lt.setSize(gt.z,gt.w);const Rt=_.getRenderTarget();_.setRenderTarget(lt),_.getClearColor(V),j=_.getClearAlpha(),j<1&&_.setClearColor(16777215,.5),_.clear(),J&&Ft.render(B);const Pt=_.toneMapping;_.toneMapping=yi;const Vt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),ot===!0&&st.setGlobalState(_.clippingPlanes,H),vr(E,B,H),A.updateMultisampleRenderTarget(lt),A.updateRenderTargetMipmap(lt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Lt=0,te=N.length;Lt<te;Lt++){const pe=N[Lt],me=pe.object,je=pe.geometry,se=pe.material,It=pe.group;if(se.side===Ke&&me.layers.test(H.layers)){const kn=se.side;se.side=Ae,se.needsUpdate=!0,uc(me,B,H,je,se,It),se.side=kn,se.needsUpdate=!0,Xt=!0}}Xt===!0&&(A.updateMultisampleRenderTarget(lt),A.updateRenderTargetMipmap(lt))}_.setRenderTarget(Rt),_.setClearColor(V,j),Vt!==void 0&&(H.viewport=Vt),_.toneMapping=Pt}function vr(E,N,B){const H=N.isScene===!0?N.overrideMaterial:null;for(let k=0,lt=E.length;k<lt;k++){const gt=E[k],Rt=gt.object,Pt=gt.geometry,Vt=H===null?gt.material:H,Xt=gt.group;Rt.layers.test(B.layers)&&uc(Rt,N,B,Pt,Vt,Xt)}}function uc(E,N,B,H,k,lt){E.onBeforeRender(_,N,B,H,k,lt),E.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(_,N,B,H,E,lt),k.transparent===!0&&k.side===Ke&&k.forceSinglePass===!1?(k.side=Ae,k.needsUpdate=!0,_.renderBufferDirect(B,N,H,k,E,lt),k.side=Mi,k.needsUpdate=!0,_.renderBufferDirect(B,N,H,k,E,lt),k.side=Ke):_.renderBufferDirect(B,N,H,k,E,lt),E.onAfterRender(_,N,B,H,k,lt)}function xr(E,N,B){N.isScene!==!0&&(N=Qt);const H=Mt.get(E),k=p.state.lights,lt=p.state.shadowsArray,gt=k.state.version,Rt=Ct.getParameters(E,k.state,lt,N,B),Pt=Ct.getProgramCacheKey(Rt);let Vt=H.programs;H.environment=E.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(E.isMeshStandardMaterial?F:S).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Vt===void 0&&(E.addEventListener("dispose",Wt),Vt=new Map,H.programs=Vt);let Xt=Vt.get(Pt);if(Xt!==void 0){if(H.currentProgram===Xt&&H.lightsStateVersion===gt)return fc(E,Rt),Xt}else Rt.uniforms=Ct.getUniforms(E),E.onBeforeCompile(Rt,_),Xt=Ct.acquireProgram(Rt,Pt),Vt.set(Pt,Xt),H.uniforms=Rt.uniforms;const Lt=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=st.uniform),fc(E,Rt),H.needsLights=zd(E),H.lightsStateVersion=gt,H.needsLights&&(Lt.ambientLightColor.value=k.state.ambient,Lt.lightProbe.value=k.state.probe,Lt.directionalLights.value=k.state.directional,Lt.directionalLightShadows.value=k.state.directionalShadow,Lt.spotLights.value=k.state.spot,Lt.spotLightShadows.value=k.state.spotShadow,Lt.rectAreaLights.value=k.state.rectArea,Lt.ltc_1.value=k.state.rectAreaLTC1,Lt.ltc_2.value=k.state.rectAreaLTC2,Lt.pointLights.value=k.state.point,Lt.pointLightShadows.value=k.state.pointShadow,Lt.hemisphereLights.value=k.state.hemi,Lt.directionalShadowMap.value=k.state.directionalShadowMap,Lt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Lt.spotShadowMap.value=k.state.spotShadowMap,Lt.spotLightMatrix.value=k.state.spotLightMatrix,Lt.spotLightMap.value=k.state.spotLightMap,Lt.pointShadowMap.value=k.state.pointShadowMap,Lt.pointShadowMatrix.value=k.state.pointShadowMatrix),H.currentProgram=Xt,H.uniformsList=null,Xt}function dc(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=ca.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function fc(E,N){const B=Mt.get(E);B.outputColorSpace=N.outputColorSpace,B.batching=N.batching,B.batchingColor=N.batchingColor,B.instancing=N.instancing,B.instancingColor=N.instancingColor,B.instancingMorph=N.instancingMorph,B.skinning=N.skinning,B.morphTargets=N.morphTargets,B.morphNormals=N.morphNormals,B.morphColors=N.morphColors,B.morphTargetsCount=N.morphTargetsCount,B.numClippingPlanes=N.numClippingPlanes,B.numIntersection=N.numClipIntersection,B.vertexAlphas=N.vertexAlphas,B.vertexTangents=N.vertexTangents,B.toneMapping=N.toneMapping}function kd(E,N,B,H,k){N.isScene!==!0&&(N=Qt),A.resetTextureUnits();const lt=N.fog,gt=H.isMeshStandardMaterial?N.environment:null,Rt=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ns,Pt=(H.isMeshStandardMaterial?F:S).get(H.envMap||gt),Vt=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Xt=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!B.morphAttributes.position,te=!!B.morphAttributes.normal,pe=!!B.morphAttributes.color;let me=yi;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(me=_.toneMapping);const je=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,se=je!==void 0?je.length:0,It=Mt.get(H),kn=p.state.lights;if(ot===!0&&(At===!0||E!==b)){const an=E===b&&H.id===w;st.setState(H,E,an)}let re=!1;H.version===It.__version?(It.needsLights&&It.lightsStateVersion!==kn.state.version||It.outputColorSpace!==Rt||k.isBatchedMesh&&It.batching===!1||!k.isBatchedMesh&&It.batching===!0||k.isBatchedMesh&&It.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&It.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&It.instancing===!1||!k.isInstancedMesh&&It.instancing===!0||k.isSkinnedMesh&&It.skinning===!1||!k.isSkinnedMesh&&It.skinning===!0||k.isInstancedMesh&&It.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&It.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&It.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&It.instancingMorph===!1&&k.morphTexture!==null||It.envMap!==Pt||H.fog===!0&&It.fog!==lt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==st.numPlanes||It.numIntersection!==st.numIntersection)||It.vertexAlphas!==Vt||It.vertexTangents!==Xt||It.morphTargets!==Lt||It.morphNormals!==te||It.morphColors!==pe||It.toneMapping!==me||It.morphTargetsCount!==se)&&(re=!0):(re=!0,It.__version=H.version);let mn=It.currentProgram;re===!0&&(mn=xr(H,N,k));let $i=!1,tn=!1,Hs=!1;const ge=mn.getUniforms(),Sn=It.uniforms;if(ht.useProgram(mn.program)&&($i=!0,tn=!0,Hs=!0),H.id!==w&&(w=H.id,tn=!0),$i||b!==E){ht.buffers.depth.getReversed()?(ct.copy(E.projectionMatrix),Af(ct),Cf(ct),ge.setValue(P,"projectionMatrix",ct)):ge.setValue(P,"projectionMatrix",E.projectionMatrix),ge.setValue(P,"viewMatrix",E.matrixWorldInverse);const Qn=ge.map.cameraPosition;Qn!==void 0&&Qn.setValue(P,Ht.setFromMatrixPosition(E.matrixWorld)),St.logarithmicDepthBuffer&&ge.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ge.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,tn=!0,Hs=!0)}if(k.isSkinnedMesh){ge.setOptional(P,k,"bindMatrix"),ge.setOptional(P,k,"bindMatrixInverse");const an=k.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),ge.setValue(P,"boneTexture",an.boneTexture,A))}k.isBatchedMesh&&(ge.setOptional(P,k,"batchingTexture"),ge.setValue(P,"batchingTexture",k._matricesTexture,A),ge.setOptional(P,k,"batchingIdTexture"),ge.setValue(P,"batchingIdTexture",k._indirectTexture,A),ge.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&ge.setValue(P,"batchingColorTexture",k._colorsTexture,A));const Vs=B.morphAttributes;if((Vs.position!==void 0||Vs.normal!==void 0||Vs.color!==void 0)&&Bt.update(k,B,mn),(tn||It.receiveShadow!==k.receiveShadow)&&(It.receiveShadow=k.receiveShadow,ge.setValue(P,"receiveShadow",k.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Sn.envMap.value=Pt,Sn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(Sn.envMapIntensity.value=N.environmentIntensity),tn&&(ge.setValue(P,"toneMappingExposure",_.toneMappingExposure),It.needsLights&&Fd(Sn,Hs),lt&&H.fog===!0&&ft.refreshFogUniforms(Sn,lt),ft.refreshMaterialUniforms(Sn,H,W,it,p.state.transmissionRenderTarget[E.id]),ca.upload(P,dc(It),Sn,A)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ca.upload(P,dc(It),Sn,A),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ge.setValue(P,"center",k.center),ge.setValue(P,"modelViewMatrix",k.modelViewMatrix),ge.setValue(P,"normalMatrix",k.normalMatrix),ge.setValue(P,"modelMatrix",k.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const an=H.uniformsGroups;for(let Qn=0,ti=an.length;Qn<ti;Qn++){const pc=an[Qn];U.update(pc,mn),U.bind(pc,mn)}}return mn}function Fd(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function zd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,N,B){Mt.get(E.texture).__webglTexture=N,Mt.get(E.depthTexture).__webglTexture=B;const H=Mt.get(E);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=B===void 0,H.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){const B=Mt.get(E);B.__webglFramebuffer=N,B.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,B=0){I=E,T=N,C=B;let H=!0,k=null,lt=!1,gt=!1;if(E){const Pt=Mt.get(E);if(Pt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(Pt.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(Pt.__hasExternalTextures)A.rebindTextures(E,Mt.get(E.texture).__webglTexture,Mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Lt=E.depthTexture;if(Pt.__boundDepthTexture!==Lt){if(Lt!==null&&Mt.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}const Vt=E.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(gt=!0);const Xt=Mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xt[N])?k=Xt[N][B]:k=Xt[N],lt=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?k=Mt.get(E).__webglMultisampledFramebuffer:Array.isArray(Xt)?k=Xt[B]:k=Xt,L.copy(E.viewport),O.copy(E.scissor),z=E.scissorTest}else L.copy(Tt).multiplyScalar(W).floor(),O.copy(Gt).multiplyScalar(W).floor(),z=ie;if(ht.bindFramebuffer(P.FRAMEBUFFER,k)&&H&&ht.drawBuffers(E,k),ht.viewport(L),ht.scissor(O),ht.setScissorTest(z),lt){const Pt=Mt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,Pt.__webglTexture,B)}else if(gt){const Pt=Mt.get(E.texture),Vt=N||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pt.__webglTexture,B||0,Vt)}w=-1},this.readRenderTargetPixels=function(E,N,B,H,k,lt,gt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(Rt=Rt[gt]),Rt){ht.bindFramebuffer(P.FRAMEBUFFER,Rt);try{const Pt=E.texture,Vt=Pt.format,Xt=Pt.type;if(!St.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-H&&B>=0&&B<=E.height-k&&P.readPixels(N,B,H,k,qt.convert(Vt),qt.convert(Xt),lt)}finally{const Pt=I!==null?Mt.get(I).__webglFramebuffer:null;ht.bindFramebuffer(P.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,N,B,H,k,lt,gt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(Rt=Rt[gt]),Rt){const Pt=E.texture,Vt=Pt.format,Xt=Pt.type;if(!St.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-H&&B>=0&&B<=E.height-k){ht.bindFramebuffer(P.FRAMEBUFFER,Rt);const Lt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Lt),P.bufferData(P.PIXEL_PACK_BUFFER,lt.byteLength,P.STREAM_READ),P.readPixels(N,B,H,k,qt.convert(Vt),qt.convert(Xt),0);const te=I!==null?Mt.get(I).__webglFramebuffer:null;ht.bindFramebuffer(P.FRAMEBUFFER,te);const pe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Tf(P,pe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Lt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,lt),P.deleteBuffer(Lt),P.deleteSync(pe),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,B=0){E.isTexture!==!0&&(tr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);const H=Math.pow(2,-B),k=Math.floor(E.image.width*H),lt=Math.floor(E.image.height*H),gt=N!==null?N.x:0,Rt=N!==null?N.y:0;A.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,B,0,0,gt,Rt,k,lt),ht.unbindTexture()},this.copyTextureToTexture=function(E,N,B=null,H=null,k=0){E.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1],N=arguments[2],k=arguments[3]||0,B=null);let lt,gt,Rt,Pt,Vt,Xt,Lt,te,pe;const me=E.isCompressedTexture?E.mipmaps[k]:E.image;B!==null?(lt=B.max.x-B.min.x,gt=B.max.y-B.min.y,Rt=B.isBox3?B.max.z-B.min.z:1,Pt=B.min.x,Vt=B.min.y,Xt=B.isBox3?B.min.z:0):(lt=me.width,gt=me.height,Rt=me.depth||1,Pt=0,Vt=0,Xt=0),H!==null?(Lt=H.x,te=H.y,pe=H.z):(Lt=0,te=0,pe=0);const je=qt.convert(N.format),se=qt.convert(N.type);let It;N.isData3DTexture?(A.setTexture3D(N,0),It=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),It=P.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),It=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);const kn=P.getParameter(P.UNPACK_ROW_LENGTH),re=P.getParameter(P.UNPACK_IMAGE_HEIGHT),mn=P.getParameter(P.UNPACK_SKIP_PIXELS),$i=P.getParameter(P.UNPACK_SKIP_ROWS),tn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,me.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,me.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Pt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Vt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Xt);const Hs=E.isDataArrayTexture||E.isData3DTexture,ge=N.isDataArrayTexture||N.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Sn=Mt.get(E),Vs=Mt.get(N),an=Mt.get(Sn.__renderTarget),Qn=Mt.get(Vs.__renderTarget);ht.bindFramebuffer(P.READ_FRAMEBUFFER,an.__webglFramebuffer),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let ti=0;ti<Rt;ti++)Hs&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.get(E).__webglTexture,k,Xt+ti),E.isDepthTexture?(ge&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.get(N).__webglTexture,k,pe+ti),P.blitFramebuffer(Pt,Vt,lt,gt,Lt,te,lt,gt,P.DEPTH_BUFFER_BIT,P.NEAREST)):ge?P.copyTexSubImage3D(It,k,Lt,te,pe+ti,Pt,Vt,lt,gt):P.copyTexSubImage2D(It,k,Lt,te,pe+ti,Pt,Vt,lt,gt);ht.bindFramebuffer(P.READ_FRAMEBUFFER,null),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ge?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(It,k,Lt,te,pe,lt,gt,Rt,je,se,me.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(It,k,Lt,te,pe,lt,gt,Rt,je,me.data):P.texSubImage3D(It,k,Lt,te,pe,lt,gt,Rt,je,se,me):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,k,Lt,te,lt,gt,je,se,me.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,k,Lt,te,me.width,me.height,je,me.data):P.texSubImage2D(P.TEXTURE_2D,k,Lt,te,lt,gt,je,se,me);P.pixelStorei(P.UNPACK_ROW_LENGTH,kn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,re),P.pixelStorei(P.UNPACK_SKIP_PIXELS,mn),P.pixelStorei(P.UNPACK_SKIP_ROWS,$i),P.pixelStorei(P.UNPACK_SKIP_IMAGES,tn),k===0&&N.generateMipmaps&&P.generateMipmap(It),ht.unbindTexture()},this.copyTextureToTexture3D=function(E,N,B=null,H=null,k=0){return E.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,H=arguments[1]||null,E=arguments[2],N=arguments[3],k=arguments[4]||0),tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,B,H,k)},this.initRenderTarget=function(E){Mt.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){T=0,C=0,I=null,ht.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class Ra{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new vt(t),this.density=e}clone(){return new Ra(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ma extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Fv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=pl,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const We=new D;class ga{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Rn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ga(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Bi extends Xi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let os;const qs=new D,ls=new D,cs=new D,hs=new et,Ys=new et,ju=new oe,Br=new D,js=new D,Hr=new D,uh=new et,go=new et,dh=new et;class bs extends Me{constructor(t=new Bi){if(super(),this.isSprite=!0,this.type="Sprite",os===void 0){os=new we;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fv(e,5);os.setIndex([0,1,2,0,2,3]),os.setAttribute("position",new ga(n,3,0,!1)),os.setAttribute("uv",new ga(n,2,3,!1))}this.geometry=os,this.material=t,this.center=new et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ls.setFromMatrixScale(this.matrixWorld),ju.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),cs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ls.multiplyScalar(-cs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Vr(Br.set(-.5,-.5,0),cs,a,ls,s,r),Vr(js.set(.5,-.5,0),cs,a,ls,s,r),Vr(Hr.set(.5,.5,0),cs,a,ls,s,r),uh.set(0,0),go.set(1,0),dh.set(1,1);let o=t.ray.intersectTriangle(Br,js,Hr,!1,qs);if(o===null&&(Vr(js.set(-.5,.5,0),cs,a,ls,s,r),go.set(0,1),o=t.ray.intersectTriangle(Br,Hr,js,!1,qs),o===null))return;const l=t.ray.origin.distanceTo(qs);l<t.near||l>t.far||e.push({distance:l,point:qs.clone(),uv:un.getInterpolation(qs,Br,js,Hr,uh,go,dh,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Vr(i,t,e,n,s,r){hs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ys.x=r*hs.x-s*hs.y,Ys.y=s*hs.x+r*hs.y):Ys.copy(hs),i.copy(t),i.x+=Ys.x,i.y+=Ys.y,i.applyMatrix4(ju)}class zv extends Ve{constructor(t=null,e=1,n=1,s,r,a,o,l,h=rn,c=rn,u,d){super(null,a,o,l,h,c,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fh extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const us=new oe,ph=new oe,Gr=[],mh=new Gi,Ov=new oe,Zs=new Nt,Ks=new Wi;class gh extends Nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ov)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),mh.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(mh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),Ks.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),ph.multiplyMatrices(n,us),Zs.matrixWorld=ph,Zs.raycast(t,Gr);for(let a=0,o=Gr.length;a<o;a++){const l=Gr[a];l.instanceId=r,l.object=this,e.push(l)}Gr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zv(new Float32Array(s*this.count),s,this.count,kl,Ln));const r=this.morphTexture.source.data.data;let a=0;for(let h=0;h<n.length;h++)a+=n[h];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Bv extends Xi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const vh=new oe,vl=new Nu,Wr=new Wi,Xr=new D;class Hv extends Me{constructor(t=new we,e=new Bv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(s),Wr.radius+=r,t.ray.intersectsSphere(Wr)===!1)return;vh.copy(s).invert(),vl.copy(t.ray).applyMatrix4(vh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=d,v=f;m<v;m++){const g=h.getX(m);Xr.fromBufferAttribute(u,g),xh(Xr,g,l,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,v=f;m<v;m++)Xr.fromBufferAttribute(u,m),xh(Xr,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function xh(i,t,e,n,s,r,a){const o=vl.distanceSqToPoint(i);if(o<e){const l=new D;vl.closestPointToPoint(i,l),l.applyMatrix4(n);const h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Zu extends Ve{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const c=n[s],d=n[s+1]-c,f=(a-c)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new et:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,s=[],r=[],a=[],o=new D,l=new oe;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let h=Number.MAX_VALUE;const c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Fe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Fe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Gl extends Un{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new et){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Vv extends Gl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Wl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,u){let d=(a-r)/h-(o-r)/(h+c)+(o-a)/c,f=(o-a)/c-(l-a)/(c+u)+(l-o)/u;d*=c,f*=c,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const $r=new D,vo=new Wl,xo=new Wl,_o=new Wl;class Gv extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),h=$r);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=$r),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(h.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(c),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),vo.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,m,v,g),xo.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,m,v,g),_o.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,m,v,g)}else this.curveType==="catmullrom"&&(vo.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),xo.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),_o.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set(vo.calc(l),xo.calc(l),_o.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function _h(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Wv(i,t){const e=1-i;return e*e*t}function Xv(i,t){return 2*(1-i)*i*t}function $v(i,t){return i*i*t}function sr(i,t,e,n){return Wv(i,t)+Xv(i,e)+$v(i,n)}function qv(i,t){const e=1-i;return e*e*e*t}function Yv(i,t){const e=1-i;return 3*e*e*i*t}function jv(i,t){return 3*(1-i)*i*i*t}function Zv(i,t){return i*i*i*t}function rr(i,t,e,n,s){return qv(i,t)+Yv(i,e)+jv(i,n)+Zv(i,s)}class Ku extends Un{constructor(t=new et,e=new et,n=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new et){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rr(t,s.x,r.x,a.x,o.x),rr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Kv extends Un{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rr(t,s.x,r.x,a.x,o.x),rr(t,s.y,r.y,a.y,o.y),rr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ju extends Un{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jv extends Un{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends Un{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(sr(t,s.x,r.x,a.x),sr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qv extends Un{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(sr(t,s.x,r.x,a.x),sr(t,s.y,r.y,a.y),sr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class td extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(_h(o,l.x,h.x,c.x,u.x),_h(o,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new et().fromArray(s))}return this}}var xl=Object.freeze({__proto__:null,ArcCurve:Vv,CatmullRomCurve3:Gv,CubicBezierCurve:Ku,CubicBezierCurve3:Kv,EllipseCurve:Gl,LineCurve:Ju,LineCurve3:Jv,QuadraticBezierCurve:Qu,QuadraticBezierCurve3:Qv,SplineCurve:td});class tx extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){const c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new xl[s.type]().fromJSON(s))}return this}}class yh extends tx{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ju(this.currentPoint.clone(),new et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Qu(this.currentPoint.clone(),new et(t,e),new et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Ku(this.currentPoint.clone(),new et(t,e),new et(n,s),new et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new td(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const h=new Gl(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Xl extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],h=new D,c=new et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[d]/t+1)/2,c.y=(a[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Je extends we{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;s=Math.floor(s),r=Math.floor(r);const c=[],u=[],d=[],f=[];let m=0;const v=[],g=n/2;let p=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function y(){const _=new D,R=new D;let T=0;const C=(e-t)/n;for(let I=0;I<=r;I++){const w=[],b=I/r,L=b*(e-t)+t;for(let O=0;O<=s;O++){const z=O/s,V=z*l+o,j=Math.sin(V),G=Math.cos(V);R.x=L*j,R.y=-b*n+g,R.z=L*G,u.push(R.x,R.y,R.z),_.set(j,C,G).normalize(),d.push(_.x,_.y,_.z),f.push(z,1-b),w.push(m++)}v.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){const b=v[w][I],L=v[w+1][I],O=v[w+1][I+1],z=v[w][I+1];(t>0||w!==0)&&(c.push(b,L,z),T+=3),(e>0||w!==r-1)&&(c.push(L,O,z),T+=3)}h.addGroup(p,T,0),p+=T}function x(_){const R=m,T=new et,C=new D;let I=0;const w=_===!0?t:e,b=_===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),m++;const L=m;for(let O=0;O<=s;O++){const V=O/s*l+o,j=Math.cos(V),G=Math.sin(V);C.x=w*G,C.y=g*b,C.z=w*j,u.push(C.x,C.y,C.z),d.push(0,b,0),T.x=j*.5+.5,T.y=G*.5*b+.5,f.push(T.x,T.y),m++}for(let O=0;O<s;O++){const z=R+O,V=L+O;_===!0?c.push(V,V+1,z):c.push(V+1,V,z),I+=3}h.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $l extends Je{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new $l(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ql extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),h(n),c(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new D,_=new D,R=new D;for(let T=0;T<e.length;T+=3)f(e[T+0],x),f(e[T+1],_),f(e[T+2],R),l(x,_,R,y)}function l(y,x,_,R){const T=R+1,C=[];for(let I=0;I<=T;I++){C[I]=[];const w=y.clone().lerp(_,I/T),b=x.clone().lerp(_,I/T),L=T-I;for(let O=0;O<=L;O++)O===0&&I===T?C[I][O]=w:C[I][O]=w.clone().lerp(b,O/L)}for(let I=0;I<T;I++)for(let w=0;w<2*(T-I)-1;w++){const b=Math.floor(w/2);w%2===0?(d(C[I][b+1]),d(C[I+1][b]),d(C[I][b])):(d(C[I][b+1]),d(C[I+1][b+1]),d(C[I+1][b]))}}function h(y){const x=new D;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function c(){const y=new D;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const _=g(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;a.push(_,1-R)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){const x=a[y+0],_=a[y+2],R=a[y+4],T=Math.max(x,_,R),C=Math.min(x,_,R);T>.9&&C<.1&&(x<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,x){const _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function m(){const y=new D,x=new D,_=new D,R=new D,T=new et,C=new et,I=new et;for(let w=0,b=0;w<r.length;w+=9,b+=6){y.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),T.set(a[b+0],a[b+1]),C.set(a[b+2],a[b+3]),I.set(a[b+4],a[b+5]),R.copy(y).add(x).add(_).divideScalar(3);const L=g(R);v(T,b+0,y,L),v(C,b+2,x,L),v(I,b+4,_,L)}}function v(y,x,_,R){R<0&&y.x===1&&(a[x]=y.x-1),_.x===0&&_.z===0&&(a[x]=R/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ql(t.vertices,t.indices,t.radius,t.details)}}class ed extends yh{constructor(t){super(t),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new yh().fromJSON(s))}return this}}const ex={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=nd(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,h,c,u,d,f;if(n&&(r=ax(i,t,r,e)),i.length>80*e){o=h=i[0],l=c=i[1];for(let m=e;m<s;m+=e)u=i[m],d=i[m+1],u<o&&(o=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);f=Math.max(h-o,c-l),f=f!==0?32767/f:0}return cr(r,a,e,o,l,f,0),a}};function nd(i,t,e,n,s){let r,a;if(s===vx(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Mh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Mh(r,i[r],i[r+1],a);return a&&Pa(a,a.next)&&(ur(a),a=a.next),a}function Vi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Pa(e,e.next)||ve(e.prev,e,e.next)===0)){if(ur(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function cr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ux(i,n,s,r);let o=i,l,h;for(;i.prev!==i.next;){if(l=i.prev,h=i.next,r?ix(i,n,s,r):nx(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),ur(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=sx(Vi(i),t,e),cr(i,t,e,n,s,r,2)):a===2&&rx(i,t,e,n,s,r):cr(Vi(i),t,e,n,s,r,1);break}}}function nx(i){const t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,c=s<r?s<a?s:a:r<a?r:a,u=o<l?o<h?o:h:l<h?l:h,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>h?o:h:l>h?l:h;let m=n.next;for(;m!==t;){if(m.x>=c&&m.x<=d&&m.y>=u&&m.y<=f&&_s(s,o,r,l,a,h,m.x,m.y)&&ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ix(i,t,e,n){const s=i.prev,r=i,a=i.next;if(ve(s,r,a)>=0)return!1;const o=s.x,l=r.x,h=a.x,c=s.y,u=r.y,d=a.y,f=o<l?o<h?o:h:l<h?l:h,m=c<u?c<d?c:d:u<d?u:d,v=o>l?o>h?o:h:l>h?l:h,g=c>u?c>d?c:d:u>d?u:d,p=_l(f,m,t,e,n),y=_l(v,g,t,e,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=p&&_&&_.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&_s(o,c,l,u,h,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&_s(o,c,l,u,h,d,_.x,_.y)&&ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&_s(o,c,l,u,h,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&_s(o,c,l,u,h,d,_.x,_.y)&&ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function sx(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Pa(s,r)&&id(s,n,n.next,r)&&hr(s,r)&&hr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ur(n),ur(n.next),n=i=r),n=n.next}while(n!==i);return Vi(n)}function rx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&px(a,o)){let l=sd(a,o);a=Vi(a,a.next),l=Vi(l,l.next),cr(a,t,e,n,s,r,0),cr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ax(i,t,e,n){const s=[];let r,a,o,l,h;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,h=nd(i,o,l,n,!1),h===h.next&&(h.steiner=!0),s.push(fx(h));for(s.sort(ox),r=0;r<s.length;r++)e=lx(s[r],e);return e}function ox(i,t){return i.x-t.x}function lx(i,t){const e=cx(i,t);if(!e)return t;const n=sd(e,i);return Vi(n,n.next),Vi(e,e.next)}function cx(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,h=s.y;let c=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&_s(a<h?r:n,a,l,h,a<h?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),hr(e,i)&&(u<c||u===c&&(e.x>s.x||e.x===s.x&&hx(s,e)))&&(s=e,c=u)),e=e.next;while(e!==o);return s}function hx(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function ux(i,t,e,n){let s=i;do s.z===0&&(s.z=_l(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dx(s)}function dx(i){let t,e,n,s,r,a,o,l,h=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<h&&(o++,n=n.nextZ,!!n);t++);for(l=h;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(a>1);return i}function _l(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function _s(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function px(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!mx(i,t)&&(hr(i,t)&&hr(t,i)&&gx(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||Pa(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Pa(i,t){return i.x===t.x&&i.y===t.y}function id(i,t,e,n){const s=Yr(ve(i,t,e)),r=Yr(ve(i,t,n)),a=Yr(ve(e,n,i)),o=Yr(ve(e,n,t));return!!(s!==r&&a!==o||s===0&&qr(i,e,t)||r===0&&qr(i,n,t)||a===0&&qr(e,i,n)||o===0&&qr(e,t,n))}function qr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Yr(i){return i>0?1:i<0?-1:0}function mx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&id(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function hr(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function gx(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function sd(i,t){const e=new yl(i.i,i.x,i.y),n=new yl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Mh(i,t,e,n){const s=new yl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class ar{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ar.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];bh(t),Sh(n,t);let a=t.length;e.forEach(bh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Sh(n,e[l]);const o=ex.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function bh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Sh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Yl extends we{constructor(t=new ed([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const h=t[o];a(h)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function a(o){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:xx;let x,_=!1,R,T,C,I;p&&(x=p.getSpacedPoints(c),_=!0,d=!1,R=p.computeFrenetFrames(c,!1),T=new D,C=new D,I=new D),d||(g=0,f=0,m=0,v=0);const w=o.extractPoints(h);let b=w.shape;const L=w.holes;if(!ar.isClockWise(b)){b=b.reverse();for(let J=0,at=L.length;J<at;J++){const P=L[J];ar.isClockWise(P)&&(L[J]=P.reverse())}}const z=ar.triangulateShape(b,L),V=b;for(let J=0,at=L.length;J<at;J++){const P=L[J];b=b.concat(P)}function j(J,at,P){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(at,P)}const G=b.length,it=z.length;function W(J,at,P){let Dt,nt,St;const ht=J.x-at.x,kt=J.y-at.y,Mt=P.x-J.x,A=P.y-J.y,S=ht*ht+kt*kt,F=ht*A-kt*Mt;if(Math.abs(F)>Number.EPSILON){const q=Math.sqrt(S),Q=Math.sqrt(Mt*Mt+A*A),Y=at.x-kt/q,Ct=at.y+ht/q,ft=P.x-A/Q,bt=P.y+Mt/Q,jt=((ft-Y)*A-(bt-Ct)*Mt)/(ht*A-kt*Mt);Dt=Y+ht*jt-J.x,nt=Ct+kt*jt-J.y;const st=Dt*Dt+nt*nt;if(st<=2)return new et(Dt,nt);St=Math.sqrt(st/2)}else{let q=!1;ht>Number.EPSILON?Mt>Number.EPSILON&&(q=!0):ht<-Number.EPSILON?Mt<-Number.EPSILON&&(q=!0):Math.sign(kt)===Math.sign(A)&&(q=!0),q?(Dt=-kt,nt=ht,St=Math.sqrt(S)):(Dt=ht,nt=kt,St=Math.sqrt(S/2))}return new et(Dt/St,nt/St)}const ut=[];for(let J=0,at=V.length,P=at-1,Dt=J+1;J<at;J++,P++,Dt++)P===at&&(P=0),Dt===at&&(Dt=0),ut[J]=W(V[J],V[P],V[Dt]);const yt=[];let Tt,Gt=ut.concat();for(let J=0,at=L.length;J<at;J++){const P=L[J];Tt=[];for(let Dt=0,nt=P.length,St=nt-1,ht=Dt+1;Dt<nt;Dt++,St++,ht++)St===nt&&(St=0),ht===nt&&(ht=0),Tt[Dt]=W(P[Dt],P[St],P[ht]);yt.push(Tt),Gt=Gt.concat(Tt)}for(let J=0;J<g;J++){const at=J/g,P=f*Math.cos(at*Math.PI/2),Dt=m*Math.sin(at*Math.PI/2)+v;for(let nt=0,St=V.length;nt<St;nt++){const ht=j(V[nt],ut[nt],Dt);ct(ht.x,ht.y,-P)}for(let nt=0,St=L.length;nt<St;nt++){const ht=L[nt];Tt=yt[nt];for(let kt=0,Mt=ht.length;kt<Mt;kt++){const A=j(ht[kt],Tt[kt],Dt);ct(A.x,A.y,-P)}}}const ie=m+v;for(let J=0;J<G;J++){const at=d?j(b[J],Gt[J],ie):b[J];_?(C.copy(R.normals[0]).multiplyScalar(at.x),T.copy(R.binormals[0]).multiplyScalar(at.y),I.copy(x[0]).add(C).add(T),ct(I.x,I.y,I.z)):ct(at.x,at.y,0)}for(let J=1;J<=c;J++)for(let at=0;at<G;at++){const P=d?j(b[at],Gt[at],ie):b[at];_?(C.copy(R.normals[J]).multiplyScalar(P.x),T.copy(R.binormals[J]).multiplyScalar(P.y),I.copy(x[J]).add(C).add(T),ct(I.x,I.y,I.z)):ct(P.x,P.y,u/c*J)}for(let J=g-1;J>=0;J--){const at=J/g,P=f*Math.cos(at*Math.PI/2),Dt=m*Math.sin(at*Math.PI/2)+v;for(let nt=0,St=V.length;nt<St;nt++){const ht=j(V[nt],ut[nt],Dt);ct(ht.x,ht.y,u+P)}for(let nt=0,St=L.length;nt<St;nt++){const ht=L[nt];Tt=yt[nt];for(let kt=0,Mt=ht.length;kt<Mt;kt++){const A=j(ht[kt],Tt[kt],Dt);_?ct(A.x,A.y+x[c-1].y,x[c-1].x+P):ct(A.x,A.y,u+P)}}}Z(),ot();function Z(){const J=s.length/3;if(d){let at=0,P=G*at;for(let Dt=0;Dt<it;Dt++){const nt=z[Dt];Ut(nt[2]+P,nt[1]+P,nt[0]+P)}at=c+g*2,P=G*at;for(let Dt=0;Dt<it;Dt++){const nt=z[Dt];Ut(nt[0]+P,nt[1]+P,nt[2]+P)}}else{for(let at=0;at<it;at++){const P=z[at];Ut(P[2],P[1],P[0])}for(let at=0;at<it;at++){const P=z[at];Ut(P[0]+G*c,P[1]+G*c,P[2]+G*c)}}n.addGroup(J,s.length/3-J,0)}function ot(){const J=s.length/3;let at=0;At(V,at),at+=V.length;for(let P=0,Dt=L.length;P<Dt;P++){const nt=L[P];At(nt,at),at+=nt.length}n.addGroup(J,s.length/3-J,1)}function At(J,at){let P=J.length;for(;--P>=0;){const Dt=P;let nt=P-1;nt<0&&(nt=J.length-1);for(let St=0,ht=c+g*2;St<ht;St++){const kt=G*St,Mt=G*(St+1),A=at+Dt+kt,S=at+nt+kt,F=at+nt+Mt,q=at+Dt+Mt;Ht(A,S,F,q)}}}function ct(J,at,P){l.push(J),l.push(at),l.push(P)}function Ut(J,at,P){Ot(J),Ot(at),Ot(P);const Dt=s.length/3,nt=y.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);Qt(nt[0]),Qt(nt[1]),Qt(nt[2])}function Ht(J,at,P,Dt){Ot(J),Ot(at),Ot(Dt),Ot(at),Ot(P),Ot(Dt);const nt=s.length/3,St=y.generateSideWallUV(n,s,nt-6,nt-3,nt-2,nt-1);Qt(St[0]),Qt(St[1]),Qt(St[3]),Qt(St[1]),Qt(St[2]),Qt(St[3])}function Ot(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function Qt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _x(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new xl[s.type]().fromJSON(s)),new Yl(n,t.options)}}const xx={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],h=t[s*3],c=t[s*3+1];return[new et(r,a),new et(o,l),new et(h,c)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new et(a,1-l),new et(h,1-u),new et(d,1-m),new et(v,1-p)]:[new et(o,1-l),new et(c,1-u),new et(f,1-m),new et(g,1-p)]}};function _x(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class va extends ql{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new va(t.radius,t.detail)}}class dr extends we{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],h=[],c=[];let u=t;const d=(e-t)/s,f=new D,m=new et;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const p=r+g/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),h.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,c.push(m.x,m.y)}u+=d}for(let v=0;v<s;v++){const g=v*(n+1);for(let p=0;p<n;p++){const y=p+g,x=y,_=y+n+1,R=y+n+2,T=y+1;o.push(x,_,T),o.push(_,R,T)}}this.setIndex(o),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class bi extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let h=0;const c=[],u=new D,d=new D,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let _=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){const T=R/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(T+_,1-x),y.push(h++)}c.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const x=c[p][y+1],_=c[p][y],R=c[p+1][y],T=c[p+1][y+1];(p!==0||a>0)&&f.push(x,_,T),(p!==n-1||l<Math.PI)&&f.push(_,R,T)}this.setIndex(f),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Is extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],h=[],c=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){const v=m/s*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(m/s),h.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){const v=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,y=(s+1)*f+m;a.push(v,g,y),a.push(g,p,y)}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Is(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class yx extends ye{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Ss extends Xi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pu,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class La extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class rd extends La{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const yo=new oe,wh=new D,Eh=new D;class jl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bl,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(wh),Eh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eh),e.updateMatrixWorld(),yo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Mx extends jl{constructor(){super(new ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=fa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class bx extends La{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Mx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Th=new oe,Js=new D,Mo=new D;class Sx extends jl{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Js.setFromMatrixPosition(t.matrixWorld),n.position.copy(Js),Mo.copy(n.position),Mo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Mo),n.updateMatrixWorld(),s.makeTranslation(-Js.x,-Js.y,-Js.z),Th.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Th)}}class xa extends La{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class wx extends jl{constructor(){super(new Hl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ah extends La{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new wx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ex{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ch(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ch();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ch(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ll}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ll);const wn=i=>440*Math.pow(2,(i-69)/12),Tx=[{root:38,tones:[62,65,69]},{root:34,tones:[58,62,65]},{root:41,tones:[60,65,69]},{root:36,tones:[60,64,67]}];class Ax{constructor(){M(this,"ctx",null);M(this,"master");M(this,"sfx");M(this,"music");M(this,"noise");M(this,"engine",null);M(this,"hum",null);M(this,"scheduler",null);M(this,"nextTime",0);M(this,"step",0);M(this,"masterVol",.8);M(this,"sfxVol",.85);M(this,"musicVol",.45);M(this,"muted",!1);M(this,"intensity",.4);M(this,"lastHitTick",0);M(this,"voices",0)}get ready(){return!!this.ctx&&this.ctx.state==="running"}unlock(){if(!this.ctx){const t=window.AudioContext??window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}this.build()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}build(){const t=this.ctx,e=t.createDynamicsCompressor();e.threshold.value=-12,e.ratio.value=5,this.master=t.createGain(),this.master.connect(e).connect(t.destination),this.sfx=t.createGain(),this.music=t.createGain(),this.sfx.connect(this.master),this.music.connect(this.master),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);const n=this.noise.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;this.applyVolumes(),this.startMusic()}setVolumes(t,e,n,s){this.masterVol=t,this.sfxVol=e,this.musicVol=n,this.muted=s,this.applyVolumes()}applyVolumes(){if(!this.ctx)return;const t=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.muted?0:this.masterVol,t,.05),this.sfx.gain.setTargetAtTime(this.sfxVol,t,.05),this.music.gain.setTargetAtTime(this.musicVol*.5,t,.2)}suspend(t){this.ctx&&(t?this.ctx.suspend().catch(()=>{}):this.ctx.resume().catch(()=>{}))}setListener(t,e,n,s,r,a){if(!this.ctx)return;const o=this.ctx.listener;if(o.positionX){const l=this.ctx.currentTime;o.positionX.setTargetAtTime(t,l,.02),o.positionY.setTargetAtTime(e,l,.02),o.positionZ.setTargetAtTime(n,l,.02),o.forwardX.setTargetAtTime(s,l,.02),o.forwardY.setTargetAtTime(r,l,.02),o.forwardZ.setTargetAtTime(a,l,.02),o.upX.value=0,o.upY.value=1,o.upZ.value=0}else o.setPosition(t,e,n),o.setOrientation(s,r,a,0,1,0)}setIntensity(t){this.intensity=Math.max(0,Math.min(1,t))}out(t,e){if(!this.ctx||this.ctx.state!=="running"||this.voices>48)return null;const n=this.ctx,s=n.createGain();if(s.gain.value=e,t){const r=n.createPanner();r.panningModel="equalpower",r.distanceModel="inverse",r.refDistance=9,r.maxDistance=220,r.rolloffFactor=1.1,r.positionX?(r.positionX.value=t.x,r.positionY.value=t.y,r.positionZ.value=t.z):r.setPosition(t.x,t.y,t.z),s.connect(r).connect(this.sfx)}else s.connect(this.sfx);return this.voices++,window.setTimeout(()=>{this.voices--,s.disconnect()},2600),s}tone(t,e,n,s,r,a,o,l=.005){const h=this.ctx,c=h.createOscillator(),u=h.createGain();c.type=e,c.frequency.setValueAtTime(n,r),c.frequency.exponentialRampToValueAtTime(Math.max(20,s),r+a),u.gain.setValueAtTime(1e-4,r),u.gain.exponentialRampToValueAtTime(o,r+l),u.gain.exponentialRampToValueAtTime(1e-4,r+a),c.connect(u).connect(t),c.start(r),c.stop(r+a+.05)}burst(t,e,n,s,r,a,o,l=1){const h=this.ctx,c=h.createBufferSource();c.buffer=this.noise,c.playbackRate.value=.8+Math.random()*.4;const u=h.createBiquadFilter();u.type=e,u.Q.value=l,u.frequency.setValueAtTime(n,r),u.frequency.exponentialRampToValueAtTime(Math.max(30,s),r+a);const d=h.createGain();d.gain.setValueAtTime(o,r),d.gain.exponentialRampToValueAtTime(1e-4,r+a),c.connect(u).connect(d).connect(t),c.start(r,Math.random()*1.5),c.stop(r+a+.05)}fire(t,e,n){const s=this.out(n?null:e,n?.9:1);if(!s)return;const r=this.ctx.currentTime;switch(t){case"plasma":this.tone(s,"sawtooth",520,90,r,.22,.35),this.tone(s,"sine",160,50,r,.25,.5),this.burst(s,"lowpass",3e3,300,r,.18,.4);break;case"rail":this.tone(s,"square",1800,120,r,.4,.22),this.tone(s,"sine",90,30,r,.5,.7),this.burst(s,"highpass",6e3,1200,r,.35,.5);break;case"volt":this.tone(s,"square",900+Math.random()*300,420,r,.05,.13),this.burst(s,"bandpass",4e3,2500,r,.05,.18,4);break;case"nova":this.burst(s,"bandpass",900,200,r,.45,.5,1.2),this.tone(s,"triangle",240,80,r,.3,.3);break}}charge(t,e){const n=this.out(t?null:e,.6);if(!n)return;const s=this.ctx.currentTime;this.tone(n,"sine",300,2200,s,.36,.2,.3)}impact(t,e,n){if(t==="nova")return;const s=this.out(e,t==="volt"?.4:.8);if(!s)return;const r=this.ctx.currentTime;n?(this.tone(s,"square",340,140,r,.12,.2),this.burst(s,"bandpass",2400,900,r,.14,.45,2)):this.burst(s,"lowpass",2200,200,r,.2,.4)}explosion(t,e){const n=this.out(t,e?1.4:1);if(!n)return;const s=this.ctx.currentTime;this.burst(n,"lowpass",e?1600:2400,60,s,e?1.6:.8,1),this.tone(n,"sine",e?90:120,28,s,e?1.1:.6,.9)}hitConfirm(t){const e=this.out(null,.6);if(!e)return;const n=this.ctx.currentTime;if(t){this.tone(e,"triangle",880,880,n,.09,.4),this.tone(e,"triangle",1320,1320,n+.08,.16,.4);return}n-this.lastHitTick<.06||(this.lastHitTick=n,this.tone(e,"square",1500,1300,n,.04,.16))}damageTaken(t,e){const n=this.out(null,Math.min(1,.3+t/60));if(!n)return;const s=this.ctx.currentTime;this.tone(n,"sine",140,50,s,.25,.8),this.burst(n,"lowpass",900,100,s,.2,.6),e&&this.tone(n,"square",620,620,s+.05,.12,.08)}pickup(t){const e=this.out(null,.6);if(!e)return;const n=this.ctx.currentTime,s=t==="repair"?60:t==="overdrive"?64:67;[0,4,7,12].forEach((r,a)=>this.tone(e,"triangle",wn(s+r+12),wn(s+r+12),n+a*.05,.16,.3))}ability(t,e,n){const s=this.out(n?null:e,.9);if(!s)return;const r=this.ctx.currentTime;t==="dash"?(this.burst(s,"bandpass",600,3e3,r,.5,.6,1.5),this.tone(s,"sawtooth",120,400,r,.4,.2)):t==="aegis"?(this.tone(s,"sine",220,660,r,.5,.4,.05),this.tone(s,"triangle",330,990,r+.05,.5,.25,.05)):(this.burst(s,"lowpass",1200,40,r,1.2,1),this.tone(s,"sine",70,25,r,.9,1))}reload(t){const e=this.out(null,.4);if(!e)return;const n=this.ctx.currentTime;t?(this.burst(e,"bandpass",3e3,2e3,n,.05,.6,6),this.burst(e,"bandpass",2e3,1500,n+.08,.06,.6,6)):this.burst(e,"bandpass",1500,900,n,.08,.4,4)}overheat(){const t=this.out(null,.5);if(!t)return;const e=this.ctx.currentTime;this.burst(t,"highpass",3e3,6e3,e,.7,.5),this.tone(t,"square",300,150,e,.3,.12)}ui(t){const e=this.out(null,.35);if(!e)return;const n=this.ctx.currentTime;t==="hover"?this.tone(e,"sine",1400,1400,n,.03,.08):t==="click"?this.tone(e,"triangle",900,700,n,.06,.25):t==="confirm"?(this.tone(e,"triangle",660,660,n,.08,.3),this.tone(e,"triangle",990,990,n+.07,.12,.3)):t==="back"?this.tone(e,"triangle",600,400,n,.1,.25):(this.tone(e,"square",200,160,n,.12,.15),this.tone(e,"square",200,160,n+.13,.12,.15))}countdown(t){const e=this.out(null,.6);if(!e)return;const n=this.ctx.currentTime;t>0?this.tone(e,"square",660,660,n,.14,.18):(this.tone(e,"sawtooth",220,220,n,.7,.25,.02),this.tone(e,"sawtooth",330,330,n,.7,.2,.02),this.tone(e,"square",1320,1320,n,.25,.12))}matchEnd(t){const e=this.out(null,.7);if(!e)return;const n=this.ctx.currentTime;(t?[62,65,69,74]:[62,60,57,50]).forEach((r,a)=>this.tone(e,"triangle",wn(r),wn(r),n+a*.16,a===3?.9:.2,.35))}capture(t){const e=this.out(null,.6);if(!e)return;const n=this.ctx.currentTime;(t?[69,74,78]:[69,65,62]).forEach((r,a)=>this.tone(e,"square",wn(r),wn(r),n+a*.1,.14,.14))}setEngine(t){if(!this.ctx||this.ctx.state!=="running")return;const e=this.ctx;if(!t){if(this.engine){const o=this.engine;o.gain.gain.setTargetAtTime(0,e.currentTime,.1),window.setTimeout(()=>{try{o.a.stop(),o.b.stop()}catch{}},500),this.engine=null}return}if(!this.engine){const o=e.createOscillator(),l=e.createOscillator();o.type="sawtooth",l.type="square";const h=e.createBiquadFilter();h.type="lowpass",h.Q.value=2;const c=e.createGain();c.gain.value=0,o.connect(h),l.connect(h),h.connect(c).connect(this.sfx),o.start(),l.start(),this.engine={a:o,b:l,filter:h,gain:c}}const n=this.engine,s=e.currentTime,a=38-t.heavy*10+t.speed*55+t.load*10+(t.boost?25:0);n.a.frequency.setTargetAtTime(a,s,.08),n.b.frequency.setTargetAtTime(a*.5,s,.08),n.filter.frequency.setTargetAtTime(240+t.speed*700+t.load*300+(t.boost?900:0),s,.1),n.gain.gain.setTargetAtTime(.08+t.load*.06+t.speed*.05,s,.1)}setNearbyEngine(t,e){if(!this.ctx||this.ctx.state!=="running")return;const n=this.ctx;if(!this.hum){const a=n.createOscillator();a.type="sawtooth";const o=n.createBiquadFilter();o.type="lowpass",o.frequency.value=380;const l=n.createGain();l.gain.value=0;const h=n.createPanner();h.panningModel="equalpower",h.distanceModel="inverse",h.refDistance=8,h.rolloffFactor=1.3,a.connect(o).connect(l).connect(h).connect(this.sfx),a.start(),this.hum={osc:a,gain:l,pan:h}}const s=this.hum,r=n.currentTime;if(!t){s.gain.gain.setTargetAtTime(0,r,.2);return}s.pan.positionX?(s.pan.positionX.setTargetAtTime(t.x,r,.05),s.pan.positionY.setTargetAtTime(t.y,r,.05),s.pan.positionZ.setTargetAtTime(t.z,r,.05)):s.pan.setPosition(t.x,t.y,t.z),s.osc.frequency.setTargetAtTime(32+e*40,r,.1),s.gain.gain.setTargetAtTime(.1+e*.08,r,.15)}startMusic(){!this.ctx||this.scheduler!==null||(this.nextTime=this.ctx.currentTime+.1,this.scheduler=window.setInterval(()=>this.schedule(),50))}schedule(){const t=this.ctx;if(!t||t.state!=="running")return;const e=60/104/4;for(;this.nextTime<t.currentTime+.15;)this.playStep(this.step,this.nextTime),this.nextTime+=e,this.step=(this.step+1)%256}playStep(t,e){const n=this.ctx,s=Tx[Math.floor(t/64)%4],r=t%16,a=this.intensity,o=this.music;if(r%2===0){const l=n.createOscillator(),h=n.createGain(),c=n.createBiquadFilter();l.type="sawtooth",l.frequency.value=wn(s.root+(r===6||r===14?12:0)),c.type="lowpass",c.frequency.setValueAtTime(300+a*500,e),c.frequency.exponentialRampToValueAtTime(120,e+.18),h.gain.setValueAtTime(1e-4,e),h.gain.exponentialRampToValueAtTime(.22,e+.01),h.gain.exponentialRampToValueAtTime(1e-4,e+.2),l.connect(c).connect(h).connect(o),l.start(e),l.stop(e+.25)}if(t%64===0)for(const l of s.tones){const h=n.createOscillator(),c=n.createGain();h.type="triangle",h.frequency.value=wn(l),h.detune.value=(Math.random()-.5)*12,c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(.05,e+.8),c.gain.linearRampToValueAtTime(1e-4,e+4.4),h.connect(c).connect(o),h.start(e),h.stop(e+4.5)}if((r===0||r===8||a>.6&&r===10)&&this.tone(o,"sine",120,40,e,.22,.5+a*.3),a>.25&&(r===4||r===12)&&this.burst(o,"bandpass",1800,900,e,.14,.18+a*.12,.8),r%2===1&&a>.15&&this.burst(o,"highpass",8e3,7e3,e,.03,.05+a*.05),a>.5&&r%2===0){const l=s.tones[r/2%s.tones.length]+12;this.tone(o,"square",wn(l),wn(l),e,.09,.03)}}dispose(){this.scheduler!==null&&window.clearInterval(this.scheduler),this.scheduler=null,this.ctx?.close().catch(()=>{}),this.ctx=null,this.engine=null,this.hum=null}}const Rh=Math.PI*2;function sn(i,t,e){return i<t?t:i>e?e:i}function Zl(i){return i=(i+Math.PI)%Rh,i<0&&(i+=Rh),i-Math.PI}function fr(i,t){return Zl(t-i)}function Cx(i,t,e){const n=fr(i,t);return Math.abs(n)<=e?t:Zl(i+Math.sign(n)*e)}function bo(i,t,e){return i<t?Math.min(t,i+e):Math.max(t,i-e)}function Ml(i,t){return 1-Math.exp(-i*t)}function Le(i,t,e,n){const s=e-i,r=n-t;return Math.sqrt(s*s+r*r)}function Qs(i,t){return Math.atan2(i,t)}class ad{constructor(t){M(this,"s");this.s=t>>>0}next(){let t=this.s=this.s+1831565813>>>0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return t+Math.floor(this.next()*(e-t))}pick(t){return t[Math.floor(this.next()*t.length)]}}const Ph={t:0,x:0,y:0,z:0,nx:0,ny:0,nz:0};class Rx{constructor(t){M(this,"camera");M(this,"yaw",0);M(this,"pitch",.2);M(this,"distance",12);M(this,"targetDistance",12);M(this,"minDistance",5.5);M(this,"maxDistance",22);M(this,"pivot",new D);M(this,"smoothPivot",new D);M(this,"trauma",0);M(this,"shakeT",0);M(this,"initialised",!1);this.camera=t}reset(t){this.yaw=t,this.pitch=.2,this.initialised=!1}look(t,e,n){const s=.0022*n.sensitivity;this.yaw-=t*s,this.pitch=sn(this.pitch+e*s*(n.invertY?-1:1),-.32,1.15)}zoom(t){this.targetDistance=sn(this.targetDistance+t*1.4,this.minDistance,this.maxDistance)}addTrauma(t){this.trauma=Math.min(1,this.trauma+t)}dir(t){const e=Math.cos(this.pitch);return t.set(Math.sin(this.yaw)*e,-Math.sin(this.pitch),Math.cos(this.yaw)*e)}update(t,e,n,s,r,a){this.pivot.set(e,n+3.4,s),this.initialised||(this.smoothPivot.copy(this.pivot),this.distance=this.targetDistance,this.initialised=!0);const o=a.smoothing<=0?1:Ml(26/(.4+a.smoothing*1.6),t);this.smoothPivot.lerp(this.pivot,o),this.distance+=(this.targetDistance-this.distance)*Ml(10,t),this.dir(oi);let l=this.distance;r&&r.raycast(this.smoothPivot.x,this.smoothPivot.y,this.smoothPivot.z,-oi.x,-oi.y,-oi.z,l+.6,Ph)&&(l=Math.max(1.8,Ph.t-.6));const h=this.camera;if(h.position.set(this.smoothPivot.x-oi.x*l,this.smoothPivot.y-oi.y*l,this.smoothPivot.z-oi.z*l),h.position.y<n+.6&&r&&(h.position.y=Math.max(h.position.y,r.surfaceHeight(h.position.x,h.position.z,h.position.y+1)+.5)),Lh.copy(h.position).add(oi),h.lookAt(Lh),this.trauma=Math.max(0,this.trauma-t*1.6),a.shake&&this.trauma>0){this.shakeT+=t*38;const c=this.trauma*this.trauma;h.rotation.z+=Math.sin(this.shakeT*1.3)*.02*c,h.rotateX(Math.sin(this.shakeT*.9+1.7)*.015*c),h.rotateY(Math.sin(this.shakeT*1.1+4.1)*.015*c)}h.fov!==a.fov&&(h.fov=a.fov,h.updateProjectionMatrix())}}const oi=new D,Lh=new D,Qe={hornet:{id:"hornet",name:"HORNET",role:"LIGHT RAIDER",blurb:"Low, quick and twitchy. Flanks fast, folds under focused fire.",maxSpeed:17,reverseFactor:.62,accel:24,brake:34,turnRate:2.35,health:195,armor:12,radius:1.75,length:4.3,width:3,turretHeight:1.45,mass:1,ability:"dash",unlockLevel:1,cost:0},vanguard:{id:"vanguard",name:"VANGUARD",role:"MAIN BATTLE",blurb:"The all-rounder. Balanced speed and plating with a tactical shield.",maxSpeed:13.5,reverseFactor:.58,accel:17,brake:28,turnRate:1.85,health:275,armor:25,radius:2,length:4.9,width:3.4,turretHeight:1.7,mass:1.45,ability:"aegis",unlockLevel:1,cost:0},bastion:{id:"bastion",name:"BASTION",role:"SIEGE HEAVY",blurb:"A rolling fortress. Slow to turn, brutal up close with its shockwave.",maxSpeed:10.5,reverseFactor:.55,accel:11.5,brake:22,turnRate:1.38,health:370,armor:45,radius:2.3,length:5.5,width:3.9,turretHeight:1.95,mass:2.1,ability:"shockwave",unlockLevel:3,cost:1200}},od={dash:{id:"dash",name:"PHASE DASH",blurb:"A burst of thrust that halves incoming damage while it lasts.",chargeTime:13,duration:.7},aegis:{id:"aegis",name:"AEGIS SHIELD",blurb:"A hard-light dome that blocks 60% of damage for 5 seconds.",chargeTime:20,duration:5},shockwave:{id:"shockwave",name:"SHOCKWAVE",blurb:"A ground slam: heavy damage and knockback within 12 m, jams turrets.",chargeTime:22,duration:.4}},Ge={plasma:{id:"plasma",name:"PLASMA CANNON",role:"BALANCED",blurb:"Eight-round magazine of hot plasma slugs with a small splash. Reliable at any range.",damage:26,speed:92,cooldown:.55,magazine:8,reloadTime:2.2,heatPerShot:0,coolRate:0,overheatLock:0,charge:0,splashRadius:2.4,splashDamage:9,gravity:0,lifetime:1.7,spread:.006,pierce:0,knockback:.6,jolt:0,turretSpeed:2.2,pitchMin:-.16,pitchMax:.36,recoil:.28,barrelLength:2.6,projectile:"plasma",color:15986923,unlockLevel:1,cost:0,preferredRange:30},rail:{id:"rail",name:"RAIL DRIVER",role:"SNIPER",blurb:"Charges for a beat, then drives a slug through 50% of armor. Long cooldown — make it count.",damage:80,speed:560,cooldown:2.5,magazine:0,reloadTime:0,heatPerShot:0,coolRate:0,overheatLock:0,charge:.38,splashRadius:0,splashDamage:0,gravity:0,lifetime:.5,spread:0,pierce:.5,knockback:3.2,jolt:0,turretSpeed:1.55,pitchMin:-.14,pitchMax:.32,recoil:.6,barrelLength:3.4,projectile:"rail",color:16579577,unlockLevel:4,cost:1500,preferredRange:48},volt:{id:"volt",name:"VOLT EMITTER",role:"BRAWLER",blurb:"A short-range arc stream. Each hit jolts the target. Watch the heat — R vents early.",damage:6,speed:125,cooldown:.085,magazine:0,reloadTime:1.1,heatPerShot:.045,coolRate:.42,overheatLock:1.8,charge:0,splashRadius:0,splashDamage:0,gravity:0,lifetime:.42,spread:.028,pierce:0,knockback:0,jolt:.6,turretSpeed:2.9,pitchMin:-.2,pitchMax:.38,recoil:.05,barrelLength:2.1,projectile:"volt",color:14931152,unlockLevel:2,cost:800,preferredRange:17},nova:{id:"nova",name:"NOVA ROCKETS",role:"ARTILLERY",blurb:"Four-rocket rack. Arcing shots with a 6 m blast that pushes tanks around. Lob over cover.",damage:22,speed:50,cooldown:.24,magazine:4,reloadTime:3.3,heatPerShot:0,coolRate:0,overheatLock:0,charge:0,splashRadius:6,splashDamage:24,gravity:9,lifetime:3.2,spread:.012,pierce:0,knockback:7.5,jolt:0,turretSpeed:1.9,pitchMin:-.12,pitchMax:.5,recoil:.32,barrelLength:1.9,projectile:"nova",color:15226723,unlockLevel:6,cost:2200,preferredRange:30}},dn=[{id:"graphite",name:"MOONLIGHT",body:13875639,accent:15855079,metal:.65,unlockLevel:1,cost:0},{id:"arctic",name:"BONE & SADDLE",body:15855079,accent:11500926,metal:.45,unlockLevel:1,cost:250},{id:"ultraviolet",name:"WINE CELLAR",body:7476509,accent:15645113,metal:.6,unlockLevel:2,cost:400},{id:"ember",name:"MESA DUSK",body:4722195,accent:13875639,metal:.55,unlockLevel:3,cost:600},{id:"chrome",name:"DUST DEVIL",body:11500926,accent:16777215,metal:.95,unlockLevel:5,cost:900},{id:"midnight",name:"CARVED MOON",body:1377799,accent:15297396,metal:.8,unlockLevel:7,cost:1400}],Px=[{id:"damage",name:"DAMAGE CORE",perLevel:"+6% weapon damage"},{id:"armor",name:"COMPOSITE PLATING",perLevel:"+7 armor"},{id:"speed",name:"DRIVE COILS",perLevel:"+4% top speed"},{id:"reload",name:"LOADER SERVO",perLevel:"-6% cooldown & reload"}],Wn=5,Lx=[150,300,500,800,1200],Kl={rookie:{id:"rookie",name:"ROOKIE",reaction:.95,aimError:.12,lead:.25,turretMult:.7,fireAlign:.07,retreatHealth:.2,viewRange:55,strafe:.35,think:.7,tactics:.3},veteran:{id:"veteran",name:"VETERAN",reaction:.55,aimError:.07,lead:.65,turretMult:.9,fireAlign:.045,retreatHealth:.32,viewRange:72,strafe:.7,think:.45,tactics:.7},elite:{id:"elite",name:"ELITE",reaction:.3,aimError:.042,lead:.92,turretMult:1.05,fireAlign:.028,retreatHealth:.38,viewRange:88,strafe:1,think:.3,tactics:1}},Oe={tdm:{id:"tdm",name:"TEAM DEATHMATCH",short:"TDM",blurb:"Riders versus outlaws, four tanks a side. Every destroyed enemy scores for your team.",scoreLimits:[15,25,40],defaultScore:25,timeLimits:[300,480,600],teams:!0},ffa:{id:"ffa",name:"FREE-FOR-ALL",short:"FFA",blurb:"Eight tanks, no friends. First to the frag limit — or the most frags at the buzzer — wins.",scoreLimits:[10,15,25],defaultScore:15,timeLimits:[300,480,600],teams:!1},cp:{id:"cp",name:"CONTROL POINT",short:"CP",blurb:"Capture the central uplink and hold it. The owning team earns a point every second.",scoreLimits:[60,100,150],defaultScore:100,timeLimits:[300,480,600],teams:!0}},Dx=["KESTREL","RIVET","NOX","SABLE","TALON","MERIDIAN","VEX","ORBIT","GRIDLOCK","PALADIN","ION","FERRO","QUASAR","BRAMBLE","DRIFT","HALO"],Ix=4,Dh=2.2,Ux=100,Nx=35,kx=1.45,Fx=.34,zx=.16,Ox=6,Bx=.035,_a=.95,Hx=24,Vx=2.3,gi=Object.freeze([{code:"hy",native:"Հայերեն",english:"Armenian",dir:"ltr",primary:!0},{code:"ru",native:"Русский",english:"Russian",dir:"ltr",primary:!0},{code:"en",native:"English",english:"English",dir:"ltr",primary:!0},{code:"es",native:"Español",english:"Spanish",dir:"ltr"},{code:"fr",native:"Français",english:"French",dir:"ltr"},{code:"de",native:"Deutsch",english:"German",dir:"ltr"},{code:"pt",native:"Português",english:"Portuguese",dir:"ltr"},{code:"it",native:"Italiano",english:"Italian",dir:"ltr"},{code:"tr",native:"Türkçe",english:"Turkish",dir:"ltr"},{code:"zh-CN",native:"简体中文",english:"Chinese (Simplified)",dir:"ltr"},{code:"ja",native:"日本語",english:"Japanese",dir:"ltr"},{code:"ko",native:"한국어",english:"Korean",dir:"ltr"},{code:"ar",native:"العربية",english:"Arabic",dir:"rtl"},{code:"hi",native:"हिन्दी",english:"Hindi",dir:"ltr"},{code:"uk",native:"Українська",english:"Ukrainian",dir:"ltr"}]),Xn="en",Ih=Object.freeze(gi.map(i=>i.code)),ld="mw:lang";function ws(i){if(!i)return null;const t=String(i).trim(),e=Ih.find(s=>s.toLowerCase()===t.toLowerCase());if(e)return e;const n=t.toLowerCase().split(/[-_]/)[0];return n==="zh"?/tw|hk|mo|hant/i.test(t)?null:"zh-CN":Ih.find(s=>s.toLowerCase()===n)??null}function Gx(i){return gi.find(t=>t.code===i)??gi.find(t=>t.code===Xn)}const Wx=new Set(["zero","one","two","few","many","other"]),Jl=new Map,ya=new Map,bl=new Set,Sl=new Set;let Dn=Xn,cd="common",Uh=null;const Ma=(i,t)=>`${i}|${t}`,Xx=i=>ws(i.split("/").pop().replace(/\.json$/,""));function wl(i,t){const e=new Map;for(const[n,s]of Object.entries(t)){const r=Xx(n);r&&e.set(r,s)}Jl.set(i,e)}async function Nh(i,t){if(ya.has(Ma(i,t)))return;const e=Jl.get(i)?.get(t);if(!e)return;const n=await e();ya.set(Ma(i,t),n.default??n)}const hd=i=>Promise.all([...Jl.keys()].flatMap(t=>[Nh(t,Xn),Nh(t,i)]));function $x(){try{const t=ws(new URLSearchParams(location.search).get("lang"));if(t)return t}catch{}try{const t=ws(localStorage.getItem(ld));if(t)return t}catch{}const i=typeof navigator<"u"?[...navigator.languages??[],navigator.language]:[];for(const t of i){const e=ws(t);if(e)return e}return Xn}function ud(i){if(typeof document>"u")return;const t=document.documentElement;t.lang=i,t.dir=Gx(i).dir,t.dataset.lang=i}function qx(i={}){for(const[e,n]of Object.entries(i.namespaces??{}))wl(e,n);i.defaultNamespace&&(cd=i.defaultNamespace);const t=ws(i.lang)??$x();return Uh=hd(t).then(()=>{Dn=t,ud(t)}),Uh}const So=()=>Dn;async function dd(i){const t=ws(i);if(t){await hd(t),Dn=t;try{localStorage.setItem(ld,t)}catch{}ud(t);for(const e of[...bl])try{e(t)}catch(n){console.error(n)}}}function Os(i){return bl.add(i),()=>bl.delete(i)}function kh(i,t){if(!i)return;if(t in i)return i[t];let e=i;for(const n of t.split("."))if(e&&typeof e=="object"&&n in e)e=e[n];else return;return e}const Yx=i=>!!i&&typeof i=="object"&&"other"in i&&Object.keys(i).every(t=>Wx.has(t)),Fh=new Map;function jx(i,t){let e=Fh.get(i);return e||(e=new Intl.PluralRules(i),Fh.set(i,e)),e.select(t)}function zh(i,t){return t?i.replace(/\{(\w+)\}/g,(e,n)=>{if(!(n in t))return e;const s=t[n];return typeof s=="number"?pr(s,Math.abs(s)>=1e4?{}:{useGrouping:!1}):String(s)}):i}function Oh(i,t,e){if(typeof t=="string")return zh(t,e);if(Yx(t)){const n=Number(e?.count??0),s=t[jx(i,n)]??t.other;return zh(s,e)}}function Bh(i,t){const e=`${t}:${i}`;Sl.has(e)||(Sl.add(e),t===Xn&&console.warn(`[i18n] missing key "${i}"`))}function bn(i,t){const e=i.indexOf(":"),n=e>0?i.slice(0,e):cd,s=e>0?i.slice(e+1):i,r=Oh(Dn,kh(ya.get(Ma(n,Dn)),s),t);if(r!==void 0)return r;Dn!==Xn&&Bh(`${n}:${s}`,Dn);const a=Oh(Xn,kh(ya.get(Ma(n,Xn)),s),t);return a!==void 0?a:(Bh(`${n}:${s}`,Xn),s)}function Zx(i){return(t,e)=>bn(t.includes(":")?t:`${i}:${t}`,e)}const Hh=new Map;function pr(i,t={}){const e=`${Dn}|${JSON.stringify(t)}`;let n=Hh.get(e);return n||(n=new Intl.NumberFormat(Dn,t),Hh.set(e,n)),n.format(i)}const fd=(i,t=0)=>pr(i,{style:"percent",maximumFractionDigits:t});function Kx(i){const t=Math.max(0,Math.floor(i));return`${pr(Math.floor(t/60))}:${pr(t%60,{minimumIntegerDigits:2})}`}typeof window<"u"&&(window.__i18n={get lang(){return Dn},missing:Sl,locales:gi,setLang:dd,t:bn});const El=new WeakMap,Tl=new Set;let ha=null;const Ql=new Map;function tc(i){let t=El.get(i);return t||(t={},El.set(i,t),Tl.add(new WeakRef(i))),t}function Da(i,t){if(t.text&&(i.textContent=bn(t.text.key,t.text.params)),t.html&&i instanceof Element&&(i.innerHTML=bn(t.html.key,t.html.params)),t.attrs&&i instanceof Element)for(const[e,n]of t.attrs)i.setAttribute(e,bn(n.key,n.params))}function mr(i,t,e){const n=tc(i);return n.text={key:t,params:e},n.html=void 0,Da(i,n),i}function Jx(i,t,e){const n=tc(i);return n.html={key:t,params:e},n.text=void 0,Da(i,n),i}function pd(i,t,e,n){const s=tc(i);return(s.attrs??(s.attrs=new Map)).set(t,{key:e,params:n}),Da(i,s),i}function Qx(i,t){ha={key:i,params:t},document.title=bn(i,t)}function t_(i,t,e){Ql.set(i,{key:t,params:e}),md(i)}function md(i){const t=Ql.get(i);if(!t)return;const e=document.querySelector(`meta[name="${i}"], meta[property="${i}"]`);e&&(e.content=bn(t.key,t.params))}function e_(i){const t=i.getAttribute("data-i18n-params");if(t)try{return JSON.parse(t)}catch{return}}function n_(i=document){const t=i instanceof Element?[i,...i.querySelectorAll("*")]:[...i.querySelectorAll("*")];for(const e of t){const n=e.getAttribute("data-i18n"),s=e.getAttribute("data-i18n-html"),r=e.getAttribute("data-i18n-attr");if(!n&&!s&&!r)continue;const a=e_(e);if(n&&mr(e,n,a),s&&Jx(e,s,a),r)for(const o of r.split(";")){const l=o.indexOf(":");l>0&&pd(e,o.slice(0,l).trim(),o.slice(l+1).trim(),a)}}}function i_(){for(const i of[...Tl]){const t=i.deref(),e=t&&El.get(t);if(!t||!e){Tl.delete(i);continue}Da(t,e)}ha&&(document.title=bn(ha.key,ha.params));for(const i of Ql.keys())md(i)}typeof window<"u"&&Os(i_);const ds=(i,t,e,n=-90)=>{const s=[];for(let r=0;r<10;r++){const a=(n+r*36)*Math.PI/180,o=r%2?e*.4:e;s.push(`${(i+o*Math.cos(a)).toFixed(2)},${(t+o*Math.sin(a)).toFixed(2)}`)}return`<polygon points="${s.join(" ")}"/>`},jr=(i,t,e)=>`<rect width="30" height="20" fill="${i}"/><rect y="6.67" width="30" height="6.67" fill="${t}"/><rect y="13.33" width="30" height="6.67" fill="${e}"/>`,Vh=(i,t,e)=>`<rect width="30" height="20" fill="${t}"/><rect width="10" height="20" fill="${i}"/><rect x="20" width="10" height="20" fill="${e}"/>`,Al={hy:jr("#D90012","#0033A0","#F2A800"),ru:jr("#FFFFFF","#0039A6","#D52B1E"),en:'<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#FFF" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.4"/><path d="M15 0V20M0 10H30" stroke="#FFF" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#C8102E" stroke-width="3.4"/>',es:'<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/>',fr:Vh("#002395","#FFFFFF","#ED2939"),de:jr("#000000","#DD0000","#FFCE00"),pt:'<rect width="30" height="20" fill="#FF0000"/><rect width="12" height="20" fill="#006600"/><circle cx="12" cy="10" r="4.2" fill="none" stroke="#FFCC00" stroke-width="1.4"/><path d="M10 8h4v3.2a2 2 0 0 1-4 0z" fill="#FFF" stroke="#FF0000" stroke-width=".7"/>',it:Vh("#009246","#FFFFFF","#CE2B37"),tr:`<rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#FFF"/><circle cx="12.3" cy="10" r="4" fill="#E30A17"/><g fill="#FFF">${ds(17.6,10,2.4,180)}</g>`,"zh-CN":`<rect width="30" height="20" fill="#EE1C25"/><g fill="#FFFF00">${ds(5,5,3)}${ds(10,2,1,-60)}${ds(12,4,1,-80)}${ds(12,7,1,-100)}${ds(10,9,1,-120)}</g>`,ja:'<rect width="30" height="20" fill="#FFF"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>',ko:'<rect width="30" height="20" fill="#FFF"/><path d="M10 10a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#CD2E3A"/><path d="M10 10a5 5 0 0 0 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#0047A0"/><g stroke="#000" stroke-width=".9"><path d="M3.6 4.4l3-2.2M4.2 5.2l3-2.2M4.8 6l3-2.2"/><path d="M22.4 13.8l3 2.2M21.8 14.6l3 2.2M21.2 15.4l3 2.2"/><path d="M22.4 6.2l3-2.2M21.8 5.4l3-2.2M21.2 4.6l3-2.2"/><path d="M3.6 15.6l3 2.2M4.2 14.8l3 2.2M4.8 14l3 2.2"/></g>',ar:'<rect width="30" height="20" fill="#007A3D"/><circle cx="15" cy="10" r="6" fill="none" stroke="#FFF" stroke-width="1.1" stroke-dasharray="1.6 .9"/><circle cx="15" cy="10" r="3.6" fill="#FFF"/><circle cx="16.2" cy="9.3" r="3" fill="#007A3D"/>',hi:`${jr("#FF9933","#FFFFFF","#138808")}<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".7"/><circle cx="15" cy="10" r=".6" fill="#000080"/>`,uk:'<rect width="30" height="20" fill="#FFD700"/><rect width="30" height="10" fill="#0057B7"/>'};function Gh(i,{width:t=21,height:e=14,title:n=""}={}){const s=Al[i]??Al.en,r=n?`<title>${n}</title>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" width="${t}" height="${e}" role="img" aria-hidden="${n?"false":"true"}">${r}<clipPath id="f-${i}"><rect width="30" height="20" rx="2.5"/></clipPath><g clip-path="url(#f-${i})">${s}</g><rect x=".5" y=".5" width="29" height="19" rx="2.2" fill="none" stroke="rgba(0,0,0,.25)"/></svg>`}Object.freeze(Object.keys(Al));const s_=`
.lsw{position:relative;display:inline-block;font:600 13px/1.2 var(--lsw-font,system-ui,-apple-system,"Segoe UI",sans-serif);color:var(--lsw-fg,#F1EDE7);letter-spacing:0;text-transform:none}
.lsw *{box-sizing:border-box}
.lsw-btn{display:inline-flex;align-items:center;gap:8px;white-space:nowrap;min-height:36px;padding:6px 12px;border:1px solid var(--lsw-line,rgba(233,107,116,.55));border-radius:999px;background:var(--lsw-bg,rgba(21,6,7,.82));color:inherit;font:inherit;cursor:pointer;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);transition:background .15s,border-color .15s}
.lsw-btn:hover{border-color:var(--lsw-accent,#E96B74)}
.lsw-btn:focus-visible,.lsw-opt:focus-visible{outline:2px solid var(--lsw-accent,#E96B74);outline-offset:2px}
.lsw-btn svg,.lsw-opt svg{flex:none;border-radius:2px}
.lsw-code{font-variant-caps:all-small-caps;letter-spacing:.04em}
.lsw-chev{width:10px;height:10px;flex:none;transition:transform .18s ease}
.lsw[data-open] .lsw-chev{transform:rotate(180deg)}
.lsw-list{position:absolute;z-index:2147483600;inset-inline-end:0;top:calc(100% + 6px);width:max-content;min-width:220px;max-width:min(300px,calc(100vw - 20px));max-height:min(70vh,520px);overflow:auto;margin:0;padding:6px;list-style:none;border:1px solid var(--lsw-line,rgba(233,107,116,.55));border-radius:12px;background:var(--lsw-panel,rgba(21,6,7,.97));box-shadow:0 14px 40px rgba(0,0,0,.45);opacity:0;transform:translateY(-4px) scale(.98);transform-origin:top right;visibility:hidden;transition:opacity .16s ease,transform .16s ease,visibility 0s .16s;overscroll-behavior:contain}
.lsw[data-align="start"] .lsw-list{inset-inline-end:auto;inset-inline-start:0;transform-origin:top left}
.lsw[data-placement="up"] .lsw-list{top:auto;bottom:calc(100% + 6px);transform-origin:bottom right}
.lsw[data-open] .lsw-list{opacity:1;transform:none;visibility:visible;transition:opacity .16s ease,transform .16s ease}
.lsw-opt{display:flex;align-items:center;gap:10px;min-height:40px;padding:7px 10px;border-radius:8px;cursor:pointer;outline:none}
.lsw-opt[aria-selected="true"]{background:var(--lsw-active,rgba(114,21,29,.75))}
.lsw-opt[data-focus]{background:var(--lsw-hover,rgba(233,107,116,.22))}
.lsw-opt-text{display:flex;flex-direction:column;min-width:0;flex:1}
.lsw-native{font-weight:600;font-size:14px;line-height:1.35}
.lsw-english{font-weight:400;font-size:11px;opacity:.7;line-height:1.3}
.lsw-check{width:14px;height:14px;flex:none;opacity:0}
.lsw-opt[aria-selected="true"] .lsw-check{opacity:1}
.lsw-sep{height:1px;margin:5px 4px;background:var(--lsw-line,rgba(233,107,116,.35));opacity:.6}
@media (prefers-reduced-motion:reduce){.lsw-list,.lsw-chev{transition:none!important}}
@media (pointer:coarse){.lsw-btn{min-height:44px}.lsw-opt{min-height:46px}}
`,r_='<svg class="lsw-chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5L5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',a_='<svg class="lsw-check" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';let Wh=!1,o_=0;function l_(){if(Wh||typeof document>"u")return;Wh=!0;const i=document.createElement("style");i.id="lsw-style",i.textContent=s_,document.head.append(i)}function c_(i,t={}){l_();const e=`lsw-${++o_}`,n=document.createElement("div");n.className=`lsw${t.className?` ${t.className}`:""}`,n.dataset.variant=t.variant??"pill",n.dataset.placement=t.placement??"down",n.dataset.align=t.align??"end",n.setAttribute("translate","no");const s=document.createElement("button");s.type="button",s.className="lsw-btn",s.setAttribute("aria-haspopup","listbox"),s.setAttribute("aria-expanded","false"),s.setAttribute("aria-controls",`${e}-list`);const r=document.createElement("ul");r.className="lsw-list",r.id=`${e}-list`,r.setAttribute("role","listbox"),r.tabIndex=-1;const a=gi.map((x,_)=>{const R=document.createElement("li");return R.className="lsw-opt",R.id=`${e}-${x.code}`,R.setAttribute("role","option"),R.setAttribute("lang",x.code),R.setAttribute("dir",x.dir),R.dataset.code=x.code,R.innerHTML=`${Gh(x.code)}<span class="lsw-opt-text"><span class="lsw-native"></span><span class="lsw-english" lang="en" dir="ltr"></span></span>${a_}`,R.querySelector(".lsw-native").textContent=x.native,R.querySelector(".lsw-english").textContent=x.english,R.addEventListener("click",()=>m(x.code)),R.addEventListener("pointermove",()=>u(_,!1)),R}),o=gi.filter(x=>x.primary).length;a.forEach((x,_)=>{if(r.append(x),_===o-1){const R=document.createElement("li");R.className="lsw-sep",R.setAttribute("role","presentation"),r.append(R)}}),n.append(s,r),i.append(n);let l=!1,h=0;function c(){const x=So(),_=gi.find(T=>T.code===x),R=t.variant==="compact"?`<span class="lsw-code">${x.split("-")[0]}</span>`:`<span class="lsw-name" lang="${x}"></span>`;s.innerHTML=`${Gh(x)}${R}${r_}`,s.querySelector(".lsw-name")?.append(_.native),s.setAttribute("aria-label",`${bn("common:language.label")}: ${_.native}`),s.title=bn("common:language.change"),r.setAttribute("aria-label",bn("common:language.label"));for(const T of a)T.setAttribute("aria-selected",String(T.dataset.code===x))}function u(x,_=!0){h=(x+a.length)%a.length,a.forEach((R,T)=>T===h?R.setAttribute("data-focus",""):R.removeAttribute("data-focus")),r.setAttribute("aria-activedescendant",a[h].id),_&&a[h].scrollIntoView({block:"nearest"})}function d(x,_=!0){l!==x&&(l=x,s.setAttribute("aria-expanded",String(l)),l?(n.setAttribute("data-open",""),u(Math.max(0,a.findIndex(R=>R.dataset.code===So()))),r.focus({preventScroll:!0}),document.addEventListener("pointerdown",f,!0)):(n.removeAttribute("data-open"),document.removeEventListener("pointerdown",f,!0),_&&s.focus({preventScroll:!0})))}function f(x){n.contains(x.target)||d(!1,!1)}function m(x){d(!1),x!==So()&&dd(x)}const v=x=>x.stopPropagation();n.addEventListener("keyup",v),s.addEventListener("click",()=>d(!l)),s.addEventListener("keydown",x=>{x.stopPropagation(),(x.key==="ArrowDown"||x.key==="ArrowUp")&&(x.preventDefault(),d(!0))});let g="",p=0;r.addEventListener("keydown",x=>{switch(x.stopPropagation(),x.key){case"ArrowDown":x.preventDefault(),u(h+1);break;case"ArrowUp":x.preventDefault(),u(h-1);break;case"Home":x.preventDefault(),u(0);break;case"End":x.preventDefault(),u(a.length-1);break;case"Enter":case" ":x.preventDefault(),m(a[h].dataset.code);break;case"Escape":x.preventDefault(),d(!1);break;case"Tab":d(!1,!1);break;default:if(x.key.length===1&&!x.ctrlKey&&!x.metaKey&&!x.altKey){const _=performance.now();g=_-p>700?x.key.toLowerCase():g+x.key.toLowerCase(),p=_;const R=gi.findIndex(T=>T.native.toLowerCase().startsWith(g)||T.english.toLowerCase().startsWith(g)||T.code.toLowerCase().startsWith(g));R>=0&&u(R)}}}),c();const y=Os(c);return()=>{y(),document.removeEventListener("pointerdown",f,!0),n.remove()}}function h_(i={}){const t=document.getElementById("lsw-float");if(t)return()=>t.remove();const e=document.createElement("div");e.id="lsw-float";const n=i.side??"end";e.style.cssText=`position:fixed;z-index:2147483001;top:${i.top??"max(10px, env(safe-area-inset-top))"};${n==="end"?"inset-inline-end":"inset-inline-start"}:max(10px, env(safe-area-inset-right))`,document.body.append(e);const s=c_(e,{variant:"compact",align:n,...i});return()=>{s(),e.remove()}}const u_=`
:root{--i18n-fallback:"Segoe UI",system-ui,-apple-system,"Noto Sans",sans-serif}
:root:lang(hy){--i18n-fallback:"Noto Sans Armenian","Arian AMU","Sylfaen","Segoe UI",system-ui,sans-serif}
:root:lang(zh-CN){--i18n-fallback:"PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC","Source Han Sans SC",sans-serif}
:root:lang(ja){--i18n-fallback:"Hiragino Sans","Yu Gothic UI","Yu Gothic","Meiryo","Noto Sans JP","Noto Sans CJK JP",sans-serif}
:root:lang(ko){--i18n-fallback:"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR","Noto Sans CJK KR",sans-serif}
:root:lang(ar){--i18n-fallback:"Segoe UI","Noto Naskh Arabic","Noto Sans Arabic","Geeza Pro","Tahoma",sans-serif}
:root:lang(hi){--i18n-fallback:"Nirmala UI","Noto Sans Devanagari","Kohinoor Devanagari","Mangal",sans-serif}
:root:is(:lang(ar),:lang(hi),:lang(zh-CN),:lang(ja),:lang(ko)) body *:not(svg):not(svg *):not(canvas){letter-spacing:0!important}
:root:is(:lang(ar),:lang(hi)) body *:not(svg):not(svg *){text-transform:none!important}
:root:is(:lang(ar),:lang(hi),:lang(hy)) body{line-height:max(1.5,1em)}
:root:is(:lang(zh-CN),:lang(ja)) body{line-break:strict;word-break:normal;overflow-wrap:anywhere}
:root:lang(ko) body{word-break:keep-all;overflow-wrap:anywhere}
:root[dir="rtl"] .i18n-mirror{transform:scaleX(-1)}
`;if(typeof document<"u"&&!document.getElementById("i18n-typography")){const i=document.createElement("style");i.id="i18n-typography",i.textContent=u_,document.head.prepend(i)}function Xh(i){const t=typeof document<"u"?getComputedStyle(document.documentElement).getPropertyValue("--i18n-fallback").trim():"";return t?`${i}, ${t}`:i}const d_=Object.assign({"../locales/common/ar.json":()=>ae(()=>import("./ar-zUXRTJsN.js"),[],import.meta.url),"../locales/common/de.json":()=>ae(()=>import("./de-BeP7f2kb.js"),[],import.meta.url),"../locales/common/en.json":()=>ae(()=>import("./en-BOwkj4Z-.js"),[],import.meta.url),"../locales/common/es.json":()=>ae(()=>import("./es-xAeaPNVF.js"),[],import.meta.url),"../locales/common/fr.json":()=>ae(()=>import("./fr-BA7svgP9.js"),[],import.meta.url),"../locales/common/hi.json":()=>ae(()=>import("./hi-CF1glos2.js"),[],import.meta.url),"../locales/common/hy.json":()=>ae(()=>import("./hy-Sk03C4kV.js"),[],import.meta.url),"../locales/common/it.json":()=>ae(()=>import("./it-BEHj9Pnh.js"),[],import.meta.url),"../locales/common/ja.json":()=>ae(()=>import("./ja-DZo6TSuj.js"),[],import.meta.url),"../locales/common/ko.json":()=>ae(()=>import("./ko-B4g5RuwU.js"),[],import.meta.url),"../locales/common/pt.json":()=>ae(()=>import("./pt-RqQvNGyl.js"),[],import.meta.url),"../locales/common/ru.json":()=>ae(()=>import("./ru-B5TwxW41.js"),[],import.meta.url),"../locales/common/tr.json":()=>ae(()=>import("./tr-CpcU-Yt3.js"),[],import.meta.url),"../locales/common/uk.json":()=>ae(()=>import("./uk-Cbae7HG-.js"),[],import.meta.url),"../locales/common/zh-CN.json":()=>ae(()=>import("./zh-CN-CSItBRcm.js"),[],import.meta.url)});async function f_(i){wl("common",d_);for(const[e,n]of Object.entries(i.extra??{}))wl(e,n);await qx({namespaces:{[i.ns]:i.files},defaultNamespace:i.ns}),n_(document);const t=document.getElementById("arcade-back");t&&(mr(t,"common:nav.arcadeShort"),pd(t,"aria-label","common:nav.backToArcade")),(i.switcher??"floating")==="floating"&&h_(i.switcherOptions)}const fn=new Map;function Kn(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Jn(i,t,e=!0,n=!0){const s=new Zu(t);return e&&(s.wrapS=s.wrapT=Rs),n&&(s.colorSpace=qe),s.anisotropy=4,fn.set(i,s),s}function Ia(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function ec(i,t,e,n,s,r){const a=Ia(r);for(let o=0;o<n;o++){i.fillStyle=`rgba(0,0,0,${s*a()})`;const l=1+a()*6;i.fillRect(a()*t,a()*e,l,l*(.5+a()))}}function p_(i,t){const e=`floor:${i}:${t}`,n=fn.get(e);if(n)return n;const[s,r]=Kn(512,512);r.fillStyle=i,r.fillRect(0,0,512,512);const a=Ia(11);for(let o=0;o<2;o++)for(let l=0;l<2;l++){const h=.9+a()*.2;r.fillStyle=`rgba(${Math.floor(72*h)},${Math.floor(20*h)},${Math.floor(24*h)},0.35)`,r.fillRect(l*256+6,o*256+6,244,244),r.fillStyle="rgba(3, 3, 3,0.35)",r.fillRect(l*256+30,o*256+120,196,14),r.fillStyle="rgba(255,255,255,0.05)";for(const[c,u]of[[18,18],[238,18],[18,238],[238,238]])r.fillRect(l*256+c-3,o*256+u-3,6,6)}ec(r,512,512,900,.18,5);for(let o=0;o<1400;o++)r.fillStyle=a()<.7?"rgba(211, 185, 183, 0.07)":"rgba(171, 11, 26, 0.08)",r.fillRect(a()*512,a()*512,1+a()*2,1+a()*2);r.strokeStyle="rgba(3, 3, 3, 0.16)",r.lineWidth=1,r.beginPath();for(let o=-512;o<512;o+=9)r.moveTo(o,512),r.lineTo(o+512,0);return r.stroke(),r.strokeStyle=t,r.lineWidth=3,r.globalAlpha=.32,r.strokeRect(1.5,1.5,509,509),r.beginPath(),r.moveTo(256,0),r.lineTo(256,512),r.moveTo(0,256),r.lineTo(512,256),r.stroke(),r.globalAlpha=1,Jn(e,s)}function m_(){const i="floorGlow",t=fn.get(i);if(t)return t;const[e,n]=Kn(512,512);return n.fillStyle="#030303",n.fillRect(0,0,512,512),n.strokeStyle="#ffffff",n.lineWidth=3,n.strokeRect(1.5,1.5,509,509),n.globalAlpha=.6,n.beginPath(),n.moveTo(256,0),n.lineTo(256,512),n.moveTo(0,256),n.lineTo(512,256),n.stroke(),Jn(i,e)}function fs(i,t,e){const n=`panel:${i}:${t}:${e}`,s=fn.get(n);if(s)return s;const[r,a]=Kn(256,256);a.fillStyle=i,a.fillRect(0,0,256,256);const o=Ia(e);for(let l=0;l<4;l++){const h=l*64;a.fillStyle=`rgba(255,255,255,${.02+o()*.04})`,a.fillRect(0,h+4,256,56),a.fillStyle=t,a.fillRect(0,h,256,3);for(let c=0;c<3;c++)a.fillStyle="rgba(3, 3, 3,0.28)",a.fillRect(o()*220,h+12+o()*30,20+o()*30,3)}return a.fillStyle=t,a.fillRect(0,0,3,256),a.fillRect(128,0,2,256),ec(a,256,256,500,.2,e+3),Jn(n,r)}function Zr(i){const t=`container:${i}`,e=fn.get(t);if(e)return e;const[n,s]=Kn(256,128);s.fillStyle=i,s.fillRect(0,0,256,128);for(let r=0;r<256;r+=8){const a=s.createLinearGradient(r,0,r+8,0);a.addColorStop(0,"rgba(3, 3, 3,0.35)"),a.addColorStop(.5,"rgba(255,255,255,0.12)"),a.addColorStop(1,"rgba(3, 3, 3,0.35)"),s.fillStyle=a,s.fillRect(r,0,8,128)}return s.fillStyle="rgba(3, 3, 3,0.45)",s.fillRect(0,0,256,6),s.fillRect(0,122,256,6),ec(s,256,128,400,.3,i.length*7),s.fillStyle="rgba(255,255,255,0.18)",s.font='700 15px "Zilla Slab", Georgia, serif',s.fillText("NTX "+(1e3+i.charCodeAt(2)*13),14,24),Jn(t,n)}function g_(){const i="track",t=fn.get(i);if(t)return t;const[e,n]=Kn(64,128);n.fillStyle="#0b0405",n.fillRect(0,0,64,128);for(let s=0;s<128;s+=16)n.fillStyle="#170607",n.fillRect(2,s+2,60,9),n.fillStyle="#22080a",n.fillRect(6,s+4,52,3),n.fillStyle="#060404",n.fillRect(0,s+12,64,4);return Jn(i,e)}function Ua(){const i="glow",t=fn.get(i);if(t)return t;const[e,n]=Kn(64,64),s=n.createRadialGradient(32,32,0,32,32,32);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,255,255,0.7)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,64,64),Jn(i,e,!1)}function v_(){const i="scorch",t=fn.get(i);if(t)return t;const[e,n]=Kn(128,128),s=Ia(77),r=n.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,"rgba(3, 3, 3,0.9)"),r.addColorStop(.55,"rgba(7, 4, 4,0.55)"),r.addColorStop(1,"rgba(3, 3, 3,0)"),n.fillStyle=r,n.fillRect(0,0,128,128);for(let a=0;a<40;a++){n.fillStyle=`rgba(0,0,0,${.2*s()})`;const o=s()*Math.PI*2,l=20+s()*40;n.beginPath(),n.arc(64+Math.cos(o)*l,64+Math.sin(o)*l,2+s()*6,0,Math.PI*2),n.fill()}return Jn(i,e,!1)}function $h(i,t){const e=`sign:${i}:${t}`,n=fn.get(e);if(n)return n;const[s,r]=Kn(512,96);r.fillStyle="rgba(41, 9, 12, 0.95)",r.fillRect(0,0,512,96),r.strokeStyle="rgba(72, 14, 19, 0.9)",r.lineWidth=1;for(let o=14;o<96;o+=12)r.beginPath(),r.moveTo(0,o),r.lineTo(512,o),r.stroke();r.strokeStyle=t,r.lineWidth=4,r.strokeRect(4,4,504,88),r.lineWidth=1.5,r.strokeRect(12,12,488,72),r.setLineDash([5,6]),r.strokeStyle="rgba(211, 185, 183, 0.45)",r.strokeRect(8,8,496,80),r.setLineDash([]);let a=50;for(r.font=Xh(`700 ${a}px "Zilla Slab", Georgia, serif`);a>22&&r.measureText(i).width>470;)a-=2,r.font=Xh(`700 ${a}px "Zilla Slab", Georgia, serif`);return r.textAlign="center",r.textBaseline="middle",r.shadowColor=t,r.shadowBlur=10,r.fillStyle=t,r.fillText(i,256,50),r.shadowBlur=0,r.fillStyle="#F1EDE7",r.globalAlpha=.55,r.fillText(i,256,50),Jn(e,s,!1)}function x_(){const i="hazard",t=fn.get(i);if(t)return t;const[e,n]=Kn(128,32);n.fillStyle="#0d0505",n.fillRect(0,0,128,32),n.fillStyle="#AF7D7E";for(let s=-32;s<160;s+=32)n.beginPath(),n.moveTo(s,32),n.lineTo(s+16,32),n.lineTo(s+32,0),n.lineTo(s+16,0),n.closePath(),n.fill();return Jn(i,e)}function __(){fn.forEach(i=>i.dispose()),fn.clear()}const Zt={cyan:15855079,blue:13875639,magenta:11209498,amber:15297396,white:15855079,red:14876694,green:15645113},y_=.62,Es={value:0};class gd{constructor(t){M(this,"surfaces",new Map);M(this,"glows",new Map);M(this,"extra",[]);this.env=t}surface(t){let e=this.surfaces.get(t);return e||(e=this.create(t),this.surfaces.set(t,e)),e}glow(t,e=2.2){const n=`${t}:${e}`;let s=this.glows.get(n);if(!s){const r=new vt(typeof t=="number"?t:Zt[t]);r.multiplyScalar(e*y_),s=new Te({color:r,toneMapped:!1,fog:!0}),this.glows.set(n,s)}return s}track(t){return this.extra.push(t),t}std(t){return new Ss({envMap:this.env,envMapIntensity:.9,...t})}create(t){switch(t){case"floor":return this.std({map:p_("#2a0b0d","#d3b9b7"),emissiveMap:m_(),emissive:new vt(13875639),emissiveIntensity:.1,roughness:.7,metalness:.35});case"deck":return this.std({map:fs("#3a1013","#1a0608",3),roughness:.6,metalness:.45});case"metal":return this.std({map:fs("#4a1a1d","#1c0709",7),roughness:.62,metalness:.4});case"darkMetal":return this.std({map:fs("#24090c","#0e0405",9),roughness:.55,metalness:.6});case"concrete":return this.std({map:x_(),roughness:.85,metalness:.1,envMapIntensity:.3});case"containerCyan":return this.std({map:Zr("#8f6e6f"),roughness:.6,metalness:.45});case"containerMagenta":return this.std({map:Zr("#72151d"),roughness:.6,metalness:.45});case"containerSteel":return this.std({map:Zr("#3a1215"),roughness:.55,metalness:.55});case"containerAmber":return this.std({map:Zr("#a88886"),roughness:.6,metalness:.45});case"glass":return this.std({color:16184303,transparent:!0,opacity:.25,roughness:.05,metalness:.9});case"trim":return this.std({color:1377799,roughness:.4,metalness:.85});case"boundary":return this.std({map:fs("#2d0a0d","#120405",13),roughness:.6,metalness:.5,emissive:new vt(4722195),emissiveIntensity:.5});case"lab":return this.std({map:fs("#8a6a6b","#3a1013",17),roughness:.38,metalness:.55});case"labDark":return this.std({map:fs("#2a0b0e","#110405",19),roughness:.42,metalness:.7});case"barrier":return M_()}}dispose(){this.surfaces.forEach(t=>t.dispose()),this.glows.forEach(t=>t.dispose()),this.extra.forEach(t=>t.dispose()),this.surfaces.clear(),this.glows.clear()}}function M_(){return new ye({transparent:!0,depthWrite:!1,side:Ke,blending:Ye,uniforms:{uTime:Es,uColor:{value:new vt(Zt.blue).multiplyScalar(.15)}},vertexShader:`
      varying vec3 vPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      varying vec3 vPos;
      varying vec2 vUv;
      void main() {
        float lines = 0.5 + 0.5 * sin(vPos.y * 9.0 - uTime * 4.0);
        float hex = 0.5 + 0.5 * sin((vPos.x + vPos.z) * 3.0 + uTime * 1.5);
        float edge = smoothstep(0.85, 1.0, max(abs(vUv.y * 2.0 - 1.0), abs(vUv.x * 2.0 - 1.0)));
        float a = 0.03 + lines * 0.06 + hex * 0.03 + edge * 0.45;
        gl_FragColor = vec4(uColor * (0.55 + edge * 1.4), a);
      }`})}function b_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new we;let h=0;for(let c=0;c<i.length;++c){const u=i[c];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(e){let c=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+c);c+=i[d].attributes.position.count}l.setIndex(u)}for(const c in r){const u=qh(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(const c in a){const u=a[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<a[c].length;++v)f.push(a[c][v][d]);const m=qh(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}return l}function qh(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){const c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}const a=new t(r),o=new De(a,e,n);let l=0;for(let h=0;h<i.length;++h){const c=i[h];if(c.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=c.count;d<f;d++)for(let m=0;m<e;m++){const v=c.getComponent(d,m);o.setComponent(d+u,m,v)}}else a.set(c.array,l);l+=c.count*e}return s!==void 0&&(o.gpuType=s),o}function de(i,t,e,n,s,r,a=4,o=a){const l=n-i,h=s-t,c=r-e,u=new Be(l,h,c),d=u.attributes.uv,f=[[c,h],[c,h],[l,c],[l,c],[l,h],[l,h]];for(let m=0;m<6;m++){const[v,g]=f[m],p=m===2||m===3?a:o;for(let y=0;y<4;y++){const x=m*4+y;d.setXY(x,d.getX(x)*v/a,d.getY(x)*g/p)}}return u.translate(i+l/2,t+h/2,e+c/2),u}function S_(i,t,e,n,s=4){const r=[],a=[],o=[],l=(f,m,v,g,p,y,x,_)=>{const R=r.length/3;r.push(...f,...m,...v,...g),a.push(...p,...y,...x,..._),o.push(R,R+1,R+2,R,R+2,R+3)},h=f=>[i[f],e[f],t[f]],c=f=>[i[f],n[f],t[f]],u=f=>[i[f]/s,t[f]/s];l(h(0),h(1),h(2),h(3),u(0),u(1),u(2),u(3)),l(c(0),c(3),c(2),c(1),u(0),u(3),u(2),u(1));for(let f=0;f<4;f++){const m=(f+1)%4,v=Math.hypot(i[m]-i[f],t[m]-t[f])/s;l(c(f),c(m),h(m),h(f),[0,n[f]/s],[v,n[m]/s],[v,e[m]/s],[0,e[f]/s])}const d=new we;return d.setAttribute("position",new ee(r,3)),d.setAttribute("uv",new ee(a,2)),d.setIndex(o),d.computeVertexNormals(),d}function Kr(i,t,e,n,s,r,a){const o=Math.hypot(e-i,n-t),l=new Be(r,a,o);return l.rotateY(Math.atan2(e-i,n-t)),l.translate((i+e)/2,s,(t+n)/2),l}function vi(i){if(i.length===0)return null;for(const e of i){if(!e.index){const n=e.attributes.position.count,s=[];for(let r=0;r<n;r++)s.push(r);e.setIndex(s)}e.attributes.normal===void 0&&e.computeVertexNormals();for(const n of Object.keys(e.attributes))n!=="position"&&n!=="normal"&&n!=="uv"&&e.deleteAttribute(n);e.attributes.uv||e.setAttribute("uv",new ee(new Float32Array(e.attributes.position.count*2),2))}const t=b_(i,!1);return i.forEach(e=>e.dispose()),t}class Yh{constructor(){M(this,"groups",new Map)}add(t,e){let n=this.groups.get(t);n||(n=[],this.groups.set(t,n)),n.push(e)}build(t,e){const n=[];return this.groups.forEach((s,r)=>{const a=vi(s);if(!a)return;const o=new Nt(a,r);o.castShadow=e.cast,o.receiveShadow=e.receive,o.matrixAutoUpdate=!1,o.updateMatrix(),t.add(o),n.push(o)}),this.groups.clear(),n}}const vd=Object.freeze({red:"#E30016",wine:"#72151D",bone:"#F1EDE7",ink:"#030303",white:"#FFFFFF"});function Cl(i){let t=String(i).replace("#","").trim();(t.length===3||t.length===4)&&(t=[...t].map(n=>n+n).join(""));const e=parseInt(t.slice(0,6),16);return[e>>16&255,e>>8&255,e&255]}function w_([i,t,e]){const n=s=>Math.max(0,Math.min(255,Math.round(s))).toString(16).padStart(2,"0");return`#${n(i)}${n(t)}${n(e)}`.toUpperCase()}function nr(i,t,e){const n=Cl(i),s=Cl(t);return w_(n.map((r,a)=>r+(s[a]-r)*e))}function ba(i,t){const[e,n,s]=Cl(i);return`rgba(${e}, ${n}, ${s}, ${t})`}const{red:E_,wine:T_,bone:A_,ink:C_,white:R_}=vd,P_=Object.freeze({night:["ink","wine",.16],dusk:["ink","wine",.42],mesa:["wine","ink",.38],ember:["wine","red",.5],rose:["red","bone",.45],blush:["red","bone",.78],tan:["bone","wine",.24],saddle:["bone","wine",.52],umber:["wine","ink",.62],smoke:["bone","ink",.55],ash:["bone","ink",.32]}),jh={red:E_,wine:T_,bone:A_,ink:C_,white:R_},L_=Object.freeze(Object.fromEntries(Object.entries(P_).map(([i,[t,e,n]])=>[i,nr(jh[t],jh[e],n)]))),rt=Object.freeze({...vd,...L_});Object.freeze({bg:rt.night,bgDeep:rt.ink,bgHorizon:rt.dusk,surface:nr(rt.night,rt.wine,.22),surfaceRaised:nr(rt.night,rt.wine,.38),fg:rt.bone,fgStrong:rt.white,fgSecondary:rt.ash,fgMuted:rt.smoke,accent:rt.red,accentDeep:rt.wine,accentSoft:rt.rose,line:rt.ember,paper:rt.bone,paperShade:rt.tan,paperInk:nr(rt.ink,rt.wine,.3),paperLine:rt.saddle,player:rt.bone,hostile:rt.red,collectible:rt.rose,world:rt.tan,quiet:nr(rt.dusk,rt.ash,.25)});Object.freeze({neutral:[rt.ink,rt.night,rt.umber,rt.smoke,rt.tan,rt.bone,rt.white],red:[rt.ink,rt.wine,rt.ember,rt.red,rt.rose,rt.blush],moon:[rt.ink,rt.dusk,rt.saddle,rt.tan,rt.bone,rt.white],star:[rt.ink,rt.wine,rt.red,rt.rose,rt.blush],earth:[rt.ink,rt.umber,rt.mesa,rt.saddle,rt.tan,rt.bone],wine:[rt.ink,rt.night,rt.wine,rt.ember,rt.rose]});function Na(i=1){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const An=Math.PI*2;function D_(i,t,e,n,s,{seed:r=7,density:a=.6,colors:o=[rt.tan,rt.ember],alpha:l=.08}={}){const h=Na(r),c=Math.round(n*s*a/1e3);i.save();for(let u=0;u<c;u++){i.globalAlpha=l*(.4+h()*.6),i.fillStyle=o[h()*o.length|0];const d=h()<.9?1:2;i.fillRect(t+h()*n,e+h()*s,d,d)}i.restore()}function xd(i,t,{angle:e=0,gap:n=4,color:s=rt.ink,width:r=1,alpha:a=1,bounds:o}){const[l,h,c,u]=o;i.save(),i.beginPath(),t(i),i.clip(),i.globalAlpha=a,i.strokeStyle=s,i.lineWidth=r;const d=l+c/2,f=h+u/2,m=Math.hypot(c,u)/2+n;i.translate(d,f),i.rotate(e),i.beginPath();for(let v=-m;v<=m;v+=n)i.moveTo(-m,v),i.lineTo(m,v);i.stroke(),i.restore()}function I_(i,t,e,n,{face:s=rt.bone,ink:r=rt.wine,rim:a=rt.ember,phase:o=0,shadow:l=rt.night,rings:h=3,hatch:c=!0,glow:u=.18}={}){i.save();const d=(1+Math.cos((o%1+1)%1*An))/2;if(u*=.15+.85*d,u>0){const m=i.createRadialGradient(t,e,n*.8,t,e,n*2.4);m.addColorStop(0,ba(s,u)),m.addColorStop(1,ba(s,0)),i.fillStyle=m,i.beginPath(),i.arc(t,e,n*2.4,0,An),i.fill()}i.fillStyle=s,i.beginPath(),i.arc(t,e,n,0,An),i.fill(),c&&xd(i,m=>{m.arc(t,e,n,0,An)},{angle:-.5,gap:Math.max(2.2,n/9),color:r,width:Math.max(.6,n/60),alpha:.22,bounds:[t-n,e-n*.1,n*2,n*1.1]}),i.strokeStyle=a;for(let m=0;m<h;m++)i.globalAlpha=.55-m*.12,i.lineWidth=Math.max(.8,n/40),i.beginPath(),i.arc(t,e,n*(1-.1*(m+1)),0,An),i.stroke();i.globalAlpha=1,i.lineWidth=Math.max(1,n/26),i.beginPath(),i.arc(t,e,n,0,An),i.stroke();const f=(o%1+1)%1;if(f>.001&&f<.999){i.save(),i.beginPath(),i.arc(t,e,n+.5,0,An),i.clip(),i.fillStyle=l,i.globalAlpha=.9;const m=Math.cos(f*An),v=f<.5;i.beginPath(),i.arc(t,e,n+1,v?-Math.PI/2:Math.PI/2,v?Math.PI/2:3*Math.PI/2,!1),i.ellipse(t,e,Math.abs(m)*(n+1),n+1,0,v?Math.PI/2:3*Math.PI/2,v?-Math.PI/2:Math.PI/2,m>0),i.fill(),i.restore()}i.restore()}function Zh(i,t,e,n,{seed:s=3,height:r=60,fill:a=rt.mesa,strata:o=rt.ember,bottom:l,plateaus:h=3,strataAlpha:c=.35}={}){const u=Na(s),d=e-t,f=[[t,n-r*(.15+u()*.15)]],m=d/h;for(let g=0;g<h;g++){const p=t+g*m+m*(.1+u()*.15),y=t+(g+1)*m-m*(.1+u()*.15),x=n-r*(.65+u()*.35),_=m*(.06+u()*.06);f.push([p,n-r*(.15+u()*.2)]),f.push([p+_,x]),f.push([y-_,x+(u()-.5)*3]),f.push([y,n-r*(.15+u()*.2)])}f.push([e,n-r*(.12+u()*.15)]);const v=g=>{g.moveTo(t,l??n+2);for(const[p,y]of f)g.lineTo(p,y);g.lineTo(e,l??n+2),g.closePath()};return i.fillStyle=a,i.beginPath(),v(i),i.fill(),xd(i,v,{angle:0,gap:Math.max(3,r/9),color:o,width:1,alpha:c,bounds:[t,n-r,d,(l??n)-n+r+2]}),f}function U_(i,t,e,n,{fill:s=rt.ink,arms:r=[.55,.35],seed:a=1}={}){const o=Math.max(3,n*.16),l=Na(a);i.save(),i.fillStyle=s;const h=(c,u,d,f)=>{i.beginPath(),i.moveTo(c-d/2,u+f),i.lineTo(c-d/2,u+d/2),i.arc(c,u+d/2,d/2,Math.PI,0),i.lineTo(c+d/2,u+f),i.closePath(),i.fill()};h(t,e-n,o,n),r.forEach((c,u)=>{const d=u%2===0?-1:1,f=e-n*c,m=o*(1.3+l()*.4),v=n*(.22+l()*.12);i.fillRect(t+(d<0?-m:0),f-o*.35,m,o*.7),h(t+d*m,f-v,o*.8,v+o*.35)}),i.restore()}function N_(i,t,e,n,s=rt.bone,r=1){i.save(),i.globalAlpha=r,i.fillStyle=s,i.beginPath(),i.moveTo(t,e-n),i.quadraticCurveTo(t,e,t+n,e),i.quadraticCurveTo(t,e,t,e+n),i.quadraticCurveTo(t,e,t-n,e),i.quadraticCurveTo(t,e,t,e-n),i.fill(),i.restore()}function k_(i,t,e,n,{fill:s=rt.rose,edge:r=rt.bone,rot:a=-Math.PI/2,points:o=5,inner:l=.45}={}){i.save(),i.beginPath();for(let h=0;h<o*2;h++){const c=h%2===0?n:n*l,u=a+h*Math.PI/o,d=t+Math.cos(u)*c,f=e+Math.sin(u)*c;h===0?i.moveTo(d,f):i.lineTo(d,f)}i.closePath(),i.fillStyle=s,i.fill(),i.lineWidth=Math.max(1,n/7),i.strokeStyle=r,i.lineJoin="round",i.stroke(),i.restore()}function F_(i,t,e,n,s,{seed:r=11,count:a=80,color:o=rt.bone,max:l=1.6,alpha:h=.55,twinkle:c=0}={}){const u=Na(r);for(let d=0;d<a;d++){const f=t+u()*n,m=e+u()*s*u(),v=.4+u()*l,g=u()*An,p=h*(.35+u()*.65)*(c?.75+.25*Math.sin(c*An+g):1);v>l*.85?N_(i,f,m,v*2.2,o,p):(i.globalAlpha=p,i.fillStyle=o,i.fillRect(f,m,v,v),i.globalAlpha=1)}}const Sa=new Map;function ka(i,t,e,n,s=!1){const r=Sa.get(i);if(r)return r;const a=document.createElement("canvas");a.width=t,a.height=e,n(a.getContext("2d"));const o=new Zu(a);return o.colorSpace=qe,s&&(o.wrapS=Rs,o.repeat.set(2,1)),o.anisotropy=4,Sa.set(i,o),o}function _d(){return ka("moon",512,512,i=>{const t=i.createRadialGradient(256,256,140,256,256,254);t.addColorStop(0,ba(rt.bone,.16)),t.addColorStop(1,ba(rt.bone,0)),i.fillStyle=t,i.fillRect(0,0,512,512),I_(i,256,256,150,{face:rt.bone,ink:rt.wine,rim:rt.saddle,rings:3,glow:0,phase:.1,shadow:rt.night})})}function yd(i){return ka(`mesa:${i}`,4096,256,n=>{Zh(n,-40,4136,196,{seed:i,height:150,fill:rt.mesa,strata:rt.ember,bottom:256,plateaus:7,strataAlpha:.22}),Zh(n,-40,4136,238,{seed:i+9,height:80,fill:rt.umber,strata:rt.mesa,bottom:256,plateaus:11,strataAlpha:.7});for(const[s,r]of[[4096*.13,46],[4096*.47,38],[4096*.81,52]])U_(n,s,250,r,{fill:rt.night,seed:(s|0)+i});D_(n,0,0,4096,256,{seed:i+3,density:.5,colors:[rt.tan,rt.ember],alpha:.12})},!0)}function z_(){return ka("stampStar",128,128,i=>{k_(i,64,66,52,{fill:"#FFFFFF",edge:"#FFFFFF"})})}function O_(){return ka("stars",1024,256,i=>{F_(i,0,0,1024,256,{seed:23,count:120,color:rt.tan,max:1.5,alpha:.5})},!0)}function B_(){Sa.forEach(i=>i.dispose()),Sa.clear()}const wa=new Map;function Ea(i,t){const e=wa.get(i);if(e)return e;const n={body:[],dark:[],accent:[],light:[]};t(n);const s={body:vi(n.body),dark:vi(n.dark),accent:vi(n.accent),light:vi(n.light)};return wa.set(i,s),s}function Di(i,t,e=0){const n=new ed;n.moveTo(i[0][0],i[0][1]);for(let r=1;r<i.length;r++)n.lineTo(i[r][0],i[r][1]);n.closePath();const s=new Yl(n,{depth:t,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:1});return s.rotateY(-Math.PI/2),s.translate(e+t,0,0),s}function $e(i,t,e,n,s,r,a,o,l=0){const h=new Je(i,t,e,n);return s&&h.rotateX(s),l&&h.rotateY(l),h.translate(r,a,o),h}function ne(i,t,e,n,s,r){return de(i-n/2,t-s/2,e-r/2,i+n/2,t+s/2,e+r/2,1)}function H_(i){return Ea(`hull:${i}`,t=>{const e=Qe[i],n=e.length,s=e.width,r=i==="bastion"?.85:i==="hornet"?.62:.72,a=s-r*2-.08,o=e.turretHeight;if(i==="hornet"){t.body.push(Di([[-n/2,.45],[n/2-.2,.45],[n/2+.15,.62],[n*.2,o-.02],[-n/2+.3,o],[-n/2,o-.25]],a,-a/2));for(const l of[-1,1])t.body.push(Di([[-n/2-.05,.92],[n/2-.4,.92],[n/2+.1,.7],[n/2+.1,.62],[n/2-.5,1.08],[-n/2+.1,1.08]],r+.1,l*(s/2-r/2)-(r+.1)/2)),t.accent.push(ne(l*(s/2+.03),.98,0,.06,.07,n*.8)),t.dark.push(ne(l*(a/2-.15),o+.2,-n/2+.35,.08,.5,.6));t.light.push(ne(0,.75,n/2+.12,a*.7,.06,.06))}else if(i==="vanguard"){t.body.push(Di([[-n/2,.42],[n/2-.3,.42],[n/2+.1,.72],[n/2-.55,o-.05],[-n/2+.2,o],[-n/2,o-.35]],a,-a/2));for(const l of[-1,1])t.body.push(Di([[-n/2-.1,.98],[n/2-.3,.98],[n/2+.12,.74],[n/2+.12,.66],[n/2-.45,1.16],[-n/2+.05,1.16]],r+.12,l*(s/2-r/2)-(r+.12)/2)),t.accent.push(ne(l*(s/2+.05),1.06,-.2,.06,.08,n*.62)),t.dark.push(ne(l*(a/2-.35),o+.06,-n/2+.55,.35,.22,.7)),t.light.push(ne(l*(a/2-.25),.95,n/2-.05,.35,.1,.06));t.dark.push(ne(0,o+.02,-n/2+.25,a*.8,.1,.3))}else{t.body.push(Di([[-n/2,.4],[n/2-.15,.4],[n/2+.15,.95],[n/2-.35,o-.02],[-n/2+.15,o],[-n/2,o-.2]],a,-a/2));for(const l of[-1,1])t.body.push(Di([[-n/2-.1,.55],[n/2-.1,.55],[n/2+.2,.85],[n/2+.2,1.25],[n/2-.3,1.38],[-n/2+.1,1.38]],r+.16,l*(s/2-r/2)-(r+.16)/2)),t.accent.push(ne(l*(s/2+.09),1,0,.06,.09,n*.75)),t.accent.push(ne(l*(s/2+.09),.78,0,.06,.05,n*.75)),t.dark.push($e(.12,.14,.6,8,0,l*(a/2-.25),o+.25,-n/2+.3)),t.light.push(ne(l*(a/2-.3),1,n/2+.16,.4,.12,.05));t.dark.push(ne(0,1.15,n/2-.02,a*.92,.35,.18))}t.accent.push(ne(0,o-.25,-n/2-.04,a*.7,.07,.04))})}function V_(i){return Ea(`wheels:${i}`,t=>{const e=Qe[i],n=e.length,s=e.width,r=i==="bastion"?6:5,a=i==="hornet"?.3:.34;for(const o of[-1,1]){const l=o*(s/2+.01);for(let h=0;h<r;h++){const c=-n/2+.55+h*(n-1.1)/(r-1);t.dark.push(Kh($e(a,a,.12,12,0,0,0,0),l,.42,c)),t.accent.push(Kh($e(.07,.07,.14,6,0,0,0,0),l+o*.01,.42,c))}}})}function Kh(i,t,e,n){return i.rotateZ(Math.PI/2),i.translate(t,e,n),i}function G_(i,t){const e=t==="bastion"?1.12:t==="hornet"?.88:1,n=Ge[i].barrelLength,s=Ea(`turret:${i}:${t}`,a=>{const o=e;if(i==="plasma")a.body.push($e(.95*o,1.1*o,.55,6,0,0,.28,-.05,Math.PI/6)),a.dark.push($e(1.12*o,1.15*o,.1,6,0,0,.02,-.05,Math.PI/6)),a.accent.push(ne(0,.4,-1*o,.9*o,.06,.06)),a.dark.push(ne(.55*o,.62,-.5,.25,.18,.5)),a.light.push(ne(.55*o,.62,-.24,.12,.08,.04));else if(i==="rail"){a.body.push(Di([[-1*o,0],[.7*o,0],[1*o,.25],[.6*o,.5],[-.9*o,.5]],1.6*o,-.8*o)),a.dark.push(ne(0,.6,-.6,1.1*o,.22,.6)),a.accent.push(ne(0,.72,-.6,.9*o,.04,.5));for(const l of[-1,1])a.accent.push(ne(l*.82*o,.25,0,.04,.06,1.4*o))}else if(i==="volt"){const l=new bi(.95*o,16,8,0,Math.PI*2,0,Math.PI/2);l.scale(1,.7,1.1),a.body.push(l),a.dark.push($e(1*o,1.05*o,.12,16,0,0,.02,0)),a.accent.push($e(.98*o,.98*o,.05,16,0,0,.12,0)),a.light.push(ne(0,.62*o,-.4,.3,.06,.3))}else a.body.push(ne(0,.3,-.1,1.5*o,.6,1.5*o)),a.dark.push($e(.6*o,.65*o,.25,12,0,0,.6,-.1)),a.accent.push(ne(0,.45,.66*o,1.2*o,.05,.04))}),r=Ea(`barrel:${i}:${t}`,a=>{const o=e;if(i==="plasma"){a.body.push(ne(0,0,.55,.55*o,.45*o,.6)),a.dark.push($e(.17*o,.2*o,n-.4,12,Math.PI/2,0,0,.4+(n-.4)/2));for(let l=0;l<3;l++)a.accent.push($e(.23*o,.23*o,.07,12,Math.PI/2,0,0,1+l*.35));a.dark.push($e(.27*o,.25*o,.35,8,Math.PI/2,0,0,n-.15)),a.light.push($e(.12*o,.12*o,.02,10,Math.PI/2,0,0,n+.03))}else if(i==="rail"){a.body.push(ne(0,0,.7,.6*o,.4*o,.6));for(const l of[-1,1])a.dark.push(ne(l*.17*o,0,.4+(n-.4)/2,.12*o,.3*o,n-.4));a.accent.push(ne(0,0,.5+(n-.5)/2,.06,.08*o,n-.6));for(let l=0;l<4;l++)a.dark.push(ne(0,.19*o,1+l*.6,.48*o,.06,.12));a.light.push(ne(0,0,n,.2*o,.1,.03))}else if(i==="volt"){a.body.push(ne(0,0,.6,.45*o,.4*o,.5)),a.dark.push($e(.13*o,.17*o,n-.6,10,Math.PI/2,0,0,.6+(n-.6)/2));for(let l=0;l<3;l++){const h=new Is(.24*o,.05,6,16);h.translate(0,0,1+l*.32),a.accent.push(h)}for(let l=0;l<3;l++){const h=l/3*Math.PI*2,c=ne(0,0,0,.06,.06,.5);c.rotateX(.35),c.translate(0,.16*o,0),c.rotateZ(h),c.translate(0,0,n-.2),a.dark.push(c)}a.light.push(new bi(.11*o,8,6).translate(0,0,n))}else{a.body.push(ne(0,.05,.75,1.15*o,.85*o,1.5));for(const l of[-1,1])for(const h of[-1,1])a.dark.push($e(.19*o,.19*o,.3,10,Math.PI/2,l*.27*o,.05+h*.21*o,n-.05)),a.light.push($e(.12*o,.12*o,.02,8,Math.PI/2,l*.27*o,.05+h*.21*o,n+.11));a.accent.push(ne(0,.5*o,.75,1.17*o,.05,1.3))}});return{turret:s,barrel:r}}class Md{constructor(t,e,n){M(this,"root",new He);M(this,"hull",new He);M(this,"turret",new He);M(this,"barrelPivot",new He);M(this,"recoil",new He);M(this,"shield");M(this,"trackTex");M(this,"bodyMat");M(this,"darkMat");M(this,"accentMat");M(this,"lightMat");M(this,"trackMats",[]);M(this,"ownGeos",[]);M(this,"shieldMat");M(this,"look");M(this,"accentColor",new vt);M(this,"baseBody",new vt);this.look=t;const s=Qe[t.hull];this.bodyMat=new Ss({color:t.body,metalness:t.metal,roughness:.45,envMap:e,envMapIntensity:.5}),this.darkMat=new Ss({color:853253,metalness:.8,roughness:.45,envMap:e,envMapIntensity:.8}),this.accentColor.setHex(t.accent).multiplyScalar(1.45),this.baseBody.setHex(t.body),this.accentMat=new Te({color:this.accentColor.clone(),toneMapped:!1}),this.lightMat=new Te({color:new vt(t.light).multiplyScalar(1.25),toneMapped:!1});const r=(f,m)=>{const v=[[m.body,this.bodyMat],[m.dark,this.darkMat],[m.accent,this.accentMat],[m.light,this.lightMat]];for(const[g,p]of v){if(!g)continue;const y=new Nt(g,p);y.castShadow=n&&p!==this.accentMat&&p!==this.lightMat,f.add(y)}},a=t.hull==="bastion"?.85:t.hull==="hornet"?.62:.72,o=g_(),l=o.clone(),h=o.clone();for(const f of[l,h])f.needsUpdate=!0,f.wrapS=f.wrapT=Rs,f.repeat.set(1,s.length/1.2);this.trackTex=[l,h];for(const[f,m]of[[1,l],[-1,h]]){const v=new Ss({map:m,color:9734535,metalness:.6,roughness:.7});this.trackMats.push(v);const g=new Be(a,.86,s.length+.1),p=g.attributes.position,y=g.attributes.uv;for(let _=0;_<p.count;_++)y.setXY(_,(p.getX(_)+p.getY(_))/a,p.getZ(_)/s.length+.5);g.translate(f*(s.width/2-a/2),.43,0),this.ownGeos.push(g);const x=new Nt(g,v);x.castShadow=n,this.hull.add(x)}r(this.hull,H_(t.hull)),r(this.hull,V_(t.hull));const{turret:c,barrel:u}=G_(t.weapon,t.hull);this.turret.position.y=s.turretHeight,r(this.turret,c),this.barrelPivot.position.y=.42,this.turret.add(this.barrelPivot),this.barrelPivot.add(this.recoil),r(this.recoil,u),this.shieldMat=new ye({transparent:!0,depthWrite:!1,blending:Ye,uniforms:{uColor:{value:new vt(16250353)},uTime:{value:0},uAlpha:{value:1}},vertexShader:`
        varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vP = position;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform vec3 uColor; uniform float uTime; uniform float uAlpha;
        varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main() {
          float f = pow(1.0 - abs(dot(vN, vV)), 2.5);
          float hex = step(0.92, fract(vP.y * 3.0 + uTime * 0.6)) * 0.35;
          gl_FragColor = vec4(uColor * 1.8, (f * 0.85 + hex * 0.4 + 0.04) * uAlpha);
        }`});const d=new bi(1,24,14);this.ownGeos.push(d),this.shield=new Nt(d,this.shieldMat),this.shield.scale.set(s.width*.85,s.turretHeight*1.5,s.length*.7),this.shield.position.y=s.turretHeight*.5,this.shield.visible=!1,this.root.add(this.hull,this.turret,this.shield)}setTracks(t,e){this.trackTex[0].offset.y=-t/1.2,this.trackTex[1].offset.y=-e/1.2}setShield(t,e,n){this.shield.visible=t,t&&(this.shieldMat.uniforms.uTime.value=e,this.shieldMat.uniforms.uAlpha.value=n)}setWreck(t){this.bodyMat.color.copy(this.baseBody).multiplyScalar(1-t*.85),this.accentMat.color.copy(this.accentColor).multiplyScalar(1-t),this.lightMat.visible=t<.5}setHitFlash(t){this.bodyMat.emissive.setRGB(t*.32,t*.22,t*.14)}dispose(){this.root.removeFromParent(),this.bodyMat.dispose(),this.darkMat.dispose(),this.accentMat.dispose(),this.lightMat.dispose(),this.shieldMat.dispose(),this.trackMats.forEach(t=>t.dispose()),this.trackTex.forEach(t=>t.dispose()),this.ownGeos.forEach(t=>t.dispose())}}function W_(){wa.forEach(i=>{i.body?.dispose(),i.dark?.dispose(),i.accent?.dispose(),i.light?.dispose()}),wa.clear()}class X_{constructor(t){M(this,"scene",new ma);M(this,"camera",new ze(38,1,.1,400));M(this,"mats");M(this,"geos",[]);M(this,"turntable",new He);M(this,"rings",[]);M(this,"model",null);M(this,"lookKey","");M(this,"env");M(this,"spinBoost",0);M(this,"offset",.32);M(this,"vw",1);M(this,"vh",1);this.env=t,this.mats=new gd(t),this.scene.background=new vt(1705480),this.scene.fog=new Ra(1902345,.028),this.scene.add(new rd(14866130,1705480,.75));const e=new bx(15855079,70,40,.5,.7,1.4);e.position.set(4,12,6),e.target.position.set(0,0,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),this.scene.add(e,e.target);const n=new xa(Zt.cyan,18,18,1.6);n.position.set(-6,2.5,-2);const s=new xa(Zt.amber,16,18,1.6);s.position.set(6,2.5,-3),this.scene.add(n,s);const r=new Nt(this.geo(new Xl(40,64).rotateX(-Math.PI/2)),this.mats.surface("deck"));r.receiveShadow=!0,this.scene.add(r);const a=new Nt(this.geo(new Je(4.2,4.4,.3,64)),this.mats.surface("deck"));a.position.y=.15,a.receiveShadow=!0,this.turntable.add(a),this.scene.add(this.turntable);for(let d=0;d<3;d++){const f=new Nt(this.geo(new Is(4.6+d*1.1,.03+d*.01,6,96).rotateX(Math.PI/2)),this.mats.glow(d===1?"amber":"cyan",1.6));f.position.y=.05+d*.02,this.rings.push(f),this.scene.add(f)}for(let d=-6;d<=6;d++){const f=d*2.4,m=-11-Math.abs(d)*.4,v=new Nt(this.geo(de(f-1.15,0,m-.2,f+1.15,2.2+(d%2?.25:0),m+.2)),this.mats.surface("darkMetal"));if(this.scene.add(v),d%3===0){const g=new Nt(this.geo(de(f-.18,0,m-.25,f+.18,3.6,m+.25)),this.mats.surface("metal")),p=new Nt(this.geo(de(f-.22,3.6,m-.22,f+.22,4.1,m+.22)),this.mats.glow(d===0?"amber":"blue",1.1));this.scene.add(g,p)}}const o=new Nt(this.geo(new Je(90,90,70,64,1,!0)),this.mats.track(new Te({map:O_(),side:Ae,transparent:!0,depthWrite:!1,fog:!1})));o.position.y=40,o.renderOrder=-10,this.scene.add(o);const l=new bs(this.mats.track(new Bi({map:_d(),transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,color:new vt(.92,.9,.88)})));l.position.set(-36,10,-62),l.scale.set(14,14,1),l.renderOrder=-9,this.scene.add(l);const h=new Nt(this.geo(new Je(80,80,15,64,1,!0)),this.mats.track(new Te({map:yd(5),side:Ae,transparent:!0,alphaTest:.5,depthWrite:!1,fog:!1,color:new vt(.55,.5,.5)})));h.position.y=4.5,h.renderOrder=-8,this.scene.add(h);const c=this.mats.track(new Bi({map:Ua(),color:new vt(Zt.amber).multiplyScalar(.18),transparent:!0,blending:Ye,depthWrite:!1})),u=new bs(c);u.scale.set(16,6,1),u.position.set(0,.3,0),this.scene.add(u)}geo(t){return this.geos.push(t),t}setLook(t){const e=JSON.stringify(t);e!==this.lookKey&&(this.lookKey=e,this.model?.dispose(),this.model=new Md(t,this.env,!0),this.model.root.position.y=.3,this.model.turret.position.y=Qe[t.hull].turretHeight,this.turntable.add(this.model.root),this.spinBoost=1.6)}resize(t,e){this.vw=Math.max(1,t),this.vh=Math.max(1,e),this.offset=t<900?0:.3}update(t,e){Es.value=e,this.spinBoost=Math.max(0,this.spinBoost-t),this.turntable.rotation.y+=t*(.25+this.spinBoost*1.5),this.model&&(this.model.turret.rotation.y=Math.sin(e*.4)*.6,this.model.barrelPivot.rotation.x=-.05-Math.sin(e*.6)*.05,this.model.setTracks(e*.6,e*.6)),this.rings.forEach((r,a)=>r.rotation.y=e*(a%2?-.2:.15));const n=.6+Math.sin(e*.08)*.25,s=15.5;this.camera.position.set(Math.sin(n)*s,4.6,Math.cos(n)*s),this.camera.lookAt(0,1.1,0),this.camera.setViewOffset(this.vw,this.vh,-this.offset*this.vw*.5,0,this.vw,this.vh)}dispose(){this.model?.dispose(),this.geos.forEach(t=>t.dispose()),this.mats.dispose()}}const bd=.6;function mi(i,t,e){let n;return i.axis==="x"?n=(t-i.minX)/(i.maxX-i.minX):n=(e-i.minZ)/(i.maxZ-i.minZ),n=n<0?0:n>1?1:n,i.dir===-1&&(n=1-n),i.h0+(i.h1-i.h0)*n}class $_{constructor(t){M(this,"boxes");M(this,"ramps");M(this,"solidRamps");M(this,"half");this.boxes=t.boxes,this.ramps=t.ramps,this.half=t.half,this.solidRamps=t.ramps.map(e=>e.bridge!==!0)}surfaceHeight(t,e,n,s=_a){const r=n+s;let a=0;const o=this.boxes;for(let h=0;h<o.length;h++){const c=o[h];!c.walkable||c.maxY>r||c.maxY<=a||t<c.minX||t>c.maxX||e<c.minZ||e>c.maxZ||(a=c.maxY)}const l=this.ramps;for(let h=0;h<l.length;h++){const c=l[h];if(t<c.minX||t>c.maxX||e<c.minZ||e>c.maxZ)continue;const u=mi(c,t,e);u<=r&&u>a&&(a=u)}return a}circleBlocked(t,e,n,s){return this.resolveCircle(q_.set(t,e),n,s,null)}resolveCircle(t,e,n,s){let r=!1;const a=e+Vx,o=e+_a,l=this.boxes;for(let c=0;c<l.length;c++){const u=l[c];!u.blocksTanks||u.maxY<=o||u.minY>=a||t.x<u.minX-n||t.x>u.maxX+n||t.z<u.minZ-n||t.z>u.maxZ+n||Jh(t,n,u.minX,u.minZ,u.maxX,u.maxZ,s)&&(r=!0)}const h=this.ramps;for(let c=0;c<h.length;c++){const u=h[c];if(t.x<u.minX-n||t.x>u.maxX+n||t.z<u.minZ-n||t.z>u.maxZ+n)continue;const d=t.x<u.minX?u.minX:t.x>u.maxX?u.maxX:t.x,f=t.z<u.minZ?u.minZ:t.z>u.maxZ?u.maxZ:t.z,m=mi(u,d,f);m<=o||!this.solidRamps[c]&&m-bd>=a||t.x>=u.minX&&t.x<=u.maxX&&t.z>=u.minZ&&t.z<=u.maxZ&&mi(u,t.x,t.z)<=o||Jh(t,n,u.minX,u.minZ,u.maxX,u.maxZ,s)&&(r=!0)}return r}raycast(t,e,n,s,r,a,o,l,h=!0){let c=o,u=0,d=0,f=0,m=!1;if(r<-1e-9){const _=-e/r;_>=0&&_<c&&(c=_,u=0,d=1,f=0,m=!0)}const v=1/(s||1e-12),g=1/(r||1e-12),p=1/(a||1e-12),y=this.boxes;for(let _=0;_<y.length;_++){const R=y[_];if(h?!R.blocksShots:!R.blocksTanks)continue;let T=(R.minX-t)*v,C=(R.maxX-t)*v,I=Math.min(T,C),w=Math.max(T,C),b=0;T=(R.minY-e)*g,C=(R.maxY-e)*g;let L=Math.min(T,C);if(L>I&&(I=L,b=1),w=Math.min(w,Math.max(T,C)),T=(R.minZ-n)*p,C=(R.maxZ-n)*p,L=Math.min(T,C),L>I&&(I=L,b=2),w=Math.min(w,Math.max(T,C)),!(w<0||I>w||I>=c)){if(I<0){c=0,u=-s,d=-r,f=-a,m=!0;continue}c=I,m=!0,u=b===0?-Math.sign(s):0,d=b===1?-Math.sign(r):0,f=b===2?-Math.sign(a):0}}const x=this.ramps;for(let _=0;_<x.length;_++){const R=x[_];let T=0,C=0,I;const w=R.axis==="x"?R.maxX-R.minX:R.maxZ-R.minZ,b=(R.h1-R.h0)/w*R.dir;R.axis==="x"?(T=b,I=R.dir===1?R.h0-b*R.minX:R.h0-b*R.maxX):(C=b,I=R.dir===1?R.h0-b*R.minZ:R.h0-b*R.maxZ);const L=r-T*s-C*a;if(Math.abs(L)<1e-9)continue;const O=(T*t+C*n+I-e)/L;if(O<0||O>=c)continue;const z=t+s*O,V=n+a*O;if(z<R.minX||z>R.maxX||V<R.minZ||V>R.maxZ)continue;c=O,m=!0;const j=Math.sqrt(T*T+1+C*C);u=-T/j,d=1/j,f=-C/j,L>0&&(u=-u,d=-d,f=-f)}if(m&&l){l.t=c,l.x=t+s*c,l.y=e+r*c,l.z=n+a*c;const _=Math.sqrt(u*u+d*d+f*f)||1;l.nx=u/_,l.ny=d/_,l.nz=f/_}return m}segmentClear(t,e,n,s,r,a){return!this.raycast(t,e,n,s-t,r-e,a-n,.999,null,!0)}}const q_={x:0,z:0,set(i,t){return this.x=i,this.z=t,this}};function Jh(i,t,e,n,s,r,a){const o=i.x<e?e:i.x>s?s:i.x,l=i.z<n?n:i.z>r?r:i.z;let h=i.x-o,c=i.z-l;const u=h*h+c*c;if(u>=t*t)return!1;if(u>1e-10){const p=Math.sqrt(u);h/=p,c/=p;const y=t-p;return i.x+=h*y,i.z+=c*y,a&&(a.x+=h,a.z+=c),!0}const d=i.x-e,f=s-i.x,m=i.z-n,v=r-i.z,g=Math.min(d,f,m,v);return g===d?(i.x=e-t,a&&(a.x-=1)):g===f?(i.x=s+t,a&&(a.x+=1)):g===m?(i.z=n-t,a&&(a.z-=1)):(i.z=r+t,a&&(a.z+=1)),!0}const ps={l:6.1,w:2.5,h:2.6};class Sd{constructor(){M(this,"boxes",[]);M(this,"ramps",[]);M(this,"decor",[])}solid(t,e,n,s,r,a,o,l={}){const h={minX:Math.min(t,s),minY:Math.min(e,r),minZ:Math.min(n,a),maxX:Math.max(t,s),maxY:Math.max(e,r),maxZ:Math.max(n,a),mat:o,blocksTanks:l.blocksTanks??!0,blocksShots:l.blocksShots??!0,walkable:l.walkable??Math.abs(r-e)>=2.4,trim:l.trim??"none",hidden:l.hidden};return this.boxes.push(h),h}block(t,e,n,s,r,a,o={},l=0){return this.solid(t-n/2,l,e-s/2,t+n/2,l+r,e+s/2,a,o)}container(t,e,n,s,r,a=0){const o=n?ps.w:ps.l,l=n?ps.l:ps.w;for(let h=0;h<s;h++)this.block(t,e,o,l,ps.h,h%2===0?r:Y_(r),{trim:h===s-1?j_(r):"none"},a+h*ps.h)}ramp(t,e,n,s,r,a,o,l,h,c={}){let u,d,f,m;n==="x"?(f=e-a/2,m=e+a/2,s===1?(u=t,d=t+r):(u=t-r,d=t)):(u=t-a/2,d=t+a/2,s===1?(f=e,m=e+r):(f=e-r,m=e));const v={minX:u,maxX:d,minZ:f,maxZ:m,axis:n,dir:s,h0:o,h1:l,mat:h,bridge:c.bridge};return this.ramps.push(v),(c.rails??!0)&&this.rails(v),v}rails(t){for(let s=0;s<5;s++){const r=s/5,a=(s+1)/5,o=t.h0+(t.h1-t.h0)*a+1.15,l=t.bridge?Math.max(0,t.h0+(t.h1-t.h0)*r-.6):0;if(t.axis==="x"){const h=t.maxX-t.minX,c=t.dir===1?t.minX+h*r:t.maxX-h*a,u=t.dir===1?t.minX+h*a:t.maxX-h*r;this.solid(c,l,t.minZ-.45,u,o,t.minZ,"trim",{walkable:!1,trim:"none"}),this.solid(c,l,t.maxZ,u,o,t.maxZ+.45,"trim",{walkable:!1,trim:"none"})}else{const h=t.maxZ-t.minZ,c=t.dir===1?t.minZ+h*r:t.maxZ-h*a,u=t.dir===1?t.minZ+h*a:t.maxZ-h*r;this.solid(t.minX-.45,l,c,t.minX,o,u,"trim",{walkable:!1,trim:"none"}),this.solid(t.maxX,l,c,t.maxX+.45,o,u,"trim",{walkable:!1,trim:"none"})}}}rail(t,e,n,s,r,a=1.2){this.solid(t,r,e,n,r+a,s,"trim",{walkable:!1})}boundary(t,e){this.solid(-t-2,0,-t-2,t+2,e,-t,"boundary",{walkable:!1,trim:"cyan"}),this.solid(-t-2,0,t,t+2,e,t+2,"boundary",{walkable:!1,trim:"cyan"}),this.solid(-t-2,0,-t,-t,e,t,"boundary",{walkable:!1,trim:"cyan"}),this.solid(t,0,-t,t+2,e,t,"boundary",{walkable:!1,trim:"cyan"})}mirror(t){t(1),t(-1)}}function Y_(i){switch(i){case"containerCyan":return"containerSteel";case"containerMagenta":return"containerAmber";case"containerSteel":return"containerCyan";default:return"containerMagenta"}}function j_(i){return i==="containerMagenta"||i==="containerAmber"?"magenta":"cyan"}const Ze=Math.PI/2;function Z_(){const i=new Sd,t=72;i.boundary(t,6),i.block(0,0,24,24,3,"deck",{trim:"cyan"}),i.mirror(a=>{i.ramp(-26*a,0,"x",a,14,10,0,3,"deck"),i.container(-7*a,8.5*a,!1,1,"containerCyan",3),i.container(8.5*a,7*a,!0,1,"containerMagenta",3),i.block(0,44*a,60,8,5.5,"metal",{trim:a===1?"magenta":"cyan"}),i.ramp(-46*a,44*a,"x",a,16,8,0,5.5,"metal"),i.ramp(46*a,44*a,"x",a===1?-1:1,16,8,0,5.5,"metal"),i.rail(-30,47.6*a,30,48*a,5.5),i.rail(-30*a,40*a,-12*a,40.4*a,5.5),i.rail(12*a,40*a,30*a,40.4*a,5.5),i.ramp(0,12*a,"z",a,28,8,3,5.5,"metal",{bridge:!0}),i.block(5.3,26*a,.9,.9,4.3,"darkMetal",{walkable:!1}),i.block(-5.3,26*a,.9,.9,4.3,"darkMetal",{walkable:!1}),i.container(-52*a,22*a,!0,2,"containerCyan"),i.container(-40*a,31*a,!1,1,"containerMagenta"),i.container(-34*a,18*a,!0,1,"containerSteel"),i.container(-22*a,29*a,!1,2,"containerAmber"),i.container(-20*a,18*a,!1,1,"containerCyan"),i.container(24*a,20*a,!0,1,"containerMagenta"),i.container(36*a,28*a,!1,2,"containerSteel"),i.container(50*a,18*a,!1,1,"containerAmber"),i.container(52*a,30*a,!0,1,"containerCyan"),i.container(-15*a,60*a,!1,1,"containerSteel"),i.container(14*a,62*a,!1,2,"containerMagenta"),i.container(-40*a,63*a,!0,1,"containerAmber"),i.block(-62*a,30*a,1.6,1.6,16,"darkMetal",{walkable:!1}),i.block(-62*a,-30*a,1.6,1.6,16,"darkMetal",{walkable:!1}),i.block(-34*a,8*a,1,4.5,1.3,"concrete",{trim:"amber"}),i.block(-34*a,-8*a,1,4.5,1.3,"concrete",{trim:"amber"}),i.block(-54*a,9*a,1,4.5,1.3,"concrete",{trim:"amber"}),i.block(-54*a,-9*a,1,4.5,1.3,"concrete",{trim:"amber"}),i.block(11*a,33*a,4.5,1,1.3,"concrete",{trim:"amber"}),i.block(-11*a,33*a,4.5,1,1.3,"concrete",{trim:"amber"})}),i.decor.push({kind:"water",y:-1.4}),i.mirror(a=>{i.decor.push({kind:"crane",x:-62*a,z:0,yaw:0,h:16}),i.decor.push({kind:"sign",x:0,y:2.8,z:39.9*a,yaw:a===1?Math.PI:0,w:12,h:2.2,text:a===1?"DOCK 07":"DOCK 12",color:a===1?"magenta":"cyan"}),i.decor.push({kind:"sign",x:-38*a,y:4.2,z:31*a-1.3*a,yaw:a===1?Math.PI:0,w:5,h:1.2,text:"KAIRO FREIGHT",color:"amber"}),i.decor.push({kind:"strip",x0:-30,z0:40.1*a,x1:30,z1:40.1*a,y:5.45,color:a===1?"magenta":"cyan"}),i.decor.push({kind:"strip",x0:-12,z0:12.05*a,x1:12,z1:12.05*a,y:2.95,color:"cyan"}),i.decor.push({kind:"light",x:0,y:9,z:44*a,color:a===1?"magenta":"cyan",intensity:30,range:34}),i.decor.push({kind:"light",x:-46*a,y:7,z:-2*a,color:a===1?"cyan":"magenta",intensity:24,range:30}),i.decor.push({kind:"pylon",x:-66*a,z:66*a,h:12,color:"cyan"}),i.decor.push({kind:"pylon",x:66*a,z:66*a,h:12,color:"magenta"}),i.decor.push({kind:"pylon",x:0,z:68*a,h:9,color:a===1?"magenta":"cyan"})}),i.decor.push({kind:"holo",x:0,y:3,z:0,r:8,color:"cyan"}),i.decor.push({kind:"light",x:0,y:10,z:0,color:"cyan",intensity:40,range:30});const e=[-18,-6,6,18].map(a=>({x:-59,y:0,z:a,yaw:Ze})),n=e.map(a=>({x:-a.x,y:0,z:-a.z,yaw:-Ze})),s=[{x:-59,y:0,z:-15,yaw:Ze},{x:-59,y:0,z:15,yaw:Ze},{x:59,y:0,z:15,yaw:-Ze},{x:59,y:0,z:-15,yaw:-Ze},{x:0,y:0,z:56,yaw:Math.PI},{x:0,y:0,z:-56,yaw:0},{x:-56,y:0,z:58,yaw:Math.PI*.75},{x:56,y:0,z:-58,yaw:-Math.PI*.25},{x:40,y:0,z:0,yaw:-Ze},{x:-40,y:0,z:0,yaw:Ze}],r=[{kind:"repair",x:0,y:0,z:30},{kind:"repair",x:0,y:0,z:-30},{kind:"overdrive",x:0,y:5.5,z:44},{kind:"overdrive",x:0,y:5.5,z:-44},{kind:"nitro",x:-44,y:0,z:0},{kind:"nitro",x:44,y:0,z:0}];return{id:"docks",name:"MYSTICAL WESTERN DOCKS",subtitle:"Container port · elevated walkways · central pier",half:t,boxes:i.boxes,ramps:i.ramps,spawns:{blue:e,magenta:n,ffa:s},controlPoint:{x:0,y:3,z:0,r:8},pickups:r,decor:i.decor,fog:{color:1902345,density:.0115},sky:{top:525059,bottom:2754828}}}function K_(){const i=new Sd,t=66;i.boundary(t,7),i.block(0,0,30,30,4,"lab",{trim:"magenta"}),i.block(0,0,6,6,5.5,"labDark",{walkable:!1,trim:"cyan"},4),i.mirror(a=>{i.ramp(-27*a,6*a,"x",a,12,9,0,4,"lab"),i.ramp(-6*a,-27*a,"z",a,12,9,0,4,"lab"),i.rail(-15*a,14.6*a,-10*a,15*a,4,1.3),i.rail(10*a,14.6*a,15*a,15*a,4,1.3),i.block(-9*a,11*a,3,2,1.7,"labDark",{trim:"cyan"},4),i.block(11*a,9*a,2,3,1.7,"labDark",{trim:"magenta"},4),i.block(-58*a,0,16,44,6,"lab",{trim:"cyan"}),i.ramp(-60*a,-36*a,"z",a,14,12,0,6,"lab"),i.ramp(-60*a,36*a,"z",a===1?-1:1,14,12,0,6,"lab"),i.rail(-50*a,-22*a,-49.6*a,-14*a,6),i.rail(-50*a,14*a,-49.6*a,22*a,6),i.ramp(-15*a,-9.5*a,"x",a===1?-1:1,35,6.5,4,6,"metal",{bridge:!0}),i.block(-32*a,-13.6*a,1,1,4.6,"darkMetal",{walkable:!1}),i.block(-32*a,-5.4*a,1,1,4.6,"darkMetal",{walkable:!1}),i.block(-30*a,-44*a,18,14,8,"labDark",{walkable:!1,trim:"magenta"}),i.block(30*a,-44*a,18,14,8,"labDark",{walkable:!1,trim:"cyan"}),i.block(-42.5*a,-44*a,7,.4,3.2,"barrier",{walkable:!1,blocksShots:!1}),i.block(0,-34*a,12,.4,3.2,"barrier",{walkable:!1,blocksShots:!1}),i.block(-22*a,22*a,2.5,2.5,7,"labDark",{walkable:!1,trim:"cyan"}),i.block(22*a,22*a,2.5,2.5,7,"labDark",{walkable:!1,trim:"magenta"}),i.block(-38*a,0,1.2,6,1.4,"concrete",{trim:"amber"}),i.block(0,-49*a,8,1,1.4,"concrete",{trim:"amber"}),i.block(-14*a,-30*a,1,4,1.4,"concrete",{trim:"amber"})}),i.mirror(a=>{i.decor.push({kind:"sign",x:-30*a,y:5.6,z:-37*a+.05*a,yaw:a===1?0:Math.PI,w:9,h:1.8,text:a===1?"LAB 03 · VOID":"LAB 09 · VOID",color:a===1?"magenta":"cyan"}),i.decor.push({kind:"sign",x:30*a,y:5.6,z:-37*a+.05*a,yaw:a===1?0:Math.PI,w:9,h:1.8,text:"CONTAINMENT",color:a===1?"cyan":"magenta"}),i.decor.push({kind:"strip",x0:-15,z0:-15.05*a,x1:15,z1:-15.05*a,y:3.95,color:"magenta"}),i.decor.push({kind:"strip",x0:-50*a,z0:-22,x1:-50*a,z1:22,y:5.95,color:"cyan"}),i.decor.push({kind:"strip",x0:-21,z0:-30*a,x1:21,z1:-30*a,y:.03,color:a===1?"cyan":"magenta",w:.5}),i.decor.push({kind:"strip",x0:-44*a,z0:-26,x1:-44*a,z1:26,y:.03,color:"cyan",w:.5}),i.decor.push({kind:"light",x:-58*a,y:11,z:0,color:a===1?"cyan":"magenta",intensity:28,range:34}),i.decor.push({kind:"light",x:0,y:8,z:-42*a,color:a===1?"cyan":"magenta",intensity:22,range:26}),i.decor.push({kind:"pylon",x:-62*a,z:-62*a,h:11,color:"magenta"}),i.decor.push({kind:"pylon",x:62*a,z:-62*a,h:11,color:"cyan"})}),i.decor.push({kind:"holo",x:0,y:9.6,z:0,r:4,color:"magenta"}),i.decor.push({kind:"light",x:0,y:13,z:0,color:"magenta",intensity:46,range:36});const e=[-12,-4,4,12].map(a=>({x:a,y:0,z:-55,yaw:0})),n=e.map(a=>({x:-a.x,y:0,z:58,yaw:Math.PI})),s=[{x:-10,y:0,z:-55,yaw:0},{x:10,y:0,z:55,yaw:Math.PI},{x:10,y:0,z:-55,yaw:0},{x:-10,y:0,z:55,yaw:Math.PI},{x:-42,y:0,z:-56,yaw:Ze},{x:42,y:0,z:56,yaw:-Ze},{x:-40,y:0,z:24,yaw:Ze},{x:40,y:0,z:-24,yaw:-Ze},{x:-30,y:0,z:-20,yaw:Ze},{x:30,y:0,z:20,yaw:-Ze}],r=[{kind:"repair",x:-36,y:0,z:14},{kind:"repair",x:36,y:0,z:-14},{kind:"overdrive",x:-58,y:6,z:0},{kind:"overdrive",x:58,y:6,z:0},{kind:"nitro",x:0,y:0,z:-30},{kind:"nitro",x:0,y:0,z:30}];return{id:"void",name:"VOID COMPLEX",subtitle:"Research facility · reactor core · energy barriers",half:t,boxes:i.boxes,ramps:i.ramps,spawns:{blue:e,magenta:n,ffa:s},controlPoint:{x:0,y:4,z:0,r:11},pickups:r,decor:i.decor,fog:{color:1639944,density:.012},sky:{top:459523,bottom:2492941}}}const Qh=new Map;function J_(i){let t=Qh.get(i);return t||(t=i==="docks"?Z_():K_(),Qh.set(i,t)),t}const Q_=["docks","void"],ty={docks:{name:"MYSTICAL WESTERN DOCKS",subtitle:"Container port · elevated walkways · central pier"},void:{name:"VOID COMPLEX",subtitle:"Research facility · reactor core · energy barriers"}},$=Zx("mystical-western-tanks"),Fa=i=>$(`modeNames.${i}`),ey=i=>$(`modeBlurbs.${i}`),nc=i=>ty[i].name,ny=i=>$(`arenaSubtitles.${i}`),wd=i=>$(`difficultyNames.${i}`),Jr=i=>Qe[i].name,iy=i=>$(`hullRoles.${i}`),sy=i=>$(`hullBlurbs.${i}`),Oi=i=>$(`weaponNames.${i}`),ry=i=>$(`weaponRoles.${i}`),ay=i=>$(`weaponBlurbs.${i}`),gr=i=>$(`abilityNames.${i}`),oy=i=>$(`abilityBlurbs.${i}`),wo=i=>$(`paintNames.${i}`),ly=i=>$(`upgradeNames.${i}`),cy=i=>$(`upgradeEffects.${i}`),Eo=(i,t,e)=>`${Fa(i)} · ${nc(t)} · ${wd(e)}`,hy="PILOT",fi=i=>i===hy?$("profile.defaultCallsign"):i,Ed=i=>Kx(Math.max(0,Math.ceil(i))),zt=(i,t=0)=>pr(i,{minimumFractionDigits:t,maximumFractionDigits:t});function tu(i){if(i==="CONTAINMENT")return $("signs.containment");let t=/^DOCK (\d+)$/.exec(i);return t?$("signs.dock",{number:t[1]}):(t=/^LAB (\d+) · VOID$/.exec(i),t?$("signs.lab",{number:t[1]}):i)}const uy=new Set(["containerCyan","containerMagenta","containerSteel","containerAmber"]);class dy{constructor(t,e,n,s){M(this,"group",new He);M(this,"mats");M(this,"geos",[]);M(this,"spin",[]);M(this,"blinkers",[]);M(this,"pickups",[]);M(this,"cpRingMat",null);M(this,"cpBeamMat",null);M(this,"arena");M(this,"signs",[]);M(this,"offLang");this.arena=t,this.mats=new gd(e),this.group.name=`arena:${t.id}`,this.buildStatic(n),this.buildSky();for(const r of t.decor)this.buildDecor(r,n);this.buildSpawnPads(),s&&this.buildControlPoint(),this.buildPickups(),this.offLang=Os(()=>{for(const r of this.signs)r.mat.map=$h(tu(r.text),r.color),r.mat.needsUpdate=!0})}track(t){return this.geos.push(t),t}buildStatic(t){const e=this.arena,n=new Yh,s=new Yh,r=e.half+2;n.add(this.mats.surface("floor"),de(-r,-.5,-r,r,0,r,12));for(const c of e.boxes){if(c.hidden)continue;const u=uy.has(c.mat),d=u?3:c.mat==="concrete"?2:4,f=u?2.6:c.mat==="concrete"?1.3:d;if(c.mat==="barrier"){const m=new Nt(this.track(de(c.minX,c.minY,c.minZ,c.maxX,c.maxY,c.maxZ,1)),this.mats.surface("barrier"));m.renderOrder=2,this.group.add(m);const g=c.maxX-c.minX>c.maxZ-c.minZ?[[c.minX,(c.minZ+c.maxZ)/2],[c.maxX,(c.minZ+c.maxZ)/2]]:[[(c.minX+c.maxX)/2,c.minZ],[(c.minX+c.maxX)/2,c.maxZ]];for(const[p,y]of g)n.add(this.mats.surface("darkMetal"),de(p-.35,0,y-.35,p+.35,c.maxY+.3,y+.35)),s.add(this.mats.glow("cyan",2.6),de(p-.4,c.maxY+.1,y-.4,p+.4,c.maxY+.25,y+.4));continue}n.add(this.mats.surface(c.mat),de(c.minX,c.minY,c.minZ,c.maxX,c.maxY,c.maxZ,d,f)),c.trim&&c.trim!=="none"&&this.addTrim(s,c,c.trim),(c.mat==="labDark"||c.mat==="lab")&&c.maxY-c.minY>=6&&this.addWindows(s,c),u&&this.addContainerFrame(n,c)}for(const c of e.ramps){const u=[c.minX,c.minX,c.maxX,c.maxX],d=[c.minZ,c.maxZ,c.maxZ,c.minZ],f=u.map((p,y)=>mi(c,p,d[y])),m=c.bridge?f.map(p=>p-bd):[0,0,0,0];n.add(this.mats.surface(c.mat),S_(u,d,f,m,4));const v=c.bridge?"cyan":"amber",g=.06;if(c.axis==="x")for(const p of[c.minZ+.25,c.maxZ-.25]){const y=Kr(c.minX,p,c.maxX,p,0,.18,.08);eu(y,c.minX,c.maxX,mi(c,c.minX,p)+g,mi(c,c.maxX,p)+g,"x"),s.add(this.mats.glow(v,2),y)}else for(const p of[c.minX+.25,c.maxX-.25]){const y=Kr(p,c.minZ,p,c.maxZ,0,.18,.08);eu(y,c.minZ,c.maxZ,mi(c,p,c.minZ)+g,mi(c,p,c.maxZ)+g,"z"),s.add(this.mats.glow(v,2),y)}}const a=4,o=e.boxes.find(c=>c.mat==="boundary")?.maxY??6,l=new He,h=this.mats.surface("barrier");for(const[c,u,d,f]of[[-e.half,-e.half,e.half,-e.half],[-e.half,e.half,e.half,e.half],[-e.half,-e.half,-e.half,e.half],[e.half,-e.half,e.half,e.half]]){const m=Math.hypot(d-c,f-u),v=new Nt(this.track(new yn(m,a)),h);v.position.set((c+d)/2,o+a/2,(u+f)/2),v.rotation.y=Math.atan2(d-c,f-u)+Math.PI/2,v.renderOrder=2,l.add(v)}this.group.add(l),n.build(this.group,{cast:t.shadows,receive:t.shadows}),s.build(this.group,{cast:!1,receive:!1})}addTrim(t,e,n){const s=this.mats.glow(n,2.4),r=e.maxY-.08,a=.14,o=.03;t.add(s,de(e.minX-o,r-a,e.minZ-o,e.maxX+o,r,e.minZ-o+a)),t.add(s,de(e.minX-o,r-a,e.maxZ+o-a,e.maxX+o,r,e.maxZ+o)),t.add(s,de(e.minX-o,r-a,e.minZ-o,e.minX-o+a,r,e.maxZ+o)),t.add(s,de(e.maxX+o-a,r-a,e.minZ-o,e.maxX+o,r,e.maxZ+o))}addWindows(t,e){const n=this.mats.glow(13875639,.95),s=.04;for(const r of[.38,.7]){const a=e.minY+(e.maxY-e.minY)*r,o=a+.7;for(let l=e.minX+1;l<e.maxX-1.5;l+=2.4)t.add(n,de(l,a,e.minZ-s,l+1.4,o,e.minZ)),t.add(n,de(l,a,e.maxZ,l+1.4,o,e.maxZ+s));for(let l=e.minZ+1;l<e.maxZ-1.5;l+=2.4)t.add(n,de(e.minX-s,a,l,e.minX,o,l+1.4)),t.add(n,de(e.maxX,a,l,e.maxX+s,o,l+1.4))}}addContainerFrame(t,e){const n=this.mats.surface("trim"),s=.16;for(const[r,a]of[[e.minX,e.minZ],[e.maxX-s,e.minZ],[e.minX,e.maxZ-s],[e.maxX-s,e.maxZ-s]])t.add(n,de(r-.02,e.minY,a-.02,r+s+.02,e.maxY,a+s+.02))}buildSky(){const t=this.arena,e=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,n=this.mats.track(new ye({side:Ae,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new vt(t.sky.top)},uBottom:{value:new vt(t.sky.bottom)},uHaze:{value:new vt(4722195).multiplyScalar(.55)},uStar:{value:new vt(13875639).multiplyScalar(.55)},uTwinkle:{value:e?0:.3},uTime:Es},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_Position = p.xyww;
        }`,fragmentShader:`
        uniform vec3 uTop;
        uniform vec3 uBottom;
        uniform vec3 uHaze;
        uniform vec3 uStar;
        uniform float uTwinkle;
        uniform float uTime;
        varying vec3 vDir;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        void main() {
          float h = vDir.y;
          vec3 c = mix(uBottom, uTop, smoothstep(-0.05, 0.55, h));
          // Warm dusk band along the horizon.
          c += uHaze * exp(-abs(h) * 9.0);
          // Quiet engraved stars, low contrast so they never compete with pickups.
          vec2 g = floor(vDir.xz / max(0.15, h + 0.2) * 220.0);
          float s = step(0.9965, hash(g)) * smoothstep(0.12, 0.5, h);
          c += uStar * s * (1.0 - uTwinkle + uTwinkle * sin(uTime * 1.5 + hash(g) * 30.0));
          gl_FragColor = vec4(c, 1.0);
        }`})),s=new Nt(this.track(new bi(900,32,16)),n);s.renderOrder=-10,s.frustumCulled=!1,this.group.add(s);const r=t.id==="docks"?new D(1,.22,.6):new D(.6,.22,1);r.normalize().multiplyScalar(640);const a=new bs(this.mats.track(new Bi({map:_d(),transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,color:new vt(.92,.9,.88)})));a.position.copy(r),a.scale.set(150,150,1),a.renderOrder=-9,a.frustumCulled=!1,this.group.add(a);const o=new Nt(this.track(new Je(560,560,130,96,1,!0)),this.mats.track(new Te({map:yd(t.id==="docks"?3:9),side:Ae,transparent:!0,alphaTest:.5,depthWrite:!1,fog:!1,color:new vt(.5,.46,.46)})));o.position.y=40,o.renderOrder=-8,o.frustumCulled=!1,this.group.add(o)}buildDecor(t,e){switch(t.kind){case"sign":{const n={cyan:"#F1EDE7",magenta:"#EEB9B9",amber:"#D3B9B7"}[t.color],s=this.mats.track(new Te({map:$h(tu(t.text),n),toneMapped:!1,color:new vt(1.15,1.15,1.15)}));this.signs.push({mat:s,text:t.text,color:n});const r=new Nt(this.track(new yn(t.w,t.h)),s);r.position.set(t.x,t.y,t.z),r.rotation.y=t.yaw,this.group.add(r);break}case"light":{const n=this.sprite(Zt[t.color],2.2,.55);if(n.position.set(t.x,t.y,t.z),this.group.add(n),e.maxLights>0&&this.group.children.filter(s=>s.isPointLight).length<e.maxLights){const s=new xa(Zt[t.color],t.intensity*14,t.range*1.6,1.6);s.position.set(t.x,t.y,t.z),this.group.add(s)}break}case"holo":{const n=new He;n.position.set(t.x,t.y,t.z);const s=this.mats.glow(t.color,1.8);for(let a=0;a<3;a++){const o=new Nt(this.track(new Is(t.r*(.35+a*.12),.05,6,64)),s);o.position.y=4+a*.9,o.rotation.x=Math.PI/2,n.add(o),this.spin.push({obj:o,speed:(a%2?-1:1)*(.4+a*.25),axis:"z"})}const r=new Nt(this.track(new va(.8,0)),this.mats.glow(t.color,2.6));r.position.y=5,n.add(r),this.spin.push({obj:r,speed:1.2,axis:"y"}),this.group.add(n);break}case"strip":{const n=Kr(t.x0,t.z0,t.x1,t.z1,t.y,t.w??.16,.08);this.group.add(this.staticMesh(n,this.mats.glow(t.color,2.2)));break}case"crane":{const n=this.mats.surface("darkMetal"),s=62,r=[de(t.x-.9,t.h,t.z-s/2-1,t.x+.9,t.h+1.8,t.z+s/2+1),de(t.x-.5,t.h+1.8,t.z-6,t.x+.5,t.h+9,t.z-4.5),de(t.x-1.6,t.h-3,t.z-2,t.x+1.6,t.h,t.z+2),de(Math.min(t.x,t.x-34*Math.sign(t.x||1)),t.h+1.8,t.z-.7,Math.max(t.x,t.x-34*Math.sign(t.x||1)),t.h+3,t.z+.7),de(t.x-20*Math.sign(t.x||1)-3,12.5,t.z-1.25,t.x-20*Math.sign(t.x||1)+3,15.1,t.z+1.25)],a=vi(r),o=this.staticMesh(a,n);o.castShadow=e.shadows,this.group.add(o);const l=vi([de(t.x-20*Math.sign(t.x||1)-2,15.1,t.z-.05,t.x-20*Math.sign(t.x||1)-1.9,t.h+1.8,t.z+.05),de(t.x-20*Math.sign(t.x||1)+1.9,15.1,t.z-.05,t.x-20*Math.sign(t.x||1)+2,t.h+1.8,t.z+.05)]);this.group.add(this.staticMesh(l,this.mats.surface("trim"))),this.group.add(this.staticMesh(Kr(t.x,t.z-s/2,t.x,t.z+s/2,t.h-.05,.25,.1),this.mats.glow("amber",2)));for(const h of[t.z-s/2,t.z+s/2,t.z]){const c=this.sprite(Zt.magenta,1.6,1);c.position.set(t.x,t.h+2.4,h),this.blinkers.push(c),this.group.add(c)}break}case"pylon":{const n=vi([de(t.x-.3,0,t.z-.3,t.x+.3,t.h,t.z+.3)]);this.group.add(this.staticMesh(n,this.mats.surface("darkMetal"))),this.group.add(this.staticMesh(de(t.x-.36,t.h-3,t.z-.36,t.x+.36,t.h-2.7,t.z+.36),this.mats.glow(t.color,2.4)));const s=this.sprite(Zt[t.color],3.5,.55);s.position.set(t.x,t.h+.4,t.z),this.group.add(s);break}case"water":{const n=this.mats.track(new Ss({color:1377799,roughness:.18,metalness:.85,envMapIntensity:1.2})),s=new Nt(this.track(new yn(1400,1400)),n);s.rotation.x=-Math.PI/2,s.position.y=t.y,this.group.add(s);break}}}buildSpawnPads(){const t=this.arena.spawns,e=(n,s)=>{for(const r of n){const a=new Nt(this.track(new dr(2.4,2.65,40)),this.mats.glow(s,1.6));a.rotation.x=-Math.PI/2,a.position.set(r.x,.04,r.z),this.group.add(a)}};e(t.blue,"blue"),e(t.magenta,"magenta")}buildControlPoint(){const t=this.arena.controlPoint;this.cpRingMat=this.mats.track(new ye({transparent:!0,depthWrite:!1,blending:Ye,uniforms:{uTime:Es,uProgress:{value:0},uColor:{value:new vt(Zt.amber)},uFill:{value:new vt(Zt.blue)},uContested:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform float uTime; uniform float uProgress; uniform vec3 uColor; uniform vec3 uFill; uniform float uContested;
        varying vec2 vUv;
        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r > 1.0) discard;
          float ang = atan(p.x, p.y) / 6.28318 + 0.5;
          float rim = smoothstep(0.9, 0.96, r) * (1.0 - smoothstep(0.985, 1.0, r));
          float fill = step(ang, abs(uProgress)) * smoothstep(0.8, 0.86, r) * (1.0 - smoothstep(0.88, 0.9, r));
          float grid = (step(0.96, fract(r * 8.0 - uTime * 0.4)) * 0.25 + 0.04) * (1.0 - r * 0.6);
          float pulse = 0.75 + 0.25 * sin(uTime * (3.0 + uContested * 9.0));
          vec3 c = uColor * (rim * 1.6 + grid) * pulse + uFill * fill * 2.0;
          gl_FragColor = vec4(c, max(rim, max(fill, grid)) * 0.9);
        }`}));const e=new Nt(this.track(new yn(t.r*2,t.r*2)),this.cpRingMat);e.rotation.x=-Math.PI/2,e.position.set(t.x,t.y+.05,t.z),e.renderOrder=3,this.group.add(e),this.cpBeamMat=this.mats.track(new ye({transparent:!0,depthWrite:!1,side:Ke,blending:Ye,uniforms:{uTime:Es,uColor:{value:new vt(Zt.amber)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform float uTime; uniform vec3 uColor; varying vec2 vUv;
        void main() {
          float a = (1.0 - vUv.y) * 0.22 * (0.7 + 0.3 * sin(vUv.y * 30.0 - uTime * 3.0));
          gl_FragColor = vec4(uColor * 1.4, a);
        }`}));const n=new Nt(this.track(new Je(t.r*.96,t.r,7,48,1,!0)),this.cpBeamMat);n.position.set(t.x,t.y+3.5,t.z),n.renderOrder=3,this.group.add(n)}buildPickups(){for(const t of this.arena.pickups){const e=new He;e.position.set(t.x,t.y,t.z);const n=t.kind==="repair"?Zt.green:t.kind==="overdrive"?Zt.amber:Zt.cyan,s=this.staticMesh(new Je(2,2.2,.18,24),this.mats.surface("darkMetal"));s.position.y=.09,s.updateMatrix(),e.add(s);const r=this.mats.track(new Te({color:new vt(n).multiplyScalar(2),toneMapped:!1,transparent:!0})),a=new Nt(this.track(new dr(1.6,1.9,32)),r);a.rotation.x=-Math.PI/2,a.position.y=.2,e.add(a);const o=new He,l=this.mats.glow(n,2.2);if(t.kind==="repair")o.add(new Nt(this.track(new Be(1.1,.35,.35)),l)),o.add(new Nt(this.track(new Be(.35,1.1,.35)),l));else if(t.kind==="overdrive"){o.add(new Nt(this.track(new va(.6,0)),l));const u=new Nt(this.track(new Is(.85,.05,6,24)),l);o.add(u)}else for(let u=0;u<2;u++){const d=new Nt(this.track(new $l(.45,.6,4)),l);d.position.y=u*.5-.25,o.add(d)}const h=this.sprite(n,3,.35),c=new bs(this.mats.track(new Bi({map:z_(),color:n,transparent:!0,depthWrite:!1,toneMapped:!1})));c.scale.set(1.5,1.5,1),c.position.y=1.35,o.add(c),o.add(h),o.position.y=1.6,e.add(o),this.group.add(e),this.pickups.push({group:e,icon:o,ring:a,ringMat:r,baseY:1.6})}}sprite(t,e,n,s=Ua()){const r=this.mats.track(new Bi({map:s,color:new vt(t).multiplyScalar(1.3),transparent:!0,opacity:n,blending:Ye,depthWrite:!1,toneMapped:!1})),a=new bs(r);return a.scale.set(e,e,1),a}staticMesh(t,e){this.track(t);const n=new Nt(t,e);return n.matrixAutoUpdate=!1,n.updateMatrix(),n}update(t,e,n){for(const r of this.spin)r.axis==="y"?r.obj.rotation.y=t*r.speed:r.obj.rotation.z=t*r.speed;const s=Math.sin(t*3)>.2?1:.15;for(const r of this.blinkers)r.material.opacity=s;if(e&&this.cpRingMat&&this.cpBeamMat){const r=this.cpRingMat.uniforms;r.uProgress.value=Math.abs(e.progress),r.uFill.value.setHex(e.progress>=0?Zt.blue:Zt.red);const a=e.owner==="blue"?Zt.blue:e.owner==="magenta"?Zt.red:Zt.amber;r.uColor.value.setHex(a),r.uContested.value=e.contested?1:0,this.cpBeamMat.uniforms.uColor.value.setHex(a)}if(n)for(let r=0;r<this.pickups.length;r++){const a=this.pickups[r],o=n[r];a.icon.visible=o.active,a.icon.position.y=a.baseY+Math.sin(t*2+r)*.25,a.icon.rotation.y=t*1.4+r,a.ringMat.opacity=o.active?.9:.25}}dispose(){this.offLang(),this.group.removeFromParent(),this.group.traverse(t=>{const e=t;e.geometry&&!this.geos.includes(e.geometry)&&this.geos.push(e.geometry)}),this.geos.forEach(t=>t.dispose()),this.mats.dispose()}}function eu(i,t,e,n,s,r){const a=i.attributes.position;for(let o=0;o<a.count;o++){const h=((r==="x"?a.getX(o):a.getZ(o))-t)/(e-t);a.setY(o,a.getY(o)+n+(s-n)*h)}a.needsUpdate=!0,i.computeVertexNormals()}class nu{constructor(t,e){M(this,"points");M(this,"cap");M(this,"pos");M(this,"vel");M(this,"col");M(this,"base");M(this,"alpha");M(this,"size");M(this,"size0");M(this,"grow");M(this,"life");M(this,"maxLife");M(this,"grav");M(this,"drag");M(this,"head",0);M(this,"limit");M(this,"geo",new we);M(this,"mat");this.cap=t,this.limit=t,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.col=new Float32Array(t*3),this.base=new Float32Array(t*3),this.alpha=new Float32Array(t),this.size=new Float32Array(t),this.size0=new Float32Array(t),this.grow=new Float32Array(t),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.geo.setAttribute("position",new De(this.pos,3).setUsage(vs)),this.geo.setAttribute("color",new De(this.col,3).setUsage(vs)),this.geo.setAttribute("aAlpha",new De(this.alpha,1).setUsage(vs)),this.geo.setAttribute("aSize",new De(this.size,1).setUsage(vs)),this.geo.boundingSphere=new Wi(new D,1e5),this.mat=new ye({transparent:!0,depthWrite:!1,blending:e?Ye:_i,vertexColors:!0,uniforms:{uScale:{value:500},uMap:{value:Ua()}},vertexShader:`
        uniform float uScale;
        attribute float aAlpha;
        attribute float aSize;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vColor = color;
          vAlpha = aAlpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uScale / max(0.5, -mv.z);
        }`,fragmentShader:`
        uniform sampler2D uMap;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          float a = texture2D(uMap, gl_PointCoord).a * vAlpha;
          if (a < 0.01) discard;
          gl_FragColor = vec4(vColor, a);
        }`}),this.points=new Hv(this.geo,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=e?5:4}setScale(t){this.mat.uniforms.uScale.value=t}emit(t,e,n,s,r,a,o,l,h,c,u,d,f){const m=this.head;this.head=(this.head+1)%this.limit;const v=m*3;this.pos[v]=t,this.pos[v+1]=e,this.pos[v+2]=n,this.vel[v]=s,this.vel[v+1]=r,this.vel[v+2]=a,xi.setHex(o),this.base[v]=xi.r*l,this.base[v+1]=xi.g*l,this.base[v+2]=xi.b*l,this.size0[m]=h,this.grow[m]=c,this.life[m]=u,this.maxLife[m]=u,this.grav[m]=d,this.drag[m]=f}update(t){for(let n=0;n<this.cap;n++){if(this.life[n]<=0){this.alpha[n]!==0&&(this.alpha[n]=0,this.size[n]=0);continue}this.life[n]-=t;const s=n*3,r=Math.exp(-this.drag[n]*t);this.vel[s]*=r,this.vel[s+1]=this.vel[s+1]*r-this.grav[n]*t,this.vel[s+2]*=r,this.pos[s]+=this.vel[s]*t,this.pos[s+1]+=this.vel[s+1]*t,this.pos[s+2]+=this.vel[s+2]*t;const a=Math.max(0,this.life[n]/this.maxLife[n]);this.alpha[n]=a<.7?a/.7:1,this.size[n]=this.size0[n]+this.grow[n]*(1-a),this.col[s]=this.base[s],this.col[s+1]=this.base[s+1],this.col[s+2]=this.base[s+2]}const e=this.geo.attributes;e.position.needsUpdate=!0,e.color.needsUpdate=!0,e.aAlpha.needsUpdate=!0,e.aSize.needsUpdate=!0}clear(){this.life.fill(0),this.alpha.fill(0),this.size.fill(0)}dispose(){this.geo.dispose(),this.mat.dispose()}}function li(i,t){i.count=t,t&&(i.instanceMatrix.needsUpdate=!0)}const xi=new vt,En=new D,ci=new Fs,ms=new D,Ee=new oe,iu=new D(0,0,1),fy=new D(0,1,0),hn={plasma:15855079,rail:16777215,volt:13875639,nova:15297396,shockwave:15855079,tank:15297396};class py{constructor(t,e){M(this,"group",new He);M(this,"add");M(this,"smoke");M(this,"flashes",[]);M(this,"rings",[]);M(this,"beams",[]);M(this,"scorches",[]);M(this,"lights",[]);M(this,"columns",[]);M(this,"shots",new Map);M(this,"glows",new Map);M(this,"debris");M(this,"debrisState",[]);M(this,"geos",[]);M(this,"mats",[]);M(this,"flashIdx",0);M(this,"ringIdx",0);M(this,"beamIdx",0);M(this,"scorchIdx",0);M(this,"lightIdx",0);M(this,"colIdx",0);M(this,"debrisIdx",0);M(this,"trailTimer",0);M(this,"glowKind",new Map);this.add=new nu(t,!0),this.smoke=new nu(Math.floor(t*.6),!1),this.group.add(this.add.points,this.smoke.points);const n=Ua();for(let f=0;f<24;f++){const m=this.mat(new Bi({map:n,transparent:!0,blending:Ye,depthWrite:!1,toneMapped:!1})),v=new bs(m);v.visible=!1,v.renderOrder=6,this.group.add(v),this.flashes.push({obj:v,t:0,dur:0,size:1})}const s=this.geo(new dr(.85,1,48));for(let f=0;f<10;f++){const m=new Nt(s,this.mat(new Te({transparent:!0,blending:Ye,depthWrite:!1,side:Ke,toneMapped:!1})));m.visible=!1,m.renderOrder=6,this.group.add(m),this.rings.push({obj:m,t:0,dur:0,size:1})}const r=this.geo(new Je(1,1,1,8,1,!0).rotateX(Math.PI/2).translate(0,0,.5));for(let f=0;f<10;f++){const m=new Nt(r,this.mat(new Te({transparent:!0,blending:Ye,depthWrite:!1,toneMapped:!1})));m.visible=!1,m.renderOrder=6,this.group.add(m),this.beams.push({obj:m,t:0,dur:0,size:1})}const a=this.geo(new yn(1,1).rotateX(-Math.PI/2)),o=this.mat(new Te({map:v_(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));for(let f=0;f<28;f++){const m=new Nt(a,o.clone());this.mats.push(m.material),m.visible=!1,m.renderOrder=1,this.group.add(m),this.scorches.push({obj:m,t:0,dur:0,size:1})}const l=this.geo(new Je(1.6,2.2,14,24,1,!0).translate(0,7,0));for(let f=0;f<4;f++){const m=new Nt(l,this.mat(new Te({transparent:!0,blending:Ye,depthWrite:!1,side:Ke,toneMapped:!1})));m.visible=!1,this.group.add(m),this.columns.push({obj:m,t:0,dur:0,size:1})}for(let f=0;f<e;f++){const m=new xa(16777215,0,18,1.8);m.visible=!1,this.group.add(m),this.lights.push({obj:m,t:0,dur:0,size:1})}const h=(f,m,v,g,p)=>{const y=this.mat(new Te({color:new vt(m).multiplyScalar(v),toneMapped:!1,transparent:g,blending:g?Ye:_i,depthWrite:!g})),x=new gh(this.geo(f),y,p);return x.count=0,x.frustumCulled=!1,x.instanceMatrix.setUsage(vs),this.group.add(x),x},c=(f,m,v,g)=>{const p=h(f,16777215,v,!0,g);for(let y=0;y<g;y++)p.setColorAt(y,xi.setHex(hn[m]));return this.glowKind.set(p,m),p};this.shots.set("plasma",h(new bi(.28,10,8),Zt.white,2.2,!1,96)),this.glows.set("plasma",c(new Je(.42,.05,1,10).rotateX(-Math.PI/2).translate(0,0,-.5),"plasma",1.6,96)),this.shots.set("volt",h(new Be(.09,.09,1),15855079,2.4,!1,160)),this.glows.set("volt",c(new Be(.3,.3,1.4),"volt",1.2,160)),this.shots.set("rail",h(new Be(.14,.14,1),Zt.white,3,!1,16)),this.glows.set("rail",c(new Be(.5,.5,1),"rail",1.2,16));const u=new Je(.13,.13,.9,8).rotateX(Math.PI/2);this.shots.set("nova",h(u,2951693,1,!1,64)),this.glows.set("nova",c(new bi(.32,8,6).translate(0,0,-.55),"nova",1.9,64));const d=this.mat(new Ss({color:1246727,metalness:.7,roughness:.6,emissive:new vt(8655388),emissiveIntensity:.6}));this.debris=new gh(this.geo(new Be(1,1,1)),d,48),this.debris.count=48,this.debris.frustumCulled=!1,this.debris.instanceMatrix.setUsage(vs);for(let f=0;f<48;f++)this.debrisState.push({x:0,y:-100,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,spin:0,t:0,s:0}),Ee.makeScale(0,0,0),this.debris.setMatrixAt(f,Ee);this.group.add(this.debris)}geo(t){return this.geos.push(t),t}mat(t){return this.mats.push(t),t}setPixelScale(t,e){const n=t/(2*Math.tan(e*Math.PI/360));this.add.setScale(n),this.smoke.setScale(n)}setParticleLimit(t){this.add.limit=Math.max(32,Math.min(t,900)),this.smoke.limit=Math.max(24,Math.floor(this.add.limit*.6))}flash(t,e,n,s,r,a,o=2){const l=this.flashes[this.flashIdx];this.flashIdx=(this.flashIdx+1)%this.flashes.length,l.obj.position.set(t,e,n),l.obj.material.color.setHex(s).multiplyScalar(o),l.obj.visible=!0,l.t=a,l.dur=a,l.size=r}ring(t,e,n,s,r,a,o=!0){const l=this.rings[this.ringIdx];this.ringIdx=(this.ringIdx+1)%this.rings.length,l.obj.position.set(t,e,n),l.obj.rotation.set(o?-Math.PI/2:0,0,0),l.obj.material.color.setHex(s).multiplyScalar(2),l.obj.visible=!0,l.t=a,l.dur=a,l.size=r}beam(t,e,n,s,r,a,o,l,h){const c=this.beams[this.beamIdx];this.beamIdx=(this.beamIdx+1)%this.beams.length;const u=Math.hypot(s-t,r-e,a-n);u<.01||(c.obj.position.set(t,e,n),En.set(s-t,r-e,a-n).divideScalar(u),c.obj.quaternion.setFromUnitVectors(iu,En),c.obj.scale.set(l,l,u),c.obj.material.color.setHex(o).multiplyScalar(3),c.obj.visible=!0,c.t=h,c.dur=h,c.size=l)}light(t,e,n,s,r,a){if(!this.lights.length)return;const o=this.lights[this.lightIdx];this.lightIdx=(this.lightIdx+1)%this.lights.length,o.obj.position.set(t,e,n),o.obj.color.setHex(s),o.obj.visible=!0,o.t=a,o.dur=a,o.size=r}scorch(t,e,n,s){const r=this.scorches[this.scorchIdx];this.scorchIdx=(this.scorchIdx+1)%this.scorches.length,r.obj.position.set(t,e+.03,n),r.obj.rotation.y=Math.random()*Math.PI*2,r.obj.scale.set(s,1,s),r.obj.visible=!0,r.t=24,r.dur=24,r.size=s}column(t,e,n,s){const r=this.columns[this.colIdx];this.colIdx=(this.colIdx+1)%this.columns.length,r.obj.position.set(t,e,n),r.obj.material.color.setHex(s).multiplyScalar(.8),r.obj.visible=!0,r.t=.9,r.dur=.9}sparks(t,e,n,s,r,a,o,l,h){for(let c=0;c<l;c++){const u=s*h*.6+(Math.random()-.5)*h,d=r*h*.6+Math.random()*h*.7,f=a*h*.6+(Math.random()-.5)*h;this.add.emit(t,e,n,u,d,f,o,2.2,.12+Math.random()*.12,-.08,.25+Math.random()*.35,14,2.5)}}smokePuff(t,e,n,s,r,a=.12,o=1.6){for(let l=0;l<s;l++){const h=.12+Math.random()*a;xi.setRGB(h,h*1.02,h*1.1),this.smoke.emit(t+(Math.random()-.5)*r*.5,e,n+(Math.random()-.5)*r*.5,(Math.random()-.5)*1.6,1+Math.random()*1.8,(Math.random()-.5)*1.6,xi.getHex(),1,r*.6,r*1.4,o*(.7+Math.random()*.6),-.4,1.2)}}fire(t,e,n,s,r){for(let a=0;a<s;a++){const o=Math.random()<.5?15156563:15436945;this.add.emit(t+(Math.random()-.5)*r,e+Math.random()*.4,n+(Math.random()-.5)*r,(Math.random()-.5)*1.2,1.5+Math.random()*2,(Math.random()-.5)*1.2,o,1.6,r*.5,r*.4,.35+Math.random()*.35,-1,1)}}muzzle(t,e,n,s,r,a,o){const l=hn[o],h=o==="rail"?3.2:o==="volt"?.9:o==="nova"?2.2:2.4;this.flash(t,e,n,l,h,o==="volt"?.05:.09,2.4),o!=="volt"&&this.light(t,e,n,l,o==="rail"?40:18,.08);const c=o==="volt"?2:o==="rail"?10:6;for(let u=0;u<c;u++){const d=4+Math.random()*8;this.add.emit(t,e,n,s*d+(Math.random()-.5)*3,r*d+Math.random()*2,a*d+(Math.random()-.5)*3,l,2,.16,-.1,.18,4,4)}(o==="nova"||o==="plasma")&&this.smokePuff(t,e,n,2,.8,.1,.8)}impact(t,e,n,s,r,a,o,l){const h=hn[o];if(o==="volt"){this.sparks(t,e,n,s,r,a,h,l?6:3,6),this.flash(t,e,n,h,1.2,.06);return}o!=="nova"&&(this.sparks(t,e,n,s,r,a,l?15505564:h,o==="rail"?22:12,o==="rail"?14:9),this.flash(t,e,n,h,o==="rail"?3.4:2.2,.12),this.light(t,e,n,h,16,.12),l||this.smokePuff(t,e,n,2,.9,.12,1),!l&&r>.7&&o==="rail"&&this.scorch(t,e,n,1.6))}explosion(t,e,n,s,r,a){const o=s>5;this.flash(t,e,n,16777215,s*1.4,.12,2.6),this.flash(t,e,n,r,s*2.2,.32,2),this.light(t,e+1,n,r,o?70:30,.35),this.sparks(t,e,n,0,1,0,15436174,o?26:12,o?16:10),this.fire(t,e,n,o?18:8,s*.45),this.smokePuff(t,e+.5,n,o?10:4,s*.7,.1,2.2),a!==null&&(this.ring(t,a+.1,n,r,s,.45),this.scorch(t,a,n,s*1.1))}tankDestroyed(t,e,n,s){this.explosion(t,e+1.2,n,7,15226723,e),this.flash(t,e+1.5,n,s,10,.5,1.6),this.ring(t,e+.15,n,s,9,.7);for(let r=0;r<10;r++){const a=this.debrisState[this.debrisIdx];this.debrisIdx=(this.debrisIdx+1)%this.debrisState.length,a.x=t,a.y=e+1.2,a.z=n;const o=Math.random()*Math.PI*2,l=4+Math.random()*8;a.vx=Math.cos(o)*l,a.vz=Math.sin(o)*l,a.vy=5+Math.random()*9,a.rx=Math.random()*6,a.ry=Math.random()*6,a.spin=(Math.random()-.5)*14,a.t=3.5+Math.random(),a.s=.25+Math.random()*.45}}spawnBeam(t,e,n,s){this.column(t,e,n,s),this.ring(t,e+.1,n,s,4,.6);for(let r=0;r<16;r++){const a=r/16*Math.PI*2;this.add.emit(t+Math.cos(a)*2,e+.2,n+Math.sin(a)*2,0,4+Math.random()*4,0,s,2,.25,-.15,.7,0,1)}}pickupBurst(t,e,n,s){this.ring(t,e+.2,n,s,4,.5),this.flash(t,e+1.5,n,s,4,.3);for(let r=0;r<18;r++)this.add.emit(t,e+1.5,n,(Math.random()-.5)*6,2+Math.random()*5,(Math.random()-.5)*6,s,2,.22,-.1,.6,6,2)}shockwave(t,e,n){this.ring(t,e+.2,n,hn.shockwave,12,.55),this.ring(t,e+.6,n,16777215,8,.35),this.flash(t,e+1,n,hn.shockwave,9,.25),this.light(t,e+1,n,hn.shockwave,60,.3);for(let s=0;s<40;s++){const r=s/40*Math.PI*2;this.add.emit(t,e+.4,n,Math.cos(r)*18,1+Math.random()*2,Math.sin(r)*18,hn.shockwave,2,.35,.2,.5,2,2.5)}this.smokePuff(t,e+.3,n,8,3,.08,1.4)}updateProjectiles(t,e,n=()=>!1){let s=0,r=0,a=0,o=0;const l=this.shots.get("plasma"),h=this.glows.get("plasma"),c=this.shots.get("volt"),u=this.glows.get("volt"),d=this.shots.get("rail"),f=this.glows.get("rail"),m=this.shots.get("nova"),v=this.glows.get("nova");this.trailTimer-=e;const g=this.trailTimer<=0;g&&(this.trailTimer=.03);for(const p of t){if(!p.active)continue;const y=Math.hypot(p.vx,p.vy,p.vz)||1;En.set(p.vx/y,p.vy/y,p.vz/y),ci.setFromUnitVectors(iu,En);const x=p.weapon.projectile;x==="plasma"&&s<96?(Ee.compose(ms.set(p.x,p.y,p.z),ci,En.set(1,1,1)),l.setMatrixAt(s,Ee),Ee.compose(ms.set(p.x,p.y,p.z),ci,En.set(1,1,Math.min(4,y*.045))),h.setMatrixAt(s,Ee),this.tint(h,s,n(p.owner)),s++):x==="volt"&&r<160?(Ee.compose(ms.set(p.x,p.y,p.z),ci,En.set(1,1,1.6)),c.setMatrixAt(r,Ee),u.setMatrixAt(r,Ee),this.tint(u,r,n(p.owner)),r++):x==="rail"&&a<16?(Ee.compose(ms.set(p.x,p.y,p.z),ci,En.set(1,1,7)),d.setMatrixAt(a,Ee),f.setMatrixAt(a,Ee),this.tint(f,a,n(p.owner)),a++):x==="nova"&&o<64&&(Ee.compose(ms.set(p.x,p.y,p.z),ci,En.set(1,1,1)),m.setMatrixAt(o,Ee),v.setMatrixAt(o,Ee),this.tint(v,o,n(p.owner)),o++,g&&(this.smoke.emit(p.x,p.y,p.z,(Math.random()-.5)*.6,.4,(Math.random()-.5)*.6,2033674,1,.35,1.1,.9,-.2,1.5),this.add.emit(p.x,p.y,p.z,0,0,0,hn.nova,1.5,.3,-.25,.12,0,0)))}li(l,s),li(h,s),li(c,r),li(u,r),li(d,a),li(f,a),li(m,o),li(v,o);for(const p of[h,u,f,v])p.instanceColor&&(p.instanceColor.needsUpdate=!0)}tint(t,e,n){t.setColorAt(e,xi.setHex(n?Zt.red:hn[this.glowKind.get(t)]))}update(t){this.add.update(t),this.smoke.update(t);for(const n of this.flashes){if(!n.obj.visible)continue;if(n.t-=t,n.t<=0){n.obj.visible=!1;continue}const s=n.t/n.dur,r=n.size*(1.2-s*.4);n.obj.scale.set(r,r,1),n.obj.material.opacity=s}for(const n of this.rings){if(!n.obj.visible)continue;if(n.t-=t,n.t<=0){n.obj.visible=!1;continue}const s=1-n.t/n.dur,r=n.size*(.15+.85*Math.sqrt(s));n.obj.scale.set(r,r,r),n.obj.material.opacity=1-s}for(const n of this.beams){if(!n.obj.visible)continue;if(n.t-=t,n.t<=0){n.obj.visible=!1;continue}const s=n.t/n.dur,r=n.size*(.4+.6*s);n.obj.scale.x=r,n.obj.scale.y=r,n.obj.material.opacity=s}for(const n of this.scorches)if(n.obj.visible){if(n.t-=t,n.t<=0){n.obj.visible=!1;continue}n.obj.material.opacity=Math.min(1,n.t/4)*.85}for(const n of this.columns){if(!n.obj.visible)continue;if(n.t-=t,n.t<=0){n.obj.visible=!1;continue}const s=n.t/n.dur;n.obj.material.opacity=s*.6,n.obj.scale.set(.6+.6*(1-s),1,.6+.6*(1-s))}for(const n of this.lights)if(n.obj.visible){if(n.t-=t,n.t<=0){n.obj.visible=!1,n.obj.intensity=0;continue}n.obj.intensity=n.size*(n.t/n.dur)*12}let e=!1;for(let n=0;n<this.debrisState.length;n++){const s=this.debrisState[n];if(s.t<=0)continue;e=!0,s.t-=t,s.vy-=22*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.y<.15&&s.vy<0&&(s.y=.15,s.vy*=-.3,s.vx*=.6,s.vz*=.6,s.spin*=.5),s.rx+=s.spin*t,s.ry+=s.spin*.7*t;const r=s.t>0?s.s*Math.min(1,s.t):0;ci.setFromAxisAngle(fy,s.ry),Ee.compose(ms.set(s.x,s.y,s.z),ci,En.set(r,r*.6,r*1.4)),this.debris.setMatrixAt(n,Ee),Math.random()<t*6&&s.t>1&&this.smoke.emit(s.x,s.y,s.z,0,.6,0,1312263,1,.3,.8,.8,-.2,1)}e&&(this.debris.instanceMatrix.needsUpdate=!0)}clear(){this.add.clear(),this.smoke.clear();for(const t of[this.flashes,this.rings,this.beams,this.scorches,this.columns])for(const e of t)e.obj.visible=!1,e.t=0;for(const t of this.lights)t.obj.visible=!1,t.t=0;for(let t=0;t<this.debrisState.length;t++)this.debrisState[t].t=0,Ee.makeScale(0,0,0),this.debris.setMatrixAt(t,Ee);this.debris.instanceMatrix.needsUpdate=!0}dispose(){this.group.removeFromParent(),this.add.dispose(),this.smoke.dispose(),this.geos.forEach(t=>t.dispose()),this.mats.forEach(t=>t.dispose())}}function my(i,t){return i.team==="blue"?i.id===t?i.paint.accent:Zt.blue:i.team==="magenta"?Zt.red:i.id===t?i.paint.accent:i.isBot?[Zt.red,13042968,11209498,14876694][i.id%4]:Zt.red}class gy{constructor(t,e,n,s){M(this,"model");M(this,"tank");M(this,"visY",0);M(this,"hitFlash",0);M(this,"wasAlive",!1);M(this,"wreckTime",0);M(this,"popY",0);M(this,"popVy",0);M(this,"popSpin",0);M(this,"popTilt",0);M(this,"smokeTimer",0);M(this,"accent");this.tank=t,this.accent=my(t,e),this.model=new Md({hull:t.hull.id,weapon:t.weapon.id,body:t.paint.body,metal:t.paint.metal,accent:this.accent,light:t.team==="magenta"?14876694:15855079},n,s),this.visY=t.y}get accentColor(){return this.accent}onHit(){this.hitFlash=Math.min(1,this.hitFlash+.6)}onDestroyed(){this.wreckTime=0,this.popY=0,this.popVy=9+Math.random()*4,this.popSpin=(Math.random()-.5)*9,this.popTilt=(Math.random()-.5)*1.5}update(t,e,n){const s=this.tank,r=this.model;s.alive&&!this.wasAlive&&(this.visY=s.y,r.setWreck(0),r.turret.position.set(0,s.hull.turretHeight,0),r.turret.rotation.set(0,0,0),r.root.visible=!0),this.wasAlive=s.alive;const a=s.y-this.visY;if(this.visY+=Math.abs(a)>3?a:a*Math.min(1,t*18),r.root.position.set(s.x,this.visY,s.z),r.hull.rotation.set(-s.tiltPitch,s.heading,s.tiltRoll,"YXZ"),s.alive){su.set(0,s.hull.turretHeight,0).applyEuler(r.hull.rotation),r.turret.position.copy(su),r.turret.rotation.set(0,s.turretYaw,0),r.barrelPivot.rotation.x=-s.barrelPitch,r.recoil.position.z=-s.recoil*s.recoil*s.weapon.recoil*1.2,r.setTracks(s.trackL,s.trackR);const o=s.shieldTimer>0;if(r.setShield(o||s.spawnProtect>0,e,o?Math.min(1,s.shieldTimer*2):.18+.08*Math.sin(e*14)),this.hitFlash=Math.max(0,this.hitFlash-t*9),r.setHitFlash(this.hitFlash),this.smokeTimer-=t,this.smokeTimer<=0){this.smokeTimer=.05;const l=s.health/s.maxHealth,h=s.hull.length*.5,c=s.x-Math.sin(s.heading)*h,u=s.z-Math.cos(s.heading)*h;if(s.boosting||s.dashTimer>0){const d=s.dashTimer>0?16777215:s.nitro>0?Zt.cyan:this.accent;n.flash(c,this.visY+.9,u,d,s.dashTimer>0?3:1.6,.08,1.6)}l<.35&&(n.smokePuff(s.x,this.visY+s.hull.turretHeight,s.z,1,1.4,.06,1.5),l<.18&&Math.random()<.5&&n.fire(s.x,this.visY+s.hull.turretHeight*.8,s.z,1,.8))}}else{this.wreckTime+=t,r.setWreck(Math.min(1,this.wreckTime*3)),r.setShield(!1,e,0),this.popVy-=24*t,this.popY+=this.popVy*t,this.popY<0&&(this.popY=0,this.popVy*=-.25,this.popSpin*=.4),r.turret.position.y=s.hull.turretHeight+this.popY,r.turret.rotation.y+=this.popSpin*t,r.turret.rotation.z=Math.min(Math.abs(this.popTilt),this.wreckTime*2)*Math.sign(this.popTilt),this.smokeTimer-=t,this.smokeTimer<=0&&(this.smokeTimer=.09,n.smokePuff(s.x,this.visY+1,s.z,1,2.2,.05,2.4),this.wreckTime<2.2&&n.fire(s.x,this.visY+.8,s.z,2,1.4));const o=Math.max(0,this.wreckTime-3)*1.2;r.root.position.y=this.visY-o,r.root.visible=o<2.5}}dispose(){this.model.dispose()}}const su=new D;class vy{constructor(t,e){M(this,"scene",new ma);M(this,"arena");M(this,"views");M(this,"fx");M(this,"sun");M(this,"world");M(this,"hostile",t=>{const e=this.world,n=e.tanks[t];if(!n)return!1;const s=e.player;return s?n!==s&&s.isEnemyOf(n):n.team==="magenta"});this.world=t;const n=e.preset,s=t.arena;this.scene.fog=new Ra(s.fog.color,s.fog.density),this.scene.background=new vt(s.sky.bottom);const r=new rd(14866130,1705480,1.1);if(this.scene.add(r),this.sun=new Ah(s.id==="docks"?15855079:14996689,1.5),this.sun.position.set(-50,90,-35),this.sun.castShadow=n.shadows,n.shadows){this.sun.shadow.mapSize.set(n.shadowMap,n.shadowMap);const l=this.sun.shadow.camera,h=s.half+6;l.left=-h,l.right=h,l.top=h,l.bottom=-h,l.near=10,l.far=260,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.05}this.scene.add(this.sun,this.sun.target);const a=new Ah(s.id==="docks"?11209498:13875639,.55);a.position.set(60,30,50),this.scene.add(a),this.arena=new dy(s,e.env,n,t.mode==="cp"),this.scene.add(this.arena.group);const o=t.player?t.player.id:-1;this.views=t.tanks.map(l=>new gy(l,o,e.env,n.shadows));for(const l of this.views)this.scene.add(l.model.root);this.fx=new py(900,n.maxLights>0?3:0),this.fx.setParticleLimit(n.particles),this.scene.add(this.fx.group)}handle(t){const e=this.world;switch(t.type){case"fire":{const n=Ge[t.kind].projectile;this.fx.muzzle(t.x,t.y,t.z,t.x2,t.y2,t.z2,n);break}case"charge":{e.tanks[t.a].muzzle(Qr),this.fx.flash(Qr.x,Qr.y,Qr.z,hn.rail,1.6,Ge.rail.charge,1.4);break}case"beam":this.fx.beam(t.x,t.y,t.z,t.x2,t.y2,t.z2,hn.rail,.09,.45),this.fx.beam(t.x,t.y,t.z,t.x2,t.y2,t.z2,16052716,.35,.3);break;case"impact":{const n=Ge[t.kind].projectile;this.fx.impact(t.x,t.y,t.z,t.x2,t.y2,t.z2,n,t.a>=0),t.a>=0&&this.views[t.a].onHit();break}case"explode":{if(t.kind==="shockwave"){const n=e.tanks[t.a];this.fx.shockwave(n.x,n.y,n.z)}else{const n=e.collision.surfaceHeight(t.x,t.z,t.y+.5);this.fx.explosion(t.x,t.y,t.z,t.value,hn.nova,t.y-n<1.2?n:null)}break}case"kill":{const n=this.views[t.a];n.onDestroyed(),this.fx.tankDestroyed(t.x,t.y,t.z,n.accentColor);break}case"spawn":{const n=e.tanks[t.a];this.fx.spawnBeam(n.x,n.y,n.z,this.views[t.a].accentColor);break}case"pickup":{const n=t.kind==="repair"?Zt.green:t.kind==="overdrive"?Zt.amber:Zt.cyan;this.fx.pickupBurst(t.x,t.y,t.z,n);break}case"capture":{const n=e.arena.controlPoint;this.fx.ring(n.x,n.y+.2,n.z,t.kind==="blue"?Zt.blue:Zt.red,n.r*1.4,.9),this.fx.flash(n.x,n.y+4,n.z,t.kind==="blue"?Zt.blue:Zt.red,12,.6);break}case"ability":{const n=e.tanks[t.a];t.kind==="dash"&&this.fx.ring(n.x,n.y+.8,n.z,16777215,4,.3,!1),t.kind==="aegis"&&this.fx.flash(n.x,n.y+1.5,n.z,16250353,8,.3);break}}}update(t,e){Es.value=e;for(const n of this.views)n.update(t,e,this.fx);this.fx.updateProjectiles(this.world.projectiles.items,t,this.hostile),this.fx.update(t),this.arena.update(e,this.world.mode==="cp"?this.world.cp:null,this.world.pickups)}dispose(){this.views.forEach(t=>t.dispose()),this.arena.dispose(),this.fx.dispose(),this.sun.shadow.map?.dispose(),this.scene.clear()}}const Qr={x:0,y:0,z:0},Td={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Bs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const xy=new Hl(-1,1,1,-1,0,1);class _y extends we{constructor(){super(),this.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ee([0,2,0,0,2,0],2))}}const yy=new _y;class ic{constructor(t){this._mesh=new Nt(yy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,xy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class My extends Bs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=lr.clone(t.uniforms),this.material=new ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ic(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ru extends Bs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class by extends Bs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Sy{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new et);this._width=n.width,this._height=n.height,e=new Mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new My(Td),this.copyPass.material.blending=$n,this.clock=new Ex}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ru!==void 0&&(a instanceof ru?n=!0:a instanceof by&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const wy={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Ey extends Bs{constructor(){super();const t=wy;this.uniforms=lr.clone(t.uniforms),this.material=new yx({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ic(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Jt.getTransfer(this._outputColorSpace)===ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Dl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_u&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ty extends Bs{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new vt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const Ay={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new vt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Us extends Bs{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new et(t.x,t.y):new et(256,256),this.clearColor=new vt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Mn(r,a,{type:qn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Mn(r,a,{type:qn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Mn(r,a,{type:qn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=Ay;this.highPassUniforms=lr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ye({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new et(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const c=Td;this.copyUniforms=lr.clone(c.uniforms),this.blendMaterial=new ye({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:Ye,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new vt,this.oldClearAlpha=1,this.basic=new Te,this.fsQuad=new ic(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new et(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Us.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Us.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ye({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new et(.5,.5)},direction:{value:new et(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Us.BlurDirectionX=new et(1,0);Us.BlurDirectionY=new et(0,1);const au={low:{maxPixelRatio:.85,shadows:!1,shadowMap:0,bloom:!1,maxLights:0,particles:260,antialias:!1},medium:{maxPixelRatio:1,shadows:!0,shadowMap:1024,bloom:!0,maxLights:4,particles:520,antialias:!1},high:{maxPixelRatio:1.5,shadows:!0,shadowMap:2048,bloom:!0,maxLights:10,particles:900,antialias:!0}};class Cy{constructor(t,e){M(this,"renderer");M(this,"env");M(this,"composer",null);M(this,"renderPass",null);M(this,"bloom",null);M(this,"envTarget");M(this,"preset");M(this,"level");M(this,"width",1);M(this,"height",1);M(this,"scale",1);this.level=e,this.preset=au[e],this.renderer=new kv({canvas:t,antialias:this.preset.antialias,powerPreference:"high-performance",stencil:!1}),this.renderer.outputColorSpace=qe,this.renderer.toneMapping=Dl,this.renderer.toneMappingExposure=1,this.renderer.shadowMap.type=fu,this.envTarget=this.buildEnvironment(),this.env=this.envTarget.texture,this.applyQuality()}buildEnvironment(){const t=new ma;t.background=new vt(1377799);const e=new Nt(new Be(30,14,30),new Te({color:590852,side:Ae}));t.add(e);const n=(o,l,h,c,u,d,f,m=3)=>{const v=new Nt(new yn(u,d),new Te({color:new vt(o).multiplyScalar(m),side:Ke}));v.position.set(l,h,c),v.rotation.y=f,t.add(v)};n(16118509,-14.5,4,0,18,1.2,Math.PI/2),n(11209498,14.5,4,0,18,1.2,-Math.PI/2),n(14007482,0,3,-14.5,12,.8,0),n(15366271,0,2,14.5,8,.6,Math.PI,2);const s=new Nt(new yn(20,6),new Te({color:new vt(15591136).multiplyScalar(.45)}));s.position.y=6.9,s.rotation.x=Math.PI/2,t.add(s);const r=new ml(this.renderer),a=r.fromScene(t,.04);return r.dispose(),t.traverse(o=>{const l=o;l.geometry&&l.geometry.dispose(),l.material&&l.material.dispose()}),a}setQuality(t){this.level=t,this.preset=au[t],this.scale=1,this.applyQuality()}applyQuality(){const t=this.preset;this.renderer.shadowMap.enabled=t.shadows,this.renderer.shadowMap.needsUpdate=!0,t.bloom&&!this.composer&&(this.composer=new Sy(this.renderer),this.renderPass=new Ty(new ma,new ze),this.composer.addPass(this.renderPass),this.bloom=new Us(new et(256,256),.26,.4,.92),this.composer.addPass(this.bloom),this.composer.addPass(new Ey)),this.bloom&&(this.bloom.enabled=t.bloom),this.resize(this.width,this.height)}get pixelRatio(){return Math.min(window.devicePixelRatio||1,this.preset.maxPixelRatio)*this.scale}resize(t,e){this.width=Math.max(1,t),this.height=Math.max(1,e);const n=this.pixelRatio;this.renderer.setPixelRatio(n),this.renderer.setSize(this.width,this.height,!1),this.composer&&this.bloom&&(this.composer.setPixelRatio(n),this.composer.setSize(this.width,this.height),this.bloom.resolution.set(this.width*n/2,this.height*n/2))}get size(){return{w:this.width,h:this.height}}render(t,e){this.preset.bloom&&this.composer&&this.renderPass?(this.renderPass.scene=t,this.renderPass.camera=e,this.composer.render()):this.renderer.render(t,e)}dispose(){this.composer?.dispose(),this.bloom?.dispose(),this.envTarget.dispose(),W_(),__(),B_(),this.renderer.dispose()}}class Ry{constructor(t,e){M(this,"items",[]);M(this,"cursor",0);M(this,"serials",0);for(let n=0;n<t;n++)this.items.push({active:!1,slot:n,serial:0,owner:-1,weapon:e,x:0,y:0,z:0,vx:0,vy:0,vz:0,ox:0,oy:0,oz:0,life:0,dmgMult:1})}spawn(t,e,n,s,r,a,o,l,h){const c=this.items.length;let u=null;for(let d=0;d<c;d++){const f=this.items[(this.cursor+d)%c];if(!f.active){u=f,this.cursor=(f.slot+1)%c;break}}return u||(u=this.items[this.cursor],this.cursor=(this.cursor+1)%c),u.active=!0,u.serial=++this.serials,u.owner=t.id,u.weapon=l,u.x=u.ox=e,u.y=u.oy=n,u.z=u.oz=s,u.vx=r*l.speed,u.vy=a*l.speed,u.vz=o*l.speed,u.life=l.lifetime,u.dmgMult=h,u}clear(){for(const t of this.items)t.active=!1}}function To(i,t,e,n,s,r,a,o,l,h){const c=i-a,u=t-o,d=e-l,f=n*n+s*s+r*r,m=c*n+u*s+d*r,v=c*c+u*u+d*d-h*h;if(v<=0)return 0;if(m>0||f<1e-12)return-1;const g=m*m-f*v;if(g<0)return-1;const p=(-m-Math.sqrt(g))/f;return p>=0&&p<=1?p:-1}function Ad(i,t,e,n,s,r,a){const o=i.hull,l=Math.sin(i.heading),h=Math.cos(i.heading),c=o.length*.24,u=o.width*.5,d=i.y+.95;let f=-1,m=To(t,e,n,s,r,a,i.x+l*c,d,i.z+h*c,u);return m>=0&&(f=m),m=To(t,e,n,s,r,a,i.x-l*c,d,i.z-h*c,u),m>=0&&(f<0||m<f)&&(f=m),m=To(t,e,n,s,r,a,i.x,i.y+o.turretHeight+.35,i.z,1.15),m>=0&&(f<0||m<f)&&(f=m),f}const hi={x:0,z:0};class Py{constructor(t,e,n){M(this,"tank");M(this,"diff");M(this,"rng");M(this,"state","roam");M(this,"targetId",-1);M(this,"targetVisible",!1);M(this,"lastSeenX",0);M(this,"lastSeenY",0);M(this,"lastSeenZ",0);M(this,"lastSeenTime",-99);M(this,"firstSeenTime",-99);M(this,"path",[]);M(this,"pathIdx",0);M(this,"goalX",0);M(this,"goalY",0);M(this,"goalZ",0);M(this,"hasGoal",!1);M(this,"repath",0);M(this,"think",0);M(this,"strafeDir",1);M(this,"strafeTimer",0);M(this,"progressTimer",0);M(this,"snapX",0);M(this,"snapZ",0);M(this,"unstuck",0);M(this,"unstuckSteer",1);M(this,"noiseYaw",0);M(this,"noisePitch",0);M(this,"noiseTY",0);M(this,"noiseTP",0);M(this,"noiseTimer",0);M(this,"losTimer",0);M(this,"abilityRoll",0);M(this,"unstuckCount",0);this.tank=t,this.diff=e,this.rng=new ad(n),this.think=this.rng.range(0,e.think),t.turretMult=e.turretMult}reset(){this.state="roam",this.targetId=-1,this.targetVisible=!1,this.path.length=0,this.hasGoal=!1,this.repath=0,this.unstuck=0,this.progressTimer=0,this.snapX=this.tank.x,this.snapZ=this.tank.z}update(t,e){const n=this.tank,s=n.controls;if(!n.alive){s.throttle=0,s.steer=0,s.fire=!1,s.boost=!1,s.ability=!1,s.reload=!1;return}if(this.think-=e,this.think<=0&&(this.think=this.diff.think*this.rng.range(.8,1.2),this.decide(t)),this.losTimer-=e,this.losTimer<=0&&this.targetId>=0){this.losTimer=.2;const r=t.tanks[this.targetId];this.targetVisible=r.alive&&this.canSee(t,r),this.targetVisible&&this.markSeen(t,r)}this.steer(t,e),this.aim(t,e)}canSee(t,e){const n=this.tank;return Le(n.x,n.z,e.x,e.z)>this.diff.viewRange?!1:t.collision.segmentClear(n.x,n.y+n.pivotHeight,n.z,e.x,e.y+1.1,e.z)}markSeen(t,e){t.time-this.lastSeenTime>2.5&&(this.firstSeenTime=t.time),this.lastSeenX=e.x,this.lastSeenY=e.y,this.lastSeenZ=e.z,this.lastSeenTime=t.time}decide(t){const e=this.tank;let n=null,s=1/0;for(const c of t.tanks){if(!c.alive||!e.isEnemyOf(c))continue;const u=Le(e.x,e.z,c.x,c.z);if(u>this.diff.viewRange||!this.canSee(t,c))continue;let d=u+c.health/c.maxHealth*18;c.id===this.targetId&&(d-=12),e.lastAttacker===c.id&&t.time-e.lastDamageTime<3&&(d-=20),c.spawnProtect>0&&(d+=25),d<s&&(s=d,n=c)}if(n)n.id!==this.targetId&&(this.firstSeenTime=t.time),this.targetId=n.id,this.targetVisible=!0,this.markSeen(t,n);else if(this.targetVisible=!1,e.lastAttacker>=0&&t.time-e.lastDamageTime<1.2){const c=t.tanks[e.lastAttacker];c.alive&&(this.targetId=c.id,this.lastSeenX=c.x,this.lastSeenY=c.y,this.lastSeenZ=c.z,this.lastSeenTime=t.time-1)}this.targetId>=0&&!t.tanks[this.targetId].alive&&(this.targetId=-1,this.targetVisible=!1);const r=e.health/e.maxHealth,a=this.targetVisible||t.time-e.lastDamageTime<2;let o;this.state==="retreat"&&r<this.diff.retreatHealth+.25&&t.time-e.lastDamageTime<8||r<this.diff.retreatHealth&&a?o="retreat":this.targetVisible?o="engage":this.targetId>=0&&t.time-this.lastSeenTime<6?o="pursue":o="roam";const l=o!==this.state;switch(this.state=o,o){case"retreat":(l||this.repath<=0)&&this.pickRetreat(t);break;case"engage":this.pickEngage(t);break;case"pursue":this.setGoal(t,this.lastSeenX,this.lastSeenY,this.lastSeenZ,l);break;case"roam":(l||!this.hasGoal||this.repath<=0||this.pathDone())&&this.pickRoam(t);break}const h=e.weapon;e.controls.reload=!this.targetVisible&&h.magazine>0&&e.ammo<h.magazine*.5,this.abilityRoll=this.rng.next()}pathDone(){return this.pathIdx>=this.path.length}setGoal(t,e,n,s,r){const a=Math.abs(e-this.goalX)+Math.abs(s-this.goalZ)>6;if(this.goalX=e,this.goalY=n,this.goalZ=s,this.hasGoal=!0,!r&&!a&&this.repath>0)return;const o=this.tank,l=t.nav.nearest(o.x,o.y,o.z),h=t.nav.nearest(e,n,s);this.pathIdx=0,t.nav.findPath(l,h,this.path)||(this.path.length=0),this.repath=2.5}pickRoam(t){const e=this.tank,n=this.rng;if(t.mode==="cp"){const r=t.arena.controlPoint;if(!(t.cp.owner===e.team&&!t.cp.contested)||n.next()<.55){const o=n.range(0,Math.PI*2),l=n.range(0,r.r*.6);this.setGoal(t,r.x+Math.sin(o)*l,r.y,r.z+Math.cos(o)*l,!0);return}}if(this.diff.tactics>.4)for(let r=0;r<t.pickups.length;r++){const a=t.pickups[r];if(!(!a.active||a.def.kind==="repair")&&Le(e.x,e.z,a.def.x,a.def.z)<35&&n.next()<.5){this.setGoal(t,a.def.x,a.def.y,a.def.z,!0);return}}if(n.next()<.65){let r=null,a=1/0;for(const o of t.tanks){if(!o.alive||!e.isEnemyOf(o))continue;const l=Le(e.x,e.z,o.x,o.z)*n.range(.7,1.3);l<a&&(a=l,r=o)}if(r){this.setGoal(t,r.x+n.range(-8,8),r.y,r.z+n.range(-8,8),!0);return}}const s=t.nav.nodes[n.int(0,t.nav.nodes.length)];this.setGoal(t,s.x,s.y,s.z,!0)}pickRetreat(t){const e=this.tank;let n=-1,s=70;for(let u=0;u<t.pickups.length;u++){const d=t.pickups[u];if(!d.active||d.def.kind!=="repair")continue;const f=Le(e.x,e.z,d.def.x,d.def.z);f<s&&(s=f,n=u)}if(n>=0){const u=t.pickups[n].def;this.setGoal(t,u.x,u.y,u.z,!0);return}const r=this.lastSeenX,a=this.lastSeenY+1.2,o=this.lastSeenZ;let l=-1,h=-1/0;const c=t.nav.nodes;for(let u=0;u<36;u++){const d=c[this.rng.int(0,c.length)],f=Le(e.x,e.z,d.x,d.z);if(f<8||f>40||t.collision.segmentClear(r,a,o,d.x,d.y+1.2,d.z))continue;const m=Le(r,o,d.x,d.z)-f*.6;m>h&&(h=m,l=d.id)}if(l>=0){const u=c[l];this.setGoal(t,u.x,u.y,u.z,!0)}else{const u=Qs(e.x-r,e.z-o);this.setGoal(t,e.x+Math.sin(u)*20,e.y,e.z+Math.cos(u)*20,!0)}}pickEngage(t){const e=this.tank,n=t.tanks[this.targetId],s=Le(e.x,e.z,n.x,n.z),r=e.weapon.preferredRange;if(this.strafeTimer-=this.diff.think,this.strafeTimer<=0&&(this.strafeTimer=this.rng.range(1.8,4),this.rng.next()<.5&&(this.strafeDir=-this.strafeDir)),s>r+10||Math.abs(n.y-e.y)>2.5){this.setGoal(t,n.x,n.y,n.z,!1);return}const a=Qs(e.x-n.x,e.z-n.z);let o=a+Math.PI/2*this.strafeDir*this.diff.strafe;s<r-8&&(o=a+.5*this.strafeDir);const l=9;let h=e.x+Math.sin(o)*l,c=e.z+Math.cos(o)*l;const u=(d,f)=>t.nav.drivable(e.x,e.y,e.z,d,e.y,f,e.radius+.3);if(!u(h,c)&&(this.strafeDir=-this.strafeDir,o=a+Math.PI/2*this.strafeDir,h=e.x+Math.sin(o)*l,c=e.z+Math.cos(o)*l,!u(h,c))){this.hasGoal=!1,this.path.length=0;return}this.goalX=h,this.goalY=e.y,this.goalZ=c,this.hasGoal=!0,this.path.length=0,this.pathIdx=0}steer(t,e){const n=this.tank,s=n.controls;if(this.repath-=e,this.unstuck>0){this.unstuck-=e,s.throttle=-.9,s.steer=this.unstuckSteer,s.boost=!1,this.unstuck<=0&&(this.repath=0,this.snapX=n.x,this.snapZ=n.z,this.progressTimer=0,this.forceRepath(t));return}if(Math.abs(s.throttle)>.35){if(this.progressTimer+=e,this.progressTimer>1.5){const v=Le(n.x,n.z,this.snapX,this.snapZ);if(this.progressTimer=0,this.snapX=n.x,this.snapZ=n.z,v<1.3){this.unstuck=.9,this.unstuckSteer=this.rng.next()<.5?-1:1,this.unstuckCount++;return}}}else this.progressTimer=0,this.snapX=n.x,this.snapZ=n.z;if(!this.hasGoal){s.throttle=0,s.steer=0;return}let r=this.goalX;this.goalY;let a=this.goalZ,o=!0;for(;this.pathIdx<this.path.length;){const v=t.nav.nodes[this.path[this.pathIdx]];if(Le(n.x,n.z,v.x,v.z)<3.4&&Math.abs(v.y-n.y)<2){this.pathIdx++;continue}r=v.x,v.y,a=v.z,o=!1;break}const l=Le(n.x,n.z,r,a);if(o&&l<3.5){s.throttle=0,s.steer=0,s.boost=!1,this.state==="roam"&&(this.hasGoal=!1);return}const h=Qs(r-n.x,a-n.z);let c=fr(n.heading,h),u;if(Math.abs(c)>2.3&&l<12&&this.state!=="roam")c=fr(n.heading,Zl(h+Math.PI)),u=-1;else{const v=Math.abs(c);u=v<.45?1:v<1.1?.55:.12,o&&l<8&&(u*=.5)}let d=sn(c*2.4,-1,1);const f=u>=0?1:-1;if(hi.x=Math.sin(n.heading)*f,hi.z=Math.cos(n.heading)*f,this.probeBlocked(t,hi.x,hi.z)){const v=Math.sin(n.heading+.7*f),g=Math.cos(n.heading+.7*f),p=Math.sin(n.heading-.7*f),y=Math.cos(n.heading-.7*f),x=this.probeBlocked(t,v,g),_=this.probeBlocked(t,p,y);!x&&_?d=1:x&&!_&&(d=-1),u*=.5}for(const v of t.tanks){if(v===n||!v.alive||Math.abs(v.y-n.y)>2)continue;const g=v.x-n.x,p=v.z-n.z,y=Math.sqrt(g*g+p*p);if(y>7||y<.01||(g*hi.x+p*hi.z)/y<.6)continue;const _=hi.x*p-hi.z*g;d=sn(d+(_>0?-.8:.8),-1,1),u*=.7}s.throttle=u,s.steer=d;const m=this.path.length-this.pathIdx;s.boost=this.diff.tactics>.5&&n.boost>.45&&u>.9&&Math.abs(c)<.3&&(this.state==="retreat"||m>5)}probeBlocked(t,e,n){const s=this.tank,r=s.x+e*3.6,a=s.z+n*3.6,o=t.collision.surfaceHeight(r,a,s.y+1.6,0);return o<s.y-.5?!1:t.collision.circleBlocked(r,a,o,s.radius*.9)}forceRepath(t){this.hasGoal&&this.setGoal(t,this.goalX,this.goalY,this.goalZ,!0)}aim(t,e){const n=this.tank,s=n.controls,r=n.weapon;this.noiseTimer-=e,this.noiseTimer<=0&&(this.noiseTimer=this.rng.range(.35,.8),this.noiseTY=(this.rng.next()*2-1)*this.diff.aimError,this.noiseTP=(this.rng.next()*2-1)*this.diff.aimError*.5);const a=1-Math.exp(-4*e);this.noiseYaw+=(this.noiseTY-this.noiseYaw)*a,this.noisePitch+=(this.noiseTP-this.noisePitch)*a,s.fire=!1,s.ability=!1;const o=this.targetId>=0?t.tanks[this.targetId]:null;if(o&&o.alive&&this.targetVisible){const l=n.x,h=n.y+n.pivotHeight,c=n.z;let u=o.x,d=o.y+1,f=o.z;const m=Le(l,c,u,f),v=m/r.speed;u+=o.vx*v*this.diff.lead,f+=o.vz*v*this.diff.lead;const g=Le(l,c,u,f),y=.45+.55*Math.min(1,Math.hypot(o.vx,o.vz)/10);s.aimYaw=Qs(u-l,f-c)+this.noiseYaw*y;let x=Math.atan2(d-h,g);if(r.gravity>0){const w=r.speed,b=r.gravity,L=d-h,O=w*w*w*w-b*(b*g*g+2*L*w*w);x=O>0?Math.atan((w*w-Math.sqrt(O))/(b*g)):r.pitchMax}s.aimPitch=x+this.noisePitch*y;const _=r.speed*r.lifetime*.92,R=t.time-this.firstSeenTime>=this.diff.reaction,T=n.aimError<this.diff.fireAlign+(r.gravity>0?.03:0)+(m<12?.05:0);let C=R&&T&&m<_;C&&r.heatPerShot>0&&this.diff.tactics>.5&&n.heat>.86&&(C=!1),C&&o.spawnProtect>.5&&(C=!1),s.fire=C;const I=n.hull.ability;n.abilityCharge>=1&&this.abilityRoll<this.diff.tactics&&(I==="shockwave"&&m<10||I==="aegis"&&t.time-n.lastDamageTime<.6&&n.health<n.maxHealth*.75||I==="dash"&&(this.state==="retreat"||m>r.preferredRange+12))&&(s.ability=!0)}else this.state==="pursue"||this.targetId>=0&&t.time-this.lastSeenTime<6?s.aimYaw=Qs(this.lastSeenX-n.x,this.lastSeenZ-n.z):s.aimYaw=n.heading,s.aimPitch=0,this.state==="retreat"&&n.hull.ability==="dash"&&n.abilityCharge>=1&&this.abilityRoll<this.diff.tactics&&(s.ability=!0)}}class Ly{constructor(){M(this,"pool",[]);M(this,"count",0)}push(t,e=-1,n=-1,s=""){let r=this.pool[this.count];return r||(r={type:t,a:e,b:n,x:0,y:0,z:0,x2:0,y2:0,z2:0,value:0,kind:s},this.pool.push(r)),this.count++,r.type=t,r.a=e,r.b=n,r.kind=s,r.x=r.y=r.z=r.x2=r.y2=r.z2=r.value=0,r}get(t){return this.pool[t]}clear(){this.count=0}}const ou=2,ta=5,Dy=7.6;class Iy{constructor(t,e){M(this,"nodes",[]);M(this,"world");M(this,"g",new Float64Array(0));M(this,"f",new Float64Array(0));M(this,"came",new Int32Array(0));M(this,"stamp",new Int32Array(0));M(this,"closed",new Int32Array(0));M(this,"search",0);M(this,"heapN",[]);M(this,"heapK",[]);this.world=e;const n=t.half-3,s=(o,l,h)=>{const c=e.surfaceHeight(o,l,h);if(!(Math.abs(c-h)>.6)&&!e.circleBlocked(o,l,c,ou)){for(const u of this.nodes)if(Math.abs(u.x-o)<1.5&&Math.abs(u.z-l)<1.5&&Math.abs(u.y-c)<1)return;this.nodes.push({id:this.nodes.length,x:o,y:c,z:l,edges:[],costs:[]})}};for(let o=-n;o<=n+.01;o+=ta)for(let l=-n;l<=n+.01;l+=ta)s(o,l,0);for(const o of t.boxes){if(!o.walkable||!o.blocksTanks||o.maxY<1.5)continue;const l=o.maxX-o.minX,h=o.maxZ-o.minZ;if(l<5||h<5)continue;const c=Math.max(1,Math.round((l-3)/ta)),u=Math.max(1,Math.round((h-3)/ta));for(let d=0;d<=c;d++)for(let f=0;f<=u;f++){const m=c===0?(o.minX+o.maxX)/2:o.minX+2.2+(l-4.4)*d/c,v=u===0?(o.minZ+o.maxZ)/2:o.minZ+2.2+(h-4.4)*f/u;s(m,v,o.maxY)}}for(const o of t.ramps){const l=(o.minX+o.maxX)/2,h=(o.minZ+o.maxZ)/2,c=o.axis==="x"?o.maxX-o.minX:o.maxZ-o.minZ,u=Math.max(2,Math.ceil(c/5));for(let d=-1;d<=u+1;d++){const f=d/u;let m=l,v=h;o.axis==="x"?m=o.minX+(o.maxX-o.minX)*f:v=o.minZ+(o.maxZ-o.minZ)*f;let g=Math.min(1,Math.max(0,f));o.dir===-1&&(g=1-g);const p=o.h0+(o.h1-o.h0)*g;s(m,v,p)}}const r=this.nodes;for(let o=0;o<r.length;o++){const l=r[o];for(let h=0;h<r.length;h++){if(o===h)continue;const c=r[h],u=c.x-l.x,d=c.z-l.z,f=Math.sqrt(u*u+d*d);f>Dy||f<.5||this.drivable(l.x,l.y,l.z,c.x,c.y,c.z)&&(l.edges.push(h),l.costs.push(f+Math.max(0,c.y-l.y)*.5))}}const a=r.length;this.g=new Float64Array(a),this.f=new Float64Array(a),this.came=new Int32Array(a),this.stamp=new Int32Array(a),this.closed=new Int32Array(a)}drivable(t,e,n,s,r,a,o=ou){const l=s-t,h=a-n,c=Math.sqrt(l*l+h*h),u=Math.max(2,Math.ceil(c/.7));let d=e;for(let f=1;f<=u;f++){const m=f/u,v=t+l*m,g=n+h*m;if(d=this.world.surfaceHeight(v,g,d,_a),this.world.circleBlocked(v,g,d,o))return!1}return Math.abs(d-r)<.6}nearest(t,e,n){let s=-1,r=1/0,a=-1,o=1/0;for(const l of this.nodes){const h=l.x-t,c=l.z-n,u=h*h+c*c+(l.y-e)*(l.y-e)*9;u<o&&(o=u,a=l.id),u<r&&Math.abs(l.y-e)<1.4&&u<400&&this.world.segmentClear(t,e+1,n,l.x,l.y+1,l.z)&&(r=u,s=l.id)}return s>=0?s:a}findPath(t,e,n){if(n.length=0,t<0||e<0)return!1;if(t===e)return n.push(e),!0;const s=this.nodes,r=++this.search,{g:a,f:o,came:l,stamp:h,closed:c}=this,u=this.heapN,d=this.heapK;u.length=0,d.length=0;const f=s[e],m=v=>{const g=s[v],p=g.x-f.x,y=g.z-f.z;return Math.sqrt(p*p+y*y)};for(h[t]=r,a[t]=0,o[t]=m(t),l[t]=-1,lu(u,d,t,o[t]);u.length;){const v=Uy(u,d);if(c[v]===r)continue;if(c[v]=r,v===e){let p=e;for(;p!==t&&p>=0;)n.push(p),p=l[p];return n.reverse(),!0}const g=s[v];for(let p=0;p<g.edges.length;p++){const y=g.edges[p];if(c[y]===r)continue;const x=a[v]+g.costs[p];(h[y]!==r||x<a[y])&&(h[y]=r,a[y]=x,o[y]=x+m(y),l[y]=v,lu(u,d,y,o[y]))}}return!1}reachable(t){const e=new Set([t]),n=[t];for(;n.length;){const s=n.pop();for(const r of this.nodes[s].edges)e.has(r)||(e.add(r),n.push(r))}return e}}function lu(i,t,e,n){i.push(e),t.push(n);let s=i.length-1;for(;s>0;){const r=s-1>>1;if(t[r]<=t[s])break;Cd(i,t,r,s),s=r}}function Uy(i,t){const e=i[0],n=i.pop(),s=t.pop();if(i.length){i[0]=n,t[0]=s;let r=0;for(;;){const a=r*2+1,o=a+1;let l=r;if(a<i.length&&t[a]<t[l]&&(l=a),o<i.length&&t[o]<t[l]&&(l=o),l===r)break;Cd(i,t,l,r),r=l}}return e}function Cd(i,t,e,n){const s=i[e];i[e]=i[n],i[n]=s;const r=t[e];t[e]=t[n],t[n]=r}function Ny(){return{throttle:0,steer:0,aimYaw:0,aimPitch:0,fire:!1,boost:!1,ability:!1,reload:!1}}function ky(i){const t=e=>sn(Math.floor(e),0,Wn);return{damage:1+.06*t(i.damage),armor:7*t(i.armor),speed:1+.04*t(i.speed),reload:1-.06*t(i.reload)}}class cu{constructor(t,e,n,s,r,a,o){M(this,"id");M(this,"name");M(this,"isBot");M(this,"team");M(this,"hull");M(this,"weapon");M(this,"paint");M(this,"mods");M(this,"maxHealth");M(this,"armor");M(this,"turretMult",1);M(this,"x",0);M(this,"y",0);M(this,"z",0);M(this,"vy",0);M(this,"heading",0);M(this,"speed",0);M(this,"turnVel",0);M(this,"kx",0);M(this,"kz",0);M(this,"vx",0);M(this,"vz",0);M(this,"grounded",!0);M(this,"turretYaw",0);M(this,"barrelPitch",0);M(this,"tiltPitch",0);M(this,"tiltRoll",0);M(this,"health",0);M(this,"alive",!1);M(this,"respawnTimer",0);M(this,"spawnProtect",0);M(this,"lastDamageTime",-99);M(this,"lastAttacker",-1);M(this,"damagedBy",[]);M(this,"cooldown",0);M(this,"ammo",0);M(this,"reloadTimer",0);M(this,"heat",0);M(this,"overheated",0);M(this,"venting",!1);M(this,"charging",-1);M(this,"boost",1);M(this,"boosting",!1);M(this,"abilityCharge",.35);M(this,"abilityTimer",0);M(this,"dashTimer",0);M(this,"shieldTimer",0);M(this,"overdrive",0);M(this,"nitro",0);M(this,"jolt",0);M(this,"stun",0);M(this,"recoil",0);M(this,"trackL",0);M(this,"trackR",0);M(this,"wallScrape",0);M(this,"controls",Ny());M(this,"stats",{kills:0,deaths:0,assists:0,damage:0,shots:0,hits:0,score:0,captureTime:0,streak:0,bestStreak:0});this.id=t,this.name=e,this.isBot=n,this.team=s,this.hull=Qe[r.hull],this.weapon=Ge[r.weapon],this.paint=a,this.mods=ky(r.upgrades),this.maxHealth=this.hull.health,this.armor=this.hull.armor+this.mods.armor,this.damagedBy=new Array(o).fill(-99)}get radius(){return this.hull.radius}get pivotHeight(){return this.hull.turretHeight+.42}isEnemyOf(t){return t!==this&&(this.team==="none"||this.team!==t.team)}spawn(t,e,n,s){this.x=t,this.y=e,this.z=n,this.vy=0,this.speed=0,this.turnVel=0,this.kx=0,this.kz=0,this.vx=0,this.vz=0,this.heading=s,this.turretYaw=s,this.barrelPitch=0,this.tiltPitch=0,this.tiltRoll=0,this.health=this.maxHealth,this.alive=!0,this.spawnProtect=Dh,this.lastAttacker=-1,this.damagedBy.fill(-99),this.cooldown=.4,this.ammo=this.weapon.magazine,this.reloadTimer=0,this.heat=0,this.overheated=0,this.venting=!1,this.charging=-1,this.boost=1,this.abilityTimer=0,this.dashTimer=0,this.shieldTimer=0,this.overdrive=0,this.nitro=0,this.jolt=0,this.stun=0,this.controls.aimYaw=s,this.controls.aimPitch=0}get incomingMult(){if(this.spawnProtect>0)return 0;let t=1;return this.shieldTimer>0&&(t*=.4),this.dashTimer>0&&(t*=.5),t}get outgoingMult(){return this.mods.damage*(this.overdrive>0?1.5:1)}get topSpeed(){let t=this.hull.maxSpeed*this.mods.speed;return this.boosting&&(t*=kx),this.nitro>0&&(t*=1.18),this.jolt>0&&(t*=.7),t}get reloadProgress(){return this.reloadTimer<=0?-1:1-this.reloadTimer/(this.weapon.reloadTime*this.mods.reload)}startReload(){const t=this.weapon;t.magazine>0&&this.ammo<t.magazine&&this.reloadTimer<=0&&(this.reloadTimer=t.reloadTime*this.mods.reload,this.charging=-1)}step(t,e){const n=this.controls;this.spawnProtect=Math.max(0,this.spawnProtect-t),this.overdrive=Math.max(0,this.overdrive-t),this.nitro=Math.max(0,this.nitro-t),this.jolt=Math.max(0,this.jolt-t),this.stun=Math.max(0,this.stun-t),this.dashTimer=Math.max(0,this.dashTimer-t),this.shieldTimer=Math.max(0,this.shieldTimer-t),this.abilityTimer=Math.max(0,this.abilityTimer-t),this.recoil=Math.max(0,this.recoil-t*3.2),this.spawnProtect>0&&(n.fire||Math.abs(n.throttle)>.1)&&this.spawnProtect<Dh-.6&&(this.spawnProtect=Math.min(this.spawnProtect,.25)),this.stepDrive(t,e.collision),this.stepTurret(t),this.stepWeapon(t,e),this.stepAbility(t,e),this.health<this.maxHealth&&e.time-this.lastDamageTime>Ox&&(this.health=Math.min(this.maxHealth,this.health+this.maxHealth*Bx*t))}stepDrive(t,e){const n=this.controls,s=this.hull,r=n.boost&&n.throttle>.1;this.nitro>0?(this.boost=1,this.boosting=r):r&&this.boost>.02?(this.boosting=!0,this.boost=Math.max(0,this.boost-Fx*t)):(this.boosting=!1,this.boost=Math.min(1,this.boost+zx*t));const a=this.topSpeed;let o=n.throttle>=0?n.throttle*a:n.throttle*a*s.reverseFactor;this.dashTimer>0&&(o=s.maxSpeed*2.3);let l;Math.abs(n.throttle)<.05&&this.dashTimer<=0?l=s.brake*.45:Math.sign(o)===Math.sign(this.speed)||this.speed===0?l=Math.abs(o)>Math.abs(this.speed)?s.accel*(this.boosting?1.35:1):s.brake*.6:l=s.brake,this.dashTimer>0&&(l=90),this.speed=bo(this.speed,o,l*t);const h=Math.min(1,Math.abs(this.speed)/s.maxSpeed),c=n.steer*s.turnRate*(1-.28*h)*(this.jolt>0?.8:1);this.turnVel=bo(this.turnVel,c,9*t),this.heading+=this.turnVel*t;const u=Math.sin(this.heading),d=Math.cos(this.heading),f=this.x,m=this.z;this.x+=(u*this.speed+this.kx)*t,this.z+=(d*this.speed+this.kz)*t;const v=Math.exp(-3.5*t);this.kx*=v,this.kz*=v,ui.x=0,ui.z=0,gs.x=this.x,gs.z=this.z;let g=e.resolveCircle(gs,this.y,s.radius,ui);if(g&&(g=e.resolveCircle(gs,this.y,s.radius,ui)||g),this.x=gs.x,this.z=gs.z,this.wallScrape=Math.max(0,this.wallScrape-t*4),g){const V=Math.hypot(ui.x,ui.z);if(V>1e-6){const j=ui.x/V,G=ui.z/V,it=(u*j+d*G)*Math.sign(this.speed);it<-.2&&(this.speed*=1-Math.min(1,t*7*-it),this.wallScrape=Math.min(1,this.wallScrape+Math.abs(this.speed)*.05));const W=this.kx*j+this.kz*G;W<0&&(this.kx-=W*j,this.kz-=W*G)}}const p=e.surfaceHeight(this.x,this.z,this.y,_a);p>=this.y-.02?(this.y=p,this.vy=0,this.grounded=!0):this.grounded&&this.y-p<.4&&this.vy<=0?(this.y=p,this.vy=0):(this.grounded=!1,this.vy-=Hx*t,this.y+=this.vy*t,this.y<=p&&(this.y=p,this.vy=0,this.grounded=!0)),t>0&&(this.vx=(this.x-f)/t,this.vz=(this.z-m)/t);const y=this.vx*u+this.vz*d,x=this.turnVel*s.width*.5;this.trackL+=(y+x)*t,this.trackR+=(y-x)*t;const _=s.length*.42,R=s.width*.42,T=this.y+.3,C=e.surfaceHeight(this.x+u*_,this.z+d*_,T,.6),I=e.surfaceHeight(this.x-u*_,this.z-d*_,T,.6),w=e.surfaceHeight(this.x+d*R,this.z-u*R,T,.6),b=e.surfaceHeight(this.x-d*R,this.z+u*R,T,.6),L=this.grounded?sn(Math.atan2(C-I,_*2),-.5,.5):this.tiltPitch*.98,O=this.grounded?sn(Math.atan2(w-b,R*2),-.4,.4):this.tiltRoll*.98,z=Ml(9,t);this.tiltPitch+=(L-this.tiltPitch)*z,this.tiltRoll+=(O-this.tiltRoll)*z}stepTurret(t){const e=this.controls,n=this.weapon,s=this.stun>0?.15:1;this.turretYaw=Cx(this.turretYaw,e.aimYaw,n.turretSpeed*this.turretMult*s*t),this.barrelPitch=bo(this.barrelPitch,sn(e.aimPitch,n.pitchMin,n.pitchMax),1.1*s*t)}get aimError(){return Math.abs(fr(this.turretYaw,this.controls.aimYaw))+Math.abs(this.barrelPitch-sn(this.controls.aimPitch,this.weapon.pitchMin,this.weapon.pitchMax))}stepWeapon(t,e){const n=this.weapon,s=this.controls;if(this.cooldown=Math.max(0,this.cooldown-t),this.reloadTimer>0&&(this.reloadTimer-=t,this.reloadTimer<=0&&(this.reloadTimer=0,this.ammo=n.magazine,e.events.push("reload",this.id))),n.heatPerShot>0&&(this.overheated>0?(this.overheated=Math.max(0,this.overheated-t),this.heat=Math.max(0,this.heat-n.coolRate*1.6*t),this.overheated===0&&(this.heat=Math.min(this.heat,.25))):this.venting?(this.heat=Math.max(0,this.heat-1/(n.reloadTime*this.mods.reload)*t),this.heat===0&&(this.venting=!1)):this.heat=Math.max(0,this.heat-n.coolRate*t*(s.fire?.15:1))),s.reload&&(n.magazine>0?this.startReload():n.heatPerShot>0&&this.heat>.08&&this.overheated===0&&(this.venting=!0)),this.charging>=0){this.charging-=t,this.charging<=0&&(this.charging=-1,this.shoot(e));return}if(!(!s.fire||!this.alive||this.cooldown>0||this.reloadTimer>0||this.overheated>0||this.venting)){if(n.magazine>0&&this.ammo<=0){this.startReload();return}if(n.charge>0){this.charging=n.charge,e.events.push("charge",this.id);return}this.shoot(e)}}shoot(t){const e=this.weapon;this.cooldown=e.cooldown*this.mods.reload,e.magazine>0&&(this.ammo--,this.ammo<=0&&this.startReload()),e.heatPerShot>0&&(this.heat+=e.heatPerShot,this.heat>=1&&(this.heat=1,this.overheated=e.overheatLock,t.events.push("overheat",this.id))),this.recoil=1,this.stats.shots++,this.spawnProtect=0;const n=e.recoil*1.2/this.hull.mass;this.kx-=Math.sin(this.turretYaw)*n,this.kz-=Math.cos(this.turretYaw)*n,t.fireWeapon(this)}stepAbility(t,e){const n=od[this.hull.ability];this.abilityTimer<=0&&(this.abilityCharge=Math.min(1,this.abilityCharge+t/n.chargeTime)),!(!this.controls.ability||this.abilityCharge<1||!this.alive)&&(this.abilityCharge=0,this.abilityTimer=n.duration,n.id==="dash"?this.dashTimer=n.duration:n.id==="aegis"?this.shieldTimer=n.duration:e.shockwave(this),e.events.push("ability",this.id,-1,n.id))}addAbilityCharge(t){this.abilityCharge=Math.min(1,this.abilityCharge+t)}barrelDir(t){const e=Math.cos(this.barrelPitch);t.x=Math.sin(this.turretYaw)*e,t.y=Math.sin(this.barrelPitch),t.z=Math.cos(this.turretYaw)*e}muzzle(t){this.barrelDir(t);const e=this.weapon.barrelLength;t.x=this.x+t.x*e,t.y=this.y+this.pivotHeight+t.y*e,t.z=this.z+t.z*e}}const ui={x:0,z:0},gs={x:0,z:0},Fy={repair:20,overdrive:30,nitro:22},zy=3,Oy=8,hu=new Map;function Rd(i){const t=J_(i);let e=hu.get(i);if(!e){const n=new $_(t);e={col:n,nav:new Iy(t,n)},hu.set(i,e)}return{arena:t,...e}}const ln={t:0,x:0,y:0,z:0,nx:0,ny:0,nz:0},ke={x:0,y:0,z:0},cn={x:0,y:0,z:0};class By{constructor(t){M(this,"config");M(this,"mode");M(this,"arena");M(this,"collision");M(this,"nav");M(this,"events",new Ly);M(this,"tanks",[]);M(this,"brains",[]);M(this,"projectiles");M(this,"pickups");M(this,"cp",{owner:"none",progress:0,contested:!1,blueIn:0,magentaIn:0,tick:0});M(this,"rng");M(this,"player");M(this,"time",0);M(this,"status","countdown");M(this,"countdown",zy);M(this,"timeLeft");M(this,"score",{blue:0,magenta:0});M(this,"winner","draw");this.config=t,this.mode=t.mode;const e=Rd(t.arena);this.arena=e.arena,this.collision=e.col,this.nav=e.nav,this.rng=new ad(t.seed),this.timeLeft=t.timeLimit,this.projectiles=new Ry(320,Ge.plasma),this.pickups=this.arena.pickups.map(u=>({def:u,active:!0,timer:0}));const n=Oe[t.mode].teams,s=8,r=[...Dx];for(let u=r.length-1;u>0;u--){const d=this.rng.int(0,u+1);[r[u],r[d]]=[r[d],r[u]]}const a=Kl[t.difficulty],o=t.difficulty==="rookie"?0:t.difficulty==="veteran"?1:2,l=["hornet","vanguard","bastion"],h=["plasma","rail","volt","nova"];let c=0;for(let u=0;u<s;u++){const d=n?u%2===0?"blue":"magenta":"none";if(u===0&&t.player){const g=t.player;this.tanks.push(new cu(0,g.name,!1,d,g.loadout,g.paint,s));continue}const f={hull:this.rng.pick(l),weapon:this.rng.pick(h),paint:"graphite",upgrades:{damage:o,armor:o,speed:o,reload:o}},m=dn[this.rng.int(0,dn.length)],v=new cu(u,r[c++%r.length],!0,d,f,m,s);this.tanks.push(v),this.brains.push(new Py(v,a,t.seed*31+u*977))}this.player=t.player?this.tanks[0]:null;for(const u of this.tanks)this.respawn(u)}step(t){if(this.time+=t,this.status==="countdown"){const e=Math.ceil(this.countdown);this.countdown-=t,Math.ceil(this.countdown)!==e&&this.countdown>0&&(this.events.push("countdown",-1,-1).value=Math.ceil(this.countdown)),this.countdown<=0&&(this.status="playing",this.events.push("countdown",-1,-1).value=0);for(const n of this.brains)n.update(this,t);for(const n of this.tanks)n.controls.throttle=0,n.controls.steer=0,n.controls.fire=!1,n.controls.ability=!1,n.controls.boost=!1,n.step(t,this);return}if(this.status==="ended"){for(const e of this.tanks)e.controls.throttle=0,e.controls.steer=0,e.controls.fire=!1,e.controls.ability=!1,e.controls.boost=!1,e.alive&&e.step(t,this);this.stepProjectiles(t);return}this.timeLeft=Math.max(0,this.timeLeft-t);for(const e of this.brains)e.update(this,t);for(const e of this.tanks)e.alive?e.step(t,this):(e.respawnTimer-=t,e.respawnTimer<=0&&this.respawn(e));this.separateTanks(),this.stepProjectiles(t),this.stepPickups(t),this.mode==="cp"&&this.stepControlPoint(t),this.checkEnd()}separateTanks(){const t=this.tanks;for(let e=0;e<t.length;e++){const n=t[e];if(n.alive)for(let s=e+1;s<t.length;s++){const r=t[s];if(!r.alive||Math.abs(n.y-r.y)>2)continue;const a=r.x-n.x,o=r.z-n.z,l=n.radius+r.radius,h=a*a+o*o;if(h>=l*l)continue;const c=Math.sqrt(h)||.001,u=a/c,d=o/c,f=l-c,m=r.hull.mass/(n.hull.mass+r.hull.mass);n.x-=u*f*m,n.z-=d*f*m,r.x+=u*f*(1-m),r.z+=d*f*(1-m),n.speed*=.96,r.speed*=.96}}for(const e of t)e.alive&&(cn.x=e.x,cn.z=e.z,this.collision.resolveCircle(cn,e.y,e.radius,null)&&(e.x=cn.x,e.z=cn.z))}fireWeapon(t){const e=t.weapon;if(t.barrelDir(ke),e.spread>0){const u=this.rng.range(0,Math.PI*2),d=this.rng.next()*e.spread,f=Math.cos(t.turretYaw),m=-Math.sin(t.turretYaw);ke.x+=f*Math.cos(u)*d,ke.z+=m*Math.cos(u)*d,ke.y+=Math.sin(u)*d;const v=Math.hypot(ke.x,ke.y,ke.z);ke.x/=v,ke.y/=v,ke.z/=v}t.muzzle(cn);const n=t.x,s=t.y+t.pivotHeight,r=t.z;let a=cn.x,o=cn.y,l=cn.z;this.collision.raycast(n,s,r,a-n,o-s,l-r,1,ln)&&(a=n+(a-n)*Math.max(0,ln.t-.05),o=s+(o-s)*Math.max(0,ln.t-.05),l=r+(l-r)*Math.max(0,ln.t-.05));const h=this.projectiles.spawn(t,a,o,l,ke.x,ke.y,ke.z,e,t.outgoingMult),c=this.events.push("fire",t.id,h.slot,e.id);c.x=cn.x,c.y=cn.y,c.z=cn.z,c.x2=ke.x,c.y2=ke.y,c.z2=ke.z}stepProjectiles(t){for(const e of this.projectiles.items){if(!e.active)continue;const n=e.weapon;e.life-=t,e.vy-=n.gravity*t;const s=e.vx*t,r=e.vy*t,a=e.vz*t;let o=2,l=null;const h=this.tanks[e.owner];for(const u of this.tanks){if(!u.alive||u.id===e.owner||!h.isEnemyOf(u))continue;const d=u.x-e.x,f=u.z-e.z,m=Math.abs(s)+Math.abs(a)+u.hull.length;if(Math.abs(d)>m||Math.abs(f)>m)continue;const v=Ad(u,e.x,e.y,e.z,s,r,a);v>=0&&v<o&&(o=v,l=u)}if(this.collision.raycast(e.x,e.y,e.z,s,r,a,1,ln)&&ln.t<o)this.impact(e,ln.x,ln.y,ln.z,ln.nx,ln.ny,ln.nz,null);else if(l){const u=e.x+s*o,d=e.y+r*o,f=e.z+a*o,m=Math.hypot(s,r,a)||1;this.impact(e,u,d,f,-s/m,-r/m,-a/m,l)}else e.life<=0?(e.x+=s,e.y+=r,e.z+=a,n.splashRadius>3?this.impact(e,e.x,e.y,e.z,0,1,0,null):this.endShot(e,e.x,e.y,e.z)):(e.x+=s,e.y+=r,e.z+=a)}}endShot(t,e,n,s){if(t.weapon.projectile==="rail"){const r=this.events.push("beam",t.owner,-1,"rail");r.x=t.ox,r.y=t.oy,r.z=t.oz,r.x2=e,r.y2=n,r.z2=s}t.active=!1}impact(t,e,n,s,r,a,o,l){const h=t.weapon,c=this.tanks[t.owner];this.endShot(t,e,n,s);const u=this.events.push("impact",l?l.id:-1,t.owner,h.id);if(u.x=e,u.y=n,u.z=s,u.x2=r,u.y2=a,u.z2=o,l){const d=h.damage*t.dmgMult;if(c.stats.hits++,this.applyDamage(l,c,d,h,e,n,s,h.pierce),h.jolt>0&&(l.jolt=Math.max(l.jolt,h.jolt)),h.knockback>0&&h.splashRadius<3){const f=Math.hypot(t.vx,t.vz)||1;l.kx+=t.vx/f*h.knockback/l.hull.mass,l.kz+=t.vz/f*h.knockback/l.hull.mass}}h.splashRadius>0&&this.explode(e+r*.3,n+a*.3,s+o*.3,h.splashRadius,h.splashDamage*t.dmgMult,c,h.splashRadius>3?h.knockback:0,h,null)}explode(t,e,n,s,r,a,o,l,h){const c=this.events.push("explode",a.id,-1,l?l.id:"shockwave");c.x=t,c.y=e,c.z=n,c.value=s;for(const u of this.tanks){if(!u.alive||u===h||!a.isEnemyOf(u))continue;const d=u.x,f=u.y+1,m=u.z,v=Math.hypot(d-t,f-e,m-n)-u.radius*.6;if(v>s||!this.collision.segmentClear(t,e,n,d,f,m))continue;const g=sn(1-Math.max(0,v)/s,.3,1);if(this.applyDamage(u,a,r*g,l,d,f,m,0),o>0&&u.alive){const p=d-t,y=m-n,x=Math.hypot(p,y)||1,_=o*g/u.hull.mass;u.kx+=p/x*_,u.kz+=y/x*_,u.grounded&&(u.vy=Math.min(4,2.2*g/u.hull.mass*2),u.grounded=!1,u.y+=.02)}}}shockwave(t){this.explode(t.x,t.y+.8,t.z,12,46*t.outgoingMult,t,10,null,null);for(const e of this.tanks)e.alive&&t.isEnemyOf(e)&&Le(t.x,t.z,e.x,e.z)<12&&Math.abs(e.y-t.y)<3&&(e.stun=Math.max(e.stun,1.6))}applyDamage(t,e,n,s,r,a,o,l){if(!t.alive)return;const h=t.incomingMult;if(h<=0)return;const c=t.armor*(1-l),u=n*100/(100+c)*h;if(u<=0)return;t.health-=u,t.lastDamageTime=this.time,t.lastAttacker=e.id,t.damagedBy[e.id]=this.time,e.stats.damage+=u,e.addAbilityCharge(u/260);const d=this.events.push("damage",t.id,e.id,s?s.id:"shockwave");d.x=r,d.y=a,d.z=o,d.value=u,t.health<=0&&this.kill(t,e,s)}kill(t,e,n){t.health=0,t.alive=!1,t.respawnTimer=Ix,t.stats.deaths++,t.stats.streak=0,t.charging=-1,e!==t&&(e.stats.kills++,e.stats.streak++,e.stats.bestStreak=Math.max(e.stats.bestStreak,e.stats.streak),e.stats.score+=Ux,this.mode==="tdm"&&e.team!=="none"&&this.score[e.team]++);for(const r of this.tanks)r===e||r===t||this.time-t.damagedBy[r.id]<Oy&&(r.stats.assists++,r.stats.score+=Nx);const s=this.events.push("kill",t.id,e.id,n?n.id:"shockwave");s.x=t.x,s.y=t.y,s.z=t.z,s.value=e.stats.streak}respawn(t){const e=this.pickSpawn(t);t.spawn(e.x,this.collision.surfaceHeight(e.x,e.z,0),e.z,e.yaw);const n=this.brains.find(s=>s.tank===t);n&&n.reset(),this.events.push("spawn",t.id)}pickSpawn(t){const e=this.arena.spawns,n=t.team==="blue"?e.blue:t.team==="magenta"?e.magenta:e.ffa;let s=n[0],r=-1/0;for(const a of n){let o=200,l=!1;for(const c of this.tanks){if(!c.alive||c===t)continue;const u=Le(a.x,a.z,c.x,c.z);u<6&&(l=!0),t.isEnemyOf(c)&&(o=Math.min(o,u))}const h=o+this.rng.range(0,12)-(l?100:0);h>r&&(r=h,s=a)}return s}stepPickups(t){for(let e=0;e<this.pickups.length;e++){const n=this.pickups[e];if(!n.active){n.timer-=t,n.timer<=0&&(n.active=!0,this.events.push("pickupReady",-1,e,n.def.kind));continue}for(const s of this.tanks){if(!s.alive||Math.abs(s.y-n.def.y)>2||Le(s.x,s.z,n.def.x,n.def.z)>2.8)continue;if(n.def.kind==="repair"){if(s.health>=s.maxHealth-1)continue;s.health=Math.min(s.maxHealth,s.health+s.maxHealth*.5)}else n.def.kind==="overdrive"?s.overdrive=12:(s.nitro=10,s.boost=1);n.active=!1,n.timer=Fy[n.def.kind];const r=this.events.push("pickup",s.id,e,n.def.kind);r.x=n.def.x,r.y=n.def.y,r.z=n.def.z;break}}}stepControlPoint(t){const e=this.cp,n=this.arena.controlPoint;let s=0,r=0;for(const o of this.tanks)!o.alive||Math.abs(o.y-n.y)>2.2||Le(o.x,o.z,n.x,n.z)>n.r||(o.team==="blue"?s++:o.team==="magenta"&&r++,o.stats.captureTime+=t);e.blueIn=s,e.magentaIn=r,e.contested=s>0&&r>0;const a=e.progress;if(!e.contested&&(s>0||r>0)){const o=Math.max(s,r),l=.2*(1+.35*(Math.min(o,3)-1));e.progress=sn(e.progress+(s>0?l:-l)*t,-1,1)}else if(s===0&&r===0){const o=e.owner==="blue"?1:e.owner==="magenta"?-1:0;e.progress+=sn(o-e.progress,-.06*t,.06*t)}if(e.owner!=="blue"&&e.progress>=1?this.captured("blue"):e.owner!=="magenta"&&e.progress<=-1?this.captured("magenta"):e.owner==="blue"&&a>0&&e.progress<=0?(e.owner="none",this.events.push("neutral")):e.owner==="magenta"&&a<0&&e.progress>=0&&(e.owner="none",this.events.push("neutral")),e.owner==="blue"||e.owner==="magenta")for(e.tick+=t;e.tick>=1;)e.tick-=1,this.score[e.owner]++;else e.tick=0}captured(t){this.cp.owner=t,this.events.push("capture",-1,-1,t);const e=this.arena.controlPoint;for(const n of this.tanks)n.alive&&n.team===t&&Le(n.x,n.z,e.x,e.z)<=e.r&&(n.stats.score+=60)}checkEnd(){const t=this.config.scoreLimit;let e=this.timeLeft<=0;if(Oe[this.mode].teams?(this.score.blue>=t||this.score.magenta>=t)&&(e=!0):this.tanks.some(n=>n.stats.kills>=t)&&(e=!0),!!e){if(this.status="ended",Oe[this.mode].teams)this.winner=this.score.blue>this.score.magenta?"blue":this.score.magenta>this.score.blue?"magenta":"draw";else{const n=this.ranking(),s=n[0],r=n[1];this.winner=r&&s.stats.kills===r.stats.kills&&s.stats.deaths===r.stats.deaths?"draw":s.id}this.events.push("matchEnd")}}ranking(){return[...this.tanks].sort((t,e)=>e.stats.kills-t.stats.kills||e.stats.score-t.stats.score||t.stats.deaths-e.stats.deaths)}playerResult(){const t=this.player;return!t||this.winner==="draw"?"draw":typeof this.winner=="number"?this.winner===t.id?"win":"loss":this.winner===t.team?"win":"loss"}}function tt(i){const t=document.getElementById(i);if(!t)throw new Error(`#${i} missing from index.html`);return t}const Hy={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function _t(i){return i.replace(/[&<>"']/g,t=>Hy[t])}const di=new D;class Vy{constructor(){M(this,"root",tt("hud"));M(this,"world",null);M(this,"player",null);M(this,"plates",[]);M(this,"dnums",[]);M(this,"dnIdx",0);M(this,"arcs",[]);M(this,"arcIdx",0);M(this,"spotted",[]);M(this,"spottedTimer",0);M(this,"lastFired",[]);M(this,"hitT",0);M(this,"bannerT",0);M(this,"hpGhost",1);M(this,"lastAmmoKey","");M(this,"lastChips","");M(this,"mapBase",null);M(this,"mapCtx",tt("minimap").getContext("2d"));M(this,"damageFlash",0);M(this,"deathBy",null);M(this,"bannerText",null);M(this,"el",{hpFill:tt("hpFill"),hpGhost:tt("hpGhost"),hpNum:tt("hpNum"),boostFill:tt("boostFill"),armorNum:tt("armorNum"),chips:tt("chips"),wName:tt("wName"),ammo:tt("ammo"),wBar:tt("wBar"),wState:tt("wState"),abPanel:tt("abilityPanel"),abFill:tt("abFill"),abName:tt("abName"),abState:tt("abState"),timer:tt("hudTimer"),mode:tt("hudMode"),cpMeter:tt("cpMeter"),cpFill:tt("cpFill"),cpLabel:tt("cpLabel"),sBlue:tt("scoreBlue"),sBlueVal:tt("scoreBlueVal"),sBlueBar:tt("scoreBlueBar"),sBlueLbl:tt("scoreBlueLbl"),sMag:tt("scoreMag"),sMagVal:tt("scoreMagVal"),sMagBar:tt("scoreMagBar"),sMagLbl:tt("scoreMagLbl"),killfeed:tt("killfeed"),reticle:tt("reticle"),hitmarker:tt("hitmarker"),dmgDir:tt("dmgDir"),banner:tt("banner"),bannerKicker:tt("bannerKicker"),bannerTitle:tt("bannerTitle"),countdown:tt("countdown"),respawn:tt("respawn"),respawnBy:tt("respawnBy"),respawnTime:tt("respawnTime"),scoreboard:tt("scoreboard"),fps:tt("fps"),fxDamage:tt("fxDamage"),plates:tt("plates"),dmgNumbers:tt("dmgNumbers")});M(this,"mapScale",1);M(this,"mapHalf",70);for(let t=0;t<24;t++){const e=document.createElement("div");e.className="dnum",e.style.opacity="0",this.el.dmgNumbers.appendChild(e),this.dnums.push({el:e,x:0,y:0,z:0,t:0,drift:0})}for(let t=0;t<4;t++){const e=document.createElement("div");e.className="dmg-arc",e.style.opacity="0",this.el.dmgDir.appendChild(e),this.arcs.push({el:e,t:0,fromX:0,fromZ:0})}Os(()=>this.relabel())}relabel(){const t=this.world;if(!t)return;const e=Oe[t.mode];this.el.mode.textContent=$("hud.modeTag",{mode:Fa(t.mode),limit:t.config.scoreLimit}),this.el.sBlueLbl.textContent=e.teams?$("teams.riders"):$("hud.you"),this.el.sMagLbl.textContent=e.teams?$("teams.outlaws"):$("hud.leader"),this.player&&(this.el.wName.textContent=Oi(this.player.weapon.id),this.el.abName.textContent=gr(this.player.hull.ability)),t.tanks.forEach((n,s)=>{const r=this.plates[s];r&&(r.name.innerHTML=`${_t(fi(n.name))}${n.isBot?`<small>${_t($("hud.botTag"))}</small>`:""}`)}),this.deathBy&&(this.el.respawnBy.textContent=this.deathBy.self?$("respawn.selfDestructed"):$("respawn.destroyedBy",{name:this.deathBy.name})),this.bannerText&&this.bannerT>0&&(this.el.bannerKicker.textContent=this.bannerText.kicker(),this.el.bannerTitle.textContent=this.bannerText.title()),this.el.scoreboard.classList.contains("hidden")||(this.el.scoreboard.innerHTML=Rl(t))}show(t){this.root.classList.toggle("hidden",!t)}setFps(t,e){this.el.fps.classList.toggle("hidden",!t),t&&(this.el.fps.textContent=$("hud.fps",{fps:Math.round(e)}))}bind(t){this.world=t,this.player=t.player,this.el.plates.textContent="",this.plates=t.tanks.map(e=>{const n=document.createElement("div");n.className=`plate ${e.team==="none"?"ffa":e.team}`;const s=document.createElement("div");s.className="name";const r=document.createElement("div");r.className="hp";const a=document.createElement("b");return r.appendChild(a),n.append(s,r),n.style.display="none",this.el.plates.appendChild(n),{el:n,name:s,hp:a,visible:!1}}),this.spotted=t.tanks.map(()=>!1),this.lastFired=t.tanks.map(()=>-99),this.el.killfeed.textContent="",this.el.respawn.classList.add("hidden"),this.el.scoreboard.classList.add("hidden"),this.lastAmmoKey="",this.lastChips="",this.hpGhost=1,this.deathBy=null,this.bannerText=null,this.el.cpMeter.classList.toggle("hidden",t.mode!=="cp"),this.relabel(),this.buildMinimap()}onEvent(t){const e=this.world,n=this.player;if(e)switch(t.type){case"fire":this.lastFired[t.a]=e.time;break;case"damage":if(n&&t.b===n.id&&t.a!==n.id&&(this.hitT=.22,this.el.hitmarker.classList.remove("kill"),this.number(t.x,t.y+1.5,t.z,t.value,t.value>=40?"big":"")),n&&t.a===n.id){this.damageFlash=Math.min(1,this.damageFlash+t.value/60);const s=e.tanks[t.b];this.arc(s.x,s.z)}break;case"kill":{const s=e.tanks[t.a],r=e.tanks[t.b];if(this.feed(r,s,t.kind),n&&r===n&&s!==n){this.hitT=.4,this.el.hitmarker.classList.add("kill");const a=t.value,o=a>=5?"streak.rampage":a===4?"streak.quadKill":a===3?"streak.tripleKill":a===2?"streak.doubleKill":"streak.enemyDestroyed";this.bannerLive(()=>fi(s.name),()=>$(o),a>=2?"amber":"")}n&&s===n&&(this.deathBy={self:r===n,name:fi(r.name)},this.el.respawnBy.textContent=r===n?$("respawn.selfDestructed"):$("respawn.destroyedBy",{name:fi(r.name)}));break}case"capture":n&&this.bannerLive(()=>$("banner.controlPoint"),()=>$(t.kind===n.team?"banner.captured":"banner.lost"),t.kind===n.team?"":"red");break;case"neutral":n&&this.bannerLive(()=>$("banner.controlPoint"),()=>$("banner.neutralised"),"amber");break;case"pickup":n&&t.a===n.id&&this.bannerLive(()=>$("banner.pickup"),()=>$(t.kind==="repair"?"banner.hullRepaired":t.kind==="overdrive"?"banner.overdrive":"banner.nitroCharged"),t.kind==="overdrive"?"amber":"");break;case"overheat":n&&t.a===n.id&&this.bannerLive(()=>Oi("volt"),()=>$("banner.overheated"),"red");break;case"countdown":this.countdown(t.value);break}}feed(t,e,n){const s=this.player,r=l=>s&&l===s?"self":l.team==="none"?"ffa":l.team,a=n==="shockwave"?gr("shockwave"):Ge[n]?Oi(n):"",o=document.createElement("div");for(o.className=`kf${s&&(t===s||e===s)?" me":""}`,o.innerHTML=`<span class="${r(t)}">${_t(fi(t.name))}</span><span class="w">${_t(a)}</span><span class="${r(e)}">${_t(fi(e.name))}</span>`,this.el.killfeed.prepend(o);this.el.killfeed.children.length>5;)this.el.killfeed.lastElementChild?.remove();window.setTimeout(()=>o.remove(),6e3)}banner(t,e,n=""){this.bannerLive(()=>t,()=>e,n)}bannerLive(t,e,n=""){this.bannerText={kicker:t,title:e},this.el.bannerKicker.textContent=t(),this.el.bannerTitle.textContent=e(),this.el.banner.className=`banner show ${n}`,this.bannerT=2.2}countdown(t){const e=this.el.countdown;e.textContent=t>0?zt(t):$("hud.fight"),e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop")}number(t,e,n,s,r){const a=this.dnums[this.dnIdx];this.dnIdx=(this.dnIdx+1)%this.dnums.length,a.x=t,a.y=e,a.z=n,a.t=.9,a.drift=(Math.random()-.5)*30,a.el.textContent=zt(Math.round(s)),a.el.className=`dnum ${r}`}arc(t,e){const n=this.arcs[this.arcIdx];this.arcIdx=(this.arcIdx+1)%this.arcs.length,n.t=1.2,n.fromX=t,n.fromZ=e}update(t,e,n,s,r,a){const o=this.world,l=this.player;if(!o||!l)return;const h=Math.max(0,l.health/l.maxHealth);this.hpGhost=h>this.hpGhost?h:this.hpGhost+(h-this.hpGhost)*Math.min(1,t*2.5),this.el.hpFill.style.width=`${h*100}%`,this.el.hpFill.className=h<.3?"low":h<.6?"mid":"",this.el.hpGhost.style.width=`${this.hpGhost*100}%`,this.el.hpNum.textContent=zt(Math.ceil(l.health)),this.el.boostFill.style.width=`${l.boost*100}%`,this.el.armorNum.textContent=$("hud.armor",{value:l.armor});const c=[],u=(T,C)=>c.push(`<span class="chip ${T}">${_t(C)}</span>`);l.overdrive>0&&u("amber",$("chips.overdrive",{seconds:Math.ceil(l.overdrive)})),l.nitro>0&&u("cyan",$("chips.nitro",{seconds:Math.ceil(l.nitro)})),l.shieldTimer>0&&u("cyan",$("chips.aegis",{seconds:Math.ceil(l.shieldTimer)})),l.spawnProtect>0&&u("green",$("chips.spawnShield")),l.jolt>0&&u("red",$("chips.jolted")),l.stun>0&&u("red",$("chips.turretJammed")),o.time-l.lastDamageTime>6&&l.health<l.maxHealth&&l.alive&&u("green",$("chips.selfRepair"));const d=c.join("");d!==this.lastChips&&(this.el.chips.innerHTML=d,this.lastChips=d);const f=l.weapon;let m="";if(f.magazine>0&&(m=`m${l.ammo}/${f.magazine}`),m!==this.lastAmmoKey){this.lastAmmoKey=m;let T="";if(f.magazine>0)for(let C=0;C<f.magazine;C++)T+=`<i class="${C<l.ammo?"":"spent"}"></i>`;this.el.ammo.innerHTML=T}let v=1,g="weaponState.ready",p=!1;l.reloadTimer>0?(v=l.reloadProgress,g="weaponState.reloading"):f.heatPerShot>0?(v=l.heat,p=!0,g=l.overheated>0?"weaponState.overheated":l.venting?"weaponState.venting":l.heat>.75?"weaponState.heatCritical":"weaponState.heat"):l.charging>=0?(v=1-l.charging/f.charge,g="weaponState.charging"):l.cooldown>0&&f.cooldown>.4&&(v=1-l.cooldown/(f.cooldown*l.mods.reload),g="weaponState.cycling"),this.el.wBar.style.width=`${Math.max(0,Math.min(1,v))*100}%`,this.el.wBar.className=p?"hot":"",this.el.wState.textContent=$(g);const y=l.abilityCharge;this.el.abFill.style.strokeDashoffset=String(125.66*(1-y));const x=y>=1;this.el.abPanel.classList.toggle("ready",x),this.el.abState.textContent=l.abilityTimer>0?$("abilityState.active"):x?$("abilityState.ready"):fd(Math.floor(y*100)/100),this.el.timer.textContent=Ed(o.timeLeft),this.el.timer.classList.toggle("low",o.timeLeft<30);const _=o.config.scoreLimit;if(Oe[o.mode].teams)this.el.sBlueVal.textContent=zt(o.score.blue),this.el.sMagVal.textContent=zt(o.score.magenta),this.el.sBlueBar.style.width=`${Math.min(1,o.score.blue/_)*100}%`,this.el.sMagBar.style.width=`${Math.min(1,o.score.magenta/_)*100}%`;else{let T=0;for(const C of o.tanks)C!==l&&(T=Math.max(T,C.stats.kills));this.el.sBlueVal.textContent=zt(l.stats.kills),this.el.sMagVal.textContent=zt(T),this.el.sBlueBar.style.width=`${Math.min(1,l.stats.kills/_)*100}%`,this.el.sMagBar.style.width=`${Math.min(1,T/_)*100}%`}if(o.mode==="cp"){const T=o.cp,C=this.el.cpFill,I=Math.abs(T.progress)*50;C.style.width=`${I}%`,C.style.left=T.progress>=0?"50%":`${50-I}%`,C.style.background=T.progress>=0?"var(--blue)":"var(--magenta)",this.el.cpLabel.textContent=$(T.contested?"controlPoint.contested":T.owner==="none"?T.blueIn||T.magentaIn?"controlPoint.capturing":"controlPoint.neutral":T.owner==="blue"?"controlPoint.ridersHold":"controlPoint.outlawsHold")}this.el.respawn.classList.toggle("hidden",l.alive||o.status!=="playing"),l.alive||(this.el.respawnTime.textContent=zt(Math.max(1,Math.ceil(l.respawnTimer)))),this.hitT=Math.max(0,this.hitT-t),this.el.hitmarker.style.opacity=String(Math.min(1,this.hitT*6)),this.bannerT>0&&(this.bannerT-=t,this.bannerT<=0&&this.el.banner.classList.remove("show")),this.damageFlash=Math.max(0,this.damageFlash-t*1.4);const R=l.alive&&h<.3?.25+.15*Math.sin(o.time*6):0;this.el.fxDamage.style.opacity=String(Math.min(1,this.damageFlash+R)),a&&l.alive?(this.el.reticle.style.display="",this.el.reticle.style.transform=`translate(${a.x}px, ${a.y}px)`,this.el.reticle.classList.toggle("blocked",a.blocked),this.el.reticle.classList.toggle("cooling",!a.ready)):this.el.reticle.style.display="none";for(const T of this.arcs){if(T.t<=0){T.el.style.opacity!=="0"&&(T.el.style.opacity="0");continue}T.t-=t;const C=Math.atan2(T.fromX-l.x,T.fromZ-l.z)-n;T.el.style.transform=`rotate(${-C}rad)`,T.el.style.opacity=String(Math.min(1,T.t*1.5))}this.updateSpotting(t),this.updatePlates(e,s,r),this.updateNumbers(t,e,s,r),this.drawMinimap(n)}updateSpotting(t){const e=this.world,n=this.player;if(this.spottedTimer-=t,!(this.spottedTimer>0)){this.spottedTimer=.2;for(const s of e.tanks){if(s===n||!s.alive){this.spotted[s.id]=!1;continue}if(!n.isEnemyOf(s)){this.spotted[s.id]=!0;continue}const r=Math.hypot(s.x-n.x,s.z-n.z),a=r<110&&e.collision.segmentClear(n.x,n.y+n.pivotHeight,n.z,s.x,s.y+1.2,s.z);this.spotted[s.id]=a||r<18||e.time-this.lastFired[s.id]<1.5&&r<70}}}updatePlates(t,e,n){const s=this.world,r=this.player;for(const a of s.tanks){const o=this.plates[a.id];let l=a!==r&&a.alive&&this.spotted[a.id];const h=r.isEnemyOf(a);let c=0,u=0,d=!1;if(l){di.set(a.x,a.y+a.hull.turretHeight+2.1,a.z).project(t);const f=di.z>1;c=(di.x*.5+.5)*e,u=(-di.y*.5+.5)*n;const m=Math.hypot(a.x-t.position.x,a.z-t.position.z);if(f||c<0||c>e||u<0||u>n)if(!h)l=!1;else{d=!0,f&&(c=e-c,u=n-u);const v=e/2,g=n/2,p=c-v,y=u-g,x=Math.min((v-40)/Math.max(1,Math.abs(p)),(g-50)/Math.max(1,Math.abs(y)));c=v+p*x,u=g+y*x}else m>140&&(l=!1)}l!==o.visible&&(o.el.style.display=l?"":"none",o.visible=l),l&&(o.el.style.transform=`translate(${c.toFixed(1)}px, ${u.toFixed(1)}px) translate(-50%, -100%)`,o.el.classList.toggle("offscreen",d),o.hp.style.width=`${a.health/a.maxHealth*100}%`)}}updateNumbers(t,e,n,s){for(const r of this.dnums){if(r.t<=0)continue;if(r.t-=t,di.set(r.x,r.y+(.9-r.t)*1.6,r.z).project(e),r.t<=0||di.z>1){r.el.style.opacity="0";continue}const a=(di.x*.5+.5)*n+r.drift*(.9-r.t),o=(-di.y*.5+.5)*s;r.el.style.transform=`translate(${a.toFixed(1)}px, ${o.toFixed(1)}px) translate(-50%, -50%)`,r.el.style.opacity=String(Math.min(1,r.t*3))}}buildMinimap(){const e=this.world.arena,n=200,s=document.createElement("canvas");s.width=n,s.height=n;const r=s.getContext("2d"),a=n/(e.half*2+8),o=c=>(c+e.half+4)*a,l=c=>(c+e.half+4)*a;r.fillStyle="rgba(21, 6, 7, 0.92)",r.fillRect(0,0,n,n),r.strokeStyle="rgba(171, 11, 26, 0.22)";for(let c=-e.half;c<=e.half;c+=10)r.beginPath(),r.moveTo(o(c),l(-e.half)),r.lineTo(o(c),l(e.half)),r.stroke(),r.beginPath(),r.moveTo(o(-e.half),l(c)),r.lineTo(o(e.half),l(c)),r.stroke();const h=[...e.boxes].sort((c,u)=>c.maxY-u.maxY);for(const c of h)if(!c.hidden){if(c.mat==="barrier")r.fillStyle="rgba(241, 237, 231, 0.55)";else if(c.mat==="boundary")r.fillStyle="rgba(175, 125, 126, 0.5)";else{const u=Math.min(1,c.maxY/8);r.fillStyle=`rgba(${Math.round(150+u*61)},${Math.round(100+u*85)},${Math.round(102+u*81)},${.35+u*.4})`}r.fillRect(o(c.minX),l(c.minZ),Math.max(1,(c.maxX-c.minX)*a),Math.max(1,(c.maxZ-c.minZ)*a))}for(const c of e.ramps)r.fillStyle=c.bridge?"rgba(241, 237, 231, 0.3)":"rgba(175, 125, 126, 0.4)",r.fillRect(o(c.minX),l(c.minZ),(c.maxX-c.minX)*a,(c.maxZ-c.minZ)*a);this.mapBase=s,this.mapScale=a,this.mapHalf=e.half+4}drawMinimap(t){const e=this.world,n=this.player,s=this.mapCtx,r=200;s.clearRect(0,0,r,r),this.mapBase&&s.drawImage(this.mapBase,0,0);const a=this.mapScale,o=h=>r-(h+this.mapHalf)*a,l=h=>r-(h+this.mapHalf)*a;if(e.mode==="cp"){const h=e.arena.controlPoint;s.beginPath(),s.arc(o(h.x),l(h.z),h.r*a,0,Math.PI*2),s.fillStyle=e.cp.owner==="blue"?"rgba(211, 185, 183, 0.4)":e.cp.owner==="magenta"?"rgba(227, 0, 22, 0.4)":"rgba(233, 107, 116, 0.18)",s.fill(),s.strokeStyle=e.cp.contested?"#E30016":"#E96B74",s.stroke()}for(let h=0;h<e.pickups.length;h++){const c=e.pickups[h];c.active&&(s.fillStyle=c.def.kind==="repair"?"#EEB9B9":c.def.kind==="overdrive"?"#E96B74":"#F1EDE7",s.fillRect(o(c.def.x)-2.5,l(c.def.z)-2.5,5,5))}for(const h of e.tanks){if(!h.alive||h===n)continue;const c=n.isEnemyOf(h);c&&!this.spotted[h.id]||(s.fillStyle=c?"#E30016":"#D3B9B7",s.beginPath(),s.arc(o(h.x),l(h.z),3.2,0,Math.PI*2),s.fill())}if(n.alive){const h=o(n.x),c=l(n.z);s.fillStyle="rgba(241, 237, 231, 0.12)",s.beginPath(),s.moveTo(h,c);const u=Math.atan2(-Math.cos(t),-Math.sin(t));s.arc(h,c,34,u-.55,u+.55),s.closePath(),s.fill(),s.save(),s.translate(h,c),s.rotate(-n.heading),s.fillStyle="#F1EDE7",s.beginPath(),s.moveTo(0,-6),s.lineTo(4.5,5),s.lineTo(-4.5,5),s.closePath(),s.fill(),s.restore()}}showScoreboard(t){const e=this.world;this.el.scoreboard.classList.toggle("hidden",!t),t&&e&&(this.el.scoreboard.innerHTML=Rl(e))}}function Rl(i){const t=i.player,e=a=>`<tr class="${a===t?"me":""}${a.alive?"":" dead"}"><td>${_t(fi(a.name))}${a.isBot?`<span class="bot">${_t($("hud.botTag"))}</span>`:""}</td><td>${zt(a.stats.kills)}</td><td>${zt(a.stats.deaths)}</td><td>${zt(a.stats.assists)}</td><td>${zt(Math.round(a.stats.damage))}</td><td>${zt(a.stats.score)}</td></tr>`,n=(a,o)=>`<th${o?` title="${_t($(o))}"`:""}>${_t($(a))}</th>`,s=`<tr>${n("scoreboard.tank")}${n("scoreboard.kills","scoreboard.killsFull")}${n("scoreboard.deaths","scoreboard.deathsFull")}${n("scoreboard.assists","scoreboard.assistsFull")}${n("scoreboard.damage")}${n("scoreboard.score")}</tr>`,r=i.ranking();if(Oe[i.mode].teams){const a=r.filter(l=>l.team==="blue"),o=r.filter(l=>l.team==="magenta");return`<div class="sb-cols"><div><div class="sb-title blue">${_t($("scoreboard.teamTitle",{team:$("teams.riders"),score:i.score.blue}))}</div><table class="sb">${s}${a.map(e).join("")}</table></div><div><div class="sb-title magenta">${_t($("scoreboard.teamTitle",{team:$("teams.outlaws"),score:i.score.magenta}))}</div><table class="sb">${s}${o.map(e).join("")}</table></div></div>`}return`<div class="sb-cols one"><div><div class="sb-title">${_t($("scoreboard.ffaTitle",{limit:i.config.scoreLimit}))}</div><table class="sb">${s}${r.map(e).join("")}</table></div></div>`}const Pl=30;function Pd(){return{version:1,callsign:"PILOT",level:1,xp:0,credits:300,owned:{hulls:["hornet","vanguard"],weapons:["plasma"],paints:["graphite"]},loadout:{hull:"vanguard",weapon:"plasma",paint:"graphite",upgrades:{damage:0,armor:0,speed:0,reload:0}},stats:{matches:0,wins:0,kills:0,deaths:0,assists:0,damage:0,bestStreak:0,playTime:0},tutorialDone:!1,match:{mode:"tdm",arena:"docks",difficulty:"veteran",scoreLimit:25,timeLimit:480}}}function ua(i){return 400+i*200}function Gy(i){const t=i.result==="win"?300:i.result==="draw"?150:90,e=Math.round(i.score+i.damage/10+t),n=Math.round(i.kills*20+i.assists*8+i.damage/25+(i.result==="win"?150:60));return{xp:e,credits:n}}function Wy(i,t){const{xp:e,credits:n}=Gy(t),s=i.level;for(i.credits+=n,i.xp+=e;i.level<Pl&&i.xp>=ua(i.level);)i.xp-=ua(i.level),i.level++;i.level>=Pl&&(i.xp=Math.min(i.xp,ua(i.level)));const r=i.stats;r.matches++,t.result==="win"&&r.wins++,r.kills+=t.kills,r.deaths+=t.deaths,r.assists+=t.assists,r.damage+=Math.round(t.damage),r.bestStreak=Math.max(r.bestStreak,t.bestStreak),r.playTime+=t.duration;const a=[],o=[];for(const l of Object.values(Qe))l.unlockLevel>s&&l.unlockLevel<=i.level&&(a.push(l.name),o.push({kind:"hull",id:l.id}));for(const l of Object.values(Ge))l.unlockLevel>s&&l.unlockLevel<=i.level&&(a.push(l.name),o.push({kind:"weapon",id:l.id}));for(const l of dn)l.unlockLevel>s&&l.unlockLevel<=i.level&&(a.push(l.name),o.push({kind:"paint",id:l.id}));return{xp:e,credits:n,levelsGained:i.level-s,newLevel:i.level,unlocked:a,unlockedItems:o}}function sc(i){if(i.kind==="hull")return{name:Qe[i.id].name,level:Qe[i.id].unlockLevel,cost:Qe[i.id].cost};if(i.kind==="weapon")return{name:Ge[i.id].name,level:Ge[i.id].unlockLevel,cost:Ge[i.id].cost};const t=dn.find(e=>e.id===i.id);return{name:t.name,level:t.unlockLevel,cost:t.cost}}function Ld(i,t){return t.kind==="hull"?i.owned.hulls.includes(t.id):t.kind==="weapon"?i.owned.weapons.includes(t.id):i.owned.paints.includes(t.id)}function Dd(i,t){if(Ld(i,t))return"owned";const e=sc(t);return i.level<e.level?"level":i.credits<e.cost?"credits":"ok"}function Xy(i,t){const e=Dd(i,t);return e!=="ok"?e:(i.credits-=sc(t).cost,t.kind==="hull"?i.owned.hulls.push(t.id):t.kind==="weapon"?i.owned.weapons.push(t.id):i.owned.paints.push(t.id),"ok")}function Id(i){return i>=Wn?1/0:Lx[i]}function $y(i,t){const e=i.loadout.upgrades[t],n=Id(e);return i.credits<n?!1:(i.credits-=n,i.loadout.upgrades[t]=e+1,!0)}const qy=["menu","modes","garage","settings","controls","pause","end"];class Yy{constructor(t,e,n){M(this,"current","none");M(this,"returnTo","menu");M(this,"tab","hulls");M(this,"selected",null);M(this,"profile");M(this,"settings");M(this,"cb");M(this,"pauseInfo",null);M(this,"lastEnd",null);this.profile=t,this.settings=e,this.cb=n,this.wire(),this.bindSettings(),Os(()=>this.relabel())}relabel(){this.refreshProfile(),this.syncSettings(),this.pauseInfo&&this.setPauseInfo(this.pauseInfo.mode,this.pauseInfo.arena,this.pauseInfo.difficulty),this.current==="menu"&&this.renderMenu(),this.current==="modes"&&this.renderModes(),this.current==="garage"&&this.renderGarage(),this.lastEnd&&this.current==="end"&&this.renderEnd(this.lastEnd.w,this.lastEnd.summary,this.lastEnd.rewards)}setProfile(t){this.profile=t,this.refreshProfile()}wire(){const t=(e,n,s="click")=>{tt(e).addEventListener("click",()=>{this.cb.sound(s),n()})};t("btnPlay",()=>this.cb.deploy(),"confirm"),t("btnModes",()=>this.show("modes")),t("btnGarage",()=>this.show("garage")),t("btnSettings",()=>this.show("settings","menu")),t("btnControls",()=>this.show("controls","menu")),t("btnDeploy",()=>this.cb.deploy(),"confirm"),t("btnGarageDeploy",()=>this.cb.deploy(),"confirm"),t("btnResume",()=>this.cb.resume(),"confirm"),t("btnRestart",()=>this.cb.restart()),t("btnPauseSettings",()=>this.show("settings","pause")),t("btnPauseControls",()=>this.show("controls","pause")),t("btnQuit",()=>this.cb.quit(),"back"),t("btnEndAgain",()=>this.cb.deploy(),"confirm"),t("btnEndGarage",()=>this.show("garage")),t("btnEndMenu",()=>this.show("menu"),"back"),t("btnReset",()=>{window.confirm($("settings.resetConfirm"))&&this.cb.resetProgress()}),document.querySelectorAll("[data-back]").forEach(e=>e.addEventListener("click",()=>{this.cb.sound("back"),this.back()})),document.querySelectorAll(".btn, .card, .tabs button").forEach(e=>e.addEventListener("mouseenter",()=>this.cb.sound("hover"))),tt("garageTabs").addEventListener("click",e=>{const n=e.target.closest("[data-tab]");n&&(this.cb.sound("click"),this.tab=n.dataset.tab,this.selected=null,this.renderGarage())})}back(){switch(this.current){case"settings":case"controls":this.show(this.returnTo);break;case"modes":case"garage":this.cb.preview(this.profile.loadout),this.show("menu");break;case"pause":this.cb.resume();break}}show(t,e){e&&(this.returnTo=e),this.current=t;for(const s of qy)tt(s).classList.toggle("hidden",s!==t);t==="menu"&&this.renderMenu(),t==="modes"&&this.renderModes(),t==="garage"&&(this.selected=null,this.renderGarage()),t==="settings"&&this.syncSettings(),this.cb.screenChanged(t),(t!=="none"?tt(t).querySelector("button, a, input"):null)?.focus({preventScroll:!0})}refreshProfile(){const t=this.profile;tt("pfCall").textContent=fi(t.callsign),tt("pfLevel").textContent=zt(t.level);const e=ua(t.level);tt("pfXp").style.width=`${Math.min(1,t.xp/e)*100}%`,tt("pfXpText").textContent=$("profile.xp",{xp:t.xp,need:e}),tt("pfCredits").textContent=zt(t.credits),tt("gCredits").textContent=zt(t.credits);const n=t.match;tt("playSub").textContent=Eo(n.mode,n.arena,n.difficulty)}renderMenu(){this.refreshProfile();const t=this.profile,e=t.stats,n=e.deaths?zt(e.kills/e.deaths,2):zt(e.kills),s=t.loadout,r=dn.find(a=>a.id===s.paint);tt("careerPanel").innerHTML=`
      <h4>${_t($("career.title"))}</h4>
      <dl>
        <dt>${_t($("career.matches"))}</dt><dd>${zt(e.matches)}</dd>
        <dt>${_t($("career.wins"))}</dt><dd>${zt(e.wins)}</dd>
        <dt>${_t($("career.killsDeaths"))}</dt><dd>${zt(e.kills)} / ${zt(e.deaths)} (${n})</dd>
        <dt>${_t($("career.bestStreak"))}</dt><dd>${zt(e.bestStreak)}</dd>
        <dt>${_t($("career.damageDealt"))}</dt><dd>${zt(e.damage)}</dd>
        <dt>${_t($("career.timeInCombat"))}</dt><dd>${Ed(e.playTime)}</dd>
      </dl>
      <div class="build"><b>${_t($("career.currentBuild"))}</b><br>${_t(Jr(s.hull))} · ${_t(Oi(s.weapon))}<br><span class="muted">${_t(r?wo(r.id):"")} · ${_t($("career.upgrades",{damage:s.upgrades.damage,armor:s.upgrades.armor,speed:s.upgrades.speed,reload:s.upgrades.reload}))}</span></div>`}renderModes(){const t=this.profile.match,e=Object.keys(Oe).map(a=>{const o=Oe[a];return`<button type="button" class="card${t.mode===a?" active":""}" data-mode="${a}"><h5>${_t(Fa(a))}</h5><p>${_t(ey(a))}</p><span class="tag">${_t(o.teams?$("setup.teamTag"):$("setup.ffaTag"))}</span></button>`}).join("");tt("modeCards").innerHTML=e,tt("arenaCards").innerHTML=Q_.map(a=>`<button type="button" class="card${t.arena===a?" active":""}" data-arena="${a}"><h5>${_t(nc(a))}</h5><p>${_t(ny(a))}</p></button>`).join("");const n=(a,o,l,h)=>{tt(a).innerHTML=o.map(([c,u])=>`<button type="button" data-${h}="${c}" class="${c===l?"active":""}">${_t(u)}</button>`).join("")};n("segDifficulty",Object.keys(Kl).map(a=>[a,wd(a)]),t.difficulty,"diff");const s=Oe[t.mode];n("segScore",s.scoreLimits.map(a=>[String(a),zt(a)]),String(t.scoreLimit),"score"),n("segTime",s.timeLimits.map(a=>[String(a),$("setup.minutes",{count:a/60})]),String(t.timeLimit),"time");const r=(a,o,l)=>{tt(a).onclick=h=>{const c=h.target.closest(`[data-${o}]`);c&&(this.cb.sound("click"),l(c.dataset[o]),this.cb.profileChanged(),this.renderModes(),this.refreshProfile())}};r("modeCards","mode",a=>{t.mode=a,Oe[t.mode].scoreLimits.includes(t.scoreLimit)||(t.scoreLimit=Oe[t.mode].defaultScore)}),r("arenaCards","arena",a=>{t.arena=a}),r("segDifficulty","diff",a=>{t.difficulty=a}),r("segScore","score",a=>{t.scoreLimit=Number(a)}),r("segTime","time",a=>{t.timeLimit=Number(a)})}previewLoadout(){const t={...this.profile.loadout,upgrades:{...this.profile.loadout.upgrades}},e=this.selected;return e?.kind==="hull"&&(t.hull=e.id),e?.kind==="weapon"&&(t.weapon=e.id),e?.kind==="paint"&&(t.paint=e.id),t}renderGarage(){const t=this.profile;this.refreshProfile(),document.querySelectorAll("#garageTabs [data-tab]").forEach(a=>a.classList.toggle("active",a.dataset.tab===this.tab));const e=tt("garageList"),n=this.tab==="hulls"?Object.keys(Qe).map(a=>({kind:"hull",id:a})):this.tab==="weapons"?Object.keys(Ge).map(a=>({kind:"weapon",id:a})):this.tab==="paint"?dn.map(a=>({kind:"paint",id:a.id})):[];if(this.tab==="upgrades"){e.innerHTML=Px.map(a=>{const o=t.loadout.upgrades[a.id],l=Id(o),h=o>=Wn,c=Array.from({length:Wn},(u,d)=>`<i class="${d<o?"on":""}"></i>`).join("");return`<div class="item"><h5>${_t(ly(a.id))}</h5><span class="state">${_t($("garage.upgradeLevel",{level:o,max:Wn}))}</span><p>${_t($("garage.upgradeDesc",{effect:cy(a.id)}))}</p><div class="upg-pips">${c}</div><div class="act">${h?`<span class="state">${_t($("garage.maxed"))}</span>`:`<button type="button" class="btn${t.credits>=l?" primary":""}" data-upgrade="${a.id}" ${t.credits>=l?"":"disabled"}>${_t($("garage.upgradeButton",{cost:zt(l)}))}</button>`}</div></div>`}).join(""),e.onclick=a=>{const o=a.target.closest("[data-upgrade]");o&&($y(t,o.dataset.upgrade)?(this.cb.sound("confirm"),this.cb.profileChanged()):this.cb.sound("deny"),this.renderGarage())},this.renderStats(this.previewLoadout()),this.cb.preview(this.previewLoadout());return}const s=a=>a.kind==="hull"?t.loadout.hull===a.id:a.kind==="weapon"?t.loadout.weapon===a.id:t.loadout.paint===a.id;e.innerHTML=n.map((a,o)=>{const l=sc(a),h=Ld(t,a),c=Dd(t,a),u=this.selected?this.selected.kind===a.kind&&this.selected.id===a.id:s(a);let d="";s(a)?d=`<span class="state">${_t($("garage.equipped"))}</span>`:h?d=`<span class="state">${_t($("garage.owned"))}</span>`:c==="level"?d=`<span class="state lock">${_t($("garage.locked",{level:l.level}))}</span>`:d=`<span class="state">◆ ${zt(l.cost)}</span>`;let f="",m="",v="";if(a.kind==="hull"){const p=Qe[a.id];v=_t(Jr(a.id)),f=`${sy(a.id)} ${$("garage.abilityLine",{ability:gr(p.ability)})}`,m=iy(a.id)}if(a.kind==="weapon"&&(v=_t(Oi(a.id)),f=ay(a.id),m=ry(a.id)),a.kind==="paint"){const p=dn.find(y=>y.id===a.id);v=`<span class="swatch" style="background:linear-gradient(135deg,#${p.body.toString(16).padStart(6,"0")} 55%,#${p.accent.toString(16).padStart(6,"0")} 55%)"></span>${_t(wo(p.id))}`,f=$("garage.paintDesc")}let g="";return u&&!s(a)&&(h?g=`<div class="act"><button type="button" class="btn primary" data-equip="${o}">${_t($("garage.equip"))}</button></div>`:c==="ok"?g=`<div class="act"><button type="button" class="btn primary" data-buy="${o}">${_t($("garage.buy",{cost:zt(l.cost)}))}</button></div>`:c==="credits"?g=`<div class="act"><button type="button" class="btn" disabled>${_t($("garage.needMore",{amount:zt(l.cost-t.credits)}))}</button></div>`:g=`<div class="act"><button type="button" class="btn" disabled>${_t($("garage.reachLevel",{level:l.level}))}</button></div>`),`<div class="item${u?" selected":""}${!h&&c==="level"?" locked":""}" data-idx="${o}"><div><h5>${v}</h5>${m?`<span class="role">${_t(m)}</span>`:""}</div>${d}<p>${_t(f)}</p>${g}</div>`}).join(""),e.onclick=a=>{const o=a.target,l=o.closest("[data-equip]"),h=o.closest("[data-buy]");if(l||h){const u=n[Number((l??h).dataset.equip??(l??h).dataset.buy)];if(h&&Xy(t,u)!=="ok"){this.cb.sound("deny");return}u.kind==="hull"&&(t.loadout.hull=u.id),u.kind==="weapon"&&(t.loadout.weapon=u.id),u.kind==="paint"&&(t.loadout.paint=u.id),this.cb.sound("confirm"),this.selected=null,this.cb.profileChanged(),this.renderGarage();return}const c=o.closest("[data-idx]");c&&(this.cb.sound("click"),this.selected=n[Number(c.dataset.idx)],this.renderGarage())};const r=this.previewLoadout();this.renderStats(r),this.cb.preview(r)}renderStats(t){const e=Qe[t.hull],n=Ge[t.weapon],s=t.upgrades,r=1+.06*s.damage,a=1-.06*s.reload,o=e.health,l=e.armor+7*s.armor,h=e.maxSpeed*(1+.04*s.speed),c=(n.damage+n.splashDamage)*r,u=1/(n.cooldown*a+n.charge),d=n.magazine>0?n.magazine*c/(n.magazine*n.cooldown*a+n.reloadTime*a):n.heatPerShot>0?c*Math.min(u,n.coolRate/n.heatPerShot+2):c*u,f=n.speed*n.lifetime,m=(g,p,y,x)=>`<div class="stat"><span>${_t(g)}</span><i><b style="width:${Math.min(1,p/y)*100}%"></b></i><em>${_t(x)}</em></div>`,v=od[e.ability];tt("garageStats").innerHTML=`
      <h4>${_t(Jr(t.hull))} · ${_t(Oi(t.weapon))}</h4>
      ${m($("stats.hull"),o,370,zt(o))}
      ${m($("stats.armor"),l,80,zt(l))}
      ${m($("stats.topSpeed"),h,20,$("units.kmh",{value:zt(h*3.6)}))}
      ${m($("stats.turning"),e.turnRate,2.4,$("units.degPerSec",{value:zt(e.turnRate*180/Math.PI)}))}
      ${m($("stats.damagePerShot"),c,90,zt(c))}
      ${m($("stats.fireRate"),u,12,$("units.perSec",{value:zt(u,1)}))}
      ${m($("stats.sustained"),d,80,$("units.dps",{value:zt(d)}))}
      ${m($("stats.range"),f,280,$("units.meters",{value:zt(f)}))}
      ${m($("stats.turret"),n.turretSpeed,3,$("units.degPerSec",{value:zt(n.turretSpeed*180/Math.PI)}))}
      <div class="ability"><b>${_t(gr(v.id))}</b> — ${_t(oy(v.id))} ${_t($("stats.abilityRecharge",{seconds:v.chargeTime}))}</div>`}bindSettings(){const t=this.settings,e=(r,a,o,l)=>{const h=tt(r);h.addEventListener("input",()=>{t[o]=Number(h.value),tt(a).textContent=l(Number(h.value)),this.cb.settingsChanged(t)})},n=r=>fd(Math.round(r*100)/100);e("sMaster","oMaster","masterVolume",n),e("sSfx","oSfx","sfxVolume",n),e("sMusic","oMusic","musicVolume",n),e("sSens","oSens","sensitivity",r=>zt(r,2)),e("sFov","oFov","fov",r=>$("units.degrees",{value:r})),e("sSmooth","oSmooth","smoothing",n),e("sDist","oDist","cameraDistance",r=>$("units.meters",{value:zt(r,r%1?1:0)}));const s=(r,a)=>{const o=tt(r);o.addEventListener("change",()=>{t[a]=o.checked,this.cb.settingsChanged(t)})};s("sMute","muted"),s("sInvert","invertY"),s("sShake","shake"),s("sFps","showFps"),tt("segQuality").addEventListener("click",r=>{const a=r.target.closest("[data-quality]");a&&(this.cb.sound("click"),t.quality=a.dataset.quality,this.syncSettings(),this.cb.settingsChanged(t))})}syncSettings(){const t=this.settings,e=(n,s)=>{const r=tt(n);typeof s=="boolean"?r.checked=s:r.value=String(s),r.dispatchEvent(new Event(typeof s=="boolean"?"sync":"input"))};e("sMaster",t.masterVolume),e("sSfx",t.sfxVolume),e("sMusic",t.musicVolume),e("sSens",t.sensitivity),e("sFov",t.fov),e("sSmooth",t.smoothing),e("sDist",t.cameraDistance),e("sMute",t.muted),e("sInvert",t.invertY),e("sShake",t.shake),e("sFps",t.showFps),document.querySelectorAll("#segQuality [data-quality]").forEach(n=>n.classList.toggle("active",n.dataset.quality===t.quality)),tt("qualityNote").textContent=$(t.quality==="low"?"settings.qualityNote.low":t.quality==="medium"?"settings.qualityNote.medium":"settings.qualityNote.high")}setPauseInfo(t,e,n){this.pauseInfo={mode:t,arena:e,difficulty:n},tt("pauseInfo").textContent=Eo(t,e,n)}showEnd(t,e,n){this.lastEnd={w:t,summary:e,rewards:n},this.renderEnd(t,e,n),this.refreshProfile(),this.show("end")}renderEnd(t,e,n){const s=tt("endTitle");if(s.textContent=$(e.result==="win"?"results.victory":e.result==="loss"?"results.defeat":"results.draw"),s.className=`result ${e.result}`,tt("endKicker").textContent=Eo(t.mode,t.arena.id,t.config.difficulty),Oe[t.mode].teams)tt("endScore").innerHTML=`<span class="blue">${_t($("results.ridersScore",{score:t.score.blue}))}</span> — <span class="magenta">${_t($("results.outlawsScore",{score:t.score.magenta}))}</span>`;else{const l=t.ranking().findIndex(h=>h===t.player)+1;tt("endScore").textContent=$("results.placed",{rank:l,total:t.tanks.length})}tt("endBoard").innerHTML=Rl(t);const a=n.levelsGained>0?`<div class="lvup">${_t($("results.levelUp",{level:n.newLevel}))}</div>`:"",o=n.unlockedItems.length?`<h4 style="margin-top:12px">${_t($("results.nowAvailable"))}</h4><ul>${n.unlockedItems.map(l=>`<li>${_t(l.kind==="hull"?Jr(l.id):l.kind==="weapon"?Oi(l.id):wo(l.id))}</li>`).join("")}</ul>`:"";tt("endRewards").innerHTML=`
      <h4>${_t($("results.rewards"))}</h4>
      <div class="rw"><span>${_t($("results.kda"))}</span><span>${zt(e.kills)} / ${zt(e.deaths)} / ${zt(e.assists)}</span></div>
      <div class="rw"><span>${_t($("results.damageDealt"))}</span><span>${zt(Math.round(e.damage))}</span></div>
      <div class="rw"><span>${_t($("results.bestStreak"))}</span><span>${zt(e.bestStreak)}</span></div>
      <div class="rw"><span>${_t($("results.experience"))}</span><strong>${_t($("results.xpGain",{xp:n.xp}))}</strong></div>
      <div class="rw"><span>${_t($("results.credits"))}</span><strong>${_t($("results.creditsGain",{credits:zt(n.credits)}))}</strong></div>
      ${a}${o}`}}const ea=[{text:()=>$("tutorial.steps.0"),done:(i,t)=>t.travelled>18},{text:()=>$("tutorial.steps.1"),done:(i,t)=>t.aimed>1.2},{text:()=>$("tutorial.steps.2"),done:(i,t)=>t.shots>=3},{text:()=>$("tutorial.steps.3"),done:(i,t)=>t.boostTime>.8},{text:i=>$("tutorial.steps.4",{ability:_t(gr(i.hull.ability))}),done:(i,t)=>t.ability||i.abilityCharge<.05},{text:()=>$("tutorial.steps.5"),done:(i,t)=>t.timer>7||t.kills>0}];class jy{constructor(){M(this,"active",!1);M(this,"step",0);M(this,"hold",0);M(this,"lastX",0);M(this,"lastZ",0);M(this,"lastYaw",0);M(this,"s",{travelled:0,aimed:0,shots:0,boostTime:0,ability:!1,timer:0,kills:0});M(this,"el",tt("tutorial"));M(this,"text",tt("tutText"));M(this,"stepEl",tt("tutStep"));M(this,"onFinish",null);M(this,"tank",null);tt("tutSkip").addEventListener("click",()=>this.finish()),Os(()=>{if(this.active&&this.tank){const t=this.text.classList.contains("done");this.render(this.tank),this.text.classList.toggle("done",t)}})}start(t){this.active=!0,this.step=0,this.hold=0,Object.assign(this.s,{travelled:0,aimed:0,shots:0,boostTime:0,ability:!1,timer:0,kills:0}),this.lastX=t.x,this.lastZ=t.z,this.lastYaw=t.turretYaw,this.el.classList.remove("hidden"),this.render(t)}stop(){this.active=!1,this.el.classList.add("hidden")}finish(){this.stop(),this.onFinish?.()}noteShot(){this.s.shots++}noteAbility(){this.s.ability=!0}noteKill(){this.s.kills++}update(t,e){if(!this.active)return;const n=this.s;if(t.alive&&(n.travelled+=Math.hypot(t.x-this.lastX,t.z-this.lastZ),n.aimed+=Math.abs(fr(this.lastYaw,t.turretYaw)),t.boosting&&(n.boostTime+=e)),this.lastX=t.x,this.lastZ=t.z,this.lastYaw=t.turretYaw,this.hold>0){if(this.hold-=e,this.hold<=0){if(this.step++,this.step>=ea.length){this.finish();return}n.timer=0,this.render(t)}return}n.timer+=e,ea[this.step].done(t,n)&&(this.hold=.9,this.text.classList.add("done"))}render(t){this.tank=t,this.text.classList.remove("done"),this.text.innerHTML=ea[this.step].text(t),this.stepEl.textContent=$("tutorial.step",{step:zt(this.step+1),total:zt(ea.length)})}}class Zy{constructor(t){M(this,"down",new Set);M(this,"pressed",new Set);M(this,"mouseDX",0);M(this,"mouseDY",0);M(this,"wheel",0);M(this,"fireHeld",!1);M(this,"locked",!1);M(this,"enabled",!1);M(this,"allowUnlocked",!1);M(this,"onLockChange",null);M(this,"cleanup",[]);M(this,"target");this.target=t,this.on(window,"keydown",e=>{const n=e;this.enabled&&["Space","Tab","ShiftLeft","ShiftRight","ArrowUp","ArrowDown"].includes(n.code)&&n.preventDefault(),this.down.has(n.code)||this.pressed.add(n.code),this.down.add(n.code)}),this.on(window,"keyup",e=>this.down.delete(e.code)),this.on(window,"blur",()=>this.releaseAll()),this.on(document,"mousemove",e=>{if(!this.locked)return;const n=e;Math.abs(n.movementX)>500||Math.abs(n.movementY)>500||(this.mouseDX+=n.movementX,this.mouseDY+=n.movementY)}),this.on(t,"mousedown",e=>{const n=e;!this.locked&&!this.allowUnlocked||n.button===0&&(this.fireHeld=!0)}),this.on(window,"mouseup",e=>{e.button===0&&(this.fireHeld=!1)}),this.on(t,"contextmenu",e=>e.preventDefault()),this.on(t,"wheel",e=>{const n=e;n.preventDefault(),this.wheel+=Math.sign(n.deltaY)},{passive:!1}),this.on(document,"pointerlockchange",()=>{this.locked=document.pointerLockElement===this.target,this.locked||(this.fireHeld=!1),this.onLockChange?.(this.locked)})}on(t,e,n,s){t.addEventListener(e,n,s),this.cleanup.push(()=>t.removeEventListener(e,n,s))}isDown(t){return this.enabled&&this.down.has(t)}wasPressed(t){return this.pressed.has(t)}axis(t,e,n,s){let r=0;return(this.isDown(t)||n!==void 0&&this.isDown(n))&&(r-=1),(this.isDown(e)||s!==void 0&&this.isDown(s))&&(r+=1),r}requestLock(){if(document.pointerLockElement!==this.target)try{const t=this.target.requestPointerLock();t instanceof Promise&&t.catch(()=>{})}catch{}}exitLock(){document.pointerLockElement&&document.exitPointerLock()}releaseAll(){this.down.clear(),this.fireHeld=!1}endFrame(){this.pressed.clear(),this.mouseDX=0,this.mouseDY=0,this.wheel=0}dispose(){this.cleanup.forEach(t=>t()),this.cleanup.length=0}}const Ud="mystical-western-tanks.settings.v1",rc="mystical-western-tanks.profile.v1";function Nd(i){try{const t=window.localStorage.getItem(i);return t?JSON.parse(t):null}catch{return null}}function ac(i,t){try{window.localStorage.setItem(i,JSON.stringify(t))}catch{}}const Ii=i=>typeof i=="object"&&i!==null&&!Array.isArray(i),_e=(i,t,e,n)=>typeof i=="number"&&Number.isFinite(i)?Math.min(e,Math.max(t,i)):n,ir=(i,t)=>typeof i=="boolean"?i:t,Ui=(i,t,e)=>typeof i=="string"&&t.includes(i)?i:e,Ky={masterVolume:.8,sfxVolume:.85,musicVolume:.45,muted:!1,sensitivity:1,invertY:!1,fov:68,smoothing:.35,shake:!0,quality:"medium",showFps:!1,cameraDistance:12.5};function Jy(){const i=Nd(Ud),t=Ky;return Ii(i)?{masterVolume:_e(i.masterVolume,0,1,t.masterVolume),sfxVolume:_e(i.sfxVolume,0,1,t.sfxVolume),musicVolume:_e(i.musicVolume,0,1,t.musicVolume),muted:ir(i.muted,t.muted),sensitivity:_e(i.sensitivity,.2,3,t.sensitivity),invertY:ir(i.invertY,t.invertY),fov:_e(i.fov,55,90,t.fov),smoothing:_e(i.smoothing,0,1,t.smoothing),shake:ir(i.shake,t.shake),quality:Ui(i.quality,["low","medium","high"],t.quality),showFps:ir(i.showFps,t.showFps),cameraDistance:_e(i.cameraDistance,5.5,22,t.cameraDistance)}:{...t}}function Qy(i){ac(Ud,i)}const tM=Object.keys(Qe),eM=Object.keys(Ge),nM=dn.map(i=>i.id);function Ao(i,t,e){const n=new Set(e);if(Array.isArray(i))for(const s of i)typeof s=="string"&&t.includes(s)&&n.add(s);return[...n]}function iM(){const i=Nd(rc),t=Pd();if(!Ii(i))return t;const e=Ii(i.owned)?i.owned:{},n={version:1,callsign:typeof i.callsign=="string"&&i.callsign.replace(/[^\w\- ]/g,"").slice(0,14).toUpperCase()||t.callsign,level:Math.floor(_e(i.level,1,Pl,1)),xp:Math.floor(_e(i.xp,0,1e7,0)),credits:Math.floor(_e(i.credits,0,1e8,t.credits)),owned:{hulls:Ao(e.hulls,tM,t.owned.hulls),weapons:Ao(e.weapons,eM,t.owned.weapons),paints:Ao(e.paints,nM,t.owned.paints)},loadout:t.loadout,stats:t.stats,tutorialDone:ir(i.tutorialDone,!1),match:t.match};if(Ii(i.loadout)){const s=i.loadout,r=Ii(s.upgrades)?s.upgrades:{};n.loadout={hull:Ui(s.hull,n.owned.hulls,t.loadout.hull),weapon:Ui(s.weapon,n.owned.weapons,t.loadout.weapon),paint:Ui(s.paint,n.owned.paints,t.loadout.paint),upgrades:{damage:Math.floor(_e(r.damage,0,Wn,0)),armor:Math.floor(_e(r.armor,0,Wn,0)),speed:Math.floor(_e(r.speed,0,Wn,0)),reload:Math.floor(_e(r.reload,0,Wn,0))}}}if(Ii(i.stats)){const s=i.stats;n.stats={matches:Math.floor(_e(s.matches,0,1e7,0)),wins:Math.floor(_e(s.wins,0,1e7,0)),kills:Math.floor(_e(s.kills,0,1e8,0)),deaths:Math.floor(_e(s.deaths,0,1e8,0)),assists:Math.floor(_e(s.assists,0,1e8,0)),damage:Math.floor(_e(s.damage,0,1e10,0)),bestStreak:Math.floor(_e(s.bestStreak,0,1e5,0)),playTime:_e(s.playTime,0,1e9,0)}}if(Ii(i.match)){const s=i.match,r=Ui(s.mode,Object.keys(Oe),t.match.mode);n.match={mode:r,arena:Ui(s.arena,["docks","void"],t.match.arena),difficulty:Ui(s.difficulty,Object.keys(Kl),t.match.difficulty),scoreLimit:Oe[r].scoreLimits.includes(s.scoreLimit)?s.scoreLimit:Oe[r].defaultScore,timeLimit:Oe[r].timeLimits.includes(s.timeLimit)?s.timeLimit:480}}return n}function Co(i){ac(rc,i)}function sM(){const i=Pd();return ac(rc,i),i}const rM=1/60,aM=.1,Tn={t:0,x:0,y:0,z:0,nx:0,ny:0,nz:0},Se=new D,Ro=new D,na={x:0,y:0,z:0},ia={x:0,y:0,z:0};class oM{constructor(t){M(this,"r");M(this,"garage");M(this,"input");M(this,"audio",new Ax);M(this,"hud",new Vy);M(this,"menus");M(this,"tutorial",new jy);M(this,"camera",new ze(68,1,.1,2e3));M(this,"rig");M(this,"settings");M(this,"profile");M(this,"world",null);M(this,"scene",null);M(this,"phase","menu");M(this,"raf",0);M(this,"last",0);M(this,"time",0);M(this,"endTimer",-1);M(this,"wasAlive",!0);M(this,"combatHeat",0);M(this,"fpsAcc",0);M(this,"fpsFrames",0);M(this,"slowAcc",0);M(this,"fastAcc",0);M(this,"resumeLockPending",!1);M(this,"contextLost",!1);M(this,"disposed",!1);M(this,"viewW",0);M(this,"viewH",0);M(this,"cleanup",[]);M(this,"barrelScreen",{x:0,y:0,blocked:!1,ready:!0});this.settings=Jy(),this.profile=iM(),this.r=new Cy(t,this.settings.quality),this.garage=new X_(this.r.env),this.input=new Zy(t),this.rig=new Rx(this.camera),this.rig.targetDistance=this.settings.cameraDistance,this.audio.setVolumes(this.settings.masterVolume,this.settings.sfxVolume,this.settings.musicVolume,this.settings.muted),this.menus=new Yy(this.profile,this.settings,{deploy:()=>this.deploy(),resume:()=>this.resume(),restart:()=>this.deploy(),quit:()=>this.quitToMenu(),settingsChanged:n=>this.applySettings(n),preview:n=>this.previewLoadout(n),profileChanged:()=>Co(this.profile),resetProgress:()=>{this.profile=sM(),this.menus.setProfile(this.profile),this.previewLoadout(this.profile.loadout),this.menus.show("menu")},sound:n=>{this.audio.unlock(),this.audio.ui(n)},screenChanged:n=>this.onScreen(n)}),this.tutorial.onFinish=()=>{this.profile.tutorialDone=!0,Co(this.profile)},this.input.onLockChange=n=>this.onLockChange(n),tt("btnLock").addEventListener("click",()=>{this.audio.unlock(),this.input.requestLock()});const e=(n,s,r)=>{n.addEventListener(s,r),this.cleanup.push(()=>n.removeEventListener(s,r))};e(window,"resize",()=>this.resize()),e(window,"keydown",n=>this.onKey(n)),e(window,"keyup",n=>{n.code==="Tab"&&this.hud.showScoreboard(!1)}),e(document,"visibilitychange",()=>{this.audio.suspend(document.hidden),document.hidden&&this.phase==="playing"&&this.pause()}),e(window,"pointerdown",()=>this.audio.unlock()),e(t,"webglcontextlost",n=>{n.preventDefault(),this.contextLost=!0,this.phase==="playing"&&this.pause(),mr(tt("loadText"),"mystical-western-tanks:loading.contextLost"),tt("loading").classList.remove("hidden")}),e(t,"webglcontextrestored",()=>{this.contextLost=!1,tt("loading").classList.add("hidden"),this.resize()}),this.previewLoadout(this.profile.loadout),this.resize(),this.menus.show("menu")}start(){this.last=performance.now();const t=e=>{if(this.disposed)return;this.raf=requestAnimationFrame(t);const n=Math.min(aM,Math.max(0,(e-this.last)/1e3));this.last=e,this.frame(n)};this.raf=requestAnimationFrame(t)}onScreen(t){this.phase==="ended"&&(t==="menu"||t==="garage"||t==="modes")&&(this.teardownMatch(),this.phase="menu"),this.input.enabled=t==="none"&&this.phase==="playing",document.documentElement.classList.toggle("mwt-in-match",t==="none"),(t==="garage"||t==="menu"||t==="modes")&&this.previewLoadout(t==="garage"?null:this.profile.loadout)}previewLoadout(t){const e=t??this.profile.loadout,n=dn.find(s=>s.id===e.paint)??dn[0];this.garage.setLook({hull:e.hull,weapon:e.weapon,body:n.body,metal:n.metal,accent:n.accent,light:16447991})}applySettings(t){this.settings=t,Qy(t),this.audio.setVolumes(t.masterVolume,t.sfxVolume,t.musicVolume,t.muted),this.phase==="menu"&&t.quality!==this.r.level&&(this.r.setQuality(t.quality),this.resize())}resize(){const t=window.innerWidth,e=window.innerHeight;this.viewW=t,this.viewH=e,this.r.resize(t,e),this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix(),this.garage.resize(t,e),this.scene?.fx.setPixelScale(e*this.r.pixelRatio,this.camera.fov)}onKey(t){if(t.code==="KeyM"&&!t.repeat){this.settings.muted=!this.settings.muted,this.applySettings(this.settings),this.menus.syncSettings();return}if(t.code==="Tab"&&(this.phase==="playing"||this.phase==="ended")&&this.world){t.preventDefault(),this.hud.showScoreboard(!0);return}t.code==="Escape"&&(this.phase==="playing"&&!this.input.locked?this.pause():this.phase==="paused"&&this.menus.current==="pause"?this.resume():this.phase==="paused"&&this.menus.current==="none"?(this.resumeLockPending=!1,tt("lockPrompt").classList.add("hidden"),this.menus.show("pause")):this.menus.current!=="none"&&this.menus.current!=="menu"&&this.menus.current!=="end"&&this.menus.back())}onLockChange(t){if(t){tt("lockPrompt").classList.add("hidden"),this.phase==="paused"&&this.resumeLockPending&&this.resume();return}this.phase==="playing"&&this.pause()}deploy(){this.audio.unlock(),this.input.allowUnlocked||this.input.requestLock(),this.teardownMatch(),this.phase="loading",this.menus.show("none");const t=this.profile.match;mr(tt("loadText"),"mystical-western-tanks:loading.deploying",{arena:nc(t.arena)}),tt("loadBar").style.width="40%",tt("loading").classList.remove("hidden"),window.setTimeout(()=>this.buildMatch(),30)}buildMatch(){const t=this.profile.match;Rd(t.arena),tt("loadBar").style.width="75%";const e=dn.find(s=>s.id===this.profile.loadout.paint)??dn[0];this.world=new By({mode:t.mode,arena:t.arena,difficulty:t.difficulty,scoreLimit:t.scoreLimit,timeLimit:t.timeLimit,player:{name:this.profile.callsign,loadout:this.profile.loadout,paint:e},seed:(Date.now()&65535)+1}),this.settings.quality!==this.r.level&&this.r.setQuality(this.settings.quality),this.scene=new vy(this.world,this.r),this.hud.bind(this.world);const n=this.world.player;this.rig.reset(n.heading),this.rig.targetDistance=this.settings.cameraDistance,this.rig.update(0,n.x,n.y,n.z,this.world.collision,this.camSettings()),this.resize(),this.r.renderer.compile(this.scene.scene,this.camera),this.wasAlive=!0,this.endTimer=-1,this.combatHeat=0,this.menus.setPauseInfo(t.mode,t.arena,t.difficulty),tt("loading").classList.add("hidden"),tt("loadBar").style.width="100%",this.hud.show(!0),this.phase="playing",this.input.enabled=!0,this.input.releaseAll(),!this.input.locked&&!this.input.allowUnlocked&&tt("lockPrompt").classList.remove("hidden"),this.profile.tutorialDone?this.tutorial.stop():this.tutorial.start(n)}pause(){this.phase==="playing"&&(this.phase="paused",this.input.enabled=!1,this.input.releaseAll(),this.input.exitLock(),this.hud.showScoreboard(!1),tt("lockPrompt").classList.add("hidden"),this.audio.setEngine(null),this.menus.show("pause"))}resume(){if(this.phase==="paused"){if(!this.input.locked&&!this.input.allowUnlocked){this.resumeLockPending=!0,this.input.requestLock(),this.menus.show("none"),tt("lockPrompt").classList.remove("hidden"),this.phase="paused";return}this.resumeLockPending=!1,this.menus.show("none"),this.phase="playing",this.input.enabled=!0,this.last=performance.now()}}quitToMenu(){this.teardownMatch(),this.phase="menu",this.input.exitLock(),this.menus.show("menu")}teardownMatch(){this.tutorial.stop(),this.hud.show(!1),this.hud.showScoreboard(!1),tt("lockPrompt").classList.add("hidden"),this.audio.setEngine(null),this.audio.setNearbyEngine(null,0),this.scene?.dispose(),this.scene=null,this.world=null,this.resumeLockPending=!1}finishMatch(){const t=this.world,e=t.player,s={result:t.playerResult(),kills:e.stats.kills,deaths:e.stats.deaths,assists:e.stats.assists,damage:e.stats.damage,score:e.stats.score,bestStreak:e.stats.bestStreak,duration:t.config.timeLimit-t.timeLeft},r=Wy(this.profile,s);Co(this.profile),this.phase="ended",this.input.enabled=!1,this.input.exitLock(),this.tutorial.stop(),this.audio.setEngine(null),this.menus.showEnd(t,s,r)}camSettings(){return{sensitivity:this.settings.sensitivity,invertY:this.settings.invertY,smoothing:this.settings.smoothing,fov:this.settings.fov,shake:this.settings.shake}}frame(t){if(this.contextLost)return;(window.innerWidth!==this.viewW||window.innerHeight!==this.viewH)&&this.resize(),this.time+=t;const e=performance.now();this.world&&this.scene&&(this.phase==="playing"||this.phase==="paused"||this.phase==="ended")?this.matchFrame(t):(this.garage.update(t,this.time),this.r.render(this.garage.scene,this.garage.camera)),this.input.endFrame(),this.perf(t,performance.now()-e)}matchFrame(t){const e=this.world,n=this.scene,s=e.player,r=this.phase==="playing"||this.phase==="ended",a=this.camSettings();if(this.phase==="playing"&&(this.rig.look(this.input.mouseDX,this.input.mouseDY,a),this.input.wheel&&this.rig.zoom(this.input.wheel),this.playerControls()),r){const h=Math.max(1,Math.ceil(t/rM-1e-6)),c=t/h;for(let u=0;u<h;u++)e.step(c),this.dispatchEvents()}s.alive&&!this.wasAlive&&this.rig.reset(s.heading),this.wasAlive=s.alive,this.rig.update(t,s.x,s.y,s.z,e.collision,a),r&&n.update(t,this.time),this.r.render(n.scene,this.camera),this.computeBarrelScreen();const{w:o,h:l}=this.r.size;if(this.hud.update(r?t:0,this.camera,this.rig.yaw,o,l,this.barrelScreen),this.phase==="playing"&&this.tutorial.update(s,t),this.rig.dir(Se),this.audio.setListener(this.camera.position.x,this.camera.position.y,this.camera.position.z,Se.x,Se.y,Se.z),this.phase==="playing"&&s.alive){this.audio.setEngine({speed:sn(Math.abs(s.speed)/s.hull.maxSpeed,0,1.4),load:Math.abs(s.controls.throttle),boost:s.boosting,heavy:s.hull.mass/2.1});let h=null,c=45;for(const u of e.tanks){if(u===s||!u.alive)continue;const d=Math.hypot(u.x-s.x,u.z-s.z);d<c&&(c=d,h=u)}this.audio.setNearbyEngine(h?{x:h.x,y:h.y+1,z:h.z}:null,h?Math.min(1,Math.hypot(h.vx,h.vz)/14):0)}else this.phase==="playing"&&this.audio.setEngine(null);this.combatHeat=Math.max(0,this.combatHeat-t*.08),this.audio.setIntensity(this.phase==="playing"?.35+this.combatHeat*.65:.2),this.endTimer>=0&&(this.endTimer-=t,this.endTimer<0&&this.finishMatch())}playerControls(){const t=this.world,e=t.player,n=e.controls,s=this.input;n.throttle=s.axis("KeyS","KeyW","ArrowDown","ArrowUp"),n.steer=s.axis("KeyD","KeyA","ArrowRight","ArrowLeft"),n.boost=s.isDown("ShiftLeft")||s.isDown("ShiftRight"),n.fire=s.fireHeld&&s.enabled,n.ability=s.enabled&&s.wasPressed("Space"),n.reload=s.enabled&&s.wasPressed("KeyR"),this.rig.dir(Se);const r=this.camera.position;let a=420,o=r.x+Se.x*a,l=r.y+Se.y*a,h=r.z+Se.z*a;t.collision.raycast(r.x,r.y,r.z,Se.x,Se.y,Se.z,a,Tn)&&(a=Tn.t,o=Tn.x,l=Tn.y,h=Tn.z);for(const y of t.tanks){if(y===e||!y.alive)continue;const x=Ad(y,r.x,r.y,r.z,Se.x*a,Se.y*a,Se.z*a);x>=0&&(a*=x,o=r.x+Se.x*a,l=r.y+Se.y*a,h=r.z+Se.z*a)}const c=e.x,u=e.y+e.pivotHeight,d=e.z;let f=o-c,m=h-d,v=Math.hypot(f,m);v<6&&(o=c+Se.x*40,h=d+Se.z*40,l=u+Se.y*40,f=o-c,m=h-d,v=Math.hypot(f,m)),n.aimYaw=Math.atan2(f,m);const g=e.weapon,p=l-u;if(g.gravity>0){const y=g.speed,x=g.gravity,_=y*y*y*y-x*(x*v*v+2*p*y*y);n.aimPitch=_>0?Math.atan((y*y-Math.sqrt(_))/(x*v)):g.pitchMax}else n.aimPitch=Math.atan2(p,v)}computeBarrelScreen(){const t=this.world,e=t.player,n=this.barrelScreen;if(!e.alive)return;e.muzzle(na),e.barrelDir(ia);const s=e.weapon;let r=na.x,a=na.y,o=na.z,l=ia.x*s.speed,h=ia.y*s.speed,c=ia.z*s.speed;const u=s.gravity>0?.05:Math.min(.1,300/s.speed/20);let d=0,f=!1;for(let g=0;g<60;g++){h-=s.gravity*u;const p=l*u,y=h*u,x=c*u;if(t.collision.raycast(r,a,o,p,y,x,1,Tn)){r=Tn.x,a=Tn.y,o=Tn.z,d+=Math.hypot(p,y,x)*Tn.t,f=d<7;break}if(r+=p,a+=y,o+=x,d+=Math.hypot(p,y,x),d>s.speed*s.lifetime)break}Ro.set(r,a,o).project(this.camera);const{w:m,h:v}=this.r.size;n.x=(Ro.x*.5+.5)*m,n.y=(-Ro.y*.5+.5)*v,n.blocked=f,n.ready=e.cooldown<=0&&e.reloadTimer<=0&&e.overheated<=0&&!e.venting}dispatchEvents(){const t=this.world,e=this.scene,n=t.player,s=t.events;for(let r=0;r<s.count;r++){const a=s.get(r);e.handle(a),this.hud.onEvent(a);const o=a.a===n.id;switch(a.type){case"fire":{const l=Ge[a.kind].projectile;this.audio.fire(l,a,o),o&&(this.tutorial.noteShot(),(l==="rail"||l==="nova")&&this.rig.addTrauma(l==="rail"?.25:.12));break}case"charge":{const l=t.tanks[a.a];this.audio.charge(o,{x:l.x,y:l.y+2,z:l.z});break}case"impact":this.audio.impact(Ge[a.kind].projectile,a,a.a>=0);break;case"explode":{const l=t.tanks[a.a],h=a.kind==="shockwave"?{x:l.x,y:l.y,z:l.z}:a;a.kind==="shockwave"?this.audio.ability("shockwave",h,o):this.audio.explosion(h,!1);const c=Math.hypot(h.x-n.x,h.z-n.z);c<25&&this.rig.addTrauma((1-c/25)*.35);break}case"damage":a.b===n.id&&a.a!==n.id&&(this.audio.hitConfirm(!1),this.combatHeat=Math.min(1,this.combatHeat+.15)),a.a===n.id&&(this.audio.damageTaken(a.value,n.health<n.maxHealth*.3),this.rig.addTrauma(Math.min(.5,a.value/70)),this.combatHeat=Math.min(1,this.combatHeat+.2));break;case"kill":{const l=t.tanks[a.a];this.audio.explosion({x:l.x,y:l.y+1,z:l.z},!0),a.b===n.id&&a.a!==n.id&&(this.audio.hitConfirm(!0),this.tutorial.noteKill());const h=Math.hypot(l.x-n.x,l.z-n.z);o?this.rig.addTrauma(.6):h<30&&this.rig.addTrauma((1-h/30)*.5);break}case"pickup":o&&this.audio.pickup(a.kind);break;case"ability":{const l=t.tanks[a.a];a.kind!=="shockwave"&&this.audio.ability(a.kind,{x:l.x,y:l.y+1,z:l.z},o),o&&this.tutorial.noteAbility();break}case"reload":o&&this.audio.reload(!0);break;case"overheat":o&&this.audio.overheat();break;case"capture":this.audio.capture(a.kind===n.team);break;case"countdown":this.audio.countdown(a.value);break;case"matchEnd":this.audio.matchEnd(t.playerResult()==="win"),this.hud.banner(Fa(t.mode),$(t.playerResult()==="win"?"results.victory":t.playerResult()==="loss"?"results.defeat":"results.draw"),t.playerResult()==="loss"?"red":""),this.endTimer=3,this.input.enabled=!1,this.tutorial.stop();break}}s.clear()}perf(t,e){this.fpsAcc+=t,this.fpsFrames++,this.fpsAcc>=.5&&(this.hud.setFps(this.settings.showFps&&!!this.world,this.fpsFrames/this.fpsAcc),this.fpsAcc=0,this.fpsFrames=0),this.phase==="playing"&&(t>1/40||e>22?(this.slowAcc+=t,this.fastAcc=0):t<1/55&&(this.fastAcc+=t,this.slowAcc=Math.max(0,this.slowAcc-t*.5)),this.slowAcc>2&&this.r.scale>.6?(this.r.scale=Math.max(.6,this.r.scale-.1),this.slowAcc=0,this.resize()):this.fastAcc>6&&this.r.scale<1&&(this.r.scale=Math.min(1,this.r.scale+.05),this.fastAcc=0,this.resize()))}advance(t,e=1/60){for(let n=0;n<t;n+=e)this.frame(e)}setTestMode(t){this.input.allowUnlocked=t}get debug(){return{world:this.world,phase:this.phase,rig:this.rig,input:this.input,profile:this.profile}}dispose(){this.disposed=!0,cancelAnimationFrame(this.raf),this.teardownMatch(),this.cleanup.forEach(t=>t()),this.input.dispose(),this.audio.dispose(),this.garage.dispose(),this.r.dispose()}}function lM(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}function uu(i){document.getElementById("loading")?.classList.add("hidden"),mr(document.getElementById("fatalText"),i),document.getElementById("fatal").classList.remove("hidden")}async function cM(){try{await f_({ns:"mystical-western-tanks",files:Object.assign({"../../../i18n/locales/mystical-western-tanks/ar.json":()=>ae(()=>import("./ar-D8ALfnxN.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-tanks/de.json":()=>ae(()=>import("./de-DNTN9i3f.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-tanks/en.json":()=>ae(()=>import("./en-DugmGMJq.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-tanks/es.json":()=>ae(()=>import("./es-BBAB0ply.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-tanks/fr.json":()=>ae(()=>import("./fr-BPcksW1_.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-tanks/hi.json":()=>ae(()=>import("./hi-BQhgEeNb.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-tanks/hy.json":()=>ae(()=>import("./hy-wBUFlzdD.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-tanks/it.json":()=>ae(()=>import("./it-CWqQRBIx.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-tanks/ja.json":()=>ae(()=>import("./ja-UPJwwXv2.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-tanks/ko.json":()=>ae(()=>import("./ko-Z_An5LLS.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-tanks/pt.json":()=>ae(()=>import("./pt-BiaFBHFi.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-tanks/ru.json":()=>ae(()=>import("./ru-WCbIAK5S.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-tanks/tr.json":()=>ae(()=>import("./tr-Bj6Huvoy.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-tanks/uk.json":()=>ae(()=>import("./uk-BlrTUezU.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-tanks/zh-CN.json":()=>ae(()=>import("./zh-CN-BwmBVQ7B.js"),[],import.meta.url)})})}catch(e){console.error("[i18n] setup failed; continuing in English",e)}if(Qx("meta.title"),t_("description","meta.description"),!lM()){uu("mystical-western-tanks:fatal.noWebgl2");return}const i=document.getElementById("loadBar");i&&(i.style.width="60%");let t;try{t=new oM(document.getElementById("scene"))}catch(e){console.error(e),uu("mystical-western-tanks:fatal.startFailed");return}t.start(),i&&(i.style.width="100%"),window.setTimeout(()=>document.getElementById("loading")?.classList.add("hidden"),150),window.addEventListener("pagehide",()=>t.dispose(),{once:!0}),new URLSearchParams(location.search).has("debug")&&(window.__nt=t)}window.setTimeout(()=>{const i=Promise.all([document.fonts.load('700 50px "Zilla Slab"'),document.fonts.load("400 40px Rye")]).catch(()=>{});Promise.race([i,new Promise(t=>setTimeout(t,1500))]).then(()=>cM())},30);
