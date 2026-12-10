import"./modulepreload-polyfill-3cfb730f.js";import"./record-filters-86f6a2e7.js";import"./outreach-filters-d52f3eda.js";import Tl from"https://cdn.jsdelivr.net/npm/lil-gui@0.19/+esm";/**
 * @license
 * Copyright 2010-2022 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const da="148",ei={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ti={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},uc=0,za=1,dc=2,Al=1,hc=2,Ni=3,qn=0,Tt=1,An=2,nr=3,Cn=0,bi=1,cn=2,Fa=3,Oa=4,fc=5,gi=100,pc=101,mc=102,Na=103,ka=104,gc=200,xc=201,vc=202,yc=203,Cl=204,Ll=205,_c=206,bc=207,wc=208,Sc=209,Mc=210,Ec=0,Tc=1,Ac=2,Zs=3,Cc=4,Lc=5,Pc=6,Rc=7,ha=0,Dc=1,Ic=2,_n=0,zc=1,Fc=2,Oc=3,Nc=4,kc=5,Pl=300,Mi=301,Ei=302,Vr=303,Js=304,$r=306,Ks=1e3,rn=1001,Qs=1002,kt=1003,Ua=1004,ls=1005,Kt=1006,Uc=1007,qi=1008,Xn=1009,Bc=1010,Gc=1011,Rl=1012,Vc=1013,Bn=1014,Gn=1015,Xi=1016,Hc=1017,Wc=1018,wi=1020,qc=1021,Xc=1022,sn=1023,$c=1024,jc=1025,Vn=1026,Ti=1027,Yc=1028,Zc=1029,Jc=1030,Kc=1031,Qc=1033,cs=33776,us=33777,ds=33778,hs=33779,Ba=35840,Ga=35841,Va=35842,Ha=35843,eu=36196,Wa=37492,qa=37496,Xa=37808,$a=37809,ja=37810,Ya=37811,Za=37812,Ja=37813,Ka=37814,Qa=37815,eo=37816,to=37817,no=37818,io=37819,ro=37820,so=37821,ao=36492,$n=3e3,ct=3001,tu=3200,nu=3201,fa=0,iu=1,Ut="srgb",$i="srgb-linear",fs=7680,ru=519,ea=35044,xi=35048,oo="300 es",ta=1035;class Jn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lo=1234567;const Bi=Math.PI/180,Hr=180/Math.PI;function un(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[s&255]+Rt[s>>8&255]+Rt[s>>16&255]+Rt[s>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function yt(s,e,t){return Math.max(e,Math.min(t,s))}function pa(s,e){return(s%e+e)%e}function su(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function au(s,e,t){return s!==e?(t-s)/(e-s):0}function Gi(s,e,t){return(1-t)*s+t*e}function ou(s,e,t,n){return Gi(s,e,1-Math.exp(-t*n))}function lu(s,e=1){return e-Math.abs(pa(s,e*2)-e)}function cu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function uu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function du(s,e){return s+Math.floor(Math.random()*(e-s+1))}function hu(s,e){return s+Math.random()*(e-s)}function fu(s){return s*(.5-Math.random())}function pu(s){s!==void 0&&(lo=s);let e=lo+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mu(s){return s*Bi}function gu(s){return s*Hr}function na(s){return(s&s-1)===0&&s!==0}function xu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Wr(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function vu(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),m=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*d,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*d,a*c);break;case"ZXZ":s.set(l*d,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*x,l*m,a*c);break;case"YXY":s.set(l*m,a*u,l*x,a*c);break;case"ZYZ":s.set(l*x,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function yn(s,e){switch(e.constructor){case Float32Array:return s;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function at(s,e){switch(e.constructor){case Float32Array:return s;case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ki=Object.freeze({__proto__:null,DEG2RAD:Bi,RAD2DEG:Hr,generateUUID:un,clamp:yt,euclideanModulo:pa,mapLinear:su,inverseLerp:au,lerp:Gi,damp:ou,pingpong:lu,smoothstep:cu,smootherstep:uu,randInt:du,randFloat:hu,randFloatSpread:fu,seededRandom:pu,degToRad:mu,radToDeg:gu,isPowerOfTwo:na,ceilPowerOfTwo:xu,floorPowerOfTwo:Wr,setQuaternionFromProperEuler:vu,normalize:at,denormalize:yn});class be{constructor(e=0,t=0){be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(e,t,n,i,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],m=n[5],x=n[8],p=i[0],h=i[3],v=i[6],y=i[1],g=i[4],b=i[7],w=i[2],M=i[5],C=i[8];return r[0]=o*p+a*y+l*w,r[3]=o*h+a*g+l*M,r[6]=o*v+a*b+l*C,r[1]=c*p+u*y+d*w,r[4]=c*h+u*g+d*M,r[7]=c*v+u*b+d*C,r[2]=f*p+m*y+x*w,r[5]=f*h+m*g+x*M,r[8]=f*v+m*b+x*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*r,m=c*r-o*l,x=t*d+n*f+i*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/x;return e[0]=d*p,e[1]=(i*c-u*n)*p,e[2]=(a*n-i*o)*p,e[3]=f*p,e[4]=(u*t-i*l)*p,e[5]=(i*r-a*t)*p,e[6]=m*p,e[7]=(n*l-c*t)*p,e[8]=(o*t-n*r)*p,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ps.makeScale(e,t)),this}rotate(e){return this.premultiply(ps.makeRotation(-e)),this}translate(e,t){return this.premultiply(ps.makeTranslation(e,t)),this}makeTranslation(e,t){return this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ps=new Yt;function Dl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ji(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Nr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const ms={[Ut]:{[$i]:Hn},[$i]:{[Ut]:Nr}},Ft={legacyMode:!0,get workingColorSpace(){return $i},set workingColorSpace(s){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(s,e,t){if(this.legacyMode||e===t||!e||!t)return s;if(ms[e]&&ms[e][t]!==void 0){const n=ms[e][t];return s.r=n(s.r),s.g=n(s.g),s.b=n(s.b),s}throw new Error("Unsupported color space conversion.")},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)}},Il={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vt={r:0,g:0,b:0},en={h:0,s:0,l:0},ir={h:0,s:0,l:0};function gs(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function rr(s,e){return e.r=s.r,e.g=s.g,e.b=s.b,e}class Ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ft.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ft.workingColorSpace){if(e=pa(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=gs(o,r,e+1/3),this.g=gs(o,r,e),this.b=gs(o,r,e-1/3)}return Ft.toWorkingColorSpace(this,i),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,Ft.toWorkingColorSpace(this,t),n(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,Ft.toWorkingColorSpace(this,t),n(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)){const l=parseFloat(r[1])/360,c=parseFloat(r[2])/100,u=parseFloat(r[3])/100;return n(r[4]),this.setHSL(l,c,u,t)}break}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.r=parseInt(r.charAt(0)+r.charAt(0),16)/255,this.g=parseInt(r.charAt(1)+r.charAt(1),16)/255,this.b=parseInt(r.charAt(2)+r.charAt(2),16)/255,Ft.toWorkingColorSpace(this,t),this;if(o===6)return this.r=parseInt(r.charAt(0)+r.charAt(1),16)/255,this.g=parseInt(r.charAt(2)+r.charAt(3),16)/255,this.b=parseInt(r.charAt(4)+r.charAt(5),16)/255,Ft.toWorkingColorSpace(this,t),this}return e&&e.length>0?this.setColorName(e,t):this}setColorName(e,t=Ut){const n=Il[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return Ft.fromWorkingColorSpace(rr(this,vt),e),yt(vt.r*255,0,255)<<16^yt(vt.g*255,0,255)<<8^yt(vt.b*255,0,255)<<0}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.fromWorkingColorSpace(rr(this,vt),t);const n=vt.r,i=vt.g,r=vt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ft.workingColorSpace){return Ft.fromWorkingColorSpace(rr(this,vt),t),e.r=vt.r,e.g=vt.g,e.b=vt.b,e}getStyle(e=Ut){return Ft.fromWorkingColorSpace(rr(this,vt),e),e!==Ut?`color(${e} ${vt.r} ${vt.g} ${vt.b})`:`rgb(${vt.r*255|0},${vt.g*255|0},${vt.b*255|0})`}offsetHSL(e,t,n){return this.getHSL(en),en.h+=e,en.s+=t,en.l+=n,this.setHSL(en.h,en.s,en.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(en),e.getHSL(ir);const n=Gi(en.h,ir.h,t),i=Gi(en.s,ir.s,t),r=Gi(en.l,ir.l,t);return this.setHSL(n,i,r),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}Ze.NAMES=Il;let ni;class zl{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ni===void 0&&(ni=ji("canvas")),ni.width=e.width,ni.height=e.height;const n=ni.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ni}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ji("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Hn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}class Fl{constructor(e=null){this.isSource=!0,this.uuid=un(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(xs(i[o].image)):r.push(xs(i[o]))}else r=xs(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function xs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yu=0;class Bt extends Jn{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,n=rn,i=rn,r=Kt,o=qi,a=sn,l=Xn,c=Bt.DEFAULT_ANISOTROPY,u=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=un(),this.name="",this.source=new Fl(e),this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ks:e.x=e.x-Math.floor(e.x);break;case rn:e.x=e.x<0?0:1;break;case Qs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ks:e.y=e.y-Math.floor(e.y);break;case rn:e.y=e.y<0?0:1;break;case Qs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Pl;Bt.DEFAULT_ANISOTROPY=1;class it{constructor(e=0,t=0,n=0,i=1){it.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],m=l[5],x=l[9],p=l[2],h=l[6],v=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-p)<.01&&Math.abs(x-h)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+p)<.1&&Math.abs(x+h)<.1&&Math.abs(c+m+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(c+1)/2,b=(m+1)/2,w=(v+1)/2,M=(u+f)/4,C=(d+p)/4,_=(x+h)/4;return g>b&&g>w?g<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(g),i=M/n,r=C/n):b>w?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=M/i,r=_/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=C/r,i=_/r),this.set(n,i,r,t),this}let y=Math.sqrt((h-x)*(h-x)+(d-p)*(d-p)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(h-x)/y,this.y=(d-p)/y,this.z=(f-u)/y,this.w=Math.acos((c+m+v-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jn extends Jn{constructor(e=1,t=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);const i={width:e,height:t,depth:1};this.texture=new Bt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Kt,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Fl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ol extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _u extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3];const f=r[o+0],m=r[o+1],x=r[o+2],p=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=x,e[t+3]=p;return}if(d!==p||l!==f||c!==m||u!==x){let h=1-a;const v=l*f+c*m+u*x+d*p,y=v>=0?1:-1,g=1-v*v;if(g>Number.EPSILON){const w=Math.sqrt(g),M=Math.atan2(w,v*y);h=Math.sin(h*M)/w,a=Math.sin(a*M)/w}const b=a*y;if(l=l*h+f*b,c=c*h+m*b,u=u*h+x*b,d=d*h+p*b,h===1-a){const w=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=w,c*=w,u*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[o],f=r[o+1],m=r[o+2],x=r[o+3];return e[t]=a*x+u*d+l*m-c*f,e[t+1]=l*x+u*f+c*d-a*m,e[t+2]=c*x+u*m+a*f-l*d,e[t+3]=u*x-a*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(r/2),f=l(n/2),m=l(i/2),x=l(r/2);switch(o){case"XYZ":this._x=f*u*d+c*m*x,this._y=c*m*d-f*u*x,this._z=c*u*x+f*m*d,this._w=c*u*d-f*m*x;break;case"YXZ":this._x=f*u*d+c*m*x,this._y=c*m*d-f*u*x,this._z=c*u*x-f*m*d,this._w=c*u*d+f*m*x;break;case"ZXY":this._x=f*u*d-c*m*x,this._y=c*m*d+f*u*x,this._z=c*u*x+f*m*d,this._w=c*u*d-f*m*x;break;case"ZYX":this._x=f*u*d-c*m*x,this._y=c*m*d+f*u*x,this._z=c*u*x-f*m*d,this._w=c*u*d+f*m*x;break;case"YZX":this._x=f*u*d+c*m*x,this._y=c*m*d+f*u*x,this._z=c*u*x-f*m*d,this._w=c*u*d-f*m*x;break;case"XZY":this._x=f*u*d-c*m*x,this._y=c*m*d-f*u*x,this._z=c*u*x+f*m*d,this._w=c*u*d+f*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-i)*m}else if(n>a&&n>d){const m=2*Math.sqrt(1+n-a-d);this._w=(u-l)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+c)/m}else if(a>d){const m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-n-a);this._w=(o-i)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(co.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(co.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=l*t+o*i-a*n,u=l*n+a*t-r*i,d=l*i+r*n-o*t,f=-r*t-o*n-a*i;return this.x=c*l+f*-r+u*-a-d*-o,this.y=u*l+f*-o+d*-r-c*-a,this.z=d*l+f*-a+c*-o-u*-r,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vs.copy(this).projectOnVector(e),this.sub(vs)}reflect(e){return this.sub(vs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vs=new D,co=new Yn;class Ln{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.length;l<c;l+=3){const u=e[l],d=e[l+1],f=e[l+2];u<t&&(t=u),d<n&&(n=d),f<i&&(i=f),u>r&&(r=u),d>o&&(o=d),f>a&&(a=f)}return this.min.set(t,n,i),this.max.set(r,o,a),this}setFromBufferAttribute(e){let t=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.count;l<c;l++){const u=e.getX(l),d=e.getY(l),f=e.getZ(l);u<t&&(t=u),d<n&&(n=d),f<i&&(i=f),u>r&&(r=u),d>o&&(o=d),f>a&&(a=f)}return this.min.set(t,n,i),this.max.set(r,o,a),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0)if(t&&n.attributes!=null&&n.attributes.position!==void 0){const r=n.attributes.position;for(let o=0,a=r.count;o<a;o++)Dn.fromBufferAttribute(r,o).applyMatrix4(e.matrixWorld),this.expandByPoint(Dn)}else n.boundingBox===null&&n.computeBoundingBox(),ys.copy(n.boundingBox),ys.applyMatrix4(e.matrixWorld),this.union(ys);const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Li),sr.subVectors(this.max,Li),ii.subVectors(e.a,Li),ri.subVectors(e.b,Li),si.subVectors(e.c,Li),bn.subVectors(ri,ii),wn.subVectors(si,ri),In.subVectors(ii,si);let t=[0,-bn.z,bn.y,0,-wn.z,wn.y,0,-In.z,In.y,bn.z,0,-bn.x,wn.z,0,-wn.x,In.z,0,-In.x,-bn.y,bn.x,0,-wn.y,wn.x,0,-In.y,In.x,0];return!_s(t,ii,ri,si,sr)||(t=[1,0,0,0,1,0,0,0,1],!_s(t,ii,ri,si,sr))?!1:(ar.crossVectors(bn,wn),t=[ar.x,ar.y,ar.z],_s(t,ii,ri,si,sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return Dn.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const hn=[new D,new D,new D,new D,new D,new D,new D,new D],Dn=new D,ys=new Ln,ii=new D,ri=new D,si=new D,bn=new D,wn=new D,In=new D,Li=new D,sr=new D,ar=new D,zn=new D;function _s(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){zn.fromArray(s,r);const a=i.x*Math.abs(zn.x)+i.y*Math.abs(zn.y)+i.z*Math.abs(zn.z),l=e.dot(zn),c=t.dot(zn),u=n.dot(zn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const bu=new Ln,Pi=new D,bs=new D;class Kn{constructor(e=new D,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):bu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pi.subVectors(e,this.center);const t=Pi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Pi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pi.copy(e.center).add(bs)),this.expandByPoint(Pi.copy(e.center).sub(bs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fn=new D,ws=new D,or=new D,Sn=new D,Ss=new D,lr=new D,Ms=new D;class jr{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fn.copy(this.direction).multiplyScalar(t).add(this.origin),fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ws.copy(e).add(t).multiplyScalar(.5),or.copy(t).sub(e).normalize(),Sn.copy(this.origin).sub(ws);const r=e.distanceTo(t)*.5,o=-this.direction.dot(or),a=Sn.dot(this.direction),l=-Sn.dot(or),c=Sn.lengthSq(),u=Math.abs(1-o*o);let d,f,m,x;if(u>0)if(d=o*l-a,f=o*a-l,x=r*u,d>=0)if(f>=-x)if(f<=x){const p=1/u;d*=p,f*=p,m=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-x?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=x?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.direction).multiplyScalar(d).add(this.origin),i&&i.copy(or).multiplyScalar(f).add(ws),m}intersectSphere(e,t){fn.subVectors(e.center,this.origin);const n=fn.dot(this.direction),i=fn.dot(fn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return a<0&&l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,fn)!==null}intersectTriangle(e,t,n,i,r){Ss.subVectors(t,e),lr.subVectors(n,e),Ms.crossVectors(Ss,lr);let o=this.direction.dot(Ms),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Sn.subVectors(this.origin,e);const l=a*this.direction.dot(lr.crossVectors(Sn,lr));if(l<0)return null;const c=a*this.direction.dot(Ss.cross(Sn));if(c<0||l+c>o)return null;const u=-a*Sn.dot(Ms);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(e,t,n,i,r,o,a,l,c,u,d,f,m,x,p,h){const v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=u,v[10]=d,v[14]=f,v[3]=m,v[7]=x,v[11]=p,v[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/ai.setFromMatrixColumn(e,0).length(),r=1/ai.setFromMatrixColumn(e,1).length(),o=1/ai.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=o*u,m=o*d,x=a*u,p=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+x*c,t[5]=f-p*c,t[9]=-a*l,t[2]=p-f*c,t[6]=x+m*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,m=l*d,x=c*u,p=c*d;t[0]=f+p*a,t[4]=x*a-m,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=m*a-x,t[6]=p+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,m=l*d,x=c*u,p=c*d;t[0]=f-p*a,t[4]=-o*d,t[8]=x+m*a,t[1]=m+x*a,t[5]=o*u,t[9]=p-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,m=o*d,x=a*u,p=a*d;t[0]=l*u,t[4]=x*c-m,t[8]=f*c+p,t[1]=l*d,t[5]=p*c+f,t[9]=m*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,m=o*c,x=a*l,p=a*c;t[0]=l*u,t[4]=p-f*d,t[8]=x*d+m,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*d+x,t[10]=f-p*d}else if(e.order==="XZY"){const f=o*l,m=o*c,x=a*l,p=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+p,t[5]=o*u,t[9]=m*d-x,t[2]=x*d-m,t[6]=a*u,t[10]=p*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wu,e,Su)}lookAt(e,t,n){const i=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Mn.crossVectors(n,Xt),Mn.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Mn.crossVectors(n,Xt)),Mn.normalize(),cr.crossVectors(Xt,Mn),i[0]=Mn.x,i[4]=cr.x,i[8]=Xt.x,i[1]=Mn.y,i[5]=cr.y,i[9]=Xt.y,i[2]=Mn.z,i[6]=cr.z,i[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],m=n[13],x=n[2],p=n[6],h=n[10],v=n[14],y=n[3],g=n[7],b=n[11],w=n[15],M=i[0],C=i[4],_=i[8],E=i[12],A=i[1],z=i[5],B=i[9],R=i[13],P=i[2],I=i[6],k=i[10],Y=i[14],$=i[3],ce=i[7],se=i[11],Z=i[15];return r[0]=o*M+a*A+l*P+c*$,r[4]=o*C+a*z+l*I+c*ce,r[8]=o*_+a*B+l*k+c*se,r[12]=o*E+a*R+l*Y+c*Z,r[1]=u*M+d*A+f*P+m*$,r[5]=u*C+d*z+f*I+m*ce,r[9]=u*_+d*B+f*k+m*se,r[13]=u*E+d*R+f*Y+m*Z,r[2]=x*M+p*A+h*P+v*$,r[6]=x*C+p*z+h*I+v*ce,r[10]=x*_+p*B+h*k+v*se,r[14]=x*E+p*R+h*Y+v*Z,r[3]=y*M+g*A+b*P+w*$,r[7]=y*C+g*z+b*I+w*ce,r[11]=y*_+g*B+b*k+w*se,r[15]=y*E+g*R+b*Y+w*Z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],m=e[14],x=e[3],p=e[7],h=e[11],v=e[15];return x*(+r*l*d-i*c*d-r*a*f+n*c*f+i*a*m-n*l*m)+p*(+t*l*m-t*c*f+r*o*f-i*o*m+i*c*u-r*l*u)+h*(+t*c*d-t*a*m-r*o*d+n*o*m+r*a*u-n*c*u)+v*(-i*a*u-t*l*d+t*a*f+i*o*d-n*o*f+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],m=e[11],x=e[12],p=e[13],h=e[14],v=e[15],y=d*h*c-p*f*c+p*l*m-a*h*m-d*l*v+a*f*v,g=x*f*c-u*h*c-x*l*m+o*h*m+u*l*v-o*f*v,b=u*p*c-x*d*c+x*a*m-o*p*m-u*a*v+o*d*v,w=x*d*l-u*p*l-x*a*f+o*p*f+u*a*h-o*d*h,M=t*y+n*g+i*b+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/M;return e[0]=y*C,e[1]=(p*f*r-d*h*r-p*i*m+n*h*m+d*i*v-n*f*v)*C,e[2]=(a*h*r-p*l*r+p*i*c-n*h*c-a*i*v+n*l*v)*C,e[3]=(d*l*r-a*f*r-d*i*c+n*f*c+a*i*m-n*l*m)*C,e[4]=g*C,e[5]=(u*h*r-x*f*r+x*i*m-t*h*m-u*i*v+t*f*v)*C,e[6]=(x*l*r-o*h*r-x*i*c+t*h*c+o*i*v-t*l*v)*C,e[7]=(o*f*r-u*l*r+u*i*c-t*f*c-o*i*m+t*l*m)*C,e[8]=b*C,e[9]=(x*d*r-u*p*r-x*n*m+t*p*m+u*n*v-t*d*v)*C,e[10]=(o*p*r-x*a*r+x*n*c-t*p*c-o*n*v+t*a*v)*C,e[11]=(u*a*r-o*d*r-u*n*c+t*d*c+o*n*m-t*a*m)*C,e[12]=w*C,e[13]=(u*p*i-x*d*i+x*n*f-t*p*f-u*n*h+t*d*h)*C,e[14]=(x*a*i-o*p*i-x*n*l+t*p*l+o*n*h-t*a*h)*C,e[15]=(o*d*i-u*a*i+u*n*l-t*d*l-o*n*f+t*a*f)*C,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,f=r*c,m=r*u,x=r*d,p=o*u,h=o*d,v=a*d,y=l*c,g=l*u,b=l*d,w=n.x,M=n.y,C=n.z;return i[0]=(1-(p+v))*w,i[1]=(m+b)*w,i[2]=(x-g)*w,i[3]=0,i[4]=(m-b)*M,i[5]=(1-(f+v))*M,i[6]=(h+y)*M,i[7]=0,i[8]=(x+g)*C,i[9]=(h-y)*C,i[10]=(1-(f+p))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=ai.set(i[0],i[1],i[2]).length();const o=ai.set(i[4],i[5],i[6]).length(),a=ai.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],tn.copy(this);const c=1/r,u=1/o,d=1/a;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=u,tn.elements[5]*=u,tn.elements[6]*=u,tn.elements[8]*=d,tn.elements[9]*=d,tn.elements[10]*=d,t.setFromRotationMatrix(tn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o){const a=this.elements,l=2*r/(t-e),c=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f=-(o+r)/(o-r),m=-2*o*r/(o-r);return a[0]=l,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=c,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=f,a[14]=m,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,i,r,o){const a=this.elements,l=1/(t-e),c=1/(n-i),u=1/(o-r),d=(t+e)*l,f=(n+i)*c,m=(o+r)*u;return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-d,a[1]=0,a[5]=2*c,a[9]=0,a[13]=-f,a[2]=0,a[6]=0,a[10]=-2*u,a[14]=-m,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ai=new D,tn=new ht,wu=new D(0,0,0),Su=new D(1,1,1),Mn=new D,cr=new D,Xt=new D,uo=new ht,ho=new Yn;class Qi{constructor(e=0,t=0,n=0,i=Qi.DefaultOrder){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],f=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ho.setFromEuler(this),this.setFromQuaternion(ho,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}toVector3(){console.error("THREE.Euler: .toVector3() has been removed. Use Vector3.setFromEuler() instead")}}Qi.DefaultOrder="XYZ";Qi.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];class ma{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Mu=0;const fo=new D,oi=new Yn,pn=new ht,ur=new D,Ri=new D,Eu=new D,Tu=new Yn,po=new D(1,0,0),mo=new D(0,1,0),go=new D(0,0,1),Au={type:"added"},xo={type:"removed"};class _t extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_t.DefaultUp.clone();const e=new D,t=new Qi,n=new Yn,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ht},normalMatrix:{value:new Yt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=_t.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=_t.DefaultMatrixWorldAutoUpdate,this.layers=new ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.multiply(oi),this}rotateOnWorldAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.premultiply(oi),this}rotateX(e){return this.rotateOnAxis(po,e)}rotateY(e){return this.rotateOnAxis(mo,e)}rotateZ(e){return this.rotateOnAxis(go,e)}translateOnAxis(e,t){return fo.copy(e).applyQuaternion(this.quaternion),this.position.add(fo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(po,e)}translateY(e){return this.translateOnAxis(mo,e)}translateZ(e){return this.translateOnAxis(go,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ur.copy(e):ur.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ri.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(Ri,ur,this.up):pn.lookAt(ur,Ri,this.up),this.quaternion.setFromRotationMatrix(pn),i&&(pn.extractRotation(i.matrixWorld),oi.setFromRotationMatrix(pn),this.quaternion.premultiply(oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Au)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xo)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(xo)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(pn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t){let n=[];this[e]===t&&n.push(this);for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectsByProperty(e,t);o.length>0&&(n=n.concat(o))}return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ri,e,Eu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ri,Tu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++){const r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++){const a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),m=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}_t.DefaultUp=new D(0,1,0);_t.DefaultMatrixAutoUpdate=!0;_t.DefaultMatrixWorldAutoUpdate=!0;const nn=new D,mn=new D,Es=new D,gn=new D,li=new D,ci=new D,vo=new D,Ts=new D,As=new D,Cs=new D;class vn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),nn.subVectors(e,t),i.cross(nn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){nn.subVectors(i,t),mn.subVectors(n,t),Es.subVectors(e,t);const o=nn.dot(nn),a=nn.dot(mn),l=nn.dot(Es),c=mn.dot(mn),u=mn.dot(Es),d=o*c-a*a;if(d===0)return r.set(-2,-1,-1);const f=1/d,m=(c*l-a*u)*f,x=(o*u-a*l)*f;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,gn),gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getUV(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,gn),l.set(0,0),l.addScaledVector(r,gn.x),l.addScaledVector(o,gn.y),l.addScaledVector(a,gn.z),l}static isFrontFacing(e,t,n,i){return nn.subVectors(n,t),mn.subVectors(e,t),nn.cross(mn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nn.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),nn.cross(mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return vn.getUV(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return vn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;li.subVectors(i,n),ci.subVectors(r,n),Ts.subVectors(e,n);const l=li.dot(Ts),c=ci.dot(Ts);if(l<=0&&c<=0)return t.copy(n);As.subVectors(e,i);const u=li.dot(As),d=ci.dot(As);if(u>=0&&d<=u)return t.copy(i);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(li,o);Cs.subVectors(e,r);const m=li.dot(Cs),x=ci.dot(Cs);if(x>=0&&m<=x)return t.copy(r);const p=m*c-l*x;if(p<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(ci,a);const h=u*x-m*d;if(h<=0&&d-u>=0&&m-x>=0)return vo.subVectors(r,i),a=(d-u)/(d-u+(m-x)),t.copy(i).addScaledVector(vo,a);const v=1/(h+p+f);return o=p*v,a=f*v,t.copy(n).addScaledVector(li,o).addScaledVector(ci,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let Cu=0;class Pn extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=un(),this.name="",this.type="Material",this.blending=bi,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Cl,this.blendDst=Ll,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn("THREE.Material: '"+t+"' parameter is undefined.");continue}const i=this[t];if(i===void 0){console.warn("THREE."+this.type+": '"+t+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Wt extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gt=new D,dr=new be;class xt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ea,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXY(t,dr.x,dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array),r=at(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ea&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class Nl extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class kl extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class bt extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Lu=0;const Jt=new ht,Ls=new _t,ui=new D,$t=new Ln,Di=new Ln,Mt=new D;class dt extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=un(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dl(e)?kl:Nl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return Ls.lookAt(e),Ls.updateMatrix(),this.applyMatrix4(Ls.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ui).negate(),this.translate(ui.x,ui.y,ui.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new bt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];$t.setFromBufferAttribute(r),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Di.setFromBufferAttribute(a),this.morphTargetsRelative?(Mt.addVectors($t.min,Di.min),$t.expandByPoint(Mt),Mt.addVectors($t.max,Di.max),$t.expandByPoint(Mt)):($t.expandByPoint(Di.min),$t.expandByPoint(Di.max))}$t.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Mt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Mt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Mt.fromBufferAttribute(a,c),l&&(ui.fromBufferAttribute(e,c),Mt.add(ui)),i=Math.max(i,n.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],u=[];for(let A=0;A<a;A++)c[A]=new D,u[A]=new D;const d=new D,f=new D,m=new D,x=new be,p=new be,h=new be,v=new D,y=new D;function g(A,z,B){d.fromArray(i,A*3),f.fromArray(i,z*3),m.fromArray(i,B*3),x.fromArray(o,A*2),p.fromArray(o,z*2),h.fromArray(o,B*2),f.sub(d),m.sub(d),p.sub(x),h.sub(x);const R=1/(p.x*h.y-h.x*p.y);isFinite(R)&&(v.copy(f).multiplyScalar(h.y).addScaledVector(m,-p.y).multiplyScalar(R),y.copy(m).multiplyScalar(p.x).addScaledVector(f,-h.x).multiplyScalar(R),c[A].add(v),c[z].add(v),c[B].add(v),u[A].add(y),u[z].add(y),u[B].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let A=0,z=b.length;A<z;++A){const B=b[A],R=B.start,P=B.count;for(let I=R,k=R+P;I<k;I+=3)g(n[I+0],n[I+1],n[I+2])}const w=new D,M=new D,C=new D,_=new D;function E(A){C.fromArray(r,A*3),_.copy(C);const z=c[A];w.copy(z),w.sub(C.multiplyScalar(C.dot(z))).normalize(),M.crossVectors(_,z);const R=M.dot(u[A])<0?-1:1;l[A*4]=w.x,l[A*4+1]=w.y,l[A*4+2]=w.z,l[A*4+3]=R}for(let A=0,z=b.length;A<z;++A){const B=b[A],R=B.start,P=B.count;for(let I=R,k=R+P;I<k;I+=3)E(n[I+0]),E(n[I+1]),E(n[I+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const i=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,d=new D;if(e)for(let f=0,m=e.count;f<m;f+=3){const x=e.getX(f+0),p=e.getX(f+1),h=e.getX(f+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,p),o.fromBufferAttribute(t,h),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,h),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(h,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let m=0,x=0;for(let p=0,h=l.length;p<h;p++){a.isInterleavedBufferAttribute?m=l[p]*a.data.stride+a.offset:m=l[p]*u;for(let v=0;v<u;v++)f[x++]=c[m++]}return new xt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],m=e(f,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,e.parameters!==void 0&&(this.parameters=Object.assign({},e.parameters)),this}dispose(){this.dispatchEvent({type:"dispose"})}}const yo=new ht,di=new jr,Ps=new Kn,Ii=new D,zi=new D,Fi=new D,Rs=new D,hr=new D,fr=new be,pr=new be,mr=new be,Ds=new D,gr=new D;class Ye extends _t{constructor(e=new dt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){hr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],d=r[l];u!==0&&(Rs.fromBufferAttribute(d,e),o?hr.addScaledVector(Rs,u):hr.addScaledVector(Rs.sub(t),u))}t.add(hr)}return this.isSkinnedMesh&&this.boneTransform(e,t),t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Ps.copy(n.boundingSphere),Ps.applyMatrix4(r),e.ray.intersectsSphere(Ps)===!1)||(yo.copy(r).invert(),di.copy(e.ray).applyMatrix4(yo),n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1))return;let o;const a=n.index,l=n.attributes.position,c=n.attributes.uv,u=n.attributes.uv2,d=n.groups,f=n.drawRange;if(a!==null)if(Array.isArray(i))for(let m=0,x=d.length;m<x;m++){const p=d[m],h=i[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let g=v,b=y;g<b;g+=3){const w=a.getX(g),M=a.getX(g+1),C=a.getX(g+2);o=xr(this,h,e,di,c,u,w,M,C),o&&(o.faceIndex=Math.floor(g/3),o.face.materialIndex=p.materialIndex,t.push(o))}}else{const m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,h=x;p<h;p+=3){const v=a.getX(p),y=a.getX(p+1),g=a.getX(p+2);o=xr(this,i,e,di,c,u,v,y,g),o&&(o.faceIndex=Math.floor(p/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(i))for(let m=0,x=d.length;m<x;m++){const p=d[m],h=i[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let g=v,b=y;g<b;g+=3){const w=g,M=g+1,C=g+2;o=xr(this,h,e,di,c,u,w,M,C),o&&(o.faceIndex=Math.floor(g/3),o.face.materialIndex=p.materialIndex,t.push(o))}}else{const m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,h=x;p<h;p+=3){const v=p,y=p+1,g=p+2;o=xr(this,i,e,di,c,u,v,y,g),o&&(o.faceIndex=Math.floor(p/3),t.push(o))}}}}function Pu(s,e,t,n,i,r,o,a){let l;if(e.side===Tt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===qn,a),l===null)return null;gr.copy(a),gr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(gr);return c<t.near||c>t.far?null:{distance:c,point:gr.clone(),object:s}}function xr(s,e,t,n,i,r,o,a,l){s.getVertexPosition(o,Ii),s.getVertexPosition(a,zi),s.getVertexPosition(l,Fi);const c=Pu(s,e,t,n,Ii,zi,Fi,Ds);if(c){i&&(fr.fromBufferAttribute(i,o),pr.fromBufferAttribute(i,a),mr.fromBufferAttribute(i,l),c.uv=vn.getUV(Ds,Ii,zi,Fi,fr,pr,mr,new be)),r&&(fr.fromBufferAttribute(r,o),pr.fromBufferAttribute(r,a),mr.fromBufferAttribute(r,l),c.uv2=vn.getUV(Ds,Ii,zi,Fi,fr,pr,mr,new be));const u={a:o,b:a,c:l,normal:new D,materialIndex:0};vn.getNormal(Ii,zi,Fi,u.normal),c.face=u}return c}class er extends dt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],d=[];let f=0,m=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(d,2));function x(p,h,v,y,g,b,w,M,C,_,E){const A=b/C,z=w/_,B=b/2,R=w/2,P=M/2,I=C+1,k=_+1;let Y=0,$=0;const ce=new D;for(let se=0;se<k;se++){const Z=se*z-R;for(let W=0;W<I;W++){const oe=W*A-B;ce[p]=oe*y,ce[h]=Z*g,ce[v]=P,c.push(ce.x,ce.y,ce.z),ce[p]=0,ce[h]=0,ce[v]=M>0?1:-1,u.push(ce.x,ce.y,ce.z),d.push(W/C),d.push(1-se/_),Y+=1}}for(let se=0;se<_;se++)for(let Z=0;Z<C;Z++){const W=f+Z+I*se,oe=f+Z+I*(se+1),he=f+(Z+1)+I*(se+1),pe=f+(Z+1)+I*se;l.push(W,oe,pe),l.push(oe,he,pe),$+=6}a.addGroup(m,$,E),m+=$,f+=Y}}static fromJSON(e){return new er(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ai(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Nt(s){const e={};for(let t=0;t<s.length;t++){const n=Ai(s[t]);for(const i in n)e[i]=n[i]}return e}function Ru(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ul(s){return s.getRenderTarget()===null&&s.outputEncoding===ct?Ut:$i}const ga={clone:Ai,merge:Nt};var Du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gt extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Du,this.fragmentShader=Iu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ai(e.uniforms),this.uniformsGroups=Ru(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Bl extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Dt extends Bl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Bi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bi*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const hi=-90,fi=1;class zu extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n;const i=new Dt(hi,fi,e,t);i.layers=this.layers,i.up.set(0,1,0),i.lookAt(1,0,0),this.add(i);const r=new Dt(hi,fi,e,t);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(-1,0,0),this.add(r);const o=new Dt(hi,fi,e,t);o.layers=this.layers,o.up.set(0,0,-1),o.lookAt(0,1,0),this.add(o);const a=new Dt(hi,fi,e,t);a.layers=this.layers,a.up.set(0,0,1),a.lookAt(0,-1,0),this.add(a);const l=new Dt(hi,fi,e,t);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);const c=new Dt(hi,fi,e,t);c.layers=this.layers,c.up.set(0,1,0),c.lookAt(0,0,-1),this.add(c)}update(e,t){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[i,r,o,a,l,c]=this.children,u=e.getRenderTarget(),d=e.toneMapping,f=e.xr.enabled;e.toneMapping=_n,e.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,i),e.setRenderTarget(n,1),e.render(t,r),e.setRenderTarget(n,2),e.render(t,o),e.setRenderTarget(n,3),e.render(t,a),e.setRenderTarget(n,4),e.render(t,l),n.texture.generateMipmaps=m,e.setRenderTarget(n,5),e.render(t,c),e.setRenderTarget(u),e.toneMapping=d,e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Gl extends Bt{constructor(e,t,n,i,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Mi,super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Fu extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Gl(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new er(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:Ai(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tt,blending:Cn});r.uniforms.tEquirect.value=t;const o=new Ye(i,r),a=t.minFilter;return t.minFilter===qi&&(t.minFilter=Kt),new zu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Is=new D,Ou=new D,Nu=new Yt;class On{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Is.subVectors(n,t).cross(Ou.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){const n=e.delta(Is),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(n).multiplyScalar(r).add(e.start)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Nu.getNormalMatrix(e),i=this.coplanarPoint(Is).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new Kn,vr=new D;class xa{constructor(e=new On,t=new On,n=new On,i=new On,r=new On,o=new On){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){const t=this.planes,n=e.elements,i=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],u=n[6],d=n[7],f=n[8],m=n[9],x=n[10],p=n[11],h=n[12],v=n[13],y=n[14],g=n[15];return t[0].setComponents(a-i,d-l,p-f,g-h).normalize(),t[1].setComponents(a+i,d+l,p+f,g+h).normalize(),t[2].setComponents(a+r,d+c,p+m,g+v).normalize(),t[3].setComponents(a-r,d-c,p-m,g-v).normalize(),t[4].setComponents(a-o,d-u,p-x,g-y).normalize(),t[5].setComponents(a+o,d+u,p+x,g+y).normalize(),this}intersectsObject(e){const t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSprite(e){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(vr.x=i.normal.x>0?e.max.x:e.min.x,vr.y=i.normal.y>0?e.max.y:e.min.y,vr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(vr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Vl(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ku(s,e){const t=e.isWebGL2,n=new WeakMap;function i(c,u){const d=c.array,f=c.usage,m=s.createBuffer();s.bindBuffer(u,m),s.bufferData(u,d,f),c.onUploadCallback();let x;if(d instanceof Float32Array)x=5126;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=5123;else if(d instanceof Int16Array)x=5122;else if(d instanceof Uint32Array)x=5125;else if(d instanceof Int32Array)x=5124;else if(d instanceof Int8Array)x=5120;else if(d instanceof Uint8Array)x=5121;else if(d instanceof Uint8ClampedArray)x=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version}}function r(c,u,d){const f=u.array,m=u.updateRange;s.bindBuffer(d,c),m.count===-1?s.bufferSubData(d,0,f):(t?s.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):s.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);u&&(s.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const d=n.get(c);d===void 0?n.set(c,i(c,u)):d.version<c.version&&(r(d.buffer,c,u),d.version=c.version)}return{get:o,remove:a,update:l}}class Yr extends dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=e/a,f=t/l,m=[],x=[],p=[],h=[];for(let v=0;v<u;v++){const y=v*f-o;for(let g=0;g<c;g++){const b=g*d-r;x.push(b,-y,0),p.push(0,0,1),h.push(g/a),h.push(1-v/l)}}for(let v=0;v<l;v++)for(let y=0;y<a;y++){const g=y+c*v,b=y+c*(v+1),w=y+1+c*(v+1),M=y+1+c*v;m.push(g,b,M),m.push(b,w,M)}this.setIndex(m),this.setAttribute("position",new bt(x,3)),this.setAttribute("normal",new bt(p,3)),this.setAttribute("uv",new bt(h,2))}static fromJSON(e){return new Yr(e.width,e.height,e.widthSegments,e.heightSegments)}}var Uu=`#ifdef USE_ALPHAMAP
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
}`,Qe={alphamap_fragment:Uu,alphamap_pars_fragment:Bu,alphatest_fragment:Gu,alphatest_pars_fragment:Vu,aomap_fragment:Hu,aomap_pars_fragment:Wu,begin_vertex:qu,beginnormal_vertex:Xu,bsdfs:$u,iridescence_fragment:ju,bumpmap_pars_fragment:Yu,clipping_planes_fragment:Zu,clipping_planes_pars_fragment:Ju,clipping_planes_pars_vertex:Ku,clipping_planes_vertex:Qu,color_fragment:ed,color_pars_fragment:td,color_pars_vertex:nd,color_vertex:id,common:rd,cube_uv_reflection_fragment:sd,defaultnormal_vertex:ad,displacementmap_pars_vertex:od,displacementmap_vertex:ld,emissivemap_fragment:cd,emissivemap_pars_fragment:ud,encodings_fragment:dd,encodings_pars_fragment:hd,envmap_fragment:fd,envmap_common_pars_fragment:pd,envmap_pars_fragment:md,envmap_pars_vertex:gd,envmap_physical_pars_fragment:Cd,envmap_vertex:xd,fog_vertex:vd,fog_pars_vertex:yd,fog_fragment:_d,fog_pars_fragment:bd,gradientmap_pars_fragment:wd,lightmap_fragment:Sd,lightmap_pars_fragment:Md,lights_lambert_fragment:Ed,lights_lambert_pars_fragment:Td,lights_pars_begin:Ad,lights_toon_fragment:Ld,lights_toon_pars_fragment:Pd,lights_phong_fragment:Rd,lights_phong_pars_fragment:Dd,lights_physical_fragment:Id,lights_physical_pars_fragment:zd,lights_fragment_begin:Fd,lights_fragment_maps:Od,lights_fragment_end:Nd,logdepthbuf_fragment:kd,logdepthbuf_pars_fragment:Ud,logdepthbuf_pars_vertex:Bd,logdepthbuf_vertex:Gd,map_fragment:Vd,map_pars_fragment:Hd,map_particle_fragment:Wd,map_particle_pars_fragment:qd,metalnessmap_fragment:Xd,metalnessmap_pars_fragment:$d,morphcolor_vertex:jd,morphnormal_vertex:Yd,morphtarget_pars_vertex:Zd,morphtarget_vertex:Jd,normal_fragment_begin:Kd,normal_fragment_maps:Qd,normal_pars_fragment:eh,normal_pars_vertex:th,normal_vertex:nh,normalmap_pars_fragment:ih,clearcoat_normal_fragment_begin:rh,clearcoat_normal_fragment_maps:sh,clearcoat_pars_fragment:ah,iridescence_pars_fragment:oh,output_fragment:lh,packing:ch,premultiplied_alpha_fragment:uh,project_vertex:dh,dithering_fragment:hh,dithering_pars_fragment:fh,roughnessmap_fragment:ph,roughnessmap_pars_fragment:mh,shadowmap_pars_fragment:gh,shadowmap_pars_vertex:xh,shadowmap_vertex:vh,shadowmask_pars_fragment:yh,skinbase_vertex:_h,skinning_pars_vertex:bh,skinning_vertex:wh,skinnormal_vertex:Sh,specularmap_fragment:Mh,specularmap_pars_fragment:Eh,tonemapping_fragment:Th,tonemapping_pars_fragment:Ah,transmission_fragment:Ch,transmission_pars_fragment:Lh,uv_pars_fragment:Ph,uv_pars_vertex:Rh,uv_vertex:Dh,uv2_pars_fragment:Ih,uv2_pars_vertex:zh,uv2_vertex:Fh,worldpos_vertex:Oh,background_vert:Nh,background_frag:kh,backgroundCube_vert:Uh,backgroundCube_frag:Bh,cube_vert:Gh,cube_frag:Vh,depth_vert:Hh,depth_frag:Wh,distanceRGBA_vert:qh,distanceRGBA_frag:Xh,equirect_vert:$h,equirect_frag:jh,linedashed_vert:Yh,linedashed_frag:Zh,meshbasic_vert:Jh,meshbasic_frag:Kh,meshlambert_vert:Qh,meshlambert_frag:ef,meshmatcap_vert:tf,meshmatcap_frag:nf,meshnormal_vert:rf,meshnormal_frag:sf,meshphong_vert:af,meshphong_frag:of,meshphysical_vert:lf,meshphysical_frag:cf,meshtoon_vert:uf,meshtoon_frag:df,points_vert:hf,points_frag:ff,shadow_vert:pf,shadow_frag:mf,sprite_vert:gf,sprite_frag:xf},Ae={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new Yt},uv2Transform:{value:new Yt},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Yt}}},Ht={basic:{uniforms:Nt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Nt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Nt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Nt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Nt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Nt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Nt([Ae.points,Ae.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Nt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Nt([Ae.common,Ae.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Nt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Nt([Ae.sprite,Ae.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:Nt([Ae.common,Ae.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:Nt([Ae.lights,Ae.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Ht.physical={uniforms:Nt([Ht.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new be(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const yr={r:0,b:0,g:0};function vf(s,e,t,n,i,r,o){const a=new Ze(0);let l=r===!0?0:1,c,u,d=null,f=0,m=null;function x(h,v){let y=!1,g=v.isScene===!0?v.background:null;g&&g.isTexture&&(g=(v.backgroundBlurriness>0?t:e).get(g));const b=s.xr,w=b.getSession&&b.getSession();w&&w.environmentBlendMode==="additive"&&(g=null),g===null?p(a,l):g&&g.isColor&&(p(g,1),y=!0),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),g&&(g.isCubeTexture||g.mapping===$r)?(u===void 0&&(u=new Ye(new er(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:Ai(Ht.backgroundCube.uniforms),vertexShader:Ht.backgroundCube.vertexShader,fragmentShader:Ht.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,C,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=g,u.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.toneMapped=g.encoding!==ct,(d!==g||f!==g.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,d=g,f=g.version,m=s.toneMapping),u.layers.enableAll(),h.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Ye(new Yr(2,2),new Gt({name:"BackgroundMaterial",uniforms:Ai(Ht.background.uniforms),vertexShader:Ht.background.vertexShader,fragmentShader:Ht.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=g.encoding!==ct,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||f!==g.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,d=g,f=g.version,m=s.toneMapping),c.layers.enableAll(),h.unshift(c,c.geometry,c.material,0,0,null))}function p(h,v){h.getRGB(yr,Ul(s)),n.buffers.color.setClear(yr.r,yr.g,yr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(h,v=1){a.set(h),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(h){l=h,p(a,l)},render:x}}function yf(s,e,t,n){const i=s.getParameter(34921),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=h(null);let c=l,u=!1;function d(P,I,k,Y,$){let ce=!1;if(o){const se=p(Y,k,I);c!==se&&(c=se,m(c.object)),ce=v(P,Y,k,$),ce&&y(P,Y,k,$)}else{const se=I.wireframe===!0;(c.geometry!==Y.id||c.program!==k.id||c.wireframe!==se)&&(c.geometry=Y.id,c.program=k.id,c.wireframe=se,ce=!0)}$!==null&&t.update($,34963),(ce||u)&&(u=!1,_(P,I,k,Y),$!==null&&s.bindBuffer(34963,t.get($).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function m(P){return n.isWebGL2?s.bindVertexArray(P):r.bindVertexArrayOES(P)}function x(P){return n.isWebGL2?s.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function p(P,I,k){const Y=k.wireframe===!0;let $=a[P.id];$===void 0&&($={},a[P.id]=$);let ce=$[I.id];ce===void 0&&(ce={},$[I.id]=ce);let se=ce[Y];return se===void 0&&(se=h(f()),ce[Y]=se),se}function h(P){const I=[],k=[],Y=[];for(let $=0;$<i;$++)I[$]=0,k[$]=0,Y[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:Y,object:P,attributes:{},index:null}}function v(P,I,k,Y){const $=c.attributes,ce=I.attributes;let se=0;const Z=k.getAttributes();for(const W in Z)if(Z[W].location>=0){const he=$[W];let pe=ce[W];if(pe===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(pe=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(pe=P.instanceColor)),he===void 0||he.attribute!==pe||pe&&he.data!==pe.data)return!0;se++}return c.attributesNum!==se||c.index!==Y}function y(P,I,k,Y){const $={},ce=I.attributes;let se=0;const Z=k.getAttributes();for(const W in Z)if(Z[W].location>=0){let he=ce[W];he===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(he=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(he=P.instanceColor));const pe={};pe.attribute=he,he&&he.data&&(pe.data=he.data),$[W]=pe,se++}c.attributes=$,c.attributesNum=se,c.index=Y}function g(){const P=c.newAttributes;for(let I=0,k=P.length;I<k;I++)P[I]=0}function b(P){w(P,0)}function w(P,I){const k=c.newAttributes,Y=c.enabledAttributes,$=c.attributeDivisors;k[P]=1,Y[P]===0&&(s.enableVertexAttribArray(P),Y[P]=1),$[P]!==I&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,I),$[P]=I)}function M(){const P=c.newAttributes,I=c.enabledAttributes;for(let k=0,Y=I.length;k<Y;k++)I[k]!==P[k]&&(s.disableVertexAttribArray(k),I[k]=0)}function C(P,I,k,Y,$,ce){n.isWebGL2===!0&&(k===5124||k===5125)?s.vertexAttribIPointer(P,I,k,$,ce):s.vertexAttribPointer(P,I,k,Y,$,ce)}function _(P,I,k,Y){if(n.isWebGL2===!1&&(P.isInstancedMesh||Y.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;g();const $=Y.attributes,ce=k.getAttributes(),se=I.defaultAttributeValues;for(const Z in ce){const W=ce[Z];if(W.location>=0){let oe=$[Z];if(oe===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(oe=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(oe=P.instanceColor)),oe!==void 0){const he=oe.normalized,pe=oe.itemSize,V=t.get(oe);if(V===void 0)continue;const we=V.buffer,xe=V.type,Re=V.bytesPerElement;if(oe.isInterleavedBufferAttribute){const _e=oe.data,Ne=_e.stride,K=oe.offset;if(_e.isInstancedInterleavedBuffer){for(let J=0;J<W.locationSize;J++)w(W.location+J,_e.meshPerAttribute);P.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let J=0;J<W.locationSize;J++)b(W.location+J);s.bindBuffer(34962,we);for(let J=0;J<W.locationSize;J++)C(W.location+J,pe/W.locationSize,xe,he,Ne*Re,(K+pe/W.locationSize*J)*Re)}else{if(oe.isInstancedBufferAttribute){for(let _e=0;_e<W.locationSize;_e++)w(W.location+_e,oe.meshPerAttribute);P.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let _e=0;_e<W.locationSize;_e++)b(W.location+_e);s.bindBuffer(34962,we);for(let _e=0;_e<W.locationSize;_e++)C(W.location+_e,pe/W.locationSize,xe,he,pe*Re,pe/W.locationSize*_e*Re)}}else if(se!==void 0){const he=se[Z];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(W.location,he);break;case 3:s.vertexAttrib3fv(W.location,he);break;case 4:s.vertexAttrib4fv(W.location,he);break;default:s.vertexAttrib1fv(W.location,he)}}}}M()}function E(){B();for(const P in a){const I=a[P];for(const k in I){const Y=I[k];for(const $ in Y)x(Y[$].object),delete Y[$];delete I[k]}delete a[P]}}function A(P){if(a[P.id]===void 0)return;const I=a[P.id];for(const k in I){const Y=I[k];for(const $ in Y)x(Y[$].object),delete Y[$];delete I[k]}delete a[P.id]}function z(P){for(const I in a){const k=a[I];if(k[P.id]===void 0)continue;const Y=k[P.id];for(const $ in Y)x(Y[$].object),delete Y[$];delete k[P.id]}}function B(){R(),u=!0,c!==l&&(c=l,m(c.object))}function R(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:B,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:z,initAttributes:g,enableAttribute:b,disableUnusedAttributes:M}}function _f(s,e,t,n){const i=n.isWebGL2;let r;function o(c){r=c}function a(c,u){s.drawArrays(r,c,u),t.update(u,r,1)}function l(c,u,d){if(d===0)return;let f,m;if(i)f=s,m="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[m](r,c,u,d),t.update(u,r,d)}this.setMode=o,this.render=a,this.renderInstances=l}function bf(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(C){if(C==="highp"){if(s.getShaderPrecisionFormat(35633,36338).precision>0&&s.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(35633,36337).precision>0&&s.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext<"u"&&s instanceof WebGL2ComputeRenderingContext;let a=t.precision!==void 0?t.precision:"highp";const l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,d=s.getParameter(34930),f=s.getParameter(35660),m=s.getParameter(3379),x=s.getParameter(34076),p=s.getParameter(34921),h=s.getParameter(36347),v=s.getParameter(36348),y=s.getParameter(36349),g=f>0,b=o||e.has("OES_texture_float"),w=g&&b,M=o?s.getParameter(36183):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:h,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:g,floatFragmentTextures:b,floatVertexTextures:w,maxSamples:M}}function wf(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new On,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f,m){const x=d.length!==0||f||n!==0||i;return i=f,t=u(d,m,0),n=d.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1,c()},this.setState=function(d,f,m){const x=d.clippingPlanes,p=d.clipIntersection,h=d.clipShadows,v=s.get(d);if(!i||x===null||x.length===0||r&&!h)r?u(null):c();else{const y=r?0:n,g=y*4;let b=v.clippingState||null;l.value=b,b=u(x,f,g,m);for(let w=0;w!==g;++w)b[w]=t[w];v.clippingState=b,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,m,x){const p=d!==null?d.length:0;let h=null;if(p!==0){if(h=l.value,x!==!0||h===null){const v=m+p*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(h===null||h.length<v)&&(h=new Float32Array(v));for(let g=0,b=m;g!==p;++g,b+=4)o.copy(d[g]).applyMatrix4(y,a),o.normal.toArray(h,b),h[b+3]=o.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,h}}function Sf(s){let e=new WeakMap;function t(o,a){return a===Vr?o.mapping=Mi:a===Js&&(o.mapping=Ei),o}function n(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const a=o.mapping;if(a===Vr||a===Js)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Fu(l.height/2);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Hl extends Bl{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const vi=4,_o=[.125,.215,.35,.446,.526,.582],kn=20,zs=new Hl,bo=new Ze;let Fs=null;const Nn=(1+Math.sqrt(5))/2,mi=1/Nn,wo=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,Nn,mi),new D(0,Nn,-mi),new D(mi,0,Nn),new D(-mi,0,Nn),new D(Nn,mi,0),new D(-Nn,mi,0)];class So{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Fs=this._renderer.getRenderTarget(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=To(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fs),e.scissorTest=!1,_r(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mi||e.mapping===Ei?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fs=this._renderer.getRenderTarget();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:Xi,format:sn,encoding:$n,depthBuffer:!1},i=Mo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mo(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mf(r)),this._blurMaterial=Ef(r,e,t)}return i}_compileMaterial(e){const t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,zs)}_sceneToCubeUV(e,t,n,i){const a=new Dt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(bo),u.toneMapping=_n,u.autoClear=!1;const m=new Wt({name:"PMREM.Background",side:Tt,depthWrite:!1,depthTest:!1}),x=new Ye(new er,m);let p=!1;const h=e.background;h?h.isColor&&(m.color.copy(h),e.background=null,p=!0):(m.color.copy(bo),p=!0);for(let v=0;v<6;v++){const y=v%3;y===0?(a.up.set(0,l[v],0),a.lookAt(c[v],0,0)):y===1?(a.up.set(0,0,l[v]),a.lookAt(0,c[v],0)):(a.up.set(0,l[v],0),a.lookAt(0,0,c[v]));const g=this._cubeSize;_r(i,y*g,v>2?g:0,g,g),u.setRenderTarget(i),p&&u.render(x,a),u.render(e,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=h}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Mi||e.mapping===Ei;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=To()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eo());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;_r(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,zs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=wo[(i-1)%wo.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Ye(this._lodPlanes[i],c),f=c.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*kn-1),p=r/x,h=isFinite(r)?1+Math.floor(u*p):kn;h>kn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${kn}`);const v=[];let y=0;for(let C=0;C<kn;++C){const _=C/p,E=Math.exp(-_*_/2);v.push(E),C===0?y+=E:C<h&&(y+=2*E)}for(let C=0;C<v.length;C++)v[C]=v[C]/y;f.envMap.value=e.texture,f.samples.value=h,f.weights.value=v,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:g}=this;f.dTheta.value=x,f.mipInt.value=g-n;const b=this._sizeLods[i],w=3*b*(i>g-vi?i-g+vi:0),M=4*(this._cubeSize-b);_r(t,w,M,3*b,2*b),l.setRenderTarget(t),l.render(d,zs)}}function Mf(s){const e=[],t=[],n=[];let i=s;const r=s-vi+1+_o.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-vi?l=_o[o-s+vi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,x=6,p=3,h=2,v=1,y=new Float32Array(p*x*m),g=new Float32Array(h*x*m),b=new Float32Array(v*x*m);for(let M=0;M<m;M++){const C=M%3*2/3-1,_=M>2?0:-1,E=[C,_,0,C+2/3,_,0,C+2/3,_+1,0,C,_,0,C+2/3,_+1,0,C,_+1,0];y.set(E,p*x*M),g.set(f,h*x*M);const A=[M,M,M,M,M,M];b.set(A,v*x*M)}const w=new dt;w.setAttribute("position",new xt(y,p)),w.setAttribute("uv",new xt(g,h)),w.setAttribute("faceIndex",new xt(b,v)),e.push(w),i>vi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Mo(s,e,t){const n=new jn(s,e,t);return n.texture.mapping=$r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Ef(s,e,t){const n=new Float32Array(kn),i=new D(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:kn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:va(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Eo(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:va(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function To(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:va(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function va(){return`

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
	`}function Tf(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Vr||l===Js,u=l===Mi||l===Ei;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new So(s)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{const d=a.image;if(c&&d&&d.height>0||u&&d&&i(d)){t===null&&(t=new So(s));const f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Af(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Cf(s,e,t,n){const i={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete i[f.id];const m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const x in f)e.update(f[x],34962);const m=d.morphAttributes;for(const x in m){const p=m[x];for(let h=0,v=p.length;h<v;h++)e.update(p[h],34962)}}function c(d){const f=[],m=d.index,x=d.attributes.position;let p=0;if(m!==null){const y=m.array;p=m.version;for(let g=0,b=y.length;g<b;g+=3){const w=y[g+0],M=y[g+1],C=y[g+2];f.push(w,M,M,C,C,w)}}else{const y=x.array;p=x.version;for(let g=0,b=y.length/3-1;g<b;g+=3){const w=g+0,M=g+1,C=g+2;f.push(w,M,M,C,C,w)}}const h=new(Dl(f)?kl:Nl)(f,1);h.version=p;const v=r.get(d);v&&e.remove(v),r.set(d,h)}function u(d){const f=r.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function Lf(s,e,t,n){const i=n.isWebGL2;let r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function u(f,m){s.drawElements(r,m,a,f*l),t.update(m,r,1)}function d(f,m,x){if(x===0)return;let p,h;if(i)p=s,h="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),h="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[h](r,m,a,f*l,x),t.update(m,r,x)}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=d}function Pf(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case 4:t.triangles+=a*(r/3);break;case 1:t.lines+=a*(r/2);break;case 3:t.lines+=a*(r-1);break;case 2:t.lines+=a*r;break;case 0:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Rf(s,e){return s[0]-e[0]}function Df(s,e){return Math.abs(e[1])-Math.abs(s[1])}function If(s,e,t){const n={},i=new Float32Array(8),r=new WeakMap,o=new it,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,d,f){const m=c.morphTargetInfluences;if(e.isWebGL2===!0){const x=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,p=x!==void 0?x.length:0;let h=r.get(u);if(h===void 0||h.count!==p){let I=function(){R.dispose(),r.delete(u),u.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();const g=u.morphAttributes.position!==void 0,b=u.morphAttributes.normal!==void 0,w=u.morphAttributes.color!==void 0,M=u.morphAttributes.position||[],C=u.morphAttributes.normal||[],_=u.morphAttributes.color||[];let E=0;g===!0&&(E=1),b===!0&&(E=2),w===!0&&(E=3);let A=u.attributes.position.count*E,z=1;A>e.maxTextureSize&&(z=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const B=new Float32Array(A*z*4*p),R=new Ol(B,A,z,p);R.type=Gn,R.needsUpdate=!0;const P=E*4;for(let k=0;k<p;k++){const Y=M[k],$=C[k],ce=_[k],se=A*z*4*k;for(let Z=0;Z<Y.count;Z++){const W=Z*P;g===!0&&(o.fromBufferAttribute(Y,Z),B[se+W+0]=o.x,B[se+W+1]=o.y,B[se+W+2]=o.z,B[se+W+3]=0),b===!0&&(o.fromBufferAttribute($,Z),B[se+W+4]=o.x,B[se+W+5]=o.y,B[se+W+6]=o.z,B[se+W+7]=0),w===!0&&(o.fromBufferAttribute(ce,Z),B[se+W+8]=o.x,B[se+W+9]=o.y,B[se+W+10]=o.z,B[se+W+11]=ce.itemSize===4?o.w:1)}}h={count:p,texture:R,size:new be(A,z)},r.set(u,h),u.addEventListener("dispose",I)}let v=0;for(let g=0;g<m.length;g++)v+=m[g];const y=u.morphTargetsRelative?1:1-v;f.getUniforms().setValue(s,"morphTargetBaseInfluence",y),f.getUniforms().setValue(s,"morphTargetInfluences",m),f.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}else{const x=m===void 0?0:m.length;let p=n[u.id];if(p===void 0||p.length!==x){p=[];for(let b=0;b<x;b++)p[b]=[b,0];n[u.id]=p}for(let b=0;b<x;b++){const w=p[b];w[0]=b,w[1]=m[b]}p.sort(Df);for(let b=0;b<8;b++)b<x&&p[b][1]?(a[b][0]=p[b][0],a[b][1]=p[b][1]):(a[b][0]=Number.MAX_SAFE_INTEGER,a[b][1]=0);a.sort(Rf);const h=u.morphAttributes.position,v=u.morphAttributes.normal;let y=0;for(let b=0;b<8;b++){const w=a[b],M=w[0],C=w[1];M!==Number.MAX_SAFE_INTEGER&&C?(h&&u.getAttribute("morphTarget"+b)!==h[M]&&u.setAttribute("morphTarget"+b,h[M]),v&&u.getAttribute("morphNormal"+b)!==v[M]&&u.setAttribute("morphNormal"+b,v[M]),i[b]=C,y+=C):(h&&u.hasAttribute("morphTarget"+b)===!0&&u.deleteAttribute("morphTarget"+b),v&&u.hasAttribute("morphNormal"+b)===!0&&u.deleteAttribute("morphNormal"+b),i[b]=0)}const g=u.morphTargetsRelative?1:1-y;f.getUniforms().setValue(s,"morphTargetBaseInfluence",g),f.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function zf(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,d=e.get(l,u);return i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),t.update(l.instanceMatrix,34962),l.instanceColor!==null&&t.update(l.instanceColor,34962)),d}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const Wl=new Bt,ql=new Ol,Xl=new _u,$l=new Gl,Ao=[],Co=[],Lo=new Float32Array(16),Po=new Float32Array(9),Ro=new Float32Array(4);function Ci(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Ao[i];if(r===void 0&&(r=new Float32Array(i),Ao[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function wt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function St(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Zr(s,e){let t=Co[e];t===void 0&&(t=new Int32Array(e),Co[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Ff(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Of(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;s.uniform2fv(this.addr,e),St(t,e)}}function Nf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;s.uniform3fv(this.addr,e),St(t,e)}}function kf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;s.uniform4fv(this.addr,e),St(t,e)}}function Uf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(wt(t,n))return;Ro.set(n),s.uniformMatrix2fv(this.addr,!1,Ro),St(t,n)}}function Bf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(wt(t,n))return;Po.set(n),s.uniformMatrix3fv(this.addr,!1,Po),St(t,n)}}function Gf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(wt(t,n))return;Lo.set(n),s.uniformMatrix4fv(this.addr,!1,Lo),St(t,n)}}function Vf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Hf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;s.uniform2iv(this.addr,e),St(t,e)}}function Wf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;s.uniform3iv(this.addr,e),St(t,e)}}function qf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;s.uniform4iv(this.addr,e),St(t,e)}}function Xf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function $f(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;s.uniform2uiv(this.addr,e),St(t,e)}}function jf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;s.uniform3uiv(this.addr,e),St(t,e)}}function Yf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;s.uniform4uiv(this.addr,e),St(t,e)}}function Zf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2D(e||Wl,i)}function Jf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Xl,i)}function Kf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||$l,i)}function Qf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ql,i)}function ep(s){switch(s){case 5126:return Ff;case 35664:return Of;case 35665:return Nf;case 35666:return kf;case 35674:return Uf;case 35675:return Bf;case 35676:return Gf;case 5124:case 35670:return Vf;case 35667:case 35671:return Hf;case 35668:case 35672:return Wf;case 35669:case 35673:return qf;case 5125:return Xf;case 36294:return $f;case 36295:return jf;case 36296:return Yf;case 35678:case 36198:case 36298:case 36306:case 35682:return Zf;case 35679:case 36299:case 36307:return Jf;case 35680:case 36300:case 36308:case 36293:return Kf;case 36289:case 36303:case 36311:case 36292:return Qf}}function tp(s,e){s.uniform1fv(this.addr,e)}function np(s,e){const t=Ci(e,this.size,2);s.uniform2fv(this.addr,t)}function ip(s,e){const t=Ci(e,this.size,3);s.uniform3fv(this.addr,t)}function rp(s,e){const t=Ci(e,this.size,4);s.uniform4fv(this.addr,t)}function sp(s,e){const t=Ci(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ap(s,e){const t=Ci(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function op(s,e){const t=Ci(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function lp(s,e){s.uniform1iv(this.addr,e)}function cp(s,e){s.uniform2iv(this.addr,e)}function up(s,e){s.uniform3iv(this.addr,e)}function dp(s,e){s.uniform4iv(this.addr,e)}function hp(s,e){s.uniform1uiv(this.addr,e)}function fp(s,e){s.uniform2uiv(this.addr,e)}function pp(s,e){s.uniform3uiv(this.addr,e)}function mp(s,e){s.uniform4uiv(this.addr,e)}function gp(s,e,t){const n=this.cache,i=e.length,r=Zr(t,i);wt(n,r)||(s.uniform1iv(this.addr,r),St(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Wl,r[o])}function xp(s,e,t){const n=this.cache,i=e.length,r=Zr(t,i);wt(n,r)||(s.uniform1iv(this.addr,r),St(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Xl,r[o])}function vp(s,e,t){const n=this.cache,i=e.length,r=Zr(t,i);wt(n,r)||(s.uniform1iv(this.addr,r),St(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||$l,r[o])}function yp(s,e,t){const n=this.cache,i=e.length,r=Zr(t,i);wt(n,r)||(s.uniform1iv(this.addr,r),St(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ql,r[o])}function _p(s){switch(s){case 5126:return tp;case 35664:return np;case 35665:return ip;case 35666:return rp;case 35674:return sp;case 35675:return ap;case 35676:return op;case 5124:case 35670:return lp;case 35667:case 35671:return cp;case 35668:case 35672:return up;case 35669:case 35673:return dp;case 5125:return hp;case 36294:return fp;case 36295:return pp;case 36296:return mp;case 35678:case 36198:case 36298:case 36306:case 35682:return gp;case 35679:case 36299:case 36307:return xp;case 35680:case 36300:case 36308:case 36293:return vp;case 36289:case 36303:case 36311:case 36292:return yp}}class bp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.setValue=ep(t.type)}}class wp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.size=t.size,this.setValue=_p(t.type)}}class Sp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Os=/(\w+)(\])?(\[|\.)?/g;function Do(s,e){s.seq.push(e),s.map[e.id]=e}function Mp(s,e,t){const n=s.name,i=n.length;for(Os.lastIndex=0;;){const r=Os.exec(n),o=Os.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Do(t,c===void 0?new bp(a,s,e):new wp(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Sp(a),Do(t,d)),t=d}}}class kr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,35718);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Mp(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Io(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}let Ep=0;function Tp(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Ap(s){switch(s){case $n:return["Linear","( value )"];case ct:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",s),["Linear","( value )"]}}function zo(s,e,t){const n=s.getShaderParameter(e,35713),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Tp(s.getShaderSource(e),o)}else return i}function Cp(s,e){const t=Ap(e);return"vec4 "+s+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function Lp(s,e){let t;switch(e){case zc:t="Linear";break;case Fc:t="Reinhard";break;case Oc:t="OptimizedCineon";break;case Nc:t="ACESFilmic";break;case kc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Pp(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.tangentSpaceNormalMap||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ui).join(`
`)}function Rp(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dp(s,e){const t={},n=s.getProgramParameter(e,35721);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===35674&&(a=2),r.type===35675&&(a=3),r.type===35676&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ui(s){return s!==""}function Fo(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Oo(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ip=/^[ \t]*#include +<([\w\d./]+)>/gm;function ia(s){return s.replace(Ip,zp)}function zp(s,e){const t=Qe[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return ia(t)}const Fp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function No(s){return s.replace(Fp,Op)}function Op(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ko(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Np(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Al?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===hc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ni&&(e="SHADOWMAP_TYPE_VSM"),e}function kp(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Mi:case Ei:e="ENVMAP_TYPE_CUBE";break;case $r:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Up(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ei:e="ENVMAP_MODE_REFRACTION";break}return e}function Bp(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ha:e="ENVMAP_BLENDING_MULTIPLY";break;case Dc:e="ENVMAP_BLENDING_MIX";break;case Ic:e="ENVMAP_BLENDING_ADD";break}return e}function Gp(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Vp(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Np(t),c=kp(t),u=Up(t),d=Bp(t),f=Gp(t),m=t.isWebGL2?"":Pp(t),x=Rp(r),p=i.createProgram();let h,v,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=[x].filter(Ui).join(`
`),h.length>0&&(h+=`
`),v=[m,x].filter(Ui).join(`
`),v.length>0&&(v+=`
`)):(h=[ko(t),"#define SHADER_NAME "+t.shaderName,x,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ui).join(`
`),v=[m,ko(t),"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_n?"#define TONE_MAPPING":"",t.toneMapping!==_n?Qe.tonemapping_pars_fragment:"",t.toneMapping!==_n?Lp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.encodings_pars_fragment,Cp("linearToOutputTexel",t.outputEncoding),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ui).join(`
`)),o=ia(o),o=Fo(o,t),o=Oo(o,t),a=ia(a),a=Fo(a,t),a=Oo(a,t),o=No(o),a=No(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,h=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,v=["#define varying in",t.glslVersion===oo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=y+h+o,b=y+v+a,w=Io(i,35633,g),M=Io(i,35632,b);if(i.attachShader(p,w),i.attachShader(p,M),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p),s.debug.checkShaderErrors){const E=i.getProgramInfoLog(p).trim(),A=i.getShaderInfoLog(w).trim(),z=i.getShaderInfoLog(M).trim();let B=!0,R=!0;if(i.getProgramParameter(p,35714)===!1){B=!1;const P=zo(i,w,"vertex"),I=zo(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,35715)+`

Program Info Log: `+E+`
`+P+`
`+I)}else E!==""?console.warn("THREE.WebGLProgram: Program Info Log:",E):(A===""||z==="")&&(R=!1);R&&(this.diagnostics={runnable:B,programLog:E,vertexShader:{log:A,prefix:h},fragmentShader:{log:z,prefix:v}})}i.deleteShader(w),i.deleteShader(M);let C;this.getUniforms=function(){return C===void 0&&(C=new kr(i,p)),C};let _;return this.getAttributes=function(){return _===void 0&&(_=Dp(i,p)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.name=t.shaderName,this.id=Ep++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=M,this}let Hp=0;class Wp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new qp(e),t.set(e,n)),n}}class qp{constructor(e){this.id=Hp++,this.code=e,this.usedTimes=0}}function Xp(s,e,t,n,i,r,o){const a=new ma,l=new Wp,c=[],u=i.isWebGL2,d=i.logarithmicDepthBuffer,f=i.vertexTextures;let m=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_,E,A,z,B){const R=z.fog,P=B.geometry,I=_.isMeshStandardMaterial?z.environment:null,k=(_.isMeshStandardMaterial?t:e).get(_.envMap||I),Y=k&&k.mapping===$r?k.image.height:null,$=x[_.type];_.precision!==null&&(m=i.getMaxPrecision(_.precision),m!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));const ce=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,se=ce!==void 0?ce.length:0;let Z=0;P.morphAttributes.position!==void 0&&(Z=1),P.morphAttributes.normal!==void 0&&(Z=2),P.morphAttributes.color!==void 0&&(Z=3);let W,oe,he,pe;if($){const Ne=Ht[$];W=Ne.vertexShader,oe=Ne.fragmentShader}else W=_.vertexShader,oe=_.fragmentShader,l.update(_),he=l.getVertexShaderID(_),pe=l.getFragmentShaderID(_);const V=s.getRenderTarget(),we=_.alphaTest>0,xe=_.clearcoat>0,Re=_.iridescence>0;return{isWebGL2:u,shaderID:$,shaderName:_.type,vertexShader:W,fragmentShader:oe,defines:_.defines,customVertexShaderID:he,customFragmentShaderID:pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,instancing:B.isInstancedMesh===!0,instancingColor:B.isInstancedMesh===!0&&B.instanceColor!==null,supportsVertexTextures:f,outputEncoding:V===null?s.outputEncoding:V.isXRRenderTarget===!0?V.texture.encoding:$n,map:!!_.map,matcap:!!_.matcap,envMap:!!k,envMapMode:k&&k.mapping,envMapCubeUVHeight:Y,lightMap:!!_.lightMap,aoMap:!!_.aoMap,emissiveMap:!!_.emissiveMap,bumpMap:!!_.bumpMap,normalMap:!!_.normalMap,objectSpaceNormalMap:_.normalMapType===iu,tangentSpaceNormalMap:_.normalMapType===fa,decodeVideoTexture:!!_.map&&_.map.isVideoTexture===!0&&_.map.encoding===ct,clearcoat:xe,clearcoatMap:xe&&!!_.clearcoatMap,clearcoatRoughnessMap:xe&&!!_.clearcoatRoughnessMap,clearcoatNormalMap:xe&&!!_.clearcoatNormalMap,iridescence:Re,iridescenceMap:Re&&!!_.iridescenceMap,iridescenceThicknessMap:Re&&!!_.iridescenceThicknessMap,displacementMap:!!_.displacementMap,roughnessMap:!!_.roughnessMap,metalnessMap:!!_.metalnessMap,specularMap:!!_.specularMap,specularIntensityMap:!!_.specularIntensityMap,specularColorMap:!!_.specularColorMap,opaque:_.transparent===!1&&_.blending===bi,alphaMap:!!_.alphaMap,alphaTest:we,gradientMap:!!_.gradientMap,sheen:_.sheen>0,sheenColorMap:!!_.sheenColorMap,sheenRoughnessMap:!!_.sheenRoughnessMap,transmission:_.transmission>0,transmissionMap:!!_.transmissionMap,thicknessMap:!!_.thicknessMap,combine:_.combine,vertexTangents:!!_.normalMap&&!!P.attributes.tangent,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,vertexUvs:!!_.map||!!_.bumpMap||!!_.normalMap||!!_.specularMap||!!_.alphaMap||!!_.emissiveMap||!!_.roughnessMap||!!_.metalnessMap||!!_.clearcoatMap||!!_.clearcoatRoughnessMap||!!_.clearcoatNormalMap||!!_.iridescenceMap||!!_.iridescenceThicknessMap||!!_.displacementMap||!!_.transmissionMap||!!_.thicknessMap||!!_.specularIntensityMap||!!_.specularColorMap||!!_.sheenColorMap||!!_.sheenRoughnessMap,uvsVertexOnly:!(_.map||_.bumpMap||_.normalMap||_.specularMap||_.alphaMap||_.emissiveMap||_.roughnessMap||_.metalnessMap||_.clearcoatNormalMap||_.iridescenceMap||_.iridescenceThicknessMap||_.transmission>0||_.transmissionMap||_.thicknessMap||_.specularIntensityMap||_.specularColorMap||_.sheen>0||_.sheenColorMap||_.sheenRoughnessMap)&&!!_.displacementMap,fog:!!R,useFog:_.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:!!_.flatShading,sizeAttenuation:_.sizeAttenuation,logarithmicDepthBuffer:d,skinning:B.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Z,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:_.toneMapped?s.toneMapping:_n,physicallyCorrectLights:s.physicallyCorrectLights,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===An,flipSided:_.side===Tt,useDepthPacking:!!_.depthPacking,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:_.extensions&&_.extensions.derivatives,extensionFragDepth:_.extensions&&_.extensions.fragDepth,extensionDrawBuffers:_.extensions&&_.extensions.drawBuffers,extensionShaderTextureLOD:_.extensions&&_.extensions.shaderTextureLOD,rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),customProgramCacheKey:_.customProgramCacheKey()}}function h(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const A in _.defines)E.push(A),E.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(v(E,_),y(E,_),E.push(s.outputEncoding)),E.push(_.customProgramCacheKey),E.join()}function v(_,E){_.push(E.precision),_.push(E.outputEncoding),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.combine),_.push(E.vertexUvs),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function y(_,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.map&&a.enable(4),E.matcap&&a.enable(5),E.envMap&&a.enable(6),E.lightMap&&a.enable(7),E.aoMap&&a.enable(8),E.emissiveMap&&a.enable(9),E.bumpMap&&a.enable(10),E.normalMap&&a.enable(11),E.objectSpaceNormalMap&&a.enable(12),E.tangentSpaceNormalMap&&a.enable(13),E.clearcoat&&a.enable(14),E.clearcoatMap&&a.enable(15),E.clearcoatRoughnessMap&&a.enable(16),E.clearcoatNormalMap&&a.enable(17),E.iridescence&&a.enable(18),E.iridescenceMap&&a.enable(19),E.iridescenceThicknessMap&&a.enable(20),E.displacementMap&&a.enable(21),E.specularMap&&a.enable(22),E.roughnessMap&&a.enable(23),E.metalnessMap&&a.enable(24),E.gradientMap&&a.enable(25),E.alphaMap&&a.enable(26),E.alphaTest&&a.enable(27),E.vertexColors&&a.enable(28),E.vertexAlphas&&a.enable(29),E.vertexUvs&&a.enable(30),E.vertexTangents&&a.enable(31),E.uvsVertexOnly&&a.enable(32),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.physicallyCorrectLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.specularIntensityMap&&a.enable(15),E.specularColorMap&&a.enable(16),E.transmission&&a.enable(17),E.transmissionMap&&a.enable(18),E.thicknessMap&&a.enable(19),E.sheen&&a.enable(20),E.sheenColorMap&&a.enable(21),E.sheenRoughnessMap&&a.enable(22),E.decodeVideoTexture&&a.enable(23),E.opaque&&a.enable(24),_.push(a.mask)}function g(_){const E=x[_.type];let A;if(E){const z=Ht[E];A=ga.clone(z.uniforms)}else A=_.uniforms;return A}function b(_,E){let A;for(let z=0,B=c.length;z<B;z++){const R=c[z];if(R.cacheKey===E){A=R,++A.usedTimes;break}}return A===void 0&&(A=new Vp(s,E,_,r),c.push(A)),A}function w(_){if(--_.usedTimes===0){const E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),_.destroy()}}function M(_){l.remove(_)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:g,acquireProgram:b,releaseProgram:w,releaseShaderCache:M,programs:c,dispose:C}}function $p(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function jp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Uo(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Bo(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d,f,m,x,p,h){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:m,groupOrder:x,renderOrder:d.renderOrder,z:p,group:h},s[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=m,v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=p,v.group=h),e++,v}function a(d,f,m,x,p,h){const v=o(d,f,m,x,p,h);m.transmission>0?n.push(v):m.transparent===!0?i.push(v):t.push(v)}function l(d,f,m,x,p,h){const v=o(d,f,m,x,p,h);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):t.unshift(v)}function c(d,f){t.length>1&&t.sort(d||jp),n.length>1&&n.sort(f||Uo),i.length>1&&i.sort(f||Uo)}function u(){for(let d=e,f=s.length;d<f;d++){const m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function Yp(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Bo,s.set(n,[o])):i>=r.length?(o=new Bo,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Zp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ze};break;case"SpotLight":t={position:new D,direction:new D,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function Jp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Kp=0;function Qp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function em(s,e){const t=new Zp,n=Jp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let u=0;u<9;u++)i.probe.push(new D);const r=new D,o=new ht,a=new ht;function l(u,d){let f=0,m=0,x=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let p=0,h=0,v=0,y=0,g=0,b=0,w=0,M=0,C=0,_=0;u.sort(Qp);const E=d!==!0?Math.PI:1;for(let z=0,B=u.length;z<B;z++){const R=u[z],P=R.color,I=R.intensity,k=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=P.r*I*E,m+=P.g*I*E,x+=P.b*I*E;else if(R.isLightProbe)for(let $=0;$<9;$++)i.probe[$].addScaledVector(R.sh.coefficients[$],I);else if(R.isDirectionalLight){const $=t.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity*E),R.castShadow){const ce=R.shadow,se=n.get(R);se.shadowBias=ce.bias,se.shadowNormalBias=ce.normalBias,se.shadowRadius=ce.radius,se.shadowMapSize=ce.mapSize,i.directionalShadow[p]=se,i.directionalShadowMap[p]=Y,i.directionalShadowMatrix[p]=R.shadow.matrix,b++}i.directional[p]=$,p++}else if(R.isSpotLight){const $=t.get(R);$.position.setFromMatrixPosition(R.matrixWorld),$.color.copy(P).multiplyScalar(I*E),$.distance=k,$.coneCos=Math.cos(R.angle),$.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),$.decay=R.decay,i.spot[v]=$;const ce=R.shadow;if(R.map&&(i.spotLightMap[C]=R.map,C++,ce.updateMatrices(R),R.castShadow&&_++),i.spotLightMatrix[v]=ce.matrix,R.castShadow){const se=n.get(R);se.shadowBias=ce.bias,se.shadowNormalBias=ce.normalBias,se.shadowRadius=ce.radius,se.shadowMapSize=ce.mapSize,i.spotShadow[v]=se,i.spotShadowMap[v]=Y,M++}v++}else if(R.isRectAreaLight){const $=t.get(R);$.color.copy(P).multiplyScalar(I),$.halfWidth.set(R.width*.5,0,0),$.halfHeight.set(0,R.height*.5,0),i.rectArea[y]=$,y++}else if(R.isPointLight){const $=t.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity*E),$.distance=R.distance,$.decay=R.decay,R.castShadow){const ce=R.shadow,se=n.get(R);se.shadowBias=ce.bias,se.shadowNormalBias=ce.normalBias,se.shadowRadius=ce.radius,se.shadowMapSize=ce.mapSize,se.shadowCameraNear=ce.camera.near,se.shadowCameraFar=ce.camera.far,i.pointShadow[h]=se,i.pointShadowMap[h]=Y,i.pointShadowMatrix[h]=R.shadow.matrix,w++}i.point[h]=$,h++}else if(R.isHemisphereLight){const $=t.get(R);$.skyColor.copy(R.color).multiplyScalar(I*E),$.groundColor.copy(R.groundColor).multiplyScalar(I*E),i.hemi[g]=$,g++}}y>0&&(e.isWebGL2||s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=m,i.ambient[2]=x;const A=i.hash;(A.directionalLength!==p||A.pointLength!==h||A.spotLength!==v||A.rectAreaLength!==y||A.hemiLength!==g||A.numDirectionalShadows!==b||A.numPointShadows!==w||A.numSpotShadows!==M||A.numSpotMaps!==C)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=y,i.point.length=h,i.hemi.length=g,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=M+C-_,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=_,A.directionalLength=p,A.pointLength=h,A.spotLength=v,A.rectAreaLength=y,A.hemiLength=g,A.numDirectionalShadows=b,A.numPointShadows=w,A.numSpotShadows=M,A.numSpotMaps=C,i.version=Kp++)}function c(u,d){let f=0,m=0,x=0,p=0,h=0;const v=d.matrixWorldInverse;for(let y=0,g=u.length;y<g;y++){const b=u[y];if(b.isDirectionalLight){const w=i.directional[f];w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(v),f++}else if(b.isSpotLight){const w=i.spot[x];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(v),w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(v),x++}else if(b.isRectAreaLight){const w=i.rectArea[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(v),a.identity(),o.copy(b.matrixWorld),o.premultiply(v),a.extractRotation(o),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),p++}else if(b.isPointLight){const w=i.point[m];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(v),m++}else if(b.isHemisphereLight){const w=i.hemi[h];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(v),h++}}}return{setup:l,setupView:c,state:i}}function Go(s,e){const t=new em(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(d){n.push(d)}function a(d){i.push(d)}function l(d){t.setup(n,d)}function c(d){t.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function tm(s,e){let t=new WeakMap;function n(r,o=0){const a=t.get(r);let l;return a===void 0?(l=new Go(s,e),t.set(r,[l])):o>=a.length?(l=new Go(s,e),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}class nm extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class im extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new D,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const rm=`void main() {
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
}`;function am(s,e,t){let n=new xa;const i=new be,r=new be,o=new it,a=new nm({depthPacking:nu}),l=new im,c={},u=t.maxTextureSize,d={0:Tt,1:qn,2:An},f=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:rm,fragmentShader:sm}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const x=new dt;x.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new Ye(x,f),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al,this.render=function(b,w,M){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||b.length===0)return;const C=s.getRenderTarget(),_=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),A=s.state;A.setBlending(Cn),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);for(let z=0,B=b.length;z<B;z++){const R=b[z],P=R.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",R,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;i.copy(P.mapSize);const I=P.getFrameExtents();if(i.multiply(I),r.copy(P.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/I.x),i.x=r.x*I.x,P.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/I.y),i.y=r.y*I.y,P.mapSize.y=r.y)),P.map===null){const Y=this.type!==Ni?{minFilter:kt,magFilter:kt}:{};P.map=new jn(i.x,i.y,Y),P.map.texture.name=R.name+".shadowMap",P.camera.updateProjectionMatrix()}s.setRenderTarget(P.map),s.clear();const k=P.getViewportCount();for(let Y=0;Y<k;Y++){const $=P.getViewport(Y);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),A.viewport(o),P.updateMatrices(R,Y),n=P.getFrustum(),g(w,M,P.camera,R,this.type)}P.isPointLightShadow!==!0&&this.type===Ni&&v(P,M),P.needsUpdate=!1}h.needsUpdate=!1,s.setRenderTarget(C,_,E)};function v(b,w){const M=e.update(p);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new jn(i.x,i.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(w,null,M,f,p,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(w,null,M,m,p,null)}function y(b,w,M,C,_,E){let A=null;const z=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(z!==void 0)A=z;else if(A=M.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const B=A.uuid,R=w.uuid;let P=c[B];P===void 0&&(P={},c[B]=P);let I=P[R];I===void 0&&(I=A.clone(),P[R]=I),A=I}return A.visible=w.visible,A.wireframe=w.wireframe,E===Ni?A.side=w.shadowSide!==null?w.shadowSide:w.side:A.side=w.shadowSide!==null?w.shadowSide:d[w.side],A.alphaMap=w.alphaMap,A.alphaTest=w.alphaTest,A.map=w.map,A.clipShadows=w.clipShadows,A.clippingPlanes=w.clippingPlanes,A.clipIntersection=w.clipIntersection,A.displacementMap=w.displacementMap,A.displacementScale=w.displacementScale,A.displacementBias=w.displacementBias,A.wireframeLinewidth=w.wireframeLinewidth,A.linewidth=w.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(A.referencePosition.setFromMatrixPosition(M.matrixWorld),A.nearDistance=C,A.farDistance=_),A}function g(b,w,M,C,_){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&_===Ni)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);const z=e.update(b),B=b.material;if(Array.isArray(B)){const R=z.groups;for(let P=0,I=R.length;P<I;P++){const k=R[P],Y=B[k.materialIndex];if(Y&&Y.visible){const $=y(b,Y,C,M.near,M.far,_);s.renderBufferDirect(M,null,z,$,b,k)}}}else if(B.visible){const R=y(b,B,C,M.near,M.far,_);s.renderBufferDirect(M,null,z,R,b,null)}}const A=b.children;for(let z=0,B=A.length;z<B;z++)g(A[z],w,M,C,_)}}function om(s,e,t){const n=t.isWebGL2;function i(){let U=!1;const O=new it;let G=null;const ee=new it(0,0,0,0);return{setMask:function(ge){G!==ge&&!U&&(s.colorMask(ge,ge,ge,ge),G=ge)},setLocked:function(ge){U=ge},setClear:function(ge,Se,Xe,tt,st){st===!0&&(ge*=tt,Se*=tt,Xe*=tt),O.set(ge,Se,Xe,tt),ee.equals(O)===!1&&(s.clearColor(ge,Se,Xe,tt),ee.copy(O))},reset:function(){U=!1,G=null,ee.set(-1,0,0,0)}}}function r(){let U=!1,O=null,G=null,ee=null;return{setTest:function(ge){ge?we(2929):xe(2929)},setMask:function(ge){O!==ge&&!U&&(s.depthMask(ge),O=ge)},setFunc:function(ge){if(G!==ge){switch(ge){case Ec:s.depthFunc(512);break;case Tc:s.depthFunc(519);break;case Ac:s.depthFunc(513);break;case Zs:s.depthFunc(515);break;case Cc:s.depthFunc(514);break;case Lc:s.depthFunc(518);break;case Pc:s.depthFunc(516);break;case Rc:s.depthFunc(517);break;default:s.depthFunc(515)}G=ge}},setLocked:function(ge){U=ge},setClear:function(ge){ee!==ge&&(s.clearDepth(ge),ee=ge)},reset:function(){U=!1,O=null,G=null,ee=null}}}function o(){let U=!1,O=null,G=null,ee=null,ge=null,Se=null,Xe=null,tt=null,st=null;return{setTest:function(Ke){U||(Ke?we(2960):xe(2960))},setMask:function(Ke){O!==Ke&&!U&&(s.stencilMask(Ke),O=Ke)},setFunc:function(Ke,ft,nt){(G!==Ke||ee!==ft||ge!==nt)&&(s.stencilFunc(Ke,ft,nt),G=Ke,ee=ft,ge=nt)},setOp:function(Ke,ft,nt){(Se!==Ke||Xe!==ft||tt!==nt)&&(s.stencilOp(Ke,ft,nt),Se=Ke,Xe=ft,tt=nt)},setLocked:function(Ke){U=Ke},setClear:function(Ke){st!==Ke&&(s.clearStencil(Ke),st=Ke)},reset:function(){U=!1,O=null,G=null,ee=null,ge=null,Se=null,Xe=null,tt=null,st=null}}}const a=new i,l=new r,c=new o,u=new WeakMap,d=new WeakMap;let f={},m={},x=new WeakMap,p=[],h=null,v=!1,y=null,g=null,b=null,w=null,M=null,C=null,_=null,E=!1,A=null,z=null,B=null,R=null,P=null;const I=s.getParameter(35661);let k=!1,Y=0;const $=s.getParameter(7938);$.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec($)[1]),k=Y>=1):$.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),k=Y>=2);let ce=null,se={};const Z=s.getParameter(3088),W=s.getParameter(2978),oe=new it().fromArray(Z),he=new it().fromArray(W);function pe(U,O,G){const ee=new Uint8Array(4),ge=s.createTexture();s.bindTexture(U,ge),s.texParameteri(U,10241,9728),s.texParameteri(U,10240,9728);for(let Se=0;Se<G;Se++)s.texImage2D(O+Se,0,6408,1,1,0,6408,5121,ee);return ge}const V={};V[3553]=pe(3553,3553,1),V[34067]=pe(34067,34069,6),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),we(2929),l.setFunc(Zs),me(!1),ke(za),we(2884),ve(Cn);function we(U){f[U]!==!0&&(s.enable(U),f[U]=!0)}function xe(U){f[U]!==!1&&(s.disable(U),f[U]=!1)}function Re(U,O){return m[U]!==O?(s.bindFramebuffer(U,O),m[U]=O,n&&(U===36009&&(m[36160]=O),U===36160&&(m[36009]=O)),!0):!1}function _e(U,O){let G=p,ee=!1;if(U)if(G=x.get(O),G===void 0&&(G=[],x.set(O,G)),U.isWebGLMultipleRenderTargets){const ge=U.texture;if(G.length!==ge.length||G[0]!==36064){for(let Se=0,Xe=ge.length;Se<Xe;Se++)G[Se]=36064+Se;G.length=ge.length,ee=!0}}else G[0]!==36064&&(G[0]=36064,ee=!0);else G[0]!==1029&&(G[0]=1029,ee=!0);ee&&(t.isWebGL2?s.drawBuffers(G):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(G))}function Ne(U){return h!==U?(s.useProgram(U),h=U,!0):!1}const K={[gi]:32774,[pc]:32778,[mc]:32779};if(n)K[Na]=32775,K[ka]=32776;else{const U=e.get("EXT_blend_minmax");U!==null&&(K[Na]=U.MIN_EXT,K[ka]=U.MAX_EXT)}const J={[gc]:0,[xc]:1,[vc]:768,[Cl]:770,[Mc]:776,[wc]:774,[_c]:772,[yc]:769,[Ll]:771,[Sc]:775,[bc]:773};function ve(U,O,G,ee,ge,Se,Xe,tt){if(U===Cn){v===!0&&(xe(3042),v=!1);return}if(v===!1&&(we(3042),v=!0),U!==fc){if(U!==y||tt!==E){if((g!==gi||M!==gi)&&(s.blendEquation(32774),g=gi,M=gi),tt)switch(U){case bi:s.blendFuncSeparate(1,771,1,771);break;case cn:s.blendFunc(1,1);break;case Fa:s.blendFuncSeparate(0,769,0,1);break;case Oa:s.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case bi:s.blendFuncSeparate(770,771,1,771);break;case cn:s.blendFunc(770,1);break;case Fa:s.blendFuncSeparate(0,769,0,1);break;case Oa:s.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,w=null,C=null,_=null,y=U,E=tt}return}ge=ge||O,Se=Se||G,Xe=Xe||ee,(O!==g||ge!==M)&&(s.blendEquationSeparate(K[O],K[ge]),g=O,M=ge),(G!==b||ee!==w||Se!==C||Xe!==_)&&(s.blendFuncSeparate(J[G],J[ee],J[Se],J[Xe]),b=G,w=ee,C=Se,_=Xe),y=U,E=!1}function Me(U,O){U.side===An?xe(2884):we(2884);let G=U.side===Tt;O&&(G=!G),me(G),U.blending===bi&&U.transparent===!1?ve(Cn):ve(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),a.setMask(U.colorWrite);const ee=U.stencilWrite;c.setTest(ee),ee&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),fe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?we(32926):xe(32926)}function me(U){A!==U&&(U?s.frontFace(2304):s.frontFace(2305),A=U)}function ke(U){U!==uc?(we(2884),U!==z&&(U===za?s.cullFace(1029):U===dc?s.cullFace(1028):s.cullFace(1032))):xe(2884),z=U}function Fe(U){U!==B&&(k&&s.lineWidth(U),B=U)}function fe(U,O,G){U?(we(32823),(R!==O||P!==G)&&(s.polygonOffset(O,G),R=O,P=G)):xe(32823)}function De(U){U?we(3089):xe(3089)}function Ve(U){U===void 0&&(U=33984+I-1),ce!==U&&(s.activeTexture(U),ce=U)}function L(U,O,G){G===void 0&&(ce===null?G=33984+I-1:G=ce);let ee=se[G];ee===void 0&&(ee={type:void 0,texture:void 0},se[G]=ee),(ee.type!==U||ee.texture!==O)&&(ce!==G&&(s.activeTexture(G),ce=G),s.bindTexture(U,O||V[U]),ee.type=U,ee.texture=O)}function S(){const U=se[ce];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function F(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(U){oe.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),oe.copy(U))}function Ce(U){he.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),he.copy(U))}function He(U,O){let G=d.get(O);G===void 0&&(G=new WeakMap,d.set(O,G));let ee=G.get(U);ee===void 0&&(ee=s.getUniformBlockIndex(O,U.name),G.set(U,ee))}function je(U,O){const ee=d.get(O).get(U);u.get(O)!==ee&&(s.uniformBlockBinding(O,ee,U.__bindingPointIndex),u.set(O,ee))}function rt(){s.disable(3042),s.disable(2884),s.disable(2929),s.disable(32823),s.disable(3089),s.disable(2960),s.disable(32926),s.blendEquation(32774),s.blendFunc(1,0),s.blendFuncSeparate(1,0,1,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(513),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(519,0,4294967295),s.stencilOp(7680,7680,7680),s.clearStencil(0),s.cullFace(1029),s.frontFace(2305),s.polygonOffset(0,0),s.activeTexture(33984),s.bindFramebuffer(36160,null),n===!0&&(s.bindFramebuffer(36009,null),s.bindFramebuffer(36008,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},ce=null,se={},m={},x=new WeakMap,p=[],h=null,v=!1,y=null,g=null,b=null,w=null,M=null,C=null,_=null,E=!1,A=null,z=null,B=null,R=null,P=null,oe.set(0,0,s.canvas.width,s.canvas.height),he.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:we,disable:xe,bindFramebuffer:Re,drawBuffers:_e,useProgram:Ne,setBlending:ve,setMaterial:Me,setFlipSided:me,setCullFace:ke,setLineWidth:Fe,setPolygonOffset:fe,setScissorTest:De,activeTexture:Ve,bindTexture:L,unbindTexture:S,compressedTexImage2D:j,compressedTexImage3D:ue,texImage2D:Pe,texImage3D:Le,updateUBOMapping:He,uniformBlockBinding:je,texStorage2D:Q,texStorage3D:Te,texSubImage2D:le,texSubImage3D:de,compressedTexSubImage2D:F,compressedTexSubImage3D:te,scissor:Ie,viewport:Ce,reset:rt}}function lm(s,e,t,n,i,r,o){const a=i.isWebGL2,l=i.maxTextures,c=i.maxCubemapSize,u=i.maxTextureSize,d=i.maxSamples,f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new WeakMap;let p;const h=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(L,S){return v?new OffscreenCanvas(L,S):ji("canvas")}function g(L,S,j,ue){let le=1;if((L.width>ue||L.height>ue)&&(le=ue/Math.max(L.width,L.height)),le<1||S===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){const de=S?Wr:Math.floor,F=de(le*L.width),te=de(le*L.height);p===void 0&&(p=y(F,te));const Q=j?y(F,te):p;return Q.width=F,Q.height=te,Q.getContext("2d").drawImage(L,0,0,F,te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+F+"x"+te+")."),Q}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L;return L}function b(L){return na(L.width)&&na(L.height)}function w(L){return a?!1:L.wrapS!==rn||L.wrapT!==rn||L.minFilter!==kt&&L.minFilter!==Kt}function M(L,S){return L.generateMipmaps&&S&&L.minFilter!==kt&&L.minFilter!==Kt}function C(L){s.generateMipmap(L)}function _(L,S,j,ue,le=!1){if(a===!1)return S;if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let de=S;return S===6403&&(j===5126&&(de=33326),j===5131&&(de=33325),j===5121&&(de=33321)),S===33319&&(j===5126&&(de=33328),j===5131&&(de=33327),j===5121&&(de=33323)),S===6408&&(j===5126&&(de=34836),j===5131&&(de=34842),j===5121&&(de=ue===ct&&le===!1?35907:32856),j===32819&&(de=32854),j===32820&&(de=32855)),(de===33325||de===33326||de===33327||de===33328||de===34842||de===34836)&&e.get("EXT_color_buffer_float"),de}function E(L,S,j){return M(L,j)===!0||L.isFramebufferTexture&&L.minFilter!==kt&&L.minFilter!==Kt?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function A(L){return L===kt||L===Ua||L===ls?9728:9729}function z(L){const S=L.target;S.removeEventListener("dispose",z),R(S),S.isVideoTexture&&x.delete(S)}function B(L){const S=L.target;S.removeEventListener("dispose",B),I(S)}function R(L){const S=n.get(L);if(S.__webglInit===void 0)return;const j=L.source,ue=h.get(j);if(ue){const le=ue[S.__cacheKey];le.usedTimes--,le.usedTimes===0&&P(L),Object.keys(ue).length===0&&h.delete(j)}n.remove(L)}function P(L){const S=n.get(L);s.deleteTexture(S.__webglTexture);const j=L.source,ue=h.get(j);delete ue[S.__cacheKey],o.memory.textures--}function I(L){const S=L.texture,j=n.get(L),ue=n.get(S);if(ue.__webglTexture!==void 0&&(s.deleteTexture(ue.__webglTexture),o.memory.textures--),L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++)s.deleteFramebuffer(j.__webglFramebuffer[le]),j.__webglDepthbuffer&&s.deleteRenderbuffer(j.__webglDepthbuffer[le]);else{if(s.deleteFramebuffer(j.__webglFramebuffer),j.__webglDepthbuffer&&s.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&s.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let le=0;le<j.__webglColorRenderbuffer.length;le++)j.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(j.__webglColorRenderbuffer[le]);j.__webglDepthRenderbuffer&&s.deleteRenderbuffer(j.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let le=0,de=S.length;le<de;le++){const F=n.get(S[le]);F.__webglTexture&&(s.deleteTexture(F.__webglTexture),o.memory.textures--),n.remove(S[le])}n.remove(S),n.remove(L)}let k=0;function Y(){k=0}function $(){const L=k;return L>=l&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l),k+=1,L}function ce(L){const S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.encoding),S.join()}function se(L,S){const j=n.get(L);if(L.isVideoTexture&&De(L),L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){const ue=L.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xe(j,L,S);return}}t.bindTexture(3553,j.__webglTexture,33984+S)}function Z(L,S){const j=n.get(L);if(L.version>0&&j.__version!==L.version){xe(j,L,S);return}t.bindTexture(35866,j.__webglTexture,33984+S)}function W(L,S){const j=n.get(L);if(L.version>0&&j.__version!==L.version){xe(j,L,S);return}t.bindTexture(32879,j.__webglTexture,33984+S)}function oe(L,S){const j=n.get(L);if(L.version>0&&j.__version!==L.version){Re(j,L,S);return}t.bindTexture(34067,j.__webglTexture,33984+S)}const he={[Ks]:10497,[rn]:33071,[Qs]:33648},pe={[kt]:9728,[Ua]:9984,[ls]:9986,[Kt]:9729,[Uc]:9985,[qi]:9987};function V(L,S,j){if(j?(s.texParameteri(L,10242,he[S.wrapS]),s.texParameteri(L,10243,he[S.wrapT]),(L===32879||L===35866)&&s.texParameteri(L,32882,he[S.wrapR]),s.texParameteri(L,10240,pe[S.magFilter]),s.texParameteri(L,10241,pe[S.minFilter])):(s.texParameteri(L,10242,33071),s.texParameteri(L,10243,33071),(L===32879||L===35866)&&s.texParameteri(L,32882,33071),(S.wrapS!==rn||S.wrapT!==rn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(L,10240,A(S.magFilter)),s.texParameteri(L,10241,A(S.minFilter)),S.minFilter!==kt&&S.minFilter!==Kt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const ue=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===kt||S.minFilter!==ls&&S.minFilter!==qi||S.type===Gn&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===Xi&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(s.texParameterf(L,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function we(L,S){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",z));const ue=S.source;let le=h.get(ue);le===void 0&&(le={},h.set(ue,le));const de=ce(S);if(de!==L.__cacheKey){le[de]===void 0&&(le[de]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),le[de].usedTimes++;const F=le[L.__cacheKey];F!==void 0&&(le[L.__cacheKey].usedTimes--,F.usedTimes===0&&P(S)),L.__cacheKey=de,L.__webglTexture=le[de].texture}return j}function xe(L,S,j){let ue=3553;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ue=35866),S.isData3DTexture&&(ue=32879);const le=we(L,S),de=S.source;t.bindTexture(ue,L.__webglTexture,33984+j);const F=n.get(de);if(de.version!==F.__version||le===!0){t.activeTexture(33984+j),s.pixelStorei(37440,S.flipY),s.pixelStorei(37441,S.premultiplyAlpha),s.pixelStorei(3317,S.unpackAlignment),s.pixelStorei(37443,0);const te=w(S)&&b(S.image)===!1;let Q=g(S.image,te,!1,u);Q=Ve(S,Q);const Te=b(Q)||a,Pe=r.convert(S.format,S.encoding);let Le=r.convert(S.type),Ie=_(S.internalFormat,Pe,Le,S.encoding,S.isVideoTexture);V(ue,S,Te);let Ce;const He=S.mipmaps,je=a&&S.isVideoTexture!==!0,rt=F.__version===void 0||le===!0,U=E(S,Q,Te);if(S.isDepthTexture)Ie=6402,a?S.type===Gn?Ie=36012:S.type===Bn?Ie=33190:S.type===wi?Ie=35056:Ie=33189:S.type===Gn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Vn&&Ie===6402&&S.type!==Rl&&S.type!==Bn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Bn,Le=r.convert(S.type)),S.format===Ti&&Ie===6402&&(Ie=34041,S.type!==wi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=wi,Le=r.convert(S.type))),rt&&(je?t.texStorage2D(3553,1,Ie,Q.width,Q.height):t.texImage2D(3553,0,Ie,Q.width,Q.height,0,Pe,Le,null));else if(S.isDataTexture)if(He.length>0&&Te){je&&rt&&t.texStorage2D(3553,U,Ie,He[0].width,He[0].height);for(let O=0,G=He.length;O<G;O++)Ce=He[O],je?t.texSubImage2D(3553,O,0,0,Ce.width,Ce.height,Pe,Le,Ce.data):t.texImage2D(3553,O,Ie,Ce.width,Ce.height,0,Pe,Le,Ce.data);S.generateMipmaps=!1}else je?(rt&&t.texStorage2D(3553,U,Ie,Q.width,Q.height),t.texSubImage2D(3553,0,0,0,Q.width,Q.height,Pe,Le,Q.data)):t.texImage2D(3553,0,Ie,Q.width,Q.height,0,Pe,Le,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){je&&rt&&t.texStorage3D(35866,U,Ie,He[0].width,He[0].height,Q.depth);for(let O=0,G=He.length;O<G;O++)Ce=He[O],S.format!==sn?Pe!==null?je?t.compressedTexSubImage3D(35866,O,0,0,0,Ce.width,Ce.height,Q.depth,Pe,Ce.data,0,0):t.compressedTexImage3D(35866,O,Ie,Ce.width,Ce.height,Q.depth,0,Ce.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?t.texSubImage3D(35866,O,0,0,0,Ce.width,Ce.height,Q.depth,Pe,Le,Ce.data):t.texImage3D(35866,O,Ie,Ce.width,Ce.height,Q.depth,0,Pe,Le,Ce.data)}else{je&&rt&&t.texStorage2D(3553,U,Ie,He[0].width,He[0].height);for(let O=0,G=He.length;O<G;O++)Ce=He[O],S.format!==sn?Pe!==null?je?t.compressedTexSubImage2D(3553,O,0,0,Ce.width,Ce.height,Pe,Ce.data):t.compressedTexImage2D(3553,O,Ie,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?t.texSubImage2D(3553,O,0,0,Ce.width,Ce.height,Pe,Le,Ce.data):t.texImage2D(3553,O,Ie,Ce.width,Ce.height,0,Pe,Le,Ce.data)}else if(S.isDataArrayTexture)je?(rt&&t.texStorage3D(35866,U,Ie,Q.width,Q.height,Q.depth),t.texSubImage3D(35866,0,0,0,0,Q.width,Q.height,Q.depth,Pe,Le,Q.data)):t.texImage3D(35866,0,Ie,Q.width,Q.height,Q.depth,0,Pe,Le,Q.data);else if(S.isData3DTexture)je?(rt&&t.texStorage3D(32879,U,Ie,Q.width,Q.height,Q.depth),t.texSubImage3D(32879,0,0,0,0,Q.width,Q.height,Q.depth,Pe,Le,Q.data)):t.texImage3D(32879,0,Ie,Q.width,Q.height,Q.depth,0,Pe,Le,Q.data);else if(S.isFramebufferTexture){if(rt)if(je)t.texStorage2D(3553,U,Ie,Q.width,Q.height);else{let O=Q.width,G=Q.height;for(let ee=0;ee<U;ee++)t.texImage2D(3553,ee,Ie,O,G,0,Pe,Le,null),O>>=1,G>>=1}}else if(He.length>0&&Te){je&&rt&&t.texStorage2D(3553,U,Ie,He[0].width,He[0].height);for(let O=0,G=He.length;O<G;O++)Ce=He[O],je?t.texSubImage2D(3553,O,0,0,Pe,Le,Ce):t.texImage2D(3553,O,Ie,Pe,Le,Ce);S.generateMipmaps=!1}else je?(rt&&t.texStorage2D(3553,U,Ie,Q.width,Q.height),t.texSubImage2D(3553,0,0,0,Pe,Le,Q)):t.texImage2D(3553,0,Ie,Pe,Le,Q);M(S,Te)&&C(ue),F.__version=de.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Re(L,S,j){if(S.image.length!==6)return;const ue=we(L,S),le=S.source;t.bindTexture(34067,L.__webglTexture,33984+j);const de=n.get(le);if(le.version!==de.__version||ue===!0){t.activeTexture(33984+j),s.pixelStorei(37440,S.flipY),s.pixelStorei(37441,S.premultiplyAlpha),s.pixelStorei(3317,S.unpackAlignment),s.pixelStorei(37443,0);const F=S.isCompressedTexture||S.image[0].isCompressedTexture,te=S.image[0]&&S.image[0].isDataTexture,Q=[];for(let O=0;O<6;O++)!F&&!te?Q[O]=g(S.image[O],!1,!0,c):Q[O]=te?S.image[O].image:S.image[O],Q[O]=Ve(S,Q[O]);const Te=Q[0],Pe=b(Te)||a,Le=r.convert(S.format,S.encoding),Ie=r.convert(S.type),Ce=_(S.internalFormat,Le,Ie,S.encoding),He=a&&S.isVideoTexture!==!0,je=de.__version===void 0||ue===!0;let rt=E(S,Te,Pe);V(34067,S,Pe);let U;if(F){He&&je&&t.texStorage2D(34067,rt,Ce,Te.width,Te.height);for(let O=0;O<6;O++){U=Q[O].mipmaps;for(let G=0;G<U.length;G++){const ee=U[G];S.format!==sn?Le!==null?He?t.compressedTexSubImage2D(34069+O,G,0,0,ee.width,ee.height,Le,ee.data):t.compressedTexImage2D(34069+O,G,Ce,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?t.texSubImage2D(34069+O,G,0,0,ee.width,ee.height,Le,Ie,ee.data):t.texImage2D(34069+O,G,Ce,ee.width,ee.height,0,Le,Ie,ee.data)}}}else{U=S.mipmaps,He&&je&&(U.length>0&&rt++,t.texStorage2D(34067,rt,Ce,Q[0].width,Q[0].height));for(let O=0;O<6;O++)if(te){He?t.texSubImage2D(34069+O,0,0,0,Q[O].width,Q[O].height,Le,Ie,Q[O].data):t.texImage2D(34069+O,0,Ce,Q[O].width,Q[O].height,0,Le,Ie,Q[O].data);for(let G=0;G<U.length;G++){const ge=U[G].image[O].image;He?t.texSubImage2D(34069+O,G+1,0,0,ge.width,ge.height,Le,Ie,ge.data):t.texImage2D(34069+O,G+1,Ce,ge.width,ge.height,0,Le,Ie,ge.data)}}else{He?t.texSubImage2D(34069+O,0,0,0,Le,Ie,Q[O]):t.texImage2D(34069+O,0,Ce,Le,Ie,Q[O]);for(let G=0;G<U.length;G++){const ee=U[G];He?t.texSubImage2D(34069+O,G+1,0,0,Le,Ie,ee.image[O]):t.texImage2D(34069+O,G+1,Ce,Le,Ie,ee.image[O])}}}M(S,Pe)&&C(34067),de.__version=le.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function _e(L,S,j,ue,le){const de=r.convert(j.format,j.encoding),F=r.convert(j.type),te=_(j.internalFormat,de,F,j.encoding);n.get(S).__hasExternalTextures||(le===32879||le===35866?t.texImage3D(le,0,te,S.width,S.height,S.depth,0,de,F,null):t.texImage2D(le,0,te,S.width,S.height,0,de,F,null)),t.bindFramebuffer(36160,L),fe(S)?f.framebufferTexture2DMultisampleEXT(36160,ue,le,n.get(j).__webglTexture,0,Fe(S)):(le===3553||le>=34069&&le<=34074)&&s.framebufferTexture2D(36160,ue,le,n.get(j).__webglTexture,0),t.bindFramebuffer(36160,null)}function Ne(L,S,j){if(s.bindRenderbuffer(36161,L),S.depthBuffer&&!S.stencilBuffer){let ue=33189;if(j||fe(S)){const le=S.depthTexture;le&&le.isDepthTexture&&(le.type===Gn?ue=36012:le.type===Bn&&(ue=33190));const de=Fe(S);fe(S)?f.renderbufferStorageMultisampleEXT(36161,de,ue,S.width,S.height):s.renderbufferStorageMultisample(36161,de,ue,S.width,S.height)}else s.renderbufferStorage(36161,ue,S.width,S.height);s.framebufferRenderbuffer(36160,36096,36161,L)}else if(S.depthBuffer&&S.stencilBuffer){const ue=Fe(S);j&&fe(S)===!1?s.renderbufferStorageMultisample(36161,ue,35056,S.width,S.height):fe(S)?f.renderbufferStorageMultisampleEXT(36161,ue,35056,S.width,S.height):s.renderbufferStorage(36161,34041,S.width,S.height),s.framebufferRenderbuffer(36160,33306,36161,L)}else{const ue=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let le=0;le<ue.length;le++){const de=ue[le],F=r.convert(de.format,de.encoding),te=r.convert(de.type),Q=_(de.internalFormat,F,te,de.encoding),Te=Fe(S);j&&fe(S)===!1?s.renderbufferStorageMultisample(36161,Te,Q,S.width,S.height):fe(S)?f.renderbufferStorageMultisampleEXT(36161,Te,Q,S.width,S.height):s.renderbufferStorage(36161,Q,S.width,S.height)}}s.bindRenderbuffer(36161,null)}function K(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),se(S.depthTexture,0);const ue=n.get(S.depthTexture).__webglTexture,le=Fe(S);if(S.depthTexture.format===Vn)fe(S)?f.framebufferTexture2DMultisampleEXT(36160,36096,3553,ue,0,le):s.framebufferTexture2D(36160,36096,3553,ue,0);else if(S.depthTexture.format===Ti)fe(S)?f.framebufferTexture2DMultisampleEXT(36160,33306,3553,ue,0,le):s.framebufferTexture2D(36160,33306,3553,ue,0);else throw new Error("Unknown depthTexture format")}function J(L){const S=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");K(S.__webglFramebuffer,L)}else if(j){S.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)t.bindFramebuffer(36160,S.__webglFramebuffer[ue]),S.__webglDepthbuffer[ue]=s.createRenderbuffer(),Ne(S.__webglDepthbuffer[ue],L,!1)}else t.bindFramebuffer(36160,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),Ne(S.__webglDepthbuffer,L,!1);t.bindFramebuffer(36160,null)}function ve(L,S,j){const ue=n.get(L);S!==void 0&&_e(ue.__webglFramebuffer,L,L.texture,36064,3553),j!==void 0&&J(L)}function Me(L){const S=L.texture,j=n.get(L),ue=n.get(S);L.addEventListener("dispose",B),L.isWebGLMultipleRenderTargets!==!0&&(ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture()),ue.__version=S.version,o.memory.textures++);const le=L.isWebGLCubeRenderTarget===!0,de=L.isWebGLMultipleRenderTargets===!0,F=b(L)||a;if(le){j.__webglFramebuffer=[];for(let te=0;te<6;te++)j.__webglFramebuffer[te]=s.createFramebuffer()}else{if(j.__webglFramebuffer=s.createFramebuffer(),de)if(i.drawBuffers){const te=L.texture;for(let Q=0,Te=te.length;Q<Te;Q++){const Pe=n.get(te[Q]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&L.samples>0&&fe(L)===!1){const te=de?S:[S];j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(36160,j.__webglMultisampledFramebuffer);for(let Q=0;Q<te.length;Q++){const Te=te[Q];j.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(36161,j.__webglColorRenderbuffer[Q]);const Pe=r.convert(Te.format,Te.encoding),Le=r.convert(Te.type),Ie=_(Te.internalFormat,Pe,Le,Te.encoding,L.isXRRenderTarget===!0),Ce=Fe(L);s.renderbufferStorageMultisample(36161,Ce,Ie,L.width,L.height),s.framebufferRenderbuffer(36160,36064+Q,36161,j.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(36161,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),Ne(j.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(36160,null)}}if(le){t.bindTexture(34067,ue.__webglTexture),V(34067,S,F);for(let te=0;te<6;te++)_e(j.__webglFramebuffer[te],L,S,36064,34069+te);M(S,F)&&C(34067),t.unbindTexture()}else if(de){const te=L.texture;for(let Q=0,Te=te.length;Q<Te;Q++){const Pe=te[Q],Le=n.get(Pe);t.bindTexture(3553,Le.__webglTexture),V(3553,Pe,F),_e(j.__webglFramebuffer,L,Pe,36064+Q,3553),M(Pe,F)&&C(3553)}t.unbindTexture()}else{let te=3553;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(a?te=L.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(te,ue.__webglTexture),V(te,S,F),_e(j.__webglFramebuffer,L,S,36064,te),M(S,F)&&C(te),t.unbindTexture()}L.depthBuffer&&J(L)}function me(L){const S=b(L)||a,j=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let ue=0,le=j.length;ue<le;ue++){const de=j[ue];if(M(de,S)){const F=L.isWebGLCubeRenderTarget?34067:3553,te=n.get(de).__webglTexture;t.bindTexture(F,te),C(F),t.unbindTexture()}}}function ke(L){if(a&&L.samples>0&&fe(L)===!1){const S=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],j=L.width,ue=L.height;let le=16384;const de=[],F=L.stencilBuffer?33306:36096,te=n.get(L),Q=L.isWebGLMultipleRenderTargets===!0;if(Q)for(let Te=0;Te<S.length;Te++)t.bindFramebuffer(36160,te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+Te,36161,null),t.bindFramebuffer(36160,te.__webglFramebuffer),s.framebufferTexture2D(36009,36064+Te,3553,null,0);t.bindFramebuffer(36008,te.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,te.__webglFramebuffer);for(let Te=0;Te<S.length;Te++){de.push(36064+Te),L.depthBuffer&&de.push(F);const Pe=te.__ignoreDepthValues!==void 0?te.__ignoreDepthValues:!1;if(Pe===!1&&(L.depthBuffer&&(le|=256),L.stencilBuffer&&(le|=1024)),Q&&s.framebufferRenderbuffer(36008,36064,36161,te.__webglColorRenderbuffer[Te]),Pe===!0&&(s.invalidateFramebuffer(36008,[F]),s.invalidateFramebuffer(36009,[F])),Q){const Le=n.get(S[Te]).__webglTexture;s.framebufferTexture2D(36009,36064,3553,Le,0)}s.blitFramebuffer(0,0,j,ue,0,0,j,ue,le,9728),m&&s.invalidateFramebuffer(36008,de)}if(t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,null),Q)for(let Te=0;Te<S.length;Te++){t.bindFramebuffer(36160,te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+Te,36161,te.__webglColorRenderbuffer[Te]);const Pe=n.get(S[Te]).__webglTexture;t.bindFramebuffer(36160,te.__webglFramebuffer),s.framebufferTexture2D(36009,36064+Te,3553,Pe,0)}t.bindFramebuffer(36009,te.__webglMultisampledFramebuffer)}}function Fe(L){return Math.min(d,L.samples)}function fe(L){const S=n.get(L);return a&&L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function De(L){const S=o.render.frame;x.get(L)!==S&&(x.set(L,S),L.update())}function Ve(L,S){const j=L.encoding,ue=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===ta||j!==$n&&(j===ct?a===!1?e.has("EXT_sRGB")===!0&&ue===sn?(L.format=ta,L.minFilter=Kt,L.generateMipmaps=!1):S=zl.sRGBToLinear(S):(ue!==sn||le!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",j)),S}this.allocateTextureUnit=$,this.resetTextureUnits=Y,this.setTexture2D=se,this.setTexture2DArray=Z,this.setTexture3D=W,this.setTextureCube=oe,this.rebindTextures=ve,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=fe}function cm(s,e,t){const n=t.isWebGL2;function i(r,o=null){let a;if(r===Xn)return 5121;if(r===Hc)return 32819;if(r===Wc)return 32820;if(r===Bc)return 5120;if(r===Gc)return 5122;if(r===Rl)return 5123;if(r===Vc)return 5124;if(r===Bn)return 5125;if(r===Gn)return 5126;if(r===Xi)return n?5131:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===qc)return 6406;if(r===sn)return 6408;if(r===$c)return 6409;if(r===jc)return 6410;if(r===Vn)return 6402;if(r===Ti)return 34041;if(r===Xc)return console.warn("THREE.WebGLRenderer: THREE.RGBFormat has been removed. Use THREE.RGBAFormat instead. https://github.com/mrdoob/three.js/pull/23228"),6408;if(r===ta)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Yc)return 6403;if(r===Zc)return 36244;if(r===Jc)return 33319;if(r===Kc)return 33320;if(r===Qc)return 36249;if(r===cs||r===us||r===ds||r===hs)if(o===ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===cs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===us)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ds)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===hs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===cs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===us)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ds)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===hs)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ba||r===Ga||r===Va||r===Ha)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ba)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ga)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Va)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ha)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===eu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Wa||r===qa)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Wa)return o===ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===qa)return o===ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Xa||r===$a||r===ja||r===Ya||r===Za||r===Ja||r===Ka||r===Qa||r===eo||r===to||r===no||r===io||r===ro||r===so)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Xa)return o===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===$a)return o===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ja)return o===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ya)return o===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Za)return o===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ja)return o===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ka)return o===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Qa)return o===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===eo)return o===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===to)return o===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===no)return o===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===io)return o===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ro)return o===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===so)return o===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ao)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===ao)return o===ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;return r===wi?n?34042:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class um extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class jt extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dm={type:"move"};class Ns{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const p of e.hand.values()){const h=t.getJointPose(p,n),v=this._getHandJoint(c,p);h!==null&&(v.matrix.fromArray(h.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.jointRadius=h.radius),v.visible=h!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,x=.005;c.inputState.pinching&&f>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class hm extends Bt{constructor(e,t,n,i,r,o,a,l,c,u){if(u=u!==void 0?u:Vn,u!==Vn&&u!==Ti)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Vn&&(n=Bn),n===void 0&&u===Ti&&(n=wi),super(null,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:kt,this.minFilter=l!==void 0?l:kt,this.flipY=!1,this.generateMipmaps=!1}}class fm extends Jn{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=null,c=null,u=null,d=null,f=null,m=null;const x=t.getContextAttributes();let p=null,h=null;const v=[],y=[],g=new Set,b=new Map,w=new Dt;w.layers.enable(1),w.viewport=new it;const M=new Dt;M.layers.enable(2),M.viewport=new it;const C=[w,M],_=new um;_.layers.enable(1),_.layers.enable(2);let E=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let W=v[Z];return W===void 0&&(W=new Ns,v[Z]=W),W.getTargetRaySpace()},this.getControllerGrip=function(Z){let W=v[Z];return W===void 0&&(W=new Ns,v[Z]=W),W.getGripSpace()},this.getHand=function(Z){let W=v[Z];return W===void 0&&(W=new Ns,v[Z]=W),W.getHandSpace()};function z(Z){const W=y.indexOf(Z.inputSource);if(W===-1)return;const oe=v[W];oe!==void 0&&oe.dispatchEvent({type:Z.type,data:Z.inputSource})}function B(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",R);for(let Z=0;Z<v.length;Z++){const W=y[Z];W!==null&&(y[Z]=null,v[Z].disconnect(W))}E=null,A=null,e.setRenderTarget(p),f=null,d=null,u=null,i=null,h=null,se.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",B),i.addEventListener("inputsourceschange",R),x.xrCompatible!==!0&&await t.makeXRCompatible(),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const W={antialias:i.renderState.layers===void 0?x.antialias:!0,alpha:x.alpha,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,W),i.updateRenderState({baseLayer:f}),h=new jn(f.framebufferWidth,f.framebufferHeight,{format:sn,type:Xn,encoding:e.outputEncoding,stencilBuffer:x.stencil})}else{let W=null,oe=null,he=null;x.depth&&(he=x.stencil?35056:33190,W=x.stencil?Ti:Vn,oe=x.stencil?wi:Bn);const pe={colorFormat:32856,depthFormat:he,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(pe),i.updateRenderState({layers:[d]}),h=new jn(d.textureWidth,d.textureHeight,{format:sn,type:Xn,depthTexture:new hm(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:x.stencil,encoding:e.outputEncoding,samples:x.antialias?4:0});const V=e.properties.get(h);V.__ignoreDepthValues=d.ignoreDepthValues}h.isXRRenderTarget=!0,this.setFoveation(1),l=null,o=await i.requestReferenceSpace(a),se.setContext(i),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function R(Z){for(let W=0;W<Z.removed.length;W++){const oe=Z.removed[W],he=y.indexOf(oe);he>=0&&(y[he]=null,v[he].disconnect(oe))}for(let W=0;W<Z.added.length;W++){const oe=Z.added[W];let he=y.indexOf(oe);if(he===-1){for(let V=0;V<v.length;V++)if(V>=y.length){y.push(oe),he=V;break}else if(y[V]===null){y[V]=oe,he=V;break}if(he===-1)break}const pe=v[he];pe&&pe.connect(oe)}}const P=new D,I=new D;function k(Z,W,oe){P.setFromMatrixPosition(W.matrixWorld),I.setFromMatrixPosition(oe.matrixWorld);const he=P.distanceTo(I),pe=W.projectionMatrix.elements,V=oe.projectionMatrix.elements,we=pe[14]/(pe[10]-1),xe=pe[14]/(pe[10]+1),Re=(pe[9]+1)/pe[5],_e=(pe[9]-1)/pe[5],Ne=(pe[8]-1)/pe[0],K=(V[8]+1)/V[0],J=we*Ne,ve=we*K,Me=he/(-Ne+K),me=Me*-Ne;W.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(me),Z.translateZ(Me),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();const ke=we+Me,Fe=xe+Me,fe=J-me,De=ve+(he-me),Ve=Re*xe/Fe*ke,L=_e*xe/Fe*ke;Z.projectionMatrix.makePerspective(fe,De,Ve,L,ke,Fe)}function Y(Z,W){W===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(W.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;_.near=M.near=w.near=Z.near,_.far=M.far=w.far=Z.far,(E!==_.near||A!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),E=_.near,A=_.far);const W=Z.parent,oe=_.cameras;Y(_,W);for(let pe=0;pe<oe.length;pe++)Y(oe[pe],W);_.matrixWorld.decompose(_.position,_.quaternion,_.scale),Z.matrix.copy(_.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale);const he=Z.children;for(let pe=0,V=he.length;pe<V;pe++)he[pe].updateMatrixWorld(!0);oe.length===2?k(_,w,M):_.projectionMatrix.copy(w.projectionMatrix)},this.getCamera=function(){return _},this.getFoveation=function(){if(d!==null)return d.fixedFoveation;if(f!==null)return f.fixedFoveation},this.setFoveation=function(Z){d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.getPlanes=function(){return g};let $=null;function ce(Z,W){if(c=W.getViewerPose(l||o),m=W,c!==null){const oe=c.views;f!==null&&(e.setRenderTargetFramebuffer(h,f.framebuffer),e.setRenderTarget(h));let he=!1;oe.length!==_.cameras.length&&(_.cameras.length=0,he=!0);for(let pe=0;pe<oe.length;pe++){const V=oe[pe];let we=null;if(f!==null)we=f.getViewport(V);else{const Re=u.getViewSubImage(d,V);we=Re.viewport,pe===0&&(e.setRenderTargetTextures(h,Re.colorTexture,d.ignoreDepthValues?void 0:Re.depthStencilTexture),e.setRenderTarget(h))}let xe=C[pe];xe===void 0&&(xe=new Dt,xe.layers.enable(pe),xe.viewport=new it,C[pe]=xe),xe.matrix.fromArray(V.transform.matrix),xe.projectionMatrix.fromArray(V.projectionMatrix),xe.viewport.set(we.x,we.y,we.width,we.height),pe===0&&_.matrix.copy(xe.matrix),he===!0&&_.cameras.push(xe)}}for(let oe=0;oe<v.length;oe++){const he=y[oe],pe=v[oe];he!==null&&pe!==void 0&&pe.update(he,W,l||o)}if($&&$(Z,W),W.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:W.detectedPlanes});let oe=null;for(const he of g)W.detectedPlanes.has(he)||(oe===null&&(oe=[]),oe.push(he));if(oe!==null)for(const he of oe)g.delete(he),b.delete(he),n.dispatchEvent({type:"planeremoved",data:he});for(const he of W.detectedPlanes)if(!g.has(he))g.add(he),b.set(he,W.lastChangedTime),n.dispatchEvent({type:"planeadded",data:he});else{const pe=b.get(he);he.lastChangedTime>pe&&(b.set(he,he.lastChangedTime),n.dispatchEvent({type:"planechanged",data:he}))}}m=null}const se=new Vl;se.setAnimationLoop(ce),this.setAnimationLoop=function(Z){$=Z},this.dispose=function(){}}}function pm(s,e){function t(p,h){h.color.getRGB(p.fogColor.value,Ul(s)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function n(p,h,v,y,g){h.isMeshBasicMaterial||h.isMeshLambertMaterial?i(p,h):h.isMeshToonMaterial?(i(p,h),u(p,h)):h.isMeshPhongMaterial?(i(p,h),c(p,h)):h.isMeshStandardMaterial?(i(p,h),d(p,h),h.isMeshPhysicalMaterial&&f(p,h,g)):h.isMeshMatcapMaterial?(i(p,h),m(p,h)):h.isMeshDepthMaterial?i(p,h):h.isMeshDistanceMaterial?(i(p,h),x(p,h)):h.isMeshNormalMaterial?i(p,h):h.isLineBasicMaterial?(r(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?a(p,h,v,y):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function i(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map),h.alphaMap&&(p.alphaMap.value=h.alphaMap),h.bumpMap&&(p.bumpMap.value=h.bumpMap,p.bumpScale.value=h.bumpScale,h.side===Tt&&(p.bumpScale.value*=-1)),h.displacementMap&&(p.displacementMap.value=h.displacementMap,p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap),h.normalMap&&(p.normalMap.value=h.normalMap,p.normalScale.value.copy(h.normalScale),h.side===Tt&&p.normalScale.value.negate()),h.specularMap&&(p.specularMap.value=h.specularMap),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const v=e.get(h).envMap;if(v&&(p.envMap.value=v,p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap){p.lightMap.value=h.lightMap;const b=s.physicallyCorrectLights!==!0?Math.PI:1;p.lightMapIntensity.value=h.lightMapIntensity*b}h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity);let y;h.map?y=h.map:h.specularMap?y=h.specularMap:h.displacementMap?y=h.displacementMap:h.normalMap?y=h.normalMap:h.bumpMap?y=h.bumpMap:h.roughnessMap?y=h.roughnessMap:h.metalnessMap?y=h.metalnessMap:h.alphaMap?y=h.alphaMap:h.emissiveMap?y=h.emissiveMap:h.clearcoatMap?y=h.clearcoatMap:h.clearcoatNormalMap?y=h.clearcoatNormalMap:h.clearcoatRoughnessMap?y=h.clearcoatRoughnessMap:h.iridescenceMap?y=h.iridescenceMap:h.iridescenceThicknessMap?y=h.iridescenceThicknessMap:h.specularIntensityMap?y=h.specularIntensityMap:h.specularColorMap?y=h.specularColorMap:h.transmissionMap?y=h.transmissionMap:h.thicknessMap?y=h.thicknessMap:h.sheenColorMap?y=h.sheenColorMap:h.sheenRoughnessMap&&(y=h.sheenRoughnessMap),y!==void 0&&(y.isWebGLRenderTarget&&(y=y.texture),y.matrixAutoUpdate===!0&&y.updateMatrix(),p.uvTransform.value.copy(y.matrix));let g;h.aoMap?g=h.aoMap:h.lightMap&&(g=h.lightMap),g!==void 0&&(g.isWebGLRenderTarget&&(g=g.texture),g.matrixAutoUpdate===!0&&g.updateMatrix(),p.uv2Transform.value.copy(g.matrix))}function r(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function a(p,h,v,y){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*v,p.scale.value=y*.5,h.map&&(p.map.value=h.map),h.alphaMap&&(p.alphaMap.value=h.alphaMap),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let g;h.map?g=h.map:h.alphaMap&&(g=h.alphaMap),g!==void 0&&(g.matrixAutoUpdate===!0&&g.updateMatrix(),p.uvTransform.value.copy(g.matrix))}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map),h.alphaMap&&(p.alphaMap.value=h.alphaMap),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let v;h.map?v=h.map:h.alphaMap&&(v=h.alphaMap),v!==void 0&&(v.matrixAutoUpdate===!0&&v.updateMatrix(),p.uvTransform.value.copy(v.matrix))}function c(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function u(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.roughness.value=h.roughness,p.metalness.value=h.metalness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap),h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap),e.get(h).envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function f(p,h,v){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap)),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap),h.clearcoatNormalMap&&(p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),p.clearcoatNormalMap.value=h.clearcoatNormalMap,h.side===Tt&&p.clearcoatNormalScale.value.negate())),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap)),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap)}function m(p,h){h.matcap&&(p.matcap.value=h.matcap)}function x(p,h){p.referencePosition.value.copy(h.referencePosition),p.nearDistance.value=h.nearDistance,p.farDistance.value=h.farDistance}return{refreshFogUniforms:t,refreshMaterialUniforms:n}}function mm(s,e,t,n){let i={},r={},o=[];const a=t.isWebGL2?s.getParameter(35375):0;function l(y,g){const b=g.program;n.uniformBlockBinding(y,b)}function c(y,g){let b=i[y.id];b===void 0&&(x(y),b=u(y),i[y.id]=b,y.addEventListener("dispose",h));const w=g.program;n.updateUBOMapping(y,w);const M=e.render.frame;r[y.id]!==M&&(f(y),r[y.id]=M)}function u(y){const g=d();y.__bindingPointIndex=g;const b=s.createBuffer(),w=y.__size,M=y.usage;return s.bindBuffer(35345,b),s.bufferData(35345,w,M),s.bindBuffer(35345,null),s.bindBufferBase(35345,g,b),b}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const g=i[y.id],b=y.uniforms,w=y.__cache;s.bindBuffer(35345,g);for(let M=0,C=b.length;M<C;M++){const _=b[M];if(m(_,M,w)===!0){const E=_.__offset,A=Array.isArray(_.value)?_.value:[_.value];let z=0;for(let B=0;B<A.length;B++){const R=A[B],P=p(R);typeof R=="number"?(_.__data[0]=R,s.bufferSubData(35345,E+z,_.__data)):R.isMatrix3?(_.__data[0]=R.elements[0],_.__data[1]=R.elements[1],_.__data[2]=R.elements[2],_.__data[3]=R.elements[0],_.__data[4]=R.elements[3],_.__data[5]=R.elements[4],_.__data[6]=R.elements[5],_.__data[7]=R.elements[0],_.__data[8]=R.elements[6],_.__data[9]=R.elements[7],_.__data[10]=R.elements[8],_.__data[11]=R.elements[0]):(R.toArray(_.__data,z),z+=P.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(35345,E,_.__data)}}s.bindBuffer(35345,null)}function m(y,g,b){const w=y.value;if(b[g]===void 0){if(typeof w=="number")b[g]=w;else{const M=Array.isArray(w)?w:[w],C=[];for(let _=0;_<M.length;_++)C.push(M[_].clone());b[g]=C}return!0}else if(typeof w=="number"){if(b[g]!==w)return b[g]=w,!0}else{const M=Array.isArray(b[g])?b[g]:[b[g]],C=Array.isArray(w)?w:[w];for(let _=0;_<M.length;_++){const E=M[_];if(E.equals(C[_])===!1)return E.copy(C[_]),!0}}return!1}function x(y){const g=y.uniforms;let b=0;const w=16;let M=0;for(let C=0,_=g.length;C<_;C++){const E=g[C],A={boundary:0,storage:0},z=Array.isArray(E.value)?E.value:[E.value];for(let B=0,R=z.length;B<R;B++){const P=z[B],I=p(P);A.boundary+=I.boundary,A.storage+=I.storage}if(E.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=b,C>0){M=b%w;const B=w-M;M!==0&&B-A.boundary<0&&(b+=w-M,E.__offset=b)}b+=A.storage}return M=b%w,M>0&&(b+=w-M),y.__size=b,y.__cache={},this}function p(y){const g={boundary:0,storage:0};return typeof y=="number"?(g.boundary=4,g.storage=4):y.isVector2?(g.boundary=8,g.storage=8):y.isVector3||y.isColor?(g.boundary=16,g.storage=12):y.isVector4?(g.boundary=16,g.storage=16):y.isMatrix3?(g.boundary=48,g.storage=48):y.isMatrix4?(g.boundary=64,g.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),g}function h(y){const g=y.target;g.removeEventListener("dispose",h);const b=o.indexOf(g.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(i[g.id]),delete i[g.id],delete r[g.id]}function v(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:v}}function gm(){const s=ji("canvas");return s.style.display="block",s}function tr(s={}){this.isWebGLRenderer=!0;const e=s.canvas!==void 0?s.canvas:gm(),t=s.context!==void 0?s.context:null,n=s.depth!==void 0?s.depth:!0,i=s.stencil!==void 0?s.stencil:!0,r=s.antialias!==void 0?s.antialias:!1,o=s.premultipliedAlpha!==void 0?s.premultipliedAlpha:!0,a=s.preserveDrawingBuffer!==void 0?s.preserveDrawingBuffer:!1,l=s.powerPreference!==void 0?s.powerPreference:"default",c=s.failIfMajorPerformanceCaveat!==void 0?s.failIfMajorPerformanceCaveat:!1;let u;t!==null?u=t.getContextAttributes().alpha:u=s.alpha!==void 0?s.alpha:!1;let d=null,f=null;const m=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=$n,this.physicallyCorrectLights=!1,this.toneMapping=_n,this.toneMappingExposure=1;const p=this;let h=!1,v=0,y=0,g=null,b=-1,w=null;const M=new it,C=new it;let _=null,E=e.width,A=e.height,z=1,B=null,R=null;const P=new it(0,0,E,A),I=new it(0,0,E,A);let k=!1;const Y=new xa;let $=!1,ce=!1,se=null;const Z=new ht,W=new be,oe=new D,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function pe(){return g===null?z:1}let V=t;function we(T,q){for(let ne=0;ne<T.length;ne++){const H=T[ne],ie=e.getContext(H,q);if(ie!==null)return ie}return null}try{const T={alpha:!0,depth:n,stencil:i,antialias:r,premultipliedAlpha:o,preserveDrawingBuffer:a,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${da}`),e.addEventListener("webglcontextlost",Ie,!1),e.addEventListener("webglcontextrestored",Ce,!1),e.addEventListener("webglcontextcreationerror",He,!1),V===null){const q=["webgl2","webgl","experimental-webgl"];if(p.isWebGL1Renderer===!0&&q.shift(),V=we(q,T),V===null)throw we(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}V.getShaderPrecisionFormat===void 0&&(V.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let xe,Re,_e,Ne,K,J,ve,Me,me,ke,Fe,fe,De,Ve,L,S,j,ue,le,de,F,te,Q,Te;function Pe(){xe=new Af(V),Re=new bf(V,xe,s),xe.init(Re),te=new cm(V,xe,Re),_e=new om(V,xe,Re),Ne=new Pf,K=new $p,J=new lm(V,xe,_e,K,Re,te,Ne),ve=new Sf(p),Me=new Tf(p),me=new ku(V,Re),Q=new yf(V,xe,me,Re),ke=new Cf(V,me,Ne,Q),Fe=new zf(V,ke,me,Ne),le=new If(V,Re,J),S=new wf(K),fe=new Xp(p,ve,Me,xe,Re,Q,S),De=new pm(p,K),Ve=new Yp,L=new tm(xe,Re),ue=new vf(p,ve,Me,_e,Fe,u,o),j=new am(p,Fe,Re),Te=new mm(V,Ne,Re,_e),de=new _f(V,xe,Ne,Re),F=new Lf(V,xe,Ne,Re),Ne.programs=fe.programs,p.capabilities=Re,p.extensions=xe,p.properties=K,p.renderLists=Ve,p.shadowMap=j,p.state=_e,p.info=Ne}Pe();const Le=new fm(p,V);this.xr=Le,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const T=xe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=xe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(E,A,!1))},this.getSize=function(T){return T.set(E,A)},this.setSize=function(T,q,ne){if(Le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}E=T,A=q,e.width=Math.floor(T*z),e.height=Math.floor(q*z),ne!==!1&&(e.style.width=T+"px",e.style.height=q+"px"),this.setViewport(0,0,T,q)},this.getDrawingBufferSize=function(T){return T.set(E*z,A*z).floor()},this.setDrawingBufferSize=function(T,q,ne){E=T,A=q,z=ne,e.width=Math.floor(T*ne),e.height=Math.floor(q*ne),this.setViewport(0,0,T,q)},this.getCurrentViewport=function(T){return T.copy(M)},this.getViewport=function(T){return T.copy(P)},this.setViewport=function(T,q,ne,H){T.isVector4?P.set(T.x,T.y,T.z,T.w):P.set(T,q,ne,H),_e.viewport(M.copy(P).multiplyScalar(z).floor())},this.getScissor=function(T){return T.copy(I)},this.setScissor=function(T,q,ne,H){T.isVector4?I.set(T.x,T.y,T.z,T.w):I.set(T,q,ne,H),_e.scissor(C.copy(I).multiplyScalar(z).floor())},this.getScissorTest=function(){return k},this.setScissorTest=function(T){_e.setScissorTest(k=T)},this.setOpaqueSort=function(T){B=T},this.setTransparentSort=function(T){R=T},this.getClearColor=function(T){return T.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor.apply(ue,arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha.apply(ue,arguments)},this.clear=function(T=!0,q=!0,ne=!0){let H=0;T&&(H|=16384),q&&(H|=256),ne&&(H|=1024),V.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ie,!1),e.removeEventListener("webglcontextrestored",Ce,!1),e.removeEventListener("webglcontextcreationerror",He,!1),Ve.dispose(),L.dispose(),K.dispose(),ve.dispose(),Me.dispose(),Fe.dispose(),Q.dispose(),Te.dispose(),fe.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",ee),Le.removeEventListener("sessionend",ge),se&&(se.dispose(),se=null),Se.stop()};function Ie(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),h=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),h=!1;const T=Ne.autoReset,q=j.enabled,ne=j.autoUpdate,H=j.needsUpdate,ie=j.type;Pe(),Ne.autoReset=T,j.enabled=q,j.autoUpdate=ne,j.needsUpdate=H,j.type=ie}function He(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function je(T){const q=T.target;q.removeEventListener("dispose",je),rt(q)}function rt(T){U(T),K.remove(T)}function U(T){const q=K.get(T).programs;q!==void 0&&(q.forEach(function(ne){fe.releaseProgram(ne)}),T.isShaderMaterial&&fe.releaseShaderCache(T))}this.renderBufferDirect=function(T,q,ne,H,ie,Ee){q===null&&(q=he);const Oe=ie.isMesh&&ie.matrixWorld.determinant()<0,$e=Zt(T,q,ne,H,ie);_e.setMaterial(H,Oe);let Ue=ne.index,N=1;H.wireframe===!0&&(Ue=ke.getWireframeAttribute(ne),N=2);const X=ne.drawRange,re=ne.attributes.position;let ae=X.start*N,ye=(X.start+X.count)*N;Ee!==null&&(ae=Math.max(ae,Ee.start*N),ye=Math.min(ye,(Ee.start+Ee.count)*N)),Ue!==null?(ae=Math.max(ae,0),ye=Math.min(ye,Ue.count)):re!=null&&(ae=Math.max(ae,0),ye=Math.min(ye,re.count));const ze=ye-ae;if(ze<0||ze===1/0)return;Q.setup(ie,H,$e,ne,Ue);let qe,Ge=de;if(Ue!==null&&(qe=me.get(Ue),Ge=F,Ge.setIndex(qe)),ie.isMesh)H.wireframe===!0?(_e.setLineWidth(H.wireframeLinewidth*pe()),Ge.setMode(1)):Ge.setMode(4);else if(ie.isLine){let Be=H.linewidth;Be===void 0&&(Be=1),_e.setLineWidth(Be*pe()),ie.isLineSegments?Ge.setMode(1):ie.isLineLoop?Ge.setMode(2):Ge.setMode(3)}else ie.isPoints?Ge.setMode(0):ie.isSprite&&Ge.setMode(4);if(ie.isInstancedMesh)Ge.renderInstances(ae,ze,ie.count);else if(ne.isInstancedBufferGeometry){const Be=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,ot=Math.min(ne.instanceCount,Be);Ge.renderInstances(ae,ze,ot)}else Ge.render(ae,ze)},this.compile=function(T,q){function ne(H,ie,Ee){H.transparent===!0&&H.side===nr?(H.side=Tt,H.needsUpdate=!0,nt(H,ie,Ee),H.side=qn,H.needsUpdate=!0,nt(H,ie,Ee),H.side=nr):nt(H,ie,Ee)}f=L.get(T),f.init(),x.push(f),T.traverseVisible(function(H){H.isLight&&H.layers.test(q.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights(p.physicallyCorrectLights),T.traverse(function(H){const ie=H.material;if(ie)if(Array.isArray(ie))for(let Ee=0;Ee<ie.length;Ee++){const Oe=ie[Ee];ne(Oe,T,H)}else ne(ie,T,H)}),x.pop(),f=null};let O=null;function G(T){O&&O(T)}function ee(){Se.stop()}function ge(){Se.start()}const Se=new Vl;Se.setAnimationLoop(G),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(T){O=T,Le.setAnimationLoop(T),T===null?Se.stop():Se.start()},Le.addEventListener("sessionstart",ee),Le.addEventListener("sessionend",ge),this.render=function(T,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(h===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(q),q=Le.getCamera()),T.isScene===!0&&T.onBeforeRender(p,T,q,g),f=L.get(T,x.length),f.init(),x.push(f),Z.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Y.setFromProjectionMatrix(Z),ce=this.localClippingEnabled,$=S.init(this.clippingPlanes,ce,q),d=Ve.get(T,m.length),d.init(),m.push(d),Xe(T,q,0,p.sortObjects),d.finish(),p.sortObjects===!0&&d.sort(B,R),$===!0&&S.beginShadows();const ne=f.state.shadowsArray;if(j.render(ne,T,q),$===!0&&S.endShadows(),this.info.autoReset===!0&&this.info.reset(),ue.render(d,T),f.setupLights(p.physicallyCorrectLights),q.isArrayCamera){const H=q.cameras;for(let ie=0,Ee=H.length;ie<Ee;ie++){const Oe=H[ie];tt(d,T,Oe,Oe.viewport)}}else tt(d,T,q);g!==null&&(J.updateMultisampleRenderTarget(g),J.updateRenderTargetMipmap(g)),T.isScene===!0&&T.onAfterRender(p,T,q),Q.resetDefaultState(),b=-1,w=null,x.pop(),x.length>0?f=x[x.length-1]:f=null,m.pop(),m.length>0?d=m[m.length-1]:d=null};function Xe(T,q,ne,H){if(T.visible===!1)return;if(T.layers.test(q.layers)){if(T.isGroup)ne=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(q);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Y.intersectsSprite(T)){H&&oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Z);const Oe=Fe.update(T),$e=T.material;$e.visible&&d.push(T,Oe,$e,ne,oe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(T.isSkinnedMesh&&T.skeleton.frame!==Ne.render.frame&&(T.skeleton.update(),T.skeleton.frame=Ne.render.frame),!T.frustumCulled||Y.intersectsObject(T))){H&&oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Z);const Oe=Fe.update(T),$e=T.material;if(Array.isArray($e)){const Ue=Oe.groups;for(let N=0,X=Ue.length;N<X;N++){const re=Ue[N],ae=$e[re.materialIndex];ae&&ae.visible&&d.push(T,Oe,ae,ne,oe.z,re)}}else $e.visible&&d.push(T,Oe,$e,ne,oe.z,null)}}const Ee=T.children;for(let Oe=0,$e=Ee.length;Oe<$e;Oe++)Xe(Ee[Oe],q,ne,H)}function tt(T,q,ne,H){const ie=T.opaque,Ee=T.transmissive,Oe=T.transparent;f.setupLightsView(ne),Ee.length>0&&st(ie,q,ne),H&&_e.viewport(M.copy(H)),ie.length>0&&Ke(ie,q,ne),Ee.length>0&&Ke(Ee,q,ne),Oe.length>0&&Ke(Oe,q,ne),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function st(T,q,ne){const H=Re.isWebGL2;se===null&&(se=new jn(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")?Xi:Xn,minFilter:qi,samples:H&&r===!0?4:0})),p.getDrawingBufferSize(W),H?se.setSize(W.x,W.y):se.setSize(Wr(W.x),Wr(W.y));const ie=p.getRenderTarget();p.setRenderTarget(se),p.clear();const Ee=p.toneMapping;p.toneMapping=_n,Ke(T,q,ne),p.toneMapping=Ee,J.updateMultisampleRenderTarget(se),J.updateRenderTargetMipmap(se),p.setRenderTarget(ie)}function Ke(T,q,ne){const H=q.isScene===!0?q.overrideMaterial:null;for(let ie=0,Ee=T.length;ie<Ee;ie++){const Oe=T[ie],$e=Oe.object,Ue=Oe.geometry,N=H===null?Oe.material:H,X=Oe.group;$e.layers.test(ne.layers)&&ft($e,q,ne,Ue,N,X)}}function ft(T,q,ne,H,ie,Ee){T.onBeforeRender(p,q,ne,H,ie,Ee),T.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ie.onBeforeRender(p,q,ne,H,T,Ee),ie.transparent===!0&&ie.side===nr?(ie.side=Tt,ie.needsUpdate=!0,p.renderBufferDirect(ne,q,H,ie,T,Ee),ie.side=qn,ie.needsUpdate=!0,p.renderBufferDirect(ne,q,H,ie,T,Ee),ie.side=nr):p.renderBufferDirect(ne,q,H,ie,T,Ee),T.onAfterRender(p,q,ne,H,ie,Ee)}function nt(T,q,ne){q.isScene!==!0&&(q=he);const H=K.get(T),ie=f.state.lights,Ee=f.state.shadowsArray,Oe=ie.state.version,$e=fe.getParameters(T,ie.state,Ee,q,ne),Ue=fe.getProgramCacheKey($e);let N=H.programs;H.environment=T.isMeshStandardMaterial?q.environment:null,H.fog=q.fog,H.envMap=(T.isMeshStandardMaterial?Me:ve).get(T.envMap||H.environment),N===void 0&&(T.addEventListener("dispose",je),N=new Map,H.programs=N);let X=N.get(Ue);if(X!==void 0){if(H.currentProgram===X&&H.lightsStateVersion===Oe)return Pt(T,$e),X}else $e.uniforms=fe.getUniforms(T),T.onBuild(ne,$e,p),T.onBeforeCompile($e,p),X=fe.acquireProgram($e,Ue),N.set(Ue,X),H.uniforms=$e.uniforms;const re=H.uniforms;(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(re.clippingPlanes=S.uniform),Pt(T,$e),H.needsLights=Je(T),H.lightsStateVersion=Oe,H.needsLights&&(re.ambientLightColor.value=ie.state.ambient,re.lightProbe.value=ie.state.probe,re.directionalLights.value=ie.state.directional,re.directionalLightShadows.value=ie.state.directionalShadow,re.spotLights.value=ie.state.spot,re.spotLightShadows.value=ie.state.spotShadow,re.rectAreaLights.value=ie.state.rectArea,re.ltc_1.value=ie.state.rectAreaLTC1,re.ltc_2.value=ie.state.rectAreaLTC2,re.pointLights.value=ie.state.point,re.pointLightShadows.value=ie.state.pointShadow,re.hemisphereLights.value=ie.state.hemi,re.directionalShadowMap.value=ie.state.directionalShadowMap,re.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,re.spotShadowMap.value=ie.state.spotShadowMap,re.spotLightMatrix.value=ie.state.spotLightMatrix,re.spotLightMap.value=ie.state.spotLightMap,re.pointShadowMap.value=ie.state.pointShadowMap,re.pointShadowMatrix.value=ie.state.pointShadowMatrix);const ae=X.getUniforms(),ye=kr.seqWithValue(ae.seq,re);return H.currentProgram=X,H.uniformsList=ye,X}function Pt(T,q){const ne=K.get(T);ne.outputEncoding=q.outputEncoding,ne.instancing=q.instancing,ne.skinning=q.skinning,ne.morphTargets=q.morphTargets,ne.morphNormals=q.morphNormals,ne.morphColors=q.morphColors,ne.morphTargetsCount=q.morphTargetsCount,ne.numClippingPlanes=q.numClippingPlanes,ne.numIntersection=q.numClipIntersection,ne.vertexAlphas=q.vertexAlphas,ne.vertexTangents=q.vertexTangents,ne.toneMapping=q.toneMapping}function Zt(T,q,ne,H,ie){q.isScene!==!0&&(q=he),J.resetTextureUnits();const Ee=q.fog,Oe=H.isMeshStandardMaterial?q.environment:null,$e=g===null?p.outputEncoding:g.isXRRenderTarget===!0?g.texture.encoding:$n,Ue=(H.isMeshStandardMaterial?Me:ve).get(H.envMap||Oe),N=H.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,X=!!H.normalMap&&!!ne.attributes.tangent,re=!!ne.morphAttributes.position,ae=!!ne.morphAttributes.normal,ye=!!ne.morphAttributes.color,ze=H.toneMapped?p.toneMapping:_n,qe=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Ge=qe!==void 0?qe.length:0,Be=K.get(H),ot=f.state.lights;if($===!0&&(ce===!0||T!==w)){const qt=T===w&&H.id===b;S.setState(H,T,qt)}let et=!1;H.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==ot.state.version||Be.outputEncoding!==$e||ie.isInstancedMesh&&Be.instancing===!1||!ie.isInstancedMesh&&Be.instancing===!0||ie.isSkinnedMesh&&Be.skinning===!1||!ie.isSkinnedMesh&&Be.skinning===!0||Be.envMap!==Ue||H.fog===!0&&Be.fog!==Ee||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==S.numPlanes||Be.numIntersection!==S.numIntersection)||Be.vertexAlphas!==N||Be.vertexTangents!==X||Be.morphTargets!==re||Be.morphNormals!==ae||Be.morphColors!==ye||Be.toneMapping!==ze||Re.isWebGL2===!0&&Be.morphTargetsCount!==Ge)&&(et=!0):(et=!0,Be.__version=H.version);let lt=Be.currentProgram;et===!0&&(lt=nt(H,q,ie));let It=!1,Vt=!1,Qn=!1;const zt=lt.getUniforms(),Rn=Be.uniforms;if(_e.useProgram(lt.program)&&(It=!0,Vt=!0,Qn=!0),H.id!==b&&(b=H.id,Vt=!0),It||w!==T){if(zt.setValue(V,"projectionMatrix",T.projectionMatrix),Re.logarithmicDepthBuffer&&zt.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),w!==T&&(w=T,Vt=!0,Qn=!0),H.isShaderMaterial||H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshStandardMaterial||H.envMap){const qt=zt.map.cameraPosition;qt!==void 0&&qt.setValue(V,oe.setFromMatrixPosition(T.matrixWorld))}(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&zt.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial||H.isShadowMaterial||ie.isSkinnedMesh)&&zt.setValue(V,"viewMatrix",T.matrixWorldInverse)}if(ie.isSkinnedMesh){zt.setOptional(V,ie,"bindMatrix"),zt.setOptional(V,ie,"bindMatrixInverse");const qt=ie.skeleton;qt&&(Re.floatVertexTextures?(qt.boneTexture===null&&qt.computeBoneTexture(),zt.setValue(V,"boneTexture",qt.boneTexture,J),zt.setValue(V,"boneTextureSize",qt.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const as=ne.morphAttributes;if((as.position!==void 0||as.normal!==void 0||as.color!==void 0&&Re.isWebGL2===!0)&&le.update(ie,ne,H,lt),(Vt||Be.receiveShadow!==ie.receiveShadow)&&(Be.receiveShadow=ie.receiveShadow,zt.setValue(V,"receiveShadow",ie.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Rn.envMap.value=Ue,Rn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),Vt&&(zt.setValue(V,"toneMappingExposure",p.toneMappingExposure),Be.needsLights&&We(Rn,Qn),Ee&&H.fog===!0&&De.refreshFogUniforms(Rn,Ee),De.refreshMaterialUniforms(Rn,H,z,A,se),kr.upload(V,Be.uniformsList,Rn,J)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(kr.upload(V,Be.uniformsList,Rn,J),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&zt.setValue(V,"center",ie.center),zt.setValue(V,"modelViewMatrix",ie.modelViewMatrix),zt.setValue(V,"normalMatrix",ie.normalMatrix),zt.setValue(V,"modelMatrix",ie.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const qt=H.uniformsGroups;for(let os=0,cc=qt.length;os<cc;os++)if(Re.isWebGL2){const Ia=qt[os];Te.update(Ia,lt),Te.bind(Ia,lt)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return lt}function We(T,q){T.ambientLightColor.needsUpdate=q,T.lightProbe.needsUpdate=q,T.directionalLights.needsUpdate=q,T.directionalLightShadows.needsUpdate=q,T.pointLights.needsUpdate=q,T.pointLightShadows.needsUpdate=q,T.spotLights.needsUpdate=q,T.spotLightShadows.needsUpdate=q,T.rectAreaLights.needsUpdate=q,T.hemisphereLights.needsUpdate=q}function Je(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return g},this.setRenderTargetTextures=function(T,q,ne){K.get(T.texture).__webglTexture=q,K.get(T.depthTexture).__webglTexture=ne;const H=K.get(T);H.__hasExternalTextures=!0,H.__hasExternalTextures&&(H.__autoAllocateDepthBuffer=ne===void 0,H.__autoAllocateDepthBuffer||xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,q){const ne=K.get(T);ne.__webglFramebuffer=q,ne.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(T,q=0,ne=0){g=T,v=q,y=ne;let H=!0,ie=null,Ee=!1,Oe=!1;if(T){const Ue=K.get(T);Ue.__useDefaultFramebuffer!==void 0?(_e.bindFramebuffer(36160,null),H=!1):Ue.__webglFramebuffer===void 0?J.setupRenderTarget(T):Ue.__hasExternalTextures&&J.rebindTextures(T,K.get(T.texture).__webglTexture,K.get(T.depthTexture).__webglTexture);const N=T.texture;(N.isData3DTexture||N.isDataArrayTexture||N.isCompressedArrayTexture)&&(Oe=!0);const X=K.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(ie=X[q],Ee=!0):Re.isWebGL2&&T.samples>0&&J.useMultisampledRTT(T)===!1?ie=K.get(T).__webglMultisampledFramebuffer:ie=X,M.copy(T.viewport),C.copy(T.scissor),_=T.scissorTest}else M.copy(P).multiplyScalar(z).floor(),C.copy(I).multiplyScalar(z).floor(),_=k;if(_e.bindFramebuffer(36160,ie)&&Re.drawBuffers&&H&&_e.drawBuffers(T,ie),_e.viewport(M),_e.scissor(C),_e.setScissorTest(_),Ee){const Ue=K.get(T.texture);V.framebufferTexture2D(36160,36064,34069+q,Ue.__webglTexture,ne)}else if(Oe){const Ue=K.get(T.texture),N=q||0;V.framebufferTextureLayer(36160,36064,Ue.__webglTexture,ne||0,N)}b=-1},this.readRenderTargetPixels=function(T,q,ne,H,ie,Ee,Oe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=K.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&($e=$e[Oe]),$e){_e.bindFramebuffer(36160,$e);try{const Ue=T.texture,N=Ue.format,X=Ue.type;if(N!==sn&&te.convert(N)!==V.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const re=X===Xi&&(xe.has("EXT_color_buffer_half_float")||Re.isWebGL2&&xe.has("EXT_color_buffer_float"));if(X!==Xn&&te.convert(X)!==V.getParameter(35738)&&!(X===Gn&&(Re.isWebGL2||xe.has("OES_texture_float")||xe.has("WEBGL_color_buffer_float")))&&!re){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=T.width-H&&ne>=0&&ne<=T.height-ie&&V.readPixels(q,ne,H,ie,te.convert(N),te.convert(X),Ee)}finally{const Ue=g!==null?K.get(g).__webglFramebuffer:null;_e.bindFramebuffer(36160,Ue)}}},this.copyFramebufferToTexture=function(T,q,ne=0){const H=Math.pow(2,-ne),ie=Math.floor(q.image.width*H),Ee=Math.floor(q.image.height*H);J.setTexture2D(q,0),V.copyTexSubImage2D(3553,ne,0,0,T.x,T.y,ie,Ee),_e.unbindTexture()},this.copyTextureToTexture=function(T,q,ne,H=0){const ie=q.image.width,Ee=q.image.height,Oe=te.convert(ne.format),$e=te.convert(ne.type);J.setTexture2D(ne,0),V.pixelStorei(37440,ne.flipY),V.pixelStorei(37441,ne.premultiplyAlpha),V.pixelStorei(3317,ne.unpackAlignment),q.isDataTexture?V.texSubImage2D(3553,H,T.x,T.y,ie,Ee,Oe,$e,q.image.data):q.isCompressedTexture?V.compressedTexSubImage2D(3553,H,T.x,T.y,q.mipmaps[0].width,q.mipmaps[0].height,Oe,q.mipmaps[0].data):V.texSubImage2D(3553,H,T.x,T.y,Oe,$e,q.image),H===0&&ne.generateMipmaps&&V.generateMipmap(3553),_e.unbindTexture()},this.copyTextureToTexture3D=function(T,q,ne,H,ie=0){if(p.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Ee=T.max.x-T.min.x+1,Oe=T.max.y-T.min.y+1,$e=T.max.z-T.min.z+1,Ue=te.convert(H.format),N=te.convert(H.type);let X;if(H.isData3DTexture)J.setTexture3D(H,0),X=32879;else if(H.isDataArrayTexture)J.setTexture2DArray(H,0),X=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(37440,H.flipY),V.pixelStorei(37441,H.premultiplyAlpha),V.pixelStorei(3317,H.unpackAlignment);const re=V.getParameter(3314),ae=V.getParameter(32878),ye=V.getParameter(3316),ze=V.getParameter(3315),qe=V.getParameter(32877),Ge=ne.isCompressedTexture?ne.mipmaps[0]:ne.image;V.pixelStorei(3314,Ge.width),V.pixelStorei(32878,Ge.height),V.pixelStorei(3316,T.min.x),V.pixelStorei(3315,T.min.y),V.pixelStorei(32877,T.min.z),ne.isDataTexture||ne.isData3DTexture?V.texSubImage3D(X,ie,q.x,q.y,q.z,Ee,Oe,$e,Ue,N,Ge.data):ne.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),V.compressedTexSubImage3D(X,ie,q.x,q.y,q.z,Ee,Oe,$e,Ue,Ge.data)):V.texSubImage3D(X,ie,q.x,q.y,q.z,Ee,Oe,$e,Ue,N,Ge),V.pixelStorei(3314,re),V.pixelStorei(32878,ae),V.pixelStorei(3316,ye),V.pixelStorei(3315,ze),V.pixelStorei(32877,qe),ie===0&&H.generateMipmaps&&V.generateMipmap(X),_e.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?J.setTextureCube(T,0):T.isData3DTexture?J.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?J.setTexture2DArray(T,0):J.setTexture2D(T,0),_e.unbindTexture()},this.resetState=function(){v=0,y=0,g=null,_e.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}class xm extends tr{}xm.prototype.isWebGL1Renderer=!0;class Jr extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.backgroundIntensity=this.backgroundIntensity),t}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(e){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=e}}class vm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ea,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ot=new D;class Qt{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array),r=at(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Qt(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class yi extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Vo=new D,Ho=new D,Wo=new ht,ks=new jr,br=new Kn;class ya extends _t{constructor(e=new dt,t=new yi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Vo.fromBufferAttribute(t,i-1),Ho.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Vo.distanceTo(Ho);e.setAttribute("lineDistance",new bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(i),br.radius+=r,e.ray.intersectsSphere(br)===!1)return;Wo.copy(i).invert(),ks.copy(e.ray).applyMatrix4(Wo);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new D,u=new D,d=new D,f=new D,m=this.isLineSegments?2:1,x=n.index,h=n.attributes.position;if(x!==null){const v=Math.max(0,o.start),y=Math.min(x.count,o.start+o.count);for(let g=v,b=y-1;g<b;g+=m){const w=x.getX(g),M=x.getX(g+1);if(c.fromBufferAttribute(h,w),u.fromBufferAttribute(h,M),ks.distanceSqToSegment(c,u,f,d)>l)continue;f.applyMatrix4(this.matrixWorld);const _=e.ray.origin.distanceTo(f);_<e.near||_>e.far||t.push({distance:_,point:d.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}else{const v=Math.max(0,o.start),y=Math.min(h.count,o.start+o.count);for(let g=v,b=y-1;g<b;g+=m){if(c.fromBufferAttribute(h,g),u.fromBufferAttribute(h,g+1),ks.distanceSqToSegment(c,u,f,d)>l)continue;f.applyMatrix4(this.matrixWorld);const M=e.ray.origin.distanceTo(f);M<e.near||M>e.far||t.push({distance:M,point:d.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}class Us extends ya{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Ur extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const qo=new ht,ra=new jr,wr=new Kn,Sr=new D;class Bs extends _t{constructor(e=new dt,t=new Ur){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(i),wr.radius+=r,e.ray.intersectsSphere(wr)===!1)return;qo.copy(i).invert(),ra.copy(e.ray).applyMatrix4(qo);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let x=f,p=m;x<p;x++){const h=c.getX(x);Sr.fromBufferAttribute(d,h),Xo(Sr,h,l,i,e,t,this)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,p=m;x<p;x++)Sr.fromBufferAttribute(d,x),Xo(Sr,x,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Xo(s,e,t,n,i,r,o){const a=ra.distanceSqToPoint(s);if(a<t){const l=new D;ra.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}class Kr extends Bt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const u=n[i],f=n[i+1]-u,m=(o-u)/f;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new be:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new D,i=[],r=[],o=[],a=new D,l=new ht;for(let m=0;m<=e;m++){const x=m/e;i[m]=this.getTangentAt(x,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(yt(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,x))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(yt(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(i[x],m*x)),o[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class _a extends dn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){const n=t||new be,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*u-m*d+this.aX,c=f*d+m*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ym extends _a{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ba(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,m*=u,i(o,a,f,m)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Mr=new D,Gs=new ba,Vs=new ba,Hs=new ba;class _m extends dn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Mr.subVectors(i[0],i[1]).add(i[0]),c=Mr);const d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Mr.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Mr),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(f),m),h=Math.pow(f.distanceToSquared(u),m);p<1e-4&&(p=1),x<1e-4&&(x=p),h<1e-4&&(h=p),Gs.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,x,p,h),Vs.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,x,p,h),Hs.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,x,p,h)}else this.curveType==="catmullrom"&&(Gs.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Vs.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Hs.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(Gs.calc(l),Vs.calc(l),Hs.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function $o(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function bm(s,e){const t=1-s;return t*t*e}function wm(s,e){return 2*(1-s)*s*e}function Sm(s,e){return s*s*e}function Vi(s,e,t,n){return bm(s,e)+wm(s,t)+Sm(s,n)}function Mm(s,e){const t=1-s;return t*t*t*e}function Em(s,e){const t=1-s;return 3*t*t*s*e}function Tm(s,e){return 3*(1-s)*s*s*e}function Am(s,e){return s*s*s*e}function Hi(s,e,t,n,i){return Mm(s,e)+Em(s,t)+Tm(s,n)+Am(s,i)}class jl extends dn{constructor(e=new be,t=new be,n=new be,i=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new be){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hi(e,i.x,r.x,o.x,a.x),Hi(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Cm extends dn{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hi(e,i.x,r.x,o.x,a.x),Hi(e,i.y,r.y,o.y,a.y),Hi(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class wa extends dn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t){const n=t||new be;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lm extends dn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yl extends dn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Vi(e,i.x,r.x,o.x),Vi(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pm extends dn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Vi(e,i.x,r.x,o.x),Vi(e,i.y,r.y,o.y),Vi(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zl extends dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set($o(a,l.x,c.x,u.x,d.x),$o(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new be().fromArray(i))}return this}}var Jl=Object.freeze({__proto__:null,ArcCurve:ym,CatmullRomCurve3:_m,CubicBezierCurve:jl,CubicBezierCurve3:Cm,EllipseCurve:_a,LineCurve:wa,LineCurve3:Lm,QuadraticBezierCurve:Yl,QuadraticBezierCurve3:Pm,SplineCurve:Zl});class Rm extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);e.equals(t)||this.curves.push(new wa(t,e))}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Jl[i.type]().fromJSON(i))}return this}}class sa extends Rm{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new wa(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Yl(this.currentPoint.clone(),new be(e,t),new be(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new jl(this.currentPoint.clone(),new be(e,t),new be(n,i),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Zl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new _a(e,t,n,i,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Sa extends dt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=yt(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/t,d=new D,f=new be,m=new D,x=new D,p=new D;let h=0,v=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:h=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,m.x=v*1,m.y=-h,m.z=v*0,p.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(p.x,p.y,p.z);break;default:h=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,m.x=v*1,m.y=-h,m.z=v*0,x.copy(m),m.x+=p.x,m.y+=p.y,m.z+=p.z,m.normalize(),l.push(m.x,m.y,m.z),p.copy(x)}for(let y=0;y<=t;y++){const g=n+y*u*i,b=Math.sin(g),w=Math.cos(g);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*b,d.y=e[M].y,d.z=e[M].x*w,o.push(d.x,d.y,d.z),f.x=y/t,f.y=M/(e.length-1),a.push(f.x,f.y);const C=l[3*M+0]*b,_=l[3*M+1],E=l[3*M+0]*w;c.push(C,_,E)}}for(let y=0;y<t;y++)for(let g=0;g<e.length-1;g++){const b=g+y*e.length,w=b,M=b+e.length,C=b+e.length+1,_=b+1;r.push(w,M,_),r.push(C,_,M)}this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("uv",new bt(a,2)),this.setAttribute("normal",new bt(c,3))}static fromJSON(e){return new Sa(e.points,e.segments,e.phiStart,e.phiLength)}}class Br extends sa{constructor(e){super(e),this.uuid=un(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new sa().fromJSON(i))}return this}}const Dm={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Kl(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,d,f,m;if(n&&(r=Nm(s,e,r,t)),s.length>80*t){a=c=s[0],l=u=s[1];for(let x=t;x<i;x+=t)d=s[x],f=s[x+1],d<a&&(a=d),f<l&&(l=f),d>c&&(c=d),f>u&&(u=f);m=Math.max(c-a,u-l),m=m!==0?32767/m:0}return Yi(r,o,t,a,l,m,0),o}};function Kl(s,e,t,n,i){let r,o;if(i===jm(s,e,t,n)>0)for(r=e;r<t;r+=n)o=jo(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=jo(r,s[r],s[r+1],o);return o&&Qr(o,o.next)&&(Ji(o),o=o.next),o}function Zn(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Qr(t,t.next)||pt(t.prev,t,t.next)===0)){if(Ji(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Yi(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Vm(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?zm(s,n,i,r):Im(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),Ji(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Fm(Zn(s),e,t),Yi(s,e,t,n,i,r,2)):o===2&&Om(s,e,t,n,i,r):Yi(Zn(s),e,t,n,i,r,1);break}}}function Im(s){const e=s.prev,t=s,n=s.next;if(pt(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=i<r?i<o?i:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,f=i>r?i>o?i:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c;let x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=f&&x.y>=d&&x.y<=m&&_i(i,a,r,l,o,c,x.x,x.y)&&pt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function zm(s,e,t,n){const i=s.prev,r=s,o=s.next;if(pt(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,u=i.y,d=r.y,f=o.y,m=a<l?a<c?a:c:l<c?l:c,x=u<d?u<f?u:f:d<f?d:f,p=a>l?a>c?a:c:l>c?l:c,h=u>d?u>f?u:f:d>f?d:f,v=aa(m,x,e,t,n),y=aa(p,h,e,t,n);let g=s.prevZ,b=s.nextZ;for(;g&&g.z>=v&&b&&b.z<=y;){if(g.x>=m&&g.x<=p&&g.y>=x&&g.y<=h&&g!==i&&g!==o&&_i(a,u,l,d,c,f,g.x,g.y)&&pt(g.prev,g,g.next)>=0||(g=g.prevZ,b.x>=m&&b.x<=p&&b.y>=x&&b.y<=h&&b!==i&&b!==o&&_i(a,u,l,d,c,f,b.x,b.y)&&pt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;g&&g.z>=v;){if(g.x>=m&&g.x<=p&&g.y>=x&&g.y<=h&&g!==i&&g!==o&&_i(a,u,l,d,c,f,g.x,g.y)&&pt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;b&&b.z<=y;){if(b.x>=m&&b.x<=p&&b.y>=x&&b.y<=h&&b!==i&&b!==o&&_i(a,u,l,d,c,f,b.x,b.y)&&pt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Fm(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Qr(i,r)&&Ql(i,n,n.next,r)&&Zi(i,r)&&Zi(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ji(n),Ji(n.next),n=s=r),n=n.next}while(n!==s);return Zn(n)}function Om(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qm(o,a)){let l=ec(o,a);o=Zn(o,o.next),l=Zn(l,l.next),Yi(o,e,t,n,i,r,0),Yi(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Nm(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Kl(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Wm(c));for(i.sort(km),r=0;r<i.length;r++)t=Um(i[r],t);return t}function km(s,e){return s.x-e.x}function Um(s,e){const t=Bm(s,e);if(!t)return e;const n=ec(t,s);return Zn(n,n.next),Zn(t,t.next)}function Bm(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let u=1/0,d;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&_i(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),Zi(t,s)&&(d<u||d===u&&(t.x>i.x||t.x===i.x&&Gm(i,t)))&&(i=t,u=d)),t=t.next;while(t!==a);return i}function Gm(s,e){return pt(s.prev,s,e.prev)<0&&pt(e.next,s,s.next)<0}function Vm(s,e,t,n){let i=s;do i.z===0&&(i.z=aa(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Hm(i)}function Hm(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function aa(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Wm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function _i(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function qm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Xm(s,e)&&(Zi(s,e)&&Zi(e,s)&&$m(s,e)&&(pt(s.prev,s,e.prev)||pt(s,e.prev,e))||Qr(s,e)&&pt(s.prev,s,s.next)>0&&pt(e.prev,e,e.next)>0)}function pt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Qr(s,e){return s.x===e.x&&s.y===e.y}function Ql(s,e,t,n){const i=Tr(pt(s,e,t)),r=Tr(pt(s,e,n)),o=Tr(pt(t,n,s)),a=Tr(pt(t,n,e));return!!(i!==r&&o!==a||i===0&&Er(s,t,e)||r===0&&Er(s,n,e)||o===0&&Er(t,s,n)||a===0&&Er(t,e,n))}function Er(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Tr(s){return s>0?1:s<0?-1:0}function Xm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Ql(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Zi(s,e){return pt(s.prev,s,s.next)<0?pt(s,e,s.next)>=0&&pt(s,s.prev,e)>=0:pt(s,e,s.prev)<0||pt(s,s.next,e)<0}function $m(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function ec(s,e){const t=new oa(s.i,s.x,s.y),n=new oa(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function jo(s,e,t,n){const i=new oa(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ji(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function oa(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jm(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Si{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Si.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];Yo(e),Zo(n,e);let o=e.length;t.forEach(Yo);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Zo(n,t[l]);const a=Dm.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Yo(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Zo(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Ma extends dt{constructor(e=new Br([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new bt(i,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:m-.1,p=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3;const v=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Ym;let g,b=!1,w,M,C,_;v&&(g=v.getSpacedPoints(u),b=!0,f=!1,w=v.computeFrenetFrames(u,!1),M=new D,C=new D,_=new D),f||(h=0,m=0,x=0,p=0);const E=a.extractPoints(c);let A=E.shape;const z=E.holes;if(!Si.isClockWise(A)){A=A.reverse();for(let K=0,J=z.length;K<J;K++){const ve=z[K];Si.isClockWise(ve)&&(z[K]=ve.reverse())}}const R=Si.triangulateShape(A,z),P=A;for(let K=0,J=z.length;K<J;K++){const ve=z[K];A=A.concat(ve)}function I(K,J,ve){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().multiplyScalar(ve).add(K)}const k=A.length,Y=R.length;function $(K,J,ve){let Me,me,ke;const Fe=K.x-J.x,fe=K.y-J.y,De=ve.x-K.x,Ve=ve.y-K.y,L=Fe*Fe+fe*fe,S=Fe*Ve-fe*De;if(Math.abs(S)>Number.EPSILON){const j=Math.sqrt(L),ue=Math.sqrt(De*De+Ve*Ve),le=J.x-fe/j,de=J.y+Fe/j,F=ve.x-Ve/ue,te=ve.y+De/ue,Q=((F-le)*Ve-(te-de)*De)/(Fe*Ve-fe*De);Me=le+Fe*Q-K.x,me=de+fe*Q-K.y;const Te=Me*Me+me*me;if(Te<=2)return new be(Me,me);ke=Math.sqrt(Te/2)}else{let j=!1;Fe>Number.EPSILON?De>Number.EPSILON&&(j=!0):Fe<-Number.EPSILON?De<-Number.EPSILON&&(j=!0):Math.sign(fe)===Math.sign(Ve)&&(j=!0),j?(Me=-fe,me=Fe,ke=Math.sqrt(L)):(Me=Fe,me=fe,ke=Math.sqrt(L/2))}return new be(Me/ke,me/ke)}const ce=[];for(let K=0,J=P.length,ve=J-1,Me=K+1;K<J;K++,ve++,Me++)ve===J&&(ve=0),Me===J&&(Me=0),ce[K]=$(P[K],P[ve],P[Me]);const se=[];let Z,W=ce.concat();for(let K=0,J=z.length;K<J;K++){const ve=z[K];Z=[];for(let Me=0,me=ve.length,ke=me-1,Fe=Me+1;Me<me;Me++,ke++,Fe++)ke===me&&(ke=0),Fe===me&&(Fe=0),Z[Me]=$(ve[Me],ve[ke],ve[Fe]);se.push(Z),W=W.concat(Z)}for(let K=0;K<h;K++){const J=K/h,ve=m*Math.cos(J*Math.PI/2),Me=x*Math.sin(J*Math.PI/2)+p;for(let me=0,ke=P.length;me<ke;me++){const Fe=I(P[me],ce[me],Me);we(Fe.x,Fe.y,-ve)}for(let me=0,ke=z.length;me<ke;me++){const Fe=z[me];Z=se[me];for(let fe=0,De=Fe.length;fe<De;fe++){const Ve=I(Fe[fe],Z[fe],Me);we(Ve.x,Ve.y,-ve)}}}const oe=x+p;for(let K=0;K<k;K++){const J=f?I(A[K],W[K],oe):A[K];b?(C.copy(w.normals[0]).multiplyScalar(J.x),M.copy(w.binormals[0]).multiplyScalar(J.y),_.copy(g[0]).add(C).add(M),we(_.x,_.y,_.z)):we(J.x,J.y,0)}for(let K=1;K<=u;K++)for(let J=0;J<k;J++){const ve=f?I(A[J],W[J],oe):A[J];b?(C.copy(w.normals[K]).multiplyScalar(ve.x),M.copy(w.binormals[K]).multiplyScalar(ve.y),_.copy(g[K]).add(C).add(M),we(_.x,_.y,_.z)):we(ve.x,ve.y,d/u*K)}for(let K=h-1;K>=0;K--){const J=K/h,ve=m*Math.cos(J*Math.PI/2),Me=x*Math.sin(J*Math.PI/2)+p;for(let me=0,ke=P.length;me<ke;me++){const Fe=I(P[me],ce[me],Me);we(Fe.x,Fe.y,d+ve)}for(let me=0,ke=z.length;me<ke;me++){const Fe=z[me];Z=se[me];for(let fe=0,De=Fe.length;fe<De;fe++){const Ve=I(Fe[fe],Z[fe],Me);b?we(Ve.x,Ve.y+g[u-1].y,g[u-1].x+ve):we(Ve.x,Ve.y,d+ve)}}}he(),pe();function he(){const K=i.length/3;if(f){let J=0,ve=k*J;for(let Me=0;Me<Y;Me++){const me=R[Me];xe(me[2]+ve,me[1]+ve,me[0]+ve)}J=u+h*2,ve=k*J;for(let Me=0;Me<Y;Me++){const me=R[Me];xe(me[0]+ve,me[1]+ve,me[2]+ve)}}else{for(let J=0;J<Y;J++){const ve=R[J];xe(ve[2],ve[1],ve[0])}for(let J=0;J<Y;J++){const ve=R[J];xe(ve[0]+k*u,ve[1]+k*u,ve[2]+k*u)}}n.addGroup(K,i.length/3-K,0)}function pe(){const K=i.length/3;let J=0;V(P,J),J+=P.length;for(let ve=0,Me=z.length;ve<Me;ve++){const me=z[ve];V(me,J),J+=me.length}n.addGroup(K,i.length/3-K,1)}function V(K,J){let ve=K.length;for(;--ve>=0;){const Me=ve;let me=ve-1;me<0&&(me=K.length-1);for(let ke=0,Fe=u+h*2;ke<Fe;ke++){const fe=k*ke,De=k*(ke+1),Ve=J+Me+fe,L=J+me+fe,S=J+me+De,j=J+Me+De;Re(Ve,L,S,j)}}}function we(K,J,ve){l.push(K),l.push(J),l.push(ve)}function xe(K,J,ve){_e(K),_e(J),_e(ve);const Me=i.length/3,me=y.generateTopUV(n,i,Me-3,Me-2,Me-1);Ne(me[0]),Ne(me[1]),Ne(me[2])}function Re(K,J,ve,Me){_e(K),_e(J),_e(Me),_e(J),_e(ve),_e(Me);const me=i.length/3,ke=y.generateSideWallUV(n,i,me-6,me-3,me-2,me-1);Ne(ke[0]),Ne(ke[1]),Ne(ke[3]),Ne(ke[1]),Ne(ke[2]),Ne(ke[3])}function _e(K){i.push(l[K*3+0]),i.push(l[K*3+1]),i.push(l[K*3+2])}function Ne(K){r.push(K.x),r.push(K.y)}}}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Zm(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Jl[i.type]().fromJSON(i)),new Ma(n,e.options)}}const Ym={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new be(r,o),new be(a,l),new be(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],f=e[i*3],m=e[i*3+1],x=e[i*3+2],p=e[r*3],h=e[r*3+1],v=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new be(o,1-l),new be(c,1-d),new be(f,1-x),new be(p,1-v)]:[new be(a,1-l),new be(u,1-d),new be(m,1-x),new be(h,1-v)]}};function Zm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ut extends dt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],d=new D,f=new D,m=[],x=[],p=[],h=[];for(let v=0;v<=n;v++){const y=[],g=v/n;let b=0;v==0&&o==0?b=.5/t:v==n&&l==Math.PI&&(b=-.5/t);for(let w=0;w<=t;w++){const M=w/t;d.x=-e*Math.cos(i+M*r)*Math.sin(o+g*a),d.y=e*Math.cos(o+g*a),d.z=e*Math.sin(i+M*r)*Math.sin(o+g*a),x.push(d.x,d.y,d.z),f.copy(d).normalize(),p.push(f.x,f.y,f.z),h.push(M+b,1-g),y.push(c++)}u.push(y)}for(let v=0;v<n;v++)for(let y=0;y<t;y++){const g=u[v][y+1],b=u[v][y],w=u[v+1][y],M=u[v+1][y+1];(v!==0||o>0)&&m.push(g,b,M),(v!==n-1||l<Math.PI)&&m.push(b,w,M)}this.setIndex(m),this.setAttribute("position",new bt(x,3)),this.setAttribute("normal",new bt(p,3)),this.setAttribute("uv",new bt(h,2))}static fromJSON(e){return new ut(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Jm extends dt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,i=new D,r=new D;if(e.index!==null){const o=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){const d=l[c],f=d.start,m=d.count;for(let x=f,p=f+m;x<p;x+=3)for(let h=0;h<3;h++){const v=a.getX(x+h),y=a.getX(x+(h+1)%3);i.fromBufferAttribute(o,v),r.fromBufferAttribute(o,y),Jo(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){const u=3*a+c,d=3*a+(c+1)%3;i.fromBufferAttribute(o,u),r.fromBufferAttribute(o,d),Jo(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new bt(t,3))}}}function Jo(s,e,t){const n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}class Ki extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Un extends Pn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ze(16777215),this.specular=new Ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const qr={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Km{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){const m=c[d],x=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null}}}const Qm=new Km;class es{constructor(e){this.manager=e!==void 0?e:Qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}const xn={};class eg extends Error{constructor(e,t){super(e),this.response=t}}class tg extends es{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=qr.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(xn[e]!==void 0){xn[e].push({onLoad:t,onProgress:n,onError:i});return}xn[e]=[],xn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=xn[e],d=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),m=f?parseInt(f):0,x=m!==0;let p=0;const h=new ReadableStream({start(v){y();function y(){d.read().then(({done:g,value:b})=>{if(g)v.close();else{p+=b.byteLength;const w=new ProgressEvent("progress",{lengthComputable:x,loaded:p,total:m});for(let M=0,C=u.length;M<C;M++){const _=u[M];_.onProgress&&_.onProgress(w)}v.enqueue(b),y()}})}}});return new Response(h)}else throw new eg(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,m=new TextDecoder(f);return c.arrayBuffer().then(x=>m.decode(x))}}}).then(c=>{qr.add(e,c);const u=xn[e];delete xn[e];for(let d=0,f=u.length;d<f;d++){const m=u[d];m.onLoad&&m.onLoad(c)}}).catch(c=>{const u=xn[e];if(u===void 0)throw this.manager.itemError(e),c;delete xn[e];for(let d=0,f=u.length;d<f;d++){const m=u[d];m.onError&&m.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class ng extends es{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=qr.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=ji("img");function l(){u(),qr.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(d){u(),i&&i(d),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class mt extends es{constructor(e){super(e)}load(e,t,n,i){const r=new Bt,o=new ng(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class ts extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class ig extends ts{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DefaultUp),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ws=new ht,Ko=new D,Qo=new D;class tc{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xa,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ko.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ko),Qo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qo),t.updateMatrixWorld(),Ws.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ws),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ws)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const el=new ht,Oi=new D,qs=new D;class rg extends tc{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Oi.setFromMatrixPosition(e.matrixWorld),n.position.copy(Oi),qs.copy(n.position),qs.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(qs),n.updateMatrixWorld(),i.makeTranslation(-Oi.x,-Oi.y,-Oi.z),el.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(el)}}class Wi extends ts{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new rg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class sg extends tc{constructor(){super(new Hl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ag extends ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DefaultUp),this.updateMatrix(),this.target=new _t,this.shadow=new sg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ns extends ts{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class nc extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Ea{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=tl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=tl();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function tl(){return(typeof performance>"u"?Date:performance).now()}class Xr extends vm{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}class is{constructor(e,t,n=0,i=1/0){this.ray=new jr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ma,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return la(e,this,n,t),n.sort(nl),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)la(e[i],this,n,t);return n.sort(nl),n}}function nl(s,e){return s.distance-e.distance}function la(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){const i=s.children;for(let r=0,o=i.length;r<o;r++)la(i[r],e,t,!0)}}class il{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(yt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const rl=new D,Ar=new D;class og{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){rl.subVectors(e,this.start),Ar.subVectors(this.end,this.start);const n=Ar.dot(Ar);let r=Ar.dot(rl)/n;return t&&(r=yt(r,0,1)),r}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class lg{constructor(){this.type="ShapePath",this.color=new Ze,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new sa,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(v){const y=[];for(let g=0,b=v.length;g<b;g++){const w=v[g],M=new Br;M.curves=w.curves,y.push(M)}return y}function n(v,y){const g=y.length;let b=!1;for(let w=g-1,M=0;M<g;w=M++){let C=y[w],_=y[M],E=_.x-C.x,A=_.y-C.y;if(Math.abs(A)>Number.EPSILON){if(A<0&&(C=y[M],E=-E,_=y[w],A=-A),v.y<C.y||v.y>_.y)continue;if(v.y===C.y){if(v.x===C.x)return!0}else{const z=A*(v.x-C.x)-E*(v.y-C.y);if(z===0)return!0;if(z<0)continue;b=!b}}else{if(v.y!==C.y)continue;if(_.x<=v.x&&v.x<=C.x||C.x<=v.x&&v.x<=_.x)return!0}}return b}const i=Si.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l;const c=[];if(r.length===1)return a=r[0],l=new Br,l.curves=a.curves,c.push(l),c;let u=!i(r[0].getPoints());u=e?!u:u;const d=[],f=[];let m=[],x=0,p;f[x]=void 0,m[x]=[];for(let v=0,y=r.length;v<y;v++)a=r[v],p=a.getPoints(),o=i(p),o=e?!o:o,o?(!u&&f[x]&&x++,f[x]={s:new Br,p},f[x].s.curves=a.curves,u&&x++,m[x]=[]):m[x].push({h:a,p:p[0]});if(!f[0])return t(r);if(f.length>1){let v=!1,y=0;for(let g=0,b=f.length;g<b;g++)d[g]=[];for(let g=0,b=f.length;g<b;g++){const w=m[g];for(let M=0;M<w.length;M++){const C=w[M];let _=!0;for(let E=0;E<f.length;E++)n(C.p,f[E].p)&&(g!==E&&y++,_?(_=!1,d[E].push(C)):v=!0);_&&d[g].push(C)}}y>0&&v===!1&&(m=d)}let h;for(let v=0,y=f.length;v<y;v++){l=f[v].s,c.push(l),h=m[v];for(let g=0,b=h.length;g<b;g++)l.holes.push(h[g].h)}return c}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:da}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=da);const cg="https://gis.ngdc.noaa.gov/arcgis/rest/services/DEM_mosaics/DEM_global_mosaic/ImageServer/exportImage";function ug({planet:s,camera:e,enabled:t,status:n}){const i=new mt,r=new D,o={regionalRelief:{value:null},regionalBounds:{value:new it},regionalOpacity:{value:0}},a=new Map;let l="",c="",u="",d=0,f=0,m=0,x=!1;const p=s.material;p.onBeforeCompile=y=>{Object.assign(y.uniforms,o),y.fragmentShader=`
            uniform sampler2D regionalRelief;
            uniform vec4 regionalBounds;
            uniform float regionalOpacity;
        `+y.fragmentShader.replace("#include <map_fragment>",`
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
        `)};function h(y,g){a.delete(y),a.set(y,g),o.regionalRelief.value=g.texture,o.regionalBounds.value.copy(g.bounds),o.regionalOpacity.value=.93,c=y,n.textContent=`Regional detail · NOAA · ~${g.arcseconds}″ display sampling`}function v(){const y=performance.now();if(y-f<200)return;f=y,s.worldToLocal(r.copy(e.position));const g=r.length()/.11;if(!t()||!p.visible||g>=1.85){l="",c&&(o.regionalOpacity.value=0,n.textContent="",c=""),n.textContent&&!c&&(n.textContent="");return}const b=g<1.27?5:g<1.55?15:45,w=ki.radToDeg(Math.atan2(-r.z,r.x)),M=ki.radToDeg(Math.asin(r.y/r.length())),C=b/2,_=ki.clamp(Math.round(w/C)*C-C,-180,180-b),E=ki.clamp(Math.round(M/C)*C-C,-90,90-b),A=`${b}/${_}/${E}`;if(l!==A&&(d=0),l=A,c===A){n.textContent=`Regional detail · NOAA · ~${a.get(A).arcseconds}″ display sampling`;return}const z=a.get(A);if(z){h(A,z);return}if(u||y<d||y<m)return;const B=1200,R=new URLSearchParams({bbox:[_,E,_+b,E+b].join(","),bboxSR:"4326",imageSR:"4326",size:`${B},${B}`,format:"jpg",renderingRule:JSON.stringify({rasterFunction:"ColorHillshade"}),f:"image"});u=A,m=y+1100,n.textContent="Loading regional NOAA relief…",i.load(`${cg}?${R}`,P=>{if(u="",x){P.dispose();return}const I={texture:P,arcseconds:b*3600/B,bounds:new it((_+180)/360,(E+90)/180,b/360,b/180)};for(a.set(A,I),l===A&&t()&&p.visible&&h(A,I);a.size>8;){const k=[...a.keys()].find(Y=>Y!==c);a.get(k).texture.dispose(),a.delete(k)}},void 0,()=>{u="",!x&&l===A&&(d=performance.now()+2e4,n.textContent="Regional map unavailable. Using global relief.")})}return{update:v,dispose(){x=!0,a.forEach(({texture:y})=>y.dispose()),a.clear()}}}function ic({id:s,label:e,panels:t,actions:n=[],clearLabel:i="Globe",clearTitle:r="Hide windows to explore the globe"}){const o=document.createElement("div");o.id=s,o.innerHTML=`<nav class="earth-window-dock" aria-label="${e}">
        ${t.map(({key:m,label:x})=>`<button type="button" data-open="${m}">${x}</button>`).join("")}
        ${n.map(({key:m,label:x,title:p})=>`<button type="button" data-action="${m}" title="${p}">${x}</button>`).join("")}
        <button type="button" data-clear title="${r}">${i}</button>
        <button type="button" data-reset title="Restore window positions" aria-label="Reset window positions">↺</button>
    </nav>`;const a=new AbortController,l={signal:a.signal},c=[];let u=251;function d({key:m,title:x,side:p=m}){const h=document.createElement("section");h.className=`earth-window earth-window-${p}`,h.setAttribute("aria-label",x),h.innerHTML=`<header><span tabindex="0" role="button" class="earth-window-handle" title="Click to expand or minimise; drag to move">${x}</span><button data-close aria-label="Close ${x}" title="Close panel">×</button></header><div class="earth-window-body"></div>`,o.append(h);const v=h.querySelector(".earth-window-body"),y=h.querySelector(".earth-window-handle"),g=h.querySelector("[data-close]"),b=()=>{var I;(I=P.onHide)==null||I.call(P)},w=o.querySelector(`[data-open="${m}"]`),M=()=>{const I=String(!h.hidden&&!v.hidden);w.setAttribute("aria-expanded",I),y.setAttribute("aria-expanded",I)},C=()=>{h.hidden=!0,b(),M()},_=()=>{var I;innerWidth<900&&c.forEach(k=>{k.panel!==h&&k.hide()}),h.hidden=!1,v.hidden=!1,h.style.zIndex=String(++u),M(),(I=P.onShow)==null||I.call(P)};h.addEventListener("pointerdown",()=>{h.style.zIndex=String(++u)},l);const E=()=>{v.hidden=!0,b(),M()};g.onclick=I=>{I.stopPropagation(),C(),w.focus()};let A=!1;const z=()=>{v.hidden?_():E()};h.querySelector("header").addEventListener("click",I=>{if(!I.target.closest("button")){if(A){A=!1;return}z()}},l),w.onclick=()=>{!h.hidden&&!v.hidden?C():_()};const B=(I,k)=>{const Y=Math.max(8,Math.min(I,innerWidth-h.offsetWidth-8)),$=Math.max(8,Math.min(k,innerHeight-150));Object.assign(h.style,{left:`${Y}px`,top:`${$}px`,right:"auto",maxHeight:`${innerHeight-$-110}px`})};let R=null;y.addEventListener("pointerdown",I=>{if(I.button!==0)return;A=!1;const k=h.getBoundingClientRect();R={id:I.pointerId,x:I.clientX,y:I.clientY,left:k.left,top:k.top},y.setPointerCapture(I.pointerId)},l),y.addEventListener("pointermove",I=>{if(R&&R.id===I.pointerId){const k=I.clientX-R.x,Y=I.clientY-R.y;Math.hypot(k,Y)>5&&(A=!0),A&&B(R.left+k,R.top+Y)}},l);for(const I of["pointerup","pointercancel","lostpointercapture"])y.addEventListener(I,()=>{R=null},l);y.addEventListener("keydown",I=>{if(I.key==="Enter"||I.key===" "){I.preventDefault(),z();return}if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(I.key))return;I.preventDefault();const k=h.getBoundingClientRect();B(k.left+(I.key==="ArrowRight"?20:I.key==="ArrowLeft"?-20:0),k.top+(I.key==="ArrowDown"?20:I.key==="ArrowUp"?-20:0))},l),window.addEventListener("resize",()=>{if(!h.hidden){const I=h.getBoundingClientRect();B(I.left,I.top)}},l);const P={panel:h,body:v,show:_,hide:C,sync:M,onHide:null,onShow:null};return h.hidden=!0,c.push(P),M(),P}const f=Object.fromEntries(t.map(m=>[m.key,d(m)]));return o.querySelector("[data-clear]").onclick=()=>c.forEach(m=>m.hide()),o.querySelector("[data-reset]").onclick=()=>c.forEach(m=>{m.panel.style.cssText=""}),window.addEventListener("keydown",m=>{m.key==="Escape"&&!document.querySelector("dialog[open]")&&c.forEach(x=>x.hide())},l),document.body.append(o),{root:o,panels:f,dispose(){a.abort(),o.remove()}}}function dg(){const s=ic({id:"earth-workspace",label:"Earth windows",panels:[{key:"layers",label:"☷ Layers",title:"Earth layers"},{key:"details",label:"▤ Details",title:"Research & events"}]}),{layers:e,details:t}=s.panels,n={...s,layers:e.panel,layerHost:e.body,detailHost:t.body,onHideDetails:()=>{},showDetails(){t.show(),t.body.scrollTop=0}};return t.onHide=()=>n.onHideDetails(),n}const Gr=[[0,"#64a4ff"],[5,"#48e5da"],[10,"#a8f578"],[15,"#ffd36a"],[20,"#ff725a"]],Cr=Gr.map(([s,e])=>[s,new Ze(e)]),sl=2700,En=21,Lr=Math.PI/180,al=1.15,ol=Array.from({length:En},(s,e)=>Math.sqrt(e/(En-1))),ll=s=>((s+180)%360+360)%360-180;function hg(s){const e=new nc;e.setIndex([0,1,2,2,1,3]),e.setAttribute("position",new xt(new Float32Array([0,-1,0,1,-1,0,0,1,0,1,1,0]),3));const t=new Xr(new Float32Array(sl*(En-1)*11),11).setUsage(xi);e.setAttribute("trailStart",new Qt(t,3,0)),e.setAttribute("trailEnd",new Qt(t,3,3)),e.setAttribute("windColor",new Qt(t,3,6)),e.setAttribute("windFade",new Qt(t,2,9)),e.instanceCount=0;const n=new D,i=new be,r=new Gt({transparent:!0,depthWrite:!1,uniforms:{eye:{value:n},viewport:{value:i}},vertexShader:`attribute vec3 trailStart;attribute vec3 trailEnd;attribute vec3 windColor;
            attribute vec2 windFade;uniform vec2 viewport;
            varying vec3 tint;varying float alpha;varying vec3 point;varying float edge;
            void main(){
                vec4 a=projectionMatrix*modelViewMatrix*vec4(trailStart,1.);
                vec4 b=projectionMatrix*modelViewMatrix*vec4(trailEnd,1.);
                vec2 delta=(b.xy/b.w-a.xy/a.w)*viewport;
                vec2 normal=vec2(-delta.y,delta.x)/max(length(delta),.0001);
                gl_Position=mix(a,b,position.x);
                // Expand the segment to an antialiased ribbon in screen pixels.
                gl_Position.xy+=normal*position.y*2.15/viewport*gl_Position.w;
                point=mix(trailStart,trailEnd,position.x);
                alpha=mix(windFade.x,windFade.y,position.x);
                tint=windColor;
                edge=position.y;
            }`,fragmentShader:`uniform vec3 eye;varying vec3 tint;varying float alpha;varying vec3 point;varying float edge;
            void main(){
                float front=dot(normalize(point),normalize(eye-point));
                float coverage=1.-smoothstep(.5,1.,abs(edge));
                gl_FragColor=vec4(mix(tint,vec3(1.),alpha*.22),alpha*coverage*smoothstep(.07,.26,front));
                #include <encodings_fragment>
            }`}),o=new Ye(e,r);o.visible=!1,o.frustumCulled=!1,o.renderOrder=4,o.onBeforeRender=(m,x,p)=>{p.getWorldPosition(n),o.worldToLocal(n),m.getSize(i)};const a=Array.from({length:sl},()=>({lon:0,lat:0,life:0,count:0,index:0,history:new Float32Array(En*3)}));let l,c=0;function u(m,x){const p=ll(m)+180,h=90-x,v=Math.floor(p),y=Math.floor(h),g=p-v,b=h-y,w=(y*360+v)*2,M=(y*360+(v+1)%360)*2,C=w+720,_=M+720,E=((l[w]*(1-g)+l[M]*g)*(1-b)+(l[C]*(1-g)+l[_]*g)*b)*.01,A=((l[w+1]*(1-g)+l[M+1]*g)*(1-b)+(l[C+1]*(1-g)+l[_+1]*g)*b)*.01;return[E,A]}function d(m){m.lon=Math.random()*360-180,m.lat=Math.asin((Math.random()*2-1)*.995)/Lr,m.life=1.9+Math.random()*2.7,m.count=0,m.index=0}function f(m){if(!o.visible||!l||(c+=m,c<1/30))return;const x=Math.min(c,.07);c=0;let p=0;const h=new Ze;for(const v of a){v.life-=x,(v.life<=0||Math.abs(v.lat)>86)&&d(v);const[y,g]=u(v.lon,v.lat),b=Math.hypot(y,g);v.lon=ll(v.lon+y*al*x/Math.max(.07,Math.cos(v.lat*Lr))),v.lat+=g*al*x;const w=v.lat*Lr,M=v.lon*Lr,C=v.index*3,_=s*1.145;v.history[C]=_*Math.cos(w)*Math.cos(M),v.history[C+1]=_*Math.sin(w),v.history[C+2]=-_*Math.cos(w)*Math.sin(M);const E=v.index;v.index=(E+1)%En,v.count=Math.min(En,v.count+1);const A=Math.min(Cr.length-2,Math.floor(b/5));h.copy(Cr[A][1]).lerp(Cr[A+1][1],Math.min(1,(b-Cr[A][0])/5));const z=Math.min(1,v.life*5);for(let B=1;B<v.count;B++){const R=(E-v.count+B+En)%En*3,P=(R+3)%v.history.length,I=p++*11,k=t.array;k[I]=v.history[R],k[I+1]=v.history[R+1],k[I+2]=v.history[R+2],k[I+3]=v.history[P],k[I+4]=v.history[P+1],k[I+5]=v.history[P+2],k[I+6]=h.r,k[I+7]=h.g,k[I+8]=h.b,k[I+9]=z*ol[B-1],k[I+10]=z*ol[B]}}e.instanceCount=p,t.needsUpdate=!0}return{mesh:o,update:f,setField(m){if(m.byteLength!==360*181*4)throw new Error("Unexpected wind grid");l=new Int16Array(m)}}}const fg={"17,17,17":0,"14,0,14":1,"28,0,28":2,"50,0,50":3,"64,0,64":4,"78,0,78":5,"99,0,99":6,"113,0,113":7,"135,0,135":8,"149,0,149":9,"163,0,163":10,"184,0,184":11,"198,0,198":12,"220,0,220":13,"234,0,234":14,"248,0,248":15,"241,0,255":16,"227,0,255":17,"205,0,255":18,"191,0,255":19,"177,0,255":20,"156,0,255":21,"142,0,255":22,"127,0,255":23,"106,0,255":24,"92,0,255":25,"71,0,255":26,"57,0,255":27,"42,0,255":28,"21,0,255":29,"7,0,255":30,"0,16,255":31,"0,33,255":32,"0,49,255":33,"0,74,255":34,"0,90,255":35,"0,115,255":36,"0,132,255":37,"0,148,255":38,"0,173,255":39,"0,189,255":40,"0,206,255":41,"0,230,255":42,"0,247,255":43,"0,250,241":44,"0,246,227":45,"0,241,212":46,"0,234,191":47,"0,229,177":48,"0,222,156":49,"0,217,142":50,"0,212,127":51,"0,205,106":52,"0,201,92":53,"0,194,71":54,"0,189,57":55,"0,184,42":56,"0,177,21":57,"0,172,7":58,"15,175,0":59,"30,180,0":60,"45,185,0":61,"68,193,0":62,"83,198,0":63,"98,203,0":64,"120,210,0":65,"135,215,0":66,"158,223,0":67,"173,228,0":68,"188,233,0":69,"210,240,0":70,"225,245,0":71,"248,253,0":72,"255,248,0":73,"255,234,0":74,"255,212,0":75,"255,198,0":76,"255,177,0":77,"255,163,0":78,"255,149,0":79,"255,127,0":80,"255,113,0":81,"255,99,0":82,"255,78,0":83,"255,64,0":84,"255,42,0":85,"255,28,0":86,"255,14,0":87,"255,9,9":88,"255,26,26":89,"255,51,51":90,"255,68,68":91,"255,85,85":92,"255,111,111":93,"255,128,128":94,"255,153,153":95,"255,170,170":96,"255,187,187":97,"255,213,213":98,"255,230,230":99,"255,255,255":100},cl="https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi",ul="GHRSST_L4_MUR_Sea_Ice_Concentration",dl={SERVICE:"WMS",VERSION:"1.1.1"},pg=new Map(Object.entries(fg).map(([s,e])=>{const[t,n,i]=s.split(",").map(Number);return[t<<16|n<<8|i,e]}));async function mg(s,e){var h;const t=new URLSearchParams({...dl,REQUEST:"GetCapabilities"}),n=await fetch(`${cl}?${t}`,{signal:e,cache:"no-store"});if(!n.ok)throw new Error("Sea ice catalogue unavailable");const r=[...new DOMParser().parseFromString(await n.text(),"application/xml").getElementsByTagName("Layer")].find(v=>{var y;return((y=v.querySelector(":scope > Name"))==null?void 0:y.textContent)===ul}),o=(h=r==null?void 0:r.querySelector('Extent[name="time"]'))==null?void 0:h.getAttribute("default");if(!o||!/^\d{4}-\d{2}-\d{2}$/.test(o))throw new Error("Sea ice date unavailable");if(o===s)return{date:o};const a=new URLSearchParams({...dl,REQUEST:"GetMap",SRS:"EPSG:4326",BBOX:"-180,-90,180,90",WIDTH:"2048",HEIGHT:"1024",FORMAT:"image/png",TRANSPARENT:"TRUE",LAYERS:ul,STYLES:"",TIME:o}),l=await fetch(`${cl}?${a}`,{signal:e});if(!l.ok)throw new Error("Sea ice image unavailable");const c=await createImageBitmap(await l.blob()),u=document.createElement("canvas");u.width=c.width,u.height=c.height;const d=u.getContext("2d",{willReadFrequently:!0});d.drawImage(c,0,0),c.close();const f=d.getImageData(0,0,u.width,u.height),m=f.data;let x=!1,p=!1;for(let v=0;v<m.length;v+=4){const y=m[v]<<16|m[v+1]<<8|m[v+2],g=m[v+3]?pg.get(y)??0:0,b=g>=15?Math.round(g*2.55):0;m[v]=m[v+1]=m[v+2]=b,m[v+3]=255,b&&(v/4<u.width*u.height/2?x=!0:p=!0)}if(!x||!p)throw new Error("Sea ice map missing polar coverage");return d.putImageData(f,0,0),{date:o,texture:new Kr(u)}}const rc="https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi",sc=["GOES-East_ABI_Band13_Clean_Infrared","GOES-West_ABI_Band13_Clean_Infrared","Himawari_AHI_Band13_Clean_Infrared"],hl=10*60*1e3;async function gg(s){const e=await fetch(`${rc}?SERVICE=WMS&REQUEST=GetCapabilities&VERSION=1.1.1`,{signal:s,cache:"no-store"});if(!e.ok)throw new Error("Satellite catalogue unavailable");const n=[...new DOMParser().parseFromString(await e.text(),"application/xml").getElementsByTagName("Layer")],i=sc.map(o=>{var c;const a=n.find(u=>{var d;return((d=u.querySelector(":scope > Name"))==null?void 0:d.textContent)===o}),l=(c=a==null?void 0:a.querySelector('Extent[name="time"]'))==null?void 0:c.textContent;if(!l)throw new Error("Satellite timestamps unavailable");return l.trim().split(",").map(u=>{const[d,f]=u.split("/");return[Date.parse(d),Date.parse(f??d)]}).filter(([u,d])=>Number.isFinite(u)&&Number.isFinite(d))});if(i.some(o=>!o.length))throw new Error("Satellite timestamps unavailable");const r=Math.min(...i.map(o=>Math.max(...o.map(([,a])=>a))));for(let o=r;o>=r-24*60*60*1e3;o-=hl)if(i.every(a=>a.some(([l,c])=>o>=l&&o<=c&&(o-l)%hl===0)))return new Date(o).toISOString().replace(".000Z","Z");throw new Error("No recent shared satellite observation")}const xg=[{workspace:"mtg_fd",layer:"mtg_fd:ir105_hrfi",style:"mtg_fd:mtg_fd_ir105_hrfi_grayscale",interval:10},{workspace:"msg_iodc",layer:"msg_iodc:ir108",style:"",interval:15}];async function ac(s,e,t,n){const i=await fetch(s,{signal:e});if(!i.ok)throw new Error("Satellite image unavailable");const r=await createImageBitmap(await i.blob()),o=document.createElement("canvas");o.width=t,o.height=n;const a=o.getContext("2d",{willReadFrequently:!0});return a.drawImage(r,0,0,t,n),r.close(),{canvas:o,ctx:a,pixels:a.getImageData(0,0,t,n)}}async function vg(s,e,t,n,i){const r=s.interval*6e4,o=new Date(Math.floor(Date.parse(e)/r)*r).toISOString(),a=new URLSearchParams({SERVICE:"WMS",REQUEST:"GetMap",VERSION:"1.1.1",SRS:"EPSG:4326",BBOX:"-180,-90,180,90",WIDTH:"1024",HEIGHT:"512",FORMAT:"image/png",TRANSPARENT:"TRUE",LAYERS:s.layer,STYLES:s.style,TIME:o}),l=`https://view.eumetsat.int/geoserver/${s.workspace}/wms?${a}`;return(await ac(l,t,n,i)).pixels.data}async function yg(s,e){const i=new URLSearchParams({SERVICE:"WMS",REQUEST:"GetMap",VERSION:"1.1.1",SRS:"EPSG:4326",BBOX:"-180,-90,180,90",WIDTH:String(2048),HEIGHT:String(1024),FORMAT:"image/png",TRANSPARENT:"TRUE",LAYERS:sc.join(","),STYLES:",,",TIME:s}),r=AbortSignal.any([e,AbortSignal.timeout(11e3)]),[{canvas:o,ctx:a,pixels:l},c]=await Promise.all([ac(`${rc}?${i}`,e,2048,1024),Promise.allSettled(xg.map(x=>vg(x,s,r,2048,1024)))]),u=c.filter(x=>x.status==="fulfilled").map(x=>x.value);let d=!1,f=0;for(let x=0;x<l.data.length;x+=4){const h=l.data[x+3]>12?null:u.find(b=>b[x+3]>80);h&&f++;const v=h||l.data,y=.299*v[x]+.587*v[x+1]+.114*v[x+2],g=Math.max(0,Math.min(240,(y-(h?42:85))*(h?1.45:1.85)))*v[x+3]/255;l.data[x]=l.data[x+1]=l.data[x+2]=255,l.data[x+3]=g,g>1&&(d=!0)}if(!d)throw new Error("Satellite image contains no coverage");a.putImageData(l,0,0);const m=new Kr(o);return m.userData.meteosat=f>0,m}const Pr=[{city:"Graz · Austria",lon:15.44,lat:47.07,type:"Invited talk",date:"3 November 2026",title:"A song of ice and fire: From Snowball Earth to Venus",image:"img/news_Graz2026.png",credit:"Graz during the visit. Photograph supplied by Michaël Pons.",text:"Invited talk at the University of Graz, followed by discussions with the geoscience team on ocean–climate connections, paleoclimate and high-pressure metamorphism. Thank you to Menno Fraters and the Graz team for the invitation.",links:[["Visit recap","files/news.html#graz-talk-2026"]]},{city:"Lisbon · Portugal",lon:-9.14,lat:38.72,type:"Conference",date:"September 2025",title:"GeoMOD 2025",image:"https://blogs.egu.eu/wp-content/uploads/sites/32/2025/10/IMG_9496-1024x768.webp",credit:"GeoMOD 2025 participants. Photo: GeoMOD 2025 team; source: EGU Geodynamics Blog.",text:"I presented “Numerical modeling of subduction and rift network connectivity on Earth and Venus” and convened and chaired the Earthsystems, Biogeodynamics and Planetary tectonics session.",links:[["Meeting recap","https://blogs.egu.eu/divisions/gd/2025/11/05/geomod-2025-lisbon-edition/"],["My news entry","files/news.html#geomod-lisbon-2025"]]},{city:"Berlin · Germany",lon:13.405,lat:52.52,type:"Teaching",date:"21–28 September 2026",title:"Planetary Science Summer School · Freie Universität Berlin",image:"img/outreach-planetary-school-2026.png",credit:"School poster supplied by the organisers. Illustration credit on poster: ChatGPT.",text:"I taught Geodynamic World Builder alongside Yijun Wang at the Computational Planetary Science Summer School, connecting numerical tools with regional and global geodynamic modelling.",links:[["School programme","https://geodynchic.userpage.fu-berlin.de/SummerSchool2026/"],["Teaching overview","files/outreach.html#planetary-school"]]},{city:"Potsdam · Germany",lon:13.06,lat:52.4,type:"Teaching",date:"26 September–2 October 2025",title:"Geodynamic Modelling Block Course · University of Potsdam & GFZ",image:"img/news_lectures2025.jpg",credit:"Geodynamic Modelling Block Course 2025. Image from the existing website news entry.",text:"I co-taught this course with Sascha Brune, combining lectures on rheology, convection, rifting, subduction and surface processes with practical work in ASPECT, FastScape, Python and ParaView. Students designed and visualised their own models.",links:[["Course module","https://www.uni-potsdam.de/fileadmin/projects/geo/02_Studium/Modulhandbuch/GEW-MC02.pdf"],["Teaching overview","files/outreach.html#potsdam-teaching"]]},{city:"Vienna · Austria",lon:16.37,lat:48.21,type:"Conference",date:"3–8 May 2026",title:"EGU General Assembly 2026",image:"img/news_EGU2026.jpg",credit:"EGU General Assembly 2026. Image from the existing website news entry.",text:"I presented my work linking GPlately with the Geodynamic World Builder and new global geodynamic models exploring plate tectonic regimes and deep-Earth–surface coupling.",links:[["EGU26 news","files/news.html#egu26-vienna"],["Earth modelling videos","https://www.youtube.com/watch?v=KOau3vXb5KE"]],upcoming:{title:"Upcoming · EGU27, 4–9 April 2027",text:"Leading subduction dynamics, co-leading geoscientific visualization, and co-convening surface fingerprints of deep Earth dynamics. Planned event; not a completed visit.",links:[["GD2.5 · Lead convener","https://meetingorganizer.copernicus.org/EGU27/session/59791"],["GS1.18 · Co-leading organisation","https://meetingorganizer.copernicus.org/EGU27/session/61841"],["GD4.5 · Co-convener","https://meetingorganizer.copernicus.org/EGU27/session/59810"]]}}],fl=new Ln,Rr=new D;class ca extends nc{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new bt(e,3)),this.setAttribute("uv",new bt(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new Xr(t,6,1);return this.setAttribute("instanceStart",new Qt(n,3,0)),this.setAttribute("instanceEnd",new Qt(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new Xr(t,6,1);return this.setAttribute("instanceColorStart",new Qt(n,3,0)),this.setAttribute("instanceColorEnd",new Qt(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Jm(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),fl.setFromBufferAttribute(t),this.boundingBox.union(fl))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Rr.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Rr)),Rr.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Rr));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}Ae.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new be(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Ht.line={uniforms:ga.merge([Ae.common,Ae.fog,Ae.line]),vertexShader:`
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
		`};class ua extends Gt{constructor(e){super({type:"LineMaterial",uniforms:ga.clone(Ht.line.uniforms),vertexShader:Ht.line.vertexShader,fragmentShader:Ht.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(t){this.uniforms.diffuse.value=t}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(t){this.uniforms.linewidth.value=t}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(t){!!t!="USE_DASH"in this.defines&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(t){this.uniforms.dashScale.value=t}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(t){this.uniforms.dashSize.value=t}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(t){this.uniforms.dashOffset.value=t}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(t){this.uniforms.gapSize.value=t}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(t){this.uniforms.opacity.value=t}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(t){this.uniforms.resolution.value.copy(t)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(t){!!t!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}const pl=new D,ml=new D,At=new it,Ct=new it,an=new it,Xs=new D,$s=new ht,Lt=new og,gl=new D,Dr=new Ln,Ir=new Kn,on=new it;let ln,Wn;function xl(s,e,t){return on.set(0,0,-e,1).applyMatrix4(s.projectionMatrix),on.multiplyScalar(1/on.w),on.x=Wn/t.width,on.y=Wn/t.height,on.applyMatrix4(s.projectionMatrixInverse),on.multiplyScalar(1/on.w),Math.abs(Math.max(on.x,on.y))}function _g(s,e){const t=s.matrixWorld,n=s.geometry,i=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,i.count);for(let a=0,l=o;a<l;a++){Lt.start.fromBufferAttribute(i,a),Lt.end.fromBufferAttribute(r,a),Lt.applyMatrix4(t);const c=new D,u=new D;ln.distanceSqToSegment(Lt.start,Lt.end,u,c),u.distanceTo(c)<Wn*.5&&e.push({point:u,pointOnLine:c,distance:ln.origin.distanceTo(u),object:s,face:null,faceIndex:a,uv:null,uv2:null})}}function bg(s,e,t){const n=e.projectionMatrix,r=s.material.resolution,o=s.matrixWorld,a=s.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,u=Math.min(a.instanceCount,l.count),d=-e.near;ln.at(1,an),an.w=1,an.applyMatrix4(e.matrixWorldInverse),an.applyMatrix4(n),an.multiplyScalar(1/an.w),an.x*=r.x/2,an.y*=r.y/2,an.z=0,Xs.copy(an),$s.multiplyMatrices(e.matrixWorldInverse,o);for(let f=0,m=u;f<m;f++){if(At.fromBufferAttribute(l,f),Ct.fromBufferAttribute(c,f),At.w=1,Ct.w=1,At.applyMatrix4($s),Ct.applyMatrix4($s),At.z>d&&Ct.z>d)continue;if(At.z>d){const g=At.z-Ct.z,b=(At.z-d)/g;At.lerp(Ct,b)}else if(Ct.z>d){const g=Ct.z-At.z,b=(Ct.z-d)/g;Ct.lerp(At,b)}At.applyMatrix4(n),Ct.applyMatrix4(n),At.multiplyScalar(1/At.w),Ct.multiplyScalar(1/Ct.w),At.x*=r.x/2,At.y*=r.y/2,Ct.x*=r.x/2,Ct.y*=r.y/2,Lt.start.copy(At),Lt.start.z=0,Lt.end.copy(Ct),Lt.end.z=0;const p=Lt.closestPointToPointParameter(Xs,!0);Lt.at(p,gl);const h=ki.lerp(At.z,Ct.z,p),v=h>=-1&&h<=1,y=Xs.distanceTo(gl)<Wn*.5;if(v&&y){Lt.start.fromBufferAttribute(l,f),Lt.end.fromBufferAttribute(c,f),Lt.start.applyMatrix4(o),Lt.end.applyMatrix4(o);const g=new D,b=new D;ln.distanceSqToSegment(Lt.start,Lt.end,b,g),t.push({point:b,pointOnLine:g,distance:ln.origin.distanceTo(b),object:s,face:null,faceIndex:f,uv:null,uv2:null})}}}class vl extends Ye{constructor(e=new ca,t=new ua({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)pl.fromBufferAttribute(t,o),ml.fromBufferAttribute(n,o),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+pl.distanceTo(ml);const r=new Xr(i,2,1);return e.setAttribute("instanceDistanceStart",new Qt(r,1,0)),e.setAttribute("instanceDistanceEnd",new Qt(r,1,1)),this}raycast(e,t){const n=this.material.worldUnits,i=e.camera;i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;ln=e.ray;const o=this.matrixWorld,a=this.geometry,l=this.material;Wn=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Ir.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=Wn*.5;else{const d=Math.max(i.near,Ir.distanceToPoint(ln.origin));c=xl(i,d,l.resolution)}if(Ir.radius+=c,ln.intersectsSphere(Ir)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Dr.copy(a.boundingBox).applyMatrix4(o);let u;if(n)u=Wn*.5;else{const d=Math.max(i.near,Dr.distanceToPoint(ln.origin));u=xl(i,d,l.resolution)}Dr.expandByScalar(u),ln.intersectsBox(Dr)!==!1&&(n?_g(this,t):bg(this,i,t))}}const yl={pons22:["Pons et al. (2022)","Hindered trench migration due to slab steepening controls the formation of the Central Andes","10.1029/2022JB025229"],pons23:["Pons et al. (2023)","Localization of deformation in a non-collisional subduction orogen: Sierras Pampeanas, Argentina","10.1029/2023TC007765"],piceda:["Rodriguez Piceda et al. (2022)","Controls of the lithospheric thermal field: the southern Central Andes","10.2113/2022/2237272"],liu:["Liu et al. (2022)","Controls of the foreland deformation pattern in the orogen–foreland shortening system","10.1029/2021TC007121"],yuan:["Yuan et al. (2024)","Coordination between deformation, precipitation, and erosion during orogenic growth","10.1038/s41467-024-54690-4"],volcanic:["Li et al. (2026)","Intraplate volcanism driven by slab–plume interaction: Eifel, Massif Central and Hainan","10.1029/2025JB032799"],reefs:["Lei et al. (2026)","Geodynamic controls on the habitable basement of shallow coral reefs at rifted continental margins","10.1016/j.epsl.2026.120073"],inheritance:["Li et al. (2026)","The impact of orogenic inheritance on rifted margin formation","10.1029/2025TC009156"],active:["Koptev et al. (2026)","Numerical modeling of purely active (plume-produced) continental rifting and break-up","10.1029/2025JB033048"],sharma:["Sharma et al. (2026)","Subduction dynamics driven by crustal heterogeneities in the subducting plate","10.3389/feart.2026.1843183"],global:["Roy et al. (2025)","Lowermost mantle flow at thermochemical piles constrained by shear wave anisotropy: global simulations","10.1029/2025GC012510"],anisotropy:["Roy et al. (2025)","Modeling anisotropic signature of slab-induced mantle plumes from thermochemical piles","10.1029/2024GL113299"],temperature:["Steinberger et al. (2025)","Why are plume excess temperatures much less than the temperature drop across the lowermost-mantle thermal boundary layer?","10.1029/2024JB030111"]},Fn=[{name:"Mount Etna · Sicily, Italy",lon:15,lat:37.75,kind:"Regional modelling",papers:[],video:{id:"ZRXG1nGyR-E",title:"Etna flank collapse and strain localisation"},note:"Numerical modelling of volcanic flank collapse and strain localisation. Explore the simulation in the linked video."},{name:"Central Andes · Altiplano–Puna",lon:-67,lat:-22,kind:"Regional study & model comparisons",papers:["pons22","liu","yuan"],video:{id:"bgVbXprFRz0",title:"Flat slab subduction in Central Andes"},note:"Subduction and orogenic growth; foreland deformation and coupled rainfall–erosion comparisons."},{name:"Sierras Pampeanas · Argentina",lon:-66,lat:-31,kind:"Regional study & model application",papers:["pons23","liu"],note:"Broken foreland, flat-slab subduction and inherited plate strength."},{name:"Southern Central Andes",lon:-70,lat:-35,kind:"Regional study",papers:["piceda"],note:"Lithospheric thermal model spanning 29–39°S. The marker represents the broader study region."},{name:"Colorado Plateau & southern Rockies",lon:-108,lat:38,kind:"Model application",papers:["liu"],note:"Comparison with Laramide foreland deformation; see discussion section 4.3."},{name:"Eifel · Germany",lon:6.8,lat:50.2,kind:"Model application",papers:["volcanic"],note:"Application of slab–plume interaction models to intraplate volcanism."},{name:"Massif Central · France",lon:3,lat:45.5,kind:"Model application",papers:["volcanic"],note:"Application of slab–plume interaction models to intraplate volcanism."},{name:"Hainan · China",lon:110,lat:19.5,kind:"Model application",papers:["volcanic"],note:"Application of slab–plume interaction models to intraplate volcanism."},{name:"Himalayas",lon:84,lat:28,kind:"Natural comparison",papers:["yuan"],note:"Comparison of coupled deformation, precipitation and erosion models with mountain-belt observations."},{name:"Southern Alps · New Zealand",lon:170.5,lat:-43.5,kind:"Natural comparison",papers:["yuan"],note:"Comparison with the interaction of mountain growth, rainfall and erosion."},{name:"South China Sea",lon:114,lat:16,kind:"Natural analogue",papers:["reefs"],note:"Wide-rift example used to interpret habitable basement for shallow coral reefs; not a site-specific reef prediction."},{name:"Red Sea",lon:38,lat:21,kind:"Natural analogue",papers:["reefs"],note:"Narrow-rift example in the coral-reef basement study; not a site-specific reef prediction."}],wg=[["global","Global mantle model"],["anisotropy","Conceptual deep-mantle model"],["temperature","Global and conceptual plume models"],["inheritance","Conceptual shortening–rifting models"],["active","Conceptual plume-driven rifting models"],["sharma","Conceptual subduction models with natural comparisons"]],Sg={pons22:{count:12,format:"MP4",url:"https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2022JB025229"},yuan:{count:6,format:"AVI",url:"https://www.nature.com/articles/s41467-024-54690-4"},volcanic:{count:3,format:"MP4",url:"https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025JB032799"},inheritance:{count:3,format:"MP4",url:"https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025TC009156"}},Et="/website_MP/";function Tn(s,e,t){const n=(90-e)*Math.PI/180,i=(s+180)*Math.PI/180;return new D(-t*Math.sin(n)*Math.cos(i),t*Math.cos(n),t*Math.sin(n)*Math.sin(i))}function _l(s,e,t,n,i){const r=[[0,0],[.004,.012],[.011,.035],[.016,.048],[.017,.055],[.014,.064],[.008,.07],[0,.073]],o=new Sa(r.map(([l,c])=>new be(l*s,c*s)),20),a=new Ye(o,new Wt({color:e,transparent:!0,opacity:.65,depthWrite:!1}));return a.position.copy(Tn(t,n,i)),a.quaternion.setFromUnitVectors(new D(0,1,0),a.position.clone().normalize()),a}function Ta(s,e,t,{researchEnabled:n=!1,atmosphereEnabled:i=!0,detailHost:r=null,onSelect:o=()=>{}}={}){var H,ie,Ee,Oe,$e,Ue;const a=new jt;s.add(a);let l=!0;const c=new AbortController,u=new mt().load(`${Et}Texture_planets/Earth-clouds.png`),d=new Ye(new ut(e*1.15,96,48),new Wt({map:u,transparent:!0,opacity:.78,depthWrite:!1}));d.visible=i,a.add(d);const f=new Ye(new ut(e*1.12,48,24),new Gt({vertexShader:"varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n; varying vec3 v; void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),3.);gl_FragColor=vec4(.18,.55,1.,rim*.45);}",transparent:!0,depthWrite:!1,side:Tt,blending:cn}));f.visible=i,a.add(f);const m=e*1.148,x=new Gt({transparent:!0,depthWrite:!1,uniforms:{cloudMap:{value:null},density:{value:.9},eye:{value:new D},outerRadius:{value:m}},vertexShader:`varying vec3 shellPoint;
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
            }`}),p=new Ye(new ut(m,96,64),x);p.visible=!1,p.renderOrder=1,p.onBeforeRender=(N,X,re)=>{re.getWorldPosition(x.uniforms.eye.value),p.worldToLocal(x.uniforms.eye.value)},a.add(p);let h=null;function v(N){h=N,x.uniforms.cloudMap.value=N}function y(N){x.uniforms.density.value=N}const g=["04","06","08","10","12"],b=new Map;let w=4,M=0,C=!1,_=0,E,A,z,B;function R(){clearTimeout(z),B==null||B.abort()}async function P(){R();const N=new AbortController;B=N;const X=setTimeout(()=>N.abort(),25e3),re=t.querySelector(".weather-status"),ae=()=>l&&B===N;(!E||!re.textContent.startsWith("Latest available"))&&(re.textContent="Finding latest satellite imagery…");try{const ye=await gg(N.signal);if(ye!==A){const ze=await yg(ye,N.signal);if(!ae()||N.signal.aborted){ze.dispose();return}E==null||E.dispose(),E=ze,A=ye}if(!ae()||N.signal.aborted)return;v(E),p.visible=!0,re.textContent=`Latest available · ${A.replace("T"," ").replace(":00Z"," UTC")}${E.userData.meteosat?" · Meteosat gap fill":""}`}catch{if(!ae())return;re.textContent=A?`Refresh unavailable. Last loaded: ${A.replace("T"," ").replace(":00Z"," UTC")}`:"Latest imagery unavailable. Try the archive."}finally{clearTimeout(X),ae()&&(z=setTimeout(P,10*60*1e3))}}function I(){R(),B=null,++_,Y(!1);const N=t.querySelector("[data-weather-mode]").value==="latest";t.querySelector("[data-weather-archive]").hidden=N,N?(p.visible=!!E,E&&v(E),P()):(p.visible=!1,k(w))}function k(N){w=N;const X=++_,re=t.querySelector(".weather-status"),ae=`9 Dec 2026 · ${g[N]}:00 UTC`;function ye(qe){!l||X!==_||!t.querySelector('[data-layer="weather"]').checked||(v(qe),p.visible=!0,t.querySelector("[data-weather-time]").value=String(N),re.textContent=ae)}const ze=g[N];if(b.has(ze)){ye(b.get(ze));return}re.textContent=`Loading ${ae}…`,new mt().load(`${Et}data/weather/ir-${ze}.webp`,qe=>{if(!l){qe.dispose();return}const Ge=b.get(ze);Ge?qe.dispose():b.set(ze,qe),ye(Ge||qe)},void 0,()=>{l&&X===_&&(re.textContent="Satellite frame unavailable.")})}function Y(N){C=N,M=0;const X=t.querySelector("[data-weather-play]");X&&(X.textContent=N?"Pause playback":"Play weather",X.setAttribute("aria-pressed",String(N)))}let $=[],ce,se,Z=!1;const W=new jt;W.visible=!1,a.add(W);function oe(){const N=$.map(({lon:X,lat:re})=>Tn(X,re,je(X,re)+e*.009));ce.geometry.dispose(),ce.geometry=new dt().setFromPoints(N)}async function he(){if(ce||Z)return;Z=!0;const N=t.querySelector(".volcano-status");N.textContent="Loading volcanoes…";try{const X=await fetch(`${Et}data/earth-volcanoes.json`,{signal:c.signal});if(!X.ok)throw new Error("Unavailable");const re=await X.json();if(!l)return;$=re;const ae=document.createElement("canvas");ae.width=ae.height=32;const ye=ae.getContext("2d");ye.beginPath(),ye.moveTo(16,3),ye.lineTo(29,27),ye.lineTo(3,27),ye.closePath(),ye.fillStyle="#ff742e",ye.fill(),ye.strokeStyle="#fff2c4",ye.lineWidth=2,ye.stroke(),se=new Kr(ae),ce=new Bs(new dt,new Ur({map:se,size:10,sizeAttenuation:!1,alphaTest:.45})),oe(),W.add(ce);const ze=t.querySelector("[data-volcano-select]");$.forEach((qe,Ge)=>ze.add(new Option(`${qe.name} · ${qe.country}`,String(Ge)))),ze.disabled=!1,N.textContent=`${$.length.toLocaleString()} catalogue entries. Click a triangle or choose a name below.`}catch(X){X.name!=="AbortError"&&(N.textContent="Could not load volcanoes. Switch off and on to retry.")}finally{Z=!1}}function pe(N){const X=$[N];if(!X||!r)return;q(),Se="volcano",nt.querySelector(".global-paper-list").hidden=!0;const re=nt.querySelector(".research-detail"),ae=document.createElement("h4");ae.textContent=X.name;const ye=document.createElement("p");ye.textContent=[X.country,X.type].filter(Boolean).join(" · ");const ze=document.createElement("a");ze.href=`https://volcano.si.edu/volcano.cfm?vn=${X.id}`,ze.target="_blank",ze.rel="noopener",ze.textContent="Smithsonian volcano profile ↗",re.replaceChildren(ae,ye,ze),t.querySelector("[data-volcano-select]").value=String(N),o()}function V(N,X,re,ae){if(!W.visible||!ce)return!1;const ye=new D,ze=new D,qe=new D,Ge=s.getWorldPosition(new D),Be=N.getWorldPosition(new D),ot=ce.geometry.attributes.position;let et=8,lt=-1;for(let It=0;It<ot.count;It++){if(ze.fromBufferAttribute(ot,It).applyMatrix4(ce.matrixWorld),qe.copy(ze).sub(Ge).dot(Be)-qe.dot(ze)<=0||(ye.copy(ze).project(N),ye.z<-1||ye.z>1))continue;const Vt=Math.hypot(X.left+(ye.x+1)*X.width/2-re,X.top+(1-ye.y)*X.height/2-ae);Vt<et&&(et=Vt,lt=It)}return lt<0?!1:(pe(lt),!0)}function we(N,X,re,ae=!1){return new Gt({transparent:!0,depthWrite:!1,uniforms:{iceMap:{value:N},terrain:{value:s.material.displacementMap},terrainScale:{value:s.material.displacementScale},iceLift:{value:X},opacity:{value:re},sea:{value:ae}},vertexShader:`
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
        `})}let xe,Re=!1,_e=!1;function Ne(){return t.querySelector('[data-layer="weather"]').checked?t.querySelector("[data-weather-wind]").checked:t.querySelector('[data-layer="wind"]').checked}function K(){const N=Ne();t.querySelector(".wind-controls").hidden=!N,t.querySelector("[data-standalone-wind]").hidden=t.querySelector('[data-layer="weather"]').checked,J(N)}async function J(N){if(Re){xe.mesh.visible=N;return}if(!N||_e)return;_e=!0;const X=t.querySelector(".wind-status");X.textContent="Loading wind analysis…";try{const re=await fetch(`${Et}data/earth-wind-gfs.bin`,{signal:c.signal});if(!re.ok)throw new Error("Wind data unavailable");const ae=await re.arrayBuffer();if(!l)return;xe=hg(e),xe.setField(ae),a.add(xe.mesh),xe.mesh.visible=Ne(),Re=!0,X.textContent="GFS analysis · 10 Dec 2026, 06:00 UTC"}catch(re){re.name!=="AbortError"&&(X.textContent="Wind analysis unavailable. Toggle to retry.")}finally{_e=!1}}let ve,Me,me,ke,Fe,fe,De;function Ve(){clearTimeout(fe),De==null||De.abort(),De=null}async function L(){Ve();const N=new AbortController;De=N;const X=t.querySelector(".sea-ice-status"),re=AbortSignal.any([N.signal,AbortSignal.timeout(25e3)]);me||(X.textContent="Finding latest sea-ice analysis…");try{const{date:ae,texture:ye}=await mg(Fe,re);if(!l||De!==N){ye==null||ye.dispose();return}ye&&(ke==null||ke.dispose(),ke=ye,Fe=ae,me?me.material.uniforms.iceMap.value=ye:(me=new Ye(s.geometry,we(ye,e*.006,ne?.43:.76,!0)),a.add(me))),me.visible=!0,X.textContent=`Latest daily analysis · ${Fe} UTC`}catch{if(!l||De!==N)return;X.textContent=Fe?`Refresh unavailable. Last loaded: ${Fe} UTC`:"Sea-ice imagery unavailable. Toggle to retry."}finally{l&&De===N&&(fe=setTimeout(L,60*60*1e3))}}function S(N){if(N&&!ve){const X=t.querySelector(".ice-status");Me=new mt().load(`${Et}data/earth-land-ice.png`,()=>{l&&(X.textContent="")},void 0,()=>{l&&(Me.dispose(),a.remove(ve),ve.material.dispose(),ve=null,X.textContent="Could not load land ice. Switch off and on to retry.")});const ae=we(Me,e*.023,ne?.44:.65);ve=new Ye(s.geometry,ae),ve.renderOrder=0,a.add(ve)}ve&&(ve.visible=N)}let j,ue,le,de,F=!1;function te(){if(!le)return;const N=[];for(const ae of le){let ye=null;for(const[ze,qe]of ae){const Ge=Tn(ze,qe,je(ze,qe)+e*.003);ye&&N.push(ye.x,ye.y,ye.z,Ge.x,Ge.y,Ge.z),ye=Ge}}const X=new ca().setPositions(N);if(de){de.geometry.dispose(),de.geometry=X;return}const re=new ua({color:16740813,linewidth:1.5});de=new vl(X,re),de.onBeforeRender=ae=>ae.getSize(re.resolution),a.add(de)}function Q(N){if(N&&!j){ue=new mt().load(`${Et}data/earth-lithology.png`,void 0,void 0,()=>{l&&(t.querySelector(".lithology-status").textContent="The geology texture could not load.")});const X=new Un({map:ue,transparent:!0,opacity:ne?.35:.83,depthWrite:!1,displacementMap:s.material.displacementMap,displacementScale:s.material.displacementScale??0,displacementBias:s.material.displacementBias??0,shininess:0,polygonOffset:!0,polygonOffsetFactor:-1});j=new Ye(s.geometry.clone(),X),j.scale.setScalar(1.002),j.renderOrder=-1,a.add(j)}j&&(j.visible=N)}async function Te(N){if(de){de.visible=N;return}if(!N||F)return;F=!0;const X=t.querySelector(".fault-status");X.textContent="Loading mapped faults…";try{const re=await fetch(`${Et}data/earth-active-faults.json`,{signal:c.signal});if(!re.ok)throw new Error("Unavailable");const ae=await re.json();if(!l)return;le=ae,te(),de.visible=t.querySelector('[data-layer="faults"]').checked,X.textContent=`${le.length.toLocaleString()} mapped traces. Coverage varies by region.`}catch(re){re.name!=="AbortError"&&(X.textContent="Could not load faults. Switch off and on to retry.")}finally{F=!1}}const Pe=new jt;Pe.visible=!1,a.add(Pe);const Le={subduction:!0,transform:!0,divergent:!0,convergent:!0},Ie=new jt;Ie.visible=!1,a.add(Ie);let Ce=[],He=0,je=()=>e*1.075;function rt(){for(const X of[...Ie.children])Ie.remove(X),X.geometry.dispose(),X.material.dispose();const N=[[],[],[]];for(const X of Ce){const[re,ae,ye]=X.geometry.coordinates;N[ye<70?0:ye<300?1:2].push(Tn(re,ae,je(re,ae)+e*.008))}N.forEach((X,re)=>{X.length&&Ie.add(new Bs(new dt().setFromPoints(X),new Ur({color:[16765286,16743531,12423935][re],size:5,sizeAttenuation:!1})))})}const U=new jt;U.visible=n,a.add(U);const O=Fn.map((N,X)=>{const re=_l(e,N.kind.startsWith("Regional")?16765286:14263807,N.lon,N.lat,e*1.004);return re.userData.region=X,U.add(re),re}),G=new jt;G.visible=!!r,a.add(G);const ee={"Invited talk":16745415,Conference:4446704,Teaching:8449433},ge=r?Pr.map(N=>{const X=_l(e*.85,ee[N.type],N.lon,N.lat,e*1.004);return G.add(X),X}):[];let Se="research";const Xe=N=>N.startsWith("https://")?N:`${Et}${N}`,tt=N=>`<ul>${N.map(([X,re])=>`<li><a href="${Xe(re)}" target="_blank" rel="noopener noreferrer">${X} ↗</a></li>`).join("")}</ul>`;function st(N){Se="event",nt.querySelector(".global-paper-list").hidden=!0;const X=Pr[N];t.querySelector("[data-event]").value=String(N),o(),nt.querySelector(".research-detail").innerHTML=`<h4>${X.city}</h4><p><strong>${X.type} · ${X.date}</strong></p><h4>${X.title}</h4><figure class="earth-event-photo"><a href="${Xe(X.image)}" target="_blank" rel="noopener noreferrer" aria-label="Enlarge event image"><img src="${Xe(X.image)}" alt="${X.title}" loading="lazy"></a><figcaption>${X.credit}</figcaption></figure><p>${X.text}</p>${tt(X.links)}${X.upcoming?`<hr><h4>${X.upcoming.title}</h4><p>${X.upcoming.text}</p>${tt(X.upcoming.links)}`:""}`,ge.forEach((re,ae)=>re.scale.setScalar(ae===N?1.6:1)),O.forEach(re=>re.scale.setScalar(1))}const Ke=N=>{const[X,re,ae]=yl[N],ye=Sg[N];return`<li><a href="https://doi.org/${ae}" target="_blank" rel="noopener">${X} — ${re} ↗</a>${ye?`<p><a href="${ye.url}" target="_blank" rel="noopener">▶ ${ye.count} supplementary movies (${ye.format}) · publisher ↗</a><small>Open the article’s Supplementary / Supporting Information section. These are the paper’s model experiments, not necessarily site-specific simulations.</small></p>`:""}</li>`},ft=[["d9b57b","Unconsolidated sediment"],["ec7059","Mafic volcanic"],["f0d68a","Siliciclastic sedimentary"],["ad78a8","Mafic plutonic"],["c5a276","Mixed sedimentary"],["69bbaf","Carbonate sedimentary"],["dc677b","Felsic volcanic"],["a19ada","Metamorphic"],["a96aaa","Felsic plutonic"],["f19665","Intermediate volcanic"],["77a8ce","Water bodies"],["fb9679","Pyroclastic"],["947baa","Intermediate plutonic"],["8fd5c9","Evaporites"],["d3edf7","Ice and glaciers"]];t.innerHTML=`<h3>Map overlays</h3>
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
          <ul class="lithology-legend">${ft.map(([N,X])=>`<li><span aria-hidden="true" style="background:#${N}"></span>${X}</li>`).join("")}</ul>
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
      <label><input type="checkbox" data-layer="air" ${i?"checked":""}> Clouds & atmosphere</label>
      ${r?`<label><input type="checkbox" data-layer="weather"> Satellite weather · infrared</label>
      <div class="weather-controls" hidden>
        <label><input type="checkbox" data-weather-wind checked> Show wind streamlines</label>
        <small>Latest combines GOES East, GOES West and Himawari with Meteosat where available. Polar gaps remain. Brighter areas often indicate colder cloud tops. Cloud depth is illustrative. Latest checks every 10 minutes.</small>
        <label>Weather source <select data-weather-mode><option value="latest">Latest satellite imagery</option><option value="archive">Archived playback · 9 Dec 2026</option></select></label>
        <div data-weather-archive hidden><label>Observation time <select data-weather-time>${g.map((N,X)=>`<option value="${X}" ${X===4?"selected":""}>${N}:00 UTC</option>`).join("")}</select></label>
        <button type="button" data-weather-play aria-pressed="false">Play weather</button></div>
        <label>Satellite opacity <input type="range" data-weather-opacity min=".15" max="1" step=".05" value=".9"></label>
        <small class="weather-status" role="status"></small>
        <small><a href="https://worldview.earthdata.nasa.gov/" target="_blank" rel="noopener">Browse current imagery in NASA Worldview ↗</a></small>
      </div>`:""}
      ${r?`<label data-standalone-wind><input type="checkbox" data-layer="wind"> Wind · animated streamlines</label>
      <div class="wind-controls" hidden>
        <small class="wind-status" role="status"></small>
        <small>Wind speed · metres per second (m/s)</small>
        <div class="wind-legend" style="--wind-gradient:linear-gradient(90deg,${Gr.map(([,N])=>N).join(",")})">
           ${Gr.map(([N],X)=>`<span>${N}${X===Gr.length-1?"+":""}</span>`).join("")}
        </div>
        <small>Model winds 10 m above the surface. Motion is sped up through this dated snapshot.</small>
        <small><a href="https://www.nco.ncep.noaa.gov/pmb/products/gfs/nomads/" target="_blank" rel="noopener">NOAA Global Forecast System ↗</a></small>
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
      ${r?`<label><input type="checkbox" data-layer="events" checked> Talks, conferences & teaching</label><div class="science-events"><p><span style="color:#ff83c7">● Invited talks</span> · <span style="color:#43d9f0">● Conferences</span> · <span style="color:#80ed99">● Teaching</span></p><label>Event city <select data-event>${Pr.map((N,X)=>`<option value="${X}">${N.city}</option>`).join("")}</select></label><button type="button" data-open-event>Open event details</button><small>City-centre markers. Nearby cities may overlap: use the list to select Berlin or Potsdam.</small></div>`:""}

      <p class="science-status" role="status"></p>
      <div class="science-sites" ${n?"":"hidden"}>
        <p class="layer-hint">${Fn.length} locations · ${Object.keys(yl).length} papers</p>
        <label>Research region <select data-region>${Fn.map((N,X)=>`<option value="${X}">${N.name}</option>`).join("")}</select></label>
        <div class="research-detail" aria-live="polite"></div>
        <details class="layer-help"><summary>About these markers</summary><small>Approximate region centres, not simulation domains or fieldwork sites. Gold: regional studies. Purple: model applications or natural comparisons.</small></details>
        <details class="global-paper-list"><summary>Global & process models · 6 papers</summary><ul>${wg.map(([N,X])=>Ke(N).replace("</li>",`<small>${X} · no unique surface location</small></li>`)).join("")}</ul></details>
      </div>
      <details class="layer-help"><summary>Data sources & credits</summary><small>Cloud animation and relief are illustrative, not live weather. <a href="https://github.com/mrdoob/three.js/tree/master/examples/textures/planets" target="_blank" rel="noopener">Cloud texture: Three.js examples</a>. Boundaries: <a href="https://github.com/fraxen/tectonicplates" target="_blank" rel="noopener">PB2002, Bird (2003); H. Ahlenius/Nordpil, ODC-By</a>. Earthquakes: <a href="https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php" target="_blank" rel="noopener">USGS earthquake catalogue</a>: dated one-year snapshot or recent 30-day feed. Symbols show epicentres; colour indicates depth, not rupture size.</small></details>`;const nt=r||t;if(r){r.append(t.querySelector(".research-detail")),r.append(t.querySelector(".global-paper-list"));const N=document.createElement("button");N.type="button",N.textContent="Open papers & videos",N.onclick=()=>We(Number(t.querySelector("[data-region]").value)),t.querySelector(".science-sites").append(N)}const Pt=t.querySelector(".science-status"),Zt={plates:!1,quakes:!1};r&&(t.querySelector("[data-event]").onchange=N=>st(Number(N.target.value)),t.querySelector("[data-open-event]").onclick=()=>st(Number(t.querySelector("[data-event]").value)));function We(N=0,X=!0){Se="research",nt.querySelector(".global-paper-list").hidden=!1,ge.forEach(ae=>ae.scale.setScalar(1));const re=Fn[N];if(X&&o(),t.querySelector("[data-region]").value=String(N),nt.querySelector(".research-detail").innerHTML=`<h4>${re.name}</h4><p>${re.kind} · ${re.note}</p><ul>${re.papers.map(Ke).join("")}</ul>${re.video?`<div class="research-video-player"></div><p><a href="https://www.youtube.com/watch?v=${re.video.id}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></p>`:""}`,re.video){const ae=nt.querySelector(".research-video-player"),ye=()=>{const ze=document.createElement("iframe");ze.src=`https://www.youtube-nocookie.com/embed/${re.video.id}?autoplay=1`,ze.title=re.video.title,ze.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",ze.allowFullscreen=!0,ae.replaceChildren(ze)};{const ze=document.createElement("button");ze.type="button",ze.textContent=`▶ Play ${re.video.title}`,ze.onclick=ye,ae.append(ze)}}O.forEach((ae,ye)=>ae.scale.setScalar(ye===N?1.6:1))}(H=t.querySelector("[data-volcano-select]"))==null||H.addEventListener("change",N=>{N.target.value!==""&&pe(Number(N.target.value))}),t.querySelector("[data-region]").onchange=N=>We(Number(N.target.value)),We(0,!1);async function Je(){const N=++He,X=t.querySelector("[data-quake-period]").value,re=t.querySelector(".quake-status");re.textContent="Loading earthquakes…",Ce=[],rt();try{const ae=await fetch(X==="year"?`${Et}data/earthquakes-year.json`:"https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_month.geojson",{signal:c.signal});if(!ae.ok)throw new Error("Unavailable");const ye=await ae.json();if(!l||N!==He)return;Ce=ye.features.filter(ze=>{var qe;return((qe=ze.geometry)==null?void 0:qe.type)==="Point"}),rt(),re.textContent=`${Ce.length.toLocaleString()} earthquakes · M4.5+ · ${X==="year"?"USGS snapshot, 10 Dec 2025–9 Dec 2026 (not live)":"USGS past 30 days; feed updated "+new Date(ye.metadata.generated).toISOString().slice(0,16).replace("T"," ")+" UTC"}.`}catch(ae){ae.name!=="AbortError"&&N===He&&(re.textContent="Could not load this catalogue. Select the one-year snapshot or toggle Earthquakes off and on to retry.")}}t.querySelector("[data-quake-period]").onchange=Je;async function T(N){if(!Zt[N]){Zt[N]=!0,Pt.textContent=`Loading ${N==="plates"?"plate boundaries":"USGS earthquakes"}…`;try{const X=await fetch(N==="plates"?`${Et}data/plate-boundary-steps.json`:"https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_month.geojson",{signal:c.signal});if(!X.ok)throw new Error("Unavailable");const re=await X.json();if(!l)return;if(N==="plates"){const ae={SUB:"subduction",OTF:"transform",CTF:"transform",OSR:"divergent",CRB:"divergent",OCB:"convergent",CCB:"convergent"},ye={subduction:16739179,transform:16765286,divergent:5629951,convergent:16755824},ze=Object.fromEntries(Object.keys(ye).map(qe=>[qe,[]]));for(const qe of re.features){const Ge=ze[ae[qe.properties.STEPCLASS]];if(!Ge)continue;const Be=qe.geometry.coordinates;for(let ot=1;ot<Be.length;ot++)for(const[et,lt]of[Be[ot-1],Be[ot]])Ge.push(...Tn(et,lt,e*1.07).toArray())}for(const[qe,Ge]of Object.entries(ze)){const Be=new ca;Be.setPositions(Ge);const ot=new ua({color:ye[qe],linewidth:3}),et=new vl(Be,ot);et.userData.boundaryType=qe,et.visible=Le[qe],et.onBeforeRender=lt=>lt.getSize(ot.resolution),Pe.add(et)}Pt.textContent="PB2002: red subduction; yellow transform faults; cyan ridges and rifts; orange other convergent boundaries."}else{const ae=re.features.filter(ze=>{var qe;return((qe=ze.geometry)==null?void 0:qe.type)==="Point"}).map(ze=>Tn(ze.geometry.coordinates[0],ze.geometry.coordinates[1],e*1.08));Ie.add(new Bs(new dt().setFromPoints(ae),new Ur({color:16750677,size:4,sizeAttenuation:!1})));const ye=new Date(re.metadata.generated);Pt.textContent=`${ae.length} M4.5+ earthquakes · USGS rolling 30-day feed ending ${ye.toISOString().slice(0,10)}. Retrieved ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC. Reload this view to refresh.`}}catch(X){X.name!=="AbortError"&&(Zt[N]=!1,Pt.textContent="This layer could not load. Toggle it off and on to retry; the globe still works.")}}}(ie=t.querySelector("[data-weather-mode]"))==null||ie.addEventListener("change",I),(Ee=t.querySelector("[data-weather-wind]"))==null||Ee.addEventListener("change",K),(Oe=t.querySelector("[data-weather-time]"))==null||Oe.addEventListener("change",N=>{Y(!1),k(Number(N.target.value))}),($e=t.querySelector("[data-weather-opacity]"))==null||$e.addEventListener("input",N=>{y(Number(N.target.value))}),(Ue=t.querySelector("[data-weather-play]"))==null||Ue.addEventListener("click",()=>Y(!C)),t.onchange=N=>{const X=N.target.dataset.boundary;if(Object.hasOwn(Le,X)){Le[X]=N.target.checked,Pe.children.filter(ye=>ye.userData.boundaryType===X).forEach(ye=>{ye.visible=N.target.checked});return}const re=N.target.dataset.layer,ae=N.target.checked;if(re==="volcanoes"&&(W.visible=ae,t.querySelector(".volcano-controls").hidden=!ae,ae&&he()),re==="wind"&&K(),re==="sea-ice"&&(t.querySelector(".sea-ice-controls").hidden=!ae,me&&(me.visible=ae),ae?L():Ve()),re==="ice"&&(t.querySelector(".ice-controls").hidden=!ae,S(ae)),re==="lithology"&&(t.querySelector(".lithology-controls").hidden=!ae,Q(ae)),re==="faults"&&(t.querySelector(".fault-controls").hidden=!ae,Te(ae)),re==="events"&&(G.visible=ae,t.querySelector(".science-events").hidden=!ae),re==="weather"){p.visible=ae&&h!==null;const ye=t.querySelector('[data-layer="air"]');d.visible=ye.checked&&!ae,t.querySelector(".weather-controls").hidden=!ae,K(),ae?I():(++_,R(),B=null,Y(!1))}re==="air"&&(d.visible=ae&&!p.visible,f.visible=ae),re==="plates"&&(Pe.visible=ae,t.querySelector(".plate-legend").hidden=!ae,ae&&T("plates")),re==="quakes"&&(Ie.visible=ae,t.querySelector(".quake-controls").hidden=!ae,ae&&Je()),re==="sites"&&(U.visible=ae,t.querySelector(".science-sites").hidden=!ae,Se==="research"&&We(Number(t.querySelector("[data-region]").value),!1))};function q(){Se==="research"&&We(Number(t.querySelector("[data-region]").value),!1)}let ne=!1;return{pickVolcano:V,setMantleView(N){ne=N,j&&(j.material.opacity=N?.35:.83),ve&&(ve.material.uniforms.opacity.value=N?.44:.65),me&&(me.material.uniforms.opacity.value=N?.43:.76)},alignSurface(N,X,re){const ae=N.image;if(!ae)return;const ye=document.createElement("canvas");ye.width=ae.width,ye.height=ae.height;const ze=ye.getContext("2d",{willReadFrequently:!0});ze.drawImage(ae,0,0);const qe=ze.getImageData(0,0,ae.width,ae.height).data;je=(Ge,Be)=>{const ot=Math.max(0,Math.min(ae.width-1,Math.floor((Ge+180)/360*ae.width))),et=Math.max(0,Math.min(ae.height-1,Math.floor((90-Be)/180*ae.height)));return X+re*qe[(et*ae.width+ot)*4]/255},Ce.length&&rt(),le&&te(),ce&&oe(),[...Fn,...r?Pr:[]].forEach((Ge,Be)=>{const ot=Math.min(ae.width-1,Math.floor((Ge.lon+180)/360*ae.width)),et=Math.min(ae.height-1,Math.floor((90-Ge.lat)/180*ae.height)),lt=ze.getImageData(ot,et,1,1).data[0]/255;(Be<Fn.length?O[Be]:ge[Be-Fn.length]).position.copy(Tn(Ge.lon,Ge.lat,X+re*lt+e*.003))})},sites:[...O.map((N,X)=>({marker:N,openSite:()=>We(X)})),...ge.map((N,X)=>({marker:N,openSite:()=>st(X)}))],openSite:We,stopMedia:q,update(N){xe==null||xe.update(N),d.visible&&(d.rotation.y+=N*.025),p.visible&&C&&(M+=N,M>=1.25&&(M=0,k((w+1)%g.length)))},dispose(){l=!1,c.abort(),R(),Ve(),ke==null||ke.dispose(),E==null||E.dispose(),s.remove(a),a.traverse(N=>{var X,re;N.geometry!==s.geometry&&((X=N.geometry)==null||X.dispose()),(re=N.material)==null||re.dispose()}),u.dispose(),b.forEach(N=>N.dispose()),ue==null||ue.dispose(),Me==null||Me.dispose(),se==null||se.dispose(),t.remove()}}}function Mg(s,e){const t=document.activeElement,n=document.createElement("dialog");n.className="science-image-viewer",n.setAttribute("aria-label",e),n.innerHTML=`<header><h2></h2><button type="button" data-close aria-label="Close enlarged image">Close ×</button></header>
      <nav aria-label="Image zoom controls"><button type="button" data-minus aria-label="Zoom out">−</button><output aria-live="polite">100%</output><button type="button" data-plus aria-label="Zoom in">+</button><button type="button" data-fit>Fit image</button><a target="_blank" rel="noopener">Open original ↗</a></nav>
      <p>Zoom in, then scroll horizontally or vertically to explore. Press Escape to close.</p>
      <div class="science-image-scroll"><img></div>`,n.querySelector("h2").textContent=e;const i=n.querySelector("img");i.src=s,i.alt=e,n.querySelector("a").href=s;let r=1;const o=()=>{i.style.width=`${r*100}%`,n.querySelector("output").textContent=`${Math.round(r*100)}%`,n.querySelector("[data-minus]").disabled=r<=1,n.querySelector("[data-plus]").disabled=r>=4};n.querySelector("[data-minus]").onclick=()=>{r=Math.max(1,r-.5),o()},n.querySelector("[data-plus]").onclick=()=>{r=Math.min(4,r+.5),o()},n.querySelector("[data-fit]").onclick=()=>{r=1,o(),n.querySelector(".science-image-scroll").scrollTo(0,0)};const a=()=>{n.close(),n.remove(),t!=null&&t.isConnected&&t.focus()};return n.querySelector("[data-close]").onclick=a,n.addEventListener("cancel",l=>{l.preventDefault(),a()}),document.body.append(n),o(),n.showModal(),a}function oc(s,e,t,{structureHost:n}={}){let i=null;const r=new jt;s.add(r);const o=new Ye(new ut(e*.035,12,8),new Wt({color:16765286}));o.position.copy(Tn(194.6,.5,e*1.035)),r.add(o),o.visible=!1;const a=new Gt({uniforms:{opacity:{value:.85},time:{value:0}},transparent:!0,depthWrite:!1,vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p; uniform float opacity; uniform float time;
        void main(){vec3 n=normalize(p);float lon=atan(n.z,n.x);float lat=asin(n.y);
        float bands=sin(lat*22.+sin(lon*4.+time)*1.2+sin(lon*9.-lat*7.)*.4);
        float fine=sin(lon*35.+lat*31.+bands)*sin(lat*47.-lon*17.);
        vec3 c=mix(vec3(.64,.46,.24),vec3(1.,.91,.68),.55+.19*bands+.06*fine);
        gl_FragColor=vec4(c,opacity);}`}),l=new Ye(new ut(e*1.055,64,32),a);r.add(l),l.visible=!1;const c=new Ye(new ut(e*1.12,48,24),new Gt({vertexShader:"varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n; varying vec3 v; void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),3.);gl_FragColor=vec4(1.,.68,.25,rim*.55);}",transparent:!0,depthWrite:!1,side:Tt,blending:cn}));r.add(c),c.visible=!1;const u=[["tesserae","Tesserae","#42d987"],["rifts","Rifts","#ff7979"],["ridges","Wrinkle ridges","#8da8ff"]];let d,f,m;function x(){const v=u.map(([y])=>Number(m.querySelector(`[data-venus-structure="${y}"]`).checked));if(!f&&v.some(Boolean)){d=new mt().load(`${Et}img/venus-structure-mask.png`);const y=new Gt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,uniforms:{mask:{value:d},enabled:{value:new D}},vertexShader:"varying vec2 mapUV; void main(){mapUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 mapUV;
                    uniform sampler2D mask;
                    uniform vec3 enabled;
                    void main(){
                        vec3 weights=texture2D(mask,mapUV).rgb*enabled;
                        float total=dot(weights,vec3(1.));
                        if(total<.02)discard;
                        vec3 color=(weights.r*vec3(.26,.85,.53)+weights.g*vec3(1.,.47,.47)+weights.b*vec3(.55,.66,1.))/total;
                        gl_FragColor=vec4(color,min(total,1.)*.78);
                    }`});f=new Ye(new ut(e*1.003,128,64),y),r.add(f),l.renderOrder=1,c.renderOrder=2}f&&(f.visible=v.some(Boolean),f.material.uniforms.enabled.value.set(...v))}t.innerHTML=`<h3>Venus layers</h3>
    <label><input type="checkbox" data-venus="air"> Atmospheric glow</label>
    <label><input type="checkbox" data-venus="clouds"> Moving cloud cover</label>
    <label>Cloud opacity <input type="range" data-opacity min="0" max="1" step="0.05" value="0.85"></label>
    <small>Clouds and atmospheric glow are illustrative. Lower opacity reveals the radar-derived surface; this is a cutaway effect, not a visible-light view through Venus’s clouds. Animation speed is exaggerated.</small>
    <details class="venus-geology"><summary>Geological mapping · tesserae, rifts & ridges</summary>
      <div role="group" aria-label="Venus structural layers">
        ${u.map(([v,y,g])=>`<label><input type="checkbox" data-venus-structure="${v}"><span style="color:${g}">${y}</span></label>`).join("")}
      </div>
      <small>Switches colour the rotating globe. Overlays are approximate, extracted from the supplied map colours and reprojected onto the sphere. Turn off cloud cover for the clearest view.</small>
      <a href="${Et}img/venus-geological-map.png" target="_blank" rel="noopener"><img src="${Et}img/venus-geological-map.png" alt="Venus geological map: green tesserae, red rifts and blue wrinkle ridges over grayscale planetary radius" loading="lazy"></a>
      <button type="button" data-enlarge-map>⤢ Enlarge geological map</button>
      <p><span style="color:#42d987">Green: tesserae</span> · <span style="color:#ff7979">Red: rifts</span> · <span style="color:#8da8ff">Blue: wrinkle ridges</span>.</p>
      <small>Supplied geological compilation. Map credits: Ivanov & Head (1996), Price (2006), Bilotti & Suppe (1999). Grayscale: planetary radius, 6042–6064 km. Mollweide equal-area projection centred at 120°E; retained in its original projection. Click the map to open the full-resolution image and legend.</small>
    </details>
    <label><input type="checkbox" data-venus="site"> Maat Mons · gold marker</label>
    <p><a href="${Et}files/research.html" target="_blank" rel="noopener">Explore my Venus research ↗</a></p>
    <p><a href="${Et}img/Maat_mons_3d_2.png" target="_blank" rel="noopener">View Maat Mons visualisation ↗</a></p>
    <small>Marker: 0.5°N, 194.6°E · <a href="https://planetarynames.wr.usgs.gov/Feature/3550" target="_blank" rel="noopener">IAU / USGS Gazetteer</a>. Approximate location; clouds may obscure the surface marker.</small>`,m=t.querySelector('[aria-label="Venus structural layers"]'),m.addEventListener("change",x),n&&n.append(m);const p=(v,y)=>{i==null||i(),i=Mg(v,y)};t.querySelector("[data-enlarge-map]").onclick=()=>p(`${Et}img/venus-geological-map.png`,"Venus geological map"),t.querySelector(".venus-geology a").onclick=v=>{v.preventDefault(),p(`${Et}img/venus-geological-map.png`,"Venus geological map")};const h=t.querySelector('a[href$="Maat_mons_3d_2.png"]');return h.onclick=v=>{v.preventDefault(),p(h.href,"Maat Mons visualisation")},t.onchange=v=>{const y=v.target.dataset.venus;y==="air"&&(c.visible=v.target.checked),y==="clouds"&&(l.visible=v.target.checked),y==="site"&&(o.visible=v.target.checked)},t.querySelector("[data-opacity]").oninput=v=>{a.uniforms.opacity.value=Number(v.target.value)},{marker:o,openSite(){p(`${Et}img/Maat_mons_3d_2.png`,"Maat Mons visualisation")},update(v){l.rotation.y-=v*.035,a.uniforms.time.value+=v*.08},dispose(){i==null||i(),m.remove(),d==null||d.dispose(),s.remove(r),r.traverse(v=>{var y,g;(y=v.geometry)==null||y.dispose(),(g=v.material)==null||g.dispose()}),t.remove()}}}const zr=[{id:"ZRXG1nGyR-E",title:"Etna Flank collapse, and strain localisation modelling",category:"Earth"},{id:"_9DdnCVL5is",title:"EGU2026: Earth-Rodinia 1Ga, Continents 2GPa, Mantle C20MPa, Fcoef 0.03, no plate boundaries",category:"Earth"},{id:"KOau3vXb5KE",title:"EGU2026: Earth-Rodinia 1Ga, Continents 2GPa, Mantle C20MPa, Fcoef0.03",category:"Earth"},{id:"PgrQWbndY54",title:"EGU2026: Earth-Rodinia 1Ga, Continents 2GPa, Mantle C20MPa, Fcoef 0.05 (150My) to 0.03 (250My)",category:"Earth"},{id:"aYYamgdyR_4",title:"EGU2025 : Venus, Mantle C10MPa f05",category:"Venus"},{id:"qflNj0xXz9Q",title:"EGU2025 : Venus, Mantle C10MPa f01",category:"Venus"},{id:"e8Qx6NY4p9A",title:"EGU2025 : Venus, Mantle C10MPa f05 to f01 using strain rate weakening",category:"Venus"},{id:"cXiRSqr6X_I",title:"EGU2025 : Rodinia, continents 2GPa, Mantle C10MPa f005",category:"Earth"},{id:"Jy9A1wQAeO0",title:"EGU2025 : Rodinia, continents 2GPa, Mantle C20MPa f003",category:"Earth"},{id:"rlSMXNBrF5w",title:"Geodynamic World Builder logo built with Gplates and the Geodynamic World Builder",category:"Methods"},{id:"PfKEuJMkuV8",title:"Shrinking spherical shell with global ref level 1, timestep between refinement = 0 Normal projection",category:"Methods"},{id:"xMQs2K0hdZ8",title:"Shrinking spherical shell with global refinement level 1, timestep between refinement = 0",category:"Methods"},{id:"rXHt5qS6Vww",title:"Shrinking spherical shell with global refinement level 0",category:"Methods"},{id:"b1IzhLPSi9w",title:"Shrinking spherical shell with global refinement level 2",category:"Methods"},{id:"P2cjp4ToBVw",title:"Shrinking spherical shell",category:"Methods"},{id:"8ibbW8hDjAs",title:"Rodinia, continents 2GPa, Mantle C10MPa f005 LR",category:"Earth"},{id:"eszdcOUHwbY",title:"Rodinia 1Ga, continents 2GPa, Mantle C20MPa f003 LR",category:"Earth"},{id:"_6RaNKX4Dss",title:"Pokescape - ASPECT geodynamics",category:"Methods"},{id:"DCoZ0RLmczw",title:"flat subduction",category:"Earth"},{id:"7YxtL2Dl9H0",title:"Mantle subduction",category:"Earth"},{id:"8XRO73jUUy4",title:"Normal subduction",category:"Earth"},{id:"75qr-J6KyNs",title:"Climatic subduction model",category:"Earth"},{id:"bgVbXprFRz0",title:"Flat slab subduction in Central Andes",category:"Earth"},{id:"NUZhV8nhkvA",title:"Coupled surface processes and self-consistent subduction",category:"Earth"},{id:"s8XwowwDJr8",title:"Drunken sailor",category:"Other"},{id:"hIgAxBFkrts",title:"Madam Tussauds Museum - Amsterdam",category:"Other"},{id:"JYl-j9DUfiE",title:"Travel - Amsterdam",category:"Other"},{id:"wBZcnemYp-k",title:"Plateau de Gergovie",category:"Field trips"},{id:"fPLnFZ_Xqtg",title:"Boudes - Cheminées des Fées",category:"Field trips"},{id:"EJ6xAQKMwWU",title:"Vichy & Cusset 2018",category:"Other"},{id:"-eZpdjp-VLI",title:"Anomalie magnetique en Asie",category:"Earth"},{id:"gasdl6VX7Ek",title:"Un océan entre la Sibérie et la Mongolie",category:"Earth"},{id:"hX81h_6T3p0",title:"After effect - doigts lasers",category:"Other"},{id:"1_3yzDBp9-E",title:"Dynamique de la terre",category:"Earth"},{id:"6_GMBzJM8jg",title:"Subduction experiment",category:"Earth"},{id:"k3LB0-cpJAc",title:"Dingle peninsula summer 2014",category:"Field trips"},{id:"Q__IvmhkFFo",title:"Isle of Mull UCC Geology 2014",category:"Field trips"},{id:"yp0Bpf8drek",title:"Ballades Géologiques compilées 1 2012",category:"Field trips"},{id:"_Tu1mqJ0pRY",title:"Stage de terrain de Géologie L2 Lille 1 2013",category:"Field trips"}];function lc(s="All"){const e=document.activeElement,t=document.createElement("dialog");t.className="research-video-gallery",t.setAttribute("aria-label",s==="All"?"Research video library":`${s} video library`),t.innerHTML=`<header><h2>Video library · ${zr.length} videos</h2><button type="button" data-close>Close ×</button></header>
 <p>Public channel videos · indexed 9 December 2026. <a href="https://www.youtube.com/@MichaPons/videos" target="_blank" rel="noopener">Latest uploads on YouTube ↗</a></p>
 <div class="video-filters"><label>Search videos <input type="search" placeholder="Search titles…"></label><label>Category <select>${["All","Earth","Venus","Methods","Field trips","Other"].map(u=>`<option>${u}</option>`).join("")}</select></label></div>
 <div class="library-player" hidden></div><p class="video-count" role="status"></p><div class="video-results"></div>`;const n=t.querySelector("select"),i=t.querySelector("input"),r=t.querySelector(".video-results"),o=t.querySelector(".library-player");n.value=s;function a(u){o.replaceChildren(),o.hidden=!1;const d=document.createElement("h3");d.textContent=u.title;const f=document.createElement("iframe");f.src=`https://www.youtube-nocookie.com/embed/${u.id}`,f.title=u.title,f.allow="encrypted-media; picture-in-picture; fullscreen",f.allowFullscreen=!0;const m=document.createElement("a");m.href=`https://www.youtube.com/watch?v=${u.id}`,m.target="_blank",m.rel="noopener",m.textContent="Watch on YouTube ↗";const x=document.createElement("button");x.type="button",x.textContent="Close player",x.onclick=()=>{o.replaceChildren(),o.hidden=!0},o.append(d,f,m,x),o.scrollIntoView({block:"start",behavior:"smooth"})}function l(){const u=zr.filter(d=>(n.value==="All"||d.category===n.value)&&d.title.toLowerCase().includes(i.value.toLowerCase()));t.querySelector("h2").textContent=n.value==="All"?`Video library · ${zr.length} videos`:`${n.value} videos`,r.replaceChildren(),t.querySelector(".video-count").textContent=`${u.length} of ${zr.length} videos`;for(const d of u){const f=document.createElement("article"),m=document.createElement("button");m.type="button",m.setAttribute("aria-label",`Play ${d.title}`);const x=document.createElement("img");x.src=`https://i.ytimg.com/vi/${d.id}/hqdefault.jpg`,x.alt="",x.loading="lazy";const p=document.createElement("span");p.textContent=`▶ ${d.title}`,m.append(x,p),m.onclick=()=>a(d);const h=document.createElement("small");h.textContent=d.category,f.append(m,h),r.append(f)}}i.oninput=l,n.onchange=l;const c=()=>{t.close(),t.remove(),e!=null&&e.isConnected&&e.focus()};return t.querySelector("[data-close]").onclick=c,t.oncancel=u=>{u.preventDefault(),c()},document.body.append(t),l(),t.showModal(),c}const bl={type:"change"},js={type:"start"},wl={type:"end"};class rs extends Jn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ei.ROTATE,MIDDLE:ei.DOLLY,RIGHT:ei.PAN},this.touches={ONE:ti.ROTATE,TWO:ti.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(F){F.addEventListener("keydown",De),this._domElementKeyEvents=F},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",De),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(bl),n.update(),r=i.NONE},this.update=function(){const F=new D,te=new Yn().setFromUnitVectors(e.up,new D(0,1,0)),Q=te.clone().invert(),Te=new D,Pe=new Yn,Le=2*Math.PI;return function(){const Ce=n.object.position;F.copy(Ce).sub(n.target),F.applyQuaternion(te),a.setFromVector3(F),n.autoRotate&&r===i.NONE&&E(C()),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let He=n.minAzimuthAngle,je=n.maxAzimuthAngle;return isFinite(He)&&isFinite(je)&&(He<-Math.PI?He+=Le:He>Math.PI&&(He-=Le),je<-Math.PI?je+=Le:je>Math.PI&&(je-=Le),He<=je?a.theta=Math.max(He,Math.min(je,a.theta)):a.theta=a.theta>(He+je)/2?Math.max(He,a.theta):Math.min(je,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),a.radius*=c,a.radius=Math.max(n.minDistance,Math.min(n.maxDistance,a.radius)),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),F.setFromSpherical(a),F.applyQuaternion(Q),Ce.copy(n.target).add(F),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),u.set(0,0,0)),c=1,d||Te.distanceToSquared(n.object.position)>o||8*(1-Pe.dot(n.object.quaternion))>o?(n.dispatchEvent(bl),Te.copy(n.object.position),Pe.copy(n.object.quaternion),d=!1,!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",S),n.domElement.removeEventListener("pointerdown",ve),n.domElement.removeEventListener("pointercancel",me),n.domElement.removeEventListener("wheel",fe),n.domElement.removeEventListener("pointermove",Me),n.domElement.removeEventListener("pointerup",me),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",De),n._domElementKeyEvents=null)};const n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=i.NONE;const o=1e-6,a=new il,l=new il;let c=1;const u=new D;let d=!1;const f=new be,m=new be,x=new be,p=new be,h=new be,v=new be,y=new be,g=new be,b=new be,w=[],M={};function C(){return 2*Math.PI/60/60*n.autoRotateSpeed}function _(){return Math.pow(.95,n.zoomSpeed)}function E(F){l.theta-=F}function A(F){l.phi-=F}const z=function(){const F=new D;return function(Q,Te){F.setFromMatrixColumn(Te,0),F.multiplyScalar(-Q),u.add(F)}}(),B=function(){const F=new D;return function(Q,Te){n.screenSpacePanning===!0?F.setFromMatrixColumn(Te,1):(F.setFromMatrixColumn(Te,0),F.crossVectors(n.object.up,F)),F.multiplyScalar(Q),u.add(F)}}(),R=function(){const F=new D;return function(Q,Te){const Pe=n.domElement;if(n.object.isPerspectiveCamera){const Le=n.object.position;F.copy(Le).sub(n.target);let Ie=F.length();Ie*=Math.tan(n.object.fov/2*Math.PI/180),z(2*Q*Ie/Pe.clientHeight,n.object.matrix),B(2*Te*Ie/Pe.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(z(Q*(n.object.right-n.object.left)/n.object.zoom/Pe.clientWidth,n.object.matrix),B(Te*(n.object.top-n.object.bottom)/n.object.zoom/Pe.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function P(F){n.object.isPerspectiveCamera?c/=F:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom*F)),n.object.updateProjectionMatrix(),d=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function I(F){n.object.isPerspectiveCamera?c*=F:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/F)),n.object.updateProjectionMatrix(),d=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function k(F){f.set(F.clientX,F.clientY)}function Y(F){y.set(F.clientX,F.clientY)}function $(F){p.set(F.clientX,F.clientY)}function ce(F){m.set(F.clientX,F.clientY),x.subVectors(m,f).multiplyScalar(n.rotateSpeed);const te=n.domElement;E(2*Math.PI*x.x/te.clientHeight),A(2*Math.PI*x.y/te.clientHeight),f.copy(m),n.update()}function se(F){g.set(F.clientX,F.clientY),b.subVectors(g,y),b.y>0?P(_()):b.y<0&&I(_()),y.copy(g),n.update()}function Z(F){h.set(F.clientX,F.clientY),v.subVectors(h,p).multiplyScalar(n.panSpeed),R(v.x,v.y),p.copy(h),n.update()}function W(F){F.deltaY<0?I(_()):F.deltaY>0&&P(_()),n.update()}function oe(F){let te=!1;switch(F.code){case n.keys.UP:F.ctrlKey||F.metaKey||F.shiftKey?A(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):R(0,n.keyPanSpeed),te=!0;break;case n.keys.BOTTOM:F.ctrlKey||F.metaKey||F.shiftKey?A(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):R(0,-n.keyPanSpeed),te=!0;break;case n.keys.LEFT:F.ctrlKey||F.metaKey||F.shiftKey?E(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):R(n.keyPanSpeed,0),te=!0;break;case n.keys.RIGHT:F.ctrlKey||F.metaKey||F.shiftKey?E(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):R(-n.keyPanSpeed,0),te=!0;break}te&&(F.preventDefault(),n.update())}function he(){if(w.length===1)f.set(w[0].pageX,w[0].pageY);else{const F=.5*(w[0].pageX+w[1].pageX),te=.5*(w[0].pageY+w[1].pageY);f.set(F,te)}}function pe(){if(w.length===1)p.set(w[0].pageX,w[0].pageY);else{const F=.5*(w[0].pageX+w[1].pageX),te=.5*(w[0].pageY+w[1].pageY);p.set(F,te)}}function V(){const F=w[0].pageX-w[1].pageX,te=w[0].pageY-w[1].pageY,Q=Math.sqrt(F*F+te*te);y.set(0,Q)}function we(){n.enableZoom&&V(),n.enablePan&&pe()}function xe(){n.enableZoom&&V(),n.enableRotate&&he()}function Re(F){if(w.length==1)m.set(F.pageX,F.pageY);else{const Q=de(F),Te=.5*(F.pageX+Q.x),Pe=.5*(F.pageY+Q.y);m.set(Te,Pe)}x.subVectors(m,f).multiplyScalar(n.rotateSpeed);const te=n.domElement;E(2*Math.PI*x.x/te.clientHeight),A(2*Math.PI*x.y/te.clientHeight),f.copy(m)}function _e(F){if(w.length===1)h.set(F.pageX,F.pageY);else{const te=de(F),Q=.5*(F.pageX+te.x),Te=.5*(F.pageY+te.y);h.set(Q,Te)}v.subVectors(h,p).multiplyScalar(n.panSpeed),R(v.x,v.y),p.copy(h)}function Ne(F){const te=de(F),Q=F.pageX-te.x,Te=F.pageY-te.y,Pe=Math.sqrt(Q*Q+Te*Te);g.set(0,Pe),b.set(0,Math.pow(g.y/y.y,n.zoomSpeed)),P(b.y),y.copy(g)}function K(F){n.enableZoom&&Ne(F),n.enablePan&&_e(F)}function J(F){n.enableZoom&&Ne(F),n.enableRotate&&Re(F)}function ve(F){n.enabled!==!1&&(w.length===0&&(n.domElement.setPointerCapture(F.pointerId),n.domElement.addEventListener("pointermove",Me),n.domElement.addEventListener("pointerup",me)),j(F),F.pointerType==="touch"?Ve(F):ke(F))}function Me(F){n.enabled!==!1&&(F.pointerType==="touch"?L(F):Fe(F))}function me(F){ue(F),w.length===0&&(n.domElement.releasePointerCapture(F.pointerId),n.domElement.removeEventListener("pointermove",Me),n.domElement.removeEventListener("pointerup",me)),n.dispatchEvent(wl),r=i.NONE}function ke(F){let te;switch(F.button){case 0:te=n.mouseButtons.LEFT;break;case 1:te=n.mouseButtons.MIDDLE;break;case 2:te=n.mouseButtons.RIGHT;break;default:te=-1}switch(te){case ei.DOLLY:if(n.enableZoom===!1)return;Y(F),r=i.DOLLY;break;case ei.ROTATE:if(F.ctrlKey||F.metaKey||F.shiftKey){if(n.enablePan===!1)return;$(F),r=i.PAN}else{if(n.enableRotate===!1)return;k(F),r=i.ROTATE}break;case ei.PAN:if(F.ctrlKey||F.metaKey||F.shiftKey){if(n.enableRotate===!1)return;k(F),r=i.ROTATE}else{if(n.enablePan===!1)return;$(F),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(js)}function Fe(F){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;ce(F);break;case i.DOLLY:if(n.enableZoom===!1)return;se(F);break;case i.PAN:if(n.enablePan===!1)return;Z(F);break}}function fe(F){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(F.preventDefault(),n.dispatchEvent(js),W(F),n.dispatchEvent(wl))}function De(F){n.enabled===!1||n.enablePan===!1||oe(F)}function Ve(F){switch(le(F),w.length){case 1:switch(n.touches.ONE){case ti.ROTATE:if(n.enableRotate===!1)return;he(),r=i.TOUCH_ROTATE;break;case ti.PAN:if(n.enablePan===!1)return;pe(),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case ti.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;we(),r=i.TOUCH_DOLLY_PAN;break;case ti.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;xe(),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(js)}function L(F){switch(le(F),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;Re(F),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;_e(F),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;K(F),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;J(F),n.update();break;default:r=i.NONE}}function S(F){n.enabled!==!1&&F.preventDefault()}function j(F){w.push(F)}function ue(F){delete M[F.pointerId];for(let te=0;te<w.length;te++)if(w[te].pointerId==F.pointerId){w.splice(te,1);return}}function le(F){let te=M[F.pointerId];te===void 0&&(te=new be,M[F.pointerId]=te),te.set(F.pageX,F.pageY)}function de(F){const te=F.pointerId===w[0].pointerId?w[1]:w[0];return M[te.pointerId]}n.domElement.addEventListener("contextmenu",S),n.domElement.addEventListener("pointerdown",ve),n.domElement.addEventListener("pointercancel",me),n.domElement.addEventListener("wheel",fe,{passive:!1}),this.update()}}function Eg({host:s,bodies:e,planets:t,videos:n}){const i=document.createElement("div");i.id="planet-comparison",i.innerHTML=`<div class="comparison-actions"><button type="button" class="comparison-videos">Browse all videos ▶</button><button type="button" class="comparison-spin" aria-pressed="false">Pause rotation</button></div>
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
    <div class="comparison-grid comparison-research-grid"></div>`,s.appendChild(i);const r=i.querySelector(".comparison-grid"),o=i.querySelector(".comparison-research-grid"),a=[];let l=!0,c,u;function d(h){u==null||u(),u=lc(h)}i.querySelector(".comparison-videos").onclick=()=>d();const f={Earth:"Explore surface relief, mantle circulation and plate tectonics.",Venus:"Explore Venusian surface structures and models of mantle and tectonic evolution."};for(const h of["Earth","Venus"]){const v=t.findIndex(Y=>Y.name===h),y=n[h],g=document.createElement("article");g.className="comparison-card",g.innerHTML=`<h3>${h}</h3><div class="comparison-globe" aria-label="Interactive ${h} globe"></div><p>${f[h]}</p>
        <div class="comparison-research"><h4>My ${h} models</h4><button type="button" class="planet-video-list">Browse ${h} videos ▶</button><p>${y.text}</p><div class="comparison-video"><button type="button" aria-label="Play ${h} comparison video"><img src="https://i.ytimg.com/vi/${y.id}/hqdefault.jpg" alt="${h} model video preview"><span>▶ Watch model video</span></button></div><small>${y.caption}</small><p><a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${y.id}">Watch on YouTube ↗</a> · <a target="_blank" rel="noopener" href="files/model_gallery.html">Model gallery ↗</a></p><div class="comparison-science"></div></div>`,r.appendChild(g),g.querySelector(".planet-video-list").onclick=()=>d(h);const b=g.querySelector(".comparison-globe"),w=new Jr,M=new Dt(40,1,.01,100);M.position.set(0,0,3.7);const C=new tr({antialias:!0,alpha:!0});C.setPixelRatio(Math.min(devicePixelRatio,2)),C.outputColorSpace=Ut,b.appendChild(C.domElement),C.domElement.setAttribute("aria-label",`${h}: drag to rotate and scroll to zoom`);const _=e[v].material.clone();_.displacementScale!==void 0&&(_.displacementScale=.045),_.bumpScale!==void 0&&(_.bumpScale=.012);const E=new Ye(new ut(1,128,64),_);w.add(E),w.add(new ns(16777215,.65));const A=new ag(16777215,.85);A.position.set(-3,2,4),w.add(A);const z=new rs(M,C.domElement);z.enableDamping=!0,z.enablePan=!1,z.minDistance=1.7,z.maxDistance=7,z.autoRotate=!0,z.autoRotateSpeed=.35;const B=g.querySelector(".comparison-research");B.classList.add("comparison-card"),o.appendChild(B);const R=B.querySelector(".comparison-science"),P=h==="Earth"?Ta(E,1,R):oc(E,1,R,{structureHost:g}),I=new ResizeObserver(()=>{const Y=b.clientWidth,$=b.clientHeight;!Y||!$||(C.setSize(Y,$),M.aspect=Y/$,M.updateProjectionMatrix())});I.observe(b);let k;C.domElement.onpointerdown=Y=>{k=[Y.clientX,Y.clientY]},C.domElement.onpointerup=Y=>{if(!P||!k||Math.hypot(Y.clientX-k[0],Y.clientY-k[1])>6)return;const $=C.domElement.getBoundingClientRect(),ce=new is;ce.setFromCamera(new be((Y.clientX-$.left)/$.width*2-1,-(Y.clientY-$.top)/$.height*2+1),M);const se=ce.intersectObject(E,!1)[0],Z=(P.sites||[P]).filter(oe=>oe.marker.visible&&oe.marker.parent.visible),W=ce.intersectObjects(Z.map(oe=>oe.marker),!1)[0];W&&(!se||W.distance<se.distance)&&Z.find(oe=>oe.marker===W.object).openSite()},B.querySelector(".comparison-video button").onclick=()=>{const Y=document.createElement("iframe");Y.src=`https://www.youtube-nocookie.com/embed/${y.id}`,Y.title=y.title,Y.allow="encrypted-media; picture-in-picture; fullscreen",Y.allowFullscreen=!0,B.querySelector(".comparison-video").replaceChildren(Y)},a.push({renderer:C,scene:w,camera:M,controls:z,layers:P,observer:I,globe:E})}let m=!0;i.querySelector(".comparison-spin").onclick=h=>{m=!m;for(const v of a)v.controls.autoRotate=m;h.currentTarget.textContent=m?"Pause rotation":"Resume rotation",h.currentTarget.setAttribute("aria-pressed",String(!m))};const x=new Ea;function p(){var v;if(!l)return;const h=Math.min(x.getDelta(),.1);for(const y of a)m&&((v=y.layers)==null||v.update(h)),y.controls.update(),y.renderer.render(y.scene,y.camera);c=requestAnimationFrame(p)}return p(),()=>{var h;if(l){l=!1,cancelAnimationFrame(c),u==null||u();for(const v of a)v.observer.disconnect(),(h=v.layers)==null||h.dispose(),v.controls.dispose(),v.globe.geometry.dispose(),v.globe.material.dispose(),v.renderer.dispose(),v.renderer.forceContextLoss();i.remove()}}}function Tg({Vector3:s,planets:e,bodies:t,camera:n,controls:i,lifetime:r}){const o=ic({id:"solar-explorer",label:"Solar System windows",panels:[{key:"planets",label:"Planets",title:"Explore the Solar System",side:"layers"},{key:"details",label:"Details",title:"Planet details"},{key:"compare",label:"Compare",title:"Earth & Venus comparison"}],actions:[{key:"videos",label:"Videos",title:"Browse research videos"}],clearLabel:"Clear",clearTitle:"Hide Solar System windows"}),a=o.root,{planets:l,details:c,compare:u}=o.panels;l.body.innerHTML=`
        <label for="solar-planet">Choose a planet, moon or the Sun</label>
        <select id="solar-planet"><option value="overview">Whole Solar System</option>${e.map((k,Y)=>`<option value="${Y}">${k.name}</option>`).join("")}</select>
        <label class="solar-check"><input id="solar-follow" type="checkbox" checked> Follow selected body</label>
        <p id="solar-selection-status" role="status">Overview · drag to rotate, scroll to zoom.</p>
        <div class="solar-actions"><button type="button" id="solar-overview">Reset overview</button><button type="button" id="solar-pause" aria-pressed="false">Pause orbits</button></div>
        <label class="solar-check"><input id="solar-orbits" type="checkbox" checked> Show orbit paths</label>
        <small class="solar-scale-note">Illustrative view: sizes, distances and orbital speeds are not to scale.</small>
      `,c.body.innerHTML=`
        <h3 id="solar-body-name"></h3>
        <p id="solar-description"></p>
        <section id="solar-science"></section><section id="solar-venus-science"></section>
        <section id="solar-research" aria-label="Research on the selected planet"></section>
        <a class="solar-channel" href="https://www.youtube.com/@MichaPons/" target="_blank" rel="noopener noreferrer">More models on my YouTube channel ↗</a>
      `,r.own(o.dispose);const d=a.querySelector("#solar-planet"),f=a.querySelector("#solar-follow"),m=a.querySelector("#solar-selection-status"),x=a.querySelector("#solar-research"),p=a.querySelector("#solar-description");let h=null,v=!1,y=null,g=null;a.querySelector('[data-action="videos"]').onclick=()=>{g==null||g(),g=lc(h!==null&&["Earth","Venus"].includes(e[h].name)?e[h].name:"All")},r.own(()=>g==null?void 0:g());const b=a.querySelector("#solar-science"),w=e.findIndex(k=>k.name==="Earth"),M=Ta(t[w],e[w].radius,b),C=a.querySelector("#solar-venus-science"),_=e.findIndex(k=>k.name==="Venus"),E=oc(t[_],e[_].radius,C);r.own(()=>{y==null||y(),M.dispose(),E.dispose()});const A=new s,z=new s,B={Earth:{id:"KOau3vXb5KE",title:"Earth–Rodinia: global geodynamic modelling",caption:"EGU2026 · Earth–Rodinia simulation. Video by Michaël Pons.",text:"Explore my numerical models of mantle circulation and the evolution of plate tectonics on Earth."},Venus:{id:"aYYamgdyR_4",title:"Venus: mantle and tectonic modelling",caption:"EGU2025 · Venus mantle simulation. Video by Michaël Pons.",text:"Explore my numerical models of Venus and comparisons with Earth’s tectonic evolution."}};function R(k){const Y=B[k];if(a.querySelector('[data-action="videos"]').title=Y?`Browse ${k} videos`:"Browse all research videos",x.replaceChildren(),k==="Ganymede"){x.innerHTML='<h3>Ganymede · My research</h3><p><strong>Ongoing research · FATbox</strong></p><p>I am using FATbox to analyse fault networks and grooved terrain on Ganymede.</p><h4>Explore the surface</h4><p>NASA’s Voyager and Galileo mosaic reveals cratered and grooved terrain.</p><a href="https://science.nasa.gov/svs/moon-makeover/" target="_blank" rel="noopener">Explore the NASA / USGS geological map and animation ↗</a>';return}Y&&(x.innerHTML=`<h3>${k} · My research</h3><p>${Y.text}</p>
          <div class="solar-video-slot"><button class="solar-video-preview" type="button" aria-label="Play ${k} research video"><img src="https://i.ytimg.com/vi/${Y.id}/hqdefault.jpg" alt="Preview of Michaël Pons’s ${k} geodynamic model" loading="lazy"><span>▶ Watch model video</span></button></div>
          <p class="solar-video-caption">${Y.caption}</p>
          <a href="https://www.youtube.com/watch?v=${Y.id}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
          <div class="solar-research-links"><a href="files/research.html" target="_blank" rel="noopener noreferrer">Research overview ↗</a><a href="files/model_gallery.html" target="_blank" rel="noopener noreferrer">Model gallery ↗</a></div>`,x.querySelector("button").onclick=()=>{const $=document.createElement("iframe");$.src=`https://www.youtube-nocookie.com/embed/${Y.id}`,$.title=Y.title,$.allow="encrypted-media; picture-in-picture; fullscreen",$.allowFullscreen=!0,x.querySelector(".solar-video-slot").replaceChildren($)})}c.onHide=()=>{var k;M.stopMedia(),x.querySelector("iframe")&&R((k=e[h])==null?void 0:k.name)};function P(){m.textContent=h===null?"Overview · drag to rotate, scroll to zoom.":`${f.checked?"Following":"Free view of"} ${e[h].name} · drag to rotate, scroll to zoom.`}function I(){if(h=d.value==="overview"?null:Number(d.value),a.querySelector("#solar-body-name").textContent=h===null?"Solar System overview":e[h].name,c.body.scrollTop=0,b.hidden=h===null||e[h].name!=="Earth",b.hidden&&M.stopMedia(),C.hidden=h===null||e[h].name!=="Venus",i.autoRotate=!1,i.minDistance=h===null?4:Math.max(.08,e[h].radius*1.3),i.maxDistance=150,h===null)i.target.set(0,0,0),n.position.set(32,26,50),p.textContent="Click a body in the scene or select it here to explore it up close. Earth and Venus include videos from my geodynamics research.",R(null);else{const k=t[h],Y=Math.max(e[h].radius*5,.65);i.target.copy(k.position),n.position.copy(k.position).add(new s(Y,Y*.55,Y)),A.copy(k.position),p.textContent=e[h].info,R(e[h].name)}i.update(),P()}return d.onchange=I,f.onchange=()=>{h!==null&&(z.copy(t[h].position).sub(i.target),f.checked&&(n.position.add(z),i.target.copy(t[h].position)),A.copy(t[h].position)),P()},a.querySelector("#solar-overview").onclick=()=>{d.value="overview",I()},a.querySelector("#solar-pause").onclick=k=>{v=!v,k.currentTarget.textContent=v?"Resume orbits":"Pause orbits",k.currentTarget.setAttribute("aria-pressed",String(v))},u.onShow=()=>{y||(y=Eg({host:u.body,bodies:t,planets:e,videos:B}))},u.onHide=()=>{y==null||y(),y=null},I(),{get researchSites(){return[...M.sites,E]},selectBody(k){!Number.isInteger(k)||k<0||k>=t.length||(d.value=String(k),I(),c.show())},get paused(){return v},get showOrbits(){return a.querySelector("#solar-orbits").checked},update(k=0){v||(M.update(k),E.update(k)),!(h===null||!f.checked)&&(z.copy(t[h].position).sub(A),n.position.add(z),i.target.add(z),A.copy(t[h].position))}}}class Ag extends es{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new tg(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){const l=r.parse(JSON.parse(a));t&&t(l)},n,i)}parse(e){return new Cg(e)}}class Cg{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100){const n=[],i=Lg(e,t,this.data);for(let r=0,o=i.length;r<o;r++)n.push(...i[r].toShapes());return n}}function Lg(s,e,t){const n=Array.from(s),i=e/t.resolution,r=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*i,o=[];let a=0,l=0;for(let c=0;c<n.length;c++){const u=n[c];if(u===`
`)a=0,l-=r;else{const d=Pg(u,i,a,l,t);a+=d.offsetX,o.push(d.path)}}return o}function Pg(s,e,t,n,i){const r=i.glyphs[s]||i.glyphs["?"];if(!r){console.error('THREE.Font: character "'+s+'" does not exists in font family '+i.familyName+".");return}const o=new lg;let a,l,c,u,d,f,m,x;if(r.o){const p=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let h=0,v=p.length;h<v;)switch(p[h++]){case"m":a=p[h++]*e+t,l=p[h++]*e+n,o.moveTo(a,l);break;case"l":a=p[h++]*e+t,l=p[h++]*e+n,o.lineTo(a,l);break;case"q":c=p[h++]*e+t,u=p[h++]*e+n,d=p[h++]*e+t,f=p[h++]*e+n,o.quadraticCurveTo(d,f,c,u);break;case"b":c=p[h++]*e+t,u=p[h++]*e+n,d=p[h++]*e+t,f=p[h++]*e+n,m=p[h++]*e+t,x=p[h++]*e+n,o.bezierCurveTo(d,f,m,x,c,u);break}}return{offsetX:r.ha*e,path:o}}class Sl extends Ma{constructor(e,t={}){const n=t.font;if(n===void 0)super();else{const i=n.generateShapes(e,t.size);t.depth=t.height!==void 0?t.height:50,t.bevelThickness===void 0&&(t.bevelThickness=10),t.bevelSize===void 0&&(t.bevelSize=8),t.bevelEnabled===void 0&&(t.bevelEnabled=!1),super(i,t)}this.type="TextGeometry"}}class Ml extends Ye{constructor(e,t,n=!1,i=!1,r=1e4){const o=new dt;super(o,t),this.isMarchingCubes=!0;const a=this,l=new Float32Array(12*3),c=new Float32Array(12*3),u=new Float32Array(12*3);this.enableUvs=n,this.enableColors=i,this.init=function(y){this.resolution=y,this.isolation=80,this.size=y,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;const g=r*3;this.positionArray=new Float32Array(g*3);const b=new xt(this.positionArray,3);b.setUsage(xi),o.setAttribute("position",b),this.normalArray=new Float32Array(g*3);const w=new xt(this.normalArray,3);if(w.setUsage(xi),o.setAttribute("normal",w),this.enableUvs){this.uvArray=new Float32Array(g*2);const M=new xt(this.uvArray,2);M.setUsage(xi),o.setAttribute("uv",M)}if(this.enableColors){this.colorArray=new Float32Array(g*3);const M=new xt(this.colorArray,3);M.setUsage(xi),o.setAttribute("color",M)}};function d(y,g,b){return y+(g-y)*b}function f(y,g,b,w,M,C,_,E,A,z){const B=(b-_)/(E-_),R=a.normal_cache;l[g+0]=w+B*a.delta,l[g+1]=M,l[g+2]=C,c[g+0]=d(R[y+0],R[y+3],B),c[g+1]=d(R[y+1],R[y+4],B),c[g+2]=d(R[y+2],R[y+5],B),u[g+0]=d(a.palette[A*3+0],a.palette[z*3+0],B),u[g+1]=d(a.palette[A*3+1],a.palette[z*3+1],B),u[g+2]=d(a.palette[A*3+2],a.palette[z*3+2],B)}function m(y,g,b,w,M,C,_,E,A,z){const B=(b-_)/(E-_),R=a.normal_cache;l[g+0]=w,l[g+1]=M+B*a.delta,l[g+2]=C;const P=y+a.yd*3;c[g+0]=d(R[y+0],R[P+0],B),c[g+1]=d(R[y+1],R[P+1],B),c[g+2]=d(R[y+2],R[P+2],B),u[g+0]=d(a.palette[A*3+0],a.palette[z*3+0],B),u[g+1]=d(a.palette[A*3+1],a.palette[z*3+1],B),u[g+2]=d(a.palette[A*3+2],a.palette[z*3+2],B)}function x(y,g,b,w,M,C,_,E,A,z){const B=(b-_)/(E-_),R=a.normal_cache;l[g+0]=w,l[g+1]=M,l[g+2]=C+B*a.delta;const P=y+a.zd*3;c[g+0]=d(R[y+0],R[P+0],B),c[g+1]=d(R[y+1],R[P+1],B),c[g+2]=d(R[y+2],R[P+2],B),u[g+0]=d(a.palette[A*3+0],a.palette[z*3+0],B),u[g+1]=d(a.palette[A*3+1],a.palette[z*3+1],B),u[g+2]=d(a.palette[A*3+2],a.palette[z*3+2],B)}function p(y){const g=y*3;a.normal_cache[g]===0&&(a.normal_cache[g+0]=a.field[y-1]-a.field[y+1],a.normal_cache[g+1]=a.field[y-a.yd]-a.field[y+a.yd],a.normal_cache[g+2]=a.field[y-a.zd]-a.field[y+a.zd])}function h(y,g,b,w,M){const C=w+1,_=w+a.yd,E=w+a.zd,A=C+a.yd,z=C+a.zd,B=w+a.yd+a.zd,R=C+a.yd+a.zd;let P=0;const I=a.field[w],k=a.field[C],Y=a.field[_],$=a.field[A],ce=a.field[E],se=a.field[z],Z=a.field[B],W=a.field[R];I<M&&(P|=1),k<M&&(P|=2),Y<M&&(P|=8),$<M&&(P|=4),ce<M&&(P|=16),se<M&&(P|=32),Z<M&&(P|=128),W<M&&(P|=64);const oe=Rg[P];if(oe===0)return 0;const he=a.delta,pe=y+he,V=g+he,we=b+he;oe&1&&(p(w),p(C),f(w*3,0,M,y,g,b,I,k,w,C)),oe&2&&(p(C),p(A),m(C*3,3,M,pe,g,b,k,$,C,A)),oe&4&&(p(_),p(A),f(_*3,6,M,y,V,b,Y,$,_,A)),oe&8&&(p(w),p(_),m(w*3,9,M,y,g,b,I,Y,w,_)),oe&16&&(p(E),p(z),f(E*3,12,M,y,g,we,ce,se,E,z)),oe&32&&(p(z),p(R),m(z*3,15,M,pe,g,we,se,W,z,R)),oe&64&&(p(B),p(R),f(B*3,18,M,y,V,we,Z,W,B,R)),oe&128&&(p(E),p(B),m(E*3,21,M,y,g,we,ce,Z,E,B)),oe&256&&(p(w),p(E),x(w*3,24,M,y,g,b,I,ce,w,E)),oe&512&&(p(C),p(z),x(C*3,27,M,pe,g,b,k,se,C,z)),oe&1024&&(p(A),p(R),x(A*3,30,M,pe,V,b,$,W,A,R)),oe&2048&&(p(_),p(B),x(_*3,33,M,y,V,b,Y,Z,_,B)),P<<=4;let xe,Re,_e,Ne=0,K=0;for(;Fr[P+K]!=-1;)xe=P+K,Re=xe+1,_e=xe+2,v(l,c,u,3*Fr[xe],3*Fr[Re],3*Fr[_e]),K+=3,Ne++;return Ne}function v(y,g,b,w,M,C){const _=a.count*3;if(a.positionArray[_+0]=y[w],a.positionArray[_+1]=y[w+1],a.positionArray[_+2]=y[w+2],a.positionArray[_+3]=y[M],a.positionArray[_+4]=y[M+1],a.positionArray[_+5]=y[M+2],a.positionArray[_+6]=y[C],a.positionArray[_+7]=y[C+1],a.positionArray[_+8]=y[C+2],a.material.flatShading===!0){const E=(g[w+0]+g[M+0]+g[C+0])/3,A=(g[w+1]+g[M+1]+g[C+1])/3,z=(g[w+2]+g[M+2]+g[C+2])/3;a.normalArray[_+0]=E,a.normalArray[_+1]=A,a.normalArray[_+2]=z,a.normalArray[_+3]=E,a.normalArray[_+4]=A,a.normalArray[_+5]=z,a.normalArray[_+6]=E,a.normalArray[_+7]=A,a.normalArray[_+8]=z}else a.normalArray[_+0]=g[w+0],a.normalArray[_+1]=g[w+1],a.normalArray[_+2]=g[w+2],a.normalArray[_+3]=g[M+0],a.normalArray[_+4]=g[M+1],a.normalArray[_+5]=g[M+2],a.normalArray[_+6]=g[C+0],a.normalArray[_+7]=g[C+1],a.normalArray[_+8]=g[C+2];if(a.enableUvs){const E=a.count*2;a.uvArray[E+0]=y[w+0],a.uvArray[E+1]=y[w+2],a.uvArray[E+2]=y[M+0],a.uvArray[E+3]=y[M+2],a.uvArray[E+4]=y[C+0],a.uvArray[E+5]=y[C+2]}a.enableColors&&(a.colorArray[_+0]=b[w+0],a.colorArray[_+1]=b[w+1],a.colorArray[_+2]=b[w+2],a.colorArray[_+3]=b[M+0],a.colorArray[_+4]=b[M+1],a.colorArray[_+5]=b[M+2],a.colorArray[_+6]=b[C+0],a.colorArray[_+7]=b[C+1],a.colorArray[_+8]=b[C+2]),a.count+=3}this.addBall=function(y,g,b,w,M,C){const _=Math.sign(w);w=Math.abs(w);const E=C!=null;let A=new Ze(y,g,b);if(E)try{A=C instanceof Ze?C:Array.isArray(C)?new Ze(Math.min(Math.abs(C[0]),1),Math.min(Math.abs(C[1]),1),Math.min(Math.abs(C[2]),1)):new Ze(C)}catch{A=new Ze(y,g,b)}const z=this.size*Math.sqrt(w/M),B=b*this.size,R=g*this.size,P=y*this.size;let I=Math.floor(B-z);I<1&&(I=1);let k=Math.floor(B+z);k>this.size-1&&(k=this.size-1);let Y=Math.floor(R-z);Y<1&&(Y=1);let $=Math.floor(R+z);$>this.size-1&&($=this.size-1);let ce=Math.floor(P-z);ce<1&&(ce=1);let se=Math.floor(P+z);se>this.size-1&&(se=this.size-1);let Z,W,oe,he,pe,V,we,xe,Re,_e,Ne;for(oe=I;oe<k;oe++)for(pe=this.size2*oe,xe=oe/this.size-b,Re=xe*xe,W=Y;W<$;W++)for(he=pe+this.size*W,we=W/this.size-g,_e=we*we,Z=ce;Z<se;Z++)if(V=Z/this.size-y,Ne=w/(1e-6+V*V+_e+Re)-M,Ne>0){this.field[he+Z]+=Ne*_;const K=Math.sqrt((Z-P)*(Z-P)+(W-R)*(W-R)+(oe-B)*(oe-B))/z,J=1-K*K*K*(K*(K*6-15)+10);this.palette[(he+Z)*3+0]+=A.r*J,this.palette[(he+Z)*3+1]+=A.g*J,this.palette[(he+Z)*3+2]+=A.b*J}},this.addPlaneX=function(y,g){const b=this.size,w=this.yd,M=this.zd,C=this.field;let _,E,A,z,B,R,P,I=b*Math.sqrt(y/g);for(I>b&&(I=b),_=0;_<I;_++)if(R=_/b,z=R*R,B=y/(1e-4+z)-g,B>0)for(E=0;E<b;E++)for(P=_+E*w,A=0;A<b;A++)C[M*A+P]+=B},this.addPlaneY=function(y,g){const b=this.size,w=this.yd,M=this.zd,C=this.field;let _,E,A,z,B,R,P,I,k=b*Math.sqrt(y/g);for(k>b&&(k=b),E=0;E<k;E++)if(R=E/b,z=R*R,B=y/(1e-4+z)-g,B>0)for(P=E*w,_=0;_<b;_++)for(I=P+_,A=0;A<b;A++)C[M*A+I]+=B},this.addPlaneZ=function(y,g){const b=this.size,w=this.yd,M=this.zd,C=this.field;let _,E,A,z,B,R,P,I,k=b*Math.sqrt(y/g);for(k>b&&(k=b),A=0;A<k;A++)if(R=A/b,z=R*R,B=y/(1e-4+z)-g,B>0)for(P=M*A,E=0;E<b;E++)for(I=P+E*w,_=0;_<b;_++)C[I+_]+=B},this.setCell=function(y,g,b,w){const M=this.size2*b+this.size*g+y;this.field[M]=w},this.getCell=function(y,g,b){const w=this.size2*b+this.size*g+y;return this.field[w]},this.blur=function(y=1){const g=this.field,b=g.slice(),w=this.size,M=this.size2;for(let C=0;C<w;C++)for(let _=0;_<w;_++)for(let E=0;E<w;E++){const A=M*E+w*_+C;let z=b[A],B=1;for(let R=-1;R<=1;R+=2){const P=R+C;if(!(P<0||P>=w))for(let I=-1;I<=1;I+=2){const k=I+_;if(!(k<0||k>=w))for(let Y=-1;Y<=1;Y+=2){const $=Y+E;if($<0||$>=w)continue;const ce=M*$+w*k+P,se=b[ce];B++,z+=y*(se-z)/B}}}g[A]=z}},this.reset=function(){for(let y=0;y<this.size3;y++)this.normal_cache[y*3]=0,this.field[y]=0,this.palette[y*3]=this.palette[y*3+1]=this.palette[y*3+2]=0},this.update=function(){this.count=0;const y=this.size-2;for(let g=1;g<y;g++){const b=this.size2*g,w=(g-this.halfsize)/this.halfsize;for(let M=1;M<y;M++){const C=b+this.size*M,_=(M-this.halfsize)/this.halfsize;for(let E=1;E<y;E++){const A=(E-this.halfsize)/this.halfsize,z=C+E;h(A,_,w,z,this.isolation)}}}this.geometry.setDrawRange(0,this.count),o.getAttribute("position").needsUpdate=!0,o.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(o.getAttribute("uv").needsUpdate=!0),this.enableColors&&(o.getAttribute("color").needsUpdate=!0),this.count/3>r&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(e)}}const Rg=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),Fr=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);let Aa=document.getElementById("space-system-button"),Ca=document.getElementById("solar-system-button"),La=document.getElementById("earth-system-button");document.getElementById("topography-system-button");window.onload=function(){ss()};let El=()=>{};function Pa(){El();const s=new AbortController,e=new Set,t=[];let n=!0;return El=()=>{n=!1,s.abort(),e.forEach(i=>window.cancelAnimationFrame(i)),t.forEach(i=>i())},{frame(i){if(!n)return;const r=window.requestAnimationFrame(o=>{e.delete(r),n&&i(o)});return e.add(r),r},listen(i,r,o={}){window.addEventListener(i,r,{...o,signal:s.signal})},own(i){t.push(i)}}}function Ra(){for(const O of["earth","solar","space"])document.getElementById(O+"-system-button").setAttribute("aria-pressed",String(O==="space"));const s=Pa(),e=O=>s.frame(O),t=66743e-15,n=198847e25,i=1496e8,r=3154e4,o=200/i;document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(O=>{O.style.display="block"}),document.getElementById("cut-earth-button").style.display="none",document.getElementById("exit-clipping-button").style.display="none";let a=null;s.listen("click",()=>{const O=document.getElementById("bg-music");O&&O.play()},{once:!0});const l=document.querySelector(".webgl"),c=new tr({canvas:l,antialias:!0});c.setSize(window.innerWidth,window.innerHeight),c.setClearColor(16),c.setPixelRatio(window.devicePixelRatio);const u=new Jr,d=new Dt(70,window.innerWidth/window.innerHeight,.1,5e3);d.position.set(0,400,800);const f=new rs(d,c.domElement);s.own(()=>{f.dispose(),c.dispose()}),f.enableDamping=!0,f.autoRotate=!0,f.autoRotateSpeed=.03;const x=new mt().load("Texture_planets/Milkyway.jpg",()=>{c.setClearColor(0,1)});x.mapping=Vr,x.colorSpace=Ut,u.background=x,s.listen("resize",()=>{c.setSize(window.innerWidth,window.innerHeight),d.aspect=window.innerWidth/window.innerHeight,d.updateProjectionMatrix()});let p=n;const h=new mt().load("Texture_planets/Sun-texture.jpg"),v=new ut(60,64,64),y=new Ki({map:h,emissive:16763955,emissiveMap:h,emissiveIntensity:1.5,metalness:.2,roughness:.5}),g=new Ye(v,y);u.add(g);const b=new Wi(16768392,10,0,2);b.position.set(0,0,0),u.add(b);const w=new ut(90,64,64),M=new Wt({color:16755251,transparent:!0,opacity:.15,blending:cn,side:Tt,depthWrite:!1}),C=new Ye(w,M),_=new ns(3355494,.6);u.add(_);function E(){const O=Date.now()*.001;g.rotation.y-=.002,C.rotation.y-=.001,C.material.opacity=.12+.03*Math.sin(O*2),e(E)}E();const A=document.createElement("div");A.id="composition-chart-container",A.innerHTML=`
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
    `,document.body.appendChild(A);let z=0;const B=document.createElement("div");B.classList.add("simulation-time"),B.style.cssText=`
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
    `,B.innerText="Time: 0.00 Myr",document.body.appendChild(B),setTimeout(()=>B.style.opacity=1,100);let R=t,P=2e5,I=1e9,k=0,Y=1.5,$=0;const ce=3e3,se=.02*i;let Z=4e3;const W=64;let oe={rMin:.5*i,rMax:5*i,thickness:.05*i},he=300;const pe=[],V=new Wt({color:16777215,transparent:!0,opacity:.9});function we(){const O=oe.rMin+Math.random()*(oe.rMax-oe.rMin),G=Math.random()*Math.PI*2,ee=(Math.random()-.5)*(2*oe.thickness),ge=new D(O*Math.cos(G),ee,O*Math.sin(G)),Se=Math.sqrt(R*p/O),Xe=new D(-Se*Math.sin(G),(Math.random()-.5)*.01*Se,Se*Math.cos(G)),tt=1e21+Math.random()*9e21,st=Math.cbrt(3*tt/(4*Math.PI*ce)),Ke=3*i,ft=O>Ke?Math.random()*.3+.1:Math.random()*.05,nt=O<1.5*i?Math.random()*.4+.2:Math.random()*.1,Pt=Math.max(0,1-ft-nt),Zt=new Ze().setHSL(.6-.4*ft,1,.55),We=new ut(Math.max(st*o*Z,.5),16,16),Je=new Ki({color:Zt,emissive:Zt.clone().multiplyScalar(.3)}),T=new Ye(We,Je);T.position.copy(ge.clone().multiplyScalar(o)),u.add(T);const q=new dt,ne=new Float32Array(W*3),H=new Float32Array(W*3);for(let Oe=0;Oe<W;Oe++){T.position.toArray(ne,Oe*3);const $e=Math.pow(Oe/(W-1),1.8);H.fill($e,Oe*3,Oe*3+3)}q.setAttribute("position",new xt(ne,3).setUsage(xi)),q.setAttribute("color",new xt(H,3)),q.setDrawRange(0,0);const ie=new yi({color:Zt,vertexColors:!0,transparent:!0,opacity:.55,depthWrite:!1,blending:cn}),Ee=new ya(q,ie);return Ee.frustumCulled=!1,u.add(Ee),{pos:ge,vel:Xe,mass:tt,radius:st,mesh:T,active:!0,trail:Ee,composition:{H2O:ft,Fe:nt,SiO2:Pt},trailIndex:0}}function xe(O){for(const G of pe)G.mesh&&u.remove(G.mesh),G.trail&&u.remove(G.trail);pe.length=0;for(let G=0;G<O;G++)pe.push(we())}xe(he);const Re=new jt;u.add(Re);function _e(O){const G=new ut(3,8,8),ee=new Ye(G,V.clone());if(ee.position.copy(O),ee.scale.setScalar(1),Re.add(ee),window.TWEEN)new TWEEN.Tween(ee.scale).to({x:15,y:15,z:15},400).easing(TWEEN.Easing.Quadratic.Out).onUpdate(()=>ee.material.opacity*=.95).onComplete(()=>Re.remove(ee)).start();else{let ge=1;const Se=()=>{ge*=.85,ee.scale.multiplyScalar(1.15),ee.material.opacity=ge,ge>.05?e(Se):Re.remove(ee)};Se()}}const Ne={H2O:0,Fe:0,SiO2:0};function K(){let O=0,G=0,ee=0,ge=0;for(const Se of pe)Se.active&&(O+=Se.mass,G+=Se.composition.H2O*Se.mass,ee+=Se.composition.Fe*Se.mass,ge+=Se.composition.SiO2*Se.mass);O!==0&&(Ne.H2O=(G/O).toFixed(3),Ne.Fe=(ee/O).toFixed(3),Ne.SiO2=(ge/O).toFixed(3))}let J={name:"None",mass:0,radius:0,density:0,H2O:0,Fe:0,SiO2:0};const ve=document.getElementById("chart-mode"),Me=document.getElementById("toggle-chart"),me=document.getElementById("charts"),ke=(O,G)=>({type:"line",data:{datasets:[{label:O,data:[],borderColor:G,fill:!1,tension:.2}]},options:{animation:!1,plugins:{legend:{labels:{color:"#fff"}}},scales:{x:{type:"linear",min:0,ticks:{color:"#ccc",callback:ee=>ee.toFixed(2)},title:{text:"Time (Myr)",color:"#ccc",display:!0}},y:{ticks:{color:"#ccc"},beginAtZero:!0,title:{text:"%",color:"#ccc",display:!0}}}}}),Fe=new Chart(document.getElementById("chart-h2o"),ke("H₂O (%)","#44aaff")),fe=new Chart(document.getElementById("chart-fe"),ke("Fe (%)","#ffaa44")),De=new Chart(document.getElementById("chart-sio2"),ke("SiO₂ (%)","#88ff88"));Me.addEventListener("click",()=>{me.style.display==="none"?(me.style.display="block",Me.textContent="Hide graphs"):(me.style.display="none",Me.textContent="Show graphs")});function Ve(){e(Ve),window.TWEEN&&TWEEN.update(),z+=P*r;const O=z/r/1e6;B.innerText=`Time: ${O.toFixed(2)} Myr`;for(const G of pe){if(!G.active)continue;const ee=G.pos.clone().multiplyScalar(-1),ge=ee.lengthSq()+I,Se=Math.sqrt(ge),Xe=ee.normalize().multiplyScalar(R*p/ge);G.vel.addScaledVector(Xe,P),Se<se&&(G.active=!1,u.remove(G.mesh),u.remove(G.trail))}for(let G=0;G<pe.length;G++){const ee=pe[G];if(ee.active)for(let ge=G+1;ge<pe.length;ge++){const Se=pe[ge];if(!Se.active)continue;const Xe=Se.pos.clone().sub(ee.pos),tt=Xe.lengthSq()+I;if(Math.sqrt(tt)<Y*(ee.radius+Se.radius)){const nt=ee.mass+Se.mass;for(const T of Object.keys(ee.composition))ee.composition[T]=(ee.composition[T]*ee.mass+Se.composition[T]*Se.mass)/nt;if(ee.vel.multiplyScalar(ee.mass/nt).addScaledVector(Se.vel,Se.mass/nt),$>0){const T=new D(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar($*ee.vel.length());ee.vel.add(T)}ee.mass=nt;const Pt=ee.radius;ee.radius=Math.cbrt(nt);const Zt=ee.radius/Pt;ee.mesh.scale.multiplyScalar(Zt);const We=ee.composition.H2O,Je=new Ze().setHSL(.6-.4*We,1,.55);ee.mesh.material.color.copy(Je),ee.mesh.material.emissive.copy(Je.clone().multiplyScalar(.3)),_e(ee.pos),Se.active=!1,u.remove(Se.mesh),u.remove(Se.trail);continue}const Ke=R*Se.mass/tt,ft=Xe.normalize().multiplyScalar(Ke*P);ee.vel.add(ft),Se.vel.addScaledVector(ft,-(ee.mass/Se.mass))}}for(const G of pe){if(!G.active)continue;G.vel.multiplyScalar(1-k),G.pos.addScaledVector(G.vel,P),G.mesh.position.copy(G.pos.clone().multiplyScalar(o));const ee=G.trail.geometry.attributes.position.array,ge=(W-1)*3;Math.hypot(G.mesh.position.x-ee[ge],G.mesh.position.y-ee[ge+1],G.mesh.position.z-ee[ge+2])>Math.max(G.pos.length()*o*.35,1)&&(G.trailIndex=0),ee.copyWithin(0,3),G.mesh.position.toArray(ee,ge),G.trailIndex=Math.min(G.trailIndex+1,W),G.trail.geometry.attributes.position.needsUpdate=!0,G.trail.geometry.setDrawRange(W-G.trailIndex,G.trailIndex)}if(K(),Math.floor(z*10)%5===0){const G=z/r/1e6,ee=ve.value==="average"?Ne:J;[Fe,fe,De].forEach((ge,Se)=>{const Xe=Se===0?ee.H2O*100:Se===1?ee.Fe*100:ee.SiO2*100;ge.data.datasets[0].data.push({x:G,y:Xe}),ge.data.datasets[0].data.length>500&&ge.data.datasets[0].data.shift(),ge.options.scales.x.min=0,ge.options.scales.x.max=G;const tt=ge.data.datasets[0].data.map(Ke=>Ke.y),st=Math.max(...tt)*1.2;ge.options.scales.y.max=Math.max(100,st),ge.update()})}f.update(),c.render(u,d)}Ve(),s.listen("resize",()=>{sizes.width=window.innerWidth,sizes.height=window.innerHeight,d.updateProjectionMatrix(),d.aspect=sizes.width/sizes.height,c.setSize(sizes.width,sizes.height)});const L=O=>{if(O===0)return{m:0,e:0};const G=Math.floor(Math.log10(Math.abs(O)));return{m:O/Math.pow(10,G),e:G}},S=(O,G)=>O*Math.pow(10,G);function j(){for(const O of pe){if(!O.active)continue;const G=Math.max(1e-6,Math.sqrt(O.pos.x*O.pos.x+O.pos.z*O.pos.z)),ee=Math.atan2(O.pos.z,O.pos.x),ge=Math.sqrt(Math.max(0,R*p/G));O.vel.set(-ge*Math.sin(ee),0,ge*Math.cos(ee)),O.vel.addScaledVector(new D(Math.random()-.5,(Math.random()-.5)*.1,Math.random()-.5).normalize(),ge*.05)}}function ue(O){he=Math.round(O),xe(he),z=0,B.innerText="Time: 0.00 Myr"}const le=new Tl({width:320});le.domElement.style.cssText=`
        position: absolute;
        top: 160px;
        right: 20px;
        z-index: 100;
        background: rgba(0,0,0,0.6);
        border-radius: 8px;
    `;const de=le.addFolder("Physics");de.add({sunMass:p},"sunMass",1e28,1e32,1e28).name("Sun mass (kg)").onChange(O=>{p=O});const F=L(R),te={mantissa:F.m,exponent:F.e},Q=de.addFolder("G (scientific)");Q.add(te,"mantissa",.1,9.99,.01).name("mantissa").onChange(()=>{R=S(te.mantissa,te.exponent)}),Q.add(te,"exponent",-11,-1,1).name("exponent (10^e)").onChange(()=>{R=S(te.mantissa,te.exponent)}),de.add({dt:P},"dt",1,1e6,100).name("Time step (yr)").onChange(O=>{P=O}),de.add({softening:I},"softening",0,1e10,1e8).name("Softening (m)").onChange(O=>{I=O});const Te={sunSwallowAU:se/i};de.add(Te,"sunSwallowAU",.001,.2,.001).name("Sun swallow R (AU)").onChange(O=>{se=O*i}),de.add({drag:k},"drag",0,.01,1e-4).name("Gas drag").onChange(O=>{k=O}),de.add({mergeFactor:Y},"mergeFactor",.8,3,.05).name("Merge factor").onChange(O=>{Y=O}),de.add({collisionNoise:$},"collisionNoise",0,.5,.01).name("Collision noise").onChange(O=>{$=O});const Pe=le.addFolder("Disk / Particles");Pe.add({N:he},"N",50,5e3,50).name("# Planetesimals").onFinishChange(O=>ue(O)),Pe.add(oe,"rMin",.1,10,.1).name("Inner radius (AU)").onChange(O=>{oe.rMin=O*i}),Pe.add(oe,"rMax",.5,30,.1).name("Outer radius (AU)").onChange(O=>{oe.rMax=O*i}),Pe.add(oe,"thickness",0,1,.01).name("Half-thickness (AU)").onChange(O=>{oe.thickness=O*i}),le.addFolder("Visual Settings").add({visualSizeFactor:Z},"visualSizeFactor",1,1e4,10).name("Planet size ×").onChange(O=>{Z=O;for(const G of pe)if(G.mesh&&G.active){const ee=Math.max(G.radius*o*Z,.5)/(G.mesh.geometry.parameters.radius||1);G.mesh.scale.setScalar(ee)}});const Ie=le.addFolder("Actions");Ie.add({reseed:()=>ue(he)},"reseed").name("Reseed disk"),Ie.add({reinit:()=>j()},"reinit").name("Re-init velocities");const Ce=le.addFolder("Average Composition");Ce.add(Ne,"H2O").name("Water").listen(),Ce.add(Ne,"Fe").name("Iron").listen(),Ce.add(Ne,"SiO2").name("Silicates").listen();const He=le.addFolder("Selected Planet");He.add(J,"name").name("Name").listen(),He.add(J,"mass").name("Mass (kg)").listen(),He.add(J,"radius").name("Radius (m)").listen(),He.add(J,"density").name("Density (kg/m³)").listen(),He.add(J,"H2O").name("H₂O (%)").listen(),He.add(J,"Fe").name("Fe (%)").listen(),He.add(J,"SiO2").name("SiO₂ (%)").listen();const je=new is,rt=new be;s.listen("click",O=>{if(O.target!==c.domElement)return;rt.x=O.clientX/window.innerWidth*2-1,rt.y=-(O.clientY/window.innerHeight)*2+1,je.setFromCamera(rt,d);const G=je.ray;let ee=null,ge=1/0;const Se=80;for(const Xe of pe){if(!Xe.active)continue;const st=new D().subVectors(Xe.pos,G.origin).dot(G.direction);if(st<0)continue;G.origin.clone().addScaledVector(G.direction,st).distanceTo(Xe.pos)<Xe.radius+Se&&st<ge&&(ee=Xe,ge=st)}if(ee){const Xe=ee,tt=4/3*Math.PI*Math.pow(Xe.radius,3),st=Xe.mass/tt,Ke=Xe.composition;J.name=`Planet ${pe.indexOf(Xe)}`,J.mass=Xe.mass.toExponential(2)+" kg",J.radius=(Xe.radius/1e3).toFixed(1)+" km",J.density=st.toFixed(0)+" kg/m³",J.H2O=(Ke.H2O*100).toFixed(1),J.Fe=(Ke.Fe*100).toFixed(1),J.SiO2=(Ke.SiO2*100).toFixed(1),a&&u.remove(a);const ft=new ut(Xe.radius*1.4,32,32),nt=new Wt({color:16777215,transparent:!0,opacity:.25,blending:cn,depthWrite:!1});a=new Ye(ft,nt),a.position.copy(Xe.pos),u.add(a)}else a&&u.remove(a),a=null,J.name="None",J.mass=0,J.radius=0,J.density=0,J.H2O=0,J.Fe=0,J.SiO2=0});function U(){var O;document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(G=>G.remove()),le&&((O=le.destroy)==null||O.call(le)),u.traverse(G=>{G.geometry&&G.geometry.dispose(),G.material&&G.material.dispose()}),c.dispose()}Aa.onclick=()=>{U(),Ra()},Ca.onclick=()=>{U(),Da()},La.onclick=()=>{U(),ss()}}function Da(){for(const fe of["earth","solar","space"])document.getElementById(fe+"-system-button").setAttribute("aria-pressed",String(fe==="solar"));const s=Pa(),e=fe=>s.frame(fe);s.listen("click",()=>{document.getElementById("bg-music").play()}),Aa.onclick=function(){t(),Ra()},Ca.onclick=function(){t(),Da()},La.onclick=function(){t(),ss()};function t(){for(let fe=r.children.length-1;fe>=0;fe--){let De=r.children[fe];De instanceof Ye&&(De.geometry.dispose(),De.material.dispose(),r.remove(De))}}let n=document.getElementById("cut-earth-button");n.style.display="none";let i=document.getElementById("exit-clipping-button");i.style.display="none";var r=new Jr,o=new Dt(75,window.innerWidth/window.innerHeight,.005,1e3);const a=document.querySelector(".webgl");var l=new tr({canvas:a});l.setPixelRatio(2);const c={width:innerWidth,height:innerHeight};var u=new rs(o,l.domElement);s.own(()=>{u.dispose(),l.dispose()}),u.enableZoom=!0,u.enableRotate=!0,u.minDistance=0,u.maxDistance=50,u.rotateSpeed=.5,u.zoomSpeed=.5,u.enableDamping=!0,u.autoRotate=!0,u.autoRotateSpeed=.1;var y=[],d=new jt,f=[],m=new Ea,x=new mt().load("Texture_planets/Milkyway.jpg"),p=new ut(100,64,64),h=new Wt({map:x});h.side=Tt,h.renderOrder=-1;var v=new Ye(p,h);r.add(v),r.add(d);var y=[],g=[{name:"Sun",radius:3,distance:0,color:16763955,info:"Hot sun.",rotationSpeed:.01,orbitSpeed:0},{name:"Mercury",radius:.05,distance:5.8,color:12171705,info:"Mercury is the closest planet to the sun and is known for its extreme temperatures.",rotationSpeed:.02,orbitSpeed:.03},{name:"Venus",radius:.1,distance:6.2,color:16750899,info:"Venus is the second planet from the sun and is known for its thick atmosphere.",rotationSpeed:.03,orbitSpeed:.02},{name:"Earth",radius:.1,distance:6.5,color:3381759,info:"Earth is the third planet from the sun and is the only known planet to support life.",rotationSpeed:.04,orbitSpeed:.01},{name:"Mars",radius:.1,distance:9.5,color:16729344,info:"Mars is the fourth planet from the sun and is known as the Red Planet due to its reddish appearance.",rotationSpeed:.05,orbitSpeed:.009},{name:"Jupiter",radius:.25,distance:10.7,color:16113232,info:"Jupiter is the fifth planet from the sun and is the largest planet in our solar system.",rotationSpeed:.06,orbitSpeed:.008},{name:"Saturn",radius:.2,distance:16,color:15657130,info:"Saturn is the sixth planet from the sun and is known for its large ring system.",rotationSpeed:.07,orbitSpeed:.007},{name:"Uranus",radius:.15,distance:25.7,color:6724095,info:"Uranus is the seventh planet from the sun and is known for its unique tilt on its axis.",rotationSpeed:.08,orbitSpeed:.006},{name:"Neptune",radius:.15,distance:36.6,color:3394815,info:"Neptune is the eighth planet from the sun and is known for its blue color.",rotationSpeed:.08,orbitSpeed:.005}],b=new mt().load("Texture_planets/Sun-texture.jpg"),w=new ut(g[0].radius,64,64),M=new Wt({map:b}),C=new Ye(w,M);d.add(C),f.push(C);for(var _=1;_<g.length;_++){const fe=g[_].name==="Earth";var E=new ut(g[_].radius,fe?180:64,fe?90:64),A=new mt().load(fe?"Texture_planets/Earth2-texture.jpg":"Texture_planets/"+g[_].name+"-texture.jpg"),z;if(fe){A.colorSpace=Ut,A.anisotropy=Math.min(8,l.capabilities.getMaxAnisotropy());const De=new mt().load("Texture_planets/Earth-bump-map.jpg");z=new Un({map:A,displacementMap:De,displacementScale:.006,bumpMap:De,bumpScale:.0015,shininess:8});const Ve=E,L=z,S=A;s.own(()=>{Ve.dispose(),L.dispose(),S.dispose(),De.dispose()})}else z=new Wt({map:A});var B=new Ye(E,z);B.position.x=g[_].distance,d.add(B),f.push(B)}var R=new Wi(16777215,1,100);R.position.set(0,0,0),r.add(R),R.intensity=2,R.color.setHex(16777215);var P=new ns(16777215,.5);r.add(P),o.position.set(10,5,10),o.lookAt(0,0,0);const I=[],k=768,Y=96;for(let fe=1;fe<g.length;fe++){const De=g[fe],Ve=Array.from({length:k},(te,Q)=>{const Te=Q/k*Math.PI*2;return new D(De.distance*Math.cos(Te),0,De.distance*Math.sin(Te))}),L=new Us(new dt().setFromPoints(Ve),new yi({color:10334148,transparent:!0,opacity:.24,depthWrite:!1}));d.add(L),y.push(L);const S=new Float32Array((Y+1)*3),j=new Float32Array(S.length),ue=new Ze(De.color),le=Math.min(.45,De.orbitSpeed*10*2.5);for(let te=0;te<=Y;te++){const Q=te/Y,Te=-(1-Q)*le,Pe=Math.pow(Q,1.6);S[te*3]=De.distance*Math.cos(Te),S[te*3+2]=De.distance*Math.sin(Te),j[te*3]=ue.r*Pe,j[te*3+1]=ue.g*Pe,j[te*3+2]=ue.b*Pe}const de=new dt;de.setAttribute("position",new xt(S,3)),de.setAttribute("color",new xt(j,3));const F=new ya(de,new yi({vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1,blending:cn}));F.userData.planetIndex=fe,d.add(F),I.push(F)}s.own(()=>{for(const fe of[...y,...I])fe.geometry.dispose(),fe.material.dispose()}),s.listen("resize",()=>{c.width=window.innerWidth,c.height=window.innerHeight,o.updateProjectionMatrix(),o.aspect=c.width/c.height,l.setSize(c.width,c.height)});const $=f[3],ce=.027,se=.28,Z=new mt().load("Texture_planets/Moon-texture.jpg");Z.colorSpace=Ut,Z.anisotropy=Math.min(8,l.capabilities.getMaxAnisotropy());const W=new Ye(new ut(ce,48,32),new Ki({map:Z,roughness:1,metalness:0}));W.position.copy($.position).add(new D(se,0,0)),d.add(W);const oe=new Us(new dt().setFromPoints(Array.from({length:96},(fe,De)=>new D(se*Math.cos(De/96*Math.PI*2),0,se*Math.sin(De/96*Math.PI*2)))),new yi({color:10333892,transparent:!0,opacity:.6}));d.add(oe),s.own(()=>{W.geometry.dispose(),W.material.dispose(),Z.dispose(),oe.geometry.dispose(),oe.material.dispose()});const he=f[g.findIndex(fe=>fe.name==="Jupiter")],pe=.041,V=.65,we=new mt().load("Texture_planets/Ganymede-texture.jpg");we.colorSpace=Ut,we.anisotropy=Math.min(8,l.capabilities.getMaxAnisotropy());const xe=new Ye(new ut(pe,48,32),new Ki({map:we,roughness:1,metalness:0}));xe.position.copy(he.position).add(new D(V,0,0)),d.add(xe);const Re=new Us(new dt().setFromPoints(Array.from({length:96},(fe,De)=>new D(V*Math.cos(De/96*Math.PI*2),0,V*Math.sin(De/96*Math.PI*2)))),new yi({color:12174810,transparent:!0,opacity:.6}));Re.position.copy(he.position),d.add(Re),s.own(()=>{xe.geometry.dispose(),xe.material.dispose(),we.dispose(),Re.geometry.dispose(),Re.material.dispose()});const _e=[...f,W,xe],Ne=[...g,{name:"Moon",radius:ce,info:"Earth’s natural satellite. Watch it orbit Earth as both travel around the Sun. The lunar orbit and speed are exaggerated for visibility. Surface imagery: NASA’s Scientific Visualization Studio / LROC (CGI Moon Kit)."},{name:"Ganymede",radius:pe,info:"Ganymede is Jupiter’s largest moon and the largest moon in the Solar System. Explore its contrasting dark cratered terrain and bright grooved terrain. It travels around Jupiter as Jupiter orbits the Sun. Sizes, distances and speeds are exaggerated for visibility. Surface mosaic: NASA / JPL / USGS, Voyager and Galileo spacecraft."}],K=Tg({Vector3:D,planets:Ne,bodies:_e,camera:o,controls:u,lifetime:s}),J=new is,ve=new be,Me=new D;let me=null;s.listen("pointerdown",fe=>{fe.target!==a||fe.button!==0||(me={x:fe.clientX,y:fe.clientY,id:fe.pointerId,dragged:!1})}),s.listen("pointermove",fe=>{me&&fe.pointerId===me.id&&Math.hypot(fe.clientX-me.x,fe.clientY-me.y)>6&&(me.dragged=!0)}),s.listen("pointercancel",()=>{me=null}),s.listen("pointerup",fe=>{const De=me;if(me=null,!De||De.id!==fe.pointerId||De.dragged||fe.target!==a)return;const Ve=a.getBoundingClientRect();ve.set((fe.clientX-Ve.left)/Ve.width*2-1,-(fe.clientY-Ve.top)/Ve.height*2+1),J.setFromCamera(ve,o);const L=J.intersectObjects(_e,!1)[0];for(const j of K.researchSites){if(!j.marker.visible||!j.marker.parent.visible)continue;const ue=J.intersectObject(j.marker,!1)[0];if(ue&&(!L||ue.distance<L.distance)){j.openSite();return}}let S=L?_e.indexOf(L.object):-1;if(S<0){let j=10;_e.forEach((ue,le)=>{if(Me.copy(ue.position).project(o),Me.z<-1||Me.z>1)return;const de=Math.hypot((Me.x+1)*Ve.width/2+Ve.left-fe.clientX,(1-Me.y)*Ve.height/2+Ve.top-fe.clientY);de<j&&(j=de,S=le)})}S>=0&&K.selectBody(S)});let ke=0;function Fe(){e(Fe);const fe=Math.min(m.getDelta(),.1);K.paused||(ke+=fe);for(var De=0;De<f.length;De++){var Ve=f[De],L=g[De];K.paused||(Ve.rotation.y+=L.rotationSpeed*fe),Ve.position.x=L.distance*Math.cos(L.orbitSpeed*ke*10),Ve.position.z=L.distance*Math.sin(L.orbitSpeed*ke*10)}const S=ke*1.2;W.position.copy($.position).add(new D(se*Math.cos(S),0,se*Math.sin(S))),W.rotation.y=-S,oe.position.copy($.position),oe.visible=K.showOrbits;const j=ke*.75;xe.position.copy(he.position).add(new D(V*Math.cos(j),0,V*Math.sin(j))),xe.rotation.y=-j,Re.position.copy(he.position),Re.visible=K.showOrbits,y.forEach(ue=>{ue.visible=K.showOrbits}),I.forEach(ue=>{ue.visible=K.showOrbits,ue.rotation.y=-(g[ue.userData.planetIndex].orbitSpeed*ke*10)%(Math.PI*2)}),K.update(fe),u.update(),l.setSize(c.width,c.height),l.render(r,o)}Fe()}function ss(){for(const V of["earth","solar","space"])document.getElementById(V+"-system-button").setAttribute("aria-pressed",String(V==="earth"));const s=Pa(),e=V=>s.frame(V);s.listen("click",()=>{document.getElementById("bg-music").play()}),Aa.onclick=function(){t(),Ra()},Ca.onclick=function(){t(),Da()},La.onclick=function(){t(),ss()};function t(){document.querySelectorAll(".lil-gui").forEach(V=>V.remove()),document.querySelectorAll(".tomography-status").forEach(V=>V.remove()),document.querySelectorAll("button").forEach(V=>{(V.textContent.includes("Full Earth")||V.textContent.includes("Half Earth")||V.textContent.includes("Hidden (click for Full)"))&&V.remove()}),document.querySelectorAll("canvas").forEach(V=>{V.width===256&&V.height===32&&V.remove()});for(let V=n.children.length-1;V>=0;V--){let we=n.children[V];we instanceof Ye&&we!==g&&we!==f&&(we.geometry.dispose(),we.material.dispose(),n.remove(we))}}var n=new Jr,i=new Dt(75,window.innerWidth/window.innerHeight,.005,1e3);const r=document.querySelector(".webgl");var o=new tr({canvas:r});o.setPixelRatio(2);const a={width:innerWidth,height:innerHeight};var l=new rs(i,o.domElement);s.own(()=>{l.dispose(),o.dispose()}),l.enableZoom=!0,l.enableRotate=!0,l.minDistance=0,l.maxDistance=50,l.rotateSpeed=.5,l.zoomSpeed=.5,l.enableDamping=!0;var c=new mt().load("Texture_planets/Milkyway.jpg"),u=new ut(100,64,64),d=new Wt({map:c});d.side=Tt,d.renderOrder=-1;var f=new Ye(u,d);n.add(f);for(var m=[{name:"Earth",radius:.11,color:3381759,info:"Earth is the third planet from the sun and is the only known planet to support life."}],x=0;x<m.length;x++){var p=new ut(m[x].radius,720,360),h=new mt().load("Texture_planets/Earth2-texture.jpg"),v=new mt().load("Texture_planets/Earth-bump-map.jpg",V=>w.alignSurface(V,.11,.015)),y=new Un({map:h,displacementMap:v,displacementScale:.015}),g=new Ye(p,y);g.position.set(0,0,0),n.add(g)}s.own(()=>{g.geometry.dispose(),g.material.dispose(),h.dispose(),v.dispose()});const b=dg();b.layers;const w=Ta(g,.11,b.layerHost,{researchEnabled:!0,atmosphereEnabled:!1,detailHost:b.detailHost,onSelect:()=>b.showDetails()}),M=b.layerHost.querySelector("[data-etopo-hd]"),C=b.layerHost.querySelector(".etopo-status"),_=ug({planet:g,camera:i,enabled:()=>M.checked,status:b.layerHost.querySelector(".regional-relief-status")});s.own(_.dispose);const E=o.capabilities.maxTextureSize>=8192?"8k":"4k";let A,z,B=null,R=!1;function P(){const V=M.checked?A??null:null;for(const we of[g.material,B])we&&(we.bumpMap=V,we.bumpScale=.006,we.needsUpdate=!0)}M.onchange=()=>{if(P(),!M.checked){C.textContent="";return}if(A){C.textContent=E==="8k"?"8K detail loaded.":"4K detail loaded for this device.";return}C.textContent="Loading ETOPO relief…",!z&&(z=new mt().load(`Texture_planets/Earth-ETOPO2022-${E}.jpg`,V=>{if(R){V.dispose();return}z=null,A=V,P(),M.checked&&(C.textContent=E==="8k"?"8K detail loaded.":"4K detail loaded for this device.")},void 0,()=>{R||(z==null||z.dispose(),z=null,M.checked=!1,C.textContent="Could not load ETOPO relief. Turn it on to retry.",P())}))},s.own(()=>{R=!0,A==null||A.dispose(),z==null||z.dispose()}),b.onHideDetails=()=>w.stopMedia(),s.own(()=>{w.dispose(),b.dispose()});let I=null;const k=new is;s.listen("pointerdown",V=>{I=V.target===r&&V.button===0?{x:V.clientX,y:V.clientY}:null}),s.listen("pointerup",V=>{if(!I||V.target!==r||!g.parent||b.root.hidden)return;const we=Math.hypot(V.clientX-I.x,V.clientY-I.y);if(I=null,we>6)return;const xe=r.getBoundingClientRect();if(w.pickVolcano(i,xe,V.clientX,V.clientY))return;k.setFromCamera(new be((V.clientX-xe.left)/xe.width*2-1,-(V.clientY-xe.top)/xe.height*2+1),i);const Re=w.sites.filter(K=>K.marker.visible&&K.marker.parent.visible),_e=k.intersectObjects(Re.map(K=>K.marker),!1)[0],Ne=k.intersectObject(g,!1)[0];_e&&(!Ne||_e.distance<Ne.distance)&&Re.find(K=>K.marker===_e.object).openSite()});const Y=new Ea;let $=document.getElementById("cut-earth-button");$.style.display="block",$.onclick=function(){g.material.visible=!1,w.setMantleView(!0),$.style.display="none",se.style.display="block",t(),ce()};function ce(){const we=[{name:"Earth",radius:.11,color:3381759,info:"Earth is the third planet from the Sun and the only known planet to support life."}][0].radius,xe=we*.55,Re=new ut(we,180,90),_e=new mt().load("Texture_planets/Earth2-texture.jpg"),Ne=new mt().load("Texture_planets/Earth-bump-map.jpg"),K=new Un({map:_e,displacementMap:Ne,displacementScale:.01,transparent:!0,opacity:.2,side:An,depthWrite:!1,blending:cn});B=K,P();const J=new Ye(Re,K);n.add(J);const ve=new ut(we,180,90,0,Math.PI,0,Math.PI),Me=new mt().load("Texture_planets/Earth2-half-texture.jpg"),me=new mt().load("Texture_planets/Earth-half-bump-map.jpg"),ke=new Un({map:Me,displacementMap:me,displacementScale:.01,transparent:!0,opacity:.2,side:An,depthWrite:!1,blending:cn}),Fe=new Ye(ve,ke);Fe.visible=!1,n.add(Fe),J.renderOrder=0,Fe.renderOrder=1;const fe=new ut(xe,64,64),De=new Ki({color:5592405,roughness:.7,metalness:.4}),Ve=new Ye(fe,De);n.add(Ve);const L=new ig(14281215,2495261,.75),S=new Wi(16777215,1.8,2);S.position.set(we*3,we*2.2,we*3.5);const j=new Wi(7514111,1.3,2);j.position.set(-we*3,we*.8,-we*2.5),Ve.add(L,S,j);const ue=64;let le,de;function F(We){le&&n.remove(le,de);const Je=new Un({color:4159999,emissive:465741,emissiveIntensity:.45,specular:14214911,shininess:85,transparent:!0,opacity:.74,side:An,depthWrite:!1}),T=new Un({color:16732223,emissive:4852485,emissiveIntensity:.4,specular:16768728,shininess:78,transparent:!0,opacity:.74,side:An,depthWrite:!1}),q=12e4;le=new Ml(We,Je,!1,!1,q),de=new Ml(We,T,!1,!1,q),le.scale.setScalar(we),de.scale.setScalar(we),le.renderOrder=3,de.renderOrder=4,n.add(le,de)}const te=[];for(let We=25;We<=2900;We+=25)te.push(We);const Q="SP12RTS_5defquid/",Pe=te.map(We=>`SP12RTS..ES.${String(We).padStart(4,"0")}.eqdst.5.latlon.dat`).map(async We=>{const Je=await fetch(`${Q}${We}`);if(!Je.ok)throw new Error(`Could not load ${We} (${Je.status})`);return Je.text()}),Le=new Tl({width:300});Le.domElement.style.cssText=`
    position:absolute;
    top:120px;
    right:20px;
    z-index:100;
    background:rgba(0,0,0,0.6);
    border-radius:8px;
  `;const Ie=document.createElement("div");Ie.className="tomography-status",Ie.textContent="Loading tomography isolayers…",Ie.style.cssText=`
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
  `,document.body.appendChild(Ie);const Ce={fastThreshold:.5,slowThreshold:.6,opacity:.72,surfaceOpacity:.2,depthMin:800,depthMax:2850};let He=null;function je(){return new Promise(We=>e(We))}function rt(We,Je,T,q,ne,H,ie){const Ee=(q+1)*.5*(T-1),Oe=(ne+1)*.5*(T-1),$e=(H+1)*.5*(T-1),Ue=Math.floor(Ee),N=Math.floor(Oe),X=Math.floor($e),re=Ee-Ue,ae=Oe-N,ye=$e-X;for(let ze=0;ze<=1;ze++){const qe=X+ze;if(qe<=0||qe>=T-1)continue;const Ge=ze?ye:1-ye;for(let Be=0;Be<=1;Be++){const ot=N+Be;if(ot<=0||ot>=T-1)continue;const et=Be?ae:1-ae;for(let lt=0;lt<=1;lt++){const It=Ue+lt;if(It<=0||It>=T-1)continue;const Vt=(lt?re:1-re)*et*Ge,Qn=qe*T*T+ot*T+It;We[Qn]+=ie*Vt,Je[Qn]+=Vt}}}}async function U(We){const Je=ue,T=Je**3,q=new Float32Array(T),ne=new Float32Array(T);for(let Ue=0;Ue<We.length;Ue++){const N=1-te[Ue]/6371,X=We[Ue].trim().split(`
`);for(const re of X){const ae=re.trim().split(/\s+/);if(ae.length<3)continue;const ye=Number(ae[0])*Math.PI/180;let ze=Number(ae[1]);ze>180&&(ze-=360);const qe=ze*Math.PI/180,Ge=Number(ae[2]);if(!Number.isFinite(Ge))continue;const Be=Math.cos(ye);rt(q,ne,Je,N*Be*Math.cos(qe),N*Math.sin(ye),N*Be*Math.sin(qe),Ge)}Ue%12===0&&await je()}let H=new Float32Array(T),ie=new Uint8Array(T);for(let Ue=0;Ue<T;Ue++)ne[Ue]>1e-5&&(H[Ue]=q[Ue]/ne[Ue],ie[Ue]=1);const Ee=Je,Oe=Je*Je;for(let Ue=0;Ue<3;Ue++){const N=H.slice(),X=ie.slice();for(let re=1;re<Je-1;re++){const ae=re/(Je-1)*2-1;for(let ye=1;ye<Je-1;ye++){const ze=ye/(Je-1)*2-1;for(let qe=1;qe<Je-1;qe++){const Ge=re*Oe+ye*Ee+qe;if(ie[Ge])continue;const Be=qe/(Je-1)*2-1,ot=Math.sqrt(Be*Be+ze*ze+ae*ae);if(ot<1-2900/6371||ot>1.01)continue;const et=[Ge-1,Ge+1,Ge-Ee,Ge+Ee,Ge-Oe,Ge+Oe];let lt=0,It=0;for(const Vt of et)ie[Vt]&&(lt+=H[Vt],It++);It>=2&&(N[Ge]=lt/It,X[Ge]=1)}}}H=N,ie=X,await je()}const $e=new Float32Array(T);for(let Ue=0;Ue<Je;Ue++){const N=Ue/(Je-1)*2-1;for(let X=0;X<Je;X++){const re=X/(Je-1)*2-1;for(let ae=0;ae<Je;ae++){const ye=ae/(Je-1)*2-1;$e[Ue*Oe+X*Ee+ae]=(1-Math.sqrt(ye*ye+re*re+N*N))*6371}}}return{field:H,populated:ie,depthByCell:$e}}function O(){if(!He)return;const{field:We,populated:Je,depthByCell:T}=He,q=new Float32Array(We.length),ne=new Float32Array(We.length);for(let Ee=0;Ee<We.length;Ee++){const Oe=T[Ee];!Je[Ee]||Oe<Ce.depthMin||Oe>Ce.depthMax||(We[Ee]>0&&(q[Ee]=We[Ee]),We[Ee]<0&&(ne[Ee]=-We[Ee]))}le.field=q,de.field=ne,le.isolation=Ce.fastThreshold,de.isolation=Ce.slowThreshold,le.material.opacity=Ce.opacity,de.material.opacity=Ce.opacity,le.normal_cache.fill(0),de.normal_cache.fill(0),le.update(),de.update(),le.visible=le.count>0,de.visible=de.count>0;const H=Math.round(le.count/3),ie=Math.round(de.count/3);Ie.textContent=`Isolayers ready: ${H.toLocaleString()} fast (blue), ${ie.toLocaleString()} slow (red)`,console.log(`✅ Mantle anomalies rendered: ${H} fast and ${ie} slow triangles`)}F(ue),Promise.all(Pe).then(U).then(We=>{He=We,O()}).catch(We=>{Ie.textContent=`Tomography loading failed: ${We.message}`,Ie.style.color="#ff8b80",console.error("Tomography loading failed:",We)}),Le.add(Ce,"fastThreshold",.2,2.5,.1).name("Fast dlnVs (+%)").onFinishChange(O),Le.add(Ce,"slowThreshold",.2,2.5,.1).name("Slow dlnVs (-%)").onFinishChange(O),Le.add(Ce,"opacity",.1,1,.05).name("Isolayer opacity").onChange(O),Le.add(Ce,"surfaceOpacity",0,1,.05).name("Surface opacity").onChange(We=>{ge===0&&(J.material.opacity=We),ge===1&&(Fe.material.opacity=We)}),Le.add(Ce,"depthMin",0,2800,100).name("Min Depth (km)").onFinishChange(O),Le.add(Ce,"depthMax",100,2900,100).name("Max Depth (km)").onFinishChange(O);function G(We,Je,T){const q=We.material.opacity,ne=300,H=performance.now();function ie(Ee){const Oe=Math.min((Ee-H)/ne,1);We.material.opacity=q+(Je-q)*Oe,Oe<1?e(ie):T&&T()}e(ie),We.visible=!0}const ee=document.createElement("button");ee.textContent="🌍 Full Earth (click for Half)",ee.style.cssText=`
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
  `,ee.onmouseenter=()=>ee.style.background="rgba(255,255,255,0.2)",ee.onmouseleave=()=>ee.style.background="rgba(0,0,0,0.7)",document.body.appendChild(ee);let ge=0,Se=!1;ee.addEventListener("click",()=>{Se||(Se=!0,ge=(ge+1)%3,ge===0?(G(J,Ce.surfaceOpacity,()=>Se=!1),G(Fe,0,()=>Se=!1),ee.textContent="🌍 Full Earth (click for Half)"):ge===1?(G(J,0,()=>Se=!1),G(Fe,Ce.surfaceOpacity,()=>Se=!1),ee.textContent="🌓 Half Earth (click to Hide)"):(G(J,0,()=>Se=!1),G(Fe,0,()=>Se=!1),ee.textContent="❌ Hidden (click for Full)"))});const Xe=document.createElement("canvas");Xe.width=256,Xe.height=32;const tt=Xe.getContext("2d"),st=tt.createLinearGradient(0,0,256,0);st.addColorStop(0,"red"),st.addColorStop(1,"blue"),tt.fillStyle=st,tt.fillRect(0,0,256,32);const Ke=new Kr(Xe),ft=new Yr(.05,.05*.12),nt=new Wt({map:Ke,side:Tt,transparent:!0}),Pt=new Ye(ft,nt);Pt.rotation.y=-Math.PI/2,Pt.rotation.x=-Math.PI,Pt.position.set(.1,-.1,0),n.add(Pt),new Ag().load("https://threejs.org/examples/fonts/helvetiker_regular.typeface.json",function(We){var Je="Warm",T="Cold",q=new Sl(Je,{font:We,size:.003,height:.0015}),ne=new Sl(T,{font:We,size:.003,height:.0015}),H=new Wt({color:16777215,side:An}),ie=new Ye(q,H),Ee=new Ye(ne,H);ie.position.set(.1,-.1,.04),ie.rotation.y=Math.PI/2,Ee.position.set(.1,-.1,-.03),Ee.rotation.y=ie.rotation.y,n.add(ie),n.add(Ee)})}let se=document.getElementById("exit-clipping-button");se.style.display="none",se.onclick=function(){t(),Z()};function Z(){B=null,g.material.visible=!0,w.setMantleView(!1),$.style.display="block",se.style.display="none",n.add(f),i.lookAt(g.position)}var W=new Wi(16777215,1,100);W.position.set(0,3,3),n.add(W),W.intensity=.5,W.color.setHex(16777215);var oe=new ns(16777215,.8);n.add(oe),i.position.z=5,i.position.set(.25,0,0),i.lookAt(g.position),s.listen("resize",()=>{a.width=window.innerWidth,a.height=window.innerHeight,i.updateProjectionMatrix(),i.aspect=a.width/a.height,o.setSize(a.width,a.height)});const he=()=>{o.render(n,i),e(he)};he();function pe(){e(pe),w.update(Math.min(Y.getDelta(),.1)),l.update(),_.update(),o.setSize(a.width,a.height),o.render(n,i)}pe()}document.querySelector(".menu-toggle").addEventListener("click",Dg);document.querySelectorAll(".content a:not(.standalone-link)").forEach(s=>{s.addEventListener("click",function(){var e=this.textContent.trim();Ig(e)})});function Dg(){var s=document.getElementById("sidebar");s.classList.toggle("open"),s.classList.contains("open")?(document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(e=>{e.style.display="none"}),document.querySelectorAll(".lil-gui, button").forEach(e=>{e.style.zIndex="1"})):(document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(e=>{e.style.display="block",e.style.opacity="1"}),document.querySelectorAll(".lil-gui, button").forEach(e=>{e.style.zIndex="101"}))}function Ig(s){document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(n=>{n.style.display="none"});var e=document.getElementById("sidebar"),t=document.getElementById("sidebarContent");document.querySelectorAll(".lil-gui, button").forEach(n=>{n.style.zIndex="1"}),s==="About me"?fetch("files/about_me.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="Research"?fetch("files/research.html").then(n=>n.text()).then(n=>{t.innerHTML=n,Fg()}):s==="Publications"?fetch("files/publications.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="View my CV"?fetch("files/curriculum.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="Outreach"?fetch("files/outreach.html").then(n=>{if(!n.ok)throw new Error("Outreach unavailable");return n.text()}).then(n=>{t.innerHTML=n}).catch(()=>{t.textContent="Unable to load Outreach. Please try again."}):s==="Social Networks"||s==="Connect"?fetch("files/social_networks.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="Model Gallery"?fetch("files/model_gallery.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="News"&&fetch("files/news.html").then(n=>n.text()).then(n=>{t.innerHTML=n,zg()}),e.classList.add("open")}function zg(){document.querySelectorAll(".news-frame").forEach(s=>{const e=s.querySelector(".news-summary p");if(e&&e.scrollHeight>e.clientHeight+5){const t=document.createElement("button");t.className="expand-btn",t.textContent="Show more",t.onclick=()=>{const n=s.classList.toggle("expanded");t.textContent=n?"Show less":"Show more"},s.appendChild(t)}}),document.querySelectorAll(".news-image").forEach(s=>{s.style.cursor="pointer",s.addEventListener("click",()=>Og(s.src,s.alt))})}function Fg(){document.querySelectorAll(".toggle-btn").forEach(s=>{s.addEventListener("click",()=>{const e=s.closest(".research-card");e&&(e.classList.toggle("expanded"),s.textContent=e.classList.contains("expanded")?"Show less":"Show more")})})}function Og(s,e){const t=document.createElement("div");t.className="lightbox-overlay";const n=document.createElement("img");n.src=s,n.alt=e,n.className="lightbox-image";const i=document.createElement("span");i.className="lightbox-close",i.innerHTML="&times;",i.onclick=()=>document.body.removeChild(t),t.appendChild(n),t.appendChild(i),document.body.appendChild(t),t.addEventListener("click",r=>{r.target===t&&document.body.removeChild(t)})}const Ys=document.getElementById("bg-music"),Or=document.getElementById("volume-slider");Ys&&Or&&(Ys.volume=Or.value,Or.addEventListener("input",()=>{Ys.volume=Or.value}));
