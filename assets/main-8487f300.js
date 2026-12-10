import"./modulepreload-polyfill-3cfb730f.js";import"./record-filters-86f6a2e7.js";import"./outreach-filters-d52f3eda.js";import Zl from"https://cdn.jsdelivr.net/npm/lil-gui@0.19/+esm";/**
 * @license
 * Copyright 2010-2022 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const za="148",fi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},pi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nc=0,io=1,Uc=2,Kl=1,Bc=2,Qi=3,ri=0,Ut=1,Pn=2,vr=3,Bn=0,ki=1,yn=2,ro=3,so=4,Gc=5,Pi=100,Vc=101,Hc=102,ao=103,oo=104,Wc=200,qc=201,$c=202,jc=203,Ql=204,ec=205,Xc=206,Yc=207,Jc=208,Zc=209,Kc=210,Qc=0,eu=1,tu=2,xa=3,nu=4,iu=5,ru=6,su=7,ka=0,au=1,ou=2,In=0,lu=1,cu=2,uu=3,du=4,hu=5,tc=300,Ni=301,Ui=302,os=303,va=304,fs=306,ya=1e3,pn=1001,_a=1002,Jt=1003,lo=1004,Ls=1005,ln=1006,fu=1007,lr=1008,si=1009,pu=1010,mu=1011,nc=1012,gu=1013,Qn=1014,ei=1015,cr=1016,xu=1017,vu=1018,Fi=1020,yu=1021,_u=1022,mn=1023,bu=1024,wu=1025,ti=1026,Bi=1027,Su=1028,Mu=1029,Eu=1030,Tu=1031,Au=1033,Ps=33776,Rs=33777,Ds=33778,Is=33779,co=35840,uo=35841,ho=35842,fo=35843,Cu=36196,po=37492,mo=37496,go=37808,xo=37809,vo=37810,yo=37811,_o=37812,bo=37813,wo=37814,So=37815,Mo=37816,Eo=37817,To=37818,Ao=37819,Co=37820,Lo=37821,Po=36492,ai=3e3,xt=3001,Lu=3200,Pu=3201,Fa=0,Ru=1,Zt="srgb",ur="srgb-linear",zs=7680,Du=519,ba=35044,Di=35048,Ro="300 es",wa=1035;class ui{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}}const Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Do=1234567;const nr=Math.PI/180,ls=180/Math.PI;function _n(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[r&255]+Ht[r>>8&255]+Ht[r>>16&255]+Ht[r>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function Dt(r,e,t){return Math.max(e,Math.min(t,r))}function Oa(r,e){return(r%e+e)%e}function Iu(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function zu(r,e,t){return r!==e?(t-r)/(e-r):0}function ir(r,e,t){return(1-t)*r+t*e}function ku(r,e,t,n){return ir(r,e,1-Math.exp(-t*n))}function Fu(r,e=1){return e-Math.abs(Oa(r,e*2)-e)}function Ou(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Nu(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Uu(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Bu(r,e){return r+Math.random()*(e-r)}function Gu(r){return r*(.5-Math.random())}function Vu(r){r!==void 0&&(Do=r);let e=Do+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hu(r){return r*nr}function Wu(r){return r*ls}function Sa(r){return(r&r-1)===0&&r!==0}function qu(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function cs(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function $u(r,e,t,n,i){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),d=s((e-n)/2),h=o((e-n)/2),p=s((n-e)/2),v=o((n-e)/2);switch(i){case"XYX":r.set(a*u,l*d,l*h,a*c);break;case"YZY":r.set(l*h,a*u,l*d,a*c);break;case"ZXZ":r.set(l*d,l*h,a*u,a*c);break;case"XZX":r.set(a*u,l*v,l*p,a*c);break;case"YXY":r.set(l*p,a*u,l*v,a*c);break;case"ZYZ":r.set(l*v,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Dn(r,e){switch(e.constructor){case Float32Array:return r;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function mt(r,e){switch(e.constructor){case Float32Array:return r;case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var er=Object.freeze({__proto__:null,DEG2RAD:nr,RAD2DEG:ls,generateUUID:_n,clamp:Dt,euclideanModulo:Oa,mapLinear:Iu,inverseLerp:zu,lerp:ir,damp:ku,pingpong:Fu,smoothstep:Ou,smootherstep:Nu,randInt:Uu,randFloat:Bu,randFloatSpread:Gu,seededRandom:Vu,degToRad:Hu,radToDeg:Wu,isPowerOfTwo:Sa,ceilPowerOfTwo:qu,floorPowerOfTwo:cs,setQuaternionFromProperEuler:$u,normalize:mt,denormalize:Dn});class Te{constructor(e=0,t=0){Te.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class an{constructor(){an.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(e,t,n,i,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],p=n[5],v=n[8],m=i[0],f=i[3],b=i[6],y=i[1],g=i[4],x=i[7],w=i[2],M=i[5],L=i[8];return s[0]=o*m+a*y+l*w,s[3]=o*f+a*g+l*M,s[6]=o*b+a*x+l*L,s[1]=c*m+u*y+d*w,s[4]=c*f+u*g+d*M,s[7]=c*b+u*x+d*L,s[2]=h*m+p*y+v*w,s[5]=h*f+p*g+v*M,s[8]=h*b+p*x+v*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*s,p=c*s-o*l,v=t*d+n*h+i*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/v;return e[0]=d*m,e[1]=(i*c-u*n)*m,e[2]=(a*n-i*o)*m,e[3]=h*m,e[4]=(u*t-i*l)*m,e[5]=(i*s-a*t)*m,e[6]=p*m,e[7]=(n*l-c*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ks.makeScale(e,t)),this}rotate(e){return this.premultiply(ks.makeRotation(-e)),this}translate(e,t){return this.premultiply(ks.makeTranslation(e,t)),this}makeTranslation(e,t){return this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ks=new an;function ic(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function dr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ni(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ts(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Fs={[Zt]:{[ur]:ni},[ur]:{[Zt]:ts}},jt={legacyMode:!0,get workingColorSpace(){return ur},set workingColorSpace(r){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(r,e,t){if(this.legacyMode||e===t||!e||!t)return r;if(Fs[e]&&Fs[e][t]!==void 0){const n=Fs[e][t];return r.r=n(r.r),r.g=n(r.g),r.b=n(r.b),r}throw new Error("Unsupported color space conversion.")},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)}},rc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rt={r:0,g:0,b:0},un={h:0,s:0,l:0},yr={h:0,s:0,l:0};function Os(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function _r(r,e){return e.r=r.r,e.g=r.g,e.b=r.b,e}class rt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,jt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=jt.workingColorSpace){return this.r=e,this.g=t,this.b=n,jt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=jt.workingColorSpace){if(e=Oa(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Os(o,s,e+1/3),this.g=Os(o,s,e),this.b=Os(o,s,e-1/3)}return jt.toWorkingColorSpace(this,i),this}setStyle(e,t=Zt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(255,parseInt(s[1],10))/255,this.g=Math.min(255,parseInt(s[2],10))/255,this.b=Math.min(255,parseInt(s[3],10))/255,jt.toWorkingColorSpace(this,t),n(s[4]),this;if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(100,parseInt(s[1],10))/100,this.g=Math.min(100,parseInt(s[2],10))/100,this.b=Math.min(100,parseInt(s[3],10))/100,jt.toWorkingColorSpace(this,t),n(s[4]),this;break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)){const l=parseFloat(s[1])/360,c=parseFloat(s[2])/100,u=parseFloat(s[3])/100;return n(s[4]),this.setHSL(l,c,u,t)}break}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],o=s.length;if(o===3)return this.r=parseInt(s.charAt(0)+s.charAt(0),16)/255,this.g=parseInt(s.charAt(1)+s.charAt(1),16)/255,this.b=parseInt(s.charAt(2)+s.charAt(2),16)/255,jt.toWorkingColorSpace(this,t),this;if(o===6)return this.r=parseInt(s.charAt(0)+s.charAt(1),16)/255,this.g=parseInt(s.charAt(2)+s.charAt(3),16)/255,this.b=parseInt(s.charAt(4)+s.charAt(5),16)/255,jt.toWorkingColorSpace(this,t),this}return e&&e.length>0?this.setColorName(e,t):this}setColorName(e,t=Zt){const n=rc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return jt.fromWorkingColorSpace(_r(this,Rt),e),Dt(Rt.r*255,0,255)<<16^Dt(Rt.g*255,0,255)<<8^Dt(Rt.b*255,0,255)<<0}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=jt.workingColorSpace){jt.fromWorkingColorSpace(_r(this,Rt),t);const n=Rt.r,i=Rt.g,s=Rt.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=jt.workingColorSpace){return jt.fromWorkingColorSpace(_r(this,Rt),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Zt){return jt.fromWorkingColorSpace(_r(this,Rt),e),e!==Zt?`color(${e} ${Rt.r} ${Rt.g} ${Rt.b})`:`rgb(${Rt.r*255|0},${Rt.g*255|0},${Rt.b*255|0})`}offsetHSL(e,t,n){return this.getHSL(un),un.h+=e,un.s+=t,un.l+=n,this.setHSL(un.h,un.s,un.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(un),e.getHSL(yr);const n=ir(un.h,yr.h,t),i=ir(un.s,yr.s,t),s=ir(un.l,yr.l,t);return this.setHSL(n,i,s),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}rt.NAMES=rc;let mi;class sc{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{mi===void 0&&(mi=dr("canvas")),mi.width=e.width,mi.height=e.height;const n=mi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=mi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=dr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ni(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}class ac{constructor(e=null){this.isSource=!0,this.uuid=_n(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Ns(i[o].image)):s.push(Ns(i[o]))}else s=Ns(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Ns(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?sc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ju=0;class Kt extends ui{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,n=pn,i=pn,s=ln,o=lr,a=mn,l=si,c=Kt.DEFAULT_ANISOTROPY,u=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=_n(),this.name="",this.source=new ac(e),this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new an,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ya:e.x=e.x-Math.floor(e.x);break;case pn:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ya:e.y=e.y-Math.floor(e.y);break;case pn:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=tc;Kt.DEFAULT_ANISOTROPY=1;class ht{constructor(e=0,t=0,n=0,i=1){ht.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],v=l[9],m=l[2],f=l[6],b=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-m)<.01&&Math.abs(v-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+m)<.1&&Math.abs(v+f)<.1&&Math.abs(c+p+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(c+1)/2,x=(p+1)/2,w=(b+1)/2,M=(u+h)/4,L=(d+m)/4,_=(v+f)/4;return g>x&&g>w?g<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(g),i=M/n,s=L/n):x>w?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=M/i,s=_/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=L/s,i=_/s),this.set(n,i,s,t),this}let y=Math.sqrt((f-v)*(f-v)+(d-m)*(d-m)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(f-v)/y,this.y=(d-m)/y,this.z=(h-u)/y,this.w=Math.acos((c+p+b-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class oi extends ui{constructor(e=1,t=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);const i={width:e,height:t,depth:1};this.texture=new Kt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:ln,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ac(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oc extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xu extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class li{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3];const h=s[o+0],p=s[o+1],v=s[o+2],m=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=v,e[t+3]=m;return}if(d!==m||l!==h||c!==p||u!==v){let f=1-a;const b=l*h+c*p+u*v+d*m,y=b>=0?1:-1,g=1-b*b;if(g>Number.EPSILON){const w=Math.sqrt(g),M=Math.atan2(w,b*y);f=Math.sin(f*M)/w,a=Math.sin(a*M)/w}const x=a*y;if(l=l*f+h*x,c=c*f+p*x,u=u*f+v*x,d=d*f+m*x,f===1-a){const w=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=w,c*=w,u*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[o],h=s[o+1],p=s[o+2],v=s[o+3];return e[t]=a*v+u*d+l*p-c*h,e[t+1]=l*v+u*h+c*d-a*p,e[t+2]=c*v+u*p+a*h-l*d,e[t+3]=u*v-a*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){const n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(s/2),h=l(n/2),p=l(i/2),v=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*p*v,this._y=c*p*d-h*u*v,this._z=c*u*v+h*p*d,this._w=c*u*d-h*p*v;break;case"YXZ":this._x=h*u*d+c*p*v,this._y=c*p*d-h*u*v,this._z=c*u*v-h*p*d,this._w=c*u*d+h*p*v;break;case"ZXY":this._x=h*u*d-c*p*v,this._y=c*p*d+h*u*v,this._z=c*u*v+h*p*d,this._w=c*u*d-h*p*v;break;case"ZYX":this._x=h*u*d-c*p*v,this._y=c*p*d+h*u*v,this._z=c*u*v-h*p*d,this._w=c*u*d+h*p*v;break;case"YZX":this._x=h*u*d+c*p*v,this._y=c*p*d+h*u*v,this._z=c*u*v-h*p*d,this._w=c*u*d-h*p*v;break;case"XZY":this._x=h*u*d-c*p*v,this._y=c*p*d-h*u*v,this._z=c*u*v+h*p*d,this._w=c*u*d+h*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-i)*p}else if(n>a&&n>d){const p=2*Math.sqrt(1+n-a-d);this._w=(u-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+c)/p}else if(a>d){const p=2*Math.sqrt(1+a-n-d);this._w=(s-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-n-a);this._w=(o-i)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,n=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Io.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Io.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=l*t+o*i-a*n,u=l*n+a*t-s*i,d=l*i+s*n-o*t,h=-s*t-o*n-a*i;return this.x=c*l+h*-s+u*-a-d*-o,this.y=u*l+h*-o+d*-s-c*-a,this.z=d*l+h*-a+c*-o-u*-s,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Us.copy(this).projectOnVector(e),this.sub(Us)}reflect(e){return this.sub(Us.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Us=new z,Io=new li;class Gn{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,i=1/0,s=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.length;l<c;l+=3){const u=e[l],d=e[l+1],h=e[l+2];u<t&&(t=u),d<n&&(n=d),h<i&&(i=h),u>s&&(s=u),d>o&&(o=d),h>a&&(a=h)}return this.min.set(t,n,i),this.max.set(s,o,a),this}setFromBufferAttribute(e){let t=1/0,n=1/0,i=1/0,s=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.count;l<c;l++){const u=e.getX(l),d=e.getY(l),h=e.getZ(l);u<t&&(t=u),d<n&&(n=d),h<i&&(i=h),u>s&&(s=u),d>o&&(o=d),h>a&&(a=h)}return this.min.set(t,n,i),this.max.set(s,o,a),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0)if(t&&n.attributes!=null&&n.attributes.position!==void 0){const s=n.attributes.position;for(let o=0,a=s.count;o<a;o++)Hn.fromBufferAttribute(s,o).applyMatrix4(e.matrixWorld),this.expandByPoint(Hn)}else n.boundingBox===null&&n.computeBoundingBox(),Bs.copy(n.boundingBox),Bs.applyMatrix4(e.matrixWorld),this.union(Bs);const i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wi),br.subVectors(this.max,Wi),gi.subVectors(e.a,Wi),xi.subVectors(e.b,Wi),vi.subVectors(e.c,Wi),kn.subVectors(xi,gi),Fn.subVectors(vi,xi),Wn.subVectors(gi,vi);let t=[0,-kn.z,kn.y,0,-Fn.z,Fn.y,0,-Wn.z,Wn.y,kn.z,0,-kn.x,Fn.z,0,-Fn.x,Wn.z,0,-Wn.x,-kn.y,kn.x,0,-Fn.y,Fn.x,0,-Wn.y,Wn.x,0];return!Gs(t,gi,xi,vi,br)||(t=[1,0,0,0,1,0,0,0,1],!Gs(t,gi,xi,vi,br))?!1:(wr.crossVectors(kn,Fn),t=[wr.x,wr.y,wr.z],Gs(t,gi,xi,vi,br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return Hn.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Mn=[new z,new z,new z,new z,new z,new z,new z,new z],Hn=new z,Bs=new Gn,gi=new z,xi=new z,vi=new z,kn=new z,Fn=new z,Wn=new z,Wi=new z,br=new z,wr=new z,qn=new z;function Gs(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){qn.fromArray(r,s);const a=i.x*Math.abs(qn.x)+i.y*Math.abs(qn.y)+i.z*Math.abs(qn.z),l=e.dot(qn),c=t.dot(qn),u=n.dot(qn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Yu=new Gn,qi=new z,Vs=new z;class di{constructor(e=new z,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Yu.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qi.subVectors(e,this.center);const t=qi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(qi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qi.copy(e.center).add(Vs)),this.expandByPoint(qi.copy(e.center).sub(Vs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const En=new z,Hs=new z,Sr=new z,On=new z,Ws=new z,Mr=new z,qs=new z;class ps{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,En)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=En.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(En.copy(this.direction).multiplyScalar(t).add(this.origin),En.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Hs.copy(e).add(t).multiplyScalar(.5),Sr.copy(t).sub(e).normalize(),On.copy(this.origin).sub(Hs);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Sr),a=On.dot(this.direction),l=-On.dot(Sr),c=On.lengthSq(),u=Math.abs(1-o*o);let d,h,p,v;if(u>0)if(d=o*l-a,h=o*a-l,v=s*u,d>=0)if(h>=-v)if(h<=v){const m=1/u;d*=m,h*=m,p=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h<=-v?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c):h<=v?(d=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.direction).multiplyScalar(d).add(this.origin),i&&i.copy(Sr).multiplyScalar(h).add(Hs),p}intersectSphere(e,t){En.subVectors(e.center,this.origin);const n=En.dot(this.direction),i=En.dot(En)-n*n,s=e.radius*e.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return a<0&&l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,En)!==null}intersectTriangle(e,t,n,i,s){Ws.subVectors(t,e),Mr.subVectors(n,e),qs.crossVectors(Ws,Mr);let o=this.direction.dot(qs),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;On.subVectors(this.origin,e);const l=a*this.direction.dot(Mr.crossVectors(On,Mr));if(l<0)return null;const c=a*this.direction.dot(Ws.cross(On));if(c<0||l+c>o)return null;const u=-a*On.dot(qs);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bt{constructor(){bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(e,t,n,i,s,o,a,l,c,u,d,h,p,v,m,f){const b=this.elements;return b[0]=e,b[4]=t,b[8]=n,b[12]=i,b[1]=s,b[5]=o,b[9]=a,b[13]=l,b[2]=c,b[6]=u,b[10]=d,b[14]=h,b[3]=p,b[7]=v,b[11]=m,b[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/yi.setFromMatrixColumn(e,0).length(),s=1/yi.setFromMatrixColumn(e,1).length(),o=1/yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=o*u,p=o*d,v=a*u,m=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+v*c,t[5]=h-m*c,t[9]=-a*l,t[2]=m-h*c,t[6]=v+p*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,p=l*d,v=c*u,m=c*d;t[0]=h+m*a,t[4]=v*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-v,t[6]=m+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,p=l*d,v=c*u,m=c*d;t[0]=h-m*a,t[4]=-o*d,t[8]=v+p*a,t[1]=p+v*a,t[5]=o*u,t[9]=m-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,p=o*d,v=a*u,m=a*d;t[0]=l*u,t[4]=v*c-p,t[8]=h*c+m,t[1]=l*d,t[5]=m*c+h,t[9]=p*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,p=o*c,v=a*l,m=a*c;t[0]=l*u,t[4]=m-h*d,t[8]=v*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*d+v,t[10]=h-m*d}else if(e.order==="XZY"){const h=o*l,p=o*c,v=a*l,m=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+m,t[5]=o*u,t[9]=p*d-v,t[2]=v*d-p,t[6]=a*u,t[10]=m*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ju,e,Zu)}lookAt(e,t,n){const i=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),Nn.crossVectors(n,nn),Nn.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),Nn.crossVectors(n,nn)),Nn.normalize(),Er.crossVectors(nn,Nn),i[0]=Nn.x,i[4]=Er.x,i[8]=nn.x,i[1]=Nn.y,i[5]=Er.y,i[9]=nn.y,i[2]=Nn.z,i[6]=Er.z,i[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],p=n[13],v=n[2],m=n[6],f=n[10],b=n[14],y=n[3],g=n[7],x=n[11],w=n[15],M=i[0],L=i[4],_=i[8],E=i[12],A=i[1],P=i[5],F=i[9],I=i[13],D=i[2],U=i[6],$=i[10],W=i[14],j=i[3],ee=i[7],le=i[11],q=i[15];return s[0]=o*M+a*A+l*D+c*j,s[4]=o*L+a*P+l*U+c*ee,s[8]=o*_+a*F+l*$+c*le,s[12]=o*E+a*I+l*W+c*q,s[1]=u*M+d*A+h*D+p*j,s[5]=u*L+d*P+h*U+p*ee,s[9]=u*_+d*F+h*$+p*le,s[13]=u*E+d*I+h*W+p*q,s[2]=v*M+m*A+f*D+b*j,s[6]=v*L+m*P+f*U+b*ee,s[10]=v*_+m*F+f*$+b*le,s[14]=v*E+m*I+f*W+b*q,s[3]=y*M+g*A+x*D+w*j,s[7]=y*L+g*P+x*U+w*ee,s[11]=y*_+g*F+x*$+w*le,s[15]=y*E+g*I+x*W+w*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],v=e[3],m=e[7],f=e[11],b=e[15];return v*(+s*l*d-i*c*d-s*a*h+n*c*h+i*a*p-n*l*p)+m*(+t*l*p-t*c*h+s*o*h-i*o*p+i*c*u-s*l*u)+f*(+t*c*d-t*a*p-s*o*d+n*o*p+s*a*u-n*c*u)+b*(-i*a*u-t*l*d+t*a*h+i*o*d-n*o*h+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],v=e[12],m=e[13],f=e[14],b=e[15],y=d*f*c-m*h*c+m*l*p-a*f*p-d*l*b+a*h*b,g=v*h*c-u*f*c-v*l*p+o*f*p+u*l*b-o*h*b,x=u*m*c-v*d*c+v*a*p-o*m*p-u*a*b+o*d*b,w=v*d*l-u*m*l-v*a*h+o*m*h+u*a*f-o*d*f,M=t*y+n*g+i*x+s*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/M;return e[0]=y*L,e[1]=(m*h*s-d*f*s-m*i*p+n*f*p+d*i*b-n*h*b)*L,e[2]=(a*f*s-m*l*s+m*i*c-n*f*c-a*i*b+n*l*b)*L,e[3]=(d*l*s-a*h*s-d*i*c+n*h*c+a*i*p-n*l*p)*L,e[4]=g*L,e[5]=(u*f*s-v*h*s+v*i*p-t*f*p-u*i*b+t*h*b)*L,e[6]=(v*l*s-o*f*s-v*i*c+t*f*c+o*i*b-t*l*b)*L,e[7]=(o*h*s-u*l*s+u*i*c-t*h*c-o*i*p+t*l*p)*L,e[8]=x*L,e[9]=(v*d*s-u*m*s-v*n*p+t*m*p+u*n*b-t*d*b)*L,e[10]=(o*m*s-v*a*s+v*n*c-t*m*c-o*n*b+t*a*b)*L,e[11]=(u*a*s-o*d*s-u*n*c+t*d*c+o*n*p-t*a*p)*L,e[12]=w*L,e[13]=(u*m*i-v*d*i+v*n*h-t*m*h-u*n*f+t*d*f)*L,e[14]=(v*a*i-o*m*i-v*n*l+t*m*l+o*n*f-t*a*f)*L,e[15]=(o*d*i-u*a*i+u*n*l-t*d*l-o*n*h+t*a*h)*L,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,h=s*c,p=s*u,v=s*d,m=o*u,f=o*d,b=a*d,y=l*c,g=l*u,x=l*d,w=n.x,M=n.y,L=n.z;return i[0]=(1-(m+b))*w,i[1]=(p+x)*w,i[2]=(v-g)*w,i[3]=0,i[4]=(p-x)*M,i[5]=(1-(h+b))*M,i[6]=(f+y)*M,i[7]=0,i[8]=(v+g)*L,i[9]=(f-y)*L,i[10]=(1-(h+m))*L,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=yi.set(i[0],i[1],i[2]).length();const o=yi.set(i[4],i[5],i[6]).length(),a=yi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],dn.copy(this);const c=1/s,u=1/o,d=1/a;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=u,dn.elements[5]*=u,dn.elements[6]*=u,dn.elements[8]*=d,dn.elements[9]*=d,dn.elements[10]*=d,t.setFromRotationMatrix(dn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o){const a=this.elements,l=2*s/(t-e),c=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),h=-(o+s)/(o-s),p=-2*o*s/(o-s);return a[0]=l,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=c,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=h,a[14]=p,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,i,s,o){const a=this.elements,l=1/(t-e),c=1/(n-i),u=1/(o-s),d=(t+e)*l,h=(n+i)*c,p=(o+s)*u;return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-d,a[1]=0,a[5]=2*c,a[9]=0,a[13]=-h,a[2]=0,a[6]=0,a[10]=-2*u,a[14]=-p,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const yi=new z,dn=new bt,Ju=new z(0,0,0),Zu=new z(1,1,1),Nn=new z,Er=new z,nn=new z,zo=new bt,ko=new li;class mr{constructor(e=0,t=0,n=0,i=mr.DefaultOrder){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ko.setFromEuler(this),this.setFromQuaternion(ko,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}toVector3(){console.error("THREE.Euler: .toVector3() has been removed. Use Vector3.setFromEuler() instead")}}mr.DefaultOrder="XYZ";mr.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];class Na{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ku=0;const Fo=new z,_i=new li,Tn=new bt,Tr=new z,$i=new z,Qu=new z,ed=new li,Oo=new z(1,0,0),No=new z(0,1,0),Uo=new z(0,0,1),td={type:"added"},Bo={type:"removed"};class It extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=_n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DefaultUp.clone();const e=new z,t=new mr,n=new li,i=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new bt},normalMatrix:{value:new an}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=It.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=It.DefaultMatrixWorldAutoUpdate,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.multiply(_i),this}rotateOnWorldAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.premultiply(_i),this}rotateX(e){return this.rotateOnAxis(Oo,e)}rotateY(e){return this.rotateOnAxis(No,e)}rotateZ(e){return this.rotateOnAxis(Uo,e)}translateOnAxis(e,t){return Fo.copy(e).applyQuaternion(this.quaternion),this.position.add(Fo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oo,e)}translateY(e){return this.translateOnAxis(No,e)}translateZ(e){return this.translateOnAxis(Uo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),$i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt($i,Tr,this.up):Tn.lookAt(Tr,$i,this.up),this.quaternion.setFromRotationMatrix(Tn),i&&(Tn.extractRotation(i.matrixWorld),_i.setFromRotationMatrix(Tn),this.quaternion.premultiply(_i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(td)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bo)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(Bo)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t){let n=[];this[e]===t&&n.push(this);for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectsByProperty(e,t);o.length>0&&(n=n.concat(o))}return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,e,Qu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++){const s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++){const a=i[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}It.DefaultUp=new z(0,1,0);It.DefaultMatrixAutoUpdate=!0;It.DefaultMatrixWorldAutoUpdate=!0;const hn=new z,An=new z,$s=new z,Cn=new z,bi=new z,wi=new z,Go=new z,js=new z,Xs=new z,Ys=new z;class Rn{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),hn.subVectors(e,t),i.cross(hn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){hn.subVectors(i,t),An.subVectors(n,t),$s.subVectors(e,t);const o=hn.dot(hn),a=hn.dot(An),l=hn.dot($s),c=An.dot(An),u=An.dot($s),d=o*c-a*a;if(d===0)return s.set(-2,-1,-1);const h=1/d,p=(c*l-a*u)*h,v=(o*u-a*l)*h;return s.set(1-p-v,v,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Cn),Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getUV(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,Cn),l.set(0,0),l.addScaledVector(s,Cn.x),l.addScaledVector(o,Cn.y),l.addScaledVector(a,Cn.z),l}static isFrontFacing(e,t,n,i){return hn.subVectors(n,t),An.subVectors(e,t),hn.cross(An).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),hn.cross(An).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return Rn.getUV(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let o,a;bi.subVectors(i,n),wi.subVectors(s,n),js.subVectors(e,n);const l=bi.dot(js),c=wi.dot(js);if(l<=0&&c<=0)return t.copy(n);Xs.subVectors(e,i);const u=bi.dot(Xs),d=wi.dot(Xs);if(u>=0&&d<=u)return t.copy(i);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(bi,o);Ys.subVectors(e,s);const p=bi.dot(Ys),v=wi.dot(Ys);if(v>=0&&p<=v)return t.copy(s);const m=p*c-l*v;if(m<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(n).addScaledVector(wi,a);const f=u*v-p*d;if(f<=0&&d-u>=0&&p-v>=0)return Go.subVectors(s,i),a=(d-u)/(d-u+(p-v)),t.copy(i).addScaledVector(Go,a);const b=1/(f+m+h);return o=m*b,a=h*b,t.copy(n).addScaledVector(bi,o).addScaledVector(wi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let nd=0;class Vn extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=_n(),this.name="",this.type="Material",this.blending=ki,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Ql,this.blendDst=ec,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn("THREE.Material: '"+t+"' parameter is undefined.");continue}const i=this[t];if(i===void 0){console.warn("THREE."+this.type+": '"+t+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class qt extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ct=new z,Ar=new Te;class Pt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ba,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ar.fromBufferAttribute(this,t),Ar.applyMatrix3(e),this.setXY(t,Ar.x,Ar.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ba&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class lc extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class cc extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _t extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let id=0;const on=new bt,Js=new It,Si=new z,rn=new Gn,ji=new Gn,Nt=new z;class yt extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=_n(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ic(e)?cc:lc)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new an().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return Js.lookAt(e),Js.updateMatrix(),this.applyMatrix4(Js.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new _t(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];rn.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ji.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(rn.min,ji.min),rn.expandByPoint(Nt),Nt.addVectors(rn.max,ji.max),rn.expandByPoint(Nt)):(rn.expandByPoint(ji.min),rn.expandByPoint(ji.max))}rn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Nt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Nt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Nt.fromBufferAttribute(a,c),l&&(Si.fromBufferAttribute(e,c),Nt.add(Si)),i=Math.max(i,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,i=t.position.array,s=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],u=[];for(let A=0;A<a;A++)c[A]=new z,u[A]=new z;const d=new z,h=new z,p=new z,v=new Te,m=new Te,f=new Te,b=new z,y=new z;function g(A,P,F){d.fromArray(i,A*3),h.fromArray(i,P*3),p.fromArray(i,F*3),v.fromArray(o,A*2),m.fromArray(o,P*2),f.fromArray(o,F*2),h.sub(d),p.sub(d),m.sub(v),f.sub(v);const I=1/(m.x*f.y-f.x*m.y);isFinite(I)&&(b.copy(h).multiplyScalar(f.y).addScaledVector(p,-m.y).multiplyScalar(I),y.copy(p).multiplyScalar(m.x).addScaledVector(h,-f.x).multiplyScalar(I),c[A].add(b),c[P].add(b),c[F].add(b),u[A].add(y),u[P].add(y),u[F].add(y))}let x=this.groups;x.length===0&&(x=[{start:0,count:n.length}]);for(let A=0,P=x.length;A<P;++A){const F=x[A],I=F.start,D=F.count;for(let U=I,$=I+D;U<$;U+=3)g(n[U+0],n[U+1],n[U+2])}const w=new z,M=new z,L=new z,_=new z;function E(A){L.fromArray(s,A*3),_.copy(L);const P=c[A];w.copy(P),w.sub(L.multiplyScalar(L.dot(P))).normalize(),M.crossVectors(_,P);const I=M.dot(u[A])<0?-1:1;l[A*4]=w.x,l[A*4+1]=w.y,l[A*4+2]=w.z,l[A*4+3]=I}for(let A=0,P=x.length;A<P;++A){const F=x[A],I=F.start,D=F.count;for(let U=I,$=I+D;U<$;U+=3)E(n[U+0]),E(n[U+1]),E(n[U+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const i=new z,s=new z,o=new z,a=new z,l=new z,c=new z,u=new z,d=new z;if(e)for(let h=0,p=e.count;h<p;h+=3){const v=e.getX(h+0),m=e.getX(h+1),f=e.getX(h+2);i.fromBufferAttribute(t,v),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,f),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,f),a.add(u),l.add(u),c.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u);let p=0,v=0;for(let m=0,f=l.length;m<f;m++){a.isInterleavedBufferAttribute?p=l[m]*a.data.stride+a.offset:p=l[m]*u;for(let b=0;b<u;b++)h[v++]=c[p++]}return new Pt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new yt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){const h=c[u],p=e(h,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,e.parameters!==void 0&&(this.parameters=Object.assign({},e.parameters)),this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vo=new bt,Mi=new ps,Zs=new di,Xi=new z,Yi=new z,Ji=new z,Ks=new z,Cr=new z,Lr=new Te,Pr=new Te,Rr=new Te,Qs=new z,Dr=new z;class tt extends It{constructor(e=new yt,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){Cr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],d=s[l];u!==0&&(Ks.fromBufferAttribute(d,e),o?Cr.addScaledVector(Ks,u):Cr.addScaledVector(Ks.sub(t),u))}t.add(Cr)}return this.isSkinnedMesh&&this.boneTransform(e,t),t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(s),e.ray.intersectsSphere(Zs)===!1)||(Vo.copy(s).invert(),Mi.copy(e.ray).applyMatrix4(Vo),n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1))return;let o;const a=n.index,l=n.attributes.position,c=n.attributes.uv,u=n.attributes.uv2,d=n.groups,h=n.drawRange;if(a!==null)if(Array.isArray(i))for(let p=0,v=d.length;p<v;p++){const m=d[p],f=i[m.materialIndex],b=Math.max(m.start,h.start),y=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let g=b,x=y;g<x;g+=3){const w=a.getX(g),M=a.getX(g+1),L=a.getX(g+2);o=Ir(this,f,e,Mi,c,u,w,M,L),o&&(o.faceIndex=Math.floor(g/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const p=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=p,f=v;m<f;m+=3){const b=a.getX(m),y=a.getX(m+1),g=a.getX(m+2);o=Ir(this,i,e,Mi,c,u,b,y,g),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(i))for(let p=0,v=d.length;p<v;p++){const m=d[p],f=i[m.materialIndex],b=Math.max(m.start,h.start),y=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let g=b,x=y;g<x;g+=3){const w=g,M=g+1,L=g+2;o=Ir(this,f,e,Mi,c,u,w,M,L),o&&(o.faceIndex=Math.floor(g/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const p=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let m=p,f=v;m<f;m+=3){const b=m,y=m+1,g=m+2;o=Ir(this,i,e,Mi,c,u,b,y,g),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}}}function rd(r,e,t,n,i,s,o,a){let l;if(e.side===Ut?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===ri,a),l===null)return null;Dr.copy(a),Dr.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Dr);return c<t.near||c>t.far?null:{distance:c,point:Dr.clone(),object:r}}function Ir(r,e,t,n,i,s,o,a,l){r.getVertexPosition(o,Xi),r.getVertexPosition(a,Yi),r.getVertexPosition(l,Ji);const c=rd(r,e,t,n,Xi,Yi,Ji,Qs);if(c){i&&(Lr.fromBufferAttribute(i,o),Pr.fromBufferAttribute(i,a),Rr.fromBufferAttribute(i,l),c.uv=Rn.getUV(Qs,Xi,Yi,Ji,Lr,Pr,Rr,new Te)),s&&(Lr.fromBufferAttribute(s,o),Pr.fromBufferAttribute(s,a),Rr.fromBufferAttribute(s,l),c.uv2=Rn.getUV(Qs,Xi,Yi,Ji,Lr,Pr,Rr,new Te));const u={a:o,b:a,c:l,normal:new z,materialIndex:0};Rn.getNormal(Xi,Yi,Ji,u.normal),c.face=u}return c}class gr extends yt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],d=[];let h=0,p=0;v("z","y","x",-1,-1,n,t,e,o,s,0),v("z","y","x",1,-1,n,t,-e,o,s,1),v("x","z","y",1,1,e,n,t,i,o,2),v("x","z","y",1,-1,e,n,-t,i,o,3),v("x","y","z",1,-1,e,t,n,i,s,4),v("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(d,2));function v(m,f,b,y,g,x,w,M,L,_,E){const A=x/L,P=w/_,F=x/2,I=w/2,D=M/2,U=L+1,$=_+1;let W=0,j=0;const ee=new z;for(let le=0;le<$;le++){const q=le*P-I;for(let Y=0;Y<U;Y++){const ae=Y*A-F;ee[m]=ae*y,ee[f]=q*g,ee[b]=D,c.push(ee.x,ee.y,ee.z),ee[m]=0,ee[f]=0,ee[b]=M>0?1:-1,u.push(ee.x,ee.y,ee.z),d.push(Y/L),d.push(1-le/_),W+=1}}for(let le=0;le<_;le++)for(let q=0;q<L;q++){const Y=h+q+U*le,ae=h+q+U*(le+1),J=h+(q+1)+U*(le+1),se=h+(q+1)+U*le;l.push(Y,ae,se),l.push(ae,J,se),j+=6}a.addGroup(p,j,E),p+=j,h+=W}}static fromJSON(e){return new gr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Gi(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Yt(r){const e={};for(let t=0;t<r.length;t++){const n=Gi(r[t]);for(const i in n)e[i]=n[i]}return e}function sd(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function uc(r){return r.getRenderTarget()===null&&r.outputEncoding===xt?Zt:ur}const Ua={clone:Gi,merge:Yt};var ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qt extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ad,this.fragmentShader=od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gi(e.uniforms),this.uniformsGroups=sd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class dc extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Wt extends dc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(nr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ei=-90,Ti=1;class ld extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n;const i=new Wt(Ei,Ti,e,t);i.layers=this.layers,i.up.set(0,1,0),i.lookAt(1,0,0),this.add(i);const s=new Wt(Ei,Ti,e,t);s.layers=this.layers,s.up.set(0,1,0),s.lookAt(-1,0,0),this.add(s);const o=new Wt(Ei,Ti,e,t);o.layers=this.layers,o.up.set(0,0,-1),o.lookAt(0,1,0),this.add(o);const a=new Wt(Ei,Ti,e,t);a.layers=this.layers,a.up.set(0,0,1),a.lookAt(0,-1,0),this.add(a);const l=new Wt(Ei,Ti,e,t);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);const c=new Wt(Ei,Ti,e,t);c.layers=this.layers,c.up.set(0,1,0),c.lookAt(0,0,-1),this.add(c)}update(e,t){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[i,s,o,a,l,c]=this.children,u=e.getRenderTarget(),d=e.toneMapping,h=e.xr.enabled;e.toneMapping=In,e.xr.enabled=!1;const p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,i),e.setRenderTarget(n,1),e.render(t,s),e.setRenderTarget(n,2),e.render(t,o),e.setRenderTarget(n,3),e.render(t,a),e.setRenderTarget(n,4),e.render(t,l),n.texture.generateMipmaps=p,e.setRenderTarget(n,5),e.render(t,c),e.setRenderTarget(u),e.toneMapping=d,e.xr.enabled=h,n.texture.needsPMREMUpdate=!0}}class hc extends Kt{constructor(e,t,n,i,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Ni,super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cd extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new hc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new gr(5,5,5),s=new Qt({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:Bn});s.uniforms.tEquirect.value=t;const o=new tt(i,s),a=t.minFilter;return t.minFilter===lr&&(t.minFilter=ln),new ld(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}}const ea=new z,ud=new z,dd=new an;class Xn{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ea.subVectors(n,t).cross(ud.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){const n=e.delta(ea),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(n).multiplyScalar(s).add(e.start)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||dd.getNormalMatrix(e),i=this.coplanarPoint(ea).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ai=new di,zr=new z;class Ba{constructor(e=new Xn,t=new Xn,n=new Xn,i=new Xn,s=new Xn,o=new Xn){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){const t=this.planes,n=e.elements,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],u=n[6],d=n[7],h=n[8],p=n[9],v=n[10],m=n[11],f=n[12],b=n[13],y=n[14],g=n[15];return t[0].setComponents(a-i,d-l,m-h,g-f).normalize(),t[1].setComponents(a+i,d+l,m+h,g+f).normalize(),t[2].setComponents(a+s,d+c,m+p,g+b).normalize(),t[3].setComponents(a-s,d-c,m-p,g-b).normalize(),t[4].setComponents(a-o,d-u,m-v,g-y).normalize(),t[5].setComponents(a+o,d+u,m+v,g+y).normalize(),this}intersectsObject(e){const t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSprite(e){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(zr.x=i.normal.x>0?e.max.x:e.min.x,zr.y=i.normal.y>0?e.max.y:e.min.y,zr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(zr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function fc(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function hd(r,e){const t=e.isWebGL2,n=new WeakMap;function i(c,u){const d=c.array,h=c.usage,p=r.createBuffer();r.bindBuffer(u,p),r.bufferData(u,d,h),c.onUploadCallback();let v;if(d instanceof Float32Array)v=5126;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)v=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=5123;else if(d instanceof Int16Array)v=5122;else if(d instanceof Uint32Array)v=5125;else if(d instanceof Int32Array)v=5124;else if(d instanceof Int8Array)v=5120;else if(d instanceof Uint8Array)v=5121;else if(d instanceof Uint8ClampedArray)v=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version}}function s(c,u,d){const h=u.array,p=u.updateRange;r.bindBuffer(d,c),p.count===-1?r.bufferSubData(d,0,h):(t?r.bufferSubData(d,p.offset*h.BYTES_PER_ELEMENT,h,p.offset,p.count):r.bufferSubData(d,p.offset*h.BYTES_PER_ELEMENT,h.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);u&&(r.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const h=n.get(c);(!h||h.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const d=n.get(c);d===void 0?n.set(c,i(c,u)):d.version<c.version&&(s(d.buffer,c,u),d.version=c.version)}return{get:o,remove:a,update:l}}class ms extends yt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=e/a,h=t/l,p=[],v=[],m=[],f=[];for(let b=0;b<u;b++){const y=b*h-o;for(let g=0;g<c;g++){const x=g*d-s;v.push(x,-y,0),m.push(0,0,1),f.push(g/a),f.push(1-b/l)}}for(let b=0;b<l;b++)for(let y=0;y<a;y++){const g=y+c*b,x=y+c*(b+1),w=y+1+c*(b+1),M=y+1+c*b;p.push(g,x,M),p.push(x,w,M)}this.setIndex(p),this.setAttribute("position",new _t(v,3)),this.setAttribute("normal",new _t(m,3)),this.setAttribute("uv",new _t(f,2))}static fromJSON(e){return new ms(e.width,e.height,e.widthSegments,e.heightSegments)}}var fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,md=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yd="vec3 transformed = vec3( position );",_d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bd=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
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
#endif`,wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Sd=`#ifdef USE_BUMPMAP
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Dd=`#define PI 3.141592653589793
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
}`,Id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zd=`vec3 transformedNormal = objectNormal;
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
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ud="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bd=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,$d=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jd=`#ifdef USE_GRADIENTMAP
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
}`,Zd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Kd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,th=`uniform bool receiveShadow;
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
#endif`,nh=`#if defined( USE_ENVMAP )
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
#endif`,ih=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ah=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oh=`PhysicalMaterial material;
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
#endif`,lh=`struct PhysicalMaterial {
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
}`,ch=`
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
#endif`,uh=`#if defined( RE_IndirectDiffuse )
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
#endif`,dh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,hh=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fh=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ph=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,mh=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,gh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,yh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_h=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wh=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sh=`#ifdef USE_MORPHNORMALS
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
#endif`,Mh=`#ifdef USE_MORPHTARGETS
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
#endif`,Eh=`#ifdef USE_MORPHTARGETS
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
#endif`,Th=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,Ah=`#ifdef OBJECTSPACE_NORMALMAP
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
#endif`,Ch=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ph=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rh=`#ifdef USE_NORMALMAP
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
#endif`,Dh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,Ih=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,zh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,kh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Oh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$h=`#if defined( USE_SHADOWMAP ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jh=`float getShadowMask() {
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
}`,Xh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yh=`#ifdef USE_SKINNING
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
#endif`,Jh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zh=`#ifdef USE_SKINNING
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
#endif`,Kh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ef=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nf=`#ifdef USE_TRANSMISSION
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
#endif`,rf=`#ifdef USE_TRANSMISSION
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
#endif`,sf=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,af=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,of=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,lf=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,cf=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,uf=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,df=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ff=`uniform sampler2D t2D;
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
}`,pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,vf=`#include <common>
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
}`,yf=`#if DEPTH_PACKING == 3200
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
}`,_f=`#define DISTANCE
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
}`,bf=`#define DISTANCE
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
}`,wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Mf=`uniform float scale;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,Tf=`#include <common>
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
}`,Af=`uniform vec3 diffuse;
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
}`,Cf=`#define LAMBERT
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
}`,Lf=`#define LAMBERT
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
}`,Pf=`#define MATCAP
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
}`,Rf=`#define MATCAP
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
}`,Df=`#define NORMAL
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
}`,If=`#define NORMAL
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
}`,zf=`#define PHONG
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
}`,kf=`#define PHONG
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
}`,Ff=`#define STANDARD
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
}`,Of=`#define STANDARD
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
}`,Nf=`#define TOON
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
}`,Uf=`#define TOON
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
}`,Bf=`uniform float size;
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Vf=`#include <common>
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
}`,Hf=`uniform vec3 color;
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
}`,Wf=`uniform float rotation;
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
}`,qf=`uniform vec3 diffuse;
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
}`,lt={alphamap_fragment:fd,alphamap_pars_fragment:pd,alphatest_fragment:md,alphatest_pars_fragment:gd,aomap_fragment:xd,aomap_pars_fragment:vd,begin_vertex:yd,beginnormal_vertex:_d,bsdfs:bd,iridescence_fragment:wd,bumpmap_pars_fragment:Sd,clipping_planes_fragment:Md,clipping_planes_pars_fragment:Ed,clipping_planes_pars_vertex:Td,clipping_planes_vertex:Ad,color_fragment:Cd,color_pars_fragment:Ld,color_pars_vertex:Pd,color_vertex:Rd,common:Dd,cube_uv_reflection_fragment:Id,defaultnormal_vertex:zd,displacementmap_pars_vertex:kd,displacementmap_vertex:Fd,emissivemap_fragment:Od,emissivemap_pars_fragment:Nd,encodings_fragment:Ud,encodings_pars_fragment:Bd,envmap_fragment:Gd,envmap_common_pars_fragment:Vd,envmap_pars_fragment:Hd,envmap_pars_vertex:Wd,envmap_physical_pars_fragment:nh,envmap_vertex:qd,fog_vertex:$d,fog_pars_vertex:jd,fog_fragment:Xd,fog_pars_fragment:Yd,gradientmap_pars_fragment:Jd,lightmap_fragment:Zd,lightmap_pars_fragment:Kd,lights_lambert_fragment:Qd,lights_lambert_pars_fragment:eh,lights_pars_begin:th,lights_toon_fragment:ih,lights_toon_pars_fragment:rh,lights_phong_fragment:sh,lights_phong_pars_fragment:ah,lights_physical_fragment:oh,lights_physical_pars_fragment:lh,lights_fragment_begin:ch,lights_fragment_maps:uh,lights_fragment_end:dh,logdepthbuf_fragment:hh,logdepthbuf_pars_fragment:fh,logdepthbuf_pars_vertex:ph,logdepthbuf_vertex:mh,map_fragment:gh,map_pars_fragment:xh,map_particle_fragment:vh,map_particle_pars_fragment:yh,metalnessmap_fragment:_h,metalnessmap_pars_fragment:bh,morphcolor_vertex:wh,morphnormal_vertex:Sh,morphtarget_pars_vertex:Mh,morphtarget_vertex:Eh,normal_fragment_begin:Th,normal_fragment_maps:Ah,normal_pars_fragment:Ch,normal_pars_vertex:Lh,normal_vertex:Ph,normalmap_pars_fragment:Rh,clearcoat_normal_fragment_begin:Dh,clearcoat_normal_fragment_maps:Ih,clearcoat_pars_fragment:zh,iridescence_pars_fragment:kh,output_fragment:Fh,packing:Oh,premultiplied_alpha_fragment:Nh,project_vertex:Uh,dithering_fragment:Bh,dithering_pars_fragment:Gh,roughnessmap_fragment:Vh,roughnessmap_pars_fragment:Hh,shadowmap_pars_fragment:Wh,shadowmap_pars_vertex:qh,shadowmap_vertex:$h,shadowmask_pars_fragment:jh,skinbase_vertex:Xh,skinning_pars_vertex:Yh,skinning_vertex:Jh,skinnormal_vertex:Zh,specularmap_fragment:Kh,specularmap_pars_fragment:Qh,tonemapping_fragment:ef,tonemapping_pars_fragment:tf,transmission_fragment:nf,transmission_pars_fragment:rf,uv_pars_fragment:sf,uv_pars_vertex:af,uv_vertex:of,uv2_pars_fragment:lf,uv2_pars_vertex:cf,uv2_vertex:uf,worldpos_vertex:df,background_vert:hf,background_frag:ff,backgroundCube_vert:pf,backgroundCube_frag:mf,cube_vert:gf,cube_frag:xf,depth_vert:vf,depth_frag:yf,distanceRGBA_vert:_f,distanceRGBA_frag:bf,equirect_vert:wf,equirect_frag:Sf,linedashed_vert:Mf,linedashed_frag:Ef,meshbasic_vert:Tf,meshbasic_frag:Af,meshlambert_vert:Cf,meshlambert_frag:Lf,meshmatcap_vert:Pf,meshmatcap_frag:Rf,meshnormal_vert:Df,meshnormal_frag:If,meshphong_vert:zf,meshphong_frag:kf,meshphysical_vert:Ff,meshphysical_frag:Of,meshtoon_vert:Nf,meshtoon_frag:Uf,points_vert:Bf,points_frag:Gf,shadow_vert:Vf,shadow_frag:Hf,sprite_vert:Wf,sprite_frag:qf},ke={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new an},uv2Transform:{value:new an},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new an}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new an}}},en={basic:{uniforms:Yt([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Yt([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new rt(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Yt([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Yt([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Yt([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new rt(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Yt([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Yt([ke.points,ke.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Yt([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Yt([ke.common,ke.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Yt([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Yt([ke.sprite,ke.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new an},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:Yt([ke.common,ke.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:Yt([ke.lights,ke.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};en.physical={uniforms:Yt([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new Te(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const kr={r:0,b:0,g:0};function $f(r,e,t,n,i,s,o){const a=new rt(0);let l=s===!0?0:1,c,u,d=null,h=0,p=null;function v(f,b){let y=!1,g=b.isScene===!0?b.background:null;g&&g.isTexture&&(g=(b.backgroundBlurriness>0?t:e).get(g));const x=r.xr,w=x.getSession&&x.getSession();w&&w.environmentBlendMode==="additive"&&(g=null),g===null?m(a,l):g&&g.isColor&&(m(g,1),y=!0),(r.autoClear||y)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),g&&(g.isCubeTexture||g.mapping===fs)?(u===void 0&&(u=new tt(new gr(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Gi(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,L,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=g,u.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.toneMapped=g.encoding!==xt,(d!==g||h!==g.version||p!==r.toneMapping)&&(u.material.needsUpdate=!0,d=g,h=g.version,p=r.toneMapping),u.layers.enableAll(),f.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new tt(new ms(2,2),new Qt({name:"BackgroundMaterial",uniforms:Gi(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=g.encoding!==xt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||h!==g.version||p!==r.toneMapping)&&(c.material.needsUpdate=!0,d=g,h=g.version,p=r.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))}function m(f,b){f.getRGB(kr,uc(r)),n.buffers.color.setClear(kr.r,kr.g,kr.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(f,b=1){a.set(f),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(f){l=f,m(a,l)},render:v}}function jf(r,e,t,n){const i=r.getParameter(34921),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=f(null);let c=l,u=!1;function d(D,U,$,W,j){let ee=!1;if(o){const le=m(W,$,U);c!==le&&(c=le,p(c.object)),ee=b(D,W,$,j),ee&&y(D,W,$,j)}else{const le=U.wireframe===!0;(c.geometry!==W.id||c.program!==$.id||c.wireframe!==le)&&(c.geometry=W.id,c.program=$.id,c.wireframe=le,ee=!0)}j!==null&&t.update(j,34963),(ee||u)&&(u=!1,_(D,U,$,W),j!==null&&r.bindBuffer(34963,t.get(j).buffer))}function h(){return n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()}function p(D){return n.isWebGL2?r.bindVertexArray(D):s.bindVertexArrayOES(D)}function v(D){return n.isWebGL2?r.deleteVertexArray(D):s.deleteVertexArrayOES(D)}function m(D,U,$){const W=$.wireframe===!0;let j=a[D.id];j===void 0&&(j={},a[D.id]=j);let ee=j[U.id];ee===void 0&&(ee={},j[U.id]=ee);let le=ee[W];return le===void 0&&(le=f(h()),ee[W]=le),le}function f(D){const U=[],$=[],W=[];for(let j=0;j<i;j++)U[j]=0,$[j]=0,W[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:$,attributeDivisors:W,object:D,attributes:{},index:null}}function b(D,U,$,W){const j=c.attributes,ee=U.attributes;let le=0;const q=$.getAttributes();for(const Y in q)if(q[Y].location>=0){const J=j[Y];let se=ee[Y];if(se===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(se=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(se=D.instanceColor)),J===void 0||J.attribute!==se||se&&J.data!==se.data)return!0;le++}return c.attributesNum!==le||c.index!==W}function y(D,U,$,W){const j={},ee=U.attributes;let le=0;const q=$.getAttributes();for(const Y in q)if(q[Y].location>=0){let J=ee[Y];J===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(J=D.instanceColor));const se={};se.attribute=J,J&&J.data&&(se.data=J.data),j[Y]=se,le++}c.attributes=j,c.attributesNum=le,c.index=W}function g(){const D=c.newAttributes;for(let U=0,$=D.length;U<$;U++)D[U]=0}function x(D){w(D,0)}function w(D,U){const $=c.newAttributes,W=c.enabledAttributes,j=c.attributeDivisors;$[D]=1,W[D]===0&&(r.enableVertexAttribArray(D),W[D]=1),j[D]!==U&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,U),j[D]=U)}function M(){const D=c.newAttributes,U=c.enabledAttributes;for(let $=0,W=U.length;$<W;$++)U[$]!==D[$]&&(r.disableVertexAttribArray($),U[$]=0)}function L(D,U,$,W,j,ee){n.isWebGL2===!0&&($===5124||$===5125)?r.vertexAttribIPointer(D,U,$,j,ee):r.vertexAttribPointer(D,U,$,W,j,ee)}function _(D,U,$,W){if(n.isWebGL2===!1&&(D.isInstancedMesh||W.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;g();const j=W.attributes,ee=$.getAttributes(),le=U.defaultAttributeValues;for(const q in ee){const Y=ee[q];if(Y.location>=0){let ae=j[q];if(ae===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(ae=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(ae=D.instanceColor)),ae!==void 0){const J=ae.normalized,se=ae.itemSize,O=t.get(ae);if(O===void 0)continue;const be=O.buffer,ge=O.type,Me=O.bytesPerElement;if(ae.isInterleavedBufferAttribute){const me=ae.data,Ue=me.stride,Q=ae.offset;if(me.isInstancedInterleavedBuffer){for(let re=0;re<Y.locationSize;re++)w(Y.location+re,me.meshPerAttribute);D.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let re=0;re<Y.locationSize;re++)x(Y.location+re);r.bindBuffer(34962,be);for(let re=0;re<Y.locationSize;re++)L(Y.location+re,se/Y.locationSize,ge,J,Ue*Me,(Q+se/Y.locationSize*re)*Me)}else{if(ae.isInstancedBufferAttribute){for(let me=0;me<Y.locationSize;me++)w(Y.location+me,ae.meshPerAttribute);D.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let me=0;me<Y.locationSize;me++)x(Y.location+me);r.bindBuffer(34962,be);for(let me=0;me<Y.locationSize;me++)L(Y.location+me,se/Y.locationSize,ge,J,se*Me,se/Y.locationSize*me*Me)}}else if(le!==void 0){const J=le[q];if(J!==void 0)switch(J.length){case 2:r.vertexAttrib2fv(Y.location,J);break;case 3:r.vertexAttrib3fv(Y.location,J);break;case 4:r.vertexAttrib4fv(Y.location,J);break;default:r.vertexAttrib1fv(Y.location,J)}}}}M()}function E(){F();for(const D in a){const U=a[D];for(const $ in U){const W=U[$];for(const j in W)v(W[j].object),delete W[j];delete U[$]}delete a[D]}}function A(D){if(a[D.id]===void 0)return;const U=a[D.id];for(const $ in U){const W=U[$];for(const j in W)v(W[j].object),delete W[j];delete U[$]}delete a[D.id]}function P(D){for(const U in a){const $=a[U];if($[D.id]===void 0)continue;const W=$[D.id];for(const j in W)v(W[j].object),delete W[j];delete $[D.id]}}function F(){I(),u=!0,c!==l&&(c=l,p(c.object))}function I(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:F,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:x,disableUnusedAttributes:M}}function Xf(r,e,t,n){const i=n.isWebGL2;let s;function o(c){s=c}function a(c,u){r.drawArrays(s,c,u),t.update(u,s,1)}function l(c,u,d){if(d===0)return;let h,p;if(i)h=r,p="drawArraysInstanced";else if(h=e.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",h===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}h[p](s,c,u,d),t.update(u,s,d)}this.setMode=o,this.render=a,this.renderInstances=l}function Yf(r,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(L){if(L==="highp"){if(r.getShaderPrecisionFormat(35633,36338).precision>0&&r.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";L="mediump"}return L==="mediump"&&r.getShaderPrecisionFormat(35633,36337).precision>0&&r.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext<"u"&&r instanceof WebGL2ComputeRenderingContext;let a=t.precision!==void 0?t.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,d=r.getParameter(34930),h=r.getParameter(35660),p=r.getParameter(3379),v=r.getParameter(34076),m=r.getParameter(34921),f=r.getParameter(36347),b=r.getParameter(36348),y=r.getParameter(36349),g=h>0,x=o||e.has("OES_texture_float"),w=g&&x,M=o?r.getParameter(36183):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:h,maxTextureSize:p,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:f,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:g,floatFragmentTextures:x,floatVertexTextures:w,maxSamples:M}}function Jf(r){const e=this;let t=null,n=0,i=!1,s=!1;const o=new Xn,a=new an,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h,p){const v=d.length!==0||h||n!==0||i;return i=h,t=u(d,p,0),n=d.length,v},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1,c()},this.setState=function(d,h,p){const v=d.clippingPlanes,m=d.clipIntersection,f=d.clipShadows,b=r.get(d);if(!i||v===null||v.length===0||s&&!f)s?u(null):c();else{const y=s?0:n,g=y*4;let x=b.clippingState||null;l.value=x,x=u(v,h,g,p);for(let w=0;w!==g;++w)x[w]=t[w];b.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,p,v){const m=d!==null?d.length:0;let f=null;if(m!==0){if(f=l.value,v!==!0||f===null){const b=p+m*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(f===null||f.length<b)&&(f=new Float32Array(b));for(let g=0,x=p;g!==m;++g,x+=4)o.copy(d[g]).applyMatrix4(y,a),o.normal.toArray(f,x),f[x+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,f}}function Zf(r){let e=new WeakMap;function t(o,a){return a===os?o.mapping=Ni:a===va&&(o.mapping=Ui),o}function n(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const a=o.mapping;if(a===os||a===va)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new cd(l.height/2);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class pc extends dc{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ii=4,Ho=[.125,.215,.35,.446,.526,.582],Zn=20,ta=new pc,Wo=new rt;let na=null;const Yn=(1+Math.sqrt(5))/2,Ci=1/Yn,qo=[new z(1,1,1),new z(-1,1,1),new z(1,1,-1),new z(-1,1,-1),new z(0,Yn,Ci),new z(0,Yn,-Ci),new z(Ci,0,Yn),new z(-Ci,0,Yn),new z(Yn,Ci,0),new z(-Yn,Ci,0)];class $o{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){na=this._renderer.getRenderTarget(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(na),e.scissorTest=!1,Fr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ni||e.mapping===Ui?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),na=this._renderer.getRenderTarget();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:cr,format:mn,encoding:ai,depthBuffer:!1},i=jo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jo(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kf(s)),this._blurMaterial=Qf(s,e,t)}return i}_compileMaterial(e){const t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,ta)}_sceneToCubeUV(e,t,n,i){const a=new Wt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Wo),u.toneMapping=In,u.autoClear=!1;const p=new qt({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),v=new tt(new gr,p);let m=!1;const f=e.background;f?f.isColor&&(p.color.copy(f),e.background=null,m=!0):(p.color.copy(Wo),m=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(a.up.set(0,l[b],0),a.lookAt(c[b],0,0)):y===1?(a.up.set(0,0,l[b]),a.lookAt(0,c[b],0)):(a.up.set(0,l[b],0),a.lookAt(0,0,c[b]));const g=this._cubeSize;Fr(i,y*g,b>2?g:0,g,g),u.setRenderTarget(i),m&&u.render(v,a),u.render(e,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=f}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Ni||e.mapping===Ui;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xo());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Fr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ta)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=qo[(i-1)%qo.length];this._blur(e,i-1,i,s,o)}t.autoClear=n}_blur(e,t,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new tt(this._lodPlanes[i],c),h=c.uniforms,p=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Zn-1),m=s/v,f=isFinite(s)?1+Math.floor(u*m):Zn;f>Zn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Zn}`);const b=[];let y=0;for(let L=0;L<Zn;++L){const _=L/m,E=Math.exp(-_*_/2);b.push(E),L===0?y+=E:L<f&&(y+=2*E)}for(let L=0;L<b.length;L++)b[L]=b[L]/y;h.envMap.value=e.texture,h.samples.value=f,h.weights.value=b,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:g}=this;h.dTheta.value=v,h.mipInt.value=g-n;const x=this._sizeLods[i],w=3*x*(i>g-Ii?i-g+Ii:0),M=4*(this._cubeSize-x);Fr(t,w,M,3*x,2*x),l.setRenderTarget(t),l.render(d,ta)}}function Kf(r){const e=[],t=[],n=[];let i=r;const s=r-Ii+1+Ho.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>r-Ii?l=Ho[o-r+Ii-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,v=6,m=3,f=2,b=1,y=new Float32Array(m*v*p),g=new Float32Array(f*v*p),x=new Float32Array(b*v*p);for(let M=0;M<p;M++){const L=M%3*2/3-1,_=M>2?0:-1,E=[L,_,0,L+2/3,_,0,L+2/3,_+1,0,L,_,0,L+2/3,_+1,0,L,_+1,0];y.set(E,m*v*M),g.set(h,f*v*M);const A=[M,M,M,M,M,M];x.set(A,b*v*M)}const w=new yt;w.setAttribute("position",new Pt(y,m)),w.setAttribute("uv",new Pt(g,f)),w.setAttribute("faceIndex",new Pt(x,b)),e.push(w),i>Ii&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function jo(r,e,t){const n=new oi(r,e,t);return n.texture.mapping=fs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fr(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Qf(r,e,t){const n=new Float32Array(Zn),i=new z(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Zn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ga(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Xo(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ga(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Yo(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Ga(){return`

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
	`}function ep(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===os||l===va,u=l===Ni||l===Ui;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new $o(r)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{const d=a.image;if(c&&d&&d.height>0||u&&d&&i(d)){t===null&&(t=new $o(r));const h=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,h),a.addEventListener("dispose",s),h.texture}else return null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function tp(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function np(r,e,t,n){const i={},s=new WeakMap;function o(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const v in h.attributes)e.remove(h.attributes[v]);h.removeEventListener("dispose",o),delete i[h.id];const p=s.get(h);p&&(e.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function l(d){const h=d.attributes;for(const v in h)e.update(h[v],34962);const p=d.morphAttributes;for(const v in p){const m=p[v];for(let f=0,b=m.length;f<b;f++)e.update(m[f],34962)}}function c(d){const h=[],p=d.index,v=d.attributes.position;let m=0;if(p!==null){const y=p.array;m=p.version;for(let g=0,x=y.length;g<x;g+=3){const w=y[g+0],M=y[g+1],L=y[g+2];h.push(w,M,M,L,L,w)}}else{const y=v.array;m=v.version;for(let g=0,x=y.length/3-1;g<x;g+=3){const w=g+0,M=g+1,L=g+2;h.push(w,M,M,L,L,w)}}const f=new(ic(h)?cc:lc)(h,1);f.version=m;const b=s.get(d);b&&e.remove(b),s.set(d,f)}function u(d){const h=s.get(d);if(h){const p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function ip(r,e,t,n){const i=n.isWebGL2;let s;function o(h){s=h}let a,l;function c(h){a=h.type,l=h.bytesPerElement}function u(h,p){r.drawElements(s,p,a,h*l),t.update(p,s,1)}function d(h,p,v){if(v===0)return;let m,f;if(i)m=r,f="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](s,p,a,h*l,v),t.update(p,s,v)}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=d}function rp(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case 4:t.triangles+=a*(s/3);break;case 1:t.lines+=a*(s/2);break;case 3:t.lines+=a*(s-1);break;case 2:t.lines+=a*s;break;case 0:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function sp(r,e){return r[0]-e[0]}function ap(r,e){return Math.abs(e[1])-Math.abs(r[1])}function op(r,e,t){const n={},i=new Float32Array(8),s=new WeakMap,o=new ht,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,d,h){const p=c.morphTargetInfluences;if(e.isWebGL2===!0){const v=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,m=v!==void 0?v.length:0;let f=s.get(u);if(f===void 0||f.count!==m){let U=function(){I.dispose(),s.delete(u),u.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();const g=u.morphAttributes.position!==void 0,x=u.morphAttributes.normal!==void 0,w=u.morphAttributes.color!==void 0,M=u.morphAttributes.position||[],L=u.morphAttributes.normal||[],_=u.morphAttributes.color||[];let E=0;g===!0&&(E=1),x===!0&&(E=2),w===!0&&(E=3);let A=u.attributes.position.count*E,P=1;A>e.maxTextureSize&&(P=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const F=new Float32Array(A*P*4*m),I=new oc(F,A,P,m);I.type=ei,I.needsUpdate=!0;const D=E*4;for(let $=0;$<m;$++){const W=M[$],j=L[$],ee=_[$],le=A*P*4*$;for(let q=0;q<W.count;q++){const Y=q*D;g===!0&&(o.fromBufferAttribute(W,q),F[le+Y+0]=o.x,F[le+Y+1]=o.y,F[le+Y+2]=o.z,F[le+Y+3]=0),x===!0&&(o.fromBufferAttribute(j,q),F[le+Y+4]=o.x,F[le+Y+5]=o.y,F[le+Y+6]=o.z,F[le+Y+7]=0),w===!0&&(o.fromBufferAttribute(ee,q),F[le+Y+8]=o.x,F[le+Y+9]=o.y,F[le+Y+10]=o.z,F[le+Y+11]=ee.itemSize===4?o.w:1)}}f={count:m,texture:I,size:new Te(A,P)},s.set(u,f),u.addEventListener("dispose",U)}let b=0;for(let g=0;g<p.length;g++)b+=p[g];const y=u.morphTargetsRelative?1:1-b;h.getUniforms().setValue(r,"morphTargetBaseInfluence",y),h.getUniforms().setValue(r,"morphTargetInfluences",p),h.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}else{const v=p===void 0?0:p.length;let m=n[u.id];if(m===void 0||m.length!==v){m=[];for(let x=0;x<v;x++)m[x]=[x,0];n[u.id]=m}for(let x=0;x<v;x++){const w=m[x];w[0]=x,w[1]=p[x]}m.sort(ap);for(let x=0;x<8;x++)x<v&&m[x][1]?(a[x][0]=m[x][0],a[x][1]=m[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(sp);const f=u.morphAttributes.position,b=u.morphAttributes.normal;let y=0;for(let x=0;x<8;x++){const w=a[x],M=w[0],L=w[1];M!==Number.MAX_SAFE_INTEGER&&L?(f&&u.getAttribute("morphTarget"+x)!==f[M]&&u.setAttribute("morphTarget"+x,f[M]),b&&u.getAttribute("morphNormal"+x)!==b[M]&&u.setAttribute("morphNormal"+x,b[M]),i[x]=L,y+=L):(f&&u.hasAttribute("morphTarget"+x)===!0&&u.deleteAttribute("morphTarget"+x),b&&u.hasAttribute("morphNormal"+x)===!0&&u.deleteAttribute("morphNormal"+x),i[x]=0)}const g=u.morphTargetsRelative?1:1-y;h.getUniforms().setValue(r,"morphTargetBaseInfluence",g),h.getUniforms().setValue(r,"morphTargetInfluences",i)}}return{update:l}}function lp(r,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,d=e.get(l,u);return i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),t.update(l.instanceMatrix,34962),l.instanceColor!==null&&t.update(l.instanceColor,34962)),d}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const mc=new Kt,gc=new oc,xc=new Xu,vc=new hc,Jo=[],Zo=[],Ko=new Float32Array(16),Qo=new Float32Array(9),el=new Float32Array(4);function Vi(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Jo[i];if(s===void 0&&(s=new Float32Array(i),Jo[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function zt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function kt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function gs(r,e){let t=Zo[e];t===void 0&&(t=new Int32Array(e),Zo[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function cp(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function up(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;r.uniform2fv(this.addr,e),kt(t,e)}}function dp(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;r.uniform3fv(this.addr,e),kt(t,e)}}function hp(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;r.uniform4fv(this.addr,e),kt(t,e)}}function fp(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;el.set(n),r.uniformMatrix2fv(this.addr,!1,el),kt(t,n)}}function pp(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;Qo.set(n),r.uniformMatrix3fv(this.addr,!1,Qo),kt(t,n)}}function mp(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;Ko.set(n),r.uniformMatrix4fv(this.addr,!1,Ko),kt(t,n)}}function gp(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function xp(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;r.uniform2iv(this.addr,e),kt(t,e)}}function vp(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;r.uniform3iv(this.addr,e),kt(t,e)}}function yp(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;r.uniform4iv(this.addr,e),kt(t,e)}}function _p(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function bp(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;r.uniform2uiv(this.addr,e),kt(t,e)}}function wp(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;r.uniform3uiv(this.addr,e),kt(t,e)}}function Sp(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;r.uniform4uiv(this.addr,e),kt(t,e)}}function Mp(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2D(e||mc,i)}function Ep(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||xc,i)}function Tp(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||vc,i)}function Ap(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||gc,i)}function Cp(r){switch(r){case 5126:return cp;case 35664:return up;case 35665:return dp;case 35666:return hp;case 35674:return fp;case 35675:return pp;case 35676:return mp;case 5124:case 35670:return gp;case 35667:case 35671:return xp;case 35668:case 35672:return vp;case 35669:case 35673:return yp;case 5125:return _p;case 36294:return bp;case 36295:return wp;case 36296:return Sp;case 35678:case 36198:case 36298:case 36306:case 35682:return Mp;case 35679:case 36299:case 36307:return Ep;case 35680:case 36300:case 36308:case 36293:return Tp;case 36289:case 36303:case 36311:case 36292:return Ap}}function Lp(r,e){r.uniform1fv(this.addr,e)}function Pp(r,e){const t=Vi(e,this.size,2);r.uniform2fv(this.addr,t)}function Rp(r,e){const t=Vi(e,this.size,3);r.uniform3fv(this.addr,t)}function Dp(r,e){const t=Vi(e,this.size,4);r.uniform4fv(this.addr,t)}function Ip(r,e){const t=Vi(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function zp(r,e){const t=Vi(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function kp(r,e){const t=Vi(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Fp(r,e){r.uniform1iv(this.addr,e)}function Op(r,e){r.uniform2iv(this.addr,e)}function Np(r,e){r.uniform3iv(this.addr,e)}function Up(r,e){r.uniform4iv(this.addr,e)}function Bp(r,e){r.uniform1uiv(this.addr,e)}function Gp(r,e){r.uniform2uiv(this.addr,e)}function Vp(r,e){r.uniform3uiv(this.addr,e)}function Hp(r,e){r.uniform4uiv(this.addr,e)}function Wp(r,e,t){const n=this.cache,i=e.length,s=gs(t,i);zt(n,s)||(r.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||mc,s[o])}function qp(r,e,t){const n=this.cache,i=e.length,s=gs(t,i);zt(n,s)||(r.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||xc,s[o])}function $p(r,e,t){const n=this.cache,i=e.length,s=gs(t,i);zt(n,s)||(r.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||vc,s[o])}function jp(r,e,t){const n=this.cache,i=e.length,s=gs(t,i);zt(n,s)||(r.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||gc,s[o])}function Xp(r){switch(r){case 5126:return Lp;case 35664:return Pp;case 35665:return Rp;case 35666:return Dp;case 35674:return Ip;case 35675:return zp;case 35676:return kp;case 5124:case 35670:return Fp;case 35667:case 35671:return Op;case 35668:case 35672:return Np;case 35669:case 35673:return Up;case 5125:return Bp;case 36294:return Gp;case 36295:return Vp;case 36296:return Hp;case 35678:case 36198:case 36298:case 36306:case 35682:return Wp;case 35679:case 36299:case 36307:return qp;case 35680:case 36300:case 36308:case 36293:return $p;case 36289:case 36303:case 36311:case 36292:return jp}}class Yp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.setValue=Cp(t.type)}}class Jp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.size=t.size,this.setValue=Xp(t.type)}}class Zp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const ia=/(\w+)(\])?(\[|\.)?/g;function tl(r,e){r.seq.push(e),r.map[e.id]=e}function Kp(r,e,t){const n=r.name,i=n.length;for(ia.lastIndex=0;;){const s=ia.exec(n),o=ia.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){tl(t,c===void 0?new Yp(a,r,e):new Jp(a,r,e));break}else{let d=t.map[a];d===void 0&&(d=new Zp(a),tl(t,d)),t=d}}}class ns{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,35718);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);Kp(s,o,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function nl(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}let Qp=0;function em(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function tm(r){switch(r){case ai:return["Linear","( value )"];case xt:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",r),["Linear","( value )"]}}function il(r,e,t){const n=r.getShaderParameter(e,35713),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+em(r.getShaderSource(e),o)}else return i}function nm(r,e){const t=tm(e);return"vec4 "+r+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function im(r,e){let t;switch(e){case lu:t="Linear";break;case cu:t="Reinhard";break;case uu:t="OptimizedCineon";break;case du:t="ACESFilmic";break;case hu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function rm(r){return[r.extensionDerivatives||r.envMapCubeUVHeight||r.bumpMap||r.tangentSpaceNormalMap||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap||r.transmission)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(tr).join(`
`)}function sm(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function am(r,e){const t={},n=r.getProgramParameter(e,35721);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),o=s.name;let a=1;s.type===35674&&(a=2),s.type===35675&&(a=3),s.type===35676&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function tr(r){return r!==""}function rl(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sl(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const om=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ma(r){return r.replace(om,lm)}function lm(r,e){const t=lt[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return Ma(t)}const cm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function al(r){return r.replace(cm,um)}function um(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function ol(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dm(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Bc?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Qi&&(e="SHADOWMAP_TYPE_VSM"),e}function hm(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ni:case Ui:e="ENVMAP_TYPE_CUBE";break;case fs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fm(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ui:e="ENVMAP_MODE_REFRACTION";break}return e}function pm(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case ka:e="ENVMAP_BLENDING_MULTIPLY";break;case au:e="ENVMAP_BLENDING_MIX";break;case ou:e="ENVMAP_BLENDING_ADD";break}return e}function mm(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function gm(r,e,t,n){const i=r.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=dm(t),c=hm(t),u=fm(t),d=pm(t),h=mm(t),p=t.isWebGL2?"":rm(t),v=sm(s),m=i.createProgram();let f,b,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=[v].filter(tr).join(`
`),f.length>0&&(f+=`
`),b=[p,v].filter(tr).join(`
`),b.length>0&&(b+=`
`)):(f=[ol(t),"#define SHADER_NAME "+t.shaderName,v,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),b=[p,ol(t),"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?lt.tonemapping_pars_fragment:"",t.toneMapping!==In?im("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.encodings_pars_fragment,nm("linearToOutputTexel",t.outputEncoding),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tr).join(`
`)),o=Ma(o),o=rl(o,t),o=sl(o,t),a=Ma(a),a=rl(a,t),a=sl(a,t),o=al(o),a=al(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,b=["#define varying in",t.glslVersion===Ro?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ro?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);const g=y+f+o,x=y+b+a,w=nl(i,35633,g),M=nl(i,35632,x);if(i.attachShader(m,w),i.attachShader(m,M),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m),r.debug.checkShaderErrors){const E=i.getProgramInfoLog(m).trim(),A=i.getShaderInfoLog(w).trim(),P=i.getShaderInfoLog(M).trim();let F=!0,I=!0;if(i.getProgramParameter(m,35714)===!1){F=!1;const D=il(i,w,"vertex"),U=il(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,35715)+`

Program Info Log: `+E+`
`+D+`
`+U)}else E!==""?console.warn("THREE.WebGLProgram: Program Info Log:",E):(A===""||P==="")&&(I=!1);I&&(this.diagnostics={runnable:F,programLog:E,vertexShader:{log:A,prefix:f},fragmentShader:{log:P,prefix:b}})}i.deleteShader(w),i.deleteShader(M);let L;this.getUniforms=function(){return L===void 0&&(L=new ns(i,m)),L};let _;return this.getAttributes=function(){return _===void 0&&(_=am(i,m)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.name=t.shaderName,this.id=Qp++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=M,this}let xm=0;class vm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ym(e),t.set(e,n)),n}}class ym{constructor(e){this.id=xm++,this.code=e,this.usedTimes=0}}function _m(r,e,t,n,i,s,o){const a=new Na,l=new vm,c=[],u=i.isWebGL2,d=i.logarithmicDepthBuffer,h=i.vertexTextures;let p=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_,E,A,P,F){const I=P.fog,D=F.geometry,U=_.isMeshStandardMaterial?P.environment:null,$=(_.isMeshStandardMaterial?t:e).get(_.envMap||U),W=$&&$.mapping===fs?$.image.height:null,j=v[_.type];_.precision!==null&&(p=i.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));const ee=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,le=ee!==void 0?ee.length:0;let q=0;D.morphAttributes.position!==void 0&&(q=1),D.morphAttributes.normal!==void 0&&(q=2),D.morphAttributes.color!==void 0&&(q=3);let Y,ae,J,se;if(j){const Ue=en[j];Y=Ue.vertexShader,ae=Ue.fragmentShader}else Y=_.vertexShader,ae=_.fragmentShader,l.update(_),J=l.getVertexShaderID(_),se=l.getFragmentShaderID(_);const O=r.getRenderTarget(),be=_.alphaTest>0,ge=_.clearcoat>0,Me=_.iridescence>0;return{isWebGL2:u,shaderID:j,shaderName:_.type,vertexShader:Y,fragmentShader:ae,defines:_.defines,customVertexShaderID:J,customFragmentShaderID:se,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,instancing:F.isInstancedMesh===!0,instancingColor:F.isInstancedMesh===!0&&F.instanceColor!==null,supportsVertexTextures:h,outputEncoding:O===null?r.outputEncoding:O.isXRRenderTarget===!0?O.texture.encoding:ai,map:!!_.map,matcap:!!_.matcap,envMap:!!$,envMapMode:$&&$.mapping,envMapCubeUVHeight:W,lightMap:!!_.lightMap,aoMap:!!_.aoMap,emissiveMap:!!_.emissiveMap,bumpMap:!!_.bumpMap,normalMap:!!_.normalMap,objectSpaceNormalMap:_.normalMapType===Ru,tangentSpaceNormalMap:_.normalMapType===Fa,decodeVideoTexture:!!_.map&&_.map.isVideoTexture===!0&&_.map.encoding===xt,clearcoat:ge,clearcoatMap:ge&&!!_.clearcoatMap,clearcoatRoughnessMap:ge&&!!_.clearcoatRoughnessMap,clearcoatNormalMap:ge&&!!_.clearcoatNormalMap,iridescence:Me,iridescenceMap:Me&&!!_.iridescenceMap,iridescenceThicknessMap:Me&&!!_.iridescenceThicknessMap,displacementMap:!!_.displacementMap,roughnessMap:!!_.roughnessMap,metalnessMap:!!_.metalnessMap,specularMap:!!_.specularMap,specularIntensityMap:!!_.specularIntensityMap,specularColorMap:!!_.specularColorMap,opaque:_.transparent===!1&&_.blending===ki,alphaMap:!!_.alphaMap,alphaTest:be,gradientMap:!!_.gradientMap,sheen:_.sheen>0,sheenColorMap:!!_.sheenColorMap,sheenRoughnessMap:!!_.sheenRoughnessMap,transmission:_.transmission>0,transmissionMap:!!_.transmissionMap,thicknessMap:!!_.thicknessMap,combine:_.combine,vertexTangents:!!_.normalMap&&!!D.attributes.tangent,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUvs:!!_.map||!!_.bumpMap||!!_.normalMap||!!_.specularMap||!!_.alphaMap||!!_.emissiveMap||!!_.roughnessMap||!!_.metalnessMap||!!_.clearcoatMap||!!_.clearcoatRoughnessMap||!!_.clearcoatNormalMap||!!_.iridescenceMap||!!_.iridescenceThicknessMap||!!_.displacementMap||!!_.transmissionMap||!!_.thicknessMap||!!_.specularIntensityMap||!!_.specularColorMap||!!_.sheenColorMap||!!_.sheenRoughnessMap,uvsVertexOnly:!(_.map||_.bumpMap||_.normalMap||_.specularMap||_.alphaMap||_.emissiveMap||_.roughnessMap||_.metalnessMap||_.clearcoatNormalMap||_.iridescenceMap||_.iridescenceThicknessMap||_.transmission>0||_.transmissionMap||_.thicknessMap||_.specularIntensityMap||_.specularColorMap||_.sheen>0||_.sheenColorMap||_.sheenRoughnessMap)&&!!_.displacementMap,fog:!!I,useFog:_.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:!!_.flatShading,sizeAttenuation:_.sizeAttenuation,logarithmicDepthBuffer:d,skinning:F.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:q,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:_.toneMapped?r.toneMapping:In,physicallyCorrectLights:r.physicallyCorrectLights,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pn,flipSided:_.side===Ut,useDepthPacking:!!_.depthPacking,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:_.extensions&&_.extensions.derivatives,extensionFragDepth:_.extensions&&_.extensions.fragDepth,extensionDrawBuffers:_.extensions&&_.extensions.drawBuffers,extensionShaderTextureLOD:_.extensions&&_.extensions.shaderTextureLOD,rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),customProgramCacheKey:_.customProgramCacheKey()}}function f(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const A in _.defines)E.push(A),E.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(b(E,_),y(E,_),E.push(r.outputEncoding)),E.push(_.customProgramCacheKey),E.join()}function b(_,E){_.push(E.precision),_.push(E.outputEncoding),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.combine),_.push(E.vertexUvs),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function y(_,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.map&&a.enable(4),E.matcap&&a.enable(5),E.envMap&&a.enable(6),E.lightMap&&a.enable(7),E.aoMap&&a.enable(8),E.emissiveMap&&a.enable(9),E.bumpMap&&a.enable(10),E.normalMap&&a.enable(11),E.objectSpaceNormalMap&&a.enable(12),E.tangentSpaceNormalMap&&a.enable(13),E.clearcoat&&a.enable(14),E.clearcoatMap&&a.enable(15),E.clearcoatRoughnessMap&&a.enable(16),E.clearcoatNormalMap&&a.enable(17),E.iridescence&&a.enable(18),E.iridescenceMap&&a.enable(19),E.iridescenceThicknessMap&&a.enable(20),E.displacementMap&&a.enable(21),E.specularMap&&a.enable(22),E.roughnessMap&&a.enable(23),E.metalnessMap&&a.enable(24),E.gradientMap&&a.enable(25),E.alphaMap&&a.enable(26),E.alphaTest&&a.enable(27),E.vertexColors&&a.enable(28),E.vertexAlphas&&a.enable(29),E.vertexUvs&&a.enable(30),E.vertexTangents&&a.enable(31),E.uvsVertexOnly&&a.enable(32),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.physicallyCorrectLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.specularIntensityMap&&a.enable(15),E.specularColorMap&&a.enable(16),E.transmission&&a.enable(17),E.transmissionMap&&a.enable(18),E.thicknessMap&&a.enable(19),E.sheen&&a.enable(20),E.sheenColorMap&&a.enable(21),E.sheenRoughnessMap&&a.enable(22),E.decodeVideoTexture&&a.enable(23),E.opaque&&a.enable(24),_.push(a.mask)}function g(_){const E=v[_.type];let A;if(E){const P=en[E];A=Ua.clone(P.uniforms)}else A=_.uniforms;return A}function x(_,E){let A;for(let P=0,F=c.length;P<F;P++){const I=c[P];if(I.cacheKey===E){A=I,++A.usedTimes;break}}return A===void 0&&(A=new gm(r,E,_,s),c.push(A)),A}function w(_){if(--_.usedTimes===0){const E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),_.destroy()}}function M(_){l.remove(_)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:g,acquireProgram:x,releaseProgram:w,releaseShaderCache:M,programs:c,dispose:L}}function bm(){let r=new WeakMap;function e(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function t(s){r.delete(s)}function n(s,o,a){r.get(s)[o]=a}function i(){r=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function wm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function ll(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function cl(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(d,h,p,v,m,f){let b=r[e];return b===void 0?(b={id:d.id,object:d,geometry:h,material:p,groupOrder:v,renderOrder:d.renderOrder,z:m,group:f},r[e]=b):(b.id=d.id,b.object=d,b.geometry=h,b.material=p,b.groupOrder=v,b.renderOrder=d.renderOrder,b.z=m,b.group=f),e++,b}function a(d,h,p,v,m,f){const b=o(d,h,p,v,m,f);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):t.push(b)}function l(d,h,p,v,m,f){const b=o(d,h,p,v,m,f);p.transmission>0?n.unshift(b):p.transparent===!0?i.unshift(b):t.unshift(b)}function c(d,h){t.length>1&&t.sort(d||wm),n.length>1&&n.sort(h||ll),i.length>1&&i.sort(h||ll)}function u(){for(let d=e,h=r.length;d<h;d++){const p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function Sm(){let r=new WeakMap;function e(n,i){const s=r.get(n);let o;return s===void 0?(o=new cl,r.set(n,[o])):i>=s.length?(o=new cl,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Mm(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new rt};break;case"SpotLight":t={position:new z,direction:new z,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new z,halfWidth:new z,halfHeight:new z};break}return r[e.id]=t,t}}}function Em(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let Tm=0;function Am(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Cm(r,e){const t=new Mm,n=Em(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let u=0;u<9;u++)i.probe.push(new z);const s=new z,o=new bt,a=new bt;function l(u,d){let h=0,p=0,v=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let m=0,f=0,b=0,y=0,g=0,x=0,w=0,M=0,L=0,_=0;u.sort(Am);const E=d!==!0?Math.PI:1;for(let P=0,F=u.length;P<F;P++){const I=u[P],D=I.color,U=I.intensity,$=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=D.r*U*E,p+=D.g*U*E,v+=D.b*U*E;else if(I.isLightProbe)for(let j=0;j<9;j++)i.probe[j].addScaledVector(I.sh.coefficients[j],U);else if(I.isDirectionalLight){const j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity*E),I.castShadow){const ee=I.shadow,le=n.get(I);le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize=ee.mapSize,i.directionalShadow[m]=le,i.directionalShadowMap[m]=W,i.directionalShadowMatrix[m]=I.shadow.matrix,x++}i.directional[m]=j,m++}else if(I.isSpotLight){const j=t.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(D).multiplyScalar(U*E),j.distance=$,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,i.spot[b]=j;const ee=I.shadow;if(I.map&&(i.spotLightMap[L]=I.map,L++,ee.updateMatrices(I),I.castShadow&&_++),i.spotLightMatrix[b]=ee.matrix,I.castShadow){const le=n.get(I);le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize=ee.mapSize,i.spotShadow[b]=le,i.spotShadowMap[b]=W,M++}b++}else if(I.isRectAreaLight){const j=t.get(I);j.color.copy(D).multiplyScalar(U),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),i.rectArea[y]=j,y++}else if(I.isPointLight){const j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity*E),j.distance=I.distance,j.decay=I.decay,I.castShadow){const ee=I.shadow,le=n.get(I);le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize=ee.mapSize,le.shadowCameraNear=ee.camera.near,le.shadowCameraFar=ee.camera.far,i.pointShadow[f]=le,i.pointShadowMap[f]=W,i.pointShadowMatrix[f]=I.shadow.matrix,w++}i.point[f]=j,f++}else if(I.isHemisphereLight){const j=t.get(I);j.skyColor.copy(I.color).multiplyScalar(U*E),j.groundColor.copy(I.groundColor).multiplyScalar(U*E),i.hemi[g]=j,g++}}y>0&&(e.isWebGL2||r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=v;const A=i.hash;(A.directionalLength!==m||A.pointLength!==f||A.spotLength!==b||A.rectAreaLength!==y||A.hemiLength!==g||A.numDirectionalShadows!==x||A.numPointShadows!==w||A.numSpotShadows!==M||A.numSpotMaps!==L)&&(i.directional.length=m,i.spot.length=b,i.rectArea.length=y,i.point.length=f,i.hemi.length=g,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=M+L-_,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=_,A.directionalLength=m,A.pointLength=f,A.spotLength=b,A.rectAreaLength=y,A.hemiLength=g,A.numDirectionalShadows=x,A.numPointShadows=w,A.numSpotShadows=M,A.numSpotMaps=L,i.version=Tm++)}function c(u,d){let h=0,p=0,v=0,m=0,f=0;const b=d.matrixWorldInverse;for(let y=0,g=u.length;y<g;y++){const x=u[y];if(x.isDirectionalLight){const w=i.directional[h];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(b),h++}else if(x.isSpotLight){const w=i.spot[v];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(b),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(b),v++}else if(x.isRectAreaLight){const w=i.rectArea[m];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(b),a.identity(),o.copy(x.matrixWorld),o.premultiply(b),a.extractRotation(o),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(b),p++}else if(x.isHemisphereLight){const w=i.hemi[f];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(b),f++}}}return{setup:l,setupView:c,state:i}}function ul(r,e){const t=new Cm(r,e),n=[],i=[];function s(){n.length=0,i.length=0}function o(d){n.push(d)}function a(d){i.push(d)}function l(d){t.setup(n,d)}function c(d){t.setupView(n,d)}return{init:s,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Lm(r,e){let t=new WeakMap;function n(s,o=0){const a=t.get(s);let l;return a===void 0?(l=new ul(r,e),t.set(s,[l])):o>=a.length?(l=new ul(r,e),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}class Pm extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Rm extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new z,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Dm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Im=`uniform sampler2D shadow_pass;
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
}`;function zm(r,e,t){let n=new Ba;const i=new Te,s=new Te,o=new ht,a=new Pm({depthPacking:Pu}),l=new Rm,c={},u=t.maxTextureSize,d={0:Ut,1:ri,2:Pn},h=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Dm,fragmentShader:Im}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const v=new yt;v.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new tt(v,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kl,this.render=function(x,w,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||x.length===0)return;const L=r.getRenderTarget(),_=r.getActiveCubeFace(),E=r.getActiveMipmapLevel(),A=r.state;A.setBlending(Bn),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);for(let P=0,F=x.length;P<F;P++){const I=x[P],D=I.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);const U=D.getFrameExtents();if(i.multiply(U),s.copy(D.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/U.x),i.x=s.x*U.x,D.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/U.y),i.y=s.y*U.y,D.mapSize.y=s.y)),D.map===null){const W=this.type!==Qi?{minFilter:Jt,magFilter:Jt}:{};D.map=new oi(i.x,i.y,W),D.map.texture.name=I.name+".shadowMap",D.camera.updateProjectionMatrix()}r.setRenderTarget(D.map),r.clear();const $=D.getViewportCount();for(let W=0;W<$;W++){const j=D.getViewport(W);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),A.viewport(o),D.updateMatrices(I,W),n=D.getFrustum(),g(w,M,D.camera,I,this.type)}D.isPointLightShadow!==!0&&this.type===Qi&&b(D,M),D.needsUpdate=!1}f.needsUpdate=!1,r.setRenderTarget(L,_,E)};function b(x,w){const M=e.update(m);h.defines.VSM_SAMPLES!==x.blurSamples&&(h.defines.VSM_SAMPLES=x.blurSamples,p.defines.VSM_SAMPLES=x.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new oi(i.x,i.y)),h.uniforms.shadow_pass.value=x.map.texture,h.uniforms.resolution.value=x.mapSize,h.uniforms.radius.value=x.radius,r.setRenderTarget(x.mapPass),r.clear(),r.renderBufferDirect(w,null,M,h,m,null),p.uniforms.shadow_pass.value=x.mapPass.texture,p.uniforms.resolution.value=x.mapSize,p.uniforms.radius.value=x.radius,r.setRenderTarget(x.map),r.clear(),r.renderBufferDirect(w,null,M,p,m,null)}function y(x,w,M,L,_,E){let A=null;const P=M.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(P!==void 0)A=P;else if(A=M.isPointLight===!0?l:a,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const F=A.uuid,I=w.uuid;let D=c[F];D===void 0&&(D={},c[F]=D);let U=D[I];U===void 0&&(U=A.clone(),D[I]=U),A=U}return A.visible=w.visible,A.wireframe=w.wireframe,E===Qi?A.side=w.shadowSide!==null?w.shadowSide:w.side:A.side=w.shadowSide!==null?w.shadowSide:d[w.side],A.alphaMap=w.alphaMap,A.alphaTest=w.alphaTest,A.map=w.map,A.clipShadows=w.clipShadows,A.clippingPlanes=w.clippingPlanes,A.clipIntersection=w.clipIntersection,A.displacementMap=w.displacementMap,A.displacementScale=w.displacementScale,A.displacementBias=w.displacementBias,A.wireframeLinewidth=w.wireframeLinewidth,A.linewidth=w.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(A.referencePosition.setFromMatrixPosition(M.matrixWorld),A.nearDistance=L,A.farDistance=_),A}function g(x,w,M,L,_){if(x.visible===!1)return;if(x.layers.test(w.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&_===Qi)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,x.matrixWorld);const P=e.update(x),F=x.material;if(Array.isArray(F)){const I=P.groups;for(let D=0,U=I.length;D<U;D++){const $=I[D],W=F[$.materialIndex];if(W&&W.visible){const j=y(x,W,L,M.near,M.far,_);r.renderBufferDirect(M,null,P,j,x,$)}}}else if(F.visible){const I=y(x,F,L,M.near,M.far,_);r.renderBufferDirect(M,null,P,I,x,null)}}const A=x.children;for(let P=0,F=A.length;P<F;P++)g(A[P],w,M,L,_)}}function km(r,e,t){const n=t.isWebGL2;function i(){let V=!1;const oe=new ht;let xe=null;const Re=new ht(0,0,0,0);return{setMask:function(Be){xe!==Be&&!V&&(r.colorMask(Be,Be,Be,Be),xe=Be)},setLocked:function(Be){V=Be},setClear:function(Be,Je,ft,pt,Ft){Ft===!0&&(Be*=pt,Je*=pt,ft*=pt),oe.set(Be,Je,ft,pt),Re.equals(oe)===!1&&(r.clearColor(Be,Je,ft,pt),Re.copy(oe))},reset:function(){V=!1,xe=null,Re.set(-1,0,0,0)}}}function s(){let V=!1,oe=null,xe=null,Re=null;return{setTest:function(Be){Be?be(2929):ge(2929)},setMask:function(Be){oe!==Be&&!V&&(r.depthMask(Be),oe=Be)},setFunc:function(Be){if(xe!==Be){switch(Be){case Qc:r.depthFunc(512);break;case eu:r.depthFunc(519);break;case tu:r.depthFunc(513);break;case xa:r.depthFunc(515);break;case nu:r.depthFunc(514);break;case iu:r.depthFunc(518);break;case ru:r.depthFunc(516);break;case su:r.depthFunc(517);break;default:r.depthFunc(515)}xe=Be}},setLocked:function(Be){V=Be},setClear:function(Be){Re!==Be&&(r.clearDepth(Be),Re=Be)},reset:function(){V=!1,oe=null,xe=null,Re=null}}}function o(){let V=!1,oe=null,xe=null,Re=null,Be=null,Je=null,ft=null,pt=null,Ft=null;return{setTest:function(st){V||(st?be(2960):ge(2960))},setMask:function(st){oe!==st&&!V&&(r.stencilMask(st),oe=st)},setFunc:function(st,St,At){(xe!==st||Re!==St||Be!==At)&&(r.stencilFunc(st,St,At),xe=st,Re=St,Be=At)},setOp:function(st,St,At){(Je!==st||ft!==St||pt!==At)&&(r.stencilOp(st,St,At),Je=st,ft=St,pt=At)},setLocked:function(st){V=st},setClear:function(st){Ft!==st&&(r.clearStencil(st),Ft=st)},reset:function(){V=!1,oe=null,xe=null,Re=null,Be=null,Je=null,ft=null,pt=null,Ft=null}}}const a=new i,l=new s,c=new o,u=new WeakMap,d=new WeakMap;let h={},p={},v=new WeakMap,m=[],f=null,b=!1,y=null,g=null,x=null,w=null,M=null,L=null,_=null,E=!1,A=null,P=null,F=null,I=null,D=null;const U=r.getParameter(35661);let $=!1,W=0;const j=r.getParameter(7938);j.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(j)[1]),$=W>=1):j.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),$=W>=2);let ee=null,le={};const q=r.getParameter(3088),Y=r.getParameter(2978),ae=new ht().fromArray(q),J=new ht().fromArray(Y);function se(V,oe,xe){const Re=new Uint8Array(4),Be=r.createTexture();r.bindTexture(V,Be),r.texParameteri(V,10241,9728),r.texParameteri(V,10240,9728);for(let Je=0;Je<xe;Je++)r.texImage2D(oe+Je,0,6408,1,1,0,6408,5121,Re);return Be}const O={};O[3553]=se(3553,3553,1),O[34067]=se(34067,34069,6),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),be(2929),l.setFunc(xa),ue(!1),Le(io),be(2884),we(Bn);function be(V){h[V]!==!0&&(r.enable(V),h[V]=!0)}function ge(V){h[V]!==!1&&(r.disable(V),h[V]=!1)}function Me(V,oe){return p[V]!==oe?(r.bindFramebuffer(V,oe),p[V]=oe,n&&(V===36009&&(p[36160]=oe),V===36160&&(p[36009]=oe)),!0):!1}function me(V,oe){let xe=m,Re=!1;if(V)if(xe=v.get(oe),xe===void 0&&(xe=[],v.set(oe,xe)),V.isWebGLMultipleRenderTargets){const Be=V.texture;if(xe.length!==Be.length||xe[0]!==36064){for(let Je=0,ft=Be.length;Je<ft;Je++)xe[Je]=36064+Je;xe.length=Be.length,Re=!0}}else xe[0]!==36064&&(xe[0]=36064,Re=!0);else xe[0]!==1029&&(xe[0]=1029,Re=!0);Re&&(t.isWebGL2?r.drawBuffers(xe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(xe))}function Ue(V){return f!==V?(r.useProgram(V),f=V,!0):!1}const Q={[Pi]:32774,[Vc]:32778,[Hc]:32779};if(n)Q[ao]=32775,Q[oo]=32776;else{const V=e.get("EXT_blend_minmax");V!==null&&(Q[ao]=V.MIN_EXT,Q[oo]=V.MAX_EXT)}const re={[Wc]:0,[qc]:1,[$c]:768,[Ql]:770,[Kc]:776,[Jc]:774,[Xc]:772,[jc]:769,[ec]:771,[Zc]:775,[Yc]:773};function we(V,oe,xe,Re,Be,Je,ft,pt){if(V===Bn){b===!0&&(ge(3042),b=!1);return}if(b===!1&&(be(3042),b=!0),V!==Gc){if(V!==y||pt!==E){if((g!==Pi||M!==Pi)&&(r.blendEquation(32774),g=Pi,M=Pi),pt)switch(V){case ki:r.blendFuncSeparate(1,771,1,771);break;case yn:r.blendFunc(1,1);break;case ro:r.blendFuncSeparate(0,769,0,1);break;case so:r.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ki:r.blendFuncSeparate(770,771,1,771);break;case yn:r.blendFunc(770,1);break;case ro:r.blendFuncSeparate(0,769,0,1);break;case so:r.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}x=null,w=null,L=null,_=null,y=V,E=pt}return}Be=Be||oe,Je=Je||xe,ft=ft||Re,(oe!==g||Be!==M)&&(r.blendEquationSeparate(Q[oe],Q[Be]),g=oe,M=Be),(xe!==x||Re!==w||Je!==L||ft!==_)&&(r.blendFuncSeparate(re[xe],re[Re],re[Je],re[ft]),x=xe,w=Re,L=Je,_=ft),y=V,E=!1}function ce(V,oe){V.side===Pn?ge(2884):be(2884);let xe=V.side===Ut;oe&&(xe=!xe),ue(xe),V.blending===ki&&V.transparent===!1?we(Bn):we(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.premultipliedAlpha),l.setFunc(V.depthFunc),l.setTest(V.depthTest),l.setMask(V.depthWrite),a.setMask(V.colorWrite);const Re=V.stencilWrite;c.setTest(Re),Re&&(c.setMask(V.stencilWriteMask),c.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),c.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),fe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?be(32926):ge(32926)}function ue(V){A!==V&&(V?r.frontFace(2304):r.frontFace(2305),A=V)}function Le(V){V!==Nc?(be(2884),V!==P&&(V===io?r.cullFace(1029):V===Uc?r.cullFace(1028):r.cullFace(1032))):ge(2884),P=V}function ve(V){V!==F&&($&&r.lineWidth(V),F=V)}function fe(V,oe,xe){V?(be(32823),(I!==oe||D!==xe)&&(r.polygonOffset(oe,xe),I=oe,D=xe)):ge(32823)}function Oe(V){V?be(3089):ge(3089)}function Ce(V){V===void 0&&(V=33984+U-1),ee!==V&&(r.activeTexture(V),ee=V)}function C(V,oe,xe){xe===void 0&&(ee===null?xe=33984+U-1:xe=ee);let Re=le[xe];Re===void 0&&(Re={type:void 0,texture:void 0},le[xe]=Re),(Re.type!==V||Re.texture!==oe)&&(ee!==xe&&(r.activeTexture(xe),ee=xe),r.bindTexture(V,oe||O[V]),Re.type=V,Re.texture=oe)}function S(){const V=le[ee];V!==void 0&&V.type!==void 0&&(r.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function B(){try{r.compressedTexImage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{r.compressedTexImage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function de(){try{r.texSubImage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ye(){try{r.texSubImage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function k(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ie(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{r.texStorage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pe(){try{r.texStorage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ae(){try{r.texImage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{r.texImage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Fe(V){ae.equals(V)===!1&&(r.scissor(V.x,V.y,V.z,V.w),ae.copy(V))}function Ie(V){J.equals(V)===!1&&(r.viewport(V.x,V.y,V.z,V.w),J.copy(V))}function qe(V,oe){let xe=d.get(oe);xe===void 0&&(xe=new WeakMap,d.set(oe,xe));let Re=xe.get(V);Re===void 0&&(Re=r.getUniformBlockIndex(oe,V.name),xe.set(V,Re))}function it(V,oe){const Re=d.get(oe).get(V);u.get(oe)!==Re&&(r.uniformBlockBinding(oe,Re,V.__bindingPointIndex),u.set(oe,Re))}function ut(){r.disable(3042),r.disable(2884),r.disable(2929),r.disable(32823),r.disable(3089),r.disable(2960),r.disable(32926),r.blendEquation(32774),r.blendFunc(1,0),r.blendFuncSeparate(1,0,1,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(513),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(519,0,4294967295),r.stencilOp(7680,7680,7680),r.clearStencil(0),r.cullFace(1029),r.frontFace(2305),r.polygonOffset(0,0),r.activeTexture(33984),r.bindFramebuffer(36160,null),n===!0&&(r.bindFramebuffer(36009,null),r.bindFramebuffer(36008,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},ee=null,le={},p={},v=new WeakMap,m=[],f=null,b=!1,y=null,g=null,x=null,w=null,M=null,L=null,_=null,E=!1,A=null,P=null,F=null,I=null,D=null,ae.set(0,0,r.canvas.width,r.canvas.height),J.set(0,0,r.canvas.width,r.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:be,disable:ge,bindFramebuffer:Me,drawBuffers:me,useProgram:Ue,setBlending:we,setMaterial:ce,setFlipSided:ue,setCullFace:Le,setLineWidth:ve,setPolygonOffset:fe,setScissorTest:Oe,activeTexture:Ce,bindTexture:C,unbindTexture:S,compressedTexImage2D:B,compressedTexImage3D:he,texImage2D:Ae,texImage3D:De,updateUBOMapping:qe,uniformBlockBinding:it,texStorage2D:Z,texStorage3D:Pe,texSubImage2D:de,texSubImage3D:ye,compressedTexSubImage2D:k,compressedTexSubImage3D:ie,scissor:Fe,viewport:Ie,reset:ut}}function Fm(r,e,t,n,i,s,o){const a=i.isWebGL2,l=i.maxTextures,c=i.maxCubemapSize,u=i.maxTextureSize,d=i.maxSamples,h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new WeakMap;let m;const f=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(C,S){return b?new OffscreenCanvas(C,S):dr("canvas")}function g(C,S,B,he){let de=1;if((C.width>he||C.height>he)&&(de=he/Math.max(C.width,C.height)),de<1||S===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){const ye=S?cs:Math.floor,k=ye(de*C.width),ie=ye(de*C.height);m===void 0&&(m=y(k,ie));const Z=B?y(k,ie):m;return Z.width=k,Z.height=ie,Z.getContext("2d").drawImage(C,0,0,k,ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+k+"x"+ie+")."),Z}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function x(C){return Sa(C.width)&&Sa(C.height)}function w(C){return a?!1:C.wrapS!==pn||C.wrapT!==pn||C.minFilter!==Jt&&C.minFilter!==ln}function M(C,S){return C.generateMipmaps&&S&&C.minFilter!==Jt&&C.minFilter!==ln}function L(C){r.generateMipmap(C)}function _(C,S,B,he,de=!1){if(a===!1)return S;if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ye=S;return S===6403&&(B===5126&&(ye=33326),B===5131&&(ye=33325),B===5121&&(ye=33321)),S===33319&&(B===5126&&(ye=33328),B===5131&&(ye=33327),B===5121&&(ye=33323)),S===6408&&(B===5126&&(ye=34836),B===5131&&(ye=34842),B===5121&&(ye=he===xt&&de===!1?35907:32856),B===32819&&(ye=32854),B===32820&&(ye=32855)),(ye===33325||ye===33326||ye===33327||ye===33328||ye===34842||ye===34836)&&e.get("EXT_color_buffer_float"),ye}function E(C,S,B){return M(C,B)===!0||C.isFramebufferTexture&&C.minFilter!==Jt&&C.minFilter!==ln?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function A(C){return C===Jt||C===lo||C===Ls?9728:9729}function P(C){const S=C.target;S.removeEventListener("dispose",P),I(S),S.isVideoTexture&&v.delete(S)}function F(C){const S=C.target;S.removeEventListener("dispose",F),U(S)}function I(C){const S=n.get(C);if(S.__webglInit===void 0)return;const B=C.source,he=f.get(B);if(he){const de=he[S.__cacheKey];de.usedTimes--,de.usedTimes===0&&D(C),Object.keys(he).length===0&&f.delete(B)}n.remove(C)}function D(C){const S=n.get(C);r.deleteTexture(S.__webglTexture);const B=C.source,he=f.get(B);delete he[S.__cacheKey],o.memory.textures--}function U(C){const S=C.texture,B=n.get(C),he=n.get(S);if(he.__webglTexture!==void 0&&(r.deleteTexture(he.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let de=0;de<6;de++)r.deleteFramebuffer(B.__webglFramebuffer[de]),B.__webglDepthbuffer&&r.deleteRenderbuffer(B.__webglDepthbuffer[de]);else{if(r.deleteFramebuffer(B.__webglFramebuffer),B.__webglDepthbuffer&&r.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&r.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let de=0;de<B.__webglColorRenderbuffer.length;de++)B.__webglColorRenderbuffer[de]&&r.deleteRenderbuffer(B.__webglColorRenderbuffer[de]);B.__webglDepthRenderbuffer&&r.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let de=0,ye=S.length;de<ye;de++){const k=n.get(S[de]);k.__webglTexture&&(r.deleteTexture(k.__webglTexture),o.memory.textures--),n.remove(S[de])}n.remove(S),n.remove(C)}let $=0;function W(){$=0}function j(){const C=$;return C>=l&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+l),$+=1,C}function ee(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.encoding),S.join()}function le(C,S){const B=n.get(C);if(C.isVideoTexture&&Oe(C),C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){const he=C.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ge(B,C,S);return}}t.bindTexture(3553,B.__webglTexture,33984+S)}function q(C,S){const B=n.get(C);if(C.version>0&&B.__version!==C.version){ge(B,C,S);return}t.bindTexture(35866,B.__webglTexture,33984+S)}function Y(C,S){const B=n.get(C);if(C.version>0&&B.__version!==C.version){ge(B,C,S);return}t.bindTexture(32879,B.__webglTexture,33984+S)}function ae(C,S){const B=n.get(C);if(C.version>0&&B.__version!==C.version){Me(B,C,S);return}t.bindTexture(34067,B.__webglTexture,33984+S)}const J={[ya]:10497,[pn]:33071,[_a]:33648},se={[Jt]:9728,[lo]:9984,[Ls]:9986,[ln]:9729,[fu]:9985,[lr]:9987};function O(C,S,B){if(B?(r.texParameteri(C,10242,J[S.wrapS]),r.texParameteri(C,10243,J[S.wrapT]),(C===32879||C===35866)&&r.texParameteri(C,32882,J[S.wrapR]),r.texParameteri(C,10240,se[S.magFilter]),r.texParameteri(C,10241,se[S.minFilter])):(r.texParameteri(C,10242,33071),r.texParameteri(C,10243,33071),(C===32879||C===35866)&&r.texParameteri(C,32882,33071),(S.wrapS!==pn||S.wrapT!==pn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(C,10240,A(S.magFilter)),r.texParameteri(C,10241,A(S.minFilter)),S.minFilter!==Jt&&S.minFilter!==ln&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const he=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===Jt||S.minFilter!==Ls&&S.minFilter!==lr||S.type===ei&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===cr&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(r.texParameterf(C,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function be(C,S){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",P));const he=S.source;let de=f.get(he);de===void 0&&(de={},f.set(he,de));const ye=ee(S);if(ye!==C.__cacheKey){de[ye]===void 0&&(de[ye]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,B=!0),de[ye].usedTimes++;const k=de[C.__cacheKey];k!==void 0&&(de[C.__cacheKey].usedTimes--,k.usedTimes===0&&D(S)),C.__cacheKey=ye,C.__webglTexture=de[ye].texture}return B}function ge(C,S,B){let he=3553;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(he=35866),S.isData3DTexture&&(he=32879);const de=be(C,S),ye=S.source;t.bindTexture(he,C.__webglTexture,33984+B);const k=n.get(ye);if(ye.version!==k.__version||de===!0){t.activeTexture(33984+B),r.pixelStorei(37440,S.flipY),r.pixelStorei(37441,S.premultiplyAlpha),r.pixelStorei(3317,S.unpackAlignment),r.pixelStorei(37443,0);const ie=w(S)&&x(S.image)===!1;let Z=g(S.image,ie,!1,u);Z=Ce(S,Z);const Pe=x(Z)||a,Ae=s.convert(S.format,S.encoding);let De=s.convert(S.type),Fe=_(S.internalFormat,Ae,De,S.encoding,S.isVideoTexture);O(he,S,Pe);let Ie;const qe=S.mipmaps,it=a&&S.isVideoTexture!==!0,ut=k.__version===void 0||de===!0,V=E(S,Z,Pe);if(S.isDepthTexture)Fe=6402,a?S.type===ei?Fe=36012:S.type===Qn?Fe=33190:S.type===Fi?Fe=35056:Fe=33189:S.type===ei&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===ti&&Fe===6402&&S.type!==nc&&S.type!==Qn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Qn,De=s.convert(S.type)),S.format===Bi&&Fe===6402&&(Fe=34041,S.type!==Fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=Fi,De=s.convert(S.type))),ut&&(it?t.texStorage2D(3553,1,Fe,Z.width,Z.height):t.texImage2D(3553,0,Fe,Z.width,Z.height,0,Ae,De,null));else if(S.isDataTexture)if(qe.length>0&&Pe){it&&ut&&t.texStorage2D(3553,V,Fe,qe[0].width,qe[0].height);for(let oe=0,xe=qe.length;oe<xe;oe++)Ie=qe[oe],it?t.texSubImage2D(3553,oe,0,0,Ie.width,Ie.height,Ae,De,Ie.data):t.texImage2D(3553,oe,Fe,Ie.width,Ie.height,0,Ae,De,Ie.data);S.generateMipmaps=!1}else it?(ut&&t.texStorage2D(3553,V,Fe,Z.width,Z.height),t.texSubImage2D(3553,0,0,0,Z.width,Z.height,Ae,De,Z.data)):t.texImage2D(3553,0,Fe,Z.width,Z.height,0,Ae,De,Z.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){it&&ut&&t.texStorage3D(35866,V,Fe,qe[0].width,qe[0].height,Z.depth);for(let oe=0,xe=qe.length;oe<xe;oe++)Ie=qe[oe],S.format!==mn?Ae!==null?it?t.compressedTexSubImage3D(35866,oe,0,0,0,Ie.width,Ie.height,Z.depth,Ae,Ie.data,0,0):t.compressedTexImage3D(35866,oe,Fe,Ie.width,Ie.height,Z.depth,0,Ie.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?t.texSubImage3D(35866,oe,0,0,0,Ie.width,Ie.height,Z.depth,Ae,De,Ie.data):t.texImage3D(35866,oe,Fe,Ie.width,Ie.height,Z.depth,0,Ae,De,Ie.data)}else{it&&ut&&t.texStorage2D(3553,V,Fe,qe[0].width,qe[0].height);for(let oe=0,xe=qe.length;oe<xe;oe++)Ie=qe[oe],S.format!==mn?Ae!==null?it?t.compressedTexSubImage2D(3553,oe,0,0,Ie.width,Ie.height,Ae,Ie.data):t.compressedTexImage2D(3553,oe,Fe,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?t.texSubImage2D(3553,oe,0,0,Ie.width,Ie.height,Ae,De,Ie.data):t.texImage2D(3553,oe,Fe,Ie.width,Ie.height,0,Ae,De,Ie.data)}else if(S.isDataArrayTexture)it?(ut&&t.texStorage3D(35866,V,Fe,Z.width,Z.height,Z.depth),t.texSubImage3D(35866,0,0,0,0,Z.width,Z.height,Z.depth,Ae,De,Z.data)):t.texImage3D(35866,0,Fe,Z.width,Z.height,Z.depth,0,Ae,De,Z.data);else if(S.isData3DTexture)it?(ut&&t.texStorage3D(32879,V,Fe,Z.width,Z.height,Z.depth),t.texSubImage3D(32879,0,0,0,0,Z.width,Z.height,Z.depth,Ae,De,Z.data)):t.texImage3D(32879,0,Fe,Z.width,Z.height,Z.depth,0,Ae,De,Z.data);else if(S.isFramebufferTexture){if(ut)if(it)t.texStorage2D(3553,V,Fe,Z.width,Z.height);else{let oe=Z.width,xe=Z.height;for(let Re=0;Re<V;Re++)t.texImage2D(3553,Re,Fe,oe,xe,0,Ae,De,null),oe>>=1,xe>>=1}}else if(qe.length>0&&Pe){it&&ut&&t.texStorage2D(3553,V,Fe,qe[0].width,qe[0].height);for(let oe=0,xe=qe.length;oe<xe;oe++)Ie=qe[oe],it?t.texSubImage2D(3553,oe,0,0,Ae,De,Ie):t.texImage2D(3553,oe,Fe,Ae,De,Ie);S.generateMipmaps=!1}else it?(ut&&t.texStorage2D(3553,V,Fe,Z.width,Z.height),t.texSubImage2D(3553,0,0,0,Ae,De,Z)):t.texImage2D(3553,0,Fe,Ae,De,Z);M(S,Pe)&&L(he),k.__version=ye.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Me(C,S,B){if(S.image.length!==6)return;const he=be(C,S),de=S.source;t.bindTexture(34067,C.__webglTexture,33984+B);const ye=n.get(de);if(de.version!==ye.__version||he===!0){t.activeTexture(33984+B),r.pixelStorei(37440,S.flipY),r.pixelStorei(37441,S.premultiplyAlpha),r.pixelStorei(3317,S.unpackAlignment),r.pixelStorei(37443,0);const k=S.isCompressedTexture||S.image[0].isCompressedTexture,ie=S.image[0]&&S.image[0].isDataTexture,Z=[];for(let oe=0;oe<6;oe++)!k&&!ie?Z[oe]=g(S.image[oe],!1,!0,c):Z[oe]=ie?S.image[oe].image:S.image[oe],Z[oe]=Ce(S,Z[oe]);const Pe=Z[0],Ae=x(Pe)||a,De=s.convert(S.format,S.encoding),Fe=s.convert(S.type),Ie=_(S.internalFormat,De,Fe,S.encoding),qe=a&&S.isVideoTexture!==!0,it=ye.__version===void 0||he===!0;let ut=E(S,Pe,Ae);O(34067,S,Ae);let V;if(k){qe&&it&&t.texStorage2D(34067,ut,Ie,Pe.width,Pe.height);for(let oe=0;oe<6;oe++){V=Z[oe].mipmaps;for(let xe=0;xe<V.length;xe++){const Re=V[xe];S.format!==mn?De!==null?qe?t.compressedTexSubImage2D(34069+oe,xe,0,0,Re.width,Re.height,De,Re.data):t.compressedTexImage2D(34069+oe,xe,Ie,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?t.texSubImage2D(34069+oe,xe,0,0,Re.width,Re.height,De,Fe,Re.data):t.texImage2D(34069+oe,xe,Ie,Re.width,Re.height,0,De,Fe,Re.data)}}}else{V=S.mipmaps,qe&&it&&(V.length>0&&ut++,t.texStorage2D(34067,ut,Ie,Z[0].width,Z[0].height));for(let oe=0;oe<6;oe++)if(ie){qe?t.texSubImage2D(34069+oe,0,0,0,Z[oe].width,Z[oe].height,De,Fe,Z[oe].data):t.texImage2D(34069+oe,0,Ie,Z[oe].width,Z[oe].height,0,De,Fe,Z[oe].data);for(let xe=0;xe<V.length;xe++){const Be=V[xe].image[oe].image;qe?t.texSubImage2D(34069+oe,xe+1,0,0,Be.width,Be.height,De,Fe,Be.data):t.texImage2D(34069+oe,xe+1,Ie,Be.width,Be.height,0,De,Fe,Be.data)}}else{qe?t.texSubImage2D(34069+oe,0,0,0,De,Fe,Z[oe]):t.texImage2D(34069+oe,0,Ie,De,Fe,Z[oe]);for(let xe=0;xe<V.length;xe++){const Re=V[xe];qe?t.texSubImage2D(34069+oe,xe+1,0,0,De,Fe,Re.image[oe]):t.texImage2D(34069+oe,xe+1,Ie,De,Fe,Re.image[oe])}}}M(S,Ae)&&L(34067),ye.__version=de.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function me(C,S,B,he,de){const ye=s.convert(B.format,B.encoding),k=s.convert(B.type),ie=_(B.internalFormat,ye,k,B.encoding);n.get(S).__hasExternalTextures||(de===32879||de===35866?t.texImage3D(de,0,ie,S.width,S.height,S.depth,0,ye,k,null):t.texImage2D(de,0,ie,S.width,S.height,0,ye,k,null)),t.bindFramebuffer(36160,C),fe(S)?h.framebufferTexture2DMultisampleEXT(36160,he,de,n.get(B).__webglTexture,0,ve(S)):(de===3553||de>=34069&&de<=34074)&&r.framebufferTexture2D(36160,he,de,n.get(B).__webglTexture,0),t.bindFramebuffer(36160,null)}function Ue(C,S,B){if(r.bindRenderbuffer(36161,C),S.depthBuffer&&!S.stencilBuffer){let he=33189;if(B||fe(S)){const de=S.depthTexture;de&&de.isDepthTexture&&(de.type===ei?he=36012:de.type===Qn&&(he=33190));const ye=ve(S);fe(S)?h.renderbufferStorageMultisampleEXT(36161,ye,he,S.width,S.height):r.renderbufferStorageMultisample(36161,ye,he,S.width,S.height)}else r.renderbufferStorage(36161,he,S.width,S.height);r.framebufferRenderbuffer(36160,36096,36161,C)}else if(S.depthBuffer&&S.stencilBuffer){const he=ve(S);B&&fe(S)===!1?r.renderbufferStorageMultisample(36161,he,35056,S.width,S.height):fe(S)?h.renderbufferStorageMultisampleEXT(36161,he,35056,S.width,S.height):r.renderbufferStorage(36161,34041,S.width,S.height),r.framebufferRenderbuffer(36160,33306,36161,C)}else{const he=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let de=0;de<he.length;de++){const ye=he[de],k=s.convert(ye.format,ye.encoding),ie=s.convert(ye.type),Z=_(ye.internalFormat,k,ie,ye.encoding),Pe=ve(S);B&&fe(S)===!1?r.renderbufferStorageMultisample(36161,Pe,Z,S.width,S.height):fe(S)?h.renderbufferStorageMultisampleEXT(36161,Pe,Z,S.width,S.height):r.renderbufferStorage(36161,Z,S.width,S.height)}}r.bindRenderbuffer(36161,null)}function Q(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),le(S.depthTexture,0);const he=n.get(S.depthTexture).__webglTexture,de=ve(S);if(S.depthTexture.format===ti)fe(S)?h.framebufferTexture2DMultisampleEXT(36160,36096,3553,he,0,de):r.framebufferTexture2D(36160,36096,3553,he,0);else if(S.depthTexture.format===Bi)fe(S)?h.framebufferTexture2DMultisampleEXT(36160,33306,3553,he,0,de):r.framebufferTexture2D(36160,33306,3553,he,0);else throw new Error("Unknown depthTexture format")}function re(C){const S=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Q(S.__webglFramebuffer,C)}else if(B){S.__webglDepthbuffer=[];for(let he=0;he<6;he++)t.bindFramebuffer(36160,S.__webglFramebuffer[he]),S.__webglDepthbuffer[he]=r.createRenderbuffer(),Ue(S.__webglDepthbuffer[he],C,!1)}else t.bindFramebuffer(36160,S.__webglFramebuffer),S.__webglDepthbuffer=r.createRenderbuffer(),Ue(S.__webglDepthbuffer,C,!1);t.bindFramebuffer(36160,null)}function we(C,S,B){const he=n.get(C);S!==void 0&&me(he.__webglFramebuffer,C,C.texture,36064,3553),B!==void 0&&re(C)}function ce(C){const S=C.texture,B=n.get(C),he=n.get(S);C.addEventListener("dispose",F),C.isWebGLMultipleRenderTargets!==!0&&(he.__webglTexture===void 0&&(he.__webglTexture=r.createTexture()),he.__version=S.version,o.memory.textures++);const de=C.isWebGLCubeRenderTarget===!0,ye=C.isWebGLMultipleRenderTargets===!0,k=x(C)||a;if(de){B.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)B.__webglFramebuffer[ie]=r.createFramebuffer()}else{if(B.__webglFramebuffer=r.createFramebuffer(),ye)if(i.drawBuffers){const ie=C.texture;for(let Z=0,Pe=ie.length;Z<Pe;Z++){const Ae=n.get(ie[Z]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=r.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&fe(C)===!1){const ie=ye?S:[S];B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(36160,B.__webglMultisampledFramebuffer);for(let Z=0;Z<ie.length;Z++){const Pe=ie[Z];B.__webglColorRenderbuffer[Z]=r.createRenderbuffer(),r.bindRenderbuffer(36161,B.__webglColorRenderbuffer[Z]);const Ae=s.convert(Pe.format,Pe.encoding),De=s.convert(Pe.type),Fe=_(Pe.internalFormat,Ae,De,Pe.encoding,C.isXRRenderTarget===!0),Ie=ve(C);r.renderbufferStorageMultisample(36161,Ie,Fe,C.width,C.height),r.framebufferRenderbuffer(36160,36064+Z,36161,B.__webglColorRenderbuffer[Z])}r.bindRenderbuffer(36161,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),Ue(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(36160,null)}}if(de){t.bindTexture(34067,he.__webglTexture),O(34067,S,k);for(let ie=0;ie<6;ie++)me(B.__webglFramebuffer[ie],C,S,36064,34069+ie);M(S,k)&&L(34067),t.unbindTexture()}else if(ye){const ie=C.texture;for(let Z=0,Pe=ie.length;Z<Pe;Z++){const Ae=ie[Z],De=n.get(Ae);t.bindTexture(3553,De.__webglTexture),O(3553,Ae,k),me(B.__webglFramebuffer,C,Ae,36064+Z,3553),M(Ae,k)&&L(3553)}t.unbindTexture()}else{let ie=3553;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?ie=C.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ie,he.__webglTexture),O(ie,S,k),me(B.__webglFramebuffer,C,S,36064,ie),M(S,k)&&L(ie),t.unbindTexture()}C.depthBuffer&&re(C)}function ue(C){const S=x(C)||a,B=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let he=0,de=B.length;he<de;he++){const ye=B[he];if(M(ye,S)){const k=C.isWebGLCubeRenderTarget?34067:3553,ie=n.get(ye).__webglTexture;t.bindTexture(k,ie),L(k),t.unbindTexture()}}}function Le(C){if(a&&C.samples>0&&fe(C)===!1){const S=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],B=C.width,he=C.height;let de=16384;const ye=[],k=C.stencilBuffer?33306:36096,ie=n.get(C),Z=C.isWebGLMultipleRenderTargets===!0;if(Z)for(let Pe=0;Pe<S.length;Pe++)t.bindFramebuffer(36160,ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(36160,36064+Pe,36161,null),t.bindFramebuffer(36160,ie.__webglFramebuffer),r.framebufferTexture2D(36009,36064+Pe,3553,null,0);t.bindFramebuffer(36008,ie.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,ie.__webglFramebuffer);for(let Pe=0;Pe<S.length;Pe++){ye.push(36064+Pe),C.depthBuffer&&ye.push(k);const Ae=ie.__ignoreDepthValues!==void 0?ie.__ignoreDepthValues:!1;if(Ae===!1&&(C.depthBuffer&&(de|=256),C.stencilBuffer&&(de|=1024)),Z&&r.framebufferRenderbuffer(36008,36064,36161,ie.__webglColorRenderbuffer[Pe]),Ae===!0&&(r.invalidateFramebuffer(36008,[k]),r.invalidateFramebuffer(36009,[k])),Z){const De=n.get(S[Pe]).__webglTexture;r.framebufferTexture2D(36009,36064,3553,De,0)}r.blitFramebuffer(0,0,B,he,0,0,B,he,de,9728),p&&r.invalidateFramebuffer(36008,ye)}if(t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,null),Z)for(let Pe=0;Pe<S.length;Pe++){t.bindFramebuffer(36160,ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(36160,36064+Pe,36161,ie.__webglColorRenderbuffer[Pe]);const Ae=n.get(S[Pe]).__webglTexture;t.bindFramebuffer(36160,ie.__webglFramebuffer),r.framebufferTexture2D(36009,36064+Pe,3553,Ae,0)}t.bindFramebuffer(36009,ie.__webglMultisampledFramebuffer)}}function ve(C){return Math.min(d,C.samples)}function fe(C){const S=n.get(C);return a&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Oe(C){const S=o.render.frame;v.get(C)!==S&&(v.set(C,S),C.update())}function Ce(C,S){const B=C.encoding,he=C.format,de=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===wa||B!==ai&&(B===xt?a===!1?e.has("EXT_sRGB")===!0&&he===mn?(C.format=wa,C.minFilter=ln,C.generateMipmaps=!1):S=sc.sRGBToLinear(S):(he!==mn||de!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",B)),S}this.allocateTextureUnit=j,this.resetTextureUnits=W,this.setTexture2D=le,this.setTexture2DArray=q,this.setTexture3D=Y,this.setTextureCube=ae,this.rebindTextures=we,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=me,this.useMultisampledRTT=fe}function Om(r,e,t){const n=t.isWebGL2;function i(s,o=null){let a;if(s===si)return 5121;if(s===xu)return 32819;if(s===vu)return 32820;if(s===pu)return 5120;if(s===mu)return 5122;if(s===nc)return 5123;if(s===gu)return 5124;if(s===Qn)return 5125;if(s===ei)return 5126;if(s===cr)return n?5131:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===yu)return 6406;if(s===mn)return 6408;if(s===bu)return 6409;if(s===wu)return 6410;if(s===ti)return 6402;if(s===Bi)return 34041;if(s===_u)return console.warn("THREE.WebGLRenderer: THREE.RGBFormat has been removed. Use THREE.RGBAFormat instead. https://github.com/mrdoob/three.js/pull/23228"),6408;if(s===wa)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===Su)return 6403;if(s===Mu)return 36244;if(s===Eu)return 33319;if(s===Tu)return 33320;if(s===Au)return 36249;if(s===Ps||s===Rs||s===Ds||s===Is)if(o===xt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===Ps)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Rs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ds)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Is)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===Ps)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Rs)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ds)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Is)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===co||s===uo||s===ho||s===fo)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===co)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===uo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===ho)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===fo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Cu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===po||s===mo)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===po)return o===xt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===mo)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===go||s===xo||s===vo||s===yo||s===_o||s===bo||s===wo||s===So||s===Mo||s===Eo||s===To||s===Ao||s===Co||s===Lo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===go)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===xo)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===vo)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===yo)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===_o)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===bo)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===wo)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===So)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Mo)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Eo)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===To)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ao)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Co)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Lo)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Po)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Po)return o===xt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;return s===Fi?n?34042:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[s]!==void 0?r[s]:null}return{convert:i}}class Nm extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class tn extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Um={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const m of e.hand.values()){const f=t.getJointPose(m,n),b=this._getHandJoint(c,m);f!==null&&(b.matrix.fromArray(f.transform.matrix),b.matrix.decompose(b.position,b.rotation,b.scale),b.jointRadius=f.radius),b.visible=f!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,v=.005;c.inputState.pinching&&h>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Bm extends Kt{constructor(e,t,n,i,s,o,a,l,c,u){if(u=u!==void 0?u:ti,u!==ti&&u!==Bi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ti&&(n=Qn),n===void 0&&u===Bi&&(n=Fi),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Jt,this.minFilter=l!==void 0?l:Jt,this.flipY=!1,this.generateMipmaps=!1}}class Gm extends ui{constructor(e,t){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=null,c=null,u=null,d=null,h=null,p=null;const v=t.getContextAttributes();let m=null,f=null;const b=[],y=[],g=new Set,x=new Map,w=new Wt;w.layers.enable(1),w.viewport=new ht;const M=new Wt;M.layers.enable(2),M.viewport=new ht;const L=[w,M],_=new Nm;_.layers.enable(1),_.layers.enable(2);let E=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Y=b[q];return Y===void 0&&(Y=new ra,b[q]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(q){let Y=b[q];return Y===void 0&&(Y=new ra,b[q]=Y),Y.getGripSpace()},this.getHand=function(q){let Y=b[q];return Y===void 0&&(Y=new ra,b[q]=Y),Y.getHandSpace()};function P(q){const Y=y.indexOf(q.inputSource);if(Y===-1)return;const ae=b[Y];ae!==void 0&&ae.dispatchEvent({type:q.type,data:q.inputSource})}function F(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",I);for(let q=0;q<b.length;q++){const Y=y[q];Y!==null&&(y[q]=null,b[q].disconnect(Y))}E=null,A=null,e.setRenderTarget(m),h=null,d=null,u=null,i=null,f=null,le.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",F),i.addEventListener("inputsourceschange",I),v.xrCompatible!==!0&&await t.makeXRCompatible(),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const Y={antialias:i.renderState.layers===void 0?v.antialias:!0,alpha:v.alpha,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,Y),i.updateRenderState({baseLayer:h}),f=new oi(h.framebufferWidth,h.framebufferHeight,{format:mn,type:si,encoding:e.outputEncoding,stencilBuffer:v.stencil})}else{let Y=null,ae=null,J=null;v.depth&&(J=v.stencil?35056:33190,Y=v.stencil?Bi:ti,ae=v.stencil?Fi:Qn);const se={colorFormat:32856,depthFormat:J,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(se),i.updateRenderState({layers:[d]}),f=new oi(d.textureWidth,d.textureHeight,{format:mn,type:si,depthTexture:new Bm(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:v.stencil,encoding:e.outputEncoding,samples:v.antialias?4:0});const O=e.properties.get(f);O.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(1),l=null,o=await i.requestReferenceSpace(a),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function I(q){for(let Y=0;Y<q.removed.length;Y++){const ae=q.removed[Y],J=y.indexOf(ae);J>=0&&(y[J]=null,b[J].disconnect(ae))}for(let Y=0;Y<q.added.length;Y++){const ae=q.added[Y];let J=y.indexOf(ae);if(J===-1){for(let O=0;O<b.length;O++)if(O>=y.length){y.push(ae),J=O;break}else if(y[O]===null){y[O]=ae,J=O;break}if(J===-1)break}const se=b[J];se&&se.connect(ae)}}const D=new z,U=new z;function $(q,Y,ae){D.setFromMatrixPosition(Y.matrixWorld),U.setFromMatrixPosition(ae.matrixWorld);const J=D.distanceTo(U),se=Y.projectionMatrix.elements,O=ae.projectionMatrix.elements,be=se[14]/(se[10]-1),ge=se[14]/(se[10]+1),Me=(se[9]+1)/se[5],me=(se[9]-1)/se[5],Ue=(se[8]-1)/se[0],Q=(O[8]+1)/O[0],re=be*Ue,we=be*Q,ce=J/(-Ue+Q),ue=ce*-Ue;Y.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ue),q.translateZ(ce),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();const Le=be+ce,ve=ge+ce,fe=re-ue,Oe=we+(J-ue),Ce=Me*ge/ve*Le,C=me*ge/ve*Le;q.projectionMatrix.makePerspective(fe,Oe,Ce,C,Le,ve)}function W(q,Y){Y===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Y.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;_.near=M.near=w.near=q.near,_.far=M.far=w.far=q.far,(E!==_.near||A!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),E=_.near,A=_.far);const Y=q.parent,ae=_.cameras;W(_,Y);for(let se=0;se<ae.length;se++)W(ae[se],Y);_.matrixWorld.decompose(_.position,_.quaternion,_.scale),q.matrix.copy(_.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale);const J=q.children;for(let se=0,O=J.length;se<O;se++)J[se].updateMatrixWorld(!0);ae.length===2?$(_,w,M):_.projectionMatrix.copy(w.projectionMatrix)},this.getCamera=function(){return _},this.getFoveation=function(){if(d!==null)return d.fixedFoveation;if(h!==null)return h.fixedFoveation},this.setFoveation=function(q){d!==null&&(d.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.getPlanes=function(){return g};let j=null;function ee(q,Y){if(c=Y.getViewerPose(l||o),p=Y,c!==null){const ae=c.views;h!==null&&(e.setRenderTargetFramebuffer(f,h.framebuffer),e.setRenderTarget(f));let J=!1;ae.length!==_.cameras.length&&(_.cameras.length=0,J=!0);for(let se=0;se<ae.length;se++){const O=ae[se];let be=null;if(h!==null)be=h.getViewport(O);else{const Me=u.getViewSubImage(d,O);be=Me.viewport,se===0&&(e.setRenderTargetTextures(f,Me.colorTexture,d.ignoreDepthValues?void 0:Me.depthStencilTexture),e.setRenderTarget(f))}let ge=L[se];ge===void 0&&(ge=new Wt,ge.layers.enable(se),ge.viewport=new ht,L[se]=ge),ge.matrix.fromArray(O.transform.matrix),ge.projectionMatrix.fromArray(O.projectionMatrix),ge.viewport.set(be.x,be.y,be.width,be.height),se===0&&_.matrix.copy(ge.matrix),J===!0&&_.cameras.push(ge)}}for(let ae=0;ae<b.length;ae++){const J=y[ae],se=b[ae];J!==null&&se!==void 0&&se.update(J,Y,l||o)}if(j&&j(q,Y),Y.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:Y.detectedPlanes});let ae=null;for(const J of g)Y.detectedPlanes.has(J)||(ae===null&&(ae=[]),ae.push(J));if(ae!==null)for(const J of ae)g.delete(J),x.delete(J),n.dispatchEvent({type:"planeremoved",data:J});for(const J of Y.detectedPlanes)if(!g.has(J))g.add(J),x.set(J,Y.lastChangedTime),n.dispatchEvent({type:"planeadded",data:J});else{const se=x.get(J);J.lastChangedTime>se&&(x.set(J,J.lastChangedTime),n.dispatchEvent({type:"planechanged",data:J}))}}p=null}const le=new fc;le.setAnimationLoop(ee),this.setAnimationLoop=function(q){j=q},this.dispose=function(){}}}function Vm(r,e){function t(m,f){f.color.getRGB(m.fogColor.value,uc(r)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,b,y,g){f.isMeshBasicMaterial||f.isMeshLambertMaterial?i(m,f):f.isMeshToonMaterial?(i(m,f),u(m,f)):f.isMeshPhongMaterial?(i(m,f),c(m,f)):f.isMeshStandardMaterial?(i(m,f),d(m,f),f.isMeshPhysicalMaterial&&h(m,f,g)):f.isMeshMatcapMaterial?(i(m,f),p(m,f)):f.isMeshDepthMaterial?i(m,f):f.isMeshDistanceMaterial?(i(m,f),v(m,f)):f.isMeshNormalMaterial?i(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?a(m,f,b,y):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function i(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map),f.alphaMap&&(m.alphaMap.value=f.alphaMap),f.bumpMap&&(m.bumpMap.value=f.bumpMap,m.bumpScale.value=f.bumpScale,f.side===Ut&&(m.bumpScale.value*=-1)),f.displacementMap&&(m.displacementMap.value=f.displacementMap,m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap),f.normalMap&&(m.normalMap.value=f.normalMap,m.normalScale.value.copy(f.normalScale),f.side===Ut&&m.normalScale.value.negate()),f.specularMap&&(m.specularMap.value=f.specularMap),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const b=e.get(f).envMap;if(b&&(m.envMap.value=b,m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;const x=r.physicallyCorrectLights!==!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*x}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity);let y;f.map?y=f.map:f.specularMap?y=f.specularMap:f.displacementMap?y=f.displacementMap:f.normalMap?y=f.normalMap:f.bumpMap?y=f.bumpMap:f.roughnessMap?y=f.roughnessMap:f.metalnessMap?y=f.metalnessMap:f.alphaMap?y=f.alphaMap:f.emissiveMap?y=f.emissiveMap:f.clearcoatMap?y=f.clearcoatMap:f.clearcoatNormalMap?y=f.clearcoatNormalMap:f.clearcoatRoughnessMap?y=f.clearcoatRoughnessMap:f.iridescenceMap?y=f.iridescenceMap:f.iridescenceThicknessMap?y=f.iridescenceThicknessMap:f.specularIntensityMap?y=f.specularIntensityMap:f.specularColorMap?y=f.specularColorMap:f.transmissionMap?y=f.transmissionMap:f.thicknessMap?y=f.thicknessMap:f.sheenColorMap?y=f.sheenColorMap:f.sheenRoughnessMap&&(y=f.sheenRoughnessMap),y!==void 0&&(y.isWebGLRenderTarget&&(y=y.texture),y.matrixAutoUpdate===!0&&y.updateMatrix(),m.uvTransform.value.copy(y.matrix));let g;f.aoMap?g=f.aoMap:f.lightMap&&(g=f.lightMap),g!==void 0&&(g.isWebGLRenderTarget&&(g=g.texture),g.matrixAutoUpdate===!0&&g.updateMatrix(),m.uv2Transform.value.copy(g.matrix))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function a(m,f,b,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=y*.5,f.map&&(m.map.value=f.map),f.alphaMap&&(m.alphaMap.value=f.alphaMap),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let g;f.map?g=f.map:f.alphaMap&&(g=f.alphaMap),g!==void 0&&(g.matrixAutoUpdate===!0&&g.updateMatrix(),m.uvTransform.value.copy(g.matrix))}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map),f.alphaMap&&(m.alphaMap.value=f.alphaMap),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b;f.map?b=f.map:f.alphaMap&&(b=f.alphaMap),b!==void 0&&(b.matrixAutoUpdate===!0&&b.updateMatrix(),m.uvTransform.value.copy(b.matrix))}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.roughness.value=f.roughness,m.metalness.value=f.metalness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap),f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap),e.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function h(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap)),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap),f.clearcoatNormalMap&&(m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),m.clearcoatNormalMap.value=f.clearcoatNormalMap,f.side===Ut&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap)),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap)}function p(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){m.referencePosition.value.copy(f.referencePosition),m.nearDistance.value=f.nearDistance,m.farDistance.value=f.farDistance}return{refreshFogUniforms:t,refreshMaterialUniforms:n}}function Hm(r,e,t,n){let i={},s={},o=[];const a=t.isWebGL2?r.getParameter(35375):0;function l(y,g){const x=g.program;n.uniformBlockBinding(y,x)}function c(y,g){let x=i[y.id];x===void 0&&(v(y),x=u(y),i[y.id]=x,y.addEventListener("dispose",f));const w=g.program;n.updateUBOMapping(y,w);const M=e.render.frame;s[y.id]!==M&&(h(y),s[y.id]=M)}function u(y){const g=d();y.__bindingPointIndex=g;const x=r.createBuffer(),w=y.__size,M=y.usage;return r.bindBuffer(35345,x),r.bufferData(35345,w,M),r.bindBuffer(35345,null),r.bindBufferBase(35345,g,x),x}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const g=i[y.id],x=y.uniforms,w=y.__cache;r.bindBuffer(35345,g);for(let M=0,L=x.length;M<L;M++){const _=x[M];if(p(_,M,w)===!0){const E=_.__offset,A=Array.isArray(_.value)?_.value:[_.value];let P=0;for(let F=0;F<A.length;F++){const I=A[F],D=m(I);typeof I=="number"?(_.__data[0]=I,r.bufferSubData(35345,E+P,_.__data)):I.isMatrix3?(_.__data[0]=I.elements[0],_.__data[1]=I.elements[1],_.__data[2]=I.elements[2],_.__data[3]=I.elements[0],_.__data[4]=I.elements[3],_.__data[5]=I.elements[4],_.__data[6]=I.elements[5],_.__data[7]=I.elements[0],_.__data[8]=I.elements[6],_.__data[9]=I.elements[7],_.__data[10]=I.elements[8],_.__data[11]=I.elements[0]):(I.toArray(_.__data,P),P+=D.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(35345,E,_.__data)}}r.bindBuffer(35345,null)}function p(y,g,x){const w=y.value;if(x[g]===void 0){if(typeof w=="number")x[g]=w;else{const M=Array.isArray(w)?w:[w],L=[];for(let _=0;_<M.length;_++)L.push(M[_].clone());x[g]=L}return!0}else if(typeof w=="number"){if(x[g]!==w)return x[g]=w,!0}else{const M=Array.isArray(x[g])?x[g]:[x[g]],L=Array.isArray(w)?w:[w];for(let _=0;_<M.length;_++){const E=M[_];if(E.equals(L[_])===!1)return E.copy(L[_]),!0}}return!1}function v(y){const g=y.uniforms;let x=0;const w=16;let M=0;for(let L=0,_=g.length;L<_;L++){const E=g[L],A={boundary:0,storage:0},P=Array.isArray(E.value)?E.value:[E.value];for(let F=0,I=P.length;F<I;F++){const D=P[F],U=m(D);A.boundary+=U.boundary,A.storage+=U.storage}if(E.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=x,L>0){M=x%w;const F=w-M;M!==0&&F-A.boundary<0&&(x+=w-M,E.__offset=x)}x+=A.storage}return M=x%w,M>0&&(x+=w-M),y.__size=x,y.__cache={},this}function m(y){const g={boundary:0,storage:0};return typeof y=="number"?(g.boundary=4,g.storage=4):y.isVector2?(g.boundary=8,g.storage=8):y.isVector3||y.isColor?(g.boundary=16,g.storage=12):y.isVector4?(g.boundary=16,g.storage=16):y.isMatrix3?(g.boundary=48,g.storage=48):y.isMatrix4?(g.boundary=64,g.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),g}function f(y){const g=y.target;g.removeEventListener("dispose",f);const x=o.indexOf(g.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[g.id]),delete i[g.id],delete s[g.id]}function b(){for(const y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:b}}function Wm(){const r=dr("canvas");return r.style.display="block",r}function xr(r={}){this.isWebGLRenderer=!0;const e=r.canvas!==void 0?r.canvas:Wm(),t=r.context!==void 0?r.context:null,n=r.depth!==void 0?r.depth:!0,i=r.stencil!==void 0?r.stencil:!0,s=r.antialias!==void 0?r.antialias:!1,o=r.premultipliedAlpha!==void 0?r.premultipliedAlpha:!0,a=r.preserveDrawingBuffer!==void 0?r.preserveDrawingBuffer:!1,l=r.powerPreference!==void 0?r.powerPreference:"default",c=r.failIfMajorPerformanceCaveat!==void 0?r.failIfMajorPerformanceCaveat:!1;let u;t!==null?u=t.getContextAttributes().alpha:u=r.alpha!==void 0?r.alpha:!1;let d=null,h=null;const p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=ai,this.physicallyCorrectLights=!1,this.toneMapping=In,this.toneMappingExposure=1;const m=this;let f=!1,b=0,y=0,g=null,x=-1,w=null;const M=new ht,L=new ht;let _=null,E=e.width,A=e.height,P=1,F=null,I=null;const D=new ht(0,0,E,A),U=new ht(0,0,E,A);let $=!1;const W=new Ba;let j=!1,ee=!1,le=null;const q=new bt,Y=new Te,ae=new z,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function se(){return g===null?P:1}let O=t;function be(T,X){for(let ne=0;ne<T.length;ne++){const G=T[ne],te=e.getContext(G,X);if(te!==null)return te}return null}try{const T={alpha:!0,depth:n,stencil:i,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:a,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${za}`),e.addEventListener("webglcontextlost",Fe,!1),e.addEventListener("webglcontextrestored",Ie,!1),e.addEventListener("webglcontextcreationerror",qe,!1),O===null){const X=["webgl2","webgl","experimental-webgl"];if(m.isWebGL1Renderer===!0&&X.shift(),O=be(X,T),O===null)throw be(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}O.getShaderPrecisionFormat===void 0&&(O.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ge,Me,me,Ue,Q,re,we,ce,ue,Le,ve,fe,Oe,Ce,C,S,B,he,de,ye,k,ie,Z,Pe;function Ae(){ge=new tp(O),Me=new Yf(O,ge,r),ge.init(Me),ie=new Om(O,ge,Me),me=new km(O,ge,Me),Ue=new rp,Q=new bm,re=new Fm(O,ge,me,Q,Me,ie,Ue),we=new Zf(m),ce=new ep(m),ue=new hd(O,Me),Z=new jf(O,ge,ue,Me),Le=new np(O,ue,Ue,Z),ve=new lp(O,Le,ue,Ue),de=new op(O,Me,re),S=new Jf(Q),fe=new _m(m,we,ce,ge,Me,Z,S),Oe=new Vm(m,Q),Ce=new Sm,C=new Lm(ge,Me),he=new $f(m,we,ce,me,ve,u,o),B=new zm(m,ve,Me),Pe=new Hm(O,Ue,Me,me),ye=new Xf(O,ge,Ue,Me),k=new ip(O,ge,Ue,Me),Ue.programs=fe.programs,m.capabilities=Me,m.extensions=ge,m.properties=Q,m.renderLists=Ce,m.shadowMap=B,m.state=me,m.info=Ue}Ae();const De=new Gm(m,O);this.xr=De,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=ge.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ge.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(T){T!==void 0&&(P=T,this.setSize(E,A,!1))},this.getSize=function(T){return T.set(E,A)},this.setSize=function(T,X,ne){if(De.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}E=T,A=X,e.width=Math.floor(T*P),e.height=Math.floor(X*P),ne!==!1&&(e.style.width=T+"px",e.style.height=X+"px"),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(E*P,A*P).floor()},this.setDrawingBufferSize=function(T,X,ne){E=T,A=X,P=ne,e.width=Math.floor(T*ne),e.height=Math.floor(X*ne),this.setViewport(0,0,T,X)},this.getCurrentViewport=function(T){return T.copy(M)},this.getViewport=function(T){return T.copy(D)},this.setViewport=function(T,X,ne,G){T.isVector4?D.set(T.x,T.y,T.z,T.w):D.set(T,X,ne,G),me.viewport(M.copy(D).multiplyScalar(P).floor())},this.getScissor=function(T){return T.copy(U)},this.setScissor=function(T,X,ne,G){T.isVector4?U.set(T.x,T.y,T.z,T.w):U.set(T,X,ne,G),me.scissor(L.copy(U).multiplyScalar(P).floor())},this.getScissorTest=function(){return $},this.setScissorTest=function(T){me.setScissorTest($=T)},this.setOpaqueSort=function(T){F=T},this.setTransparentSort=function(T){I=T},this.getClearColor=function(T){return T.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor.apply(he,arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha.apply(he,arguments)},this.clear=function(T=!0,X=!0,ne=!0){let G=0;T&&(G|=16384),X&&(G|=256),ne&&(G|=1024),O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Fe,!1),e.removeEventListener("webglcontextrestored",Ie,!1),e.removeEventListener("webglcontextcreationerror",qe,!1),Ce.dispose(),C.dispose(),Q.dispose(),we.dispose(),ce.dispose(),ve.dispose(),Z.dispose(),Pe.dispose(),fe.dispose(),De.dispose(),De.removeEventListener("sessionstart",Re),De.removeEventListener("sessionend",Be),le&&(le.dispose(),le=null),Je.stop()};function Fe(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),f=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),f=!1;const T=Ue.autoReset,X=B.enabled,ne=B.autoUpdate,G=B.needsUpdate,te=B.type;Ae(),Ue.autoReset=T,B.enabled=X,B.autoUpdate=ne,B.needsUpdate=G,B.type=te}function qe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function it(T){const X=T.target;X.removeEventListener("dispose",it),ut(X)}function ut(T){V(T),Q.remove(T)}function V(T){const X=Q.get(T).programs;X!==void 0&&(X.forEach(function(ne){fe.releaseProgram(ne)}),T.isShaderMaterial&&fe.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,ne,G,te,ze){X===null&&(X=J);const Ge=te.isMesh&&te.matrixWorld.determinant()<0,Ke=zn(T,X,ne,G,te);me.setMaterial(G,Ge);let Ve=ne.index,We=1;G.wireframe===!0&&(Ve=Le.getWireframeAttribute(ne),We=2);const $e=ne.drawRange,je=ne.attributes.position;let et=$e.start*We,ct=($e.start+$e.count)*We;ze!==null&&(et=Math.max(et,ze.start*We),ct=Math.min(ct,(ze.start+ze.count)*We)),Ve!==null?(et=Math.max(et,0),ct=Math.min(ct,Ve.count)):je!=null&&(et=Math.max(et,0),ct=Math.min(ct,je.count));const dt=ct-et;if(dt<0||dt===1/0)return;Z.setup(te,G,Ke,ne,Ve);let gt,nt=ye;if(Ve!==null&&(gt=ue.get(Ve),nt=k,nt.setIndex(gt)),te.isMesh)G.wireframe===!0?(me.setLineWidth(G.wireframeLinewidth*se()),nt.setMode(1)):nt.setMode(4);else if(te.isLine){let Xe=G.linewidth;Xe===void 0&&(Xe=1),me.setLineWidth(Xe*se()),te.isLineSegments?nt.setMode(1):te.isLineLoop?nt.setMode(2):nt.setMode(3)}else te.isPoints?nt.setMode(0):te.isSprite&&nt.setMode(4);if(te.isInstancedMesh)nt.renderInstances(et,dt,te.count);else if(ne.isInstancedBufferGeometry){const Xe=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,pe=Math.min(ne.instanceCount,Xe);nt.renderInstances(et,dt,pe)}else nt.render(et,dt)},this.compile=function(T,X){function ne(G,te,ze){G.transparent===!0&&G.side===vr?(G.side=Ut,G.needsUpdate=!0,At(G,te,ze),G.side=ri,G.needsUpdate=!0,At(G,te,ze),G.side=vr):At(G,te,ze)}h=C.get(T),h.init(),v.push(h),T.traverseVisible(function(G){G.isLight&&G.layers.test(X.layers)&&(h.pushLight(G),G.castShadow&&h.pushShadow(G))}),h.setupLights(m.physicallyCorrectLights),T.traverse(function(G){const te=G.material;if(te)if(Array.isArray(te))for(let ze=0;ze<te.length;ze++){const Ge=te[ze];ne(Ge,T,G)}else ne(te,T,G)}),v.pop(),h=null};let oe=null;function xe(T){oe&&oe(T)}function Re(){Je.stop()}function Be(){Je.start()}const Je=new fc;Je.setAnimationLoop(xe),typeof self<"u"&&Je.setContext(self),this.setAnimationLoop=function(T){oe=T,De.setAnimationLoop(T),T===null?Je.stop():Je.start()},De.addEventListener("sessionstart",Re),De.addEventListener("sessionend",Be),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(f===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(De.cameraAutoUpdate===!0&&De.updateCamera(X),X=De.getCamera()),T.isScene===!0&&T.onBeforeRender(m,T,X,g),h=C.get(T,v.length),h.init(),v.push(h),q.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),W.setFromProjectionMatrix(q),ee=this.localClippingEnabled,j=S.init(this.clippingPlanes,ee,X),d=Ce.get(T,p.length),d.init(),p.push(d),ft(T,X,0,m.sortObjects),d.finish(),m.sortObjects===!0&&d.sort(F,I),j===!0&&S.beginShadows();const ne=h.state.shadowsArray;if(B.render(ne,T,X),j===!0&&S.endShadows(),this.info.autoReset===!0&&this.info.reset(),he.render(d,T),h.setupLights(m.physicallyCorrectLights),X.isArrayCamera){const G=X.cameras;for(let te=0,ze=G.length;te<ze;te++){const Ge=G[te];pt(d,T,Ge,Ge.viewport)}}else pt(d,T,X);g!==null&&(re.updateMultisampleRenderTarget(g),re.updateRenderTargetMipmap(g)),T.isScene===!0&&T.onAfterRender(m,T,X),Z.resetDefaultState(),x=-1,w=null,v.pop(),v.length>0?h=v[v.length-1]:h=null,p.pop(),p.length>0?d=p[p.length-1]:d=null};function ft(T,X,ne,G){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)ne=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)h.pushLight(T),T.castShadow&&h.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||W.intersectsSprite(T)){G&&ae.setFromMatrixPosition(T.matrixWorld).applyMatrix4(q);const Ge=ve.update(T),Ke=T.material;Ke.visible&&d.push(T,Ge,Ke,ne,ae.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(T.isSkinnedMesh&&T.skeleton.frame!==Ue.render.frame&&(T.skeleton.update(),T.skeleton.frame=Ue.render.frame),!T.frustumCulled||W.intersectsObject(T))){G&&ae.setFromMatrixPosition(T.matrixWorld).applyMatrix4(q);const Ge=ve.update(T),Ke=T.material;if(Array.isArray(Ke)){const Ve=Ge.groups;for(let We=0,$e=Ve.length;We<$e;We++){const je=Ve[We],et=Ke[je.materialIndex];et&&et.visible&&d.push(T,Ge,et,ne,ae.z,je)}}else Ke.visible&&d.push(T,Ge,Ke,ne,ae.z,null)}}const ze=T.children;for(let Ge=0,Ke=ze.length;Ge<Ke;Ge++)ft(ze[Ge],X,ne,G)}function pt(T,X,ne,G){const te=T.opaque,ze=T.transmissive,Ge=T.transparent;h.setupLightsView(ne),ze.length>0&&Ft(te,X,ne),G&&me.viewport(M.copy(G)),te.length>0&&st(te,X,ne),ze.length>0&&st(ze,X,ne),Ge.length>0&&st(Ge,X,ne),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ft(T,X,ne){const G=Me.isWebGL2;le===null&&(le=new oi(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")?cr:si,minFilter:lr,samples:G&&s===!0?4:0})),m.getDrawingBufferSize(Y),G?le.setSize(Y.x,Y.y):le.setSize(cs(Y.x),cs(Y.y));const te=m.getRenderTarget();m.setRenderTarget(le),m.clear();const ze=m.toneMapping;m.toneMapping=In,st(T,X,ne),m.toneMapping=ze,re.updateMultisampleRenderTarget(le),re.updateRenderTargetMipmap(le),m.setRenderTarget(te)}function st(T,X,ne){const G=X.isScene===!0?X.overrideMaterial:null;for(let te=0,ze=T.length;te<ze;te++){const Ge=T[te],Ke=Ge.object,Ve=Ge.geometry,We=G===null?Ge.material:G,$e=Ge.group;Ke.layers.test(ne.layers)&&St(Ke,X,ne,Ve,We,$e)}}function St(T,X,ne,G,te,ze){T.onBeforeRender(m,X,ne,G,te,ze),T.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),te.onBeforeRender(m,X,ne,G,T,ze),te.transparent===!0&&te.side===vr?(te.side=Ut,te.needsUpdate=!0,m.renderBufferDirect(ne,X,G,te,T,ze),te.side=ri,te.needsUpdate=!0,m.renderBufferDirect(ne,X,G,te,T,ze),te.side=vr):m.renderBufferDirect(ne,X,G,te,T,ze),T.onAfterRender(m,X,ne,G,te,ze)}function At(T,X,ne){X.isScene!==!0&&(X=J);const G=Q.get(T),te=h.state.lights,ze=h.state.shadowsArray,Ge=te.state.version,Ke=fe.getParameters(T,te.state,ze,X,ne),Ve=fe.getProgramCacheKey(Ke);let We=G.programs;G.environment=T.isMeshStandardMaterial?X.environment:null,G.fog=X.fog,G.envMap=(T.isMeshStandardMaterial?ce:we).get(T.envMap||G.environment),We===void 0&&(T.addEventListener("dispose",it),We=new Map,G.programs=We);let $e=We.get(Ve);if($e!==void 0){if(G.currentProgram===$e&&G.lightsStateVersion===Ge)return $t(T,Ke),$e}else Ke.uniforms=fe.getUniforms(T),T.onBuild(ne,Ke,m),T.onBeforeCompile(Ke,m),$e=fe.acquireProgram(Ke,Ve),We.set(Ve,$e),G.uniforms=Ke.uniforms;const je=G.uniforms;(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(je.clippingPlanes=S.uniform),$t(T,Ke),G.needsLights=at(T),G.lightsStateVersion=Ge,G.needsLights&&(je.ambientLightColor.value=te.state.ambient,je.lightProbe.value=te.state.probe,je.directionalLights.value=te.state.directional,je.directionalLightShadows.value=te.state.directionalShadow,je.spotLights.value=te.state.spot,je.spotLightShadows.value=te.state.spotShadow,je.rectAreaLights.value=te.state.rectArea,je.ltc_1.value=te.state.rectAreaLTC1,je.ltc_2.value=te.state.rectAreaLTC2,je.pointLights.value=te.state.point,je.pointLightShadows.value=te.state.pointShadow,je.hemisphereLights.value=te.state.hemi,je.directionalShadowMap.value=te.state.directionalShadowMap,je.directionalShadowMatrix.value=te.state.directionalShadowMatrix,je.spotShadowMap.value=te.state.spotShadowMap,je.spotLightMatrix.value=te.state.spotLightMatrix,je.spotLightMap.value=te.state.spotLightMap,je.pointShadowMap.value=te.state.pointShadowMap,je.pointShadowMatrix.value=te.state.pointShadowMatrix);const et=$e.getUniforms(),ct=ns.seqWithValue(et.seq,je);return G.currentProgram=$e,G.uniformsList=ct,$e}function $t(T,X){const ne=Q.get(T);ne.outputEncoding=X.outputEncoding,ne.instancing=X.instancing,ne.skinning=X.skinning,ne.morphTargets=X.morphTargets,ne.morphNormals=X.morphNormals,ne.morphColors=X.morphColors,ne.morphTargetsCount=X.morphTargetsCount,ne.numClippingPlanes=X.numClippingPlanes,ne.numIntersection=X.numClipIntersection,ne.vertexAlphas=X.vertexAlphas,ne.vertexTangents=X.vertexTangents,ne.toneMapping=X.toneMapping}function zn(T,X,ne,G,te){X.isScene!==!0&&(X=J),re.resetTextureUnits();const ze=X.fog,Ge=G.isMeshStandardMaterial?X.environment:null,Ke=g===null?m.outputEncoding:g.isXRRenderTarget===!0?g.texture.encoding:ai,Ve=(G.isMeshStandardMaterial?ce:we).get(G.envMap||Ge),We=G.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,$e=!!G.normalMap&&!!ne.attributes.tangent,je=!!ne.morphAttributes.position,et=!!ne.morphAttributes.normal,ct=!!ne.morphAttributes.color,dt=G.toneMapped?m.toneMapping:In,gt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,nt=gt!==void 0?gt.length:0,Xe=Q.get(G),pe=h.state.lights;if(j===!0&&(ee===!0||T!==w)){const _e=T===w&&G.id===x;S.setState(G,T,_e)}let Ee=!1;G.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==pe.state.version||Xe.outputEncoding!==Ke||te.isInstancedMesh&&Xe.instancing===!1||!te.isInstancedMesh&&Xe.instancing===!0||te.isSkinnedMesh&&Xe.skinning===!1||!te.isSkinnedMesh&&Xe.skinning===!0||Xe.envMap!==Ve||G.fog===!0&&Xe.fog!==ze||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==S.numPlanes||Xe.numIntersection!==S.numIntersection)||Xe.vertexAlphas!==We||Xe.vertexTangents!==$e||Xe.morphTargets!==je||Xe.morphNormals!==et||Xe.morphColors!==ct||Xe.toneMapping!==dt||Me.isWebGL2===!0&&Xe.morphTargetsCount!==nt)&&(Ee=!0):(Ee=!0,Xe.__version=G.version);let He=Xe.currentProgram;Ee===!0&&(He=At(G,X,te));let Ye=!1,R=!1,N=!1;const H=He.getUniforms(),K=Xe.uniforms;if(me.useProgram(He.program)&&(Ye=!0,R=!0,N=!0),G.id!==x&&(x=G.id,R=!0),Ye||w!==T){if(H.setValue(O,"projectionMatrix",T.projectionMatrix),Me.logarithmicDepthBuffer&&H.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),w!==T&&(w=T,R=!0,N=!0),G.isShaderMaterial||G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshStandardMaterial||G.envMap){const _e=H.map.cameraPosition;_e!==void 0&&_e.setValue(O,ae.setFromMatrixPosition(T.matrixWorld))}(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&H.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial||G.isShadowMaterial||te.isSkinnedMesh)&&H.setValue(O,"viewMatrix",T.matrixWorldInverse)}if(te.isSkinnedMesh){H.setOptional(O,te,"bindMatrix"),H.setOptional(O,te,"bindMatrixInverse");const _e=te.skeleton;_e&&(Me.floatVertexTextures?(_e.boneTexture===null&&_e.computeBoneTexture(),H.setValue(O,"boneTexture",_e.boneTexture,re),H.setValue(O,"boneTextureSize",_e.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const Se=ne.morphAttributes;if((Se.position!==void 0||Se.normal!==void 0||Se.color!==void 0&&Me.isWebGL2===!0)&&de.update(te,ne,G,He),(R||Xe.receiveShadow!==te.receiveShadow)&&(Xe.receiveShadow=te.receiveShadow,H.setValue(O,"receiveShadow",te.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(K.envMap.value=Ve,K.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),R&&(H.setValue(O,"toneMappingExposure",m.toneMappingExposure),Xe.needsLights&&Ze(K,N),ze&&G.fog===!0&&Oe.refreshFogUniforms(K,ze),Oe.refreshMaterialUniforms(K,G,P,A,le),ns.upload(O,Xe.uniformsList,K,re)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ns.upload(O,Xe.uniformsList,K,re),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&H.setValue(O,"center",te.center),H.setValue(O,"modelViewMatrix",te.modelViewMatrix),H.setValue(O,"normalMatrix",te.normalMatrix),H.setValue(O,"modelMatrix",te.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const _e=G.uniformsGroups;for(let Ne=0,Qe=_e.length;Ne<Qe;Ne++)if(Me.isWebGL2){const ot=_e[Ne];Pe.update(ot,He),Pe.bind(ot,He)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return He}function Ze(T,X){T.ambientLightColor.needsUpdate=X,T.lightProbe.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function at(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return g},this.setRenderTargetTextures=function(T,X,ne){Q.get(T.texture).__webglTexture=X,Q.get(T.depthTexture).__webglTexture=ne;const G=Q.get(T);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=ne===void 0,G.__autoAllocateDepthBuffer||ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,X){const ne=Q.get(T);ne.__webglFramebuffer=X,ne.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(T,X=0,ne=0){g=T,b=X,y=ne;let G=!0,te=null,ze=!1,Ge=!1;if(T){const Ve=Q.get(T);Ve.__useDefaultFramebuffer!==void 0?(me.bindFramebuffer(36160,null),G=!1):Ve.__webglFramebuffer===void 0?re.setupRenderTarget(T):Ve.__hasExternalTextures&&re.rebindTextures(T,Q.get(T.texture).__webglTexture,Q.get(T.depthTexture).__webglTexture);const We=T.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ge=!0);const $e=Q.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(te=$e[X],ze=!0):Me.isWebGL2&&T.samples>0&&re.useMultisampledRTT(T)===!1?te=Q.get(T).__webglMultisampledFramebuffer:te=$e,M.copy(T.viewport),L.copy(T.scissor),_=T.scissorTest}else M.copy(D).multiplyScalar(P).floor(),L.copy(U).multiplyScalar(P).floor(),_=$;if(me.bindFramebuffer(36160,te)&&Me.drawBuffers&&G&&me.drawBuffers(T,te),me.viewport(M),me.scissor(L),me.setScissorTest(_),ze){const Ve=Q.get(T.texture);O.framebufferTexture2D(36160,36064,34069+X,Ve.__webglTexture,ne)}else if(Ge){const Ve=Q.get(T.texture),We=X||0;O.framebufferTextureLayer(36160,36064,Ve.__webglTexture,ne||0,We)}x=-1},this.readRenderTargetPixels=function(T,X,ne,G,te,ze,Ge){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=Q.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ke=Ke[Ge]),Ke){me.bindFramebuffer(36160,Ke);try{const Ve=T.texture,We=Ve.format,$e=Ve.type;if(We!==mn&&ie.convert(We)!==O.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const je=$e===cr&&(ge.has("EXT_color_buffer_half_float")||Me.isWebGL2&&ge.has("EXT_color_buffer_float"));if($e!==si&&ie.convert($e)!==O.getParameter(35738)&&!($e===ei&&(Me.isWebGL2||ge.has("OES_texture_float")||ge.has("WEBGL_color_buffer_float")))&&!je){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-G&&ne>=0&&ne<=T.height-te&&O.readPixels(X,ne,G,te,ie.convert(We),ie.convert($e),ze)}finally{const Ve=g!==null?Q.get(g).__webglFramebuffer:null;me.bindFramebuffer(36160,Ve)}}},this.copyFramebufferToTexture=function(T,X,ne=0){const G=Math.pow(2,-ne),te=Math.floor(X.image.width*G),ze=Math.floor(X.image.height*G);re.setTexture2D(X,0),O.copyTexSubImage2D(3553,ne,0,0,T.x,T.y,te,ze),me.unbindTexture()},this.copyTextureToTexture=function(T,X,ne,G=0){const te=X.image.width,ze=X.image.height,Ge=ie.convert(ne.format),Ke=ie.convert(ne.type);re.setTexture2D(ne,0),O.pixelStorei(37440,ne.flipY),O.pixelStorei(37441,ne.premultiplyAlpha),O.pixelStorei(3317,ne.unpackAlignment),X.isDataTexture?O.texSubImage2D(3553,G,T.x,T.y,te,ze,Ge,Ke,X.image.data):X.isCompressedTexture?O.compressedTexSubImage2D(3553,G,T.x,T.y,X.mipmaps[0].width,X.mipmaps[0].height,Ge,X.mipmaps[0].data):O.texSubImage2D(3553,G,T.x,T.y,Ge,Ke,X.image),G===0&&ne.generateMipmaps&&O.generateMipmap(3553),me.unbindTexture()},this.copyTextureToTexture3D=function(T,X,ne,G,te=0){if(m.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const ze=T.max.x-T.min.x+1,Ge=T.max.y-T.min.y+1,Ke=T.max.z-T.min.z+1,Ve=ie.convert(G.format),We=ie.convert(G.type);let $e;if(G.isData3DTexture)re.setTexture3D(G,0),$e=32879;else if(G.isDataArrayTexture)re.setTexture2DArray(G,0),$e=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(37440,G.flipY),O.pixelStorei(37441,G.premultiplyAlpha),O.pixelStorei(3317,G.unpackAlignment);const je=O.getParameter(3314),et=O.getParameter(32878),ct=O.getParameter(3316),dt=O.getParameter(3315),gt=O.getParameter(32877),nt=ne.isCompressedTexture?ne.mipmaps[0]:ne.image;O.pixelStorei(3314,nt.width),O.pixelStorei(32878,nt.height),O.pixelStorei(3316,T.min.x),O.pixelStorei(3315,T.min.y),O.pixelStorei(32877,T.min.z),ne.isDataTexture||ne.isData3DTexture?O.texSubImage3D($e,te,X.x,X.y,X.z,ze,Ge,Ke,Ve,We,nt.data):ne.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),O.compressedTexSubImage3D($e,te,X.x,X.y,X.z,ze,Ge,Ke,Ve,nt.data)):O.texSubImage3D($e,te,X.x,X.y,X.z,ze,Ge,Ke,Ve,We,nt),O.pixelStorei(3314,je),O.pixelStorei(32878,et),O.pixelStorei(3316,ct),O.pixelStorei(3315,dt),O.pixelStorei(32877,gt),te===0&&G.generateMipmaps&&O.generateMipmap($e),me.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?re.setTextureCube(T,0):T.isData3DTexture?re.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?re.setTexture2DArray(T,0):re.setTexture2D(T,0),me.unbindTexture()},this.resetState=function(){b=0,y=0,g=null,me.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}class qm extends xr{}qm.prototype.isWebGL1Renderer=!0;class xs extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.backgroundIntensity=this.backgroundIntensity),t}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(e){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=e}}class $m{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ba,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=_n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xt=new z;class sn{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new sn(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class rr extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const dl=new z,hl=new z,fl=new bt,sa=new ps,Or=new di;class Va extends It{constructor(e=new yt,t=new rr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)dl.fromBufferAttribute(t,i-1),hl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=dl.distanceTo(hl);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(i),Or.radius+=s,e.ray.intersectsSphere(Or)===!1)return;fl.copy(i).invert(),sa.copy(e.ray).applyMatrix4(fl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new z,u=new z,d=new z,h=new z,p=this.isLineSegments?2:1,v=n.index,f=n.attributes.position;if(v!==null){const b=Math.max(0,o.start),y=Math.min(v.count,o.start+o.count);for(let g=b,x=y-1;g<x;g+=p){const w=v.getX(g),M=v.getX(g+1);if(c.fromBufferAttribute(f,w),u.fromBufferAttribute(f,M),sa.distanceSqToSegment(c,u,h,d)>l)continue;h.applyMatrix4(this.matrixWorld);const _=e.ray.origin.distanceTo(h);_<e.near||_>e.far||t.push({distance:_,point:d.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}else{const b=Math.max(0,o.start),y=Math.min(f.count,o.start+o.count);for(let g=b,x=y-1;g<x;g+=p){if(c.fromBufferAttribute(f,g),u.fromBufferAttribute(f,g+1),sa.distanceSqToSegment(c,u,h,d)>l)continue;h.applyMatrix4(this.matrixWorld);const M=e.ray.origin.distanceTo(h);M<e.near||M>e.far||t.push({distance:M,point:d.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}class pl extends Va{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class is extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ml=new bt,Ea=new ps,Nr=new di,Ur=new z;class aa extends It{constructor(e=new yt,t=new is){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(i),Nr.radius+=s,e.ray.intersectsSphere(Nr)===!1)return;ml.copy(i).invert(),Ea.copy(e.ray).applyMatrix4(ml);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let v=h,m=p;v<m;v++){const f=c.getX(v);Ur.fromBufferAttribute(d,f),gl(Ur,f,l,i,e,t,this)}}else{const h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=h,m=p;v<m;v++)Ur.fromBufferAttribute(d,v),gl(Ur,v,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function gl(r,e,t,n,i,s,o){const a=Ea.distanceSqToPoint(r);if(a<t){const l=new z;Ea.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}class vs extends Kt{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const u=n[i],h=n[i+1]-u,p=(o-u)/h;return(i+p)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new Te:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new z,i=[],s=[],o=[],a=new z,l=new bt;for(let p=0;p<=e;p++){const v=p/e;i[p]=this.getTangentAt(v,new z)}s[0]=new z,o[0]=new z;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Dt(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,v))}o[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(Dt(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(i[v],p*v)),o[v].crossVectors(i[v],s[v])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ha extends bn{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){const n=t||new Te,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*d+this.aX,c=h*d+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class jm extends Ha{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Wa(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,p*=u,i(o,a,h,p)},calc:function(s){const o=s*s,a=o*s;return r+e*s+t*o+n*a}}}const Br=new z,oa=new Wa,la=new Wa,ca=new Wa;class Xm extends bn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){const n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(Br.subVectors(i[0],i[1]).add(i[0]),c=Br);const d=i[a%s],h=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(Br.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Br),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p),f=Math.pow(h.distanceToSquared(u),p);m<1e-4&&(m=1),v<1e-4&&(v=m),f<1e-4&&(f=m),oa.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,v,m,f),la.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,v,m,f),ca.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,v,m,f)}else this.curveType==="catmullrom"&&(oa.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),la.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),ca.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(oa.calc(l),la.calc(l),ca.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function xl(r,e,t,n,i){const s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function Ym(r,e){const t=1-r;return t*t*e}function Jm(r,e){return 2*(1-r)*r*e}function Zm(r,e){return r*r*e}function sr(r,e,t,n){return Ym(r,e)+Jm(r,t)+Zm(r,n)}function Km(r,e){const t=1-r;return t*t*t*e}function Qm(r,e){const t=1-r;return 3*t*t*r*e}function eg(r,e){return 3*(1-r)*r*r*e}function tg(r,e){return r*r*r*e}function ar(r,e,t,n,i){return Km(r,e)+Qm(r,t)+eg(r,n)+tg(r,i)}class yc extends bn{constructor(e=new Te,t=new Te,n=new Te,i=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Te){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ar(e,i.x,s.x,o.x,a.x),ar(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ng extends bn{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ar(e,i.x,s.x,o.x,a.x),ar(e,i.y,s.y,o.y,a.y),ar(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class qa extends bn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t){const n=t||new Te;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ig extends bn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _c extends bn{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(sr(e,i.x,s.x,o.x),sr(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rg extends bn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(sr(e,i.x,s.x,o.x),sr(e,i.y,s.y,o.y),sr(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bc extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){const n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(xl(a,l.x,c.x,u.x,d.x),xl(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Te().fromArray(i))}return this}}var wc=Object.freeze({__proto__:null,ArcCurve:jm,CatmullRomCurve3:Xm,CubicBezierCurve:yc,CubicBezierCurve3:ng,EllipseCurve:Ha,LineCurve:qa,LineCurve3:ig,QuadraticBezierCurve:_c,QuadraticBezierCurve3:rg,SplineCurve:bc});class sg extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);e.equals(t)||this.curves.push(new qa(t,e))}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new wc[i.type]().fromJSON(i))}return this}}class Ta extends sg{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new qa(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new _c(this.currentPoint.clone(),new Te(e,t),new Te(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){const a=new yc(this.currentPoint.clone(),new Te(e,t),new Te(n,i),new Te(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new bc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){const c=new Ha(e,t,n,i,s,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class $a extends yt{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Dt(i,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/t,d=new z,h=new Te,p=new z,v=new z,m=new z;let f=0,b=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,b=e[y+1].y-e[y].y,p.x=b*1,p.y=-f,p.z=b*0,m.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(m.x,m.y,m.z);break;default:f=e[y+1].x-e[y].x,b=e[y+1].y-e[y].y,p.x=b*1,p.y=-f,p.z=b*0,v.copy(p),p.x+=m.x,p.y+=m.y,p.z+=m.z,p.normalize(),l.push(p.x,p.y,p.z),m.copy(v)}for(let y=0;y<=t;y++){const g=n+y*u*i,x=Math.sin(g),w=Math.cos(g);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*x,d.y=e[M].y,d.z=e[M].x*w,o.push(d.x,d.y,d.z),h.x=y/t,h.y=M/(e.length-1),a.push(h.x,h.y);const L=l[3*M+0]*x,_=l[3*M+1],E=l[3*M+0]*w;c.push(L,_,E)}}for(let y=0;y<t;y++)for(let g=0;g<e.length-1;g++){const x=g+y*e.length,w=x,M=x+e.length,L=x+e.length+1,_=x+1;s.push(w,M,_),s.push(L,_,M)}this.setIndex(s),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(c,3))}static fromJSON(e){return new $a(e.points,e.segments,e.phiStart,e.phiLength)}}class ja extends yt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new z,u=new Te;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const p=n+d/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(a,3)),this.setAttribute("uv",new _t(l,2))}static fromJSON(e){return new ja(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class rs extends Ta{constructor(e){super(e),this.uuid=_n(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Ta().fromJSON(i))}return this}}const ag={triangulate:function(r,e,t=2){const n=e&&e.length,i=n?e[0]*t:r.length;let s=Sc(r,0,i,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,d,h,p;if(n&&(s=dg(r,e,s,t)),r.length>80*t){a=c=r[0],l=u=r[1];for(let v=t;v<i;v+=t)d=r[v],h=r[v+1],d<a&&(a=d),h<l&&(l=h),d>c&&(c=d),h>u&&(u=h);p=Math.max(c-a,u-l),p=p!==0?32767/p:0}return hr(s,o,t,a,l,p,0),o}};function Sc(r,e,t,n,i){let s,o;if(i===wg(r,e,t,n)>0)for(s=e;s<t;s+=n)o=vl(s,r[s],r[s+1],o);else for(s=t-n;s>=e;s-=n)o=vl(s,r[s],r[s+1],o);return o&&ys(o,o.next)&&(pr(o),o=o.next),o}function ci(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(ys(t,t.next)||wt(t.prev,t,t.next)===0)){if(pr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function hr(r,e,t,n,i,s,o){if(!r)return;!o&&s&&gg(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?lg(r,n,i,s):og(r)){e.push(l.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),pr(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=cg(ci(r),e,t),hr(r,e,t,n,i,s,2)):o===2&&ug(r,e,t,n,i,s):hr(ci(r),e,t,n,i,s,1);break}}}function og(r){const e=r.prev,t=r,n=r.next;if(wt(e,t,n)>=0)return!1;const i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=i<s?i<o?i:o:s<o?s:o,d=a<l?a<c?a:c:l<c?l:c,h=i>s?i>o?i:o:s>o?s:o,p=a>l?a>c?a:c:l>c?l:c;let v=n.next;for(;v!==e;){if(v.x>=u&&v.x<=h&&v.y>=d&&v.y<=p&&zi(i,a,s,l,o,c,v.x,v.y)&&wt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function lg(r,e,t,n){const i=r.prev,s=r,o=r.next;if(wt(i,s,o)>=0)return!1;const a=i.x,l=s.x,c=o.x,u=i.y,d=s.y,h=o.y,p=a<l?a<c?a:c:l<c?l:c,v=u<d?u<h?u:h:d<h?d:h,m=a>l?a>c?a:c:l>c?l:c,f=u>d?u>h?u:h:d>h?d:h,b=Aa(p,v,e,t,n),y=Aa(m,f,e,t,n);let g=r.prevZ,x=r.nextZ;for(;g&&g.z>=b&&x&&x.z<=y;){if(g.x>=p&&g.x<=m&&g.y>=v&&g.y<=f&&g!==i&&g!==o&&zi(a,u,l,d,c,h,g.x,g.y)&&wt(g.prev,g,g.next)>=0||(g=g.prevZ,x.x>=p&&x.x<=m&&x.y>=v&&x.y<=f&&x!==i&&x!==o&&zi(a,u,l,d,c,h,x.x,x.y)&&wt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;g&&g.z>=b;){if(g.x>=p&&g.x<=m&&g.y>=v&&g.y<=f&&g!==i&&g!==o&&zi(a,u,l,d,c,h,g.x,g.y)&&wt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=m&&x.y>=v&&x.y<=f&&x!==i&&x!==o&&zi(a,u,l,d,c,h,x.x,x.y)&&wt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function cg(r,e,t){let n=r;do{const i=n.prev,s=n.next.next;!ys(i,s)&&Mc(i,n,n.next,s)&&fr(i,s)&&fr(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),pr(n),pr(n.next),n=r=s),n=n.next}while(n!==r);return ci(n)}function ug(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yg(o,a)){let l=Ec(o,a);o=ci(o,o.next),l=ci(l,l.next),hr(o,e,t,n,i,s,0),hr(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function dg(r,e,t,n){const i=[];let s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=Sc(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(vg(c));for(i.sort(hg),s=0;s<i.length;s++)t=fg(i[s],t);return t}function hg(r,e){return r.x-e.x}function fg(r,e){const t=pg(r,e);if(!t)return e;const n=Ec(t,r);return ci(n,n.next),ci(t,t.next)}function pg(r,e){let t=e,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const h=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=s&&h>n&&(n=h,i=t.x<t.next.x?t:t.next,h===s))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let u=1/0,d;t=i;do s>=t.x&&t.x>=l&&s!==t.x&&zi(o<c?s:n,o,l,c,o<c?n:s,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(s-t.x),fr(t,r)&&(d<u||d===u&&(t.x>i.x||t.x===i.x&&mg(i,t)))&&(i=t,u=d)),t=t.next;while(t!==a);return i}function mg(r,e){return wt(r.prev,r,e.prev)<0&&wt(e.next,r,r.next)<0}function gg(r,e,t,n){let i=r;do i.z===0&&(i.z=Aa(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,xg(i)}function xg(r){let e,t,n,i,s,o,a,l,c=1;do{for(t=r,r=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;t=n}s.nextZ=null,c*=2}while(o>1);return r}function Aa(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function vg(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function zi(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function yg(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!_g(r,e)&&(fr(r,e)&&fr(e,r)&&bg(r,e)&&(wt(r.prev,r,e.prev)||wt(r,e.prev,e))||ys(r,e)&&wt(r.prev,r,r.next)>0&&wt(e.prev,e,e.next)>0)}function wt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function ys(r,e){return r.x===e.x&&r.y===e.y}function Mc(r,e,t,n){const i=Vr(wt(r,e,t)),s=Vr(wt(r,e,n)),o=Vr(wt(t,n,r)),a=Vr(wt(t,n,e));return!!(i!==s&&o!==a||i===0&&Gr(r,t,e)||s===0&&Gr(r,n,e)||o===0&&Gr(t,r,n)||a===0&&Gr(t,e,n))}function Gr(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Vr(r){return r>0?1:r<0?-1:0}function _g(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Mc(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function fr(r,e){return wt(r.prev,r,r.next)<0?wt(r,e,r.next)>=0&&wt(r,r.prev,e)>=0:wt(r,e,r.prev)<0||wt(r,r.next,e)<0}function bg(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Ec(r,e){const t=new Ca(r.i,r.x,r.y),n=new Ca(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function vl(r,e,t,n){const i=new Ca(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function pr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ca(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function wg(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class Oi{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return Oi.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];yl(e),_l(n,e);let o=e.length;t.forEach(yl);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,_l(n,t[l]);const a=ag.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function yl(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function _l(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class Xa extends yt{constructor(e=new rs([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new _t(i,3)),this.setAttribute("uv",new _t(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:p-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3;const b=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Sg;let g,x=!1,w,M,L,_;b&&(g=b.getSpacedPoints(u),x=!0,h=!1,w=b.computeFrenetFrames(u,!1),M=new z,L=new z,_=new z),h||(f=0,p=0,v=0,m=0);const E=a.extractPoints(c);let A=E.shape;const P=E.holes;if(!Oi.isClockWise(A)){A=A.reverse();for(let Q=0,re=P.length;Q<re;Q++){const we=P[Q];Oi.isClockWise(we)&&(P[Q]=we.reverse())}}const I=Oi.triangulateShape(A,P),D=A;for(let Q=0,re=P.length;Q<re;Q++){const we=P[Q];A=A.concat(we)}function U(Q,re,we){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().multiplyScalar(we).add(Q)}const $=A.length,W=I.length;function j(Q,re,we){let ce,ue,Le;const ve=Q.x-re.x,fe=Q.y-re.y,Oe=we.x-Q.x,Ce=we.y-Q.y,C=ve*ve+fe*fe,S=ve*Ce-fe*Oe;if(Math.abs(S)>Number.EPSILON){const B=Math.sqrt(C),he=Math.sqrt(Oe*Oe+Ce*Ce),de=re.x-fe/B,ye=re.y+ve/B,k=we.x-Ce/he,ie=we.y+Oe/he,Z=((k-de)*Ce-(ie-ye)*Oe)/(ve*Ce-fe*Oe);ce=de+ve*Z-Q.x,ue=ye+fe*Z-Q.y;const Pe=ce*ce+ue*ue;if(Pe<=2)return new Te(ce,ue);Le=Math.sqrt(Pe/2)}else{let B=!1;ve>Number.EPSILON?Oe>Number.EPSILON&&(B=!0):ve<-Number.EPSILON?Oe<-Number.EPSILON&&(B=!0):Math.sign(fe)===Math.sign(Ce)&&(B=!0),B?(ce=-fe,ue=ve,Le=Math.sqrt(C)):(ce=ve,ue=fe,Le=Math.sqrt(C/2))}return new Te(ce/Le,ue/Le)}const ee=[];for(let Q=0,re=D.length,we=re-1,ce=Q+1;Q<re;Q++,we++,ce++)we===re&&(we=0),ce===re&&(ce=0),ee[Q]=j(D[Q],D[we],D[ce]);const le=[];let q,Y=ee.concat();for(let Q=0,re=P.length;Q<re;Q++){const we=P[Q];q=[];for(let ce=0,ue=we.length,Le=ue-1,ve=ce+1;ce<ue;ce++,Le++,ve++)Le===ue&&(Le=0),ve===ue&&(ve=0),q[ce]=j(we[ce],we[Le],we[ve]);le.push(q),Y=Y.concat(q)}for(let Q=0;Q<f;Q++){const re=Q/f,we=p*Math.cos(re*Math.PI/2),ce=v*Math.sin(re*Math.PI/2)+m;for(let ue=0,Le=D.length;ue<Le;ue++){const ve=U(D[ue],ee[ue],ce);be(ve.x,ve.y,-we)}for(let ue=0,Le=P.length;ue<Le;ue++){const ve=P[ue];q=le[ue];for(let fe=0,Oe=ve.length;fe<Oe;fe++){const Ce=U(ve[fe],q[fe],ce);be(Ce.x,Ce.y,-we)}}}const ae=v+m;for(let Q=0;Q<$;Q++){const re=h?U(A[Q],Y[Q],ae):A[Q];x?(L.copy(w.normals[0]).multiplyScalar(re.x),M.copy(w.binormals[0]).multiplyScalar(re.y),_.copy(g[0]).add(L).add(M),be(_.x,_.y,_.z)):be(re.x,re.y,0)}for(let Q=1;Q<=u;Q++)for(let re=0;re<$;re++){const we=h?U(A[re],Y[re],ae):A[re];x?(L.copy(w.normals[Q]).multiplyScalar(we.x),M.copy(w.binormals[Q]).multiplyScalar(we.y),_.copy(g[Q]).add(L).add(M),be(_.x,_.y,_.z)):be(we.x,we.y,d/u*Q)}for(let Q=f-1;Q>=0;Q--){const re=Q/f,we=p*Math.cos(re*Math.PI/2),ce=v*Math.sin(re*Math.PI/2)+m;for(let ue=0,Le=D.length;ue<Le;ue++){const ve=U(D[ue],ee[ue],ce);be(ve.x,ve.y,d+we)}for(let ue=0,Le=P.length;ue<Le;ue++){const ve=P[ue];q=le[ue];for(let fe=0,Oe=ve.length;fe<Oe;fe++){const Ce=U(ve[fe],q[fe],ce);x?be(Ce.x,Ce.y+g[u-1].y,g[u-1].x+we):be(Ce.x,Ce.y,d+we)}}}J(),se();function J(){const Q=i.length/3;if(h){let re=0,we=$*re;for(let ce=0;ce<W;ce++){const ue=I[ce];ge(ue[2]+we,ue[1]+we,ue[0]+we)}re=u+f*2,we=$*re;for(let ce=0;ce<W;ce++){const ue=I[ce];ge(ue[0]+we,ue[1]+we,ue[2]+we)}}else{for(let re=0;re<W;re++){const we=I[re];ge(we[2],we[1],we[0])}for(let re=0;re<W;re++){const we=I[re];ge(we[0]+$*u,we[1]+$*u,we[2]+$*u)}}n.addGroup(Q,i.length/3-Q,0)}function se(){const Q=i.length/3;let re=0;O(D,re),re+=D.length;for(let we=0,ce=P.length;we<ce;we++){const ue=P[we];O(ue,re),re+=ue.length}n.addGroup(Q,i.length/3-Q,1)}function O(Q,re){let we=Q.length;for(;--we>=0;){const ce=we;let ue=we-1;ue<0&&(ue=Q.length-1);for(let Le=0,ve=u+f*2;Le<ve;Le++){const fe=$*Le,Oe=$*(Le+1),Ce=re+ce+fe,C=re+ue+fe,S=re+ue+Oe,B=re+ce+Oe;Me(Ce,C,S,B)}}}function be(Q,re,we){l.push(Q),l.push(re),l.push(we)}function ge(Q,re,we){me(Q),me(re),me(we);const ce=i.length/3,ue=y.generateTopUV(n,i,ce-3,ce-2,ce-1);Ue(ue[0]),Ue(ue[1]),Ue(ue[2])}function Me(Q,re,we,ce){me(Q),me(re),me(ce),me(re),me(we),me(ce);const ue=i.length/3,Le=y.generateSideWallUV(n,i,ue-6,ue-3,ue-2,ue-1);Ue(Le[0]),Ue(Le[1]),Ue(Le[3]),Ue(Le[1]),Ue(Le[2]),Ue(Le[3])}function me(Q){i.push(l[Q*3+0]),i.push(l[Q*3+1]),i.push(l[Q*3+2])}function Ue(Q){s.push(Q.x),s.push(Q.y)}}}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Mg(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new wc[i.type]().fromJSON(i)),new Xa(n,e.options)}}const Sg={generateTopUV:function(r,e,t,n,i){const s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Te(s,o),new Te(a,l),new Te(c,u)]},generateSideWallUV:function(r,e,t,n,i,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[i*3],p=e[i*3+1],v=e[i*3+2],m=e[s*3],f=e[s*3+1],b=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Te(o,1-l),new Te(c,1-d),new Te(h,1-v),new Te(m,1-b)]:[new Te(a,1-l),new Te(u,1-d),new Te(p,1-v),new Te(f,1-b)]}};function Mg(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class _s extends yt{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],u=[];let d=e;const h=(t-e)/i,p=new z,v=new Te;for(let m=0;m<=i;m++){for(let f=0;f<=n;f++){const b=s+f/n*o;p.x=d*Math.cos(b),p.y=d*Math.sin(b),l.push(p.x,p.y,p.z),c.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,u.push(v.x,v.y)}d+=h}for(let m=0;m<i;m++){const f=m*(n+1);for(let b=0;b<n;b++){const y=b+f,g=y,x=y+n+1,w=y+n+2,M=y+1;a.push(g,x,M),a.push(x,w,M)}}this.setIndex(a),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(u,2))}static fromJSON(e){return new _s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class vt extends yt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],d=new z,h=new z,p=[],v=[],m=[],f=[];for(let b=0;b<=n;b++){const y=[],g=b/n;let x=0;b==0&&o==0?x=.5/t:b==n&&l==Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){const M=w/t;d.x=-e*Math.cos(i+M*s)*Math.sin(o+g*a),d.y=e*Math.cos(o+g*a),d.z=e*Math.sin(i+M*s)*Math.sin(o+g*a),v.push(d.x,d.y,d.z),h.copy(d).normalize(),m.push(h.x,h.y,h.z),f.push(M+x,1-g),y.push(c++)}u.push(y)}for(let b=0;b<n;b++)for(let y=0;y<t;y++){const g=u[b][y+1],x=u[b][y],w=u[b+1][y],M=u[b+1][y+1];(b!==0||o>0)&&p.push(g,x,M),(b!==n-1||l<Math.PI)&&p.push(x,w,M)}this.setIndex(p),this.setAttribute("position",new _t(v,3)),this.setAttribute("normal",new _t(m,3)),this.setAttribute("uv",new _t(f,2))}static fromJSON(e){return new vt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Eg extends yt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,i=new z,s=new z;if(e.index!==null){const o=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){const d=l[c],h=d.start,p=d.count;for(let v=h,m=h+p;v<m;v+=3)for(let f=0;f<3;f++){const b=a.getX(v+f),y=a.getX(v+(f+1)%3);i.fromBufferAttribute(o,b),s.fromBufferAttribute(o,y),bl(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{const o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){const u=3*a+c,d=3*a+(c+1)%3;i.fromBufferAttribute(o,u),s.fromBufferAttribute(o,d),bl(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new _t(t,3))}}}function bl(r,e,t){const n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}class us extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Kn extends Vn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new rt(16777215),this.specular=new rt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const ds={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Tg{constructor(e,t,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const p=c[d],v=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null}}}const Ag=new Tg;class bs{constructor(e){this.manager=e!==void 0?e:Ag,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}const Ln={};class Cg extends Error{constructor(e,t){super(e),this.response=t}}class Lg extends bs{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=ds.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Ln[e]!==void 0){Ln[e].push({onLoad:t,onProgress:n,onError:i});return}Ln[e]=[],Ln[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Ln[e],d=c.body.getReader(),h=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),p=h?parseInt(h):0,v=p!==0;let m=0;const f=new ReadableStream({start(b){y();function y(){d.read().then(({done:g,value:x})=>{if(g)b.close();else{m+=x.byteLength;const w=new ProgressEvent("progress",{lengthComputable:v,loaded:m,total:p});for(let M=0,L=u.length;M<L;M++){const _=u[M];_.onProgress&&_.onProgress(w)}b.enqueue(x),y()}})}}});return new Response(f)}else throw new Cg(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(h);return c.arrayBuffer().then(v=>p.decode(v))}}}).then(c=>{ds.add(e,c);const u=Ln[e];delete Ln[e];for(let d=0,h=u.length;d<h;d++){const p=u[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{const u=Ln[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ln[e];for(let d=0,h=u.length;d<h;d++){const p=u[d];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Pg extends bs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ds.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=dr("img");function l(){u(),ds.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){u(),i&&i(d),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class Et extends bs{constructor(e){super(e)}load(e,t,n,i){const s=new Kt,o=new Pg(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class ws extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class Rg extends ws{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DefaultUp),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ua=new bt,wl=new z,Sl=new z;class Tc{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ba,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;wl.setFromMatrixPosition(e.matrixWorld),t.position.copy(wl),Sl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sl),t.updateMatrixWorld(),ua.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ua),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ua)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ml=new bt,Zi=new z,da=new z;class Dg extends Tc{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Zi.setFromMatrixPosition(e.matrixWorld),n.position.copy(Zi),da.copy(n.position),da.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(da),n.updateMatrixWorld(),i.makeTranslation(-Zi.x,-Zi.y,-Zi.z),Ml.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml)}}class or extends ws{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Dg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ig extends Tc{constructor(){super(new pc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zg extends ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DefaultUp),this.updateMatrix(),this.target=new It,this.shadow=new Ig}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ss extends ws{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Ac extends yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Ya{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=El(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=El();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function El(){return(typeof performance>"u"?Date:performance).now()}class hs extends $m{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}class Ms{constructor(e,t,n=0,i=1/0){this.ray=new ps(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Na,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return La(e,this,n,t),n.sort(Tl),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)La(e[i],this,n,t);return n.sort(Tl),n}}function Tl(r,e){return r.distance-e.distance}function La(r,e,t,n){if(r.layers.test(e.layers)&&r.raycast(e,t),n===!0){const i=r.children;for(let s=0,o=i.length;s<o;s++)La(i[s],e,t,!0)}}class Al{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Cl=new z,Hr=new z;class kg{constructor(e=new z,t=new z){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Cl.subVectors(e,this.start),Hr.subVectors(this.end,this.start);const n=Hr.dot(Hr);let s=Hr.dot(Cl)/n;return t&&(s=Dt(s,0,1)),s}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class Fg{constructor(){this.type="ShapePath",this.color=new rt,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Ta,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,s,o){return this.currentPath.bezierCurveTo(e,t,n,i,s,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(b){const y=[];for(let g=0,x=b.length;g<x;g++){const w=b[g],M=new rs;M.curves=w.curves,y.push(M)}return y}function n(b,y){const g=y.length;let x=!1;for(let w=g-1,M=0;M<g;w=M++){let L=y[w],_=y[M],E=_.x-L.x,A=_.y-L.y;if(Math.abs(A)>Number.EPSILON){if(A<0&&(L=y[M],E=-E,_=y[w],A=-A),b.y<L.y||b.y>_.y)continue;if(b.y===L.y){if(b.x===L.x)return!0}else{const P=A*(b.x-L.x)-E*(b.y-L.y);if(P===0)return!0;if(P<0)continue;x=!x}}else{if(b.y!==L.y)continue;if(_.x<=b.x&&b.x<=L.x||L.x<=b.x&&b.x<=_.x)return!0}}return x}const i=Oi.isClockWise,s=this.subPaths;if(s.length===0)return[];let o,a,l;const c=[];if(s.length===1)return a=s[0],l=new rs,l.curves=a.curves,c.push(l),c;let u=!i(s[0].getPoints());u=e?!u:u;const d=[],h=[];let p=[],v=0,m;h[v]=void 0,p[v]=[];for(let b=0,y=s.length;b<y;b++)a=s[b],m=a.getPoints(),o=i(m),o=e?!o:o,o?(!u&&h[v]&&v++,h[v]={s:new rs,p:m},h[v].s.curves=a.curves,u&&v++,p[v]=[]):p[v].push({h:a,p:m[0]});if(!h[0])return t(s);if(h.length>1){let b=!1,y=0;for(let g=0,x=h.length;g<x;g++)d[g]=[];for(let g=0,x=h.length;g<x;g++){const w=p[g];for(let M=0;M<w.length;M++){const L=w[M];let _=!0;for(let E=0;E<h.length;E++)n(L.p,h[E].p)&&(g!==E&&y++,_?(_=!1,d[E].push(L)):b=!0);_&&d[g].push(L)}}y>0&&b===!1&&(p=d)}let f;for(let b=0,y=h.length;b<y;b++){l=h[b].s,c.push(l),f=p[b];for(let g=0,x=f.length;g<x;g++)l.holes.push(f[g].h)}return c}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=za);const Og="https://gis.ngdc.noaa.gov/arcgis/rest/services/DEM_mosaics/DEM_global_mosaic/ImageServer/exportImage";function Ng({planet:r,camera:e,enabled:t,status:n}){const i=new Et,s=new z,o={regionalRelief:{value:null},regionalBounds:{value:new ht},regionalOpacity:{value:0}},a=new Map;let l="",c="",u="",d=0,h=0,p=0,v=!1;const m=r.material;m.onBeforeCompile=y=>{Object.assign(y.uniforms,o),y.fragmentShader=`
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
        `)};function f(y,g){a.delete(y),a.set(y,g),o.regionalRelief.value=g.texture,o.regionalBounds.value.copy(g.bounds),o.regionalOpacity.value=.93,c=y,n.textContent=`Regional detail · NOAA · ~${g.arcseconds}″ display sampling`}function b(){const y=performance.now();if(y-h<200)return;h=y,r.worldToLocal(s.copy(e.position));const g=s.length()/.11;if(!t()||!m.visible||g>=1.85){l="",c&&(o.regionalOpacity.value=0,n.textContent="",c=""),n.textContent&&!c&&(n.textContent="");return}const x=g<1.27?5:g<1.55?15:45,w=er.radToDeg(Math.atan2(-s.z,s.x)),M=er.radToDeg(Math.asin(s.y/s.length())),L=x/2,_=er.clamp(Math.round(w/L)*L-L,-180,180-x),E=er.clamp(Math.round(M/L)*L-L,-90,90-x),A=`${x}/${_}/${E}`;if(l!==A&&(d=0),l=A,c===A){n.textContent=`Regional detail · NOAA · ~${a.get(A).arcseconds}″ display sampling`;return}const P=a.get(A);if(P){f(A,P);return}if(u||y<d||y<p)return;const F=1200,I=new URLSearchParams({bbox:[_,E,_+x,E+x].join(","),bboxSR:"4326",imageSR:"4326",size:`${F},${F}`,format:"jpg",renderingRule:JSON.stringify({rasterFunction:"ColorHillshade"}),f:"image"});u=A,p=y+1100,n.textContent="Loading regional NOAA relief…",i.load(`${Og}?${I}`,D=>{if(u="",v){D.dispose();return}const U={texture:D,arcseconds:x*3600/F,bounds:new ht((_+180)/360,(E+90)/180,x/360,x/180)};for(a.set(A,U),l===A&&t()&&m.visible&&f(A,U);a.size>8;){const $=[...a.keys()].find(W=>W!==c);a.get($).texture.dispose(),a.delete($)}},void 0,()=>{u="",!v&&l===A&&(d=performance.now()+2e4,n.textContent="Regional map unavailable. Using global relief.")})}return{update:b,dispose(){v=!0,a.forEach(({texture:y})=>y.dispose()),a.clear()}}}function Cc({id:r,label:e,panels:t,actions:n=[],clearLabel:i="Globe",clearTitle:s="Hide windows to explore the globe"}){const o=document.createElement("div");o.id=r,o.innerHTML=`<nav class="earth-window-dock" aria-label="${e}">
        ${t.map(({key:p,label:v})=>`<button type="button" data-open="${p}">${v}</button>`).join("")}
        ${n.map(({key:p,label:v,title:m})=>`<button type="button" data-action="${p}" title="${m}">${v}</button>`).join("")}
        <button type="button" data-clear title="${s}">${i}</button>
        <button type="button" data-reset title="Restore window positions" aria-label="Reset window positions">↺</button>
    </nav>`;const a=new AbortController,l={signal:a.signal},c=[];let u=251;function d({key:p,title:v,side:m=p}){const f=document.createElement("section");f.className=`earth-window earth-window-${m}`,f.setAttribute("aria-label",v),f.innerHTML=`<header><span tabindex="0" role="button" class="earth-window-handle" title="Click to expand or minimise; drag to move">${v}</span><button data-close aria-label="Close ${v}" title="Close panel">×</button></header><div class="earth-window-body"></div>`,o.append(f);const b=f.querySelector(".earth-window-body"),y=f.querySelector(".earth-window-handle"),g=f.querySelector("[data-close]"),x=()=>{var U;(U=D.onHide)==null||U.call(D)},w=o.querySelector(`[data-open="${p}"]`),M=()=>{const U=String(!f.hidden&&!b.hidden);w.setAttribute("aria-expanded",U),y.setAttribute("aria-expanded",U)},L=()=>{f.hidden=!0,x(),M()},_=()=>{var U;innerWidth<900&&c.forEach($=>{$.panel!==f&&$.hide()}),f.hidden=!1,b.hidden=!1,f.style.zIndex=String(++u),M(),(U=D.onShow)==null||U.call(D)};f.addEventListener("pointerdown",()=>{f.style.zIndex=String(++u)},l);const E=()=>{b.hidden=!0,x(),M()};g.onclick=U=>{U.stopPropagation(),L(),w.focus()};let A=!1;const P=()=>{b.hidden?_():E()};f.querySelector("header").addEventListener("click",U=>{if(!U.target.closest("button")){if(A){A=!1;return}P()}},l),w.onclick=()=>{!f.hidden&&!b.hidden?L():_()};const F=(U,$)=>{const W=Math.max(8,Math.min(U,innerWidth-f.offsetWidth-8)),j=Math.max(8,Math.min($,innerHeight-150));Object.assign(f.style,{left:`${W}px`,top:`${j}px`,right:"auto",maxHeight:`${innerHeight-j-110}px`})};let I=null;y.addEventListener("pointerdown",U=>{if(U.button!==0)return;A=!1;const $=f.getBoundingClientRect();I={id:U.pointerId,x:U.clientX,y:U.clientY,left:$.left,top:$.top},y.setPointerCapture(U.pointerId)},l),y.addEventListener("pointermove",U=>{if(I&&I.id===U.pointerId){const $=U.clientX-I.x,W=U.clientY-I.y;Math.hypot($,W)>5&&(A=!0),A&&F(I.left+$,I.top+W)}},l);for(const U of["pointerup","pointercancel","lostpointercapture"])y.addEventListener(U,()=>{I=null},l);y.addEventListener("keydown",U=>{if(U.key==="Enter"||U.key===" "){U.preventDefault(),P();return}if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(U.key))return;U.preventDefault();const $=f.getBoundingClientRect();F($.left+(U.key==="ArrowRight"?20:U.key==="ArrowLeft"?-20:0),$.top+(U.key==="ArrowDown"?20:U.key==="ArrowUp"?-20:0))},l),window.addEventListener("resize",()=>{if(!f.hidden){const U=f.getBoundingClientRect();F(U.left,U.top)}},l);const D={panel:f,body:b,show:_,hide:L,sync:M,onHide:null,onShow:null};return f.hidden=!0,c.push(D),M(),D}const h=Object.fromEntries(t.map(p=>[p.key,d(p)]));return o.querySelector("[data-clear]").onclick=()=>c.forEach(p=>p.hide()),o.querySelector("[data-reset]").onclick=()=>c.forEach(p=>{p.panel.style.cssText=""}),window.addEventListener("keydown",p=>{p.key==="Escape"&&!document.querySelector("dialog[open]")&&c.forEach(v=>v.hide())},l),document.body.append(o),{root:o,panels:h,dispose(){a.abort(),o.remove()}}}function Ug(){const r=Cc({id:"earth-workspace",label:"Earth windows",panels:[{key:"layers",label:"☷ Layers",title:"Earth layers"},{key:"details",label:"▤ Details",title:"Research & events"}]}),{layers:e,details:t}=r.panels,n={...r,layers:e.panel,layerHost:e.body,detailHost:t.body,onHideDetails:()=>{},showDetails(){t.show(),t.body.scrollTop=0}};return t.onHide=()=>n.onHideDetails(),n}const Bg="https://noaa-gfs-bdp-pds.s3.amazonaws.com",$n=36e5,Ri=360,Pa=181,fn=Ri*Pa;function Ki(r,e){const t=2**(e-1);return r>=t?t-r:r}function Ll(r){if(r.getUint32(0)!==1196575042||r.getUint8(7)!==2)throw new Error("Invalid GRIB2 message");const e=Number(r.getBigUint64(8));if(e>r.byteLength||e<20||r.getUint32(e-4)!==926365495)throw new Error("Incomplete GRIB2 message");const t=[];for(let y=16;y<e-4;){const g=r.getUint32(y);if(g<5||y+g>e-4)throw new Error("Invalid GRIB2 section");t[r.getUint8(y+4)]=new DataView(r.buffer,r.byteOffset+y,g),y+=g}const[,,,n,,i,s,o]=t,a=n.getInt32(50)/1e6;if(n.getUint16(12)!==0||n.getUint32(30)!==Ri||n.getUint32(34)!==Pa||n.getInt32(46)!==9e7||Ki(n.getUint32(55),32)!==-9e7||![0,180].includes(a)||n.getUint32(63)!==1e6||n.getUint32(67)!==1e6||n.getUint8(71)!==0||s.getUint8(5)!==255||i.getUint32(5)!==fn)throw new Error("Unsupported GFS wind grid");const l=i.getUint16(9),c=i.getFloat32(11),u=2**Ki(i.getUint16(15),16),d=10**-Ki(i.getUint16(17),16),h=i.getUint8(19);let p=40;function v(y){if(y>32||p+y>o.byteLength*8)throw new Error("Invalid GRIB2 packed values");let g=0;for(;y;){const x=p%8,w=Math.min(y,8-x);g=g*2**w+(o.getUint8(Math.floor(p/8))>>8-x-w&(1<<w)-1),p+=w,y-=w}return g}function m(){p=Math.ceil(p/8)*8}const f=new Float64Array(fn);if(l===0)for(let y=0;y<fn;y++)f[y]=v(h);else if((l===2||l===3)&&i.getUint8(21)===1&&i.getUint8(22)===0){const y=l===3?i.getUint8(47):0;if(y>2)throw new Error("Unsupported GRIB2 differencing order");const g=y?i.getUint8(48)*8:0,x=Array.from({length:y},()=>Ki(v(g),g)),w=y?Ki(v(g),g):0,M=i.getUint32(31);if(!M||M>fn)throw new Error("Invalid GRIB2 group count");const L=Array.from({length:M},()=>v(h));m();const _=Array.from({length:M},()=>i.getUint8(35)+v(i.getUint8(36)));m();const E=Array.from({length:M},()=>i.getUint32(37)+i.getUint8(41)*v(i.getUint8(46)));E[M-1]=i.getUint32(42),m();let A=0;for(let P=0;P<M;P++){const F=A+E[P];if(F>fn)throw new Error("Invalid GRIB2 group length");for(;A<F;A++)f[A]=L[P]+v(_[P])}if(A!==fn)throw new Error("Incomplete GFS wind grid");if(f.set(x),y===1)for(let P=1;P<fn;P++)f[P]+=w+f[P-1];if(y===2)for(let P=2;P<fn;P++)f[P]+=w+2*f[P-1]-f[P-2]}else throw new Error("Unsupported GRIB2 packing");const b=new Int16Array(fn);for(let y=0;y<Pa;y++)for(let g=0;g<Ri;g++){const x=y*Ri+(g+540-a)%Ri,w=(c+f[x]*u)*d;if(!Number.isFinite(w)||Math.abs(w)>150)throw new Error("Invalid wind speed");b[y*Ri+g]=Math.round(w*100)}return{result:b,size:e}}function Gg(r){const e=Ll(new DataView(r)),t=Ll(new DataView(r,e.size));if(e.size+t.size!==r.byteLength)throw new Error("Unexpected GFS response");const n=new Int16Array(fn*2);for(let i=0;i<fn;i++)n[2*i]=e.result[i],n[2*i+1]=t.result[i];return n.buffer}const Li=new Map;async function Vg(r,e){var i,s,o;const t=Math.round(r/(3*$n))*3*$n,n=Math.floor(Math.min(r,Date.now())/(6*$n))*6*$n;for(let a=n;a>=n-18*$n;a-=6*$n){const l=(t-a)/$n,c=new Date(a).toISOString(),u=c.slice(0,10).replaceAll("-",""),d=c.slice(11,13),h=String(l).padStart(3,"0"),p=`${Bg}/gfs.${u}/${d}/atmos/gfs.t${d}z.pgrb2.1p00.f${h}`;if(Li.has(p))return Li.get(p);try{const v=await fetch(`${p}.idx`,{signal:e});if(!v.ok)continue;const m=(await v.text()).trim().split(`
`).map(M=>M.split(":")),f=m.findIndex(M=>M[3]==="UGRD"&&M[4]==="10 m above ground");if(f<0||((i=m[f+1])==null?void 0:i[3])!=="VGRD"||((s=m[f+1])==null?void 0:s[4])!=="10 m above ground")continue;const b=Number(m[f][1]),y=Number((o=m[f+2])==null?void 0:o[1])-1;if(!Number.isSafeInteger(b)||!Number.isSafeInteger(y)||y<=b||y-b>1e6)continue;const g=await fetch(p,{signal:e,headers:{Range:`bytes=${b}-${y}`}});if(g.status!==206)continue;const x=await g.arrayBuffer();if(x.byteLength!==y-b+1)continue;const w={buffer:Gg(x),valid:t,cycle:a,lead:l};return Li.size>=4&&Li.delete(Li.keys().next().value),Li.set(p,w),w}catch(v){if(e.aborted)throw v}}throw new Error("Live GFS wind unavailable")}const ss=[[0,"#64a4ff"],[5,"#48e5da"],[10,"#a8f578"],[15,"#ffd36a"],[20,"#ff725a"]],as=[[0,"#a796ff"],[.1,"#df8cff"],[.2,"#ff62c2"],[.4,"#ff9264"],[.8,"#fff3a0"]],ha=14,Wr=Math.PI/180,Pl=r=>((r+180)%360+360)%360-180;function Hg(r){return Lc(r*1.145,ss,2700,1.15,1,.01)}function Wg(r){return Lc(r*1.085,as,2700,16,2,.001,!0)}function Lc(r,e,t,n,i,s,o=!1){const a=e.map(([,_])=>new rt(_)),l=o?45:21,c=Array.from({length:l},(_,E)=>Math.sqrt(E/(l-1))),u=360*i,d=180*i+1,h=new Ac;h.setIndex([0,1,2,2,1,3]),h.setAttribute("position",new Pt(new Float32Array([0,-1,0,1,-1,0,0,1,0,1,1,0]),3));const p=new hs(new Float32Array(t*(l-1)*ha),ha).setUsage(Di);h.setAttribute("trailStart",new sn(p,3,0)),h.setAttribute("trailEnd",new sn(p,3,3)),h.setAttribute("startColor",new sn(p,3,6)),h.setAttribute("endColor",new sn(p,3,9)),h.setAttribute("trailFade",new sn(p,2,12)),h.instanceCount=0;const v=new z,m=new Te,f=new Qt({transparent:!0,depthWrite:!1,uniforms:{eye:{value:v},viewport:{value:m}},vertexShader:`attribute vec3 trailStart;attribute vec3 trailEnd;attribute vec3 startColor;attribute vec3 endColor;
            attribute vec2 trailFade;uniform vec2 viewport;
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
                alpha=mix(trailFade.x,trailFade.y,position.x);
                tint=mix(startColor,endColor,position.x);
                edge=position.y;
            }`,fragmentShader:`uniform vec3 eye;varying vec3 tint;varying float alpha;varying vec3 point;varying float edge;
            void main(){
                float front=dot(normalize(point),normalize(eye-point));
                float coverage=1.-smoothstep(.5,1.,abs(edge));
                gl_FragColor=vec4(mix(tint,vec3(1.),alpha*${o?".06":".22"}),alpha*coverage*smoothstep(.07,.26,front));
                #include <encodings_fragment>
            }`}),b=new tt(h,f);b.visible=!1,b.frustumCulled=!1,b.renderOrder=4,b.onBeforeRender=(_,E,A)=>{A.getWorldPosition(v),b.worldToLocal(v),_.getSize(m)};const y=Array.from({length:t},()=>({lon:0,lat:0,life:0,count:0,index:0,history:new Float32Array(l*3),colors:o?new Float32Array(l*3):null}));let g,x=0;function w(_,E){const A=(Pl(_)+180)*i,P=(90-E)*i,F=Math.floor(A),I=Math.floor(P),D=A-F,U=P-I,$=(I*u+F)*2,W=(I*u+(F+1)%u)*2,j=$+u*2,ee=W+u*2;if(o&&(g[$]===-32768||g[W]===-32768||g[j]===-32768||g[ee]===-32768))return null;const le=((g[$]*(1-D)+g[W]*D)*(1-U)+(g[j]*(1-D)+g[ee]*D)*U)*s,q=((g[$+1]*(1-D)+g[W+1]*D)*(1-U)+(g[j+1]*(1-D)+g[ee+1]*D)*U)*s;return[le,q]}function M(_){_.lon=Math.random()*360-180,_.lat=Math.asin((Math.random()*2-1)*.995)/Wr,_.life=o?6+Math.random()*4:1.9+Math.random()*2.7,_.count=0,_.index=0}function L(_){if(!b.visible||!g||(x+=_,x<1/30))return;const E=Math.min(x,.07);x=0;let A=0;const P=new rt;for(const F of y){F.life-=E,(F.life<=0||Math.abs(F.lat)>86)&&M(F);const I=w(F.lon,F.lat);if(!I){F.life=0;continue}const[D,U]=I,$=Math.hypot(D,U);if(F.lon=Pl(F.lon+D*n*E/Math.max(.07,Math.cos(F.lat*Wr))),F.lat+=U*n*E,o&&(Math.abs(F.lat)>86||!w(F.lon,F.lat))){F.life=0;continue}const W=F.lat*Wr,j=F.lon*Wr,ee=F.index*3;F.history[ee]=r*Math.cos(W)*Math.cos(j),F.history[ee+1]=r*Math.sin(W),F.history[ee+2]=-r*Math.cos(W)*Math.sin(j);const le=F.index;F.index=(le+1)%l,F.count=Math.min(l,F.count+1);let q=0;for(;q<e.length-2&&$>=e[q+1][0];)q++;const Y=e[q][0],ae=e[q+1][0];P.copy(a[q]).lerp(a[q+1],Math.min(1,($-Y)/(ae-Y))),F.colors&&P.toArray(F.colors,ee);const J=Math.min(1,F.life*5);for(let se=1;se<F.count;se++){const O=(le-F.count+se+l)%l*3,be=(O+3)%F.history.length,ge=A++*ha,Me=p.array;Me[ge]=F.history[O],Me[ge+1]=F.history[O+1],Me[ge+2]=F.history[O+2],Me[ge+3]=F.history[be],Me[ge+4]=F.history[be+1],Me[ge+5]=F.history[be+2];const me=F.colors;Me[ge+6]=me?me[O]:P.r,Me[ge+7]=me?me[O+1]:P.g,Me[ge+8]=me?me[O+2]:P.b,Me[ge+9]=me?me[be]:P.r,Me[ge+10]=me?me[be+1]:P.g,Me[ge+11]=me?me[be+2]:P.b,Me[ge+12]=J*c[se-1],Me[ge+13]=J*c[se]}}h.instanceCount=A,p.needsUpdate=!0}return{mesh:b,update:L,setField(_){if(_.byteLength!==u*d*4)throw new Error("Unexpected vector grid");g=new Int16Array(_);for(const E of y)E.life=0;h.instanceCount=0,x=0}}}const qg={"17,17,17":0,"14,0,14":1,"28,0,28":2,"50,0,50":3,"64,0,64":4,"78,0,78":5,"99,0,99":6,"113,0,113":7,"135,0,135":8,"149,0,149":9,"163,0,163":10,"184,0,184":11,"198,0,198":12,"220,0,220":13,"234,0,234":14,"248,0,248":15,"241,0,255":16,"227,0,255":17,"205,0,255":18,"191,0,255":19,"177,0,255":20,"156,0,255":21,"142,0,255":22,"127,0,255":23,"106,0,255":24,"92,0,255":25,"71,0,255":26,"57,0,255":27,"42,0,255":28,"21,0,255":29,"7,0,255":30,"0,16,255":31,"0,33,255":32,"0,49,255":33,"0,74,255":34,"0,90,255":35,"0,115,255":36,"0,132,255":37,"0,148,255":38,"0,173,255":39,"0,189,255":40,"0,206,255":41,"0,230,255":42,"0,247,255":43,"0,250,241":44,"0,246,227":45,"0,241,212":46,"0,234,191":47,"0,229,177":48,"0,222,156":49,"0,217,142":50,"0,212,127":51,"0,205,106":52,"0,201,92":53,"0,194,71":54,"0,189,57":55,"0,184,42":56,"0,177,21":57,"0,172,7":58,"15,175,0":59,"30,180,0":60,"45,185,0":61,"68,193,0":62,"83,198,0":63,"98,203,0":64,"120,210,0":65,"135,215,0":66,"158,223,0":67,"173,228,0":68,"188,233,0":69,"210,240,0":70,"225,245,0":71,"248,253,0":72,"255,248,0":73,"255,234,0":74,"255,212,0":75,"255,198,0":76,"255,177,0":77,"255,163,0":78,"255,149,0":79,"255,127,0":80,"255,113,0":81,"255,99,0":82,"255,78,0":83,"255,64,0":84,"255,42,0":85,"255,28,0":86,"255,14,0":87,"255,9,9":88,"255,26,26":89,"255,51,51":90,"255,68,68":91,"255,85,85":92,"255,111,111":93,"255,128,128":94,"255,153,153":95,"255,170,170":96,"255,187,187":97,"255,213,213":98,"255,230,230":99,"255,255,255":100},Rl="https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi",Dl="GHRSST_L4_MUR_Sea_Ice_Concentration",Il={SERVICE:"WMS",VERSION:"1.1.1"},$g=new Map(Object.entries(qg).map(([r,e])=>{const[t,n,i]=r.split(",").map(Number);return[t<<16|n<<8|i,e]}));async function jg(r,e){var f;const t=new URLSearchParams({...Il,REQUEST:"GetCapabilities"}),n=await fetch(`${Rl}?${t}`,{signal:e,cache:"no-store"});if(!n.ok)throw new Error("Sea ice catalogue unavailable");const s=[...new DOMParser().parseFromString(await n.text(),"application/xml").getElementsByTagName("Layer")].find(b=>{var y;return((y=b.querySelector(":scope > Name"))==null?void 0:y.textContent)===Dl}),o=(f=s==null?void 0:s.querySelector('Extent[name="time"]'))==null?void 0:f.getAttribute("default");if(!o||!/^\d{4}-\d{2}-\d{2}$/.test(o))throw new Error("Sea ice date unavailable");if(o===r)return{date:o};const a=new URLSearchParams({...Il,REQUEST:"GetMap",SRS:"EPSG:4326",BBOX:"-180,-90,180,90",WIDTH:"2048",HEIGHT:"1024",FORMAT:"image/png",TRANSPARENT:"TRUE",LAYERS:Dl,STYLES:"",TIME:o}),l=await fetch(`${Rl}?${a}`,{signal:e});if(!l.ok)throw new Error("Sea ice image unavailable");const c=await createImageBitmap(await l.blob()),u=document.createElement("canvas");u.width=c.width,u.height=c.height;const d=u.getContext("2d",{willReadFrequently:!0});d.drawImage(c,0,0),c.close();const h=d.getImageData(0,0,u.width,u.height),p=h.data;let v=!1,m=!1;for(let b=0;b<p.length;b+=4){const y=p[b]<<16|p[b+1]<<8|p[b+2],g=p[b+3]?$g.get(y)??0:0,x=g>=15?Math.round(g*2.55):0;p[b]=p[b+1]=p[b+2]=x,p[b+3]=255,x&&(b/4<u.width*u.height/2?v=!0:m=!0)}if(!v||!m)throw new Error("Sea ice map missing polar coverage");return d.putImageData(h,0,0),{date:o,texture:new vs(u)}}const Pc="https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi",Rc=["GOES-East_ABI_Band13_Clean_Infrared","GOES-West_ABI_Band13_Clean_Infrared","Himawari_AHI_Band13_Clean_Infrared"],zl=10*60*1e3;async function Xg(r){const e=await fetch(`${Pc}?SERVICE=WMS&REQUEST=GetCapabilities&VERSION=1.1.1`,{signal:r,cache:"no-store"});if(!e.ok)throw new Error("Satellite catalogue unavailable");const n=[...new DOMParser().parseFromString(await e.text(),"application/xml").getElementsByTagName("Layer")],i=Rc.map(o=>{var c;const a=n.find(u=>{var d;return((d=u.querySelector(":scope > Name"))==null?void 0:d.textContent)===o}),l=(c=a==null?void 0:a.querySelector('Extent[name="time"]'))==null?void 0:c.textContent;if(!l)throw new Error("Satellite timestamps unavailable");return l.trim().split(",").map(u=>{const[d,h]=u.split("/");return[Date.parse(d),Date.parse(h??d)]}).filter(([u,d])=>Number.isFinite(u)&&Number.isFinite(d))});if(i.some(o=>!o.length))throw new Error("Satellite timestamps unavailable");const s=Math.min(...i.map(o=>Math.max(...o.map(([,a])=>a))));for(let o=s;o>=s-24*60*60*1e3;o-=zl)if(i.every(a=>a.some(([l,c])=>o>=l&&o<=c&&(o-l)%zl===0)))return new Date(o).toISOString().replace(".000Z","Z");throw new Error("No recent shared satellite observation")}const Yg=[{workspace:"mtg_fd",layer:"mtg_fd:ir105_hrfi",style:"mtg_fd:mtg_fd_ir105_hrfi_grayscale",interval:10},{workspace:"msg_iodc",layer:"msg_iodc:ir108",style:"",interval:15}];async function Dc(r,e,t,n){const i=await fetch(r,{signal:e});if(!i.ok)throw new Error("Satellite image unavailable");const s=await createImageBitmap(await i.blob()),o=document.createElement("canvas");o.width=t,o.height=n;const a=o.getContext("2d",{willReadFrequently:!0});return a.drawImage(s,0,0,t,n),s.close(),{canvas:o,ctx:a,pixels:a.getImageData(0,0,t,n)}}async function Jg(r,e,t,n,i){const s=r.interval*6e4,o=new Date(Math.floor(Date.parse(e)/s)*s).toISOString(),a=new URLSearchParams({SERVICE:"WMS",REQUEST:"GetMap",VERSION:"1.1.1",SRS:"EPSG:4326",BBOX:"-180,-90,180,90",WIDTH:"1024",HEIGHT:"512",FORMAT:"image/png",TRANSPARENT:"TRUE",LAYERS:r.layer,STYLES:r.style,TIME:o}),l=`https://view.eumetsat.int/geoserver/${r.workspace}/wms?${a}`;return(await Dc(l,t,n,i)).pixels.data}async function Zg(r,e){const i=new URLSearchParams({SERVICE:"WMS",REQUEST:"GetMap",VERSION:"1.1.1",SRS:"EPSG:4326",BBOX:"-180,-90,180,90",WIDTH:String(2048),HEIGHT:String(1024),FORMAT:"image/png",TRANSPARENT:"TRUE",LAYERS:Rc.join(","),STYLES:",,",TIME:r}),s=AbortSignal.any([e,AbortSignal.timeout(11e3)]),[{canvas:o,ctx:a,pixels:l},c]=await Promise.all([Dc(`${Pc}?${i}`,e,2048,1024),Promise.allSettled(Yg.map(v=>Jg(v,r,s,2048,1024)))]),u=c.filter(v=>v.status==="fulfilled").map(v=>v.value);let d=!1,h=0;for(let v=0;v<l.data.length;v+=4){const f=l.data[v+3]>12?null:u.find(x=>x[v+3]>80);f&&h++;const b=f||l.data,y=.299*b[v]+.587*b[v+1]+.114*b[v+2],g=Math.max(0,Math.min(240,(y-(f?42:85))*(f?1.45:1.85)))*b[v+3]/255;l.data[v]=l.data[v+1]=l.data[v+2]=255,l.data[v+3]=g,g>1&&(d=!0)}if(!d)throw new Error("Satellite image contains no coverage");a.putImageData(l,0,0);const p=new vs(o);return p.userData.meteosat=h>0,p}const qr=[{city:"Graz · Austria",lon:15.44,lat:47.07,type:"Invited talk",date:"3 November 2026",title:"A song of ice and fire: From Snowball Earth to Venus",image:"img/news_Graz2026.png",credit:"Graz during the visit. Photograph supplied by Michaël Pons.",text:"Invited talk at the University of Graz, followed by discussions with the geoscience team on ocean–climate connections, paleoclimate and high-pressure metamorphism. Thank you to Menno Fraters and the Graz team for the invitation.",links:[["Visit recap","files/news.html#graz-talk-2026"]]},{city:"Lisbon · Portugal",lon:-9.14,lat:38.72,type:"Conference",date:"September 2025",title:"GeoMOD 2025",image:"https://blogs.egu.eu/wp-content/uploads/sites/32/2025/10/IMG_9496-1024x768.webp",credit:"GeoMOD 2025 participants. Photo: GeoMOD 2025 team; source: EGU Geodynamics Blog.",text:"I presented “Numerical modeling of subduction and rift network connectivity on Earth and Venus” and convened and chaired the Earthsystems, Biogeodynamics and Planetary tectonics session.",links:[["Meeting recap","https://blogs.egu.eu/divisions/gd/2025/11/05/geomod-2025-lisbon-edition/"],["My news entry","files/news.html#geomod-lisbon-2025"]]},{city:"Berlin · Germany",lon:13.405,lat:52.52,type:"Teaching",date:"21–28 September 2026",title:"Planetary Science Summer School · Freie Universität Berlin",image:"img/outreach-planetary-school-2026.png",credit:"School poster supplied by the organisers. Illustration credit on poster: ChatGPT.",text:"I taught Geodynamic World Builder alongside Yijun Wang at the Computational Planetary Science Summer School, connecting numerical tools with regional and global geodynamic modelling.",links:[["School programme","https://geodynchic.userpage.fu-berlin.de/SummerSchool2026/"],["Teaching overview","files/outreach.html#planetary-school"]]},{city:"Potsdam · Germany",lon:13.06,lat:52.4,type:"Teaching",date:"26 September–2 October 2025",title:"Geodynamic Modelling Block Course · University of Potsdam & GFZ",image:"img/news_lectures2025.jpg",credit:"Geodynamic Modelling Block Course 2025. Image from the existing website news entry.",text:"I co-taught this course with Sascha Brune, combining lectures on rheology, convection, rifting, subduction and surface processes with practical work in ASPECT, FastScape, Python and ParaView. Students designed and visualised their own models.",links:[["Course module","https://www.uni-potsdam.de/fileadmin/projects/geo/02_Studium/Modulhandbuch/GEW-MC02.pdf"],["Teaching overview","files/outreach.html#potsdam-teaching"]]},{city:"Vienna · Austria",lon:16.37,lat:48.21,type:"Conference",date:"3–8 May 2026",title:"EGU General Assembly 2026",image:"img/news_EGU2026.jpg",credit:"EGU General Assembly 2026. Image from the existing website news entry.",text:"I presented my work linking GPlately with the Geodynamic World Builder and new global geodynamic models exploring plate tectonic regimes and deep-Earth–surface coupling.",links:[["EGU26 news","files/news.html#egu26-vienna"],["Earth modelling videos","https://www.youtube.com/watch?v=KOau3vXb5KE"]],upcoming:{title:"Upcoming · EGU27, 4–9 April 2027",text:"Leading subduction dynamics, co-leading geoscientific visualization, and co-convening surface fingerprints of deep Earth dynamics. Planned event; not a completed visit.",links:[["GD2.5 · Lead convener","https://meetingorganizer.copernicus.org/EGU27/session/59791"],["GS1.18 · Co-leading organisation","https://meetingorganizer.copernicus.org/EGU27/session/61841"],["GD4.5 · Co-convener","https://meetingorganizer.copernicus.org/EGU27/session/59810"]]}}],kl=new Gn,$r=new z;class Ra extends Ac{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new _t(e,3)),this.setAttribute("uv",new _t(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new hs(t,6,1);return this.setAttribute("instanceStart",new sn(n,3,0)),this.setAttribute("instanceEnd",new sn(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new hs(t,6,1);return this.setAttribute("instanceColorStart",new sn(n,3,0)),this.setAttribute("instanceColorEnd",new sn(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Eg(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),kl.setFromBufferAttribute(t),this.boundingBox.union(kl))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)$r.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared($r)),$r.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared($r));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}ke.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Te(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};en.line={uniforms:Ua.merge([ke.common,ke.fog,ke.line]),vertexShader:`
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
		`};class Da extends Qt{constructor(e){super({type:"LineMaterial",uniforms:Ua.clone(en.line.uniforms),vertexShader:en.line.vertexShader,fragmentShader:en.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(t){this.uniforms.diffuse.value=t}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(t){this.uniforms.linewidth.value=t}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(t){!!t!="USE_DASH"in this.defines&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(t){this.uniforms.dashScale.value=t}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(t){this.uniforms.dashSize.value=t}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(t){this.uniforms.dashOffset.value=t}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(t){this.uniforms.gapSize.value=t}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(t){this.uniforms.opacity.value=t}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(t){this.uniforms.resolution.value.copy(t)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(t){!!t!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}const Fl=new z,Ol=new z,Bt=new ht,Gt=new ht,gn=new ht,fa=new z,pa=new bt,Vt=new kg,Nl=new z,jr=new Gn,Xr=new di,xn=new ht;let vn,ii;function Ul(r,e,t){return xn.set(0,0,-e,1).applyMatrix4(r.projectionMatrix),xn.multiplyScalar(1/xn.w),xn.x=ii/t.width,xn.y=ii/t.height,xn.applyMatrix4(r.projectionMatrixInverse),xn.multiplyScalar(1/xn.w),Math.abs(Math.max(xn.x,xn.y))}function Kg(r,e){const t=r.matrixWorld,n=r.geometry,i=n.attributes.instanceStart,s=n.attributes.instanceEnd,o=Math.min(n.instanceCount,i.count);for(let a=0,l=o;a<l;a++){Vt.start.fromBufferAttribute(i,a),Vt.end.fromBufferAttribute(s,a),Vt.applyMatrix4(t);const c=new z,u=new z;vn.distanceSqToSegment(Vt.start,Vt.end,u,c),u.distanceTo(c)<ii*.5&&e.push({point:u,pointOnLine:c,distance:vn.origin.distanceTo(u),object:r,face:null,faceIndex:a,uv:null,uv2:null})}}function Qg(r,e,t){const n=e.projectionMatrix,s=r.material.resolution,o=r.matrixWorld,a=r.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,u=Math.min(a.instanceCount,l.count),d=-e.near;vn.at(1,gn),gn.w=1,gn.applyMatrix4(e.matrixWorldInverse),gn.applyMatrix4(n),gn.multiplyScalar(1/gn.w),gn.x*=s.x/2,gn.y*=s.y/2,gn.z=0,fa.copy(gn),pa.multiplyMatrices(e.matrixWorldInverse,o);for(let h=0,p=u;h<p;h++){if(Bt.fromBufferAttribute(l,h),Gt.fromBufferAttribute(c,h),Bt.w=1,Gt.w=1,Bt.applyMatrix4(pa),Gt.applyMatrix4(pa),Bt.z>d&&Gt.z>d)continue;if(Bt.z>d){const g=Bt.z-Gt.z,x=(Bt.z-d)/g;Bt.lerp(Gt,x)}else if(Gt.z>d){const g=Gt.z-Bt.z,x=(Gt.z-d)/g;Gt.lerp(Bt,x)}Bt.applyMatrix4(n),Gt.applyMatrix4(n),Bt.multiplyScalar(1/Bt.w),Gt.multiplyScalar(1/Gt.w),Bt.x*=s.x/2,Bt.y*=s.y/2,Gt.x*=s.x/2,Gt.y*=s.y/2,Vt.start.copy(Bt),Vt.start.z=0,Vt.end.copy(Gt),Vt.end.z=0;const m=Vt.closestPointToPointParameter(fa,!0);Vt.at(m,Nl);const f=er.lerp(Bt.z,Gt.z,m),b=f>=-1&&f<=1,y=fa.distanceTo(Nl)<ii*.5;if(b&&y){Vt.start.fromBufferAttribute(l,h),Vt.end.fromBufferAttribute(c,h),Vt.start.applyMatrix4(o),Vt.end.applyMatrix4(o);const g=new z,x=new z;vn.distanceSqToSegment(Vt.start,Vt.end,x,g),t.push({point:x,pointOnLine:g,distance:vn.origin.distanceTo(x),object:r,face:null,faceIndex:h,uv:null,uv2:null})}}}class Bl extends tt{constructor(e=new Ra,t=new Da({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)Fl.fromBufferAttribute(t,o),Ol.fromBufferAttribute(n,o),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+Fl.distanceTo(Ol);const s=new hs(i,2,1);return e.setAttribute("instanceDistanceStart",new sn(s,1,0)),e.setAttribute("instanceDistanceEnd",new sn(s,1,1)),this}raycast(e,t){const n=this.material.worldUnits,i=e.camera;i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;vn=e.ray;const o=this.matrixWorld,a=this.geometry,l=this.material;ii=l.linewidth+s,a.boundingSphere===null&&a.computeBoundingSphere(),Xr.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=ii*.5;else{const d=Math.max(i.near,Xr.distanceToPoint(vn.origin));c=Ul(i,d,l.resolution)}if(Xr.radius+=c,vn.intersectsSphere(Xr)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),jr.copy(a.boundingBox).applyMatrix4(o);let u;if(n)u=ii*.5;else{const d=Math.max(i.near,jr.distanceToPoint(vn.origin));u=Ul(i,d,l.resolution)}jr.expandByScalar(u),vn.intersectsBox(jr)!==!1&&(n?Kg(this,t):Qg(this,i,t))}}const Gl={pons22:["Pons et al. (2022)","Hindered trench migration due to slab steepening controls the formation of the Central Andes","10.1029/2022JB025229"],pons23:["Pons et al. (2023)","Localization of deformation in a non-collisional subduction orogen: Sierras Pampeanas, Argentina","10.1029/2023TC007765"],piceda:["Rodriguez Piceda et al. (2022)","Controls of the lithospheric thermal field: the southern Central Andes","10.2113/2022/2237272"],liu:["Liu et al. (2022)","Controls of the foreland deformation pattern in the orogen–foreland shortening system","10.1029/2021TC007121"],yuan:["Yuan et al. (2024)","Coordination between deformation, precipitation, and erosion during orogenic growth","10.1038/s41467-024-54690-4"],volcanic:["Li et al. (2026)","Intraplate volcanism driven by slab–plume interaction: Eifel, Massif Central and Hainan","10.1029/2025JB032799"],reefs:["Lei et al. (2026)","Geodynamic controls on the habitable basement of shallow coral reefs at rifted continental margins","10.1016/j.epsl.2026.120073"],inheritance:["Li et al. (2026)","The impact of orogenic inheritance on rifted margin formation","10.1029/2025TC009156"],active:["Koptev et al. (2026)","Numerical modeling of purely active (plume-produced) continental rifting and break-up","10.1029/2025JB033048"],sharma:["Sharma et al. (2026)","Subduction dynamics driven by crustal heterogeneities in the subducting plate","10.3389/feart.2026.1843183"],global:["Roy et al. (2025)","Lowermost mantle flow at thermochemical piles constrained by shear wave anisotropy: global simulations","10.1029/2025GC012510"],anisotropy:["Roy et al. (2025)","Modeling anisotropic signature of slab-induced mantle plumes from thermochemical piles","10.1029/2024GL113299"],temperature:["Steinberger et al. (2025)","Why are plume excess temperatures much less than the temperature drop across the lowermost-mantle thermal boundary layer?","10.1029/2024JB030111"]},jn=[{name:"Mount Etna · Sicily, Italy",lon:15,lat:37.75,kind:"Regional modelling",papers:[],video:{id:"ZRXG1nGyR-E",title:"Etna flank collapse and strain localisation"},note:"Numerical modelling of volcanic flank collapse and strain localisation. Explore the simulation in the linked video."},{name:"Central Andes · Altiplano–Puna",lon:-67,lat:-22,kind:"Regional study & model comparisons",papers:["pons22","liu","yuan"],video:{id:"bgVbXprFRz0",title:"Flat slab subduction in Central Andes"},note:"Subduction and orogenic growth; foreland deformation and coupled rainfall–erosion comparisons."},{name:"Sierras Pampeanas · Argentina",lon:-66,lat:-31,kind:"Regional study & model application",papers:["pons23","liu"],note:"Broken foreland, flat-slab subduction and inherited plate strength."},{name:"Southern Central Andes",lon:-70,lat:-35,kind:"Regional study",papers:["piceda"],note:"Lithospheric thermal model spanning 29–39°S. The marker represents the broader study region."},{name:"Colorado Plateau & southern Rockies",lon:-108,lat:38,kind:"Model application",papers:["liu"],note:"Comparison with Laramide foreland deformation; see discussion section 4.3."},{name:"Eifel · Germany",lon:6.8,lat:50.2,kind:"Model application",papers:["volcanic"],note:"Application of slab–plume interaction models to intraplate volcanism."},{name:"Massif Central · France",lon:3,lat:45.5,kind:"Model application",papers:["volcanic"],note:"Application of slab–plume interaction models to intraplate volcanism."},{name:"Hainan · China",lon:110,lat:19.5,kind:"Model application",papers:["volcanic"],note:"Application of slab–plume interaction models to intraplate volcanism."},{name:"Himalayas",lon:84,lat:28,kind:"Natural comparison",papers:["yuan"],note:"Comparison of coupled deformation, precipitation and erosion models with mountain-belt observations."},{name:"Southern Alps · New Zealand",lon:170.5,lat:-43.5,kind:"Natural comparison",papers:["yuan"],note:"Comparison with the interaction of mountain growth, rainfall and erosion."},{name:"South China Sea",lon:114,lat:16,kind:"Natural analogue",papers:["reefs"],note:"Wide-rift example used to interpret habitable basement for shallow coral reefs; not a site-specific reef prediction."},{name:"Red Sea",lon:38,lat:21,kind:"Natural analogue",papers:["reefs"],note:"Narrow-rift example in the coral-reef basement study; not a site-specific reef prediction."}],e0=[["global","Global mantle model"],["anisotropy","Conceptual deep-mantle model"],["temperature","Global and conceptual plume models"],["inheritance","Conceptual shortening–rifting models"],["active","Conceptual plume-driven rifting models"],["sharma","Conceptual subduction models with natural comparisons"]],t0={pons22:{count:12,format:"MP4",url:"https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2022JB025229"},yuan:{count:6,format:"AVI",url:"https://www.nature.com/articles/s41467-024-54690-4"},volcanic:{count:3,format:"MP4",url:"https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025JB032799"},inheritance:{count:3,format:"MP4",url:"https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025TC009156"}},Lt="/website_MP/";function Un(r,e,t){const n=(90-e)*Math.PI/180,i=(r+180)*Math.PI/180;return new z(-t*Math.sin(n)*Math.cos(i),t*Math.cos(n),t*Math.sin(n)*Math.sin(i))}function Vl(r,e,t,n,i,s=1){const o=[[0,0],[.004,.012],[.011,.035],[.016,.048],[.017,.055],[.014,.064],[.008,.07],[0,.073]],a=new $a(o.map(([c,u])=>new Te(c*r,u*r*s)),20),l=new tt(a,new qt({color:e,transparent:!0,opacity:.65,depthWrite:!1}));return l.position.copy(Un(t,n,i)),l.quaternion.setFromUnitVectors(new z(0,1,0),l.position.clone().normalize()),l}function Ja(r,e,t,{researchEnabled:n=!1,atmosphereEnabled:i=!0,surfaceGeology:s=!1,detailHost:o=null,onSelect:a=()=>{}}={}){var Xe,pe,Ee,He,Ye;const l=new tn;r.add(l);let c=!0;const u=new AbortController,d=o?null:new Et().load(`${Lt}Texture_planets/Earth-clouds.png`),h=d&&new tt(new vt(e*1.15,96,48),new qt({map:d,transparent:!0,opacity:.78,depthWrite:!1}));h&&(h.visible=i,l.add(h));const p=new tt(new vt(e*(o?1.145:1.12),48,24),new Qt({vertexShader:"varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:o?`
            varying vec3 n;
            varying vec3 v;
            void main(){
                float incidence=dot(normalize(n),normalize(v));
                float impact=sqrt(max(0.,1.-incidence*incidence));
                float inner=smoothstep(.81,.95,impact);
                float outer=1.-smoothstep(.94,1.,impact);
                gl_FragColor=vec4(.22,.57,1.,.26*inner*outer);
            }`:"varying vec3 n; varying vec3 v; void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),3.);gl_FragColor=vec4(.18,.55,1.,rim*.45);}",transparent:!0,depthWrite:!1,side:Ut,blending:yn}));p.visible=i,l.add(p);const v=e*1.148,m=new Qt({transparent:!0,depthWrite:!1,uniforms:{cloudMap:{value:null},density:{value:.9},eye:{value:new z},outerRadius:{value:v}},vertexShader:`varying vec3 shellPoint;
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
            }`}),f=new tt(new vt(v,96,64),m);f.visible=!1,f.renderOrder=1,f.onBeforeRender=(R,N,H)=>{H.getWorldPosition(m.uniforms.eye.value),f.worldToLocal(m.uniforms.eye.value)},l.add(f);let b=null;function y(R){b=R,m.uniforms.cloudMap.value=R}function g(R){m.uniforms.density.value=R}const x=["04","06","08","10","12"],w=new Map;let M=4,L=0,_=!1,E=0,A,P,F,I;function D(){clearTimeout(F),I==null||I.abort()}async function U(){D();const R=new AbortController;I=R;const N=setTimeout(()=>R.abort(),25e3),H=t.querySelector(".weather-status"),K=()=>c&&I===R;(!A||!H.textContent.startsWith("Latest available"))&&(H.textContent="Finding latest satellite imagery…");try{const Se=await Xg(R.signal);if(Se!==P){const _e=await Zg(Se,R.signal);if(!K()||R.signal.aborted){_e.dispose();return}A==null||A.dispose(),A=_e,P=Se}if(!K()||R.signal.aborted)return;y(A),f.visible=!0,Q()&&Le(),H.textContent=`Latest available · ${P.replace("T"," ").replace(":00Z"," UTC")}${A.userData.meteosat?" · Meteosat gap fill":""}`}catch{if(!K())return;H.textContent=P?`Refresh unavailable. Last loaded: ${P.replace("T"," ").replace(":00Z"," UTC")}`:"Latest imagery unavailable. Try the archive."}finally{clearTimeout(N),K()&&(F=setTimeout(U,10*60*1e3))}}function $(){D(),I=null,++E,j(!1);const R=t.querySelector("[data-weather-mode]").value==="latest";t.querySelector("[data-weather-archive]").hidden=R,R?(f.visible=!!A,A&&y(A),U()):(f.visible=!1,W(M))}function W(R){M=R;const N=++E,H=t.querySelector(".weather-status"),K=`9 Dec 2026 · ${x[R]}:00 UTC`;function Se(Ne){!c||N!==E||!t.querySelector('[data-layer="weather"]').checked||(y(Ne),f.visible=!0,t.querySelector("[data-weather-time]").value=String(R),Q()&&Le(),H.textContent=K)}const _e=x[R];if(w.has(_e)){Se(w.get(_e));return}H.textContent=`Loading ${K}…`,new Et().load(`${Lt}data/weather/ir-${_e}.webp`,Ne=>{if(!c){Ne.dispose();return}const Qe=w.get(_e);Qe?Ne.dispose():w.set(_e,Ne),Se(Qe||Ne)},void 0,()=>{c&&N===E&&(H.textContent="Satellite frame unavailable.")})}function j(R){_=R,L=0;const N=t.querySelector("[data-weather-play]");N&&(N.textContent=R?"Pause playback":"Play weather",N.setAttribute("aria-pressed",String(R)))}const ee=o?[{key:"volcanoes",epoch:"Holocene",icon:"▲",color:"#ff742e",file:"earth-volcanoes.json"},{key:"pleistocene-volcanoes",epoch:"Pleistocene",icon:"◆",color:"#c4a4ff",file:"earth-volcanoes-pleistocene.json"}].map(R=>({...R,group:new tn,entries:[]})):[];for(const{group:R}of ee)R.visible=!1,l.add(R);function le({entries:R,points:N}){const H=R.map(({lon:K,lat:Se})=>Un(K,Se,$t(K,Se)+e*.009));N.geometry.dispose(),N.geometry=new yt().setFromPoints(H)}async function q(R){if(R.points||R.loading)return;R.loading=!0;const N=R.controls.querySelector('[role="status"]');N.textContent="Loading volcanoes…";try{const H=await fetch(`${Lt}data/${R.file}`,{signal:u.signal});if(!H.ok)throw new Error("Unavailable");const K=await H.json();if(!c)return;R.entries=K;const Se=document.createElement("canvas");Se.width=Se.height=32;const _e=Se.getContext("2d");_e.beginPath(),_e.moveTo(16,3),R.icon==="◆"?(_e.lineTo(29,16),_e.lineTo(16,29),_e.lineTo(3,16)):(_e.lineTo(29,27),_e.lineTo(3,27)),_e.closePath(),_e.fillStyle=R.color,_e.fill(),_e.strokeStyle="#fff2c4",_e.lineWidth=2,_e.stroke(),R.texture=new vs(Se),R.points=new aa(new yt,new is({map:R.texture,size:10,sizeAttenuation:!1,alphaTest:.45})),le(R),R.group.add(R.points);const Ne=R.select;R.entries.forEach((Qe,ot)=>Ne.add(new Option(`${Qe.name} · ${Qe.country}`,String(ot)))),Ne.disabled=!1,N.textContent=`${R.entries.length.toLocaleString()} catalogue entries. Click a marker or choose a name below.`}catch(H){H.name!=="AbortError"&&(N.textContent="Could not load volcanoes. Switch off and on to retry.")}finally{R.loading=!1}}function Y(R,N){const H=R.entries[N];if(!H||!o)return;gt(),G="volcano",We.querySelector(".global-paper-list").hidden=!0;const K=We.querySelector(".research-detail"),Se=document.createElement("h4");Se.textContent=H.name;const _e=document.createElement("p");_e.textContent=[R.epoch,H.country,H.type].filter(Boolean).join(" · ");const Ne=document.createElement("a");Ne.href=`https://volcano.si.edu/volcano.cfm?vn=${H.id}`,Ne.target="_blank",Ne.rel="noopener",Ne.textContent="Smithsonian volcano profile ↗",K.replaceChildren(Se,_e,Ne),R.select.value=String(N),a()}function ae(R,N,H,K){const Se=ee.filter(cn=>cn.group.visible&&cn.points);if(!Se.length)return!1;const _e=new z,Ne=new z,Qe=new z,ot=r.getWorldPosition(new z),Tt=R.getWorldPosition(new z);let Mt=8,Ot;for(const cn of Se){const wn=cn.points.geometry.attributes.position;for(let Sn=0;Sn<wn.count;Sn++){if(Ne.fromBufferAttribute(wn,Sn).applyMatrix4(cn.points.matrixWorld),Qe.copy(Ne).sub(ot).dot(Tt)-Qe.dot(Ne)<=0||(_e.copy(Ne).project(R),_e.z<-1||_e.z>1))continue;const Hi=Math.hypot(N.left+(_e.x+1)*N.width/2-H,N.top+(1-_e.y)*N.height/2-K);Hi<Mt&&(Mt=Hi,Ot={layer:cn,index:Sn})}}return Ot?(Y(Ot.layer,Ot.index),!0):!1}function J(R,N,H,K=!1){return new Qt({transparent:!0,depthWrite:!1,uniforms:{iceMap:{value:R},terrain:{value:r.material.displacementMap},terrainScale:{value:r.material.displacementScale},iceLift:{value:N},opacity:{value:H},sea:{value:K}},vertexShader:`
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
        `})}let se,O,be,ge,Me;const me=Date.UTC(2026,11,10,6),Ue=R=>new Date(R).toISOString().slice(0,16).replace("T"," ")+" UTC";function Q(){return t.querySelector('[data-layer="weather"]').checked?t.querySelector("[data-weather-wind]").checked:t.querySelector('[data-layer="wind"]').checked}function re(){return t.querySelector('[data-layer="weather"]').checked?t.querySelector("[data-weather-mode]").value==="archive"?Date.UTC(2026,11,9,Number(x[M])):Date.parse(P)||Date.now():Date.now()}function we(){O==null||O.controller.abort(),O=null,clearTimeout(be)}function ce(R,N){se||(se=Hg(e),l.add(se.mesh)),ge!==R&&se.setField(R),ge=R,Me=N,se.mesh.visible=!0}function ue(){const R=Q();t.querySelector(".wind-controls").hidden=!R,t.querySelector("[data-standalone-wind]").hidden=t.querySelector('[data-layer="weather"]').checked,se&&(se.mesh.visible=R),R?Le():we()}async function Le(){const R=re(),N=Math.round(R/108e5);if((O==null?void 0:O.period)===N)return;we();const H=new AbortController,K={period:N,controller:H};O=K;const Se=AbortSignal.any([H.signal,AbortSignal.timeout(18e3)]),_e=t.querySelector(".wind-status");ge||(_e.textContent="Finding NOAA wind data…");const Ne=()=>c&&O===K;try{const{buffer:Qe,valid:ot,cycle:Tt,lead:Mt}=await Vg(R,Se);if(!Ne())return;const Ot=Mt?`GFS forecast · Valid ${Ue(ot)} · ${Mt} h from ${Ue(Tt)}`:`GFS analysis · ${Ue(ot)}`;ce(Qe,Ot),_e.textContent=Ot}catch{if(!Ne())return;if(!ge)try{const Qe=await fetch(`${Lt}data/earth-wind-gfs.bin`,{signal:H.signal});if(!Qe.ok)throw new Error("Bundled wind unavailable");const ot=await Qe.arrayBuffer();if(!Ne())return;ce(ot,`Saved GFS analysis · ${Ue(me)}`)}catch{if(!Ne())return}_e.textContent=Me?`Wind refresh unavailable · ${Me}`:"Wind data unavailable. Retrying automatically."}finally{Ne()&&(O=null,be=setTimeout(Le,10*60*1e3))}}let ve,fe,Oe,Ce;const C="https://raw.githubusercontent.com/Minerallo/website_MP/ocean-data/ocean-currents.gz",S=Date.UTC(2026,11,9,12);function B(){clearTimeout(Oe),fe==null||fe.abort(),fe=null}function he(R,N){if(ve)N!==Ce&&ve.setField(R);else{const H=Wg(e);H.setField(R),ve=H,l.add(ve.mesh)}Ce=N,ve.mesh.visible=!0}function de(R){const N=t.querySelector(".ocean-controls");N.hidden=!R,ve&&(ve.mesh.visible=R),R?ye():B()}async function ye(){B();const R=new AbortController;fe=R;const N=()=>c&&fe===R,H=t.querySelector('.ocean-controls [role="status"]');ve||(H.textContent="Finding latest HYCOM surface currents…");try{const K=await fetch(C,{cache:"no-cache",signal:AbortSignal.any([R.signal,AbortSignal.timeout(12e3)])});if(!K.ok||!K.body)throw new Error("Ocean feed unavailable");const Se=K.body.pipeThrough(new DecompressionStream("gzip")),_e=new Uint8Array(await new Response(Se).arrayBuffer()),Ne=_e.indexOf(10);if(Ne<1||Ne>256||_e.length-Ne-1!==720*361*4)throw new Error("Invalid ocean field");const{time:Qe}=JSON.parse(new TextDecoder().decode(_e.subarray(0,Ne))),ot=Date.parse(Qe);if(!Number.isFinite(ot)||ot<S||ot>Date.now()+3*36e5)throw new Error("Invalid ocean timestamp");if(!N())return;(!Ce||ot>Ce)&&he(_e.slice(Ne+1).buffer,ot);const Tt=Date.now()-Ce;H.textContent=`${Tt>2*864e5?"Last available":"Latest"} HYCOM · ${Ue(Ce)}`}catch{if(!N())return;if(!ve)try{const K=await fetch(`${Lt}data/earth-ocean-hycom.bin`,{signal:AbortSignal.any([R.signal,AbortSignal.timeout(1e4)])});if(!K.ok)throw new Error("Saved ocean field unavailable");const Se=await K.arrayBuffer();if(!N())return;he(Se,S)}catch{if(!N())return}H.textContent=ve?`Refresh unavailable · Showing HYCOM from ${Ue(Ce)}`:"Ocean currents unavailable. Retrying automatically."}finally{N()&&(Oe=setTimeout(ye,10*60*1e3))}}let k,ie,Z,Pe,Ae,De,Fe;function Ie(){clearTimeout(De),Fe==null||Fe.abort(),Fe=null}async function qe(){Ie();const R=new AbortController;Fe=R;const N=t.querySelector(".sea-ice-status"),H=AbortSignal.any([R.signal,AbortSignal.timeout(25e3)]);Z||(N.textContent="Finding latest sea-ice analysis…");try{const{date:K,texture:Se}=await jg(Ae,H);if(!c||Fe!==R){Se==null||Se.dispose();return}Se&&(Pe==null||Pe.dispose(),Pe=Se,Ae=K,Z?Z.material.uniforms.iceMap.value=Se:(Z=new tt(r.geometry,J(Se,e*.006,nt?.43:.76,!0)),l.add(Z))),Z.visible=!0,N.textContent=`Latest daily analysis · ${Ae} UTC`}catch{if(!c||Fe!==R)return;N.textContent=Ae?`Refresh unavailable. Last loaded: ${Ae} UTC`:"Sea-ice imagery unavailable. Toggle to retry."}finally{c&&Fe===R&&(De=setTimeout(qe,60*60*1e3))}}function it(R){if(R&&!k){const N=t.querySelector(".ice-status");ie=new Et().load(`${Lt}data/earth-land-ice.png`,()=>{c&&(N.textContent="")},void 0,()=>{c&&(ie.dispose(),l.remove(k),k.material.dispose(),k=null,N.textContent="Could not load land ice. Switch off and on to retry.")});const K=J(ie,e*.023,nt?.44:.65);k=new tt(r.geometry,K),k.renderOrder=0,l.add(k)}k&&(k.visible=R)}let ut,V,oe,xe,Re=!1;function Be(){if(!oe)return;const R=[];for(const K of oe){let Se=null;for(const[_e,Ne]of K){const Qe=Un(_e,Ne,$t(_e,Ne)+e*.003);Se&&R.push(Se.x,Se.y,Se.z,Qe.x,Qe.y,Qe.z),Se=Qe}}const N=new Ra().setPositions(R);if(xe){xe.geometry.dispose(),xe.geometry=N;return}const H=new Da({color:16740813,linewidth:1.5});xe=new Bl(N,H),xe.onBeforeRender=K=>K.getSize(H.resolution),l.add(xe)}function Je(R){if(R&&!ut){V=new Et().load(`${Lt}data/earth-lithology.png`,void 0,void 0,()=>{c&&(t.querySelector(".lithology-status").textContent="The geology texture could not load.")});const N=new Kn({map:V,transparent:!0,opacity:nt?.35:.83,depthWrite:!1,displacementMap:r.material.displacementMap,displacementScale:r.material.displacementScale??0,displacementBias:r.material.displacementBias??0,shininess:0,polygonOffset:!0,polygonOffsetFactor:-1});ut=new tt(r.geometry.clone(),N),ut.scale.setScalar(1.002),ut.renderOrder=-1,l.add(ut)}ut&&(ut.visible=R)}async function ft(R){if(xe){xe.visible=R;return}if(!R||Re)return;Re=!0;const N=t.querySelector(".fault-status");N.textContent="Loading mapped faults…";try{const H=await fetch(`${Lt}data/earth-active-faults.json`,{signal:u.signal});if(!H.ok)throw new Error("Unavailable");const K=await H.json();if(!c)return;oe=K,Be(),xe.visible=t.querySelector('[data-layer="faults"]').checked,N.textContent=`${oe.length.toLocaleString()} mapped traces. Coverage varies by region.`}catch(H){H.name!=="AbortError"&&(N.textContent="Could not load faults. Switch off and on to retry.")}finally{Re=!1}}const pt=new tn;pt.visible=!1,l.add(pt);const Ft={subduction:!0,transform:!0,divergent:!0,convergent:!0},st=new tn;st.visible=!1,l.add(st);let St=[],At=0,$t=()=>e*1.075;function zn(){for(const N of[...st.children])st.remove(N),N.geometry.dispose(),N.material.dispose();const R=[[],[],[]];for(const N of St){const[H,K,Se]=N.geometry.coordinates;R[Se<70?0:Se<300?1:2].push(Un(H,K,$t(H,K)+e*.008))}R.forEach((N,H)=>{N.length&&st.add(new aa(new yt().setFromPoints(N),new is({color:[16765286,16743531,12423935][H],size:5,sizeAttenuation:!1})))})}const Ze=new tn;Ze.visible=n,l.add(Ze);const at=jn.map((R,N)=>{const H=Vl(e,R.kind.startsWith("Regional")?16765286:14263807,R.lon,R.lat,e*1.004,o?2.5:1);return H.userData.region=N,Ze.add(H),H}),T=new tn;T.visible=!!o,l.add(T);const X={"Invited talk":16745415,Conference:4446704,Teaching:8449433},ne=o?qr.map(R=>{const N=Vl(e*.85,X[R.type],R.lon,R.lat,e*1.004,3);return T.add(N),N}):[];let G="research";const te=R=>R.startsWith("https://")?R:`${Lt}${R}`,ze=R=>`<ul>${R.map(([N,H])=>`<li><a href="${te(H)}" target="_blank" rel="noopener noreferrer">${N} ↗</a></li>`).join("")}</ul>`;function Ge(R){G="event",We.querySelector(".global-paper-list").hidden=!0;const N=qr[R];t.querySelector("[data-event]").value=String(R),a(),We.querySelector(".research-detail").innerHTML=`<h4>${N.city}</h4><p><strong>${N.type} · ${N.date}</strong></p><h4>${N.title}</h4><figure class="earth-event-photo"><a href="${te(N.image)}" target="_blank" rel="noopener noreferrer" aria-label="Enlarge event image"><img src="${te(N.image)}" alt="${N.title}" loading="lazy"></a><figcaption>${N.credit}</figcaption></figure><p>${N.text}</p>${ze(N.links)}${N.upcoming?`<hr><h4>${N.upcoming.title}</h4><p>${N.upcoming.text}</p>${ze(N.upcoming.links)}`:""}`,ne.forEach((H,K)=>H.scale.setScalar(K===R?1.6:1)),at.forEach(H=>H.scale.setScalar(1))}const Ke=R=>{const[N,H,K]=Gl[R],Se=t0[R];return`<li><a href="https://doi.org/${K}" target="_blank" rel="noopener">${N} — ${H} ↗</a>${Se?`<p><a href="${Se.url}" target="_blank" rel="noopener">▶ ${Se.count} supplementary movies (${Se.format}) · publisher ↗</a><small>Open the article’s Supplementary / Supporting Information section. These are the paper’s model experiments, not necessarily site-specific simulations.</small></p>`:""}</li>`},Ve=[["d9b57b","Unconsolidated sediment"],["ec7059","Mafic volcanic"],["f0d68a","Siliciclastic sedimentary"],["ad78a8","Mafic plutonic"],["c5a276","Mixed sedimentary"],["69bbaf","Carbonate sedimentary"],["dc677b","Felsic volcanic"],["a19ada","Metamorphic"],["a96aaa","Felsic plutonic"],["f19665","Intermediate volcanic"],["77a8ce","Water bodies"],["fb9679","Pyroclastic"],["947baa","Intermediate plutonic"],["8fd5c9","Evaporites"],["d3edf7","Ice and glaciers"]];t.innerHTML=`<h3>Map overlays</h3>
      ${o?`<label><input type="checkbox" data-etopo-hd> High-detail ETOPO relief</label>
      <small>Zoom in on the surface globe to load regional NOAA shaded relief. The global texture is also available on the full Earth shell in mantle view.</small>
      <small class="etopo-status" role="status"></small>
      <small class="regional-relief-status" role="status"></small>
      <small><a href="https://gis.ngdc.noaa.gov/arcgis/rest/services/DEM_mosaics/DEM_global_mosaic/ImageServer" target="_blank" rel="noopener">Regional map: NOAA DEM Global Mosaic ↗</a></small>
      <small><a href="https://www.ncei.noaa.gov/products/etopo-global-relief-model" target="_blank" rel="noopener">NOAA ETOPO 2022</a> · <a href="https://www.ncei.noaa.gov/maps/grid-extract/" target="_blank" rel="noopener">Download scientific grids ↗</a></small>
      <label><input type="checkbox" data-layer="ice" checked> <span style="color:#79dbff">◆</span> Land ice &amp; glaciers</label>
      <div class="ice-controls">
        <small>Mapped land ice at 0.5° resolution. The blue glow and raised thickness are illustrative. This layer shows ice sheets and glaciers.</small>
        <small><a href="https://doi.org/10.1594/PANGAEA.788537" target="_blank" rel="noopener">GLiM · Hartmann &amp; Moosdorf (2012)</a> · CC BY 3.0</small>
        <small class="ice-status" role="status"></small>
      </div>
      <label><input type="checkbox" data-layer="sea-ice" checked> <span style="color:#65bfff">◆</span> Sea ice · Arctic &amp; Antarctic</label>
      <div class="sea-ice-controls">
        <small class="sea-ice-status" role="status"></small>
        <small>Ocean cells with at least 15% ice cover. Pale blue shows higher concentration. The raised shading is illustrative.</small>
        <small><a href="https://podaac.jpl.nasa.gov/dataset/MUR-JPL-L4-GLOB-v4.1" target="_blank" rel="noopener">NASA JPL MUR / EUMETSAT OSI SAF</a></small>
      </div>`:""}
      ${o||s?`<label><input type="checkbox" data-layer="lithology"> Global geology · rock types</label>
      <div class="lithology-controls" hidden>
        <small>Surface lithology at 0.5°, with ocean and unmapped areas transparent.</small>
        <details class="layer-help"><summary>Rock-type legend</summary>
          <ul class="lithology-legend">${Ve.map(([R,N])=>`<li><span aria-hidden="true" style="background:#${R}"></span>${N}</li>`).join("")}</ul>
        </details>
        <small><a href="https://doi.org/10.1594/PANGAEA.788537" target="_blank" rel="noopener">GLiM · Hartmann &amp; Moosdorf (2012)</a> · CC BY 3.0</small>
        <small class="lithology-status" role="status"></small>
      </div>
      <label><input type="checkbox" data-layer="faults"> <span style="color:#ff71cd">━</span> Mapped active faults</label>
      <div class="fault-controls" hidden>
        <small class="fault-status" role="status"></small>
        <small><a href="https://github.com/GEMScienceTools/gem-global-active-faults" target="_blank" rel="noopener">GEM Global Active Faults Database</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a></small>
      </div>`:""}

      ${ee.map(({key:R,epoch:N,icon:H,color:K})=>`<label><input type="checkbox" data-layer="${R}"> <span style="color:${K}" aria-hidden="true">${H}</span> ${N} volcanoes</label>
      <div class="volcano-controls" data-volcano-controls="${R}" hidden>
        <small role="status"></small>
        <label>Choose a ${N} volcano <select disabled><option value="">Choose a volcano</option></select></label>
        <small><a href="https://doi.org/10.5479/si.GVP.VOTW5-2026.5.4" target="_blank" rel="noopener">Smithsonian Global Volcanism Program</a> · catalogue locations</small>
      </div>`).join("")}
      ${o?"":`<label><input type="checkbox" data-layer="air" ${i?"checked":""}> Clouds & atmosphere</label>`}
      ${o?`<label><input type="checkbox" data-layer="glow" ${i?"checked":""}> Atmospheric glow</label>
      <label><input type="checkbox" data-layer="weather"> Satellite weather · infrared</label>
      <div class="weather-controls" hidden>
        <label><input type="checkbox" data-weather-wind checked> Show wind streamlines</label>
        <small>Latest combines GOES East, GOES West and Himawari with Meteosat where available. Polar gaps remain. Brighter areas often indicate colder cloud tops. Cloud depth is illustrative. Latest checks every 10 minutes.</small>
        <label>Weather source <select data-weather-mode><option value="latest">Latest satellite imagery</option><option value="archive">Archived playback · 9 Dec 2026</option></select></label>
        <div data-weather-archive hidden><label>Observation time <select data-weather-time>${x.map((R,N)=>`<option value="${N}" ${N===4?"selected":""}>${R}:00 UTC</option>`).join("")}</select></label>
        <button type="button" data-weather-play aria-pressed="false">Play weather</button></div>
        <label>Satellite opacity <input type="range" data-weather-opacity min=".15" max="1" step=".05" value=".9"></label>
        <small class="weather-status" role="status"></small>
        <small><a href="https://worldview.earthdata.nasa.gov/" target="_blank" rel="noopener">Browse current imagery in NASA Worldview ↗</a></small>
      </div>`:""}
      ${o?`<label data-standalone-wind><input type="checkbox" data-layer="wind" checked> Wind speed · animated streamlines</label>
      <div class="wind-controls" hidden>
        <small class="wind-status" role="status"></small>
        <small>Wind speed · solid trails · m/s</small>
        <div class="wind-legend" style="--wind-gradient:linear-gradient(90deg,${ss.map(([,R])=>R).join(",")})">
           ${ss.map(([R],N)=>`<span>${R}${N===ss.length-1?"+":""}</span>`).join("")}
        </div>
        <small>Model winds 10 m above the surface. Wind is updated to the model time closest to the satellite image when available. Motion is sped up.</small>
        <small><a href="https://www.nco.ncep.noaa.gov/pmb/products/gfs/nomads/" target="_blank" rel="noopener">NOAA Global Forecast System ↗</a></small>
      </div>`:""}
      ${o?`<label><input type="checkbox" data-layer="ocean"> Ocean currents · animated streamlines</label>
      <div class="ocean-controls" hidden>
        <small role="status"></small>
        <small>Surface current speed · m/s</small>
        <div class="wind-legend" style="--wind-gradient:linear-gradient(90deg,${as.map(([,R])=>R).join(",")})">
          ${as.map(([R],N)=>`<span>${R}${N===as.length-1?"+":""}</span>`).join("")}
        </div>
        <small>Modeled surface flow at 0 m depth. The globe checks for new data every 10 minutes. Motion is sped up.</small>
        <small><a href="https://ncss.hycom.org/thredds/catalog/FMRC_ESPC-D-V02_uv3z/catalog.html" target="_blank" rel="noopener">HYCOM ESPC-D-V02 ↗</a></small>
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
      ${o?`<label><input type="checkbox" data-layer="events" checked> Talks, conferences & teaching</label><div class="science-events"><p><span style="color:#ff83c7">● Invited talks</span> · <span style="color:#43d9f0">● Conferences</span> · <span style="color:#80ed99">● Teaching</span></p><label>Event city <select data-event>${qr.map((R,N)=>`<option value="${N}">${R.city}</option>`).join("")}</select></label><button type="button" data-open-event>Open event details</button><small>City-centre markers. Nearby cities may overlap: use the list to select Berlin or Potsdam.</small></div>`:""}

      <p class="science-status" role="status"></p>
      <div class="science-sites" ${n?"":"hidden"}>
        <p class="layer-hint">${jn.length} locations · ${Object.keys(Gl).length} papers</p>
        <label>Research region <select data-region>${jn.map((R,N)=>`<option value="${N}">${R.name}</option>`).join("")}</select></label>
        <div class="research-detail" aria-live="polite"></div>
        <details class="layer-help"><summary>About these markers</summary><small>Approximate region centres, not simulation domains or fieldwork sites. Gold: regional studies. Purple: model applications or natural comparisons.</small></details>
        <details class="global-paper-list"><summary>Global & process models · 6 papers</summary><ul>${e0.map(([R,N])=>Ke(R).replace("</li>",`<small>${N} · no unique surface location</small></li>`)).join("")}</ul></details>
      </div>
      <details class="layer-help"><summary>Data sources & credits</summary><small>Cloud animation and relief are illustrative, not live weather. <a href="https://github.com/mrdoob/three.js/tree/master/examples/textures/planets" target="_blank" rel="noopener">Cloud texture: Three.js examples</a>. Boundaries: <a href="https://github.com/fraxen/tectonicplates" target="_blank" rel="noopener">PB2002, Bird (2003); H. Ahlenius/Nordpil, ODC-By</a>. Earthquakes: <a href="https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php" target="_blank" rel="noopener">USGS earthquake catalogue</a>: dated one-year snapshot or recent 30-day feed. Symbols show epicentres; colour indicates depth, not rupture size.</small></details>`;const We=o||t;if(o){o.append(t.querySelector(".research-detail")),o.append(t.querySelector(".global-paper-list"));const R=document.createElement("button");R.type="button",R.textContent="Open papers & videos",R.onclick=()=>et(Number(t.querySelector("[data-region]").value)),t.querySelector(".science-sites").append(R)}const $e=t.querySelector(".science-status"),je={plates:!1,quakes:!1};o&&(t.querySelector("[data-event]").onchange=R=>Ge(Number(R.target.value)),t.querySelector("[data-open-event]").onclick=()=>Ge(Number(t.querySelector("[data-event]").value)));function et(R=0,N=!0){G="research",We.querySelector(".global-paper-list").hidden=!1,ne.forEach(K=>K.scale.setScalar(1));const H=jn[R];if(N&&a(),t.querySelector("[data-region]").value=String(R),We.querySelector(".research-detail").innerHTML=`<h4>${H.name}</h4><p>${H.kind} · ${H.note}</p><ul>${H.papers.map(Ke).join("")}</ul>${H.video?`<div class="research-video-player"></div><p><a href="https://www.youtube.com/watch?v=${H.video.id}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></p>`:""}`,H.video){const K=We.querySelector(".research-video-player"),Se=()=>{const _e=document.createElement("iframe");_e.src=`https://www.youtube-nocookie.com/embed/${H.video.id}?autoplay=1`,_e.title=H.video.title,_e.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",_e.allowFullscreen=!0,K.replaceChildren(_e)};{const _e=document.createElement("button");_e.type="button",_e.textContent=`▶ Play ${H.video.title}`,_e.onclick=Se,K.append(_e)}}at.forEach((K,Se)=>K.scale.setScalar(Se===R?1.6:1))}for(const R of ee)R.controls=t.querySelector(`[data-volcano-controls="${R.key}"]`),R.select=R.controls.querySelector("select"),R.select.addEventListener("change",N=>{N.target.value!==""&&Y(R,Number(N.target.value))});t.querySelector("[data-region]").onchange=R=>et(Number(R.target.value)),et(0,!1);async function ct(){const R=++At,N=t.querySelector("[data-quake-period]").value,H=t.querySelector(".quake-status");H.textContent="Loading earthquakes…",St=[],zn();try{const K=await fetch(N==="year"?`${Lt}data/earthquakes-year.json`:"https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_month.geojson",{signal:u.signal});if(!K.ok)throw new Error("Unavailable");const Se=await K.json();if(!c||R!==At)return;St=Se.features.filter(_e=>{var Ne;return((Ne=_e.geometry)==null?void 0:Ne.type)==="Point"}),zn(),H.textContent=`${St.length.toLocaleString()} earthquakes · M4.5+ · ${N==="year"?"USGS snapshot, 10 Dec 2025–9 Dec 2026 (not live)":"USGS past 30 days; feed updated "+new Date(Se.metadata.generated).toISOString().slice(0,16).replace("T"," ")+" UTC"}.`}catch(K){K.name!=="AbortError"&&R===At&&(H.textContent="Could not load this catalogue. Select the one-year snapshot or toggle Earthquakes off and on to retry.")}}t.querySelector("[data-quake-period]").onchange=ct;async function dt(R){if(!je[R]){je[R]=!0,$e.textContent=`Loading ${R==="plates"?"plate boundaries":"USGS earthquakes"}…`;try{const N=await fetch(R==="plates"?`${Lt}data/plate-boundary-steps.json`:"https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_month.geojson",{signal:u.signal});if(!N.ok)throw new Error("Unavailable");const H=await N.json();if(!c)return;if(R==="plates"){const K={SUB:"subduction",OTF:"transform",CTF:"transform",OSR:"divergent",CRB:"divergent",OCB:"convergent",CCB:"convergent"},Se={subduction:16739179,transform:16765286,divergent:5629951,convergent:16755824},_e=Object.fromEntries(Object.keys(Se).map(Ne=>[Ne,[]]));for(const Ne of H.features){const Qe=_e[K[Ne.properties.STEPCLASS]];if(!Qe)continue;const ot=Ne.geometry.coordinates;for(let Tt=1;Tt<ot.length;Tt++)for(const[Mt,Ot]of[ot[Tt-1],ot[Tt]])Qe.push(...Un(Mt,Ot,e*1.07).toArray())}for(const[Ne,Qe]of Object.entries(_e)){const ot=new Ra;ot.setPositions(Qe);const Tt=new Da({color:Se[Ne],linewidth:3}),Mt=new Bl(ot,Tt);Mt.userData.boundaryType=Ne,Mt.visible=Ft[Ne],Mt.onBeforeRender=Ot=>Ot.getSize(Tt.resolution),pt.add(Mt)}$e.textContent="PB2002: red subduction; yellow transform faults; cyan ridges and rifts; orange other convergent boundaries."}else{const K=H.features.filter(_e=>{var Ne;return((Ne=_e.geometry)==null?void 0:Ne.type)==="Point"}).map(_e=>Un(_e.geometry.coordinates[0],_e.geometry.coordinates[1],e*1.08));st.add(new aa(new yt().setFromPoints(K),new is({color:16750677,size:4,sizeAttenuation:!1})));const Se=new Date(H.metadata.generated);$e.textContent=`${K.length} M4.5+ earthquakes · USGS rolling 30-day feed ending ${Se.toISOString().slice(0,10)}. Retrieved ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC. Reload this view to refresh.`}}catch(N){N.name!=="AbortError"&&(je[R]=!1,$e.textContent="This layer could not load. Toggle it off and on to retry; the globe still works.")}}}(Xe=t.querySelector("[data-weather-mode]"))==null||Xe.addEventListener("change",()=>{$(),Q()&&Le()}),(pe=t.querySelector("[data-weather-wind]"))==null||pe.addEventListener("change",ue),(Ee=t.querySelector("[data-weather-time]"))==null||Ee.addEventListener("change",R=>{j(!1),W(Number(R.target.value))}),(He=t.querySelector("[data-weather-opacity]"))==null||He.addEventListener("input",R=>{g(Number(R.target.value))}),(Ye=t.querySelector("[data-weather-play]"))==null||Ye.addEventListener("click",()=>j(!_)),t.onchange=R=>{const N=R.target.dataset.boundary;if(Object.hasOwn(Ft,N)){Ft[N]=R.target.checked,pt.children.filter(_e=>_e.userData.boundaryType===N).forEach(_e=>{_e.visible=R.target.checked});return}const H=R.target.dataset.layer,K=R.target.checked,Se=ee.find(_e=>_e.key===H);Se&&(Se.group.visible=K,Se.controls.hidden=!K,K&&q(Se)),H==="wind"&&ue(),H==="ocean"&&de(K),H==="sea-ice"&&(t.querySelector(".sea-ice-controls").hidden=!K,Z&&(Z.visible=K),K?qe():Ie()),H==="ice"&&(t.querySelector(".ice-controls").hidden=!K,it(K)),H==="lithology"&&(t.querySelector(".lithology-controls").hidden=!K,Je(K)),H==="faults"&&(t.querySelector(".fault-controls").hidden=!K,ft(K)),H==="events"&&(T.visible=K,t.querySelector(".science-events").hidden=!K),H==="glow"&&(p.visible=K),H==="weather"&&(f.visible=K&&b!==null,t.querySelector(".weather-controls").hidden=!K,ue(),K?$():(++E,D(),I=null,j(!1))),H==="air"&&h&&(h.visible=K,p.visible=K),H==="plates"&&(pt.visible=K,t.querySelector(".plate-legend").hidden=!K,K&&dt("plates")),H==="quakes"&&(st.visible=K,t.querySelector(".quake-controls").hidden=!K,K&&ct()),H==="sites"&&(Ze.visible=K,t.querySelector(".science-sites").hidden=!K,G==="research"&&et(Number(t.querySelector("[data-region]").value),!1))};function gt(){G==="research"&&et(Number(t.querySelector("[data-region]").value),!1)}let nt=!1;return o&&(ue(),it(!0),qe()),{pickVolcano:ae,setMantleView(R){nt=R,ut&&(ut.material.opacity=R?.35:.83),k&&(k.material.uniforms.opacity.value=R?.44:.65),Z&&(Z.material.uniforms.opacity.value=R?.43:.76)},alignSurface(R,N,H){const K=R.image;if(!K)return;const Se=document.createElement("canvas");Se.width=K.width,Se.height=K.height;const _e=Se.getContext("2d",{willReadFrequently:!0});_e.drawImage(K,0,0);const Ne=_e.getImageData(0,0,K.width,K.height).data;$t=(Qe,ot)=>{const Tt=Math.max(0,Math.min(K.width-1,Math.floor((Qe+180)/360*K.width))),Mt=Math.max(0,Math.min(K.height-1,Math.floor((90-ot)/180*K.height)));return N+H*Ne[(Mt*K.width+Tt)*4]/255},St.length&&zn(),oe&&Be();for(const Qe of ee)Qe.points&&le(Qe);[...jn,...o?qr:[]].forEach((Qe,ot)=>{const Tt=Math.min(K.width-1,Math.floor((Qe.lon+180)/360*K.width)),Mt=Math.min(K.height-1,Math.floor((90-Qe.lat)/180*K.height)),Ot=_e.getImageData(Tt,Mt,1,1).data[0]/255;(ot<jn.length?at[ot]:ne[ot-jn.length]).position.copy(Un(Qe.lon,Qe.lat,N+H*Ot+e*.003))})},sites:[...at.map((R,N)=>({marker:R,openSite:()=>et(N)})),...ne.map((R,N)=>({marker:R,openSite:()=>Ge(N)}))],openSite:et,stopMedia:gt,update(R){se==null||se.update(R),ve==null||ve.update(R),h!=null&&h.visible&&(h.rotation.y+=R*.025),f.visible&&_&&(L+=R,L>=1.25&&(L=0,W((M+1)%x.length)))},dispose(){c=!1,u.abort(),we(),B(),D(),Ie(),Pe==null||Pe.dispose(),A==null||A.dispose(),r.remove(l),l.traverse(R=>{var N,H;R.geometry!==r.geometry&&((N=R.geometry)==null||N.dispose()),(H=R.material)==null||H.dispose()}),d==null||d.dispose(),w.forEach(R=>R.dispose()),V==null||V.dispose(),ie==null||ie.dispose(),ee.forEach(R=>{var N;return(N=R.texture)==null?void 0:N.dispose()}),t.remove()}}}function n0(r,e){const t=document.activeElement,n=document.createElement("dialog");n.className="science-image-viewer",n.setAttribute("aria-label",e),n.innerHTML=`<header><h2></h2><button type="button" data-close aria-label="Close enlarged image">Close ×</button></header>
      <nav aria-label="Image zoom controls"><button type="button" data-minus aria-label="Zoom out">−</button><output aria-live="polite">100%</output><button type="button" data-plus aria-label="Zoom in">+</button><button type="button" data-fit>Fit image</button><a target="_blank" rel="noopener">Open original ↗</a></nav>
      <p>Zoom in, then scroll horizontally or vertically to explore. Press Escape to close.</p>
      <div class="science-image-scroll"><img></div>`,n.querySelector("h2").textContent=e;const i=n.querySelector("img");i.src=r,i.alt=e,n.querySelector("a").href=r;let s=1;const o=()=>{i.style.width=`${s*100}%`,n.querySelector("output").textContent=`${Math.round(s*100)}%`,n.querySelector("[data-minus]").disabled=s<=1,n.querySelector("[data-plus]").disabled=s>=4};n.querySelector("[data-minus]").onclick=()=>{s=Math.max(1,s-.5),o()},n.querySelector("[data-plus]").onclick=()=>{s=Math.min(4,s+.5),o()},n.querySelector("[data-fit]").onclick=()=>{s=1,o(),n.querySelector(".science-image-scroll").scrollTo(0,0)};const a=()=>{n.close(),n.remove(),t!=null&&t.isConnected&&t.focus()};return n.querySelector("[data-close]").onclick=a,n.addEventListener("cancel",l=>{l.preventDefault(),a()}),document.body.append(n),o(),n.showModal(),a}function i0(r,e,t){t.innerHTML=`<label><input type="checkbox" data-moon-geology> Unified lunar geology</label>
        <label>Geology opacity <input type="range" data-moon-opacity min=".15" max="1" step=".05" value=".85"></label>
        <p class="moon-geology-status" role="status" hidden></p>
        <small>Colours show mapped geologic units. The source layer covers latitudes between 60°S and 60°N. Polar terrain uses the cratered base map.
        <a href="https://www.usgs.gov/news/astrogeology-releases-new-map-moon" target="_blank" rel="noopener noreferrer">USGS map and legend ↗</a></small>`;const n=t.querySelector("[data-moon-geology]"),i=t.querySelector("[data-moon-opacity]"),s=t.querySelector(".moon-geology-status");let o,a,l=!1;return n.onchange=()=>{n.checked&&!o&&(s.hidden=!1,s.textContent="Loading lunar geology…",a=new Et().load(`${Lt}data/moon-geology.png`,()=>{l||(s.hidden=!0)},void 0,()=>{l||(o.removeFromParent(),o.geometry.dispose(),o.material.dispose(),a.dispose(),o=void 0,a=void 0,n.checked=!1,s.textContent="Lunar geology could not load. Turn it on to retry.")}),a.colorSpace=Zt,o=new tt(new vt(e*1.003,96,64),new qt({map:a,transparent:!0,opacity:Number(i.value),depthWrite:!1})),r.add(o)),o&&(o.visible=n.checked)},i.oninput=()=>{o&&(o.material.opacity=Number(i.value))},{dispose(){l=!0,o&&(o.removeFromParent(),o.geometry.dispose(),o.material.dispose(),a.dispose())}}}function Ic(r,e,t,{structureHost:n}={}){let i=null;const s=new tn;r.add(s);const o=new tt(new vt(e*.035,12,8),new qt({color:16765286}));o.position.copy(Un(194.6,.5,e*1.035)),s.add(o),o.visible=!1;const a=new Qt({uniforms:{opacity:{value:.85},time:{value:0}},transparent:!0,depthWrite:!1,vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p; uniform float opacity; uniform float time;
        void main(){vec3 n=normalize(p);float lon=atan(n.z,n.x);float lat=asin(n.y);
        float bands=sin(lat*22.+sin(lon*4.+time)*1.2+sin(lon*9.-lat*7.)*.4);
        float fine=sin(lon*35.+lat*31.+bands)*sin(lat*47.-lon*17.);
        vec3 c=mix(vec3(.64,.46,.24),vec3(1.,.91,.68),.55+.19*bands+.06*fine);
        gl_FragColor=vec4(c,opacity);}`}),l=new tt(new vt(e*1.055,64,32),a);s.add(l),l.visible=!1;const c=new tt(new vt(e*1.12,48,24),new Qt({vertexShader:"varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n; varying vec3 v; void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),3.);gl_FragColor=vec4(1.,.68,.25,rim*.55);}",transparent:!0,depthWrite:!1,side:Ut,blending:yn}));s.add(c),c.visible=!1;const u=[["tesserae","Tesserae","#42d987"],["rifts","Rifts","#ff7979"],["ridges","Wrinkle ridges","#8da8ff"]];let d,h,p;function v(){const b=u.map(([y])=>Number(p.querySelector(`[data-venus-structure="${y}"]`).checked));if(!h&&b.some(Boolean)){d=new Et().load(`${Lt}img/venus-structure-mask.png`);const y=new Qt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,uniforms:{mask:{value:d},enabled:{value:new z}},vertexShader:"varying vec2 mapUV; void main(){mapUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 mapUV;
                    uniform sampler2D mask;
                    uniform vec3 enabled;
                    void main(){
                        vec3 weights=texture2D(mask,mapUV).rgb*enabled;
                        float total=dot(weights,vec3(1.));
                        if(total<.02)discard;
                        vec3 color=(weights.r*vec3(.26,.85,.53)+weights.g*vec3(1.,.47,.47)+weights.b*vec3(.55,.66,1.))/total;
                        gl_FragColor=vec4(color,min(total,1.)*.78);
                    }`});h=new tt(new vt(e*1.003,128,64),y),s.add(h),l.renderOrder=1,c.renderOrder=2}h&&(h.visible=b.some(Boolean),h.material.uniforms.enabled.value.set(...b))}t.innerHTML=`<h3>Venus layers</h3>
    <label><input type="checkbox" data-venus="air"> Atmospheric glow</label>
    <label><input type="checkbox" data-venus="clouds"> Moving cloud cover</label>
    <label>Cloud opacity <input type="range" data-opacity min="0" max="1" step="0.05" value="0.85"></label>
    <small>Clouds and atmospheric glow are illustrative. Lower opacity reveals the radar-derived surface; this is a cutaway effect, not a visible-light view through Venus’s clouds. Animation speed is exaggerated.</small>
    <details class="venus-geology"><summary>Geological mapping · tesserae, rifts & ridges</summary>
      <div role="group" aria-label="Venus structural layers">
        ${u.map(([b,y,g])=>`<label><input type="checkbox" data-venus-structure="${b}"><span style="color:${g}">${y}</span></label>`).join("")}
      </div>
      <small>Switches colour the rotating globe. Overlays are approximate, extracted from the supplied map colours and reprojected onto the sphere. Turn off cloud cover for the clearest view.</small>
      <a href="${Lt}img/venus-geological-map.png" target="_blank" rel="noopener"><img src="${Lt}img/venus-geological-map.png" alt="Venus geological map: green tesserae, red rifts and blue wrinkle ridges over grayscale planetary radius" loading="lazy"></a>
      <button type="button" data-enlarge-map>⤢ Enlarge geological map</button>
      <p><span style="color:#42d987">Green: tesserae</span> · <span style="color:#ff7979">Red: rifts</span> · <span style="color:#8da8ff">Blue: wrinkle ridges</span>.</p>
      <small>Supplied geological compilation. Map credits: Ivanov & Head (1996), Price (2006), Bilotti & Suppe (1999). Grayscale: planetary radius, 6042–6064 km. Mollweide equal-area projection centred at 120°E; retained in its original projection. Click the map to open the full-resolution image and legend.</small>
    </details>
    <label><input type="checkbox" data-venus="site"> Maat Mons · gold marker</label>
    <p><a href="${Lt}files/research.html" target="_blank" rel="noopener">Explore my Venus research ↗</a></p>
    <p><a href="${Lt}img/Maat_mons_3d_2.png" target="_blank" rel="noopener">View Maat Mons visualisation ↗</a></p>
    <small>Marker: 0.5°N, 194.6°E · <a href="https://planetarynames.wr.usgs.gov/Feature/3550" target="_blank" rel="noopener">IAU / USGS Gazetteer</a>. Approximate location; clouds may obscure the surface marker.</small>`,p=t.querySelector('[aria-label="Venus structural layers"]'),p.addEventListener("change",v),n&&n.append(p);const m=(b,y)=>{i==null||i(),i=n0(b,y)};t.querySelector("[data-enlarge-map]").onclick=()=>m(`${Lt}img/venus-geological-map.png`,"Venus geological map"),t.querySelector(".venus-geology a").onclick=b=>{b.preventDefault(),m(`${Lt}img/venus-geological-map.png`,"Venus geological map")};const f=t.querySelector('a[href$="Maat_mons_3d_2.png"]');return f.onclick=b=>{b.preventDefault(),m(f.href,"Maat Mons visualisation")},t.onchange=b=>{const y=b.target.dataset.venus;y==="air"&&(c.visible=b.target.checked),y==="clouds"&&(l.visible=b.target.checked),y==="site"&&(o.visible=b.target.checked)},t.querySelector("[data-opacity]").oninput=b=>{a.uniforms.opacity.value=Number(b.target.value)},{marker:o,openSite(){m(`${Lt}img/Maat_mons_3d_2.png`,"Maat Mons visualisation")},update(b){l.rotation.y-=b*.035,a.uniforms.time.value+=b*.08},dispose(){i==null||i(),p.remove(),d==null||d.dispose(),r.remove(s),s.traverse(b=>{var y,g;(y=b.geometry)==null||y.dispose(),(g=b.material)==null||g.dispose()}),t.remove()}}}const Hl="Mostly hydrogen and helium",Wl="Hydrogen, helium and methane",Yr="No solid surface",Jr=r=>`≈ ${r} °C at 1 bar`,Ia={Sun:{kind:"G2 V main-sequence star",diameter:14e5,massLabel:"≈ 1.989 × 10³⁰ kg",rotationLabel:"≈ 25 Earth days at the equator, 36 near the poles",temperature:"≈ 5,500 °C at the photosphere",atmosphere:"Photosphere, chromosphere, transition region and corona",interior:"Fusion core, radiative zone and convection zone"},Mercury:{kind:"Rocky planet",diameter:4879,mass:.33,density:5429,gravity:3.7,orbit:88,rotation:1407.6,temperature:"≈ 167 °C mean",pressure:"Negligible",atmosphere:"Extremely thin exosphere",interior:"Silicate crust and mantle around a large metallic core"},Venus:{kind:"Rocky planet",diameter:12104,mass:4.87,density:5243,gravity:8.9,orbit:224.7,rotation:5832.5,retrograde:!0,temperature:"≈ 464 °C near the surface",pressure:"≈ 92 bar",atmosphere:"≈ 96.5% carbon dioxide and 3.5% nitrogen",interior:"Basalt at several lander sites. A silicate mantle and iron-rich core are inferred.",potential:"≈ 1,310–1,440 °C, model estimate for the source of Venera 14 basalt"},Earth:{kind:"Rocky planet",diameter:12756,mass:5.97,density:5514,gravity:9.8,orbit:365.2,rotation:23.9,temperature:"≈ 15 °C global mean",pressure:"≈ 1 bar at sea level",atmosphere:"≈ 78% nitrogen and 21% oxygen in dry air",interior:"Crust, silicate mantle, liquid outer core and solid inner core",potential:"≈ 1,300–1,400 °C for ambient mantle beneath spreading ridges"},Mars:{kind:"Rocky planet",diameter:6792,mass:.642,density:3934,gravity:3.7,orbit:687,rotation:24.6,temperature:"≈ −65 °C mean",pressure:"≈ 0.01 bar",atmosphere:"Mostly carbon dioxide",interior:"Rocky crust and mantle surrounding an iron-rich core"},Jupiter:{kind:"Gas giant",diameter:142984,mass:1898,density:1326,gravity:23.1,orbit:4331,rotation:9.9,temperature:Jr("−110"),pressure:Yr,atmosphere:Hl,interior:"Hydrogen-rich envelope with metallic hydrogen at depth and an inferred diffuse core"},Saturn:{kind:"Gas giant",diameter:120536,mass:568,density:687,gravity:9,orbit:10747,rotation:10.7,temperature:Jr("−140"),pressure:Yr,atmosphere:Hl,interior:"Hydrogen and helium envelope, metallic hydrogen at depth and a denser interior rich in rock and ice"},Uranus:{kind:"Ice giant",diameter:51118,mass:86.8,density:1270,gravity:8.7,orbit:30589,rotation:17.2,retrograde:!0,temperature:Jr("−195"),pressure:Yr,atmosphere:Wl,interior:"Models suggest a hot, dense interior rich in water, ammonia and methane around a small rocky core"},Neptune:{kind:"Ice giant",diameter:49528,mass:102,density:1638,gravity:11,orbit:59800,rotation:16.1,temperature:Jr("−200"),pressure:Yr,atmosphere:Wl,interior:"Models suggest a hot, dense interior rich in water, ammonia and methane around a rocky core"},Moon:{kind:"Rocky moon",diameter:3475,mass:.073,density:3340,gravity:1.6,orbit:27.3,primary:"Earth",rotation:655.7,temperature:"≈ −20 °C mean",pressure:"Negligible",atmosphere:"Extremely thin exosphere",interior:"Rocky crust and mantle surrounding a small metallic core"},Io:{kind:"Rocky moon",diameter:3643,mass:.0893,density:3528,gravity:1.8,orbit:1.769,primary:"Jupiter",rotation:42.5,pressure:"Extremely low",atmosphere:"Thin sulfur dioxide atmosphere",interior:"Rocky mantle with a metallic core inferred"},Europa:{kind:"Icy moon",diameter:3122,mass:.048,density:3014,gravity:1.31,orbit:3.551,primary:"Jupiter",rotation:85.2,pressure:"Negligible",atmosphere:"Very thin oxygen atmosphere",interior:"Ice shell over a likely salty ocean and rocky interior"},Callisto:{kind:"Icy moon",diameter:4821,mass:.108,density:1834,gravity:1.24,orbit:16.689,primary:"Jupiter",rotation:400.5,pressure:"Negligible",atmosphere:"Very thin atmosphere containing carbon dioxide",interior:"Rock and ice, with evidence for a possible subsurface ocean"},Ganymede:{kind:"Icy moon",diameter:5262,mass:.148,density:1942,gravity:1.43,orbit:7.156,primary:"Jupiter",rotation:171.7,pressure:"Negligible",atmosphere:"Very thin oxygen atmosphere",interior:"Ice shell, evidence for a subsurface salty ocean, rocky mantle and metallic core"}},r0={Mercury:[[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593],[37e-8,1906e-8,-.00594749,149472.67411175,.16047689,-.12534081]],Venus:[[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255],[39e-7,-4107e-8,-7889e-7,58517.81538729,.00268329,-.27769418]],Earth:[[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0],[562e-8,-4392e-8,-.01294668,35999.37244981,.32327364,0]],Mars:[[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891],[1847e-8,7882e-8,-.00813131,19140.30268499,.44441088,-.29257343]],Jupiter:[[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909],[-11607e-8,-13253e-8,-.00183714,3034.74612775,.21252668,.20469106]],Saturn:[[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448],[-.0012506,-50991e-8,.00193609,1222.49362201,-.41897216,-.28867794]],Uranus:[[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503],[-.00196176,-4397e-8,-.00242939,428.48202785,.40805281,.04240589]],Neptune:[[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574],[26291e-8,5105e-8,35372e-8,218.45945325,-.32241464,-.00508664]]},Zr=Math.PI/180,s0=864e5,a0="1800-01-01",o0="2050-12-31";function l0(r,e,t){const[n,i]=r0[r],s=(e-Date.UTC(2e3,0,1,12))/(s0*36525),[,o,a,l,c,u]=n.map((b,y)=>b+s*i[y]),d=(l-c)%360*Zr;let h=d;for(let b=0;b<6;b++)h-=(h-o*Math.sin(h)-d)/(1-o*Math.cos(h));const p=(c-u)*Zr,v=a*Zr,m=u*Zr;function f(b){const y=t*(Math.cos(b)-o),g=t*Math.sqrt(1-o**2)*Math.sin(b),x=Math.cos(p)*y-Math.sin(p)*g,w=Math.sin(p)*y+Math.cos(p)*g;return[Math.cos(m)*x-Math.sin(m)*w*Math.cos(v),w*Math.sin(v),Math.sin(m)*x+Math.cos(m)*w*Math.cos(v)]}return{position:f(h),point:f}}const Kr=[{id:"ZRXG1nGyR-E",title:"Etna Flank collapse, and strain localisation modelling",category:"Earth"},{id:"_9DdnCVL5is",title:"EGU2026: Earth-Rodinia 1Ga, Continents 2GPa, Mantle C20MPa, Fcoef 0.03, no plate boundaries",category:"Earth"},{id:"KOau3vXb5KE",title:"EGU2026: Earth-Rodinia 1Ga, Continents 2GPa, Mantle C20MPa, Fcoef0.03",category:"Earth"},{id:"PgrQWbndY54",title:"EGU2026: Earth-Rodinia 1Ga, Continents 2GPa, Mantle C20MPa, Fcoef 0.05 (150My) to 0.03 (250My)",category:"Earth"},{id:"aYYamgdyR_4",title:"EGU2025 : Venus, Mantle C10MPa f05",category:"Venus"},{id:"qflNj0xXz9Q",title:"EGU2025 : Venus, Mantle C10MPa f01",category:"Venus"},{id:"e8Qx6NY4p9A",title:"EGU2025 : Venus, Mantle C10MPa f05 to f01 using strain rate weakening",category:"Venus"},{id:"cXiRSqr6X_I",title:"EGU2025 : Rodinia, continents 2GPa, Mantle C10MPa f005",category:"Earth"},{id:"Jy9A1wQAeO0",title:"EGU2025 : Rodinia, continents 2GPa, Mantle C20MPa f003",category:"Earth"},{id:"rlSMXNBrF5w",title:"Geodynamic World Builder logo built with Gplates and the Geodynamic World Builder",category:"Methods"},{id:"PfKEuJMkuV8",title:"Shrinking spherical shell with global ref level 1, timestep between refinement = 0 Normal projection",category:"Methods"},{id:"xMQs2K0hdZ8",title:"Shrinking spherical shell with global refinement level 1, timestep between refinement = 0",category:"Methods"},{id:"rXHt5qS6Vww",title:"Shrinking spherical shell with global refinement level 0",category:"Methods"},{id:"b1IzhLPSi9w",title:"Shrinking spherical shell with global refinement level 2",category:"Methods"},{id:"P2cjp4ToBVw",title:"Shrinking spherical shell",category:"Methods"},{id:"8ibbW8hDjAs",title:"Rodinia, continents 2GPa, Mantle C10MPa f005 LR",category:"Earth"},{id:"eszdcOUHwbY",title:"Rodinia 1Ga, continents 2GPa, Mantle C20MPa f003 LR",category:"Earth"},{id:"_6RaNKX4Dss",title:"Pokescape - ASPECT geodynamics",category:"Methods"},{id:"DCoZ0RLmczw",title:"flat subduction",category:"Earth"},{id:"7YxtL2Dl9H0",title:"Mantle subduction",category:"Earth"},{id:"8XRO73jUUy4",title:"Normal subduction",category:"Earth"},{id:"75qr-J6KyNs",title:"Climatic subduction model",category:"Earth"},{id:"bgVbXprFRz0",title:"Flat slab subduction in Central Andes",category:"Earth"},{id:"NUZhV8nhkvA",title:"Coupled surface processes and self-consistent subduction",category:"Earth"},{id:"s8XwowwDJr8",title:"Drunken sailor",category:"Other"},{id:"hIgAxBFkrts",title:"Madam Tussauds Museum - Amsterdam",category:"Other"},{id:"JYl-j9DUfiE",title:"Travel - Amsterdam",category:"Other"},{id:"wBZcnemYp-k",title:"Plateau de Gergovie",category:"Field trips"},{id:"fPLnFZ_Xqtg",title:"Boudes - Cheminées des Fées",category:"Field trips"},{id:"EJ6xAQKMwWU",title:"Vichy & Cusset 2018",category:"Other"},{id:"-eZpdjp-VLI",title:"Anomalie magnetique en Asie",category:"Earth"},{id:"gasdl6VX7Ek",title:"Un océan entre la Sibérie et la Mongolie",category:"Earth"},{id:"hX81h_6T3p0",title:"After effect - doigts lasers",category:"Other"},{id:"1_3yzDBp9-E",title:"Dynamique de la terre",category:"Earth"},{id:"6_GMBzJM8jg",title:"Subduction experiment",category:"Earth"},{id:"k3LB0-cpJAc",title:"Dingle peninsula summer 2014",category:"Field trips"},{id:"Q__IvmhkFFo",title:"Isle of Mull UCC Geology 2014",category:"Field trips"},{id:"yp0Bpf8drek",title:"Ballades Géologiques compilées 1 2012",category:"Field trips"},{id:"_Tu1mqJ0pRY",title:"Stage de terrain de Géologie L2 Lille 1 2013",category:"Field trips"}];function zc(r="All"){const e=document.activeElement,t=document.createElement("dialog");t.className="research-video-gallery",t.setAttribute("aria-label",r==="All"?"Research video library":`${r} video library`),t.innerHTML=`<header><h2>Video library · ${Kr.length} videos</h2><button type="button" data-close>Close ×</button></header>
 <p>Public channel videos · indexed 9 December 2026. <a href="https://www.youtube.com/@MichaPons/videos" target="_blank" rel="noopener">Latest uploads on YouTube ↗</a></p>
 <div class="video-filters"><label>Search videos <input type="search" placeholder="Search titles…"></label><label>Category <select>${["All","Earth","Venus","Methods","Field trips","Other"].map(u=>`<option>${u}</option>`).join("")}</select></label></div>
 <div class="library-player" hidden></div><p class="video-count" role="status"></p><div class="video-results"></div>`;const n=t.querySelector("select"),i=t.querySelector("input"),s=t.querySelector(".video-results"),o=t.querySelector(".library-player");n.value=r;function a(u){o.replaceChildren(),o.hidden=!1;const d=document.createElement("h3");d.textContent=u.title;const h=document.createElement("iframe");h.src=`https://www.youtube-nocookie.com/embed/${u.id}`,h.title=u.title,h.allow="encrypted-media; picture-in-picture; fullscreen",h.allowFullscreen=!0;const p=document.createElement("a");p.href=`https://www.youtube.com/watch?v=${u.id}`,p.target="_blank",p.rel="noopener",p.textContent="Watch on YouTube ↗";const v=document.createElement("button");v.type="button",v.textContent="Close player",v.onclick=()=>{o.replaceChildren(),o.hidden=!0},o.append(d,h,p,v),o.scrollIntoView({block:"start",behavior:"smooth"})}function l(){const u=Kr.filter(d=>(n.value==="All"||d.category===n.value)&&d.title.toLowerCase().includes(i.value.toLowerCase()));t.querySelector("h2").textContent=n.value==="All"?`Video library · ${Kr.length} videos`:`${n.value} videos`,s.replaceChildren(),t.querySelector(".video-count").textContent=`${u.length} of ${Kr.length} videos`;for(const d of u){const h=document.createElement("article"),p=document.createElement("button");p.type="button",p.setAttribute("aria-label",`Play ${d.title}`);const v=document.createElement("img");v.src=`https://i.ytimg.com/vi/${d.id}/hqdefault.jpg`,v.alt="",v.loading="lazy";const m=document.createElement("span");m.textContent=`▶ ${d.title}`,p.append(v,m),p.onclick=()=>a(d);const f=document.createElement("small");f.textContent=d.category,h.append(p,f),s.append(h)}}i.oninput=l,n.onchange=l;const c=()=>{t.close(),t.remove(),e!=null&&e.isConnected&&e.focus()};return t.querySelector("[data-close]").onclick=c,t.oncancel=u=>{u.preventDefault(),c()},document.body.append(t),l(),t.showModal(),c}const ql={type:"change"},ma={type:"start"},$l={type:"end"};class Es extends ui{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:fi.ROTATE,MIDDLE:fi.DOLLY,RIGHT:fi.PAN},this.touches={ONE:pi.ROTATE,TWO:pi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(k){k.addEventListener("keydown",Oe),this._domElementKeyEvents=k},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Oe),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(ql),n.update(),s=i.NONE},this.update=function(){const k=new z,ie=new li().setFromUnitVectors(e.up,new z(0,1,0)),Z=ie.clone().invert(),Pe=new z,Ae=new li,De=2*Math.PI;return function(){const Ie=n.object.position;k.copy(Ie).sub(n.target),k.applyQuaternion(ie),a.setFromVector3(k),n.autoRotate&&s===i.NONE&&E(L()),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let qe=n.minAzimuthAngle,it=n.maxAzimuthAngle;return isFinite(qe)&&isFinite(it)&&(qe<-Math.PI?qe+=De:qe>Math.PI&&(qe-=De),it<-Math.PI?it+=De:it>Math.PI&&(it-=De),qe<=it?a.theta=Math.max(qe,Math.min(it,a.theta)):a.theta=a.theta>(qe+it)/2?Math.max(qe,a.theta):Math.min(it,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),a.radius*=c,a.radius=Math.max(n.minDistance,Math.min(n.maxDistance,a.radius)),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),k.setFromSpherical(a),k.applyQuaternion(Z),Ie.copy(n.target).add(k),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),u.set(0,0,0)),c=1,d||Pe.distanceToSquared(n.object.position)>o||8*(1-Ae.dot(n.object.quaternion))>o?(n.dispatchEvent(ql),Pe.copy(n.object.position),Ae.copy(n.object.quaternion),d=!1,!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",S),n.domElement.removeEventListener("pointerdown",we),n.domElement.removeEventListener("pointercancel",ue),n.domElement.removeEventListener("wheel",fe),n.domElement.removeEventListener("pointermove",ce),n.domElement.removeEventListener("pointerup",ue),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",Oe),n._domElementKeyEvents=null)};const n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let s=i.NONE;const o=1e-6,a=new Al,l=new Al;let c=1;const u=new z;let d=!1;const h=new Te,p=new Te,v=new Te,m=new Te,f=new Te,b=new Te,y=new Te,g=new Te,x=new Te,w=[],M={};function L(){return 2*Math.PI/60/60*n.autoRotateSpeed}function _(){return Math.pow(.95,n.zoomSpeed)}function E(k){l.theta-=k}function A(k){l.phi-=k}const P=function(){const k=new z;return function(Z,Pe){k.setFromMatrixColumn(Pe,0),k.multiplyScalar(-Z),u.add(k)}}(),F=function(){const k=new z;return function(Z,Pe){n.screenSpacePanning===!0?k.setFromMatrixColumn(Pe,1):(k.setFromMatrixColumn(Pe,0),k.crossVectors(n.object.up,k)),k.multiplyScalar(Z),u.add(k)}}(),I=function(){const k=new z;return function(Z,Pe){const Ae=n.domElement;if(n.object.isPerspectiveCamera){const De=n.object.position;k.copy(De).sub(n.target);let Fe=k.length();Fe*=Math.tan(n.object.fov/2*Math.PI/180),P(2*Z*Fe/Ae.clientHeight,n.object.matrix),F(2*Pe*Fe/Ae.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(P(Z*(n.object.right-n.object.left)/n.object.zoom/Ae.clientWidth,n.object.matrix),F(Pe*(n.object.top-n.object.bottom)/n.object.zoom/Ae.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function D(k){n.object.isPerspectiveCamera?c/=k:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom*k)),n.object.updateProjectionMatrix(),d=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function U(k){n.object.isPerspectiveCamera?c*=k:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/k)),n.object.updateProjectionMatrix(),d=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function $(k){h.set(k.clientX,k.clientY)}function W(k){y.set(k.clientX,k.clientY)}function j(k){m.set(k.clientX,k.clientY)}function ee(k){p.set(k.clientX,k.clientY),v.subVectors(p,h).multiplyScalar(n.rotateSpeed);const ie=n.domElement;E(2*Math.PI*v.x/ie.clientHeight),A(2*Math.PI*v.y/ie.clientHeight),h.copy(p),n.update()}function le(k){g.set(k.clientX,k.clientY),x.subVectors(g,y),x.y>0?D(_()):x.y<0&&U(_()),y.copy(g),n.update()}function q(k){f.set(k.clientX,k.clientY),b.subVectors(f,m).multiplyScalar(n.panSpeed),I(b.x,b.y),m.copy(f),n.update()}function Y(k){k.deltaY<0?U(_()):k.deltaY>0&&D(_()),n.update()}function ae(k){let ie=!1;switch(k.code){case n.keys.UP:k.ctrlKey||k.metaKey||k.shiftKey?A(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):I(0,n.keyPanSpeed),ie=!0;break;case n.keys.BOTTOM:k.ctrlKey||k.metaKey||k.shiftKey?A(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):I(0,-n.keyPanSpeed),ie=!0;break;case n.keys.LEFT:k.ctrlKey||k.metaKey||k.shiftKey?E(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):I(n.keyPanSpeed,0),ie=!0;break;case n.keys.RIGHT:k.ctrlKey||k.metaKey||k.shiftKey?E(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):I(-n.keyPanSpeed,0),ie=!0;break}ie&&(k.preventDefault(),n.update())}function J(){if(w.length===1)h.set(w[0].pageX,w[0].pageY);else{const k=.5*(w[0].pageX+w[1].pageX),ie=.5*(w[0].pageY+w[1].pageY);h.set(k,ie)}}function se(){if(w.length===1)m.set(w[0].pageX,w[0].pageY);else{const k=.5*(w[0].pageX+w[1].pageX),ie=.5*(w[0].pageY+w[1].pageY);m.set(k,ie)}}function O(){const k=w[0].pageX-w[1].pageX,ie=w[0].pageY-w[1].pageY,Z=Math.sqrt(k*k+ie*ie);y.set(0,Z)}function be(){n.enableZoom&&O(),n.enablePan&&se()}function ge(){n.enableZoom&&O(),n.enableRotate&&J()}function Me(k){if(w.length==1)p.set(k.pageX,k.pageY);else{const Z=ye(k),Pe=.5*(k.pageX+Z.x),Ae=.5*(k.pageY+Z.y);p.set(Pe,Ae)}v.subVectors(p,h).multiplyScalar(n.rotateSpeed);const ie=n.domElement;E(2*Math.PI*v.x/ie.clientHeight),A(2*Math.PI*v.y/ie.clientHeight),h.copy(p)}function me(k){if(w.length===1)f.set(k.pageX,k.pageY);else{const ie=ye(k),Z=.5*(k.pageX+ie.x),Pe=.5*(k.pageY+ie.y);f.set(Z,Pe)}b.subVectors(f,m).multiplyScalar(n.panSpeed),I(b.x,b.y),m.copy(f)}function Ue(k){const ie=ye(k),Z=k.pageX-ie.x,Pe=k.pageY-ie.y,Ae=Math.sqrt(Z*Z+Pe*Pe);g.set(0,Ae),x.set(0,Math.pow(g.y/y.y,n.zoomSpeed)),D(x.y),y.copy(g)}function Q(k){n.enableZoom&&Ue(k),n.enablePan&&me(k)}function re(k){n.enableZoom&&Ue(k),n.enableRotate&&Me(k)}function we(k){n.enabled!==!1&&(w.length===0&&(n.domElement.setPointerCapture(k.pointerId),n.domElement.addEventListener("pointermove",ce),n.domElement.addEventListener("pointerup",ue)),B(k),k.pointerType==="touch"?Ce(k):Le(k))}function ce(k){n.enabled!==!1&&(k.pointerType==="touch"?C(k):ve(k))}function ue(k){he(k),w.length===0&&(n.domElement.releasePointerCapture(k.pointerId),n.domElement.removeEventListener("pointermove",ce),n.domElement.removeEventListener("pointerup",ue)),n.dispatchEvent($l),s=i.NONE}function Le(k){let ie;switch(k.button){case 0:ie=n.mouseButtons.LEFT;break;case 1:ie=n.mouseButtons.MIDDLE;break;case 2:ie=n.mouseButtons.RIGHT;break;default:ie=-1}switch(ie){case fi.DOLLY:if(n.enableZoom===!1)return;W(k),s=i.DOLLY;break;case fi.ROTATE:if(k.ctrlKey||k.metaKey||k.shiftKey){if(n.enablePan===!1)return;j(k),s=i.PAN}else{if(n.enableRotate===!1)return;$(k),s=i.ROTATE}break;case fi.PAN:if(k.ctrlKey||k.metaKey||k.shiftKey){if(n.enableRotate===!1)return;$(k),s=i.ROTATE}else{if(n.enablePan===!1)return;j(k),s=i.PAN}break;default:s=i.NONE}s!==i.NONE&&n.dispatchEvent(ma)}function ve(k){switch(s){case i.ROTATE:if(n.enableRotate===!1)return;ee(k);break;case i.DOLLY:if(n.enableZoom===!1)return;le(k);break;case i.PAN:if(n.enablePan===!1)return;q(k);break}}function fe(k){n.enabled===!1||n.enableZoom===!1||s!==i.NONE||(k.preventDefault(),n.dispatchEvent(ma),Y(k),n.dispatchEvent($l))}function Oe(k){n.enabled===!1||n.enablePan===!1||ae(k)}function Ce(k){switch(de(k),w.length){case 1:switch(n.touches.ONE){case pi.ROTATE:if(n.enableRotate===!1)return;J(),s=i.TOUCH_ROTATE;break;case pi.PAN:if(n.enablePan===!1)return;se(),s=i.TOUCH_PAN;break;default:s=i.NONE}break;case 2:switch(n.touches.TWO){case pi.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;be(),s=i.TOUCH_DOLLY_PAN;break;case pi.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ge(),s=i.TOUCH_DOLLY_ROTATE;break;default:s=i.NONE}break;default:s=i.NONE}s!==i.NONE&&n.dispatchEvent(ma)}function C(k){switch(de(k),s){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;Me(k),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;me(k),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Q(k),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;re(k),n.update();break;default:s=i.NONE}}function S(k){n.enabled!==!1&&k.preventDefault()}function B(k){w.push(k)}function he(k){delete M[k.pointerId];for(let ie=0;ie<w.length;ie++)if(w[ie].pointerId==k.pointerId){w.splice(ie,1);return}}function de(k){let ie=M[k.pointerId];ie===void 0&&(ie=new Te,M[k.pointerId]=ie),ie.set(k.pageX,k.pageY)}function ye(k){const ie=k.pointerId===w[0].pointerId?w[1]:w[0];return M[ie.pointerId]}n.domElement.addEventListener("contextmenu",S),n.domElement.addEventListener("pointerdown",we),n.domElement.addEventListener("pointercancel",ue),n.domElement.addEventListener("wheel",fe,{passive:!1}),this.update()}}const Jn=new Intl.NumberFormat("en",{maximumFractionDigits:3}),jl=[["Body type",r=>r.kind],["Diameter (km)",r=>Jn.format(r.diameter)],["Mass (10²⁴ kg)",r=>Jn.format(r.mass)],["Mean density (kg/m³)",r=>Jn.format(r.density)],["Gravity (m/s²)",r=>Jn.format(r.gravity)],["Orbital period (Earth days)",r=>`${Jn.format(r.orbit)} · around ${r.primary??"the Sun"}`],["Rotation period (hours)",r=>`${Jn.format(r.rotation)}${r.retrograde?" · retrograde":""}`],["Temperature",r=>r.temperature??"—"],["Surface pressure",r=>r.pressure],["Atmosphere",r=>r.atmosphere],["Interior",r=>r.interior]],kc={Earth:{source:"Dziewonski & Anderson (1981), PREM",url:"https://doi.org/10.1016/0031-9201(81)90046-7",note:"Seismic reference model. The crust varies locally. PREM includes a 3 km ocean layer.",layers:[["Ocean",6371,"#76d7ef"],["Crust",6368,"#edc18a"],["Mantle",6346.6,"#cc7150"],["Liquid outer core",3480,"#f0ad42"],["Solid inner core",1221.5,"#fff0a2"]]},Venus:{source:"Margot et al. (2021)",url:"https://doi.org/10.1038/s41550-021-01339-7",note:"Two-layer estimate. Core radius uncertainty exceeds 500 km. The outer layer includes the crust.",layers:[["Mantle and crust",6052,"#cc7150"],["Core",3500,"#f0ad42"]]},Ganymede:{source:"Hay et al. (2022), Table 1",url:"https://doi.org/10.1029/2021JE007064",note:"Illustrative model. The study varies how the 250 km outer layer is split between ice and liquid water. This example assigns 100 km to ice.",layers:[["Ice shell",2638,"#afecff"],["Liquid ocean",2538,"#367fc4"],["High-pressure ice",2388,"#86b8ef"],["Rocky mantle",1745,"#cc7150"],["Core",710,"#f0ad42"]]}};function c0(r){const e=kc[r];if(!e)return'<p class="comparison-help">A quantitative interior profile is currently available for Earth, Venus and Ganymede.</p>';const t=e.layers.map(([n,i,s],o)=>{var c;const a=((c=e.layers[o+1])==null?void 0:c[1])??0,l=Jn.format(Number((i-a).toFixed(1)));return`<li><span class="interior-swatch" style="background:${s}"></span><span>${n}</span>
            <strong>${r==="Earth"?"":"≈ "}${l} km${a===0?" radius":""}</strong></li>`}).join("");return`<ul class="interior-values" aria-label="${r} layer thicknesses from surface to centre">${t}</ul>
        <p class="comparison-help">${e.note}</p>
        <a class="interior-source" href="${e.url}" target="_blank" rel="noopener noreferrer">${e.source} ↗</a>`}function u0({host:r,bodies:e,planets:t,videos:n,selection:i=["Earth","Venus"]}){const s=t.filter(({name:x})=>{var w;return(w=Ia[x])==null?void 0:w.orbit}),o=document.createElement("div");o.id="planet-comparison",o.innerHTML=`
        <div class="comparison-actions">
            <button type="button" class="comparison-videos">Browse research videos ▶</button>
            <button type="button" class="comparison-interior-toggle" aria-pressed="false">Show interiors</button>
            <button type="button" class="comparison-spin" aria-pressed="false">Pause rotation</button>
        </div>
        <p class="comparison-help comparison-interior-help" hidden>Drag to turn either half-globe. The cutaways share a scale at their initial zoom. Values give radial thickness in kilometres, with radius used for the innermost layer.</p>
        <p class="comparison-help comparison-surface-help">Drag to rotate and scroll to zoom. The globes are shown at the same display size.</p>
        <div class="comparison-grid"></div>
        <section class="comparison-facts" aria-labelledby="comparison-facts-heading">
            <h3 id="comparison-facts-heading">Planetary facts</h3>
            <table aria-labelledby="comparison-facts-heading"></table>
            <p class="comparison-help">Diameters are equatorial, except Ganymede’s mean diameter. Giant-planet temperatures refer to the 1-bar level.</p>
            <p class="comparison-help">
                <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" target="_blank" rel="noopener">NASA planetary fact sheet</a> ·
                <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/planetfact_notes.html" target="_blank" rel="noopener">Measurement conventions</a> ·
                <a href="https://science.nasa.gov/solar-system/planets/" target="_blank" rel="noopener">NASA planet profiles</a> ·
                <a href="https://ssd.jpl.nasa.gov/sats/phys_par/" target="_blank" rel="noopener">JPL moon parameters</a> ·
                <a href="https://ssd.jpl.nasa.gov/sats/elem/sep.html" target="_blank" rel="noopener">JPL moon orbits</a> ·
                <a href="https://science.nasa.gov/jupiter/jupiter-moons/ganymede/facts/" target="_blank" rel="noopener">NASA Ganymede profile</a>
                <span class="comparison-mantle-sources" hidden> · <a href="https://doi.org/10.1016/j.icarus.2016.05.014" target="_blank" rel="noopener">Venus mantle estimate</a></span>
            </p>
        </section>
        <div class="comparison-grid comparison-research-grid"></div>`,r.appendChild(o);const a=o.querySelector(".comparison-grid"),l=o.querySelector(".comparison-research-grid");let c=!0,u=!1,d,h;function p(x){h==null||h(),h=zc(x)}o.querySelector(".comparison-videos").onclick=()=>p();function v(){const[x,w]=i.map(_=>Ia[_]),L=!!(x.potential||w.potential)?[...jl,["Mantle potential temperature",_=>_.potential??"—"]]:jl;o.querySelector("table").innerHTML=`
            <thead><tr><th scope="col">Property</th><th scope="col">${i[0]}</th><th scope="col">${i[1]}</th></tr></thead>
            <tbody>${L.map(([_,E])=>`<tr><th scope="row">${_}</th><td>${E(x)}</td><td>${E(w)}</td></tr>`).join("")}</tbody>`,o.querySelector(".comparison-mantle-sources").hidden=!i.includes("Venus")}function m(x){const w=document.createElement("article");w.className="comparison-card",w.innerHTML=`
            <label class="comparison-picker">${x?"Right body":"Left body"}
                <select>${s.map(({name:J})=>`<option>${J}</option>`).join("")}</select>
            </label>
            <div class="comparison-globe"></div>
            <div class="comparison-interior" hidden></div>`,a.appendChild(w);const M=w.querySelector("select"),L=w.querySelector(".comparison-globe"),_=w.querySelector(".comparison-interior"),E=new xs,A=new Wt(40,1,.01,100),P=new xr({antialias:!0,alpha:!0});P.setPixelRatio(Math.min(devicePixelRatio,2)),P.outputColorSpace=Zt,L.appendChild(P.domElement);const F=new tt(new vt(1,128,64));E.add(F,new Ss(16777215,.65));const I=new tn;E.add(I);function D(){for(const J of[...I.children])J.geometry.dispose(),J.material.dispose(),J.removeFromParent()}function U(J){D();const se=kc[J];if(!se)return;const O=new vt(se.layers[0][1]/6371,96,48,Math.PI,Math.PI);I.add(new tt(O,F.material.clone())),se.layers.forEach(([,be,ge],Me)=>{var re;const me=((re=se.layers[Me+1])==null?void 0:re[1])??0,Ue=be/6371,Q=me?new _s(me/6371,Ue,96):new ja(Ue,96);I.add(new tt(Q,new qt({color:ge,side:Pn})))})}const $=new zg(16777215,.85);$.position.set(-3,2,4),E.add($);const W=new Es(A,P.domElement);W.enableDamping=!0,W.enablePan=!1,W.minDistance=1.7,W.maxDistance=7,W.autoRotateSpeed=.35,W.autoRotate=c;const j=document.createElement("section");j.className="comparison-card comparison-research",l.appendChild(j);let ee;function le(J){F.visible=!J,I.visible=J,L.hidden=J&&I.children.length===0,_.hidden=!J,W.autoRotate=!J&&c,A.position.set(0,0,3.7),W.update(),P.domElement.setAttribute("aria-label",`${M.value} ${J?"cutaway":"globe"}: drag to rotate and scroll to zoom`)}function q(){const J=M.value;i[x]=J,_.innerHTML=c0(J),ee==null||ee.dispose(),F.material.dispose(),F.material=e[t.findIndex(O=>O.name===J)].material.clone(),F.material.displacementMap&&(F.material.displacementScale=.045),F.material.bumpMap&&(F.material.bumpScale=.012),U(J),le(u),L.setAttribute("aria-label",`Interactive ${J} view`);const se=n[J];if(j.hidden=!se&&J!=="Ganymede",j.replaceChildren(),se?(j.innerHTML=`<h4>My ${J} models</h4>
                    <button type="button" class="planet-video-list">Browse ${J} videos ▶</button>
                    <p>${se.text}</p>
                    <div class="comparison-video"><button type="button" aria-label="Play ${J} comparison video"><img src="https://i.ytimg.com/vi/${se.id}/hqdefault.jpg" alt="" loading="lazy"><span>▶ Watch model video</span></button></div>
                    <small>${se.caption}</small>
                    <p><a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${se.id}">Watch on YouTube ↗</a> · <a target="_blank" rel="noopener" href="files/model_gallery.html">Model gallery ↗</a></p>`,j.querySelector(".planet-video-list").onclick=()=>p(J),j.querySelector(".comparison-video button").onclick=()=>{const O=document.createElement("iframe");O.src=`https://www.youtube-nocookie.com/embed/${se.id}`,O.title=se.title,O.allow="encrypted-media; picture-in-picture; fullscreen",O.allowFullscreen=!0,j.querySelector(".comparison-video").replaceChildren(O)}):J==="Ganymede"&&(j.innerHTML='<h4>Ganymede research</h4><p>Fault networks and grooved terrain · work in progress with Gianluca Frasca, Sascha Brune, and Pauline Gayrin</p><p><a href="/website_MP/ganymede/interactive.html" target="_blank" rel="noopener">Interactive FATbox viewer ↗</a> · <a href="/website_MP/files/ganymede.html">Ganymede project page ↗</a></p>'),ee=null,J==="Earth"||J==="Venus"){const O=document.createElement("div");j.appendChild(O),ee=J==="Earth"?Ja(F,1,O):Ic(F,1,O,{structureHost:w})}v()}const Y=new ResizeObserver(()=>{const J=L.clientWidth,se=L.clientHeight;!J||!se||(P.setSize(J,se),A.aspect=J/se,A.updateProjectionMatrix())});Y.observe(L);let ae;return P.domElement.onpointerdown=J=>{ae=[J.clientX,J.clientY]},P.domElement.onpointerup=J=>{if(u||!ee||!ae||Math.hypot(J.clientX-ae[0],J.clientY-ae[1])>6)return;const se=P.domElement.getBoundingClientRect(),O=new Ms;O.setFromCamera(new Te((J.clientX-se.left)/se.width*2-1,1-(J.clientY-se.top)/se.height*2),A);const be=O.intersectObject(F,!1)[0],ge=(ee.sites||[ee]).filter(me=>me.marker.visible&&me.marker.parent.visible),Me=O.intersectObjects(ge.map(me=>me.marker),!1)[0];Me&&(!be||Me.distance<be.distance)&&ge.find(me=>me.marker===Me.object).openSite()},M.value=i[x],M.onchange=q,q(),{controls:W,showInterior:le,update(J){c&&!u&&(ee==null||ee.update(J)),W.update(),L.hidden||P.render(E,A)},dispose(){Y.disconnect(),ee==null||ee.dispose(),W.dispose(),D(),F.geometry.dispose(),F.material.dispose(),P.dispose(),P.forceContextLoss()}}}const f=[m(0),m(1)];o.querySelector(".comparison-spin").onclick=x=>{c=!c;for(const w of f)w.controls.autoRotate=c;x.currentTarget.textContent=c?"Pause rotation":"Resume rotation",x.currentTarget.setAttribute("aria-pressed",String(!c))};const b=o.querySelector(".comparison-spin");o.querySelector(".comparison-interior-toggle").onclick=x=>{u=!u;for(const w of f)w.showInterior(u);b.hidden=u,o.querySelector(".comparison-surface-help").hidden=u,o.querySelector(".comparison-interior-help").hidden=!u,x.currentTarget.textContent=u?"Show surfaces":"Show interiors",x.currentTarget.setAttribute("aria-pressed",String(u))};const y=new Ya;function g(){const x=Math.min(y.getDelta(),.1);for(const w of f)w.update(x);d=requestAnimationFrame(g)}return g(),()=>{cancelAnimationFrame(d),h==null||h();for(const x of f)x.dispose();o.remove()}}function d0({Vector3:r,planets:e,bodies:t,camera:n,controls:i,lifetime:s}){const o=Cc({id:"solar-explorer",label:"Solar System windows",panels:[{key:"planets",label:"Planets",title:"Explore the Solar System",side:"layers"},{key:"details",label:"Details",title:"Planet details"},{key:"compare",label:"Compare",title:"Planet comparison"}],actions:[{key:"work",label:"Work",title:"Explore my research"},{key:"pause",label:"Pause",title:"Pause Solar System motion"},{key:"videos",label:"Videos",title:"Browse research videos"}],clearLabel:"Clear",clearTitle:"Hide Solar System windows"}),a=o.root,l=["Earth","Venus","Ganymede"],c=document.createElement("details");c.className="solar-work-menu",c.innerHTML=`<summary>Work</summary>
        <div class="solar-work-links" role="group" aria-label="Research destinations">
            ${l.map(S=>`<button type="button" data-work-body="${S}" aria-pressed="false">${S}</button>`).join("")}
        </div>`,a.querySelector('[data-action="work"]').replaceWith(c);const u=Array.from(c.querySelectorAll("button")),{planets:d,details:h,compare:p}=o.panels;d.body.innerHTML=`
        <label for="solar-planet">Choose a planet, moon or the Sun</label>
        <select id="solar-planet"><option value="overview">Whole Solar System</option>${e.map((S,B)=>`<option value="${B}">${S.name}</option>`).join("")}</select>
        <label class="solar-check"><input id="solar-follow" type="checkbox" checked> Follow selected body</label>
        <p id="solar-selection-status" role="status">Overview · drag to rotate, scroll to zoom.</p>
        <div class="solar-actions"><button type="button" id="solar-overview">Reset overview</button></div>
        <label class="solar-check"><input id="solar-orbits" type="checkbox" checked> Show orbit paths</label>
        <label class="solar-check"><input id="solar-labels" type="checkbox" checked> Show body labels</label>
        <div class="solar-time-controls">
            <label for="solar-speed">Animation speed <output id="solar-speed-value" for="solar-speed">1×</output></label>
            <input id="solar-speed" type="range" min=".25" max="5" step=".25" value="1">
            <label for="solar-date">Planet positions on a date (UTC)</label>
            <input id="solar-date" type="date" min="${a0}" max="${o0}">
            <div class="solar-actions">
                <button type="button" id="solar-date-today">Today</button>
                <button type="button" id="solar-date-clear" disabled>Resume illustrative orbits</button>
            </div>
            <p id="solar-date-status" class="solar-scale-note" role="status" hidden></p>
            <small class="solar-scale-note">Display sizes and distances are illustrative. The date uses approximate positions for the eight planets. Moon positions remain illustrative.
              <a href="https://ssd.jpl.nasa.gov/planets/approx_pos.html" target="_blank" rel="noopener noreferrer">NASA/JPL orbital model ↗</a>
            </small>
        </div>
      `,h.body.innerHTML=`
        <h3 id="solar-body-name"></h3>
        <a class="solar-viewer-link" href="/website_MP/ganymede/interactive.html" target="_blank" rel="noopener" hidden>
            Open interactive FATbox viewer <span aria-hidden="true">↗</span>
        </a>
        <details id="solar-surface-layers">
            <summary>Surface layers</summary>
            <section id="solar-science" hidden></section>
            <section id="solar-venus-science" hidden></section>
            <section id="solar-moon-science" hidden></section>
        </details>
        <section id="solar-facts" aria-label="Body facts" hidden></section>
        <p id="solar-description"></p>
        <section id="solar-jupiter-moons" hidden>
            <h3>Galilean moons</h3>
            <div class="solar-actions">
                ${e.filter(S=>S.parent==="Jupiter").map(({name:S})=>`<button type="button" data-jupiter-moon="${S}" aria-pressed="false">${S}</button>`).join("")}
            </div>
        </section>
        <p id="solar-share" hidden><a>Direct link to this view ↗</a></p>
        <section id="solar-research" aria-label="Research on the selected body"></section>
        <a class="solar-channel" href="https://www.youtube.com/@MichaPons/" target="_blank" rel="noopener noreferrer">More models on my YouTube channel ↗</a>
      `,s.own(o.dispose);const v=a.querySelector("#solar-planet"),m=a.querySelector("#solar-follow"),f=a.querySelector("#solar-selection-status"),b=a.querySelector("#solar-research"),y=a.querySelector("#solar-description"),g=a.querySelector("#solar-facts"),x=a.querySelector(".solar-viewer-link"),w=a.querySelector("#solar-jupiter-moons"),M=Array.from(w.querySelectorAll("button")),L=a.querySelector("#solar-share"),_=a.querySelector("#solar-speed"),E=a.querySelector("#solar-date"),A=a.querySelector("#solar-date-status"),P=a.querySelector("#solar-date-clear");let F=null;const I=a.querySelector("#solar-labels"),D=document.createElement("div");D.className="solar-body-labels",D.setAttribute("aria-hidden","true");const U=e.map(({name:S})=>{const B=document.createElement("span");return B.textContent=S,B.hidden=!0,D.append(B),B});document.body.append(D),s.own(()=>D.remove()),_.oninput=()=>{a.querySelector("#solar-speed-value").value=`${Number(_.value)}×`};function $(){const S=!!(E.value&&E.validity.valid&&Number.isFinite(E.valueAsNumber));(S||!E.value)&&(F=S?E.valueAsNumber:null),P.disabled=F===null&&!E.value,A.hidden=!E.value,A.textContent=S?`Planet positions fixed at ${E.value} UTC. Speed still controls spin and illustrative moons.`:"Choose a date from 1800 through 2050."}E.onchange=$,a.querySelector("#solar-date-today").onclick=()=>{E.value=new Date().toISOString().slice(0,10),$()},P.onclick=()=>{E.value="",$()};let W=null,j=!1,ee=null;const le=["Earth","Venus"];let q=null;a.querySelector('[data-action="videos"]').onclick=()=>{q==null||q(),q=zc(W!==null&&["Earth","Venus"].includes(e[W].name)?e[W].name:"All")},s.own(()=>q==null?void 0:q());const Y=a.querySelector("#solar-surface-layers"),ae=a.querySelector("#solar-science"),J=e.findIndex(S=>S.name==="Earth"),se=Ja(t[J],e[J].radius,ae,{atmosphereEnabled:!1,surfaceGeology:!0}),O=a.querySelector("#solar-venus-science"),be=e.findIndex(S=>S.name==="Venus"),ge=Ic(t[be],e[be].radius,O),Me=a.querySelector("#solar-moon-science"),me=e.findIndex(S=>S.name==="Moon"),Ue=i0(t[me],e[me].radius,Me);O.querySelector(".venus-geology").open=!0;const Q={Earth:ae,Venus:O,Moon:Me};s.own(()=>{ee==null||ee(),se.dispose(),ge.dispose(),Ue.dispose()});const re=new r,we=new r,ce={Earth:{id:"KOau3vXb5KE",title:"Earth–Rodinia: global geodynamic modelling",caption:"EGU2026 · Earth–Rodinia simulation. Video by Michaël Pons.",text:"Explore my numerical models of mantle circulation and the evolution of plate tectonics on Earth."},Venus:{id:"aYYamgdyR_4",title:"Venus: mantle and tectonic modelling",caption:"EGU2025 · Venus mantle simulation. Video by Michaël Pons.",text:"Explore my numerical models of Venus and comparisons with Earth’s tectonic evolution."}};function ue(S){const B=ce[S];if(a.querySelector('[data-action="videos"]').title=B?`Browse ${S} videos`:"Browse all research videos",x.hidden=S!=="Ganymede",b.replaceChildren(),S==="Ganymede"){b.innerHTML=`<h3>Ganymede · Fault networks and grooved terrain</h3>
                <p><strong>Work in progress</strong></p>
                <p>With Gianluca Frasca, Sascha Brune, and Pauline Gayrin, I am using FATbox to map and analyse fault networks in Ganymede’s grooved terrain.</p>
                <div class="solar-research-links">
                    <a href="/website_MP/files/ganymede.html">Ganymede project page ↗</a>
                    <a href="https://science.nasa.gov/svs/moon-makeover/" target="_blank" rel="noopener noreferrer">NASA / USGS geological map ↗</a>
                </div>`;return}B&&(b.innerHTML=`<h3>${S} · My research</h3><p>${B.text}</p>
          <div class="solar-video-slot"><button class="solar-video-preview" type="button" aria-label="Play ${S} research video"><img src="https://i.ytimg.com/vi/${B.id}/hqdefault.jpg" alt="Preview of Michaël Pons’s ${S} geodynamic model" loading="lazy"><span>▶ Watch model video</span></button></div>
          <p class="solar-video-caption">${B.caption}</p>
          <a href="https://www.youtube.com/watch?v=${B.id}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
          <div class="solar-research-links"><a href="files/research.html" target="_blank" rel="noopener noreferrer">Research overview ↗</a><a href="files/model_gallery.html" target="_blank" rel="noopener noreferrer">Model gallery ↗</a></div>`,b.querySelector("button").onclick=()=>{const he=document.createElement("iframe");he.src=`https://www.youtube-nocookie.com/embed/${B.id}`,he.title=B.title,he.allow="encrypted-media; picture-in-picture; fullscreen",he.allowFullscreen=!0,b.querySelector(".solar-video-slot").replaceChildren(he)})}h.onHide=()=>{var S;se.stopMedia(),b.querySelector("iframe")&&ue((S=e[W])==null?void 0:S.name)};function Le(){f.textContent=W===null?"Overview · drag to rotate, scroll to zoom.":`${m.checked?"Following":"Free view of"} ${e[W].name} · drag to rotate, scroll to zoom.`}const ve=new Intl.NumberFormat("en",{maximumFractionDigits:3});function fe(S){const B=Ia[S];if(g.hidden=!B,g.replaceChildren(),!B)return;const he=[["Type",B.kind],["Diameter",`${ve.format(B.diameter)} km`],["Mass",B.massLabel??`${ve.format(B.mass)} × 10²⁴ kg`],["Mean density",B.density&&`${ve.format(B.density)} kg/m³`],["Gravity",B.gravity&&`${ve.format(B.gravity)} m/s²`],["Orbit",B.orbit&&`${ve.format(B.orbit)} Earth days around ${B.primary??"the Sun"}`],["Rotation",B.rotationLabel??`${ve.format(B.rotation)} h${B.retrograde?" · retrograde":""}`],["Temperature",B.temperature],["Atmosphere",B.atmosphere],["Interior",B.interior]],[de,ye]=S==="Sun"?["NASA Sun facts","https://science.nasa.gov/sun/facts/"]:B.primary?["JPL moon parameters","https://ssd.jpl.nasa.gov/sats/phys_par/"]:["NASA planetary fact sheet","https://nssdc.gsfc.nasa.gov/planetary/factsheet/"];g.innerHTML=`<h4>Quick facts</h4><dl>
            ${he.filter(([,k])=>k).map(([k,ie])=>`<div><dt>${k}</dt><dd>${ie}</dd></div>`).join("")}
            </dl><small><a href="${ye}" target="_blank" rel="noopener noreferrer">${de} ↗</a></small>`}function Oe(){var he;W=v.value==="overview"?null:Number(v.value);const S=(he=e[W])==null?void 0:he.name;for(const de of u)de.setAttribute("aria-pressed",String(de.dataset.workBody===S));a.querySelector("#solar-body-name").textContent=S??"Solar System overview",h.body.scrollTop=0,fe(S);const B=e[W];w.hidden=S!=="Jupiter"&&(B==null?void 0:B.parent)!=="Jupiter";for(const de of M)de.setAttribute("aria-pressed",String(de.dataset.jupiterMoon===S));if(L.hidden=![...l,"Jupiter"].includes(S),!L.hidden){const de=new URL(window.location.href);de.hash="",de.searchParams.set("view",S.toLowerCase()),L.querySelector("a").href=de.href}for(const[de,ye]of Object.entries(Q))ye.hidden=de!==S;if(Y.hidden=!Object.hasOwn(Q,S),ae.hidden&&se.stopMedia(),i.autoRotate=!1,i.minDistance=W===null?4:Math.max(.08,e[W].radius*1.3),i.maxDistance=150,W===null)i.target.set(0,0,0),n.position.set(32,26,50),y.textContent="Click a body in the scene or select it here to explore it up close. Open Work to jump to Earth, Venus, or Ganymede.",ue(null);else{const de=t[W],ye=S==="Jupiter"?2.6:Math.max(e[W].radius*5,B.parent?.38:.65);i.target.copy(de.position),n.position.copy(de.position).add(new r(ye,ye*.55,ye)),re.copy(de.position),y.textContent=e[W].info,ue(e[W].name)}i.update(),Le()}function Ce(S){!Number.isInteger(S)||S<0||S>=t.length||(v.value=String(S),Oe(),h.show())}for(const S of u){const B=e.findIndex(he=>he.name===S.dataset.workBody);S.onclick=()=>{c.open=!1,Ce(B),c.querySelector("summary").focus()}}s.listen("pointerdown",S=>{c.contains(S.target)||(c.open=!1)}),s.listen("keydown",S=>{S.key!=="Escape"||!c.open||(c.open=!1,c.contains(document.activeElement)&&c.querySelector("summary").focus())});for(const S of M){const B=e.findIndex(he=>he.name===S.dataset.jupiterMoon);S.onclick=()=>Ce(B)}v.onchange=()=>{Oe(),W!==null&&h.show()},m.onchange=()=>{W!==null&&(we.copy(t[W].position).sub(i.target),m.checked&&(n.position.add(we),i.target.copy(t[W].position)),re.copy(t[W].position)),Le()},a.querySelector("#solar-overview").onclick=()=>{v.value="overview",Oe()};const C=a.querySelector('[data-action="pause"]');return C.onclick=()=>{j=!j,C.textContent=j?"Resume":"Pause",C.title=j?"Resume Solar System motion":"Pause Solar System motion"},p.onShow=()=>{ee||(ee=u0({host:p.body,bodies:t,planets:e,videos:ce,selection:le}))},p.onHide=()=>{ee==null||ee(),ee=null},Oe(),{get researchSites(){return[...se.sites,ge]},selectBody:Ce,get paused(){return j},get speed(){return Number(_.value)},get date(){return F},get selection(){var S;return(S=e[W])==null?void 0:S.name},updateLabels(S,B){var ye;if(D.hidden=!I.checked,D.hidden)return;const he=[],de=U.map((k,ie)=>ie);W!==null&&de.unshift(...de.splice(W,1));for(const k of de){const ie=U[k],Z=e[k],Pe=S(k),Ae=W===k||Z.parent===((ye=e[W])==null?void 0:ye.name)||Z.parent==="Jupiter"&&B,De=Z.name.length*7+14,Fe=he.some(Ie=>Math.abs(Ie.x-Pe.x)<(Ie.width+De)/2+5&&Math.abs(Ie.y-Pe.y)<24);ie.hidden=!Pe.visible||Z.parent&&!Ae||Fe,!ie.hidden&&(he.push({...Pe,width:De}),ie.style.transform=`translate3d(${Math.round(Pe.x-De/2)}px, ${Math.round(Pe.y)}px, 0)`,ie.style.width=`${De}px`,ie.classList.toggle("is-selected",k===W))}},get showOrbits(){return a.querySelector("#solar-orbits").checked},update(S=0){j||(se.update(S*Number(_.value)),ge.update(S*Number(_.value))),!(W===null||!m.checked)&&(we.copy(t[W].position).sub(re),n.position.add(we),i.target.add(we),re.copy(t[W].position))}}}class h0 extends bs{constructor(e){super(e)}load(e,t,n,i){const s=this,o=new Lg(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){const l=s.parse(JSON.parse(a));t&&t(l)},n,i)}parse(e){return new f0(e)}}class f0{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100){const n=[],i=p0(e,t,this.data);for(let s=0,o=i.length;s<o;s++)n.push(...i[s].toShapes());return n}}function p0(r,e,t){const n=Array.from(r),i=e/t.resolution,s=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*i,o=[];let a=0,l=0;for(let c=0;c<n.length;c++){const u=n[c];if(u===`
`)a=0,l-=s;else{const d=m0(u,i,a,l,t);a+=d.offsetX,o.push(d.path)}}return o}function m0(r,e,t,n,i){const s=i.glyphs[r]||i.glyphs["?"];if(!s){console.error('THREE.Font: character "'+r+'" does not exists in font family '+i.familyName+".");return}const o=new Fg;let a,l,c,u,d,h,p,v;if(s.o){const m=s._cachedOutline||(s._cachedOutline=s.o.split(" "));for(let f=0,b=m.length;f<b;)switch(m[f++]){case"m":a=m[f++]*e+t,l=m[f++]*e+n,o.moveTo(a,l);break;case"l":a=m[f++]*e+t,l=m[f++]*e+n,o.lineTo(a,l);break;case"q":c=m[f++]*e+t,u=m[f++]*e+n,d=m[f++]*e+t,h=m[f++]*e+n,o.quadraticCurveTo(d,h,c,u);break;case"b":c=m[f++]*e+t,u=m[f++]*e+n,d=m[f++]*e+t,h=m[f++]*e+n,p=m[f++]*e+t,v=m[f++]*e+n,o.bezierCurveTo(d,h,p,v,c,u);break}}return{offsetX:s.ha*e,path:o}}class Xl extends Xa{constructor(e,t={}){const n=t.font;if(n===void 0)super();else{const i=n.generateShapes(e,t.size);t.depth=t.height!==void 0?t.height:50,t.bevelThickness===void 0&&(t.bevelThickness=10),t.bevelSize===void 0&&(t.bevelSize=8),t.bevelEnabled===void 0&&(t.bevelEnabled=!1),super(i,t)}this.type="TextGeometry"}}class Yl extends tt{constructor(e,t,n=!1,i=!1,s=1e4){const o=new yt;super(o,t),this.isMarchingCubes=!0;const a=this,l=new Float32Array(12*3),c=new Float32Array(12*3),u=new Float32Array(12*3);this.enableUvs=n,this.enableColors=i,this.init=function(y){this.resolution=y,this.isolation=80,this.size=y,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;const g=s*3;this.positionArray=new Float32Array(g*3);const x=new Pt(this.positionArray,3);x.setUsage(Di),o.setAttribute("position",x),this.normalArray=new Float32Array(g*3);const w=new Pt(this.normalArray,3);if(w.setUsage(Di),o.setAttribute("normal",w),this.enableUvs){this.uvArray=new Float32Array(g*2);const M=new Pt(this.uvArray,2);M.setUsage(Di),o.setAttribute("uv",M)}if(this.enableColors){this.colorArray=new Float32Array(g*3);const M=new Pt(this.colorArray,3);M.setUsage(Di),o.setAttribute("color",M)}};function d(y,g,x){return y+(g-y)*x}function h(y,g,x,w,M,L,_,E,A,P){const F=(x-_)/(E-_),I=a.normal_cache;l[g+0]=w+F*a.delta,l[g+1]=M,l[g+2]=L,c[g+0]=d(I[y+0],I[y+3],F),c[g+1]=d(I[y+1],I[y+4],F),c[g+2]=d(I[y+2],I[y+5],F),u[g+0]=d(a.palette[A*3+0],a.palette[P*3+0],F),u[g+1]=d(a.palette[A*3+1],a.palette[P*3+1],F),u[g+2]=d(a.palette[A*3+2],a.palette[P*3+2],F)}function p(y,g,x,w,M,L,_,E,A,P){const F=(x-_)/(E-_),I=a.normal_cache;l[g+0]=w,l[g+1]=M+F*a.delta,l[g+2]=L;const D=y+a.yd*3;c[g+0]=d(I[y+0],I[D+0],F),c[g+1]=d(I[y+1],I[D+1],F),c[g+2]=d(I[y+2],I[D+2],F),u[g+0]=d(a.palette[A*3+0],a.palette[P*3+0],F),u[g+1]=d(a.palette[A*3+1],a.palette[P*3+1],F),u[g+2]=d(a.palette[A*3+2],a.palette[P*3+2],F)}function v(y,g,x,w,M,L,_,E,A,P){const F=(x-_)/(E-_),I=a.normal_cache;l[g+0]=w,l[g+1]=M,l[g+2]=L+F*a.delta;const D=y+a.zd*3;c[g+0]=d(I[y+0],I[D+0],F),c[g+1]=d(I[y+1],I[D+1],F),c[g+2]=d(I[y+2],I[D+2],F),u[g+0]=d(a.palette[A*3+0],a.palette[P*3+0],F),u[g+1]=d(a.palette[A*3+1],a.palette[P*3+1],F),u[g+2]=d(a.palette[A*3+2],a.palette[P*3+2],F)}function m(y){const g=y*3;a.normal_cache[g]===0&&(a.normal_cache[g+0]=a.field[y-1]-a.field[y+1],a.normal_cache[g+1]=a.field[y-a.yd]-a.field[y+a.yd],a.normal_cache[g+2]=a.field[y-a.zd]-a.field[y+a.zd])}function f(y,g,x,w,M){const L=w+1,_=w+a.yd,E=w+a.zd,A=L+a.yd,P=L+a.zd,F=w+a.yd+a.zd,I=L+a.yd+a.zd;let D=0;const U=a.field[w],$=a.field[L],W=a.field[_],j=a.field[A],ee=a.field[E],le=a.field[P],q=a.field[F],Y=a.field[I];U<M&&(D|=1),$<M&&(D|=2),W<M&&(D|=8),j<M&&(D|=4),ee<M&&(D|=16),le<M&&(D|=32),q<M&&(D|=128),Y<M&&(D|=64);const ae=g0[D];if(ae===0)return 0;const J=a.delta,se=y+J,O=g+J,be=x+J;ae&1&&(m(w),m(L),h(w*3,0,M,y,g,x,U,$,w,L)),ae&2&&(m(L),m(A),p(L*3,3,M,se,g,x,$,j,L,A)),ae&4&&(m(_),m(A),h(_*3,6,M,y,O,x,W,j,_,A)),ae&8&&(m(w),m(_),p(w*3,9,M,y,g,x,U,W,w,_)),ae&16&&(m(E),m(P),h(E*3,12,M,y,g,be,ee,le,E,P)),ae&32&&(m(P),m(I),p(P*3,15,M,se,g,be,le,Y,P,I)),ae&64&&(m(F),m(I),h(F*3,18,M,y,O,be,q,Y,F,I)),ae&128&&(m(E),m(F),p(E*3,21,M,y,g,be,ee,q,E,F)),ae&256&&(m(w),m(E),v(w*3,24,M,y,g,x,U,ee,w,E)),ae&512&&(m(L),m(P),v(L*3,27,M,se,g,x,$,le,L,P)),ae&1024&&(m(A),m(I),v(A*3,30,M,se,O,x,j,Y,A,I)),ae&2048&&(m(_),m(F),v(_*3,33,M,y,O,x,W,q,_,F)),D<<=4;let ge,Me,me,Ue=0,Q=0;for(;Qr[D+Q]!=-1;)ge=D+Q,Me=ge+1,me=ge+2,b(l,c,u,3*Qr[ge],3*Qr[Me],3*Qr[me]),Q+=3,Ue++;return Ue}function b(y,g,x,w,M,L){const _=a.count*3;if(a.positionArray[_+0]=y[w],a.positionArray[_+1]=y[w+1],a.positionArray[_+2]=y[w+2],a.positionArray[_+3]=y[M],a.positionArray[_+4]=y[M+1],a.positionArray[_+5]=y[M+2],a.positionArray[_+6]=y[L],a.positionArray[_+7]=y[L+1],a.positionArray[_+8]=y[L+2],a.material.flatShading===!0){const E=(g[w+0]+g[M+0]+g[L+0])/3,A=(g[w+1]+g[M+1]+g[L+1])/3,P=(g[w+2]+g[M+2]+g[L+2])/3;a.normalArray[_+0]=E,a.normalArray[_+1]=A,a.normalArray[_+2]=P,a.normalArray[_+3]=E,a.normalArray[_+4]=A,a.normalArray[_+5]=P,a.normalArray[_+6]=E,a.normalArray[_+7]=A,a.normalArray[_+8]=P}else a.normalArray[_+0]=g[w+0],a.normalArray[_+1]=g[w+1],a.normalArray[_+2]=g[w+2],a.normalArray[_+3]=g[M+0],a.normalArray[_+4]=g[M+1],a.normalArray[_+5]=g[M+2],a.normalArray[_+6]=g[L+0],a.normalArray[_+7]=g[L+1],a.normalArray[_+8]=g[L+2];if(a.enableUvs){const E=a.count*2;a.uvArray[E+0]=y[w+0],a.uvArray[E+1]=y[w+2],a.uvArray[E+2]=y[M+0],a.uvArray[E+3]=y[M+2],a.uvArray[E+4]=y[L+0],a.uvArray[E+5]=y[L+2]}a.enableColors&&(a.colorArray[_+0]=x[w+0],a.colorArray[_+1]=x[w+1],a.colorArray[_+2]=x[w+2],a.colorArray[_+3]=x[M+0],a.colorArray[_+4]=x[M+1],a.colorArray[_+5]=x[M+2],a.colorArray[_+6]=x[L+0],a.colorArray[_+7]=x[L+1],a.colorArray[_+8]=x[L+2]),a.count+=3}this.addBall=function(y,g,x,w,M,L){const _=Math.sign(w);w=Math.abs(w);const E=L!=null;let A=new rt(y,g,x);if(E)try{A=L instanceof rt?L:Array.isArray(L)?new rt(Math.min(Math.abs(L[0]),1),Math.min(Math.abs(L[1]),1),Math.min(Math.abs(L[2]),1)):new rt(L)}catch{A=new rt(y,g,x)}const P=this.size*Math.sqrt(w/M),F=x*this.size,I=g*this.size,D=y*this.size;let U=Math.floor(F-P);U<1&&(U=1);let $=Math.floor(F+P);$>this.size-1&&($=this.size-1);let W=Math.floor(I-P);W<1&&(W=1);let j=Math.floor(I+P);j>this.size-1&&(j=this.size-1);let ee=Math.floor(D-P);ee<1&&(ee=1);let le=Math.floor(D+P);le>this.size-1&&(le=this.size-1);let q,Y,ae,J,se,O,be,ge,Me,me,Ue;for(ae=U;ae<$;ae++)for(se=this.size2*ae,ge=ae/this.size-x,Me=ge*ge,Y=W;Y<j;Y++)for(J=se+this.size*Y,be=Y/this.size-g,me=be*be,q=ee;q<le;q++)if(O=q/this.size-y,Ue=w/(1e-6+O*O+me+Me)-M,Ue>0){this.field[J+q]+=Ue*_;const Q=Math.sqrt((q-D)*(q-D)+(Y-I)*(Y-I)+(ae-F)*(ae-F))/P,re=1-Q*Q*Q*(Q*(Q*6-15)+10);this.palette[(J+q)*3+0]+=A.r*re,this.palette[(J+q)*3+1]+=A.g*re,this.palette[(J+q)*3+2]+=A.b*re}},this.addPlaneX=function(y,g){const x=this.size,w=this.yd,M=this.zd,L=this.field;let _,E,A,P,F,I,D,U=x*Math.sqrt(y/g);for(U>x&&(U=x),_=0;_<U;_++)if(I=_/x,P=I*I,F=y/(1e-4+P)-g,F>0)for(E=0;E<x;E++)for(D=_+E*w,A=0;A<x;A++)L[M*A+D]+=F},this.addPlaneY=function(y,g){const x=this.size,w=this.yd,M=this.zd,L=this.field;let _,E,A,P,F,I,D,U,$=x*Math.sqrt(y/g);for($>x&&($=x),E=0;E<$;E++)if(I=E/x,P=I*I,F=y/(1e-4+P)-g,F>0)for(D=E*w,_=0;_<x;_++)for(U=D+_,A=0;A<x;A++)L[M*A+U]+=F},this.addPlaneZ=function(y,g){const x=this.size,w=this.yd,M=this.zd,L=this.field;let _,E,A,P,F,I,D,U,$=x*Math.sqrt(y/g);for($>x&&($=x),A=0;A<$;A++)if(I=A/x,P=I*I,F=y/(1e-4+P)-g,F>0)for(D=M*A,E=0;E<x;E++)for(U=D+E*w,_=0;_<x;_++)L[U+_]+=F},this.setCell=function(y,g,x,w){const M=this.size2*x+this.size*g+y;this.field[M]=w},this.getCell=function(y,g,x){const w=this.size2*x+this.size*g+y;return this.field[w]},this.blur=function(y=1){const g=this.field,x=g.slice(),w=this.size,M=this.size2;for(let L=0;L<w;L++)for(let _=0;_<w;_++)for(let E=0;E<w;E++){const A=M*E+w*_+L;let P=x[A],F=1;for(let I=-1;I<=1;I+=2){const D=I+L;if(!(D<0||D>=w))for(let U=-1;U<=1;U+=2){const $=U+_;if(!($<0||$>=w))for(let W=-1;W<=1;W+=2){const j=W+E;if(j<0||j>=w)continue;const ee=M*j+w*$+D,le=x[ee];F++,P+=y*(le-P)/F}}}g[A]=P}},this.reset=function(){for(let y=0;y<this.size3;y++)this.normal_cache[y*3]=0,this.field[y]=0,this.palette[y*3]=this.palette[y*3+1]=this.palette[y*3+2]=0},this.update=function(){this.count=0;const y=this.size-2;for(let g=1;g<y;g++){const x=this.size2*g,w=(g-this.halfsize)/this.halfsize;for(let M=1;M<y;M++){const L=x+this.size*M,_=(M-this.halfsize)/this.halfsize;for(let E=1;E<y;E++){const A=(E-this.halfsize)/this.halfsize,P=L+E;f(A,_,w,P,this.isolation)}}}this.geometry.setDrawRange(0,this.count),o.getAttribute("position").needsUpdate=!0,o.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(o.getAttribute("uv").needsUpdate=!0),this.enableColors&&(o.getAttribute("color").needsUpdate=!0),this.count/3>s&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(e)}}const g0=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),Qr=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);let Za=document.getElementById("space-system-button"),Ka=document.getElementById("solar-system-button"),Qa=document.getElementById("earth-system-button");document.getElementById("topography-system-button");window.onload=function(){const r=new URLSearchParams(window.location.search).get("view"),e={solar:null,earth:"Earth",venus:"Venus",jupiter:"Jupiter",ganymede:"Ganymede"};Object.hasOwn(e,r)?Ts(e[r]):As()};let Jl=()=>{};function eo(){Jl();const r=new AbortController,e=new Set,t=[];let n=!0;return Jl=()=>{n=!1,r.abort(),e.forEach(i=>window.cancelAnimationFrame(i)),t.forEach(i=>i())},{frame(i){if(!n)return;const s=window.requestAnimationFrame(o=>{e.delete(s),n&&i(o)});return e.add(s),s},listen(i,s,o={}){window.addEventListener(i,s,{...o,signal:r.signal})},own(i){t.push(i)}}}function to(){for(const pe of["earth","solar","space"])document.getElementById(pe+"-system-button").setAttribute("aria-pressed",String(pe==="space"));const r=eo(),e=pe=>r.frame(pe),t=66743e-15,n=198847e25,i=1496e8,s=3154e4,o=200/i;document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(pe=>{pe.style.display="block"}),document.getElementById("cut-earth-button").style.display="none",document.getElementById("exit-clipping-button").style.display="none";let a=null,l=null;r.listen("click",()=>{const pe=document.getElementById("bg-music");pe&&pe.play()},{once:!0});const c=document.querySelector(".webgl"),u=new xr({canvas:c,antialias:!0});u.setSize(window.innerWidth,window.innerHeight),u.setClearColor(16),u.setPixelRatio(window.devicePixelRatio);const d=new xs,h=new Wt(70,window.innerWidth/window.innerHeight,.1,5e3);h.position.set(0,400,800);const p=new Es(h,u.domElement);r.own(()=>{p.dispose(),u.dispose()}),p.enableDamping=!0,p.autoRotate=!0,p.autoRotateSpeed=.03;const m=new Et().load("Texture_planets/Milkyway.jpg",()=>{u.setClearColor(0,1)});m.mapping=os,m.colorSpace=Zt,d.background=m,r.listen("resize",()=>{u.setSize(window.innerWidth,window.innerHeight),h.aspect=window.innerWidth/window.innerHeight,h.updateProjectionMatrix()});let f=n;const b=new Et().load("Texture_planets/Sun-texture.jpg"),y=new vt(60,64,64),g=new us({map:b,emissive:16763955,emissiveMap:b,emissiveIntensity:1.5,metalness:.2,roughness:.5}),x=new tt(y,g);d.add(x);const w=new or(16768392,10,0,2);w.position.set(0,0,0),d.add(w);const M=new vt(90,64,64),L=new qt({color:16755251,transparent:!0,opacity:.15,blending:yn,side:Ut,depthWrite:!1}),_=new tt(M,L),E=new Ss(3355494,.6);d.add(E);function A(){const pe=Date.now()*.001;x.rotation.y-=.002,_.rotation.y-=.001,_.material.opacity=.12+.03*Math.sin(pe*2),e(A)}A();const P=document.createElement("div");P.id="composition-chart-container",P.innerHTML=`
    <section class="space-impact-summary" aria-label="Collision statistics">
        <div><strong id="space-collision-count">0</strong> mergers <span id="space-sun-count">0 absorbed by the Sun</span></div>
        <label class="space-collision-mode">Collision distance
            <select id="space-collision-mode">
                <option value="showcase">Enhanced encounters</option>
                <option value="physical">Physical radii</option>
            </select>
        </label>
        <p id="space-collision-note"></p>
        <div class="space-impact-actions">
            <button id="space-impact-demo" type="button">Run impact demo</button>
            <button id="space-pause" type="button">Pause</button>
            <button id="space-reseed" type="button">New disk</button>
        </div>
    </section>
    <div id="chart-header">
        <select id="chart-mode">
        <option value="average">Average composition</option>
        <option value="planet">Selected planet</option>
        </select>
        <button id="toggle-chart">Hide graphs</button>
    </div>
    <div id="charts">
        <canvas id="chart-collisions" role="img" aria-label="Cumulative mergers and Sun absorptions by simulated year"></canvas>
        <canvas id="chart-h2o"></canvas>
        <canvas id="chart-fe"></canvas>
        <canvas id="chart-sio2"></canvas>
    </div>
    `,document.body.appendChild(P);let F=0,I=0,D=0,U=!1,$=!0;const W=[{x:0,y:0}],j=[{x:0,y:0}],ee=P.querySelector("#space-collision-count"),le=P.querySelector("#space-sun-count"),q=P.querySelector("#space-pause"),Y=document.createElement("div");Y.classList.add("simulation-time"),Y.style.cssText=`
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
    `,Y.innerText="Simulated time: 0 yr",document.body.appendChild(Y),setTimeout(()=>Y.style.opacity=1,100);let ae=t,J=2e5,se=1e6,O=0;const be=1e3;let ge=1;const Me=P.querySelector("#space-collision-mode"),me=P.querySelector("#space-collision-note"),Ue=ee.nextSibling;function Q(){ee.textContent=I,Ue.textContent=I===1?" merger ":" mergers "}function re(){me.textContent=st?"Two bodies aimed at each other using physical radii.":Me.value==="showcase"?`Pairs start on converging paths. Contact distance is enlarged ×${be.toLocaleString()}.`:"Collisions use physical radii. They can be rare in a wide disk."}let we=0;const ce=3e3;let ue=.02*i,Le=4e3;const ve=64;let fe={rMin:.5*i,rMax:5*i,thickness:.05*i},Oe=300;const Ce=[],C=new qt({color:16777215,transparent:!0,opacity:.9});function S(pe){const Ee=fe.rMin+Math.random()*(fe.rMax-fe.rMin),He=Math.random()*Math.PI*2,Ye=(pe==null?void 0:pe.pos)??new z(Ee*Math.cos(He),(Math.random()-.5)*2*fe.thickness,Ee*Math.sin(He)),R=Math.hypot(Ye.x,Ye.z),N=Math.atan2(Ye.z,Ye.x),H=Math.sqrt(ae*f/R),K=(pe==null?void 0:pe.vel)??new z(-H*Math.sin(N),(Math.random()-.5)*.01*H,H*Math.cos(N)),Se=1e21+Math.random()*9e21,_e=Math.cbrt(3*Se/(4*Math.PI*ce)),Ne=3*i,Qe=R>Ne?Math.random()*.3+.1:Math.random()*.05,ot=R<1.5*i?Math.random()*.4+.2:Math.random()*.1,Tt=Math.max(0,1-Qe-ot),Mt=new rt().setHSL(.6-.4*Qe,1,.55),Ot=new vt(Math.max(_e*o*Le,.5),16,16),cn=new us({color:Mt,emissive:Mt.clone().multiplyScalar(.3)}),wn=new tt(Ot,cn);wn.position.copy(Ye.clone().multiplyScalar(o)),d.add(wn);const Sn=new yt,Hi=new Float32Array(ve*3),no=new Float32Array(ve*3);for(let hi=0;hi<ve;hi++){wn.position.toArray(Hi,hi*3);const Oc=Math.pow(hi/(ve-1),1.8);no.fill(Oc,hi*3,hi*3+3)}Sn.setAttribute("position",new Pt(Hi,3).setUsage(Di)),Sn.setAttribute("color",new Pt(no,3)),Sn.setDrawRange(0,0);const Fc=new rr({color:Mt,vertexColors:!0,transparent:!0,opacity:.55,depthWrite:!1,blending:yn}),Cs=new Va(Sn,Fc);return Cs.frustumCulled=!1,d.add(Cs),{pos:Ye,vel:K,mass:Se,radius:_e,mesh:wn,active:!0,trail:Cs,composition:{H2O:Qe,Fe:ot,SiO2:Tt},trailIndex:0}}function B(pe){for(const Ee of[pe.mesh,pe.trail])d.remove(Ee),Ee.geometry.dispose(),Ee.material.dispose()}function he(pe){if(Me.value!=="showcase")return[];const Ee=Math.min(fe.rMin,fe.rMax),Ye=Math.max(fe.rMin,fe.rMax)-Ee;if(Ye<.045*i)return[];const R=Math.min(14,Math.floor(pe/10)),N=[],H=Math.random()*2*Math.PI;for(let K=0;K<R;K++){const Se=Ee+Ye*(.25+.5*Math.random()),_e=H+2*Math.PI*K/R,Ne=new z(Math.cos(_e),0,Math.sin(_e)),Qe=new z(-Ne.z,0,Ne.x).multiplyScalar(Math.sqrt(ae*f/Se)),ot=Math.min((.026+.024*Math.random())*i,Ye*.22),Tt=(Math.random()-.5)*fe.thickness,Mt=500+Math.random()*650;for(const Ot of[-1,1]){const cn=Ne.clone().multiplyScalar(Se+Ot*ot);cn.y=Tt;const wn=Qe.clone().addScaledVector(Ne,-Ot*Mt);N.push({pos:cn,vel:wn})}}return N}function de(pe,Ee=he(pe)){for(const He of Ce)He.active&&B(He);Ce.length=0;for(let He=0;He<pe;He++)Ce.push(S(Ee[He]))}de(Oe);const ye=new tn;d.add(ye);function k(pe){const Ee=new tt(new _s(.78,1,40),C.clone());Ee.position.copy(pe).multiplyScalar(o),Ee.scale.setScalar(3),ye.add(Ee),Ee.userData.start=performance.now()}function ie(pe){for(const Ee of[...ye.children]){const He=(pe-Ee.userData.start)/1600;if(He>=1){ye.remove(Ee),Ee.geometry.dispose(),Ee.material.dispose();continue}Ee.quaternion.copy(h.quaternion),Ee.scale.setScalar(4+33*He),Ee.material.opacity=(1-He)**1.5}}const Z={H2O:0,Fe:0,SiO2:0};function Pe(){let pe=0,Ee=0,He=0,Ye=0;for(const R of Ce)R.active&&(pe+=R.mass,Ee+=R.composition.H2O*R.mass,He+=R.composition.Fe*R.mass,Ye+=R.composition.SiO2*R.mass);pe!==0&&(Z.H2O=(Ee/pe).toFixed(3),Z.Fe=(He/pe).toFixed(3),Z.SiO2=(Ye/pe).toFixed(3))}let Ae={name:"None",mass:0,radius:0,density:0,H2O:0,Fe:0,SiO2:0};const De=document.getElementById("chart-mode"),Fe=document.getElementById("toggle-chart"),Ie=document.getElementById("charts"),qe=(pe,Ee)=>({type:"line",data:{datasets:[{label:pe,data:[],borderColor:Ee,fill:!1,tension:.2}]},options:{animation:!1,plugins:{legend:{labels:{color:"#fff"}}},scales:{x:{type:"linear",min:0,ticks:{color:"#ccc",callback:He=>Number(He.toPrecision(3))},title:{text:"Simulated years",color:"#ccc",display:!0}},y:{ticks:{color:"#ccc"},beginAtZero:!0,title:{text:"%",color:"#ccc",display:!0}}}}}),it=new Chart(document.getElementById("chart-h2o"),qe("H₂O (%)","#44aaff")),ut=new Chart(document.getElementById("chart-fe"),qe("Fe (%)","#ffaa44")),V=new Chart(document.getElementById("chart-sio2"),qe("SiO₂ (%)","#88ff88")),oe=[it,ut,V],xe=qe("Body mergers","#ffb378");xe.data.datasets[0].stepped="before",xe.data.datasets.push({label:"Sun absorptions",borderColor:"#94ceff",stepped:"before",data:[]}),xe.options.scales.y.title.text="Cumulative events",xe.options.scales.y.ticks.precision=0,xe.options.scales.y.suggestedMax=1,xe.options.elements={point:{radius:0,hitRadius:8}};const Re=new Chart(document.getElementById("chart-collisions"),xe);r.own(()=>{for(const pe of[Re,...oe])pe.destroy()}),Fe.addEventListener("click",()=>{Ie.style.display==="none"?(Ie.style.display="block",$=!0,Fe.textContent="Hide graphs"):(Ie.style.display="none",Fe.textContent="Show graphs")});function Be(pe,Ee,He){const Ye=pe.lengthSq()-He*He;if(Ye<=0)return 0;const R=Ee.lengthSq(),N=-pe.dot(Ee);if(N<=0||R===0)return null;const H=N*N-R*Ye;if(H<0)return null;const K=Ye/(N+Math.sqrt(H));return K<=1?K:null}const Je=new z,ft=new z;function pt(pe){const Ee=se*se;for(let N=0;N<Ce.length;N++){const H=Ce[N];if(!H.active)continue;const K=H.pos.lengthSq()+Ee;K>0&&H.vel.addScaledVector(H.pos,-ae*f*pe/K**1.5);for(let Se=N+1;Se<Ce.length;Se++){const _e=Ce[Se];if(!_e.active)continue;Je.subVectors(_e.pos,H.pos);const Ne=Je.lengthSq()+Ee;if(Ne===0)continue;const Qe=ae*pe/Ne**1.5;H.vel.addScaledVector(Je,_e.mass*Qe),_e.vel.addScaledVector(Je,-H.mass*Qe)}}for(const N of Ce)N.active&&N.vel.multiplyScalar(1-O);const He=st?1:ge*(Me.value==="showcase"?be:1),Ye=[];for(let N=0;N<Ce.length;N++){const H=Ce[N];if(!H.active)continue;const K=Be(H.pos,ft.copy(H.vel).multiplyScalar(pe),ue);K!==null&&Ye.push({time:K,a:H});for(let Se=N+1;Se<Ce.length;Se++){const _e=Ce[Se];if(!_e.active)continue;Je.subVectors(_e.pos,H.pos),ft.subVectors(_e.vel,H.vel).multiplyScalar(pe);const Ne=Be(Je,ft,He*(H.radius+_e.radius));Ne!==null&&Ye.push({time:Ne,a:H,b:_e})}}Ye.sort((N,H)=>N.time-H.time);const R=new Set;for(const{time:N,a:H,b:K}of Ye){if(!H.active||R.has(H)||K&&(!K.active||R.has(K)))continue;const Se=(F+N*pe)/s;if(K){const _e=H.mass+K.mass,Ne=K.mass/_e;H.pos.lerp(K.pos,Ne),H.vel.lerp(K.vel,Ne),k(Je.copy(H.pos).addScaledVector(H.vel,N*pe)),we>0&&(Je.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),H.vel.addScaledVector(Je,we*H.vel.length()));for(const ot of Object.keys(H.composition))H.composition[ot]+=(K.composition[ot]-H.composition[ot])*Ne;H.mass=_e,H.radius=Math.cbrt(3*_e/(4*Math.PI*ce)),H.mesh.scale.setScalar(Math.max(H.radius*o*Le,.5)/H.mesh.geometry.parameters.radius);const Qe=H.mesh.material.color.setHSL(.6-.4*H.composition.H2O,1,.55);H.mesh.material.emissive.copy(Qe).multiplyScalar(.3),H.trail.material.color.copy(Qe),H.trailIndex=0,R.add(H),K.active=!1,B(K),W.push({x:Se,y:++I}),st&&(St=performance.now()+650)}else H.active=!1,B(H),j.push({x:Se,y:++D});$=!0}for(const N of Ce){if(!N.active)continue;N.pos.addScaledVector(N.vel,pe),N.mesh.position.copy(N.pos).multiplyScalar(o);const H=N.trail.geometry.attributes.position,K=(ve-1)*3;Math.hypot(N.mesh.position.x-H.array[K],N.mesh.position.y-H.array[K+1],N.mesh.position.z-H.array[K+2])>Math.max(N.mesh.position.length()*.35,1)&&(N.trailIndex=0),H.array.copyWithin(0,3),N.mesh.position.toArray(H.array,K),N.trailIndex=Math.min(N.trailIndex+1,ve),H.needsUpdate=!0,N.trail.geometry.setDrawRange(ve-N.trailIndex,N.trailIndex)}F+=pe,$&&(Q(),le.textContent=`${D} absorbed by the Sun`)}let Ft=0,st=!1,St=1/0;const At=new Intl.NumberFormat(void 0,{maximumFractionDigits:2});function $t(pe){e($t),window.TWEEN&&TWEEN.update(),!U&&pe>=St&&(St=1/0,T(!0)),U||pt(st?2e4:J);const Ee=F/s;if(($||!U&&pe-Ft>=250)&&(Ft=pe,$=!1,Y.textContent=`Simulated time: ${At.format(Ee)} yr`,Pe(),Ie.style.display!=="none")){const He=De.value==="average"?Z:Ae;oe.forEach((Ye,R)=>{const N=Ye.data.datasets[0].data;N.push({x:Ee,y:De.value==="average"?100*He[["H2O","Fe","SiO2"][R]]:He[["H2O","Fe","SiO2"][R]]}),N.length>500&&N.shift(),Ye.options.scales.y.max=100,Ye.update("none")}),[W,j].forEach((Ye,R)=>{Re.data.datasets[R].data=[...Ye,{x:Ee,y:Ye.at(-1).y}]}),Re.update("none")}ie(pe),a&&(a.visible=l.active,a.position.copy(l.mesh.position)),p.update(),u.render(d,h)}e($t),r.listen("resize",()=>{sizes.width=window.innerWidth,sizes.height=window.innerHeight,h.updateProjectionMatrix(),h.aspect=sizes.width/sizes.height,u.setSize(sizes.width,sizes.height)});const zn=pe=>{if(pe===0)return{m:0,e:0};const Ee=Math.floor(Math.log10(Math.abs(pe)));return{m:pe/Math.pow(10,Ee),e:Ee}},Ze=(pe,Ee)=>pe*Math.pow(10,Ee);function at(){for(const pe of Ce){if(!pe.active)continue;const Ee=Math.max(1e-6,Math.sqrt(pe.pos.x*pe.pos.x+pe.pos.z*pe.pos.z)),He=Math.atan2(pe.pos.z,pe.pos.x),Ye=Math.sqrt(Math.max(0,ae*f/Ee));pe.vel.set(-Ye*Math.sin(He),0,Ye*Math.cos(He)),pe.vel.addScaledVector(new z(Math.random()-.5,(Math.random()-.5)*.1,Math.random()-.5).normalize(),Ye*.05)}}function T(pe){U=pe,q.textContent=U?"Resume":"Pause",$=!0}function X(){F=0,St=1/0,I=D=0,a&&(d.remove(a),a.geometry.dispose(),a.material.dispose(),a=null),Object.assign(Ae,{name:"None",mass:0,radius:0,density:0,H2O:0,Fe:0,SiO2:0}),W.splice(1),j.splice(1),Q(),le.textContent="0 absorbed by the Sun";for(const pe of oe)pe.data.datasets[0].data.length=0;ie(1/0),T(!1),re()}function ne(pe){Oe=Math.round(pe),st=!1,de(Oe),X()}P.querySelector("#space-impact-demo").onclick=()=>{const pe=2*i;de(2,[-1,1].map(Ee=>({pos:new z(Ee*.035*i,0,pe),vel:new z(-Ee*3200,0,0)}))),p.target.set(0,0,pe*o),h.position.set(0,13,pe*o+27),st=!0,X()},P.querySelector("#space-reseed").onclick=()=>{p.target.set(0,0,0),h.position.set(0,400,800),ne(Oe)},q.onclick=()=>T(!U),Me.onchange=()=>ne(Oe),re();const G=new Zl({width:320});G.domElement.style.cssText=`
        position: absolute;
        top: 160px;
        right: 20px;
        z-index: 100;
        background: rgba(0,0,0,0.6);
        border-radius: 8px;
    `;const te=G.addFolder("Physics");te.add({sunMass:f},"sunMass",1e28,1e32,1e28).name("Sun mass (kg)").onChange(pe=>{f=pe});const ze=zn(ae),Ge={mantissa:ze.m,exponent:ze.e},Ke=te.addFolder("G (scientific)");Ke.add(Ge,"mantissa",.1,9.99,.01).name("mantissa").onChange(()=>{ae=Ze(Ge.mantissa,Ge.exponent)}),Ke.add(Ge,"exponent",-11,-1,1).name("exponent (10^e)").onChange(()=>{ae=Ze(Ge.mantissa,Ge.exponent)}),te.add({dt:J},"dt",1,1e6,100).name("Time step (s)").onChange(pe=>{J=pe}),te.add({softening:se},"softening",0,1e10,1e8).name("Softening (m)").onChange(pe=>{se=pe});const Ve={sunSwallowAU:ue/i};te.add(Ve,"sunSwallowAU",.001,.2,.001).name("Sun swallow R (AU)").onChange(pe=>{ue=pe*i}),te.add({drag:O},"drag",0,.01,1e-4).name("Gas drag").onChange(pe=>{O=pe}),te.add({mergeFactor:ge},"mergeFactor",.8,3,.05).name("Merge factor").onChange(pe=>{ge=pe}),te.add({collisionNoise:we},"collisionNoise",0,.5,.01).name("Collision noise").onChange(pe=>{we=pe});const We=G.addFolder("Disk / Particles");We.add({N:Oe},"N",50,5e3,50).name("# Planetesimals").onFinishChange(pe=>ne(pe));const $e={rMin:fe.rMin/i,rMax:fe.rMax/i,thickness:fe.thickness/i};for(const[pe,Ee,He,Ye,R]of[["rMin",.1,10,.1,"Inner radius (AU)"],["rMax",.5,30,.1,"Outer radius (AU)"],["thickness",0,1,.01,"Half-thickness (AU)"]])We.add($e,pe,Ee,He,Ye).name(R).onChange(N=>{fe[pe]=N*i});G.addFolder("Visual Settings").add({visualSizeFactor:Le},"visualSizeFactor",1,1e4,10).name("Planet size ×").onChange(pe=>{Le=pe;for(const Ee of Ce)if(Ee.mesh&&Ee.active){const He=Math.max(Ee.radius*o*Le,.5)/(Ee.mesh.geometry.parameters.radius||1);Ee.mesh.scale.setScalar(He)}});const et=G.addFolder("Actions");et.add({reseed:()=>ne(Oe)},"reseed").name("Reseed disk"),et.add({reinit:()=>at()},"reinit").name("Re-init velocities");const ct=G.addFolder("Average Composition");ct.add(Z,"H2O").name("Water").listen(),ct.add(Z,"Fe").name("Iron").listen(),ct.add(Z,"SiO2").name("Silicates").listen();const dt=G.addFolder("Selected Planet");dt.add(Ae,"name").name("Name").listen(),dt.add(Ae,"mass").name("Mass (kg)").listen(),dt.add(Ae,"radius").name("Radius (km)").listen(),dt.add(Ae,"density").name("Density (kg/m³)").listen(),dt.add(Ae,"H2O").name("H₂O (%)").listen(),dt.add(Ae,"Fe").name("Fe (%)").listen(),dt.add(Ae,"SiO2").name("SiO₂ (%)").listen();const gt=new Ms,nt=new Te;r.listen("click",pe=>{if(pe.target!==u.domElement)return;nt.x=pe.clientX/window.innerWidth*2-1,nt.y=-(pe.clientY/window.innerHeight)*2+1,gt.setFromCamera(nt,h);const Ee=gt.ray;let He=null,Ye=1/0;const R=2;for(const N of Ce){if(!N.active)continue;const K=new z().subVectors(N.mesh.position,Ee.origin).dot(Ee.direction);if(K<0)continue;Ee.origin.clone().addScaledVector(Ee.direction,K).distanceTo(N.mesh.position)<N.mesh.geometry.parameters.radius*N.mesh.scale.x+R&&K<Ye&&(He=N,Ye=K)}if(He){const N=He,H=4/3*Math.PI*Math.pow(N.radius,3),K=N.mass/H,Se=N.composition;Ae.name=`Planet ${Ce.indexOf(N)}`,Ae.mass=N.mass.toExponential(2)+" kg",Ae.radius=(N.radius/1e3).toFixed(1)+" km",Ae.density=K.toFixed(0)+" kg/m³",Ae.H2O=(Se.H2O*100).toFixed(1),Ae.Fe=(Se.Fe*100).toFixed(1),Ae.SiO2=(Se.SiO2*100).toFixed(1),a&&d.remove(a);const _e=new vt(N.mesh.geometry.parameters.radius*N.mesh.scale.x*1.4,32,32),Ne=new qt({color:16777215,transparent:!0,opacity:.25,blending:yn,depthWrite:!1});a=new tt(_e,Ne),l=N,a.position.copy(N.mesh.position),d.add(a)}else a&&d.remove(a),a=null,Ae.name="None",Ae.mass=0,Ae.radius=0,Ae.density=0,Ae.H2O=0,Ae.Fe=0,Ae.SiO2=0});function Xe(){var pe;document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(Ee=>Ee.remove()),G&&((pe=G.destroy)==null||pe.call(G)),d.traverse(Ee=>{Ee.geometry&&Ee.geometry.dispose(),Ee.material&&Ee.material.dispose()}),u.dispose()}Za.onclick=()=>{Xe(),to()},Ka.onclick=()=>{Xe(),Ts()},Qa.onclick=()=>{Xe(),As()}}function Ts(r){for(const ce of["earth","solar","space"])document.getElementById(ce+"-system-button").setAttribute("aria-pressed",String(ce==="solar"));const e=eo(),t=ce=>e.frame(ce);e.listen("click",()=>{document.getElementById("bg-music").play()}),Za.onclick=function(){n(),to()},Ka.onclick=function(){n(),Ts()},Qa.onclick=function(){n(),As()};function n(){for(let ce=o.children.length-1;ce>=0;ce--){let ue=o.children[ce];ue instanceof tt&&(ue.geometry.dispose(),ue.material.dispose(),o.remove(ue))}}let i=document.getElementById("cut-earth-button");i.style.display="none";let s=document.getElementById("exit-clipping-button");s.style.display="none";var o=new xs,a=new Wt(75,window.innerWidth/window.innerHeight,.005,1e3);const l=document.querySelector(".webgl");var c=new xr({canvas:l});c.setPixelRatio(2),c.setSize(innerWidth,innerHeight);const u={width:innerWidth,height:innerHeight};var d=new Es(a,c.domElement);e.own(()=>{d.dispose(),c.dispose()}),d.enableZoom=!0,d.enableRotate=!0,d.minDistance=0,d.maxDistance=50,d.rotateSpeed=.5,d.zoomSpeed=.5,d.enableDamping=!0,d.autoRotate=!0,d.autoRotateSpeed=.1;var g=[],h=new tn,p=[],v=new Ya,m=new Et().load("Texture_planets/Milkyway.jpg"),f=new vt(100,64,64),b=new qt({map:m});b.side=Ut,b.renderOrder=-1;var y=new tt(f,b);o.add(y),o.add(h);var g=[],x=[{name:"Sun",radius:3,distance:0,color:16763955,info:"The Sun is the star at the centre of the Solar System. Its gravity holds the planets in orbit.",rotationSpeed:.01,orbitSpeed:0},{name:"Mercury",radius:.05,distance:5.8,color:12171705,info:"Mercury is the closest planet to the sun and is known for its extreme temperatures.",rotationSpeed:.02,orbitSpeed:.03},{name:"Venus",radius:.1,distance:6.2,color:16750899,info:"Venus is the second planet from the sun and is known for its thick atmosphere.",rotationSpeed:.03,orbitSpeed:.02},{name:"Earth",radius:.1,distance:6.5,color:3381759,info:"Earth is the third planet from the sun and is the only known planet to support life.",rotationSpeed:.04,orbitSpeed:.01},{name:"Mars",radius:.1,distance:9.5,color:16729344,info:"Mars is the fourth planet from the sun and is known as the Red Planet due to its reddish appearance.",rotationSpeed:.05,orbitSpeed:.009},{name:"Jupiter",radius:.25,distance:10.7,color:16113232,info:"Jupiter is the fifth planet from the sun and is the largest planet in our solar system.",rotationSpeed:.06,orbitSpeed:.008},{name:"Saturn",radius:.2,distance:16,color:15657130,info:"Saturn is the sixth planet from the sun and is known for its large ring system.",rotationSpeed:.07,orbitSpeed:.007},{name:"Uranus",radius:.15,distance:25.7,color:6724095,info:"Uranus is the seventh planet from the sun and is known for its unique tilt on its axis.",rotationSpeed:.08,orbitSpeed:.006},{name:"Neptune",radius:.15,distance:36.6,color:3394815,info:"Neptune is the eighth planet from the sun and is known for its blue color.",rotationSpeed:.08,orbitSpeed:.005}],w=new Et().load("Texture_planets/Sun-texture.jpg"),M=new vt(x[0].radius,64,64),L=new qt({map:w}),_=new tt(M,L);h.add(_),p.push(_);for(var E=1;E<x.length;E++){const ce=x[E].name==="Earth";var A=new vt(x[E].radius,ce?180:64,ce?90:64),P=new Et().load(ce?"Texture_planets/Earth2-texture.jpg":"Texture_planets/"+x[E].name+"-texture.jpg");if(x[E].name==="Venus"){P.flipY=!1,P.repeat.x=-1,P.offset.x=1;const ue=P;e.own(()=>ue.dispose())}var F;if(ce){P.colorSpace=Zt,P.anisotropy=Math.min(8,c.capabilities.getMaxAnisotropy());const ue=new Et().load("Texture_planets/Earth-bump-map.jpg");F=new Kn({map:P,displacementMap:ue,displacementScale:.006,bumpMap:ue,bumpScale:.0015,shininess:8});const Le=A,ve=F,fe=P;e.own(()=>{Le.dispose(),ve.dispose(),fe.dispose(),ue.dispose()})}else F=new qt({map:P});var I=new tt(A,F);I.position.x=x[E].distance,h.add(I),p.push(I)}var D=new or(16777215,1,100);D.position.set(0,0,0),o.add(D),D.intensity=2,D.color.setHex(16777215);var U=new Ss(16777215,.5);o.add(U),a.position.set(10,5,10),a.lookAt(0,0,0);const $=[],W=768,j=96;for(let ce=1;ce<x.length;ce++){const ue=x[ce],Le=Array.from({length:W},(he,de)=>{const ye=de/W*Math.PI*2;return new z(ue.distance*Math.cos(ye),0,ue.distance*Math.sin(ye))}),ve=new pl(new yt().setFromPoints(Le),new rr({color:10334148,transparent:!0,opacity:.24,depthWrite:!1}));h.add(ve),g.push(ve);const fe=new Float32Array((j+1)*3),Oe=new Float32Array(fe.length),Ce=new rt(ue.color),C=Math.min(.45,ue.orbitSpeed*10*2.5);for(let he=0;he<=j;he++){const de=he/j,ye=-(1-de)*C,k=Math.pow(de,1.6);fe[he*3]=ue.distance*Math.cos(ye),fe[he*3+2]=ue.distance*Math.sin(ye),Oe[he*3]=Ce.r*k,Oe[he*3+1]=Ce.g*k,Oe[he*3+2]=Ce.b*k}const S=new yt;S.setAttribute("position",new Pt(fe,3)),S.setAttribute("color",new Pt(Oe,3));const B=new Va(S,new rr({vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1,blending:yn}));B.userData.planetIndex=ce,h.add(B),$.push(B)}e.own(()=>{for(const ce of[...g,...$])ce.geometry.dispose(),ce.material.dispose()}),e.listen("resize",()=>{u.width=window.innerWidth,u.height=window.innerHeight,a.updateProjectionMatrix(),a.aspect=u.width/u.height,c.setSize(u.width,u.height)});const ee=[{name:"Moon",parent:"Earth",radius:.027,distance:.28,period:27.32,phase:0,info:"Earth’s natural satellite. Surface imagery: NASA’s Scientific Visualization Studio / LROC (CGI Moon Kit)."},{name:"Io",parent:"Jupiter",radius:.031,distance:.44,period:1.769,phase:1.1,info:"Jupiter’s innermost Galilean moon. Tidal heating drives its intense volcanism. Voyager and Galileo mosaic: JPL/Caltech and USGS."},{name:"Europa",parent:"Jupiter",radius:.027,distance:.6,period:3.551,phase:2.4,info:"An icy moon with a fractured surface and evidence for a subsurface ocean. Voyager mosaic: JPL/Caltech and USGS."},{name:"Ganymede",parent:"Jupiter",radius:.045,distance:.83,period:7.155,phase:4.4,info:"Jupiter’s largest moon. Explore its contrasting dark cratered terrain and bright grooved terrain. Voyager and Galileo mosaic: NASA / JPL / USGS."},{name:"Callisto",parent:"Jupiter",radius:.041,distance:1.15,period:16.689,phase:5.3,info:"The outermost Galilean moon has a heavily cratered icy surface. Voyager mosaic: JPL/Caltech and USGS."}],le=ee.map(ce=>{const ue=p[x.findIndex(({name:Oe})=>Oe===ce.parent)],Le=new Et().load(`Texture_planets/${ce.name}-texture.jpg`);Le.colorSpace=Zt,Le.anisotropy=Math.min(8,c.capabilities.getMaxAnisotropy());const ve=new tt(new vt(ce.radius,48,32),new us({map:Le,roughness:1,metalness:0})),fe=new pl(new yt().setFromPoints(Array.from({length:128},(Oe,Ce)=>{const C=Ce/128*Math.PI*2;return new z(ce.distance*Math.cos(C),0,ce.distance*Math.sin(C))})),new rr({color:10333892,transparent:!0,opacity:.36}));return ve.position.copy(ue.position).add(new z(ce.distance,0,0)),h.add(fe,ve),e.own(()=>{ve.geometry.dispose(),ve.material.dispose(),Le.dispose(),fe.geometry.dispose(),fe.material.dispose()}),{data:ce,primary:ue,body:ve,orbit:fe}}),q=[...p,...le.map(({body:ce})=>ce)],Y=[...x,...ee],ae=d0({Vector3:z,planets:Y,bodies:q,camera:a,controls:d,lifetime:e}),J=new z;let se=null;const O=g.map(ce=>ce.geometry.attributes.position.array.slice()),be=[];function ge(ce){if(ce!==se){for(let ue=1;ue<x.length;ue++){const Le=g[ue-1].geometry.attributes.position;if(ce===null)Le.array.set(O[ue-1]);else{const ve=l0(x[ue].name,ce,x[ue].distance);be[ue]=ve.position;for(let fe=0;fe<Le.count;fe++)Le.setXYZ(fe,...ve.point(fe/Le.count*Math.PI*2))}Le.needsUpdate=!0,g[ue-1].geometry.computeBoundingSphere()}se=ce}}if(r){const ce=Y.findIndex(({name:ue})=>ue===r);ce>=0&&ae.selectBody(ce)}const Me=new Ms,me=new Te,Ue=new z;let Q=null;e.listen("pointerdown",ce=>{ce.target!==l||ce.button!==0||(Q={x:ce.clientX,y:ce.clientY,id:ce.pointerId,dragged:!1})}),e.listen("pointermove",ce=>{Q&&ce.pointerId===Q.id&&Math.hypot(ce.clientX-Q.x,ce.clientY-Q.y)>6&&(Q.dragged=!0)}),e.listen("pointercancel",()=>{Q=null}),e.listen("pointerup",ce=>{const ue=Q;if(Q=null,!ue||ue.id!==ce.pointerId||ue.dragged||ce.target!==l)return;const Le=l.getBoundingClientRect();me.set((ce.clientX-Le.left)/Le.width*2-1,-(ce.clientY-Le.top)/Le.height*2+1),Me.setFromCamera(me,a);const ve=Me.intersectObjects(q,!1)[0];for(const Oe of ae.researchSites){if(!Oe.marker.visible||!Oe.marker.parent.visible)continue;const Ce=Me.intersectObject(Oe.marker,!1)[0];if(Ce&&(!ve||Ce.distance<ve.distance)){Oe.openSite();return}}let fe=ve?q.indexOf(ve.object):-1;if(fe<0){let Oe=10;q.forEach((Ce,C)=>{if(Ue.copy(Ce.position).project(a),Ue.z<-1||Ue.z>1)return;const S=Math.hypot((Ue.x+1)*Le.width/2+Le.left-ce.clientX,(1-Ue.y)*Le.height/2+Le.top-ce.clientY);S<Oe&&(Oe=S,fe=C)})}fe>=0&&ae.selectBody(fe)});let re=0;function we(){t(we);const ce=Math.min(v.getDelta(),.1),ue=ae.paused?0:ce*ae.speed;re+=ue;const Le=ae.date;ge(Le);const ve=ae.selection;p.forEach((fe,Oe)=>{const Ce=x[Oe];if(fe.rotation.y+=Ce.rotationSpeed*ue,Le!==null&&Oe>0)fe.position.set(...be[Oe]);else{const C=Ce.orbitSpeed*re*10;fe.position.set(Ce.distance*Math.cos(C),0,Ce.distance*Math.sin(C))}});for(const{data:fe,primary:Oe,body:Ce,orbit:C}of le){const S=fe.phase+re*(fe.parent==="Earth"?1.2:5.36/fe.period);Ce.position.copy(Oe.position),Ce.position.x+=fe.distance*Math.cos(S),Ce.position.z+=fe.distance*Math.sin(S),Ce.rotation.y=-S,C.position.copy(Oe.position),C.visible=ae.showOrbits;const B=ve===fe.name||fe.parent==="Jupiter"&&ve==="Jupiter";C.material.opacity=B?.9:.28,C.material.color.setHex(B?7202559:10333892)}g.forEach((fe,Oe)=>{fe.visible=ae.showOrbits;const Ce=ve===x[Oe+1].name;fe.material.opacity=Ce?.95:.24,fe.material.color.setHex(Ce?7202559:10334148)}),$.forEach(fe=>{fe.visible=ae.showOrbits&&Le===null,fe.rotation.y=-(x[fe.userData.planetIndex].orbitSpeed*re*10)%(Math.PI*2)}),ae.update(ce),d.update(),a.updateMatrixWorld(),ae.updateLabels(fe=>{const Oe=q[fe],Ce=Y[fe].radius,C=a.position.distanceTo(Oe.position);return J.copy(Oe.position).project(a),{x:(J.x+1)*u.width/2,y:(1-J.y)*u.height/2+Math.min(55,Ce/Math.max(C,.01)*u.height*.65)+5,visible:J.z>-1&&J.z<1&&Math.abs(J.x)<.96&&Math.abs(J.y)<.9}},ve&&ee.some(fe=>fe.name===ve&&fe.parent==="Jupiter")),c.render(o,a)}we()}function As(){for(const O of["earth","solar","space"])document.getElementById(O+"-system-button").setAttribute("aria-pressed",String(O==="earth"));const r=eo(),e=O=>r.frame(O);r.listen("click",()=>{document.getElementById("bg-music").play()}),Za.onclick=function(){t(),to()},Ka.onclick=function(){t(),Ts()},Qa.onclick=function(){t(),As()};function t(){document.querySelectorAll(".lil-gui").forEach(O=>O.remove()),document.querySelectorAll(".tomography-status").forEach(O=>O.remove()),document.querySelectorAll("button").forEach(O=>{(O.textContent.includes("Full Earth")||O.textContent.includes("Half Earth")||O.textContent.includes("Hidden (click for Full)"))&&O.remove()}),document.querySelectorAll("canvas").forEach(O=>{O.width===256&&O.height===32&&O.remove()});for(let O=n.children.length-1;O>=0;O--){let be=n.children[O];be instanceof tt&&be!==g&&be!==h&&(be.geometry.dispose(),be.material.dispose(),n.remove(be))}}var n=new xs,i=new Wt(75,window.innerWidth/window.innerHeight,.005,1e3);const s=document.querySelector(".webgl");var o=new xr({canvas:s});o.setPixelRatio(2);const a={width:innerWidth,height:innerHeight};var l=new Es(i,o.domElement);r.own(()=>{l.dispose(),o.dispose()}),l.enableZoom=!0,l.enableRotate=!0,l.minDistance=0,l.maxDistance=50,l.rotateSpeed=.5,l.zoomSpeed=.5,l.enableDamping=!0;var c=new Et().load("Texture_planets/Milkyway.jpg"),u=new vt(100,64,64),d=new qt({map:c});d.side=Ut,d.renderOrder=-1;var h=new tt(u,d);n.add(h);for(var p=[{name:"Earth",radius:.11,color:3381759,info:"Earth is the third planet from the sun and is the only known planet to support life."}],v=0;v<p.length;v++){var m=new vt(p[v].radius,720,360),f=new Et().load("Texture_planets/Earth2-texture.jpg"),b=new Et().load("Texture_planets/Earth-bump-map.jpg",O=>w.alignSurface(O,.11,.015)),y=new Kn({map:f,displacementMap:b,displacementScale:.015}),g=new tt(m,y);g.position.set(0,0,0),n.add(g)}r.own(()=>{g.geometry.dispose(),g.material.dispose(),f.dispose(),b.dispose()});const x=Ug();x.layers;const w=Ja(g,.11,x.layerHost,{researchEnabled:!0,atmosphereEnabled:!0,detailHost:x.detailHost,onSelect:()=>x.showDetails()}),M=x.layerHost.querySelector("[data-etopo-hd]"),L=x.layerHost.querySelector(".etopo-status"),_=Ng({planet:g,camera:i,enabled:()=>M.checked,status:x.layerHost.querySelector(".regional-relief-status")});r.own(_.dispose);const E=o.capabilities.maxTextureSize>=8192?"8k":"4k";let A,P,F=null,I=!1;function D(){const O=M.checked?A??null:null;for(const be of[g.material,F])be&&(be.bumpMap=O,be.bumpScale=.006,be.needsUpdate=!0)}M.onchange=()=>{if(D(),!M.checked){L.textContent="";return}if(A){L.textContent=E==="8k"?"8K detail loaded.":"4K detail loaded for this device.";return}L.textContent="Loading ETOPO relief…",!P&&(P=new Et().load(`Texture_planets/Earth-ETOPO2022-${E}.jpg`,O=>{if(I){O.dispose();return}P=null,A=O,D(),M.checked&&(L.textContent=E==="8k"?"8K detail loaded.":"4K detail loaded for this device.")},void 0,()=>{I||(P==null||P.dispose(),P=null,M.checked=!1,L.textContent="Could not load ETOPO relief. Turn it on to retry.",D())}))},r.own(()=>{I=!0,A==null||A.dispose(),P==null||P.dispose()}),x.onHideDetails=()=>w.stopMedia(),r.own(()=>{w.dispose(),x.dispose()});let U=null;const $=new Ms;r.listen("pointerdown",O=>{U=O.target===s&&O.button===0?{x:O.clientX,y:O.clientY}:null}),r.listen("pointerup",O=>{if(!U||O.target!==s||!g.parent||x.root.hidden)return;const be=Math.hypot(O.clientX-U.x,O.clientY-U.y);if(U=null,be>6)return;const ge=s.getBoundingClientRect();if(w.pickVolcano(i,ge,O.clientX,O.clientY))return;$.setFromCamera(new Te((O.clientX-ge.left)/ge.width*2-1,-(O.clientY-ge.top)/ge.height*2+1),i);const Me=w.sites.filter(Q=>Q.marker.visible&&Q.marker.parent.visible),me=$.intersectObjects(Me.map(Q=>Q.marker),!1)[0],Ue=$.intersectObject(g,!1)[0];me&&(!Ue||me.distance<Ue.distance)&&Me.find(Q=>Q.marker===me.object).openSite()});const W=new Ya;let j=document.getElementById("cut-earth-button");j.style.display="block",j.onclick=function(){g.material.visible=!1,w.setMantleView(!0),j.style.display="none",le.style.display="block",t(),ee()};function ee(){const be=[{name:"Earth",radius:.11,color:3381759,info:"Earth is the third planet from the Sun and the only known planet to support life."}][0].radius,ge=be*.55,Me=new vt(be,180,90),me=new Et().load("Texture_planets/Earth2-texture.jpg"),Ue=new Et().load("Texture_planets/Earth-bump-map.jpg"),Q=new Kn({map:me,displacementMap:Ue,displacementScale:.01,transparent:!0,opacity:.2,side:Pn,depthWrite:!1,blending:yn});F=Q,D();const re=new tt(Me,Q);n.add(re);const we=new vt(be,180,90,0,Math.PI,0,Math.PI),ce=new Et().load("Texture_planets/Earth2-half-texture.jpg"),ue=new Et().load("Texture_planets/Earth-half-bump-map.jpg"),Le=new Kn({map:ce,displacementMap:ue,displacementScale:.01,transparent:!0,opacity:.2,side:Pn,depthWrite:!1,blending:yn}),ve=new tt(we,Le);ve.visible=!1,n.add(ve),re.renderOrder=0,ve.renderOrder=1;const fe=new vt(ge,64,64),Oe=new us({color:5592405,roughness:.7,metalness:.4}),Ce=new tt(fe,Oe);n.add(Ce);const C=new Rg(14281215,2495261,.75),S=new or(16777215,1.8,2);S.position.set(be*3,be*2.2,be*3.5);const B=new or(7514111,1.3,2);B.position.set(-be*3,be*.8,-be*2.5),Ce.add(C,S,B);const he=64;let de,ye;function k(Ze){de&&n.remove(de,ye);const at=new Kn({color:4159999,emissive:465741,emissiveIntensity:.45,specular:14214911,shininess:85,transparent:!0,opacity:.74,side:Pn,depthWrite:!1}),T=new Kn({color:16732223,emissive:4852485,emissiveIntensity:.4,specular:16768728,shininess:78,transparent:!0,opacity:.74,side:Pn,depthWrite:!1}),X=12e4;de=new Yl(Ze,at,!1,!1,X),ye=new Yl(Ze,T,!1,!1,X),de.scale.setScalar(be),ye.scale.setScalar(be),de.renderOrder=3,ye.renderOrder=4,n.add(de,ye)}const ie=[];for(let Ze=25;Ze<=2900;Ze+=25)ie.push(Ze);const Z="SP12RTS_5defquid/",Ae=ie.map(Ze=>`SP12RTS..ES.${String(Ze).padStart(4,"0")}.eqdst.5.latlon.dat`).map(async Ze=>{const at=await fetch(`${Z}${Ze}`);if(!at.ok)throw new Error(`Could not load ${Ze} (${at.status})`);return at.text()}),De=new Zl({width:300});De.domElement.style.cssText=`
    position:absolute;
    top:120px;
    right:20px;
    z-index:100;
    background:rgba(0,0,0,0.6);
    border-radius:8px;
  `;const Fe=document.createElement("div");Fe.className="tomography-status",Fe.textContent="Loading tomography isolayers…",Fe.style.cssText=`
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
  `,document.body.appendChild(Fe);const Ie={fastThreshold:.5,slowThreshold:.6,opacity:.72,surfaceOpacity:.2,depthMin:800,depthMax:2850};let qe=null;function it(){return new Promise(Ze=>e(Ze))}function ut(Ze,at,T,X,ne,G,te){const ze=(X+1)*.5*(T-1),Ge=(ne+1)*.5*(T-1),Ke=(G+1)*.5*(T-1),Ve=Math.floor(ze),We=Math.floor(Ge),$e=Math.floor(Ke),je=ze-Ve,et=Ge-We,ct=Ke-$e;for(let dt=0;dt<=1;dt++){const gt=$e+dt;if(gt<=0||gt>=T-1)continue;const nt=dt?ct:1-ct;for(let Xe=0;Xe<=1;Xe++){const pe=We+Xe;if(pe<=0||pe>=T-1)continue;const Ee=Xe?et:1-et;for(let He=0;He<=1;He++){const Ye=Ve+He;if(Ye<=0||Ye>=T-1)continue;const R=(He?je:1-je)*Ee*nt,N=gt*T*T+pe*T+Ye;Ze[N]+=te*R,at[N]+=R}}}}async function V(Ze){const at=he,T=at**3,X=new Float32Array(T),ne=new Float32Array(T);for(let Ve=0;Ve<Ze.length;Ve++){const We=1-ie[Ve]/6371,$e=Ze[Ve].trim().split(`
`);for(const je of $e){const et=je.trim().split(/\s+/);if(et.length<3)continue;const ct=Number(et[0])*Math.PI/180;let dt=Number(et[1]);dt>180&&(dt-=360);const gt=dt*Math.PI/180,nt=Number(et[2]);if(!Number.isFinite(nt))continue;const Xe=Math.cos(ct);ut(X,ne,at,We*Xe*Math.cos(gt),We*Math.sin(ct),We*Xe*Math.sin(gt),nt)}Ve%12===0&&await it()}let G=new Float32Array(T),te=new Uint8Array(T);for(let Ve=0;Ve<T;Ve++)ne[Ve]>1e-5&&(G[Ve]=X[Ve]/ne[Ve],te[Ve]=1);const ze=at,Ge=at*at;for(let Ve=0;Ve<3;Ve++){const We=G.slice(),$e=te.slice();for(let je=1;je<at-1;je++){const et=je/(at-1)*2-1;for(let ct=1;ct<at-1;ct++){const dt=ct/(at-1)*2-1;for(let gt=1;gt<at-1;gt++){const nt=je*Ge+ct*ze+gt;if(te[nt])continue;const Xe=gt/(at-1)*2-1,pe=Math.sqrt(Xe*Xe+dt*dt+et*et);if(pe<1-2900/6371||pe>1.01)continue;const Ee=[nt-1,nt+1,nt-ze,nt+ze,nt-Ge,nt+Ge];let He=0,Ye=0;for(const R of Ee)te[R]&&(He+=G[R],Ye++);Ye>=2&&(We[nt]=He/Ye,$e[nt]=1)}}}G=We,te=$e,await it()}const Ke=new Float32Array(T);for(let Ve=0;Ve<at;Ve++){const We=Ve/(at-1)*2-1;for(let $e=0;$e<at;$e++){const je=$e/(at-1)*2-1;for(let et=0;et<at;et++){const ct=et/(at-1)*2-1;Ke[Ve*Ge+$e*ze+et]=(1-Math.sqrt(ct*ct+je*je+We*We))*6371}}}return{field:G,populated:te,depthByCell:Ke}}function oe(){if(!qe)return;const{field:Ze,populated:at,depthByCell:T}=qe,X=new Float32Array(Ze.length),ne=new Float32Array(Ze.length);for(let ze=0;ze<Ze.length;ze++){const Ge=T[ze];!at[ze]||Ge<Ie.depthMin||Ge>Ie.depthMax||(Ze[ze]>0&&(X[ze]=Ze[ze]),Ze[ze]<0&&(ne[ze]=-Ze[ze]))}de.field=X,ye.field=ne,de.isolation=Ie.fastThreshold,ye.isolation=Ie.slowThreshold,de.material.opacity=Ie.opacity,ye.material.opacity=Ie.opacity,de.normal_cache.fill(0),ye.normal_cache.fill(0),de.update(),ye.update(),de.visible=de.count>0,ye.visible=ye.count>0;const G=Math.round(de.count/3),te=Math.round(ye.count/3);Fe.textContent=`Isolayers ready: ${G.toLocaleString()} fast (blue), ${te.toLocaleString()} slow (red)`,console.log(`✅ Mantle anomalies rendered: ${G} fast and ${te} slow triangles`)}k(he),Promise.all(Ae).then(V).then(Ze=>{qe=Ze,oe()}).catch(Ze=>{Fe.textContent=`Tomography loading failed: ${Ze.message}`,Fe.style.color="#ff8b80",console.error("Tomography loading failed:",Ze)}),De.add(Ie,"fastThreshold",.2,2.5,.1).name("Fast dlnVs (+%)").onFinishChange(oe),De.add(Ie,"slowThreshold",.2,2.5,.1).name("Slow dlnVs (-%)").onFinishChange(oe),De.add(Ie,"opacity",.1,1,.05).name("Isolayer opacity").onChange(oe),De.add(Ie,"surfaceOpacity",0,1,.05).name("Surface opacity").onChange(Ze=>{Be===0&&(re.material.opacity=Ze),Be===1&&(ve.material.opacity=Ze)}),De.add(Ie,"depthMin",0,2800,100).name("Min Depth (km)").onFinishChange(oe),De.add(Ie,"depthMax",100,2900,100).name("Max Depth (km)").onFinishChange(oe);function xe(Ze,at,T){const X=Ze.material.opacity,ne=300,G=performance.now();function te(ze){const Ge=Math.min((ze-G)/ne,1);Ze.material.opacity=X+(at-X)*Ge,Ge<1?e(te):T&&T()}e(te),Ze.visible=!0}const Re=document.createElement("button");Re.textContent="🌍 Full Earth (click for Half)",Re.style.cssText=`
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
  `,Re.onmouseenter=()=>Re.style.background="rgba(255,255,255,0.2)",Re.onmouseleave=()=>Re.style.background="rgba(0,0,0,0.7)",document.body.appendChild(Re);let Be=0,Je=!1;Re.addEventListener("click",()=>{Je||(Je=!0,Be=(Be+1)%3,Be===0?(xe(re,Ie.surfaceOpacity,()=>Je=!1),xe(ve,0,()=>Je=!1),Re.textContent="🌍 Full Earth (click for Half)"):Be===1?(xe(re,0,()=>Je=!1),xe(ve,Ie.surfaceOpacity,()=>Je=!1),Re.textContent="🌓 Half Earth (click to Hide)"):(xe(re,0,()=>Je=!1),xe(ve,0,()=>Je=!1),Re.textContent="❌ Hidden (click for Full)"))});const ft=document.createElement("canvas");ft.width=256,ft.height=32;const pt=ft.getContext("2d"),Ft=pt.createLinearGradient(0,0,256,0);Ft.addColorStop(0,"red"),Ft.addColorStop(1,"blue"),pt.fillStyle=Ft,pt.fillRect(0,0,256,32);const st=new vs(ft),St=new ms(.05,.05*.12),At=new qt({map:st,side:Ut,transparent:!0}),$t=new tt(St,At);$t.rotation.y=-Math.PI/2,$t.rotation.x=-Math.PI,$t.position.set(.1,-.1,0),n.add($t),new h0().load("https://threejs.org/examples/fonts/helvetiker_regular.typeface.json",function(Ze){var at="Warm",T="Cold",X=new Xl(at,{font:Ze,size:.003,height:.0015}),ne=new Xl(T,{font:Ze,size:.003,height:.0015}),G=new qt({color:16777215,side:Pn}),te=new tt(X,G),ze=new tt(ne,G);te.position.set(.1,-.1,.04),te.rotation.y=Math.PI/2,ze.position.set(.1,-.1,-.03),ze.rotation.y=te.rotation.y,n.add(te),n.add(ze)})}let le=document.getElementById("exit-clipping-button");le.style.display="none",le.onclick=function(){t(),q()};function q(){F=null,g.material.visible=!0,w.setMantleView(!1),j.style.display="block",le.style.display="none",n.add(h),i.lookAt(g.position)}var Y=new or(16777215,1,100);Y.position.set(0,3,3),n.add(Y),Y.intensity=.5,Y.color.setHex(16777215);var ae=new Ss(16777215,.8);n.add(ae),i.position.z=5,i.position.set(.25,0,0),i.lookAt(g.position),r.listen("resize",()=>{a.width=window.innerWidth,a.height=window.innerHeight,i.updateProjectionMatrix(),i.aspect=a.width/a.height,o.setSize(a.width,a.height)});const J=()=>{o.render(n,i),e(J)};J();function se(){e(se),w.update(Math.min(W.getDelta(),.1)),l.update(),_.update(),o.setSize(a.width,a.height),o.render(n,i)}se()}document.querySelector(".menu-toggle").addEventListener("click",x0);document.querySelectorAll(".content a:not(.standalone-link)").forEach(r=>{r.addEventListener("click",function(){var e=this.textContent.trim();v0(e)})});function x0(){var r=document.getElementById("sidebar");r.classList.toggle("open"),r.classList.contains("open")?(document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(e=>{e.style.display="none"}),document.querySelectorAll(".lil-gui, button").forEach(e=>{e.style.zIndex="1"})):(document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(e=>{e.style.display="block",e.style.opacity="1"}),document.querySelectorAll(".lil-gui, button").forEach(e=>{e.style.zIndex="101"}))}function v0(r){document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(n=>{n.style.display="none"});var e=document.getElementById("sidebar"),t=document.getElementById("sidebarContent");document.querySelectorAll(".lil-gui, button").forEach(n=>{n.style.zIndex="1"}),r==="About me"?fetch("files/about_me.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):r==="Research"?fetch("files/research.html").then(n=>n.text()).then(n=>{t.innerHTML=n,_0()}):r==="Publications"?fetch("files/publications.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):r==="View my CV"?fetch("files/curriculum.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):r==="Outreach"?fetch("files/outreach.html").then(n=>{if(!n.ok)throw new Error("Outreach unavailable");return n.text()}).then(n=>{t.innerHTML=n}).catch(()=>{t.textContent="Unable to load Outreach. Please try again."}):r==="Social Networks"||r==="Connect"?fetch("files/social_networks.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):r==="Model Gallery"?fetch("files/model_gallery.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):r==="News"&&fetch("files/news.html").then(n=>n.text()).then(n=>{t.innerHTML=n,y0()}),e.classList.add("open")}function y0(){document.querySelectorAll(".news-frame").forEach(r=>{const e=r.querySelector(".news-summary p");if(e&&e.scrollHeight>e.clientHeight+5){const t=document.createElement("button");t.className="expand-btn",t.textContent="Show more",t.onclick=()=>{const n=r.classList.toggle("expanded");t.textContent=n?"Show less":"Show more"},r.appendChild(t)}}),document.querySelectorAll(".news-image").forEach(r=>{r.style.cursor="pointer",r.addEventListener("click",()=>b0(r.src,r.alt))})}function _0(){document.querySelectorAll(".toggle-btn").forEach(r=>{r.addEventListener("click",()=>{const e=r.closest(".research-card");e&&(e.classList.toggle("expanded"),r.textContent=e.classList.contains("expanded")?"Show less":"Show more")})})}function b0(r,e){const t=document.createElement("div");t.className="lightbox-overlay";const n=document.createElement("img");n.src=r,n.alt=e,n.className="lightbox-image";const i=document.createElement("span");i.className="lightbox-close",i.innerHTML="&times;",i.onclick=()=>document.body.removeChild(t),t.appendChild(n),t.appendChild(i),document.body.appendChild(t),t.addEventListener("click",s=>{s.target===t&&document.body.removeChild(t)})}const ga=document.getElementById("bg-music"),es=document.getElementById("volume-slider");ga&&es&&(ga.volume=es.value,es.addEventListener("input",()=>{ga.volume=es.value}));
