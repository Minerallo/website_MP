import"./modulepreload-polyfill-3cfb730f.js";import"./record-filters-86f6a2e7.js";import"./outreach-filters-d52f3eda.js";import Al from"https://cdn.jsdelivr.net/npm/lil-gui@0.19/+esm";/**
 * @license
 * Copyright 2010-2022 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ha="148",ti={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ni={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},uc=0,za=1,dc=2,Cl=1,hc=2,Ni=3,Xn=0,Et=1,Tn=2,nr=3,Ln=0,bi=1,ln=2,Fa=3,Oa=4,fc=5,xi=100,pc=101,mc=102,Na=103,ka=104,gc=200,xc=201,vc=202,yc=203,Ll=204,Pl=205,_c=206,bc=207,wc=208,Sc=209,Mc=210,Ec=0,Tc=1,Ac=2,Zs=3,Cc=4,Lc=5,Pc=6,Rc=7,fa=0,Dc=1,Ic=2,_n=0,zc=1,Fc=2,Oc=3,Nc=4,kc=5,Rl=300,Mi=301,Ei=302,Vr=303,Js=304,Xr=306,Ks=1e3,tn=1001,Qs=1002,Nt=1003,Ua=1004,ls=1005,Yt=1006,Uc=1007,qi=1008,$n=1009,Bc=1010,Gc=1011,Dl=1012,Vc=1013,Gn=1014,Vn=1015,Xi=1016,Hc=1017,Wc=1018,wi=1020,qc=1021,Xc=1022,nn=1023,$c=1024,jc=1025,Hn=1026,Ti=1027,Yc=1028,Zc=1029,Jc=1030,Kc=1031,Qc=1033,cs=33776,us=33777,ds=33778,hs=33779,Ba=35840,Ga=35841,Va=35842,Ha=35843,eu=36196,Wa=37492,qa=37496,Xa=37808,$a=37809,ja=37810,Ya=37811,Za=37812,Ja=37813,Ka=37814,Qa=37815,eo=37816,to=37817,no=37818,io=37819,ro=37820,so=37821,ao=36492,jn=3e3,lt=3001,tu=3200,nu=3201,pa=0,iu=1,kt="srgb",$i="srgb-linear",fs=7680,ru=519,ea=35044,An=35048,oo="300 es",ta=1035;class Kn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lo=1234567;const Bi=Math.PI/180,Hr=180/Math.PI;function cn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[s&255]+Lt[s>>8&255]+Lt[s>>16&255]+Lt[s>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function yt(s,e,t){return Math.max(e,Math.min(t,s))}function ma(s,e){return(s%e+e)%e}function su(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function au(s,e,t){return s!==e?(t-s)/(e-s):0}function Gi(s,e,t){return(1-t)*s+t*e}function ou(s,e,t,n){return Gi(s,e,1-Math.exp(-t*n))}function lu(s,e=1){return e-Math.abs(ma(s,e*2)-e)}function cu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function uu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function du(s,e){return s+Math.floor(Math.random()*(e-s+1))}function hu(s,e){return s+Math.random()*(e-s)}function fu(s){return s*(.5-Math.random())}function pu(s){s!==void 0&&(lo=s);let e=lo+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mu(s){return s*Bi}function gu(s){return s*Hr}function na(s){return(s&s-1)===0&&s!==0}function xu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Wr(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function vu(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),g=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*d,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*d,a*l);break;case"ZXZ":s.set(c*d,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*x,c*g,a*l);break;case"YXY":s.set(c*g,a*u,c*x,a*l);break;case"ZYZ":s.set(c*x,c*g,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function yn(s,e){switch(e.constructor){case Float32Array:return s;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function rt(s,e){switch(e.constructor){case Float32Array:return s;case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ki=Object.freeze({__proto__:null,DEG2RAD:Bi,RAD2DEG:Hr,generateUUID:cn,clamp:yt,euclideanModulo:ma,mapLinear:su,inverseLerp:au,lerp:Gi,damp:ou,pingpong:lu,smoothstep:cu,smootherstep:uu,randInt:du,randFloat:hu,randFloatSpread:fu,seededRandom:pu,degToRad:mu,radToDeg:gu,isPowerOfTwo:na,ceilPowerOfTwo:xu,floorPowerOfTwo:Wr,setQuaternionFromProperEuler:vu,normalize:rt,denormalize:yn});class we{constructor(e=0,t=0){we.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $t{constructor(){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],g=n[5],x=n[8],p=i[0],h=i[3],b=i[6],v=i[1],m=i[4],_=i[7],w=i[2],M=i[5],L=i[8];return r[0]=o*p+a*v+c*w,r[3]=o*h+a*m+c*M,r[6]=o*b+a*_+c*L,r[1]=l*p+u*v+d*w,r[4]=l*h+u*m+d*M,r[7]=l*b+u*_+d*L,r[2]=f*p+g*v+x*w,r[5]=f*h+g*m+x*M,r[8]=f*b+g*_+x*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,f=a*c-u*r,g=l*r-o*c,x=t*d+n*f+i*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/x;return e[0]=d*p,e[1]=(i*l-u*n)*p,e[2]=(a*n-i*o)*p,e[3]=f*p,e[4]=(u*t-i*c)*p,e[5]=(i*r-a*t)*p,e[6]=g*p,e[7]=(n*c-l*t)*p,e[8]=(o*t-n*r)*p,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ps.makeScale(e,t)),this}rotate(e){return this.premultiply(ps.makeRotation(-e)),this}translate(e,t){return this.premultiply(ps.makeTranslation(e,t)),this}makeTranslation(e,t){return this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ps=new $t;function Il(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ji(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Wn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Nr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const ms={[kt]:{[$i]:Wn},[$i]:{[kt]:Nr}},zt={legacyMode:!0,get workingColorSpace(){return $i},set workingColorSpace(s){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(s,e,t){if(this.legacyMode||e===t||!e||!t)return s;if(ms[e]&&ms[e][t]!==void 0){const n=ms[e][t];return s.r=n(s.r),s.g=n(s.g),s.b=n(s.b),s}throw new Error("Unsupported color space conversion.")},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)}},zl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vt={r:0,g:0,b:0},Kt={h:0,s:0,l:0},ir={h:0,s:0,l:0};function gs(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function rr(s,e){return e.r=s.r,e.g=s.g,e.b=s.b,e}class je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=zt.workingColorSpace){if(e=ma(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=gs(o,r,e+1/3),this.g=gs(o,r,e),this.b=gs(o,r,e-1/3)}return zt.toWorkingColorSpace(this,i),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,zt.toWorkingColorSpace(this,t),n(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,zt.toWorkingColorSpace(this,t),n(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)){const c=parseFloat(r[1])/360,l=parseFloat(r[2])/100,u=parseFloat(r[3])/100;return n(r[4]),this.setHSL(c,l,u,t)}break}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.r=parseInt(r.charAt(0)+r.charAt(0),16)/255,this.g=parseInt(r.charAt(1)+r.charAt(1),16)/255,this.b=parseInt(r.charAt(2)+r.charAt(2),16)/255,zt.toWorkingColorSpace(this,t),this;if(o===6)return this.r=parseInt(r.charAt(0)+r.charAt(1),16)/255,this.g=parseInt(r.charAt(2)+r.charAt(3),16)/255,this.b=parseInt(r.charAt(4)+r.charAt(5),16)/255,zt.toWorkingColorSpace(this,t),this}return e&&e.length>0?this.setColorName(e,t):this}setColorName(e,t=kt){const n=zl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return zt.fromWorkingColorSpace(rr(this,vt),e),yt(vt.r*255,0,255)<<16^yt(vt.g*255,0,255)<<8^yt(vt.b*255,0,255)<<0}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.fromWorkingColorSpace(rr(this,vt),t);const n=vt.r,i=vt.g,r=vt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=zt.workingColorSpace){return zt.fromWorkingColorSpace(rr(this,vt),t),e.r=vt.r,e.g=vt.g,e.b=vt.b,e}getStyle(e=kt){return zt.fromWorkingColorSpace(rr(this,vt),e),e!==kt?`color(${e} ${vt.r} ${vt.g} ${vt.b})`:`rgb(${vt.r*255|0},${vt.g*255|0},${vt.b*255|0})`}offsetHSL(e,t,n){return this.getHSL(Kt),Kt.h+=e,Kt.s+=t,Kt.l+=n,this.setHSL(Kt.h,Kt.s,Kt.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kt),e.getHSL(ir);const n=Gi(Kt.h,ir.h,t),i=Gi(Kt.s,ir.s,t),r=Gi(Kt.l,ir.l,t);return this.setHSL(n,i,r),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}je.NAMES=zl;let ii;class Fl{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ii===void 0&&(ii=ji("canvas")),ii.width=e.width,ii.height=e.height;const n=ii.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ii}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ji("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Wn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}class Ol{constructor(e=null){this.isSource=!0,this.uuid=cn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(xs(i[o].image)):r.push(xs(i[o]))}else r=xs(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function xs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yu=0;class Ut extends Kn{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,n=tn,i=tn,r=Yt,o=qi,a=nn,c=$n,l=Ut.DEFAULT_ANISOTROPY,u=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=cn(),this.name="",this.source=new Ol(e),this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ks:e.x=e.x-Math.floor(e.x);break;case tn:e.x=e.x<0?0:1;break;case Qs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ks:e.y=e.y-Math.floor(e.y);break;case tn:e.y=e.y<0?0:1;break;case Qs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Rl;Ut.DEFAULT_ANISOTROPY=1;class tt{constructor(e=0,t=0,n=0,i=1){tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],g=c[5],x=c[9],p=c[2],h=c[6],b=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-p)<.01&&Math.abs(x-h)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+p)<.1&&Math.abs(x+h)<.1&&Math.abs(l+g+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const m=(l+1)/2,_=(g+1)/2,w=(b+1)/2,M=(u+f)/4,L=(d+p)/4,y=(x+h)/4;return m>_&&m>w?m<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(m),i=M/n,r=L/n):_>w?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=y/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=L/r,i=y/r),this.set(n,i,r,t),this}let v=Math.sqrt((h-x)*(h-x)+(d-p)*(d-p)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(h-x)/v,this.y=(d-p)/v,this.z=(f-u)/v,this.w=Math.acos((l+g+b-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yn extends Kn{constructor(e=1,t=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);const i={width:e,height:t,depth:1};this.texture=new Ut(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Yt,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Ol(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nl extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _u extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],d=n[i+3];const f=r[o+0],g=r[o+1],x=r[o+2],p=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=g,e[t+2]=x,e[t+3]=p;return}if(d!==p||c!==f||l!==g||u!==x){let h=1-a;const b=c*f+l*g+u*x+d*p,v=b>=0?1:-1,m=1-b*b;if(m>Number.EPSILON){const w=Math.sqrt(m),M=Math.atan2(w,b*v);h=Math.sin(h*M)/w,a=Math.sin(a*M)/w}const _=a*v;if(c=c*h+f*_,l=l*h+g*_,u=u*h+x*_,d=d*h+p*_,h===1-a){const w=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=w,l*=w,u*=w,d*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],d=r[o],f=r[o+1],g=r[o+2],x=r[o+3];return e[t]=a*x+u*d+c*g-l*f,e[t+1]=c*x+u*f+l*d-a*g,e[t+2]=l*x+u*g+a*f-c*d,e[t+3]=u*x-a*d-c*f-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),d=a(r/2),f=c(n/2),g=c(i/2),x=c(r/2);switch(o){case"XYZ":this._x=f*u*d+l*g*x,this._y=l*g*d-f*u*x,this._z=l*u*x+f*g*d,this._w=l*u*d-f*g*x;break;case"YXZ":this._x=f*u*d+l*g*x,this._y=l*g*d-f*u*x,this._z=l*u*x-f*g*d,this._w=l*u*d+f*g*x;break;case"ZXY":this._x=f*u*d-l*g*x,this._y=l*g*d+f*u*x,this._z=l*u*x+f*g*d,this._w=l*u*d-f*g*x;break;case"ZYX":this._x=f*u*d-l*g*x,this._y=l*g*d+f*u*x,this._z=l*u*x-f*g*d,this._w=l*u*d+f*g*x;break;case"YZX":this._x=f*u*d+l*g*x,this._y=l*g*d+f*u*x,this._z=l*u*x-f*g*d,this._w=l*u*d-f*g*x;break;case"XZY":this._x=f*u*d-l*g*x,this._y=l*g*d-f*u*x,this._z=l*u*x+f*g*d,this._w=l*u*d+f*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){const g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-c)*g,this._y=(r-l)*g,this._z=(o-i)*g}else if(n>a&&n>d){const g=2*Math.sqrt(1+n-a-d);this._w=(u-c)/g,this._x=.25*g,this._y=(i+o)/g,this._z=(r+l)/g}else if(a>d){const g=2*Math.sqrt(1+a-n-d);this._w=(r-l)/g,this._x=(i+o)/g,this._y=.25*g,this._z=(c+u)/g}else{const g=2*Math.sqrt(1+d-n-a);this._w=(o-i)/g,this._x=(r+l)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const g=1-t;return this._w=g*o+t*this._w,this._x=g*n+t*this._x,this._y=g*i+t*this._y,this._z=g*r+t*this._z,this.normalize(),this._onChangeCallback(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(co.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(co.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=c*t+o*i-a*n,u=c*n+a*t-r*i,d=c*i+r*n-o*t,f=-r*t-o*n-a*i;return this.x=l*c+f*-r+u*-a-d*-o,this.y=u*c+f*-o+d*-r-l*-a,this.z=d*c+f*-a+l*-o-u*-r,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vs.copy(this).projectOnVector(e),this.sub(vs)}reflect(e){return this.sub(vs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vs=new D,co=new Zn;class Pn{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,a=-1/0;for(let c=0,l=e.length;c<l;c+=3){const u=e[c],d=e[c+1],f=e[c+2];u<t&&(t=u),d<n&&(n=d),f<i&&(i=f),u>r&&(r=u),d>o&&(o=d),f>a&&(a=f)}return this.min.set(t,n,i),this.max.set(r,o,a),this}setFromBufferAttribute(e){let t=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,a=-1/0;for(let c=0,l=e.count;c<l;c++){const u=e.getX(c),d=e.getY(c),f=e.getZ(c);u<t&&(t=u),d<n&&(n=d),f<i&&(i=f),u>r&&(r=u),d>o&&(o=d),f>a&&(a=f)}return this.min.set(t,n,i),this.max.set(r,o,a),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0)if(t&&n.attributes!=null&&n.attributes.position!==void 0){const r=n.attributes.position;for(let o=0,a=r.count;o<a;o++)In.fromBufferAttribute(r,o).applyMatrix4(e.matrixWorld),this.expandByPoint(In)}else n.boundingBox===null&&n.computeBoundingBox(),ys.copy(n.boundingBox),ys.applyMatrix4(e.matrixWorld),this.union(ys);const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Li),sr.subVectors(this.max,Li),ri.subVectors(e.a,Li),si.subVectors(e.b,Li),ai.subVectors(e.c,Li),bn.subVectors(si,ri),wn.subVectors(ai,si),zn.subVectors(ri,ai);let t=[0,-bn.z,bn.y,0,-wn.z,wn.y,0,-zn.z,zn.y,bn.z,0,-bn.x,wn.z,0,-wn.x,zn.z,0,-zn.x,-bn.y,bn.x,0,-wn.y,wn.x,0,-zn.y,zn.x,0];return!_s(t,ri,si,ai,sr)||(t=[1,0,0,0,1,0,0,0,1],!_s(t,ri,si,ai,sr))?!1:(ar.crossVectors(bn,wn),t=[ar.x,ar.y,ar.z],_s(t,ri,si,ai,sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return In.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return this.getCenter(e.center),e.radius=this.getSize(In).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const dn=[new D,new D,new D,new D,new D,new D,new D,new D],In=new D,ys=new Pn,ri=new D,si=new D,ai=new D,bn=new D,wn=new D,zn=new D,Li=new D,sr=new D,ar=new D,Fn=new D;function _s(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Fn.fromArray(s,r);const a=i.x*Math.abs(Fn.x)+i.y*Math.abs(Fn.y)+i.z*Math.abs(Fn.z),c=e.dot(Fn),l=t.dot(Fn),u=n.dot(Fn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const bu=new Pn,Pi=new D,bs=new D;class Qn{constructor(e=new D,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):bu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pi.subVectors(e,this.center);const t=Pi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Pi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pi.copy(e.center).add(bs)),this.expandByPoint(Pi.copy(e.center).sub(bs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const hn=new D,ws=new D,or=new D,Sn=new D,Ss=new D,lr=new D,Ms=new D;class $r{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hn.copy(this.direction).multiplyScalar(t).add(this.origin),hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ws.copy(e).add(t).multiplyScalar(.5),or.copy(t).sub(e).normalize(),Sn.copy(this.origin).sub(ws);const r=e.distanceTo(t)*.5,o=-this.direction.dot(or),a=Sn.dot(this.direction),c=-Sn.dot(or),l=Sn.lengthSq(),u=Math.abs(1-o*o);let d,f,g,x;if(u>0)if(d=o*c-a,f=o*a-c,x=r*u,d>=0)if(f>=-x)if(f<=x){const p=1/u;d*=p,f*=p,g=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*c)+l;else f<=-x?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),g=-d*d+f*(f+2*c)+l):f<=x?(d=0,f=Math.min(Math.max(-r,-c),r),g=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),g=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*c)+l;return n&&n.copy(this.direction).multiplyScalar(d).add(this.origin),i&&i.copy(or).multiplyScalar(f).add(ws),g}intersectSphere(e,t){hn.subVectors(e.center,this.origin);const n=hn.dot(this.direction),i=hn.dot(hn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return a<0&&c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,hn)!==null}intersectTriangle(e,t,n,i,r){Ss.subVectors(t,e),lr.subVectors(n,e),Ms.crossVectors(Ss,lr);let o=this.direction.dot(Ms),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Sn.subVectors(this.origin,e);const c=a*this.direction.dot(lr.crossVectors(Sn,lr));if(c<0)return null;const l=a*this.direction.dot(Ss.cross(Sn));if(l<0||c+l>o)return null;const u=-a*Sn.dot(Ms);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dt{constructor(){dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(e,t,n,i,r,o,a,c,l,u,d,f,g,x,p,h){const b=this.elements;return b[0]=e,b[4]=t,b[8]=n,b[12]=i,b[1]=r,b[5]=o,b[9]=a,b[13]=c,b[2]=l,b[6]=u,b[10]=d,b[14]=f,b[3]=g,b[7]=x,b[11]=p,b[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/oi.setFromMatrixColumn(e,0).length(),r=1/oi.setFromMatrixColumn(e,1).length(),o=1/oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=o*u,g=o*d,x=a*u,p=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=g+x*l,t[5]=f-p*l,t[9]=-a*c,t[2]=p-f*l,t[6]=x+g*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,g=c*d,x=l*u,p=l*d;t[0]=f+p*a,t[4]=x*a-g,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=g*a-x,t[6]=p+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,g=c*d,x=l*u,p=l*d;t[0]=f-p*a,t[4]=-o*d,t[8]=x+g*a,t[1]=g+x*a,t[5]=o*u,t[9]=p-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,g=o*d,x=a*u,p=a*d;t[0]=c*u,t[4]=x*l-g,t[8]=f*l+p,t[1]=c*d,t[5]=p*l+f,t[9]=g*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,g=o*l,x=a*c,p=a*l;t[0]=c*u,t[4]=p-f*d,t[8]=x*d+g,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=g*d+x,t[10]=f-p*d}else if(e.order==="XZY"){const f=o*c,g=o*l,x=a*c,p=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+p,t[5]=o*u,t[9]=g*d-x,t[2]=x*d-g,t[6]=a*u,t[10]=p*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wu,e,Su)}lookAt(e,t,n){const i=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Mn.crossVectors(n,Wt),Mn.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Mn.crossVectors(n,Wt)),Mn.normalize(),cr.crossVectors(Wt,Mn),i[0]=Mn.x,i[4]=cr.x,i[8]=Wt.x,i[1]=Mn.y,i[5]=cr.y,i[9]=Wt.y,i[2]=Mn.z,i[6]=cr.z,i[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],g=n[13],x=n[2],p=n[6],h=n[10],b=n[14],v=n[3],m=n[7],_=n[11],w=n[15],M=i[0],L=i[4],y=i[8],E=i[12],C=i[1],I=i[5],B=i[9],P=i[13],R=i[2],F=i[6],k=i[10],j=i[14],$=i[3],ce=i[7],ae=i[11],Y=i[15];return r[0]=o*M+a*C+c*R+l*$,r[4]=o*L+a*I+c*F+l*ce,r[8]=o*y+a*B+c*k+l*ae,r[12]=o*E+a*P+c*j+l*Y,r[1]=u*M+d*C+f*R+g*$,r[5]=u*L+d*I+f*F+g*ce,r[9]=u*y+d*B+f*k+g*ae,r[13]=u*E+d*P+f*j+g*Y,r[2]=x*M+p*C+h*R+b*$,r[6]=x*L+p*I+h*F+b*ce,r[10]=x*y+p*B+h*k+b*ae,r[14]=x*E+p*P+h*j+b*Y,r[3]=v*M+m*C+_*R+w*$,r[7]=v*L+m*I+_*F+w*ce,r[11]=v*y+m*B+_*k+w*ae,r[15]=v*E+m*P+_*j+w*Y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],g=e[14],x=e[3],p=e[7],h=e[11],b=e[15];return x*(+r*c*d-i*l*d-r*a*f+n*l*f+i*a*g-n*c*g)+p*(+t*c*g-t*l*f+r*o*f-i*o*g+i*l*u-r*c*u)+h*(+t*l*d-t*a*g-r*o*d+n*o*g+r*a*u-n*l*u)+b*(-i*a*u-t*c*d+t*a*f+i*o*d-n*o*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],g=e[11],x=e[12],p=e[13],h=e[14],b=e[15],v=d*h*l-p*f*l+p*c*g-a*h*g-d*c*b+a*f*b,m=x*f*l-u*h*l-x*c*g+o*h*g+u*c*b-o*f*b,_=u*p*l-x*d*l+x*a*g-o*p*g-u*a*b+o*d*b,w=x*d*c-u*p*c-x*a*f+o*p*f+u*a*h-o*d*h,M=t*v+n*m+i*_+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/M;return e[0]=v*L,e[1]=(p*f*r-d*h*r-p*i*g+n*h*g+d*i*b-n*f*b)*L,e[2]=(a*h*r-p*c*r+p*i*l-n*h*l-a*i*b+n*c*b)*L,e[3]=(d*c*r-a*f*r-d*i*l+n*f*l+a*i*g-n*c*g)*L,e[4]=m*L,e[5]=(u*h*r-x*f*r+x*i*g-t*h*g-u*i*b+t*f*b)*L,e[6]=(x*c*r-o*h*r-x*i*l+t*h*l+o*i*b-t*c*b)*L,e[7]=(o*f*r-u*c*r+u*i*l-t*f*l-o*i*g+t*c*g)*L,e[8]=_*L,e[9]=(x*d*r-u*p*r-x*n*g+t*p*g+u*n*b-t*d*b)*L,e[10]=(o*p*r-x*a*r+x*n*l-t*p*l-o*n*b+t*a*b)*L,e[11]=(u*a*r-o*d*r-u*n*l+t*d*l+o*n*g-t*a*g)*L,e[12]=w*L,e[13]=(u*p*i-x*d*i+x*n*f-t*p*f-u*n*h+t*d*h)*L,e[14]=(x*a*i-o*p*i-x*n*c+t*p*c+o*n*h-t*a*h)*L,e[15]=(o*d*i-u*a*i+u*n*c-t*d*c-o*n*f+t*a*f)*L,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,f=r*l,g=r*u,x=r*d,p=o*u,h=o*d,b=a*d,v=c*l,m=c*u,_=c*d,w=n.x,M=n.y,L=n.z;return i[0]=(1-(p+b))*w,i[1]=(g+_)*w,i[2]=(x-m)*w,i[3]=0,i[4]=(g-_)*M,i[5]=(1-(f+b))*M,i[6]=(h+v)*M,i[7]=0,i[8]=(x+m)*L,i[9]=(h-v)*L,i[10]=(1-(f+p))*L,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=oi.set(i[0],i[1],i[2]).length();const o=oi.set(i[4],i[5],i[6]).length(),a=oi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Qt.copy(this);const l=1/r,u=1/o,d=1/a;return Qt.elements[0]*=l,Qt.elements[1]*=l,Qt.elements[2]*=l,Qt.elements[4]*=u,Qt.elements[5]*=u,Qt.elements[6]*=u,Qt.elements[8]*=d,Qt.elements[9]*=d,Qt.elements[10]*=d,t.setFromRotationMatrix(Qt),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o){const a=this.elements,c=2*r/(t-e),l=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f=-(o+r)/(o-r),g=-2*o*r/(o-r);return a[0]=c,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=l,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=f,a[14]=g,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,i,r,o){const a=this.elements,c=1/(t-e),l=1/(n-i),u=1/(o-r),d=(t+e)*c,f=(n+i)*l,g=(o+r)*u;return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-d,a[1]=0,a[5]=2*l,a[9]=0,a[13]=-f,a[2]=0,a[6]=0,a[10]=-2*u,a[14]=-g,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const oi=new D,Qt=new dt,wu=new D(0,0,0),Su=new D(1,1,1),Mn=new D,cr=new D,Wt=new D,uo=new dt,ho=new Zn;class Qi{constructor(e=0,t=0,n=0,i=Qi.DefaultOrder){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],d=i[2],f=i[6],g=i[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ho.setFromEuler(this),this.setFromQuaternion(ho,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}toVector3(){console.error("THREE.Euler: .toVector3() has been removed. Use Vector3.setFromEuler() instead")}}Qi.DefaultOrder="XYZ";Qi.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];class ga{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Mu=0;const fo=new D,li=new Zn,fn=new dt,ur=new D,Ri=new D,Eu=new D,Tu=new Zn,po=new D(1,0,0),mo=new D(0,1,0),go=new D(0,0,1),Au={type:"added"},xo={type:"removed"};class _t extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_t.DefaultUp.clone();const e=new D,t=new Qi,n=new Zn,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dt},normalMatrix:{value:new $t}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=_t.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=_t.DefaultMatrixWorldAutoUpdate,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return li.setFromAxisAngle(e,t),this.quaternion.multiply(li),this}rotateOnWorldAxis(e,t){return li.setFromAxisAngle(e,t),this.quaternion.premultiply(li),this}rotateX(e){return this.rotateOnAxis(po,e)}rotateY(e){return this.rotateOnAxis(mo,e)}rotateZ(e){return this.rotateOnAxis(go,e)}translateOnAxis(e,t){return fo.copy(e).applyQuaternion(this.quaternion),this.position.add(fo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(po,e)}translateY(e){return this.translateOnAxis(mo,e)}translateZ(e){return this.translateOnAxis(go,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ur.copy(e):ur.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ri.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(Ri,ur,this.up):fn.lookAt(ur,Ri,this.up),this.quaternion.setFromRotationMatrix(fn),i&&(fn.extractRotation(i.matrixWorld),li.setFromRotationMatrix(fn),this.quaternion.premultiply(li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Au)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xo)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(xo)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(fn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t){let n=[];this[e]===t&&n.push(this);for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectsByProperty(e,t);o.length>0&&(n=n.concat(o))}return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ri,e,Eu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ri,Tu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++){const r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++){const a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),g=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}_t.DefaultUp=new D(0,1,0);_t.DefaultMatrixAutoUpdate=!0;_t.DefaultMatrixWorldAutoUpdate=!0;const en=new D,pn=new D,Es=new D,mn=new D,ci=new D,ui=new D,vo=new D,Ts=new D,As=new D,Cs=new D;class vn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),en.subVectors(e,t),i.cross(en);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){en.subVectors(i,t),pn.subVectors(n,t),Es.subVectors(e,t);const o=en.dot(en),a=en.dot(pn),c=en.dot(Es),l=pn.dot(pn),u=pn.dot(Es),d=o*l-a*a;if(d===0)return r.set(-2,-1,-1);const f=1/d,g=(l*c-a*u)*f,x=(o*u-a*c)*f;return r.set(1-g-x,x,g)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,mn),mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getUV(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,mn),c.set(0,0),c.addScaledVector(r,mn.x),c.addScaledVector(o,mn.y),c.addScaledVector(a,mn.z),c}static isFrontFacing(e,t,n,i){return en.subVectors(n,t),pn.subVectors(e,t),en.cross(pn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return en.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),en.cross(pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return vn.getUV(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return vn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;ci.subVectors(i,n),ui.subVectors(r,n),Ts.subVectors(e,n);const c=ci.dot(Ts),l=ui.dot(Ts);if(c<=0&&l<=0)return t.copy(n);As.subVectors(e,i);const u=ci.dot(As),d=ui.dot(As);if(u>=0&&d<=u)return t.copy(i);const f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(ci,o);Cs.subVectors(e,r);const g=ci.dot(Cs),x=ui.dot(Cs);if(x>=0&&g<=x)return t.copy(r);const p=g*l-c*x;if(p<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(ui,a);const h=u*x-g*d;if(h<=0&&d-u>=0&&g-x>=0)return vo.subVectors(r,i),a=(d-u)/(d-u+(g-x)),t.copy(i).addScaledVector(vo,a);const b=1/(h+p+f);return o=p*b,a=f*b,t.copy(n).addScaledVector(ci,o).addScaledVector(ui,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let Cu=0;class Rn extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=cn(),this.name="",this.type="Material",this.blending=bi,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Ll,this.blendDst=Pl,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn("THREE.Material: '"+t+"' parameter is undefined.");continue}const i=this[t];if(i===void 0){console.warn("THREE."+this.type+": '"+t+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Vt extends Rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mt=new D,dr=new we;class pt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ea,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXY(t,dr.x,dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ea&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class kl extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ul extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class gt extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Lu=0;const jt=new dt,Ls=new _t,di=new D,qt=new Pn,Di=new Pn,St=new D;class ut extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=cn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Il(e)?Ul:kl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,n){return jt.makeTranslation(e,t,n),this.applyMatrix4(jt),this}scale(e,t,n){return jt.makeScale(e,t,n),this.applyMatrix4(jt),this}lookAt(e){return Ls.lookAt(e),Ls.updateMatrix(),this.applyMatrix4(Ls.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new gt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];qt.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Di.setFromBufferAttribute(a),this.morphTargetsRelative?(St.addVectors(qt.min,Di.min),qt.expandByPoint(St),St.addVectors(qt.max,Di.max),qt.expandByPoint(St)):(qt.expandByPoint(Di.min),qt.expandByPoint(Di.max))}qt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)St.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(St));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)St.fromBufferAttribute(a,l),c&&(di.fromBufferAttribute(e,l),St.add(di)),i=Math.max(i,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pt(new Float32Array(4*a),4));const c=this.getAttribute("tangent").array,l=[],u=[];for(let C=0;C<a;C++)l[C]=new D,u[C]=new D;const d=new D,f=new D,g=new D,x=new we,p=new we,h=new we,b=new D,v=new D;function m(C,I,B){d.fromArray(i,C*3),f.fromArray(i,I*3),g.fromArray(i,B*3),x.fromArray(o,C*2),p.fromArray(o,I*2),h.fromArray(o,B*2),f.sub(d),g.sub(d),p.sub(x),h.sub(x);const P=1/(p.x*h.y-h.x*p.y);isFinite(P)&&(b.copy(f).multiplyScalar(h.y).addScaledVector(g,-p.y).multiplyScalar(P),v.copy(g).multiplyScalar(p.x).addScaledVector(f,-h.x).multiplyScalar(P),l[C].add(b),l[I].add(b),l[B].add(b),u[C].add(v),u[I].add(v),u[B].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:n.length}]);for(let C=0,I=_.length;C<I;++C){const B=_[C],P=B.start,R=B.count;for(let F=P,k=P+R;F<k;F+=3)m(n[F+0],n[F+1],n[F+2])}const w=new D,M=new D,L=new D,y=new D;function E(C){L.fromArray(r,C*3),y.copy(L);const I=l[C];w.copy(I),w.sub(L.multiplyScalar(L.dot(I))).normalize(),M.crossVectors(y,I);const P=M.dot(u[C])<0?-1:1;c[C*4]=w.x,c[C*4+1]=w.y,c[C*4+2]=w.z,c[C*4+3]=P}for(let C=0,I=_.length;C<I;++C){const B=_[C],P=B.start,R=B.count;for(let F=P,k=P+R;F<k;F+=3)E(n[F+0]),E(n[F+1]),E(n[F+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);const i=new D,r=new D,o=new D,a=new D,c=new D,l=new D,u=new D,d=new D;if(e)for(let f=0,g=e.count;f<g;f+=3){const x=e.getX(f+0),p=e.getX(f+1),h=e.getX(f+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,p),o.fromBufferAttribute(t,h),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),l.fromBufferAttribute(n,h),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(p,c.x,c.y,c.z),n.setXYZ(h,l.x,l.y,l.z)}else for(let f=0,g=t.count;f<g;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u);let g=0,x=0;for(let p=0,h=c.length;p<h;p++){a.isInterleavedBufferAttribute?g=c[p]*a.data.stride+a.offset:g=c[p]*u;for(let b=0;b<u;b++)f[x++]=l[g++]}return new pt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ut,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){const f=l[u],g=e(f,n);c.push(g)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){const g=l[d];u.push(g.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],d=r[l];for(let f=0,g=d.length;f<g;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,e.parameters!==void 0&&(this.parameters=Object.assign({},e.parameters)),this}dispose(){this.dispatchEvent({type:"dispose"})}}const yo=new dt,hi=new $r,Ps=new Qn,Ii=new D,zi=new D,Fi=new D,Rs=new D,hr=new D,fr=new we,pr=new we,mr=new we,Ds=new D,gr=new D;class Ye extends _t{constructor(e=new ut,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){hr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],d=r[c];u!==0&&(Rs.fromBufferAttribute(d,e),o?hr.addScaledVector(Rs,u):hr.addScaledVector(Rs.sub(t),u))}t.add(hr)}return this.isSkinnedMesh&&this.boneTransform(e,t),t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Ps.copy(n.boundingSphere),Ps.applyMatrix4(r),e.ray.intersectsSphere(Ps)===!1)||(yo.copy(r).invert(),hi.copy(e.ray).applyMatrix4(yo),n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1))return;let o;const a=n.index,c=n.attributes.position,l=n.attributes.uv,u=n.attributes.uv2,d=n.groups,f=n.drawRange;if(a!==null)if(Array.isArray(i))for(let g=0,x=d.length;g<x;g++){const p=d[g],h=i[p.materialIndex],b=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let m=b,_=v;m<_;m+=3){const w=a.getX(m),M=a.getX(m+1),L=a.getX(m+2);o=xr(this,h,e,hi,l,u,w,M,L),o&&(o.faceIndex=Math.floor(m/3),o.face.materialIndex=p.materialIndex,t.push(o))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,h=x;p<h;p+=3){const b=a.getX(p),v=a.getX(p+1),m=a.getX(p+2);o=xr(this,i,e,hi,l,u,b,v,m),o&&(o.faceIndex=Math.floor(p/3),t.push(o))}}else if(c!==void 0)if(Array.isArray(i))for(let g=0,x=d.length;g<x;g++){const p=d[g],h=i[p.materialIndex],b=Math.max(p.start,f.start),v=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let m=b,_=v;m<_;m+=3){const w=m,M=m+1,L=m+2;o=xr(this,h,e,hi,l,u,w,M,L),o&&(o.faceIndex=Math.floor(m/3),o.face.materialIndex=p.materialIndex,t.push(o))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,h=x;p<h;p+=3){const b=p,v=p+1,m=p+2;o=xr(this,i,e,hi,l,u,b,v,m),o&&(o.faceIndex=Math.floor(p/3),t.push(o))}}}}function Pu(s,e,t,n,i,r,o,a){let c;if(e.side===Et?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Xn,a),c===null)return null;gr.copy(a),gr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(gr);return l<t.near||l>t.far?null:{distance:l,point:gr.clone(),object:s}}function xr(s,e,t,n,i,r,o,a,c){s.getVertexPosition(o,Ii),s.getVertexPosition(a,zi),s.getVertexPosition(c,Fi);const l=Pu(s,e,t,n,Ii,zi,Fi,Ds);if(l){i&&(fr.fromBufferAttribute(i,o),pr.fromBufferAttribute(i,a),mr.fromBufferAttribute(i,c),l.uv=vn.getUV(Ds,Ii,zi,Fi,fr,pr,mr,new we)),r&&(fr.fromBufferAttribute(r,o),pr.fromBufferAttribute(r,a),mr.fromBufferAttribute(r,c),l.uv2=vn.getUV(Ds,Ii,zi,Fi,fr,pr,mr,new we));const u={a:o,b:a,c,normal:new D,materialIndex:0};vn.getNormal(Ii,zi,Fi,u.normal),l.face=u}return l}class er extends ut{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],d=[];let f=0,g=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function x(p,h,b,v,m,_,w,M,L,y,E){const C=_/L,I=w/y,B=_/2,P=w/2,R=M/2,F=L+1,k=y+1;let j=0,$=0;const ce=new D;for(let ae=0;ae<k;ae++){const Y=ae*I-P;for(let W=0;W<F;W++){const oe=W*C-B;ce[p]=oe*v,ce[h]=Y*m,ce[b]=R,l.push(ce.x,ce.y,ce.z),ce[p]=0,ce[h]=0,ce[b]=M>0?1:-1,u.push(ce.x,ce.y,ce.z),d.push(W/L),d.push(1-ae/y),j+=1}}for(let ae=0;ae<y;ae++)for(let Y=0;Y<L;Y++){const W=f+Y+F*ae,oe=f+Y+F*(ae+1),he=f+(Y+1)+F*(ae+1),me=f+(Y+1)+F*ae;c.push(W,oe,me),c.push(oe,he,me),$+=6}a.addGroup(g,$,E),g+=$,f+=j}}static fromJSON(e){return new er(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ai(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ot(s){const e={};for(let t=0;t<s.length;t++){const n=Ai(s[t]);for(const i in n)e[i]=n[i]}return e}function Ru(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Bl(s){return s.getRenderTarget()===null&&s.outputEncoding===lt?kt:$i}const xa={clone:Ai,merge:Ot};var Du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bt extends Rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Du,this.fragmentShader=Iu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ai(e.uniforms),this.uniformsGroups=Ru(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Gl extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Pt extends Gl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Bi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bi*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const fi=-90,pi=1;class zu extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n;const i=new Pt(fi,pi,e,t);i.layers=this.layers,i.up.set(0,1,0),i.lookAt(1,0,0),this.add(i);const r=new Pt(fi,pi,e,t);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(-1,0,0),this.add(r);const o=new Pt(fi,pi,e,t);o.layers=this.layers,o.up.set(0,0,-1),o.lookAt(0,1,0),this.add(o);const a=new Pt(fi,pi,e,t);a.layers=this.layers,a.up.set(0,0,1),a.lookAt(0,-1,0),this.add(a);const c=new Pt(fi,pi,e,t);c.layers=this.layers,c.up.set(0,1,0),c.lookAt(0,0,1),this.add(c);const l=new Pt(fi,pi,e,t);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,-1),this.add(l)}update(e,t){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[i,r,o,a,c,l]=this.children,u=e.getRenderTarget(),d=e.toneMapping,f=e.xr.enabled;e.toneMapping=_n,e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,i),e.setRenderTarget(n,1),e.render(t,r),e.setRenderTarget(n,2),e.render(t,o),e.setRenderTarget(n,3),e.render(t,a),e.setRenderTarget(n,4),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5),e.render(t,l),e.setRenderTarget(u),e.toneMapping=d,e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Vl extends Ut{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Mi,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Fu extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Vl(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new er(5,5,5),r=new Bt({name:"CubemapFromEquirect",uniforms:Ai(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Et,blending:Ln});r.uniforms.tEquirect.value=t;const o=new Ye(i,r),a=t.minFilter;return t.minFilter===qi&&(t.minFilter=Yt),new zu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Is=new D,Ou=new D,Nu=new $t;class Nn{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Is.subVectors(n,t).cross(Ou.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){const n=e.delta(Is),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(n).multiplyScalar(r).add(e.start)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Nu.getNormalMatrix(e),i=this.coplanarPoint(Is).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mi=new Qn,vr=new D;class va{constructor(e=new Nn,t=new Nn,n=new Nn,i=new Nn,r=new Nn,o=new Nn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){const t=this.planes,n=e.elements,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],u=n[6],d=n[7],f=n[8],g=n[9],x=n[10],p=n[11],h=n[12],b=n[13],v=n[14],m=n[15];return t[0].setComponents(a-i,d-c,p-f,m-h).normalize(),t[1].setComponents(a+i,d+c,p+f,m+h).normalize(),t[2].setComponents(a+r,d+l,p+g,m+b).normalize(),t[3].setComponents(a-r,d-l,p-g,m-b).normalize(),t[4].setComponents(a-o,d-u,p-x,m-v).normalize(),t[5].setComponents(a+o,d+u,p+x,m+v).normalize(),this}intersectsObject(e){const t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSprite(e){return mi.center.set(0,0,0),mi.radius=.7071067811865476,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(vr.x=i.normal.x>0?e.max.x:e.min.x,vr.y=i.normal.y>0?e.max.y:e.min.y,vr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(vr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Hl(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ku(s,e){const t=e.isWebGL2,n=new WeakMap;function i(l,u){const d=l.array,f=l.usage,g=s.createBuffer();s.bindBuffer(u,g),s.bufferData(u,d,f),l.onUploadCallback();let x;if(d instanceof Float32Array)x=5126;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)x=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=5123;else if(d instanceof Int16Array)x=5122;else if(d instanceof Uint32Array)x=5125;else if(d instanceof Int32Array)x=5124;else if(d instanceof Int8Array)x=5120;else if(d instanceof Uint8Array)x=5121;else if(d instanceof Uint8ClampedArray)x=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version}}function r(l,u,d){const f=u.array,g=u.updateRange;s.bindBuffer(d,l),g.count===-1?s.bufferSubData(d,0,f):(t?s.bufferSubData(d,g.offset*f.BYTES_PER_ELEMENT,f,g.offset,g.count):s.bufferSubData(d,g.offset*f.BYTES_PER_ELEMENT,f.subarray(g.offset,g.offset+g.count)),g.count=-1),u.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=n.get(l);u&&(s.deleteBuffer(u.buffer),n.delete(l))}function c(l,u){if(l.isGLBufferAttribute){const f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const d=n.get(l);d===void 0?n.set(l,i(l,u)):d.version<l.version&&(r(d.buffer,l,u),d.version=l.version)}return{get:o,remove:a,update:c}}class jr extends ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,d=e/a,f=t/c,g=[],x=[],p=[],h=[];for(let b=0;b<u;b++){const v=b*f-o;for(let m=0;m<l;m++){const _=m*d-r;x.push(_,-v,0),p.push(0,0,1),h.push(m/a),h.push(1-b/c)}}for(let b=0;b<c;b++)for(let v=0;v<a;v++){const m=v+l*b,_=v+l*(b+1),w=v+1+l*(b+1),M=v+1+l*b;g.push(m,_,M),g.push(_,w,M)}this.setIndex(g),this.setAttribute("position",new gt(x,3)),this.setAttribute("normal",new gt(p,3)),this.setAttribute("uv",new gt(h,2))}static fromJSON(e){return new jr(e.width,e.height,e.widthSegments,e.heightSegments)}}var Uu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,Bu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gu=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Vu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qu="vec3 transformed = vec3( position );",Xu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$u=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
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
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float roughness ) {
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
#ifdef USE_IRIDESCENCE
	vec3 BRDF_GGX_Iridescence( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float iridescence, const in vec3 iridescenceFresnel, const in float roughness ) {
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = mix( F_Schlick( f0, f90, dotVH ), iridescenceFresnel, iridescence );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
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
float G_BlinnPhong_Implicit( ) {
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
#endif`,ju=`#ifdef USE_IRIDESCENCE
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
		float R21 = R12;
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
#endif`,Yu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = dFdx( surf_pos.xyz );
		vec3 vSigmaY = dFdy( surf_pos.xyz );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,rd=`#define PI 3.141592653589793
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}`,sd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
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
#endif`,ad=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,od=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ld=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,cd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",hd=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fd=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,pd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,md=`#ifdef USE_ENVMAP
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
#endif`,gd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xd=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wd=`#ifdef USE_GRADIENTMAP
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
}`,Sd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Md=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Td=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ad=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
	#if defined ( PHYSICALLY_CORRECT_LIGHTS )
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#else
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#endif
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
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight light ) {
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
	void getPointLightInfo( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometry.position;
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
	void getSpotLightInfo( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometry.position;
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
#endif`,Cd=`#if defined( USE_ENVMAP )
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
#endif`,Ld=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Id=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULARINTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vUv ).a;
		#endif
		#ifdef USE_SPECULARCOLORMAP
			specularColorFactor *= texture2D( specularColorMap, vUv ).rgb;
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
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEENCOLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEENROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vUv ).a;
	#endif
#endif`,zd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
};
vec3 clearcoatSpecular = vec3( 0.0 );
vec3 sheenSpecular = vec3( 0.0 );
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
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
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
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecular += ccIrradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.clearcoatNormal, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * BRDF_Sheen( directLight.direction, geometry.viewDir, geometry.normal, material.sheenColor, material.sheenRoughness );
	#endif
	#ifdef USE_IRIDESCENCE
		reflectedLight.directSpecular += irradiance * BRDF_GGX_Iridescence( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness );
	#else
		reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.roughness );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecular += clearcoatRadiance * EnvironmentBRDF( geometry.clearcoatNormal, geometry.viewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * material.sheenColor * IBLSheenBRDF( geometry.normal, geometry.viewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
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
}`,Fd=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef USE_CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometry.viewDir ) );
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
		getPointLightInfo( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getSpotLightInfo( spotLight, geometry, directLight );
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalLightInfo( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Od=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometry.normal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getIBLRadiance( geometry.viewDir, geometry.normal, material.roughness );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,kd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ud=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Gd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Vd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$d=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jd=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Zd=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Jd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Kd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;`,Qd=`#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( - vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,eh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,th=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ih=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif`,rh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,sh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,ah=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,oh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ch=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}`,uh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ph=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,xh=`#if NUM_SPOT_LIGHT_COORDS > 0
  uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
  varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,vh=`#if defined( USE_SHADOWMAP ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#if NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SPOT_LIGHT_COORDS > 0 || NUM_POINT_LIGHT_SHADOWS > 0
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		vec4 shadowWorldPosition;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
		vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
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
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
		vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
	#endif
#endif`,yh=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,_h=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bh=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,wh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sh=`#ifdef USE_SKINNING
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
#endif`,Mh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Th=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ah=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ch=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmission = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmission.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmission.rgb, material.transmission );
#endif`,Lh=`#ifdef USE_TRANSMISSION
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
		float framebufferLod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		#ifdef texture2DLodEXT
			return texture2DLodEXT( transmissionSamplerMap, fragCoord.xy, framebufferLod );
		#else
			return texture2D( transmissionSamplerMap, fragCoord.xy, framebufferLod );
		#endif
	}
	vec3 applyVolumeAttenuation( const in vec3 radiance, const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return radiance;
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance * radiance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 attenuatedColor = applyVolumeAttenuation( transmittedLight.rgb, length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		return vec4( ( 1.0 - F ) * attenuatedColor * diffuseColor, transmittedLight.a );
	}
#endif`,Ph=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,Rh=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,Dh=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,Ih=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,zh=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,Fh=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,Oh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Nh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kh=`uniform sampler2D t2D;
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
	#include <encodings_fragment>
}`,Uh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bh=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Gh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Hh=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,Wh=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,qh=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,Xh=`#define DISTANCE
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
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,$h=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Yh=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zh=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jh=`#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,Kh=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qh=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,ef=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,nf=`#define MATCAP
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
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}`,sf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,af=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,of=`#define PHONG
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
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,cf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULARINTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
	#ifdef USE_SPECULARCOLORMAP
		uniform sampler2D specularColorMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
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
	#ifdef USE_SHEENCOLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEENROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <bsdfs>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecular;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + clearcoatSpecular * material.clearcoat;
	#endif
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,df=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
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
}`,ff=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pf=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,gf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,xf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,Je={alphamap_fragment:Uu,alphamap_pars_fragment:Bu,alphatest_fragment:Gu,alphatest_pars_fragment:Vu,aomap_fragment:Hu,aomap_pars_fragment:Wu,begin_vertex:qu,beginnormal_vertex:Xu,bsdfs:$u,iridescence_fragment:ju,bumpmap_pars_fragment:Yu,clipping_planes_fragment:Zu,clipping_planes_pars_fragment:Ju,clipping_planes_pars_vertex:Ku,clipping_planes_vertex:Qu,color_fragment:ed,color_pars_fragment:td,color_pars_vertex:nd,color_vertex:id,common:rd,cube_uv_reflection_fragment:sd,defaultnormal_vertex:ad,displacementmap_pars_vertex:od,displacementmap_vertex:ld,emissivemap_fragment:cd,emissivemap_pars_fragment:ud,encodings_fragment:dd,encodings_pars_fragment:hd,envmap_fragment:fd,envmap_common_pars_fragment:pd,envmap_pars_fragment:md,envmap_pars_vertex:gd,envmap_physical_pars_fragment:Cd,envmap_vertex:xd,fog_vertex:vd,fog_pars_vertex:yd,fog_fragment:_d,fog_pars_fragment:bd,gradientmap_pars_fragment:wd,lightmap_fragment:Sd,lightmap_pars_fragment:Md,lights_lambert_fragment:Ed,lights_lambert_pars_fragment:Td,lights_pars_begin:Ad,lights_toon_fragment:Ld,lights_toon_pars_fragment:Pd,lights_phong_fragment:Rd,lights_phong_pars_fragment:Dd,lights_physical_fragment:Id,lights_physical_pars_fragment:zd,lights_fragment_begin:Fd,lights_fragment_maps:Od,lights_fragment_end:Nd,logdepthbuf_fragment:kd,logdepthbuf_pars_fragment:Ud,logdepthbuf_pars_vertex:Bd,logdepthbuf_vertex:Gd,map_fragment:Vd,map_pars_fragment:Hd,map_particle_fragment:Wd,map_particle_pars_fragment:qd,metalnessmap_fragment:Xd,metalnessmap_pars_fragment:$d,morphcolor_vertex:jd,morphnormal_vertex:Yd,morphtarget_pars_vertex:Zd,morphtarget_vertex:Jd,normal_fragment_begin:Kd,normal_fragment_maps:Qd,normal_pars_fragment:eh,normal_pars_vertex:th,normal_vertex:nh,normalmap_pars_fragment:ih,clearcoat_normal_fragment_begin:rh,clearcoat_normal_fragment_maps:sh,clearcoat_pars_fragment:ah,iridescence_pars_fragment:oh,output_fragment:lh,packing:ch,premultiplied_alpha_fragment:uh,project_vertex:dh,dithering_fragment:hh,dithering_pars_fragment:fh,roughnessmap_fragment:ph,roughnessmap_pars_fragment:mh,shadowmap_pars_fragment:gh,shadowmap_pars_vertex:xh,shadowmap_vertex:vh,shadowmask_pars_fragment:yh,skinbase_vertex:_h,skinning_pars_vertex:bh,skinning_vertex:wh,skinnormal_vertex:Sh,specularmap_fragment:Mh,specularmap_pars_fragment:Eh,tonemapping_fragment:Th,tonemapping_pars_fragment:Ah,transmission_fragment:Ch,transmission_pars_fragment:Lh,uv_pars_fragment:Ph,uv_pars_vertex:Rh,uv_vertex:Dh,uv2_pars_fragment:Ih,uv2_pars_vertex:zh,uv2_vertex:Fh,worldpos_vertex:Oh,background_vert:Nh,background_frag:kh,backgroundCube_vert:Uh,backgroundCube_frag:Bh,cube_vert:Gh,cube_frag:Vh,depth_vert:Hh,depth_frag:Wh,distanceRGBA_vert:qh,distanceRGBA_frag:Xh,equirect_vert:$h,equirect_frag:jh,linedashed_vert:Yh,linedashed_frag:Zh,meshbasic_vert:Jh,meshbasic_frag:Kh,meshlambert_vert:Qh,meshlambert_frag:ef,meshmatcap_vert:tf,meshmatcap_frag:nf,meshnormal_vert:rf,meshnormal_frag:sf,meshphong_vert:af,meshphong_frag:of,meshphysical_vert:lf,meshphysical_frag:cf,meshtoon_vert:uf,meshtoon_frag:df,points_vert:hf,points_frag:ff,shadow_vert:pf,shadow_frag:mf,sprite_vert:gf,sprite_frag:xf},Ce={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new $t},uv2Transform:{value:new $t},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new $t}}},Gt={basic:{uniforms:Ot([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Ot([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new je(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Ot([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Ot([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Ot([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new je(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Ot([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Ot([Ce.points,Ce.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Ot([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Ot([Ce.common,Ce.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Ot([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Ot([Ce.sprite,Ce.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Ot([Ce.common,Ce.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Ot([Ce.lights,Ce.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Gt.physical={uniforms:Ot([Gt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new we(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const yr={r:0,b:0,g:0};function vf(s,e,t,n,i,r,o){const a=new je(0);let c=r===!0?0:1,l,u,d=null,f=0,g=null;function x(h,b){let v=!1,m=b.isScene===!0?b.background:null;m&&m.isTexture&&(m=(b.backgroundBlurriness>0?t:e).get(m));const _=s.xr,w=_.getSession&&_.getSession();w&&w.environmentBlendMode==="additive"&&(m=null),m===null?p(a,c):m&&m.isColor&&(p(m,1),v=!0),(s.autoClear||v)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),m&&(m.isCubeTexture||m.mapping===Xr)?(u===void 0&&(u=new Ye(new er(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:Ai(Gt.backgroundCube.uniforms),vertexShader:Gt.backgroundCube.vertexShader,fragmentShader:Gt.backgroundCube.fragmentShader,side:Et,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,L,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=m,u.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.toneMapped=m.encoding!==lt,(d!==m||f!==m.version||g!==s.toneMapping)&&(u.material.needsUpdate=!0,d=m,f=m.version,g=s.toneMapping),u.layers.enableAll(),h.unshift(u,u.geometry,u.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ye(new jr(2,2),new Bt({name:"BackgroundMaterial",uniforms:Ai(Gt.background.uniforms),vertexShader:Gt.background.vertexShader,fragmentShader:Gt.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=m.encoding!==lt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(d!==m||f!==m.version||g!==s.toneMapping)&&(l.material.needsUpdate=!0,d=m,f=m.version,g=s.toneMapping),l.layers.enableAll(),h.unshift(l,l.geometry,l.material,0,0,null))}function p(h,b){h.getRGB(yr,Bl(s)),n.buffers.color.setClear(yr.r,yr.g,yr.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(h,b=1){a.set(h),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(h){c=h,p(a,c)},render:x}}function yf(s,e,t,n){const i=s.getParameter(34921),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=h(null);let l=c,u=!1;function d(R,F,k,j,$){let ce=!1;if(o){const ae=p(j,k,F);l!==ae&&(l=ae,g(l.object)),ce=b(R,j,k,$),ce&&v(R,j,k,$)}else{const ae=F.wireframe===!0;(l.geometry!==j.id||l.program!==k.id||l.wireframe!==ae)&&(l.geometry=j.id,l.program=k.id,l.wireframe=ae,ce=!0)}$!==null&&t.update($,34963),(ce||u)&&(u=!1,y(R,F,k,j),$!==null&&s.bindBuffer(34963,t.get($).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function g(R){return n.isWebGL2?s.bindVertexArray(R):r.bindVertexArrayOES(R)}function x(R){return n.isWebGL2?s.deleteVertexArray(R):r.deleteVertexArrayOES(R)}function p(R,F,k){const j=k.wireframe===!0;let $=a[R.id];$===void 0&&($={},a[R.id]=$);let ce=$[F.id];ce===void 0&&(ce={},$[F.id]=ce);let ae=ce[j];return ae===void 0&&(ae=h(f()),ce[j]=ae),ae}function h(R){const F=[],k=[],j=[];for(let $=0;$<i;$++)F[$]=0,k[$]=0,j[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:j,object:R,attributes:{},index:null}}function b(R,F,k,j){const $=l.attributes,ce=F.attributes;let ae=0;const Y=k.getAttributes();for(const W in Y)if(Y[W].location>=0){const he=$[W];let me=ce[W];if(me===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(me=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(me=R.instanceColor)),he===void 0||he.attribute!==me||me&&he.data!==me.data)return!0;ae++}return l.attributesNum!==ae||l.index!==j}function v(R,F,k,j){const $={},ce=F.attributes;let ae=0;const Y=k.getAttributes();for(const W in Y)if(Y[W].location>=0){let he=ce[W];he===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(he=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(he=R.instanceColor));const me={};me.attribute=he,he&&he.data&&(me.data=he.data),$[W]=me,ae++}l.attributes=$,l.attributesNum=ae,l.index=j}function m(){const R=l.newAttributes;for(let F=0,k=R.length;F<k;F++)R[F]=0}function _(R){w(R,0)}function w(R,F){const k=l.newAttributes,j=l.enabledAttributes,$=l.attributeDivisors;k[R]=1,j[R]===0&&(s.enableVertexAttribArray(R),j[R]=1),$[R]!==F&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,F),$[R]=F)}function M(){const R=l.newAttributes,F=l.enabledAttributes;for(let k=0,j=F.length;k<j;k++)F[k]!==R[k]&&(s.disableVertexAttribArray(k),F[k]=0)}function L(R,F,k,j,$,ce){n.isWebGL2===!0&&(k===5124||k===5125)?s.vertexAttribIPointer(R,F,k,$,ce):s.vertexAttribPointer(R,F,k,j,$,ce)}function y(R,F,k,j){if(n.isWebGL2===!1&&(R.isInstancedMesh||j.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();const $=j.attributes,ce=k.getAttributes(),ae=F.defaultAttributeValues;for(const Y in ce){const W=ce[Y];if(W.location>=0){let oe=$[Y];if(oe===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(oe=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(oe=R.instanceColor)),oe!==void 0){const he=oe.normalized,me=oe.itemSize,V=t.get(oe);if(V===void 0)continue;const Se=V.buffer,xe=V.type,De=V.bytesPerElement;if(oe.isInterleavedBufferAttribute){const be=oe.data,Ne=be.stride,K=oe.offset;if(be.isInstancedInterleavedBuffer){for(let J=0;J<W.locationSize;J++)w(W.location+J,be.meshPerAttribute);R.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let J=0;J<W.locationSize;J++)_(W.location+J);s.bindBuffer(34962,Se);for(let J=0;J<W.locationSize;J++)L(W.location+J,me/W.locationSize,xe,he,Ne*De,(K+me/W.locationSize*J)*De)}else{if(oe.isInstancedBufferAttribute){for(let be=0;be<W.locationSize;be++)w(W.location+be,oe.meshPerAttribute);R.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let be=0;be<W.locationSize;be++)_(W.location+be);s.bindBuffer(34962,Se);for(let be=0;be<W.locationSize;be++)L(W.location+be,me/W.locationSize,xe,he,me*De,me/W.locationSize*be*De)}}else if(ae!==void 0){const he=ae[Y];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(W.location,he);break;case 3:s.vertexAttrib3fv(W.location,he);break;case 4:s.vertexAttrib4fv(W.location,he);break;default:s.vertexAttrib1fv(W.location,he)}}}}M()}function E(){B();for(const R in a){const F=a[R];for(const k in F){const j=F[k];for(const $ in j)x(j[$].object),delete j[$];delete F[k]}delete a[R]}}function C(R){if(a[R.id]===void 0)return;const F=a[R.id];for(const k in F){const j=F[k];for(const $ in j)x(j[$].object),delete j[$];delete F[k]}delete a[R.id]}function I(R){for(const F in a){const k=a[F];if(k[R.id]===void 0)continue;const j=k[R.id];for(const $ in j)x(j[$].object),delete j[$];delete k[R.id]}}function B(){P(),u=!0,l!==c&&(l=c,g(l.object))}function P(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:B,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:m,enableAttribute:_,disableUnusedAttributes:M}}function _f(s,e,t,n){const i=n.isWebGL2;let r;function o(l){r=l}function a(l,u){s.drawArrays(r,l,u),t.update(u,r,1)}function c(l,u,d){if(d===0)return;let f,g;if(i)f=s,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,l,u,d),t.update(u,r,d)}this.setMode=o,this.render=a,this.renderInstances=c}function bf(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(L){if(L==="highp"){if(s.getShaderPrecisionFormat(35633,36338).precision>0&&s.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";L="mediump"}return L==="mediump"&&s.getShaderPrecisionFormat(35633,36337).precision>0&&s.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext<"u"&&s instanceof WebGL2ComputeRenderingContext;let a=t.precision!==void 0?t.precision:"highp";const c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);const l=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,d=s.getParameter(34930),f=s.getParameter(35660),g=s.getParameter(3379),x=s.getParameter(34076),p=s.getParameter(34921),h=s.getParameter(36347),b=s.getParameter(36348),v=s.getParameter(36349),m=f>0,_=o||e.has("OES_texture_float"),w=m&&_,M=o?s.getParameter(36183):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:h,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:m,floatFragmentTextures:_,floatVertexTextures:w,maxSamples:M}}function wf(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Nn,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f,g){const x=d.length!==0||f||n!==0||i;return i=f,t=u(d,g,0),n=d.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1,l()},this.setState=function(d,f,g){const x=d.clippingPlanes,p=d.clipIntersection,h=d.clipShadows,b=s.get(d);if(!i||x===null||x.length===0||r&&!h)r?u(null):l();else{const v=r?0:n,m=v*4;let _=b.clippingState||null;c.value=_,_=u(x,f,m,g);for(let w=0;w!==m;++w)_[w]=t[w];b.clippingState=_,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,g,x){const p=d!==null?d.length:0;let h=null;if(p!==0){if(h=c.value,x!==!0||h===null){const b=g+p*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(h===null||h.length<b)&&(h=new Float32Array(b));for(let m=0,_=g;m!==p;++m,_+=4)o.copy(d[m]).applyMatrix4(v,a),o.normal.toArray(h,_),h[_+3]=o.constant}c.value=h,c.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,h}}function Sf(s){let e=new WeakMap;function t(o,a){return a===Vr?o.mapping=Mi:a===Js&&(o.mapping=Ei),o}function n(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const a=o.mapping;if(a===Vr||a===Js)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Fu(c.height/2);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Wl extends Gl{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const vi=4,_o=[.125,.215,.35,.446,.526,.582],Un=20,zs=new Wl,bo=new je;let Fs=null;const kn=(1+Math.sqrt(5))/2,gi=1/kn,wo=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,kn,gi),new D(0,kn,-gi),new D(gi,0,kn),new D(-gi,0,kn),new D(kn,gi,0),new D(-kn,gi,0)];class So{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Fs=this._renderer.getRenderTarget(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=To(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fs),e.scissorTest=!1,_r(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mi||e.mapping===Ei?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fs=this._renderer.getRenderTarget();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:Xi,format:nn,encoding:jn,depthBuffer:!1},i=Mo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mo(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mf(r)),this._blurMaterial=Ef(r,e,t)}return i}_compileMaterial(e){const t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,zs)}_sceneToCubeUV(e,t,n,i){const a=new Pt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(bo),u.toneMapping=_n,u.autoClear=!1;const g=new Vt({name:"PMREM.Background",side:Et,depthWrite:!1,depthTest:!1}),x=new Ye(new er,g);let p=!1;const h=e.background;h?h.isColor&&(g.color.copy(h),e.background=null,p=!0):(g.color.copy(bo),p=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(a.up.set(0,c[b],0),a.lookAt(l[b],0,0)):v===1?(a.up.set(0,0,c[b]),a.lookAt(0,l[b],0)):(a.up.set(0,c[b],0),a.lookAt(0,0,l[b]));const m=this._cubeSize;_r(i,v*m,b>2?m:0,m,m),u.setRenderTarget(i),p&&u.render(x,a),u.render(e,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=h}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Mi||e.mapping===Ei;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=To()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eo());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;_r(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,zs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=wo[(i-1)%wo.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Ye(this._lodPlanes[i],l),f=l.uniforms,g=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Un-1),p=r/x,h=isFinite(r)?1+Math.floor(u*p):Un;h>Un&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Un}`);const b=[];let v=0;for(let L=0;L<Un;++L){const y=L/p,E=Math.exp(-y*y/2);b.push(E),L===0?v+=E:L<h&&(v+=2*E)}for(let L=0;L<b.length;L++)b[L]=b[L]/v;f.envMap.value=e.texture,f.samples.value=h,f.weights.value=b,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:m}=this;f.dTheta.value=x,f.mipInt.value=m-n;const _=this._sizeLods[i],w=3*_*(i>m-vi?i-m+vi:0),M=4*(this._cubeSize-_);_r(t,w,M,3*_,2*_),c.setRenderTarget(t),c.render(d,zs)}}function Mf(s){const e=[],t=[],n=[];let i=s;const r=s-vi+1+_o.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-vi?c=_o[o-s+vi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],g=6,x=6,p=3,h=2,b=1,v=new Float32Array(p*x*g),m=new Float32Array(h*x*g),_=new Float32Array(b*x*g);for(let M=0;M<g;M++){const L=M%3*2/3-1,y=M>2?0:-1,E=[L,y,0,L+2/3,y,0,L+2/3,y+1,0,L,y,0,L+2/3,y+1,0,L,y+1,0];v.set(E,p*x*M),m.set(f,h*x*M);const C=[M,M,M,M,M,M];_.set(C,b*x*M)}const w=new ut;w.setAttribute("position",new pt(v,p)),w.setAttribute("uv",new pt(m,h)),w.setAttribute("faceIndex",new pt(_,b)),e.push(w),i>vi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Mo(s,e,t){const n=new Yn(s,e,t);return n.texture.mapping=Xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Ef(s,e,t){const n=new Float32Array(Un),i=new D(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:Un,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ya(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Eo(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ya(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function To(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function ya(){return`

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
	`}function Tf(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Vr||c===Js,u=c===Mi||c===Ei;if(l||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new So(s)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{const d=a.image;if(l&&d&&d.height>0||u&&d&&i(d)){t===null&&(t=new So(s));const f=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Af(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Cf(s,e,t,n){const i={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete i[f.id];const g=r.get(f);g&&(e.remove(g),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(d){const f=d.attributes;for(const x in f)e.update(f[x],34962);const g=d.morphAttributes;for(const x in g){const p=g[x];for(let h=0,b=p.length;h<b;h++)e.update(p[h],34962)}}function l(d){const f=[],g=d.index,x=d.attributes.position;let p=0;if(g!==null){const v=g.array;p=g.version;for(let m=0,_=v.length;m<_;m+=3){const w=v[m+0],M=v[m+1],L=v[m+2];f.push(w,M,M,L,L,w)}}else{const v=x.array;p=x.version;for(let m=0,_=v.length/3-1;m<_;m+=3){const w=m+0,M=m+1,L=m+2;f.push(w,M,M,L,L,w)}}const h=new(Il(f)?Ul:kl)(f,1);h.version=p;const b=r.get(d);b&&e.remove(b),r.set(d,h)}function u(d){const f=r.get(d);if(f){const g=d.index;g!==null&&f.version<g.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function Lf(s,e,t,n){const i=n.isWebGL2;let r;function o(f){r=f}let a,c;function l(f){a=f.type,c=f.bytesPerElement}function u(f,g){s.drawElements(r,g,a,f*c),t.update(g,r,1)}function d(f,g,x){if(x===0)return;let p,h;if(i)p=s,h="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),h="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[h](r,g,a,f*c,x),t.update(g,r,x)}this.setMode=o,this.setIndex=l,this.render=u,this.renderInstances=d}function Pf(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case 4:t.triangles+=a*(r/3);break;case 1:t.lines+=a*(r/2);break;case 3:t.lines+=a*(r-1);break;case 2:t.lines+=a*r;break;case 0:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Rf(s,e){return s[0]-e[0]}function Df(s,e){return Math.abs(e[1])-Math.abs(s[1])}function If(s,e,t){const n={},i=new Float32Array(8),r=new WeakMap,o=new tt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,u,d,f){const g=l.morphTargetInfluences;if(e.isWebGL2===!0){const x=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,p=x!==void 0?x.length:0;let h=r.get(u);if(h===void 0||h.count!==p){let F=function(){P.dispose(),r.delete(u),u.removeEventListener("dispose",F)};h!==void 0&&h.texture.dispose();const m=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,w=u.morphAttributes.color!==void 0,M=u.morphAttributes.position||[],L=u.morphAttributes.normal||[],y=u.morphAttributes.color||[];let E=0;m===!0&&(E=1),_===!0&&(E=2),w===!0&&(E=3);let C=u.attributes.position.count*E,I=1;C>e.maxTextureSize&&(I=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const B=new Float32Array(C*I*4*p),P=new Nl(B,C,I,p);P.type=Vn,P.needsUpdate=!0;const R=E*4;for(let k=0;k<p;k++){const j=M[k],$=L[k],ce=y[k],ae=C*I*4*k;for(let Y=0;Y<j.count;Y++){const W=Y*R;m===!0&&(o.fromBufferAttribute(j,Y),B[ae+W+0]=o.x,B[ae+W+1]=o.y,B[ae+W+2]=o.z,B[ae+W+3]=0),_===!0&&(o.fromBufferAttribute($,Y),B[ae+W+4]=o.x,B[ae+W+5]=o.y,B[ae+W+6]=o.z,B[ae+W+7]=0),w===!0&&(o.fromBufferAttribute(ce,Y),B[ae+W+8]=o.x,B[ae+W+9]=o.y,B[ae+W+10]=o.z,B[ae+W+11]=ce.itemSize===4?o.w:1)}}h={count:p,texture:P,size:new we(C,I)},r.set(u,h),u.addEventListener("dispose",F)}let b=0;for(let m=0;m<g.length;m++)b+=g[m];const v=u.morphTargetsRelative?1:1-b;f.getUniforms().setValue(s,"morphTargetBaseInfluence",v),f.getUniforms().setValue(s,"morphTargetInfluences",g),f.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}else{const x=g===void 0?0:g.length;let p=n[u.id];if(p===void 0||p.length!==x){p=[];for(let _=0;_<x;_++)p[_]=[_,0];n[u.id]=p}for(let _=0;_<x;_++){const w=p[_];w[0]=_,w[1]=g[_]}p.sort(Df);for(let _=0;_<8;_++)_<x&&p[_][1]?(a[_][0]=p[_][0],a[_][1]=p[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Rf);const h=u.morphAttributes.position,b=u.morphAttributes.normal;let v=0;for(let _=0;_<8;_++){const w=a[_],M=w[0],L=w[1];M!==Number.MAX_SAFE_INTEGER&&L?(h&&u.getAttribute("morphTarget"+_)!==h[M]&&u.setAttribute("morphTarget"+_,h[M]),b&&u.getAttribute("morphNormal"+_)!==b[M]&&u.setAttribute("morphNormal"+_,b[M]),i[_]=L,v+=L):(h&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),b&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),i[_]=0)}const m=u.morphTargetsRelative?1:1-v;f.getUniforms().setValue(s,"morphTargetBaseInfluence",m),f.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function zf(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,d=e.get(c,u);return i.get(d)!==l&&(e.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),t.update(c.instanceMatrix,34962),c.instanceColor!==null&&t.update(c.instanceColor,34962)),d}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const ql=new Ut,Xl=new Nl,$l=new _u,jl=new Vl,Ao=[],Co=[],Lo=new Float32Array(16),Po=new Float32Array(9),Ro=new Float32Array(4);function Ci(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Ao[i];if(r===void 0&&(r=new Float32Array(i),Ao[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function bt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function wt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Yr(s,e){let t=Co[e];t===void 0&&(t=new Int32Array(e),Co[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Ff(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Of(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;s.uniform2fv(this.addr,e),wt(t,e)}}function Nf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;s.uniform3fv(this.addr,e),wt(t,e)}}function kf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;s.uniform4fv(this.addr,e),wt(t,e)}}function Uf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(bt(t,n))return;Ro.set(n),s.uniformMatrix2fv(this.addr,!1,Ro),wt(t,n)}}function Bf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(bt(t,n))return;Po.set(n),s.uniformMatrix3fv(this.addr,!1,Po),wt(t,n)}}function Gf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(bt(t,n))return;Lo.set(n),s.uniformMatrix4fv(this.addr,!1,Lo),wt(t,n)}}function Vf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Hf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;s.uniform2iv(this.addr,e),wt(t,e)}}function Wf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;s.uniform3iv(this.addr,e),wt(t,e)}}function qf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;s.uniform4iv(this.addr,e),wt(t,e)}}function Xf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function $f(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;s.uniform2uiv(this.addr,e),wt(t,e)}}function jf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;s.uniform3uiv(this.addr,e),wt(t,e)}}function Yf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;s.uniform4uiv(this.addr,e),wt(t,e)}}function Zf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2D(e||ql,i)}function Jf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||$l,i)}function Kf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||jl,i)}function Qf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Xl,i)}function ep(s){switch(s){case 5126:return Ff;case 35664:return Of;case 35665:return Nf;case 35666:return kf;case 35674:return Uf;case 35675:return Bf;case 35676:return Gf;case 5124:case 35670:return Vf;case 35667:case 35671:return Hf;case 35668:case 35672:return Wf;case 35669:case 35673:return qf;case 5125:return Xf;case 36294:return $f;case 36295:return jf;case 36296:return Yf;case 35678:case 36198:case 36298:case 36306:case 35682:return Zf;case 35679:case 36299:case 36307:return Jf;case 35680:case 36300:case 36308:case 36293:return Kf;case 36289:case 36303:case 36311:case 36292:return Qf}}function tp(s,e){s.uniform1fv(this.addr,e)}function np(s,e){const t=Ci(e,this.size,2);s.uniform2fv(this.addr,t)}function ip(s,e){const t=Ci(e,this.size,3);s.uniform3fv(this.addr,t)}function rp(s,e){const t=Ci(e,this.size,4);s.uniform4fv(this.addr,t)}function sp(s,e){const t=Ci(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ap(s,e){const t=Ci(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function op(s,e){const t=Ci(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function lp(s,e){s.uniform1iv(this.addr,e)}function cp(s,e){s.uniform2iv(this.addr,e)}function up(s,e){s.uniform3iv(this.addr,e)}function dp(s,e){s.uniform4iv(this.addr,e)}function hp(s,e){s.uniform1uiv(this.addr,e)}function fp(s,e){s.uniform2uiv(this.addr,e)}function pp(s,e){s.uniform3uiv(this.addr,e)}function mp(s,e){s.uniform4uiv(this.addr,e)}function gp(s,e,t){const n=this.cache,i=e.length,r=Yr(t,i);bt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||ql,r[o])}function xp(s,e,t){const n=this.cache,i=e.length,r=Yr(t,i);bt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||$l,r[o])}function vp(s,e,t){const n=this.cache,i=e.length,r=Yr(t,i);bt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||jl,r[o])}function yp(s,e,t){const n=this.cache,i=e.length,r=Yr(t,i);bt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Xl,r[o])}function _p(s){switch(s){case 5126:return tp;case 35664:return np;case 35665:return ip;case 35666:return rp;case 35674:return sp;case 35675:return ap;case 35676:return op;case 5124:case 35670:return lp;case 35667:case 35671:return cp;case 35668:case 35672:return up;case 35669:case 35673:return dp;case 5125:return hp;case 36294:return fp;case 36295:return pp;case 36296:return mp;case 35678:case 36198:case 36298:case 36306:case 35682:return gp;case 35679:case 36299:case 36307:return xp;case 35680:case 36300:case 36308:case 36293:return vp;case 36289:case 36303:case 36311:case 36292:return yp}}class bp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.setValue=ep(t.type)}}class wp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.size=t.size,this.setValue=_p(t.type)}}class Sp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Os=/(\w+)(\])?(\[|\.)?/g;function Do(s,e){s.seq.push(e),s.map[e.id]=e}function Mp(s,e,t){const n=s.name,i=n.length;for(Os.lastIndex=0;;){const r=Os.exec(n),o=Os.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Do(t,l===void 0?new bp(a,s,e):new wp(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Sp(a),Do(t,d)),t=d}}}class kr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,35718);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Mp(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Io(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}let Ep=0;function Tp(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Ap(s){switch(s){case jn:return["Linear","( value )"];case lt:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",s),["Linear","( value )"]}}function zo(s,e,t){const n=s.getShaderParameter(e,35713),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Tp(s.getShaderSource(e),o)}else return i}function Cp(s,e){const t=Ap(e);return"vec4 "+s+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function Lp(s,e){let t;switch(e){case zc:t="Linear";break;case Fc:t="Reinhard";break;case Oc:t="OptimizedCineon";break;case Nc:t="ACESFilmic";break;case kc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Pp(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.tangentSpaceNormalMap||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ui).join(`
`)}function Rp(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dp(s,e){const t={},n=s.getProgramParameter(e,35721);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===35674&&(a=2),r.type===35675&&(a=3),r.type===35676&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ui(s){return s!==""}function Fo(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Oo(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ip=/^[ \t]*#include +<([\w\d./]+)>/gm;function ia(s){return s.replace(Ip,zp)}function zp(s,e){const t=Je[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return ia(t)}const Fp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function No(s){return s.replace(Fp,Op)}function Op(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ko(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Np(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Cl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===hc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ni&&(e="SHADOWMAP_TYPE_VSM"),e}function kp(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Mi:case Ei:e="ENVMAP_TYPE_CUBE";break;case Xr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Up(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ei:e="ENVMAP_MODE_REFRACTION";break}return e}function Bp(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case fa:e="ENVMAP_BLENDING_MULTIPLY";break;case Dc:e="ENVMAP_BLENDING_MIX";break;case Ic:e="ENVMAP_BLENDING_ADD";break}return e}function Gp(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Vp(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Np(t),l=kp(t),u=Up(t),d=Bp(t),f=Gp(t),g=t.isWebGL2?"":Pp(t),x=Rp(r),p=i.createProgram();let h,b,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=[x].filter(Ui).join(`
`),h.length>0&&(h+=`
`),b=[g,x].filter(Ui).join(`
`),b.length>0&&(b+=`
`)):(h=[ko(t),"#define SHADER_NAME "+t.shaderName,x,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ui).join(`
`),b=[g,ko(t),"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_n?"#define TONE_MAPPING":"",t.toneMapping!==_n?Je.tonemapping_pars_fragment:"",t.toneMapping!==_n?Lp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.encodings_pars_fragment,Cp("linearToOutputTexel",t.outputEncoding),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ui).join(`
`)),o=ia(o),o=Fo(o,t),o=Oo(o,t),a=ia(a),a=Fo(a,t),a=Oo(a,t),o=No(o),a=No(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,b=["#define varying in",t.glslVersion===oo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);const m=v+h+o,_=v+b+a,w=Io(i,35633,m),M=Io(i,35632,_);if(i.attachShader(p,w),i.attachShader(p,M),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p),s.debug.checkShaderErrors){const E=i.getProgramInfoLog(p).trim(),C=i.getShaderInfoLog(w).trim(),I=i.getShaderInfoLog(M).trim();let B=!0,P=!0;if(i.getProgramParameter(p,35714)===!1){B=!1;const R=zo(i,w,"vertex"),F=zo(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,35715)+`

Program Info Log: `+E+`
`+R+`
`+F)}else E!==""?console.warn("THREE.WebGLProgram: Program Info Log:",E):(C===""||I==="")&&(P=!1);P&&(this.diagnostics={runnable:B,programLog:E,vertexShader:{log:C,prefix:h},fragmentShader:{log:I,prefix:b}})}i.deleteShader(w),i.deleteShader(M);let L;this.getUniforms=function(){return L===void 0&&(L=new kr(i,p)),L};let y;return this.getAttributes=function(){return y===void 0&&(y=Dp(i,p)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.name=t.shaderName,this.id=Ep++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=M,this}let Hp=0;class Wp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new qp(e),t.set(e,n)),n}}class qp{constructor(e){this.id=Hp++,this.code=e,this.usedTimes=0}}function Xp(s,e,t,n,i,r,o){const a=new ga,c=new Wp,l=[],u=i.isWebGL2,d=i.logarithmicDepthBuffer,f=i.vertexTextures;let g=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y,E,C,I,B){const P=I.fog,R=B.geometry,F=y.isMeshStandardMaterial?I.environment:null,k=(y.isMeshStandardMaterial?t:e).get(y.envMap||F),j=k&&k.mapping===Xr?k.image.height:null,$=x[y.type];y.precision!==null&&(g=i.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));const ce=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ae=ce!==void 0?ce.length:0;let Y=0;R.morphAttributes.position!==void 0&&(Y=1),R.morphAttributes.normal!==void 0&&(Y=2),R.morphAttributes.color!==void 0&&(Y=3);let W,oe,he,me;if($){const Ne=Gt[$];W=Ne.vertexShader,oe=Ne.fragmentShader}else W=y.vertexShader,oe=y.fragmentShader,c.update(y),he=c.getVertexShaderID(y),me=c.getFragmentShaderID(y);const V=s.getRenderTarget(),Se=y.alphaTest>0,xe=y.clearcoat>0,De=y.iridescence>0;return{isWebGL2:u,shaderID:$,shaderName:y.type,vertexShader:W,fragmentShader:oe,defines:y.defines,customVertexShaderID:he,customFragmentShaderID:me,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,instancing:B.isInstancedMesh===!0,instancingColor:B.isInstancedMesh===!0&&B.instanceColor!==null,supportsVertexTextures:f,outputEncoding:V===null?s.outputEncoding:V.isXRRenderTarget===!0?V.texture.encoding:jn,map:!!y.map,matcap:!!y.matcap,envMap:!!k,envMapMode:k&&k.mapping,envMapCubeUVHeight:j,lightMap:!!y.lightMap,aoMap:!!y.aoMap,emissiveMap:!!y.emissiveMap,bumpMap:!!y.bumpMap,normalMap:!!y.normalMap,objectSpaceNormalMap:y.normalMapType===iu,tangentSpaceNormalMap:y.normalMapType===pa,decodeVideoTexture:!!y.map&&y.map.isVideoTexture===!0&&y.map.encoding===lt,clearcoat:xe,clearcoatMap:xe&&!!y.clearcoatMap,clearcoatRoughnessMap:xe&&!!y.clearcoatRoughnessMap,clearcoatNormalMap:xe&&!!y.clearcoatNormalMap,iridescence:De,iridescenceMap:De&&!!y.iridescenceMap,iridescenceThicknessMap:De&&!!y.iridescenceThicknessMap,displacementMap:!!y.displacementMap,roughnessMap:!!y.roughnessMap,metalnessMap:!!y.metalnessMap,specularMap:!!y.specularMap,specularIntensityMap:!!y.specularIntensityMap,specularColorMap:!!y.specularColorMap,opaque:y.transparent===!1&&y.blending===bi,alphaMap:!!y.alphaMap,alphaTest:Se,gradientMap:!!y.gradientMap,sheen:y.sheen>0,sheenColorMap:!!y.sheenColorMap,sheenRoughnessMap:!!y.sheenRoughnessMap,transmission:y.transmission>0,transmissionMap:!!y.transmissionMap,thicknessMap:!!y.thicknessMap,combine:y.combine,vertexTangents:!!y.normalMap&&!!R.attributes.tangent,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,vertexUvs:!!y.map||!!y.bumpMap||!!y.normalMap||!!y.specularMap||!!y.alphaMap||!!y.emissiveMap||!!y.roughnessMap||!!y.metalnessMap||!!y.clearcoatMap||!!y.clearcoatRoughnessMap||!!y.clearcoatNormalMap||!!y.iridescenceMap||!!y.iridescenceThicknessMap||!!y.displacementMap||!!y.transmissionMap||!!y.thicknessMap||!!y.specularIntensityMap||!!y.specularColorMap||!!y.sheenColorMap||!!y.sheenRoughnessMap,uvsVertexOnly:!(y.map||y.bumpMap||y.normalMap||y.specularMap||y.alphaMap||y.emissiveMap||y.roughnessMap||y.metalnessMap||y.clearcoatNormalMap||y.iridescenceMap||y.iridescenceThicknessMap||y.transmission>0||y.transmissionMap||y.thicknessMap||y.specularIntensityMap||y.specularColorMap||y.sheen>0||y.sheenColorMap||y.sheenRoughnessMap)&&!!y.displacementMap,fog:!!P,useFog:y.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:!!y.flatShading,sizeAttenuation:y.sizeAttenuation,logarithmicDepthBuffer:d,skinning:B.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Y,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:y.toneMapped?s.toneMapping:_n,physicallyCorrectLights:s.physicallyCorrectLights,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Tn,flipSided:y.side===Et,useDepthPacking:!!y.depthPacking,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:y.extensions&&y.extensions.derivatives,extensionFragDepth:y.extensions&&y.extensions.fragDepth,extensionDrawBuffers:y.extensions&&y.extensions.drawBuffers,extensionShaderTextureLOD:y.extensions&&y.extensions.shaderTextureLOD,rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),customProgramCacheKey:y.customProgramCacheKey()}}function h(y){const E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)E.push(C),E.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(b(E,y),v(E,y),E.push(s.outputEncoding)),E.push(y.customProgramCacheKey),E.join()}function b(y,E){y.push(E.precision),y.push(E.outputEncoding),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.combine),y.push(E.vertexUvs),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function v(y,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.map&&a.enable(4),E.matcap&&a.enable(5),E.envMap&&a.enable(6),E.lightMap&&a.enable(7),E.aoMap&&a.enable(8),E.emissiveMap&&a.enable(9),E.bumpMap&&a.enable(10),E.normalMap&&a.enable(11),E.objectSpaceNormalMap&&a.enable(12),E.tangentSpaceNormalMap&&a.enable(13),E.clearcoat&&a.enable(14),E.clearcoatMap&&a.enable(15),E.clearcoatRoughnessMap&&a.enable(16),E.clearcoatNormalMap&&a.enable(17),E.iridescence&&a.enable(18),E.iridescenceMap&&a.enable(19),E.iridescenceThicknessMap&&a.enable(20),E.displacementMap&&a.enable(21),E.specularMap&&a.enable(22),E.roughnessMap&&a.enable(23),E.metalnessMap&&a.enable(24),E.gradientMap&&a.enable(25),E.alphaMap&&a.enable(26),E.alphaTest&&a.enable(27),E.vertexColors&&a.enable(28),E.vertexAlphas&&a.enable(29),E.vertexUvs&&a.enable(30),E.vertexTangents&&a.enable(31),E.uvsVertexOnly&&a.enable(32),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.physicallyCorrectLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.specularIntensityMap&&a.enable(15),E.specularColorMap&&a.enable(16),E.transmission&&a.enable(17),E.transmissionMap&&a.enable(18),E.thicknessMap&&a.enable(19),E.sheen&&a.enable(20),E.sheenColorMap&&a.enable(21),E.sheenRoughnessMap&&a.enable(22),E.decodeVideoTexture&&a.enable(23),E.opaque&&a.enable(24),y.push(a.mask)}function m(y){const E=x[y.type];let C;if(E){const I=Gt[E];C=xa.clone(I.uniforms)}else C=y.uniforms;return C}function _(y,E){let C;for(let I=0,B=l.length;I<B;I++){const P=l[I];if(P.cacheKey===E){C=P,++C.usedTimes;break}}return C===void 0&&(C=new Vp(s,E,y,r),l.push(C)),C}function w(y){if(--y.usedTimes===0){const E=l.indexOf(y);l[E]=l[l.length-1],l.pop(),y.destroy()}}function M(y){c.remove(y)}function L(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:m,acquireProgram:_,releaseProgram:w,releaseShaderCache:M,programs:l,dispose:L}}function $p(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function jp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Uo(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Bo(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d,f,g,x,p,h){let b=s[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:g,groupOrder:x,renderOrder:d.renderOrder,z:p,group:h},s[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=g,b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=p,b.group=h),e++,b}function a(d,f,g,x,p,h){const b=o(d,f,g,x,p,h);g.transmission>0?n.push(b):g.transparent===!0?i.push(b):t.push(b)}function c(d,f,g,x,p,h){const b=o(d,f,g,x,p,h);g.transmission>0?n.unshift(b):g.transparent===!0?i.unshift(b):t.unshift(b)}function l(d,f){t.length>1&&t.sort(d||jp),n.length>1&&n.sort(f||Uo),i.length>1&&i.sort(f||Uo)}function u(){for(let d=e,f=s.length;d<f;d++){const g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function Yp(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Bo,s.set(n,[o])):i>=r.length?(o=new Bo,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Zp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new je};break;case"SpotLight":t={position:new D,direction:new D,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function Jp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Kp=0;function Qp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function em(s,e){const t=new Zp,n=Jp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let u=0;u<9;u++)i.probe.push(new D);const r=new D,o=new dt,a=new dt;function c(u,d){let f=0,g=0,x=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let p=0,h=0,b=0,v=0,m=0,_=0,w=0,M=0,L=0,y=0;u.sort(Qp);const E=d!==!0?Math.PI:1;for(let I=0,B=u.length;I<B;I++){const P=u[I],R=P.color,F=P.intensity,k=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=R.r*F*E,g+=R.g*F*E,x+=R.b*F*E;else if(P.isLightProbe)for(let $=0;$<9;$++)i.probe[$].addScaledVector(P.sh.coefficients[$],F);else if(P.isDirectionalLight){const $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity*E),P.castShadow){const ce=P.shadow,ae=n.get(P);ae.shadowBias=ce.bias,ae.shadowNormalBias=ce.normalBias,ae.shadowRadius=ce.radius,ae.shadowMapSize=ce.mapSize,i.directionalShadow[p]=ae,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=P.shadow.matrix,_++}i.directional[p]=$,p++}else if(P.isSpotLight){const $=t.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(R).multiplyScalar(F*E),$.distance=k,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[b]=$;const ce=P.shadow;if(P.map&&(i.spotLightMap[L]=P.map,L++,ce.updateMatrices(P),P.castShadow&&y++),i.spotLightMatrix[b]=ce.matrix,P.castShadow){const ae=n.get(P);ae.shadowBias=ce.bias,ae.shadowNormalBias=ce.normalBias,ae.shadowRadius=ce.radius,ae.shadowMapSize=ce.mapSize,i.spotShadow[b]=ae,i.spotShadowMap[b]=j,M++}b++}else if(P.isRectAreaLight){const $=t.get(P);$.color.copy(R).multiplyScalar(F),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[v]=$,v++}else if(P.isPointLight){const $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity*E),$.distance=P.distance,$.decay=P.decay,P.castShadow){const ce=P.shadow,ae=n.get(P);ae.shadowBias=ce.bias,ae.shadowNormalBias=ce.normalBias,ae.shadowRadius=ce.radius,ae.shadowMapSize=ce.mapSize,ae.shadowCameraNear=ce.camera.near,ae.shadowCameraFar=ce.camera.far,i.pointShadow[h]=ae,i.pointShadowMap[h]=j,i.pointShadowMatrix[h]=P.shadow.matrix,w++}i.point[h]=$,h++}else if(P.isHemisphereLight){const $=t.get(P);$.skyColor.copy(P.color).multiplyScalar(F*E),$.groundColor.copy(P.groundColor).multiplyScalar(F*E),i.hemi[m]=$,m++}}v>0&&(e.isWebGL2||s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=g,i.ambient[2]=x;const C=i.hash;(C.directionalLength!==p||C.pointLength!==h||C.spotLength!==b||C.rectAreaLength!==v||C.hemiLength!==m||C.numDirectionalShadows!==_||C.numPointShadows!==w||C.numSpotShadows!==M||C.numSpotMaps!==L)&&(i.directional.length=p,i.spot.length=b,i.rectArea.length=v,i.point.length=h,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=M+L-y,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=y,C.directionalLength=p,C.pointLength=h,C.spotLength=b,C.rectAreaLength=v,C.hemiLength=m,C.numDirectionalShadows=_,C.numPointShadows=w,C.numSpotShadows=M,C.numSpotMaps=L,i.version=Kp++)}function l(u,d){let f=0,g=0,x=0,p=0,h=0;const b=d.matrixWorldInverse;for(let v=0,m=u.length;v<m;v++){const _=u[v];if(_.isDirectionalLight){const w=i.directional[f];w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(b),f++}else if(_.isSpotLight){const w=i.spot[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(b),w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(b),x++}else if(_.isRectAreaLight){const w=i.rectArea[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(b),a.identity(),o.copy(_.matrixWorld),o.premultiply(b),a.extractRotation(o),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){const w=i.point[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(b),g++}else if(_.isHemisphereLight){const w=i.hemi[h];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(b),h++}}}return{setup:c,setupView:l,state:i}}function Go(s,e){const t=new em(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(d){n.push(d)}function a(d){i.push(d)}function c(d){t.setup(n,d)}function l(d){t.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function tm(s,e){let t=new WeakMap;function n(r,o=0){const a=t.get(r);let c;return a===void 0?(c=new Go(s,e),t.set(r,[c])):o>=a.length?(c=new Go(s,e),a.push(c)):c=a[o],c}function i(){t=new WeakMap}return{get:n,dispose:i}}class nm extends Rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class im extends Rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new D,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const rm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sm=`uniform sampler2D shadow_pass;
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
}`;function am(s,e,t){let n=new va;const i=new we,r=new we,o=new tt,a=new nm({depthPacking:nu}),c=new im,l={},u=t.maxTextureSize,d={0:Et,1:Xn,2:Tn},f=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:rm,fragmentShader:sm}),g=f.clone();g.defines.HORIZONTAL_PASS=1;const x=new ut;x.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new Ye(x,f),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cl,this.render=function(_,w,M){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||_.length===0)return;const L=s.getRenderTarget(),y=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),C=s.state;C.setBlending(Ln),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);for(let I=0,B=_.length;I<B;I++){const P=_[I],R=P.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;i.copy(R.mapSize);const F=R.getFrameExtents();if(i.multiply(F),r.copy(R.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/F.x),i.x=r.x*F.x,R.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/F.y),i.y=r.y*F.y,R.mapSize.y=r.y)),R.map===null){const j=this.type!==Ni?{minFilter:Nt,magFilter:Nt}:{};R.map=new Yn(i.x,i.y,j),R.map.texture.name=P.name+".shadowMap",R.camera.updateProjectionMatrix()}s.setRenderTarget(R.map),s.clear();const k=R.getViewportCount();for(let j=0;j<k;j++){const $=R.getViewport(j);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),C.viewport(o),R.updateMatrices(P,j),n=R.getFrustum(),m(w,M,R.camera,P,this.type)}R.isPointLightShadow!==!0&&this.type===Ni&&b(R,M),R.needsUpdate=!1}h.needsUpdate=!1,s.setRenderTarget(L,y,E)};function b(_,w){const M=e.update(p);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,g.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Yn(i.x,i.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(w,null,M,f,p,null),g.uniforms.shadow_pass.value=_.mapPass.texture,g.uniforms.resolution.value=_.mapSize,g.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(w,null,M,g,p,null)}function v(_,w,M,L,y,E){let C=null;const I=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)C=I;else if(C=M.isPointLight===!0?c:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const B=C.uuid,P=w.uuid;let R=l[B];R===void 0&&(R={},l[B]=R);let F=R[P];F===void 0&&(F=C.clone(),R[P]=F),C=F}return C.visible=w.visible,C.wireframe=w.wireframe,E===Ni?C.side=w.shadowSide!==null?w.shadowSide:w.side:C.side=w.shadowSide!==null?w.shadowSide:d[w.side],C.alphaMap=w.alphaMap,C.alphaTest=w.alphaTest,C.map=w.map,C.clipShadows=w.clipShadows,C.clippingPlanes=w.clippingPlanes,C.clipIntersection=w.clipIntersection,C.displacementMap=w.displacementMap,C.displacementScale=w.displacementScale,C.displacementBias=w.displacementBias,C.wireframeLinewidth=w.wireframeLinewidth,C.linewidth=w.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0&&(C.referencePosition.setFromMatrixPosition(M.matrixWorld),C.nearDistance=L,C.farDistance=y),C}function m(_,w,M,L,y){if(_.visible===!1)return;if(_.layers.test(w.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&y===Ni)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);const I=e.update(_),B=_.material;if(Array.isArray(B)){const P=I.groups;for(let R=0,F=P.length;R<F;R++){const k=P[R],j=B[k.materialIndex];if(j&&j.visible){const $=v(_,j,L,M.near,M.far,y);s.renderBufferDirect(M,null,I,$,_,k)}}}else if(B.visible){const P=v(_,B,L,M.near,M.far,y);s.renderBufferDirect(M,null,I,P,_,null)}}const C=_.children;for(let I=0,B=C.length;I<B;I++)m(C[I],w,M,L,y)}}function om(s,e,t){const n=t.isWebGL2;function i(){let U=!1;const N=new tt;let G=null;const te=new tt(0,0,0,0);return{setMask:function(ge){G!==ge&&!U&&(s.colorMask(ge,ge,ge,ge),G=ge)},setLocked:function(ge){U=ge},setClear:function(ge,Ae,Ve,Qe,st){st===!0&&(ge*=Qe,Ae*=Qe,Ve*=Qe),N.set(ge,Ae,Ve,Qe),te.equals(N)===!1&&(s.clearColor(ge,Ae,Ve,Qe),te.copy(N))},reset:function(){U=!1,G=null,te.set(-1,0,0,0)}}}function r(){let U=!1,N=null,G=null,te=null;return{setTest:function(ge){ge?Se(2929):xe(2929)},setMask:function(ge){N!==ge&&!U&&(s.depthMask(ge),N=ge)},setFunc:function(ge){if(G!==ge){switch(ge){case Ec:s.depthFunc(512);break;case Tc:s.depthFunc(519);break;case Ac:s.depthFunc(513);break;case Zs:s.depthFunc(515);break;case Cc:s.depthFunc(514);break;case Lc:s.depthFunc(518);break;case Pc:s.depthFunc(516);break;case Rc:s.depthFunc(517);break;default:s.depthFunc(515)}G=ge}},setLocked:function(ge){U=ge},setClear:function(ge){te!==ge&&(s.clearDepth(ge),te=ge)},reset:function(){U=!1,N=null,G=null,te=null}}}function o(){let U=!1,N=null,G=null,te=null,ge=null,Ae=null,Ve=null,Qe=null,st=null;return{setTest:function($e){U||($e?Se(2960):xe(2960))},setMask:function($e){N!==$e&&!U&&(s.stencilMask($e),N=$e)},setFunc:function($e,at,it){(G!==$e||te!==at||ge!==it)&&(s.stencilFunc($e,at,it),G=$e,te=at,ge=it)},setOp:function($e,at,it){(Ae!==$e||Ve!==at||Qe!==it)&&(s.stencilOp($e,at,it),Ae=$e,Ve=at,Qe=it)},setLocked:function($e){U=$e},setClear:function($e){st!==$e&&(s.clearStencil($e),st=$e)},reset:function(){U=!1,N=null,G=null,te=null,ge=null,Ae=null,Ve=null,Qe=null,st=null}}}const a=new i,c=new r,l=new o,u=new WeakMap,d=new WeakMap;let f={},g={},x=new WeakMap,p=[],h=null,b=!1,v=null,m=null,_=null,w=null,M=null,L=null,y=null,E=!1,C=null,I=null,B=null,P=null,R=null;const F=s.getParameter(35661);let k=!1,j=0;const $=s.getParameter(7938);$.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec($)[1]),k=j>=1):$.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),k=j>=2);let ce=null,ae={};const Y=s.getParameter(3088),W=s.getParameter(2978),oe=new tt().fromArray(Y),he=new tt().fromArray(W);function me(U,N,G){const te=new Uint8Array(4),ge=s.createTexture();s.bindTexture(U,ge),s.texParameteri(U,10241,9728),s.texParameteri(U,10240,9728);for(let Ae=0;Ae<G;Ae++)s.texImage2D(N+Ae,0,6408,1,1,0,6408,5121,te);return ge}const V={};V[3553]=me(3553,3553,1),V[34067]=me(34067,34069,6),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Se(2929),c.setFunc(Zs),ve(!1),ke(za),Se(2884),ye(Ln);function Se(U){f[U]!==!0&&(s.enable(U),f[U]=!0)}function xe(U){f[U]!==!1&&(s.disable(U),f[U]=!1)}function De(U,N){return g[U]!==N?(s.bindFramebuffer(U,N),g[U]=N,n&&(U===36009&&(g[36160]=N),U===36160&&(g[36009]=N)),!0):!1}function be(U,N){let G=p,te=!1;if(U)if(G=x.get(N),G===void 0&&(G=[],x.set(N,G)),U.isWebGLMultipleRenderTargets){const ge=U.texture;if(G.length!==ge.length||G[0]!==36064){for(let Ae=0,Ve=ge.length;Ae<Ve;Ae++)G[Ae]=36064+Ae;G.length=ge.length,te=!0}}else G[0]!==36064&&(G[0]=36064,te=!0);else G[0]!==1029&&(G[0]=1029,te=!0);te&&(t.isWebGL2?s.drawBuffers(G):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(G))}function Ne(U){return h!==U?(s.useProgram(U),h=U,!0):!1}const K={[xi]:32774,[pc]:32778,[mc]:32779};if(n)K[Na]=32775,K[ka]=32776;else{const U=e.get("EXT_blend_minmax");U!==null&&(K[Na]=U.MIN_EXT,K[ka]=U.MAX_EXT)}const J={[gc]:0,[xc]:1,[vc]:768,[Ll]:770,[Mc]:776,[wc]:774,[_c]:772,[yc]:769,[Pl]:771,[Sc]:775,[bc]:773};function ye(U,N,G,te,ge,Ae,Ve,Qe){if(U===Ln){b===!0&&(xe(3042),b=!1);return}if(b===!1&&(Se(3042),b=!0),U!==fc){if(U!==v||Qe!==E){if((m!==xi||M!==xi)&&(s.blendEquation(32774),m=xi,M=xi),Qe)switch(U){case bi:s.blendFuncSeparate(1,771,1,771);break;case ln:s.blendFunc(1,1);break;case Fa:s.blendFuncSeparate(0,769,0,1);break;case Oa:s.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case bi:s.blendFuncSeparate(770,771,1,771);break;case ln:s.blendFunc(770,1);break;case Fa:s.blendFuncSeparate(0,769,0,1);break;case Oa:s.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,w=null,L=null,y=null,v=U,E=Qe}return}ge=ge||N,Ae=Ae||G,Ve=Ve||te,(N!==m||ge!==M)&&(s.blendEquationSeparate(K[N],K[ge]),m=N,M=ge),(G!==_||te!==w||Ae!==L||Ve!==y)&&(s.blendFuncSeparate(J[G],J[te],J[Ae],J[Ve]),_=G,w=te,L=Ae,y=Ve),v=U,E=!1}function Me(U,N){U.side===Tn?xe(2884):Se(2884);let G=U.side===Et;N&&(G=!G),ve(G),U.blending===bi&&U.transparent===!1?ye(Ln):ye(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.premultipliedAlpha),c.setFunc(U.depthFunc),c.setTest(U.depthTest),c.setMask(U.depthWrite),a.setMask(U.colorWrite);const te=U.stencilWrite;l.setTest(te),te&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),fe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Se(32926):xe(32926)}function ve(U){C!==U&&(U?s.frontFace(2304):s.frontFace(2305),C=U)}function ke(U){U!==uc?(Se(2884),U!==I&&(U===za?s.cullFace(1029):U===dc?s.cullFace(1028):s.cullFace(1032))):xe(2884),I=U}function Ie(U){U!==B&&(k&&s.lineWidth(U),B=U)}function fe(U,N,G){U?(Se(32823),(P!==N||R!==G)&&(s.polygonOffset(N,G),P=N,R=G)):xe(32823)}function Oe(U){U?Se(3089):xe(3089)}function Be(U){U===void 0&&(U=33984+F-1),ce!==U&&(s.activeTexture(U),ce=U)}function A(U,N,G){G===void 0&&(ce===null?G=33984+F-1:G=ce);let te=ae[G];te===void 0&&(te={type:void 0,texture:void 0},ae[G]=te),(te.type!==U||te.texture!==N)&&(ce!==G&&(s.activeTexture(G),ce=G),s.bindTexture(U,N||V[U]),te.type=U,te.texture=N)}function S(){const U=ae[ce];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ze(U){oe.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),oe.copy(U))}function Pe(U){he.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),he.copy(U))}function Ue(U,N){let G=d.get(N);G===void 0&&(G=new WeakMap,d.set(N,G));let te=G.get(U);te===void 0&&(te=s.getUniformBlockIndex(N,U.name),G.set(U,te))}function Xe(U,N){const te=d.get(N).get(U);u.get(N)!==te&&(s.uniformBlockBinding(N,te,U.__bindingPointIndex),u.set(N,te))}function nt(){s.disable(3042),s.disable(2884),s.disable(2929),s.disable(32823),s.disable(3089),s.disable(2960),s.disable(32926),s.blendEquation(32774),s.blendFunc(1,0),s.blendFuncSeparate(1,0,1,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(513),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(519,0,4294967295),s.stencilOp(7680,7680,7680),s.clearStencil(0),s.cullFace(1029),s.frontFace(2305),s.polygonOffset(0,0),s.activeTexture(33984),s.bindFramebuffer(36160,null),n===!0&&(s.bindFramebuffer(36009,null),s.bindFramebuffer(36008,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},ce=null,ae={},g={},x=new WeakMap,p=[],h=null,b=!1,v=null,m=null,_=null,w=null,M=null,L=null,y=null,E=!1,C=null,I=null,B=null,P=null,R=null,oe.set(0,0,s.canvas.width,s.canvas.height),he.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Se,disable:xe,bindFramebuffer:De,drawBuffers:be,useProgram:Ne,setBlending:ye,setMaterial:Me,setFlipSided:ve,setCullFace:ke,setLineWidth:Ie,setPolygonOffset:fe,setScissorTest:Oe,activeTexture:Be,bindTexture:A,unbindTexture:S,compressedTexImage2D:Z,compressedTexImage3D:le,texImage2D:Re,texImage3D:Le,updateUBOMapping:Ue,uniformBlockBinding:Xe,texStorage2D:ee,texStorage3D:Ee,texSubImage2D:ue,texSubImage3D:pe,compressedTexSubImage2D:O,compressedTexSubImage3D:ie,scissor:ze,viewport:Pe,reset:nt}}function lm(s,e,t,n,i,r,o){const a=i.isWebGL2,c=i.maxTextures,l=i.maxCubemapSize,u=i.maxTextureSize,d=i.maxSamples,f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new WeakMap;let p;const h=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,S){return b?new OffscreenCanvas(A,S):ji("canvas")}function m(A,S,Z,le){let ue=1;if((A.width>le||A.height>le)&&(ue=le/Math.max(A.width,A.height)),ue<1||S===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){const pe=S?Wr:Math.floor,O=pe(ue*A.width),ie=pe(ue*A.height);p===void 0&&(p=v(O,ie));const ee=Z?v(O,ie):p;return ee.width=O,ee.height=ie,ee.getContext("2d").drawImage(A,0,0,O,ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+O+"x"+ie+")."),ee}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function _(A){return na(A.width)&&na(A.height)}function w(A){return a?!1:A.wrapS!==tn||A.wrapT!==tn||A.minFilter!==Nt&&A.minFilter!==Yt}function M(A,S){return A.generateMipmaps&&S&&A.minFilter!==Nt&&A.minFilter!==Yt}function L(A){s.generateMipmap(A)}function y(A,S,Z,le,ue=!1){if(a===!1)return S;if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pe=S;return S===6403&&(Z===5126&&(pe=33326),Z===5131&&(pe=33325),Z===5121&&(pe=33321)),S===33319&&(Z===5126&&(pe=33328),Z===5131&&(pe=33327),Z===5121&&(pe=33323)),S===6408&&(Z===5126&&(pe=34836),Z===5131&&(pe=34842),Z===5121&&(pe=le===lt&&ue===!1?35907:32856),Z===32819&&(pe=32854),Z===32820&&(pe=32855)),(pe===33325||pe===33326||pe===33327||pe===33328||pe===34842||pe===34836)&&e.get("EXT_color_buffer_float"),pe}function E(A,S,Z){return M(A,Z)===!0||A.isFramebufferTexture&&A.minFilter!==Nt&&A.minFilter!==Yt?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function C(A){return A===Nt||A===Ua||A===ls?9728:9729}function I(A){const S=A.target;S.removeEventListener("dispose",I),P(S),S.isVideoTexture&&x.delete(S)}function B(A){const S=A.target;S.removeEventListener("dispose",B),F(S)}function P(A){const S=n.get(A);if(S.__webglInit===void 0)return;const Z=A.source,le=h.get(Z);if(le){const ue=le[S.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&R(A),Object.keys(le).length===0&&h.delete(Z)}n.remove(A)}function R(A){const S=n.get(A);s.deleteTexture(S.__webglTexture);const Z=A.source,le=h.get(Z);delete le[S.__cacheKey],o.memory.textures--}function F(A){const S=A.texture,Z=n.get(A),le=n.get(S);if(le.__webglTexture!==void 0&&(s.deleteTexture(le.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++)s.deleteFramebuffer(Z.__webglFramebuffer[ue]),Z.__webglDepthbuffer&&s.deleteRenderbuffer(Z.__webglDepthbuffer[ue]);else{if(s.deleteFramebuffer(Z.__webglFramebuffer),Z.__webglDepthbuffer&&s.deleteRenderbuffer(Z.__webglDepthbuffer),Z.__webglMultisampledFramebuffer&&s.deleteFramebuffer(Z.__webglMultisampledFramebuffer),Z.__webglColorRenderbuffer)for(let ue=0;ue<Z.__webglColorRenderbuffer.length;ue++)Z.__webglColorRenderbuffer[ue]&&s.deleteRenderbuffer(Z.__webglColorRenderbuffer[ue]);Z.__webglDepthRenderbuffer&&s.deleteRenderbuffer(Z.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let ue=0,pe=S.length;ue<pe;ue++){const O=n.get(S[ue]);O.__webglTexture&&(s.deleteTexture(O.__webglTexture),o.memory.textures--),n.remove(S[ue])}n.remove(S),n.remove(A)}let k=0;function j(){k=0}function $(){const A=k;return A>=c&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+c),k+=1,A}function ce(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.encoding),S.join()}function ae(A,S){const Z=n.get(A);if(A.isVideoTexture&&Oe(A),A.isRenderTargetTexture===!1&&A.version>0&&Z.__version!==A.version){const le=A.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xe(Z,A,S);return}}t.bindTexture(3553,Z.__webglTexture,33984+S)}function Y(A,S){const Z=n.get(A);if(A.version>0&&Z.__version!==A.version){xe(Z,A,S);return}t.bindTexture(35866,Z.__webglTexture,33984+S)}function W(A,S){const Z=n.get(A);if(A.version>0&&Z.__version!==A.version){xe(Z,A,S);return}t.bindTexture(32879,Z.__webglTexture,33984+S)}function oe(A,S){const Z=n.get(A);if(A.version>0&&Z.__version!==A.version){De(Z,A,S);return}t.bindTexture(34067,Z.__webglTexture,33984+S)}const he={[Ks]:10497,[tn]:33071,[Qs]:33648},me={[Nt]:9728,[Ua]:9984,[ls]:9986,[Yt]:9729,[Uc]:9985,[qi]:9987};function V(A,S,Z){if(Z?(s.texParameteri(A,10242,he[S.wrapS]),s.texParameteri(A,10243,he[S.wrapT]),(A===32879||A===35866)&&s.texParameteri(A,32882,he[S.wrapR]),s.texParameteri(A,10240,me[S.magFilter]),s.texParameteri(A,10241,me[S.minFilter])):(s.texParameteri(A,10242,33071),s.texParameteri(A,10243,33071),(A===32879||A===35866)&&s.texParameteri(A,32882,33071),(S.wrapS!==tn||S.wrapT!==tn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(A,10240,C(S.magFilter)),s.texParameteri(A,10241,C(S.minFilter)),S.minFilter!==Nt&&S.minFilter!==Yt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const le=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===Nt||S.minFilter!==ls&&S.minFilter!==qi||S.type===Vn&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===Xi&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(s.texParameterf(A,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function Se(A,S){let Z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",I));const le=S.source;let ue=h.get(le);ue===void 0&&(ue={},h.set(le,ue));const pe=ce(S);if(pe!==A.__cacheKey){ue[pe]===void 0&&(ue[pe]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ue[pe].usedTimes++;const O=ue[A.__cacheKey];O!==void 0&&(ue[A.__cacheKey].usedTimes--,O.usedTimes===0&&R(S)),A.__cacheKey=pe,A.__webglTexture=ue[pe].texture}return Z}function xe(A,S,Z){let le=3553;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(le=35866),S.isData3DTexture&&(le=32879);const ue=Se(A,S),pe=S.source;t.bindTexture(le,A.__webglTexture,33984+Z);const O=n.get(pe);if(pe.version!==O.__version||ue===!0){t.activeTexture(33984+Z),s.pixelStorei(37440,S.flipY),s.pixelStorei(37441,S.premultiplyAlpha),s.pixelStorei(3317,S.unpackAlignment),s.pixelStorei(37443,0);const ie=w(S)&&_(S.image)===!1;let ee=m(S.image,ie,!1,u);ee=Be(S,ee);const Ee=_(ee)||a,Re=r.convert(S.format,S.encoding);let Le=r.convert(S.type),ze=y(S.internalFormat,Re,Le,S.encoding,S.isVideoTexture);V(le,S,Ee);let Pe;const Ue=S.mipmaps,Xe=a&&S.isVideoTexture!==!0,nt=O.__version===void 0||ue===!0,U=E(S,ee,Ee);if(S.isDepthTexture)ze=6402,a?S.type===Vn?ze=36012:S.type===Gn?ze=33190:S.type===wi?ze=35056:ze=33189:S.type===Vn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Hn&&ze===6402&&S.type!==Dl&&S.type!==Gn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Gn,Le=r.convert(S.type)),S.format===Ti&&ze===6402&&(ze=34041,S.type!==wi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=wi,Le=r.convert(S.type))),nt&&(Xe?t.texStorage2D(3553,1,ze,ee.width,ee.height):t.texImage2D(3553,0,ze,ee.width,ee.height,0,Re,Le,null));else if(S.isDataTexture)if(Ue.length>0&&Ee){Xe&&nt&&t.texStorage2D(3553,U,ze,Ue[0].width,Ue[0].height);for(let N=0,G=Ue.length;N<G;N++)Pe=Ue[N],Xe?t.texSubImage2D(3553,N,0,0,Pe.width,Pe.height,Re,Le,Pe.data):t.texImage2D(3553,N,ze,Pe.width,Pe.height,0,Re,Le,Pe.data);S.generateMipmaps=!1}else Xe?(nt&&t.texStorage2D(3553,U,ze,ee.width,ee.height),t.texSubImage2D(3553,0,0,0,ee.width,ee.height,Re,Le,ee.data)):t.texImage2D(3553,0,ze,ee.width,ee.height,0,Re,Le,ee.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xe&&nt&&t.texStorage3D(35866,U,ze,Ue[0].width,Ue[0].height,ee.depth);for(let N=0,G=Ue.length;N<G;N++)Pe=Ue[N],S.format!==nn?Re!==null?Xe?t.compressedTexSubImage3D(35866,N,0,0,0,Pe.width,Pe.height,ee.depth,Re,Pe.data,0,0):t.compressedTexImage3D(35866,N,ze,Pe.width,Pe.height,ee.depth,0,Pe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?t.texSubImage3D(35866,N,0,0,0,Pe.width,Pe.height,ee.depth,Re,Le,Pe.data):t.texImage3D(35866,N,ze,Pe.width,Pe.height,ee.depth,0,Re,Le,Pe.data)}else{Xe&&nt&&t.texStorage2D(3553,U,ze,Ue[0].width,Ue[0].height);for(let N=0,G=Ue.length;N<G;N++)Pe=Ue[N],S.format!==nn?Re!==null?Xe?t.compressedTexSubImage2D(3553,N,0,0,Pe.width,Pe.height,Re,Pe.data):t.compressedTexImage2D(3553,N,ze,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?t.texSubImage2D(3553,N,0,0,Pe.width,Pe.height,Re,Le,Pe.data):t.texImage2D(3553,N,ze,Pe.width,Pe.height,0,Re,Le,Pe.data)}else if(S.isDataArrayTexture)Xe?(nt&&t.texStorage3D(35866,U,ze,ee.width,ee.height,ee.depth),t.texSubImage3D(35866,0,0,0,0,ee.width,ee.height,ee.depth,Re,Le,ee.data)):t.texImage3D(35866,0,ze,ee.width,ee.height,ee.depth,0,Re,Le,ee.data);else if(S.isData3DTexture)Xe?(nt&&t.texStorage3D(32879,U,ze,ee.width,ee.height,ee.depth),t.texSubImage3D(32879,0,0,0,0,ee.width,ee.height,ee.depth,Re,Le,ee.data)):t.texImage3D(32879,0,ze,ee.width,ee.height,ee.depth,0,Re,Le,ee.data);else if(S.isFramebufferTexture){if(nt)if(Xe)t.texStorage2D(3553,U,ze,ee.width,ee.height);else{let N=ee.width,G=ee.height;for(let te=0;te<U;te++)t.texImage2D(3553,te,ze,N,G,0,Re,Le,null),N>>=1,G>>=1}}else if(Ue.length>0&&Ee){Xe&&nt&&t.texStorage2D(3553,U,ze,Ue[0].width,Ue[0].height);for(let N=0,G=Ue.length;N<G;N++)Pe=Ue[N],Xe?t.texSubImage2D(3553,N,0,0,Re,Le,Pe):t.texImage2D(3553,N,ze,Re,Le,Pe);S.generateMipmaps=!1}else Xe?(nt&&t.texStorage2D(3553,U,ze,ee.width,ee.height),t.texSubImage2D(3553,0,0,0,Re,Le,ee)):t.texImage2D(3553,0,ze,Re,Le,ee);M(S,Ee)&&L(le),O.__version=pe.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function De(A,S,Z){if(S.image.length!==6)return;const le=Se(A,S),ue=S.source;t.bindTexture(34067,A.__webglTexture,33984+Z);const pe=n.get(ue);if(ue.version!==pe.__version||le===!0){t.activeTexture(33984+Z),s.pixelStorei(37440,S.flipY),s.pixelStorei(37441,S.premultiplyAlpha),s.pixelStorei(3317,S.unpackAlignment),s.pixelStorei(37443,0);const O=S.isCompressedTexture||S.image[0].isCompressedTexture,ie=S.image[0]&&S.image[0].isDataTexture,ee=[];for(let N=0;N<6;N++)!O&&!ie?ee[N]=m(S.image[N],!1,!0,l):ee[N]=ie?S.image[N].image:S.image[N],ee[N]=Be(S,ee[N]);const Ee=ee[0],Re=_(Ee)||a,Le=r.convert(S.format,S.encoding),ze=r.convert(S.type),Pe=y(S.internalFormat,Le,ze,S.encoding),Ue=a&&S.isVideoTexture!==!0,Xe=pe.__version===void 0||le===!0;let nt=E(S,Ee,Re);V(34067,S,Re);let U;if(O){Ue&&Xe&&t.texStorage2D(34067,nt,Pe,Ee.width,Ee.height);for(let N=0;N<6;N++){U=ee[N].mipmaps;for(let G=0;G<U.length;G++){const te=U[G];S.format!==nn?Le!==null?Ue?t.compressedTexSubImage2D(34069+N,G,0,0,te.width,te.height,Le,te.data):t.compressedTexImage2D(34069+N,G,Pe,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?t.texSubImage2D(34069+N,G,0,0,te.width,te.height,Le,ze,te.data):t.texImage2D(34069+N,G,Pe,te.width,te.height,0,Le,ze,te.data)}}}else{U=S.mipmaps,Ue&&Xe&&(U.length>0&&nt++,t.texStorage2D(34067,nt,Pe,ee[0].width,ee[0].height));for(let N=0;N<6;N++)if(ie){Ue?t.texSubImage2D(34069+N,0,0,0,ee[N].width,ee[N].height,Le,ze,ee[N].data):t.texImage2D(34069+N,0,Pe,ee[N].width,ee[N].height,0,Le,ze,ee[N].data);for(let G=0;G<U.length;G++){const ge=U[G].image[N].image;Ue?t.texSubImage2D(34069+N,G+1,0,0,ge.width,ge.height,Le,ze,ge.data):t.texImage2D(34069+N,G+1,Pe,ge.width,ge.height,0,Le,ze,ge.data)}}else{Ue?t.texSubImage2D(34069+N,0,0,0,Le,ze,ee[N]):t.texImage2D(34069+N,0,Pe,Le,ze,ee[N]);for(let G=0;G<U.length;G++){const te=U[G];Ue?t.texSubImage2D(34069+N,G+1,0,0,Le,ze,te.image[N]):t.texImage2D(34069+N,G+1,Pe,Le,ze,te.image[N])}}}M(S,Re)&&L(34067),pe.__version=ue.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function be(A,S,Z,le,ue){const pe=r.convert(Z.format,Z.encoding),O=r.convert(Z.type),ie=y(Z.internalFormat,pe,O,Z.encoding);n.get(S).__hasExternalTextures||(ue===32879||ue===35866?t.texImage3D(ue,0,ie,S.width,S.height,S.depth,0,pe,O,null):t.texImage2D(ue,0,ie,S.width,S.height,0,pe,O,null)),t.bindFramebuffer(36160,A),fe(S)?f.framebufferTexture2DMultisampleEXT(36160,le,ue,n.get(Z).__webglTexture,0,Ie(S)):(ue===3553||ue>=34069&&ue<=34074)&&s.framebufferTexture2D(36160,le,ue,n.get(Z).__webglTexture,0),t.bindFramebuffer(36160,null)}function Ne(A,S,Z){if(s.bindRenderbuffer(36161,A),S.depthBuffer&&!S.stencilBuffer){let le=33189;if(Z||fe(S)){const ue=S.depthTexture;ue&&ue.isDepthTexture&&(ue.type===Vn?le=36012:ue.type===Gn&&(le=33190));const pe=Ie(S);fe(S)?f.renderbufferStorageMultisampleEXT(36161,pe,le,S.width,S.height):s.renderbufferStorageMultisample(36161,pe,le,S.width,S.height)}else s.renderbufferStorage(36161,le,S.width,S.height);s.framebufferRenderbuffer(36160,36096,36161,A)}else if(S.depthBuffer&&S.stencilBuffer){const le=Ie(S);Z&&fe(S)===!1?s.renderbufferStorageMultisample(36161,le,35056,S.width,S.height):fe(S)?f.renderbufferStorageMultisampleEXT(36161,le,35056,S.width,S.height):s.renderbufferStorage(36161,34041,S.width,S.height),s.framebufferRenderbuffer(36160,33306,36161,A)}else{const le=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ue=0;ue<le.length;ue++){const pe=le[ue],O=r.convert(pe.format,pe.encoding),ie=r.convert(pe.type),ee=y(pe.internalFormat,O,ie,pe.encoding),Ee=Ie(S);Z&&fe(S)===!1?s.renderbufferStorageMultisample(36161,Ee,ee,S.width,S.height):fe(S)?f.renderbufferStorageMultisampleEXT(36161,Ee,ee,S.width,S.height):s.renderbufferStorage(36161,ee,S.width,S.height)}}s.bindRenderbuffer(36161,null)}function K(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),ae(S.depthTexture,0);const le=n.get(S.depthTexture).__webglTexture,ue=Ie(S);if(S.depthTexture.format===Hn)fe(S)?f.framebufferTexture2DMultisampleEXT(36160,36096,3553,le,0,ue):s.framebufferTexture2D(36160,36096,3553,le,0);else if(S.depthTexture.format===Ti)fe(S)?f.framebufferTexture2DMultisampleEXT(36160,33306,3553,le,0,ue):s.framebufferTexture2D(36160,33306,3553,le,0);else throw new Error("Unknown depthTexture format")}function J(A){const S=n.get(A),Z=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");K(S.__webglFramebuffer,A)}else if(Z){S.__webglDepthbuffer=[];for(let le=0;le<6;le++)t.bindFramebuffer(36160,S.__webglFramebuffer[le]),S.__webglDepthbuffer[le]=s.createRenderbuffer(),Ne(S.__webglDepthbuffer[le],A,!1)}else t.bindFramebuffer(36160,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),Ne(S.__webglDepthbuffer,A,!1);t.bindFramebuffer(36160,null)}function ye(A,S,Z){const le=n.get(A);S!==void 0&&be(le.__webglFramebuffer,A,A.texture,36064,3553),Z!==void 0&&J(A)}function Me(A){const S=A.texture,Z=n.get(A),le=n.get(S);A.addEventListener("dispose",B),A.isWebGLMultipleRenderTargets!==!0&&(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=S.version,o.memory.textures++);const ue=A.isWebGLCubeRenderTarget===!0,pe=A.isWebGLMultipleRenderTargets===!0,O=_(A)||a;if(ue){Z.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)Z.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(Z.__webglFramebuffer=s.createFramebuffer(),pe)if(i.drawBuffers){const ie=A.texture;for(let ee=0,Ee=ie.length;ee<Ee;ee++){const Re=n.get(ie[ee]);Re.__webglTexture===void 0&&(Re.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&fe(A)===!1){const ie=pe?S:[S];Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(36160,Z.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){const Ee=ie[ee];Z.__webglColorRenderbuffer[ee]=s.createRenderbuffer(),s.bindRenderbuffer(36161,Z.__webglColorRenderbuffer[ee]);const Re=r.convert(Ee.format,Ee.encoding),Le=r.convert(Ee.type),ze=y(Ee.internalFormat,Re,Le,Ee.encoding,A.isXRRenderTarget===!0),Pe=Ie(A);s.renderbufferStorageMultisample(36161,Pe,ze,A.width,A.height),s.framebufferRenderbuffer(36160,36064+ee,36161,Z.__webglColorRenderbuffer[ee])}s.bindRenderbuffer(36161,null),A.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),Ne(Z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(36160,null)}}if(ue){t.bindTexture(34067,le.__webglTexture),V(34067,S,O);for(let ie=0;ie<6;ie++)be(Z.__webglFramebuffer[ie],A,S,36064,34069+ie);M(S,O)&&L(34067),t.unbindTexture()}else if(pe){const ie=A.texture;for(let ee=0,Ee=ie.length;ee<Ee;ee++){const Re=ie[ee],Le=n.get(Re);t.bindTexture(3553,Le.__webglTexture),V(3553,Re,O),be(Z.__webglFramebuffer,A,Re,36064+ee,3553),M(Re,O)&&L(3553)}t.unbindTexture()}else{let ie=3553;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?ie=A.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ie,le.__webglTexture),V(ie,S,O),be(Z.__webglFramebuffer,A,S,36064,ie),M(S,O)&&L(ie),t.unbindTexture()}A.depthBuffer&&J(A)}function ve(A){const S=_(A)||a,Z=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let le=0,ue=Z.length;le<ue;le++){const pe=Z[le];if(M(pe,S)){const O=A.isWebGLCubeRenderTarget?34067:3553,ie=n.get(pe).__webglTexture;t.bindTexture(O,ie),L(O),t.unbindTexture()}}}function ke(A){if(a&&A.samples>0&&fe(A)===!1){const S=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],Z=A.width,le=A.height;let ue=16384;const pe=[],O=A.stencilBuffer?33306:36096,ie=n.get(A),ee=A.isWebGLMultipleRenderTargets===!0;if(ee)for(let Ee=0;Ee<S.length;Ee++)t.bindFramebuffer(36160,ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+Ee,36161,null),t.bindFramebuffer(36160,ie.__webglFramebuffer),s.framebufferTexture2D(36009,36064+Ee,3553,null,0);t.bindFramebuffer(36008,ie.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,ie.__webglFramebuffer);for(let Ee=0;Ee<S.length;Ee++){pe.push(36064+Ee),A.depthBuffer&&pe.push(O);const Re=ie.__ignoreDepthValues!==void 0?ie.__ignoreDepthValues:!1;if(Re===!1&&(A.depthBuffer&&(ue|=256),A.stencilBuffer&&(ue|=1024)),ee&&s.framebufferRenderbuffer(36008,36064,36161,ie.__webglColorRenderbuffer[Ee]),Re===!0&&(s.invalidateFramebuffer(36008,[O]),s.invalidateFramebuffer(36009,[O])),ee){const Le=n.get(S[Ee]).__webglTexture;s.framebufferTexture2D(36009,36064,3553,Le,0)}s.blitFramebuffer(0,0,Z,le,0,0,Z,le,ue,9728),g&&s.invalidateFramebuffer(36008,pe)}if(t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,null),ee)for(let Ee=0;Ee<S.length;Ee++){t.bindFramebuffer(36160,ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+Ee,36161,ie.__webglColorRenderbuffer[Ee]);const Re=n.get(S[Ee]).__webglTexture;t.bindFramebuffer(36160,ie.__webglFramebuffer),s.framebufferTexture2D(36009,36064+Ee,3553,Re,0)}t.bindFramebuffer(36009,ie.__webglMultisampledFramebuffer)}}function Ie(A){return Math.min(d,A.samples)}function fe(A){const S=n.get(A);return a&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Oe(A){const S=o.render.frame;x.get(A)!==S&&(x.set(A,S),A.update())}function Be(A,S){const Z=A.encoding,le=A.format,ue=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===ta||Z!==jn&&(Z===lt?a===!1?e.has("EXT_sRGB")===!0&&le===nn?(A.format=ta,A.minFilter=Yt,A.generateMipmaps=!1):S=Fl.sRGBToLinear(S):(le!==nn||ue!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",Z)),S}this.allocateTextureUnit=$,this.resetTextureUnits=j,this.setTexture2D=ae,this.setTexture2DArray=Y,this.setTexture3D=W,this.setTextureCube=oe,this.rebindTextures=ye,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=be,this.useMultisampledRTT=fe}function cm(s,e,t){const n=t.isWebGL2;function i(r,o=null){let a;if(r===$n)return 5121;if(r===Hc)return 32819;if(r===Wc)return 32820;if(r===Bc)return 5120;if(r===Gc)return 5122;if(r===Dl)return 5123;if(r===Vc)return 5124;if(r===Gn)return 5125;if(r===Vn)return 5126;if(r===Xi)return n?5131:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===qc)return 6406;if(r===nn)return 6408;if(r===$c)return 6409;if(r===jc)return 6410;if(r===Hn)return 6402;if(r===Ti)return 34041;if(r===Xc)return console.warn("THREE.WebGLRenderer: THREE.RGBFormat has been removed. Use THREE.RGBAFormat instead. https://github.com/mrdoob/three.js/pull/23228"),6408;if(r===ta)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Yc)return 6403;if(r===Zc)return 36244;if(r===Jc)return 33319;if(r===Kc)return 33320;if(r===Qc)return 36249;if(r===cs||r===us||r===ds||r===hs)if(o===lt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===cs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===us)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ds)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===hs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===cs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===us)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ds)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===hs)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ba||r===Ga||r===Va||r===Ha)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ba)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ga)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Va)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ha)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===eu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Wa||r===qa)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Wa)return o===lt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===qa)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Xa||r===$a||r===ja||r===Ya||r===Za||r===Ja||r===Ka||r===Qa||r===eo||r===to||r===no||r===io||r===ro||r===so)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Xa)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===$a)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ja)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ya)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Za)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ja)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ka)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Qa)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===eo)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===to)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===no)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===io)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ro)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===so)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ao)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===ao)return o===lt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;return r===wi?n?34042:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class um extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Xt extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dm={type:"move"};class Ns{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const p of e.hand.values()){const h=t.getJointPose(p,n),b=this._getHandJoint(l,p);h!==null&&(b.matrix.fromArray(h.transform.matrix),b.matrix.decompose(b.position,b.rotation,b.scale),b.jointRadius=h.radius),b.visible=h!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),g=.02,x=.005;l.inputState.pinching&&f>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class hm extends Ut{constructor(e,t,n,i,r,o,a,c,l,u){if(u=u!==void 0?u:Hn,u!==Hn&&u!==Ti)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Hn&&(n=Gn),n===void 0&&u===Ti&&(n=wi),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Nt,this.minFilter=c!==void 0?c:Nt,this.flipY=!1,this.generateMipmaps=!1}}class fm extends Kn{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=null,l=null,u=null,d=null,f=null,g=null;const x=t.getContextAttributes();let p=null,h=null;const b=[],v=[],m=new Set,_=new Map,w=new Pt;w.layers.enable(1),w.viewport=new tt;const M=new Pt;M.layers.enable(2),M.viewport=new tt;const L=[w,M],y=new um;y.layers.enable(1),y.layers.enable(2);let E=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let W=b[Y];return W===void 0&&(W=new Ns,b[Y]=W),W.getTargetRaySpace()},this.getControllerGrip=function(Y){let W=b[Y];return W===void 0&&(W=new Ns,b[Y]=W),W.getGripSpace()},this.getHand=function(Y){let W=b[Y];return W===void 0&&(W=new Ns,b[Y]=W),W.getHandSpace()};function I(Y){const W=v.indexOf(Y.inputSource);if(W===-1)return;const oe=b[W];oe!==void 0&&oe.dispatchEvent({type:Y.type,data:Y.inputSource})}function B(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",P);for(let Y=0;Y<b.length;Y++){const W=v[Y];W!==null&&(v[Y]=null,b[Y].disconnect(W))}E=null,C=null,e.setRenderTarget(p),f=null,d=null,u=null,i=null,h=null,ae.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",B),i.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await t.makeXRCompatible(),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const W={antialias:i.renderState.layers===void 0?x.antialias:!0,alpha:x.alpha,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,W),i.updateRenderState({baseLayer:f}),h=new Yn(f.framebufferWidth,f.framebufferHeight,{format:nn,type:$n,encoding:e.outputEncoding,stencilBuffer:x.stencil})}else{let W=null,oe=null,he=null;x.depth&&(he=x.stencil?35056:33190,W=x.stencil?Ti:Hn,oe=x.stencil?wi:Gn);const me={colorFormat:32856,depthFormat:he,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(me),i.updateRenderState({layers:[d]}),h=new Yn(d.textureWidth,d.textureHeight,{format:nn,type:$n,depthTexture:new hm(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:x.stencil,encoding:e.outputEncoding,samples:x.antialias?4:0});const V=e.properties.get(h);V.__ignoreDepthValues=d.ignoreDepthValues}h.isXRRenderTarget=!0,this.setFoveation(1),c=null,o=await i.requestReferenceSpace(a),ae.setContext(i),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function P(Y){for(let W=0;W<Y.removed.length;W++){const oe=Y.removed[W],he=v.indexOf(oe);he>=0&&(v[he]=null,b[he].disconnect(oe))}for(let W=0;W<Y.added.length;W++){const oe=Y.added[W];let he=v.indexOf(oe);if(he===-1){for(let V=0;V<b.length;V++)if(V>=v.length){v.push(oe),he=V;break}else if(v[V]===null){v[V]=oe,he=V;break}if(he===-1)break}const me=b[he];me&&me.connect(oe)}}const R=new D,F=new D;function k(Y,W,oe){R.setFromMatrixPosition(W.matrixWorld),F.setFromMatrixPosition(oe.matrixWorld);const he=R.distanceTo(F),me=W.projectionMatrix.elements,V=oe.projectionMatrix.elements,Se=me[14]/(me[10]-1),xe=me[14]/(me[10]+1),De=(me[9]+1)/me[5],be=(me[9]-1)/me[5],Ne=(me[8]-1)/me[0],K=(V[8]+1)/V[0],J=Se*Ne,ye=Se*K,Me=he/(-Ne+K),ve=Me*-Ne;W.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ve),Y.translateZ(Me),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert();const ke=Se+Me,Ie=xe+Me,fe=J-ve,Oe=ye+(he-ve),Be=De*xe/Ie*ke,A=be*xe/Ie*ke;Y.projectionMatrix.makePerspective(fe,Oe,Be,A,ke,Ie)}function j(Y,W){W===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(W.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;y.near=M.near=w.near=Y.near,y.far=M.far=w.far=Y.far,(E!==y.near||C!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,C=y.far);const W=Y.parent,oe=y.cameras;j(y,W);for(let me=0;me<oe.length;me++)j(oe[me],W);y.matrixWorld.decompose(y.position,y.quaternion,y.scale),Y.matrix.copy(y.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale);const he=Y.children;for(let me=0,V=he.length;me<V;me++)he[me].updateMatrixWorld(!0);oe.length===2?k(y,w,M):y.projectionMatrix.copy(w.projectionMatrix)},this.getCamera=function(){return y},this.getFoveation=function(){if(d!==null)return d.fixedFoveation;if(f!==null)return f.fixedFoveation},this.setFoveation=function(Y){d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.getPlanes=function(){return m};let $=null;function ce(Y,W){if(l=W.getViewerPose(c||o),g=W,l!==null){const oe=l.views;f!==null&&(e.setRenderTargetFramebuffer(h,f.framebuffer),e.setRenderTarget(h));let he=!1;oe.length!==y.cameras.length&&(y.cameras.length=0,he=!0);for(let me=0;me<oe.length;me++){const V=oe[me];let Se=null;if(f!==null)Se=f.getViewport(V);else{const De=u.getViewSubImage(d,V);Se=De.viewport,me===0&&(e.setRenderTargetTextures(h,De.colorTexture,d.ignoreDepthValues?void 0:De.depthStencilTexture),e.setRenderTarget(h))}let xe=L[me];xe===void 0&&(xe=new Pt,xe.layers.enable(me),xe.viewport=new tt,L[me]=xe),xe.matrix.fromArray(V.transform.matrix),xe.projectionMatrix.fromArray(V.projectionMatrix),xe.viewport.set(Se.x,Se.y,Se.width,Se.height),me===0&&y.matrix.copy(xe.matrix),he===!0&&y.cameras.push(xe)}}for(let oe=0;oe<b.length;oe++){const he=v[oe],me=b[oe];he!==null&&me!==void 0&&me.update(he,W,c||o)}if($&&$(Y,W),W.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:W.detectedPlanes});let oe=null;for(const he of m)W.detectedPlanes.has(he)||(oe===null&&(oe=[]),oe.push(he));if(oe!==null)for(const he of oe)m.delete(he),_.delete(he),n.dispatchEvent({type:"planeremoved",data:he});for(const he of W.detectedPlanes)if(!m.has(he))m.add(he),_.set(he,W.lastChangedTime),n.dispatchEvent({type:"planeadded",data:he});else{const me=_.get(he);he.lastChangedTime>me&&(_.set(he,he.lastChangedTime),n.dispatchEvent({type:"planechanged",data:he}))}}g=null}const ae=new Hl;ae.setAnimationLoop(ce),this.setAnimationLoop=function(Y){$=Y},this.dispose=function(){}}}function pm(s,e){function t(p,h){h.color.getRGB(p.fogColor.value,Bl(s)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function n(p,h,b,v,m){h.isMeshBasicMaterial||h.isMeshLambertMaterial?i(p,h):h.isMeshToonMaterial?(i(p,h),u(p,h)):h.isMeshPhongMaterial?(i(p,h),l(p,h)):h.isMeshStandardMaterial?(i(p,h),d(p,h),h.isMeshPhysicalMaterial&&f(p,h,m)):h.isMeshMatcapMaterial?(i(p,h),g(p,h)):h.isMeshDepthMaterial?i(p,h):h.isMeshDistanceMaterial?(i(p,h),x(p,h)):h.isMeshNormalMaterial?i(p,h):h.isLineBasicMaterial?(r(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?a(p,h,b,v):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function i(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map),h.alphaMap&&(p.alphaMap.value=h.alphaMap),h.bumpMap&&(p.bumpMap.value=h.bumpMap,p.bumpScale.value=h.bumpScale,h.side===Et&&(p.bumpScale.value*=-1)),h.displacementMap&&(p.displacementMap.value=h.displacementMap,p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap),h.normalMap&&(p.normalMap.value=h.normalMap,p.normalScale.value.copy(h.normalScale),h.side===Et&&p.normalScale.value.negate()),h.specularMap&&(p.specularMap.value=h.specularMap),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const b=e.get(h).envMap;if(b&&(p.envMap.value=b,p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap){p.lightMap.value=h.lightMap;const _=s.physicallyCorrectLights!==!0?Math.PI:1;p.lightMapIntensity.value=h.lightMapIntensity*_}h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity);let v;h.map?v=h.map:h.specularMap?v=h.specularMap:h.displacementMap?v=h.displacementMap:h.normalMap?v=h.normalMap:h.bumpMap?v=h.bumpMap:h.roughnessMap?v=h.roughnessMap:h.metalnessMap?v=h.metalnessMap:h.alphaMap?v=h.alphaMap:h.emissiveMap?v=h.emissiveMap:h.clearcoatMap?v=h.clearcoatMap:h.clearcoatNormalMap?v=h.clearcoatNormalMap:h.clearcoatRoughnessMap?v=h.clearcoatRoughnessMap:h.iridescenceMap?v=h.iridescenceMap:h.iridescenceThicknessMap?v=h.iridescenceThicknessMap:h.specularIntensityMap?v=h.specularIntensityMap:h.specularColorMap?v=h.specularColorMap:h.transmissionMap?v=h.transmissionMap:h.thicknessMap?v=h.thicknessMap:h.sheenColorMap?v=h.sheenColorMap:h.sheenRoughnessMap&&(v=h.sheenRoughnessMap),v!==void 0&&(v.isWebGLRenderTarget&&(v=v.texture),v.matrixAutoUpdate===!0&&v.updateMatrix(),p.uvTransform.value.copy(v.matrix));let m;h.aoMap?m=h.aoMap:h.lightMap&&(m=h.lightMap),m!==void 0&&(m.isWebGLRenderTarget&&(m=m.texture),m.matrixAutoUpdate===!0&&m.updateMatrix(),p.uv2Transform.value.copy(m.matrix))}function r(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function a(p,h,b,v){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*b,p.scale.value=v*.5,h.map&&(p.map.value=h.map),h.alphaMap&&(p.alphaMap.value=h.alphaMap),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let m;h.map?m=h.map:h.alphaMap&&(m=h.alphaMap),m!==void 0&&(m.matrixAutoUpdate===!0&&m.updateMatrix(),p.uvTransform.value.copy(m.matrix))}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map),h.alphaMap&&(p.alphaMap.value=h.alphaMap),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let b;h.map?b=h.map:h.alphaMap&&(b=h.alphaMap),b!==void 0&&(b.matrixAutoUpdate===!0&&b.updateMatrix(),p.uvTransform.value.copy(b.matrix))}function l(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function u(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.roughness.value=h.roughness,p.metalness.value=h.metalness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap),h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap),e.get(h).envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function f(p,h,b){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap)),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap),h.clearcoatNormalMap&&(p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),p.clearcoatNormalMap.value=h.clearcoatNormalMap,h.side===Et&&p.clearcoatNormalScale.value.negate())),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap)),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap)}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function x(p,h){p.referencePosition.value.copy(h.referencePosition),p.nearDistance.value=h.nearDistance,p.farDistance.value=h.farDistance}return{refreshFogUniforms:t,refreshMaterialUniforms:n}}function mm(s,e,t,n){let i={},r={},o=[];const a=t.isWebGL2?s.getParameter(35375):0;function c(v,m){const _=m.program;n.uniformBlockBinding(v,_)}function l(v,m){let _=i[v.id];_===void 0&&(x(v),_=u(v),i[v.id]=_,v.addEventListener("dispose",h));const w=m.program;n.updateUBOMapping(v,w);const M=e.render.frame;r[v.id]!==M&&(f(v),r[v.id]=M)}function u(v){const m=d();v.__bindingPointIndex=m;const _=s.createBuffer(),w=v.__size,M=v.usage;return s.bindBuffer(35345,_),s.bufferData(35345,w,M),s.bindBuffer(35345,null),s.bindBufferBase(35345,m,_),_}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const m=i[v.id],_=v.uniforms,w=v.__cache;s.bindBuffer(35345,m);for(let M=0,L=_.length;M<L;M++){const y=_[M];if(g(y,M,w)===!0){const E=y.__offset,C=Array.isArray(y.value)?y.value:[y.value];let I=0;for(let B=0;B<C.length;B++){const P=C[B],R=p(P);typeof P=="number"?(y.__data[0]=P,s.bufferSubData(35345,E+I,y.__data)):P.isMatrix3?(y.__data[0]=P.elements[0],y.__data[1]=P.elements[1],y.__data[2]=P.elements[2],y.__data[3]=P.elements[0],y.__data[4]=P.elements[3],y.__data[5]=P.elements[4],y.__data[6]=P.elements[5],y.__data[7]=P.elements[0],y.__data[8]=P.elements[6],y.__data[9]=P.elements[7],y.__data[10]=P.elements[8],y.__data[11]=P.elements[0]):(P.toArray(y.__data,I),I+=R.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(35345,E,y.__data)}}s.bindBuffer(35345,null)}function g(v,m,_){const w=v.value;if(_[m]===void 0){if(typeof w=="number")_[m]=w;else{const M=Array.isArray(w)?w:[w],L=[];for(let y=0;y<M.length;y++)L.push(M[y].clone());_[m]=L}return!0}else if(typeof w=="number"){if(_[m]!==w)return _[m]=w,!0}else{const M=Array.isArray(_[m])?_[m]:[_[m]],L=Array.isArray(w)?w:[w];for(let y=0;y<M.length;y++){const E=M[y];if(E.equals(L[y])===!1)return E.copy(L[y]),!0}}return!1}function x(v){const m=v.uniforms;let _=0;const w=16;let M=0;for(let L=0,y=m.length;L<y;L++){const E=m[L],C={boundary:0,storage:0},I=Array.isArray(E.value)?E.value:[E.value];for(let B=0,P=I.length;B<P;B++){const R=I[B],F=p(R);C.boundary+=F.boundary,C.storage+=F.storage}if(E.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=_,L>0){M=_%w;const B=w-M;M!==0&&B-C.boundary<0&&(_+=w-M,E.__offset=_)}_+=C.storage}return M=_%w,M>0&&(_+=w-M),v.__size=_,v.__cache={},this}function p(v){const m={boundary:0,storage:0};return typeof v=="number"?(m.boundary=4,m.storage=4):v.isVector2?(m.boundary=8,m.storage=8):v.isVector3||v.isColor?(m.boundary=16,m.storage=12):v.isVector4?(m.boundary=16,m.storage=16):v.isMatrix3?(m.boundary=48,m.storage=48):v.isMatrix4?(m.boundary=64,m.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),m}function h(v){const m=v.target;m.removeEventListener("dispose",h);const _=o.indexOf(m.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[m.id]),delete i[m.id],delete r[m.id]}function b(){for(const v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:b}}function gm(){const s=ji("canvas");return s.style.display="block",s}function tr(s={}){this.isWebGLRenderer=!0;const e=s.canvas!==void 0?s.canvas:gm(),t=s.context!==void 0?s.context:null,n=s.depth!==void 0?s.depth:!0,i=s.stencil!==void 0?s.stencil:!0,r=s.antialias!==void 0?s.antialias:!1,o=s.premultipliedAlpha!==void 0?s.premultipliedAlpha:!0,a=s.preserveDrawingBuffer!==void 0?s.preserveDrawingBuffer:!1,c=s.powerPreference!==void 0?s.powerPreference:"default",l=s.failIfMajorPerformanceCaveat!==void 0?s.failIfMajorPerformanceCaveat:!1;let u;t!==null?u=t.getContextAttributes().alpha:u=s.alpha!==void 0?s.alpha:!1;let d=null,f=null;const g=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=jn,this.physicallyCorrectLights=!1,this.toneMapping=_n,this.toneMappingExposure=1;const p=this;let h=!1,b=0,v=0,m=null,_=-1,w=null;const M=new tt,L=new tt;let y=null,E=e.width,C=e.height,I=1,B=null,P=null;const R=new tt(0,0,E,C),F=new tt(0,0,E,C);let k=!1;const j=new va;let $=!1,ce=!1,ae=null;const Y=new dt,W=new we,oe=new D,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function me(){return m===null?I:1}let V=t;function Se(T,q){for(let se=0;se<T.length;se++){const H=T[se],re=e.getContext(H,q);if(re!==null)return re}return null}try{const T={alpha:!0,depth:n,stencil:i,antialias:r,premultipliedAlpha:o,preserveDrawingBuffer:a,powerPreference:c,failIfMajorPerformanceCaveat:l};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ha}`),e.addEventListener("webglcontextlost",ze,!1),e.addEventListener("webglcontextrestored",Pe,!1),e.addEventListener("webglcontextcreationerror",Ue,!1),V===null){const q=["webgl2","webgl","experimental-webgl"];if(p.isWebGL1Renderer===!0&&q.shift(),V=Se(q,T),V===null)throw Se(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}V.getShaderPrecisionFormat===void 0&&(V.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let xe,De,be,Ne,K,J,ye,Me,ve,ke,Ie,fe,Oe,Be,A,S,Z,le,ue,pe,O,ie,ee,Ee;function Re(){xe=new Af(V),De=new bf(V,xe,s),xe.init(De),ie=new cm(V,xe,De),be=new om(V,xe,De),Ne=new Pf,K=new $p,J=new lm(V,xe,be,K,De,ie,Ne),ye=new Sf(p),Me=new Tf(p),ve=new ku(V,De),ee=new yf(V,xe,ve,De),ke=new Cf(V,ve,Ne,ee),Ie=new zf(V,ke,ve,Ne),ue=new If(V,De,J),S=new wf(K),fe=new Xp(p,ye,Me,xe,De,ee,S),Oe=new pm(p,K),Be=new Yp,A=new tm(xe,De),le=new vf(p,ye,Me,be,Ie,u,o),Z=new am(p,Ie,De),Ee=new mm(V,Ne,De,be),pe=new _f(V,xe,Ne,De),O=new Lf(V,xe,Ne,De),Ne.programs=fe.programs,p.capabilities=De,p.extensions=xe,p.properties=K,p.renderLists=Be,p.shadowMap=Z,p.state=be,p.info=Ne}Re();const Le=new fm(p,V);this.xr=Le,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const T=xe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=xe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(T){T!==void 0&&(I=T,this.setSize(E,C,!1))},this.getSize=function(T){return T.set(E,C)},this.setSize=function(T,q,se){if(Le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}E=T,C=q,e.width=Math.floor(T*I),e.height=Math.floor(q*I),se!==!1&&(e.style.width=T+"px",e.style.height=q+"px"),this.setViewport(0,0,T,q)},this.getDrawingBufferSize=function(T){return T.set(E*I,C*I).floor()},this.setDrawingBufferSize=function(T,q,se){E=T,C=q,I=se,e.width=Math.floor(T*se),e.height=Math.floor(q*se),this.setViewport(0,0,T,q)},this.getCurrentViewport=function(T){return T.copy(M)},this.getViewport=function(T){return T.copy(R)},this.setViewport=function(T,q,se,H){T.isVector4?R.set(T.x,T.y,T.z,T.w):R.set(T,q,se,H),be.viewport(M.copy(R).multiplyScalar(I).floor())},this.getScissor=function(T){return T.copy(F)},this.setScissor=function(T,q,se,H){T.isVector4?F.set(T.x,T.y,T.z,T.w):F.set(T,q,se,H),be.scissor(L.copy(F).multiplyScalar(I).floor())},this.getScissorTest=function(){return k},this.setScissorTest=function(T){be.setScissorTest(k=T)},this.setOpaqueSort=function(T){B=T},this.setTransparentSort=function(T){P=T},this.getClearColor=function(T){return T.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor.apply(le,arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha.apply(le,arguments)},this.clear=function(T=!0,q=!0,se=!0){let H=0;T&&(H|=16384),q&&(H|=256),se&&(H|=1024),V.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ze,!1),e.removeEventListener("webglcontextrestored",Pe,!1),e.removeEventListener("webglcontextcreationerror",Ue,!1),Be.dispose(),A.dispose(),K.dispose(),ye.dispose(),Me.dispose(),Ie.dispose(),ee.dispose(),Ee.dispose(),fe.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",te),Le.removeEventListener("sessionend",ge),ae&&(ae.dispose(),ae=null),Ae.stop()};function ze(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),h=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),h=!1;const T=Ne.autoReset,q=Z.enabled,se=Z.autoUpdate,H=Z.needsUpdate,re=Z.type;Re(),Ne.autoReset=T,Z.enabled=q,Z.autoUpdate=se,Z.needsUpdate=H,Z.type=re}function Ue(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Xe(T){const q=T.target;q.removeEventListener("dispose",Xe),nt(q)}function nt(T){U(T),K.remove(T)}function U(T){const q=K.get(T).programs;q!==void 0&&(q.forEach(function(se){fe.releaseProgram(se)}),T.isShaderMaterial&&fe.releaseShaderCache(T))}this.renderBufferDirect=function(T,q,se,H,re,Te){q===null&&(q=he);const z=re.isMesh&&re.matrixWorld.determinant()<0,X=Zt(T,q,se,H,re);be.setMaterial(H,z);let Q=se.index,ne=1;H.wireframe===!0&&(Q=ke.getWireframeAttribute(se),ne=2);const de=se.drawRange,_e=se.attributes.position;let Fe=de.start*ne,He=(de.start+de.count)*ne;Te!==null&&(Fe=Math.max(Fe,Te.start*ne),He=Math.min(He,(Te.start+Te.count)*ne)),Q!==null?(Fe=Math.max(Fe,0),He=Math.min(He,Q.count)):_e!=null&&(Fe=Math.max(Fe,0),He=Math.min(He,_e.count));const Ke=He-Fe;if(Ke<0||Ke===1/0)return;ee.setup(re,H,X,se,Q);let et,qe=pe;if(Q!==null&&(et=ve.get(Q),qe=O,qe.setIndex(et)),re.isMesh)H.wireframe===!0?(be.setLineWidth(H.wireframeLinewidth*me()),qe.setMode(1)):qe.setMode(4);else if(re.isLine){let Ge=H.linewidth;Ge===void 0&&(Ge=1),be.setLineWidth(Ge*me()),re.isLineSegments?qe.setMode(1):re.isLineLoop?qe.setMode(2):qe.setMode(3)}else re.isPoints?qe.setMode(0):re.isSprite&&qe.setMode(4);if(re.isInstancedMesh)qe.renderInstances(Fe,Ke,re.count);else if(se.isInstancedBufferGeometry){const Ge=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Rt=Math.min(se.instanceCount,Ge);qe.renderInstances(Fe,Ke,Rt)}else qe.render(Fe,Ke)},this.compile=function(T,q){function se(H,re,Te){H.transparent===!0&&H.side===nr?(H.side=Et,H.needsUpdate=!0,it(H,re,Te),H.side=Xn,H.needsUpdate=!0,it(H,re,Te),H.side=nr):it(H,re,Te)}f=A.get(T),f.init(),x.push(f),T.traverseVisible(function(H){H.isLight&&H.layers.test(q.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights(p.physicallyCorrectLights),T.traverse(function(H){const re=H.material;if(re)if(Array.isArray(re))for(let Te=0;Te<re.length;Te++){const z=re[Te];se(z,T,H)}else se(re,T,H)}),x.pop(),f=null};let N=null;function G(T){N&&N(T)}function te(){Ae.stop()}function ge(){Ae.start()}const Ae=new Hl;Ae.setAnimationLoop(G),typeof self<"u"&&Ae.setContext(self),this.setAnimationLoop=function(T){N=T,Le.setAnimationLoop(T),T===null?Ae.stop():Ae.start()},Le.addEventListener("sessionstart",te),Le.addEventListener("sessionend",ge),this.render=function(T,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(h===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(q),q=Le.getCamera()),T.isScene===!0&&T.onBeforeRender(p,T,q,m),f=A.get(T,x.length),f.init(),x.push(f),Y.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),j.setFromProjectionMatrix(Y),ce=this.localClippingEnabled,$=S.init(this.clippingPlanes,ce,q),d=Be.get(T,g.length),d.init(),g.push(d),Ve(T,q,0,p.sortObjects),d.finish(),p.sortObjects===!0&&d.sort(B,P),$===!0&&S.beginShadows();const se=f.state.shadowsArray;if(Z.render(se,T,q),$===!0&&S.endShadows(),this.info.autoReset===!0&&this.info.reset(),le.render(d,T),f.setupLights(p.physicallyCorrectLights),q.isArrayCamera){const H=q.cameras;for(let re=0,Te=H.length;re<Te;re++){const z=H[re];Qe(d,T,z,z.viewport)}}else Qe(d,T,q);m!==null&&(J.updateMultisampleRenderTarget(m),J.updateRenderTargetMipmap(m)),T.isScene===!0&&T.onAfterRender(p,T,q),ee.resetDefaultState(),_=-1,w=null,x.pop(),x.length>0?f=x[x.length-1]:f=null,g.pop(),g.length>0?d=g[g.length-1]:d=null};function Ve(T,q,se,H){if(T.visible===!1)return;if(T.layers.test(q.layers)){if(T.isGroup)se=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(q);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||j.intersectsSprite(T)){H&&oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Y);const z=Ie.update(T),X=T.material;X.visible&&d.push(T,z,X,se,oe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(T.isSkinnedMesh&&T.skeleton.frame!==Ne.render.frame&&(T.skeleton.update(),T.skeleton.frame=Ne.render.frame),!T.frustumCulled||j.intersectsObject(T))){H&&oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Y);const z=Ie.update(T),X=T.material;if(Array.isArray(X)){const Q=z.groups;for(let ne=0,de=Q.length;ne<de;ne++){const _e=Q[ne],Fe=X[_e.materialIndex];Fe&&Fe.visible&&d.push(T,z,Fe,se,oe.z,_e)}}else X.visible&&d.push(T,z,X,se,oe.z,null)}}const Te=T.children;for(let z=0,X=Te.length;z<X;z++)Ve(Te[z],q,se,H)}function Qe(T,q,se,H){const re=T.opaque,Te=T.transmissive,z=T.transparent;f.setupLightsView(se),Te.length>0&&st(re,q,se),H&&be.viewport(M.copy(H)),re.length>0&&$e(re,q,se),Te.length>0&&$e(Te,q,se),z.length>0&&$e(z,q,se),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function st(T,q,se){const H=De.isWebGL2;ae===null&&(ae=new Yn(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")?Xi:$n,minFilter:qi,samples:H&&r===!0?4:0})),p.getDrawingBufferSize(W),H?ae.setSize(W.x,W.y):ae.setSize(Wr(W.x),Wr(W.y));const re=p.getRenderTarget();p.setRenderTarget(ae),p.clear();const Te=p.toneMapping;p.toneMapping=_n,$e(T,q,se),p.toneMapping=Te,J.updateMultisampleRenderTarget(ae),J.updateRenderTargetMipmap(ae),p.setRenderTarget(re)}function $e(T,q,se){const H=q.isScene===!0?q.overrideMaterial:null;for(let re=0,Te=T.length;re<Te;re++){const z=T[re],X=z.object,Q=z.geometry,ne=H===null?z.material:H,de=z.group;X.layers.test(se.layers)&&at(X,q,se,Q,ne,de)}}function at(T,q,se,H,re,Te){T.onBeforeRender(p,q,se,H,re,Te),T.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),re.onBeforeRender(p,q,se,H,T,Te),re.transparent===!0&&re.side===nr?(re.side=Et,re.needsUpdate=!0,p.renderBufferDirect(se,q,H,re,T,Te),re.side=Xn,re.needsUpdate=!0,p.renderBufferDirect(se,q,H,re,T,Te),re.side=nr):p.renderBufferDirect(se,q,H,re,T,Te),T.onAfterRender(p,q,se,H,re,Te)}function it(T,q,se){q.isScene!==!0&&(q=he);const H=K.get(T),re=f.state.lights,Te=f.state.shadowsArray,z=re.state.version,X=fe.getParameters(T,re.state,Te,q,se),Q=fe.getProgramCacheKey(X);let ne=H.programs;H.environment=T.isMeshStandardMaterial?q.environment:null,H.fog=q.fog,H.envMap=(T.isMeshStandardMaterial?Me:ye).get(T.envMap||H.environment),ne===void 0&&(T.addEventListener("dispose",Xe),ne=new Map,H.programs=ne);let de=ne.get(Q);if(de!==void 0){if(H.currentProgram===de&&H.lightsStateVersion===z)return xt(T,X),de}else X.uniforms=fe.getUniforms(T),T.onBuild(se,X,p),T.onBeforeCompile(X,p),de=fe.acquireProgram(X,Q),ne.set(Q,de),H.uniforms=X.uniforms;const _e=H.uniforms;(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(_e.clippingPlanes=S.uniform),xt(T,X),H.needsLights=Ze(T),H.lightsStateVersion=z,H.needsLights&&(_e.ambientLightColor.value=re.state.ambient,_e.lightProbe.value=re.state.probe,_e.directionalLights.value=re.state.directional,_e.directionalLightShadows.value=re.state.directionalShadow,_e.spotLights.value=re.state.spot,_e.spotLightShadows.value=re.state.spotShadow,_e.rectAreaLights.value=re.state.rectArea,_e.ltc_1.value=re.state.rectAreaLTC1,_e.ltc_2.value=re.state.rectAreaLTC2,_e.pointLights.value=re.state.point,_e.pointLightShadows.value=re.state.pointShadow,_e.hemisphereLights.value=re.state.hemi,_e.directionalShadowMap.value=re.state.directionalShadowMap,_e.directionalShadowMatrix.value=re.state.directionalShadowMatrix,_e.spotShadowMap.value=re.state.spotShadowMap,_e.spotLightMatrix.value=re.state.spotLightMatrix,_e.spotLightMap.value=re.state.spotLightMap,_e.pointShadowMap.value=re.state.pointShadowMap,_e.pointShadowMatrix.value=re.state.pointShadowMatrix);const Fe=de.getUniforms(),He=kr.seqWithValue(Fe.seq,_e);return H.currentProgram=de,H.uniformsList=He,de}function xt(T,q){const se=K.get(T);se.outputEncoding=q.outputEncoding,se.instancing=q.instancing,se.skinning=q.skinning,se.morphTargets=q.morphTargets,se.morphNormals=q.morphNormals,se.morphColors=q.morphColors,se.morphTargetsCount=q.morphTargetsCount,se.numClippingPlanes=q.numClippingPlanes,se.numIntersection=q.numClipIntersection,se.vertexAlphas=q.vertexAlphas,se.vertexTangents=q.vertexTangents,se.toneMapping=q.toneMapping}function Zt(T,q,se,H,re){q.isScene!==!0&&(q=he),J.resetTextureUnits();const Te=q.fog,z=H.isMeshStandardMaterial?q.environment:null,X=m===null?p.outputEncoding:m.isXRRenderTarget===!0?m.texture.encoding:jn,Q=(H.isMeshStandardMaterial?Me:ye).get(H.envMap||z),ne=H.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,de=!!H.normalMap&&!!se.attributes.tangent,_e=!!se.morphAttributes.position,Fe=!!se.morphAttributes.normal,He=!!se.morphAttributes.color,Ke=H.toneMapped?p.toneMapping:_n,et=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,qe=et!==void 0?et.length:0,Ge=K.get(H),Rt=f.state.lights;if($===!0&&(ce===!0||T!==w)){const Ht=T===w&&H.id===_;S.setState(H,T,Ht)}let ot=!1;H.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Rt.state.version||Ge.outputEncoding!==X||re.isInstancedMesh&&Ge.instancing===!1||!re.isInstancedMesh&&Ge.instancing===!0||re.isSkinnedMesh&&Ge.skinning===!1||!re.isSkinnedMesh&&Ge.skinning===!0||Ge.envMap!==Q||H.fog===!0&&Ge.fog!==Te||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==S.numPlanes||Ge.numIntersection!==S.numIntersection)||Ge.vertexAlphas!==ne||Ge.vertexTangents!==de||Ge.morphTargets!==_e||Ge.morphNormals!==Fe||Ge.morphColors!==He||Ge.toneMapping!==Ke||De.isWebGL2===!0&&Ge.morphTargetsCount!==qe)&&(ot=!0):(ot=!0,Ge.__version=H.version);let Dt=Ge.currentProgram;ot===!0&&(Dt=it(H,q,re));let rn=!1,Jt=!1,ei=!1;const It=Dt.getUniforms(),Dn=Ge.uniforms;if(be.useProgram(Dt.program)&&(rn=!0,Jt=!0,ei=!0),H.id!==_&&(_=H.id,Jt=!0),rn||w!==T){if(It.setValue(V,"projectionMatrix",T.projectionMatrix),De.logarithmicDepthBuffer&&It.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),w!==T&&(w=T,Jt=!0,ei=!0),H.isShaderMaterial||H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshStandardMaterial||H.envMap){const Ht=It.map.cameraPosition;Ht!==void 0&&Ht.setValue(V,oe.setFromMatrixPosition(T.matrixWorld))}(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&It.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial||H.isShadowMaterial||re.isSkinnedMesh)&&It.setValue(V,"viewMatrix",T.matrixWorldInverse)}if(re.isSkinnedMesh){It.setOptional(V,re,"bindMatrix"),It.setOptional(V,re,"bindMatrixInverse");const Ht=re.skeleton;Ht&&(De.floatVertexTextures?(Ht.boneTexture===null&&Ht.computeBoneTexture(),It.setValue(V,"boneTexture",Ht.boneTexture,J),It.setValue(V,"boneTextureSize",Ht.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const as=se.morphAttributes;if((as.position!==void 0||as.normal!==void 0||as.color!==void 0&&De.isWebGL2===!0)&&ue.update(re,se,H,Dt),(Jt||Ge.receiveShadow!==re.receiveShadow)&&(Ge.receiveShadow=re.receiveShadow,It.setValue(V,"receiveShadow",re.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Dn.envMap.value=Q,Dn.flipEnvMap.value=Q.isCubeTexture&&Q.isRenderTargetTexture===!1?-1:1),Jt&&(It.setValue(V,"toneMappingExposure",p.toneMappingExposure),Ge.needsLights&&We(Dn,ei),Te&&H.fog===!0&&Oe.refreshFogUniforms(Dn,Te),Oe.refreshMaterialUniforms(Dn,H,I,C,ae),kr.upload(V,Ge.uniformsList,Dn,J)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(kr.upload(V,Ge.uniformsList,Dn,J),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&It.setValue(V,"center",re.center),It.setValue(V,"modelViewMatrix",re.modelViewMatrix),It.setValue(V,"normalMatrix",re.normalMatrix),It.setValue(V,"modelMatrix",re.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Ht=H.uniformsGroups;for(let os=0,cc=Ht.length;os<cc;os++)if(De.isWebGL2){const Ia=Ht[os];Ee.update(Ia,Dt),Ee.bind(Ia,Dt)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Dt}function We(T,q){T.ambientLightColor.needsUpdate=q,T.lightProbe.needsUpdate=q,T.directionalLights.needsUpdate=q,T.directionalLightShadows.needsUpdate=q,T.pointLights.needsUpdate=q,T.pointLightShadows.needsUpdate=q,T.spotLights.needsUpdate=q,T.spotLightShadows.needsUpdate=q,T.rectAreaLights.needsUpdate=q,T.hemisphereLights.needsUpdate=q}function Ze(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return m},this.setRenderTargetTextures=function(T,q,se){K.get(T.texture).__webglTexture=q,K.get(T.depthTexture).__webglTexture=se;const H=K.get(T);H.__hasExternalTextures=!0,H.__hasExternalTextures&&(H.__autoAllocateDepthBuffer=se===void 0,H.__autoAllocateDepthBuffer||xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,q){const se=K.get(T);se.__webglFramebuffer=q,se.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(T,q=0,se=0){m=T,b=q,v=se;let H=!0,re=null,Te=!1,z=!1;if(T){const Q=K.get(T);Q.__useDefaultFramebuffer!==void 0?(be.bindFramebuffer(36160,null),H=!1):Q.__webglFramebuffer===void 0?J.setupRenderTarget(T):Q.__hasExternalTextures&&J.rebindTextures(T,K.get(T.texture).__webglTexture,K.get(T.depthTexture).__webglTexture);const ne=T.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(z=!0);const de=K.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(re=de[q],Te=!0):De.isWebGL2&&T.samples>0&&J.useMultisampledRTT(T)===!1?re=K.get(T).__webglMultisampledFramebuffer:re=de,M.copy(T.viewport),L.copy(T.scissor),y=T.scissorTest}else M.copy(R).multiplyScalar(I).floor(),L.copy(F).multiplyScalar(I).floor(),y=k;if(be.bindFramebuffer(36160,re)&&De.drawBuffers&&H&&be.drawBuffers(T,re),be.viewport(M),be.scissor(L),be.setScissorTest(y),Te){const Q=K.get(T.texture);V.framebufferTexture2D(36160,36064,34069+q,Q.__webglTexture,se)}else if(z){const Q=K.get(T.texture),ne=q||0;V.framebufferTextureLayer(36160,36064,Q.__webglTexture,se||0,ne)}_=-1},this.readRenderTargetPixels=function(T,q,se,H,re,Te,z){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let X=K.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&z!==void 0&&(X=X[z]),X){be.bindFramebuffer(36160,X);try{const Q=T.texture,ne=Q.format,de=Q.type;if(ne!==nn&&ie.convert(ne)!==V.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const _e=de===Xi&&(xe.has("EXT_color_buffer_half_float")||De.isWebGL2&&xe.has("EXT_color_buffer_float"));if(de!==$n&&ie.convert(de)!==V.getParameter(35738)&&!(de===Vn&&(De.isWebGL2||xe.has("OES_texture_float")||xe.has("WEBGL_color_buffer_float")))&&!_e){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=T.width-H&&se>=0&&se<=T.height-re&&V.readPixels(q,se,H,re,ie.convert(ne),ie.convert(de),Te)}finally{const Q=m!==null?K.get(m).__webglFramebuffer:null;be.bindFramebuffer(36160,Q)}}},this.copyFramebufferToTexture=function(T,q,se=0){const H=Math.pow(2,-se),re=Math.floor(q.image.width*H),Te=Math.floor(q.image.height*H);J.setTexture2D(q,0),V.copyTexSubImage2D(3553,se,0,0,T.x,T.y,re,Te),be.unbindTexture()},this.copyTextureToTexture=function(T,q,se,H=0){const re=q.image.width,Te=q.image.height,z=ie.convert(se.format),X=ie.convert(se.type);J.setTexture2D(se,0),V.pixelStorei(37440,se.flipY),V.pixelStorei(37441,se.premultiplyAlpha),V.pixelStorei(3317,se.unpackAlignment),q.isDataTexture?V.texSubImage2D(3553,H,T.x,T.y,re,Te,z,X,q.image.data):q.isCompressedTexture?V.compressedTexSubImage2D(3553,H,T.x,T.y,q.mipmaps[0].width,q.mipmaps[0].height,z,q.mipmaps[0].data):V.texSubImage2D(3553,H,T.x,T.y,z,X,q.image),H===0&&se.generateMipmaps&&V.generateMipmap(3553),be.unbindTexture()},this.copyTextureToTexture3D=function(T,q,se,H,re=0){if(p.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Te=T.max.x-T.min.x+1,z=T.max.y-T.min.y+1,X=T.max.z-T.min.z+1,Q=ie.convert(H.format),ne=ie.convert(H.type);let de;if(H.isData3DTexture)J.setTexture3D(H,0),de=32879;else if(H.isDataArrayTexture)J.setTexture2DArray(H,0),de=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(37440,H.flipY),V.pixelStorei(37441,H.premultiplyAlpha),V.pixelStorei(3317,H.unpackAlignment);const _e=V.getParameter(3314),Fe=V.getParameter(32878),He=V.getParameter(3316),Ke=V.getParameter(3315),et=V.getParameter(32877),qe=se.isCompressedTexture?se.mipmaps[0]:se.image;V.pixelStorei(3314,qe.width),V.pixelStorei(32878,qe.height),V.pixelStorei(3316,T.min.x),V.pixelStorei(3315,T.min.y),V.pixelStorei(32877,T.min.z),se.isDataTexture||se.isData3DTexture?V.texSubImage3D(de,re,q.x,q.y,q.z,Te,z,X,Q,ne,qe.data):se.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),V.compressedTexSubImage3D(de,re,q.x,q.y,q.z,Te,z,X,Q,qe.data)):V.texSubImage3D(de,re,q.x,q.y,q.z,Te,z,X,Q,ne,qe),V.pixelStorei(3314,_e),V.pixelStorei(32878,Fe),V.pixelStorei(3316,He),V.pixelStorei(3315,Ke),V.pixelStorei(32877,et),re===0&&H.generateMipmaps&&V.generateMipmap(de),be.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?J.setTextureCube(T,0):T.isData3DTexture?J.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?J.setTexture2DArray(T,0):J.setTexture2D(T,0),be.unbindTexture()},this.resetState=function(){b=0,v=0,m=null,be.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}class xm extends tr{}xm.prototype.isWebGL1Renderer=!0;class Zr extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.backgroundIntensity=this.backgroundIntensity),t}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(e){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=e}}class vm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ea,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ft=new D;class Cn{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Cn(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class yi extends Rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Vo=new D,Ho=new D,Wo=new dt,ks=new $r,br=new Qn;class Jr extends _t{constructor(e=new ut,t=new yi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Vo.fromBufferAttribute(t,i-1),Ho.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Vo.distanceTo(Ho);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(i),br.radius+=r,e.ray.intersectsSphere(br)===!1)return;Wo.copy(i).invert(),ks.copy(e.ray).applyMatrix4(Wo);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new D,u=new D,d=new D,f=new D,g=this.isLineSegments?2:1,x=n.index,h=n.attributes.position;if(x!==null){const b=Math.max(0,o.start),v=Math.min(x.count,o.start+o.count);for(let m=b,_=v-1;m<_;m+=g){const w=x.getX(m),M=x.getX(m+1);if(l.fromBufferAttribute(h,w),u.fromBufferAttribute(h,M),ks.distanceSqToSegment(l,u,f,d)>c)continue;f.applyMatrix4(this.matrixWorld);const y=e.ray.origin.distanceTo(f);y<e.near||y>e.far||t.push({distance:y,point:d.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}else{const b=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let m=b,_=v-1;m<_;m+=g){if(l.fromBufferAttribute(h,m),u.fromBufferAttribute(h,m+1),ks.distanceSqToSegment(l,u,f,d)>c)continue;f.applyMatrix4(this.matrixWorld);const M=e.ray.origin.distanceTo(f);M<e.near||M>e.far||t.push({distance:M,point:d.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}const qo=new D,Xo=new D;class ym extends Jr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)qo.fromBufferAttribute(t,i),Xo.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+qo.distanceTo(Xo);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Us extends Jr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Ur extends Rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const $o=new dt,ra=new $r,wr=new Qn,Sr=new D;class Bs extends _t{constructor(e=new ut,t=new Ur){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(i),wr.radius+=r,e.ray.intersectsSphere(wr)===!1)return;$o.copy(i).invert(),ra.copy(e.ray).applyMatrix4($o);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let x=f,p=g;x<p;x++){const h=l.getX(x);Sr.fromBufferAttribute(d,h),jo(Sr,h,c,i,e,t,this)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,p=g;x<p;x++)Sr.fromBufferAttribute(d,x),jo(Sr,x,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function jo(s,e,t,n,i,r,o){const a=ra.distanceSqToPoint(s);if(a<t){const c=new D;ra.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:o})}}class Kr extends Ut{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class un{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],f=n[i+1]-u,g=(o-u)/f;return(i+g)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new we:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new D,i=[],r=[],o=[],a=new D,c=new dt;for(let g=0;g<=e;g++){const x=g/e;i[g]=this.getTangentAt(x,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(i[g-1],i[g]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(yt(i[g-1].dot(i[g]),-1,1));r[g].applyMatrix4(c.makeRotationAxis(a,x))}o[g].crossVectors(i[g],r[g])}if(t===!0){let g=Math.acos(yt(r[0].dot(r[e]),-1,1));g/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(g=-g);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(i[x],g*x)),o[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class _a extends un{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t){const n=t||new we,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,g=l-this.aY;c=f*u-g*d+this.aX,l=f*d+g*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class _m extends _a{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ba(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,g=(a-o)/u-(c-o)/(u+d)+(c-a)/d;f*=u,g*=u,i(o,a,f,g)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Mr=new D,Gs=new ba,Vs=new ba,Hs=new ba;class bm extends un{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Mr.subVectors(i[0],i[1]).add(i[0]),l=Mr);const d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Mr.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Mr),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(d),g),p=Math.pow(d.distanceToSquared(f),g),h=Math.pow(f.distanceToSquared(u),g);p<1e-4&&(p=1),x<1e-4&&(x=p),h<1e-4&&(h=p),Gs.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,x,p,h),Vs.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,x,p,h),Hs.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,x,p,h)}else this.curveType==="catmullrom"&&(Gs.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Vs.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),Hs.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return n.set(Gs.calc(c),Vs.calc(c),Hs.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Yo(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function wm(s,e){const t=1-s;return t*t*e}function Sm(s,e){return 2*(1-s)*s*e}function Mm(s,e){return s*s*e}function Vi(s,e,t,n){return wm(s,e)+Sm(s,t)+Mm(s,n)}function Em(s,e){const t=1-s;return t*t*t*e}function Tm(s,e){const t=1-s;return 3*t*t*s*e}function Am(s,e){return 3*(1-s)*s*s*e}function Cm(s,e){return s*s*s*e}function Hi(s,e,t,n,i){return Em(s,e)+Tm(s,t)+Am(s,n)+Cm(s,i)}class Yl extends un{constructor(e=new we,t=new we,n=new we,i=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new we){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hi(e,i.x,r.x,o.x,a.x),Hi(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Lm extends un{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hi(e,i.x,r.x,o.x,a.x),Hi(e,i.y,r.y,o.y,a.y),Hi(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class wa extends un{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t){const n=t||new we;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pm extends un{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zl extends un{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Vi(e,i.x,r.x,o.x),Vi(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rm extends un{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Vi(e,i.x,r.x,o.x),Vi(e,i.y,r.y,o.y),Vi(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jl extends un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Yo(a,c.x,l.x,u.x,d.x),Yo(a,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new we().fromArray(i))}return this}}var Kl=Object.freeze({__proto__:null,ArcCurve:_m,CatmullRomCurve3:bm,CubicBezierCurve:Yl,CubicBezierCurve3:Lm,EllipseCurve:_a,LineCurve:wa,LineCurve3:Pm,QuadraticBezierCurve:Zl,QuadraticBezierCurve3:Rm,SplineCurve:Jl});class Dm extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);e.equals(t)||this.curves.push(new wa(t,e))}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Kl[i.type]().fromJSON(i))}return this}}class sa extends Dm{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new wa(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Zl(this.currentPoint.clone(),new we(e,t),new we(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Yl(this.currentPoint.clone(),new we(e,t),new we(n,i),new we(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Jl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new _a(e,t,n,i,r,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Sa extends ut{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=yt(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,d=new D,f=new we,g=new D,x=new D,p=new D;let h=0,b=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:h=e[v+1].x-e[v].x,b=e[v+1].y-e[v].y,g.x=b*1,g.y=-h,g.z=b*0,p.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case e.length-1:c.push(p.x,p.y,p.z);break;default:h=e[v+1].x-e[v].x,b=e[v+1].y-e[v].y,g.x=b*1,g.y=-h,g.z=b*0,x.copy(g),g.x+=p.x,g.y+=p.y,g.z+=p.z,g.normalize(),c.push(g.x,g.y,g.z),p.copy(x)}for(let v=0;v<=t;v++){const m=n+v*u*i,_=Math.sin(m),w=Math.cos(m);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*_,d.y=e[M].y,d.z=e[M].x*w,o.push(d.x,d.y,d.z),f.x=v/t,f.y=M/(e.length-1),a.push(f.x,f.y);const L=c[3*M+0]*_,y=c[3*M+1],E=c[3*M+0]*w;l.push(L,y,E)}}for(let v=0;v<t;v++)for(let m=0;m<e.length-1;m++){const _=m+v*e.length,w=_,M=_+e.length,L=_+e.length+1,y=_+1;r.push(w,M,y),r.push(L,y,M)}this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(l,3))}static fromJSON(e){return new Sa(e.points,e.segments,e.phiStart,e.phiLength)}}class Br extends sa{constructor(e){super(e),this.uuid=cn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new sa().fromJSON(i))}return this}}const Im={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Ql(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,d,f,g;if(n&&(r=km(s,e,r,t)),s.length>80*t){a=l=s[0],c=u=s[1];for(let x=t;x<i;x+=t)d=s[x],f=s[x+1],d<a&&(a=d),f<c&&(c=f),d>l&&(l=d),f>u&&(u=f);g=Math.max(l-a,u-c),g=g!==0?32767/g:0}return Yi(r,o,t,a,c,g,0),o}};function Ql(s,e,t,n,i){let r,o;if(i===Ym(s,e,t,n)>0)for(r=e;r<t;r+=n)o=Zo(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=Zo(r,s[r],s[r+1],o);return o&&Qr(o,o.next)&&(Ji(o),o=o.next),o}function Jn(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Qr(t,t.next)||ht(t.prev,t,t.next)===0)){if(Ji(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Yi(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Hm(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?Fm(s,n,i,r):zm(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Ji(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Om(Jn(s),e,t),Yi(s,e,t,n,i,r,2)):o===2&&Nm(s,e,t,n,i,r):Yi(Jn(s),e,t,n,i,r,1);break}}}function zm(s){const e=s.prev,t=s,n=s.next;if(ht(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=i<r?i<o?i:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,f=i>r?i>o?i:o:r>o?r:o,g=a>c?a>l?a:l:c>l?c:l;let x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=f&&x.y>=d&&x.y<=g&&_i(i,a,r,c,o,l,x.x,x.y)&&ht(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Fm(s,e,t,n){const i=s.prev,r=s,o=s.next;if(ht(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,d=r.y,f=o.y,g=a<c?a<l?a:l:c<l?c:l,x=u<d?u<f?u:f:d<f?d:f,p=a>c?a>l?a:l:c>l?c:l,h=u>d?u>f?u:f:d>f?d:f,b=aa(g,x,e,t,n),v=aa(p,h,e,t,n);let m=s.prevZ,_=s.nextZ;for(;m&&m.z>=b&&_&&_.z<=v;){if(m.x>=g&&m.x<=p&&m.y>=x&&m.y<=h&&m!==i&&m!==o&&_i(a,u,c,d,l,f,m.x,m.y)&&ht(m.prev,m,m.next)>=0||(m=m.prevZ,_.x>=g&&_.x<=p&&_.y>=x&&_.y<=h&&_!==i&&_!==o&&_i(a,u,c,d,l,f,_.x,_.y)&&ht(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;m&&m.z>=b;){if(m.x>=g&&m.x<=p&&m.y>=x&&m.y<=h&&m!==i&&m!==o&&_i(a,u,c,d,l,f,m.x,m.y)&&ht(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;_&&_.z<=v;){if(_.x>=g&&_.x<=p&&_.y>=x&&_.y<=h&&_!==i&&_!==o&&_i(a,u,c,d,l,f,_.x,_.y)&&ht(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Om(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Qr(i,r)&&ec(i,n,n.next,r)&&Zi(i,r)&&Zi(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ji(n),Ji(n.next),n=s=r),n=n.next}while(n!==s);return Jn(n)}function Nm(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xm(o,a)){let c=tc(o,a);o=Jn(o,o.next),c=Jn(c,c.next),Yi(o,e,t,n,i,r,0),Yi(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function km(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Ql(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(qm(l));for(i.sort(Um),r=0;r<i.length;r++)t=Bm(i[r],t);return t}function Um(s,e){return s.x-e.x}function Bm(s,e){const t=Gm(s,e);if(!t)return e;const n=tc(t,s);return Jn(n,n.next),Jn(t,t.next)}function Gm(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let u=1/0,d;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&_i(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),Zi(t,s)&&(d<u||d===u&&(t.x>i.x||t.x===i.x&&Vm(i,t)))&&(i=t,u=d)),t=t.next;while(t!==a);return i}function Vm(s,e){return ht(s.prev,s,e.prev)<0&&ht(e.next,s,s.next)<0}function Hm(s,e,t,n){let i=s;do i.z===0&&(i.z=aa(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Wm(i)}function Wm(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function aa(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function qm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function _i(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Xm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!$m(s,e)&&(Zi(s,e)&&Zi(e,s)&&jm(s,e)&&(ht(s.prev,s,e.prev)||ht(s,e.prev,e))||Qr(s,e)&&ht(s.prev,s,s.next)>0&&ht(e.prev,e,e.next)>0)}function ht(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Qr(s,e){return s.x===e.x&&s.y===e.y}function ec(s,e,t,n){const i=Tr(ht(s,e,t)),r=Tr(ht(s,e,n)),o=Tr(ht(t,n,s)),a=Tr(ht(t,n,e));return!!(i!==r&&o!==a||i===0&&Er(s,t,e)||r===0&&Er(s,n,e)||o===0&&Er(t,s,n)||a===0&&Er(t,e,n))}function Er(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Tr(s){return s>0?1:s<0?-1:0}function $m(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&ec(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Zi(s,e){return ht(s.prev,s,s.next)<0?ht(s,e,s.next)>=0&&ht(s,s.prev,e)>=0:ht(s,e,s.prev)<0||ht(s,s.next,e)<0}function jm(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function tc(s,e){const t=new oa(s.i,s.x,s.y),n=new oa(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Zo(s,e,t,n){const i=new oa(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ji(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function oa(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ym(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Si{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Si.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];Jo(e),Ko(n,e);let o=e.length;t.forEach(Jo);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Ko(n,t[c]);const a=Im.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Jo(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Ko(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Ma extends ut{constructor(e=new Br([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new gt(i,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:g-.1,p=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3;const b=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Zm;let m,_=!1,w,M,L,y;b&&(m=b.getSpacedPoints(u),_=!0,f=!1,w=b.computeFrenetFrames(u,!1),M=new D,L=new D,y=new D),f||(h=0,g=0,x=0,p=0);const E=a.extractPoints(l);let C=E.shape;const I=E.holes;if(!Si.isClockWise(C)){C=C.reverse();for(let K=0,J=I.length;K<J;K++){const ye=I[K];Si.isClockWise(ye)&&(I[K]=ye.reverse())}}const P=Si.triangulateShape(C,I),R=C;for(let K=0,J=I.length;K<J;K++){const ye=I[K];C=C.concat(ye)}function F(K,J,ye){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().multiplyScalar(ye).add(K)}const k=C.length,j=P.length;function $(K,J,ye){let Me,ve,ke;const Ie=K.x-J.x,fe=K.y-J.y,Oe=ye.x-K.x,Be=ye.y-K.y,A=Ie*Ie+fe*fe,S=Ie*Be-fe*Oe;if(Math.abs(S)>Number.EPSILON){const Z=Math.sqrt(A),le=Math.sqrt(Oe*Oe+Be*Be),ue=J.x-fe/Z,pe=J.y+Ie/Z,O=ye.x-Be/le,ie=ye.y+Oe/le,ee=((O-ue)*Be-(ie-pe)*Oe)/(Ie*Be-fe*Oe);Me=ue+Ie*ee-K.x,ve=pe+fe*ee-K.y;const Ee=Me*Me+ve*ve;if(Ee<=2)return new we(Me,ve);ke=Math.sqrt(Ee/2)}else{let Z=!1;Ie>Number.EPSILON?Oe>Number.EPSILON&&(Z=!0):Ie<-Number.EPSILON?Oe<-Number.EPSILON&&(Z=!0):Math.sign(fe)===Math.sign(Be)&&(Z=!0),Z?(Me=-fe,ve=Ie,ke=Math.sqrt(A)):(Me=Ie,ve=fe,ke=Math.sqrt(A/2))}return new we(Me/ke,ve/ke)}const ce=[];for(let K=0,J=R.length,ye=J-1,Me=K+1;K<J;K++,ye++,Me++)ye===J&&(ye=0),Me===J&&(Me=0),ce[K]=$(R[K],R[ye],R[Me]);const ae=[];let Y,W=ce.concat();for(let K=0,J=I.length;K<J;K++){const ye=I[K];Y=[];for(let Me=0,ve=ye.length,ke=ve-1,Ie=Me+1;Me<ve;Me++,ke++,Ie++)ke===ve&&(ke=0),Ie===ve&&(Ie=0),Y[Me]=$(ye[Me],ye[ke],ye[Ie]);ae.push(Y),W=W.concat(Y)}for(let K=0;K<h;K++){const J=K/h,ye=g*Math.cos(J*Math.PI/2),Me=x*Math.sin(J*Math.PI/2)+p;for(let ve=0,ke=R.length;ve<ke;ve++){const Ie=F(R[ve],ce[ve],Me);Se(Ie.x,Ie.y,-ye)}for(let ve=0,ke=I.length;ve<ke;ve++){const Ie=I[ve];Y=ae[ve];for(let fe=0,Oe=Ie.length;fe<Oe;fe++){const Be=F(Ie[fe],Y[fe],Me);Se(Be.x,Be.y,-ye)}}}const oe=x+p;for(let K=0;K<k;K++){const J=f?F(C[K],W[K],oe):C[K];_?(L.copy(w.normals[0]).multiplyScalar(J.x),M.copy(w.binormals[0]).multiplyScalar(J.y),y.copy(m[0]).add(L).add(M),Se(y.x,y.y,y.z)):Se(J.x,J.y,0)}for(let K=1;K<=u;K++)for(let J=0;J<k;J++){const ye=f?F(C[J],W[J],oe):C[J];_?(L.copy(w.normals[K]).multiplyScalar(ye.x),M.copy(w.binormals[K]).multiplyScalar(ye.y),y.copy(m[K]).add(L).add(M),Se(y.x,y.y,y.z)):Se(ye.x,ye.y,d/u*K)}for(let K=h-1;K>=0;K--){const J=K/h,ye=g*Math.cos(J*Math.PI/2),Me=x*Math.sin(J*Math.PI/2)+p;for(let ve=0,ke=R.length;ve<ke;ve++){const Ie=F(R[ve],ce[ve],Me);Se(Ie.x,Ie.y,d+ye)}for(let ve=0,ke=I.length;ve<ke;ve++){const Ie=I[ve];Y=ae[ve];for(let fe=0,Oe=Ie.length;fe<Oe;fe++){const Be=F(Ie[fe],Y[fe],Me);_?Se(Be.x,Be.y+m[u-1].y,m[u-1].x+ye):Se(Be.x,Be.y,d+ye)}}}he(),me();function he(){const K=i.length/3;if(f){let J=0,ye=k*J;for(let Me=0;Me<j;Me++){const ve=P[Me];xe(ve[2]+ye,ve[1]+ye,ve[0]+ye)}J=u+h*2,ye=k*J;for(let Me=0;Me<j;Me++){const ve=P[Me];xe(ve[0]+ye,ve[1]+ye,ve[2]+ye)}}else{for(let J=0;J<j;J++){const ye=P[J];xe(ye[2],ye[1],ye[0])}for(let J=0;J<j;J++){const ye=P[J];xe(ye[0]+k*u,ye[1]+k*u,ye[2]+k*u)}}n.addGroup(K,i.length/3-K,0)}function me(){const K=i.length/3;let J=0;V(R,J),J+=R.length;for(let ye=0,Me=I.length;ye<Me;ye++){const ve=I[ye];V(ve,J),J+=ve.length}n.addGroup(K,i.length/3-K,1)}function V(K,J){let ye=K.length;for(;--ye>=0;){const Me=ye;let ve=ye-1;ve<0&&(ve=K.length-1);for(let ke=0,Ie=u+h*2;ke<Ie;ke++){const fe=k*ke,Oe=k*(ke+1),Be=J+Me+fe,A=J+ve+fe,S=J+ve+Oe,Z=J+Me+Oe;De(Be,A,S,Z)}}}function Se(K,J,ye){c.push(K),c.push(J),c.push(ye)}function xe(K,J,ye){be(K),be(J),be(ye);const Me=i.length/3,ve=v.generateTopUV(n,i,Me-3,Me-2,Me-1);Ne(ve[0]),Ne(ve[1]),Ne(ve[2])}function De(K,J,ye,Me){be(K),be(J),be(Me),be(J),be(ye),be(Me);const ve=i.length/3,ke=v.generateSideWallUV(n,i,ve-6,ve-3,ve-2,ve-1);Ne(ke[0]),Ne(ke[1]),Ne(ke[3]),Ne(ke[1]),Ne(ke[2]),Ne(ke[3])}function be(K){i.push(c[K*3+0]),i.push(c[K*3+1]),i.push(c[K*3+2])}function Ne(K){r.push(K.x),r.push(K.y)}}}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Jm(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Kl[i.type]().fromJSON(i)),new Ma(n,e.options)}}const Zm={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new we(r,o),new we(a,c),new we(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],d=e[n*3+2],f=e[i*3],g=e[i*3+1],x=e[i*3+2],p=e[r*3],h=e[r*3+1],b=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new we(o,1-c),new we(l,1-d),new we(f,1-x),new we(p,1-b)]:[new we(a,1-c),new we(u,1-d),new we(g,1-x),new we(h,1-b)]}};function Jm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ct extends ut{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],d=new D,f=new D,g=[],x=[],p=[],h=[];for(let b=0;b<=n;b++){const v=[],m=b/n;let _=0;b==0&&o==0?_=.5/t:b==n&&c==Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){const M=w/t;d.x=-e*Math.cos(i+M*r)*Math.sin(o+m*a),d.y=e*Math.cos(o+m*a),d.z=e*Math.sin(i+M*r)*Math.sin(o+m*a),x.push(d.x,d.y,d.z),f.copy(d).normalize(),p.push(f.x,f.y,f.z),h.push(M+_,1-m),v.push(l++)}u.push(v)}for(let b=0;b<n;b++)for(let v=0;v<t;v++){const m=u[b][v+1],_=u[b][v],w=u[b+1][v],M=u[b+1][v+1];(b!==0||o>0)&&g.push(m,_,M),(b!==n-1||c<Math.PI)&&g.push(_,w,M)}this.setIndex(g),this.setAttribute("position",new gt(x,3)),this.setAttribute("normal",new gt(p,3)),this.setAttribute("uv",new gt(h,2))}static fromJSON(e){return new ct(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Km extends ut{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,i=new D,r=new D;if(e.index!==null){const o=e.attributes.position,a=e.index;let c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,u=c.length;l<u;++l){const d=c[l],f=d.start,g=d.count;for(let x=f,p=f+g;x<p;x+=3)for(let h=0;h<3;h++){const b=a.getX(x+h),v=a.getX(x+(h+1)%3);i.fromBufferAttribute(o,b),r.fromBufferAttribute(o,v),Qo(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){const u=3*a+l,d=3*a+(l+1)%3;i.fromBufferAttribute(o,u),r.fromBufferAttribute(o,d),Qo(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new gt(t,3))}}}function Qo(s,e,t){const n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}class Ki extends Rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bn extends Rn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new je(16777215),this.specular=new je(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const qr={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Qm{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){const d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){const g=l[d],x=l[d+1];if(g.global&&(g.lastIndex=0),g.test(u))return x}return null}}}const eg=new Qm;class es{constructor(e){this.manager=e!==void 0?e:eg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}const gn={};class tg extends Error{constructor(e,t){super(e),this.response=t}}class ng extends es{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=qr.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(gn[e]!==void 0){gn[e].push({onLoad:t,onProgress:n,onError:i});return}gn[e]=[],gn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=gn[e],d=l.body.getReader(),f=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),g=f?parseInt(f):0,x=g!==0;let p=0;const h=new ReadableStream({start(b){v();function v(){d.read().then(({done:m,value:_})=>{if(m)b.close();else{p+=_.byteLength;const w=new ProgressEvent("progress",{lengthComputable:x,loaded:p,total:g});for(let M=0,L=u.length;M<L;M++){const y=u[M];y.onProgress&&y.onProgress(w)}b.enqueue(_),v()}})}}});return new Response(h)}else throw new tg(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,g=new TextDecoder(f);return l.arrayBuffer().then(x=>g.decode(x))}}}).then(l=>{qr.add(e,l);const u=gn[e];delete gn[e];for(let d=0,f=u.length;d<f;d++){const g=u[d];g.onLoad&&g.onLoad(l)}}).catch(l=>{const u=gn[e];if(u===void 0)throw this.manager.itemError(e),l;delete gn[e];for(let d=0,f=u.length;d<f;d++){const g=u[d];g.onError&&g.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class ig extends es{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=qr.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=ji("img");function c(){u(),qr.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(d){u(),i&&i(d),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class ft extends es{constructor(e){super(e)}load(e,t,n,i){const r=new Ut,o=new ig(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class ts extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class rg extends ts{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DefaultUp),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ws=new dt,el=new D,tl=new D;class nc{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new va,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;el.setFromMatrixPosition(e.matrixWorld),t.position.copy(el),tl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tl),t.updateMatrixWorld(),Ws.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ws),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ws)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const nl=new dt,Oi=new D,qs=new D;class sg extends nc{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new we(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Oi.setFromMatrixPosition(e.matrixWorld),n.position.copy(Oi),qs.copy(n.position),qs.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(qs),n.updateMatrixWorld(),i.makeTranslation(-Oi.x,-Oi.y,-Oi.z),nl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nl)}}class Wi extends ts{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new sg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ag extends nc{constructor(){super(new Wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class og extends ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DefaultUp),this.updateMatrix(),this.target=new _t,this.shadow=new ag}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ns extends ts{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class lg extends ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Ea{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=il(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=il();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function il(){return(typeof performance>"u"?Date:performance).now()}class la extends vm{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}class is{constructor(e,t,n=0,i=1/0){this.ray=new $r(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return ca(e,this,n,t),n.sort(rl),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)ca(e[i],this,n,t);return n.sort(rl),n}}function rl(s,e){return s.distance-e.distance}function ca(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){const i=s.children;for(let r=0,o=i.length;r<o;r++)ca(i[r],e,t,!0)}}class sl{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(yt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const al=new D,Ar=new D;class cg{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){al.subVectors(e,this.start),Ar.subVectors(this.end,this.start);const n=Ar.dot(Ar);let r=Ar.dot(al)/n;return t&&(r=yt(r,0,1)),r}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class ug{constructor(){this.type="ShapePath",this.color=new je,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new sa,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(b){const v=[];for(let m=0,_=b.length;m<_;m++){const w=b[m],M=new Br;M.curves=w.curves,v.push(M)}return v}function n(b,v){const m=v.length;let _=!1;for(let w=m-1,M=0;M<m;w=M++){let L=v[w],y=v[M],E=y.x-L.x,C=y.y-L.y;if(Math.abs(C)>Number.EPSILON){if(C<0&&(L=v[M],E=-E,y=v[w],C=-C),b.y<L.y||b.y>y.y)continue;if(b.y===L.y){if(b.x===L.x)return!0}else{const I=C*(b.x-L.x)-E*(b.y-L.y);if(I===0)return!0;if(I<0)continue;_=!_}}else{if(b.y!==L.y)continue;if(y.x<=b.x&&b.x<=L.x||L.x<=b.x&&b.x<=y.x)return!0}}return _}const i=Si.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c;const l=[];if(r.length===1)return a=r[0],c=new Br,c.curves=a.curves,l.push(c),l;let u=!i(r[0].getPoints());u=e?!u:u;const d=[],f=[];let g=[],x=0,p;f[x]=void 0,g[x]=[];for(let b=0,v=r.length;b<v;b++)a=r[b],p=a.getPoints(),o=i(p),o=e?!o:o,o?(!u&&f[x]&&x++,f[x]={s:new Br,p},f[x].s.curves=a.curves,u&&x++,g[x]=[]):g[x].push({h:a,p:p[0]});if(!f[0])return t(r);if(f.length>1){let b=!1,v=0;for(let m=0,_=f.length;m<_;m++)d[m]=[];for(let m=0,_=f.length;m<_;m++){const w=g[m];for(let M=0;M<w.length;M++){const L=w[M];let y=!0;for(let E=0;E<f.length;E++)n(L.p,f[E].p)&&(m!==E&&v++,y?(y=!1,d[E].push(L)):b=!0);y&&d[m].push(L)}}v>0&&b===!1&&(g=d)}let h;for(let b=0,v=f.length;b<v;b++){c=f[b].s,l.push(c),h=g[b];for(let m=0,_=h.length;m<_;m++)c.holes.push(h[m].h)}return l}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ha}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ha);const dg="https://gis.ngdc.noaa.gov/arcgis/rest/services/DEM_mosaics/DEM_global_mosaic/ImageServer/exportImage";function hg({planet:s,camera:e,enabled:t,status:n}){const i=new ft,r=new D,o={regionalRelief:{value:null},regionalBounds:{value:new tt},regionalOpacity:{value:0}},a=new Map;let c="",l="",u="",d=0,f=0,g=0,x=!1;const p=s.material;p.onBeforeCompile=v=>{Object.assign(v.uniforms,o),v.fragmentShader=`
            uniform sampler2D regionalRelief;
            uniform vec4 regionalBounds;
            uniform float regionalOpacity;
        `+v.fragmentShader.replace("#include <map_fragment>",`
            #include <map_fragment>
            if (regionalOpacity > 0.0) {
                vec2 cell = (vUv - regionalBounds.xy) / regionalBounds.zw;
                vec2 edge = min(cell, 1.0 - cell);
                float fade = smoothstep(0.0, 0.20, min(edge.x, edge.y));
                if (fade > 0.0) {
                    vec3 terrain = texture2D(regionalRelief, cell).rgb;
                    vec2 stepUV = vec2(0.006, 0.0);
                    vec3 nearby = 0.25 * (
                        texture2D(regionalRelief, cell + stepUV).rgb +
                        texture2D(regionalRelief, cell - stepUV).rgb +
                        texture2D(regionalRelief, cell + stepUV.yx).rgb +
                        texture2D(regionalRelief, cell - stepUV.yx).rgb
                    );
                    float shade = dot(terrain - nearby, vec3(0.2126, 0.7152, 0.0722));
                    diffuseColor.rgb *= 1.0 + clamp(shade * 3.0, -0.55, 0.55) * fade * regionalOpacity;
                }
            }
        `)};function h(v,m){a.delete(v),a.set(v,m),o.regionalRelief.value=m.texture,o.regionalBounds.value.copy(m.bounds),o.regionalOpacity.value=.93,l=v,n.textContent=`Regional detail · NOAA · ~${m.arcseconds}″ display sampling`}function b(){const v=performance.now();if(v-f<200)return;f=v,s.worldToLocal(r.copy(e.position));const m=r.length()/.11;if(!t()||!p.visible||m>=1.85){c="",l&&(o.regionalOpacity.value=0,n.textContent="",l=""),n.textContent&&!l&&(n.textContent="");return}const _=m<1.27?5:m<1.55?15:45,w=ki.radToDeg(Math.atan2(-r.z,r.x)),M=ki.radToDeg(Math.asin(r.y/r.length())),L=_/2,y=ki.clamp(Math.round(w/L)*L-L,-180,180-_),E=ki.clamp(Math.round(M/L)*L-L,-90,90-_),C=`${_}/${y}/${E}`;if(c!==C&&(d=0),c=C,l===C){n.textContent=`Regional detail · NOAA · ~${a.get(C).arcseconds}″ display sampling`;return}const I=a.get(C);if(I){h(C,I);return}if(u||v<d||v<g)return;const B=1200,P=new URLSearchParams({bbox:[y,E,y+_,E+_].join(","),bboxSR:"4326",imageSR:"4326",size:`${B},${B}`,format:"jpg",renderingRule:JSON.stringify({rasterFunction:"ColorHillshade"}),f:"image"});u=C,g=v+1100,n.textContent="Loading regional NOAA relief…",i.load(`${dg}?${P}`,R=>{if(u="",x){R.dispose();return}const F={texture:R,arcseconds:_*3600/B,bounds:new tt((y+180)/360,(E+90)/180,_/360,_/180)};for(a.set(C,F),c===C&&t()&&p.visible&&h(C,F);a.size>8;){const k=[...a.keys()].find(j=>j!==l);a.get(k).texture.dispose(),a.delete(k)}},void 0,()=>{u="",!x&&c===C&&(d=performance.now()+2e4,n.textContent="Regional map unavailable. Using global relief.")})}return{update:b,dispose(){x=!0,a.forEach(({texture:v})=>v.dispose()),a.clear()}}}function ic({id:s,label:e,panels:t,actions:n=[],clearLabel:i="Globe",clearTitle:r="Hide windows to explore the globe"}){const o=document.createElement("div");o.id=s,o.innerHTML=`<nav class="earth-window-dock" aria-label="${e}">
        ${t.map(({key:g,label:x})=>`<button type="button" data-open="${g}">${x}</button>`).join("")}
        ${n.map(({key:g,label:x,title:p})=>`<button type="button" data-action="${g}" title="${p}">${x}</button>`).join("")}
        <button type="button" data-clear title="${r}">${i}</button>
        <button type="button" data-reset title="Restore window positions" aria-label="Reset window positions">↺</button>
    </nav>`;const a=new AbortController,c={signal:a.signal},l=[];let u=251;function d({key:g,title:x,side:p=g}){const h=document.createElement("section");h.className=`earth-window earth-window-${p}`,h.setAttribute("aria-label",x),h.innerHTML=`<header><span tabindex="0" role="button" class="earth-window-handle" title="Click to expand or minimise; drag to move">${x}</span><button data-close aria-label="Close ${x}" title="Close panel">×</button></header><div class="earth-window-body"></div>`,o.append(h);const b=h.querySelector(".earth-window-body"),v=h.querySelector(".earth-window-handle"),m=h.querySelector("[data-close]"),_=()=>{var F;(F=R.onHide)==null||F.call(R)},w=o.querySelector(`[data-open="${g}"]`),M=()=>{const F=String(!h.hidden&&!b.hidden);w.setAttribute("aria-expanded",F),v.setAttribute("aria-expanded",F)},L=()=>{h.hidden=!0,_(),M()},y=()=>{var F;innerWidth<900&&l.forEach(k=>{k.panel!==h&&k.hide()}),h.hidden=!1,b.hidden=!1,h.style.zIndex=String(++u),M(),(F=R.onShow)==null||F.call(R)};h.addEventListener("pointerdown",()=>{h.style.zIndex=String(++u)},c);const E=()=>{b.hidden=!0,_(),M()};m.onclick=F=>{F.stopPropagation(),L(),w.focus()};let C=!1;const I=()=>{b.hidden?y():E()};h.querySelector("header").addEventListener("click",F=>{if(!F.target.closest("button")){if(C){C=!1;return}I()}},c),w.onclick=()=>{!h.hidden&&!b.hidden?L():y()};const B=(F,k)=>{const j=Math.max(8,Math.min(F,innerWidth-h.offsetWidth-8)),$=Math.max(8,Math.min(k,innerHeight-150));Object.assign(h.style,{left:`${j}px`,top:`${$}px`,right:"auto",maxHeight:`${innerHeight-$-110}px`})};let P=null;v.addEventListener("pointerdown",F=>{if(F.button!==0)return;C=!1;const k=h.getBoundingClientRect();P={id:F.pointerId,x:F.clientX,y:F.clientY,left:k.left,top:k.top},v.setPointerCapture(F.pointerId)},c),v.addEventListener("pointermove",F=>{if(P&&P.id===F.pointerId){const k=F.clientX-P.x,j=F.clientY-P.y;Math.hypot(k,j)>5&&(C=!0),C&&B(P.left+k,P.top+j)}},c);for(const F of["pointerup","pointercancel","lostpointercapture"])v.addEventListener(F,()=>{P=null},c);v.addEventListener("keydown",F=>{if(F.key==="Enter"||F.key===" "){F.preventDefault(),I();return}if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(F.key))return;F.preventDefault();const k=h.getBoundingClientRect();B(k.left+(F.key==="ArrowRight"?20:F.key==="ArrowLeft"?-20:0),k.top+(F.key==="ArrowDown"?20:F.key==="ArrowUp"?-20:0))},c),window.addEventListener("resize",()=>{if(!h.hidden){const F=h.getBoundingClientRect();B(F.left,F.top)}},c);const R={panel:h,body:b,show:y,hide:L,sync:M,onHide:null,onShow:null};return h.hidden=!0,l.push(R),M(),R}const f=Object.fromEntries(t.map(g=>[g.key,d(g)]));return o.querySelector("[data-clear]").onclick=()=>l.forEach(g=>g.hide()),o.querySelector("[data-reset]").onclick=()=>l.forEach(g=>{g.panel.style.cssText=""}),window.addEventListener("keydown",g=>{g.key==="Escape"&&!document.querySelector("dialog[open]")&&l.forEach(x=>x.hide())},c),document.body.append(o),{root:o,panels:f,dispose(){a.abort(),o.remove()}}}function fg(){const s=ic({id:"earth-workspace",label:"Earth windows",panels:[{key:"layers",label:"☷ Layers",title:"Earth layers"},{key:"details",label:"▤ Details",title:"Research & events"}]}),{layers:e,details:t}=s.panels,n={...s,layers:e.panel,layerHost:e.body,detailHost:t.body,onHideDetails:()=>{},showDetails(){t.show(),t.body.scrollTop=0}};return t.onHide=()=>n.onHideDetails(),n}const Gr=[[0,"#64a4ff"],[5,"#48e5da"],[10,"#a8f578"],[15,"#ffd36a"],[20,"#ff725a"]],Cr=Gr.map(([s,e])=>[s,new je(e)]),ol=1100,xn=21,Lr=Math.PI/180,ll=1.15,cl=s=>((s+180)%360+360)%360-180;function pg(s){const e=new ut,t=new pt(new Float32Array(ol*(xn-1)*6),3).setUsage(An),n=new pt(new Float32Array(t.count*3),3).setUsage(An),i=new pt(new Float32Array(t.count),1).setUsage(An);e.setAttribute("position",t),e.setAttribute("windColor",n),e.setAttribute("windFade",i);const r=new D,o=new Bt({transparent:!0,depthWrite:!1,uniforms:{eye:{value:r}},vertexShader:`attribute vec3 windColor;attribute float windFade;
            varying vec3 tint;varying float alpha;varying vec3 point;
            void main(){tint=windColor;alpha=windFade;point=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 eye;varying vec3 tint;varying float alpha;varying vec3 point;
            void main(){
                float front=dot(normalize(point),normalize(eye-point));
                gl_FragColor=vec4(mix(tint,vec3(1.),alpha*.28),alpha*smoothstep(0.,.22,front));
                #include <encodings_fragment>
            }`}),a=new ym(e,o);a.visible=!1,a.frustumCulled=!1,a.renderOrder=4,a.onBeforeRender=(p,h,b)=>{b.getWorldPosition(r),a.worldToLocal(r)};const c=Array.from({length:ol},()=>({lon:0,lat:0,life:0,count:0,index:0,history:new Float32Array(xn*4)}));let l,u=0;function d(p,h){const b=cl(p)+180,v=90-h,m=Math.floor(b),_=Math.floor(v),w=b-m,M=v-_,L=(_*360+m)*2,y=(_*360+(m+1)%360)*2,E=L+720,C=y+720,I=((l[L]*(1-w)+l[y]*w)*(1-M)+(l[E]*(1-w)+l[C]*w)*M)*.01,B=((l[L+1]*(1-w)+l[y+1]*w)*(1-M)+(l[E+1]*(1-w)+l[C+1]*w)*M)*.01;return[I,B]}function f(p){p.lon=Math.random()*360-180,p.lat=Math.asin((Math.random()*2-1)*.995)/Lr,p.life=1.9+Math.random()*2.7,p.count=0,p.index=0}function g(p,h,b,v,m){const _=h*4,w=b*3;t.array[w]=p[_],t.array[w+1]=p[_+1],t.array[w+2]=p[_+2],n.array[w]=m.r,n.array[w+1]=m.g,n.array[w+2]=m.b,i.array[b]=v}function x(p){if(!a.visible||!l||(u+=p,u<1/30))return;const h=Math.min(u,.07);u=0;let b=0;const v=new je;for(const m of c){m.life-=h,(m.life<=0||Math.abs(m.lat)>86)&&f(m);const[_,w]=d(m.lon,m.lat),M=Math.hypot(_,w);m.lon=cl(m.lon+_*ll*h/Math.max(.07,Math.cos(m.lat*Lr))),m.lat+=w*ll*h;const L=m.lat*Lr,y=m.lon*Lr,E=m.index*4,C=s*1.145;m.history[E]=C*Math.cos(L)*Math.cos(y),m.history[E+1]=C*Math.sin(L),m.history[E+2]=-C*Math.cos(L)*Math.sin(y);const I=m.index;m.index=(I+1)%xn,m.count=Math.min(xn,m.count+1);const B=Math.min(Cr.length-2,Math.floor(M/5));v.copy(Cr[B][1]).lerp(Cr[B+1][1],Math.min(1,(M-Cr[B][0])/5));for(let P=1;P<m.count;P++){const R=(I-m.count+P+xn)%xn,F=(R+1)%xn,k=Math.min(1,m.life*5);g(m.history,R,b++,k*Math.sqrt((P-1)/(xn-1)),v),g(m.history,F,b++,k*Math.sqrt(P/(xn-1)),v)}}e.setDrawRange(0,b),t.needsUpdate=n.needsUpdate=i.needsUpdate=!0}return{mesh:a,update:x,setField(p){if(p.byteLength!==360*181*4)throw new Error("Unexpected wind grid");l=new Int16Array(p)}}}const mg={"17,17,17":0,"14,0,14":1,"28,0,28":2,"50,0,50":3,"64,0,64":4,"78,0,78":5,"99,0,99":6,"113,0,113":7,"135,0,135":8,"149,0,149":9,"163,0,163":10,"184,0,184":11,"198,0,198":12,"220,0,220":13,"234,0,234":14,"248,0,248":15,"241,0,255":16,"227,0,255":17,"205,0,255":18,"191,0,255":19,"177,0,255":20,"156,0,255":21,"142,0,255":22,"127,0,255":23,"106,0,255":24,"92,0,255":25,"71,0,255":26,"57,0,255":27,"42,0,255":28,"21,0,255":29,"7,0,255":30,"0,16,255":31,"0,33,255":32,"0,49,255":33,"0,74,255":34,"0,90,255":35,"0,115,255":36,"0,132,255":37,"0,148,255":38,"0,173,255":39,"0,189,255":40,"0,206,255":41,"0,230,255":42,"0,247,255":43,"0,250,241":44,"0,246,227":45,"0,241,212":46,"0,234,191":47,"0,229,177":48,"0,222,156":49,"0,217,142":50,"0,212,127":51,"0,205,106":52,"0,201,92":53,"0,194,71":54,"0,189,57":55,"0,184,42":56,"0,177,21":57,"0,172,7":58,"15,175,0":59,"30,180,0":60,"45,185,0":61,"68,193,0":62,"83,198,0":63,"98,203,0":64,"120,210,0":65,"135,215,0":66,"158,223,0":67,"173,228,0":68,"188,233,0":69,"210,240,0":70,"225,245,0":71,"248,253,0":72,"255,248,0":73,"255,234,0":74,"255,212,0":75,"255,198,0":76,"255,177,0":77,"255,163,0":78,"255,149,0":79,"255,127,0":80,"255,113,0":81,"255,99,0":82,"255,78,0":83,"255,64,0":84,"255,42,0":85,"255,28,0":86,"255,14,0":87,"255,9,9":88,"255,26,26":89,"255,51,51":90,"255,68,68":91,"255,85,85":92,"255,111,111":93,"255,128,128":94,"255,153,153":95,"255,170,170":96,"255,187,187":97,"255,213,213":98,"255,230,230":99,"255,255,255":100},ul="https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi",dl="GHRSST_L4_MUR_Sea_Ice_Concentration",hl={SERVICE:"WMS",VERSION:"1.1.1"},gg=new Map(Object.entries(mg).map(([s,e])=>{const[t,n,i]=s.split(",").map(Number);return[t<<16|n<<8|i,e]}));async function xg(s,e){var h;const t=new URLSearchParams({...hl,REQUEST:"GetCapabilities"}),n=await fetch(`${ul}?${t}`,{signal:e,cache:"no-store"});if(!n.ok)throw new Error("Sea ice catalogue unavailable");const r=[...new DOMParser().parseFromString(await n.text(),"application/xml").getElementsByTagName("Layer")].find(b=>{var v;return((v=b.querySelector(":scope > Name"))==null?void 0:v.textContent)===dl}),o=(h=r==null?void 0:r.querySelector('Extent[name="time"]'))==null?void 0:h.getAttribute("default");if(!o||!/^\d{4}-\d{2}-\d{2}$/.test(o))throw new Error("Sea ice date unavailable");if(o===s)return{date:o};const a=new URLSearchParams({...hl,REQUEST:"GetMap",SRS:"EPSG:4326",BBOX:"-180,-90,180,90",WIDTH:"2048",HEIGHT:"1024",FORMAT:"image/png",TRANSPARENT:"TRUE",LAYERS:dl,STYLES:"",TIME:o}),c=await fetch(`${ul}?${a}`,{signal:e});if(!c.ok)throw new Error("Sea ice image unavailable");const l=await createImageBitmap(await c.blob()),u=document.createElement("canvas");u.width=l.width,u.height=l.height;const d=u.getContext("2d",{willReadFrequently:!0});d.drawImage(l,0,0),l.close();const f=d.getImageData(0,0,u.width,u.height),g=f.data;let x=!1,p=!1;for(let b=0;b<g.length;b+=4){const v=g[b]<<16|g[b+1]<<8|g[b+2],m=g[b+3]?gg.get(v)??0:0,_=m>=15?Math.round(m*2.55):0;g[b]=g[b+1]=g[b+2]=_,g[b+3]=255,_&&(b/4<u.width*u.height/2?x=!0:p=!0)}if(!x||!p)throw new Error("Sea ice map missing polar coverage");return d.putImageData(f,0,0),{date:o,texture:new Kr(u)}}const rc="https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi",sc=["GOES-East_ABI_Band13_Clean_Infrared","GOES-West_ABI_Band13_Clean_Infrared","Himawari_AHI_Band13_Clean_Infrared"],fl=10*60*1e3;async function vg(s){const e=await fetch(`${rc}?SERVICE=WMS&REQUEST=GetCapabilities&VERSION=1.1.1`,{signal:s,cache:"no-store"});if(!e.ok)throw new Error("Satellite catalogue unavailable");const n=[...new DOMParser().parseFromString(await e.text(),"application/xml").getElementsByTagName("Layer")],i=sc.map(o=>{var l;const a=n.find(u=>{var d;return((d=u.querySelector(":scope > Name"))==null?void 0:d.textContent)===o}),c=(l=a==null?void 0:a.querySelector('Extent[name="time"]'))==null?void 0:l.textContent;if(!c)throw new Error("Satellite timestamps unavailable");return c.trim().split(",").map(u=>{const[d,f]=u.split("/");return[Date.parse(d),Date.parse(f??d)]}).filter(([u,d])=>Number.isFinite(u)&&Number.isFinite(d))});if(i.some(o=>!o.length))throw new Error("Satellite timestamps unavailable");const r=Math.min(...i.map(o=>Math.max(...o.map(([,a])=>a))));for(let o=r;o>=r-24*60*60*1e3;o-=fl)if(i.every(a=>a.some(([c,l])=>o>=c&&o<=l&&(o-c)%fl===0)))return new Date(o).toISOString().replace(".000Z","Z");throw new Error("No recent shared satellite observation")}const yg=[{workspace:"mtg_fd",layer:"mtg_fd:ir105_hrfi",style:"mtg_fd:mtg_fd_ir105_hrfi_grayscale",interval:10},{workspace:"msg_iodc",layer:"msg_iodc:ir108",style:"",interval:15}];async function ac(s,e,t,n){const i=await fetch(s,{signal:e});if(!i.ok)throw new Error("Satellite image unavailable");const r=await createImageBitmap(await i.blob()),o=document.createElement("canvas");o.width=t,o.height=n;const a=o.getContext("2d",{willReadFrequently:!0});return a.drawImage(r,0,0,t,n),r.close(),{canvas:o,ctx:a,pixels:a.getImageData(0,0,t,n)}}async function _g(s,e,t,n,i){const r=s.interval*6e4,o=new Date(Math.floor(Date.parse(e)/r)*r).toISOString(),a=new URLSearchParams({SERVICE:"WMS",REQUEST:"GetMap",VERSION:"1.1.1",SRS:"EPSG:4326",BBOX:"-180,-90,180,90",WIDTH:"1024",HEIGHT:"512",FORMAT:"image/png",TRANSPARENT:"TRUE",LAYERS:s.layer,STYLES:s.style,TIME:o}),c=`https://view.eumetsat.int/geoserver/${s.workspace}/wms?${a}`;return(await ac(c,t,n,i)).pixels.data}async function bg(s,e){const i=new URLSearchParams({SERVICE:"WMS",REQUEST:"GetMap",VERSION:"1.1.1",SRS:"EPSG:4326",BBOX:"-180,-90,180,90",WIDTH:String(2048),HEIGHT:String(1024),FORMAT:"image/png",TRANSPARENT:"TRUE",LAYERS:sc.join(","),STYLES:",,",TIME:s}),r=AbortSignal.any([e,AbortSignal.timeout(11e3)]),[{canvas:o,ctx:a,pixels:c},l]=await Promise.all([ac(`${rc}?${i}`,e,2048,1024),Promise.allSettled(yg.map(x=>_g(x,s,r,2048,1024)))]),u=l.filter(x=>x.status==="fulfilled").map(x=>x.value);let d=!1,f=0;for(let x=0;x<c.data.length;x+=4){const h=c.data[x+3]>12?null:u.find(_=>_[x+3]>80);h&&f++;const b=h||c.data,v=.299*b[x]+.587*b[x+1]+.114*b[x+2],m=Math.max(0,Math.min(240,(v-(h?42:85))*(h?1.45:1.85)))*b[x+3]/255;c.data[x]=c.data[x+1]=c.data[x+2]=255,c.data[x+3]=m,m>1&&(d=!0)}if(!d)throw new Error("Satellite image contains no coverage");a.putImageData(c,0,0);const g=new Kr(o);return g.userData.meteosat=f>0,g}const Pr=[{city:"Graz · Austria",lon:15.44,lat:47.07,type:"Invited talk",date:"3 November 2026",title:"A song of ice and fire: From Snowball Earth to Venus",image:"img/news_Graz2026.png",credit:"Graz during the visit. Photograph supplied by Michaël Pons.",text:"Invited talk at the University of Graz, followed by discussions with the geoscience team on ocean–climate connections, paleoclimate and high-pressure metamorphism. Thank you to Menno Fraters and the Graz team for the invitation.",links:[["Visit recap","files/news.html#graz-talk-2026"]]},{city:"Lisbon · Portugal",lon:-9.14,lat:38.72,type:"Conference",date:"September 2025",title:"GeoMOD 2025",image:"https://blogs.egu.eu/wp-content/uploads/sites/32/2025/10/IMG_9496-1024x768.webp",credit:"GeoMOD 2025 participants. Photo: GeoMOD 2025 team; source: EGU Geodynamics Blog.",text:"I presented “Numerical modeling of subduction and rift network connectivity on Earth and Venus” and convened and chaired the Earthsystems, Biogeodynamics and Planetary tectonics session.",links:[["Meeting recap","https://blogs.egu.eu/divisions/gd/2025/11/05/geomod-2025-lisbon-edition/"],["My news entry","files/news.html#geomod-lisbon-2025"]]},{city:"Berlin · Germany",lon:13.405,lat:52.52,type:"Teaching",date:"21–28 September 2026",title:"Planetary Science Summer School · Freie Universität Berlin",image:"img/outreach-planetary-school-2026.png",credit:"School poster supplied by the organisers. Illustration credit on poster: ChatGPT.",text:"I taught Geodynamic World Builder alongside Yijun Wang at the Computational Planetary Science Summer School, connecting numerical tools with regional and global geodynamic modelling.",links:[["School programme","https://geodynchic.userpage.fu-berlin.de/SummerSchool2026/"],["Teaching overview","files/outreach.html#planetary-school"]]},{city:"Potsdam · Germany",lon:13.06,lat:52.4,type:"Teaching",date:"26 September–2 October 2025",title:"Geodynamic Modelling Block Course · University of Potsdam & GFZ",image:"img/news_lectures2025.jpg",credit:"Geodynamic Modelling Block Course 2025. Image from the existing website news entry.",text:"I co-taught this course with Sascha Brune, combining lectures on rheology, convection, rifting, subduction and surface processes with practical work in ASPECT, FastScape, Python and ParaView. Students designed and visualised their own models.",links:[["Course module","https://www.uni-potsdam.de/fileadmin/projects/geo/02_Studium/Modulhandbuch/GEW-MC02.pdf"],["Teaching overview","files/outreach.html#potsdam-teaching"]]},{city:"Vienna · Austria",lon:16.37,lat:48.21,type:"Conference",date:"3–8 May 2026",title:"EGU General Assembly 2026",image:"img/news_EGU2026.jpg",credit:"EGU General Assembly 2026. Image from the existing website news entry.",text:"I presented my work linking GPlately with the Geodynamic World Builder and new global geodynamic models exploring plate tectonic regimes and deep-Earth–surface coupling.",links:[["EGU26 news","files/news.html#egu26-vienna"],["Earth modelling videos","https://www.youtube.com/watch?v=KOau3vXb5KE"]],upcoming:{title:"Upcoming · EGU27, 4–9 April 2027",text:"Leading subduction dynamics, co-leading geoscientific visualization, and co-convening surface fingerprints of deep Earth dynamics. Planned event; not a completed visit.",links:[["GD2.5 · Lead convener","https://meetingorganizer.copernicus.org/EGU27/session/59791"],["GS1.18 · Co-leading organisation","https://meetingorganizer.copernicus.org/EGU27/session/61841"],["GD4.5 · Co-convener","https://meetingorganizer.copernicus.org/EGU27/session/59810"]]}}],pl=new Pn,Rr=new D;class ua extends lg{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new gt(e,3)),this.setAttribute("uv",new gt(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new la(t,6,1);return this.setAttribute("instanceStart",new Cn(n,3,0)),this.setAttribute("instanceEnd",new Cn(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new la(t,6,1);return this.setAttribute("instanceColorStart",new Cn(n,3,0)),this.setAttribute("instanceColorEnd",new Cn(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Km(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),pl.setFromBufferAttribute(t),this.boundingBox.union(pl))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Rr.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Rr)),Rr.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Rr));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}Ce.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new we(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Gt.line={uniforms:xa.merge([Ce.common,Ce.fog,Ce.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				// get the offset direction as perpendicular to the view vector
				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 offset;
				if ( position.y < 0.5 ) {

					offset = normalize( cross( start.xyz, worldDir ) );

				} else {

					offset = normalize( cross( end.xyz, worldDir ) );

				}

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// extend the line bounds to encompass  endcaps
					start.xyz += - worldDir * linewidth * 0.5;
					end.xyz += worldDir * linewidth * 0.5;

					// shift the position of the quad so it hugs the forward edge of the line
					offset.xy -= dir * forwardOffset;
					offset.z += 0.5;

				#endif

				// endcaps
				if ( position.y > 1.0 || position.y < 0.0 ) {

					offset.xy += dir * 2.0 * forwardOffset;

				}

				// adjust for linewidth
				offset *= linewidth * 0.5;

				// set the world position
				worldPos = ( position.y < 0.5 ) ? start : end;
				worldPos.xyz += offset;

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <encodings_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class da extends Bt{constructor(e){super({type:"LineMaterial",uniforms:xa.clone(Gt.line.uniforms),vertexShader:Gt.line.vertexShader,fragmentShader:Gt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(t){this.uniforms.diffuse.value=t}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(t){this.uniforms.linewidth.value=t}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(t){!!t!="USE_DASH"in this.defines&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(t){this.uniforms.dashScale.value=t}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(t){this.uniforms.dashSize.value=t}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(t){this.uniforms.dashOffset.value=t}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(t){this.uniforms.gapSize.value=t}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(t){this.uniforms.opacity.value=t}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(t){this.uniforms.resolution.value.copy(t)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(t){!!t!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}const ml=new D,gl=new D,Tt=new tt,At=new tt,sn=new tt,Xs=new D,$s=new dt,Ct=new cg,xl=new D,Dr=new Pn,Ir=new Qn,an=new tt;let on,qn;function vl(s,e,t){return an.set(0,0,-e,1).applyMatrix4(s.projectionMatrix),an.multiplyScalar(1/an.w),an.x=qn/t.width,an.y=qn/t.height,an.applyMatrix4(s.projectionMatrixInverse),an.multiplyScalar(1/an.w),Math.abs(Math.max(an.x,an.y))}function wg(s,e){const t=s.matrixWorld,n=s.geometry,i=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,i.count);for(let a=0,c=o;a<c;a++){Ct.start.fromBufferAttribute(i,a),Ct.end.fromBufferAttribute(r,a),Ct.applyMatrix4(t);const l=new D,u=new D;on.distanceSqToSegment(Ct.start,Ct.end,u,l),u.distanceTo(l)<qn*.5&&e.push({point:u,pointOnLine:l,distance:on.origin.distanceTo(u),object:s,face:null,faceIndex:a,uv:null,uv2:null})}}function Sg(s,e,t){const n=e.projectionMatrix,r=s.material.resolution,o=s.matrixWorld,a=s.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,u=Math.min(a.instanceCount,c.count),d=-e.near;on.at(1,sn),sn.w=1,sn.applyMatrix4(e.matrixWorldInverse),sn.applyMatrix4(n),sn.multiplyScalar(1/sn.w),sn.x*=r.x/2,sn.y*=r.y/2,sn.z=0,Xs.copy(sn),$s.multiplyMatrices(e.matrixWorldInverse,o);for(let f=0,g=u;f<g;f++){if(Tt.fromBufferAttribute(c,f),At.fromBufferAttribute(l,f),Tt.w=1,At.w=1,Tt.applyMatrix4($s),At.applyMatrix4($s),Tt.z>d&&At.z>d)continue;if(Tt.z>d){const m=Tt.z-At.z,_=(Tt.z-d)/m;Tt.lerp(At,_)}else if(At.z>d){const m=At.z-Tt.z,_=(At.z-d)/m;At.lerp(Tt,_)}Tt.applyMatrix4(n),At.applyMatrix4(n),Tt.multiplyScalar(1/Tt.w),At.multiplyScalar(1/At.w),Tt.x*=r.x/2,Tt.y*=r.y/2,At.x*=r.x/2,At.y*=r.y/2,Ct.start.copy(Tt),Ct.start.z=0,Ct.end.copy(At),Ct.end.z=0;const p=Ct.closestPointToPointParameter(Xs,!0);Ct.at(p,xl);const h=ki.lerp(Tt.z,At.z,p),b=h>=-1&&h<=1,v=Xs.distanceTo(xl)<qn*.5;if(b&&v){Ct.start.fromBufferAttribute(c,f),Ct.end.fromBufferAttribute(l,f),Ct.start.applyMatrix4(o),Ct.end.applyMatrix4(o);const m=new D,_=new D;on.distanceSqToSegment(Ct.start,Ct.end,_,m),t.push({point:_,pointOnLine:m,distance:on.origin.distanceTo(_),object:s,face:null,faceIndex:f,uv:null,uv2:null})}}}class yl extends Ye{constructor(e=new ua,t=new da({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let o=0,a=0,c=t.count;o<c;o++,a+=2)ml.fromBufferAttribute(t,o),gl.fromBufferAttribute(n,o),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+ml.distanceTo(gl);const r=new la(i,2,1);return e.setAttribute("instanceDistanceStart",new Cn(r,1,0)),e.setAttribute("instanceDistanceEnd",new Cn(r,1,1)),this}raycast(e,t){const n=this.material.worldUnits,i=e.camera;i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;on=e.ray;const o=this.matrixWorld,a=this.geometry,c=this.material;qn=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Ir.copy(a.boundingSphere).applyMatrix4(o);let l;if(n)l=qn*.5;else{const d=Math.max(i.near,Ir.distanceToPoint(on.origin));l=vl(i,d,c.resolution)}if(Ir.radius+=l,on.intersectsSphere(Ir)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Dr.copy(a.boundingBox).applyMatrix4(o);let u;if(n)u=qn*.5;else{const d=Math.max(i.near,Dr.distanceToPoint(on.origin));u=vl(i,d,c.resolution)}Dr.expandByScalar(u),on.intersectsBox(Dr)!==!1&&(n?wg(this,t):Sg(this,i,t))}}const _l={pons22:["Pons et al. (2022)","Hindered trench migration due to slab steepening controls the formation of the Central Andes","10.1029/2022JB025229"],pons23:["Pons et al. (2023)","Localization of deformation in a non-collisional subduction orogen: Sierras Pampeanas, Argentina","10.1029/2023TC007765"],piceda:["Rodriguez Piceda et al. (2022)","Controls of the lithospheric thermal field: the southern Central Andes","10.2113/2022/2237272"],liu:["Liu et al. (2022)","Controls of the foreland deformation pattern in the orogen–foreland shortening system","10.1029/2021TC007121"],yuan:["Yuan et al. (2024)","Coordination between deformation, precipitation, and erosion during orogenic growth","10.1038/s41467-024-54690-4"],volcanic:["Li et al. (2026)","Intraplate volcanism driven by slab–plume interaction: Eifel, Massif Central and Hainan","10.1029/2025JB032799"],reefs:["Lei et al. (2026)","Geodynamic controls on the habitable basement of shallow coral reefs at rifted continental margins","10.1016/j.epsl.2026.120073"],inheritance:["Li et al. (2026)","The impact of orogenic inheritance on rifted margin formation","10.1029/2025TC009156"],active:["Koptev et al. (2026)","Numerical modeling of purely active (plume-produced) continental rifting and break-up","10.1029/2025JB033048"],sharma:["Sharma et al. (2026)","Subduction dynamics driven by crustal heterogeneities in the subducting plate","10.3389/feart.2026.1843183"],global:["Roy et al. (2025)","Lowermost mantle flow at thermochemical piles constrained by shear wave anisotropy: global simulations","10.1029/2025GC012510"],anisotropy:["Roy et al. (2025)","Modeling anisotropic signature of slab-induced mantle plumes from thermochemical piles","10.1029/2024GL113299"],temperature:["Steinberger et al. (2025)","Why are plume excess temperatures much less than the temperature drop across the lowermost-mantle thermal boundary layer?","10.1029/2024JB030111"]},On=[{name:"Mount Etna · Sicily, Italy",lon:15,lat:37.75,kind:"Regional modelling",papers:[],video:{id:"ZRXG1nGyR-E",title:"Etna flank collapse and strain localisation"},note:"Numerical modelling of volcanic flank collapse and strain localisation. Explore the simulation in the linked video."},{name:"Central Andes · Altiplano–Puna",lon:-67,lat:-22,kind:"Regional study & model comparisons",papers:["pons22","liu","yuan"],video:{id:"bgVbXprFRz0",title:"Flat slab subduction in Central Andes"},note:"Subduction and orogenic growth; foreland deformation and coupled rainfall–erosion comparisons."},{name:"Sierras Pampeanas · Argentina",lon:-66,lat:-31,kind:"Regional study & model application",papers:["pons23","liu"],note:"Broken foreland, flat-slab subduction and inherited plate strength."},{name:"Southern Central Andes",lon:-70,lat:-35,kind:"Regional study",papers:["piceda"],note:"Lithospheric thermal model spanning 29–39°S. The marker represents the broader study region."},{name:"Colorado Plateau & southern Rockies",lon:-108,lat:38,kind:"Model application",papers:["liu"],note:"Comparison with Laramide foreland deformation; see discussion section 4.3."},{name:"Eifel · Germany",lon:6.8,lat:50.2,kind:"Model application",papers:["volcanic"],note:"Application of slab–plume interaction models to intraplate volcanism."},{name:"Massif Central · France",lon:3,lat:45.5,kind:"Model application",papers:["volcanic"],note:"Application of slab–plume interaction models to intraplate volcanism."},{name:"Hainan · China",lon:110,lat:19.5,kind:"Model application",papers:["volcanic"],note:"Application of slab–plume interaction models to intraplate volcanism."},{name:"Himalayas",lon:84,lat:28,kind:"Natural comparison",papers:["yuan"],note:"Comparison of coupled deformation, precipitation and erosion models with mountain-belt observations."},{name:"Southern Alps · New Zealand",lon:170.5,lat:-43.5,kind:"Natural comparison",papers:["yuan"],note:"Comparison with the interaction of mountain growth, rainfall and erosion."},{name:"South China Sea",lon:114,lat:16,kind:"Natural analogue",papers:["reefs"],note:"Wide-rift example used to interpret habitable basement for shallow coral reefs; not a site-specific reef prediction."},{name:"Red Sea",lon:38,lat:21,kind:"Natural analogue",papers:["reefs"],note:"Narrow-rift example in the coral-reef basement study; not a site-specific reef prediction."}],Mg=[["global","Global mantle model"],["anisotropy","Conceptual deep-mantle model"],["temperature","Global and conceptual plume models"],["inheritance","Conceptual shortening–rifting models"],["active","Conceptual plume-driven rifting models"],["sharma","Conceptual subduction models with natural comparisons"]],Eg={pons22:{count:12,format:"MP4",url:"https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2022JB025229"},yuan:{count:6,format:"AVI",url:"https://www.nature.com/articles/s41467-024-54690-4"},volcanic:{count:3,format:"MP4",url:"https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025JB032799"},inheritance:{count:3,format:"MP4",url:"https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025TC009156"}},Mt="/website_MP/";function En(s,e,t){const n=(90-e)*Math.PI/180,i=(s+180)*Math.PI/180;return new D(-t*Math.sin(n)*Math.cos(i),t*Math.cos(n),t*Math.sin(n)*Math.sin(i))}function bl(s,e,t,n,i){const r=[[0,0],[.004,.012],[.011,.035],[.016,.048],[.017,.055],[.014,.064],[.008,.07],[0,.073]],o=new Sa(r.map(([c,l])=>new we(c*s,l*s)),20),a=new Ye(o,new Vt({color:e,transparent:!0,opacity:.65,depthWrite:!1}));return a.position.copy(En(t,n,i)),a.quaternion.setFromUnitVectors(new D(0,1,0),a.position.clone().normalize()),a}function Ta(s,e,t,{researchEnabled:n=!1,atmosphereEnabled:i=!0,detailHost:r=null,onSelect:o=()=>{}}={}){var q,se,H,re,Te;const a=new Xt;s.add(a);let c=!0;const l=new AbortController,u=new ft().load(`${Mt}Texture_planets/Earth-clouds.png`),d=new Ye(new ct(e*1.15,96,48),new Vt({map:u,transparent:!0,opacity:.78,depthWrite:!1}));d.visible=i,a.add(d);const f=new Ye(new ct(e*1.12,48,24),new Bt({vertexShader:"varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n; varying vec3 v; void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),3.);gl_FragColor=vec4(.18,.55,1.,rim*.45);}",transparent:!0,depthWrite:!1,side:Et,blending:ln}));f.visible=i,a.add(f);const g=e*1.148,x=new Bt({transparent:!0,depthWrite:!1,uniforms:{cloudMap:{value:null},density:{value:.9},eye:{value:new D},outerRadius:{value:g}},vertexShader:`varying vec3 shellPoint;
            void main(){shellPoint=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 shellPoint;
            uniform sampler2D cloudMap;
            uniform vec3 eye;
            uniform float outerRadius;
            uniform float density;
            void main(){
                vec3 ray=normalize(shellPoint-eye);
                vec3 entry=normalize(shellPoint)*outerRadius;
                float chord=max(0.,-2.*dot(entry,ray));
                float inner=outerRadius*.978;
                float b=dot(entry,ray);
                float h=b*b-dot(entry,entry)+inner*inner;
                float travel=h>0.?min(chord,-b-sqrt(h)):chord;
                float stride=travel/16.;
                float grazing=clamp((outerRadius-inner)*1.8/max(travel,.000001),.08,1.);
                float transmission=1.;
                float light=0.;
                for(int i=0;i<16;i++){
                    vec3 samplePoint=entry+ray*(float(i)+.5)*stride;
                    float altitude=(length(samplePoint)-inner)/(outerRadius-inner);
                    vec3 n=normalize(samplePoint);
                    vec2 uv=vec2(fract(atan(-n.z,n.x)/6.2831853+.5),asin(n.y)/3.14159265+.5);
                    float coverage=texture2D(cloudMap,uv).a;
                    float envelope=smoothstep(0.,.36,altitude)*(1.-smoothstep(.52,1.,altitude));
                    float optical=max(0.,coverage-.12)*envelope*stride/(outerRadius-inner)*5.*density*grazing;
                    float absorbed=1.-exp(-optical);
                    light+=transmission*absorbed*mix(.65,1.,clamp(altitude,0.,1.));
                    transmission*=1.-absorbed;
                }
                float alpha=(1.-transmission)*smoothstep(.19,.49,-b/outerRadius);
                if(alpha<.004)discard;
                gl_FragColor=vec4(vec3(light/max(1.-transmission,.001)),alpha);
            }`}),p=new Ye(new ct(g,96,64),x);p.visible=!1,p.renderOrder=1,p.onBeforeRender=(z,X,Q)=>{Q.getWorldPosition(x.uniforms.eye.value),p.worldToLocal(x.uniforms.eye.value)},a.add(p);let h=null;function b(z){h=z,x.uniforms.cloudMap.value=z}function v(z){x.uniforms.density.value=z}const m=["04","06","08","10","12"],_=new Map;let w=4,M=0,L=!1,y=0,E,C,I,B;function P(){clearTimeout(I),B==null||B.abort()}async function R(){P();const z=new AbortController;B=z;const X=setTimeout(()=>z.abort(),25e3),Q=t.querySelector(".weather-status"),ne=()=>c&&B===z;(!E||!Q.textContent.startsWith("Latest available"))&&(Q.textContent="Finding latest satellite imagery…");try{const de=await vg(z.signal);if(de!==C){const _e=await bg(de,z.signal);if(!ne()||z.signal.aborted){_e.dispose();return}E==null||E.dispose(),E=_e,C=de}if(!ne()||z.signal.aborted)return;b(E),p.visible=!0,Q.textContent=`Latest available · ${C.replace("T"," ").replace(":00Z"," UTC")}${E.userData.meteosat?" · Meteosat gap fill":""}`}catch{if(!ne())return;Q.textContent=C?`Refresh unavailable. Last loaded: ${C.replace("T"," ").replace(":00Z"," UTC")}`:"Latest imagery unavailable. Try the archive."}finally{clearTimeout(X),ne()&&(I=setTimeout(R,10*60*1e3))}}function F(){P(),B=null,++y,j(!1);const z=t.querySelector("[data-weather-mode]").value==="latest";t.querySelector("[data-weather-archive]").hidden=z,z?(p.visible=!!E,E&&b(E),R()):(p.visible=!1,k(w))}function k(z){w=z;const X=++y,Q=t.querySelector(".weather-status"),ne=`9 Dec 2026 · ${m[z]}:00 UTC`;function de(Fe){!c||X!==y||!t.querySelector('[data-layer="weather"]').checked||(b(Fe),p.visible=!0,t.querySelector("[data-weather-time]").value=String(z),Q.textContent=ne)}const _e=m[z];if(_.has(_e)){de(_.get(_e));return}Q.textContent=`Loading ${ne}…`,new ft().load(`${Mt}data/weather/ir-${_e}.webp`,Fe=>{if(!c){Fe.dispose();return}const He=_.get(_e);He?Fe.dispose():_.set(_e,Fe),de(He||Fe)},void 0,()=>{c&&X===y&&(Q.textContent="Satellite frame unavailable.")})}function j(z){L=z,M=0;const X=t.querySelector("[data-weather-play]");X&&(X.textContent=z?"Pause playback":"Play weather",X.setAttribute("aria-pressed",String(z)))}let $=[],ce,ae,Y=!1;const W=new Xt;W.visible=!1,a.add(W);function oe(){const z=$.map(({lon:X,lat:Q})=>En(X,Q,Pe(X,Q)+e*.009));ce.geometry.dispose(),ce.geometry=new ut().setFromPoints(z)}async function he(){if(ce||Y)return;Y=!0;const z=t.querySelector(".volcano-status");z.textContent="Loading volcanoes…";try{const X=await fetch(`${Mt}data/earth-volcanoes.json`,{signal:l.signal});if(!X.ok)throw new Error("Unavailable");const Q=await X.json();if(!c)return;$=Q;const ne=document.createElement("canvas");ne.width=ne.height=32;const de=ne.getContext("2d");de.beginPath(),de.moveTo(16,3),de.lineTo(29,27),de.lineTo(3,27),de.closePath(),de.fillStyle="#ff742e",de.fill(),de.strokeStyle="#fff2c4",de.lineWidth=2,de.stroke(),ae=new Kr(ne),ce=new Bs(new ut,new Ur({map:ae,size:10,sizeAttenuation:!1,alphaTest:.45})),oe(),W.add(ce);const _e=t.querySelector("[data-volcano-select]");$.forEach((Fe,He)=>_e.add(new Option(`${Fe.name} · ${Fe.country}`,String(He)))),_e.disabled=!1,z.textContent=`${$.length.toLocaleString()} catalogue entries. Click a triangle or choose a name below.`}catch(X){X.name!=="AbortError"&&(z.textContent="Could not load volcanoes. Switch off and on to retry.")}finally{Y=!1}}function me(z){const X=$[z];if(!X||!r)return;Ze(),te="volcano",$e.querySelector(".global-paper-list").hidden=!0;const Q=$e.querySelector(".research-detail"),ne=document.createElement("h4");ne.textContent=X.name;const de=document.createElement("p");de.textContent=[X.country,X.type].filter(Boolean).join(" · ");const _e=document.createElement("a");_e.href=`https://volcano.si.edu/volcano.cfm?vn=${X.id}`,_e.target="_blank",_e.rel="noopener",_e.textContent="Smithsonian volcano profile ↗",Q.replaceChildren(ne,de,_e),t.querySelector("[data-volcano-select]").value=String(z),o()}function V(z,X,Q,ne){if(!W.visible||!ce)return!1;const de=new D,_e=new D,Fe=new D,He=s.getWorldPosition(new D),Ke=z.getWorldPosition(new D),et=ce.geometry.attributes.position;let qe=8,Ge=-1;for(let Rt=0;Rt<et.count;Rt++){if(_e.fromBufferAttribute(et,Rt).applyMatrix4(ce.matrixWorld),Fe.copy(_e).sub(He).dot(Ke)-Fe.dot(_e)<=0||(de.copy(_e).project(z),de.z<-1||de.z>1))continue;const ot=Math.hypot(X.left+(de.x+1)*X.width/2-Q,X.top+(1-de.y)*X.height/2-ne);ot<qe&&(qe=ot,Ge=Rt)}return Ge<0?!1:(me(Ge),!0)}function Se(z,X,Q,ne=!1){return new Bt({transparent:!0,depthWrite:!1,uniforms:{iceMap:{value:z},terrain:{value:s.material.displacementMap},terrainScale:{value:s.material.displacementScale},iceLift:{value:X},opacity:{value:Q},sea:{value:ne}},vertexShader:`
            uniform sampler2D iceMap,terrain;
            uniform float terrainScale,iceLift;
            varying vec2 iceUV;
            varying vec3 iceNormal, iceView, icePoint;
            void main(){
                iceUV=uv;
                icePoint=normalize(position);
                float mask=texture2D(iceMap,uv).r;
                float relief=texture2D(terrain,uv).r*terrainScale;
                vec3 raised=position+icePoint*(relief+iceLift*(.2+.8*mask));
                vec4 view=modelViewMatrix*vec4(raised,1.);
                iceNormal=normalize(normalMatrix*icePoint);
                iceView=-view.xyz;
                gl_Position=projectionMatrix*view;
            }
        `,fragmentShader:`
            uniform sampler2D iceMap;
            uniform float opacity;
            uniform bool sea;
            varying vec2 iceUV;
            varying vec3 iceNormal,iceView,icePoint;
            void main(){
                float mask=texture2D(iceMap,iceUV).r;
                if(mask<.055)discard;
                vec3 n=normalize(iceNormal);
                float rim=pow(1.-max(0.,dot(n,normalize(iceView))),2.5);
                vec3 p=icePoint;
                float frost=sin(dot(p,vec3(121.,-40.,78.)))*sin(dot(p,vec3(-78.,103.,25.)));
                frost+=.45*sin(dot(p,vec3(297.,173.,-161.)))*sin(dot(p,vec3(83.,-317.,210.)));
                float tone=clamp(.44+.17*frost+.25*max(0.,dot(n,normalize(vec3(-.5,.8,.8)))),0.,1.);
                vec3 color=mix(vec3(.10,.39,.82),vec3(.72,.94,1.),tone);
                color=mix(color,vec3(.22,.88,1.),clamp(rim*.9+(1.-mask)*.62,0.,1.));
                if(sea) color=mix(vec3(.06,.47,.92),vec3(.64,.93,1.),mask);
                gl_FragColor=vec4(color,(sea?opacity*mix(.32,1.,mask)*smoothstep(.055,.15,mask):smoothstep(.055,.65,mask)*mix(opacity,.88,rim*.55+(1.-mask)*.35)));
            }
        `})}let xe,De=!1,be=!1;async function Ne(z){if(De){xe.mesh.visible=z;return}if(!z||be)return;be=!0;const X=t.querySelector(".wind-status");X.textContent="Loading wind analysis…";try{const Q=await fetch(`${Mt}data/earth-wind-gfs.bin`,{signal:l.signal});if(!Q.ok)throw new Error("Wind data unavailable");const ne=await Q.arrayBuffer();if(!c)return;xe=pg(e),xe.setField(ne),a.add(xe.mesh),xe.mesh.visible=t.querySelector('[data-layer="wind"]').checked,De=!0,X.textContent="GFS analysis · 10 Dec 2026, 06:00 UTC"}catch(Q){Q.name!=="AbortError"&&(X.textContent="Wind analysis unavailable. Toggle to retry.")}finally{be=!1}}let K,J,ye,Me,ve,ke,Ie;function fe(){clearTimeout(ke),Ie==null||Ie.abort(),Ie=null}async function Oe(){fe();const z=new AbortController;Ie=z;const X=t.querySelector(".sea-ice-status"),Q=AbortSignal.any([z.signal,AbortSignal.timeout(25e3)]);ye||(X.textContent="Finding latest sea-ice analysis…");try{const{date:ne,texture:de}=await xg(ve,Q);if(!c||Ie!==z){de==null||de.dispose();return}de&&(Me==null||Me.dispose(),Me=de,ve=ne,ye?ye.material.uniforms.iceMap.value=de:(ye=new Ye(s.geometry,Se(de,e*.006,T?.43:.76,!0)),a.add(ye))),ye.visible=!0,X.textContent=`Latest daily analysis · ${ve} UTC`}catch{if(!c||Ie!==z)return;X.textContent=ve?`Refresh unavailable. Last loaded: ${ve} UTC`:"Sea-ice imagery unavailable. Toggle to retry."}finally{c&&Ie===z&&(ke=setTimeout(Oe,60*60*1e3))}}function Be(z){if(z&&!K){const X=t.querySelector(".ice-status");J=new ft().load(`${Mt}data/earth-land-ice.png`,()=>{c&&(X.textContent="")},void 0,()=>{c&&(J.dispose(),a.remove(K),K.material.dispose(),K=null,X.textContent="Could not load land ice. Switch off and on to retry.")});const ne=Se(J,e*.023,T?.44:.65);K=new Ye(s.geometry,ne),K.renderOrder=0,a.add(K)}K&&(K.visible=z)}let A,S,Z,le,ue=!1;function pe(){if(!Z)return;const z=[];for(const ne of Z){let de=null;for(const[_e,Fe]of ne){const He=En(_e,Fe,Pe(_e,Fe)+e*.003);de&&z.push(de.x,de.y,de.z,He.x,He.y,He.z),de=He}}const X=new ua().setPositions(z);if(le){le.geometry.dispose(),le.geometry=X;return}const Q=new da({color:16740813,linewidth:1.5});le=new yl(X,Q),le.onBeforeRender=ne=>ne.getSize(Q.resolution),a.add(le)}function O(z){if(z&&!A){S=new ft().load(`${Mt}data/earth-lithology.png`,void 0,void 0,()=>{c&&(t.querySelector(".lithology-status").textContent="The geology texture could not load.")});const X=new Bn({map:S,transparent:!0,opacity:T?.35:.83,depthWrite:!1,displacementMap:s.material.displacementMap,displacementScale:s.material.displacementScale??0,displacementBias:s.material.displacementBias??0,shininess:0,polygonOffset:!0,polygonOffsetFactor:-1});A=new Ye(s.geometry.clone(),X),A.scale.setScalar(1.002),A.renderOrder=-1,a.add(A)}A&&(A.visible=z)}async function ie(z){if(le){le.visible=z;return}if(!z||ue)return;ue=!0;const X=t.querySelector(".fault-status");X.textContent="Loading mapped faults…";try{const Q=await fetch(`${Mt}data/earth-active-faults.json`,{signal:l.signal});if(!Q.ok)throw new Error("Unavailable");const ne=await Q.json();if(!c)return;Z=ne,pe(),le.visible=t.querySelector('[data-layer="faults"]').checked,X.textContent=`${Z.length.toLocaleString()} mapped traces. Coverage varies by region.`}catch(Q){Q.name!=="AbortError"&&(X.textContent="Could not load faults. Switch off and on to retry.")}finally{ue=!1}}const ee=new Xt;ee.visible=!1,a.add(ee);const Ee={subduction:!0,transform:!0,divergent:!0,convergent:!0},Re=new Xt;Re.visible=!1,a.add(Re);let Le=[],ze=0,Pe=()=>e*1.075;function Ue(){for(const X of[...Re.children])Re.remove(X),X.geometry.dispose(),X.material.dispose();const z=[[],[],[]];for(const X of Le){const[Q,ne,de]=X.geometry.coordinates;z[de<70?0:de<300?1:2].push(En(Q,ne,Pe(Q,ne)+e*.008))}z.forEach((X,Q)=>{X.length&&Re.add(new Bs(new ut().setFromPoints(X),new Ur({color:[16765286,16743531,12423935][Q],size:5,sizeAttenuation:!1})))})}const Xe=new Xt;Xe.visible=n,a.add(Xe);const nt=On.map((z,X)=>{const Q=bl(e,z.kind.startsWith("Regional")?16765286:14263807,z.lon,z.lat,e*1.004);return Q.userData.region=X,Xe.add(Q),Q}),U=new Xt;U.visible=!!r,a.add(U);const N={"Invited talk":16745415,Conference:4446704,Teaching:8449433},G=r?Pr.map(z=>{const X=bl(e*.85,N[z.type],z.lon,z.lat,e*1.004);return U.add(X),X}):[];let te="research";const ge=z=>z.startsWith("https://")?z:`${Mt}${z}`,Ae=z=>`<ul>${z.map(([X,Q])=>`<li><a href="${ge(Q)}" target="_blank" rel="noopener noreferrer">${X} ↗</a></li>`).join("")}</ul>`;function Ve(z){te="event",$e.querySelector(".global-paper-list").hidden=!0;const X=Pr[z];t.querySelector("[data-event]").value=String(z),o(),$e.querySelector(".research-detail").innerHTML=`<h4>${X.city}</h4><p><strong>${X.type} · ${X.date}</strong></p><h4>${X.title}</h4><figure class="earth-event-photo"><a href="${ge(X.image)}" target="_blank" rel="noopener noreferrer" aria-label="Enlarge event image"><img src="${ge(X.image)}" alt="${X.title}" loading="lazy"></a><figcaption>${X.credit}</figcaption></figure><p>${X.text}</p>${Ae(X.links)}${X.upcoming?`<hr><h4>${X.upcoming.title}</h4><p>${X.upcoming.text}</p>${Ae(X.upcoming.links)}`:""}`,G.forEach((Q,ne)=>Q.scale.setScalar(ne===z?1.6:1)),nt.forEach(Q=>Q.scale.setScalar(1))}const Qe=z=>{const[X,Q,ne]=_l[z],de=Eg[z];return`<li><a href="https://doi.org/${ne}" target="_blank" rel="noopener">${X} — ${Q} ↗</a>${de?`<p><a href="${de.url}" target="_blank" rel="noopener">▶ ${de.count} supplementary movies (${de.format}) · publisher ↗</a><small>Open the article’s Supplementary / Supporting Information section. These are the paper’s model experiments, not necessarily site-specific simulations.</small></p>`:""}</li>`},st=[["d9b57b","Unconsolidated sediment"],["ec7059","Mafic volcanic"],["f0d68a","Siliciclastic sedimentary"],["ad78a8","Mafic plutonic"],["c5a276","Mixed sedimentary"],["69bbaf","Carbonate sedimentary"],["dc677b","Felsic volcanic"],["a19ada","Metamorphic"],["a96aaa","Felsic plutonic"],["f19665","Intermediate volcanic"],["77a8ce","Water bodies"],["fb9679","Pyroclastic"],["947baa","Intermediate plutonic"],["8fd5c9","Evaporites"],["d3edf7","Ice and glaciers"]];t.innerHTML=`<h3>Map overlays</h3>
      ${r?`<label><input type="checkbox" data-etopo-hd> High-detail ETOPO relief</label>
      <small>Zoom in on the surface globe to load regional NOAA shaded relief. The global texture is also available on the full Earth shell in mantle view.</small>
      <small class="etopo-status" role="status"></small>
      <small class="regional-relief-status" role="status"></small>
      <small><a href="https://gis.ngdc.noaa.gov/arcgis/rest/services/DEM_mosaics/DEM_global_mosaic/ImageServer" target="_blank" rel="noopener">Regional map: NOAA DEM Global Mosaic ↗</a></small>
      <small><a href="https://www.ncei.noaa.gov/products/etopo-global-relief-model" target="_blank" rel="noopener">NOAA ETOPO 2022</a> · <a href="https://www.ncei.noaa.gov/maps/grid-extract/" target="_blank" rel="noopener">Download scientific grids ↗</a></small>
      <label><input type="checkbox" data-layer="ice"> <span style="color:#79dbff">◆</span> Land ice &amp; glaciers</label>
      <div class="ice-controls" hidden>
        <small>Mapped land ice at 0.5° resolution. The blue glow and raised thickness are illustrative. This layer shows ice sheets and glaciers.</small>
        <small><a href="https://doi.org/10.1594/PANGAEA.788537" target="_blank" rel="noopener">GLiM · Hartmann &amp; Moosdorf (2012)</a> · CC BY 3.0</small>
        <small class="ice-status" role="status"></small>
      </div>
      <label><input type="checkbox" data-layer="sea-ice"> <span style="color:#65bfff">◆</span> Sea ice · Arctic &amp; Antarctic</label>
      <div class="sea-ice-controls" hidden>
        <small class="sea-ice-status" role="status"></small>
        <small>Ocean cells with at least 15% ice cover. Pale blue shows higher concentration. The raised shading is illustrative.</small>
        <small><a href="https://podaac.jpl.nasa.gov/dataset/MUR-JPL-L4-GLOB-v4.1" target="_blank" rel="noopener">NASA JPL MUR / EUMETSAT OSI SAF</a></small>
      </div>
      <label><input type="checkbox" data-layer="lithology"> Global geology · rock types</label>
      <div class="lithology-controls" hidden>
        <small>Surface lithology at 0.5°, with ocean and unmapped areas transparent.</small>
        <details class="layer-help"><summary>Rock-type legend</summary>
          <ul class="lithology-legend">${st.map(([z,X])=>`<li><span aria-hidden="true" style="background:#${z}"></span>${X}</li>`).join("")}</ul>
        </details>
        <small><a href="https://doi.org/10.1594/PANGAEA.788537" target="_blank" rel="noopener">GLiM · Hartmann &amp; Moosdorf (2012)</a> · CC BY 3.0</small>
        <small class="lithology-status" role="status"></small>
      </div>
      <label><input type="checkbox" data-layer="faults"> <span style="color:#ff71cd">━</span> Mapped active faults</label>
      <div class="fault-controls" hidden>
        <small class="fault-status" role="status"></small>
        <small><a href="https://github.com/GEMScienceTools/gem-global-active-faults" target="_blank" rel="noopener">GEM Global Active Faults Database</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a></small>
      </div>`:""}

      ${r?`<label><input type="checkbox" data-layer="volcanoes"> <span style="color:#ff742e">▲</span> Holocene volcanoes</label>
      <div class="volcano-controls" hidden>
        <small class="volcano-status" role="status"></small>
        <label>Choose a volcano <select data-volcano-select disabled><option value="">Choose a volcano</option></select></label>
        <small><a href="https://doi.org/10.5479/si.GVP.VOTW5-2026.5.4" target="_blank" rel="noopener">Smithsonian Global Volcanism Program</a> · catalogue locations</small>
      </div>`:""}
      ${r?`<label><input type="checkbox" data-layer="wind"> Wind · animated streamlines</label>
      <div class="wind-controls" hidden>
        <small class="wind-status" role="status"></small>
        <small>Wind speed · metres per second (m/s)</small>
        <div class="wind-legend" style="--wind-gradient:linear-gradient(90deg,${Gr.map(([,z])=>z).join(",")})">
           ${Gr.map(([z],X)=>`<span>${z}${X===Gr.length-1?"+":""}</span>`).join("")}
        </div>
        <small>Model winds 10 m above the surface. Motion is sped up through this dated snapshot.</small>
        <small><a href="https://www.nco.ncep.noaa.gov/pmb/products/gfs/nomads/" target="_blank" rel="noopener">NOAA Global Forecast System ↗</a></small>
      </div>`:""}
      <label><input type="checkbox" data-layer="air" ${i?"checked":""}> Clouds & atmosphere</label>
      ${r?`<label><input type="checkbox" data-layer="weather"> Satellite weather · infrared</label>
      <div class="weather-controls" hidden>
        <small>Latest combines GOES East, GOES West and Himawari with Meteosat where available. Polar gaps remain. Brighter areas often indicate colder cloud tops. Cloud depth is illustrative. Latest checks every 10 minutes.</small>
        <label>Weather source <select data-weather-mode><option value="latest">Latest satellite imagery</option><option value="archive">Archived playback · 9 Dec 2026</option></select></label>
        <div data-weather-archive hidden><label>Observation time <select data-weather-time>${m.map((z,X)=>`<option value="${X}" ${X===4?"selected":""}>${z}:00 UTC</option>`).join("")}</select></label>
        <button type="button" data-weather-play aria-pressed="false">Play weather</button></div>
        <label>Satellite opacity <input type="range" data-weather-opacity min=".15" max="1" step=".05" value=".9"></label>
        <small class="weather-status" role="status"></small>
        <small><a href="https://worldview.earthdata.nasa.gov/" target="_blank" rel="noopener">Browse current imagery in NASA Worldview ↗</a></small>
      </div>`:""}
      <label><input type="checkbox" data-layer="plates"> Plate boundaries</label>
      <div class="plate-legend" role="group" aria-label="Plate boundary types" hidden>
        <label><input type="checkbox" data-boundary="subduction" checked><span style="color:#ff6b6b">━</span> Subduction zones</label>
        <label><input type="checkbox" data-boundary="transform" checked><span style="color:#ffd166">━</span> Transform faults</label>
        <label><input type="checkbox" data-boundary="divergent" checked><span style="color:#55e7ff">━</span> Spreading ridges &amp; rifts</label>
        <label><input type="checkbox" data-boundary="convergent" checked><span style="color:#ffac70">━</span> Other convergent boundaries</label>
      </div>
      <label><input type="checkbox" data-layer="quakes"> Earthquakes · M4.5+</label>
      <div class="quake-controls" hidden><label>Earthquake catalogue <select data-quake-period><option value="year">One year · 10 Dec 2025–9 Dec 2026</option><option value="month">Recent 30 days · live USGS</option></select></label><small>Depth: <span style="color:#ffd166">yellow &lt;70 km</span> · <span style="color:#ff7c6b">coral 70–300 km</span> · <span style="color:#bd92ff">purple ≥300 km</span>. Epicentres shown above the relief; depth is encoded by colour.</small><p class="quake-status" role="status"></p><a href="https://submap.gm.umontpellier.fr/map-subquake" target="_blank" rel="noopener">Explore large interplate ruptures with Submap ↗</a></div>
      <h3>Explore my work</h3><label><input type="checkbox" data-layer="sites" ${n?"checked":""}> Research locations</label>
      ${r?`<label><input type="checkbox" data-layer="events" checked> Talks, conferences & teaching</label><div class="science-events"><p><span style="color:#ff83c7">● Invited talks</span> · <span style="color:#43d9f0">● Conferences</span> · <span style="color:#80ed99">● Teaching</span></p><label>Event city <select data-event>${Pr.map((z,X)=>`<option value="${X}">${z.city}</option>`).join("")}</select></label><button type="button" data-open-event>Open event details</button><small>City-centre markers. Nearby cities may overlap: use the list to select Berlin or Potsdam.</small></div>`:""}

      <p class="science-status" role="status"></p>
      <div class="science-sites" ${n?"":"hidden"}>
        <p class="layer-hint">${On.length} locations · ${Object.keys(_l).length} papers</p>
        <label>Research region <select data-region>${On.map((z,X)=>`<option value="${X}">${z.name}</option>`).join("")}</select></label>
        <div class="research-detail" aria-live="polite"></div>
        <details class="layer-help"><summary>About these markers</summary><small>Approximate region centres, not simulation domains or fieldwork sites. Gold: regional studies. Purple: model applications or natural comparisons.</small></details>
        <details class="global-paper-list"><summary>Global & process models · 6 papers</summary><ul>${Mg.map(([z,X])=>Qe(z).replace("</li>",`<small>${X} · no unique surface location</small></li>`)).join("")}</ul></details>
      </div>
      <details class="layer-help"><summary>Data sources & credits</summary><small>Cloud animation and relief are illustrative, not live weather. <a href="https://github.com/mrdoob/three.js/tree/master/examples/textures/planets" target="_blank" rel="noopener">Cloud texture: Three.js examples</a>. Boundaries: <a href="https://github.com/fraxen/tectonicplates" target="_blank" rel="noopener">PB2002, Bird (2003); H. Ahlenius/Nordpil, ODC-By</a>. Earthquakes: <a href="https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php" target="_blank" rel="noopener">USGS earthquake catalogue</a>: dated one-year snapshot or recent 30-day feed. Symbols show epicentres; colour indicates depth, not rupture size.</small></details>`;const $e=r||t;if(r){r.append(t.querySelector(".research-detail")),r.append(t.querySelector(".global-paper-list"));const z=document.createElement("button");z.type="button",z.textContent="Open papers & videos",z.onclick=()=>xt(Number(t.querySelector("[data-region]").value)),t.querySelector(".science-sites").append(z)}const at=t.querySelector(".science-status"),it={plates:!1,quakes:!1};r&&(t.querySelector("[data-event]").onchange=z=>Ve(Number(z.target.value)),t.querySelector("[data-open-event]").onclick=()=>Ve(Number(t.querySelector("[data-event]").value)));function xt(z=0,X=!0){te="research",$e.querySelector(".global-paper-list").hidden=!1,G.forEach(ne=>ne.scale.setScalar(1));const Q=On[z];if(X&&o(),t.querySelector("[data-region]").value=String(z),$e.querySelector(".research-detail").innerHTML=`<h4>${Q.name}</h4><p>${Q.kind} · ${Q.note}</p><ul>${Q.papers.map(Qe).join("")}</ul>${Q.video?`<div class="research-video-player"></div><p><a href="https://www.youtube.com/watch?v=${Q.video.id}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></p>`:""}`,Q.video){const ne=$e.querySelector(".research-video-player"),de=()=>{const _e=document.createElement("iframe");_e.src=`https://www.youtube-nocookie.com/embed/${Q.video.id}?autoplay=1`,_e.title=Q.video.title,_e.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",_e.allowFullscreen=!0,ne.replaceChildren(_e)};{const _e=document.createElement("button");_e.type="button",_e.textContent=`▶ Play ${Q.video.title}`,_e.onclick=de,ne.append(_e)}}nt.forEach((ne,de)=>ne.scale.setScalar(de===z?1.6:1))}(q=t.querySelector("[data-volcano-select]"))==null||q.addEventListener("change",z=>{z.target.value!==""&&me(Number(z.target.value))}),t.querySelector("[data-region]").onchange=z=>xt(Number(z.target.value)),xt(0,!1);async function Zt(){const z=++ze,X=t.querySelector("[data-quake-period]").value,Q=t.querySelector(".quake-status");Q.textContent="Loading earthquakes…",Le=[],Ue();try{const ne=await fetch(X==="year"?`${Mt}data/earthquakes-year.json`:"https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_month.geojson",{signal:l.signal});if(!ne.ok)throw new Error("Unavailable");const de=await ne.json();if(!c||z!==ze)return;Le=de.features.filter(_e=>{var Fe;return((Fe=_e.geometry)==null?void 0:Fe.type)==="Point"}),Ue(),Q.textContent=`${Le.length.toLocaleString()} earthquakes · M4.5+ · ${X==="year"?"USGS snapshot, 10 Dec 2025–9 Dec 2026 (not live)":"USGS past 30 days; feed updated "+new Date(de.metadata.generated).toISOString().slice(0,16).replace("T"," ")+" UTC"}.`}catch(ne){ne.name!=="AbortError"&&z===ze&&(Q.textContent="Could not load this catalogue. Select the one-year snapshot or toggle Earthquakes off and on to retry.")}}t.querySelector("[data-quake-period]").onchange=Zt;async function We(z){if(!it[z]){it[z]=!0,at.textContent=`Loading ${z==="plates"?"plate boundaries":"USGS earthquakes"}…`;try{const X=await fetch(z==="plates"?`${Mt}data/plate-boundary-steps.json`:"https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_month.geojson",{signal:l.signal});if(!X.ok)throw new Error("Unavailable");const Q=await X.json();if(!c)return;if(z==="plates"){const ne={SUB:"subduction",OTF:"transform",CTF:"transform",OSR:"divergent",CRB:"divergent",OCB:"convergent",CCB:"convergent"},de={subduction:16739179,transform:16765286,divergent:5629951,convergent:16755824},_e=Object.fromEntries(Object.keys(de).map(Fe=>[Fe,[]]));for(const Fe of Q.features){const He=_e[ne[Fe.properties.STEPCLASS]];if(!He)continue;const Ke=Fe.geometry.coordinates;for(let et=1;et<Ke.length;et++)for(const[qe,Ge]of[Ke[et-1],Ke[et]])He.push(...En(qe,Ge,e*1.07).toArray())}for(const[Fe,He]of Object.entries(_e)){const Ke=new ua;Ke.setPositions(He);const et=new da({color:de[Fe],linewidth:3}),qe=new yl(Ke,et);qe.userData.boundaryType=Fe,qe.visible=Ee[Fe],qe.onBeforeRender=Ge=>Ge.getSize(et.resolution),ee.add(qe)}at.textContent="PB2002: red subduction; yellow transform faults; cyan ridges and rifts; orange other convergent boundaries."}else{const ne=Q.features.filter(_e=>{var Fe;return((Fe=_e.geometry)==null?void 0:Fe.type)==="Point"}).map(_e=>En(_e.geometry.coordinates[0],_e.geometry.coordinates[1],e*1.08));Re.add(new Bs(new ut().setFromPoints(ne),new Ur({color:16750677,size:4,sizeAttenuation:!1})));const de=new Date(Q.metadata.generated);at.textContent=`${ne.length} M4.5+ earthquakes · USGS rolling 30-day feed ending ${de.toISOString().slice(0,10)}. Retrieved ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC. Reload this view to refresh.`}}catch(X){X.name!=="AbortError"&&(it[z]=!1,at.textContent="This layer could not load. Toggle it off and on to retry; the globe still works.")}}}(se=t.querySelector("[data-weather-mode]"))==null||se.addEventListener("change",F),(H=t.querySelector("[data-weather-time]"))==null||H.addEventListener("change",z=>{j(!1),k(Number(z.target.value))}),(re=t.querySelector("[data-weather-opacity]"))==null||re.addEventListener("input",z=>{v(Number(z.target.value))}),(Te=t.querySelector("[data-weather-play]"))==null||Te.addEventListener("click",()=>j(!L)),t.onchange=z=>{const X=z.target.dataset.boundary;if(Object.hasOwn(Ee,X)){Ee[X]=z.target.checked,ee.children.filter(de=>de.userData.boundaryType===X).forEach(de=>{de.visible=z.target.checked});return}const Q=z.target.dataset.layer,ne=z.target.checked;if(Q==="volcanoes"&&(W.visible=ne,t.querySelector(".volcano-controls").hidden=!ne,ne&&he()),Q==="wind"&&(t.querySelector(".wind-controls").hidden=!ne,Ne(ne)),Q==="sea-ice"&&(t.querySelector(".sea-ice-controls").hidden=!ne,ye&&(ye.visible=ne),ne?Oe():fe()),Q==="ice"&&(t.querySelector(".ice-controls").hidden=!ne,Be(ne)),Q==="lithology"&&(t.querySelector(".lithology-controls").hidden=!ne,O(ne)),Q==="faults"&&(t.querySelector(".fault-controls").hidden=!ne,ie(ne)),Q==="events"&&(U.visible=ne,t.querySelector(".science-events").hidden=!ne),Q==="weather"){p.visible=ne&&h!==null;const de=t.querySelector('[data-layer="air"]');d.visible=de.checked&&!ne,t.querySelector(".weather-controls").hidden=!ne,ne?F():(++y,P(),B=null,j(!1))}Q==="air"&&(d.visible=ne&&!p.visible,f.visible=ne),Q==="plates"&&(ee.visible=ne,t.querySelector(".plate-legend").hidden=!ne,ne&&We("plates")),Q==="quakes"&&(Re.visible=ne,t.querySelector(".quake-controls").hidden=!ne,ne&&Zt()),Q==="sites"&&(Xe.visible=ne,t.querySelector(".science-sites").hidden=!ne,te==="research"&&xt(Number(t.querySelector("[data-region]").value),!1))};function Ze(){te==="research"&&xt(Number(t.querySelector("[data-region]").value),!1)}let T=!1;return{pickVolcano:V,setMantleView(z){T=z,A&&(A.material.opacity=z?.35:.83),K&&(K.material.uniforms.opacity.value=z?.44:.65),ye&&(ye.material.uniforms.opacity.value=z?.43:.76)},alignSurface(z,X,Q){const ne=z.image;if(!ne)return;const de=document.createElement("canvas");de.width=ne.width,de.height=ne.height;const _e=de.getContext("2d",{willReadFrequently:!0});_e.drawImage(ne,0,0);const Fe=_e.getImageData(0,0,ne.width,ne.height).data;Pe=(He,Ke)=>{const et=Math.max(0,Math.min(ne.width-1,Math.floor((He+180)/360*ne.width))),qe=Math.max(0,Math.min(ne.height-1,Math.floor((90-Ke)/180*ne.height)));return X+Q*Fe[(qe*ne.width+et)*4]/255},Le.length&&Ue(),Z&&pe(),ce&&oe(),[...On,...r?Pr:[]].forEach((He,Ke)=>{const et=Math.min(ne.width-1,Math.floor((He.lon+180)/360*ne.width)),qe=Math.min(ne.height-1,Math.floor((90-He.lat)/180*ne.height)),Ge=_e.getImageData(et,qe,1,1).data[0]/255;(Ke<On.length?nt[Ke]:G[Ke-On.length]).position.copy(En(He.lon,He.lat,X+Q*Ge+e*.003))})},sites:[...nt.map((z,X)=>({marker:z,openSite:()=>xt(X)})),...G.map((z,X)=>({marker:z,openSite:()=>Ve(X)}))],openSite:xt,stopMedia:Ze,update(z){xe==null||xe.update(z),d.visible&&(d.rotation.y+=z*.025),p.visible&&L&&(M+=z,M>=1.25&&(M=0,k((w+1)%m.length)))},dispose(){c=!1,l.abort(),P(),fe(),Me==null||Me.dispose(),E==null||E.dispose(),s.remove(a),a.traverse(z=>{var X,Q;z.geometry!==s.geometry&&((X=z.geometry)==null||X.dispose()),(Q=z.material)==null||Q.dispose()}),u.dispose(),_.forEach(z=>z.dispose()),S==null||S.dispose(),J==null||J.dispose(),ae==null||ae.dispose(),t.remove()}}}function Tg(s,e){const t=document.activeElement,n=document.createElement("dialog");n.className="science-image-viewer",n.setAttribute("aria-label",e),n.innerHTML=`<header><h2></h2><button type="button" data-close aria-label="Close enlarged image">Close ×</button></header>
      <nav aria-label="Image zoom controls"><button type="button" data-minus aria-label="Zoom out">−</button><output aria-live="polite">100%</output><button type="button" data-plus aria-label="Zoom in">+</button><button type="button" data-fit>Fit image</button><a target="_blank" rel="noopener">Open original ↗</a></nav>
      <p>Zoom in, then scroll horizontally or vertically to explore. Press Escape to close.</p>
      <div class="science-image-scroll"><img></div>`,n.querySelector("h2").textContent=e;const i=n.querySelector("img");i.src=s,i.alt=e,n.querySelector("a").href=s;let r=1;const o=()=>{i.style.width=`${r*100}%`,n.querySelector("output").textContent=`${Math.round(r*100)}%`,n.querySelector("[data-minus]").disabled=r<=1,n.querySelector("[data-plus]").disabled=r>=4};n.querySelector("[data-minus]").onclick=()=>{r=Math.max(1,r-.5),o()},n.querySelector("[data-plus]").onclick=()=>{r=Math.min(4,r+.5),o()},n.querySelector("[data-fit]").onclick=()=>{r=1,o(),n.querySelector(".science-image-scroll").scrollTo(0,0)};const a=()=>{n.close(),n.remove(),t!=null&&t.isConnected&&t.focus()};return n.querySelector("[data-close]").onclick=a,n.addEventListener("cancel",c=>{c.preventDefault(),a()}),document.body.append(n),o(),n.showModal(),a}function oc(s,e,t,{structureHost:n}={}){let i=null;const r=new Xt;s.add(r);const o=new Ye(new ct(e*.035,12,8),new Vt({color:16765286}));o.position.copy(En(194.6,.5,e*1.035)),r.add(o),o.visible=!1;const a=new Bt({uniforms:{opacity:{value:.85},time:{value:0}},transparent:!0,depthWrite:!1,vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p; uniform float opacity; uniform float time;
        void main(){vec3 n=normalize(p);float lon=atan(n.z,n.x);float lat=asin(n.y);
        float bands=sin(lat*22.+sin(lon*4.+time)*1.2+sin(lon*9.-lat*7.)*.4);
        float fine=sin(lon*35.+lat*31.+bands)*sin(lat*47.-lon*17.);
        vec3 c=mix(vec3(.64,.46,.24),vec3(1.,.91,.68),.55+.19*bands+.06*fine);
        gl_FragColor=vec4(c,opacity);}`}),c=new Ye(new ct(e*1.055,64,32),a);r.add(c),c.visible=!1;const l=new Ye(new ct(e*1.12,48,24),new Bt({vertexShader:"varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n; varying vec3 v; void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),3.);gl_FragColor=vec4(1.,.68,.25,rim*.55);}",transparent:!0,depthWrite:!1,side:Et,blending:ln}));r.add(l),l.visible=!1;const u=[["tesserae","Tesserae","#42d987"],["rifts","Rifts","#ff7979"],["ridges","Wrinkle ridges","#8da8ff"]];let d,f,g;function x(){const b=u.map(([v])=>Number(g.querySelector(`[data-venus-structure="${v}"]`).checked));if(!f&&b.some(Boolean)){d=new ft().load(`${Mt}img/venus-structure-mask.png`);const v=new Bt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,uniforms:{mask:{value:d},enabled:{value:new D}},vertexShader:"varying vec2 mapUV; void main(){mapUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 mapUV;
                    uniform sampler2D mask;
                    uniform vec3 enabled;
                    void main(){
                        vec3 weights=texture2D(mask,mapUV).rgb*enabled;
                        float total=dot(weights,vec3(1.));
                        if(total<.02)discard;
                        vec3 color=(weights.r*vec3(.26,.85,.53)+weights.g*vec3(1.,.47,.47)+weights.b*vec3(.55,.66,1.))/total;
                        gl_FragColor=vec4(color,min(total,1.)*.78);
                    }`});f=new Ye(new ct(e*1.003,128,64),v),r.add(f),c.renderOrder=1,l.renderOrder=2}f&&(f.visible=b.some(Boolean),f.material.uniforms.enabled.value.set(...b))}t.innerHTML=`<h3>Venus layers</h3>
    <label><input type="checkbox" data-venus="air"> Atmospheric glow</label>
    <label><input type="checkbox" data-venus="clouds"> Moving cloud cover</label>
    <label>Cloud opacity <input type="range" data-opacity min="0" max="1" step="0.05" value="0.85"></label>
    <small>Clouds and atmospheric glow are illustrative. Lower opacity reveals the radar-derived surface; this is a cutaway effect, not a visible-light view through Venus’s clouds. Animation speed is exaggerated.</small>
    <details class="venus-geology"><summary>Geological mapping · tesserae, rifts & ridges</summary>
      <div role="group" aria-label="Venus structural layers">
        ${u.map(([b,v,m])=>`<label><input type="checkbox" data-venus-structure="${b}"><span style="color:${m}">${v}</span></label>`).join("")}
      </div>
      <small>Switches colour the rotating globe. Overlays are approximate, extracted from the supplied map colours and reprojected onto the sphere. Turn off cloud cover for the clearest view.</small>
      <a href="${Mt}img/venus-geological-map.png" target="_blank" rel="noopener"><img src="${Mt}img/venus-geological-map.png" alt="Venus geological map: green tesserae, red rifts and blue wrinkle ridges over grayscale planetary radius" loading="lazy"></a>
      <button type="button" data-enlarge-map>⤢ Enlarge geological map</button>
      <p><span style="color:#42d987">Green: tesserae</span> · <span style="color:#ff7979">Red: rifts</span> · <span style="color:#8da8ff">Blue: wrinkle ridges</span>.</p>
      <small>Supplied geological compilation. Map credits: Ivanov & Head (1996), Price (2006), Bilotti & Suppe (1999). Grayscale: planetary radius, 6042–6064 km. Mollweide equal-area projection centred at 120°E; retained in its original projection. Click the map to open the full-resolution image and legend.</small>
    </details>
    <label><input type="checkbox" data-venus="site"> Maat Mons · gold marker</label>
    <p><a href="${Mt}files/research.html" target="_blank" rel="noopener">Explore my Venus research ↗</a></p>
    <p><a href="${Mt}img/Maat_mons_3d_2.png" target="_blank" rel="noopener">View Maat Mons visualisation ↗</a></p>
    <small>Marker: 0.5°N, 194.6°E · <a href="https://planetarynames.wr.usgs.gov/Feature/3550" target="_blank" rel="noopener">IAU / USGS Gazetteer</a>. Approximate location; clouds may obscure the surface marker.</small>`,g=t.querySelector('[aria-label="Venus structural layers"]'),g.addEventListener("change",x),n&&n.append(g);const p=(b,v)=>{i==null||i(),i=Tg(b,v)};t.querySelector("[data-enlarge-map]").onclick=()=>p(`${Mt}img/venus-geological-map.png`,"Venus geological map"),t.querySelector(".venus-geology a").onclick=b=>{b.preventDefault(),p(`${Mt}img/venus-geological-map.png`,"Venus geological map")};const h=t.querySelector('a[href$="Maat_mons_3d_2.png"]');return h.onclick=b=>{b.preventDefault(),p(h.href,"Maat Mons visualisation")},t.onchange=b=>{const v=b.target.dataset.venus;v==="air"&&(l.visible=b.target.checked),v==="clouds"&&(c.visible=b.target.checked),v==="site"&&(o.visible=b.target.checked)},t.querySelector("[data-opacity]").oninput=b=>{a.uniforms.opacity.value=Number(b.target.value)},{marker:o,openSite(){p(`${Mt}img/Maat_mons_3d_2.png`,"Maat Mons visualisation")},update(b){c.rotation.y-=b*.035,a.uniforms.time.value+=b*.08},dispose(){i==null||i(),g.remove(),d==null||d.dispose(),s.remove(r),r.traverse(b=>{var v,m;(v=b.geometry)==null||v.dispose(),(m=b.material)==null||m.dispose()}),t.remove()}}}const zr=[{id:"ZRXG1nGyR-E",title:"Etna Flank collapse, and strain localisation modelling",category:"Earth"},{id:"_9DdnCVL5is",title:"EGU2026: Earth-Rodinia 1Ga, Continents 2GPa, Mantle C20MPa, Fcoef 0.03, no plate boundaries",category:"Earth"},{id:"KOau3vXb5KE",title:"EGU2026: Earth-Rodinia 1Ga, Continents 2GPa, Mantle C20MPa, Fcoef0.03",category:"Earth"},{id:"PgrQWbndY54",title:"EGU2026: Earth-Rodinia 1Ga, Continents 2GPa, Mantle C20MPa, Fcoef 0.05 (150My) to 0.03 (250My)",category:"Earth"},{id:"aYYamgdyR_4",title:"EGU2025 : Venus, Mantle C10MPa f05",category:"Venus"},{id:"qflNj0xXz9Q",title:"EGU2025 : Venus, Mantle C10MPa f01",category:"Venus"},{id:"e8Qx6NY4p9A",title:"EGU2025 : Venus, Mantle C10MPa f05 to f01 using strain rate weakening",category:"Venus"},{id:"cXiRSqr6X_I",title:"EGU2025 : Rodinia, continents 2GPa, Mantle C10MPa f005",category:"Earth"},{id:"Jy9A1wQAeO0",title:"EGU2025 : Rodinia, continents 2GPa, Mantle C20MPa f003",category:"Earth"},{id:"rlSMXNBrF5w",title:"Geodynamic World Builder logo built with Gplates and the Geodynamic World Builder",category:"Methods"},{id:"PfKEuJMkuV8",title:"Shrinking spherical shell with global ref level 1, timestep between refinement = 0 Normal projection",category:"Methods"},{id:"xMQs2K0hdZ8",title:"Shrinking spherical shell with global refinement level 1, timestep between refinement = 0",category:"Methods"},{id:"rXHt5qS6Vww",title:"Shrinking spherical shell with global refinement level 0",category:"Methods"},{id:"b1IzhLPSi9w",title:"Shrinking spherical shell with global refinement level 2",category:"Methods"},{id:"P2cjp4ToBVw",title:"Shrinking spherical shell",category:"Methods"},{id:"8ibbW8hDjAs",title:"Rodinia, continents 2GPa, Mantle C10MPa f005 LR",category:"Earth"},{id:"eszdcOUHwbY",title:"Rodinia 1Ga, continents 2GPa, Mantle C20MPa f003 LR",category:"Earth"},{id:"_6RaNKX4Dss",title:"Pokescape - ASPECT geodynamics",category:"Methods"},{id:"DCoZ0RLmczw",title:"flat subduction",category:"Earth"},{id:"7YxtL2Dl9H0",title:"Mantle subduction",category:"Earth"},{id:"8XRO73jUUy4",title:"Normal subduction",category:"Earth"},{id:"75qr-J6KyNs",title:"Climatic subduction model",category:"Earth"},{id:"bgVbXprFRz0",title:"Flat slab subduction in Central Andes",category:"Earth"},{id:"NUZhV8nhkvA",title:"Coupled surface processes and self-consistent subduction",category:"Earth"},{id:"s8XwowwDJr8",title:"Drunken sailor",category:"Other"},{id:"hIgAxBFkrts",title:"Madam Tussauds Museum - Amsterdam",category:"Other"},{id:"JYl-j9DUfiE",title:"Travel - Amsterdam",category:"Other"},{id:"wBZcnemYp-k",title:"Plateau de Gergovie",category:"Field trips"},{id:"fPLnFZ_Xqtg",title:"Boudes - Cheminées des Fées",category:"Field trips"},{id:"EJ6xAQKMwWU",title:"Vichy & Cusset 2018",category:"Other"},{id:"-eZpdjp-VLI",title:"Anomalie magnetique en Asie",category:"Earth"},{id:"gasdl6VX7Ek",title:"Un océan entre la Sibérie et la Mongolie",category:"Earth"},{id:"hX81h_6T3p0",title:"After effect - doigts lasers",category:"Other"},{id:"1_3yzDBp9-E",title:"Dynamique de la terre",category:"Earth"},{id:"6_GMBzJM8jg",title:"Subduction experiment",category:"Earth"},{id:"k3LB0-cpJAc",title:"Dingle peninsula summer 2014",category:"Field trips"},{id:"Q__IvmhkFFo",title:"Isle of Mull UCC Geology 2014",category:"Field trips"},{id:"yp0Bpf8drek",title:"Ballades Géologiques compilées 1 2012",category:"Field trips"},{id:"_Tu1mqJ0pRY",title:"Stage de terrain de Géologie L2 Lille 1 2013",category:"Field trips"}];function lc(s="All"){const e=document.activeElement,t=document.createElement("dialog");t.className="research-video-gallery",t.setAttribute("aria-label",s==="All"?"Research video library":`${s} video library`),t.innerHTML=`<header><h2>Video library · ${zr.length} videos</h2><button type="button" data-close>Close ×</button></header>
 <p>Public channel videos · indexed 9 December 2026. <a href="https://www.youtube.com/@MichaPons/videos" target="_blank" rel="noopener">Latest uploads on YouTube ↗</a></p>
 <div class="video-filters"><label>Search videos <input type="search" placeholder="Search titles…"></label><label>Category <select>${["All","Earth","Venus","Methods","Field trips","Other"].map(u=>`<option>${u}</option>`).join("")}</select></label></div>
 <div class="library-player" hidden></div><p class="video-count" role="status"></p><div class="video-results"></div>`;const n=t.querySelector("select"),i=t.querySelector("input"),r=t.querySelector(".video-results"),o=t.querySelector(".library-player");n.value=s;function a(u){o.replaceChildren(),o.hidden=!1;const d=document.createElement("h3");d.textContent=u.title;const f=document.createElement("iframe");f.src=`https://www.youtube-nocookie.com/embed/${u.id}`,f.title=u.title,f.allow="encrypted-media; picture-in-picture; fullscreen",f.allowFullscreen=!0;const g=document.createElement("a");g.href=`https://www.youtube.com/watch?v=${u.id}`,g.target="_blank",g.rel="noopener",g.textContent="Watch on YouTube ↗";const x=document.createElement("button");x.type="button",x.textContent="Close player",x.onclick=()=>{o.replaceChildren(),o.hidden=!0},o.append(d,f,g,x),o.scrollIntoView({block:"start",behavior:"smooth"})}function c(){const u=zr.filter(d=>(n.value==="All"||d.category===n.value)&&d.title.toLowerCase().includes(i.value.toLowerCase()));t.querySelector("h2").textContent=n.value==="All"?`Video library · ${zr.length} videos`:`${n.value} videos`,r.replaceChildren(),t.querySelector(".video-count").textContent=`${u.length} of ${zr.length} videos`;for(const d of u){const f=document.createElement("article"),g=document.createElement("button");g.type="button",g.setAttribute("aria-label",`Play ${d.title}`);const x=document.createElement("img");x.src=`https://i.ytimg.com/vi/${d.id}/hqdefault.jpg`,x.alt="",x.loading="lazy";const p=document.createElement("span");p.textContent=`▶ ${d.title}`,g.append(x,p),g.onclick=()=>a(d);const h=document.createElement("small");h.textContent=d.category,f.append(g,h),r.append(f)}}i.oninput=c,n.onchange=c;const l=()=>{t.close(),t.remove(),e!=null&&e.isConnected&&e.focus()};return t.querySelector("[data-close]").onclick=l,t.oncancel=u=>{u.preventDefault(),l()},document.body.append(t),c(),t.showModal(),l}const wl={type:"change"},js={type:"start"},Sl={type:"end"};class rs extends Kn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ti.ROTATE,MIDDLE:ti.DOLLY,RIGHT:ti.PAN},this.touches={ONE:ni.ROTATE,TWO:ni.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(O){O.addEventListener("keydown",Oe),this._domElementKeyEvents=O},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Oe),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(wl),n.update(),r=i.NONE},this.update=function(){const O=new D,ie=new Zn().setFromUnitVectors(e.up,new D(0,1,0)),ee=ie.clone().invert(),Ee=new D,Re=new Zn,Le=2*Math.PI;return function(){const Pe=n.object.position;O.copy(Pe).sub(n.target),O.applyQuaternion(ie),a.setFromVector3(O),n.autoRotate&&r===i.NONE&&E(L()),n.enableDamping?(a.theta+=c.theta*n.dampingFactor,a.phi+=c.phi*n.dampingFactor):(a.theta+=c.theta,a.phi+=c.phi);let Ue=n.minAzimuthAngle,Xe=n.maxAzimuthAngle;return isFinite(Ue)&&isFinite(Xe)&&(Ue<-Math.PI?Ue+=Le:Ue>Math.PI&&(Ue-=Le),Xe<-Math.PI?Xe+=Le:Xe>Math.PI&&(Xe-=Le),Ue<=Xe?a.theta=Math.max(Ue,Math.min(Xe,a.theta)):a.theta=a.theta>(Ue+Xe)/2?Math.max(Ue,a.theta):Math.min(Xe,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),a.radius*=l,a.radius=Math.max(n.minDistance,Math.min(n.maxDistance,a.radius)),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),O.setFromSpherical(a),O.applyQuaternion(ee),Pe.copy(n.target).add(O),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),u.set(0,0,0)),l=1,d||Ee.distanceToSquared(n.object.position)>o||8*(1-Re.dot(n.object.quaternion))>o?(n.dispatchEvent(wl),Ee.copy(n.object.position),Re.copy(n.object.quaternion),d=!1,!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",S),n.domElement.removeEventListener("pointerdown",ye),n.domElement.removeEventListener("pointercancel",ve),n.domElement.removeEventListener("wheel",fe),n.domElement.removeEventListener("pointermove",Me),n.domElement.removeEventListener("pointerup",ve),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",Oe),n._domElementKeyEvents=null)};const n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=i.NONE;const o=1e-6,a=new sl,c=new sl;let l=1;const u=new D;let d=!1;const f=new we,g=new we,x=new we,p=new we,h=new we,b=new we,v=new we,m=new we,_=new we,w=[],M={};function L(){return 2*Math.PI/60/60*n.autoRotateSpeed}function y(){return Math.pow(.95,n.zoomSpeed)}function E(O){c.theta-=O}function C(O){c.phi-=O}const I=function(){const O=new D;return function(ee,Ee){O.setFromMatrixColumn(Ee,0),O.multiplyScalar(-ee),u.add(O)}}(),B=function(){const O=new D;return function(ee,Ee){n.screenSpacePanning===!0?O.setFromMatrixColumn(Ee,1):(O.setFromMatrixColumn(Ee,0),O.crossVectors(n.object.up,O)),O.multiplyScalar(ee),u.add(O)}}(),P=function(){const O=new D;return function(ee,Ee){const Re=n.domElement;if(n.object.isPerspectiveCamera){const Le=n.object.position;O.copy(Le).sub(n.target);let ze=O.length();ze*=Math.tan(n.object.fov/2*Math.PI/180),I(2*ee*ze/Re.clientHeight,n.object.matrix),B(2*Ee*ze/Re.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(I(ee*(n.object.right-n.object.left)/n.object.zoom/Re.clientWidth,n.object.matrix),B(Ee*(n.object.top-n.object.bottom)/n.object.zoom/Re.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function R(O){n.object.isPerspectiveCamera?l/=O:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom*O)),n.object.updateProjectionMatrix(),d=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function F(O){n.object.isPerspectiveCamera?l*=O:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/O)),n.object.updateProjectionMatrix(),d=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function k(O){f.set(O.clientX,O.clientY)}function j(O){v.set(O.clientX,O.clientY)}function $(O){p.set(O.clientX,O.clientY)}function ce(O){g.set(O.clientX,O.clientY),x.subVectors(g,f).multiplyScalar(n.rotateSpeed);const ie=n.domElement;E(2*Math.PI*x.x/ie.clientHeight),C(2*Math.PI*x.y/ie.clientHeight),f.copy(g),n.update()}function ae(O){m.set(O.clientX,O.clientY),_.subVectors(m,v),_.y>0?R(y()):_.y<0&&F(y()),v.copy(m),n.update()}function Y(O){h.set(O.clientX,O.clientY),b.subVectors(h,p).multiplyScalar(n.panSpeed),P(b.x,b.y),p.copy(h),n.update()}function W(O){O.deltaY<0?F(y()):O.deltaY>0&&R(y()),n.update()}function oe(O){let ie=!1;switch(O.code){case n.keys.UP:O.ctrlKey||O.metaKey||O.shiftKey?C(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):P(0,n.keyPanSpeed),ie=!0;break;case n.keys.BOTTOM:O.ctrlKey||O.metaKey||O.shiftKey?C(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):P(0,-n.keyPanSpeed),ie=!0;break;case n.keys.LEFT:O.ctrlKey||O.metaKey||O.shiftKey?E(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):P(n.keyPanSpeed,0),ie=!0;break;case n.keys.RIGHT:O.ctrlKey||O.metaKey||O.shiftKey?E(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):P(-n.keyPanSpeed,0),ie=!0;break}ie&&(O.preventDefault(),n.update())}function he(){if(w.length===1)f.set(w[0].pageX,w[0].pageY);else{const O=.5*(w[0].pageX+w[1].pageX),ie=.5*(w[0].pageY+w[1].pageY);f.set(O,ie)}}function me(){if(w.length===1)p.set(w[0].pageX,w[0].pageY);else{const O=.5*(w[0].pageX+w[1].pageX),ie=.5*(w[0].pageY+w[1].pageY);p.set(O,ie)}}function V(){const O=w[0].pageX-w[1].pageX,ie=w[0].pageY-w[1].pageY,ee=Math.sqrt(O*O+ie*ie);v.set(0,ee)}function Se(){n.enableZoom&&V(),n.enablePan&&me()}function xe(){n.enableZoom&&V(),n.enableRotate&&he()}function De(O){if(w.length==1)g.set(O.pageX,O.pageY);else{const ee=pe(O),Ee=.5*(O.pageX+ee.x),Re=.5*(O.pageY+ee.y);g.set(Ee,Re)}x.subVectors(g,f).multiplyScalar(n.rotateSpeed);const ie=n.domElement;E(2*Math.PI*x.x/ie.clientHeight),C(2*Math.PI*x.y/ie.clientHeight),f.copy(g)}function be(O){if(w.length===1)h.set(O.pageX,O.pageY);else{const ie=pe(O),ee=.5*(O.pageX+ie.x),Ee=.5*(O.pageY+ie.y);h.set(ee,Ee)}b.subVectors(h,p).multiplyScalar(n.panSpeed),P(b.x,b.y),p.copy(h)}function Ne(O){const ie=pe(O),ee=O.pageX-ie.x,Ee=O.pageY-ie.y,Re=Math.sqrt(ee*ee+Ee*Ee);m.set(0,Re),_.set(0,Math.pow(m.y/v.y,n.zoomSpeed)),R(_.y),v.copy(m)}function K(O){n.enableZoom&&Ne(O),n.enablePan&&be(O)}function J(O){n.enableZoom&&Ne(O),n.enableRotate&&De(O)}function ye(O){n.enabled!==!1&&(w.length===0&&(n.domElement.setPointerCapture(O.pointerId),n.domElement.addEventListener("pointermove",Me),n.domElement.addEventListener("pointerup",ve)),Z(O),O.pointerType==="touch"?Be(O):ke(O))}function Me(O){n.enabled!==!1&&(O.pointerType==="touch"?A(O):Ie(O))}function ve(O){le(O),w.length===0&&(n.domElement.releasePointerCapture(O.pointerId),n.domElement.removeEventListener("pointermove",Me),n.domElement.removeEventListener("pointerup",ve)),n.dispatchEvent(Sl),r=i.NONE}function ke(O){let ie;switch(O.button){case 0:ie=n.mouseButtons.LEFT;break;case 1:ie=n.mouseButtons.MIDDLE;break;case 2:ie=n.mouseButtons.RIGHT;break;default:ie=-1}switch(ie){case ti.DOLLY:if(n.enableZoom===!1)return;j(O),r=i.DOLLY;break;case ti.ROTATE:if(O.ctrlKey||O.metaKey||O.shiftKey){if(n.enablePan===!1)return;$(O),r=i.PAN}else{if(n.enableRotate===!1)return;k(O),r=i.ROTATE}break;case ti.PAN:if(O.ctrlKey||O.metaKey||O.shiftKey){if(n.enableRotate===!1)return;k(O),r=i.ROTATE}else{if(n.enablePan===!1)return;$(O),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(js)}function Ie(O){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;ce(O);break;case i.DOLLY:if(n.enableZoom===!1)return;ae(O);break;case i.PAN:if(n.enablePan===!1)return;Y(O);break}}function fe(O){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(O.preventDefault(),n.dispatchEvent(js),W(O),n.dispatchEvent(Sl))}function Oe(O){n.enabled===!1||n.enablePan===!1||oe(O)}function Be(O){switch(ue(O),w.length){case 1:switch(n.touches.ONE){case ni.ROTATE:if(n.enableRotate===!1)return;he(),r=i.TOUCH_ROTATE;break;case ni.PAN:if(n.enablePan===!1)return;me(),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case ni.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Se(),r=i.TOUCH_DOLLY_PAN;break;case ni.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;xe(),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(js)}function A(O){switch(ue(O),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;De(O),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;be(O),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;K(O),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;J(O),n.update();break;default:r=i.NONE}}function S(O){n.enabled!==!1&&O.preventDefault()}function Z(O){w.push(O)}function le(O){delete M[O.pointerId];for(let ie=0;ie<w.length;ie++)if(w[ie].pointerId==O.pointerId){w.splice(ie,1);return}}function ue(O){let ie=M[O.pointerId];ie===void 0&&(ie=new we,M[O.pointerId]=ie),ie.set(O.pageX,O.pageY)}function pe(O){const ie=O.pointerId===w[0].pointerId?w[1]:w[0];return M[ie.pointerId]}n.domElement.addEventListener("contextmenu",S),n.domElement.addEventListener("pointerdown",ye),n.domElement.addEventListener("pointercancel",ve),n.domElement.addEventListener("wheel",fe,{passive:!1}),this.update()}}function Ag({host:s,bodies:e,planets:t,videos:n}){const i=document.createElement("div");i.id="planet-comparison",i.innerHTML=`<div class="comparison-actions"><button type="button" class="comparison-videos">Browse all videos ▶</button><button type="button" class="comparison-spin" aria-pressed="false">Pause rotation</button></div>
    <p class="comparison-help">Drag each globe to rotate it and scroll over it to zoom. Both planets are shown at the same display size to compare their surfaces.</p>
    <div class="comparison-grid"></div>
    <section class="comparison-facts" aria-labelledby="comparison-facts-heading">
      <h3 id="comparison-facts-heading">Surface and interior</h3>
      <table aria-labelledby="comparison-facts-heading">
        <thead><tr><th scope="col">Property</th><th scope="col">Earth</th><th scope="col">Venus</th></tr></thead>
        <tbody>
          <tr><th scope="row">Surface temperature</th><td><strong>~15 °C</strong> global mean</td><td><strong>~464 °C</strong> near the surface</td></tr>
          <tr><th scope="row">Surface pressure</th><td>~1 bar at sea level</td><td>~92 bar</td></tr>
          <tr><th scope="row">Atmosphere by volume</th><td>~78% nitrogen and ~21% oxygen in dry air</td><td>~96.5% carbon dioxide and ~3.5% nitrogen</td></tr>
          <tr><th scope="row">Crust and mantle</th><td>Basaltic oceanic crust, varied continental crust and a silicate mantle</td><td>Basaltic rocks at several lander sites. A silicate mantle is inferred.</td></tr>
          <tr><th scope="row">Interior layers</th><td>Crust, upper and lower mantle, liquid outer core and solid inner core</td><td>Inferred crust, mantle and iron-rich core. The core’s internal layering remains uncertain.</td></tr>
          <tr><th scope="row">Mantle potential temperature</th><td>~1,300–1,400 °C for ambient mantle beneath spreading ridges</td><td>~1,310–1,440 °C from models of the mantle source of Venera 14 basalt</td></tr>
        </tbody>
      </table>
      <p class="comparison-help">Mantle potential temperature is the temperature mantle rock would have if brought to surface pressure without exchanging heat. The Venus range is a model estimate for one lava source.</p>
      <p class="comparison-help">Sources · <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html" target="_blank" rel="noopener">NASA Earth fact sheet</a> · <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html" target="_blank" rel="noopener">NASA Venus fact sheet</a> · <a href="https://science.nasa.gov/earth/facts/" target="_blank" rel="noopener">Earth interior</a> · <a href="https://science.nasa.gov/venus/venus-facts/" target="_blank" rel="noopener">Venus interior</a> · <a href="https://doi.org/10.1016/j.icarus.2016.05.014" target="_blank" rel="noopener">Shellnutt (2016)</a></p>
    </section>
    <div class="comparison-grid comparison-research-grid"></div>`,s.appendChild(i);const r=i.querySelector(".comparison-grid"),o=i.querySelector(".comparison-research-grid"),a=[];let c=!0,l,u;function d(h){u==null||u(),u=lc(h)}i.querySelector(".comparison-videos").onclick=()=>d();const f={Earth:"Explore surface relief, mantle circulation and plate tectonics.",Venus:"Explore Venusian surface structures and models of mantle and tectonic evolution."};for(const h of["Earth","Venus"]){const b=t.findIndex(j=>j.name===h),v=n[h],m=document.createElement("article");m.className="comparison-card",m.innerHTML=`<h3>${h}</h3><div class="comparison-globe" aria-label="Interactive ${h} globe"></div><p>${f[h]}</p>
        <div class="comparison-research"><h4>My ${h} models</h4><button type="button" class="planet-video-list">Browse ${h} videos ▶</button><p>${v.text}</p><div class="comparison-video"><button type="button" aria-label="Play ${h} comparison video"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${h} model video preview"><span>▶ Watch model video</span></button></div><small>${v.caption}</small><p><a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${v.id}">Watch on YouTube ↗</a> · <a target="_blank" rel="noopener" href="files/model_gallery.html">Model gallery ↗</a></p><div class="comparison-science"></div></div>`,r.appendChild(m),m.querySelector(".planet-video-list").onclick=()=>d(h);const _=m.querySelector(".comparison-globe"),w=new Zr,M=new Pt(40,1,.01,100);M.position.set(0,0,3.7);const L=new tr({antialias:!0,alpha:!0});L.setPixelRatio(Math.min(devicePixelRatio,2)),L.outputColorSpace=kt,_.appendChild(L.domElement),L.domElement.setAttribute("aria-label",`${h}: drag to rotate and scroll to zoom`);const y=e[b].material.clone();y.displacementScale!==void 0&&(y.displacementScale=.045),y.bumpScale!==void 0&&(y.bumpScale=.012);const E=new Ye(new ct(1,128,64),y);w.add(E),w.add(new ns(16777215,.65));const C=new og(16777215,.85);C.position.set(-3,2,4),w.add(C);const I=new rs(M,L.domElement);I.enableDamping=!0,I.enablePan=!1,I.minDistance=1.7,I.maxDistance=7,I.autoRotate=!0,I.autoRotateSpeed=.35;const B=m.querySelector(".comparison-research");B.classList.add("comparison-card"),o.appendChild(B);const P=B.querySelector(".comparison-science"),R=h==="Earth"?Ta(E,1,P):oc(E,1,P,{structureHost:m}),F=new ResizeObserver(()=>{const j=_.clientWidth,$=_.clientHeight;!j||!$||(L.setSize(j,$),M.aspect=j/$,M.updateProjectionMatrix())});F.observe(_);let k;L.domElement.onpointerdown=j=>{k=[j.clientX,j.clientY]},L.domElement.onpointerup=j=>{if(!R||!k||Math.hypot(j.clientX-k[0],j.clientY-k[1])>6)return;const $=L.domElement.getBoundingClientRect(),ce=new is;ce.setFromCamera(new we((j.clientX-$.left)/$.width*2-1,-(j.clientY-$.top)/$.height*2+1),M);const ae=ce.intersectObject(E,!1)[0],Y=(R.sites||[R]).filter(oe=>oe.marker.visible&&oe.marker.parent.visible),W=ce.intersectObjects(Y.map(oe=>oe.marker),!1)[0];W&&(!ae||W.distance<ae.distance)&&Y.find(oe=>oe.marker===W.object).openSite()},B.querySelector(".comparison-video button").onclick=()=>{const j=document.createElement("iframe");j.src=`https://www.youtube-nocookie.com/embed/${v.id}`,j.title=v.title,j.allow="encrypted-media; picture-in-picture; fullscreen",j.allowFullscreen=!0,B.querySelector(".comparison-video").replaceChildren(j)},a.push({renderer:L,scene:w,camera:M,controls:I,layers:R,observer:F,globe:E})}let g=!0;i.querySelector(".comparison-spin").onclick=h=>{g=!g;for(const b of a)b.controls.autoRotate=g;h.currentTarget.textContent=g?"Pause rotation":"Resume rotation",h.currentTarget.setAttribute("aria-pressed",String(!g))};const x=new Ea;function p(){var b;if(!c)return;const h=Math.min(x.getDelta(),.1);for(const v of a)g&&((b=v.layers)==null||b.update(h)),v.controls.update(),v.renderer.render(v.scene,v.camera);l=requestAnimationFrame(p)}return p(),()=>{var h;if(c){c=!1,cancelAnimationFrame(l),u==null||u();for(const b of a)b.observer.disconnect(),(h=b.layers)==null||h.dispose(),b.controls.dispose(),b.globe.geometry.dispose(),b.globe.material.dispose(),b.renderer.dispose(),b.renderer.forceContextLoss();i.remove()}}}function Cg({Vector3:s,planets:e,bodies:t,camera:n,controls:i,lifetime:r}){const o=ic({id:"solar-explorer",label:"Solar System windows",panels:[{key:"planets",label:"Planets",title:"Explore the Solar System",side:"layers"},{key:"details",label:"Details",title:"Planet details"},{key:"compare",label:"Compare",title:"Earth & Venus comparison"}],actions:[{key:"videos",label:"Videos",title:"Browse research videos"}],clearLabel:"Clear",clearTitle:"Hide Solar System windows"}),a=o.root,{planets:c,details:l,compare:u}=o.panels;c.body.innerHTML=`
        <label for="solar-planet">Choose a planet, moon or the Sun</label>
        <select id="solar-planet"><option value="overview">Whole Solar System</option>${e.map((k,j)=>`<option value="${j}">${k.name}</option>`).join("")}</select>
        <label class="solar-check"><input id="solar-follow" type="checkbox" checked> Follow selected body</label>
        <p id="solar-selection-status" role="status">Overview · drag to rotate, scroll to zoom.</p>
        <div class="solar-actions"><button type="button" id="solar-overview">Reset overview</button><button type="button" id="solar-pause" aria-pressed="false">Pause orbits</button></div>
        <label class="solar-check"><input id="solar-orbits" type="checkbox" checked> Show orbit paths</label>
        <small class="solar-scale-note">Illustrative view: sizes, distances and orbital speeds are not to scale.</small>
      `,l.body.innerHTML=`
        <h3 id="solar-body-name"></h3>
        <p id="solar-description"></p>
        <section id="solar-science"></section><section id="solar-venus-science"></section>
        <section id="solar-research" aria-label="Research on the selected planet"></section>
        <a class="solar-channel" href="https://www.youtube.com/@MichaPons/" target="_blank" rel="noopener noreferrer">More models on my YouTube channel ↗</a>
      `,r.own(o.dispose);const d=a.querySelector("#solar-planet"),f=a.querySelector("#solar-follow"),g=a.querySelector("#solar-selection-status"),x=a.querySelector("#solar-research"),p=a.querySelector("#solar-description");let h=null,b=!1,v=null,m=null;a.querySelector('[data-action="videos"]').onclick=()=>{m==null||m(),m=lc(h!==null&&["Earth","Venus"].includes(e[h].name)?e[h].name:"All")},r.own(()=>m==null?void 0:m());const _=a.querySelector("#solar-science"),w=e.findIndex(k=>k.name==="Earth"),M=Ta(t[w],e[w].radius,_),L=a.querySelector("#solar-venus-science"),y=e.findIndex(k=>k.name==="Venus"),E=oc(t[y],e[y].radius,L);r.own(()=>{v==null||v(),M.dispose(),E.dispose()});const C=new s,I=new s,B={Earth:{id:"KOau3vXb5KE",title:"Earth–Rodinia: global geodynamic modelling",caption:"EGU2026 · Earth–Rodinia simulation. Video by Michaël Pons.",text:"Explore my numerical models of mantle circulation and the evolution of plate tectonics on Earth."},Venus:{id:"aYYamgdyR_4",title:"Venus: mantle and tectonic modelling",caption:"EGU2025 · Venus mantle simulation. Video by Michaël Pons.",text:"Explore my numerical models of Venus and comparisons with Earth’s tectonic evolution."}};function P(k){const j=B[k];if(a.querySelector('[data-action="videos"]').title=j?`Browse ${k} videos`:"Browse all research videos",x.replaceChildren(),k==="Ganymede"){x.innerHTML='<h3>Ganymede · My research</h3><p><strong>Ongoing research · FATbox</strong></p><p>I am using FATbox to analyse fault networks and grooved terrain on Ganymede.</p><h4>Explore the surface</h4><p>NASA’s Voyager and Galileo mosaic reveals cratered and grooved terrain.</p><a href="https://science.nasa.gov/svs/moon-makeover/" target="_blank" rel="noopener">Explore the NASA / USGS geological map and animation ↗</a>';return}j&&(x.innerHTML=`<h3>${k} · My research</h3><p>${j.text}</p>
          <div class="solar-video-slot"><button class="solar-video-preview" type="button" aria-label="Play ${k} research video"><img src="https://i.ytimg.com/vi/${j.id}/hqdefault.jpg" alt="Preview of Michaël Pons’s ${k} geodynamic model" loading="lazy"><span>▶ Watch model video</span></button></div>
          <p class="solar-video-caption">${j.caption}</p>
          <a href="https://www.youtube.com/watch?v=${j.id}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
          <div class="solar-research-links"><a href="files/research.html" target="_blank" rel="noopener noreferrer">Research overview ↗</a><a href="files/model_gallery.html" target="_blank" rel="noopener noreferrer">Model gallery ↗</a></div>`,x.querySelector("button").onclick=()=>{const $=document.createElement("iframe");$.src=`https://www.youtube-nocookie.com/embed/${j.id}`,$.title=j.title,$.allow="encrypted-media; picture-in-picture; fullscreen",$.allowFullscreen=!0,x.querySelector(".solar-video-slot").replaceChildren($)})}l.onHide=()=>{var k;M.stopMedia(),x.querySelector("iframe")&&P((k=e[h])==null?void 0:k.name)};function R(){g.textContent=h===null?"Overview · drag to rotate, scroll to zoom.":`${f.checked?"Following":"Free view of"} ${e[h].name} · drag to rotate, scroll to zoom.`}function F(){if(h=d.value==="overview"?null:Number(d.value),a.querySelector("#solar-body-name").textContent=h===null?"Solar System overview":e[h].name,l.body.scrollTop=0,_.hidden=h===null||e[h].name!=="Earth",_.hidden&&M.stopMedia(),L.hidden=h===null||e[h].name!=="Venus",i.autoRotate=!1,i.minDistance=h===null?4:Math.max(.08,e[h].radius*1.3),i.maxDistance=150,h===null)i.target.set(0,0,0),n.position.set(32,26,50),p.textContent="Click a body in the scene or select it here to explore it up close. Earth and Venus include videos from my geodynamics research.",P(null);else{const k=t[h],j=Math.max(e[h].radius*5,.65);i.target.copy(k.position),n.position.copy(k.position).add(new s(j,j*.55,j)),C.copy(k.position),p.textContent=e[h].info,P(e[h].name)}i.update(),R()}return d.onchange=F,f.onchange=()=>{h!==null&&(I.copy(t[h].position).sub(i.target),f.checked&&(n.position.add(I),i.target.copy(t[h].position)),C.copy(t[h].position)),R()},a.querySelector("#solar-overview").onclick=()=>{d.value="overview",F()},a.querySelector("#solar-pause").onclick=k=>{b=!b,k.currentTarget.textContent=b?"Resume orbits":"Pause orbits",k.currentTarget.setAttribute("aria-pressed",String(b))},u.onShow=()=>{v||(v=Ag({host:u.body,bodies:t,planets:e,videos:B}))},u.onHide=()=>{v==null||v(),v=null},F(),{get researchSites(){return[...M.sites,E]},selectBody(k){!Number.isInteger(k)||k<0||k>=t.length||(d.value=String(k),F(),l.show())},get paused(){return b},get showOrbits(){return a.querySelector("#solar-orbits").checked},update(k=0){b||(M.update(k),E.update(k)),!(h===null||!f.checked)&&(I.copy(t[h].position).sub(C),n.position.add(I),i.target.add(I),C.copy(t[h].position))}}}class Lg extends es{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new ng(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){const c=r.parse(JSON.parse(a));t&&t(c)},n,i)}parse(e){return new Pg(e)}}class Pg{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100){const n=[],i=Rg(e,t,this.data);for(let r=0,o=i.length;r<o;r++)n.push(...i[r].toShapes());return n}}function Rg(s,e,t){const n=Array.from(s),i=e/t.resolution,r=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*i,o=[];let a=0,c=0;for(let l=0;l<n.length;l++){const u=n[l];if(u===`
`)a=0,c-=r;else{const d=Dg(u,i,a,c,t);a+=d.offsetX,o.push(d.path)}}return o}function Dg(s,e,t,n,i){const r=i.glyphs[s]||i.glyphs["?"];if(!r){console.error('THREE.Font: character "'+s+'" does not exists in font family '+i.familyName+".");return}const o=new ug;let a,c,l,u,d,f,g,x;if(r.o){const p=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let h=0,b=p.length;h<b;)switch(p[h++]){case"m":a=p[h++]*e+t,c=p[h++]*e+n,o.moveTo(a,c);break;case"l":a=p[h++]*e+t,c=p[h++]*e+n,o.lineTo(a,c);break;case"q":l=p[h++]*e+t,u=p[h++]*e+n,d=p[h++]*e+t,f=p[h++]*e+n,o.quadraticCurveTo(d,f,l,u);break;case"b":l=p[h++]*e+t,u=p[h++]*e+n,d=p[h++]*e+t,f=p[h++]*e+n,g=p[h++]*e+t,x=p[h++]*e+n,o.bezierCurveTo(d,f,g,x,l,u);break}}return{offsetX:r.ha*e,path:o}}class Ml extends Ma{constructor(e,t={}){const n=t.font;if(n===void 0)super();else{const i=n.generateShapes(e,t.size);t.depth=t.height!==void 0?t.height:50,t.bevelThickness===void 0&&(t.bevelThickness=10),t.bevelSize===void 0&&(t.bevelSize=8),t.bevelEnabled===void 0&&(t.bevelEnabled=!1),super(i,t)}this.type="TextGeometry"}}class El extends Ye{constructor(e,t,n=!1,i=!1,r=1e4){const o=new ut;super(o,t),this.isMarchingCubes=!0;const a=this,c=new Float32Array(12*3),l=new Float32Array(12*3),u=new Float32Array(12*3);this.enableUvs=n,this.enableColors=i,this.init=function(v){this.resolution=v,this.isolation=80,this.size=v,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;const m=r*3;this.positionArray=new Float32Array(m*3);const _=new pt(this.positionArray,3);_.setUsage(An),o.setAttribute("position",_),this.normalArray=new Float32Array(m*3);const w=new pt(this.normalArray,3);if(w.setUsage(An),o.setAttribute("normal",w),this.enableUvs){this.uvArray=new Float32Array(m*2);const M=new pt(this.uvArray,2);M.setUsage(An),o.setAttribute("uv",M)}if(this.enableColors){this.colorArray=new Float32Array(m*3);const M=new pt(this.colorArray,3);M.setUsage(An),o.setAttribute("color",M)}};function d(v,m,_){return v+(m-v)*_}function f(v,m,_,w,M,L,y,E,C,I){const B=(_-y)/(E-y),P=a.normal_cache;c[m+0]=w+B*a.delta,c[m+1]=M,c[m+2]=L,l[m+0]=d(P[v+0],P[v+3],B),l[m+1]=d(P[v+1],P[v+4],B),l[m+2]=d(P[v+2],P[v+5],B),u[m+0]=d(a.palette[C*3+0],a.palette[I*3+0],B),u[m+1]=d(a.palette[C*3+1],a.palette[I*3+1],B),u[m+2]=d(a.palette[C*3+2],a.palette[I*3+2],B)}function g(v,m,_,w,M,L,y,E,C,I){const B=(_-y)/(E-y),P=a.normal_cache;c[m+0]=w,c[m+1]=M+B*a.delta,c[m+2]=L;const R=v+a.yd*3;l[m+0]=d(P[v+0],P[R+0],B),l[m+1]=d(P[v+1],P[R+1],B),l[m+2]=d(P[v+2],P[R+2],B),u[m+0]=d(a.palette[C*3+0],a.palette[I*3+0],B),u[m+1]=d(a.palette[C*3+1],a.palette[I*3+1],B),u[m+2]=d(a.palette[C*3+2],a.palette[I*3+2],B)}function x(v,m,_,w,M,L,y,E,C,I){const B=(_-y)/(E-y),P=a.normal_cache;c[m+0]=w,c[m+1]=M,c[m+2]=L+B*a.delta;const R=v+a.zd*3;l[m+0]=d(P[v+0],P[R+0],B),l[m+1]=d(P[v+1],P[R+1],B),l[m+2]=d(P[v+2],P[R+2],B),u[m+0]=d(a.palette[C*3+0],a.palette[I*3+0],B),u[m+1]=d(a.palette[C*3+1],a.palette[I*3+1],B),u[m+2]=d(a.palette[C*3+2],a.palette[I*3+2],B)}function p(v){const m=v*3;a.normal_cache[m]===0&&(a.normal_cache[m+0]=a.field[v-1]-a.field[v+1],a.normal_cache[m+1]=a.field[v-a.yd]-a.field[v+a.yd],a.normal_cache[m+2]=a.field[v-a.zd]-a.field[v+a.zd])}function h(v,m,_,w,M){const L=w+1,y=w+a.yd,E=w+a.zd,C=L+a.yd,I=L+a.zd,B=w+a.yd+a.zd,P=L+a.yd+a.zd;let R=0;const F=a.field[w],k=a.field[L],j=a.field[y],$=a.field[C],ce=a.field[E],ae=a.field[I],Y=a.field[B],W=a.field[P];F<M&&(R|=1),k<M&&(R|=2),j<M&&(R|=8),$<M&&(R|=4),ce<M&&(R|=16),ae<M&&(R|=32),Y<M&&(R|=128),W<M&&(R|=64);const oe=Ig[R];if(oe===0)return 0;const he=a.delta,me=v+he,V=m+he,Se=_+he;oe&1&&(p(w),p(L),f(w*3,0,M,v,m,_,F,k,w,L)),oe&2&&(p(L),p(C),g(L*3,3,M,me,m,_,k,$,L,C)),oe&4&&(p(y),p(C),f(y*3,6,M,v,V,_,j,$,y,C)),oe&8&&(p(w),p(y),g(w*3,9,M,v,m,_,F,j,w,y)),oe&16&&(p(E),p(I),f(E*3,12,M,v,m,Se,ce,ae,E,I)),oe&32&&(p(I),p(P),g(I*3,15,M,me,m,Se,ae,W,I,P)),oe&64&&(p(B),p(P),f(B*3,18,M,v,V,Se,Y,W,B,P)),oe&128&&(p(E),p(B),g(E*3,21,M,v,m,Se,ce,Y,E,B)),oe&256&&(p(w),p(E),x(w*3,24,M,v,m,_,F,ce,w,E)),oe&512&&(p(L),p(I),x(L*3,27,M,me,m,_,k,ae,L,I)),oe&1024&&(p(C),p(P),x(C*3,30,M,me,V,_,$,W,C,P)),oe&2048&&(p(y),p(B),x(y*3,33,M,v,V,_,j,Y,y,B)),R<<=4;let xe,De,be,Ne=0,K=0;for(;Fr[R+K]!=-1;)xe=R+K,De=xe+1,be=xe+2,b(c,l,u,3*Fr[xe],3*Fr[De],3*Fr[be]),K+=3,Ne++;return Ne}function b(v,m,_,w,M,L){const y=a.count*3;if(a.positionArray[y+0]=v[w],a.positionArray[y+1]=v[w+1],a.positionArray[y+2]=v[w+2],a.positionArray[y+3]=v[M],a.positionArray[y+4]=v[M+1],a.positionArray[y+5]=v[M+2],a.positionArray[y+6]=v[L],a.positionArray[y+7]=v[L+1],a.positionArray[y+8]=v[L+2],a.material.flatShading===!0){const E=(m[w+0]+m[M+0]+m[L+0])/3,C=(m[w+1]+m[M+1]+m[L+1])/3,I=(m[w+2]+m[M+2]+m[L+2])/3;a.normalArray[y+0]=E,a.normalArray[y+1]=C,a.normalArray[y+2]=I,a.normalArray[y+3]=E,a.normalArray[y+4]=C,a.normalArray[y+5]=I,a.normalArray[y+6]=E,a.normalArray[y+7]=C,a.normalArray[y+8]=I}else a.normalArray[y+0]=m[w+0],a.normalArray[y+1]=m[w+1],a.normalArray[y+2]=m[w+2],a.normalArray[y+3]=m[M+0],a.normalArray[y+4]=m[M+1],a.normalArray[y+5]=m[M+2],a.normalArray[y+6]=m[L+0],a.normalArray[y+7]=m[L+1],a.normalArray[y+8]=m[L+2];if(a.enableUvs){const E=a.count*2;a.uvArray[E+0]=v[w+0],a.uvArray[E+1]=v[w+2],a.uvArray[E+2]=v[M+0],a.uvArray[E+3]=v[M+2],a.uvArray[E+4]=v[L+0],a.uvArray[E+5]=v[L+2]}a.enableColors&&(a.colorArray[y+0]=_[w+0],a.colorArray[y+1]=_[w+1],a.colorArray[y+2]=_[w+2],a.colorArray[y+3]=_[M+0],a.colorArray[y+4]=_[M+1],a.colorArray[y+5]=_[M+2],a.colorArray[y+6]=_[L+0],a.colorArray[y+7]=_[L+1],a.colorArray[y+8]=_[L+2]),a.count+=3}this.addBall=function(v,m,_,w,M,L){const y=Math.sign(w);w=Math.abs(w);const E=L!=null;let C=new je(v,m,_);if(E)try{C=L instanceof je?L:Array.isArray(L)?new je(Math.min(Math.abs(L[0]),1),Math.min(Math.abs(L[1]),1),Math.min(Math.abs(L[2]),1)):new je(L)}catch{C=new je(v,m,_)}const I=this.size*Math.sqrt(w/M),B=_*this.size,P=m*this.size,R=v*this.size;let F=Math.floor(B-I);F<1&&(F=1);let k=Math.floor(B+I);k>this.size-1&&(k=this.size-1);let j=Math.floor(P-I);j<1&&(j=1);let $=Math.floor(P+I);$>this.size-1&&($=this.size-1);let ce=Math.floor(R-I);ce<1&&(ce=1);let ae=Math.floor(R+I);ae>this.size-1&&(ae=this.size-1);let Y,W,oe,he,me,V,Se,xe,De,be,Ne;for(oe=F;oe<k;oe++)for(me=this.size2*oe,xe=oe/this.size-_,De=xe*xe,W=j;W<$;W++)for(he=me+this.size*W,Se=W/this.size-m,be=Se*Se,Y=ce;Y<ae;Y++)if(V=Y/this.size-v,Ne=w/(1e-6+V*V+be+De)-M,Ne>0){this.field[he+Y]+=Ne*y;const K=Math.sqrt((Y-R)*(Y-R)+(W-P)*(W-P)+(oe-B)*(oe-B))/I,J=1-K*K*K*(K*(K*6-15)+10);this.palette[(he+Y)*3+0]+=C.r*J,this.palette[(he+Y)*3+1]+=C.g*J,this.palette[(he+Y)*3+2]+=C.b*J}},this.addPlaneX=function(v,m){const _=this.size,w=this.yd,M=this.zd,L=this.field;let y,E,C,I,B,P,R,F=_*Math.sqrt(v/m);for(F>_&&(F=_),y=0;y<F;y++)if(P=y/_,I=P*P,B=v/(1e-4+I)-m,B>0)for(E=0;E<_;E++)for(R=y+E*w,C=0;C<_;C++)L[M*C+R]+=B},this.addPlaneY=function(v,m){const _=this.size,w=this.yd,M=this.zd,L=this.field;let y,E,C,I,B,P,R,F,k=_*Math.sqrt(v/m);for(k>_&&(k=_),E=0;E<k;E++)if(P=E/_,I=P*P,B=v/(1e-4+I)-m,B>0)for(R=E*w,y=0;y<_;y++)for(F=R+y,C=0;C<_;C++)L[M*C+F]+=B},this.addPlaneZ=function(v,m){const _=this.size,w=this.yd,M=this.zd,L=this.field;let y,E,C,I,B,P,R,F,k=_*Math.sqrt(v/m);for(k>_&&(k=_),C=0;C<k;C++)if(P=C/_,I=P*P,B=v/(1e-4+I)-m,B>0)for(R=M*C,E=0;E<_;E++)for(F=R+E*w,y=0;y<_;y++)L[F+y]+=B},this.setCell=function(v,m,_,w){const M=this.size2*_+this.size*m+v;this.field[M]=w},this.getCell=function(v,m,_){const w=this.size2*_+this.size*m+v;return this.field[w]},this.blur=function(v=1){const m=this.field,_=m.slice(),w=this.size,M=this.size2;for(let L=0;L<w;L++)for(let y=0;y<w;y++)for(let E=0;E<w;E++){const C=M*E+w*y+L;let I=_[C],B=1;for(let P=-1;P<=1;P+=2){const R=P+L;if(!(R<0||R>=w))for(let F=-1;F<=1;F+=2){const k=F+y;if(!(k<0||k>=w))for(let j=-1;j<=1;j+=2){const $=j+E;if($<0||$>=w)continue;const ce=M*$+w*k+R,ae=_[ce];B++,I+=v*(ae-I)/B}}}m[C]=I}},this.reset=function(){for(let v=0;v<this.size3;v++)this.normal_cache[v*3]=0,this.field[v]=0,this.palette[v*3]=this.palette[v*3+1]=this.palette[v*3+2]=0},this.update=function(){this.count=0;const v=this.size-2;for(let m=1;m<v;m++){const _=this.size2*m,w=(m-this.halfsize)/this.halfsize;for(let M=1;M<v;M++){const L=_+this.size*M,y=(M-this.halfsize)/this.halfsize;for(let E=1;E<v;E++){const C=(E-this.halfsize)/this.halfsize,I=L+E;h(C,y,w,I,this.isolation)}}}this.geometry.setDrawRange(0,this.count),o.getAttribute("position").needsUpdate=!0,o.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(o.getAttribute("uv").needsUpdate=!0),this.enableColors&&(o.getAttribute("color").needsUpdate=!0),this.count/3>r&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(e)}}const Ig=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),Fr=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);let Aa=document.getElementById("space-system-button"),Ca=document.getElementById("solar-system-button"),La=document.getElementById("earth-system-button");document.getElementById("topography-system-button");window.onload=function(){ss()};let Tl=()=>{};function Pa(){Tl();const s=new AbortController,e=new Set,t=[];let n=!0;return Tl=()=>{n=!1,s.abort(),e.forEach(i=>window.cancelAnimationFrame(i)),t.forEach(i=>i())},{frame(i){if(!n)return;const r=window.requestAnimationFrame(o=>{e.delete(r),n&&i(o)});return e.add(r),r},listen(i,r,o={}){window.addEventListener(i,r,{...o,signal:s.signal})},own(i){t.push(i)}}}function Ra(){for(const N of["earth","solar","space"])document.getElementById(N+"-system-button").setAttribute("aria-pressed",String(N==="space"));const s=Pa(),e=N=>s.frame(N),t=66743e-15,n=198847e25,i=1496e8,r=3154e4,o=200/i;document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(N=>{N.style.display="block"}),document.getElementById("cut-earth-button").style.display="none",document.getElementById("exit-clipping-button").style.display="none";let a=null;s.listen("click",()=>{const N=document.getElementById("bg-music");N&&N.play()},{once:!0});const c=document.querySelector(".webgl"),l=new tr({canvas:c,antialias:!0});l.setSize(window.innerWidth,window.innerHeight),l.setClearColor(16),l.setPixelRatio(window.devicePixelRatio);const u=new Zr,d=new Pt(70,window.innerWidth/window.innerHeight,.1,5e3);d.position.set(0,400,800);const f=new rs(d,l.domElement);s.own(()=>{f.dispose(),l.dispose()}),f.enableDamping=!0,f.autoRotate=!0,f.autoRotateSpeed=.03;const x=new ft().load("Texture_planets/Milkyway.jpg",()=>{l.setClearColor(0,1)});x.mapping=Vr,x.colorSpace=kt,u.background=x,s.listen("resize",()=>{l.setSize(window.innerWidth,window.innerHeight),d.aspect=window.innerWidth/window.innerHeight,d.updateProjectionMatrix()});let p=n;const h=new ft().load("Texture_planets/Sun-texture.jpg"),b=new ct(60,64,64),v=new Ki({map:h,emissive:16763955,emissiveMap:h,emissiveIntensity:1.5,metalness:.2,roughness:.5}),m=new Ye(b,v);u.add(m);const _=new Wi(16768392,10,0,2);_.position.set(0,0,0),u.add(_);const w=new ct(90,64,64),M=new Vt({color:16755251,transparent:!0,opacity:.15,blending:ln,side:Et,depthWrite:!1}),L=new Ye(w,M),y=new ns(3355494,.6);u.add(y);function E(){const N=Date.now()*.001;m.rotation.y-=.002,L.rotation.y-=.001,L.material.opacity=.12+.03*Math.sin(N*2),e(E)}E();const C=document.createElement("div");C.id="composition-chart-container",C.innerHTML=`
    <div id="chart-header">
        <select id="chart-mode">
        <option value="average">Average composition</option>
        <option value="planet">Selected planet</option>
        </select>
        <button id="toggle-chart">Hide graphs</button>
    </div>
    <div id="charts">
        <canvas id="chart-h2o"></canvas>
        <canvas id="chart-fe"></canvas>
        <canvas id="chart-sio2"></canvas>
    </div>
    `,document.body.appendChild(C);let I=0;const B=document.createElement("div");B.classList.add("simulation-time"),B.style.cssText=`
    position: absolute;
    top: 100px;         /* ⬇ move up a bit if it's too low */
    right: 360px;       /* ⬅ move left so it's not hidden behind GUI */
    color: #99aaff;
    font-family: 'Poppins', sans-serif;
    font-size: 16px;
    background: rgba(0,0,30,0.6);
    padding: 6px 12px;
    border-radius: 6px;
    border: 1px solid rgba(120,120,255,0.3);
    width: 220px;
    text-align: right;
    z-index: 101;
    opacity: 0;         /* start hidden */
    transition: opacity 0.3s ease;
    `,B.innerText="Time: 0.00 Myr",document.body.appendChild(B),setTimeout(()=>B.style.opacity=1,100);let P=t,R=2e5,F=1e9,k=0,j=1.5,$=0;const ce=3e3,ae=.02*i;let Y=4e3;const W=64;let oe={rMin:.5*i,rMax:5*i,thickness:.05*i},he=300;const me=[],V=new Vt({color:16777215,transparent:!0,opacity:.9});function Se(){const N=oe.rMin+Math.random()*(oe.rMax-oe.rMin),G=Math.random()*Math.PI*2,te=(Math.random()-.5)*(2*oe.thickness),ge=new D(N*Math.cos(G),te,N*Math.sin(G)),Ae=Math.sqrt(P*p/N),Ve=new D(-Ae*Math.sin(G),(Math.random()-.5)*.01*Ae,Ae*Math.cos(G)),Qe=1e21+Math.random()*9e21,st=Math.cbrt(3*Qe/(4*Math.PI*ce)),$e=3*i,at=N>$e?Math.random()*.3+.1:Math.random()*.05,it=N<1.5*i?Math.random()*.4+.2:Math.random()*.1,xt=Math.max(0,1-at-it),Zt=new je().setHSL(.6-.4*at,1,.55),We=new ct(Math.max(st*o*Y,.5),16,16),Ze=new Ki({color:Zt,emissive:Zt.clone().multiplyScalar(.3)}),T=new Ye(We,Ze);T.position.copy(ge.clone().multiplyScalar(o)),u.add(T);const q=new ut,se=new Float32Array(W*3),H=new Float32Array(W*3);for(let z=0;z<W;z++){T.position.toArray(se,z*3);const X=Math.pow(z/(W-1),1.8);H.fill(X,z*3,z*3+3)}q.setAttribute("position",new pt(se,3).setUsage(An)),q.setAttribute("color",new pt(H,3)),q.setDrawRange(0,0);const re=new yi({color:Zt,vertexColors:!0,transparent:!0,opacity:.55,depthWrite:!1,blending:ln}),Te=new Jr(q,re);return Te.frustumCulled=!1,u.add(Te),{pos:ge,vel:Ve,mass:Qe,radius:st,mesh:T,active:!0,trail:Te,composition:{H2O:at,Fe:it,SiO2:xt},trailIndex:0}}function xe(N){for(const G of me)G.mesh&&u.remove(G.mesh),G.trail&&u.remove(G.trail);me.length=0;for(let G=0;G<N;G++)me.push(Se())}xe(he);const De=new Xt;u.add(De);function be(N){const G=new ct(3,8,8),te=new Ye(G,V.clone());if(te.position.copy(N),te.scale.setScalar(1),De.add(te),window.TWEEN)new TWEEN.Tween(te.scale).to({x:15,y:15,z:15},400).easing(TWEEN.Easing.Quadratic.Out).onUpdate(()=>te.material.opacity*=.95).onComplete(()=>De.remove(te)).start();else{let ge=1;const Ae=()=>{ge*=.85,te.scale.multiplyScalar(1.15),te.material.opacity=ge,ge>.05?e(Ae):De.remove(te)};Ae()}}const Ne={H2O:0,Fe:0,SiO2:0};function K(){let N=0,G=0,te=0,ge=0;for(const Ae of me)Ae.active&&(N+=Ae.mass,G+=Ae.composition.H2O*Ae.mass,te+=Ae.composition.Fe*Ae.mass,ge+=Ae.composition.SiO2*Ae.mass);N!==0&&(Ne.H2O=(G/N).toFixed(3),Ne.Fe=(te/N).toFixed(3),Ne.SiO2=(ge/N).toFixed(3))}let J={name:"None",mass:0,radius:0,density:0,H2O:0,Fe:0,SiO2:0};const ye=document.getElementById("chart-mode"),Me=document.getElementById("toggle-chart"),ve=document.getElementById("charts"),ke=(N,G)=>({type:"line",data:{datasets:[{label:N,data:[],borderColor:G,fill:!1,tension:.2}]},options:{animation:!1,plugins:{legend:{labels:{color:"#fff"}}},scales:{x:{type:"linear",min:0,ticks:{color:"#ccc",callback:te=>te.toFixed(2)},title:{text:"Time (Myr)",color:"#ccc",display:!0}},y:{ticks:{color:"#ccc"},beginAtZero:!0,title:{text:"%",color:"#ccc",display:!0}}}}}),Ie=new Chart(document.getElementById("chart-h2o"),ke("H₂O (%)","#44aaff")),fe=new Chart(document.getElementById("chart-fe"),ke("Fe (%)","#ffaa44")),Oe=new Chart(document.getElementById("chart-sio2"),ke("SiO₂ (%)","#88ff88"));Me.addEventListener("click",()=>{ve.style.display==="none"?(ve.style.display="block",Me.textContent="Hide graphs"):(ve.style.display="none",Me.textContent="Show graphs")});function Be(){e(Be),window.TWEEN&&TWEEN.update(),I+=R*r;const N=I/r/1e6;B.innerText=`Time: ${N.toFixed(2)} Myr`;for(const G of me){if(!G.active)continue;const te=G.pos.clone().multiplyScalar(-1),ge=te.lengthSq()+F,Ae=Math.sqrt(ge),Ve=te.normalize().multiplyScalar(P*p/ge);G.vel.addScaledVector(Ve,R),Ae<ae&&(G.active=!1,u.remove(G.mesh),u.remove(G.trail))}for(let G=0;G<me.length;G++){const te=me[G];if(te.active)for(let ge=G+1;ge<me.length;ge++){const Ae=me[ge];if(!Ae.active)continue;const Ve=Ae.pos.clone().sub(te.pos),Qe=Ve.lengthSq()+F;if(Math.sqrt(Qe)<j*(te.radius+Ae.radius)){const it=te.mass+Ae.mass;for(const T of Object.keys(te.composition))te.composition[T]=(te.composition[T]*te.mass+Ae.composition[T]*Ae.mass)/it;if(te.vel.multiplyScalar(te.mass/it).addScaledVector(Ae.vel,Ae.mass/it),$>0){const T=new D(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar($*te.vel.length());te.vel.add(T)}te.mass=it;const xt=te.radius;te.radius=Math.cbrt(it);const Zt=te.radius/xt;te.mesh.scale.multiplyScalar(Zt);const We=te.composition.H2O,Ze=new je().setHSL(.6-.4*We,1,.55);te.mesh.material.color.copy(Ze),te.mesh.material.emissive.copy(Ze.clone().multiplyScalar(.3)),be(te.pos),Ae.active=!1,u.remove(Ae.mesh),u.remove(Ae.trail);continue}const $e=P*Ae.mass/Qe,at=Ve.normalize().multiplyScalar($e*R);te.vel.add(at),Ae.vel.addScaledVector(at,-(te.mass/Ae.mass))}}for(const G of me){if(!G.active)continue;G.vel.multiplyScalar(1-k),G.pos.addScaledVector(G.vel,R),G.mesh.position.copy(G.pos.clone().multiplyScalar(o));const te=G.trail.geometry.attributes.position.array,ge=(W-1)*3;Math.hypot(G.mesh.position.x-te[ge],G.mesh.position.y-te[ge+1],G.mesh.position.z-te[ge+2])>Math.max(G.pos.length()*o*.35,1)&&(G.trailIndex=0),te.copyWithin(0,3),G.mesh.position.toArray(te,ge),G.trailIndex=Math.min(G.trailIndex+1,W),G.trail.geometry.attributes.position.needsUpdate=!0,G.trail.geometry.setDrawRange(W-G.trailIndex,G.trailIndex)}if(K(),Math.floor(I*10)%5===0){const G=I/r/1e6,te=ye.value==="average"?Ne:J;[Ie,fe,Oe].forEach((ge,Ae)=>{const Ve=Ae===0?te.H2O*100:Ae===1?te.Fe*100:te.SiO2*100;ge.data.datasets[0].data.push({x:G,y:Ve}),ge.data.datasets[0].data.length>500&&ge.data.datasets[0].data.shift(),ge.options.scales.x.min=0,ge.options.scales.x.max=G;const Qe=ge.data.datasets[0].data.map($e=>$e.y),st=Math.max(...Qe)*1.2;ge.options.scales.y.max=Math.max(100,st),ge.update()})}f.update(),l.render(u,d)}Be(),s.listen("resize",()=>{sizes.width=window.innerWidth,sizes.height=window.innerHeight,d.updateProjectionMatrix(),d.aspect=sizes.width/sizes.height,l.setSize(sizes.width,sizes.height)});const A=N=>{if(N===0)return{m:0,e:0};const G=Math.floor(Math.log10(Math.abs(N)));return{m:N/Math.pow(10,G),e:G}},S=(N,G)=>N*Math.pow(10,G);function Z(){for(const N of me){if(!N.active)continue;const G=Math.max(1e-6,Math.sqrt(N.pos.x*N.pos.x+N.pos.z*N.pos.z)),te=Math.atan2(N.pos.z,N.pos.x),ge=Math.sqrt(Math.max(0,P*p/G));N.vel.set(-ge*Math.sin(te),0,ge*Math.cos(te)),N.vel.addScaledVector(new D(Math.random()-.5,(Math.random()-.5)*.1,Math.random()-.5).normalize(),ge*.05)}}function le(N){he=Math.round(N),xe(he),I=0,B.innerText="Time: 0.00 Myr"}const ue=new Al({width:320});ue.domElement.style.cssText=`
        position: absolute;
        top: 160px;
        right: 20px;
        z-index: 100;
        background: rgba(0,0,0,0.6);
        border-radius: 8px;
    `;const pe=ue.addFolder("Physics");pe.add({sunMass:p},"sunMass",1e28,1e32,1e28).name("Sun mass (kg)").onChange(N=>{p=N});const O=A(P),ie={mantissa:O.m,exponent:O.e},ee=pe.addFolder("G (scientific)");ee.add(ie,"mantissa",.1,9.99,.01).name("mantissa").onChange(()=>{P=S(ie.mantissa,ie.exponent)}),ee.add(ie,"exponent",-11,-1,1).name("exponent (10^e)").onChange(()=>{P=S(ie.mantissa,ie.exponent)}),pe.add({dt:R},"dt",1,1e6,100).name("Time step (yr)").onChange(N=>{R=N}),pe.add({softening:F},"softening",0,1e10,1e8).name("Softening (m)").onChange(N=>{F=N});const Ee={sunSwallowAU:ae/i};pe.add(Ee,"sunSwallowAU",.001,.2,.001).name("Sun swallow R (AU)").onChange(N=>{ae=N*i}),pe.add({drag:k},"drag",0,.01,1e-4).name("Gas drag").onChange(N=>{k=N}),pe.add({mergeFactor:j},"mergeFactor",.8,3,.05).name("Merge factor").onChange(N=>{j=N}),pe.add({collisionNoise:$},"collisionNoise",0,.5,.01).name("Collision noise").onChange(N=>{$=N});const Re=ue.addFolder("Disk / Particles");Re.add({N:he},"N",50,5e3,50).name("# Planetesimals").onFinishChange(N=>le(N)),Re.add(oe,"rMin",.1,10,.1).name("Inner radius (AU)").onChange(N=>{oe.rMin=N*i}),Re.add(oe,"rMax",.5,30,.1).name("Outer radius (AU)").onChange(N=>{oe.rMax=N*i}),Re.add(oe,"thickness",0,1,.01).name("Half-thickness (AU)").onChange(N=>{oe.thickness=N*i}),ue.addFolder("Visual Settings").add({visualSizeFactor:Y},"visualSizeFactor",1,1e4,10).name("Planet size ×").onChange(N=>{Y=N;for(const G of me)if(G.mesh&&G.active){const te=Math.max(G.radius*o*Y,.5)/(G.mesh.geometry.parameters.radius||1);G.mesh.scale.setScalar(te)}});const ze=ue.addFolder("Actions");ze.add({reseed:()=>le(he)},"reseed").name("Reseed disk"),ze.add({reinit:()=>Z()},"reinit").name("Re-init velocities");const Pe=ue.addFolder("Average Composition");Pe.add(Ne,"H2O").name("Water").listen(),Pe.add(Ne,"Fe").name("Iron").listen(),Pe.add(Ne,"SiO2").name("Silicates").listen();const Ue=ue.addFolder("Selected Planet");Ue.add(J,"name").name("Name").listen(),Ue.add(J,"mass").name("Mass (kg)").listen(),Ue.add(J,"radius").name("Radius (m)").listen(),Ue.add(J,"density").name("Density (kg/m³)").listen(),Ue.add(J,"H2O").name("H₂O (%)").listen(),Ue.add(J,"Fe").name("Fe (%)").listen(),Ue.add(J,"SiO2").name("SiO₂ (%)").listen();const Xe=new is,nt=new we;s.listen("click",N=>{if(N.target!==l.domElement)return;nt.x=N.clientX/window.innerWidth*2-1,nt.y=-(N.clientY/window.innerHeight)*2+1,Xe.setFromCamera(nt,d);const G=Xe.ray;let te=null,ge=1/0;const Ae=80;for(const Ve of me){if(!Ve.active)continue;const st=new D().subVectors(Ve.pos,G.origin).dot(G.direction);if(st<0)continue;G.origin.clone().addScaledVector(G.direction,st).distanceTo(Ve.pos)<Ve.radius+Ae&&st<ge&&(te=Ve,ge=st)}if(te){const Ve=te,Qe=4/3*Math.PI*Math.pow(Ve.radius,3),st=Ve.mass/Qe,$e=Ve.composition;J.name=`Planet ${me.indexOf(Ve)}`,J.mass=Ve.mass.toExponential(2)+" kg",J.radius=(Ve.radius/1e3).toFixed(1)+" km",J.density=st.toFixed(0)+" kg/m³",J.H2O=($e.H2O*100).toFixed(1),J.Fe=($e.Fe*100).toFixed(1),J.SiO2=($e.SiO2*100).toFixed(1),a&&u.remove(a);const at=new ct(Ve.radius*1.4,32,32),it=new Vt({color:16777215,transparent:!0,opacity:.25,blending:ln,depthWrite:!1});a=new Ye(at,it),a.position.copy(Ve.pos),u.add(a)}else a&&u.remove(a),a=null,J.name="None",J.mass=0,J.radius=0,J.density=0,J.H2O=0,J.Fe=0,J.SiO2=0});function U(){var N;document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(G=>G.remove()),ue&&((N=ue.destroy)==null||N.call(ue)),u.traverse(G=>{G.geometry&&G.geometry.dispose(),G.material&&G.material.dispose()}),l.dispose()}Aa.onclick=()=>{U(),Ra()},Ca.onclick=()=>{U(),Da()},La.onclick=()=>{U(),ss()}}function Da(){for(const fe of["earth","solar","space"])document.getElementById(fe+"-system-button").setAttribute("aria-pressed",String(fe==="solar"));const s=Pa(),e=fe=>s.frame(fe);s.listen("click",()=>{document.getElementById("bg-music").play()}),Aa.onclick=function(){t(),Ra()},Ca.onclick=function(){t(),Da()},La.onclick=function(){t(),ss()};function t(){for(let fe=r.children.length-1;fe>=0;fe--){let Oe=r.children[fe];Oe instanceof Ye&&(Oe.geometry.dispose(),Oe.material.dispose(),r.remove(Oe))}}let n=document.getElementById("cut-earth-button");n.style.display="none";let i=document.getElementById("exit-clipping-button");i.style.display="none";var r=new Zr,o=new Pt(75,window.innerWidth/window.innerHeight,.005,1e3);const a=document.querySelector(".webgl");var c=new tr({canvas:a});c.setPixelRatio(2);const l={width:innerWidth,height:innerHeight};var u=new rs(o,c.domElement);s.own(()=>{u.dispose(),c.dispose()}),u.enableZoom=!0,u.enableRotate=!0,u.minDistance=0,u.maxDistance=50,u.rotateSpeed=.5,u.zoomSpeed=.5,u.enableDamping=!0,u.autoRotate=!0,u.autoRotateSpeed=.1;var v=[],d=new Xt,f=[],g=new Ea,x=new ft().load("Texture_planets/Milkyway.jpg"),p=new ct(100,64,64),h=new Vt({map:x});h.side=Et,h.renderOrder=-1;var b=new Ye(p,h);r.add(b),r.add(d);var v=[],m=[{name:"Sun",radius:3,distance:0,color:16763955,info:"Hot sun.",rotationSpeed:.01,orbitSpeed:0},{name:"Mercury",radius:.05,distance:5.8,color:12171705,info:"Mercury is the closest planet to the sun and is known for its extreme temperatures.",rotationSpeed:.02,orbitSpeed:.03},{name:"Venus",radius:.1,distance:6.2,color:16750899,info:"Venus is the second planet from the sun and is known for its thick atmosphere.",rotationSpeed:.03,orbitSpeed:.02},{name:"Earth",radius:.1,distance:6.5,color:3381759,info:"Earth is the third planet from the sun and is the only known planet to support life.",rotationSpeed:.04,orbitSpeed:.01},{name:"Mars",radius:.1,distance:9.5,color:16729344,info:"Mars is the fourth planet from the sun and is known as the Red Planet due to its reddish appearance.",rotationSpeed:.05,orbitSpeed:.009},{name:"Jupiter",radius:.25,distance:10.7,color:16113232,info:"Jupiter is the fifth planet from the sun and is the largest planet in our solar system.",rotationSpeed:.06,orbitSpeed:.008},{name:"Saturn",radius:.2,distance:16,color:15657130,info:"Saturn is the sixth planet from the sun and is known for its large ring system.",rotationSpeed:.07,orbitSpeed:.007},{name:"Uranus",radius:.15,distance:25.7,color:6724095,info:"Uranus is the seventh planet from the sun and is known for its unique tilt on its axis.",rotationSpeed:.08,orbitSpeed:.006},{name:"Neptune",radius:.15,distance:36.6,color:3394815,info:"Neptune is the eighth planet from the sun and is known for its blue color.",rotationSpeed:.08,orbitSpeed:.005}],_=new ft().load("Texture_planets/Sun-texture.jpg"),w=new ct(m[0].radius,64,64),M=new Vt({map:_}),L=new Ye(w,M);d.add(L),f.push(L);for(var y=1;y<m.length;y++){const fe=m[y].name==="Earth";var E=new ct(m[y].radius,fe?180:64,fe?90:64),C=new ft().load(fe?"Texture_planets/Earth2-texture.jpg":"Texture_planets/"+m[y].name+"-texture.jpg"),I;if(fe){C.colorSpace=kt,C.anisotropy=Math.min(8,c.capabilities.getMaxAnisotropy());const Oe=new ft().load("Texture_planets/Earth-bump-map.jpg");I=new Bn({map:C,displacementMap:Oe,displacementScale:.006,bumpMap:Oe,bumpScale:.0015,shininess:8});const Be=E,A=I,S=C;s.own(()=>{Be.dispose(),A.dispose(),S.dispose(),Oe.dispose()})}else I=new Vt({map:C});var B=new Ye(E,I);B.position.x=m[y].distance,d.add(B),f.push(B)}var P=new Wi(16777215,1,100);P.position.set(0,0,0),r.add(P),P.intensity=2,P.color.setHex(16777215);var R=new ns(16777215,.5);r.add(R),o.position.set(10,5,10),o.lookAt(0,0,0);const F=[],k=768,j=96;for(let fe=1;fe<m.length;fe++){const Oe=m[fe],Be=Array.from({length:k},(ie,ee)=>{const Ee=ee/k*Math.PI*2;return new D(Oe.distance*Math.cos(Ee),0,Oe.distance*Math.sin(Ee))}),A=new Us(new ut().setFromPoints(Be),new yi({color:10334148,transparent:!0,opacity:.24,depthWrite:!1}));d.add(A),v.push(A);const S=new Float32Array((j+1)*3),Z=new Float32Array(S.length),le=new je(Oe.color),ue=Math.min(.45,Oe.orbitSpeed*10*2.5);for(let ie=0;ie<=j;ie++){const ee=ie/j,Ee=-(1-ee)*ue,Re=Math.pow(ee,1.6);S[ie*3]=Oe.distance*Math.cos(Ee),S[ie*3+2]=Oe.distance*Math.sin(Ee),Z[ie*3]=le.r*Re,Z[ie*3+1]=le.g*Re,Z[ie*3+2]=le.b*Re}const pe=new ut;pe.setAttribute("position",new pt(S,3)),pe.setAttribute("color",new pt(Z,3));const O=new Jr(pe,new yi({vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1,blending:ln}));O.userData.planetIndex=fe,d.add(O),F.push(O)}s.own(()=>{for(const fe of[...v,...F])fe.geometry.dispose(),fe.material.dispose()}),s.listen("resize",()=>{l.width=window.innerWidth,l.height=window.innerHeight,o.updateProjectionMatrix(),o.aspect=l.width/l.height,c.setSize(l.width,l.height)});const $=f[3],ce=.027,ae=.28,Y=new ft().load("Texture_planets/Moon-texture.jpg");Y.colorSpace=kt,Y.anisotropy=Math.min(8,c.capabilities.getMaxAnisotropy());const W=new Ye(new ct(ce,48,32),new Ki({map:Y,roughness:1,metalness:0}));W.position.copy($.position).add(new D(ae,0,0)),d.add(W);const oe=new Us(new ut().setFromPoints(Array.from({length:96},(fe,Oe)=>new D(ae*Math.cos(Oe/96*Math.PI*2),0,ae*Math.sin(Oe/96*Math.PI*2)))),new yi({color:10333892,transparent:!0,opacity:.6}));d.add(oe),s.own(()=>{W.geometry.dispose(),W.material.dispose(),Y.dispose(),oe.geometry.dispose(),oe.material.dispose()});const he=f[m.findIndex(fe=>fe.name==="Jupiter")],me=.041,V=.65,Se=new ft().load("Texture_planets/Ganymede-texture.jpg");Se.colorSpace=kt,Se.anisotropy=Math.min(8,c.capabilities.getMaxAnisotropy());const xe=new Ye(new ct(me,48,32),new Ki({map:Se,roughness:1,metalness:0}));xe.position.copy(he.position).add(new D(V,0,0)),d.add(xe);const De=new Us(new ut().setFromPoints(Array.from({length:96},(fe,Oe)=>new D(V*Math.cos(Oe/96*Math.PI*2),0,V*Math.sin(Oe/96*Math.PI*2)))),new yi({color:12174810,transparent:!0,opacity:.6}));De.position.copy(he.position),d.add(De),s.own(()=>{xe.geometry.dispose(),xe.material.dispose(),Se.dispose(),De.geometry.dispose(),De.material.dispose()});const be=[...f,W,xe],Ne=[...m,{name:"Moon",radius:ce,info:"Earth’s natural satellite. Watch it orbit Earth as both travel around the Sun. The lunar orbit and speed are exaggerated for visibility. Surface imagery: NASA’s Scientific Visualization Studio / LROC (CGI Moon Kit)."},{name:"Ganymede",radius:me,info:"Ganymede is Jupiter’s largest moon and the largest moon in the Solar System. Explore its contrasting dark cratered terrain and bright grooved terrain. It travels around Jupiter as Jupiter orbits the Sun. Sizes, distances and speeds are exaggerated for visibility. Surface mosaic: NASA / JPL / USGS, Voyager and Galileo spacecraft."}],K=Cg({Vector3:D,planets:Ne,bodies:be,camera:o,controls:u,lifetime:s}),J=new is,ye=new we,Me=new D;let ve=null;s.listen("pointerdown",fe=>{fe.target!==a||fe.button!==0||(ve={x:fe.clientX,y:fe.clientY,id:fe.pointerId,dragged:!1})}),s.listen("pointermove",fe=>{ve&&fe.pointerId===ve.id&&Math.hypot(fe.clientX-ve.x,fe.clientY-ve.y)>6&&(ve.dragged=!0)}),s.listen("pointercancel",()=>{ve=null}),s.listen("pointerup",fe=>{const Oe=ve;if(ve=null,!Oe||Oe.id!==fe.pointerId||Oe.dragged||fe.target!==a)return;const Be=a.getBoundingClientRect();ye.set((fe.clientX-Be.left)/Be.width*2-1,-(fe.clientY-Be.top)/Be.height*2+1),J.setFromCamera(ye,o);const A=J.intersectObjects(be,!1)[0];for(const Z of K.researchSites){if(!Z.marker.visible||!Z.marker.parent.visible)continue;const le=J.intersectObject(Z.marker,!1)[0];if(le&&(!A||le.distance<A.distance)){Z.openSite();return}}let S=A?be.indexOf(A.object):-1;if(S<0){let Z=10;be.forEach((le,ue)=>{if(Me.copy(le.position).project(o),Me.z<-1||Me.z>1)return;const pe=Math.hypot((Me.x+1)*Be.width/2+Be.left-fe.clientX,(1-Me.y)*Be.height/2+Be.top-fe.clientY);pe<Z&&(Z=pe,S=ue)})}S>=0&&K.selectBody(S)});let ke=0;function Ie(){e(Ie);const fe=Math.min(g.getDelta(),.1);K.paused||(ke+=fe);for(var Oe=0;Oe<f.length;Oe++){var Be=f[Oe],A=m[Oe];K.paused||(Be.rotation.y+=A.rotationSpeed*fe),Be.position.x=A.distance*Math.cos(A.orbitSpeed*ke*10),Be.position.z=A.distance*Math.sin(A.orbitSpeed*ke*10)}const S=ke*1.2;W.position.copy($.position).add(new D(ae*Math.cos(S),0,ae*Math.sin(S))),W.rotation.y=-S,oe.position.copy($.position),oe.visible=K.showOrbits;const Z=ke*.75;xe.position.copy(he.position).add(new D(V*Math.cos(Z),0,V*Math.sin(Z))),xe.rotation.y=-Z,De.position.copy(he.position),De.visible=K.showOrbits,v.forEach(le=>{le.visible=K.showOrbits}),F.forEach(le=>{le.visible=K.showOrbits,le.rotation.y=-(m[le.userData.planetIndex].orbitSpeed*ke*10)%(Math.PI*2)}),K.update(fe),u.update(),c.setSize(l.width,l.height),c.render(r,o)}Ie()}function ss(){for(const V of["earth","solar","space"])document.getElementById(V+"-system-button").setAttribute("aria-pressed",String(V==="earth"));const s=Pa(),e=V=>s.frame(V);s.listen("click",()=>{document.getElementById("bg-music").play()}),Aa.onclick=function(){t(),Ra()},Ca.onclick=function(){t(),Da()},La.onclick=function(){t(),ss()};function t(){document.querySelectorAll(".lil-gui").forEach(V=>V.remove()),document.querySelectorAll(".tomography-status").forEach(V=>V.remove()),document.querySelectorAll("button").forEach(V=>{(V.textContent.includes("Full Earth")||V.textContent.includes("Half Earth")||V.textContent.includes("Hidden (click for Full)"))&&V.remove()}),document.querySelectorAll("canvas").forEach(V=>{V.width===256&&V.height===32&&V.remove()});for(let V=n.children.length-1;V>=0;V--){let Se=n.children[V];Se instanceof Ye&&Se!==m&&Se!==f&&(Se.geometry.dispose(),Se.material.dispose(),n.remove(Se))}}var n=new Zr,i=new Pt(75,window.innerWidth/window.innerHeight,.005,1e3);const r=document.querySelector(".webgl");var o=new tr({canvas:r});o.setPixelRatio(2);const a={width:innerWidth,height:innerHeight};var c=new rs(i,o.domElement);s.own(()=>{c.dispose(),o.dispose()}),c.enableZoom=!0,c.enableRotate=!0,c.minDistance=0,c.maxDistance=50,c.rotateSpeed=.5,c.zoomSpeed=.5,c.enableDamping=!0;var l=new ft().load("Texture_planets/Milkyway.jpg"),u=new ct(100,64,64),d=new Vt({map:l});d.side=Et,d.renderOrder=-1;var f=new Ye(u,d);n.add(f);for(var g=[{name:"Earth",radius:.11,color:3381759,info:"Earth is the third planet from the sun and is the only known planet to support life."}],x=0;x<g.length;x++){var p=new ct(g[x].radius,720,360),h=new ft().load("Texture_planets/Earth2-texture.jpg"),b=new ft().load("Texture_planets/Earth-bump-map.jpg",V=>w.alignSurface(V,.11,.015)),v=new Bn({map:h,displacementMap:b,displacementScale:.015}),m=new Ye(p,v);m.position.set(0,0,0),n.add(m)}s.own(()=>{m.geometry.dispose(),m.material.dispose(),h.dispose(),b.dispose()});const _=fg();_.layers;const w=Ta(m,.11,_.layerHost,{researchEnabled:!0,atmosphereEnabled:!1,detailHost:_.detailHost,onSelect:()=>_.showDetails()}),M=_.layerHost.querySelector("[data-etopo-hd]"),L=_.layerHost.querySelector(".etopo-status"),y=hg({planet:m,camera:i,enabled:()=>M.checked,status:_.layerHost.querySelector(".regional-relief-status")});s.own(y.dispose);const E=o.capabilities.maxTextureSize>=8192?"8k":"4k";let C,I,B=null,P=!1;function R(){const V=M.checked?C??null:null;for(const Se of[m.material,B])Se&&(Se.bumpMap=V,Se.bumpScale=.006,Se.needsUpdate=!0)}M.onchange=()=>{if(R(),!M.checked){L.textContent="";return}if(C){L.textContent=E==="8k"?"8K detail loaded.":"4K detail loaded for this device.";return}L.textContent="Loading ETOPO relief…",!I&&(I=new ft().load(`Texture_planets/Earth-ETOPO2022-${E}.jpg`,V=>{if(P){V.dispose();return}I=null,C=V,R(),M.checked&&(L.textContent=E==="8k"?"8K detail loaded.":"4K detail loaded for this device.")},void 0,()=>{P||(I==null||I.dispose(),I=null,M.checked=!1,L.textContent="Could not load ETOPO relief. Turn it on to retry.",R())}))},s.own(()=>{P=!0,C==null||C.dispose(),I==null||I.dispose()}),_.onHideDetails=()=>w.stopMedia(),s.own(()=>{w.dispose(),_.dispose()});let F=null;const k=new is;s.listen("pointerdown",V=>{F=V.target===r&&V.button===0?{x:V.clientX,y:V.clientY}:null}),s.listen("pointerup",V=>{if(!F||V.target!==r||!m.parent||_.root.hidden)return;const Se=Math.hypot(V.clientX-F.x,V.clientY-F.y);if(F=null,Se>6)return;const xe=r.getBoundingClientRect();if(w.pickVolcano(i,xe,V.clientX,V.clientY))return;k.setFromCamera(new we((V.clientX-xe.left)/xe.width*2-1,-(V.clientY-xe.top)/xe.height*2+1),i);const De=w.sites.filter(K=>K.marker.visible&&K.marker.parent.visible),be=k.intersectObjects(De.map(K=>K.marker),!1)[0],Ne=k.intersectObject(m,!1)[0];be&&(!Ne||be.distance<Ne.distance)&&De.find(K=>K.marker===be.object).openSite()});const j=new Ea;let $=document.getElementById("cut-earth-button");$.style.display="block",$.onclick=function(){m.material.visible=!1,w.setMantleView(!0),$.style.display="none",ae.style.display="block",t(),ce()};function ce(){const Se=[{name:"Earth",radius:.11,color:3381759,info:"Earth is the third planet from the Sun and the only known planet to support life."}][0].radius,xe=Se*.55,De=new ct(Se,180,90),be=new ft().load("Texture_planets/Earth2-texture.jpg"),Ne=new ft().load("Texture_planets/Earth-bump-map.jpg"),K=new Bn({map:be,displacementMap:Ne,displacementScale:.01,transparent:!0,opacity:.2,side:Tn,depthWrite:!1,blending:ln});B=K,R();const J=new Ye(De,K);n.add(J);const ye=new ct(Se,180,90,0,Math.PI,0,Math.PI),Me=new ft().load("Texture_planets/Earth2-half-texture.jpg"),ve=new ft().load("Texture_planets/Earth-half-bump-map.jpg"),ke=new Bn({map:Me,displacementMap:ve,displacementScale:.01,transparent:!0,opacity:.2,side:Tn,depthWrite:!1,blending:ln}),Ie=new Ye(ye,ke);Ie.visible=!1,n.add(Ie),J.renderOrder=0,Ie.renderOrder=1;const fe=new ct(xe,64,64),Oe=new Ki({color:5592405,roughness:.7,metalness:.4}),Be=new Ye(fe,Oe);n.add(Be);const A=new rg(14281215,2495261,.75),S=new Wi(16777215,1.8,2);S.position.set(Se*3,Se*2.2,Se*3.5);const Z=new Wi(7514111,1.3,2);Z.position.set(-Se*3,Se*.8,-Se*2.5),Be.add(A,S,Z);const le=64;let ue,pe;function O(We){ue&&n.remove(ue,pe);const Ze=new Bn({color:4159999,emissive:465741,emissiveIntensity:.45,specular:14214911,shininess:85,transparent:!0,opacity:.74,side:Tn,depthWrite:!1}),T=new Bn({color:16732223,emissive:4852485,emissiveIntensity:.4,specular:16768728,shininess:78,transparent:!0,opacity:.74,side:Tn,depthWrite:!1}),q=12e4;ue=new El(We,Ze,!1,!1,q),pe=new El(We,T,!1,!1,q),ue.scale.setScalar(Se),pe.scale.setScalar(Se),ue.renderOrder=3,pe.renderOrder=4,n.add(ue,pe)}const ie=[];for(let We=25;We<=2900;We+=25)ie.push(We);const ee="SP12RTS_5defquid/",Re=ie.map(We=>`SP12RTS..ES.${String(We).padStart(4,"0")}.eqdst.5.latlon.dat`).map(async We=>{const Ze=await fetch(`${ee}${We}`);if(!Ze.ok)throw new Error(`Could not load ${We} (${Ze.status})`);return Ze.text()}),Le=new Al({width:300});Le.domElement.style.cssText=`
    position:absolute;
    top:120px;
    right:20px;
    z-index:100;
    background:rgba(0,0,0,0.6);
    border-radius:8px;
  `;const ze=document.createElement("div");ze.className="tomography-status",ze.textContent="Loading tomography isolayers…",ze.style.cssText=`
    position:absolute;
    top:360px;
    right:20px;
    z-index:100;
    width:300px;
    box-sizing:border-box;
    padding:8px 10px;
    border-radius:6px;
    background:rgba(0,0,0,0.72);
    color:white;
    font:12px/1.4 Arial,sans-serif;
    text-align:center;
    pointer-events:none;
  `,document.body.appendChild(ze);const Pe={fastThreshold:.5,slowThreshold:.6,opacity:.72,surfaceOpacity:.2,depthMin:800,depthMax:2850};let Ue=null;function Xe(){return new Promise(We=>e(We))}function nt(We,Ze,T,q,se,H,re){const Te=(q+1)*.5*(T-1),z=(se+1)*.5*(T-1),X=(H+1)*.5*(T-1),Q=Math.floor(Te),ne=Math.floor(z),de=Math.floor(X),_e=Te-Q,Fe=z-ne,He=X-de;for(let Ke=0;Ke<=1;Ke++){const et=de+Ke;if(et<=0||et>=T-1)continue;const qe=Ke?He:1-He;for(let Ge=0;Ge<=1;Ge++){const Rt=ne+Ge;if(Rt<=0||Rt>=T-1)continue;const ot=Ge?Fe:1-Fe;for(let Dt=0;Dt<=1;Dt++){const rn=Q+Dt;if(rn<=0||rn>=T-1)continue;const Jt=(Dt?_e:1-_e)*ot*qe,ei=et*T*T+Rt*T+rn;We[ei]+=re*Jt,Ze[ei]+=Jt}}}}async function U(We){const Ze=le,T=Ze**3,q=new Float32Array(T),se=new Float32Array(T);for(let Q=0;Q<We.length;Q++){const ne=1-ie[Q]/6371,de=We[Q].trim().split(`
`);for(const _e of de){const Fe=_e.trim().split(/\s+/);if(Fe.length<3)continue;const He=Number(Fe[0])*Math.PI/180;let Ke=Number(Fe[1]);Ke>180&&(Ke-=360);const et=Ke*Math.PI/180,qe=Number(Fe[2]);if(!Number.isFinite(qe))continue;const Ge=Math.cos(He);nt(q,se,Ze,ne*Ge*Math.cos(et),ne*Math.sin(He),ne*Ge*Math.sin(et),qe)}Q%12===0&&await Xe()}let H=new Float32Array(T),re=new Uint8Array(T);for(let Q=0;Q<T;Q++)se[Q]>1e-5&&(H[Q]=q[Q]/se[Q],re[Q]=1);const Te=Ze,z=Ze*Ze;for(let Q=0;Q<3;Q++){const ne=H.slice(),de=re.slice();for(let _e=1;_e<Ze-1;_e++){const Fe=_e/(Ze-1)*2-1;for(let He=1;He<Ze-1;He++){const Ke=He/(Ze-1)*2-1;for(let et=1;et<Ze-1;et++){const qe=_e*z+He*Te+et;if(re[qe])continue;const Ge=et/(Ze-1)*2-1,Rt=Math.sqrt(Ge*Ge+Ke*Ke+Fe*Fe);if(Rt<1-2900/6371||Rt>1.01)continue;const ot=[qe-1,qe+1,qe-Te,qe+Te,qe-z,qe+z];let Dt=0,rn=0;for(const Jt of ot)re[Jt]&&(Dt+=H[Jt],rn++);rn>=2&&(ne[qe]=Dt/rn,de[qe]=1)}}}H=ne,re=de,await Xe()}const X=new Float32Array(T);for(let Q=0;Q<Ze;Q++){const ne=Q/(Ze-1)*2-1;for(let de=0;de<Ze;de++){const _e=de/(Ze-1)*2-1;for(let Fe=0;Fe<Ze;Fe++){const He=Fe/(Ze-1)*2-1;X[Q*z+de*Te+Fe]=(1-Math.sqrt(He*He+_e*_e+ne*ne))*6371}}}return{field:H,populated:re,depthByCell:X}}function N(){if(!Ue)return;const{field:We,populated:Ze,depthByCell:T}=Ue,q=new Float32Array(We.length),se=new Float32Array(We.length);for(let Te=0;Te<We.length;Te++){const z=T[Te];!Ze[Te]||z<Pe.depthMin||z>Pe.depthMax||(We[Te]>0&&(q[Te]=We[Te]),We[Te]<0&&(se[Te]=-We[Te]))}ue.field=q,pe.field=se,ue.isolation=Pe.fastThreshold,pe.isolation=Pe.slowThreshold,ue.material.opacity=Pe.opacity,pe.material.opacity=Pe.opacity,ue.normal_cache.fill(0),pe.normal_cache.fill(0),ue.update(),pe.update(),ue.visible=ue.count>0,pe.visible=pe.count>0;const H=Math.round(ue.count/3),re=Math.round(pe.count/3);ze.textContent=`Isolayers ready: ${H.toLocaleString()} fast (blue), ${re.toLocaleString()} slow (red)`,console.log(`✅ Mantle anomalies rendered: ${H} fast and ${re} slow triangles`)}O(le),Promise.all(Re).then(U).then(We=>{Ue=We,N()}).catch(We=>{ze.textContent=`Tomography loading failed: ${We.message}`,ze.style.color="#ff8b80",console.error("Tomography loading failed:",We)}),Le.add(Pe,"fastThreshold",.2,2.5,.1).name("Fast dlnVs (+%)").onFinishChange(N),Le.add(Pe,"slowThreshold",.2,2.5,.1).name("Slow dlnVs (-%)").onFinishChange(N),Le.add(Pe,"opacity",.1,1,.05).name("Isolayer opacity").onChange(N),Le.add(Pe,"surfaceOpacity",0,1,.05).name("Surface opacity").onChange(We=>{ge===0&&(J.material.opacity=We),ge===1&&(Ie.material.opacity=We)}),Le.add(Pe,"depthMin",0,2800,100).name("Min Depth (km)").onFinishChange(N),Le.add(Pe,"depthMax",100,2900,100).name("Max Depth (km)").onFinishChange(N);function G(We,Ze,T){const q=We.material.opacity,se=300,H=performance.now();function re(Te){const z=Math.min((Te-H)/se,1);We.material.opacity=q+(Ze-q)*z,z<1?e(re):T&&T()}e(re),We.visible=!0}const te=document.createElement("button");te.textContent="🌍 Full Earth (click for Half)",te.style.cssText=`
    position: absolute;
    top: 420px;
    right: 20px;
    z-index: 101;
    padding: 8px 12px;
    background: rgba(0,0,0,0.7);
    color: white;
    border: 1px solid white;
    border-radius: 6px;
    font-family: 'Poppins', sans-serif;
    font-size: 14px;
    cursor: pointer;
    transition: background 0.3s;
  `,te.onmouseenter=()=>te.style.background="rgba(255,255,255,0.2)",te.onmouseleave=()=>te.style.background="rgba(0,0,0,0.7)",document.body.appendChild(te);let ge=0,Ae=!1;te.addEventListener("click",()=>{Ae||(Ae=!0,ge=(ge+1)%3,ge===0?(G(J,Pe.surfaceOpacity,()=>Ae=!1),G(Ie,0,()=>Ae=!1),te.textContent="🌍 Full Earth (click for Half)"):ge===1?(G(J,0,()=>Ae=!1),G(Ie,Pe.surfaceOpacity,()=>Ae=!1),te.textContent="🌓 Half Earth (click to Hide)"):(G(J,0,()=>Ae=!1),G(Ie,0,()=>Ae=!1),te.textContent="❌ Hidden (click for Full)"))});const Ve=document.createElement("canvas");Ve.width=256,Ve.height=32;const Qe=Ve.getContext("2d"),st=Qe.createLinearGradient(0,0,256,0);st.addColorStop(0,"red"),st.addColorStop(1,"blue"),Qe.fillStyle=st,Qe.fillRect(0,0,256,32);const $e=new Kr(Ve),at=new jr(.05,.05*.12),it=new Vt({map:$e,side:Et,transparent:!0}),xt=new Ye(at,it);xt.rotation.y=-Math.PI/2,xt.rotation.x=-Math.PI,xt.position.set(.1,-.1,0),n.add(xt),new Lg().load("https://threejs.org/examples/fonts/helvetiker_regular.typeface.json",function(We){var Ze="Warm",T="Cold",q=new Ml(Ze,{font:We,size:.003,height:.0015}),se=new Ml(T,{font:We,size:.003,height:.0015}),H=new Vt({color:16777215,side:Tn}),re=new Ye(q,H),Te=new Ye(se,H);re.position.set(.1,-.1,.04),re.rotation.y=Math.PI/2,Te.position.set(.1,-.1,-.03),Te.rotation.y=re.rotation.y,n.add(re),n.add(Te)})}let ae=document.getElementById("exit-clipping-button");ae.style.display="none",ae.onclick=function(){t(),Y()};function Y(){B=null,m.material.visible=!0,w.setMantleView(!1),$.style.display="block",ae.style.display="none",n.add(f),i.lookAt(m.position)}var W=new Wi(16777215,1,100);W.position.set(0,3,3),n.add(W),W.intensity=.5,W.color.setHex(16777215);var oe=new ns(16777215,.8);n.add(oe),i.position.z=5,i.position.set(.25,0,0),i.lookAt(m.position),s.listen("resize",()=>{a.width=window.innerWidth,a.height=window.innerHeight,i.updateProjectionMatrix(),i.aspect=a.width/a.height,o.setSize(a.width,a.height)});const he=()=>{o.render(n,i),e(he)};he();function me(){e(me),w.update(Math.min(j.getDelta(),.1)),c.update(),y.update(),o.setSize(a.width,a.height),o.render(n,i)}me()}document.querySelector(".menu-toggle").addEventListener("click",zg);document.querySelectorAll(".content a:not(.standalone-link)").forEach(s=>{s.addEventListener("click",function(){var e=this.textContent.trim();Fg(e)})});function zg(){var s=document.getElementById("sidebar");s.classList.toggle("open"),s.classList.contains("open")?(document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(e=>{e.style.display="none"}),document.querySelectorAll(".lil-gui, button").forEach(e=>{e.style.zIndex="1"})):(document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(e=>{e.style.display="block",e.style.opacity="1"}),document.querySelectorAll(".lil-gui, button").forEach(e=>{e.style.zIndex="101"}))}function Fg(s){document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(n=>{n.style.display="none"});var e=document.getElementById("sidebar"),t=document.getElementById("sidebarContent");document.querySelectorAll(".lil-gui, button").forEach(n=>{n.style.zIndex="1"}),s==="About me"?fetch("files/about_me.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="Research"?fetch("files/research.html").then(n=>n.text()).then(n=>{t.innerHTML=n,Ng()}):s==="Publications"?fetch("files/publications.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="View my CV"?fetch("files/curriculum.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="Outreach"?fetch("files/outreach.html").then(n=>{if(!n.ok)throw new Error("Outreach unavailable");return n.text()}).then(n=>{t.innerHTML=n}).catch(()=>{t.textContent="Unable to load Outreach. Please try again."}):s==="Social Networks"||s==="Connect"?fetch("files/social_networks.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="Model Gallery"?fetch("files/model_gallery.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="News"&&fetch("files/news.html").then(n=>n.text()).then(n=>{t.innerHTML=n,Og()}),e.classList.add("open")}function Og(){document.querySelectorAll(".news-frame").forEach(s=>{const e=s.querySelector(".news-summary p");if(e&&e.scrollHeight>e.clientHeight+5){const t=document.createElement("button");t.className="expand-btn",t.textContent="Show more",t.onclick=()=>{const n=s.classList.toggle("expanded");t.textContent=n?"Show less":"Show more"},s.appendChild(t)}}),document.querySelectorAll(".news-image").forEach(s=>{s.style.cursor="pointer",s.addEventListener("click",()=>kg(s.src,s.alt))})}function Ng(){document.querySelectorAll(".toggle-btn").forEach(s=>{s.addEventListener("click",()=>{const e=s.closest(".research-card");e&&(e.classList.toggle("expanded"),s.textContent=e.classList.contains("expanded")?"Show less":"Show more")})})}function kg(s,e){const t=document.createElement("div");t.className="lightbox-overlay";const n=document.createElement("img");n.src=s,n.alt=e,n.className="lightbox-image";const i=document.createElement("span");i.className="lightbox-close",i.innerHTML="&times;",i.onclick=()=>document.body.removeChild(t),t.appendChild(n),t.appendChild(i),document.body.appendChild(t),t.addEventListener("click",r=>{r.target===t&&document.body.removeChild(t)})}const Ys=document.getElementById("bg-music"),Or=document.getElementById("volume-slider");Ys&&Or&&(Ys.volume=Or.value,Or.addEventListener("input",()=>{Ys.volume=Or.value}));
