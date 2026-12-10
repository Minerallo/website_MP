import"./modulepreload-polyfill-3cfb730f.js";import"./record-filters-86f6a2e7.js";import"./outreach-filters-d52f3eda.js";import vl from"https://cdn.jsdelivr.net/npm/lil-gui@0.19/+esm";/**
 * @license
 * Copyright 2010-2022 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const oa="148",Qn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},tc=0,Pa=1,nc=2,yl=1,ic=2,Oi=3,Wn=0,Mt=1,En=2,tr=3,An=0,yi=1,ln=2,Ra=3,Da=4,rc=5,mi=100,sc=101,ac=102,Ia=103,za=104,oc=200,lc=201,cc=202,uc=203,_l=204,bl=205,dc=206,hc=207,fc=208,pc=209,mc=210,gc=0,xc=1,vc=2,qs=3,yc=4,_c=5,bc=6,Sc=7,la=0,Mc=1,wc=2,yn=0,Ec=1,Tc=2,Ac=3,Cc=4,Lc=5,Sl=300,Si=301,Mi=302,kr=303,Xs=304,Vr=306,$s=1e3,en=1001,js=1002,Ft=1003,Oa=1004,is=1005,jt=1006,Pc=1007,Wi=1008,qn=1009,Rc=1010,Dc=1011,Ml=1012,Ic=1013,Un=1014,Bn=1015,qi=1016,zc=1017,Oc=1018,_i=1020,Fc=1021,Nc=1022,tn=1023,kc=1024,Uc=1025,Gn=1026,wi=1027,Bc=1028,Gc=1029,Vc=1030,Hc=1031,Wc=1033,rs=33776,ss=33777,as=33778,os=33779,Fa=35840,Na=35841,ka=35842,Ua=35843,qc=36196,Ba=37492,Ga=37496,Va=37808,Ha=37809,Wa=37810,qa=37811,Xa=37812,$a=37813,ja=37814,Ya=37815,Za=37816,Ja=37817,Ka=37818,Qa=37819,eo=37820,to=37821,no=36492,Xn=3e3,st=3001,Xc=3200,$c=3201,ca=0,jc=1,Nt="srgb",Xi="srgb-linear",ls=7680,Yc=519,Ys=35044,Fi=35048,io="300 es",Zs=1035;class Zn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ro=1234567;const Ui=Math.PI/180,Ur=180/Math.PI;function cn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[s&255]+Lt[s>>8&255]+Lt[s>>16&255]+Lt[s>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function gt(s,e,t){return Math.max(e,Math.min(t,s))}function ua(s,e){return(s%e+e)%e}function Zc(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Jc(s,e,t){return s!==e?(t-s)/(e-s):0}function Bi(s,e,t){return(1-t)*s+t*e}function Kc(s,e,t,n){return Bi(s,e,1-Math.exp(-t*n))}function Qc(s,e=1){return e-Math.abs(ua(s,e*2)-e)}function eu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function tu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function nu(s,e){return s+Math.floor(Math.random()*(e-s+1))}function iu(s,e){return s+Math.random()*(e-s)}function ru(s){return s*(.5-Math.random())}function su(s){s!==void 0&&(ro=s);let e=ro+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function au(s){return s*Ui}function ou(s){return s*Ur}function Js(s){return(s&s-1)===0&&s!==0}function lu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Br(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function cu(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),m=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*d,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*d,a*c);break;case"ZXZ":s.set(l*d,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*x,l*m,a*c);break;case"YXY":s.set(l*m,a*u,l*x,a*c);break;case"ZYZ":s.set(l*x,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function vn(s,e){switch(e.constructor){case Float32Array:return s;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function it(s,e){switch(e.constructor){case Float32Array:return s;case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ni=Object.freeze({__proto__:null,DEG2RAD:Ui,RAD2DEG:Ur,generateUUID:cn,clamp:gt,euclideanModulo:ua,mapLinear:Zc,inverseLerp:Jc,lerp:Bi,damp:Kc,pingpong:Qc,smoothstep:eu,smootherstep:tu,randInt:nu,randFloat:iu,randFloatSpread:ru,seededRandom:su,degToRad:au,radToDeg:ou,isPowerOfTwo:Js,ceilPowerOfTwo:lu,floorPowerOfTwo:Br,setQuaternionFromProperEuler:cu,normalize:it,denormalize:vn});class _e{constructor(e=0,t=0){_e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(e,t,n,i,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],m=n[5],x=n[8],p=i[0],h=i[3],b=i[6],v=i[1],g=i[4],_=i[7],S=i[2],w=i[5],R=i[8];return r[0]=o*p+a*v+l*S,r[3]=o*h+a*g+l*w,r[6]=o*b+a*_+l*R,r[1]=c*p+u*v+d*S,r[4]=c*h+u*g+d*w,r[7]=c*b+u*_+d*R,r[2]=f*p+m*v+x*S,r[5]=f*h+m*g+x*w,r[8]=f*b+m*_+x*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*r,m=c*r-o*l,x=t*d+n*f+i*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/x;return e[0]=d*p,e[1]=(i*c-u*n)*p,e[2]=(a*n-i*o)*p,e[3]=f*p,e[4]=(u*t-i*l)*p,e[5]=(i*r-a*t)*p,e[6]=m*p,e[7]=(n*l-c*t)*p,e[8]=(o*t-n*r)*p,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(cs.makeScale(e,t)),this}rotate(e){return this.premultiply(cs.makeRotation(-e)),this}translate(e,t){return this.premultiply(cs.makeTranslation(e,t)),this}makeTranslation(e,t){return this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const cs=new Xt;function wl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function $i(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Vn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const us={[Nt]:{[Xi]:Vn},[Xi]:{[Nt]:zr}},It={legacyMode:!0,get workingColorSpace(){return Xi},set workingColorSpace(s){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(s,e,t){if(this.legacyMode||e===t||!e||!t)return s;if(us[e]&&us[e][t]!==void 0){const n=us[e][t];return s.r=n(s.r),s.g=n(s.g),s.b=n(s.b),s}throw new Error("Unsupported color space conversion.")},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)}},El={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mt={r:0,g:0,b:0},Jt={h:0,s:0,l:0},nr={h:0,s:0,l:0};function ds(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function ir(s,e){return e.r=s.r,e.g=s.g,e.b=s.b,e}class $e{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=It.workingColorSpace){if(e=ua(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ds(o,r,e+1/3),this.g=ds(o,r,e),this.b=ds(o,r,e-1/3)}return It.toWorkingColorSpace(this,i),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,It.toWorkingColorSpace(this,t),n(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,It.toWorkingColorSpace(this,t),n(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)){const l=parseFloat(r[1])/360,c=parseFloat(r[2])/100,u=parseFloat(r[3])/100;return n(r[4]),this.setHSL(l,c,u,t)}break}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.r=parseInt(r.charAt(0)+r.charAt(0),16)/255,this.g=parseInt(r.charAt(1)+r.charAt(1),16)/255,this.b=parseInt(r.charAt(2)+r.charAt(2),16)/255,It.toWorkingColorSpace(this,t),this;if(o===6)return this.r=parseInt(r.charAt(0)+r.charAt(1),16)/255,this.g=parseInt(r.charAt(2)+r.charAt(3),16)/255,this.b=parseInt(r.charAt(4)+r.charAt(5),16)/255,It.toWorkingColorSpace(this,t),this}return e&&e.length>0?this.setColorName(e,t):this}setColorName(e,t=Nt){const n=El[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return It.fromWorkingColorSpace(ir(this,mt),e),gt(mt.r*255,0,255)<<16^gt(mt.g*255,0,255)<<8^gt(mt.b*255,0,255)<<0}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.fromWorkingColorSpace(ir(this,mt),t);const n=mt.r,i=mt.g,r=mt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=It.workingColorSpace){return It.fromWorkingColorSpace(ir(this,mt),t),e.r=mt.r,e.g=mt.g,e.b=mt.b,e}getStyle(e=Nt){return It.fromWorkingColorSpace(ir(this,mt),e),e!==Nt?`color(${e} ${mt.r} ${mt.g} ${mt.b})`:`rgb(${mt.r*255|0},${mt.g*255|0},${mt.b*255|0})`}offsetHSL(e,t,n){return this.getHSL(Jt),Jt.h+=e,Jt.s+=t,Jt.l+=n,this.setHSL(Jt.h,Jt.s,Jt.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jt),e.getHSL(nr);const n=Bi(Jt.h,nr.h,t),i=Bi(Jt.s,nr.s,t),r=Bi(Jt.l,nr.l,t);return this.setHSL(n,i,r),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}$e.NAMES=El;let ti;class Tl{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ti===void 0&&(ti=$i("canvas")),ti.width=e.width,ti.height=e.height;const n=ti.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ti}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$i("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Vn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vn(t[n]/255)*255):t[n]=Vn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}class Al{constructor(e=null){this.isSource=!0,this.uuid=cn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(hs(i[o].image)):r.push(hs(i[o]))}else r=hs(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function hs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Tl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uu=0;class kt extends Zn{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=en,i=en,r=jt,o=Wi,a=tn,l=qn,c=kt.DEFAULT_ANISOTROPY,u=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=cn(),this.name="",this.source=new Al(e),this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $s:e.x=e.x-Math.floor(e.x);break;case en:e.x=e.x<0?0:1;break;case js:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $s:e.y=e.y-Math.floor(e.y);break;case en:e.y=e.y<0?0:1;break;case js:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Sl;kt.DEFAULT_ANISOTROPY=1;class tt{constructor(e=0,t=0,n=0,i=1){tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],m=l[5],x=l[9],p=l[2],h=l[6],b=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-p)<.01&&Math.abs(x-h)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+p)<.1&&Math.abs(x+h)<.1&&Math.abs(c+m+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(c+1)/2,_=(m+1)/2,S=(b+1)/2,w=(u+f)/4,R=(d+p)/4,y=(x+h)/4;return g>_&&g>S?g<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(g),i=w/n,r=R/n):_>S?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=y/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=R/r,i=y/r),this.set(n,i,r,t),this}let v=Math.sqrt((h-x)*(h-x)+(d-p)*(d-p)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(h-x)/v,this.y=(d-p)/v,this.z=(f-u)/v,this.w=Math.acos((c+m+b-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $n extends Zn{constructor(e=1,t=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);const i={width:e,height:t,depth:1};this.texture=new kt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:jt,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Al(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cl extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class du extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3];const f=r[o+0],m=r[o+1],x=r[o+2],p=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=x,e[t+3]=p;return}if(d!==p||l!==f||c!==m||u!==x){let h=1-a;const b=l*f+c*m+u*x+d*p,v=b>=0?1:-1,g=1-b*b;if(g>Number.EPSILON){const S=Math.sqrt(g),w=Math.atan2(S,b*v);h=Math.sin(h*w)/S,a=Math.sin(a*w)/S}const _=a*v;if(l=l*h+f*_,c=c*h+m*_,u=u*h+x*_,d=d*h+p*_,h===1-a){const S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[o],f=r[o+1],m=r[o+2],x=r[o+3];return e[t]=a*x+u*d+l*m-c*f,e[t+1]=l*x+u*f+c*d-a*m,e[t+2]=c*x+u*m+a*f-l*d,e[t+3]=u*x-a*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(r/2),f=l(n/2),m=l(i/2),x=l(r/2);switch(o){case"XYZ":this._x=f*u*d+c*m*x,this._y=c*m*d-f*u*x,this._z=c*u*x+f*m*d,this._w=c*u*d-f*m*x;break;case"YXZ":this._x=f*u*d+c*m*x,this._y=c*m*d-f*u*x,this._z=c*u*x-f*m*d,this._w=c*u*d+f*m*x;break;case"ZXY":this._x=f*u*d-c*m*x,this._y=c*m*d+f*u*x,this._z=c*u*x+f*m*d,this._w=c*u*d-f*m*x;break;case"ZYX":this._x=f*u*d-c*m*x,this._y=c*m*d+f*u*x,this._z=c*u*x-f*m*d,this._w=c*u*d+f*m*x;break;case"YZX":this._x=f*u*d+c*m*x,this._y=c*m*d+f*u*x,this._z=c*u*x-f*m*d,this._w=c*u*d-f*m*x;break;case"XZY":this._x=f*u*d-c*m*x,this._y=c*m*d-f*u*x,this._z=c*u*x+f*m*d,this._w=c*u*d+f*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-i)*m}else if(n>a&&n>d){const m=2*Math.sqrt(1+n-a-d);this._w=(u-l)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+c)/m}else if(a>d){const m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-n-a);this._w=(o-i)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,n=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(so.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(so.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=l*t+o*i-a*n,u=l*n+a*t-r*i,d=l*i+r*n-o*t,f=-r*t-o*n-a*i;return this.x=c*l+f*-r+u*-a-d*-o,this.y=u*l+f*-o+d*-r-c*-a,this.z=d*l+f*-a+c*-o-u*-r,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fs.copy(this).projectOnVector(e),this.sub(fs)}reflect(e){return this.sub(fs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fs=new z,so=new jn;class Cn{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.length;l<c;l+=3){const u=e[l],d=e[l+1],f=e[l+2];u<t&&(t=u),d<n&&(n=d),f<i&&(i=f),u>r&&(r=u),d>o&&(o=d),f>a&&(a=f)}return this.min.set(t,n,i),this.max.set(r,o,a),this}setFromBufferAttribute(e){let t=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.count;l<c;l++){const u=e.getX(l),d=e.getY(l),f=e.getZ(l);u<t&&(t=u),d<n&&(n=d),f<i&&(i=f),u>r&&(r=u),d>o&&(o=d),f>a&&(a=f)}return this.min.set(t,n,i),this.max.set(r,o,a),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0)if(t&&n.attributes!=null&&n.attributes.position!==void 0){const r=n.attributes.position;for(let o=0,a=r.count;o<a;o++)Rn.fromBufferAttribute(r,o).applyMatrix4(e.matrixWorld),this.expandByPoint(Rn)}else n.boundingBox===null&&n.computeBoundingBox(),ps.copy(n.boundingBox),ps.applyMatrix4(e.matrixWorld),this.union(ps);const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ai),rr.subVectors(this.max,Ai),ni.subVectors(e.a,Ai),ii.subVectors(e.b,Ai),ri.subVectors(e.c,Ai),_n.subVectors(ii,ni),bn.subVectors(ri,ii),Dn.subVectors(ni,ri);let t=[0,-_n.z,_n.y,0,-bn.z,bn.y,0,-Dn.z,Dn.y,_n.z,0,-_n.x,bn.z,0,-bn.x,Dn.z,0,-Dn.x,-_n.y,_n.x,0,-bn.y,bn.x,0,-Dn.y,Dn.x,0];return!ms(t,ni,ii,ri,rr)||(t=[1,0,0,0,1,0,0,0,1],!ms(t,ni,ii,ri,rr))?!1:(sr.crossVectors(_n,bn),t=[sr.x,sr.y,sr.z],ms(t,ni,ii,ri,rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return Rn.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const dn=[new z,new z,new z,new z,new z,new z,new z,new z],Rn=new z,ps=new Cn,ni=new z,ii=new z,ri=new z,_n=new z,bn=new z,Dn=new z,Ai=new z,rr=new z,sr=new z,In=new z;function ms(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){In.fromArray(s,r);const a=i.x*Math.abs(In.x)+i.y*Math.abs(In.y)+i.z*Math.abs(In.z),l=e.dot(In),c=t.dot(In),u=n.dot(In);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const hu=new Cn,Ci=new z,gs=new z;class Jn{constructor(e=new z,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):hu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ci.subVectors(e,this.center);const t=Ci.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ci,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ci.copy(e.center).add(gs)),this.expandByPoint(Ci.copy(e.center).sub(gs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const hn=new z,xs=new z,ar=new z,Sn=new z,vs=new z,or=new z,ys=new z;class Hr{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hn.copy(this.direction).multiplyScalar(t).add(this.origin),hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){xs.copy(e).add(t).multiplyScalar(.5),ar.copy(t).sub(e).normalize(),Sn.copy(this.origin).sub(xs);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ar),a=Sn.dot(this.direction),l=-Sn.dot(ar),c=Sn.lengthSq(),u=Math.abs(1-o*o);let d,f,m,x;if(u>0)if(d=o*l-a,f=o*a-l,x=r*u,d>=0)if(f>=-x)if(f<=x){const p=1/u;d*=p,f*=p,m=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-x?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=x?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.direction).multiplyScalar(d).add(this.origin),i&&i.copy(ar).multiplyScalar(f).add(xs),m}intersectSphere(e,t){hn.subVectors(e.center,this.origin);const n=hn.dot(this.direction),i=hn.dot(hn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return a<0&&l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,hn)!==null}intersectTriangle(e,t,n,i,r){vs.subVectors(t,e),or.subVectors(n,e),ys.crossVectors(vs,or);let o=this.direction.dot(ys),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Sn.subVectors(this.origin,e);const l=a*this.direction.dot(or.crossVectors(Sn,or));if(l<0)return null;const c=a*this.direction.dot(vs.cross(Sn));if(c<0||l+c>o)return null;const u=-a*Sn.dot(ys);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lt{constructor(){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(e,t,n,i,r,o,a,l,c,u,d,f,m,x,p,h){const b=this.elements;return b[0]=e,b[4]=t,b[8]=n,b[12]=i,b[1]=r,b[5]=o,b[9]=a,b[13]=l,b[2]=c,b[6]=u,b[10]=d,b[14]=f,b[3]=m,b[7]=x,b[11]=p,b[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/si.setFromMatrixColumn(e,0).length(),r=1/si.setFromMatrixColumn(e,1).length(),o=1/si.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=o*u,m=o*d,x=a*u,p=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+x*c,t[5]=f-p*c,t[9]=-a*l,t[2]=p-f*c,t[6]=x+m*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,m=l*d,x=c*u,p=c*d;t[0]=f+p*a,t[4]=x*a-m,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=m*a-x,t[6]=p+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,m=l*d,x=c*u,p=c*d;t[0]=f-p*a,t[4]=-o*d,t[8]=x+m*a,t[1]=m+x*a,t[5]=o*u,t[9]=p-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,m=o*d,x=a*u,p=a*d;t[0]=l*u,t[4]=x*c-m,t[8]=f*c+p,t[1]=l*d,t[5]=p*c+f,t[9]=m*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,m=o*c,x=a*l,p=a*c;t[0]=l*u,t[4]=p-f*d,t[8]=x*d+m,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*d+x,t[10]=f-p*d}else if(e.order==="XZY"){const f=o*l,m=o*c,x=a*l,p=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+p,t[5]=o*u,t[9]=m*d-x,t[2]=x*d-m,t[6]=a*u,t[10]=p*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fu,e,pu)}lookAt(e,t,n){const i=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Mn.crossVectors(n,Ht),Mn.lengthSq()===0&&(Math.abs(n.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Mn.crossVectors(n,Ht)),Mn.normalize(),lr.crossVectors(Ht,Mn),i[0]=Mn.x,i[4]=lr.x,i[8]=Ht.x,i[1]=Mn.y,i[5]=lr.y,i[9]=Ht.y,i[2]=Mn.z,i[6]=lr.z,i[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],m=n[13],x=n[2],p=n[6],h=n[10],b=n[14],v=n[3],g=n[7],_=n[11],S=n[15],w=i[0],R=i[4],y=i[8],T=i[12],P=i[1],N=i[5],V=i[9],I=i[13],D=i[2],U=i[6],B=i[10],Y=i[14],j=i[3],oe=i[7],ie=i[11],Z=i[15];return r[0]=o*w+a*P+l*D+c*j,r[4]=o*R+a*N+l*U+c*oe,r[8]=o*y+a*V+l*B+c*ie,r[12]=o*T+a*I+l*Y+c*Z,r[1]=u*w+d*P+f*D+m*j,r[5]=u*R+d*N+f*U+m*oe,r[9]=u*y+d*V+f*B+m*ie,r[13]=u*T+d*I+f*Y+m*Z,r[2]=x*w+p*P+h*D+b*j,r[6]=x*R+p*N+h*U+b*oe,r[10]=x*y+p*V+h*B+b*ie,r[14]=x*T+p*I+h*Y+b*Z,r[3]=v*w+g*P+_*D+S*j,r[7]=v*R+g*N+_*U+S*oe,r[11]=v*y+g*V+_*B+S*ie,r[15]=v*T+g*I+_*Y+S*Z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],m=e[14],x=e[3],p=e[7],h=e[11],b=e[15];return x*(+r*l*d-i*c*d-r*a*f+n*c*f+i*a*m-n*l*m)+p*(+t*l*m-t*c*f+r*o*f-i*o*m+i*c*u-r*l*u)+h*(+t*c*d-t*a*m-r*o*d+n*o*m+r*a*u-n*c*u)+b*(-i*a*u-t*l*d+t*a*f+i*o*d-n*o*f+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],m=e[11],x=e[12],p=e[13],h=e[14],b=e[15],v=d*h*c-p*f*c+p*l*m-a*h*m-d*l*b+a*f*b,g=x*f*c-u*h*c-x*l*m+o*h*m+u*l*b-o*f*b,_=u*p*c-x*d*c+x*a*m-o*p*m-u*a*b+o*d*b,S=x*d*l-u*p*l-x*a*f+o*p*f+u*a*h-o*d*h,w=t*v+n*g+i*_+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return e[0]=v*R,e[1]=(p*f*r-d*h*r-p*i*m+n*h*m+d*i*b-n*f*b)*R,e[2]=(a*h*r-p*l*r+p*i*c-n*h*c-a*i*b+n*l*b)*R,e[3]=(d*l*r-a*f*r-d*i*c+n*f*c+a*i*m-n*l*m)*R,e[4]=g*R,e[5]=(u*h*r-x*f*r+x*i*m-t*h*m-u*i*b+t*f*b)*R,e[6]=(x*l*r-o*h*r-x*i*c+t*h*c+o*i*b-t*l*b)*R,e[7]=(o*f*r-u*l*r+u*i*c-t*f*c-o*i*m+t*l*m)*R,e[8]=_*R,e[9]=(x*d*r-u*p*r-x*n*m+t*p*m+u*n*b-t*d*b)*R,e[10]=(o*p*r-x*a*r+x*n*c-t*p*c-o*n*b+t*a*b)*R,e[11]=(u*a*r-o*d*r-u*n*c+t*d*c+o*n*m-t*a*m)*R,e[12]=S*R,e[13]=(u*p*i-x*d*i+x*n*f-t*p*f-u*n*h+t*d*h)*R,e[14]=(x*a*i-o*p*i-x*n*l+t*p*l+o*n*h-t*a*h)*R,e[15]=(o*d*i-u*a*i+u*n*l-t*d*l-o*n*f+t*a*f)*R,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,f=r*c,m=r*u,x=r*d,p=o*u,h=o*d,b=a*d,v=l*c,g=l*u,_=l*d,S=n.x,w=n.y,R=n.z;return i[0]=(1-(p+b))*S,i[1]=(m+_)*S,i[2]=(x-g)*S,i[3]=0,i[4]=(m-_)*w,i[5]=(1-(f+b))*w,i[6]=(h+v)*w,i[7]=0,i[8]=(x+g)*R,i[9]=(h-v)*R,i[10]=(1-(f+p))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=si.set(i[0],i[1],i[2]).length();const o=si.set(i[4],i[5],i[6]).length(),a=si.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Kt.copy(this);const c=1/r,u=1/o,d=1/a;return Kt.elements[0]*=c,Kt.elements[1]*=c,Kt.elements[2]*=c,Kt.elements[4]*=u,Kt.elements[5]*=u,Kt.elements[6]*=u,Kt.elements[8]*=d,Kt.elements[9]*=d,Kt.elements[10]*=d,t.setFromRotationMatrix(Kt),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o){const a=this.elements,l=2*r/(t-e),c=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f=-(o+r)/(o-r),m=-2*o*r/(o-r);return a[0]=l,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=c,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=f,a[14]=m,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,i,r,o){const a=this.elements,l=1/(t-e),c=1/(n-i),u=1/(o-r),d=(t+e)*l,f=(n+i)*c,m=(o+r)*u;return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-d,a[1]=0,a[5]=2*c,a[9]=0,a[13]=-f,a[2]=0,a[6]=0,a[10]=-2*u,a[14]=-m,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const si=new z,Kt=new lt,fu=new z(0,0,0),pu=new z(1,1,1),Mn=new z,lr=new z,Ht=new z,ao=new lt,oo=new jn;class Ki{constructor(e=0,t=0,n=0,i=Ki.DefaultOrder){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],f=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ao.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ao,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return oo.setFromEuler(this),this.setFromQuaternion(oo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}toVector3(){console.error("THREE.Euler: .toVector3() has been removed. Use Vector3.setFromEuler() instead")}}Ki.DefaultOrder="XYZ";Ki.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];class da{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mu=0;const lo=new z,ai=new jn,fn=new lt,cr=new z,Li=new z,gu=new z,xu=new jn,co=new z(1,0,0),uo=new z(0,1,0),ho=new z(0,0,1),vu={type:"added"},fo={type:"removed"};class vt extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DefaultUp.clone();const e=new z,t=new Ki,n=new jn,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lt},normalMatrix:{value:new Xt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=vt.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=vt.DefaultMatrixWorldAutoUpdate,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ai.setFromAxisAngle(e,t),this.quaternion.multiply(ai),this}rotateOnWorldAxis(e,t){return ai.setFromAxisAngle(e,t),this.quaternion.premultiply(ai),this}rotateX(e){return this.rotateOnAxis(co,e)}rotateY(e){return this.rotateOnAxis(uo,e)}rotateZ(e){return this.rotateOnAxis(ho,e)}translateOnAxis(e,t){return lo.copy(e).applyQuaternion(this.quaternion),this.position.add(lo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(co,e)}translateY(e){return this.translateOnAxis(uo,e)}translateZ(e){return this.translateOnAxis(ho,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cr.copy(e):cr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(Li,cr,this.up):fn.lookAt(cr,Li,this.up),this.quaternion.setFromRotationMatrix(fn),i&&(fn.extractRotation(i.matrixWorld),ai.setFromRotationMatrix(fn),this.quaternion.premultiply(ai.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(vu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fo)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(fo)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(fn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t){let n=[];this[e]===t&&n.push(this);for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectsByProperty(e,t);o.length>0&&(n=n.concat(o))}return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Li,e,gu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Li,xu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++){const r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++){const a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),m=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}vt.DefaultUp=new z(0,1,0);vt.DefaultMatrixAutoUpdate=!0;vt.DefaultMatrixWorldAutoUpdate=!0;const Qt=new z,pn=new z,_s=new z,mn=new z,oi=new z,li=new z,po=new z,bs=new z,Ss=new z,Ms=new z;class xn{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Qt.subVectors(e,t),i.cross(Qt);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Qt.subVectors(i,t),pn.subVectors(n,t),_s.subVectors(e,t);const o=Qt.dot(Qt),a=Qt.dot(pn),l=Qt.dot(_s),c=pn.dot(pn),u=pn.dot(_s),d=o*c-a*a;if(d===0)return r.set(-2,-1,-1);const f=1/d,m=(c*l-a*u)*f,x=(o*u-a*l)*f;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,mn),mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getUV(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,mn),l.set(0,0),l.addScaledVector(r,mn.x),l.addScaledVector(o,mn.y),l.addScaledVector(a,mn.z),l}static isFrontFacing(e,t,n,i){return Qt.subVectors(n,t),pn.subVectors(e,t),Qt.cross(pn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qt.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),Qt.cross(pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return xn.getUV(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;oi.subVectors(i,n),li.subVectors(r,n),bs.subVectors(e,n);const l=oi.dot(bs),c=li.dot(bs);if(l<=0&&c<=0)return t.copy(n);Ss.subVectors(e,i);const u=oi.dot(Ss),d=li.dot(Ss);if(u>=0&&d<=u)return t.copy(i);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(oi,o);Ms.subVectors(e,r);const m=oi.dot(Ms),x=li.dot(Ms);if(x>=0&&m<=x)return t.copy(r);const p=m*c-l*x;if(p<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(li,a);const h=u*x-m*d;if(h<=0&&d-u>=0&&m-x>=0)return po.subVectors(r,i),a=(d-u)/(d-u+(m-x)),t.copy(i).addScaledVector(po,a);const b=1/(h+p+f);return o=p*b,a=f*b,t.copy(n).addScaledVector(oi,o).addScaledVector(li,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let yu=0;class Ln extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=cn(),this.name="",this.type="Material",this.blending=yi,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=_l,this.blendDst=bl,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn("THREE.Material: '"+t+"' parameter is undefined.");continue}const i=this[t];if(i===void 0){console.warn("THREE."+this.type+": '"+t+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Bt extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=la,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pt=new z,ur=new _e;class xt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ys,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix3(e),this.setXY(t,ur.x,ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ys&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class Ll extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Pl extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class yt extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let _u=0;const $t=new lt,ws=new vt,ci=new z,Wt=new Cn,Pi=new Cn,St=new z;class ot extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=cn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wl(e)?Pl:Ll)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,n){return $t.makeTranslation(e,t,n),this.applyMatrix4($t),this}scale(e,t,n){return $t.makeScale(e,t,n),this.applyMatrix4($t),this}lookAt(e){return ws.lookAt(e),ws.updateMatrix(),this.applyMatrix4(ws.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ci).negate(),this.translate(ci.x,ci.y,ci.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new yt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Wt.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Pi.setFromBufferAttribute(a),this.morphTargetsRelative?(St.addVectors(Wt.min,Pi.min),Wt.expandByPoint(St),St.addVectors(Wt.max,Pi.max),Wt.expandByPoint(St)):(Wt.expandByPoint(Pi.min),Wt.expandByPoint(Pi.max))}Wt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)St.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(St));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)St.fromBufferAttribute(a,c),l&&(ci.fromBufferAttribute(e,c),St.add(ci)),i=Math.max(i,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],u=[];for(let P=0;P<a;P++)c[P]=new z,u[P]=new z;const d=new z,f=new z,m=new z,x=new _e,p=new _e,h=new _e,b=new z,v=new z;function g(P,N,V){d.fromArray(i,P*3),f.fromArray(i,N*3),m.fromArray(i,V*3),x.fromArray(o,P*2),p.fromArray(o,N*2),h.fromArray(o,V*2),f.sub(d),m.sub(d),p.sub(x),h.sub(x);const I=1/(p.x*h.y-h.x*p.y);isFinite(I)&&(b.copy(f).multiplyScalar(h.y).addScaledVector(m,-p.y).multiplyScalar(I),v.copy(m).multiplyScalar(p.x).addScaledVector(f,-h.x).multiplyScalar(I),c[P].add(b),c[N].add(b),c[V].add(b),u[P].add(v),u[N].add(v),u[V].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:n.length}]);for(let P=0,N=_.length;P<N;++P){const V=_[P],I=V.start,D=V.count;for(let U=I,B=I+D;U<B;U+=3)g(n[U+0],n[U+1],n[U+2])}const S=new z,w=new z,R=new z,y=new z;function T(P){R.fromArray(r,P*3),y.copy(R);const N=c[P];S.copy(N),S.sub(R.multiplyScalar(R.dot(N))).normalize(),w.crossVectors(y,N);const I=w.dot(u[P])<0?-1:1;l[P*4]=S.x,l[P*4+1]=S.y,l[P*4+2]=S.z,l[P*4+3]=I}for(let P=0,N=_.length;P<N;++P){const V=_[P],I=V.start,D=V.count;for(let U=I,B=I+D;U<B;U+=3)T(n[U+0]),T(n[U+1]),T(n[U+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const i=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,d=new z;if(e)for(let f=0,m=e.count;f<m;f+=3){const x=e.getX(f+0),p=e.getX(f+1),h=e.getX(f+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,p),o.fromBufferAttribute(t,h),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,h),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(h,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let m=0,x=0;for(let p=0,h=l.length;p<h;p++){a.isInterleavedBufferAttribute?m=l[p]*a.data.stride+a.offset:m=l[p]*u;for(let b=0;b<u;b++)f[x++]=c[m++]}return new xt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ot,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],m=e(f,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,e.parameters!==void 0&&(this.parameters=Object.assign({},e.parameters)),this}dispose(){this.dispatchEvent({type:"dispose"})}}const mo=new lt,ui=new Hr,Es=new Jn,Ri=new z,Di=new z,Ii=new z,Ts=new z,dr=new z,hr=new _e,fr=new _e,pr=new _e,As=new z,mr=new z;class qe extends vt{constructor(e=new ot,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],d=r[l];u!==0&&(Ts.fromBufferAttribute(d,e),o?dr.addScaledVector(Ts,u):dr.addScaledVector(Ts.sub(t),u))}t.add(dr)}return this.isSkinnedMesh&&this.boneTransform(e,t),t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(r),e.ray.intersectsSphere(Es)===!1)||(mo.copy(r).invert(),ui.copy(e.ray).applyMatrix4(mo),n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1))return;let o;const a=n.index,l=n.attributes.position,c=n.attributes.uv,u=n.attributes.uv2,d=n.groups,f=n.drawRange;if(a!==null)if(Array.isArray(i))for(let m=0,x=d.length;m<x;m++){const p=d[m],h=i[p.materialIndex],b=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let g=b,_=v;g<_;g+=3){const S=a.getX(g),w=a.getX(g+1),R=a.getX(g+2);o=gr(this,h,e,ui,c,u,S,w,R),o&&(o.faceIndex=Math.floor(g/3),o.face.materialIndex=p.materialIndex,t.push(o))}}else{const m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,h=x;p<h;p+=3){const b=a.getX(p),v=a.getX(p+1),g=a.getX(p+2);o=gr(this,i,e,ui,c,u,b,v,g),o&&(o.faceIndex=Math.floor(p/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(i))for(let m=0,x=d.length;m<x;m++){const p=d[m],h=i[p.materialIndex],b=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let g=b,_=v;g<_;g+=3){const S=g,w=g+1,R=g+2;o=gr(this,h,e,ui,c,u,S,w,R),o&&(o.faceIndex=Math.floor(g/3),o.face.materialIndex=p.materialIndex,t.push(o))}}else{const m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,h=x;p<h;p+=3){const b=p,v=p+1,g=p+2;o=gr(this,i,e,ui,c,u,b,v,g),o&&(o.faceIndex=Math.floor(p/3),t.push(o))}}}}function bu(s,e,t,n,i,r,o,a){let l;if(e.side===Mt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Wn,a),l===null)return null;mr.copy(a),mr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(mr);return c<t.near||c>t.far?null:{distance:c,point:mr.clone(),object:s}}function gr(s,e,t,n,i,r,o,a,l){s.getVertexPosition(o,Ri),s.getVertexPosition(a,Di),s.getVertexPosition(l,Ii);const c=bu(s,e,t,n,Ri,Di,Ii,As);if(c){i&&(hr.fromBufferAttribute(i,o),fr.fromBufferAttribute(i,a),pr.fromBufferAttribute(i,l),c.uv=xn.getUV(As,Ri,Di,Ii,hr,fr,pr,new _e)),r&&(hr.fromBufferAttribute(r,o),fr.fromBufferAttribute(r,a),pr.fromBufferAttribute(r,l),c.uv2=xn.getUV(As,Ri,Di,Ii,hr,fr,pr,new _e));const u={a:o,b:a,c:l,normal:new z,materialIndex:0};xn.getNormal(Ri,Di,Ii,u.normal),c.face=u}return c}class Qi extends ot{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],d=[];let f=0,m=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(d,2));function x(p,h,b,v,g,_,S,w,R,y,T){const P=_/R,N=S/y,V=_/2,I=S/2,D=w/2,U=R+1,B=y+1;let Y=0,j=0;const oe=new z;for(let ie=0;ie<B;ie++){const Z=ie*N-I;for(let X=0;X<U;X++){const se=X*P-V;oe[p]=se*v,oe[h]=Z*g,oe[b]=D,c.push(oe.x,oe.y,oe.z),oe[p]=0,oe[h]=0,oe[b]=w>0?1:-1,u.push(oe.x,oe.y,oe.z),d.push(X/R),d.push(1-ie/y),Y+=1}}for(let ie=0;ie<y;ie++)for(let Z=0;Z<R;Z++){const X=f+Z+U*ie,se=f+Z+U*(ie+1),ce=f+(Z+1)+U*(ie+1),he=f+(Z+1)+U*ie;l.push(X,se,he),l.push(se,ce,he),j+=6}a.addGroup(m,j,T),m+=j,f+=Y}}static fromJSON(e){return new Qi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ei(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ot(s){const e={};for(let t=0;t<s.length;t++){const n=Ei(s[t]);for(const i in n)e[i]=n[i]}return e}function Su(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Rl(s){return s.getRenderTarget()===null&&s.outputEncoding===st?Nt:Xi}const ha={clone:Ei,merge:Ot};var Mu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gt extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mu,this.fragmentShader=wu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ei(e.uniforms),this.uniformsGroups=Su(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Dl extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Pt extends Dl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ui*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(Ui*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ui*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const di=-90,hi=1;class Eu extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n;const i=new Pt(di,hi,e,t);i.layers=this.layers,i.up.set(0,1,0),i.lookAt(1,0,0),this.add(i);const r=new Pt(di,hi,e,t);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(-1,0,0),this.add(r);const o=new Pt(di,hi,e,t);o.layers=this.layers,o.up.set(0,0,-1),o.lookAt(0,1,0),this.add(o);const a=new Pt(di,hi,e,t);a.layers=this.layers,a.up.set(0,0,1),a.lookAt(0,-1,0),this.add(a);const l=new Pt(di,hi,e,t);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);const c=new Pt(di,hi,e,t);c.layers=this.layers,c.up.set(0,1,0),c.lookAt(0,0,-1),this.add(c)}update(e,t){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[i,r,o,a,l,c]=this.children,u=e.getRenderTarget(),d=e.toneMapping,f=e.xr.enabled;e.toneMapping=yn,e.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,i),e.setRenderTarget(n,1),e.render(t,r),e.setRenderTarget(n,2),e.render(t,o),e.setRenderTarget(n,3),e.render(t,a),e.setRenderTarget(n,4),e.render(t,l),n.texture.generateMipmaps=m,e.setRenderTarget(n,5),e.render(t,c),e.setRenderTarget(u),e.toneMapping=d,e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Il extends kt{constructor(e,t,n,i,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Si,super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Tu extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Il(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:jt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Qi(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:Ei(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mt,blending:An});r.uniforms.tEquirect.value=t;const o=new qe(i,r),a=t.minFilter;return t.minFilter===Wi&&(t.minFilter=jt),new Eu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Cs=new z,Au=new z,Cu=new Xt;class On{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Cs.subVectors(n,t).cross(Au.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){const n=e.delta(Cs),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(n).multiplyScalar(r).add(e.start)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Cu.getNormalMatrix(e),i=this.coplanarPoint(Cs).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new Jn,xr=new z;class fa{constructor(e=new On,t=new On,n=new On,i=new On,r=new On,o=new On){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){const t=this.planes,n=e.elements,i=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],u=n[6],d=n[7],f=n[8],m=n[9],x=n[10],p=n[11],h=n[12],b=n[13],v=n[14],g=n[15];return t[0].setComponents(a-i,d-l,p-f,g-h).normalize(),t[1].setComponents(a+i,d+l,p+f,g+h).normalize(),t[2].setComponents(a+r,d+c,p+m,g+b).normalize(),t[3].setComponents(a-r,d-c,p-m,g-b).normalize(),t[4].setComponents(a-o,d-u,p-x,g-v).normalize(),t[5].setComponents(a+o,d+u,p+x,g+v).normalize(),this}intersectsObject(e){const t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSprite(e){return fi.center.set(0,0,0),fi.radius=.7071067811865476,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(xr.x=i.normal.x>0?e.max.x:e.min.x,xr.y=i.normal.y>0?e.max.y:e.min.y,xr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(xr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function zl(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Lu(s,e){const t=e.isWebGL2,n=new WeakMap;function i(c,u){const d=c.array,f=c.usage,m=s.createBuffer();s.bindBuffer(u,m),s.bufferData(u,d,f),c.onUploadCallback();let x;if(d instanceof Float32Array)x=5126;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=5123;else if(d instanceof Int16Array)x=5122;else if(d instanceof Uint32Array)x=5125;else if(d instanceof Int32Array)x=5124;else if(d instanceof Int8Array)x=5120;else if(d instanceof Uint8Array)x=5121;else if(d instanceof Uint8ClampedArray)x=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version}}function r(c,u,d){const f=u.array,m=u.updateRange;s.bindBuffer(d,c),m.count===-1?s.bufferSubData(d,0,f):(t?s.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):s.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);u&&(s.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const d=n.get(c);d===void 0?n.set(c,i(c,u)):d.version<c.version&&(r(d.buffer,c,u),d.version=c.version)}return{get:o,remove:a,update:l}}class Wr extends ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=e/a,f=t/l,m=[],x=[],p=[],h=[];for(let b=0;b<u;b++){const v=b*f-o;for(let g=0;g<c;g++){const _=g*d-r;x.push(_,-v,0),p.push(0,0,1),h.push(g/a),h.push(1-b/l)}}for(let b=0;b<l;b++)for(let v=0;v<a;v++){const g=v+c*b,_=v+c*(b+1),S=v+1+c*(b+1),w=v+1+c*b;m.push(g,_,w),m.push(_,S,w)}this.setIndex(m),this.setAttribute("position",new yt(x,3)),this.setAttribute("normal",new yt(p,3)),this.setAttribute("uv",new yt(h,2))}static fromJSON(e){return new Wr(e.width,e.height,e.widthSegments,e.heightSegments)}}var Pu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,Ru=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Du=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Iu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ou=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fu="vec3 transformed = vec3( position );",Nu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ku=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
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
#endif`,Uu=`#ifdef USE_IRIDESCENCE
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
#endif`,Bu=`#ifdef USE_BUMPMAP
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
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Yu=`#define PI 3.141592653589793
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
}`,Zu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ju=`vec3 transformedNormal = objectNormal;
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
#endif`,Ku=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,td=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nd="gl_FragColor = linearToOutputTexel( gl_FragColor );",id=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rd=`#ifdef USE_ENVMAP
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
#endif`,sd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ld=`#ifdef USE_ENVMAP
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
#endif`,cd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ud=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fd=`#ifdef USE_GRADIENTMAP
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
}`,pd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,md=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vd=`uniform bool receiveShadow;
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
#endif`,yd=`#if defined( USE_ENVMAP )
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
#endif`,_d=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wd=`PhysicalMaterial material;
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
#endif`,Ed=`struct PhysicalMaterial {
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
}`,Td=`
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
#endif`,Ad=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,Ld=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Dd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Id=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Od=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ud=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bd=`#ifdef USE_MORPHNORMALS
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
#endif`,Gd=`#ifdef USE_MORPHTARGETS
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
#endif`,Vd=`#ifdef USE_MORPHTARGETS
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
#endif`,Hd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,Wd=`#ifdef OBJECTSPACE_NORMALMAP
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
#endif`,qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$d=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jd=`#ifdef USE_NORMALMAP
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
#endif`,Yd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,Zd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,Jd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,Kd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,th=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ih=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ah=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ch=`#if defined( USE_SHADOWMAP ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uh=`float getShadowMask() {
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
}`,dh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hh=`#ifdef USE_SKINNING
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
#endif`,fh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ph=`#ifdef USE_SKINNING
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
#endif`,mh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yh=`#ifdef USE_TRANSMISSION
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
#endif`,_h=`#ifdef USE_TRANSMISSION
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
#endif`,bh=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,Sh=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,Mh=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,wh=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,Eh=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,Th=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,Ah=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ch=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lh=`uniform sampler2D t2D;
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
}`,Ph=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ih=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,zh=`#include <common>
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
}`,Oh=`#if DEPTH_PACKING == 3200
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
}`,Fh=`#define DISTANCE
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
}`,Nh=`#define DISTANCE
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
}`,kh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Bh=`uniform float scale;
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
}`,Gh=`uniform vec3 diffuse;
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
}`,Vh=`#include <common>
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
}`,Hh=`uniform vec3 diffuse;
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
}`,Wh=`#define LAMBERT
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
}`,qh=`#define LAMBERT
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
}`,Xh=`#define MATCAP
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
}`,$h=`#define MATCAP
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
}`,jh=`#define NORMAL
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
}`,Yh=`#define NORMAL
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
}`,Zh=`#define PHONG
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
}`,Jh=`#define PHONG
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
}`,Kh=`#define STANDARD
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
}`,Qh=`#define STANDARD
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
}`,ef=`#define TOON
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
}`,tf=`#define TOON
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
}`,nf=`uniform float size;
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
}`,rf=`uniform vec3 diffuse;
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
}`,sf=`#include <common>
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
}`,af=`uniform vec3 color;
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
}`,of=`uniform float rotation;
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
}`,lf=`uniform vec3 diffuse;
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
}`,Ye={alphamap_fragment:Pu,alphamap_pars_fragment:Ru,alphatest_fragment:Du,alphatest_pars_fragment:Iu,aomap_fragment:zu,aomap_pars_fragment:Ou,begin_vertex:Fu,beginnormal_vertex:Nu,bsdfs:ku,iridescence_fragment:Uu,bumpmap_pars_fragment:Bu,clipping_planes_fragment:Gu,clipping_planes_pars_fragment:Vu,clipping_planes_pars_vertex:Hu,clipping_planes_vertex:Wu,color_fragment:qu,color_pars_fragment:Xu,color_pars_vertex:$u,color_vertex:ju,common:Yu,cube_uv_reflection_fragment:Zu,defaultnormal_vertex:Ju,displacementmap_pars_vertex:Ku,displacementmap_vertex:Qu,emissivemap_fragment:ed,emissivemap_pars_fragment:td,encodings_fragment:nd,encodings_pars_fragment:id,envmap_fragment:rd,envmap_common_pars_fragment:sd,envmap_pars_fragment:ad,envmap_pars_vertex:od,envmap_physical_pars_fragment:yd,envmap_vertex:ld,fog_vertex:cd,fog_pars_vertex:ud,fog_fragment:dd,fog_pars_fragment:hd,gradientmap_pars_fragment:fd,lightmap_fragment:pd,lightmap_pars_fragment:md,lights_lambert_fragment:gd,lights_lambert_pars_fragment:xd,lights_pars_begin:vd,lights_toon_fragment:_d,lights_toon_pars_fragment:bd,lights_phong_fragment:Sd,lights_phong_pars_fragment:Md,lights_physical_fragment:wd,lights_physical_pars_fragment:Ed,lights_fragment_begin:Td,lights_fragment_maps:Ad,lights_fragment_end:Cd,logdepthbuf_fragment:Ld,logdepthbuf_pars_fragment:Pd,logdepthbuf_pars_vertex:Rd,logdepthbuf_vertex:Dd,map_fragment:Id,map_pars_fragment:zd,map_particle_fragment:Od,map_particle_pars_fragment:Fd,metalnessmap_fragment:Nd,metalnessmap_pars_fragment:kd,morphcolor_vertex:Ud,morphnormal_vertex:Bd,morphtarget_pars_vertex:Gd,morphtarget_vertex:Vd,normal_fragment_begin:Hd,normal_fragment_maps:Wd,normal_pars_fragment:qd,normal_pars_vertex:Xd,normal_vertex:$d,normalmap_pars_fragment:jd,clearcoat_normal_fragment_begin:Yd,clearcoat_normal_fragment_maps:Zd,clearcoat_pars_fragment:Jd,iridescence_pars_fragment:Kd,output_fragment:Qd,packing:eh,premultiplied_alpha_fragment:th,project_vertex:nh,dithering_fragment:ih,dithering_pars_fragment:rh,roughnessmap_fragment:sh,roughnessmap_pars_fragment:ah,shadowmap_pars_fragment:oh,shadowmap_pars_vertex:lh,shadowmap_vertex:ch,shadowmask_pars_fragment:uh,skinbase_vertex:dh,skinning_pars_vertex:hh,skinning_vertex:fh,skinnormal_vertex:ph,specularmap_fragment:mh,specularmap_pars_fragment:gh,tonemapping_fragment:xh,tonemapping_pars_fragment:vh,transmission_fragment:yh,transmission_pars_fragment:_h,uv_pars_fragment:bh,uv_pars_vertex:Sh,uv_vertex:Mh,uv2_pars_fragment:wh,uv2_pars_vertex:Eh,uv2_vertex:Th,worldpos_vertex:Ah,background_vert:Ch,background_frag:Lh,backgroundCube_vert:Ph,backgroundCube_frag:Rh,cube_vert:Dh,cube_frag:Ih,depth_vert:zh,depth_frag:Oh,distanceRGBA_vert:Fh,distanceRGBA_frag:Nh,equirect_vert:kh,equirect_frag:Uh,linedashed_vert:Bh,linedashed_frag:Gh,meshbasic_vert:Vh,meshbasic_frag:Hh,meshlambert_vert:Wh,meshlambert_frag:qh,meshmatcap_vert:Xh,meshmatcap_frag:$h,meshnormal_vert:jh,meshnormal_frag:Yh,meshphong_vert:Zh,meshphong_frag:Jh,meshphysical_vert:Kh,meshphysical_frag:Qh,meshtoon_vert:ef,meshtoon_frag:tf,points_vert:nf,points_frag:rf,shadow_vert:sf,shadow_frag:af,sprite_vert:of,sprite_frag:lf},we={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new Xt},uv2Transform:{value:new Xt},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Xt}}},Ut={basic:{uniforms:Ot([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Ot([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Ot([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Ot([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Ot([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Ot([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Ot([we.points,we.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Ot([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Ot([we.common,we.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Ot([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Ot([we.sprite,we.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Ot([we.common,we.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Ot([we.lights,we.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Ut.physical={uniforms:Ot([Ut.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new _e(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const vr={r:0,b:0,g:0};function cf(s,e,t,n,i,r,o){const a=new $e(0);let l=r===!0?0:1,c,u,d=null,f=0,m=null;function x(h,b){let v=!1,g=b.isScene===!0?b.background:null;g&&g.isTexture&&(g=(b.backgroundBlurriness>0?t:e).get(g));const _=s.xr,S=_.getSession&&_.getSession();S&&S.environmentBlendMode==="additive"&&(g=null),g===null?p(a,l):g&&g.isColor&&(p(g,1),v=!0),(s.autoClear||v)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Vr)?(u===void 0&&(u=new qe(new Qi(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:Ei(Ut.backgroundCube.uniforms),vertexShader:Ut.backgroundCube.vertexShader,fragmentShader:Ut.backgroundCube.fragmentShader,side:Mt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,R,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=g,u.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.toneMapped=g.encoding!==st,(d!==g||f!==g.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,d=g,f=g.version,m=s.toneMapping),u.layers.enableAll(),h.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new qe(new Wr(2,2),new Gt({name:"BackgroundMaterial",uniforms:Ei(Ut.background.uniforms),vertexShader:Ut.background.vertexShader,fragmentShader:Ut.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=g.encoding!==st,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||f!==g.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,d=g,f=g.version,m=s.toneMapping),c.layers.enableAll(),h.unshift(c,c.geometry,c.material,0,0,null))}function p(h,b){h.getRGB(vr,Rl(s)),n.buffers.color.setClear(vr.r,vr.g,vr.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(h,b=1){a.set(h),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(h){l=h,p(a,l)},render:x}}function uf(s,e,t,n){const i=s.getParameter(34921),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=h(null);let c=l,u=!1;function d(D,U,B,Y,j){let oe=!1;if(o){const ie=p(Y,B,U);c!==ie&&(c=ie,m(c.object)),oe=b(D,Y,B,j),oe&&v(D,Y,B,j)}else{const ie=U.wireframe===!0;(c.geometry!==Y.id||c.program!==B.id||c.wireframe!==ie)&&(c.geometry=Y.id,c.program=B.id,c.wireframe=ie,oe=!0)}j!==null&&t.update(j,34963),(oe||u)&&(u=!1,y(D,U,B,Y),j!==null&&s.bindBuffer(34963,t.get(j).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function m(D){return n.isWebGL2?s.bindVertexArray(D):r.bindVertexArrayOES(D)}function x(D){return n.isWebGL2?s.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function p(D,U,B){const Y=B.wireframe===!0;let j=a[D.id];j===void 0&&(j={},a[D.id]=j);let oe=j[U.id];oe===void 0&&(oe={},j[U.id]=oe);let ie=oe[Y];return ie===void 0&&(ie=h(f()),oe[Y]=ie),ie}function h(D){const U=[],B=[],Y=[];for(let j=0;j<i;j++)U[j]=0,B[j]=0,Y[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:Y,object:D,attributes:{},index:null}}function b(D,U,B,Y){const j=c.attributes,oe=U.attributes;let ie=0;const Z=B.getAttributes();for(const X in Z)if(Z[X].location>=0){const ce=j[X];let he=oe[X];if(he===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(he=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(he=D.instanceColor)),ce===void 0||ce.attribute!==he||he&&ce.data!==he.data)return!0;ie++}return c.attributesNum!==ie||c.index!==Y}function v(D,U,B,Y){const j={},oe=U.attributes;let ie=0;const Z=B.getAttributes();for(const X in Z)if(Z[X].location>=0){let ce=oe[X];ce===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(ce=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(ce=D.instanceColor));const he={};he.attribute=ce,ce&&ce.data&&(he.data=ce.data),j[X]=he,ie++}c.attributes=j,c.attributesNum=ie,c.index=Y}function g(){const D=c.newAttributes;for(let U=0,B=D.length;U<B;U++)D[U]=0}function _(D){S(D,0)}function S(D,U){const B=c.newAttributes,Y=c.enabledAttributes,j=c.attributeDivisors;B[D]=1,Y[D]===0&&(s.enableVertexAttribArray(D),Y[D]=1),j[D]!==U&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,U),j[D]=U)}function w(){const D=c.newAttributes,U=c.enabledAttributes;for(let B=0,Y=U.length;B<Y;B++)U[B]!==D[B]&&(s.disableVertexAttribArray(B),U[B]=0)}function R(D,U,B,Y,j,oe){n.isWebGL2===!0&&(B===5124||B===5125)?s.vertexAttribIPointer(D,U,B,j,oe):s.vertexAttribPointer(D,U,B,Y,j,oe)}function y(D,U,B,Y){if(n.isWebGL2===!1&&(D.isInstancedMesh||Y.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;g();const j=Y.attributes,oe=B.getAttributes(),ie=U.defaultAttributeValues;for(const Z in oe){const X=oe[Z];if(X.location>=0){let se=j[Z];if(se===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(se=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(se=D.instanceColor)),se!==void 0){const ce=se.normalized,he=se.itemSize,H=t.get(se);if(H===void 0)continue;const be=H.buffer,fe=H.type,Te=H.bytesPerElement;if(se.isInterleavedBufferAttribute){const pe=se.data,Re=pe.stride,Q=se.offset;if(pe.isInstancedInterleavedBuffer){for(let K=0;K<X.locationSize;K++)S(X.location+K,pe.meshPerAttribute);D.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let K=0;K<X.locationSize;K++)_(X.location+K);s.bindBuffer(34962,be);for(let K=0;K<X.locationSize;K++)R(X.location+K,he/X.locationSize,fe,ce,Re*Te,(Q+he/X.locationSize*K)*Te)}else{if(se.isInstancedBufferAttribute){for(let pe=0;pe<X.locationSize;pe++)S(X.location+pe,se.meshPerAttribute);D.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let pe=0;pe<X.locationSize;pe++)_(X.location+pe);s.bindBuffer(34962,be);for(let pe=0;pe<X.locationSize;pe++)R(X.location+pe,he/X.locationSize,fe,ce,he*Te,he/X.locationSize*pe*Te)}}else if(ie!==void 0){const ce=ie[Z];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(X.location,ce);break;case 3:s.vertexAttrib3fv(X.location,ce);break;case 4:s.vertexAttrib4fv(X.location,ce);break;default:s.vertexAttrib1fv(X.location,ce)}}}}w()}function T(){V();for(const D in a){const U=a[D];for(const B in U){const Y=U[B];for(const j in Y)x(Y[j].object),delete Y[j];delete U[B]}delete a[D]}}function P(D){if(a[D.id]===void 0)return;const U=a[D.id];for(const B in U){const Y=U[B];for(const j in Y)x(Y[j].object),delete Y[j];delete U[B]}delete a[D.id]}function N(D){for(const U in a){const B=a[U];if(B[D.id]===void 0)continue;const Y=B[D.id];for(const j in Y)x(Y[j].object),delete Y[j];delete B[D.id]}}function V(){I(),u=!0,c!==l&&(c=l,m(c.object))}function I(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:V,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:P,releaseStatesOfProgram:N,initAttributes:g,enableAttribute:_,disableUnusedAttributes:w}}function df(s,e,t,n){const i=n.isWebGL2;let r;function o(c){r=c}function a(c,u){s.drawArrays(r,c,u),t.update(u,r,1)}function l(c,u,d){if(d===0)return;let f,m;if(i)f=s,m="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[m](r,c,u,d),t.update(u,r,d)}this.setMode=o,this.render=a,this.renderInstances=l}function hf(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){if(R==="highp"){if(s.getShaderPrecisionFormat(35633,36338).precision>0&&s.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(35633,36337).precision>0&&s.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext<"u"&&s instanceof WebGL2ComputeRenderingContext;let a=t.precision!==void 0?t.precision:"highp";const l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,d=s.getParameter(34930),f=s.getParameter(35660),m=s.getParameter(3379),x=s.getParameter(34076),p=s.getParameter(34921),h=s.getParameter(36347),b=s.getParameter(36348),v=s.getParameter(36349),g=f>0,_=o||e.has("OES_texture_float"),S=g&&_,w=o?s.getParameter(36183):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:h,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:g,floatFragmentTextures:_,floatVertexTextures:S,maxSamples:w}}function ff(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new On,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f,m){const x=d.length!==0||f||n!==0||i;return i=f,t=u(d,m,0),n=d.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1,c()},this.setState=function(d,f,m){const x=d.clippingPlanes,p=d.clipIntersection,h=d.clipShadows,b=s.get(d);if(!i||x===null||x.length===0||r&&!h)r?u(null):c();else{const v=r?0:n,g=v*4;let _=b.clippingState||null;l.value=_,_=u(x,f,g,m);for(let S=0;S!==g;++S)_[S]=t[S];b.clippingState=_,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,m,x){const p=d!==null?d.length:0;let h=null;if(p!==0){if(h=l.value,x!==!0||h===null){const b=m+p*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(h===null||h.length<b)&&(h=new Float32Array(b));for(let g=0,_=m;g!==p;++g,_+=4)o.copy(d[g]).applyMatrix4(v,a),o.normal.toArray(h,_),h[_+3]=o.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,h}}function pf(s){let e=new WeakMap;function t(o,a){return a===kr?o.mapping=Si:a===Xs&&(o.mapping=Mi),o}function n(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const a=o.mapping;if(a===kr||a===Xs)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Tu(l.height/2);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Ol extends Dl{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const gi=4,go=[.125,.215,.35,.446,.526,.582],Nn=20,Ls=new Ol,xo=new $e;let Ps=null;const Fn=(1+Math.sqrt(5))/2,pi=1/Fn,vo=[new z(1,1,1),new z(-1,1,1),new z(1,1,-1),new z(-1,1,-1),new z(0,Fn,pi),new z(0,Fn,-pi),new z(pi,0,Fn),new z(-pi,0,Fn),new z(Fn,pi,0),new z(-Fn,pi,0)];class yo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ps=this._renderer.getRenderTarget(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=So(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ps),e.scissorTest=!1,yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Si||e.mapping===Mi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ps=this._renderer.getRenderTarget();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:qi,format:tn,encoding:Xn,depthBuffer:!1},i=_o(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_o(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mf(r)),this._blurMaterial=gf(r,e,t)}return i}_compileMaterial(e){const t=new qe(this._lodPlanes[0],e);this._renderer.compile(t,Ls)}_sceneToCubeUV(e,t,n,i){const a=new Pt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(xo),u.toneMapping=yn,u.autoClear=!1;const m=new Bt({name:"PMREM.Background",side:Mt,depthWrite:!1,depthTest:!1}),x=new qe(new Qi,m);let p=!1;const h=e.background;h?h.isColor&&(m.color.copy(h),e.background=null,p=!0):(m.color.copy(xo),p=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(a.up.set(0,l[b],0),a.lookAt(c[b],0,0)):v===1?(a.up.set(0,0,l[b]),a.lookAt(0,c[b],0)):(a.up.set(0,l[b],0),a.lookAt(0,0,c[b]));const g=this._cubeSize;yr(i,v*g,b>2?g:0,g,g),u.setRenderTarget(i),p&&u.render(x,a),u.render(e,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=h}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Si||e.mapping===Mi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=So()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bo());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new qe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;yr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ls)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=vo[(i-1)%vo.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new qe(this._lodPlanes[i],c),f=c.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Nn-1),p=r/x,h=isFinite(r)?1+Math.floor(u*p):Nn;h>Nn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Nn}`);const b=[];let v=0;for(let R=0;R<Nn;++R){const y=R/p,T=Math.exp(-y*y/2);b.push(T),R===0?v+=T:R<h&&(v+=2*T)}for(let R=0;R<b.length;R++)b[R]=b[R]/v;f.envMap.value=e.texture,f.samples.value=h,f.weights.value=b,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:g}=this;f.dTheta.value=x,f.mipInt.value=g-n;const _=this._sizeLods[i],S=3*_*(i>g-gi?i-g+gi:0),w=4*(this._cubeSize-_);yr(t,S,w,3*_,2*_),l.setRenderTarget(t),l.render(d,Ls)}}function mf(s){const e=[],t=[],n=[];let i=s;const r=s-gi+1+go.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-gi?l=go[o-s+gi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,x=6,p=3,h=2,b=1,v=new Float32Array(p*x*m),g=new Float32Array(h*x*m),_=new Float32Array(b*x*m);for(let w=0;w<m;w++){const R=w%3*2/3-1,y=w>2?0:-1,T=[R,y,0,R+2/3,y,0,R+2/3,y+1,0,R,y,0,R+2/3,y+1,0,R,y+1,0];v.set(T,p*x*w),g.set(f,h*x*w);const P=[w,w,w,w,w,w];_.set(P,b*x*w)}const S=new ot;S.setAttribute("position",new xt(v,p)),S.setAttribute("uv",new xt(g,h)),S.setAttribute("faceIndex",new xt(_,b)),e.push(S),i>gi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _o(s,e,t){const n=new $n(s,e,t);return n.texture.mapping=Vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function gf(s,e,t){const n=new Float32Array(Nn),i=new z(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:Nn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:pa(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function bo(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pa(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function So(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function pa(){return`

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
	`}function xf(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===kr||l===Xs,u=l===Si||l===Mi;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new yo(s)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{const d=a.image;if(c&&d&&d.height>0||u&&d&&i(d)){t===null&&(t=new yo(s));const f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function vf(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function yf(s,e,t,n){const i={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete i[f.id];const m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const x in f)e.update(f[x],34962);const m=d.morphAttributes;for(const x in m){const p=m[x];for(let h=0,b=p.length;h<b;h++)e.update(p[h],34962)}}function c(d){const f=[],m=d.index,x=d.attributes.position;let p=0;if(m!==null){const v=m.array;p=m.version;for(let g=0,_=v.length;g<_;g+=3){const S=v[g+0],w=v[g+1],R=v[g+2];f.push(S,w,w,R,R,S)}}else{const v=x.array;p=x.version;for(let g=0,_=v.length/3-1;g<_;g+=3){const S=g+0,w=g+1,R=g+2;f.push(S,w,w,R,R,S)}}const h=new(wl(f)?Pl:Ll)(f,1);h.version=p;const b=r.get(d);b&&e.remove(b),r.set(d,h)}function u(d){const f=r.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function _f(s,e,t,n){const i=n.isWebGL2;let r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function u(f,m){s.drawElements(r,m,a,f*l),t.update(m,r,1)}function d(f,m,x){if(x===0)return;let p,h;if(i)p=s,h="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),h="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[h](r,m,a,f*l,x),t.update(m,r,x)}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=d}function bf(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case 4:t.triangles+=a*(r/3);break;case 1:t.lines+=a*(r/2);break;case 3:t.lines+=a*(r-1);break;case 2:t.lines+=a*r;break;case 0:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Sf(s,e){return s[0]-e[0]}function Mf(s,e){return Math.abs(e[1])-Math.abs(s[1])}function wf(s,e,t){const n={},i=new Float32Array(8),r=new WeakMap,o=new tt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,d,f){const m=c.morphTargetInfluences;if(e.isWebGL2===!0){const x=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,p=x!==void 0?x.length:0;let h=r.get(u);if(h===void 0||h.count!==p){let U=function(){I.dispose(),r.delete(u),u.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();const g=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,w=u.morphAttributes.position||[],R=u.morphAttributes.normal||[],y=u.morphAttributes.color||[];let T=0;g===!0&&(T=1),_===!0&&(T=2),S===!0&&(T=3);let P=u.attributes.position.count*T,N=1;P>e.maxTextureSize&&(N=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const V=new Float32Array(P*N*4*p),I=new Cl(V,P,N,p);I.type=Bn,I.needsUpdate=!0;const D=T*4;for(let B=0;B<p;B++){const Y=w[B],j=R[B],oe=y[B],ie=P*N*4*B;for(let Z=0;Z<Y.count;Z++){const X=Z*D;g===!0&&(o.fromBufferAttribute(Y,Z),V[ie+X+0]=o.x,V[ie+X+1]=o.y,V[ie+X+2]=o.z,V[ie+X+3]=0),_===!0&&(o.fromBufferAttribute(j,Z),V[ie+X+4]=o.x,V[ie+X+5]=o.y,V[ie+X+6]=o.z,V[ie+X+7]=0),S===!0&&(o.fromBufferAttribute(oe,Z),V[ie+X+8]=o.x,V[ie+X+9]=o.y,V[ie+X+10]=o.z,V[ie+X+11]=oe.itemSize===4?o.w:1)}}h={count:p,texture:I,size:new _e(P,N)},r.set(u,h),u.addEventListener("dispose",U)}let b=0;for(let g=0;g<m.length;g++)b+=m[g];const v=u.morphTargetsRelative?1:1-b;f.getUniforms().setValue(s,"morphTargetBaseInfluence",v),f.getUniforms().setValue(s,"morphTargetInfluences",m),f.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}else{const x=m===void 0?0:m.length;let p=n[u.id];if(p===void 0||p.length!==x){p=[];for(let _=0;_<x;_++)p[_]=[_,0];n[u.id]=p}for(let _=0;_<x;_++){const S=p[_];S[0]=_,S[1]=m[_]}p.sort(Mf);for(let _=0;_<8;_++)_<x&&p[_][1]?(a[_][0]=p[_][0],a[_][1]=p[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Sf);const h=u.morphAttributes.position,b=u.morphAttributes.normal;let v=0;for(let _=0;_<8;_++){const S=a[_],w=S[0],R=S[1];w!==Number.MAX_SAFE_INTEGER&&R?(h&&u.getAttribute("morphTarget"+_)!==h[w]&&u.setAttribute("morphTarget"+_,h[w]),b&&u.getAttribute("morphNormal"+_)!==b[w]&&u.setAttribute("morphNormal"+_,b[w]),i[_]=R,v+=R):(h&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),b&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),i[_]=0)}const g=u.morphTargetsRelative?1:1-v;f.getUniforms().setValue(s,"morphTargetBaseInfluence",g),f.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function Ef(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,d=e.get(l,u);return i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),t.update(l.instanceMatrix,34962),l.instanceColor!==null&&t.update(l.instanceColor,34962)),d}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const Fl=new kt,Nl=new Cl,kl=new du,Ul=new Il,Mo=[],wo=[],Eo=new Float32Array(16),To=new Float32Array(9),Ao=new Float32Array(4);function Ti(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Mo[i];if(r===void 0&&(r=new Float32Array(i),Mo[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function _t(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function bt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function qr(s,e){let t=wo[e];t===void 0&&(t=new Int32Array(e),wo[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Tf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Af(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;s.uniform2fv(this.addr,e),bt(t,e)}}function Cf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;s.uniform3fv(this.addr,e),bt(t,e)}}function Lf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;s.uniform4fv(this.addr,e),bt(t,e)}}function Pf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(_t(t,n))return;Ao.set(n),s.uniformMatrix2fv(this.addr,!1,Ao),bt(t,n)}}function Rf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(_t(t,n))return;To.set(n),s.uniformMatrix3fv(this.addr,!1,To),bt(t,n)}}function Df(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(_t(t,n))return;Eo.set(n),s.uniformMatrix4fv(this.addr,!1,Eo),bt(t,n)}}function If(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function zf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;s.uniform2iv(this.addr,e),bt(t,e)}}function Of(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;s.uniform3iv(this.addr,e),bt(t,e)}}function Ff(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;s.uniform4iv(this.addr,e),bt(t,e)}}function Nf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function kf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;s.uniform2uiv(this.addr,e),bt(t,e)}}function Uf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;s.uniform3uiv(this.addr,e),bt(t,e)}}function Bf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;s.uniform4uiv(this.addr,e),bt(t,e)}}function Gf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2D(e||Fl,i)}function Vf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||kl,i)}function Hf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ul,i)}function Wf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Nl,i)}function qf(s){switch(s){case 5126:return Tf;case 35664:return Af;case 35665:return Cf;case 35666:return Lf;case 35674:return Pf;case 35675:return Rf;case 35676:return Df;case 5124:case 35670:return If;case 35667:case 35671:return zf;case 35668:case 35672:return Of;case 35669:case 35673:return Ff;case 5125:return Nf;case 36294:return kf;case 36295:return Uf;case 36296:return Bf;case 35678:case 36198:case 36298:case 36306:case 35682:return Gf;case 35679:case 36299:case 36307:return Vf;case 35680:case 36300:case 36308:case 36293:return Hf;case 36289:case 36303:case 36311:case 36292:return Wf}}function Xf(s,e){s.uniform1fv(this.addr,e)}function $f(s,e){const t=Ti(e,this.size,2);s.uniform2fv(this.addr,t)}function jf(s,e){const t=Ti(e,this.size,3);s.uniform3fv(this.addr,t)}function Yf(s,e){const t=Ti(e,this.size,4);s.uniform4fv(this.addr,t)}function Zf(s,e){const t=Ti(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Jf(s,e){const t=Ti(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Kf(s,e){const t=Ti(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Qf(s,e){s.uniform1iv(this.addr,e)}function ep(s,e){s.uniform2iv(this.addr,e)}function tp(s,e){s.uniform3iv(this.addr,e)}function np(s,e){s.uniform4iv(this.addr,e)}function ip(s,e){s.uniform1uiv(this.addr,e)}function rp(s,e){s.uniform2uiv(this.addr,e)}function sp(s,e){s.uniform3uiv(this.addr,e)}function ap(s,e){s.uniform4uiv(this.addr,e)}function op(s,e,t){const n=this.cache,i=e.length,r=qr(t,i);_t(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Fl,r[o])}function lp(s,e,t){const n=this.cache,i=e.length,r=qr(t,i);_t(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||kl,r[o])}function cp(s,e,t){const n=this.cache,i=e.length,r=qr(t,i);_t(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Ul,r[o])}function up(s,e,t){const n=this.cache,i=e.length,r=qr(t,i);_t(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Nl,r[o])}function dp(s){switch(s){case 5126:return Xf;case 35664:return $f;case 35665:return jf;case 35666:return Yf;case 35674:return Zf;case 35675:return Jf;case 35676:return Kf;case 5124:case 35670:return Qf;case 35667:case 35671:return ep;case 35668:case 35672:return tp;case 35669:case 35673:return np;case 5125:return ip;case 36294:return rp;case 36295:return sp;case 36296:return ap;case 35678:case 36198:case 36298:case 36306:case 35682:return op;case 35679:case 36299:case 36307:return lp;case 35680:case 36300:case 36308:case 36293:return cp;case 36289:case 36303:case 36311:case 36292:return up}}class hp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.setValue=qf(t.type)}}class fp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.size=t.size,this.setValue=dp(t.type)}}class pp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Rs=/(\w+)(\])?(\[|\.)?/g;function Co(s,e){s.seq.push(e),s.map[e.id]=e}function mp(s,e,t){const n=s.name,i=n.length;for(Rs.lastIndex=0;;){const r=Rs.exec(n),o=Rs.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Co(t,c===void 0?new hp(a,s,e):new fp(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new pp(a),Co(t,d)),t=d}}}class Or{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,35718);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);mp(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Lo(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}let gp=0;function xp(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function vp(s){switch(s){case Xn:return["Linear","( value )"];case st:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",s),["Linear","( value )"]}}function Po(s,e,t){const n=s.getShaderParameter(e,35713),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+xp(s.getShaderSource(e),o)}else return i}function yp(s,e){const t=vp(e);return"vec4 "+s+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function _p(s,e){let t;switch(e){case Ec:t="Linear";break;case Tc:t="Reinhard";break;case Ac:t="OptimizedCineon";break;case Cc:t="ACESFilmic";break;case Lc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function bp(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.tangentSpaceNormalMap||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ki).join(`
`)}function Sp(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mp(s,e){const t={},n=s.getProgramParameter(e,35721);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===35674&&(a=2),r.type===35675&&(a=3),r.type===35676&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ki(s){return s!==""}function Ro(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Do(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ks(s){return s.replace(wp,Ep)}function Ep(s,e){const t=Ye[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return Ks(t)}const Tp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Io(s){return s.replace(Tp,Ap)}function Ap(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zo(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Cp(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===yl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ic?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Oi&&(e="SHADOWMAP_TYPE_VSM"),e}function Lp(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Si:case Mi:e="ENVMAP_TYPE_CUBE";break;case Vr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Pp(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Mi:e="ENVMAP_MODE_REFRACTION";break}return e}function Rp(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case la:e="ENVMAP_BLENDING_MULTIPLY";break;case Mc:e="ENVMAP_BLENDING_MIX";break;case wc:e="ENVMAP_BLENDING_ADD";break}return e}function Dp(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Ip(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Cp(t),c=Lp(t),u=Pp(t),d=Rp(t),f=Dp(t),m=t.isWebGL2?"":bp(t),x=Sp(r),p=i.createProgram();let h,b,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=[x].filter(ki).join(`
`),h.length>0&&(h+=`
`),b=[m,x].filter(ki).join(`
`),b.length>0&&(b+=`
`)):(h=[zo(t),"#define SHADER_NAME "+t.shaderName,x,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ki).join(`
`),b=[m,zo(t),"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yn?"#define TONE_MAPPING":"",t.toneMapping!==yn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==yn?_p("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.encodings_pars_fragment,yp("linearToOutputTexel",t.outputEncoding),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ki).join(`
`)),o=Ks(o),o=Ro(o,t),o=Do(o,t),a=Ks(a),a=Ro(a,t),a=Do(a,t),o=Io(o),a=Io(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,b=["#define varying in",t.glslVersion===io?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===io?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);const g=v+h+o,_=v+b+a,S=Lo(i,35633,g),w=Lo(i,35632,_);if(i.attachShader(p,S),i.attachShader(p,w),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p),s.debug.checkShaderErrors){const T=i.getProgramInfoLog(p).trim(),P=i.getShaderInfoLog(S).trim(),N=i.getShaderInfoLog(w).trim();let V=!0,I=!0;if(i.getProgramParameter(p,35714)===!1){V=!1;const D=Po(i,S,"vertex"),U=Po(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,35715)+`

Program Info Log: `+T+`
`+D+`
`+U)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(P===""||N==="")&&(I=!1);I&&(this.diagnostics={runnable:V,programLog:T,vertexShader:{log:P,prefix:h},fragmentShader:{log:N,prefix:b}})}i.deleteShader(S),i.deleteShader(w);let R;this.getUniforms=function(){return R===void 0&&(R=new Or(i,p)),R};let y;return this.getAttributes=function(){return y===void 0&&(y=Mp(i,p)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.name=t.shaderName,this.id=gp++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=w,this}let zp=0;class Op{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Fp(e),t.set(e,n)),n}}class Fp{constructor(e){this.id=zp++,this.code=e,this.usedTimes=0}}function Np(s,e,t,n,i,r,o){const a=new da,l=new Op,c=[],u=i.isWebGL2,d=i.logarithmicDepthBuffer,f=i.vertexTextures;let m=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y,T,P,N,V){const I=N.fog,D=V.geometry,U=y.isMeshStandardMaterial?N.environment:null,B=(y.isMeshStandardMaterial?t:e).get(y.envMap||U),Y=B&&B.mapping===Vr?B.image.height:null,j=x[y.type];y.precision!==null&&(m=i.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const oe=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ie=oe!==void 0?oe.length:0;let Z=0;D.morphAttributes.position!==void 0&&(Z=1),D.morphAttributes.normal!==void 0&&(Z=2),D.morphAttributes.color!==void 0&&(Z=3);let X,se,ce,he;if(j){const Re=Ut[j];X=Re.vertexShader,se=Re.fragmentShader}else X=y.vertexShader,se=y.fragmentShader,l.update(y),ce=l.getVertexShaderID(y),he=l.getFragmentShaderID(y);const H=s.getRenderTarget(),be=y.alphaTest>0,fe=y.clearcoat>0,Te=y.iridescence>0;return{isWebGL2:u,shaderID:j,shaderName:y.type,vertexShader:X,fragmentShader:se,defines:y.defines,customVertexShaderID:ce,customFragmentShaderID:he,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,instancing:V.isInstancedMesh===!0,instancingColor:V.isInstancedMesh===!0&&V.instanceColor!==null,supportsVertexTextures:f,outputEncoding:H===null?s.outputEncoding:H.isXRRenderTarget===!0?H.texture.encoding:Xn,map:!!y.map,matcap:!!y.matcap,envMap:!!B,envMapMode:B&&B.mapping,envMapCubeUVHeight:Y,lightMap:!!y.lightMap,aoMap:!!y.aoMap,emissiveMap:!!y.emissiveMap,bumpMap:!!y.bumpMap,normalMap:!!y.normalMap,objectSpaceNormalMap:y.normalMapType===jc,tangentSpaceNormalMap:y.normalMapType===ca,decodeVideoTexture:!!y.map&&y.map.isVideoTexture===!0&&y.map.encoding===st,clearcoat:fe,clearcoatMap:fe&&!!y.clearcoatMap,clearcoatRoughnessMap:fe&&!!y.clearcoatRoughnessMap,clearcoatNormalMap:fe&&!!y.clearcoatNormalMap,iridescence:Te,iridescenceMap:Te&&!!y.iridescenceMap,iridescenceThicknessMap:Te&&!!y.iridescenceThicknessMap,displacementMap:!!y.displacementMap,roughnessMap:!!y.roughnessMap,metalnessMap:!!y.metalnessMap,specularMap:!!y.specularMap,specularIntensityMap:!!y.specularIntensityMap,specularColorMap:!!y.specularColorMap,opaque:y.transparent===!1&&y.blending===yi,alphaMap:!!y.alphaMap,alphaTest:be,gradientMap:!!y.gradientMap,sheen:y.sheen>0,sheenColorMap:!!y.sheenColorMap,sheenRoughnessMap:!!y.sheenRoughnessMap,transmission:y.transmission>0,transmissionMap:!!y.transmissionMap,thicknessMap:!!y.thicknessMap,combine:y.combine,vertexTangents:!!y.normalMap&&!!D.attributes.tangent,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUvs:!!y.map||!!y.bumpMap||!!y.normalMap||!!y.specularMap||!!y.alphaMap||!!y.emissiveMap||!!y.roughnessMap||!!y.metalnessMap||!!y.clearcoatMap||!!y.clearcoatRoughnessMap||!!y.clearcoatNormalMap||!!y.iridescenceMap||!!y.iridescenceThicknessMap||!!y.displacementMap||!!y.transmissionMap||!!y.thicknessMap||!!y.specularIntensityMap||!!y.specularColorMap||!!y.sheenColorMap||!!y.sheenRoughnessMap,uvsVertexOnly:!(y.map||y.bumpMap||y.normalMap||y.specularMap||y.alphaMap||y.emissiveMap||y.roughnessMap||y.metalnessMap||y.clearcoatNormalMap||y.iridescenceMap||y.iridescenceThicknessMap||y.transmission>0||y.transmissionMap||y.thicknessMap||y.specularIntensityMap||y.specularColorMap||y.sheen>0||y.sheenColorMap||y.sheenRoughnessMap)&&!!y.displacementMap,fog:!!I,useFog:y.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:!!y.flatShading,sizeAttenuation:y.sizeAttenuation,logarithmicDepthBuffer:d,skinning:V.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Z,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:y.toneMapped?s.toneMapping:yn,physicallyCorrectLights:s.physicallyCorrectLights,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===En,flipSided:y.side===Mt,useDepthPacking:!!y.depthPacking,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:y.extensions&&y.extensions.derivatives,extensionFragDepth:y.extensions&&y.extensions.fragDepth,extensionDrawBuffers:y.extensions&&y.extensions.drawBuffers,extensionShaderTextureLOD:y.extensions&&y.extensions.shaderTextureLOD,rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),customProgramCacheKey:y.customProgramCacheKey()}}function h(y){const T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)T.push(P),T.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(b(T,y),v(T,y),T.push(s.outputEncoding)),T.push(y.customProgramCacheKey),T.join()}function b(y,T){y.push(T.precision),y.push(T.outputEncoding),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.combine),y.push(T.vertexUvs),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function v(y,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.map&&a.enable(4),T.matcap&&a.enable(5),T.envMap&&a.enable(6),T.lightMap&&a.enable(7),T.aoMap&&a.enable(8),T.emissiveMap&&a.enable(9),T.bumpMap&&a.enable(10),T.normalMap&&a.enable(11),T.objectSpaceNormalMap&&a.enable(12),T.tangentSpaceNormalMap&&a.enable(13),T.clearcoat&&a.enable(14),T.clearcoatMap&&a.enable(15),T.clearcoatRoughnessMap&&a.enable(16),T.clearcoatNormalMap&&a.enable(17),T.iridescence&&a.enable(18),T.iridescenceMap&&a.enable(19),T.iridescenceThicknessMap&&a.enable(20),T.displacementMap&&a.enable(21),T.specularMap&&a.enable(22),T.roughnessMap&&a.enable(23),T.metalnessMap&&a.enable(24),T.gradientMap&&a.enable(25),T.alphaMap&&a.enable(26),T.alphaTest&&a.enable(27),T.vertexColors&&a.enable(28),T.vertexAlphas&&a.enable(29),T.vertexUvs&&a.enable(30),T.vertexTangents&&a.enable(31),T.uvsVertexOnly&&a.enable(32),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.physicallyCorrectLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.specularIntensityMap&&a.enable(15),T.specularColorMap&&a.enable(16),T.transmission&&a.enable(17),T.transmissionMap&&a.enable(18),T.thicknessMap&&a.enable(19),T.sheen&&a.enable(20),T.sheenColorMap&&a.enable(21),T.sheenRoughnessMap&&a.enable(22),T.decodeVideoTexture&&a.enable(23),T.opaque&&a.enable(24),y.push(a.mask)}function g(y){const T=x[y.type];let P;if(T){const N=Ut[T];P=ha.clone(N.uniforms)}else P=y.uniforms;return P}function _(y,T){let P;for(let N=0,V=c.length;N<V;N++){const I=c[N];if(I.cacheKey===T){P=I,++P.usedTimes;break}}return P===void 0&&(P=new Ip(s,T,y,r),c.push(P)),P}function S(y){if(--y.usedTimes===0){const T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),y.destroy()}}function w(y){l.remove(y)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:g,acquireProgram:_,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:R}}function kp(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function Up(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Oo(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Fo(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d,f,m,x,p,h){let b=s[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:m,groupOrder:x,renderOrder:d.renderOrder,z:p,group:h},s[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=m,b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=p,b.group=h),e++,b}function a(d,f,m,x,p,h){const b=o(d,f,m,x,p,h);m.transmission>0?n.push(b):m.transparent===!0?i.push(b):t.push(b)}function l(d,f,m,x,p,h){const b=o(d,f,m,x,p,h);m.transmission>0?n.unshift(b):m.transparent===!0?i.unshift(b):t.unshift(b)}function c(d,f){t.length>1&&t.sort(d||Up),n.length>1&&n.sort(f||Oo),i.length>1&&i.sort(f||Oo)}function u(){for(let d=e,f=s.length;d<f;d++){const m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function Bp(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Fo,s.set(n,[o])):i>=r.length?(o=new Fo,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Gp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new $e};break;case"SpotLight":t={position:new z,direction:new z,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function Vp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Hp=0;function Wp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function qp(s,e){const t=new Gp,n=Vp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let u=0;u<9;u++)i.probe.push(new z);const r=new z,o=new lt,a=new lt;function l(u,d){let f=0,m=0,x=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,h=0,b=0,v=0,g=0,_=0,S=0,w=0,R=0,y=0;u.sort(Wp);const T=d!==!0?Math.PI:1;for(let N=0,V=u.length;N<V;N++){const I=u[N],D=I.color,U=I.intensity,B=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=D.r*U*T,m+=D.g*U*T,x+=D.b*U*T;else if(I.isLightProbe)for(let j=0;j<9;j++)i.probe[j].addScaledVector(I.sh.coefficients[j],U);else if(I.isDirectionalLight){const j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity*T),I.castShadow){const oe=I.shadow,ie=n.get(I);ie.shadowBias=oe.bias,ie.shadowNormalBias=oe.normalBias,ie.shadowRadius=oe.radius,ie.shadowMapSize=oe.mapSize,i.directionalShadow[p]=ie,i.directionalShadowMap[p]=Y,i.directionalShadowMatrix[p]=I.shadow.matrix,_++}i.directional[p]=j,p++}else if(I.isSpotLight){const j=t.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(D).multiplyScalar(U*T),j.distance=B,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,i.spot[b]=j;const oe=I.shadow;if(I.map&&(i.spotLightMap[R]=I.map,R++,oe.updateMatrices(I),I.castShadow&&y++),i.spotLightMatrix[b]=oe.matrix,I.castShadow){const ie=n.get(I);ie.shadowBias=oe.bias,ie.shadowNormalBias=oe.normalBias,ie.shadowRadius=oe.radius,ie.shadowMapSize=oe.mapSize,i.spotShadow[b]=ie,i.spotShadowMap[b]=Y,w++}b++}else if(I.isRectAreaLight){const j=t.get(I);j.color.copy(D).multiplyScalar(U),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),i.rectArea[v]=j,v++}else if(I.isPointLight){const j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity*T),j.distance=I.distance,j.decay=I.decay,I.castShadow){const oe=I.shadow,ie=n.get(I);ie.shadowBias=oe.bias,ie.shadowNormalBias=oe.normalBias,ie.shadowRadius=oe.radius,ie.shadowMapSize=oe.mapSize,ie.shadowCameraNear=oe.camera.near,ie.shadowCameraFar=oe.camera.far,i.pointShadow[h]=ie,i.pointShadowMap[h]=Y,i.pointShadowMatrix[h]=I.shadow.matrix,S++}i.point[h]=j,h++}else if(I.isHemisphereLight){const j=t.get(I);j.skyColor.copy(I.color).multiplyScalar(U*T),j.groundColor.copy(I.groundColor).multiplyScalar(U*T),i.hemi[g]=j,g++}}v>0&&(e.isWebGL2||s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=m,i.ambient[2]=x;const P=i.hash;(P.directionalLength!==p||P.pointLength!==h||P.spotLength!==b||P.rectAreaLength!==v||P.hemiLength!==g||P.numDirectionalShadows!==_||P.numPointShadows!==S||P.numSpotShadows!==w||P.numSpotMaps!==R)&&(i.directional.length=p,i.spot.length=b,i.rectArea.length=v,i.point.length=h,i.hemi.length=g,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=w+R-y,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=y,P.directionalLength=p,P.pointLength=h,P.spotLength=b,P.rectAreaLength=v,P.hemiLength=g,P.numDirectionalShadows=_,P.numPointShadows=S,P.numSpotShadows=w,P.numSpotMaps=R,i.version=Hp++)}function c(u,d){let f=0,m=0,x=0,p=0,h=0;const b=d.matrixWorldInverse;for(let v=0,g=u.length;v<g;v++){const _=u[v];if(_.isDirectionalLight){const S=i.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(b),f++}else if(_.isSpotLight){const S=i.spot[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(b),S.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(b),x++}else if(_.isRectAreaLight){const S=i.rectArea[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(b),a.identity(),o.copy(_.matrixWorld),o.premultiply(b),a.extractRotation(o),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){const S=i.point[m];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(b),m++}else if(_.isHemisphereLight){const S=i.hemi[h];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(b),h++}}}return{setup:l,setupView:c,state:i}}function No(s,e){const t=new qp(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(d){n.push(d)}function a(d){i.push(d)}function l(d){t.setup(n,d)}function c(d){t.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Xp(s,e){let t=new WeakMap;function n(r,o=0){const a=t.get(r);let l;return a===void 0?(l=new No(s,e),t.set(r,[l])):o>=a.length?(l=new No(s,e),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}class $p extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jp extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new z,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Yp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zp=`uniform sampler2D shadow_pass;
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
}`;function Jp(s,e,t){let n=new fa;const i=new _e,r=new _e,o=new tt,a=new $p({depthPacking:$c}),l=new jp,c={},u=t.maxTextureSize,d={0:Mt,1:Wn,2:En},f=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Yp,fragmentShader:Zp}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const x=new ot;x.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new qe(x,f),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yl,this.render=function(_,S,w){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||_.length===0)return;const R=s.getRenderTarget(),y=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),P=s.state;P.setBlending(An),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);for(let N=0,V=_.length;N<V;N++){const I=_[N],D=I.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);const U=D.getFrameExtents();if(i.multiply(U),r.copy(D.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/U.x),i.x=r.x*U.x,D.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/U.y),i.y=r.y*U.y,D.mapSize.y=r.y)),D.map===null){const Y=this.type!==Oi?{minFilter:Ft,magFilter:Ft}:{};D.map=new $n(i.x,i.y,Y),D.map.texture.name=I.name+".shadowMap",D.camera.updateProjectionMatrix()}s.setRenderTarget(D.map),s.clear();const B=D.getViewportCount();for(let Y=0;Y<B;Y++){const j=D.getViewport(Y);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),P.viewport(o),D.updateMatrices(I,Y),n=D.getFrustum(),g(S,w,D.camera,I,this.type)}D.isPointLightShadow!==!0&&this.type===Oi&&b(D,w),D.needsUpdate=!1}h.needsUpdate=!1,s.setRenderTarget(R,y,T)};function b(_,S){const w=e.update(p);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,m.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new $n(i.x,i.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(S,null,w,f,p,null),m.uniforms.shadow_pass.value=_.mapPass.texture,m.uniforms.resolution.value=_.mapSize,m.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(S,null,w,m,p,null)}function v(_,S,w,R,y,T){let P=null;const N=w.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(N!==void 0)P=N;else if(P=w.isPointLight===!0?l:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const V=P.uuid,I=S.uuid;let D=c[V];D===void 0&&(D={},c[V]=D);let U=D[I];U===void 0&&(U=P.clone(),D[I]=U),P=U}return P.visible=S.visible,P.wireframe=S.wireframe,T===Oi?P.side=S.shadowSide!==null?S.shadowSide:S.side:P.side=S.shadowSide!==null?S.shadowSide:d[S.side],P.alphaMap=S.alphaMap,P.alphaTest=S.alphaTest,P.map=S.map,P.clipShadows=S.clipShadows,P.clippingPlanes=S.clippingPlanes,P.clipIntersection=S.clipIntersection,P.displacementMap=S.displacementMap,P.displacementScale=S.displacementScale,P.displacementBias=S.displacementBias,P.wireframeLinewidth=S.wireframeLinewidth,P.linewidth=S.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0&&(P.referencePosition.setFromMatrixPosition(w.matrixWorld),P.nearDistance=R,P.farDistance=y),P}function g(_,S,w,R,y){if(_.visible===!1)return;if(_.layers.test(S.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&y===Oi)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,_.matrixWorld);const N=e.update(_),V=_.material;if(Array.isArray(V)){const I=N.groups;for(let D=0,U=I.length;D<U;D++){const B=I[D],Y=V[B.materialIndex];if(Y&&Y.visible){const j=v(_,Y,R,w.near,w.far,y);s.renderBufferDirect(w,null,N,j,_,B)}}}else if(V.visible){const I=v(_,V,R,w.near,w.far,y);s.renderBufferDirect(w,null,N,I,_,null)}}const P=_.children;for(let N=0,V=P.length;N<V;N++)g(P[N],S,w,R,y)}}function Kp(s,e,t){const n=t.isWebGL2;function i(){let G=!1;const k=new tt;let W=null;const ne=new tt(0,0,0,0);return{setMask:function(me){W!==me&&!G&&(s.colorMask(me,me,me,me),W=me)},setLocked:function(me){G=me},setClear:function(me,Se,Be,Je,Qe){Qe===!0&&(me*=Je,Se*=Je,Be*=Je),k.set(me,Se,Be,Je),ne.equals(k)===!1&&(s.clearColor(me,Se,Be,Je),ne.copy(k))},reset:function(){G=!1,W=null,ne.set(-1,0,0,0)}}}function r(){let G=!1,k=null,W=null,ne=null;return{setTest:function(me){me?be(2929):fe(2929)},setMask:function(me){k!==me&&!G&&(s.depthMask(me),k=me)},setFunc:function(me){if(W!==me){switch(me){case gc:s.depthFunc(512);break;case xc:s.depthFunc(519);break;case vc:s.depthFunc(513);break;case qs:s.depthFunc(515);break;case yc:s.depthFunc(514);break;case _c:s.depthFunc(518);break;case bc:s.depthFunc(516);break;case Sc:s.depthFunc(517);break;default:s.depthFunc(515)}W=me}},setLocked:function(me){G=me},setClear:function(me){ne!==me&&(s.clearDepth(me),ne=me)},reset:function(){G=!1,k=null,W=null,ne=null}}}function o(){let G=!1,k=null,W=null,ne=null,me=null,Se=null,Be=null,Je=null,Qe=null;return{setTest:function(je){G||(je?be(2960):fe(2960))},setMask:function(je){k!==je&&!G&&(s.stencilMask(je),k=je)},setFunc:function(je,ct,nt){(W!==je||ne!==ct||me!==nt)&&(s.stencilFunc(je,ct,nt),W=je,ne=ct,me=nt)},setOp:function(je,ct,nt){(Se!==je||Be!==ct||Je!==nt)&&(s.stencilOp(je,ct,nt),Se=je,Be=ct,Je=nt)},setLocked:function(je){G=je},setClear:function(je){Qe!==je&&(s.clearStencil(je),Qe=je)},reset:function(){G=!1,k=null,W=null,ne=null,me=null,Se=null,Be=null,Je=null,Qe=null}}}const a=new i,l=new r,c=new o,u=new WeakMap,d=new WeakMap;let f={},m={},x=new WeakMap,p=[],h=null,b=!1,v=null,g=null,_=null,S=null,w=null,R=null,y=null,T=!1,P=null,N=null,V=null,I=null,D=null;const U=s.getParameter(35661);let B=!1,Y=0;const j=s.getParameter(7938);j.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(j)[1]),B=Y>=1):j.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),B=Y>=2);let oe=null,ie={};const Z=s.getParameter(3088),X=s.getParameter(2978),se=new tt().fromArray(Z),ce=new tt().fromArray(X);function he(G,k,W){const ne=new Uint8Array(4),me=s.createTexture();s.bindTexture(G,me),s.texParameteri(G,10241,9728),s.texParameteri(G,10240,9728);for(let Se=0;Se<W;Se++)s.texImage2D(k+Se,0,6408,1,1,0,6408,5121,ne);return me}const H={};H[3553]=he(3553,3553,1),H[34067]=he(34067,34069,6),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),be(2929),l.setFunc(qs),xe(!1),ke(Pa),be(2884),ge(An);function be(G){f[G]!==!0&&(s.enable(G),f[G]=!0)}function fe(G){f[G]!==!1&&(s.disable(G),f[G]=!1)}function Te(G,k){return m[G]!==k?(s.bindFramebuffer(G,k),m[G]=k,n&&(G===36009&&(m[36160]=k),G===36160&&(m[36009]=k)),!0):!1}function pe(G,k){let W=p,ne=!1;if(G)if(W=x.get(k),W===void 0&&(W=[],x.set(k,W)),G.isWebGLMultipleRenderTargets){const me=G.texture;if(W.length!==me.length||W[0]!==36064){for(let Se=0,Be=me.length;Se<Be;Se++)W[Se]=36064+Se;W.length=me.length,ne=!0}}else W[0]!==36064&&(W[0]=36064,ne=!0);else W[0]!==1029&&(W[0]=1029,ne=!0);ne&&(t.isWebGL2?s.drawBuffers(W):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(W))}function Re(G){return h!==G?(s.useProgram(G),h=G,!0):!1}const Q={[mi]:32774,[sc]:32778,[ac]:32779};if(n)Q[Ia]=32775,Q[za]=32776;else{const G=e.get("EXT_blend_minmax");G!==null&&(Q[Ia]=G.MIN_EXT,Q[za]=G.MAX_EXT)}const K={[oc]:0,[lc]:1,[cc]:768,[_l]:770,[mc]:776,[fc]:774,[dc]:772,[uc]:769,[bl]:771,[pc]:775,[hc]:773};function ge(G,k,W,ne,me,Se,Be,Je){if(G===An){b===!0&&(fe(3042),b=!1);return}if(b===!1&&(be(3042),b=!0),G!==rc){if(G!==v||Je!==T){if((g!==mi||w!==mi)&&(s.blendEquation(32774),g=mi,w=mi),Je)switch(G){case yi:s.blendFuncSeparate(1,771,1,771);break;case ln:s.blendFunc(1,1);break;case Ra:s.blendFuncSeparate(0,769,0,1);break;case Da:s.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case yi:s.blendFuncSeparate(770,771,1,771);break;case ln:s.blendFunc(770,1);break;case Ra:s.blendFuncSeparate(0,769,0,1);break;case Da:s.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}_=null,S=null,R=null,y=null,v=G,T=Je}return}me=me||k,Se=Se||W,Be=Be||ne,(k!==g||me!==w)&&(s.blendEquationSeparate(Q[k],Q[me]),g=k,w=me),(W!==_||ne!==S||Se!==R||Be!==y)&&(s.blendFuncSeparate(K[W],K[ne],K[Se],K[Be]),_=W,S=ne,R=Se,y=Be),v=G,T=!1}function Ee(G,k){G.side===En?fe(2884):be(2884);let W=G.side===Mt;k&&(W=!W),xe(W),G.blending===yi&&G.transparent===!1?ge(An):ge(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.premultipliedAlpha),l.setFunc(G.depthFunc),l.setTest(G.depthTest),l.setMask(G.depthWrite),a.setMask(G.colorWrite);const ne=G.stencilWrite;c.setTest(ne),ne&&(c.setMask(G.stencilWriteMask),c.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),c.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ue(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?be(32926):fe(32926)}function xe(G){P!==G&&(G?s.frontFace(2304):s.frontFace(2305),P=G)}function ke(G){G!==tc?(be(2884),G!==N&&(G===Pa?s.cullFace(1029):G===nc?s.cullFace(1028):s.cullFace(1032))):fe(2884),N=G}function Le(G){G!==V&&(B&&s.lineWidth(G),V=G)}function ue(G,k,W){G?(be(32823),(I!==k||D!==W)&&(s.polygonOffset(k,W),I=k,D=W)):fe(32823)}function De(G){G?be(3089):fe(3089)}function Oe(G){G===void 0&&(G=33984+U-1),oe!==G&&(s.activeTexture(G),oe=G)}function L(G,k,W){W===void 0&&(oe===null?W=33984+U-1:W=oe);let ne=ie[W];ne===void 0&&(ne={type:void 0,texture:void 0},ie[W]=ne),(ne.type!==G||ne.texture!==k)&&(oe!==W&&(s.activeTexture(W),oe=W),s.bindTexture(G,k||H[G]),ne.type=G,ne.texture=k)}function M(){const G=ie[oe];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function F(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function te(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ee(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Me(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pe(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ie(G){se.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),se.copy(G))}function Ae(G){ce.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),ce.copy(G))}function Ue(G,k){let W=d.get(k);W===void 0&&(W=new WeakMap,d.set(k,W));let ne=W.get(G);ne===void 0&&(ne=s.getUniformBlockIndex(k,G.name),W.set(G,ne))}function He(G,k){const ne=d.get(k).get(G);u.get(k)!==ne&&(s.uniformBlockBinding(k,ne,G.__bindingPointIndex),u.set(k,ne))}function et(){s.disable(3042),s.disable(2884),s.disable(2929),s.disable(32823),s.disable(3089),s.disable(2960),s.disable(32926),s.blendEquation(32774),s.blendFunc(1,0),s.blendFuncSeparate(1,0,1,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(513),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(519,0,4294967295),s.stencilOp(7680,7680,7680),s.clearStencil(0),s.cullFace(1029),s.frontFace(2305),s.polygonOffset(0,0),s.activeTexture(33984),s.bindFramebuffer(36160,null),n===!0&&(s.bindFramebuffer(36009,null),s.bindFramebuffer(36008,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},oe=null,ie={},m={},x=new WeakMap,p=[],h=null,b=!1,v=null,g=null,_=null,S=null,w=null,R=null,y=null,T=!1,P=null,N=null,V=null,I=null,D=null,se.set(0,0,s.canvas.width,s.canvas.height),ce.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:be,disable:fe,bindFramebuffer:Te,drawBuffers:pe,useProgram:Re,setBlending:ge,setMaterial:Ee,setFlipSided:xe,setCullFace:ke,setLineWidth:Le,setPolygonOffset:ue,setScissorTest:De,activeTexture:Oe,bindTexture:L,unbindTexture:M,compressedTexImage2D:J,compressedTexImage3D:le,texImage2D:Pe,texImage3D:Ce,updateUBOMapping:Ue,uniformBlockBinding:He,texStorage2D:ee,texStorage3D:Me,texSubImage2D:ae,texSubImage3D:de,compressedTexSubImage2D:F,compressedTexSubImage3D:te,scissor:Ie,viewport:Ae,reset:et}}function Qp(s,e,t,n,i,r,o){const a=i.isWebGL2,l=i.maxTextures,c=i.maxCubemapSize,u=i.maxTextureSize,d=i.maxSamples,f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new WeakMap;let p;const h=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,M){return b?new OffscreenCanvas(L,M):$i("canvas")}function g(L,M,J,le){let ae=1;if((L.width>le||L.height>le)&&(ae=le/Math.max(L.width,L.height)),ae<1||M===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){const de=M?Br:Math.floor,F=de(ae*L.width),te=de(ae*L.height);p===void 0&&(p=v(F,te));const ee=J?v(F,te):p;return ee.width=F,ee.height=te,ee.getContext("2d").drawImage(L,0,0,F,te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+F+"x"+te+")."),ee}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L;return L}function _(L){return Js(L.width)&&Js(L.height)}function S(L){return a?!1:L.wrapS!==en||L.wrapT!==en||L.minFilter!==Ft&&L.minFilter!==jt}function w(L,M){return L.generateMipmaps&&M&&L.minFilter!==Ft&&L.minFilter!==jt}function R(L){s.generateMipmap(L)}function y(L,M,J,le,ae=!1){if(a===!1)return M;if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let de=M;return M===6403&&(J===5126&&(de=33326),J===5131&&(de=33325),J===5121&&(de=33321)),M===33319&&(J===5126&&(de=33328),J===5131&&(de=33327),J===5121&&(de=33323)),M===6408&&(J===5126&&(de=34836),J===5131&&(de=34842),J===5121&&(de=le===st&&ae===!1?35907:32856),J===32819&&(de=32854),J===32820&&(de=32855)),(de===33325||de===33326||de===33327||de===33328||de===34842||de===34836)&&e.get("EXT_color_buffer_float"),de}function T(L,M,J){return w(L,J)===!0||L.isFramebufferTexture&&L.minFilter!==Ft&&L.minFilter!==jt?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function P(L){return L===Ft||L===Oa||L===is?9728:9729}function N(L){const M=L.target;M.removeEventListener("dispose",N),I(M),M.isVideoTexture&&x.delete(M)}function V(L){const M=L.target;M.removeEventListener("dispose",V),U(M)}function I(L){const M=n.get(L);if(M.__webglInit===void 0)return;const J=L.source,le=h.get(J);if(le){const ae=le[M.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&D(L),Object.keys(le).length===0&&h.delete(J)}n.remove(L)}function D(L){const M=n.get(L);s.deleteTexture(M.__webglTexture);const J=L.source,le=h.get(J);delete le[M.__cacheKey],o.memory.textures--}function U(L){const M=L.texture,J=n.get(L),le=n.get(M);if(le.__webglTexture!==void 0&&(s.deleteTexture(le.__webglTexture),o.memory.textures--),L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++)s.deleteFramebuffer(J.__webglFramebuffer[ae]),J.__webglDepthbuffer&&s.deleteRenderbuffer(J.__webglDepthbuffer[ae]);else{if(s.deleteFramebuffer(J.__webglFramebuffer),J.__webglDepthbuffer&&s.deleteRenderbuffer(J.__webglDepthbuffer),J.__webglMultisampledFramebuffer&&s.deleteFramebuffer(J.__webglMultisampledFramebuffer),J.__webglColorRenderbuffer)for(let ae=0;ae<J.__webglColorRenderbuffer.length;ae++)J.__webglColorRenderbuffer[ae]&&s.deleteRenderbuffer(J.__webglColorRenderbuffer[ae]);J.__webglDepthRenderbuffer&&s.deleteRenderbuffer(J.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let ae=0,de=M.length;ae<de;ae++){const F=n.get(M[ae]);F.__webglTexture&&(s.deleteTexture(F.__webglTexture),o.memory.textures--),n.remove(M[ae])}n.remove(M),n.remove(L)}let B=0;function Y(){B=0}function j(){const L=B;return L>=l&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l),B+=1,L}function oe(L){const M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.encoding),M.join()}function ie(L,M){const J=n.get(L);if(L.isVideoTexture&&De(L),L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){const le=L.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(J,L,M);return}}t.bindTexture(3553,J.__webglTexture,33984+M)}function Z(L,M){const J=n.get(L);if(L.version>0&&J.__version!==L.version){fe(J,L,M);return}t.bindTexture(35866,J.__webglTexture,33984+M)}function X(L,M){const J=n.get(L);if(L.version>0&&J.__version!==L.version){fe(J,L,M);return}t.bindTexture(32879,J.__webglTexture,33984+M)}function se(L,M){const J=n.get(L);if(L.version>0&&J.__version!==L.version){Te(J,L,M);return}t.bindTexture(34067,J.__webglTexture,33984+M)}const ce={[$s]:10497,[en]:33071,[js]:33648},he={[Ft]:9728,[Oa]:9984,[is]:9986,[jt]:9729,[Pc]:9985,[Wi]:9987};function H(L,M,J){if(J?(s.texParameteri(L,10242,ce[M.wrapS]),s.texParameteri(L,10243,ce[M.wrapT]),(L===32879||L===35866)&&s.texParameteri(L,32882,ce[M.wrapR]),s.texParameteri(L,10240,he[M.magFilter]),s.texParameteri(L,10241,he[M.minFilter])):(s.texParameteri(L,10242,33071),s.texParameteri(L,10243,33071),(L===32879||L===35866)&&s.texParameteri(L,32882,33071),(M.wrapS!==en||M.wrapT!==en)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(L,10240,P(M.magFilter)),s.texParameteri(L,10241,P(M.minFilter)),M.minFilter!==Ft&&M.minFilter!==jt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const le=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===Ft||M.minFilter!==is&&M.minFilter!==Wi||M.type===Bn&&e.has("OES_texture_float_linear")===!1||a===!1&&M.type===qi&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(s.texParameterf(L,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function be(L,M){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",N));const le=M.source;let ae=h.get(le);ae===void 0&&(ae={},h.set(le,ae));const de=oe(M);if(de!==L.__cacheKey){ae[de]===void 0&&(ae[de]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ae[de].usedTimes++;const F=ae[L.__cacheKey];F!==void 0&&(ae[L.__cacheKey].usedTimes--,F.usedTimes===0&&D(M)),L.__cacheKey=de,L.__webglTexture=ae[de].texture}return J}function fe(L,M,J){let le=3553;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(le=35866),M.isData3DTexture&&(le=32879);const ae=be(L,M),de=M.source;t.bindTexture(le,L.__webglTexture,33984+J);const F=n.get(de);if(de.version!==F.__version||ae===!0){t.activeTexture(33984+J),s.pixelStorei(37440,M.flipY),s.pixelStorei(37441,M.premultiplyAlpha),s.pixelStorei(3317,M.unpackAlignment),s.pixelStorei(37443,0);const te=S(M)&&_(M.image)===!1;let ee=g(M.image,te,!1,u);ee=Oe(M,ee);const Me=_(ee)||a,Pe=r.convert(M.format,M.encoding);let Ce=r.convert(M.type),Ie=y(M.internalFormat,Pe,Ce,M.encoding,M.isVideoTexture);H(le,M,Me);let Ae;const Ue=M.mipmaps,He=a&&M.isVideoTexture!==!0,et=F.__version===void 0||ae===!0,G=T(M,ee,Me);if(M.isDepthTexture)Ie=6402,a?M.type===Bn?Ie=36012:M.type===Un?Ie=33190:M.type===_i?Ie=35056:Ie=33189:M.type===Bn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Gn&&Ie===6402&&M.type!==Ml&&M.type!==Un&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=Un,Ce=r.convert(M.type)),M.format===wi&&Ie===6402&&(Ie=34041,M.type!==_i&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=_i,Ce=r.convert(M.type))),et&&(He?t.texStorage2D(3553,1,Ie,ee.width,ee.height):t.texImage2D(3553,0,Ie,ee.width,ee.height,0,Pe,Ce,null));else if(M.isDataTexture)if(Ue.length>0&&Me){He&&et&&t.texStorage2D(3553,G,Ie,Ue[0].width,Ue[0].height);for(let k=0,W=Ue.length;k<W;k++)Ae=Ue[k],He?t.texSubImage2D(3553,k,0,0,Ae.width,Ae.height,Pe,Ce,Ae.data):t.texImage2D(3553,k,Ie,Ae.width,Ae.height,0,Pe,Ce,Ae.data);M.generateMipmaps=!1}else He?(et&&t.texStorage2D(3553,G,Ie,ee.width,ee.height),t.texSubImage2D(3553,0,0,0,ee.width,ee.height,Pe,Ce,ee.data)):t.texImage2D(3553,0,Ie,ee.width,ee.height,0,Pe,Ce,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){He&&et&&t.texStorage3D(35866,G,Ie,Ue[0].width,Ue[0].height,ee.depth);for(let k=0,W=Ue.length;k<W;k++)Ae=Ue[k],M.format!==tn?Pe!==null?He?t.compressedTexSubImage3D(35866,k,0,0,0,Ae.width,Ae.height,ee.depth,Pe,Ae.data,0,0):t.compressedTexImage3D(35866,k,Ie,Ae.width,Ae.height,ee.depth,0,Ae.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?t.texSubImage3D(35866,k,0,0,0,Ae.width,Ae.height,ee.depth,Pe,Ce,Ae.data):t.texImage3D(35866,k,Ie,Ae.width,Ae.height,ee.depth,0,Pe,Ce,Ae.data)}else{He&&et&&t.texStorage2D(3553,G,Ie,Ue[0].width,Ue[0].height);for(let k=0,W=Ue.length;k<W;k++)Ae=Ue[k],M.format!==tn?Pe!==null?He?t.compressedTexSubImage2D(3553,k,0,0,Ae.width,Ae.height,Pe,Ae.data):t.compressedTexImage2D(3553,k,Ie,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?t.texSubImage2D(3553,k,0,0,Ae.width,Ae.height,Pe,Ce,Ae.data):t.texImage2D(3553,k,Ie,Ae.width,Ae.height,0,Pe,Ce,Ae.data)}else if(M.isDataArrayTexture)He?(et&&t.texStorage3D(35866,G,Ie,ee.width,ee.height,ee.depth),t.texSubImage3D(35866,0,0,0,0,ee.width,ee.height,ee.depth,Pe,Ce,ee.data)):t.texImage3D(35866,0,Ie,ee.width,ee.height,ee.depth,0,Pe,Ce,ee.data);else if(M.isData3DTexture)He?(et&&t.texStorage3D(32879,G,Ie,ee.width,ee.height,ee.depth),t.texSubImage3D(32879,0,0,0,0,ee.width,ee.height,ee.depth,Pe,Ce,ee.data)):t.texImage3D(32879,0,Ie,ee.width,ee.height,ee.depth,0,Pe,Ce,ee.data);else if(M.isFramebufferTexture){if(et)if(He)t.texStorage2D(3553,G,Ie,ee.width,ee.height);else{let k=ee.width,W=ee.height;for(let ne=0;ne<G;ne++)t.texImage2D(3553,ne,Ie,k,W,0,Pe,Ce,null),k>>=1,W>>=1}}else if(Ue.length>0&&Me){He&&et&&t.texStorage2D(3553,G,Ie,Ue[0].width,Ue[0].height);for(let k=0,W=Ue.length;k<W;k++)Ae=Ue[k],He?t.texSubImage2D(3553,k,0,0,Pe,Ce,Ae):t.texImage2D(3553,k,Ie,Pe,Ce,Ae);M.generateMipmaps=!1}else He?(et&&t.texStorage2D(3553,G,Ie,ee.width,ee.height),t.texSubImage2D(3553,0,0,0,Pe,Ce,ee)):t.texImage2D(3553,0,Ie,Pe,Ce,ee);w(M,Me)&&R(le),F.__version=de.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function Te(L,M,J){if(M.image.length!==6)return;const le=be(L,M),ae=M.source;t.bindTexture(34067,L.__webglTexture,33984+J);const de=n.get(ae);if(ae.version!==de.__version||le===!0){t.activeTexture(33984+J),s.pixelStorei(37440,M.flipY),s.pixelStorei(37441,M.premultiplyAlpha),s.pixelStorei(3317,M.unpackAlignment),s.pixelStorei(37443,0);const F=M.isCompressedTexture||M.image[0].isCompressedTexture,te=M.image[0]&&M.image[0].isDataTexture,ee=[];for(let k=0;k<6;k++)!F&&!te?ee[k]=g(M.image[k],!1,!0,c):ee[k]=te?M.image[k].image:M.image[k],ee[k]=Oe(M,ee[k]);const Me=ee[0],Pe=_(Me)||a,Ce=r.convert(M.format,M.encoding),Ie=r.convert(M.type),Ae=y(M.internalFormat,Ce,Ie,M.encoding),Ue=a&&M.isVideoTexture!==!0,He=de.__version===void 0||le===!0;let et=T(M,Me,Pe);H(34067,M,Pe);let G;if(F){Ue&&He&&t.texStorage2D(34067,et,Ae,Me.width,Me.height);for(let k=0;k<6;k++){G=ee[k].mipmaps;for(let W=0;W<G.length;W++){const ne=G[W];M.format!==tn?Ce!==null?Ue?t.compressedTexSubImage2D(34069+k,W,0,0,ne.width,ne.height,Ce,ne.data):t.compressedTexImage2D(34069+k,W,Ae,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?t.texSubImage2D(34069+k,W,0,0,ne.width,ne.height,Ce,Ie,ne.data):t.texImage2D(34069+k,W,Ae,ne.width,ne.height,0,Ce,Ie,ne.data)}}}else{G=M.mipmaps,Ue&&He&&(G.length>0&&et++,t.texStorage2D(34067,et,Ae,ee[0].width,ee[0].height));for(let k=0;k<6;k++)if(te){Ue?t.texSubImage2D(34069+k,0,0,0,ee[k].width,ee[k].height,Ce,Ie,ee[k].data):t.texImage2D(34069+k,0,Ae,ee[k].width,ee[k].height,0,Ce,Ie,ee[k].data);for(let W=0;W<G.length;W++){const me=G[W].image[k].image;Ue?t.texSubImage2D(34069+k,W+1,0,0,me.width,me.height,Ce,Ie,me.data):t.texImage2D(34069+k,W+1,Ae,me.width,me.height,0,Ce,Ie,me.data)}}else{Ue?t.texSubImage2D(34069+k,0,0,0,Ce,Ie,ee[k]):t.texImage2D(34069+k,0,Ae,Ce,Ie,ee[k]);for(let W=0;W<G.length;W++){const ne=G[W];Ue?t.texSubImage2D(34069+k,W+1,0,0,Ce,Ie,ne.image[k]):t.texImage2D(34069+k,W+1,Ae,Ce,Ie,ne.image[k])}}}w(M,Pe)&&R(34067),de.__version=ae.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function pe(L,M,J,le,ae){const de=r.convert(J.format,J.encoding),F=r.convert(J.type),te=y(J.internalFormat,de,F,J.encoding);n.get(M).__hasExternalTextures||(ae===32879||ae===35866?t.texImage3D(ae,0,te,M.width,M.height,M.depth,0,de,F,null):t.texImage2D(ae,0,te,M.width,M.height,0,de,F,null)),t.bindFramebuffer(36160,L),ue(M)?f.framebufferTexture2DMultisampleEXT(36160,le,ae,n.get(J).__webglTexture,0,Le(M)):(ae===3553||ae>=34069&&ae<=34074)&&s.framebufferTexture2D(36160,le,ae,n.get(J).__webglTexture,0),t.bindFramebuffer(36160,null)}function Re(L,M,J){if(s.bindRenderbuffer(36161,L),M.depthBuffer&&!M.stencilBuffer){let le=33189;if(J||ue(M)){const ae=M.depthTexture;ae&&ae.isDepthTexture&&(ae.type===Bn?le=36012:ae.type===Un&&(le=33190));const de=Le(M);ue(M)?f.renderbufferStorageMultisampleEXT(36161,de,le,M.width,M.height):s.renderbufferStorageMultisample(36161,de,le,M.width,M.height)}else s.renderbufferStorage(36161,le,M.width,M.height);s.framebufferRenderbuffer(36160,36096,36161,L)}else if(M.depthBuffer&&M.stencilBuffer){const le=Le(M);J&&ue(M)===!1?s.renderbufferStorageMultisample(36161,le,35056,M.width,M.height):ue(M)?f.renderbufferStorageMultisampleEXT(36161,le,35056,M.width,M.height):s.renderbufferStorage(36161,34041,M.width,M.height),s.framebufferRenderbuffer(36160,33306,36161,L)}else{const le=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let ae=0;ae<le.length;ae++){const de=le[ae],F=r.convert(de.format,de.encoding),te=r.convert(de.type),ee=y(de.internalFormat,F,te,de.encoding),Me=Le(M);J&&ue(M)===!1?s.renderbufferStorageMultisample(36161,Me,ee,M.width,M.height):ue(M)?f.renderbufferStorageMultisampleEXT(36161,Me,ee,M.width,M.height):s.renderbufferStorage(36161,ee,M.width,M.height)}}s.bindRenderbuffer(36161,null)}function Q(L,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),ie(M.depthTexture,0);const le=n.get(M.depthTexture).__webglTexture,ae=Le(M);if(M.depthTexture.format===Gn)ue(M)?f.framebufferTexture2DMultisampleEXT(36160,36096,3553,le,0,ae):s.framebufferTexture2D(36160,36096,3553,le,0);else if(M.depthTexture.format===wi)ue(M)?f.framebufferTexture2DMultisampleEXT(36160,33306,3553,le,0,ae):s.framebufferTexture2D(36160,33306,3553,le,0);else throw new Error("Unknown depthTexture format")}function K(L){const M=n.get(L),J=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!M.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Q(M.__webglFramebuffer,L)}else if(J){M.__webglDepthbuffer=[];for(let le=0;le<6;le++)t.bindFramebuffer(36160,M.__webglFramebuffer[le]),M.__webglDepthbuffer[le]=s.createRenderbuffer(),Re(M.__webglDepthbuffer[le],L,!1)}else t.bindFramebuffer(36160,M.__webglFramebuffer),M.__webglDepthbuffer=s.createRenderbuffer(),Re(M.__webglDepthbuffer,L,!1);t.bindFramebuffer(36160,null)}function ge(L,M,J){const le=n.get(L);M!==void 0&&pe(le.__webglFramebuffer,L,L.texture,36064,3553),J!==void 0&&K(L)}function Ee(L){const M=L.texture,J=n.get(L),le=n.get(M);L.addEventListener("dispose",V),L.isWebGLMultipleRenderTargets!==!0&&(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=M.version,o.memory.textures++);const ae=L.isWebGLCubeRenderTarget===!0,de=L.isWebGLMultipleRenderTargets===!0,F=_(L)||a;if(ae){J.__webglFramebuffer=[];for(let te=0;te<6;te++)J.__webglFramebuffer[te]=s.createFramebuffer()}else{if(J.__webglFramebuffer=s.createFramebuffer(),de)if(i.drawBuffers){const te=L.texture;for(let ee=0,Me=te.length;ee<Me;ee++){const Pe=n.get(te[ee]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&L.samples>0&&ue(L)===!1){const te=de?M:[M];J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(36160,J.__webglMultisampledFramebuffer);for(let ee=0;ee<te.length;ee++){const Me=te[ee];J.__webglColorRenderbuffer[ee]=s.createRenderbuffer(),s.bindRenderbuffer(36161,J.__webglColorRenderbuffer[ee]);const Pe=r.convert(Me.format,Me.encoding),Ce=r.convert(Me.type),Ie=y(Me.internalFormat,Pe,Ce,Me.encoding,L.isXRRenderTarget===!0),Ae=Le(L);s.renderbufferStorageMultisample(36161,Ae,Ie,L.width,L.height),s.framebufferRenderbuffer(36160,36064+ee,36161,J.__webglColorRenderbuffer[ee])}s.bindRenderbuffer(36161,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),Re(J.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(36160,null)}}if(ae){t.bindTexture(34067,le.__webglTexture),H(34067,M,F);for(let te=0;te<6;te++)pe(J.__webglFramebuffer[te],L,M,36064,34069+te);w(M,F)&&R(34067),t.unbindTexture()}else if(de){const te=L.texture;for(let ee=0,Me=te.length;ee<Me;ee++){const Pe=te[ee],Ce=n.get(Pe);t.bindTexture(3553,Ce.__webglTexture),H(3553,Pe,F),pe(J.__webglFramebuffer,L,Pe,36064+ee,3553),w(Pe,F)&&R(3553)}t.unbindTexture()}else{let te=3553;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(a?te=L.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(te,le.__webglTexture),H(te,M,F),pe(J.__webglFramebuffer,L,M,36064,te),w(M,F)&&R(te),t.unbindTexture()}L.depthBuffer&&K(L)}function xe(L){const M=_(L)||a,J=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let le=0,ae=J.length;le<ae;le++){const de=J[le];if(w(de,M)){const F=L.isWebGLCubeRenderTarget?34067:3553,te=n.get(de).__webglTexture;t.bindTexture(F,te),R(F),t.unbindTexture()}}}function ke(L){if(a&&L.samples>0&&ue(L)===!1){const M=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],J=L.width,le=L.height;let ae=16384;const de=[],F=L.stencilBuffer?33306:36096,te=n.get(L),ee=L.isWebGLMultipleRenderTargets===!0;if(ee)for(let Me=0;Me<M.length;Me++)t.bindFramebuffer(36160,te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+Me,36161,null),t.bindFramebuffer(36160,te.__webglFramebuffer),s.framebufferTexture2D(36009,36064+Me,3553,null,0);t.bindFramebuffer(36008,te.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,te.__webglFramebuffer);for(let Me=0;Me<M.length;Me++){de.push(36064+Me),L.depthBuffer&&de.push(F);const Pe=te.__ignoreDepthValues!==void 0?te.__ignoreDepthValues:!1;if(Pe===!1&&(L.depthBuffer&&(ae|=256),L.stencilBuffer&&(ae|=1024)),ee&&s.framebufferRenderbuffer(36008,36064,36161,te.__webglColorRenderbuffer[Me]),Pe===!0&&(s.invalidateFramebuffer(36008,[F]),s.invalidateFramebuffer(36009,[F])),ee){const Ce=n.get(M[Me]).__webglTexture;s.framebufferTexture2D(36009,36064,3553,Ce,0)}s.blitFramebuffer(0,0,J,le,0,0,J,le,ae,9728),m&&s.invalidateFramebuffer(36008,de)}if(t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,null),ee)for(let Me=0;Me<M.length;Me++){t.bindFramebuffer(36160,te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+Me,36161,te.__webglColorRenderbuffer[Me]);const Pe=n.get(M[Me]).__webglTexture;t.bindFramebuffer(36160,te.__webglFramebuffer),s.framebufferTexture2D(36009,36064+Me,3553,Pe,0)}t.bindFramebuffer(36009,te.__webglMultisampledFramebuffer)}}function Le(L){return Math.min(d,L.samples)}function ue(L){const M=n.get(L);return a&&L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function De(L){const M=o.render.frame;x.get(L)!==M&&(x.set(L,M),L.update())}function Oe(L,M){const J=L.encoding,le=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===Zs||J!==Xn&&(J===st?a===!1?e.has("EXT_sRGB")===!0&&le===tn?(L.format=Zs,L.minFilter=jt,L.generateMipmaps=!1):M=Tl.sRGBToLinear(M):(le!==tn||ae!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",J)),M}this.allocateTextureUnit=j,this.resetTextureUnits=Y,this.setTexture2D=ie,this.setTexture2DArray=Z,this.setTexture3D=X,this.setTextureCube=se,this.rebindTextures=ge,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ue}function em(s,e,t){const n=t.isWebGL2;function i(r,o=null){let a;if(r===qn)return 5121;if(r===zc)return 32819;if(r===Oc)return 32820;if(r===Rc)return 5120;if(r===Dc)return 5122;if(r===Ml)return 5123;if(r===Ic)return 5124;if(r===Un)return 5125;if(r===Bn)return 5126;if(r===qi)return n?5131:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Fc)return 6406;if(r===tn)return 6408;if(r===kc)return 6409;if(r===Uc)return 6410;if(r===Gn)return 6402;if(r===wi)return 34041;if(r===Nc)return console.warn("THREE.WebGLRenderer: THREE.RGBFormat has been removed. Use THREE.RGBAFormat instead. https://github.com/mrdoob/three.js/pull/23228"),6408;if(r===Zs)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Bc)return 6403;if(r===Gc)return 36244;if(r===Vc)return 33319;if(r===Hc)return 33320;if(r===Wc)return 36249;if(r===rs||r===ss||r===as||r===os)if(o===st)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===rs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ss)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===as)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===os)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===rs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ss)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===as)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===os)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Fa||r===Na||r===ka||r===Ua)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Fa)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Na)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ka)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ua)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===qc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ba||r===Ga)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Ba)return o===st?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Ga)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Va||r===Ha||r===Wa||r===qa||r===Xa||r===$a||r===ja||r===Ya||r===Za||r===Ja||r===Ka||r===Qa||r===eo||r===to)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Va)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ha)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Wa)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===qa)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Xa)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===$a)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ja)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ya)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Za)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ja)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ka)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Qa)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===eo)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===to)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===no)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===no)return o===st?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;return r===_i?n?34042:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class tm extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class qt extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nm={type:"move"};class Ds{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const p of e.hand.values()){const h=t.getJointPose(p,n),b=this._getHandJoint(c,p);h!==null&&(b.matrix.fromArray(h.transform.matrix),b.matrix.decompose(b.position,b.rotation,b.scale),b.jointRadius=h.radius),b.visible=h!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,x=.005;c.inputState.pinching&&f>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nm)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class im extends kt{constructor(e,t,n,i,r,o,a,l,c,u){if(u=u!==void 0?u:Gn,u!==Gn&&u!==wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Gn&&(n=Un),n===void 0&&u===wi&&(n=_i),super(null,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ft,this.minFilter=l!==void 0?l:Ft,this.flipY=!1,this.generateMipmaps=!1}}class rm extends Zn{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=null,c=null,u=null,d=null,f=null,m=null;const x=t.getContextAttributes();let p=null,h=null;const b=[],v=[],g=new Set,_=new Map,S=new Pt;S.layers.enable(1),S.viewport=new tt;const w=new Pt;w.layers.enable(2),w.viewport=new tt;const R=[S,w],y=new tm;y.layers.enable(1),y.layers.enable(2);let T=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let X=b[Z];return X===void 0&&(X=new Ds,b[Z]=X),X.getTargetRaySpace()},this.getControllerGrip=function(Z){let X=b[Z];return X===void 0&&(X=new Ds,b[Z]=X),X.getGripSpace()},this.getHand=function(Z){let X=b[Z];return X===void 0&&(X=new Ds,b[Z]=X),X.getHandSpace()};function N(Z){const X=v.indexOf(Z.inputSource);if(X===-1)return;const se=b[X];se!==void 0&&se.dispatchEvent({type:Z.type,data:Z.inputSource})}function V(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",I);for(let Z=0;Z<b.length;Z++){const X=v[Z];X!==null&&(v[Z]=null,b[Z].disconnect(X))}T=null,P=null,e.setRenderTarget(p),f=null,d=null,u=null,i=null,h=null,ie.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",V),i.addEventListener("inputsourceschange",I),x.xrCompatible!==!0&&await t.makeXRCompatible(),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const X={antialias:i.renderState.layers===void 0?x.antialias:!0,alpha:x.alpha,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,X),i.updateRenderState({baseLayer:f}),h=new $n(f.framebufferWidth,f.framebufferHeight,{format:tn,type:qn,encoding:e.outputEncoding,stencilBuffer:x.stencil})}else{let X=null,se=null,ce=null;x.depth&&(ce=x.stencil?35056:33190,X=x.stencil?wi:Gn,se=x.stencil?_i:Un);const he={colorFormat:32856,depthFormat:ce,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(he),i.updateRenderState({layers:[d]}),h=new $n(d.textureWidth,d.textureHeight,{format:tn,type:qn,depthTexture:new im(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:x.stencil,encoding:e.outputEncoding,samples:x.antialias?4:0});const H=e.properties.get(h);H.__ignoreDepthValues=d.ignoreDepthValues}h.isXRRenderTarget=!0,this.setFoveation(1),l=null,o=await i.requestReferenceSpace(a),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function I(Z){for(let X=0;X<Z.removed.length;X++){const se=Z.removed[X],ce=v.indexOf(se);ce>=0&&(v[ce]=null,b[ce].disconnect(se))}for(let X=0;X<Z.added.length;X++){const se=Z.added[X];let ce=v.indexOf(se);if(ce===-1){for(let H=0;H<b.length;H++)if(H>=v.length){v.push(se),ce=H;break}else if(v[H]===null){v[H]=se,ce=H;break}if(ce===-1)break}const he=b[ce];he&&he.connect(se)}}const D=new z,U=new z;function B(Z,X,se){D.setFromMatrixPosition(X.matrixWorld),U.setFromMatrixPosition(se.matrixWorld);const ce=D.distanceTo(U),he=X.projectionMatrix.elements,H=se.projectionMatrix.elements,be=he[14]/(he[10]-1),fe=he[14]/(he[10]+1),Te=(he[9]+1)/he[5],pe=(he[9]-1)/he[5],Re=(he[8]-1)/he[0],Q=(H[8]+1)/H[0],K=be*Re,ge=be*Q,Ee=ce/(-Re+Q),xe=Ee*-Re;X.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(xe),Z.translateZ(Ee),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();const ke=be+Ee,Le=fe+Ee,ue=K-xe,De=ge+(ce-xe),Oe=Te*fe/Le*ke,L=pe*fe/Le*ke;Z.projectionMatrix.makePerspective(ue,De,Oe,L,ke,Le)}function Y(Z,X){X===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(X.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;y.near=w.near=S.near=Z.near,y.far=w.far=S.far=Z.far,(T!==y.near||P!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),T=y.near,P=y.far);const X=Z.parent,se=y.cameras;Y(y,X);for(let he=0;he<se.length;he++)Y(se[he],X);y.matrixWorld.decompose(y.position,y.quaternion,y.scale),Z.matrix.copy(y.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale);const ce=Z.children;for(let he=0,H=ce.length;he<H;he++)ce[he].updateMatrixWorld(!0);se.length===2?B(y,S,w):y.projectionMatrix.copy(S.projectionMatrix)},this.getCamera=function(){return y},this.getFoveation=function(){if(d!==null)return d.fixedFoveation;if(f!==null)return f.fixedFoveation},this.setFoveation=function(Z){d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.getPlanes=function(){return g};let j=null;function oe(Z,X){if(c=X.getViewerPose(l||o),m=X,c!==null){const se=c.views;f!==null&&(e.setRenderTargetFramebuffer(h,f.framebuffer),e.setRenderTarget(h));let ce=!1;se.length!==y.cameras.length&&(y.cameras.length=0,ce=!0);for(let he=0;he<se.length;he++){const H=se[he];let be=null;if(f!==null)be=f.getViewport(H);else{const Te=u.getViewSubImage(d,H);be=Te.viewport,he===0&&(e.setRenderTargetTextures(h,Te.colorTexture,d.ignoreDepthValues?void 0:Te.depthStencilTexture),e.setRenderTarget(h))}let fe=R[he];fe===void 0&&(fe=new Pt,fe.layers.enable(he),fe.viewport=new tt,R[he]=fe),fe.matrix.fromArray(H.transform.matrix),fe.projectionMatrix.fromArray(H.projectionMatrix),fe.viewport.set(be.x,be.y,be.width,be.height),he===0&&y.matrix.copy(fe.matrix),ce===!0&&y.cameras.push(fe)}}for(let se=0;se<b.length;se++){const ce=v[se],he=b[se];ce!==null&&he!==void 0&&he.update(ce,X,l||o)}if(j&&j(Z,X),X.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:X.detectedPlanes});let se=null;for(const ce of g)X.detectedPlanes.has(ce)||(se===null&&(se=[]),se.push(ce));if(se!==null)for(const ce of se)g.delete(ce),_.delete(ce),n.dispatchEvent({type:"planeremoved",data:ce});for(const ce of X.detectedPlanes)if(!g.has(ce))g.add(ce),_.set(ce,X.lastChangedTime),n.dispatchEvent({type:"planeadded",data:ce});else{const he=_.get(ce);ce.lastChangedTime>he&&(_.set(ce,ce.lastChangedTime),n.dispatchEvent({type:"planechanged",data:ce}))}}m=null}const ie=new zl;ie.setAnimationLoop(oe),this.setAnimationLoop=function(Z){j=Z},this.dispose=function(){}}}function sm(s,e){function t(p,h){h.color.getRGB(p.fogColor.value,Rl(s)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function n(p,h,b,v,g){h.isMeshBasicMaterial||h.isMeshLambertMaterial?i(p,h):h.isMeshToonMaterial?(i(p,h),u(p,h)):h.isMeshPhongMaterial?(i(p,h),c(p,h)):h.isMeshStandardMaterial?(i(p,h),d(p,h),h.isMeshPhysicalMaterial&&f(p,h,g)):h.isMeshMatcapMaterial?(i(p,h),m(p,h)):h.isMeshDepthMaterial?i(p,h):h.isMeshDistanceMaterial?(i(p,h),x(p,h)):h.isMeshNormalMaterial?i(p,h):h.isLineBasicMaterial?(r(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?a(p,h,b,v):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function i(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map),h.alphaMap&&(p.alphaMap.value=h.alphaMap),h.bumpMap&&(p.bumpMap.value=h.bumpMap,p.bumpScale.value=h.bumpScale,h.side===Mt&&(p.bumpScale.value*=-1)),h.displacementMap&&(p.displacementMap.value=h.displacementMap,p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap),h.normalMap&&(p.normalMap.value=h.normalMap,p.normalScale.value.copy(h.normalScale),h.side===Mt&&p.normalScale.value.negate()),h.specularMap&&(p.specularMap.value=h.specularMap),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const b=e.get(h).envMap;if(b&&(p.envMap.value=b,p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap){p.lightMap.value=h.lightMap;const _=s.physicallyCorrectLights!==!0?Math.PI:1;p.lightMapIntensity.value=h.lightMapIntensity*_}h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity);let v;h.map?v=h.map:h.specularMap?v=h.specularMap:h.displacementMap?v=h.displacementMap:h.normalMap?v=h.normalMap:h.bumpMap?v=h.bumpMap:h.roughnessMap?v=h.roughnessMap:h.metalnessMap?v=h.metalnessMap:h.alphaMap?v=h.alphaMap:h.emissiveMap?v=h.emissiveMap:h.clearcoatMap?v=h.clearcoatMap:h.clearcoatNormalMap?v=h.clearcoatNormalMap:h.clearcoatRoughnessMap?v=h.clearcoatRoughnessMap:h.iridescenceMap?v=h.iridescenceMap:h.iridescenceThicknessMap?v=h.iridescenceThicknessMap:h.specularIntensityMap?v=h.specularIntensityMap:h.specularColorMap?v=h.specularColorMap:h.transmissionMap?v=h.transmissionMap:h.thicknessMap?v=h.thicknessMap:h.sheenColorMap?v=h.sheenColorMap:h.sheenRoughnessMap&&(v=h.sheenRoughnessMap),v!==void 0&&(v.isWebGLRenderTarget&&(v=v.texture),v.matrixAutoUpdate===!0&&v.updateMatrix(),p.uvTransform.value.copy(v.matrix));let g;h.aoMap?g=h.aoMap:h.lightMap&&(g=h.lightMap),g!==void 0&&(g.isWebGLRenderTarget&&(g=g.texture),g.matrixAutoUpdate===!0&&g.updateMatrix(),p.uv2Transform.value.copy(g.matrix))}function r(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function a(p,h,b,v){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*b,p.scale.value=v*.5,h.map&&(p.map.value=h.map),h.alphaMap&&(p.alphaMap.value=h.alphaMap),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let g;h.map?g=h.map:h.alphaMap&&(g=h.alphaMap),g!==void 0&&(g.matrixAutoUpdate===!0&&g.updateMatrix(),p.uvTransform.value.copy(g.matrix))}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map),h.alphaMap&&(p.alphaMap.value=h.alphaMap),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let b;h.map?b=h.map:h.alphaMap&&(b=h.alphaMap),b!==void 0&&(b.matrixAutoUpdate===!0&&b.updateMatrix(),p.uvTransform.value.copy(b.matrix))}function c(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function u(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.roughness.value=h.roughness,p.metalness.value=h.metalness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap),h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap),e.get(h).envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function f(p,h,b){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap)),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap),h.clearcoatNormalMap&&(p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),p.clearcoatNormalMap.value=h.clearcoatNormalMap,h.side===Mt&&p.clearcoatNormalScale.value.negate())),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap)),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap)}function m(p,h){h.matcap&&(p.matcap.value=h.matcap)}function x(p,h){p.referencePosition.value.copy(h.referencePosition),p.nearDistance.value=h.nearDistance,p.farDistance.value=h.farDistance}return{refreshFogUniforms:t,refreshMaterialUniforms:n}}function am(s,e,t,n){let i={},r={},o=[];const a=t.isWebGL2?s.getParameter(35375):0;function l(v,g){const _=g.program;n.uniformBlockBinding(v,_)}function c(v,g){let _=i[v.id];_===void 0&&(x(v),_=u(v),i[v.id]=_,v.addEventListener("dispose",h));const S=g.program;n.updateUBOMapping(v,S);const w=e.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function u(v){const g=d();v.__bindingPointIndex=g;const _=s.createBuffer(),S=v.__size,w=v.usage;return s.bindBuffer(35345,_),s.bufferData(35345,S,w),s.bindBuffer(35345,null),s.bindBufferBase(35345,g,_),_}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const g=i[v.id],_=v.uniforms,S=v.__cache;s.bindBuffer(35345,g);for(let w=0,R=_.length;w<R;w++){const y=_[w];if(m(y,w,S)===!0){const T=y.__offset,P=Array.isArray(y.value)?y.value:[y.value];let N=0;for(let V=0;V<P.length;V++){const I=P[V],D=p(I);typeof I=="number"?(y.__data[0]=I,s.bufferSubData(35345,T+N,y.__data)):I.isMatrix3?(y.__data[0]=I.elements[0],y.__data[1]=I.elements[1],y.__data[2]=I.elements[2],y.__data[3]=I.elements[0],y.__data[4]=I.elements[3],y.__data[5]=I.elements[4],y.__data[6]=I.elements[5],y.__data[7]=I.elements[0],y.__data[8]=I.elements[6],y.__data[9]=I.elements[7],y.__data[10]=I.elements[8],y.__data[11]=I.elements[0]):(I.toArray(y.__data,N),N+=D.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(35345,T,y.__data)}}s.bindBuffer(35345,null)}function m(v,g,_){const S=v.value;if(_[g]===void 0){if(typeof S=="number")_[g]=S;else{const w=Array.isArray(S)?S:[S],R=[];for(let y=0;y<w.length;y++)R.push(w[y].clone());_[g]=R}return!0}else if(typeof S=="number"){if(_[g]!==S)return _[g]=S,!0}else{const w=Array.isArray(_[g])?_[g]:[_[g]],R=Array.isArray(S)?S:[S];for(let y=0;y<w.length;y++){const T=w[y];if(T.equals(R[y])===!1)return T.copy(R[y]),!0}}return!1}function x(v){const g=v.uniforms;let _=0;const S=16;let w=0;for(let R=0,y=g.length;R<y;R++){const T=g[R],P={boundary:0,storage:0},N=Array.isArray(T.value)?T.value:[T.value];for(let V=0,I=N.length;V<I;V++){const D=N[V],U=p(D);P.boundary+=U.boundary,P.storage+=U.storage}if(T.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=_,R>0){w=_%S;const V=S-w;w!==0&&V-P.boundary<0&&(_+=S-w,T.__offset=_)}_+=P.storage}return w=_%S,w>0&&(_+=S-w),v.__size=_,v.__cache={},this}function p(v){const g={boundary:0,storage:0};return typeof v=="number"?(g.boundary=4,g.storage=4):v.isVector2?(g.boundary=8,g.storage=8):v.isVector3||v.isColor?(g.boundary=16,g.storage=12):v.isVector4?(g.boundary=16,g.storage=16):v.isMatrix3?(g.boundary=48,g.storage=48):v.isMatrix4?(g.boundary=64,g.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),g}function h(v){const g=v.target;g.removeEventListener("dispose",h);const _=o.indexOf(g.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[g.id]),delete i[g.id],delete r[g.id]}function b(){for(const v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:b}}function om(){const s=$i("canvas");return s.style.display="block",s}function er(s={}){this.isWebGLRenderer=!0;const e=s.canvas!==void 0?s.canvas:om(),t=s.context!==void 0?s.context:null,n=s.depth!==void 0?s.depth:!0,i=s.stencil!==void 0?s.stencil:!0,r=s.antialias!==void 0?s.antialias:!1,o=s.premultipliedAlpha!==void 0?s.premultipliedAlpha:!0,a=s.preserveDrawingBuffer!==void 0?s.preserveDrawingBuffer:!1,l=s.powerPreference!==void 0?s.powerPreference:"default",c=s.failIfMajorPerformanceCaveat!==void 0?s.failIfMajorPerformanceCaveat:!1;let u;t!==null?u=t.getContextAttributes().alpha:u=s.alpha!==void 0?s.alpha:!1;let d=null,f=null;const m=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=Xn,this.physicallyCorrectLights=!1,this.toneMapping=yn,this.toneMappingExposure=1;const p=this;let h=!1,b=0,v=0,g=null,_=-1,S=null;const w=new tt,R=new tt;let y=null,T=e.width,P=e.height,N=1,V=null,I=null;const D=new tt(0,0,T,P),U=new tt(0,0,T,P);let B=!1;const Y=new fa;let j=!1,oe=!1,ie=null;const Z=new lt,X=new _e,se=new z,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function he(){return g===null?N:1}let H=t;function be(E,$){for(let C=0;C<E.length;C++){const A=E[C],O=e.getContext(A,$);if(O!==null)return O}return null}try{const E={alpha:!0,depth:n,stencil:i,antialias:r,premultipliedAlpha:o,preserveDrawingBuffer:a,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${oa}`),e.addEventListener("webglcontextlost",Ie,!1),e.addEventListener("webglcontextrestored",Ae,!1),e.addEventListener("webglcontextcreationerror",Ue,!1),H===null){const $=["webgl2","webgl","experimental-webgl"];if(p.isWebGL1Renderer===!0&&$.shift(),H=be($,E),H===null)throw be($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let fe,Te,pe,Re,Q,K,ge,Ee,xe,ke,Le,ue,De,Oe,L,M,J,le,ae,de,F,te,ee,Me;function Pe(){fe=new vf(H),Te=new hf(H,fe,s),fe.init(Te),te=new em(H,fe,Te),pe=new Kp(H,fe,Te),Re=new bf,Q=new kp,K=new Qp(H,fe,pe,Q,Te,te,Re),ge=new pf(p),Ee=new xf(p),xe=new Lu(H,Te),ee=new uf(H,fe,xe,Te),ke=new yf(H,xe,Re,ee),Le=new Ef(H,ke,xe,Re),ae=new wf(H,Te,K),M=new ff(Q),ue=new Np(p,ge,Ee,fe,Te,ee,M),De=new sm(p,Q),Oe=new Bp,L=new Xp(fe,Te),le=new cf(p,ge,Ee,pe,Le,u,o),J=new Jp(p,Le,Te),Me=new am(H,Re,Te,pe),de=new df(H,fe,Re,Te),F=new _f(H,fe,Re,Te),Re.programs=ue.programs,p.capabilities=Te,p.extensions=fe,p.properties=Q,p.renderLists=Oe,p.shadowMap=J,p.state=pe,p.info=Re}Pe();const Ce=new rm(p,H);this.xr=Ce,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const E=fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(E){E!==void 0&&(N=E,this.setSize(T,P,!1))},this.getSize=function(E){return E.set(T,P)},this.setSize=function(E,$,C){if(Ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=E,P=$,e.width=Math.floor(E*N),e.height=Math.floor($*N),C!==!1&&(e.style.width=E+"px",e.style.height=$+"px"),this.setViewport(0,0,E,$)},this.getDrawingBufferSize=function(E){return E.set(T*N,P*N).floor()},this.setDrawingBufferSize=function(E,$,C){T=E,P=$,N=C,e.width=Math.floor(E*C),e.height=Math.floor($*C),this.setViewport(0,0,E,$)},this.getCurrentViewport=function(E){return E.copy(w)},this.getViewport=function(E){return E.copy(D)},this.setViewport=function(E,$,C,A){E.isVector4?D.set(E.x,E.y,E.z,E.w):D.set(E,$,C,A),pe.viewport(w.copy(D).multiplyScalar(N).floor())},this.getScissor=function(E){return E.copy(U)},this.setScissor=function(E,$,C,A){E.isVector4?U.set(E.x,E.y,E.z,E.w):U.set(E,$,C,A),pe.scissor(R.copy(U).multiplyScalar(N).floor())},this.getScissorTest=function(){return B},this.setScissorTest=function(E){pe.setScissorTest(B=E)},this.setOpaqueSort=function(E){V=E},this.setTransparentSort=function(E){I=E},this.getClearColor=function(E){return E.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor.apply(le,arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha.apply(le,arguments)},this.clear=function(E=!0,$=!0,C=!0){let A=0;E&&(A|=16384),$&&(A|=256),C&&(A|=1024),H.clear(A)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ie,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",Ue,!1),Oe.dispose(),L.dispose(),Q.dispose(),ge.dispose(),Ee.dispose(),Le.dispose(),ee.dispose(),Me.dispose(),ue.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",ne),Ce.removeEventListener("sessionend",me),ie&&(ie.dispose(),ie=null),Se.stop()};function Ie(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),h=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),h=!1;const E=Re.autoReset,$=J.enabled,C=J.autoUpdate,A=J.needsUpdate,O=J.type;Pe(),Re.autoReset=E,J.enabled=$,J.autoUpdate=C,J.needsUpdate=A,J.type=O}function Ue(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function He(E){const $=E.target;$.removeEventListener("dispose",He),et($)}function et(E){G(E),Q.remove(E)}function G(E){const $=Q.get(E).programs;$!==void 0&&($.forEach(function(C){ue.releaseProgram(C)}),E.isShaderMaterial&&ue.releaseShaderCache(E))}this.renderBufferDirect=function(E,$,C,A,O,q){$===null&&($=ce);const re=O.isMesh&&O.matrixWorld.determinant()<0,ve=Yt(E,$,C,A,O);pe.setMaterial(A,re);let ye=C.index,ze=1;A.wireframe===!0&&(ye=ke.getWireframeAttribute(C),ze=2);const Fe=C.drawRange,Ne=C.attributes.position;let Ve=Fe.start*ze,Ze=(Fe.start+Fe.count)*ze;q!==null&&(Ve=Math.max(Ve,q.start*ze),Ze=Math.min(Ze,(q.start+q.count)*ze)),ye!==null?(Ve=Math.max(Ve,0),Ze=Math.min(Ze,ye.count)):Ne!=null&&(Ve=Math.max(Ve,0),Ze=Math.min(Ze,Ne.count));const rt=Ze-Ve;if(rt<0||rt===1/0)return;ee.setup(O,A,ve,C,ye);let dt,Ke=de;if(ye!==null&&(dt=xe.get(ye),Ke=F,Ke.setIndex(dt)),O.isMesh)A.wireframe===!0?(pe.setLineWidth(A.wireframeLinewidth*he()),Ke.setMode(1)):Ke.setMode(4);else if(O.isLine){let We=A.linewidth;We===void 0&&(We=1),pe.setLineWidth(We*he()),O.isLineSegments?Ke.setMode(1):O.isLineLoop?Ke.setMode(2):Ke.setMode(3)}else O.isPoints?Ke.setMode(0):O.isSprite&&Ke.setMode(4);if(O.isInstancedMesh)Ke.renderInstances(Ve,rt,O.count);else if(C.isInstancedBufferGeometry){const We=C._maxInstanceCount!==void 0?C._maxInstanceCount:1/0,nn=Math.min(C.instanceCount,We);Ke.renderInstances(Ve,rt,nn)}else Ke.render(Ve,rt)},this.compile=function(E,$){function C(A,O,q){A.transparent===!0&&A.side===tr?(A.side=Mt,A.needsUpdate=!0,nt(A,O,q),A.side=Wn,A.needsUpdate=!0,nt(A,O,q),A.side=tr):nt(A,O,q)}f=L.get(E),f.init(),x.push(f),E.traverseVisible(function(A){A.isLight&&A.layers.test($.layers)&&(f.pushLight(A),A.castShadow&&f.pushShadow(A))}),f.setupLights(p.physicallyCorrectLights),E.traverse(function(A){const O=A.material;if(O)if(Array.isArray(O))for(let q=0;q<O.length;q++){const re=O[q];C(re,E,A)}else C(O,E,A)}),x.pop(),f=null};let k=null;function W(E){k&&k(E)}function ne(){Se.stop()}function me(){Se.start()}const Se=new zl;Se.setAnimationLoop(W),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(E){k=E,Ce.setAnimationLoop(E),E===null?Se.stop():Se.start()},Ce.addEventListener("sessionstart",ne),Ce.addEventListener("sessionend",me),this.render=function(E,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(h===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera($),$=Ce.getCamera()),E.isScene===!0&&E.onBeforeRender(p,E,$,g),f=L.get(E,x.length),f.init(),x.push(f),Z.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Y.setFromProjectionMatrix(Z),oe=this.localClippingEnabled,j=M.init(this.clippingPlanes,oe,$),d=Oe.get(E,m.length),d.init(),m.push(d),Be(E,$,0,p.sortObjects),d.finish(),p.sortObjects===!0&&d.sort(V,I),j===!0&&M.beginShadows();const C=f.state.shadowsArray;if(J.render(C,E,$),j===!0&&M.endShadows(),this.info.autoReset===!0&&this.info.reset(),le.render(d,E),f.setupLights(p.physicallyCorrectLights),$.isArrayCamera){const A=$.cameras;for(let O=0,q=A.length;O<q;O++){const re=A[O];Je(d,E,re,re.viewport)}}else Je(d,E,$);g!==null&&(K.updateMultisampleRenderTarget(g),K.updateRenderTargetMipmap(g)),E.isScene===!0&&E.onAfterRender(p,E,$),ee.resetDefaultState(),_=-1,S=null,x.pop(),x.length>0?f=x[x.length-1]:f=null,m.pop(),m.length>0?d=m[m.length-1]:d=null};function Be(E,$,C,A){if(E.visible===!1)return;if(E.layers.test($.layers)){if(E.isGroup)C=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update($);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){A&&se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Z);const re=Le.update(E),ve=E.material;ve.visible&&d.push(E,re,ve,C,se.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(E.isSkinnedMesh&&E.skeleton.frame!==Re.render.frame&&(E.skeleton.update(),E.skeleton.frame=Re.render.frame),!E.frustumCulled||Y.intersectsObject(E))){A&&se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Z);const re=Le.update(E),ve=E.material;if(Array.isArray(ve)){const ye=re.groups;for(let ze=0,Fe=ye.length;ze<Fe;ze++){const Ne=ye[ze],Ve=ve[Ne.materialIndex];Ve&&Ve.visible&&d.push(E,re,Ve,C,se.z,Ne)}}else ve.visible&&d.push(E,re,ve,C,se.z,null)}}const q=E.children;for(let re=0,ve=q.length;re<ve;re++)Be(q[re],$,C,A)}function Je(E,$,C,A){const O=E.opaque,q=E.transmissive,re=E.transparent;f.setupLightsView(C),q.length>0&&Qe(O,$,C),A&&pe.viewport(w.copy(A)),O.length>0&&je(O,$,C),q.length>0&&je(q,$,C),re.length>0&&je(re,$,C),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Qe(E,$,C){const A=Te.isWebGL2;ie===null&&(ie=new $n(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")?qi:qn,minFilter:Wi,samples:A&&r===!0?4:0})),p.getDrawingBufferSize(X),A?ie.setSize(X.x,X.y):ie.setSize(Br(X.x),Br(X.y));const O=p.getRenderTarget();p.setRenderTarget(ie),p.clear();const q=p.toneMapping;p.toneMapping=yn,je(E,$,C),p.toneMapping=q,K.updateMultisampleRenderTarget(ie),K.updateRenderTargetMipmap(ie),p.setRenderTarget(O)}function je(E,$,C){const A=$.isScene===!0?$.overrideMaterial:null;for(let O=0,q=E.length;O<q;O++){const re=E[O],ve=re.object,ye=re.geometry,ze=A===null?re.material:A,Fe=re.group;ve.layers.test(C.layers)&&ct(ve,$,C,ye,ze,Fe)}}function ct(E,$,C,A,O,q){E.onBeforeRender(p,$,C,A,O,q),E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(p,$,C,A,E,q),O.transparent===!0&&O.side===tr?(O.side=Mt,O.needsUpdate=!0,p.renderBufferDirect(C,$,A,O,E,q),O.side=Wn,O.needsUpdate=!0,p.renderBufferDirect(C,$,A,O,E,q),O.side=tr):p.renderBufferDirect(C,$,A,O,E,q),E.onAfterRender(p,$,C,A,O,q)}function nt(E,$,C){$.isScene!==!0&&($=ce);const A=Q.get(E),O=f.state.lights,q=f.state.shadowsArray,re=O.state.version,ve=ue.getParameters(E,O.state,q,$,C),ye=ue.getProgramCacheKey(ve);let ze=A.programs;A.environment=E.isMeshStandardMaterial?$.environment:null,A.fog=$.fog,A.envMap=(E.isMeshStandardMaterial?Ee:ge).get(E.envMap||A.environment),ze===void 0&&(E.addEventListener("dispose",He),ze=new Map,A.programs=ze);let Fe=ze.get(ye);if(Fe!==void 0){if(A.currentProgram===Fe&&A.lightsStateVersion===re)return Ct(E,ve),Fe}else ve.uniforms=ue.getUniforms(E),E.onBuild(C,ve,p),E.onBeforeCompile(ve,p),Fe=ue.acquireProgram(ve,ye),ze.set(ye,Fe),A.uniforms=ve.uniforms;const Ne=A.uniforms;(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=M.uniform),Ct(E,ve),A.needsLights=Xe(E),A.lightsStateVersion=re,A.needsLights&&(Ne.ambientLightColor.value=O.state.ambient,Ne.lightProbe.value=O.state.probe,Ne.directionalLights.value=O.state.directional,Ne.directionalLightShadows.value=O.state.directionalShadow,Ne.spotLights.value=O.state.spot,Ne.spotLightShadows.value=O.state.spotShadow,Ne.rectAreaLights.value=O.state.rectArea,Ne.ltc_1.value=O.state.rectAreaLTC1,Ne.ltc_2.value=O.state.rectAreaLTC2,Ne.pointLights.value=O.state.point,Ne.pointLightShadows.value=O.state.pointShadow,Ne.hemisphereLights.value=O.state.hemi,Ne.directionalShadowMap.value=O.state.directionalShadowMap,Ne.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ne.spotShadowMap.value=O.state.spotShadowMap,Ne.spotLightMatrix.value=O.state.spotLightMatrix,Ne.spotLightMap.value=O.state.spotLightMap,Ne.pointShadowMap.value=O.state.pointShadowMap,Ne.pointShadowMatrix.value=O.state.pointShadowMatrix);const Ve=Fe.getUniforms(),Ze=Or.seqWithValue(Ve.seq,Ne);return A.currentProgram=Fe,A.uniformsList=Ze,Fe}function Ct(E,$){const C=Q.get(E);C.outputEncoding=$.outputEncoding,C.instancing=$.instancing,C.skinning=$.skinning,C.morphTargets=$.morphTargets,C.morphNormals=$.morphNormals,C.morphColors=$.morphColors,C.morphTargetsCount=$.morphTargetsCount,C.numClippingPlanes=$.numClippingPlanes,C.numIntersection=$.numClipIntersection,C.vertexAlphas=$.vertexAlphas,C.vertexTangents=$.vertexTangents,C.toneMapping=$.toneMapping}function Yt(E,$,C,A,O){$.isScene!==!0&&($=ce),K.resetTextureUnits();const q=$.fog,re=A.isMeshStandardMaterial?$.environment:null,ve=g===null?p.outputEncoding:g.isXRRenderTarget===!0?g.texture.encoding:Xn,ye=(A.isMeshStandardMaterial?Ee:ge).get(A.envMap||re),ze=A.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,Fe=!!A.normalMap&&!!C.attributes.tangent,Ne=!!C.morphAttributes.position,Ve=!!C.morphAttributes.normal,Ze=!!C.morphAttributes.color,rt=A.toneMapped?p.toneMapping:yn,dt=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Ke=dt!==void 0?dt.length:0,We=Q.get(A),nn=f.state.lights;if(j===!0&&(oe===!0||E!==S)){const Vt=E===S&&A.id===_;M.setState(A,E,Vt)}let ht=!1;A.version===We.__version?(We.needsLights&&We.lightsStateVersion!==nn.state.version||We.outputEncoding!==ve||O.isInstancedMesh&&We.instancing===!1||!O.isInstancedMesh&&We.instancing===!0||O.isSkinnedMesh&&We.skinning===!1||!O.isSkinnedMesh&&We.skinning===!0||We.envMap!==ye||A.fog===!0&&We.fog!==q||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==M.numPlanes||We.numIntersection!==M.numIntersection)||We.vertexAlphas!==ze||We.vertexTangents!==Fe||We.morphTargets!==Ne||We.morphNormals!==Ve||We.morphColors!==Ze||We.toneMapping!==rt||Te.isWebGL2===!0&&We.morphTargetsCount!==Ke)&&(ht=!0):(ht=!0,We.__version=A.version);let Rt=We.currentProgram;ht===!0&&(Rt=nt(A,$,O));let rn=!1,Zt=!1,Kn=!1;const Dt=Rt.getUniforms(),Pn=We.uniforms;if(pe.useProgram(Rt.program)&&(rn=!0,Zt=!0,Kn=!0),A.id!==_&&(_=A.id,Zt=!0),rn||S!==E){if(Dt.setValue(H,"projectionMatrix",E.projectionMatrix),Te.logarithmicDepthBuffer&&Dt.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),S!==E&&(S=E,Zt=!0,Kn=!0),A.isShaderMaterial||A.isMeshPhongMaterial||A.isMeshToonMaterial||A.isMeshStandardMaterial||A.envMap){const Vt=Dt.map.cameraPosition;Vt!==void 0&&Vt.setValue(H,se.setFromMatrixPosition(E.matrixWorld))}(A.isMeshPhongMaterial||A.isMeshToonMaterial||A.isMeshLambertMaterial||A.isMeshBasicMaterial||A.isMeshStandardMaterial||A.isShaderMaterial)&&Dt.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),(A.isMeshPhongMaterial||A.isMeshToonMaterial||A.isMeshLambertMaterial||A.isMeshBasicMaterial||A.isMeshStandardMaterial||A.isShaderMaterial||A.isShadowMaterial||O.isSkinnedMesh)&&Dt.setValue(H,"viewMatrix",E.matrixWorldInverse)}if(O.isSkinnedMesh){Dt.setOptional(H,O,"bindMatrix"),Dt.setOptional(H,O,"bindMatrixInverse");const Vt=O.skeleton;Vt&&(Te.floatVertexTextures?(Vt.boneTexture===null&&Vt.computeBoneTexture(),Dt.setValue(H,"boneTexture",Vt.boneTexture,K),Dt.setValue(H,"boneTextureSize",Vt.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const ts=C.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0&&Te.isWebGL2===!0)&&ae.update(O,C,A,Rt),(Zt||We.receiveShadow!==O.receiveShadow)&&(We.receiveShadow=O.receiveShadow,Dt.setValue(H,"receiveShadow",O.receiveShadow)),A.isMeshGouraudMaterial&&A.envMap!==null&&(Pn.envMap.value=ye,Pn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),Zt&&(Dt.setValue(H,"toneMappingExposure",p.toneMappingExposure),We.needsLights&&Ge(Pn,Kn),q&&A.fog===!0&&De.refreshFogUniforms(Pn,q),De.refreshMaterialUniforms(Pn,A,N,P,ie),Or.upload(H,We.uniformsList,Pn,K)),A.isShaderMaterial&&A.uniformsNeedUpdate===!0&&(Or.upload(H,We.uniformsList,Pn,K),A.uniformsNeedUpdate=!1),A.isSpriteMaterial&&Dt.setValue(H,"center",O.center),Dt.setValue(H,"modelViewMatrix",O.modelViewMatrix),Dt.setValue(H,"normalMatrix",O.normalMatrix),Dt.setValue(H,"modelMatrix",O.matrixWorld),A.isShaderMaterial||A.isRawShaderMaterial){const Vt=A.uniformsGroups;for(let ns=0,ec=Vt.length;ns<ec;ns++)if(Te.isWebGL2){const La=Vt[ns];Me.update(La,Rt),Me.bind(La,Rt)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Rt}function Ge(E,$){E.ambientLightColor.needsUpdate=$,E.lightProbe.needsUpdate=$,E.directionalLights.needsUpdate=$,E.directionalLightShadows.needsUpdate=$,E.pointLights.needsUpdate=$,E.pointLightShadows.needsUpdate=$,E.spotLights.needsUpdate=$,E.spotLightShadows.needsUpdate=$,E.rectAreaLights.needsUpdate=$,E.hemisphereLights.needsUpdate=$}function Xe(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return g},this.setRenderTargetTextures=function(E,$,C){Q.get(E.texture).__webglTexture=$,Q.get(E.depthTexture).__webglTexture=C;const A=Q.get(E);A.__hasExternalTextures=!0,A.__hasExternalTextures&&(A.__autoAllocateDepthBuffer=C===void 0,A.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),A.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(E,$){const C=Q.get(E);C.__webglFramebuffer=$,C.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(E,$=0,C=0){g=E,b=$,v=C;let A=!0,O=null,q=!1,re=!1;if(E){const ye=Q.get(E);ye.__useDefaultFramebuffer!==void 0?(pe.bindFramebuffer(36160,null),A=!1):ye.__webglFramebuffer===void 0?K.setupRenderTarget(E):ye.__hasExternalTextures&&K.rebindTextures(E,Q.get(E.texture).__webglTexture,Q.get(E.depthTexture).__webglTexture);const ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(re=!0);const Fe=Q.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(O=Fe[$],q=!0):Te.isWebGL2&&E.samples>0&&K.useMultisampledRTT(E)===!1?O=Q.get(E).__webglMultisampledFramebuffer:O=Fe,w.copy(E.viewport),R.copy(E.scissor),y=E.scissorTest}else w.copy(D).multiplyScalar(N).floor(),R.copy(U).multiplyScalar(N).floor(),y=B;if(pe.bindFramebuffer(36160,O)&&Te.drawBuffers&&A&&pe.drawBuffers(E,O),pe.viewport(w),pe.scissor(R),pe.setScissorTest(y),q){const ye=Q.get(E.texture);H.framebufferTexture2D(36160,36064,34069+$,ye.__webglTexture,C)}else if(re){const ye=Q.get(E.texture),ze=$||0;H.framebufferTextureLayer(36160,36064,ye.__webglTexture,C||0,ze)}_=-1},this.readRenderTargetPixels=function(E,$,C,A,O,q,re){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&re!==void 0&&(ve=ve[re]),ve){pe.bindFramebuffer(36160,ve);try{const ye=E.texture,ze=ye.format,Fe=ye.type;if(ze!==tn&&te.convert(ze)!==H.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Ne=Fe===qi&&(fe.has("EXT_color_buffer_half_float")||Te.isWebGL2&&fe.has("EXT_color_buffer_float"));if(Fe!==qn&&te.convert(Fe)!==H.getParameter(35738)&&!(Fe===Bn&&(Te.isWebGL2||fe.has("OES_texture_float")||fe.has("WEBGL_color_buffer_float")))&&!Ne){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=E.width-A&&C>=0&&C<=E.height-O&&H.readPixels($,C,A,O,te.convert(ze),te.convert(Fe),q)}finally{const ye=g!==null?Q.get(g).__webglFramebuffer:null;pe.bindFramebuffer(36160,ye)}}},this.copyFramebufferToTexture=function(E,$,C=0){const A=Math.pow(2,-C),O=Math.floor($.image.width*A),q=Math.floor($.image.height*A);K.setTexture2D($,0),H.copyTexSubImage2D(3553,C,0,0,E.x,E.y,O,q),pe.unbindTexture()},this.copyTextureToTexture=function(E,$,C,A=0){const O=$.image.width,q=$.image.height,re=te.convert(C.format),ve=te.convert(C.type);K.setTexture2D(C,0),H.pixelStorei(37440,C.flipY),H.pixelStorei(37441,C.premultiplyAlpha),H.pixelStorei(3317,C.unpackAlignment),$.isDataTexture?H.texSubImage2D(3553,A,E.x,E.y,O,q,re,ve,$.image.data):$.isCompressedTexture?H.compressedTexSubImage2D(3553,A,E.x,E.y,$.mipmaps[0].width,$.mipmaps[0].height,re,$.mipmaps[0].data):H.texSubImage2D(3553,A,E.x,E.y,re,ve,$.image),A===0&&C.generateMipmaps&&H.generateMipmap(3553),pe.unbindTexture()},this.copyTextureToTexture3D=function(E,$,C,A,O=0){if(p.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const q=E.max.x-E.min.x+1,re=E.max.y-E.min.y+1,ve=E.max.z-E.min.z+1,ye=te.convert(A.format),ze=te.convert(A.type);let Fe;if(A.isData3DTexture)K.setTexture3D(A,0),Fe=32879;else if(A.isDataArrayTexture)K.setTexture2DArray(A,0),Fe=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(37440,A.flipY),H.pixelStorei(37441,A.premultiplyAlpha),H.pixelStorei(3317,A.unpackAlignment);const Ne=H.getParameter(3314),Ve=H.getParameter(32878),Ze=H.getParameter(3316),rt=H.getParameter(3315),dt=H.getParameter(32877),Ke=C.isCompressedTexture?C.mipmaps[0]:C.image;H.pixelStorei(3314,Ke.width),H.pixelStorei(32878,Ke.height),H.pixelStorei(3316,E.min.x),H.pixelStorei(3315,E.min.y),H.pixelStorei(32877,E.min.z),C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Fe,O,$.x,$.y,$.z,q,re,ve,ye,ze,Ke.data):C.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),H.compressedTexSubImage3D(Fe,O,$.x,$.y,$.z,q,re,ve,ye,Ke.data)):H.texSubImage3D(Fe,O,$.x,$.y,$.z,q,re,ve,ye,ze,Ke),H.pixelStorei(3314,Ne),H.pixelStorei(32878,Ve),H.pixelStorei(3316,Ze),H.pixelStorei(3315,rt),H.pixelStorei(32877,dt),O===0&&A.generateMipmaps&&H.generateMipmap(Fe),pe.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?K.setTextureCube(E,0):E.isData3DTexture?K.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?K.setTexture2DArray(E,0):K.setTexture2D(E,0),pe.unbindTexture()},this.resetState=function(){b=0,v=0,g=null,pe.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}class lm extends er{}lm.prototype.isWebGL1Renderer=!0;class Xr extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.backgroundIntensity=this.backgroundIntensity),t}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(e){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=e}}class cm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ys,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const zt=new z;class Tn{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Tn(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class xi extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ko=new z,Uo=new z,Bo=new lt,Is=new Hr,_r=new Jn;class ma extends vt{constructor(e=new ot,t=new xi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ko.fromBufferAttribute(t,i-1),Uo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ko.distanceTo(Uo);e.setAttribute("lineDistance",new yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(i),_r.radius+=r,e.ray.intersectsSphere(_r)===!1)return;Bo.copy(i).invert(),Is.copy(e.ray).applyMatrix4(Bo);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new z,u=new z,d=new z,f=new z,m=this.isLineSegments?2:1,x=n.index,h=n.attributes.position;if(x!==null){const b=Math.max(0,o.start),v=Math.min(x.count,o.start+o.count);for(let g=b,_=v-1;g<_;g+=m){const S=x.getX(g),w=x.getX(g+1);if(c.fromBufferAttribute(h,S),u.fromBufferAttribute(h,w),Is.distanceSqToSegment(c,u,f,d)>l)continue;f.applyMatrix4(this.matrixWorld);const y=e.ray.origin.distanceTo(f);y<e.near||y>e.far||t.push({distance:y,point:d.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}else{const b=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let g=b,_=v-1;g<_;g+=m){if(c.fromBufferAttribute(h,g),u.fromBufferAttribute(h,g+1),Is.distanceSqToSegment(c,u,f,d)>l)continue;f.applyMatrix4(this.matrixWorld);const w=e.ray.origin.distanceTo(f);w<e.near||w>e.far||t.push({distance:w,point:d.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}class zs extends ma{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Fr extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Go=new lt,Qs=new Hr,br=new Jn,Sr=new z;class Os extends vt{constructor(e=new ot,t=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(i),br.radius+=r,e.ray.intersectsSphere(br)===!1)return;Go.copy(i).invert(),Qs.copy(e.ray).applyMatrix4(Go);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let x=f,p=m;x<p;x++){const h=c.getX(x);Sr.fromBufferAttribute(d,h),Vo(Sr,h,l,i,e,t,this)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,p=m;x<p;x++)Sr.fromBufferAttribute(d,x),Vo(Sr,x,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Vo(s,e,t,n,i,r,o){const a=Qs.distanceSqToPoint(s);if(a<t){const l=new z;Qs.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}class $r extends kt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class un{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const u=n[i],f=n[i+1]-u,m=(o-u)/f;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new _e:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new z,i=[],r=[],o=[],a=new z,l=new lt;for(let m=0;m<=e;m++){const x=m/e;i[m]=this.getTangentAt(x,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(gt(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,x))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(gt(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(i[x],m*x)),o[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ga extends un{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){const n=t||new _e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*u-m*d+this.aX,c=f*d+m*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class um extends ga{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function xa(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,m*=u,i(o,a,f,m)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Mr=new z,Fs=new xa,Ns=new xa,ks=new xa;class dm extends un{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Mr.subVectors(i[0],i[1]).add(i[0]),c=Mr);const d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Mr.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Mr),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(f),m),h=Math.pow(f.distanceToSquared(u),m);p<1e-4&&(p=1),x<1e-4&&(x=p),h<1e-4&&(h=p),Fs.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,x,p,h),Ns.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,x,p,h),ks.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,x,p,h)}else this.curveType==="catmullrom"&&(Fs.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Ns.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),ks.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(Fs.calc(l),Ns.calc(l),ks.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ho(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function hm(s,e){const t=1-s;return t*t*e}function fm(s,e){return 2*(1-s)*s*e}function pm(s,e){return s*s*e}function Gi(s,e,t,n){return hm(s,e)+fm(s,t)+pm(s,n)}function mm(s,e){const t=1-s;return t*t*t*e}function gm(s,e){const t=1-s;return 3*t*t*s*e}function xm(s,e){return 3*(1-s)*s*s*e}function vm(s,e){return s*s*s*e}function Vi(s,e,t,n,i){return mm(s,e)+gm(s,t)+xm(s,n)+vm(s,i)}class Bl extends un{constructor(e=new _e,t=new _e,n=new _e,i=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new _e){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vi(e,i.x,r.x,o.x,a.x),Vi(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ym extends un{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vi(e,i.x,r.x,o.x,a.x),Vi(e,i.y,r.y,o.y,a.y),Vi(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class va extends un{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t){const n=t||new _e;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _m extends un{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gl extends un{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Gi(e,i.x,r.x,o.x),Gi(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bm extends un{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Gi(e,i.x,r.x,o.x),Gi(e,i.y,r.y,o.y),Gi(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vl extends un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Ho(a,l.x,c.x,u.x,d.x),Ho(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new _e().fromArray(i))}return this}}var Hl=Object.freeze({__proto__:null,ArcCurve:um,CatmullRomCurve3:dm,CubicBezierCurve:Bl,CubicBezierCurve3:ym,EllipseCurve:ga,LineCurve:va,LineCurve3:_m,QuadraticBezierCurve:Gl,QuadraticBezierCurve3:bm,SplineCurve:Vl});class Sm extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);e.equals(t)||this.curves.push(new va(t,e))}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Hl[i.type]().fromJSON(i))}return this}}class ea extends Sm{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new va(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Gl(this.currentPoint.clone(),new _e(e,t),new _e(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Bl(this.currentPoint.clone(),new _e(e,t),new _e(n,i),new _e(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Vl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new ga(e,t,n,i,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ya extends ot{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=gt(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/t,d=new z,f=new _e,m=new z,x=new z,p=new z;let h=0,b=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:h=e[v+1].x-e[v].x,b=e[v+1].y-e[v].y,m.x=b*1,m.y=-h,m.z=b*0,p.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(p.x,p.y,p.z);break;default:h=e[v+1].x-e[v].x,b=e[v+1].y-e[v].y,m.x=b*1,m.y=-h,m.z=b*0,x.copy(m),m.x+=p.x,m.y+=p.y,m.z+=p.z,m.normalize(),l.push(m.x,m.y,m.z),p.copy(x)}for(let v=0;v<=t;v++){const g=n+v*u*i,_=Math.sin(g),S=Math.cos(g);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*_,d.y=e[w].y,d.z=e[w].x*S,o.push(d.x,d.y,d.z),f.x=v/t,f.y=w/(e.length-1),a.push(f.x,f.y);const R=l[3*w+0]*_,y=l[3*w+1],T=l[3*w+0]*S;c.push(R,y,T)}}for(let v=0;v<t;v++)for(let g=0;g<e.length-1;g++){const _=g+v*e.length,S=_,w=_+e.length,R=_+e.length+1,y=_+1;r.push(S,w,y),r.push(R,y,w)}this.setIndex(r),this.setAttribute("position",new yt(o,3)),this.setAttribute("uv",new yt(a,2)),this.setAttribute("normal",new yt(c,3))}static fromJSON(e){return new ya(e.points,e.segments,e.phiStart,e.phiLength)}}class Nr extends ea{constructor(e){super(e),this.uuid=cn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new ea().fromJSON(i))}return this}}const Mm={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Wl(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,d,f,m;if(n&&(r=Cm(s,e,r,t)),s.length>80*t){a=c=s[0],l=u=s[1];for(let x=t;x<i;x+=t)d=s[x],f=s[x+1],d<a&&(a=d),f<l&&(l=f),d>c&&(c=d),f>u&&(u=f);m=Math.max(c-a,u-l),m=m!==0?32767/m:0}return ji(r,o,t,a,l,m,0),o}};function Wl(s,e,t,n,i){let r,o;if(i===Um(s,e,t,n)>0)for(r=e;r<t;r+=n)o=Wo(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=Wo(r,s[r],s[r+1],o);return o&&jr(o,o.next)&&(Zi(o),o=o.next),o}function Yn(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(jr(t,t.next)||ut(t.prev,t,t.next)===0)){if(Zi(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ji(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Im(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Em(s,n,i,r):wm(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),Zi(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Tm(Yn(s),e,t),ji(s,e,t,n,i,r,2)):o===2&&Am(s,e,t,n,i,r):ji(Yn(s),e,t,n,i,r,1);break}}}function wm(s){const e=s.prev,t=s,n=s.next;if(ut(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=i<r?i<o?i:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,f=i>r?i>o?i:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c;let x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=f&&x.y>=d&&x.y<=m&&vi(i,a,r,l,o,c,x.x,x.y)&&ut(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Em(s,e,t,n){const i=s.prev,r=s,o=s.next;if(ut(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,u=i.y,d=r.y,f=o.y,m=a<l?a<c?a:c:l<c?l:c,x=u<d?u<f?u:f:d<f?d:f,p=a>l?a>c?a:c:l>c?l:c,h=u>d?u>f?u:f:d>f?d:f,b=ta(m,x,e,t,n),v=ta(p,h,e,t,n);let g=s.prevZ,_=s.nextZ;for(;g&&g.z>=b&&_&&_.z<=v;){if(g.x>=m&&g.x<=p&&g.y>=x&&g.y<=h&&g!==i&&g!==o&&vi(a,u,l,d,c,f,g.x,g.y)&&ut(g.prev,g,g.next)>=0||(g=g.prevZ,_.x>=m&&_.x<=p&&_.y>=x&&_.y<=h&&_!==i&&_!==o&&vi(a,u,l,d,c,f,_.x,_.y)&&ut(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;g&&g.z>=b;){if(g.x>=m&&g.x<=p&&g.y>=x&&g.y<=h&&g!==i&&g!==o&&vi(a,u,l,d,c,f,g.x,g.y)&&ut(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;_&&_.z<=v;){if(_.x>=m&&_.x<=p&&_.y>=x&&_.y<=h&&_!==i&&_!==o&&vi(a,u,l,d,c,f,_.x,_.y)&&ut(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Tm(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!jr(i,r)&&ql(i,n,n.next,r)&&Yi(i,r)&&Yi(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Zi(n),Zi(n.next),n=s=r),n=n.next}while(n!==s);return Yn(n)}function Am(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fm(o,a)){let l=Xl(o,a);o=Yn(o,o.next),l=Yn(l,l.next),ji(o,e,t,n,i,r,0),ji(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Cm(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Wl(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Om(c));for(i.sort(Lm),r=0;r<i.length;r++)t=Pm(i[r],t);return t}function Lm(s,e){return s.x-e.x}function Pm(s,e){const t=Rm(s,e);if(!t)return e;const n=Xl(t,s);return Yn(n,n.next),Yn(t,t.next)}function Rm(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let u=1/0,d;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&vi(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),Yi(t,s)&&(d<u||d===u&&(t.x>i.x||t.x===i.x&&Dm(i,t)))&&(i=t,u=d)),t=t.next;while(t!==a);return i}function Dm(s,e){return ut(s.prev,s,e.prev)<0&&ut(e.next,s,s.next)<0}function Im(s,e,t,n){let i=s;do i.z===0&&(i.z=ta(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,zm(i)}function zm(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function ta(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Om(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function vi(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Fm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Nm(s,e)&&(Yi(s,e)&&Yi(e,s)&&km(s,e)&&(ut(s.prev,s,e.prev)||ut(s,e.prev,e))||jr(s,e)&&ut(s.prev,s,s.next)>0&&ut(e.prev,e,e.next)>0)}function ut(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function jr(s,e){return s.x===e.x&&s.y===e.y}function ql(s,e,t,n){const i=Er(ut(s,e,t)),r=Er(ut(s,e,n)),o=Er(ut(t,n,s)),a=Er(ut(t,n,e));return!!(i!==r&&o!==a||i===0&&wr(s,t,e)||r===0&&wr(s,n,e)||o===0&&wr(t,s,n)||a===0&&wr(t,e,n))}function wr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Er(s){return s>0?1:s<0?-1:0}function Nm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&ql(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Yi(s,e){return ut(s.prev,s,s.next)<0?ut(s,e,s.next)>=0&&ut(s,s.prev,e)>=0:ut(s,e,s.prev)<0||ut(s,s.next,e)<0}function km(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Xl(s,e){const t=new na(s.i,s.x,s.y),n=new na(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Wo(s,e,t,n){const i=new na(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Zi(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function na(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Um(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class bi{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return bi.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];qo(e),Xo(n,e);let o=e.length;t.forEach(qo);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Xo(n,t[l]);const a=Mm.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function qo(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Xo(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class _a extends ot{constructor(e=new Nr([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new yt(i,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:m-.1,p=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3;const b=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Bm;let g,_=!1,S,w,R,y;b&&(g=b.getSpacedPoints(u),_=!0,f=!1,S=b.computeFrenetFrames(u,!1),w=new z,R=new z,y=new z),f||(h=0,m=0,x=0,p=0);const T=a.extractPoints(c);let P=T.shape;const N=T.holes;if(!bi.isClockWise(P)){P=P.reverse();for(let Q=0,K=N.length;Q<K;Q++){const ge=N[Q];bi.isClockWise(ge)&&(N[Q]=ge.reverse())}}const I=bi.triangulateShape(P,N),D=P;for(let Q=0,K=N.length;Q<K;Q++){const ge=N[Q];P=P.concat(ge)}function U(Q,K,ge){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().multiplyScalar(ge).add(Q)}const B=P.length,Y=I.length;function j(Q,K,ge){let Ee,xe,ke;const Le=Q.x-K.x,ue=Q.y-K.y,De=ge.x-Q.x,Oe=ge.y-Q.y,L=Le*Le+ue*ue,M=Le*Oe-ue*De;if(Math.abs(M)>Number.EPSILON){const J=Math.sqrt(L),le=Math.sqrt(De*De+Oe*Oe),ae=K.x-ue/J,de=K.y+Le/J,F=ge.x-Oe/le,te=ge.y+De/le,ee=((F-ae)*Oe-(te-de)*De)/(Le*Oe-ue*De);Ee=ae+Le*ee-Q.x,xe=de+ue*ee-Q.y;const Me=Ee*Ee+xe*xe;if(Me<=2)return new _e(Ee,xe);ke=Math.sqrt(Me/2)}else{let J=!1;Le>Number.EPSILON?De>Number.EPSILON&&(J=!0):Le<-Number.EPSILON?De<-Number.EPSILON&&(J=!0):Math.sign(ue)===Math.sign(Oe)&&(J=!0),J?(Ee=-ue,xe=Le,ke=Math.sqrt(L)):(Ee=Le,xe=ue,ke=Math.sqrt(L/2))}return new _e(Ee/ke,xe/ke)}const oe=[];for(let Q=0,K=D.length,ge=K-1,Ee=Q+1;Q<K;Q++,ge++,Ee++)ge===K&&(ge=0),Ee===K&&(Ee=0),oe[Q]=j(D[Q],D[ge],D[Ee]);const ie=[];let Z,X=oe.concat();for(let Q=0,K=N.length;Q<K;Q++){const ge=N[Q];Z=[];for(let Ee=0,xe=ge.length,ke=xe-1,Le=Ee+1;Ee<xe;Ee++,ke++,Le++)ke===xe&&(ke=0),Le===xe&&(Le=0),Z[Ee]=j(ge[Ee],ge[ke],ge[Le]);ie.push(Z),X=X.concat(Z)}for(let Q=0;Q<h;Q++){const K=Q/h,ge=m*Math.cos(K*Math.PI/2),Ee=x*Math.sin(K*Math.PI/2)+p;for(let xe=0,ke=D.length;xe<ke;xe++){const Le=U(D[xe],oe[xe],Ee);be(Le.x,Le.y,-ge)}for(let xe=0,ke=N.length;xe<ke;xe++){const Le=N[xe];Z=ie[xe];for(let ue=0,De=Le.length;ue<De;ue++){const Oe=U(Le[ue],Z[ue],Ee);be(Oe.x,Oe.y,-ge)}}}const se=x+p;for(let Q=0;Q<B;Q++){const K=f?U(P[Q],X[Q],se):P[Q];_?(R.copy(S.normals[0]).multiplyScalar(K.x),w.copy(S.binormals[0]).multiplyScalar(K.y),y.copy(g[0]).add(R).add(w),be(y.x,y.y,y.z)):be(K.x,K.y,0)}for(let Q=1;Q<=u;Q++)for(let K=0;K<B;K++){const ge=f?U(P[K],X[K],se):P[K];_?(R.copy(S.normals[Q]).multiplyScalar(ge.x),w.copy(S.binormals[Q]).multiplyScalar(ge.y),y.copy(g[Q]).add(R).add(w),be(y.x,y.y,y.z)):be(ge.x,ge.y,d/u*Q)}for(let Q=h-1;Q>=0;Q--){const K=Q/h,ge=m*Math.cos(K*Math.PI/2),Ee=x*Math.sin(K*Math.PI/2)+p;for(let xe=0,ke=D.length;xe<ke;xe++){const Le=U(D[xe],oe[xe],Ee);be(Le.x,Le.y,d+ge)}for(let xe=0,ke=N.length;xe<ke;xe++){const Le=N[xe];Z=ie[xe];for(let ue=0,De=Le.length;ue<De;ue++){const Oe=U(Le[ue],Z[ue],Ee);_?be(Oe.x,Oe.y+g[u-1].y,g[u-1].x+ge):be(Oe.x,Oe.y,d+ge)}}}ce(),he();function ce(){const Q=i.length/3;if(f){let K=0,ge=B*K;for(let Ee=0;Ee<Y;Ee++){const xe=I[Ee];fe(xe[2]+ge,xe[1]+ge,xe[0]+ge)}K=u+h*2,ge=B*K;for(let Ee=0;Ee<Y;Ee++){const xe=I[Ee];fe(xe[0]+ge,xe[1]+ge,xe[2]+ge)}}else{for(let K=0;K<Y;K++){const ge=I[K];fe(ge[2],ge[1],ge[0])}for(let K=0;K<Y;K++){const ge=I[K];fe(ge[0]+B*u,ge[1]+B*u,ge[2]+B*u)}}n.addGroup(Q,i.length/3-Q,0)}function he(){const Q=i.length/3;let K=0;H(D,K),K+=D.length;for(let ge=0,Ee=N.length;ge<Ee;ge++){const xe=N[ge];H(xe,K),K+=xe.length}n.addGroup(Q,i.length/3-Q,1)}function H(Q,K){let ge=Q.length;for(;--ge>=0;){const Ee=ge;let xe=ge-1;xe<0&&(xe=Q.length-1);for(let ke=0,Le=u+h*2;ke<Le;ke++){const ue=B*ke,De=B*(ke+1),Oe=K+Ee+ue,L=K+xe+ue,M=K+xe+De,J=K+Ee+De;Te(Oe,L,M,J)}}}function be(Q,K,ge){l.push(Q),l.push(K),l.push(ge)}function fe(Q,K,ge){pe(Q),pe(K),pe(ge);const Ee=i.length/3,xe=v.generateTopUV(n,i,Ee-3,Ee-2,Ee-1);Re(xe[0]),Re(xe[1]),Re(xe[2])}function Te(Q,K,ge,Ee){pe(Q),pe(K),pe(Ee),pe(K),pe(ge),pe(Ee);const xe=i.length/3,ke=v.generateSideWallUV(n,i,xe-6,xe-3,xe-2,xe-1);Re(ke[0]),Re(ke[1]),Re(ke[3]),Re(ke[1]),Re(ke[2]),Re(ke[3])}function pe(Q){i.push(l[Q*3+0]),i.push(l[Q*3+1]),i.push(l[Q*3+2])}function Re(Q){r.push(Q.x),r.push(Q.y)}}}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gm(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Hl[i.type]().fromJSON(i)),new _a(n,e.options)}}const Bm={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new _e(r,o),new _e(a,l),new _e(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],f=e[i*3],m=e[i*3+1],x=e[i*3+2],p=e[r*3],h=e[r*3+1],b=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new _e(o,1-l),new _e(c,1-d),new _e(f,1-x),new _e(p,1-b)]:[new _e(a,1-l),new _e(u,1-d),new _e(m,1-x),new _e(h,1-b)]}};function Gm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class at extends ot{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],d=new z,f=new z,m=[],x=[],p=[],h=[];for(let b=0;b<=n;b++){const v=[],g=b/n;let _=0;b==0&&o==0?_=.5/t:b==n&&l==Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const w=S/t;d.x=-e*Math.cos(i+w*r)*Math.sin(o+g*a),d.y=e*Math.cos(o+g*a),d.z=e*Math.sin(i+w*r)*Math.sin(o+g*a),x.push(d.x,d.y,d.z),f.copy(d).normalize(),p.push(f.x,f.y,f.z),h.push(w+_,1-g),v.push(c++)}u.push(v)}for(let b=0;b<n;b++)for(let v=0;v<t;v++){const g=u[b][v+1],_=u[b][v],S=u[b+1][v],w=u[b+1][v+1];(b!==0||o>0)&&m.push(g,_,w),(b!==n-1||l<Math.PI)&&m.push(_,S,w)}this.setIndex(m),this.setAttribute("position",new yt(x,3)),this.setAttribute("normal",new yt(p,3)),this.setAttribute("uv",new yt(h,2))}static fromJSON(e){return new at(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Vm extends ot{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,i=new z,r=new z;if(e.index!==null){const o=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){const d=l[c],f=d.start,m=d.count;for(let x=f,p=f+m;x<p;x+=3)for(let h=0;h<3;h++){const b=a.getX(x+h),v=a.getX(x+(h+1)%3);i.fromBufferAttribute(o,b),r.fromBufferAttribute(o,v),$o(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){const u=3*a+c,d=3*a+(c+1)%3;i.fromBufferAttribute(o,u),r.fromBufferAttribute(o,d),$o(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new yt(t,3))}}}function $o(s,e,t){const n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}class Ji extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class kn extends Ln{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $e(16777215),this.specular=new $e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=la,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const Gr={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Hm{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){const m=c[d],x=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null}}}const Wm=new Hm;class Yr{constructor(e){this.manager=e!==void 0?e:Wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}const gn={};class qm extends Error{constructor(e,t){super(e),this.response=t}}class Xm extends Yr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Gr.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(gn[e]!==void 0){gn[e].push({onLoad:t,onProgress:n,onError:i});return}gn[e]=[],gn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=gn[e],d=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),m=f?parseInt(f):0,x=m!==0;let p=0;const h=new ReadableStream({start(b){v();function v(){d.read().then(({done:g,value:_})=>{if(g)b.close();else{p+=_.byteLength;const S=new ProgressEvent("progress",{lengthComputable:x,loaded:p,total:m});for(let w=0,R=u.length;w<R;w++){const y=u[w];y.onProgress&&y.onProgress(S)}b.enqueue(_),v()}})}}});return new Response(h)}else throw new qm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,m=new TextDecoder(f);return c.arrayBuffer().then(x=>m.decode(x))}}}).then(c=>{Gr.add(e,c);const u=gn[e];delete gn[e];for(let d=0,f=u.length;d<f;d++){const m=u[d];m.onLoad&&m.onLoad(c)}}).catch(c=>{const u=gn[e];if(u===void 0)throw this.manager.itemError(e),c;delete gn[e];for(let d=0,f=u.length;d<f;d++){const m=u[d];m.onError&&m.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class $m extends Yr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Gr.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=$i("img");function l(){u(),Gr.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(d){u(),i&&i(d),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class ft extends Yr{constructor(e){super(e)}load(e,t,n,i){const r=new kt,o=new $m(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Zr extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class jm extends Zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DefaultUp),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Us=new lt,jo=new z,Yo=new z;class $l{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fa,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;jo.setFromMatrixPosition(e.matrixWorld),t.position.copy(jo),Yo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yo),t.updateMatrixWorld(),Us.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Us),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Us)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Zo=new lt,zi=new z,Bs=new z;class Ym extends $l{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zi.setFromMatrixPosition(e.matrixWorld),n.position.copy(zi),Bs.copy(n.position),Bs.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Bs),n.updateMatrixWorld(),i.makeTranslation(-zi.x,-zi.y,-zi.z),Zo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zo)}}class Hi extends Zr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ym}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Zm extends $l{constructor(){super(new Ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jm extends Zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DefaultUp),this.updateMatrix(),this.target=new vt,this.shadow=new Zm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Jr extends Zr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Km extends ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class ba{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jo(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Jo();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Jo(){return(typeof performance>"u"?Date:performance).now()}class ia extends cm{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}class Kr{constructor(e,t,n=0,i=1/0){this.ray=new Hr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return ra(e,this,n,t),n.sort(Ko),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)ra(e[i],this,n,t);return n.sort(Ko),n}}function Ko(s,e){return s.distance-e.distance}function ra(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){const i=s.children;for(let r=0,o=i.length;r<o;r++)ra(i[r],e,t,!0)}}class Qo{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(gt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const el=new z,Tr=new z;class Qm{constructor(e=new z,t=new z){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){el.subVectors(e,this.start),Tr.subVectors(this.end,this.start);const n=Tr.dot(Tr);let r=Tr.dot(el)/n;return t&&(r=gt(r,0,1)),r}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class eg{constructor(){this.type="ShapePath",this.color=new $e,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new ea,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(b){const v=[];for(let g=0,_=b.length;g<_;g++){const S=b[g],w=new Nr;w.curves=S.curves,v.push(w)}return v}function n(b,v){const g=v.length;let _=!1;for(let S=g-1,w=0;w<g;S=w++){let R=v[S],y=v[w],T=y.x-R.x,P=y.y-R.y;if(Math.abs(P)>Number.EPSILON){if(P<0&&(R=v[w],T=-T,y=v[S],P=-P),b.y<R.y||b.y>y.y)continue;if(b.y===R.y){if(b.x===R.x)return!0}else{const N=P*(b.x-R.x)-T*(b.y-R.y);if(N===0)return!0;if(N<0)continue;_=!_}}else{if(b.y!==R.y)continue;if(y.x<=b.x&&b.x<=R.x||R.x<=b.x&&b.x<=y.x)return!0}}return _}const i=bi.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l;const c=[];if(r.length===1)return a=r[0],l=new Nr,l.curves=a.curves,c.push(l),c;let u=!i(r[0].getPoints());u=e?!u:u;const d=[],f=[];let m=[],x=0,p;f[x]=void 0,m[x]=[];for(let b=0,v=r.length;b<v;b++)a=r[b],p=a.getPoints(),o=i(p),o=e?!o:o,o?(!u&&f[x]&&x++,f[x]={s:new Nr,p},f[x].s.curves=a.curves,u&&x++,m[x]=[]):m[x].push({h:a,p:p[0]});if(!f[0])return t(r);if(f.length>1){let b=!1,v=0;for(let g=0,_=f.length;g<_;g++)d[g]=[];for(let g=0,_=f.length;g<_;g++){const S=m[g];for(let w=0;w<S.length;w++){const R=S[w];let y=!0;for(let T=0;T<f.length;T++)n(R.p,f[T].p)&&(g!==T&&v++,y?(y=!1,d[T].push(R)):b=!0);y&&d[g].push(R)}}v>0&&b===!1&&(m=d)}let h;for(let b=0,v=f.length;b<v;b++){l=f[b].s,c.push(l),h=m[b];for(let g=0,_=h.length;g<_;g++)l.holes.push(h[g].h)}return c}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oa);const tg="https://gis.ngdc.noaa.gov/arcgis/rest/services/DEM_mosaics/DEM_global_mosaic/ImageServer/exportImage";function ng({planet:s,camera:e,enabled:t,status:n}){const i=new ft,r=new z,o={regionalRelief:{value:null},regionalBounds:{value:new tt},regionalOpacity:{value:0}},a=new Map;let l="",c="",u="",d=0,f=0,m=0,x=!1;const p=s.material;p.onBeforeCompile=v=>{Object.assign(v.uniforms,o),v.fragmentShader=`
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
        `)};function h(v,g){a.delete(v),a.set(v,g),o.regionalRelief.value=g.texture,o.regionalBounds.value.copy(g.bounds),o.regionalOpacity.value=.93,c=v,n.textContent=`Regional detail · NOAA · ~${g.arcseconds}″ display sampling`}function b(){const v=performance.now();if(v-f<200)return;f=v,s.worldToLocal(r.copy(e.position));const g=r.length()/.11;if(!t()||!p.visible||g>=1.85){l="",c&&(o.regionalOpacity.value=0,n.textContent="",c=""),n.textContent&&!c&&(n.textContent="");return}const _=g<1.27?5:g<1.55?15:45,S=Ni.radToDeg(Math.atan2(-r.z,r.x)),w=Ni.radToDeg(Math.asin(r.y/r.length())),R=_/2,y=Ni.clamp(Math.round(S/R)*R-R,-180,180-_),T=Ni.clamp(Math.round(w/R)*R-R,-90,90-_),P=`${_}/${y}/${T}`;if(l!==P&&(d=0),l=P,c===P){n.textContent=`Regional detail · NOAA · ~${a.get(P).arcseconds}″ display sampling`;return}const N=a.get(P);if(N){h(P,N);return}if(u||v<d||v<m)return;const V=1200,I=new URLSearchParams({bbox:[y,T,y+_,T+_].join(","),bboxSR:"4326",imageSR:"4326",size:`${V},${V}`,format:"jpg",renderingRule:JSON.stringify({rasterFunction:"ColorHillshade"}),f:"image"});u=P,m=v+1100,n.textContent="Loading regional NOAA relief…",i.load(`${tg}?${I}`,D=>{if(u="",x){D.dispose();return}const U={texture:D,arcseconds:_*3600/V,bounds:new tt((y+180)/360,(T+90)/180,_/360,_/180)};for(a.set(P,U),l===P&&t()&&p.visible&&h(P,U);a.size>8;){const B=[...a.keys()].find(Y=>Y!==c);a.get(B).texture.dispose(),a.delete(B)}},void 0,()=>{u="",!x&&l===P&&(d=performance.now()+2e4,n.textContent="Regional map unavailable. Using global relief.")})}return{update:b,dispose(){x=!0,a.forEach(({texture:v})=>v.dispose()),a.clear()}}}function jl({id:s,label:e,panels:t,actions:n=[],clearLabel:i="Globe",clearTitle:r="Hide windows to explore the globe"}){const o=document.createElement("div");o.id=s,o.innerHTML=`<nav class="earth-window-dock" aria-label="${e}">
        ${t.map(({key:m,label:x})=>`<button type="button" data-open="${m}">${x}</button>`).join("")}
        ${n.map(({key:m,label:x,title:p})=>`<button type="button" data-action="${m}" title="${p}">${x}</button>`).join("")}
        <button type="button" data-clear title="${r}">${i}</button>
        <button type="button" data-reset title="Restore window positions" aria-label="Reset window positions">↺</button>
    </nav>`;const a=new AbortController,l={signal:a.signal},c=[];let u=251;function d({key:m,title:x,side:p=m}){const h=document.createElement("section");h.className=`earth-window earth-window-${p}`,h.setAttribute("aria-label",x),h.innerHTML=`<header><span tabindex="0" role="button" class="earth-window-handle" title="Click to expand or minimise; drag to move">${x}</span><button data-close aria-label="Close ${x}" title="Close panel">×</button></header><div class="earth-window-body"></div>`,o.append(h);const b=h.querySelector(".earth-window-body"),v=h.querySelector(".earth-window-handle"),g=h.querySelector("[data-close]"),_=()=>{var U;(U=D.onHide)==null||U.call(D)},S=o.querySelector(`[data-open="${m}"]`),w=()=>{const U=String(!h.hidden&&!b.hidden);S.setAttribute("aria-expanded",U),v.setAttribute("aria-expanded",U)},R=()=>{h.hidden=!0,_(),w()},y=()=>{var U;innerWidth<900&&c.forEach(B=>{B.panel!==h&&B.hide()}),h.hidden=!1,b.hidden=!1,h.style.zIndex=String(++u),w(),(U=D.onShow)==null||U.call(D)};h.addEventListener("pointerdown",()=>{h.style.zIndex=String(++u)},l);const T=()=>{b.hidden=!0,_(),w()};g.onclick=U=>{U.stopPropagation(),R(),S.focus()};let P=!1;const N=()=>{b.hidden?y():T()};h.querySelector("header").addEventListener("click",U=>{if(!U.target.closest("button")){if(P){P=!1;return}N()}},l),S.onclick=()=>{!h.hidden&&!b.hidden?R():y()};const V=(U,B)=>{const Y=Math.max(8,Math.min(U,innerWidth-h.offsetWidth-8)),j=Math.max(8,Math.min(B,innerHeight-150));Object.assign(h.style,{left:`${Y}px`,top:`${j}px`,right:"auto",maxHeight:`${innerHeight-j-110}px`})};let I=null;v.addEventListener("pointerdown",U=>{if(U.button!==0)return;P=!1;const B=h.getBoundingClientRect();I={id:U.pointerId,x:U.clientX,y:U.clientY,left:B.left,top:B.top},v.setPointerCapture(U.pointerId)},l),v.addEventListener("pointermove",U=>{if(I&&I.id===U.pointerId){const B=U.clientX-I.x,Y=U.clientY-I.y;Math.hypot(B,Y)>5&&(P=!0),P&&V(I.left+B,I.top+Y)}},l);for(const U of["pointerup","pointercancel","lostpointercapture"])v.addEventListener(U,()=>{I=null},l);v.addEventListener("keydown",U=>{if(U.key==="Enter"||U.key===" "){U.preventDefault(),N();return}if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(U.key))return;U.preventDefault();const B=h.getBoundingClientRect();V(B.left+(U.key==="ArrowRight"?20:U.key==="ArrowLeft"?-20:0),B.top+(U.key==="ArrowDown"?20:U.key==="ArrowUp"?-20:0))},l),window.addEventListener("resize",()=>{if(!h.hidden){const U=h.getBoundingClientRect();V(U.left,U.top)}},l);const D={panel:h,body:b,show:y,hide:R,sync:w,onHide:null,onShow:null};return h.hidden=!0,c.push(D),w(),D}const f=Object.fromEntries(t.map(m=>[m.key,d(m)]));return o.querySelector("[data-clear]").onclick=()=>c.forEach(m=>m.hide()),o.querySelector("[data-reset]").onclick=()=>c.forEach(m=>{m.panel.style.cssText=""}),window.addEventListener("keydown",m=>{m.key==="Escape"&&!document.querySelector("dialog[open]")&&c.forEach(x=>x.hide())},l),document.body.append(o),{root:o,panels:f,dispose(){a.abort(),o.remove()}}}function ig(){const s=jl({id:"earth-workspace",label:"Earth windows",panels:[{key:"layers",label:"☷ Layers",title:"Earth layers"},{key:"details",label:"▤ Details",title:"Research & events"}]}),{layers:e,details:t}=s.panels,n={...s,layers:e.panel,layerHost:e.body,detailHost:t.body,onHideDetails:()=>{},showDetails(){t.show(),t.body.scrollTop=0}};return t.onHide=()=>n.onHideDetails(),n}const rg={"17,17,17":0,"14,0,14":1,"28,0,28":2,"50,0,50":3,"64,0,64":4,"78,0,78":5,"99,0,99":6,"113,0,113":7,"135,0,135":8,"149,0,149":9,"163,0,163":10,"184,0,184":11,"198,0,198":12,"220,0,220":13,"234,0,234":14,"248,0,248":15,"241,0,255":16,"227,0,255":17,"205,0,255":18,"191,0,255":19,"177,0,255":20,"156,0,255":21,"142,0,255":22,"127,0,255":23,"106,0,255":24,"92,0,255":25,"71,0,255":26,"57,0,255":27,"42,0,255":28,"21,0,255":29,"7,0,255":30,"0,16,255":31,"0,33,255":32,"0,49,255":33,"0,74,255":34,"0,90,255":35,"0,115,255":36,"0,132,255":37,"0,148,255":38,"0,173,255":39,"0,189,255":40,"0,206,255":41,"0,230,255":42,"0,247,255":43,"0,250,241":44,"0,246,227":45,"0,241,212":46,"0,234,191":47,"0,229,177":48,"0,222,156":49,"0,217,142":50,"0,212,127":51,"0,205,106":52,"0,201,92":53,"0,194,71":54,"0,189,57":55,"0,184,42":56,"0,177,21":57,"0,172,7":58,"15,175,0":59,"30,180,0":60,"45,185,0":61,"68,193,0":62,"83,198,0":63,"98,203,0":64,"120,210,0":65,"135,215,0":66,"158,223,0":67,"173,228,0":68,"188,233,0":69,"210,240,0":70,"225,245,0":71,"248,253,0":72,"255,248,0":73,"255,234,0":74,"255,212,0":75,"255,198,0":76,"255,177,0":77,"255,163,0":78,"255,149,0":79,"255,127,0":80,"255,113,0":81,"255,99,0":82,"255,78,0":83,"255,64,0":84,"255,42,0":85,"255,28,0":86,"255,14,0":87,"255,9,9":88,"255,26,26":89,"255,51,51":90,"255,68,68":91,"255,85,85":92,"255,111,111":93,"255,128,128":94,"255,153,153":95,"255,170,170":96,"255,187,187":97,"255,213,213":98,"255,230,230":99,"255,255,255":100},tl="https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi",nl="GHRSST_L4_MUR_Sea_Ice_Concentration",il={SERVICE:"WMS",VERSION:"1.1.1"},sg=new Map(Object.entries(rg).map(([s,e])=>{const[t,n,i]=s.split(",").map(Number);return[t<<16|n<<8|i,e]}));async function ag(s,e){var h;const t=new URLSearchParams({...il,REQUEST:"GetCapabilities"}),n=await fetch(`${tl}?${t}`,{signal:e,cache:"no-store"});if(!n.ok)throw new Error("Sea ice catalogue unavailable");const r=[...new DOMParser().parseFromString(await n.text(),"application/xml").getElementsByTagName("Layer")].find(b=>{var v;return((v=b.querySelector(":scope > Name"))==null?void 0:v.textContent)===nl}),o=(h=r==null?void 0:r.querySelector('Extent[name="time"]'))==null?void 0:h.getAttribute("default");if(!o||!/^\d{4}-\d{2}-\d{2}$/.test(o))throw new Error("Sea ice date unavailable");if(o===s)return{date:o};const a=new URLSearchParams({...il,REQUEST:"GetMap",SRS:"EPSG:4326",BBOX:"-180,-90,180,90",WIDTH:"2048",HEIGHT:"1024",FORMAT:"image/png",TRANSPARENT:"TRUE",LAYERS:nl,STYLES:"",TIME:o}),l=await fetch(`${tl}?${a}`,{signal:e});if(!l.ok)throw new Error("Sea ice image unavailable");const c=await createImageBitmap(await l.blob()),u=document.createElement("canvas");u.width=c.width,u.height=c.height;const d=u.getContext("2d",{willReadFrequently:!0});d.drawImage(c,0,0),c.close();const f=d.getImageData(0,0,u.width,u.height),m=f.data;let x=!1,p=!1;for(let b=0;b<m.length;b+=4){const v=m[b]<<16|m[b+1]<<8|m[b+2],g=m[b+3]?sg.get(v)??0:0,_=g>=15?Math.round(g*2.55):0;m[b]=m[b+1]=m[b+2]=_,m[b+3]=255,_&&(b/4<u.width*u.height/2?x=!0:p=!0)}if(!x||!p)throw new Error("Sea ice map missing polar coverage");return d.putImageData(f,0,0),{date:o,texture:new $r(u)}}const Yl="https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi",Zl=["GOES-East_ABI_Band13_Clean_Infrared","GOES-West_ABI_Band13_Clean_Infrared","Himawari_AHI_Band13_Clean_Infrared"],rl=10*60*1e3;async function og(s){const e=await fetch(`${Yl}?SERVICE=WMS&REQUEST=GetCapabilities&VERSION=1.1.1`,{signal:s,cache:"no-store"});if(!e.ok)throw new Error("Satellite catalogue unavailable");const n=[...new DOMParser().parseFromString(await e.text(),"application/xml").getElementsByTagName("Layer")],i=Zl.map(o=>{var c;const a=n.find(u=>{var d;return((d=u.querySelector(":scope > Name"))==null?void 0:d.textContent)===o}),l=(c=a==null?void 0:a.querySelector('Extent[name="time"]'))==null?void 0:c.textContent;if(!l)throw new Error("Satellite timestamps unavailable");return l.trim().split(",").map(u=>{const[d,f]=u.split("/");return[Date.parse(d),Date.parse(f??d)]}).filter(([u,d])=>Number.isFinite(u)&&Number.isFinite(d))});if(i.some(o=>!o.length))throw new Error("Satellite timestamps unavailable");const r=Math.min(...i.map(o=>Math.max(...o.map(([,a])=>a))));for(let o=r;o>=r-24*60*60*1e3;o-=rl)if(i.every(a=>a.some(([l,c])=>o>=l&&o<=c&&(o-l)%rl===0)))return new Date(o).toISOString().replace(".000Z","Z");throw new Error("No recent shared satellite observation")}const lg=[{workspace:"mtg_fd",layer:"mtg_fd:ir105_hrfi",style:"mtg_fd:mtg_fd_ir105_hrfi_grayscale",interval:10},{workspace:"msg_iodc",layer:"msg_iodc:ir108",style:"",interval:15}];async function Jl(s,e,t,n){const i=await fetch(s,{signal:e});if(!i.ok)throw new Error("Satellite image unavailable");const r=await createImageBitmap(await i.blob()),o=document.createElement("canvas");o.width=t,o.height=n;const a=o.getContext("2d",{willReadFrequently:!0});return a.drawImage(r,0,0,t,n),r.close(),{canvas:o,ctx:a,pixels:a.getImageData(0,0,t,n)}}async function cg(s,e,t,n,i){const r=s.interval*6e4,o=new Date(Math.floor(Date.parse(e)/r)*r).toISOString(),a=new URLSearchParams({SERVICE:"WMS",REQUEST:"GetMap",VERSION:"1.1.1",SRS:"EPSG:4326",BBOX:"-180,-90,180,90",WIDTH:"1024",HEIGHT:"512",FORMAT:"image/png",TRANSPARENT:"TRUE",LAYERS:s.layer,STYLES:s.style,TIME:o}),l=`https://view.eumetsat.int/geoserver/${s.workspace}/wms?${a}`;return(await Jl(l,t,n,i)).pixels.data}async function ug(s,e){const i=new URLSearchParams({SERVICE:"WMS",REQUEST:"GetMap",VERSION:"1.1.1",SRS:"EPSG:4326",BBOX:"-180,-90,180,90",WIDTH:String(2048),HEIGHT:String(1024),FORMAT:"image/png",TRANSPARENT:"TRUE",LAYERS:Zl.join(","),STYLES:",,",TIME:s}),r=AbortSignal.any([e,AbortSignal.timeout(11e3)]),[{canvas:o,ctx:a,pixels:l},c]=await Promise.all([Jl(`${Yl}?${i}`,e,2048,1024),Promise.allSettled(lg.map(x=>cg(x,s,r,2048,1024)))]),u=c.filter(x=>x.status==="fulfilled").map(x=>x.value);let d=!1,f=0;for(let x=0;x<l.data.length;x+=4){const h=l.data[x+3]>12?null:u.find(_=>_[x+3]>80);h&&f++;const b=h||l.data,v=.299*b[x]+.587*b[x+1]+.114*b[x+2],g=Math.max(0,Math.min(240,(v-(h?42:85))*(h?1.45:1.85)))*b[x+3]/255;l.data[x]=l.data[x+1]=l.data[x+2]=255,l.data[x+3]=g,g>1&&(d=!0)}if(!d)throw new Error("Satellite image contains no coverage");a.putImageData(l,0,0);const m=new $r(o);return m.userData.meteosat=f>0,m}const Ar=[{city:"Graz · Austria",lon:15.44,lat:47.07,type:"Invited talk",date:"3 November 2026",title:"A song of ice and fire: From Snowball Earth to Venus",image:"img/news_Graz2026.png",credit:"Graz during the visit. Photograph supplied by Michaël Pons.",text:"Invited talk at the University of Graz, followed by discussions with the geoscience team on ocean–climate connections, paleoclimate and high-pressure metamorphism. Thank you to Menno Fraters and the Graz team for the invitation.",links:[["Visit recap","files/news.html#graz-talk-2026"]]},{city:"Lisbon · Portugal",lon:-9.14,lat:38.72,type:"Conference",date:"September 2025",title:"GeoMOD 2025",image:"https://blogs.egu.eu/wp-content/uploads/sites/32/2025/10/IMG_9496-1024x768.webp",credit:"GeoMOD 2025 participants. Photo: GeoMOD 2025 team; source: EGU Geodynamics Blog.",text:"I presented “Numerical modeling of subduction and rift network connectivity on Earth and Venus” and convened and chaired the Earthsystems, Biogeodynamics and Planetary tectonics session.",links:[["Meeting recap","https://blogs.egu.eu/divisions/gd/2025/11/05/geomod-2025-lisbon-edition/"],["My news entry","files/news.html#geomod-lisbon-2025"]]},{city:"Berlin · Germany",lon:13.405,lat:52.52,type:"Teaching",date:"21–28 September 2026",title:"Planetary Science Summer School · Freie Universität Berlin",image:"img/outreach-planetary-school-2026.png",credit:"School poster supplied by the organisers. Illustration credit on poster: ChatGPT.",text:"I taught Geodynamic World Builder alongside Yijun Wang at the Computational Planetary Science Summer School, connecting numerical tools with regional and global geodynamic modelling.",links:[["School programme","https://geodynchic.userpage.fu-berlin.de/SummerSchool2026/"],["Teaching overview","files/outreach.html#planetary-school"]]},{city:"Potsdam · Germany",lon:13.06,lat:52.4,type:"Teaching",date:"26 September–2 October 2025",title:"Geodynamic Modelling Block Course · University of Potsdam & GFZ",image:"img/news_lectures2025.jpg",credit:"Geodynamic Modelling Block Course 2025. Image from the existing website news entry.",text:"I co-taught this course with Sascha Brune, combining lectures on rheology, convection, rifting, subduction and surface processes with practical work in ASPECT, FastScape, Python and ParaView. Students designed and visualised their own models.",links:[["Course module","https://www.uni-potsdam.de/fileadmin/projects/geo/02_Studium/Modulhandbuch/GEW-MC02.pdf"],["Teaching overview","files/outreach.html#potsdam-teaching"]]},{city:"Vienna · Austria",lon:16.37,lat:48.21,type:"Conference",date:"3–8 May 2026",title:"EGU General Assembly 2026",image:"img/news_EGU2026.jpg",credit:"EGU General Assembly 2026. Image from the existing website news entry.",text:"I presented my work linking GPlately with the Geodynamic World Builder and new global geodynamic models exploring plate tectonic regimes and deep-Earth–surface coupling.",links:[["EGU26 news","files/news.html#egu26-vienna"],["Earth modelling videos","https://www.youtube.com/watch?v=KOau3vXb5KE"]],upcoming:{title:"Upcoming · EGU27, 4–9 April 2027",text:"Leading subduction dynamics, co-leading geoscientific visualization, and co-convening surface fingerprints of deep Earth dynamics. Planned event; not a completed visit.",links:[["GD2.5 · Lead convener","https://meetingorganizer.copernicus.org/EGU27/session/59791"],["GS1.18 · Co-leading organisation","https://meetingorganizer.copernicus.org/EGU27/session/61841"],["GD4.5 · Co-convener","https://meetingorganizer.copernicus.org/EGU27/session/59810"]]}}],sl=new Cn,Cr=new z;class sa extends Km{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new yt(e,3)),this.setAttribute("uv",new yt(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new ia(t,6,1);return this.setAttribute("instanceStart",new Tn(n,3,0)),this.setAttribute("instanceEnd",new Tn(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new ia(t,6,1);return this.setAttribute("instanceColorStart",new Tn(n,3,0)),this.setAttribute("instanceColorEnd",new Tn(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Vm(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),sl.setFromBufferAttribute(t),this.boundingBox.union(sl))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Cr.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Cr)),Cr.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Cr));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}we.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new _e(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Ut.line={uniforms:ha.merge([we.common,we.fog,we.line]),vertexShader:`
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
		`};class aa extends Gt{constructor(e){super({type:"LineMaterial",uniforms:ha.clone(Ut.line.uniforms),vertexShader:Ut.line.vertexShader,fragmentShader:Ut.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(t){this.uniforms.diffuse.value=t}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(t){this.uniforms.linewidth.value=t}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(t){!!t!="USE_DASH"in this.defines&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(t){this.uniforms.dashScale.value=t}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(t){this.uniforms.dashSize.value=t}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(t){this.uniforms.dashOffset.value=t}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(t){this.uniforms.gapSize.value=t}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(t){this.uniforms.opacity.value=t}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(t){this.uniforms.resolution.value.copy(t)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(t){!!t!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}const al=new z,ol=new z,wt=new tt,Et=new tt,sn=new tt,Gs=new z,Vs=new lt,Tt=new Qm,ll=new z,Lr=new Cn,Pr=new Jn,an=new tt;let on,Hn;function cl(s,e,t){return an.set(0,0,-e,1).applyMatrix4(s.projectionMatrix),an.multiplyScalar(1/an.w),an.x=Hn/t.width,an.y=Hn/t.height,an.applyMatrix4(s.projectionMatrixInverse),an.multiplyScalar(1/an.w),Math.abs(Math.max(an.x,an.y))}function dg(s,e){const t=s.matrixWorld,n=s.geometry,i=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,i.count);for(let a=0,l=o;a<l;a++){Tt.start.fromBufferAttribute(i,a),Tt.end.fromBufferAttribute(r,a),Tt.applyMatrix4(t);const c=new z,u=new z;on.distanceSqToSegment(Tt.start,Tt.end,u,c),u.distanceTo(c)<Hn*.5&&e.push({point:u,pointOnLine:c,distance:on.origin.distanceTo(u),object:s,face:null,faceIndex:a,uv:null,uv2:null})}}function hg(s,e,t){const n=e.projectionMatrix,r=s.material.resolution,o=s.matrixWorld,a=s.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,u=Math.min(a.instanceCount,l.count),d=-e.near;on.at(1,sn),sn.w=1,sn.applyMatrix4(e.matrixWorldInverse),sn.applyMatrix4(n),sn.multiplyScalar(1/sn.w),sn.x*=r.x/2,sn.y*=r.y/2,sn.z=0,Gs.copy(sn),Vs.multiplyMatrices(e.matrixWorldInverse,o);for(let f=0,m=u;f<m;f++){if(wt.fromBufferAttribute(l,f),Et.fromBufferAttribute(c,f),wt.w=1,Et.w=1,wt.applyMatrix4(Vs),Et.applyMatrix4(Vs),wt.z>d&&Et.z>d)continue;if(wt.z>d){const g=wt.z-Et.z,_=(wt.z-d)/g;wt.lerp(Et,_)}else if(Et.z>d){const g=Et.z-wt.z,_=(Et.z-d)/g;Et.lerp(wt,_)}wt.applyMatrix4(n),Et.applyMatrix4(n),wt.multiplyScalar(1/wt.w),Et.multiplyScalar(1/Et.w),wt.x*=r.x/2,wt.y*=r.y/2,Et.x*=r.x/2,Et.y*=r.y/2,Tt.start.copy(wt),Tt.start.z=0,Tt.end.copy(Et),Tt.end.z=0;const p=Tt.closestPointToPointParameter(Gs,!0);Tt.at(p,ll);const h=Ni.lerp(wt.z,Et.z,p),b=h>=-1&&h<=1,v=Gs.distanceTo(ll)<Hn*.5;if(b&&v){Tt.start.fromBufferAttribute(l,f),Tt.end.fromBufferAttribute(c,f),Tt.start.applyMatrix4(o),Tt.end.applyMatrix4(o);const g=new z,_=new z;on.distanceSqToSegment(Tt.start,Tt.end,_,g),t.push({point:_,pointOnLine:g,distance:on.origin.distanceTo(_),object:s,face:null,faceIndex:f,uv:null,uv2:null})}}}class ul extends qe{constructor(e=new sa,t=new aa({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)al.fromBufferAttribute(t,o),ol.fromBufferAttribute(n,o),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+al.distanceTo(ol);const r=new ia(i,2,1);return e.setAttribute("instanceDistanceStart",new Tn(r,1,0)),e.setAttribute("instanceDistanceEnd",new Tn(r,1,1)),this}raycast(e,t){const n=this.material.worldUnits,i=e.camera;i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;on=e.ray;const o=this.matrixWorld,a=this.geometry,l=this.material;Hn=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Pr.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=Hn*.5;else{const d=Math.max(i.near,Pr.distanceToPoint(on.origin));c=cl(i,d,l.resolution)}if(Pr.radius+=c,on.intersectsSphere(Pr)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Lr.copy(a.boundingBox).applyMatrix4(o);let u;if(n)u=Hn*.5;else{const d=Math.max(i.near,Lr.distanceToPoint(on.origin));u=cl(i,d,l.resolution)}Lr.expandByScalar(u),on.intersectsBox(Lr)!==!1&&(n?dg(this,t):hg(this,i,t))}}const dl={pons22:["Pons et al. (2022)","Hindered trench migration due to slab steepening controls the formation of the Central Andes","10.1029/2022JB025229"],pons23:["Pons et al. (2023)","Localization of deformation in a non-collisional subduction orogen: Sierras Pampeanas, Argentina","10.1029/2023TC007765"],piceda:["Rodriguez Piceda et al. (2022)","Controls of the lithospheric thermal field: the southern Central Andes","10.2113/2022/2237272"],liu:["Liu et al. (2022)","Controls of the foreland deformation pattern in the orogen–foreland shortening system","10.1029/2021TC007121"],yuan:["Yuan et al. (2024)","Coordination between deformation, precipitation, and erosion during orogenic growth","10.1038/s41467-024-54690-4"],volcanic:["Li et al. (2026)","Intraplate volcanism driven by slab–plume interaction: Eifel, Massif Central and Hainan","10.1029/2025JB032799"],reefs:["Lei et al. (2026)","Geodynamic controls on the habitable basement of shallow coral reefs at rifted continental margins","10.1016/j.epsl.2026.120073"],inheritance:["Li et al. (2026)","The impact of orogenic inheritance on rifted margin formation","10.1029/2025TC009156"],active:["Koptev et al. (2026)","Numerical modeling of purely active (plume-produced) continental rifting and break-up","10.1029/2025JB033048"],sharma:["Sharma et al. (2026)","Subduction dynamics driven by crustal heterogeneities in the subducting plate","10.3389/feart.2026.1843183"],global:["Roy et al. (2025)","Lowermost mantle flow at thermochemical piles constrained by shear wave anisotropy: global simulations","10.1029/2025GC012510"],anisotropy:["Roy et al. (2025)","Modeling anisotropic signature of slab-induced mantle plumes from thermochemical piles","10.1029/2024GL113299"],temperature:["Steinberger et al. (2025)","Why are plume excess temperatures much less than the temperature drop across the lowermost-mantle thermal boundary layer?","10.1029/2024JB030111"]},zn=[{name:"Mount Etna · Sicily, Italy",lon:15,lat:37.75,kind:"Regional modelling",papers:[],video:{id:"ZRXG1nGyR-E",title:"Etna flank collapse and strain localisation"},note:"Numerical modelling of volcanic flank collapse and strain localisation. Explore the simulation in the linked video."},{name:"Central Andes · Altiplano–Puna",lon:-67,lat:-22,kind:"Regional study & model comparisons",papers:["pons22","liu","yuan"],video:{id:"bgVbXprFRz0",title:"Flat slab subduction in Central Andes"},note:"Subduction and orogenic growth; foreland deformation and coupled rainfall–erosion comparisons."},{name:"Sierras Pampeanas · Argentina",lon:-66,lat:-31,kind:"Regional study & model application",papers:["pons23","liu"],note:"Broken foreland, flat-slab subduction and inherited plate strength."},{name:"Southern Central Andes",lon:-70,lat:-35,kind:"Regional study",papers:["piceda"],note:"Lithospheric thermal model spanning 29–39°S. The marker represents the broader study region."},{name:"Colorado Plateau & southern Rockies",lon:-108,lat:38,kind:"Model application",papers:["liu"],note:"Comparison with Laramide foreland deformation; see discussion section 4.3."},{name:"Eifel · Germany",lon:6.8,lat:50.2,kind:"Model application",papers:["volcanic"],note:"Application of slab–plume interaction models to intraplate volcanism."},{name:"Massif Central · France",lon:3,lat:45.5,kind:"Model application",papers:["volcanic"],note:"Application of slab–plume interaction models to intraplate volcanism."},{name:"Hainan · China",lon:110,lat:19.5,kind:"Model application",papers:["volcanic"],note:"Application of slab–plume interaction models to intraplate volcanism."},{name:"Himalayas",lon:84,lat:28,kind:"Natural comparison",papers:["yuan"],note:"Comparison of coupled deformation, precipitation and erosion models with mountain-belt observations."},{name:"Southern Alps · New Zealand",lon:170.5,lat:-43.5,kind:"Natural comparison",papers:["yuan"],note:"Comparison with the interaction of mountain growth, rainfall and erosion."},{name:"South China Sea",lon:114,lat:16,kind:"Natural analogue",papers:["reefs"],note:"Wide-rift example used to interpret habitable basement for shallow coral reefs; not a site-specific reef prediction."},{name:"Red Sea",lon:38,lat:21,kind:"Natural analogue",papers:["reefs"],note:"Narrow-rift example in the coral-reef basement study; not a site-specific reef prediction."}],fg=[["global","Global mantle model"],["anisotropy","Conceptual deep-mantle model"],["temperature","Global and conceptual plume models"],["inheritance","Conceptual shortening–rifting models"],["active","Conceptual plume-driven rifting models"],["sharma","Conceptual subduction models with natural comparisons"]],pg={pons22:{count:12,format:"MP4",url:"https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2022JB025229"},yuan:{count:6,format:"AVI",url:"https://www.nature.com/articles/s41467-024-54690-4"},volcanic:{count:3,format:"MP4",url:"https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025JB032799"},inheritance:{count:3,format:"MP4",url:"https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025TC009156"}},At="/website_MP/";function wn(s,e,t){const n=(90-e)*Math.PI/180,i=(s+180)*Math.PI/180;return new z(-t*Math.sin(n)*Math.cos(i),t*Math.cos(n),t*Math.sin(n)*Math.sin(i))}function hl(s,e,t,n,i){const r=[[0,0],[.004,.012],[.011,.035],[.016,.048],[.017,.055],[.014,.064],[.008,.07],[0,.073]],o=new ya(r.map(([l,c])=>new _e(l*s,c*s)),20),a=new qe(o,new Bt({color:e,transparent:!0,opacity:.65,depthWrite:!1}));return a.position.copy(wn(t,n,i)),a.quaternion.setFromUnitVectors(new z(0,1,0),a.position.clone().normalize()),a}function Sa(s,e,t,{researchEnabled:n=!1,atmosphereEnabled:i=!0,detailHost:r=null,onSelect:o=()=>{}}={}){var Yt,Ge,Xe,E,$;const a=new qt;s.add(a);let l=!0;const c=new AbortController,u=new ft().load(`${At}Texture_planets/Earth-clouds.png`),d=new qe(new at(e*1.15,96,48),new Bt({map:u,transparent:!0,opacity:.78,depthWrite:!1}));d.visible=i,a.add(d);const f=new qe(new at(e*1.12,48,24),new Gt({vertexShader:"varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n; varying vec3 v; void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),3.);gl_FragColor=vec4(.18,.55,1.,rim*.45);}",transparent:!0,depthWrite:!1,side:Mt,blending:ln}));f.visible=i,a.add(f);const m=e*1.148,x=new Gt({transparent:!0,depthWrite:!1,uniforms:{cloudMap:{value:null},density:{value:.9},eye:{value:new z},outerRadius:{value:m}},vertexShader:`varying vec3 shellPoint;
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
            }`}),p=new qe(new at(m,96,64),x);p.visible=!1,p.renderOrder=1,p.onBeforeRender=(C,A,O)=>{O.getWorldPosition(x.uniforms.eye.value),p.worldToLocal(x.uniforms.eye.value)},a.add(p);let h=null;function b(C){h=C,x.uniforms.cloudMap.value=C}function v(C){x.uniforms.density.value=C}const g=["04","06","08","10","12"],_=new Map;let S=4,w=0,R=!1,y=0,T,P,N,V;function I(){clearTimeout(N),V==null||V.abort()}async function D(){I();const C=new AbortController;V=C;const A=setTimeout(()=>C.abort(),25e3),O=t.querySelector(".weather-status"),q=()=>l&&V===C;(!T||!O.textContent.startsWith("Latest available"))&&(O.textContent="Finding latest satellite imagery…");try{const re=await og(C.signal);if(re!==P){const ve=await ug(re,C.signal);if(!q()||C.signal.aborted){ve.dispose();return}T==null||T.dispose(),T=ve,P=re}if(!q()||C.signal.aborted)return;b(T),p.visible=!0,O.textContent=`Latest available · ${P.replace("T"," ").replace(":00Z"," UTC")}${T.userData.meteosat?" · Meteosat gap fill":""}`}catch{if(!q())return;O.textContent=P?`Refresh unavailable. Last loaded: ${P.replace("T"," ").replace(":00Z"," UTC")}`:"Latest imagery unavailable. Try the archive."}finally{clearTimeout(A),q()&&(N=setTimeout(D,10*60*1e3))}}function U(){I(),V=null,++y,Y(!1);const C=t.querySelector("[data-weather-mode]").value==="latest";t.querySelector("[data-weather-archive]").hidden=C,C?(p.visible=!!T,T&&b(T),D()):(p.visible=!1,B(S))}function B(C){S=C;const A=++y,O=t.querySelector(".weather-status"),q=`9 Dec 2026 · ${g[C]}:00 UTC`;function re(ye){!l||A!==y||!t.querySelector('[data-layer="weather"]').checked||(b(ye),p.visible=!0,t.querySelector("[data-weather-time]").value=String(C),O.textContent=q)}const ve=g[C];if(_.has(ve)){re(_.get(ve));return}O.textContent=`Loading ${q}…`,new ft().load(`${At}data/weather/ir-${ve}.webp`,ye=>{if(!l){ye.dispose();return}const ze=_.get(ve);ze?ye.dispose():_.set(ve,ye),re(ze||ye)},void 0,()=>{l&&A===y&&(O.textContent="Satellite frame unavailable.")})}function Y(C){R=C,w=0;const A=t.querySelector("[data-weather-play]");A&&(A.textContent=C?"Pause playback":"Play weather",A.setAttribute("aria-pressed",String(C)))}let j=[],oe,ie,Z=!1;const X=new qt;X.visible=!1,a.add(X);function se(){const C=j.map(({lon:A,lat:O})=>wn(A,O,Me(A,O)+e*.009));oe.geometry.dispose(),oe.geometry=new ot().setFromPoints(C)}async function ce(){if(oe||Z)return;Z=!0;const C=t.querySelector(".volcano-status");C.textContent="Loading volcanoes…";try{const A=await fetch(`${At}data/earth-volcanoes.json`,{signal:c.signal});if(!A.ok)throw new Error("Unavailable");const O=await A.json();if(!l)return;j=O;const q=document.createElement("canvas");q.width=q.height=32;const re=q.getContext("2d");re.beginPath(),re.moveTo(16,3),re.lineTo(29,27),re.lineTo(3,27),re.closePath(),re.fillStyle="#ff742e",re.fill(),re.strokeStyle="#fff2c4",re.lineWidth=2,re.stroke(),ie=new $r(q),oe=new Os(new ot,new Fr({map:ie,size:10,sizeAttenuation:!1,alphaTest:.45})),se(),X.add(oe);const ve=t.querySelector("[data-volcano-select]");j.forEach((ye,ze)=>ve.add(new Option(`${ye.name} · ${ye.country}`,String(ze)))),ve.disabled=!1,C.textContent=`${j.length.toLocaleString()} catalogue entries. Click a triangle or choose a name below.`}catch(A){A.name!=="AbortError"&&(C.textContent="Could not load volcanoes. Switch off and on to retry.")}finally{Z=!1}}function he(C){const A=j[C];if(!A||!r)return;nt(),et="volcano",Se.querySelector(".global-paper-list").hidden=!0;const O=Se.querySelector(".research-detail"),q=document.createElement("h4");q.textContent=A.name;const re=document.createElement("p");re.textContent=[A.country,A.type].filter(Boolean).join(" · ");const ve=document.createElement("a");ve.href=`https://volcano.si.edu/volcano.cfm?vn=${A.id}`,ve.target="_blank",ve.rel="noopener",ve.textContent="Smithsonian volcano profile ↗",O.replaceChildren(q,re,ve),t.querySelector("[data-volcano-select]").value=String(C),o()}function H(C,A,O,q){if(!X.visible||!oe)return!1;const re=new z,ve=new z,ye=new z,ze=s.getWorldPosition(new z),Fe=C.getWorldPosition(new z),Ne=oe.geometry.attributes.position;let Ve=8,Ze=-1;for(let rt=0;rt<Ne.count;rt++){if(ve.fromBufferAttribute(Ne,rt).applyMatrix4(oe.matrixWorld),ye.copy(ve).sub(ze).dot(Fe)-ye.dot(ve)<=0||(re.copy(ve).project(C),re.z<-1||re.z>1))continue;const dt=Math.hypot(A.left+(re.x+1)*A.width/2-O,A.top+(1-re.y)*A.height/2-q);dt<Ve&&(Ve=dt,Ze=rt)}return Ze<0?!1:(he(Ze),!0)}function be(C,A,O,q=!1){return new Gt({transparent:!0,depthWrite:!1,uniforms:{iceMap:{value:C},terrain:{value:s.material.displacementMap},terrainScale:{value:s.material.displacementScale},iceLift:{value:A},opacity:{value:O},sea:{value:q}},vertexShader:`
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
        `})}let fe,Te,pe,Re,Q,K,ge;function Ee(){clearTimeout(K),ge==null||ge.abort(),ge=null}async function xe(){Ee();const C=new AbortController;ge=C;const A=t.querySelector(".sea-ice-status"),O=AbortSignal.any([C.signal,AbortSignal.timeout(25e3)]);pe||(A.textContent="Finding latest sea-ice analysis…");try{const{date:q,texture:re}=await ag(Q,O);if(!l||ge!==C){re==null||re.dispose();return}re&&(Re==null||Re.dispose(),Re=re,Q=q,pe?pe.material.uniforms.iceMap.value=re:(pe=new qe(s.geometry,be(re,e*.006,Ct?.43:.76,!0)),a.add(pe))),pe.visible=!0,A.textContent=`Latest daily analysis · ${Q} UTC`}catch{if(!l||ge!==C)return;A.textContent=Q?`Refresh unavailable. Last loaded: ${Q} UTC`:"Sea-ice imagery unavailable. Toggle to retry."}finally{l&&ge===C&&(K=setTimeout(xe,60*60*1e3))}}function ke(C){if(C&&!fe){const A=t.querySelector(".ice-status");Te=new ft().load(`${At}data/earth-land-ice.png`,()=>{l&&(A.textContent="")},void 0,()=>{l&&(Te.dispose(),a.remove(fe),fe.material.dispose(),fe=null,A.textContent="Could not load land ice. Switch off and on to retry.")});const q=be(Te,e*.023,Ct?.44:.65);fe=new qe(s.geometry,q),fe.renderOrder=0,a.add(fe)}fe&&(fe.visible=C)}let Le,ue,De,Oe,L=!1;function M(){if(!De)return;const C=[];for(const q of De){let re=null;for(const[ve,ye]of q){const ze=wn(ve,ye,Me(ve,ye)+e*.003);re&&C.push(re.x,re.y,re.z,ze.x,ze.y,ze.z),re=ze}}const A=new sa().setPositions(C);if(Oe){Oe.geometry.dispose(),Oe.geometry=A;return}const O=new aa({color:16740813,linewidth:1.5});Oe=new ul(A,O),Oe.onBeforeRender=q=>q.getSize(O.resolution),a.add(Oe)}function J(C){if(C&&!Le){ue=new ft().load(`${At}data/earth-lithology.png`,void 0,void 0,()=>{l&&(t.querySelector(".lithology-status").textContent="The geology texture could not load.")});const A=new kn({map:ue,transparent:!0,opacity:Ct?.35:.83,depthWrite:!1,displacementMap:s.material.displacementMap,displacementScale:s.material.displacementScale??0,displacementBias:s.material.displacementBias??0,shininess:0,polygonOffset:!0,polygonOffsetFactor:-1});Le=new qe(s.geometry.clone(),A),Le.scale.setScalar(1.002),Le.renderOrder=-1,a.add(Le)}Le&&(Le.visible=C)}async function le(C){if(Oe){Oe.visible=C;return}if(!C||L)return;L=!0;const A=t.querySelector(".fault-status");A.textContent="Loading mapped faults…";try{const O=await fetch(`${At}data/earth-active-faults.json`,{signal:c.signal});if(!O.ok)throw new Error("Unavailable");const q=await O.json();if(!l)return;De=q,M(),Oe.visible=t.querySelector('[data-layer="faults"]').checked,A.textContent=`${De.length.toLocaleString()} mapped traces. Coverage varies by region.`}catch(O){O.name!=="AbortError"&&(A.textContent="Could not load faults. Switch off and on to retry.")}finally{L=!1}}const ae=new qt;ae.visible=!1,a.add(ae);const de={subduction:!0,transform:!0,divergent:!0,convergent:!0},F=new qt;F.visible=!1,a.add(F);let te=[],ee=0,Me=()=>e*1.075;function Pe(){for(const A of[...F.children])F.remove(A),A.geometry.dispose(),A.material.dispose();const C=[[],[],[]];for(const A of te){const[O,q,re]=A.geometry.coordinates;C[re<70?0:re<300?1:2].push(wn(O,q,Me(O,q)+e*.008))}C.forEach((A,O)=>{A.length&&F.add(new Os(new ot().setFromPoints(A),new Fr({color:[16765286,16743531,12423935][O],size:5,sizeAttenuation:!1})))})}const Ce=new qt;Ce.visible=n,a.add(Ce);const Ie=zn.map((C,A)=>{const O=hl(e,C.kind.startsWith("Regional")?16765286:14263807,C.lon,C.lat,e*1.004);return O.userData.region=A,Ce.add(O),O}),Ae=new qt;Ae.visible=!!r,a.add(Ae);const Ue={"Invited talk":16745415,Conference:4446704,Teaching:8449433},He=r?Ar.map(C=>{const A=hl(e*.85,Ue[C.type],C.lon,C.lat,e*1.004);return Ae.add(A),A}):[];let et="research";const G=C=>C.startsWith("https://")?C:`${At}${C}`,k=C=>`<ul>${C.map(([A,O])=>`<li><a href="${G(O)}" target="_blank" rel="noopener noreferrer">${A} ↗</a></li>`).join("")}</ul>`;function W(C){et="event",Se.querySelector(".global-paper-list").hidden=!0;const A=Ar[C];t.querySelector("[data-event]").value=String(C),o(),Se.querySelector(".research-detail").innerHTML=`<h4>${A.city}</h4><p><strong>${A.type} · ${A.date}</strong></p><h4>${A.title}</h4><figure class="earth-event-photo"><a href="${G(A.image)}" target="_blank" rel="noopener noreferrer" aria-label="Enlarge event image"><img src="${G(A.image)}" alt="${A.title}" loading="lazy"></a><figcaption>${A.credit}</figcaption></figure><p>${A.text}</p>${k(A.links)}${A.upcoming?`<hr><h4>${A.upcoming.title}</h4><p>${A.upcoming.text}</p>${k(A.upcoming.links)}`:""}`,He.forEach((O,q)=>O.scale.setScalar(q===C?1.6:1)),Ie.forEach(O=>O.scale.setScalar(1))}const ne=C=>{const[A,O,q]=dl[C],re=pg[C];return`<li><a href="https://doi.org/${q}" target="_blank" rel="noopener">${A} — ${O} ↗</a>${re?`<p><a href="${re.url}" target="_blank" rel="noopener">▶ ${re.count} supplementary movies (${re.format}) · publisher ↗</a><small>Open the article’s Supplementary / Supporting Information section. These are the paper’s model experiments, not necessarily site-specific simulations.</small></p>`:""}</li>`},me=[["d9b57b","Unconsolidated sediment"],["ec7059","Mafic volcanic"],["f0d68a","Siliciclastic sedimentary"],["ad78a8","Mafic plutonic"],["c5a276","Mixed sedimentary"],["69bbaf","Carbonate sedimentary"],["dc677b","Felsic volcanic"],["a19ada","Metamorphic"],["a96aaa","Felsic plutonic"],["f19665","Intermediate volcanic"],["77a8ce","Water bodies"],["fb9679","Pyroclastic"],["947baa","Intermediate plutonic"],["8fd5c9","Evaporites"],["d3edf7","Ice and glaciers"]];t.innerHTML=`<h3>Map overlays</h3>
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
          <ul class="lithology-legend">${me.map(([C,A])=>`<li><span aria-hidden="true" style="background:#${C}"></span>${A}</li>`).join("")}</ul>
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
        <small>Latest combines GOES East, GOES West and Himawari with Meteosat where available. Polar gaps remain. Brighter areas often indicate colder cloud tops. Cloud depth is illustrative. Latest checks every 10 minutes.</small>
        <label>Weather source <select data-weather-mode><option value="latest">Latest satellite imagery</option><option value="archive">Archived playback · 9 Dec 2026</option></select></label>
        <div data-weather-archive hidden><label>Observation time <select data-weather-time>${g.map((C,A)=>`<option value="${A}" ${A===4?"selected":""}>${C}:00 UTC</option>`).join("")}</select></label>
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
      ${r?`<label><input type="checkbox" data-layer="events" checked> Talks, conferences & teaching</label><div class="science-events"><p><span style="color:#ff83c7">● Invited talks</span> · <span style="color:#43d9f0">● Conferences</span> · <span style="color:#80ed99">● Teaching</span></p><label>Event city <select data-event>${Ar.map((C,A)=>`<option value="${A}">${C.city}</option>`).join("")}</select></label><button type="button" data-open-event>Open event details</button><small>City-centre markers. Nearby cities may overlap: use the list to select Berlin or Potsdam.</small></div>`:""}

      <p class="science-status" role="status"></p>
      <div class="science-sites" ${n?"":"hidden"}>
        <p class="layer-hint">${zn.length} locations · ${Object.keys(dl).length} papers</p>
        <label>Research region <select data-region>${zn.map((C,A)=>`<option value="${A}">${C.name}</option>`).join("")}</select></label>
        <div class="research-detail" aria-live="polite"></div>
        <details class="layer-help"><summary>About these markers</summary><small>Approximate region centres, not simulation domains or fieldwork sites. Gold: regional studies. Purple: model applications or natural comparisons.</small></details>
        <details class="global-paper-list"><summary>Global & process models · 6 papers</summary><ul>${fg.map(([C,A])=>ne(C).replace("</li>",`<small>${A} · no unique surface location</small></li>`)).join("")}</ul></details>
      </div>
      <details class="layer-help"><summary>Data sources & credits</summary><small>Cloud animation and relief are illustrative, not live weather. <a href="https://github.com/mrdoob/three.js/tree/master/examples/textures/planets" target="_blank" rel="noopener">Cloud texture: Three.js examples</a>. Boundaries: <a href="https://github.com/fraxen/tectonicplates" target="_blank" rel="noopener">PB2002, Bird (2003); H. Ahlenius/Nordpil, ODC-By</a>. Earthquakes: <a href="https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php" target="_blank" rel="noopener">USGS earthquake catalogue</a>: dated one-year snapshot or recent 30-day feed. Symbols show epicentres; colour indicates depth, not rupture size.</small></details>`;const Se=r||t;if(r){r.append(t.querySelector(".research-detail")),r.append(t.querySelector(".global-paper-list"));const C=document.createElement("button");C.type="button",C.textContent="Open papers & videos",C.onclick=()=>Qe(Number(t.querySelector("[data-region]").value)),t.querySelector(".science-sites").append(C)}const Be=t.querySelector(".science-status"),Je={plates:!1,quakes:!1};r&&(t.querySelector("[data-event]").onchange=C=>W(Number(C.target.value)),t.querySelector("[data-open-event]").onclick=()=>W(Number(t.querySelector("[data-event]").value)));function Qe(C=0,A=!0){et="research",Se.querySelector(".global-paper-list").hidden=!1,He.forEach(q=>q.scale.setScalar(1));const O=zn[C];if(A&&o(),t.querySelector("[data-region]").value=String(C),Se.querySelector(".research-detail").innerHTML=`<h4>${O.name}</h4><p>${O.kind} · ${O.note}</p><ul>${O.papers.map(ne).join("")}</ul>${O.video?`<div class="research-video-player"></div><p><a href="https://www.youtube.com/watch?v=${O.video.id}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></p>`:""}`,O.video){const q=Se.querySelector(".research-video-player"),re=()=>{const ve=document.createElement("iframe");ve.src=`https://www.youtube-nocookie.com/embed/${O.video.id}?autoplay=1`,ve.title=O.video.title,ve.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",ve.allowFullscreen=!0,q.replaceChildren(ve)};{const ve=document.createElement("button");ve.type="button",ve.textContent=`▶ Play ${O.video.title}`,ve.onclick=re,q.append(ve)}}Ie.forEach((q,re)=>q.scale.setScalar(re===C?1.6:1))}(Yt=t.querySelector("[data-volcano-select]"))==null||Yt.addEventListener("change",C=>{C.target.value!==""&&he(Number(C.target.value))}),t.querySelector("[data-region]").onchange=C=>Qe(Number(C.target.value)),Qe(0,!1);async function je(){const C=++ee,A=t.querySelector("[data-quake-period]").value,O=t.querySelector(".quake-status");O.textContent="Loading earthquakes…",te=[],Pe();try{const q=await fetch(A==="year"?`${At}data/earthquakes-year.json`:"https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_month.geojson",{signal:c.signal});if(!q.ok)throw new Error("Unavailable");const re=await q.json();if(!l||C!==ee)return;te=re.features.filter(ve=>{var ye;return((ye=ve.geometry)==null?void 0:ye.type)==="Point"}),Pe(),O.textContent=`${te.length.toLocaleString()} earthquakes · M4.5+ · ${A==="year"?"USGS snapshot, 10 Dec 2025–9 Dec 2026 (not live)":"USGS past 30 days; feed updated "+new Date(re.metadata.generated).toISOString().slice(0,16).replace("T"," ")+" UTC"}.`}catch(q){q.name!=="AbortError"&&C===ee&&(O.textContent="Could not load this catalogue. Select the one-year snapshot or toggle Earthquakes off and on to retry.")}}t.querySelector("[data-quake-period]").onchange=je;async function ct(C){if(!Je[C]){Je[C]=!0,Be.textContent=`Loading ${C==="plates"?"plate boundaries":"USGS earthquakes"}…`;try{const A=await fetch(C==="plates"?`${At}data/plate-boundary-steps.json`:"https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_month.geojson",{signal:c.signal});if(!A.ok)throw new Error("Unavailable");const O=await A.json();if(!l)return;if(C==="plates"){const q={SUB:"subduction",OTF:"transform",CTF:"transform",OSR:"divergent",CRB:"divergent",OCB:"convergent",CCB:"convergent"},re={subduction:16739179,transform:16765286,divergent:5629951,convergent:16755824},ve=Object.fromEntries(Object.keys(re).map(ye=>[ye,[]]));for(const ye of O.features){const ze=ve[q[ye.properties.STEPCLASS]];if(!ze)continue;const Fe=ye.geometry.coordinates;for(let Ne=1;Ne<Fe.length;Ne++)for(const[Ve,Ze]of[Fe[Ne-1],Fe[Ne]])ze.push(...wn(Ve,Ze,e*1.07).toArray())}for(const[ye,ze]of Object.entries(ve)){const Fe=new sa;Fe.setPositions(ze);const Ne=new aa({color:re[ye],linewidth:3}),Ve=new ul(Fe,Ne);Ve.userData.boundaryType=ye,Ve.visible=de[ye],Ve.onBeforeRender=Ze=>Ze.getSize(Ne.resolution),ae.add(Ve)}Be.textContent="PB2002: red subduction; yellow transform faults; cyan ridges and rifts; orange other convergent boundaries."}else{const q=O.features.filter(ve=>{var ye;return((ye=ve.geometry)==null?void 0:ye.type)==="Point"}).map(ve=>wn(ve.geometry.coordinates[0],ve.geometry.coordinates[1],e*1.08));F.add(new Os(new ot().setFromPoints(q),new Fr({color:16750677,size:4,sizeAttenuation:!1})));const re=new Date(O.metadata.generated);Be.textContent=`${q.length} M4.5+ earthquakes · USGS rolling 30-day feed ending ${re.toISOString().slice(0,10)}. Retrieved ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC. Reload this view to refresh.`}}catch(A){A.name!=="AbortError"&&(Je[C]=!1,Be.textContent="This layer could not load. Toggle it off and on to retry; the globe still works.")}}}(Ge=t.querySelector("[data-weather-mode]"))==null||Ge.addEventListener("change",U),(Xe=t.querySelector("[data-weather-time]"))==null||Xe.addEventListener("change",C=>{Y(!1),B(Number(C.target.value))}),(E=t.querySelector("[data-weather-opacity]"))==null||E.addEventListener("input",C=>{v(Number(C.target.value))}),($=t.querySelector("[data-weather-play]"))==null||$.addEventListener("click",()=>Y(!R)),t.onchange=C=>{const A=C.target.dataset.boundary;if(Object.hasOwn(de,A)){de[A]=C.target.checked,ae.children.filter(re=>re.userData.boundaryType===A).forEach(re=>{re.visible=C.target.checked});return}const O=C.target.dataset.layer,q=C.target.checked;if(O==="volcanoes"&&(X.visible=q,t.querySelector(".volcano-controls").hidden=!q,q&&ce()),O==="sea-ice"&&(t.querySelector(".sea-ice-controls").hidden=!q,pe&&(pe.visible=q),q?xe():Ee()),O==="ice"&&(t.querySelector(".ice-controls").hidden=!q,ke(q)),O==="lithology"&&(t.querySelector(".lithology-controls").hidden=!q,J(q)),O==="faults"&&(t.querySelector(".fault-controls").hidden=!q,le(q)),O==="events"&&(Ae.visible=q,t.querySelector(".science-events").hidden=!q),O==="weather"){p.visible=q&&h!==null;const re=t.querySelector('[data-layer="air"]');d.visible=re.checked&&!q,t.querySelector(".weather-controls").hidden=!q,q?U():(++y,I(),V=null,Y(!1))}O==="air"&&(d.visible=q&&!p.visible,f.visible=q),O==="plates"&&(ae.visible=q,t.querySelector(".plate-legend").hidden=!q,q&&ct("plates")),O==="quakes"&&(F.visible=q,t.querySelector(".quake-controls").hidden=!q,q&&je()),O==="sites"&&(Ce.visible=q,t.querySelector(".science-sites").hidden=!q,et==="research"&&Qe(Number(t.querySelector("[data-region]").value),!1))};function nt(){et==="research"&&Qe(Number(t.querySelector("[data-region]").value),!1)}let Ct=!1;return{pickVolcano:H,setMantleView(C){Ct=C,Le&&(Le.material.opacity=C?.35:.83),fe&&(fe.material.uniforms.opacity.value=C?.44:.65),pe&&(pe.material.uniforms.opacity.value=C?.43:.76)},alignSurface(C,A,O){const q=C.image;if(!q)return;const re=document.createElement("canvas");re.width=q.width,re.height=q.height;const ve=re.getContext("2d",{willReadFrequently:!0});ve.drawImage(q,0,0);const ye=ve.getImageData(0,0,q.width,q.height).data;Me=(ze,Fe)=>{const Ne=Math.max(0,Math.min(q.width-1,Math.floor((ze+180)/360*q.width))),Ve=Math.max(0,Math.min(q.height-1,Math.floor((90-Fe)/180*q.height)));return A+O*ye[(Ve*q.width+Ne)*4]/255},te.length&&Pe(),De&&M(),oe&&se(),[...zn,...r?Ar:[]].forEach((ze,Fe)=>{const Ne=Math.min(q.width-1,Math.floor((ze.lon+180)/360*q.width)),Ve=Math.min(q.height-1,Math.floor((90-ze.lat)/180*q.height)),Ze=ve.getImageData(Ne,Ve,1,1).data[0]/255;(Fe<zn.length?Ie[Fe]:He[Fe-zn.length]).position.copy(wn(ze.lon,ze.lat,A+O*Ze+e*.003))})},sites:[...Ie.map((C,A)=>({marker:C,openSite:()=>Qe(A)})),...He.map((C,A)=>({marker:C,openSite:()=>W(A)}))],openSite:Qe,stopMedia:nt,update(C){d.visible&&(d.rotation.y+=C*.025),p.visible&&R&&(w+=C,w>=1.25&&(w=0,B((S+1)%g.length)))},dispose(){l=!1,c.abort(),I(),Ee(),Re==null||Re.dispose(),T==null||T.dispose(),s.remove(a),a.traverse(C=>{var A,O;C.geometry!==s.geometry&&((A=C.geometry)==null||A.dispose()),(O=C.material)==null||O.dispose()}),u.dispose(),_.forEach(C=>C.dispose()),ue==null||ue.dispose(),Te==null||Te.dispose(),ie==null||ie.dispose(),t.remove()}}}function mg(s,e){const t=document.activeElement,n=document.createElement("dialog");n.className="science-image-viewer",n.setAttribute("aria-label",e),n.innerHTML=`<header><h2></h2><button type="button" data-close aria-label="Close enlarged image">Close ×</button></header>
      <nav aria-label="Image zoom controls"><button type="button" data-minus aria-label="Zoom out">−</button><output aria-live="polite">100%</output><button type="button" data-plus aria-label="Zoom in">+</button><button type="button" data-fit>Fit image</button><a target="_blank" rel="noopener">Open original ↗</a></nav>
      <p>Zoom in, then scroll horizontally or vertically to explore. Press Escape to close.</p>
      <div class="science-image-scroll"><img></div>`,n.querySelector("h2").textContent=e;const i=n.querySelector("img");i.src=s,i.alt=e,n.querySelector("a").href=s;let r=1;const o=()=>{i.style.width=`${r*100}%`,n.querySelector("output").textContent=`${Math.round(r*100)}%`,n.querySelector("[data-minus]").disabled=r<=1,n.querySelector("[data-plus]").disabled=r>=4};n.querySelector("[data-minus]").onclick=()=>{r=Math.max(1,r-.5),o()},n.querySelector("[data-plus]").onclick=()=>{r=Math.min(4,r+.5),o()},n.querySelector("[data-fit]").onclick=()=>{r=1,o(),n.querySelector(".science-image-scroll").scrollTo(0,0)};const a=()=>{n.close(),n.remove(),t!=null&&t.isConnected&&t.focus()};return n.querySelector("[data-close]").onclick=a,n.addEventListener("cancel",l=>{l.preventDefault(),a()}),document.body.append(n),o(),n.showModal(),a}function Kl(s,e,t,{structureHost:n}={}){let i=null;const r=new qt;s.add(r);const o=new qe(new at(e*.035,12,8),new Bt({color:16765286}));o.position.copy(wn(194.6,.5,e*1.035)),r.add(o),o.visible=!1;const a=new Gt({uniforms:{opacity:{value:.85},time:{value:0}},transparent:!0,depthWrite:!1,vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p; uniform float opacity; uniform float time;
        void main(){vec3 n=normalize(p);float lon=atan(n.z,n.x);float lat=asin(n.y);
        float bands=sin(lat*22.+sin(lon*4.+time)*1.2+sin(lon*9.-lat*7.)*.4);
        float fine=sin(lon*35.+lat*31.+bands)*sin(lat*47.-lon*17.);
        vec3 c=mix(vec3(.64,.46,.24),vec3(1.,.91,.68),.55+.19*bands+.06*fine);
        gl_FragColor=vec4(c,opacity);}`}),l=new qe(new at(e*1.055,64,32),a);r.add(l),l.visible=!1;const c=new qe(new at(e*1.12,48,24),new Gt({vertexShader:"varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n; varying vec3 v; void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),3.);gl_FragColor=vec4(1.,.68,.25,rim*.55);}",transparent:!0,depthWrite:!1,side:Mt,blending:ln}));r.add(c),c.visible=!1;const u=[["tesserae","Tesserae","#42d987"],["rifts","Rifts","#ff7979"],["ridges","Wrinkle ridges","#8da8ff"]];let d,f,m;function x(){const b=u.map(([v])=>Number(m.querySelector(`[data-venus-structure="${v}"]`).checked));if(!f&&b.some(Boolean)){d=new ft().load(`${At}img/venus-structure-mask.png`);const v=new Gt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,uniforms:{mask:{value:d},enabled:{value:new z}},vertexShader:"varying vec2 mapUV; void main(){mapUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 mapUV;
                    uniform sampler2D mask;
                    uniform vec3 enabled;
                    void main(){
                        vec3 weights=texture2D(mask,mapUV).rgb*enabled;
                        float total=dot(weights,vec3(1.));
                        if(total<.02)discard;
                        vec3 color=(weights.r*vec3(.26,.85,.53)+weights.g*vec3(1.,.47,.47)+weights.b*vec3(.55,.66,1.))/total;
                        gl_FragColor=vec4(color,min(total,1.)*.78);
                    }`});f=new qe(new at(e*1.003,128,64),v),r.add(f),l.renderOrder=1,c.renderOrder=2}f&&(f.visible=b.some(Boolean),f.material.uniforms.enabled.value.set(...b))}t.innerHTML=`<h3>Venus layers</h3>
    <label><input type="checkbox" data-venus="air"> Atmospheric glow</label>
    <label><input type="checkbox" data-venus="clouds"> Moving cloud cover</label>
    <label>Cloud opacity <input type="range" data-opacity min="0" max="1" step="0.05" value="0.85"></label>
    <small>Clouds and atmospheric glow are illustrative. Lower opacity reveals the radar-derived surface; this is a cutaway effect, not a visible-light view through Venus’s clouds. Animation speed is exaggerated.</small>
    <details class="venus-geology"><summary>Geological mapping · tesserae, rifts & ridges</summary>
      <div role="group" aria-label="Venus structural layers">
        ${u.map(([b,v,g])=>`<label><input type="checkbox" data-venus-structure="${b}"><span style="color:${g}">${v}</span></label>`).join("")}
      </div>
      <small>Switches colour the rotating globe. Overlays are approximate, extracted from the supplied map colours and reprojected onto the sphere. Turn off cloud cover for the clearest view.</small>
      <a href="${At}img/venus-geological-map.png" target="_blank" rel="noopener"><img src="${At}img/venus-geological-map.png" alt="Venus geological map: green tesserae, red rifts and blue wrinkle ridges over grayscale planetary radius" loading="lazy"></a>
      <button type="button" data-enlarge-map>⤢ Enlarge geological map</button>
      <p><span style="color:#42d987">Green: tesserae</span> · <span style="color:#ff7979">Red: rifts</span> · <span style="color:#8da8ff">Blue: wrinkle ridges</span>.</p>
      <small>Supplied geological compilation. Map credits: Ivanov & Head (1996), Price (2006), Bilotti & Suppe (1999). Grayscale: planetary radius, 6042–6064 km. Mollweide equal-area projection centred at 120°E; retained in its original projection. Click the map to open the full-resolution image and legend.</small>
    </details>
    <label><input type="checkbox" data-venus="site"> Maat Mons · gold marker</label>
    <p><a href="${At}files/research.html" target="_blank" rel="noopener">Explore my Venus research ↗</a></p>
    <p><a href="${At}img/Maat_mons_3d_2.png" target="_blank" rel="noopener">View Maat Mons visualisation ↗</a></p>
    <small>Marker: 0.5°N, 194.6°E · <a href="https://planetarynames.wr.usgs.gov/Feature/3550" target="_blank" rel="noopener">IAU / USGS Gazetteer</a>. Approximate location; clouds may obscure the surface marker.</small>`,m=t.querySelector('[aria-label="Venus structural layers"]'),m.addEventListener("change",x),n&&n.append(m);const p=(b,v)=>{i==null||i(),i=mg(b,v)};t.querySelector("[data-enlarge-map]").onclick=()=>p(`${At}img/venus-geological-map.png`,"Venus geological map"),t.querySelector(".venus-geology a").onclick=b=>{b.preventDefault(),p(`${At}img/venus-geological-map.png`,"Venus geological map")};const h=t.querySelector('a[href$="Maat_mons_3d_2.png"]');return h.onclick=b=>{b.preventDefault(),p(h.href,"Maat Mons visualisation")},t.onchange=b=>{const v=b.target.dataset.venus;v==="air"&&(c.visible=b.target.checked),v==="clouds"&&(l.visible=b.target.checked),v==="site"&&(o.visible=b.target.checked)},t.querySelector("[data-opacity]").oninput=b=>{a.uniforms.opacity.value=Number(b.target.value)},{marker:o,openSite(){p(`${At}img/Maat_mons_3d_2.png`,"Maat Mons visualisation")},update(b){l.rotation.y-=b*.035,a.uniforms.time.value+=b*.08},dispose(){i==null||i(),m.remove(),d==null||d.dispose(),s.remove(r),r.traverse(b=>{var v,g;(v=b.geometry)==null||v.dispose(),(g=b.material)==null||g.dispose()}),t.remove()}}}const Rr=[{id:"ZRXG1nGyR-E",title:"Etna Flank collapse, and strain localisation modelling",category:"Earth"},{id:"_9DdnCVL5is",title:"EGU2026: Earth-Rodinia 1Ga, Continents 2GPa, Mantle C20MPa, Fcoef 0.03, no plate boundaries",category:"Earth"},{id:"KOau3vXb5KE",title:"EGU2026: Earth-Rodinia 1Ga, Continents 2GPa, Mantle C20MPa, Fcoef0.03",category:"Earth"},{id:"PgrQWbndY54",title:"EGU2026: Earth-Rodinia 1Ga, Continents 2GPa, Mantle C20MPa, Fcoef 0.05 (150My) to 0.03 (250My)",category:"Earth"},{id:"aYYamgdyR_4",title:"EGU2025 : Venus, Mantle C10MPa f05",category:"Venus"},{id:"qflNj0xXz9Q",title:"EGU2025 : Venus, Mantle C10MPa f01",category:"Venus"},{id:"e8Qx6NY4p9A",title:"EGU2025 : Venus, Mantle C10MPa f05 to f01 using strain rate weakening",category:"Venus"},{id:"cXiRSqr6X_I",title:"EGU2025 : Rodinia, continents 2GPa, Mantle C10MPa f005",category:"Earth"},{id:"Jy9A1wQAeO0",title:"EGU2025 : Rodinia, continents 2GPa, Mantle C20MPa f003",category:"Earth"},{id:"rlSMXNBrF5w",title:"Geodynamic World Builder logo built with Gplates and the Geodynamic World Builder",category:"Methods"},{id:"PfKEuJMkuV8",title:"Shrinking spherical shell with global ref level 1, timestep between refinement = 0 Normal projection",category:"Methods"},{id:"xMQs2K0hdZ8",title:"Shrinking spherical shell with global refinement level 1, timestep between refinement = 0",category:"Methods"},{id:"rXHt5qS6Vww",title:"Shrinking spherical shell with global refinement level 0",category:"Methods"},{id:"b1IzhLPSi9w",title:"Shrinking spherical shell with global refinement level 2",category:"Methods"},{id:"P2cjp4ToBVw",title:"Shrinking spherical shell",category:"Methods"},{id:"8ibbW8hDjAs",title:"Rodinia, continents 2GPa, Mantle C10MPa f005 LR",category:"Earth"},{id:"eszdcOUHwbY",title:"Rodinia 1Ga, continents 2GPa, Mantle C20MPa f003 LR",category:"Earth"},{id:"_6RaNKX4Dss",title:"Pokescape - ASPECT geodynamics",category:"Methods"},{id:"DCoZ0RLmczw",title:"flat subduction",category:"Earth"},{id:"7YxtL2Dl9H0",title:"Mantle subduction",category:"Earth"},{id:"8XRO73jUUy4",title:"Normal subduction",category:"Earth"},{id:"75qr-J6KyNs",title:"Climatic subduction model",category:"Earth"},{id:"bgVbXprFRz0",title:"Flat slab subduction in Central Andes",category:"Earth"},{id:"NUZhV8nhkvA",title:"Coupled surface processes and self-consistent subduction",category:"Earth"},{id:"s8XwowwDJr8",title:"Drunken sailor",category:"Other"},{id:"hIgAxBFkrts",title:"Madam Tussauds Museum - Amsterdam",category:"Other"},{id:"JYl-j9DUfiE",title:"Travel - Amsterdam",category:"Other"},{id:"wBZcnemYp-k",title:"Plateau de Gergovie",category:"Field trips"},{id:"fPLnFZ_Xqtg",title:"Boudes - Cheminées des Fées",category:"Field trips"},{id:"EJ6xAQKMwWU",title:"Vichy & Cusset 2018",category:"Other"},{id:"-eZpdjp-VLI",title:"Anomalie magnetique en Asie",category:"Earth"},{id:"gasdl6VX7Ek",title:"Un océan entre la Sibérie et la Mongolie",category:"Earth"},{id:"hX81h_6T3p0",title:"After effect - doigts lasers",category:"Other"},{id:"1_3yzDBp9-E",title:"Dynamique de la terre",category:"Earth"},{id:"6_GMBzJM8jg",title:"Subduction experiment",category:"Earth"},{id:"k3LB0-cpJAc",title:"Dingle peninsula summer 2014",category:"Field trips"},{id:"Q__IvmhkFFo",title:"Isle of Mull UCC Geology 2014",category:"Field trips"},{id:"yp0Bpf8drek",title:"Ballades Géologiques compilées 1 2012",category:"Field trips"},{id:"_Tu1mqJ0pRY",title:"Stage de terrain de Géologie L2 Lille 1 2013",category:"Field trips"}];function Ql(s="All"){const e=document.activeElement,t=document.createElement("dialog");t.className="research-video-gallery",t.setAttribute("aria-label",s==="All"?"Research video library":`${s} video library`),t.innerHTML=`<header><h2>Video library · ${Rr.length} videos</h2><button type="button" data-close>Close ×</button></header>
 <p>Public channel videos · indexed 9 December 2026. <a href="https://www.youtube.com/@MichaPons/videos" target="_blank" rel="noopener">Latest uploads on YouTube ↗</a></p>
 <div class="video-filters"><label>Search videos <input type="search" placeholder="Search titles…"></label><label>Category <select>${["All","Earth","Venus","Methods","Field trips","Other"].map(u=>`<option>${u}</option>`).join("")}</select></label></div>
 <div class="library-player" hidden></div><p class="video-count" role="status"></p><div class="video-results"></div>`;const n=t.querySelector("select"),i=t.querySelector("input"),r=t.querySelector(".video-results"),o=t.querySelector(".library-player");n.value=s;function a(u){o.replaceChildren(),o.hidden=!1;const d=document.createElement("h3");d.textContent=u.title;const f=document.createElement("iframe");f.src=`https://www.youtube-nocookie.com/embed/${u.id}`,f.title=u.title,f.allow="encrypted-media; picture-in-picture; fullscreen",f.allowFullscreen=!0;const m=document.createElement("a");m.href=`https://www.youtube.com/watch?v=${u.id}`,m.target="_blank",m.rel="noopener",m.textContent="Watch on YouTube ↗";const x=document.createElement("button");x.type="button",x.textContent="Close player",x.onclick=()=>{o.replaceChildren(),o.hidden=!0},o.append(d,f,m,x),o.scrollIntoView({block:"start",behavior:"smooth"})}function l(){const u=Rr.filter(d=>(n.value==="All"||d.category===n.value)&&d.title.toLowerCase().includes(i.value.toLowerCase()));t.querySelector("h2").textContent=n.value==="All"?`Video library · ${Rr.length} videos`:`${n.value} videos`,r.replaceChildren(),t.querySelector(".video-count").textContent=`${u.length} of ${Rr.length} videos`;for(const d of u){const f=document.createElement("article"),m=document.createElement("button");m.type="button",m.setAttribute("aria-label",`Play ${d.title}`);const x=document.createElement("img");x.src=`https://i.ytimg.com/vi/${d.id}/hqdefault.jpg`,x.alt="",x.loading="lazy";const p=document.createElement("span");p.textContent=`▶ ${d.title}`,m.append(x,p),m.onclick=()=>a(d);const h=document.createElement("small");h.textContent=d.category,f.append(m,h),r.append(f)}}i.oninput=l,n.onchange=l;const c=()=>{t.close(),t.remove(),e!=null&&e.isConnected&&e.focus()};return t.querySelector("[data-close]").onclick=c,t.oncancel=u=>{u.preventDefault(),c()},document.body.append(t),l(),t.showModal(),c}const fl={type:"change"},Hs={type:"start"},pl={type:"end"};class Qr extends Zn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qn.ROTATE,MIDDLE:Qn.DOLLY,RIGHT:Qn.PAN},this.touches={ONE:ei.ROTATE,TWO:ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(F){F.addEventListener("keydown",De),this._domElementKeyEvents=F},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",De),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(fl),n.update(),r=i.NONE},this.update=function(){const F=new z,te=new jn().setFromUnitVectors(e.up,new z(0,1,0)),ee=te.clone().invert(),Me=new z,Pe=new jn,Ce=2*Math.PI;return function(){const Ae=n.object.position;F.copy(Ae).sub(n.target),F.applyQuaternion(te),a.setFromVector3(F),n.autoRotate&&r===i.NONE&&T(R()),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let Ue=n.minAzimuthAngle,He=n.maxAzimuthAngle;return isFinite(Ue)&&isFinite(He)&&(Ue<-Math.PI?Ue+=Ce:Ue>Math.PI&&(Ue-=Ce),He<-Math.PI?He+=Ce:He>Math.PI&&(He-=Ce),Ue<=He?a.theta=Math.max(Ue,Math.min(He,a.theta)):a.theta=a.theta>(Ue+He)/2?Math.max(Ue,a.theta):Math.min(He,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),a.radius*=c,a.radius=Math.max(n.minDistance,Math.min(n.maxDistance,a.radius)),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),F.setFromSpherical(a),F.applyQuaternion(ee),Ae.copy(n.target).add(F),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),u.set(0,0,0)),c=1,d||Me.distanceToSquared(n.object.position)>o||8*(1-Pe.dot(n.object.quaternion))>o?(n.dispatchEvent(fl),Me.copy(n.object.position),Pe.copy(n.object.quaternion),d=!1,!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",M),n.domElement.removeEventListener("pointerdown",ge),n.domElement.removeEventListener("pointercancel",xe),n.domElement.removeEventListener("wheel",ue),n.domElement.removeEventListener("pointermove",Ee),n.domElement.removeEventListener("pointerup",xe),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",De),n._domElementKeyEvents=null)};const n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=i.NONE;const o=1e-6,a=new Qo,l=new Qo;let c=1;const u=new z;let d=!1;const f=new _e,m=new _e,x=new _e,p=new _e,h=new _e,b=new _e,v=new _e,g=new _e,_=new _e,S=[],w={};function R(){return 2*Math.PI/60/60*n.autoRotateSpeed}function y(){return Math.pow(.95,n.zoomSpeed)}function T(F){l.theta-=F}function P(F){l.phi-=F}const N=function(){const F=new z;return function(ee,Me){F.setFromMatrixColumn(Me,0),F.multiplyScalar(-ee),u.add(F)}}(),V=function(){const F=new z;return function(ee,Me){n.screenSpacePanning===!0?F.setFromMatrixColumn(Me,1):(F.setFromMatrixColumn(Me,0),F.crossVectors(n.object.up,F)),F.multiplyScalar(ee),u.add(F)}}(),I=function(){const F=new z;return function(ee,Me){const Pe=n.domElement;if(n.object.isPerspectiveCamera){const Ce=n.object.position;F.copy(Ce).sub(n.target);let Ie=F.length();Ie*=Math.tan(n.object.fov/2*Math.PI/180),N(2*ee*Ie/Pe.clientHeight,n.object.matrix),V(2*Me*Ie/Pe.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(N(ee*(n.object.right-n.object.left)/n.object.zoom/Pe.clientWidth,n.object.matrix),V(Me*(n.object.top-n.object.bottom)/n.object.zoom/Pe.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function D(F){n.object.isPerspectiveCamera?c/=F:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom*F)),n.object.updateProjectionMatrix(),d=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function U(F){n.object.isPerspectiveCamera?c*=F:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/F)),n.object.updateProjectionMatrix(),d=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function B(F){f.set(F.clientX,F.clientY)}function Y(F){v.set(F.clientX,F.clientY)}function j(F){p.set(F.clientX,F.clientY)}function oe(F){m.set(F.clientX,F.clientY),x.subVectors(m,f).multiplyScalar(n.rotateSpeed);const te=n.domElement;T(2*Math.PI*x.x/te.clientHeight),P(2*Math.PI*x.y/te.clientHeight),f.copy(m),n.update()}function ie(F){g.set(F.clientX,F.clientY),_.subVectors(g,v),_.y>0?D(y()):_.y<0&&U(y()),v.copy(g),n.update()}function Z(F){h.set(F.clientX,F.clientY),b.subVectors(h,p).multiplyScalar(n.panSpeed),I(b.x,b.y),p.copy(h),n.update()}function X(F){F.deltaY<0?U(y()):F.deltaY>0&&D(y()),n.update()}function se(F){let te=!1;switch(F.code){case n.keys.UP:F.ctrlKey||F.metaKey||F.shiftKey?P(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):I(0,n.keyPanSpeed),te=!0;break;case n.keys.BOTTOM:F.ctrlKey||F.metaKey||F.shiftKey?P(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):I(0,-n.keyPanSpeed),te=!0;break;case n.keys.LEFT:F.ctrlKey||F.metaKey||F.shiftKey?T(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):I(n.keyPanSpeed,0),te=!0;break;case n.keys.RIGHT:F.ctrlKey||F.metaKey||F.shiftKey?T(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):I(-n.keyPanSpeed,0),te=!0;break}te&&(F.preventDefault(),n.update())}function ce(){if(S.length===1)f.set(S[0].pageX,S[0].pageY);else{const F=.5*(S[0].pageX+S[1].pageX),te=.5*(S[0].pageY+S[1].pageY);f.set(F,te)}}function he(){if(S.length===1)p.set(S[0].pageX,S[0].pageY);else{const F=.5*(S[0].pageX+S[1].pageX),te=.5*(S[0].pageY+S[1].pageY);p.set(F,te)}}function H(){const F=S[0].pageX-S[1].pageX,te=S[0].pageY-S[1].pageY,ee=Math.sqrt(F*F+te*te);v.set(0,ee)}function be(){n.enableZoom&&H(),n.enablePan&&he()}function fe(){n.enableZoom&&H(),n.enableRotate&&ce()}function Te(F){if(S.length==1)m.set(F.pageX,F.pageY);else{const ee=de(F),Me=.5*(F.pageX+ee.x),Pe=.5*(F.pageY+ee.y);m.set(Me,Pe)}x.subVectors(m,f).multiplyScalar(n.rotateSpeed);const te=n.domElement;T(2*Math.PI*x.x/te.clientHeight),P(2*Math.PI*x.y/te.clientHeight),f.copy(m)}function pe(F){if(S.length===1)h.set(F.pageX,F.pageY);else{const te=de(F),ee=.5*(F.pageX+te.x),Me=.5*(F.pageY+te.y);h.set(ee,Me)}b.subVectors(h,p).multiplyScalar(n.panSpeed),I(b.x,b.y),p.copy(h)}function Re(F){const te=de(F),ee=F.pageX-te.x,Me=F.pageY-te.y,Pe=Math.sqrt(ee*ee+Me*Me);g.set(0,Pe),_.set(0,Math.pow(g.y/v.y,n.zoomSpeed)),D(_.y),v.copy(g)}function Q(F){n.enableZoom&&Re(F),n.enablePan&&pe(F)}function K(F){n.enableZoom&&Re(F),n.enableRotate&&Te(F)}function ge(F){n.enabled!==!1&&(S.length===0&&(n.domElement.setPointerCapture(F.pointerId),n.domElement.addEventListener("pointermove",Ee),n.domElement.addEventListener("pointerup",xe)),J(F),F.pointerType==="touch"?Oe(F):ke(F))}function Ee(F){n.enabled!==!1&&(F.pointerType==="touch"?L(F):Le(F))}function xe(F){le(F),S.length===0&&(n.domElement.releasePointerCapture(F.pointerId),n.domElement.removeEventListener("pointermove",Ee),n.domElement.removeEventListener("pointerup",xe)),n.dispatchEvent(pl),r=i.NONE}function ke(F){let te;switch(F.button){case 0:te=n.mouseButtons.LEFT;break;case 1:te=n.mouseButtons.MIDDLE;break;case 2:te=n.mouseButtons.RIGHT;break;default:te=-1}switch(te){case Qn.DOLLY:if(n.enableZoom===!1)return;Y(F),r=i.DOLLY;break;case Qn.ROTATE:if(F.ctrlKey||F.metaKey||F.shiftKey){if(n.enablePan===!1)return;j(F),r=i.PAN}else{if(n.enableRotate===!1)return;B(F),r=i.ROTATE}break;case Qn.PAN:if(F.ctrlKey||F.metaKey||F.shiftKey){if(n.enableRotate===!1)return;B(F),r=i.ROTATE}else{if(n.enablePan===!1)return;j(F),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Hs)}function Le(F){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;oe(F);break;case i.DOLLY:if(n.enableZoom===!1)return;ie(F);break;case i.PAN:if(n.enablePan===!1)return;Z(F);break}}function ue(F){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(F.preventDefault(),n.dispatchEvent(Hs),X(F),n.dispatchEvent(pl))}function De(F){n.enabled===!1||n.enablePan===!1||se(F)}function Oe(F){switch(ae(F),S.length){case 1:switch(n.touches.ONE){case ei.ROTATE:if(n.enableRotate===!1)return;ce(),r=i.TOUCH_ROTATE;break;case ei.PAN:if(n.enablePan===!1)return;he(),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case ei.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;be(),r=i.TOUCH_DOLLY_PAN;break;case ei.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;fe(),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Hs)}function L(F){switch(ae(F),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;Te(F),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;pe(F),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Q(F),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;K(F),n.update();break;default:r=i.NONE}}function M(F){n.enabled!==!1&&F.preventDefault()}function J(F){S.push(F)}function le(F){delete w[F.pointerId];for(let te=0;te<S.length;te++)if(S[te].pointerId==F.pointerId){S.splice(te,1);return}}function ae(F){let te=w[F.pointerId];te===void 0&&(te=new _e,w[F.pointerId]=te),te.set(F.pageX,F.pageY)}function de(F){const te=F.pointerId===S[0].pointerId?S[1]:S[0];return w[te.pointerId]}n.domElement.addEventListener("contextmenu",M),n.domElement.addEventListener("pointerdown",ge),n.domElement.addEventListener("pointercancel",xe),n.domElement.addEventListener("wheel",ue,{passive:!1}),this.update()}}function gg({host:s,bodies:e,planets:t,videos:n}){const i=document.createElement("div");i.id="planet-comparison",i.innerHTML=`<div class="comparison-actions"><button type="button" class="comparison-videos">Browse all videos ▶</button><button type="button" class="comparison-spin" aria-pressed="false">Pause rotation</button></div>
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
    <div class="comparison-grid comparison-research-grid"></div>`,s.appendChild(i);const r=i.querySelector(".comparison-grid"),o=i.querySelector(".comparison-research-grid"),a=[];let l=!0,c,u;function d(h){u==null||u(),u=Ql(h)}i.querySelector(".comparison-videos").onclick=()=>d();const f={Earth:"Explore surface relief, mantle circulation and plate tectonics.",Venus:"Explore Venusian surface structures and models of mantle and tectonic evolution."};for(const h of["Earth","Venus"]){const b=t.findIndex(Y=>Y.name===h),v=n[h],g=document.createElement("article");g.className="comparison-card",g.innerHTML=`<h3>${h}</h3><div class="comparison-globe" aria-label="Interactive ${h} globe"></div><p>${f[h]}</p>
        <div class="comparison-research"><h4>My ${h} models</h4><button type="button" class="planet-video-list">Browse ${h} videos ▶</button><p>${v.text}</p><div class="comparison-video"><button type="button" aria-label="Play ${h} comparison video"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${h} model video preview"><span>▶ Watch model video</span></button></div><small>${v.caption}</small><p><a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${v.id}">Watch on YouTube ↗</a> · <a target="_blank" rel="noopener" href="files/model_gallery.html">Model gallery ↗</a></p><div class="comparison-science"></div></div>`,r.appendChild(g),g.querySelector(".planet-video-list").onclick=()=>d(h);const _=g.querySelector(".comparison-globe"),S=new Xr,w=new Pt(40,1,.01,100);w.position.set(0,0,3.7);const R=new er({antialias:!0,alpha:!0});R.setPixelRatio(Math.min(devicePixelRatio,2)),R.outputColorSpace=Nt,_.appendChild(R.domElement),R.domElement.setAttribute("aria-label",`${h}: drag to rotate and scroll to zoom`);const y=e[b].material.clone();y.displacementScale!==void 0&&(y.displacementScale=.045),y.bumpScale!==void 0&&(y.bumpScale=.012);const T=new qe(new at(1,128,64),y);S.add(T),S.add(new Jr(16777215,.65));const P=new Jm(16777215,.85);P.position.set(-3,2,4),S.add(P);const N=new Qr(w,R.domElement);N.enableDamping=!0,N.enablePan=!1,N.minDistance=1.7,N.maxDistance=7,N.autoRotate=!0,N.autoRotateSpeed=.35;const V=g.querySelector(".comparison-research");V.classList.add("comparison-card"),o.appendChild(V);const I=V.querySelector(".comparison-science"),D=h==="Earth"?Sa(T,1,I):Kl(T,1,I,{structureHost:g}),U=new ResizeObserver(()=>{const Y=_.clientWidth,j=_.clientHeight;!Y||!j||(R.setSize(Y,j),w.aspect=Y/j,w.updateProjectionMatrix())});U.observe(_);let B;R.domElement.onpointerdown=Y=>{B=[Y.clientX,Y.clientY]},R.domElement.onpointerup=Y=>{if(!D||!B||Math.hypot(Y.clientX-B[0],Y.clientY-B[1])>6)return;const j=R.domElement.getBoundingClientRect(),oe=new Kr;oe.setFromCamera(new _e((Y.clientX-j.left)/j.width*2-1,-(Y.clientY-j.top)/j.height*2+1),w);const ie=oe.intersectObject(T,!1)[0],Z=(D.sites||[D]).filter(se=>se.marker.visible&&se.marker.parent.visible),X=oe.intersectObjects(Z.map(se=>se.marker),!1)[0];X&&(!ie||X.distance<ie.distance)&&Z.find(se=>se.marker===X.object).openSite()},V.querySelector(".comparison-video button").onclick=()=>{const Y=document.createElement("iframe");Y.src=`https://www.youtube-nocookie.com/embed/${v.id}`,Y.title=v.title,Y.allow="encrypted-media; picture-in-picture; fullscreen",Y.allowFullscreen=!0,V.querySelector(".comparison-video").replaceChildren(Y)},a.push({renderer:R,scene:S,camera:w,controls:N,layers:D,observer:U,globe:T})}let m=!0;i.querySelector(".comparison-spin").onclick=h=>{m=!m;for(const b of a)b.controls.autoRotate=m;h.currentTarget.textContent=m?"Pause rotation":"Resume rotation",h.currentTarget.setAttribute("aria-pressed",String(!m))};const x=new ba;function p(){var b;if(!l)return;const h=Math.min(x.getDelta(),.1);for(const v of a)m&&((b=v.layers)==null||b.update(h)),v.controls.update(),v.renderer.render(v.scene,v.camera);c=requestAnimationFrame(p)}return p(),()=>{var h;if(l){l=!1,cancelAnimationFrame(c),u==null||u();for(const b of a)b.observer.disconnect(),(h=b.layers)==null||h.dispose(),b.controls.dispose(),b.globe.geometry.dispose(),b.globe.material.dispose(),b.renderer.dispose(),b.renderer.forceContextLoss();i.remove()}}}function xg({Vector3:s,planets:e,bodies:t,camera:n,controls:i,lifetime:r}){const o=jl({id:"solar-explorer",label:"Solar System windows",panels:[{key:"planets",label:"Planets",title:"Explore the Solar System",side:"layers"},{key:"details",label:"Details",title:"Planet details"},{key:"compare",label:"Compare",title:"Earth & Venus comparison"}],actions:[{key:"videos",label:"Videos",title:"Browse research videos"}],clearLabel:"Clear",clearTitle:"Hide Solar System windows"}),a=o.root,{planets:l,details:c,compare:u}=o.panels;l.body.innerHTML=`
        <label for="solar-planet">Choose a planet, moon or the Sun</label>
        <select id="solar-planet"><option value="overview">Whole Solar System</option>${e.map((B,Y)=>`<option value="${Y}">${B.name}</option>`).join("")}</select>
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
      `,r.own(o.dispose);const d=a.querySelector("#solar-planet"),f=a.querySelector("#solar-follow"),m=a.querySelector("#solar-selection-status"),x=a.querySelector("#solar-research"),p=a.querySelector("#solar-description");let h=null,b=!1,v=null,g=null;a.querySelector('[data-action="videos"]').onclick=()=>{g==null||g(),g=Ql(h!==null&&["Earth","Venus"].includes(e[h].name)?e[h].name:"All")},r.own(()=>g==null?void 0:g());const _=a.querySelector("#solar-science"),S=e.findIndex(B=>B.name==="Earth"),w=Sa(t[S],e[S].radius,_),R=a.querySelector("#solar-venus-science"),y=e.findIndex(B=>B.name==="Venus"),T=Kl(t[y],e[y].radius,R);r.own(()=>{v==null||v(),w.dispose(),T.dispose()});const P=new s,N=new s,V={Earth:{id:"KOau3vXb5KE",title:"Earth–Rodinia: global geodynamic modelling",caption:"EGU2026 · Earth–Rodinia simulation. Video by Michaël Pons.",text:"Explore my numerical models of mantle circulation and the evolution of plate tectonics on Earth."},Venus:{id:"aYYamgdyR_4",title:"Venus: mantle and tectonic modelling",caption:"EGU2025 · Venus mantle simulation. Video by Michaël Pons.",text:"Explore my numerical models of Venus and comparisons with Earth’s tectonic evolution."}};function I(B){const Y=V[B];if(a.querySelector('[data-action="videos"]').title=Y?`Browse ${B} videos`:"Browse all research videos",x.replaceChildren(),B==="Ganymede"){x.innerHTML='<h3>Ganymede · My research</h3><p><strong>Ongoing research · FATbox</strong></p><p>I am using FATbox to analyse fault networks and grooved terrain on Ganymede.</p><h4>Explore the surface</h4><p>NASA’s Voyager and Galileo mosaic reveals cratered and grooved terrain.</p><a href="https://science.nasa.gov/svs/moon-makeover/" target="_blank" rel="noopener">Explore the NASA / USGS geological map and animation ↗</a>';return}Y&&(x.innerHTML=`<h3>${B} · My research</h3><p>${Y.text}</p>
          <div class="solar-video-slot"><button class="solar-video-preview" type="button" aria-label="Play ${B} research video"><img src="https://i.ytimg.com/vi/${Y.id}/hqdefault.jpg" alt="Preview of Michaël Pons’s ${B} geodynamic model" loading="lazy"><span>▶ Watch model video</span></button></div>
          <p class="solar-video-caption">${Y.caption}</p>
          <a href="https://www.youtube.com/watch?v=${Y.id}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
          <div class="solar-research-links"><a href="files/research.html" target="_blank" rel="noopener noreferrer">Research overview ↗</a><a href="files/model_gallery.html" target="_blank" rel="noopener noreferrer">Model gallery ↗</a></div>`,x.querySelector("button").onclick=()=>{const j=document.createElement("iframe");j.src=`https://www.youtube-nocookie.com/embed/${Y.id}`,j.title=Y.title,j.allow="encrypted-media; picture-in-picture; fullscreen",j.allowFullscreen=!0,x.querySelector(".solar-video-slot").replaceChildren(j)})}c.onHide=()=>{var B;w.stopMedia(),x.querySelector("iframe")&&I((B=e[h])==null?void 0:B.name)};function D(){m.textContent=h===null?"Overview · drag to rotate, scroll to zoom.":`${f.checked?"Following":"Free view of"} ${e[h].name} · drag to rotate, scroll to zoom.`}function U(){if(h=d.value==="overview"?null:Number(d.value),a.querySelector("#solar-body-name").textContent=h===null?"Solar System overview":e[h].name,c.body.scrollTop=0,_.hidden=h===null||e[h].name!=="Earth",_.hidden&&w.stopMedia(),R.hidden=h===null||e[h].name!=="Venus",i.autoRotate=!1,i.minDistance=h===null?4:Math.max(.08,e[h].radius*1.3),i.maxDistance=150,h===null)i.target.set(0,0,0),n.position.set(32,26,50),p.textContent="Click a body in the scene or select it here to explore it up close. Earth and Venus include videos from my geodynamics research.",I(null);else{const B=t[h],Y=Math.max(e[h].radius*5,.65);i.target.copy(B.position),n.position.copy(B.position).add(new s(Y,Y*.55,Y)),P.copy(B.position),p.textContent=e[h].info,I(e[h].name)}i.update(),D()}return d.onchange=U,f.onchange=()=>{h!==null&&(N.copy(t[h].position).sub(i.target),f.checked&&(n.position.add(N),i.target.copy(t[h].position)),P.copy(t[h].position)),D()},a.querySelector("#solar-overview").onclick=()=>{d.value="overview",U()},a.querySelector("#solar-pause").onclick=B=>{b=!b,B.currentTarget.textContent=b?"Resume orbits":"Pause orbits",B.currentTarget.setAttribute("aria-pressed",String(b))},u.onShow=()=>{v||(v=gg({host:u.body,bodies:t,planets:e,videos:V}))},u.onHide=()=>{v==null||v(),v=null},U(),{get researchSites(){return[...w.sites,T]},selectBody(B){!Number.isInteger(B)||B<0||B>=t.length||(d.value=String(B),U(),c.show())},get paused(){return b},get showOrbits(){return a.querySelector("#solar-orbits").checked},update(B=0){b||(w.update(B),T.update(B)),!(h===null||!f.checked)&&(N.copy(t[h].position).sub(P),n.position.add(N),i.target.add(N),P.copy(t[h].position))}}}class vg extends Yr{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new Xm(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){const l=r.parse(JSON.parse(a));t&&t(l)},n,i)}parse(e){return new yg(e)}}class yg{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100){const n=[],i=_g(e,t,this.data);for(let r=0,o=i.length;r<o;r++)n.push(...i[r].toShapes());return n}}function _g(s,e,t){const n=Array.from(s),i=e/t.resolution,r=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*i,o=[];let a=0,l=0;for(let c=0;c<n.length;c++){const u=n[c];if(u===`
`)a=0,l-=r;else{const d=bg(u,i,a,l,t);a+=d.offsetX,o.push(d.path)}}return o}function bg(s,e,t,n,i){const r=i.glyphs[s]||i.glyphs["?"];if(!r){console.error('THREE.Font: character "'+s+'" does not exists in font family '+i.familyName+".");return}const o=new eg;let a,l,c,u,d,f,m,x;if(r.o){const p=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let h=0,b=p.length;h<b;)switch(p[h++]){case"m":a=p[h++]*e+t,l=p[h++]*e+n,o.moveTo(a,l);break;case"l":a=p[h++]*e+t,l=p[h++]*e+n,o.lineTo(a,l);break;case"q":c=p[h++]*e+t,u=p[h++]*e+n,d=p[h++]*e+t,f=p[h++]*e+n,o.quadraticCurveTo(d,f,c,u);break;case"b":c=p[h++]*e+t,u=p[h++]*e+n,d=p[h++]*e+t,f=p[h++]*e+n,m=p[h++]*e+t,x=p[h++]*e+n,o.bezierCurveTo(d,f,m,x,c,u);break}}return{offsetX:r.ha*e,path:o}}class ml extends _a{constructor(e,t={}){const n=t.font;if(n===void 0)super();else{const i=n.generateShapes(e,t.size);t.depth=t.height!==void 0?t.height:50,t.bevelThickness===void 0&&(t.bevelThickness=10),t.bevelSize===void 0&&(t.bevelSize=8),t.bevelEnabled===void 0&&(t.bevelEnabled=!1),super(i,t)}this.type="TextGeometry"}}class gl extends qe{constructor(e,t,n=!1,i=!1,r=1e4){const o=new ot;super(o,t),this.isMarchingCubes=!0;const a=this,l=new Float32Array(12*3),c=new Float32Array(12*3),u=new Float32Array(12*3);this.enableUvs=n,this.enableColors=i,this.init=function(v){this.resolution=v,this.isolation=80,this.size=v,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;const g=r*3;this.positionArray=new Float32Array(g*3);const _=new xt(this.positionArray,3);_.setUsage(Fi),o.setAttribute("position",_),this.normalArray=new Float32Array(g*3);const S=new xt(this.normalArray,3);if(S.setUsage(Fi),o.setAttribute("normal",S),this.enableUvs){this.uvArray=new Float32Array(g*2);const w=new xt(this.uvArray,2);w.setUsage(Fi),o.setAttribute("uv",w)}if(this.enableColors){this.colorArray=new Float32Array(g*3);const w=new xt(this.colorArray,3);w.setUsage(Fi),o.setAttribute("color",w)}};function d(v,g,_){return v+(g-v)*_}function f(v,g,_,S,w,R,y,T,P,N){const V=(_-y)/(T-y),I=a.normal_cache;l[g+0]=S+V*a.delta,l[g+1]=w,l[g+2]=R,c[g+0]=d(I[v+0],I[v+3],V),c[g+1]=d(I[v+1],I[v+4],V),c[g+2]=d(I[v+2],I[v+5],V),u[g+0]=d(a.palette[P*3+0],a.palette[N*3+0],V),u[g+1]=d(a.palette[P*3+1],a.palette[N*3+1],V),u[g+2]=d(a.palette[P*3+2],a.palette[N*3+2],V)}function m(v,g,_,S,w,R,y,T,P,N){const V=(_-y)/(T-y),I=a.normal_cache;l[g+0]=S,l[g+1]=w+V*a.delta,l[g+2]=R;const D=v+a.yd*3;c[g+0]=d(I[v+0],I[D+0],V),c[g+1]=d(I[v+1],I[D+1],V),c[g+2]=d(I[v+2],I[D+2],V),u[g+0]=d(a.palette[P*3+0],a.palette[N*3+0],V),u[g+1]=d(a.palette[P*3+1],a.palette[N*3+1],V),u[g+2]=d(a.palette[P*3+2],a.palette[N*3+2],V)}function x(v,g,_,S,w,R,y,T,P,N){const V=(_-y)/(T-y),I=a.normal_cache;l[g+0]=S,l[g+1]=w,l[g+2]=R+V*a.delta;const D=v+a.zd*3;c[g+0]=d(I[v+0],I[D+0],V),c[g+1]=d(I[v+1],I[D+1],V),c[g+2]=d(I[v+2],I[D+2],V),u[g+0]=d(a.palette[P*3+0],a.palette[N*3+0],V),u[g+1]=d(a.palette[P*3+1],a.palette[N*3+1],V),u[g+2]=d(a.palette[P*3+2],a.palette[N*3+2],V)}function p(v){const g=v*3;a.normal_cache[g]===0&&(a.normal_cache[g+0]=a.field[v-1]-a.field[v+1],a.normal_cache[g+1]=a.field[v-a.yd]-a.field[v+a.yd],a.normal_cache[g+2]=a.field[v-a.zd]-a.field[v+a.zd])}function h(v,g,_,S,w){const R=S+1,y=S+a.yd,T=S+a.zd,P=R+a.yd,N=R+a.zd,V=S+a.yd+a.zd,I=R+a.yd+a.zd;let D=0;const U=a.field[S],B=a.field[R],Y=a.field[y],j=a.field[P],oe=a.field[T],ie=a.field[N],Z=a.field[V],X=a.field[I];U<w&&(D|=1),B<w&&(D|=2),Y<w&&(D|=8),j<w&&(D|=4),oe<w&&(D|=16),ie<w&&(D|=32),Z<w&&(D|=128),X<w&&(D|=64);const se=Sg[D];if(se===0)return 0;const ce=a.delta,he=v+ce,H=g+ce,be=_+ce;se&1&&(p(S),p(R),f(S*3,0,w,v,g,_,U,B,S,R)),se&2&&(p(R),p(P),m(R*3,3,w,he,g,_,B,j,R,P)),se&4&&(p(y),p(P),f(y*3,6,w,v,H,_,Y,j,y,P)),se&8&&(p(S),p(y),m(S*3,9,w,v,g,_,U,Y,S,y)),se&16&&(p(T),p(N),f(T*3,12,w,v,g,be,oe,ie,T,N)),se&32&&(p(N),p(I),m(N*3,15,w,he,g,be,ie,X,N,I)),se&64&&(p(V),p(I),f(V*3,18,w,v,H,be,Z,X,V,I)),se&128&&(p(T),p(V),m(T*3,21,w,v,g,be,oe,Z,T,V)),se&256&&(p(S),p(T),x(S*3,24,w,v,g,_,U,oe,S,T)),se&512&&(p(R),p(N),x(R*3,27,w,he,g,_,B,ie,R,N)),se&1024&&(p(P),p(I),x(P*3,30,w,he,H,_,j,X,P,I)),se&2048&&(p(y),p(V),x(y*3,33,w,v,H,_,Y,Z,y,V)),D<<=4;let fe,Te,pe,Re=0,Q=0;for(;Dr[D+Q]!=-1;)fe=D+Q,Te=fe+1,pe=fe+2,b(l,c,u,3*Dr[fe],3*Dr[Te],3*Dr[pe]),Q+=3,Re++;return Re}function b(v,g,_,S,w,R){const y=a.count*3;if(a.positionArray[y+0]=v[S],a.positionArray[y+1]=v[S+1],a.positionArray[y+2]=v[S+2],a.positionArray[y+3]=v[w],a.positionArray[y+4]=v[w+1],a.positionArray[y+5]=v[w+2],a.positionArray[y+6]=v[R],a.positionArray[y+7]=v[R+1],a.positionArray[y+8]=v[R+2],a.material.flatShading===!0){const T=(g[S+0]+g[w+0]+g[R+0])/3,P=(g[S+1]+g[w+1]+g[R+1])/3,N=(g[S+2]+g[w+2]+g[R+2])/3;a.normalArray[y+0]=T,a.normalArray[y+1]=P,a.normalArray[y+2]=N,a.normalArray[y+3]=T,a.normalArray[y+4]=P,a.normalArray[y+5]=N,a.normalArray[y+6]=T,a.normalArray[y+7]=P,a.normalArray[y+8]=N}else a.normalArray[y+0]=g[S+0],a.normalArray[y+1]=g[S+1],a.normalArray[y+2]=g[S+2],a.normalArray[y+3]=g[w+0],a.normalArray[y+4]=g[w+1],a.normalArray[y+5]=g[w+2],a.normalArray[y+6]=g[R+0],a.normalArray[y+7]=g[R+1],a.normalArray[y+8]=g[R+2];if(a.enableUvs){const T=a.count*2;a.uvArray[T+0]=v[S+0],a.uvArray[T+1]=v[S+2],a.uvArray[T+2]=v[w+0],a.uvArray[T+3]=v[w+2],a.uvArray[T+4]=v[R+0],a.uvArray[T+5]=v[R+2]}a.enableColors&&(a.colorArray[y+0]=_[S+0],a.colorArray[y+1]=_[S+1],a.colorArray[y+2]=_[S+2],a.colorArray[y+3]=_[w+0],a.colorArray[y+4]=_[w+1],a.colorArray[y+5]=_[w+2],a.colorArray[y+6]=_[R+0],a.colorArray[y+7]=_[R+1],a.colorArray[y+8]=_[R+2]),a.count+=3}this.addBall=function(v,g,_,S,w,R){const y=Math.sign(S);S=Math.abs(S);const T=R!=null;let P=new $e(v,g,_);if(T)try{P=R instanceof $e?R:Array.isArray(R)?new $e(Math.min(Math.abs(R[0]),1),Math.min(Math.abs(R[1]),1),Math.min(Math.abs(R[2]),1)):new $e(R)}catch{P=new $e(v,g,_)}const N=this.size*Math.sqrt(S/w),V=_*this.size,I=g*this.size,D=v*this.size;let U=Math.floor(V-N);U<1&&(U=1);let B=Math.floor(V+N);B>this.size-1&&(B=this.size-1);let Y=Math.floor(I-N);Y<1&&(Y=1);let j=Math.floor(I+N);j>this.size-1&&(j=this.size-1);let oe=Math.floor(D-N);oe<1&&(oe=1);let ie=Math.floor(D+N);ie>this.size-1&&(ie=this.size-1);let Z,X,se,ce,he,H,be,fe,Te,pe,Re;for(se=U;se<B;se++)for(he=this.size2*se,fe=se/this.size-_,Te=fe*fe,X=Y;X<j;X++)for(ce=he+this.size*X,be=X/this.size-g,pe=be*be,Z=oe;Z<ie;Z++)if(H=Z/this.size-v,Re=S/(1e-6+H*H+pe+Te)-w,Re>0){this.field[ce+Z]+=Re*y;const Q=Math.sqrt((Z-D)*(Z-D)+(X-I)*(X-I)+(se-V)*(se-V))/N,K=1-Q*Q*Q*(Q*(Q*6-15)+10);this.palette[(ce+Z)*3+0]+=P.r*K,this.palette[(ce+Z)*3+1]+=P.g*K,this.palette[(ce+Z)*3+2]+=P.b*K}},this.addPlaneX=function(v,g){const _=this.size,S=this.yd,w=this.zd,R=this.field;let y,T,P,N,V,I,D,U=_*Math.sqrt(v/g);for(U>_&&(U=_),y=0;y<U;y++)if(I=y/_,N=I*I,V=v/(1e-4+N)-g,V>0)for(T=0;T<_;T++)for(D=y+T*S,P=0;P<_;P++)R[w*P+D]+=V},this.addPlaneY=function(v,g){const _=this.size,S=this.yd,w=this.zd,R=this.field;let y,T,P,N,V,I,D,U,B=_*Math.sqrt(v/g);for(B>_&&(B=_),T=0;T<B;T++)if(I=T/_,N=I*I,V=v/(1e-4+N)-g,V>0)for(D=T*S,y=0;y<_;y++)for(U=D+y,P=0;P<_;P++)R[w*P+U]+=V},this.addPlaneZ=function(v,g){const _=this.size,S=this.yd,w=this.zd,R=this.field;let y,T,P,N,V,I,D,U,B=_*Math.sqrt(v/g);for(B>_&&(B=_),P=0;P<B;P++)if(I=P/_,N=I*I,V=v/(1e-4+N)-g,V>0)for(D=w*P,T=0;T<_;T++)for(U=D+T*S,y=0;y<_;y++)R[U+y]+=V},this.setCell=function(v,g,_,S){const w=this.size2*_+this.size*g+v;this.field[w]=S},this.getCell=function(v,g,_){const S=this.size2*_+this.size*g+v;return this.field[S]},this.blur=function(v=1){const g=this.field,_=g.slice(),S=this.size,w=this.size2;for(let R=0;R<S;R++)for(let y=0;y<S;y++)for(let T=0;T<S;T++){const P=w*T+S*y+R;let N=_[P],V=1;for(let I=-1;I<=1;I+=2){const D=I+R;if(!(D<0||D>=S))for(let U=-1;U<=1;U+=2){const B=U+y;if(!(B<0||B>=S))for(let Y=-1;Y<=1;Y+=2){const j=Y+T;if(j<0||j>=S)continue;const oe=w*j+S*B+D,ie=_[oe];V++,N+=v*(ie-N)/V}}}g[P]=N}},this.reset=function(){for(let v=0;v<this.size3;v++)this.normal_cache[v*3]=0,this.field[v]=0,this.palette[v*3]=this.palette[v*3+1]=this.palette[v*3+2]=0},this.update=function(){this.count=0;const v=this.size-2;for(let g=1;g<v;g++){const _=this.size2*g,S=(g-this.halfsize)/this.halfsize;for(let w=1;w<v;w++){const R=_+this.size*w,y=(w-this.halfsize)/this.halfsize;for(let T=1;T<v;T++){const P=(T-this.halfsize)/this.halfsize,N=R+T;h(P,y,S,N,this.isolation)}}}this.geometry.setDrawRange(0,this.count),o.getAttribute("position").needsUpdate=!0,o.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(o.getAttribute("uv").needsUpdate=!0),this.enableColors&&(o.getAttribute("color").needsUpdate=!0),this.count/3>r&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(e)}}const Sg=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),Dr=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);let Ma=document.getElementById("space-system-button"),wa=document.getElementById("solar-system-button"),Ea=document.getElementById("earth-system-button");document.getElementById("topography-system-button");window.onload=function(){es()};let xl=()=>{};function Ta(){xl();const s=new AbortController,e=new Set,t=[];let n=!0;return xl=()=>{n=!1,s.abort(),e.forEach(i=>window.cancelAnimationFrame(i)),t.forEach(i=>i())},{frame(i){if(!n)return;const r=window.requestAnimationFrame(o=>{e.delete(r),n&&i(o)});return e.add(r),r},listen(i,r,o={}){window.addEventListener(i,r,{...o,signal:s.signal})},own(i){t.push(i)}}}function Aa(){for(const k of["earth","solar","space"])document.getElementById(k+"-system-button").setAttribute("aria-pressed",String(k==="space"));const s=Ta(),e=k=>s.frame(k),t=66743e-15,n=198847e25,i=1496e8,r=3154e4,o=200/i;document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(k=>{k.style.display="block"}),document.getElementById("cut-earth-button").style.display="none",document.getElementById("exit-clipping-button").style.display="none";let a=null;s.listen("click",()=>{const k=document.getElementById("bg-music");k&&k.play()},{once:!0});const l=document.querySelector(".webgl"),c=new er({canvas:l,antialias:!0});c.setSize(window.innerWidth,window.innerHeight),c.setClearColor(16),c.setPixelRatio(window.devicePixelRatio);const u=new Xr,d=new Pt(70,window.innerWidth/window.innerHeight,.1,5e3);d.position.set(0,400,800);const f=new Qr(d,c.domElement);s.own(()=>{f.dispose(),c.dispose()}),f.enableDamping=!0,f.autoRotate=!0,f.autoRotateSpeed=.03;const x=new ft().load("Texture_planets/Milkyway.jpg",()=>{c.setClearColor(0,1)});x.mapping=kr,x.colorSpace=Nt,u.background=x,s.listen("resize",()=>{c.setSize(window.innerWidth,window.innerHeight),d.aspect=window.innerWidth/window.innerHeight,d.updateProjectionMatrix()});let p=n;const h=new ft().load("Texture_planets/Sun-texture.jpg"),b=new at(60,64,64),v=new Ji({map:h,emissive:16763955,emissiveMap:h,emissiveIntensity:1.5,metalness:.2,roughness:.5}),g=new qe(b,v);u.add(g);const _=new Hi(16768392,10,0,2);_.position.set(0,0,0),u.add(_);const S=new at(90,64,64),w=new Bt({color:16755251,transparent:!0,opacity:.15,blending:ln,side:Mt,depthWrite:!1}),R=new qe(S,w),y=new Jr(3355494,.6);u.add(y);function T(){const k=Date.now()*.001;g.rotation.y-=.002,R.rotation.y-=.001,R.material.opacity=.12+.03*Math.sin(k*2),e(T)}T();const P=document.createElement("div");P.id="composition-chart-container",P.innerHTML=`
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
    `,document.body.appendChild(P);let N=0;const V=document.createElement("div");V.classList.add("simulation-time"),V.style.cssText=`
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
    `,V.innerText="Time: 0.00 Myr",document.body.appendChild(V),setTimeout(()=>V.style.opacity=1,100);let I=t,D=2e5,U=1e9,B=0,Y=1.5,j=0;const oe=3e3,ie=.02*i;let Z=4e3;const X=64;let se={rMin:.5*i,rMax:5*i,thickness:.05*i},ce=300;const he=[],H=new Bt({color:16777215,transparent:!0,opacity:.9});function be(){const k=se.rMin+Math.random()*(se.rMax-se.rMin),W=Math.random()*Math.PI*2,ne=(Math.random()-.5)*(2*se.thickness),me=new z(k*Math.cos(W),ne,k*Math.sin(W)),Se=Math.sqrt(I*p/k),Be=new z(-Se*Math.sin(W),(Math.random()-.5)*.01*Se,Se*Math.cos(W)),Je=1e21+Math.random()*9e21,Qe=Math.cbrt(3*Je/(4*Math.PI*oe)),je=3*i,ct=k>je?Math.random()*.3+.1:Math.random()*.05,nt=k<1.5*i?Math.random()*.4+.2:Math.random()*.1,Ct=Math.max(0,1-ct-nt),Yt=new $e().setHSL(.6-.4*ct,1,.55),Ge=new at(Math.max(Qe*o*Z,.5),16,16),Xe=new Ji({color:Yt,emissive:Yt.clone().multiplyScalar(.3)}),E=new qe(Ge,Xe);E.position.copy(me.clone().multiplyScalar(o)),u.add(E);const $=new ot,C=new Float32Array(X*3),A=new Float32Array(X*3);for(let re=0;re<X;re++){E.position.toArray(C,re*3);const ve=Math.pow(re/(X-1),1.8);A.fill(ve,re*3,re*3+3)}$.setAttribute("position",new xt(C,3).setUsage(Fi)),$.setAttribute("color",new xt(A,3)),$.setDrawRange(0,0);const O=new xi({color:Yt,vertexColors:!0,transparent:!0,opacity:.55,depthWrite:!1,blending:ln}),q=new ma($,O);return q.frustumCulled=!1,u.add(q),{pos:me,vel:Be,mass:Je,radius:Qe,mesh:E,active:!0,trail:q,composition:{H2O:ct,Fe:nt,SiO2:Ct},trailIndex:0}}function fe(k){for(const W of he)W.mesh&&u.remove(W.mesh),W.trail&&u.remove(W.trail);he.length=0;for(let W=0;W<k;W++)he.push(be())}fe(ce);const Te=new qt;u.add(Te);function pe(k){const W=new at(3,8,8),ne=new qe(W,H.clone());if(ne.position.copy(k),ne.scale.setScalar(1),Te.add(ne),window.TWEEN)new TWEEN.Tween(ne.scale).to({x:15,y:15,z:15},400).easing(TWEEN.Easing.Quadratic.Out).onUpdate(()=>ne.material.opacity*=.95).onComplete(()=>Te.remove(ne)).start();else{let me=1;const Se=()=>{me*=.85,ne.scale.multiplyScalar(1.15),ne.material.opacity=me,me>.05?e(Se):Te.remove(ne)};Se()}}const Re={H2O:0,Fe:0,SiO2:0};function Q(){let k=0,W=0,ne=0,me=0;for(const Se of he)Se.active&&(k+=Se.mass,W+=Se.composition.H2O*Se.mass,ne+=Se.composition.Fe*Se.mass,me+=Se.composition.SiO2*Se.mass);k!==0&&(Re.H2O=(W/k).toFixed(3),Re.Fe=(ne/k).toFixed(3),Re.SiO2=(me/k).toFixed(3))}let K={name:"None",mass:0,radius:0,density:0,H2O:0,Fe:0,SiO2:0};const ge=document.getElementById("chart-mode"),Ee=document.getElementById("toggle-chart"),xe=document.getElementById("charts"),ke=(k,W)=>({type:"line",data:{datasets:[{label:k,data:[],borderColor:W,fill:!1,tension:.2}]},options:{animation:!1,plugins:{legend:{labels:{color:"#fff"}}},scales:{x:{type:"linear",min:0,ticks:{color:"#ccc",callback:ne=>ne.toFixed(2)},title:{text:"Time (Myr)",color:"#ccc",display:!0}},y:{ticks:{color:"#ccc"},beginAtZero:!0,title:{text:"%",color:"#ccc",display:!0}}}}}),Le=new Chart(document.getElementById("chart-h2o"),ke("H₂O (%)","#44aaff")),ue=new Chart(document.getElementById("chart-fe"),ke("Fe (%)","#ffaa44")),De=new Chart(document.getElementById("chart-sio2"),ke("SiO₂ (%)","#88ff88"));Ee.addEventListener("click",()=>{xe.style.display==="none"?(xe.style.display="block",Ee.textContent="Hide graphs"):(xe.style.display="none",Ee.textContent="Show graphs")});function Oe(){e(Oe),window.TWEEN&&TWEEN.update(),N+=D*r;const k=N/r/1e6;V.innerText=`Time: ${k.toFixed(2)} Myr`;for(const W of he){if(!W.active)continue;const ne=W.pos.clone().multiplyScalar(-1),me=ne.lengthSq()+U,Se=Math.sqrt(me),Be=ne.normalize().multiplyScalar(I*p/me);W.vel.addScaledVector(Be,D),Se<ie&&(W.active=!1,u.remove(W.mesh),u.remove(W.trail))}for(let W=0;W<he.length;W++){const ne=he[W];if(ne.active)for(let me=W+1;me<he.length;me++){const Se=he[me];if(!Se.active)continue;const Be=Se.pos.clone().sub(ne.pos),Je=Be.lengthSq()+U;if(Math.sqrt(Je)<Y*(ne.radius+Se.radius)){const nt=ne.mass+Se.mass;for(const E of Object.keys(ne.composition))ne.composition[E]=(ne.composition[E]*ne.mass+Se.composition[E]*Se.mass)/nt;if(ne.vel.multiplyScalar(ne.mass/nt).addScaledVector(Se.vel,Se.mass/nt),j>0){const E=new z(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(j*ne.vel.length());ne.vel.add(E)}ne.mass=nt;const Ct=ne.radius;ne.radius=Math.cbrt(nt);const Yt=ne.radius/Ct;ne.mesh.scale.multiplyScalar(Yt);const Ge=ne.composition.H2O,Xe=new $e().setHSL(.6-.4*Ge,1,.55);ne.mesh.material.color.copy(Xe),ne.mesh.material.emissive.copy(Xe.clone().multiplyScalar(.3)),pe(ne.pos),Se.active=!1,u.remove(Se.mesh),u.remove(Se.trail);continue}const je=I*Se.mass/Je,ct=Be.normalize().multiplyScalar(je*D);ne.vel.add(ct),Se.vel.addScaledVector(ct,-(ne.mass/Se.mass))}}for(const W of he){if(!W.active)continue;W.vel.multiplyScalar(1-B),W.pos.addScaledVector(W.vel,D),W.mesh.position.copy(W.pos.clone().multiplyScalar(o));const ne=W.trail.geometry.attributes.position.array,me=(X-1)*3;Math.hypot(W.mesh.position.x-ne[me],W.mesh.position.y-ne[me+1],W.mesh.position.z-ne[me+2])>Math.max(W.pos.length()*o*.35,1)&&(W.trailIndex=0),ne.copyWithin(0,3),W.mesh.position.toArray(ne,me),W.trailIndex=Math.min(W.trailIndex+1,X),W.trail.geometry.attributes.position.needsUpdate=!0,W.trail.geometry.setDrawRange(X-W.trailIndex,W.trailIndex)}if(Q(),Math.floor(N*10)%5===0){const W=N/r/1e6,ne=ge.value==="average"?Re:K;[Le,ue,De].forEach((me,Se)=>{const Be=Se===0?ne.H2O*100:Se===1?ne.Fe*100:ne.SiO2*100;me.data.datasets[0].data.push({x:W,y:Be}),me.data.datasets[0].data.length>500&&me.data.datasets[0].data.shift(),me.options.scales.x.min=0,me.options.scales.x.max=W;const Je=me.data.datasets[0].data.map(je=>je.y),Qe=Math.max(...Je)*1.2;me.options.scales.y.max=Math.max(100,Qe),me.update()})}f.update(),c.render(u,d)}Oe(),s.listen("resize",()=>{sizes.width=window.innerWidth,sizes.height=window.innerHeight,d.updateProjectionMatrix(),d.aspect=sizes.width/sizes.height,c.setSize(sizes.width,sizes.height)});const L=k=>{if(k===0)return{m:0,e:0};const W=Math.floor(Math.log10(Math.abs(k)));return{m:k/Math.pow(10,W),e:W}},M=(k,W)=>k*Math.pow(10,W);function J(){for(const k of he){if(!k.active)continue;const W=Math.max(1e-6,Math.sqrt(k.pos.x*k.pos.x+k.pos.z*k.pos.z)),ne=Math.atan2(k.pos.z,k.pos.x),me=Math.sqrt(Math.max(0,I*p/W));k.vel.set(-me*Math.sin(ne),0,me*Math.cos(ne)),k.vel.addScaledVector(new z(Math.random()-.5,(Math.random()-.5)*.1,Math.random()-.5).normalize(),me*.05)}}function le(k){ce=Math.round(k),fe(ce),N=0,V.innerText="Time: 0.00 Myr"}const ae=new vl({width:320});ae.domElement.style.cssText=`
        position: absolute;
        top: 160px;
        right: 20px;
        z-index: 100;
        background: rgba(0,0,0,0.6);
        border-radius: 8px;
    `;const de=ae.addFolder("Physics");de.add({sunMass:p},"sunMass",1e28,1e32,1e28).name("Sun mass (kg)").onChange(k=>{p=k});const F=L(I),te={mantissa:F.m,exponent:F.e},ee=de.addFolder("G (scientific)");ee.add(te,"mantissa",.1,9.99,.01).name("mantissa").onChange(()=>{I=M(te.mantissa,te.exponent)}),ee.add(te,"exponent",-11,-1,1).name("exponent (10^e)").onChange(()=>{I=M(te.mantissa,te.exponent)}),de.add({dt:D},"dt",1,1e6,100).name("Time step (yr)").onChange(k=>{D=k}),de.add({softening:U},"softening",0,1e10,1e8).name("Softening (m)").onChange(k=>{U=k});const Me={sunSwallowAU:ie/i};de.add(Me,"sunSwallowAU",.001,.2,.001).name("Sun swallow R (AU)").onChange(k=>{ie=k*i}),de.add({drag:B},"drag",0,.01,1e-4).name("Gas drag").onChange(k=>{B=k}),de.add({mergeFactor:Y},"mergeFactor",.8,3,.05).name("Merge factor").onChange(k=>{Y=k}),de.add({collisionNoise:j},"collisionNoise",0,.5,.01).name("Collision noise").onChange(k=>{j=k});const Pe=ae.addFolder("Disk / Particles");Pe.add({N:ce},"N",50,5e3,50).name("# Planetesimals").onFinishChange(k=>le(k)),Pe.add(se,"rMin",.1,10,.1).name("Inner radius (AU)").onChange(k=>{se.rMin=k*i}),Pe.add(se,"rMax",.5,30,.1).name("Outer radius (AU)").onChange(k=>{se.rMax=k*i}),Pe.add(se,"thickness",0,1,.01).name("Half-thickness (AU)").onChange(k=>{se.thickness=k*i}),ae.addFolder("Visual Settings").add({visualSizeFactor:Z},"visualSizeFactor",1,1e4,10).name("Planet size ×").onChange(k=>{Z=k;for(const W of he)if(W.mesh&&W.active){const ne=Math.max(W.radius*o*Z,.5)/(W.mesh.geometry.parameters.radius||1);W.mesh.scale.setScalar(ne)}});const Ie=ae.addFolder("Actions");Ie.add({reseed:()=>le(ce)},"reseed").name("Reseed disk"),Ie.add({reinit:()=>J()},"reinit").name("Re-init velocities");const Ae=ae.addFolder("Average Composition");Ae.add(Re,"H2O").name("Water").listen(),Ae.add(Re,"Fe").name("Iron").listen(),Ae.add(Re,"SiO2").name("Silicates").listen();const Ue=ae.addFolder("Selected Planet");Ue.add(K,"name").name("Name").listen(),Ue.add(K,"mass").name("Mass (kg)").listen(),Ue.add(K,"radius").name("Radius (m)").listen(),Ue.add(K,"density").name("Density (kg/m³)").listen(),Ue.add(K,"H2O").name("H₂O (%)").listen(),Ue.add(K,"Fe").name("Fe (%)").listen(),Ue.add(K,"SiO2").name("SiO₂ (%)").listen();const He=new Kr,et=new _e;s.listen("click",k=>{if(k.target!==c.domElement)return;et.x=k.clientX/window.innerWidth*2-1,et.y=-(k.clientY/window.innerHeight)*2+1,He.setFromCamera(et,d);const W=He.ray;let ne=null,me=1/0;const Se=80;for(const Be of he){if(!Be.active)continue;const Qe=new z().subVectors(Be.pos,W.origin).dot(W.direction);if(Qe<0)continue;W.origin.clone().addScaledVector(W.direction,Qe).distanceTo(Be.pos)<Be.radius+Se&&Qe<me&&(ne=Be,me=Qe)}if(ne){const Be=ne,Je=4/3*Math.PI*Math.pow(Be.radius,3),Qe=Be.mass/Je,je=Be.composition;K.name=`Planet ${he.indexOf(Be)}`,K.mass=Be.mass.toExponential(2)+" kg",K.radius=(Be.radius/1e3).toFixed(1)+" km",K.density=Qe.toFixed(0)+" kg/m³",K.H2O=(je.H2O*100).toFixed(1),K.Fe=(je.Fe*100).toFixed(1),K.SiO2=(je.SiO2*100).toFixed(1),a&&u.remove(a);const ct=new at(Be.radius*1.4,32,32),nt=new Bt({color:16777215,transparent:!0,opacity:.25,blending:ln,depthWrite:!1});a=new qe(ct,nt),a.position.copy(Be.pos),u.add(a)}else a&&u.remove(a),a=null,K.name="None",K.mass=0,K.radius=0,K.density=0,K.H2O=0,K.Fe=0,K.SiO2=0});function G(){var k;document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(W=>W.remove()),ae&&((k=ae.destroy)==null||k.call(ae)),u.traverse(W=>{W.geometry&&W.geometry.dispose(),W.material&&W.material.dispose()}),c.dispose()}Ma.onclick=()=>{G(),Aa()},wa.onclick=()=>{G(),Ca()},Ea.onclick=()=>{G(),es()}}function Ca(){for(const ue of["earth","solar","space"])document.getElementById(ue+"-system-button").setAttribute("aria-pressed",String(ue==="solar"));const s=Ta(),e=ue=>s.frame(ue);s.listen("click",()=>{document.getElementById("bg-music").play()}),Ma.onclick=function(){t(),Aa()},wa.onclick=function(){t(),Ca()},Ea.onclick=function(){t(),es()};function t(){for(let ue=r.children.length-1;ue>=0;ue--){let De=r.children[ue];De instanceof qe&&(De.geometry.dispose(),De.material.dispose(),r.remove(De))}}let n=document.getElementById("cut-earth-button");n.style.display="none";let i=document.getElementById("exit-clipping-button");i.style.display="none";var r=new Xr,o=new Pt(75,window.innerWidth/window.innerHeight,.005,1e3);const a=document.querySelector(".webgl");var l=new er({canvas:a});l.setPixelRatio(2);const c={width:innerWidth,height:innerHeight};var u=new Qr(o,l.domElement);s.own(()=>{u.dispose(),l.dispose()}),u.enableZoom=!0,u.enableRotate=!0,u.minDistance=0,u.maxDistance=50,u.rotateSpeed=.5,u.zoomSpeed=.5,u.enableDamping=!0,u.autoRotate=!0,u.autoRotateSpeed=.1;var v=[],d=new qt,f=[],m=new ba,x=new ft().load("Texture_planets/Milkyway.jpg"),p=new at(100,64,64),h=new Bt({map:x});h.side=Mt,h.renderOrder=-1;var b=new qe(p,h);r.add(b),r.add(d);var v=[],g=[{name:"Sun",radius:3,distance:0,color:16763955,info:"Hot sun.",rotationSpeed:.01,orbitSpeed:0},{name:"Mercury",radius:.05,distance:5.8,color:12171705,info:"Mercury is the closest planet to the sun and is known for its extreme temperatures.",rotationSpeed:.02,orbitSpeed:.03},{name:"Venus",radius:.1,distance:6.2,color:16750899,info:"Venus is the second planet from the sun and is known for its thick atmosphere.",rotationSpeed:.03,orbitSpeed:.02},{name:"Earth",radius:.1,distance:6.5,color:3381759,info:"Earth is the third planet from the sun and is the only known planet to support life.",rotationSpeed:.04,orbitSpeed:.01},{name:"Mars",radius:.1,distance:9.5,color:16729344,info:"Mars is the fourth planet from the sun and is known as the Red Planet due to its reddish appearance.",rotationSpeed:.05,orbitSpeed:.009},{name:"Jupiter",radius:.25,distance:10.7,color:16113232,info:"Jupiter is the fifth planet from the sun and is the largest planet in our solar system.",rotationSpeed:.06,orbitSpeed:.008},{name:"Saturn",radius:.2,distance:16,color:15657130,info:"Saturn is the sixth planet from the sun and is known for its large ring system.",rotationSpeed:.07,orbitSpeed:.007},{name:"Uranus",radius:.15,distance:25.7,color:6724095,info:"Uranus is the seventh planet from the sun and is known for its unique tilt on its axis.",rotationSpeed:.08,orbitSpeed:.006},{name:"Neptune",radius:.15,distance:36.6,color:3394815,info:"Neptune is the eighth planet from the sun and is known for its blue color.",rotationSpeed:.08,orbitSpeed:.005}],_=new ft().load("Texture_planets/Sun-texture.jpg"),S=new at(g[0].radius,64,64),w=new Bt({map:_}),R=new qe(S,w);d.add(R),f.push(R);for(var y=1;y<g.length;y++){const ue=g[y].name==="Earth";var T=new at(g[y].radius,ue?180:64,ue?90:64),P=new ft().load(ue?"Texture_planets/Earth2-texture.jpg":"Texture_planets/"+g[y].name+"-texture.jpg"),N;if(ue){P.colorSpace=Nt,P.anisotropy=Math.min(8,l.capabilities.getMaxAnisotropy());const De=new ft().load("Texture_planets/Earth-bump-map.jpg");N=new kn({map:P,displacementMap:De,displacementScale:.006,bumpMap:De,bumpScale:.0015,shininess:8});const Oe=T,L=N,M=P;s.own(()=>{Oe.dispose(),L.dispose(),M.dispose(),De.dispose()})}else N=new Bt({map:P});var V=new qe(T,N);V.position.x=g[y].distance,d.add(V),f.push(V)}var I=new Hi(16777215,1,100);I.position.set(0,0,0),r.add(I),I.intensity=2,I.color.setHex(16777215);var D=new Jr(16777215,.5);r.add(D),o.position.set(10,5,10),o.lookAt(0,0,0);const U=[],B=768,Y=96;for(let ue=1;ue<g.length;ue++){const De=g[ue],Oe=Array.from({length:B},(te,ee)=>{const Me=ee/B*Math.PI*2;return new z(De.distance*Math.cos(Me),0,De.distance*Math.sin(Me))}),L=new zs(new ot().setFromPoints(Oe),new xi({color:10334148,transparent:!0,opacity:.24,depthWrite:!1}));d.add(L),v.push(L);const M=new Float32Array((Y+1)*3),J=new Float32Array(M.length),le=new $e(De.color),ae=Math.min(.45,De.orbitSpeed*10*2.5);for(let te=0;te<=Y;te++){const ee=te/Y,Me=-(1-ee)*ae,Pe=Math.pow(ee,1.6);M[te*3]=De.distance*Math.cos(Me),M[te*3+2]=De.distance*Math.sin(Me),J[te*3]=le.r*Pe,J[te*3+1]=le.g*Pe,J[te*3+2]=le.b*Pe}const de=new ot;de.setAttribute("position",new xt(M,3)),de.setAttribute("color",new xt(J,3));const F=new ma(de,new xi({vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1,blending:ln}));F.userData.planetIndex=ue,d.add(F),U.push(F)}s.own(()=>{for(const ue of[...v,...U])ue.geometry.dispose(),ue.material.dispose()}),s.listen("resize",()=>{c.width=window.innerWidth,c.height=window.innerHeight,o.updateProjectionMatrix(),o.aspect=c.width/c.height,l.setSize(c.width,c.height)});const j=f[3],oe=.027,ie=.28,Z=new ft().load("Texture_planets/Moon-texture.jpg");Z.colorSpace=Nt,Z.anisotropy=Math.min(8,l.capabilities.getMaxAnisotropy());const X=new qe(new at(oe,48,32),new Ji({map:Z,roughness:1,metalness:0}));X.position.copy(j.position).add(new z(ie,0,0)),d.add(X);const se=new zs(new ot().setFromPoints(Array.from({length:96},(ue,De)=>new z(ie*Math.cos(De/96*Math.PI*2),0,ie*Math.sin(De/96*Math.PI*2)))),new xi({color:10333892,transparent:!0,opacity:.6}));d.add(se),s.own(()=>{X.geometry.dispose(),X.material.dispose(),Z.dispose(),se.geometry.dispose(),se.material.dispose()});const ce=f[g.findIndex(ue=>ue.name==="Jupiter")],he=.041,H=.65,be=new ft().load("Texture_planets/Ganymede-texture.jpg");be.colorSpace=Nt,be.anisotropy=Math.min(8,l.capabilities.getMaxAnisotropy());const fe=new qe(new at(he,48,32),new Ji({map:be,roughness:1,metalness:0}));fe.position.copy(ce.position).add(new z(H,0,0)),d.add(fe);const Te=new zs(new ot().setFromPoints(Array.from({length:96},(ue,De)=>new z(H*Math.cos(De/96*Math.PI*2),0,H*Math.sin(De/96*Math.PI*2)))),new xi({color:12174810,transparent:!0,opacity:.6}));Te.position.copy(ce.position),d.add(Te),s.own(()=>{fe.geometry.dispose(),fe.material.dispose(),be.dispose(),Te.geometry.dispose(),Te.material.dispose()});const pe=[...f,X,fe],Re=[...g,{name:"Moon",radius:oe,info:"Earth’s natural satellite. Watch it orbit Earth as both travel around the Sun. The lunar orbit and speed are exaggerated for visibility. Surface imagery: NASA’s Scientific Visualization Studio / LROC (CGI Moon Kit)."},{name:"Ganymede",radius:he,info:"Ganymede is Jupiter’s largest moon and the largest moon in the Solar System. Explore its contrasting dark cratered terrain and bright grooved terrain. It travels around Jupiter as Jupiter orbits the Sun. Sizes, distances and speeds are exaggerated for visibility. Surface mosaic: NASA / JPL / USGS, Voyager and Galileo spacecraft."}],Q=xg({Vector3:z,planets:Re,bodies:pe,camera:o,controls:u,lifetime:s}),K=new Kr,ge=new _e,Ee=new z;let xe=null;s.listen("pointerdown",ue=>{ue.target!==a||ue.button!==0||(xe={x:ue.clientX,y:ue.clientY,id:ue.pointerId,dragged:!1})}),s.listen("pointermove",ue=>{xe&&ue.pointerId===xe.id&&Math.hypot(ue.clientX-xe.x,ue.clientY-xe.y)>6&&(xe.dragged=!0)}),s.listen("pointercancel",()=>{xe=null}),s.listen("pointerup",ue=>{const De=xe;if(xe=null,!De||De.id!==ue.pointerId||De.dragged||ue.target!==a)return;const Oe=a.getBoundingClientRect();ge.set((ue.clientX-Oe.left)/Oe.width*2-1,-(ue.clientY-Oe.top)/Oe.height*2+1),K.setFromCamera(ge,o);const L=K.intersectObjects(pe,!1)[0];for(const J of Q.researchSites){if(!J.marker.visible||!J.marker.parent.visible)continue;const le=K.intersectObject(J.marker,!1)[0];if(le&&(!L||le.distance<L.distance)){J.openSite();return}}let M=L?pe.indexOf(L.object):-1;if(M<0){let J=10;pe.forEach((le,ae)=>{if(Ee.copy(le.position).project(o),Ee.z<-1||Ee.z>1)return;const de=Math.hypot((Ee.x+1)*Oe.width/2+Oe.left-ue.clientX,(1-Ee.y)*Oe.height/2+Oe.top-ue.clientY);de<J&&(J=de,M=ae)})}M>=0&&Q.selectBody(M)});let ke=0;function Le(){e(Le);const ue=Math.min(m.getDelta(),.1);Q.paused||(ke+=ue);for(var De=0;De<f.length;De++){var Oe=f[De],L=g[De];Q.paused||(Oe.rotation.y+=L.rotationSpeed*ue),Oe.position.x=L.distance*Math.cos(L.orbitSpeed*ke*10),Oe.position.z=L.distance*Math.sin(L.orbitSpeed*ke*10)}const M=ke*1.2;X.position.copy(j.position).add(new z(ie*Math.cos(M),0,ie*Math.sin(M))),X.rotation.y=-M,se.position.copy(j.position),se.visible=Q.showOrbits;const J=ke*.75;fe.position.copy(ce.position).add(new z(H*Math.cos(J),0,H*Math.sin(J))),fe.rotation.y=-J,Te.position.copy(ce.position),Te.visible=Q.showOrbits,v.forEach(le=>{le.visible=Q.showOrbits}),U.forEach(le=>{le.visible=Q.showOrbits,le.rotation.y=-(g[le.userData.planetIndex].orbitSpeed*ke*10)%(Math.PI*2)}),Q.update(ue),u.update(),l.setSize(c.width,c.height),l.render(r,o)}Le()}function es(){for(const H of["earth","solar","space"])document.getElementById(H+"-system-button").setAttribute("aria-pressed",String(H==="earth"));const s=Ta(),e=H=>s.frame(H);s.listen("click",()=>{document.getElementById("bg-music").play()}),Ma.onclick=function(){t(),Aa()},wa.onclick=function(){t(),Ca()},Ea.onclick=function(){t(),es()};function t(){document.querySelectorAll(".lil-gui").forEach(H=>H.remove()),document.querySelectorAll(".tomography-status").forEach(H=>H.remove()),document.querySelectorAll("button").forEach(H=>{(H.textContent.includes("Full Earth")||H.textContent.includes("Half Earth")||H.textContent.includes("Hidden (click for Full)"))&&H.remove()}),document.querySelectorAll("canvas").forEach(H=>{H.width===256&&H.height===32&&H.remove()});for(let H=n.children.length-1;H>=0;H--){let be=n.children[H];be instanceof qe&&be!==g&&be!==f&&(be.geometry.dispose(),be.material.dispose(),n.remove(be))}}var n=new Xr,i=new Pt(75,window.innerWidth/window.innerHeight,.005,1e3);const r=document.querySelector(".webgl");var o=new er({canvas:r});o.setPixelRatio(2);const a={width:innerWidth,height:innerHeight};var l=new Qr(i,o.domElement);s.own(()=>{l.dispose(),o.dispose()}),l.enableZoom=!0,l.enableRotate=!0,l.minDistance=0,l.maxDistance=50,l.rotateSpeed=.5,l.zoomSpeed=.5,l.enableDamping=!0;var c=new ft().load("Texture_planets/Milkyway.jpg"),u=new at(100,64,64),d=new Bt({map:c});d.side=Mt,d.renderOrder=-1;var f=new qe(u,d);n.add(f);for(var m=[{name:"Earth",radius:.11,color:3381759,info:"Earth is the third planet from the sun and is the only known planet to support life."}],x=0;x<m.length;x++){var p=new at(m[x].radius,720,360),h=new ft().load("Texture_planets/Earth2-texture.jpg"),b=new ft().load("Texture_planets/Earth-bump-map.jpg",H=>S.alignSurface(H,.11,.015)),v=new kn({map:h,displacementMap:b,displacementScale:.015}),g=new qe(p,v);g.position.set(0,0,0),n.add(g)}s.own(()=>{g.geometry.dispose(),g.material.dispose(),h.dispose(),b.dispose()});const _=ig();_.layers;const S=Sa(g,.11,_.layerHost,{researchEnabled:!0,atmosphereEnabled:!1,detailHost:_.detailHost,onSelect:()=>_.showDetails()}),w=_.layerHost.querySelector("[data-etopo-hd]"),R=_.layerHost.querySelector(".etopo-status"),y=ng({planet:g,camera:i,enabled:()=>w.checked,status:_.layerHost.querySelector(".regional-relief-status")});s.own(y.dispose);const T=o.capabilities.maxTextureSize>=8192?"8k":"4k";let P,N,V=null,I=!1;function D(){const H=w.checked?P??null:null;for(const be of[g.material,V])be&&(be.bumpMap=H,be.bumpScale=.006,be.needsUpdate=!0)}w.onchange=()=>{if(D(),!w.checked){R.textContent="";return}if(P){R.textContent=T==="8k"?"8K detail loaded.":"4K detail loaded for this device.";return}R.textContent="Loading ETOPO relief…",!N&&(N=new ft().load(`Texture_planets/Earth-ETOPO2022-${T}.jpg`,H=>{if(I){H.dispose();return}N=null,P=H,D(),w.checked&&(R.textContent=T==="8k"?"8K detail loaded.":"4K detail loaded for this device.")},void 0,()=>{I||(N==null||N.dispose(),N=null,w.checked=!1,R.textContent="Could not load ETOPO relief. Turn it on to retry.",D())}))},s.own(()=>{I=!0,P==null||P.dispose(),N==null||N.dispose()}),_.onHideDetails=()=>S.stopMedia(),s.own(()=>{S.dispose(),_.dispose()});let U=null;const B=new Kr;s.listen("pointerdown",H=>{U=H.target===r&&H.button===0?{x:H.clientX,y:H.clientY}:null}),s.listen("pointerup",H=>{if(!U||H.target!==r||!g.parent||_.root.hidden)return;const be=Math.hypot(H.clientX-U.x,H.clientY-U.y);if(U=null,be>6)return;const fe=r.getBoundingClientRect();if(S.pickVolcano(i,fe,H.clientX,H.clientY))return;B.setFromCamera(new _e((H.clientX-fe.left)/fe.width*2-1,-(H.clientY-fe.top)/fe.height*2+1),i);const Te=S.sites.filter(Q=>Q.marker.visible&&Q.marker.parent.visible),pe=B.intersectObjects(Te.map(Q=>Q.marker),!1)[0],Re=B.intersectObject(g,!1)[0];pe&&(!Re||pe.distance<Re.distance)&&Te.find(Q=>Q.marker===pe.object).openSite()});const Y=new ba;let j=document.getElementById("cut-earth-button");j.style.display="block",j.onclick=function(){g.material.visible=!1,S.setMantleView(!0),j.style.display="none",ie.style.display="block",t(),oe()};function oe(){const be=[{name:"Earth",radius:.11,color:3381759,info:"Earth is the third planet from the Sun and the only known planet to support life."}][0].radius,fe=be*.55,Te=new at(be,180,90),pe=new ft().load("Texture_planets/Earth2-texture.jpg"),Re=new ft().load("Texture_planets/Earth-bump-map.jpg"),Q=new kn({map:pe,displacementMap:Re,displacementScale:.01,transparent:!0,opacity:.2,side:En,depthWrite:!1,blending:ln});V=Q,D();const K=new qe(Te,Q);n.add(K);const ge=new at(be,180,90,0,Math.PI,0,Math.PI),Ee=new ft().load("Texture_planets/Earth2-half-texture.jpg"),xe=new ft().load("Texture_planets/Earth-half-bump-map.jpg"),ke=new kn({map:Ee,displacementMap:xe,displacementScale:.01,transparent:!0,opacity:.2,side:En,depthWrite:!1,blending:ln}),Le=new qe(ge,ke);Le.visible=!1,n.add(Le),K.renderOrder=0,Le.renderOrder=1;const ue=new at(fe,64,64),De=new Ji({color:5592405,roughness:.7,metalness:.4}),Oe=new qe(ue,De);n.add(Oe);const L=new jm(14281215,2495261,.75),M=new Hi(16777215,1.8,2);M.position.set(be*3,be*2.2,be*3.5);const J=new Hi(7514111,1.3,2);J.position.set(-be*3,be*.8,-be*2.5),Oe.add(L,M,J);const le=64;let ae,de;function F(Ge){ae&&n.remove(ae,de);const Xe=new kn({color:4159999,emissive:465741,emissiveIntensity:.45,specular:14214911,shininess:85,transparent:!0,opacity:.74,side:En,depthWrite:!1}),E=new kn({color:16732223,emissive:4852485,emissiveIntensity:.4,specular:16768728,shininess:78,transparent:!0,opacity:.74,side:En,depthWrite:!1}),$=12e4;ae=new gl(Ge,Xe,!1,!1,$),de=new gl(Ge,E,!1,!1,$),ae.scale.setScalar(be),de.scale.setScalar(be),ae.renderOrder=3,de.renderOrder=4,n.add(ae,de)}const te=[];for(let Ge=25;Ge<=2900;Ge+=25)te.push(Ge);const ee="SP12RTS_5defquid/",Pe=te.map(Ge=>`SP12RTS..ES.${String(Ge).padStart(4,"0")}.eqdst.5.latlon.dat`).map(async Ge=>{const Xe=await fetch(`${ee}${Ge}`);if(!Xe.ok)throw new Error(`Could not load ${Ge} (${Xe.status})`);return Xe.text()}),Ce=new vl({width:300});Ce.domElement.style.cssText=`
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
  `,document.body.appendChild(Ie);const Ae={fastThreshold:.5,slowThreshold:.6,opacity:.72,surfaceOpacity:.2,depthMin:800,depthMax:2850};let Ue=null;function He(){return new Promise(Ge=>e(Ge))}function et(Ge,Xe,E,$,C,A,O){const q=($+1)*.5*(E-1),re=(C+1)*.5*(E-1),ve=(A+1)*.5*(E-1),ye=Math.floor(q),ze=Math.floor(re),Fe=Math.floor(ve),Ne=q-ye,Ve=re-ze,Ze=ve-Fe;for(let rt=0;rt<=1;rt++){const dt=Fe+rt;if(dt<=0||dt>=E-1)continue;const Ke=rt?Ze:1-Ze;for(let We=0;We<=1;We++){const nn=ze+We;if(nn<=0||nn>=E-1)continue;const ht=We?Ve:1-Ve;for(let Rt=0;Rt<=1;Rt++){const rn=ye+Rt;if(rn<=0||rn>=E-1)continue;const Zt=(Rt?Ne:1-Ne)*ht*Ke,Kn=dt*E*E+nn*E+rn;Ge[Kn]+=O*Zt,Xe[Kn]+=Zt}}}}async function G(Ge){const Xe=le,E=Xe**3,$=new Float32Array(E),C=new Float32Array(E);for(let ye=0;ye<Ge.length;ye++){const ze=1-te[ye]/6371,Fe=Ge[ye].trim().split(`
`);for(const Ne of Fe){const Ve=Ne.trim().split(/\s+/);if(Ve.length<3)continue;const Ze=Number(Ve[0])*Math.PI/180;let rt=Number(Ve[1]);rt>180&&(rt-=360);const dt=rt*Math.PI/180,Ke=Number(Ve[2]);if(!Number.isFinite(Ke))continue;const We=Math.cos(Ze);et($,C,Xe,ze*We*Math.cos(dt),ze*Math.sin(Ze),ze*We*Math.sin(dt),Ke)}ye%12===0&&await He()}let A=new Float32Array(E),O=new Uint8Array(E);for(let ye=0;ye<E;ye++)C[ye]>1e-5&&(A[ye]=$[ye]/C[ye],O[ye]=1);const q=Xe,re=Xe*Xe;for(let ye=0;ye<3;ye++){const ze=A.slice(),Fe=O.slice();for(let Ne=1;Ne<Xe-1;Ne++){const Ve=Ne/(Xe-1)*2-1;for(let Ze=1;Ze<Xe-1;Ze++){const rt=Ze/(Xe-1)*2-1;for(let dt=1;dt<Xe-1;dt++){const Ke=Ne*re+Ze*q+dt;if(O[Ke])continue;const We=dt/(Xe-1)*2-1,nn=Math.sqrt(We*We+rt*rt+Ve*Ve);if(nn<1-2900/6371||nn>1.01)continue;const ht=[Ke-1,Ke+1,Ke-q,Ke+q,Ke-re,Ke+re];let Rt=0,rn=0;for(const Zt of ht)O[Zt]&&(Rt+=A[Zt],rn++);rn>=2&&(ze[Ke]=Rt/rn,Fe[Ke]=1)}}}A=ze,O=Fe,await He()}const ve=new Float32Array(E);for(let ye=0;ye<Xe;ye++){const ze=ye/(Xe-1)*2-1;for(let Fe=0;Fe<Xe;Fe++){const Ne=Fe/(Xe-1)*2-1;for(let Ve=0;Ve<Xe;Ve++){const Ze=Ve/(Xe-1)*2-1;ve[ye*re+Fe*q+Ve]=(1-Math.sqrt(Ze*Ze+Ne*Ne+ze*ze))*6371}}}return{field:A,populated:O,depthByCell:ve}}function k(){if(!Ue)return;const{field:Ge,populated:Xe,depthByCell:E}=Ue,$=new Float32Array(Ge.length),C=new Float32Array(Ge.length);for(let q=0;q<Ge.length;q++){const re=E[q];!Xe[q]||re<Ae.depthMin||re>Ae.depthMax||(Ge[q]>0&&($[q]=Ge[q]),Ge[q]<0&&(C[q]=-Ge[q]))}ae.field=$,de.field=C,ae.isolation=Ae.fastThreshold,de.isolation=Ae.slowThreshold,ae.material.opacity=Ae.opacity,de.material.opacity=Ae.opacity,ae.normal_cache.fill(0),de.normal_cache.fill(0),ae.update(),de.update(),ae.visible=ae.count>0,de.visible=de.count>0;const A=Math.round(ae.count/3),O=Math.round(de.count/3);Ie.textContent=`Isolayers ready: ${A.toLocaleString()} fast (blue), ${O.toLocaleString()} slow (red)`,console.log(`✅ Mantle anomalies rendered: ${A} fast and ${O} slow triangles`)}F(le),Promise.all(Pe).then(G).then(Ge=>{Ue=Ge,k()}).catch(Ge=>{Ie.textContent=`Tomography loading failed: ${Ge.message}`,Ie.style.color="#ff8b80",console.error("Tomography loading failed:",Ge)}),Ce.add(Ae,"fastThreshold",.2,2.5,.1).name("Fast dlnVs (+%)").onFinishChange(k),Ce.add(Ae,"slowThreshold",.2,2.5,.1).name("Slow dlnVs (-%)").onFinishChange(k),Ce.add(Ae,"opacity",.1,1,.05).name("Isolayer opacity").onChange(k),Ce.add(Ae,"surfaceOpacity",0,1,.05).name("Surface opacity").onChange(Ge=>{me===0&&(K.material.opacity=Ge),me===1&&(Le.material.opacity=Ge)}),Ce.add(Ae,"depthMin",0,2800,100).name("Min Depth (km)").onFinishChange(k),Ce.add(Ae,"depthMax",100,2900,100).name("Max Depth (km)").onFinishChange(k);function W(Ge,Xe,E){const $=Ge.material.opacity,C=300,A=performance.now();function O(q){const re=Math.min((q-A)/C,1);Ge.material.opacity=$+(Xe-$)*re,re<1?e(O):E&&E()}e(O),Ge.visible=!0}const ne=document.createElement("button");ne.textContent="🌍 Full Earth (click for Half)",ne.style.cssText=`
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
  `,ne.onmouseenter=()=>ne.style.background="rgba(255,255,255,0.2)",ne.onmouseleave=()=>ne.style.background="rgba(0,0,0,0.7)",document.body.appendChild(ne);let me=0,Se=!1;ne.addEventListener("click",()=>{Se||(Se=!0,me=(me+1)%3,me===0?(W(K,Ae.surfaceOpacity,()=>Se=!1),W(Le,0,()=>Se=!1),ne.textContent="🌍 Full Earth (click for Half)"):me===1?(W(K,0,()=>Se=!1),W(Le,Ae.surfaceOpacity,()=>Se=!1),ne.textContent="🌓 Half Earth (click to Hide)"):(W(K,0,()=>Se=!1),W(Le,0,()=>Se=!1),ne.textContent="❌ Hidden (click for Full)"))});const Be=document.createElement("canvas");Be.width=256,Be.height=32;const Je=Be.getContext("2d"),Qe=Je.createLinearGradient(0,0,256,0);Qe.addColorStop(0,"red"),Qe.addColorStop(1,"blue"),Je.fillStyle=Qe,Je.fillRect(0,0,256,32);const je=new $r(Be),ct=new Wr(.05,.05*.12),nt=new Bt({map:je,side:Mt,transparent:!0}),Ct=new qe(ct,nt);Ct.rotation.y=-Math.PI/2,Ct.rotation.x=-Math.PI,Ct.position.set(.1,-.1,0),n.add(Ct),new vg().load("https://threejs.org/examples/fonts/helvetiker_regular.typeface.json",function(Ge){var Xe="Warm",E="Cold",$=new ml(Xe,{font:Ge,size:.003,height:.0015}),C=new ml(E,{font:Ge,size:.003,height:.0015}),A=new Bt({color:16777215,side:En}),O=new qe($,A),q=new qe(C,A);O.position.set(.1,-.1,.04),O.rotation.y=Math.PI/2,q.position.set(.1,-.1,-.03),q.rotation.y=O.rotation.y,n.add(O),n.add(q)})}let ie=document.getElementById("exit-clipping-button");ie.style.display="none",ie.onclick=function(){t(),Z()};function Z(){V=null,g.material.visible=!0,S.setMantleView(!1),j.style.display="block",ie.style.display="none",n.add(f),i.lookAt(g.position)}var X=new Hi(16777215,1,100);X.position.set(0,3,3),n.add(X),X.intensity=.5,X.color.setHex(16777215);var se=new Jr(16777215,.8);n.add(se),i.position.z=5,i.position.set(.25,0,0),i.lookAt(g.position),s.listen("resize",()=>{a.width=window.innerWidth,a.height=window.innerHeight,i.updateProjectionMatrix(),i.aspect=a.width/a.height,o.setSize(a.width,a.height)});const ce=()=>{o.render(n,i),e(ce)};ce();function he(){e(he),S.update(Math.min(Y.getDelta(),.1)),l.update(),y.update(),o.setSize(a.width,a.height),o.render(n,i)}he()}document.querySelector(".menu-toggle").addEventListener("click",Mg);document.querySelectorAll(".content a:not(.standalone-link)").forEach(s=>{s.addEventListener("click",function(){var e=this.textContent.trim();wg(e)})});function Mg(){var s=document.getElementById("sidebar");s.classList.toggle("open"),s.classList.contains("open")?(document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(e=>{e.style.display="none"}),document.querySelectorAll(".lil-gui, button").forEach(e=>{e.style.zIndex="1"})):(document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(e=>{e.style.display="block",e.style.opacity="1"}),document.querySelectorAll(".lil-gui, button").forEach(e=>{e.style.zIndex="101"}))}function wg(s){document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(n=>{n.style.display="none"});var e=document.getElementById("sidebar"),t=document.getElementById("sidebarContent");document.querySelectorAll(".lil-gui, button").forEach(n=>{n.style.zIndex="1"}),s==="About me"?fetch("files/about_me.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="Research"?fetch("files/research.html").then(n=>n.text()).then(n=>{t.innerHTML=n,Tg()}):s==="Publications"?fetch("files/publications.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="View my CV"?fetch("files/curriculum.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="Outreach"?fetch("files/outreach.html").then(n=>{if(!n.ok)throw new Error("Outreach unavailable");return n.text()}).then(n=>{t.innerHTML=n}).catch(()=>{t.textContent="Unable to load Outreach. Please try again."}):s==="Social Networks"||s==="Connect"?fetch("files/social_networks.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="Model Gallery"?fetch("files/model_gallery.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="News"&&fetch("files/news.html").then(n=>n.text()).then(n=>{t.innerHTML=n,Eg()}),e.classList.add("open")}function Eg(){document.querySelectorAll(".news-frame").forEach(s=>{const e=s.querySelector(".news-summary p");if(e&&e.scrollHeight>e.clientHeight+5){const t=document.createElement("button");t.className="expand-btn",t.textContent="Show more",t.onclick=()=>{const n=s.classList.toggle("expanded");t.textContent=n?"Show less":"Show more"},s.appendChild(t)}}),document.querySelectorAll(".news-image").forEach(s=>{s.style.cursor="pointer",s.addEventListener("click",()=>Ag(s.src,s.alt))})}function Tg(){document.querySelectorAll(".toggle-btn").forEach(s=>{s.addEventListener("click",()=>{const e=s.closest(".research-card");e&&(e.classList.toggle("expanded"),s.textContent=e.classList.contains("expanded")?"Show less":"Show more")})})}function Ag(s,e){const t=document.createElement("div");t.className="lightbox-overlay";const n=document.createElement("img");n.src=s,n.alt=e,n.className="lightbox-image";const i=document.createElement("span");i.className="lightbox-close",i.innerHTML="&times;",i.onclick=()=>document.body.removeChild(t),t.appendChild(n),t.appendChild(i),document.body.appendChild(t),t.addEventListener("click",r=>{r.target===t&&document.body.removeChild(t)})}const Ws=document.getElementById("bg-music"),Ir=document.getElementById("volume-slider");Ws&&Ir&&(Ws.volume=Ir.value,Ir.addEventListener("input",()=>{Ws.volume=Ir.value}));
