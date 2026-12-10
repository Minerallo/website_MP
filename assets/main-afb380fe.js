import"./modulepreload-polyfill-3cfb730f.js";import"./record-filters-86f6a2e7.js";import"./outreach-filters-d52f3eda.js";import Zl from"https://cdn.jsdelivr.net/npm/lil-gui@0.19/+esm";/**
 * @license
 * Copyright 2010-2022 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const za="148",fi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},pi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fc=0,no=1,Oc=2,Jl=1,kc=2,tr=3,ri=0,Gt=1,Un=2,br=3,Bn=0,ki=1,bn=2,io=3,ro=4,Nc=5,Ri=100,Uc=101,Bc=102,so=103,ao=104,Gc=200,Vc=201,Hc=202,Wc=203,Kl=204,Ql=205,qc=206,$c=207,jc=208,Xc=209,Yc=210,Zc=0,Jc=1,Kc=2,va=3,Qc=4,eu=5,tu=6,nu=7,Fa=0,iu=1,ru=2,In=0,su=1,au=2,ou=3,lu=4,cu=5,ec=300,Bi=301,Gi=302,cs=303,ya=304,ps=306,_a=1e3,gn=1001,ba=1002,Zt=1003,oo=1004,Ls=1005,un=1006,uu=1007,cr=1008,si=1009,du=1010,hu=1011,tc=1012,fu=1013,Qn=1014,ei=1015,ur=1016,pu=1017,mu=1018,Ni=1020,gu=1021,xu=1022,xn=1023,vu=1024,yu=1025,ti=1026,Vi=1027,_u=1028,bu=1029,wu=1030,Su=1031,Mu=1033,Ps=33776,Rs=33777,Ds=33778,Is=33779,lo=35840,co=35841,uo=35842,ho=35843,Eu=36196,fo=37492,po=37496,mo=37808,go=37809,xo=37810,vo=37811,yo=37812,_o=37813,bo=37814,wo=37815,So=37816,Mo=37817,Eo=37818,To=37819,Ao=37820,Co=37821,Lo=36492,ai=3e3,yt=3001,Tu=3200,Au=3201,Oa=0,Cu=1,Jt="srgb",dr="srgb-linear",zs=7680,Lu=519,wa=35044,Ii=35048,Po="300 es",Sa=1035;class ui{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ro=1234567;const rr=Math.PI/180,us=180/Math.PI;function wn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[s&255]+qt[s>>8&255]+qt[s>>16&255]+qt[s>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function Ot(s,e,t){return Math.max(e,Math.min(t,s))}function ka(s,e){return(s%e+e)%e}function Pu(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Ru(s,e,t){return s!==e?(t-s)/(e-s):0}function sr(s,e,t){return(1-t)*s+t*e}function Du(s,e,t,n){return sr(s,e,1-Math.exp(-t*n))}function Iu(s,e=1){return e-Math.abs(ka(s,e*2)-e)}function zu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Fu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Ou(s,e){return s+Math.floor(Math.random()*(e-s+1))}function ku(s,e){return s+Math.random()*(e-s)}function Nu(s){return s*(.5-Math.random())}function Uu(s){s!==void 0&&(Ro=s);let e=Ro+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bu(s){return s*rr}function Gu(s){return s*us}function Ma(s){return(s&s-1)===0&&s!==0}function Vu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ds(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Hu(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),m=r((n-e)/2),v=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*d,l*h,a*c);break;case"YZY":s.set(l*h,a*u,l*d,a*c);break;case"ZXZ":s.set(l*d,l*h,a*u,a*c);break;case"XZX":s.set(a*u,l*v,l*m,a*c);break;case"YXY":s.set(l*m,a*u,l*v,a*c);break;case"ZYZ":s.set(l*v,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Dn(s,e){switch(e.constructor){case Float32Array:return s;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function xt(s,e){switch(e.constructor){case Float32Array:return s;case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var nr=Object.freeze({__proto__:null,DEG2RAD:rr,RAD2DEG:us,generateUUID:wn,clamp:Ot,euclideanModulo:ka,mapLinear:Pu,inverseLerp:Ru,lerp:sr,damp:Du,pingpong:Iu,smoothstep:zu,smootherstep:Fu,randInt:Ou,randFloat:ku,randFloatSpread:Nu,seededRandom:Uu,degToRad:Bu,radToDeg:Gu,isPowerOfTwo:Ma,ceilPowerOfTwo:Vu,floorPowerOfTwo:ds,setQuaternionFromProperEuler:Hu,normalize:xt,denormalize:Dn});class Se{constructor(e=0,t=0){Se.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ln{constructor(){ln.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(e,t,n,i,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],m=n[5],v=n[8],p=i[0],f=i[3],b=i[6],x=i[1],g=i[4],_=i[7],w=i[2],S=i[5],L=i[8];return r[0]=o*p+a*x+l*w,r[3]=o*f+a*g+l*S,r[6]=o*b+a*_+l*L,r[1]=c*p+u*x+d*w,r[4]=c*f+u*g+d*S,r[7]=c*b+u*_+d*L,r[2]=h*p+m*x+v*w,r[5]=h*f+m*g+v*S,r[8]=h*b+m*_+v*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,m=c*r-o*l,v=t*d+n*h+i*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/v;return e[0]=d*p,e[1]=(i*c-u*n)*p,e[2]=(a*n-i*o)*p,e[3]=h*p,e[4]=(u*t-i*l)*p,e[5]=(i*r-a*t)*p,e[6]=m*p,e[7]=(n*l-c*t)*p,e[8]=(o*t-n*r)*p,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Fs.makeScale(e,t)),this}rotate(e){return this.premultiply(Fs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fs.makeTranslation(e,t)),this}makeTranslation(e,t){return this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Fs=new ln;function nc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function hr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ni(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function is(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Os={[Jt]:{[dr]:ni},[dr]:{[Jt]:is}},jt={legacyMode:!0,get workingColorSpace(){return dr},set workingColorSpace(s){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(s,e,t){if(this.legacyMode||e===t||!e||!t)return s;if(Os[e]&&Os[e][t]!==void 0){const n=Os[e][t];return s.r=n(s.r),s.g=n(s.g),s.b=n(s.b),s}throw new Error("Unsupported color space conversion.")},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)}},ic={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zt={r:0,g:0,b:0},hn={h:0,s:0,l:0},wr={h:0,s:0,l:0};function ks(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function Sr(s,e){return e.r=s.r,e.g=s.g,e.b=s.b,e}class st{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,jt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=jt.workingColorSpace){return this.r=e,this.g=t,this.b=n,jt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=jt.workingColorSpace){if(e=ka(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ks(o,r,e+1/3),this.g=ks(o,r,e),this.b=ks(o,r,e-1/3)}return jt.toWorkingColorSpace(this,i),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,jt.toWorkingColorSpace(this,t),n(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,jt.toWorkingColorSpace(this,t),n(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)){const l=parseFloat(r[1])/360,c=parseFloat(r[2])/100,u=parseFloat(r[3])/100;return n(r[4]),this.setHSL(l,c,u,t)}break}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.r=parseInt(r.charAt(0)+r.charAt(0),16)/255,this.g=parseInt(r.charAt(1)+r.charAt(1),16)/255,this.b=parseInt(r.charAt(2)+r.charAt(2),16)/255,jt.toWorkingColorSpace(this,t),this;if(o===6)return this.r=parseInt(r.charAt(0)+r.charAt(1),16)/255,this.g=parseInt(r.charAt(2)+r.charAt(3),16)/255,this.b=parseInt(r.charAt(4)+r.charAt(5),16)/255,jt.toWorkingColorSpace(this,t),this}return e&&e.length>0?this.setColorName(e,t):this}setColorName(e,t=Jt){const n=ic[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return jt.fromWorkingColorSpace(Sr(this,zt),e),Ot(zt.r*255,0,255)<<16^Ot(zt.g*255,0,255)<<8^Ot(zt.b*255,0,255)<<0}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=jt.workingColorSpace){jt.fromWorkingColorSpace(Sr(this,zt),t);const n=zt.r,i=zt.g,r=zt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=jt.workingColorSpace){return jt.fromWorkingColorSpace(Sr(this,zt),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Jt){return jt.fromWorkingColorSpace(Sr(this,zt),e),e!==Jt?`color(${e} ${zt.r} ${zt.g} ${zt.b})`:`rgb(${zt.r*255|0},${zt.g*255|0},${zt.b*255|0})`}offsetHSL(e,t,n){return this.getHSL(hn),hn.h+=e,hn.s+=t,hn.l+=n,this.setHSL(hn.h,hn.s,hn.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hn),e.getHSL(wr);const n=sr(hn.h,wr.h,t),i=sr(hn.s,wr.s,t),r=sr(hn.l,wr.l,t);return this.setHSL(n,i,r),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}st.NAMES=ic;let mi;class rc{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{mi===void 0&&(mi=hr("canvas")),mi.width=e.width,mi.height=e.height;const n=mi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=mi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=hr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}class sc{constructor(e=null){this.isSource=!0,this.uuid=wn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ns(i[o].image)):r.push(Ns(i[o]))}else r=Ns(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ns(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?rc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wu=0;class Kt extends ui{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,n=gn,i=gn,r=un,o=cr,a=xn,l=si,c=Kt.DEFAULT_ANISOTROPY,u=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=wn(),this.name="",this.source=new sc(e),this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ln,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ec)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _a:e.x=e.x-Math.floor(e.x);break;case gn:e.x=e.x<0?0:1;break;case ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _a:e.y=e.y-Math.floor(e.y);break;case gn:e.y=e.y<0?0:1;break;case ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=ec;Kt.DEFAULT_ANISOTROPY=1;class pt{constructor(e=0,t=0,n=0,i=1){pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],m=l[5],v=l[9],p=l[2],f=l[6],b=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-p)<.01&&Math.abs(v-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+p)<.1&&Math.abs(v+f)<.1&&Math.abs(c+m+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(c+1)/2,_=(m+1)/2,w=(b+1)/2,S=(u+h)/4,L=(d+p)/4,y=(v+f)/4;return g>_&&g>w?g<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(g),i=S/n,r=L/n):_>w?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=y/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=L/r,i=y/r),this.set(n,i,r,t),this}let x=Math.sqrt((f-v)*(f-v)+(d-p)*(d-p)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(f-v)/x,this.y=(d-p)/x,this.z=(h-u)/x,this.w=Math.acos((c+m+b-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class oi extends ui{constructor(e=1,t=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);const i={width:e,height:t,depth:1};this.texture=new Kt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:un,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new sc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ac extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qu extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class li{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3];const h=r[o+0],m=r[o+1],v=r[o+2],p=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=m,e[t+2]=v,e[t+3]=p;return}if(d!==p||l!==h||c!==m||u!==v){let f=1-a;const b=l*h+c*m+u*v+d*p,x=b>=0?1:-1,g=1-b*b;if(g>Number.EPSILON){const w=Math.sqrt(g),S=Math.atan2(w,b*x);f=Math.sin(f*S)/w,a=Math.sin(a*S)/w}const _=a*x;if(l=l*f+h*_,c=c*f+m*_,u=u*f+v*_,d=d*f+p*_,f===1-a){const w=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=w,c*=w,u*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[o],h=r[o+1],m=r[o+2],v=r[o+3];return e[t]=a*v+u*d+l*m-c*h,e[t+1]=l*v+u*h+c*d-a*m,e[t+2]=c*v+u*m+a*h-l*d,e[t+3]=u*v-a*d-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(r/2),h=l(n/2),m=l(i/2),v=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*m*v,this._y=c*m*d-h*u*v,this._z=c*u*v+h*m*d,this._w=c*u*d-h*m*v;break;case"YXZ":this._x=h*u*d+c*m*v,this._y=c*m*d-h*u*v,this._z=c*u*v-h*m*d,this._w=c*u*d+h*m*v;break;case"ZXY":this._x=h*u*d-c*m*v,this._y=c*m*d+h*u*v,this._z=c*u*v+h*m*d,this._w=c*u*d-h*m*v;break;case"ZYX":this._x=h*u*d-c*m*v,this._y=c*m*d+h*u*v,this._z=c*u*v-h*m*d,this._w=c*u*d+h*m*v;break;case"YZX":this._x=h*u*d+c*m*v,this._y=c*m*d+h*u*v,this._z=c*u*v-h*m*d,this._w=c*u*d-h*m*v;break;case"XZY":this._x=h*u*d-c*m*v,this._y=c*m*d-h*u*v,this._z=c*u*v+h*m*d,this._w=c*u*d+h*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-i)*m}else if(n>a&&n>d){const m=2*Math.sqrt(1+n-a-d);this._w=(u-l)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+c)/m}else if(a>d){const m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-n-a);this._w=(o-i)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,n=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Do.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Do.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=l*t+o*i-a*n,u=l*n+a*t-r*i,d=l*i+r*n-o*t,h=-r*t-o*n-a*i;return this.x=c*l+h*-r+u*-a-d*-o,this.y=u*l+h*-o+d*-r-c*-a,this.z=d*l+h*-a+c*-o-u*-r,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Us.copy(this).projectOnVector(e),this.sub(Us)}reflect(e){return this.sub(Us.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Us=new z,Do=new li;class Gn{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.length;l<c;l+=3){const u=e[l],d=e[l+1],h=e[l+2];u<t&&(t=u),d<n&&(n=d),h<i&&(i=h),u>r&&(r=u),d>o&&(o=d),h>a&&(a=h)}return this.min.set(t,n,i),this.max.set(r,o,a),this}setFromBufferAttribute(e){let t=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.count;l<c;l++){const u=e.getX(l),d=e.getY(l),h=e.getZ(l);u<t&&(t=u),d<n&&(n=d),h<i&&(i=h),u>r&&(r=u),d>o&&(o=d),h>a&&(a=h)}return this.min.set(t,n,i),this.max.set(r,o,a),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0)if(t&&n.attributes!=null&&n.attributes.position!==void 0){const r=n.attributes.position;for(let o=0,a=r.count;o<a;o++)Wn.fromBufferAttribute(r,o).applyMatrix4(e.matrixWorld),this.expandByPoint(Wn)}else n.boundingBox===null&&n.computeBoundingBox(),Bs.copy(n.boundingBox),Bs.applyMatrix4(e.matrixWorld),this.union(Bs);const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($i),Mr.subVectors(this.max,$i),gi.subVectors(e.a,$i),xi.subVectors(e.b,$i),vi.subVectors(e.c,$i),zn.subVectors(xi,gi),Fn.subVectors(vi,xi),qn.subVectors(gi,vi);let t=[0,-zn.z,zn.y,0,-Fn.z,Fn.y,0,-qn.z,qn.y,zn.z,0,-zn.x,Fn.z,0,-Fn.x,qn.z,0,-qn.x,-zn.y,zn.x,0,-Fn.y,Fn.x,0,-qn.y,qn.x,0];return!Gs(t,gi,xi,vi,Mr)||(t=[1,0,0,0,1,0,0,0,1],!Gs(t,gi,xi,vi,Mr))?!1:(Er.crossVectors(zn,Fn),t=[Er.x,Er.y,Er.z],Gs(t,gi,xi,vi,Mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return Wn.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const En=[new z,new z,new z,new z,new z,new z,new z,new z],Wn=new z,Bs=new Gn,gi=new z,xi=new z,vi=new z,zn=new z,Fn=new z,qn=new z,$i=new z,Mr=new z,Er=new z,$n=new z;function Gs(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){$n.fromArray(s,r);const a=i.x*Math.abs($n.x)+i.y*Math.abs($n.y)+i.z*Math.abs($n.z),l=e.dot($n),c=t.dot($n),u=n.dot($n);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const $u=new Gn,ji=new z,Vs=new z;class di{constructor(e=new z,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):$u.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ji.subVectors(e,this.center);const t=ji.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ji,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ji.copy(e.center).add(Vs)),this.expandByPoint(ji.copy(e.center).sub(Vs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Tn=new z,Hs=new z,Tr=new z,On=new z,Ws=new z,Ar=new z,qs=new z;class ms{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.direction).multiplyScalar(t).add(this.origin),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Hs.copy(e).add(t).multiplyScalar(.5),Tr.copy(t).sub(e).normalize(),On.copy(this.origin).sub(Hs);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Tr),a=On.dot(this.direction),l=-On.dot(Tr),c=On.lengthSq(),u=Math.abs(1-o*o);let d,h,m,v;if(u>0)if(d=o*l-a,h=o*a-l,v=r*u,d>=0)if(h>=-v)if(h<=v){const p=1/u;d*=p,h*=p,m=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*l)+c;else h<=-v?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c):h<=v?(d=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*l)+c;return n&&n.copy(this.direction).multiplyScalar(d).add(this.origin),i&&i.copy(Tr).multiplyScalar(h).add(Hs),m}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);const n=Tn.dot(this.direction),i=Tn.dot(Tn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return a<0&&l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,i,r){Ws.subVectors(t,e),Ar.subVectors(n,e),qs.crossVectors(Ws,Ar);let o=this.direction.dot(qs),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;On.subVectors(this.origin,e);const l=a*this.direction.dot(Ar.crossVectors(On,Ar));if(l<0)return null;const c=a*this.direction.dot(Ws.cross(On));if(c<0||l+c>o)return null;const u=-a*On.dot(qs);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wt{constructor(){wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(e,t,n,i,r,o,a,l,c,u,d,h,m,v,p,f){const b=this.elements;return b[0]=e,b[4]=t,b[8]=n,b[12]=i,b[1]=r,b[5]=o,b[9]=a,b[13]=l,b[2]=c,b[6]=u,b[10]=d,b[14]=h,b[3]=m,b[7]=v,b[11]=p,b[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/yi.setFromMatrixColumn(e,0).length(),r=1/yi.setFromMatrixColumn(e,1).length(),o=1/yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=o*u,m=o*d,v=a*u,p=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+v*c,t[5]=h-p*c,t[9]=-a*l,t[2]=p-h*c,t[6]=v+m*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,m=l*d,v=c*u,p=c*d;t[0]=h+p*a,t[4]=v*a-m,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=m*a-v,t[6]=p+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,m=l*d,v=c*u,p=c*d;t[0]=h-p*a,t[4]=-o*d,t[8]=v+m*a,t[1]=m+v*a,t[5]=o*u,t[9]=p-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,m=o*d,v=a*u,p=a*d;t[0]=l*u,t[4]=v*c-m,t[8]=h*c+p,t[1]=l*d,t[5]=p*c+h,t[9]=m*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,m=o*c,v=a*l,p=a*c;t[0]=l*u,t[4]=p-h*d,t[8]=v*d+m,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*d+v,t[10]=h-p*d}else if(e.order==="XZY"){const h=o*l,m=o*c,v=a*l,p=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+p,t[5]=o*u,t[9]=m*d-v,t[2]=v*d-m,t[6]=a*u,t[10]=p*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ju,e,Xu)}lookAt(e,t,n){const i=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),kn.crossVectors(n,rn),kn.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),kn.crossVectors(n,rn)),kn.normalize(),Cr.crossVectors(rn,kn),i[0]=kn.x,i[4]=Cr.x,i[8]=rn.x,i[1]=kn.y,i[5]=Cr.y,i[9]=rn.y,i[2]=kn.z,i[6]=Cr.z,i[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],m=n[13],v=n[2],p=n[6],f=n[10],b=n[14],x=n[3],g=n[7],_=n[11],w=n[15],S=i[0],L=i[4],y=i[8],M=i[12],C=i[1],R=i[5],F=i[9],D=i[13],I=i[2],O=i[6],q=i[10],j=i[14],W=i[3],te=i[7],se=i[11],N=i[15];return r[0]=o*S+a*C+l*I+c*W,r[4]=o*L+a*R+l*O+c*te,r[8]=o*y+a*F+l*q+c*se,r[12]=o*M+a*D+l*j+c*N,r[1]=u*S+d*C+h*I+m*W,r[5]=u*L+d*R+h*O+m*te,r[9]=u*y+d*F+h*q+m*se,r[13]=u*M+d*D+h*j+m*N,r[2]=v*S+p*C+f*I+b*W,r[6]=v*L+p*R+f*O+b*te,r[10]=v*y+p*F+f*q+b*se,r[14]=v*M+p*D+f*j+b*N,r[3]=x*S+g*C+_*I+w*W,r[7]=x*L+g*R+_*O+w*te,r[11]=x*y+g*F+_*q+w*se,r[15]=x*M+g*D+_*j+w*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],m=e[14],v=e[3],p=e[7],f=e[11],b=e[15];return v*(+r*l*d-i*c*d-r*a*h+n*c*h+i*a*m-n*l*m)+p*(+t*l*m-t*c*h+r*o*h-i*o*m+i*c*u-r*l*u)+f*(+t*c*d-t*a*m-r*o*d+n*o*m+r*a*u-n*c*u)+b*(-i*a*u-t*l*d+t*a*h+i*o*d-n*o*h+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],m=e[11],v=e[12],p=e[13],f=e[14],b=e[15],x=d*f*c-p*h*c+p*l*m-a*f*m-d*l*b+a*h*b,g=v*h*c-u*f*c-v*l*m+o*f*m+u*l*b-o*h*b,_=u*p*c-v*d*c+v*a*m-o*p*m-u*a*b+o*d*b,w=v*d*l-u*p*l-v*a*h+o*p*h+u*a*f-o*d*f,S=t*x+n*g+i*_+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/S;return e[0]=x*L,e[1]=(p*h*r-d*f*r-p*i*m+n*f*m+d*i*b-n*h*b)*L,e[2]=(a*f*r-p*l*r+p*i*c-n*f*c-a*i*b+n*l*b)*L,e[3]=(d*l*r-a*h*r-d*i*c+n*h*c+a*i*m-n*l*m)*L,e[4]=g*L,e[5]=(u*f*r-v*h*r+v*i*m-t*f*m-u*i*b+t*h*b)*L,e[6]=(v*l*r-o*f*r-v*i*c+t*f*c+o*i*b-t*l*b)*L,e[7]=(o*h*r-u*l*r+u*i*c-t*h*c-o*i*m+t*l*m)*L,e[8]=_*L,e[9]=(v*d*r-u*p*r-v*n*m+t*p*m+u*n*b-t*d*b)*L,e[10]=(o*p*r-v*a*r+v*n*c-t*p*c-o*n*b+t*a*b)*L,e[11]=(u*a*r-o*d*r-u*n*c+t*d*c+o*n*m-t*a*m)*L,e[12]=w*L,e[13]=(u*p*i-v*d*i+v*n*h-t*p*h-u*n*f+t*d*f)*L,e[14]=(v*a*i-o*p*i-v*n*l+t*p*l+o*n*f-t*a*f)*L,e[15]=(o*d*i-u*a*i+u*n*l-t*d*l-o*n*h+t*a*h)*L,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,m=r*u,v=r*d,p=o*u,f=o*d,b=a*d,x=l*c,g=l*u,_=l*d,w=n.x,S=n.y,L=n.z;return i[0]=(1-(p+b))*w,i[1]=(m+_)*w,i[2]=(v-g)*w,i[3]=0,i[4]=(m-_)*S,i[5]=(1-(h+b))*S,i[6]=(f+x)*S,i[7]=0,i[8]=(v+g)*L,i[9]=(f-x)*L,i[10]=(1-(h+p))*L,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=yi.set(i[0],i[1],i[2]).length();const o=yi.set(i[4],i[5],i[6]).length(),a=yi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],fn.copy(this);const c=1/r,u=1/o,d=1/a;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=u,fn.elements[5]*=u,fn.elements[6]*=u,fn.elements[8]*=d,fn.elements[9]*=d,fn.elements[10]*=d,t.setFromRotationMatrix(fn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o){const a=this.elements,l=2*r/(t-e),c=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),h=-(o+r)/(o-r),m=-2*o*r/(o-r);return a[0]=l,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=c,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=h,a[14]=m,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,i,r,o){const a=this.elements,l=1/(t-e),c=1/(n-i),u=1/(o-r),d=(t+e)*l,h=(n+i)*c,m=(o+r)*u;return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-d,a[1]=0,a[5]=2*c,a[9]=0,a[13]=-h,a[2]=0,a[6]=0,a[10]=-2*u,a[14]=-m,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const yi=new z,fn=new wt,ju=new z(0,0,0),Xu=new z(1,1,1),kn=new z,Cr=new z,rn=new z,Io=new wt,zo=new li;class xr{constructor(e=0,t=0,n=0,i=xr.DefaultOrder){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Io.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Io,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zo.setFromEuler(this),this.setFromQuaternion(zo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}toVector3(){console.error("THREE.Euler: .toVector3() has been removed. Use Vector3.setFromEuler() instead")}}xr.DefaultOrder="XYZ";xr.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];class Na{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Yu=0;const Fo=new z,_i=new li,An=new wt,Lr=new z,Xi=new z,Zu=new z,Ju=new li,Oo=new z(1,0,0),ko=new z(0,1,0),No=new z(0,0,1),Ku={type:"added"},Uo={type:"removed"};class kt extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DefaultUp.clone();const e=new z,t=new xr,n=new li,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new wt},normalMatrix:{value:new ln}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=kt.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=kt.DefaultMatrixWorldAutoUpdate,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.multiply(_i),this}rotateOnWorldAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.premultiply(_i),this}rotateX(e){return this.rotateOnAxis(Oo,e)}rotateY(e){return this.rotateOnAxis(ko,e)}rotateZ(e){return this.rotateOnAxis(No,e)}translateOnAxis(e,t){return Fo.copy(e).applyQuaternion(this.quaternion),this.position.add(Fo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oo,e)}translateY(e){return this.translateOnAxis(ko,e)}translateZ(e){return this.translateOnAxis(No,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lr.copy(e):Lr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Xi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Xi,Lr,this.up):An.lookAt(Lr,Xi,this.up),this.quaternion.setFromRotationMatrix(An),i&&(An.extractRotation(i.matrixWorld),_i.setFromRotationMatrix(An),this.quaternion.premultiply(_i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Ku)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uo)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(Uo)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t){let n=[];this[e]===t&&n.push(this);for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectsByProperty(e,t);o.length>0&&(n=n.concat(o))}return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,e,Zu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,Ju,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++){const r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++){const a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),m=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}kt.DefaultUp=new z(0,1,0);kt.DefaultMatrixAutoUpdate=!0;kt.DefaultMatrixWorldAutoUpdate=!0;const pn=new z,Cn=new z,$s=new z,Ln=new z,bi=new z,wi=new z,Bo=new z,js=new z,Xs=new z,Ys=new z;class Rn{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),pn.subVectors(e,t),i.cross(pn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){pn.subVectors(i,t),Cn.subVectors(n,t),$s.subVectors(e,t);const o=pn.dot(pn),a=pn.dot(Cn),l=pn.dot($s),c=Cn.dot(Cn),u=Cn.dot($s),d=o*c-a*a;if(d===0)return r.set(-2,-1,-1);const h=1/d,m=(c*l-a*u)*h,v=(o*u-a*l)*h;return r.set(1-m-v,v,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ln),Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getUV(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Ln),l.set(0,0),l.addScaledVector(r,Ln.x),l.addScaledVector(o,Ln.y),l.addScaledVector(a,Ln.z),l}static isFrontFacing(e,t,n,i){return pn.subVectors(n,t),Cn.subVectors(e,t),pn.cross(Cn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),pn.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return Rn.getUV(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;bi.subVectors(i,n),wi.subVectors(r,n),js.subVectors(e,n);const l=bi.dot(js),c=wi.dot(js);if(l<=0&&c<=0)return t.copy(n);Xs.subVectors(e,i);const u=bi.dot(Xs),d=wi.dot(Xs);if(u>=0&&d<=u)return t.copy(i);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(bi,o);Ys.subVectors(e,r);const m=bi.dot(Ys),v=wi.dot(Ys);if(v>=0&&m<=v)return t.copy(r);const p=m*c-l*v;if(p<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(n).addScaledVector(wi,a);const f=u*v-m*d;if(f<=0&&d-u>=0&&m-v>=0)return Bo.subVectors(r,i),a=(d-u)/(d-u+(m-v)),t.copy(i).addScaledVector(Bo,a);const b=1/(f+p+h);return o=p*b,a=h*b,t.copy(n).addScaledVector(bi,o).addScaledVector(wi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let Qu=0;class Vn extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=ki,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Kl,this.blendDst=Ql,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn("THREE.Material: '"+t+"' parameter is undefined.");continue}const i=this[t];if(i===void 0){console.warn("THREE."+this.type+": '"+t+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class nn extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Dt=new z,Pr=new Se;class It{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wa,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix3(e),this.setXY(t,Pr.x,Pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wa&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class oc extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class lc extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class At extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ed=0;const cn=new wt,Zs=new kt,Si=new z,sn=new Gn,Yi=new Gn,Bt=new z;class _t extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nc(e)?lc:oc)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ln().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return Zs.lookAt(e),Zs.updateMatrix(),this.applyMatrix4(Zs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new At(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Yi.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(sn.min,Yi.min),sn.expandByPoint(Bt),Bt.addVectors(sn.max,Yi.max),sn.expandByPoint(Bt)):(sn.expandByPoint(Yi.min),sn.expandByPoint(Yi.max))}sn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Bt.fromBufferAttribute(a,c),l&&(Si.fromBufferAttribute(e,c),Bt.add(Si)),i=Math.max(i,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],u=[];for(let C=0;C<a;C++)c[C]=new z,u[C]=new z;const d=new z,h=new z,m=new z,v=new Se,p=new Se,f=new Se,b=new z,x=new z;function g(C,R,F){d.fromArray(i,C*3),h.fromArray(i,R*3),m.fromArray(i,F*3),v.fromArray(o,C*2),p.fromArray(o,R*2),f.fromArray(o,F*2),h.sub(d),m.sub(d),p.sub(v),f.sub(v);const D=1/(p.x*f.y-f.x*p.y);isFinite(D)&&(b.copy(h).multiplyScalar(f.y).addScaledVector(m,-p.y).multiplyScalar(D),x.copy(m).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(D),c[C].add(b),c[R].add(b),c[F].add(b),u[C].add(x),u[R].add(x),u[F].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:n.length}]);for(let C=0,R=_.length;C<R;++C){const F=_[C],D=F.start,I=F.count;for(let O=D,q=D+I;O<q;O+=3)g(n[O+0],n[O+1],n[O+2])}const w=new z,S=new z,L=new z,y=new z;function M(C){L.fromArray(r,C*3),y.copy(L);const R=c[C];w.copy(R),w.sub(L.multiplyScalar(L.dot(R))).normalize(),S.crossVectors(y,R);const D=S.dot(u[C])<0?-1:1;l[C*4]=w.x,l[C*4+1]=w.y,l[C*4+2]=w.z,l[C*4+3]=D}for(let C=0,R=_.length;C<R;++C){const F=_[C],D=F.start,I=F.count;for(let O=D,q=D+I;O<q;O+=3)M(n[O+0]),M(n[O+1]),M(n[O+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);const i=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,d=new z;if(e)for(let h=0,m=e.count;h<m;h+=3){const v=e.getX(h+0),p=e.getX(h+1),f=e.getX(h+2);i.fromBufferAttribute(t,v),r.fromBufferAttribute(t,p),o.fromBufferAttribute(t,f),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,f),a.add(u),l.add(u),c.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u);let m=0,v=0;for(let p=0,f=l.length;p<f;p++){a.isInterleavedBufferAttribute?m=l[p]*a.data.stride+a.offset:m=l[p]*u;for(let b=0;b<u;b++)h[v++]=c[m++]}return new It(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new _t,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){const h=c[u],m=e(h,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,e.parameters!==void 0&&(this.parameters=Object.assign({},e.parameters)),this}dispose(){this.dispatchEvent({type:"dispose"})}}const Go=new wt,Mi=new ms,Js=new di,Zi=new z,Ji=new z,Ki=new z,Ks=new z,Rr=new z,Dr=new Se,Ir=new Se,zr=new Se,Qs=new z,Fr=new z;class nt extends kt{constructor(e=new _t,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Rr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],d=r[l];u!==0&&(Ks.fromBufferAttribute(d,e),o?Rr.addScaledVector(Ks,u):Rr.addScaledVector(Ks.sub(t),u))}t.add(Rr)}return this.isSkinnedMesh&&this.boneTransform(e,t),t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(r),e.ray.intersectsSphere(Js)===!1)||(Go.copy(r).invert(),Mi.copy(e.ray).applyMatrix4(Go),n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1))return;let o;const a=n.index,l=n.attributes.position,c=n.attributes.uv,u=n.attributes.uv2,d=n.groups,h=n.drawRange;if(a!==null)if(Array.isArray(i))for(let m=0,v=d.length;m<v;m++){const p=d[m],f=i[p.materialIndex],b=Math.max(p.start,h.start),x=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let g=b,_=x;g<_;g+=3){const w=a.getX(g),S=a.getX(g+1),L=a.getX(g+2);o=Or(this,f,e,Mi,c,u,w,S,L),o&&(o.faceIndex=Math.floor(g/3),o.face.materialIndex=p.materialIndex,t.push(o))}}else{const m=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let p=m,f=v;p<f;p+=3){const b=a.getX(p),x=a.getX(p+1),g=a.getX(p+2);o=Or(this,i,e,Mi,c,u,b,x,g),o&&(o.faceIndex=Math.floor(p/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(i))for(let m=0,v=d.length;m<v;m++){const p=d[m],f=i[p.materialIndex],b=Math.max(p.start,h.start),x=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let g=b,_=x;g<_;g+=3){const w=g,S=g+1,L=g+2;o=Or(this,f,e,Mi,c,u,w,S,L),o&&(o.faceIndex=Math.floor(g/3),o.face.materialIndex=p.materialIndex,t.push(o))}}else{const m=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let p=m,f=v;p<f;p+=3){const b=p,x=p+1,g=p+2;o=Or(this,i,e,Mi,c,u,b,x,g),o&&(o.faceIndex=Math.floor(p/3),t.push(o))}}}}function td(s,e,t,n,i,r,o,a){let l;if(e.side===Gt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===ri,a),l===null)return null;Fr.copy(a),Fr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Fr);return c<t.near||c>t.far?null:{distance:c,point:Fr.clone(),object:s}}function Or(s,e,t,n,i,r,o,a,l){s.getVertexPosition(o,Zi),s.getVertexPosition(a,Ji),s.getVertexPosition(l,Ki);const c=td(s,e,t,n,Zi,Ji,Ki,Qs);if(c){i&&(Dr.fromBufferAttribute(i,o),Ir.fromBufferAttribute(i,a),zr.fromBufferAttribute(i,l),c.uv=Rn.getUV(Qs,Zi,Ji,Ki,Dr,Ir,zr,new Se)),r&&(Dr.fromBufferAttribute(r,o),Ir.fromBufferAttribute(r,a),zr.fromBufferAttribute(r,l),c.uv2=Rn.getUV(Qs,Zi,Ji,Ki,Dr,Ir,zr,new Se));const u={a:o,b:a,c:l,normal:new z,materialIndex:0};Rn.getNormal(Zi,Ji,Ki,u.normal),c.face=u}return c}class vr extends _t{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],d=[];let h=0,m=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,i,o,2),v("x","z","y",1,-1,e,n,-t,i,o,3),v("x","y","z",1,-1,e,t,n,i,r,4),v("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(d,2));function v(p,f,b,x,g,_,w,S,L,y,M){const C=_/L,R=w/y,F=_/2,D=w/2,I=S/2,O=L+1,q=y+1;let j=0,W=0;const te=new z;for(let se=0;se<q;se++){const N=se*R-D;for(let V=0;V<O;V++){const K=V*C-F;te[p]=K*x,te[f]=N*g,te[b]=I,c.push(te.x,te.y,te.z),te[p]=0,te[f]=0,te[b]=S>0?1:-1,u.push(te.x,te.y,te.z),d.push(V/L),d.push(1-se/y),j+=1}}for(let se=0;se<y;se++)for(let N=0;N<L;N++){const V=h+N+O*se,K=h+N+O*(se+1),le=h+(N+1)+O*(se+1),he=h+(N+1)+O*se;l.push(V,K,he),l.push(K,le,he),W+=6}a.addGroup(m,W,M),m+=W,h+=j}}static fromJSON(e){return new vr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Hi(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Yt(s){const e={};for(let t=0;t<s.length;t++){const n=Hi(s[t]);for(const i in n)e[i]=n[i]}return e}function nd(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function cc(s){return s.getRenderTarget()===null&&s.outputEncoding===yt?Jt:dr}const Ua={clone:Hi,merge:Yt};var id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qt extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=id,this.fragmentShader=rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hi(e.uniforms),this.uniformsGroups=nd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class uc extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class $t extends uc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return us*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(rr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ei=-90,Ti=1;class sd extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n;const i=new $t(Ei,Ti,e,t);i.layers=this.layers,i.up.set(0,1,0),i.lookAt(1,0,0),this.add(i);const r=new $t(Ei,Ti,e,t);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(-1,0,0),this.add(r);const o=new $t(Ei,Ti,e,t);o.layers=this.layers,o.up.set(0,0,-1),o.lookAt(0,1,0),this.add(o);const a=new $t(Ei,Ti,e,t);a.layers=this.layers,a.up.set(0,0,1),a.lookAt(0,-1,0),this.add(a);const l=new $t(Ei,Ti,e,t);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);const c=new $t(Ei,Ti,e,t);c.layers=this.layers,c.up.set(0,1,0),c.lookAt(0,0,-1),this.add(c)}update(e,t){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[i,r,o,a,l,c]=this.children,u=e.getRenderTarget(),d=e.toneMapping,h=e.xr.enabled;e.toneMapping=In,e.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,i),e.setRenderTarget(n,1),e.render(t,r),e.setRenderTarget(n,2),e.render(t,o),e.setRenderTarget(n,3),e.render(t,a),e.setRenderTarget(n,4),e.render(t,l),n.texture.generateMipmaps=m,e.setRenderTarget(n,5),e.render(t,c),e.setRenderTarget(u),e.toneMapping=d,e.xr.enabled=h,n.texture.needsPMREMUpdate=!0}}class dc extends Kt{constructor(e,t,n,i,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Bi,super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ad extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new dc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new vr(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:Hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Bn});r.uniforms.tEquirect.value=t;const o=new nt(i,r),a=t.minFilter;return t.minFilter===cr&&(t.minFilter=un),new sd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const ea=new z,od=new z,ld=new ln;class Yn{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ea.subVectors(n,t).cross(od.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){const n=e.delta(ea),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(n).multiplyScalar(r).add(e.start)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ld.getNormalMatrix(e),i=this.coplanarPoint(ea).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ai=new di,kr=new z;class Ba{constructor(e=new Yn,t=new Yn,n=new Yn,i=new Yn,r=new Yn,o=new Yn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){const t=this.planes,n=e.elements,i=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],u=n[6],d=n[7],h=n[8],m=n[9],v=n[10],p=n[11],f=n[12],b=n[13],x=n[14],g=n[15];return t[0].setComponents(a-i,d-l,p-h,g-f).normalize(),t[1].setComponents(a+i,d+l,p+h,g+f).normalize(),t[2].setComponents(a+r,d+c,p+m,g+b).normalize(),t[3].setComponents(a-r,d-c,p-m,g-b).normalize(),t[4].setComponents(a-o,d-u,p-v,g-x).normalize(),t[5].setComponents(a+o,d+u,p+v,g+x).normalize(),this}intersectsObject(e){const t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSprite(e){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(kr.x=i.normal.x>0?e.max.x:e.min.x,kr.y=i.normal.y>0?e.max.y:e.min.y,kr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(kr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function hc(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function cd(s,e){const t=e.isWebGL2,n=new WeakMap;function i(c,u){const d=c.array,h=c.usage,m=s.createBuffer();s.bindBuffer(u,m),s.bufferData(u,d,h),c.onUploadCallback();let v;if(d instanceof Float32Array)v=5126;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)v=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=5123;else if(d instanceof Int16Array)v=5122;else if(d instanceof Uint32Array)v=5125;else if(d instanceof Int32Array)v=5124;else if(d instanceof Int8Array)v=5120;else if(d instanceof Uint8Array)v=5121;else if(d instanceof Uint8ClampedArray)v=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version}}function r(c,u,d){const h=u.array,m=u.updateRange;s.bindBuffer(d,c),m.count===-1?s.bufferSubData(d,0,h):(t?s.bufferSubData(d,m.offset*h.BYTES_PER_ELEMENT,h,m.offset,m.count):s.bufferSubData(d,m.offset*h.BYTES_PER_ELEMENT,h.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);u&&(s.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const h=n.get(c);(!h||h.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const d=n.get(c);d===void 0?n.set(c,i(c,u)):d.version<c.version&&(r(d.buffer,c,u),d.version=c.version)}return{get:o,remove:a,update:l}}class gs extends _t{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=e/a,h=t/l,m=[],v=[],p=[],f=[];for(let b=0;b<u;b++){const x=b*h-o;for(let g=0;g<c;g++){const _=g*d-r;v.push(_,-x,0),p.push(0,0,1),f.push(g/a),f.push(1-b/l)}}for(let b=0;b<l;b++)for(let x=0;x<a;x++){const g=x+c*b,_=x+c*(b+1),w=x+1+c*(b+1),S=x+1+c*b;m.push(g,_,S),m.push(_,w,S)}this.setIndex(m),this.setAttribute("position",new At(v,3)),this.setAttribute("normal",new At(p,3)),this.setAttribute("uv",new At(f,2))}static fromJSON(e){return new gs(e.width,e.height,e.widthSegments,e.heightSegments)}}var ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,md=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gd="vec3 transformed = vec3( position );",xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vd=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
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
#endif`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,_d=`#ifdef USE_BUMPMAP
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ld=`#define PI 3.141592653589793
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
}`,Pd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rd=`vec3 transformedNormal = objectNormal;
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
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Od="gl_FragColor = linearToOutputTexel( gl_FragColor );",kd=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$d=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jd=`#ifdef USE_GRADIENTMAP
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
}`,Xd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Yd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kd=`uniform bool receiveShadow;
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
#endif`,Qd=`#if defined( USE_ENVMAP )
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
#endif`,eh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,th=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ih=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rh=`PhysicalMaterial material;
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
#endif`,sh=`struct PhysicalMaterial {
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
}`,ah=`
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
#endif`,oh=`#if defined( RE_IndirectDiffuse )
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
#endif`,lh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,ch=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uh=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dh=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,hh=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,fh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ph=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yh=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_h=`#ifdef USE_MORPHNORMALS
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
#endif`,bh=`#ifdef USE_MORPHTARGETS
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
#endif`,wh=`#ifdef USE_MORPHTARGETS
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
#endif`,Sh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,Mh=`#ifdef OBJECTSPACE_NORMALMAP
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
#endif`,Eh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Th=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ah=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ch=`#ifdef USE_NORMALMAP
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
#endif`,Lh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,Ph=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,Rh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,Dh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ih=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Oh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hh=`#if defined( USE_SHADOWMAP ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wh=`float getShadowMask() {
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
}`,qh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$h=`#ifdef USE_SKINNING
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
#endif`,jh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xh=`#ifdef USE_SKINNING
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
#endif`,Yh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qh=`#ifdef USE_TRANSMISSION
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
#endif`,ef=`#ifdef USE_TRANSMISSION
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
#endif`,tf=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,nf=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,rf=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,sf=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,af=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,of=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,lf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uf=`uniform sampler2D t2D;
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
}`,df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,mf=`#include <common>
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
}`,gf=`#if DEPTH_PACKING == 3200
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
}`,xf=`#define DISTANCE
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
}`,vf=`#define DISTANCE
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
}`,yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_f=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,bf=`uniform float scale;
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
}`,wf=`uniform vec3 diffuse;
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
}`,Sf=`#include <common>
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
}`,Mf=`uniform vec3 diffuse;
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
}`,Ef=`#define LAMBERT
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
}`,Tf=`#define LAMBERT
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
}`,Af=`#define MATCAP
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
}`,Cf=`#define MATCAP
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
}`,Lf=`#define NORMAL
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
}`,Pf=`#define NORMAL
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
}`,Rf=`#define PHONG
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
}`,Df=`#define PHONG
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
}`,If=`#define STANDARD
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
}`,zf=`#define STANDARD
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
}`,Ff=`#define TOON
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
}`,Of=`#define TOON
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
}`,kf=`uniform float size;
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
}`,Nf=`uniform vec3 diffuse;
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
}`,Uf=`#include <common>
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
}`,Bf=`uniform vec3 color;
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
}`,Gf=`uniform float rotation;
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
}`,Vf=`uniform vec3 diffuse;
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
}`,ct={alphamap_fragment:ud,alphamap_pars_fragment:dd,alphatest_fragment:hd,alphatest_pars_fragment:fd,aomap_fragment:pd,aomap_pars_fragment:md,begin_vertex:gd,beginnormal_vertex:xd,bsdfs:vd,iridescence_fragment:yd,bumpmap_pars_fragment:_d,clipping_planes_fragment:bd,clipping_planes_pars_fragment:wd,clipping_planes_pars_vertex:Sd,clipping_planes_vertex:Md,color_fragment:Ed,color_pars_fragment:Td,color_pars_vertex:Ad,color_vertex:Cd,common:Ld,cube_uv_reflection_fragment:Pd,defaultnormal_vertex:Rd,displacementmap_pars_vertex:Dd,displacementmap_vertex:Id,emissivemap_fragment:zd,emissivemap_pars_fragment:Fd,encodings_fragment:Od,encodings_pars_fragment:kd,envmap_fragment:Nd,envmap_common_pars_fragment:Ud,envmap_pars_fragment:Bd,envmap_pars_vertex:Gd,envmap_physical_pars_fragment:Qd,envmap_vertex:Vd,fog_vertex:Hd,fog_pars_vertex:Wd,fog_fragment:qd,fog_pars_fragment:$d,gradientmap_pars_fragment:jd,lightmap_fragment:Xd,lightmap_pars_fragment:Yd,lights_lambert_fragment:Zd,lights_lambert_pars_fragment:Jd,lights_pars_begin:Kd,lights_toon_fragment:eh,lights_toon_pars_fragment:th,lights_phong_fragment:nh,lights_phong_pars_fragment:ih,lights_physical_fragment:rh,lights_physical_pars_fragment:sh,lights_fragment_begin:ah,lights_fragment_maps:oh,lights_fragment_end:lh,logdepthbuf_fragment:ch,logdepthbuf_pars_fragment:uh,logdepthbuf_pars_vertex:dh,logdepthbuf_vertex:hh,map_fragment:fh,map_pars_fragment:ph,map_particle_fragment:mh,map_particle_pars_fragment:gh,metalnessmap_fragment:xh,metalnessmap_pars_fragment:vh,morphcolor_vertex:yh,morphnormal_vertex:_h,morphtarget_pars_vertex:bh,morphtarget_vertex:wh,normal_fragment_begin:Sh,normal_fragment_maps:Mh,normal_pars_fragment:Eh,normal_pars_vertex:Th,normal_vertex:Ah,normalmap_pars_fragment:Ch,clearcoat_normal_fragment_begin:Lh,clearcoat_normal_fragment_maps:Ph,clearcoat_pars_fragment:Rh,iridescence_pars_fragment:Dh,output_fragment:Ih,packing:zh,premultiplied_alpha_fragment:Fh,project_vertex:Oh,dithering_fragment:kh,dithering_pars_fragment:Nh,roughnessmap_fragment:Uh,roughnessmap_pars_fragment:Bh,shadowmap_pars_fragment:Gh,shadowmap_pars_vertex:Vh,shadowmap_vertex:Hh,shadowmask_pars_fragment:Wh,skinbase_vertex:qh,skinning_pars_vertex:$h,skinning_vertex:jh,skinnormal_vertex:Xh,specularmap_fragment:Yh,specularmap_pars_fragment:Zh,tonemapping_fragment:Jh,tonemapping_pars_fragment:Kh,transmission_fragment:Qh,transmission_pars_fragment:ef,uv_pars_fragment:tf,uv_pars_vertex:nf,uv_vertex:rf,uv2_pars_fragment:sf,uv2_pars_vertex:af,uv2_vertex:of,worldpos_vertex:lf,background_vert:cf,background_frag:uf,backgroundCube_vert:df,backgroundCube_frag:hf,cube_vert:ff,cube_frag:pf,depth_vert:mf,depth_frag:gf,distanceRGBA_vert:xf,distanceRGBA_frag:vf,equirect_vert:yf,equirect_frag:_f,linedashed_vert:bf,linedashed_frag:wf,meshbasic_vert:Sf,meshbasic_frag:Mf,meshlambert_vert:Ef,meshlambert_frag:Tf,meshmatcap_vert:Af,meshmatcap_frag:Cf,meshnormal_vert:Lf,meshnormal_frag:Pf,meshphong_vert:Rf,meshphong_frag:Df,meshphysical_vert:If,meshphysical_frag:zf,meshtoon_vert:Ff,meshtoon_frag:Of,points_vert:kf,points_frag:Nf,shadow_vert:Uf,shadow_frag:Bf,sprite_vert:Gf,sprite_frag:Vf},De={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new ln},uv2Transform:{value:new ln},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new ln}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new ln}}},tn={basic:{uniforms:Yt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Yt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new st(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Yt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Yt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Yt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new st(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Yt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Yt([De.points,De.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Yt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Yt([De.common,De.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Yt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Yt([De.sprite,De.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new ln},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Yt([De.common,De.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Yt([De.lights,De.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};tn.physical={uniforms:Yt([tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new Se(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const Nr={r:0,b:0,g:0};function Hf(s,e,t,n,i,r,o){const a=new st(0);let l=r===!0?0:1,c,u,d=null,h=0,m=null;function v(f,b){let x=!1,g=b.isScene===!0?b.background:null;g&&g.isTexture&&(g=(b.backgroundBlurriness>0?t:e).get(g));const _=s.xr,w=_.getSession&&_.getSession();w&&w.environmentBlendMode==="additive"&&(g=null),g===null?p(a,l):g&&g.isColor&&(p(g,1),x=!0),(s.autoClear||x)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),g&&(g.isCubeTexture||g.mapping===ps)?(u===void 0&&(u=new nt(new vr(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Hi(tn.backgroundCube.uniforms),vertexShader:tn.backgroundCube.vertexShader,fragmentShader:tn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,L,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=g,u.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.toneMapped=g.encoding!==yt,(d!==g||h!==g.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,d=g,h=g.version,m=s.toneMapping),u.layers.enableAll(),f.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new nt(new gs(2,2),new Qt({name:"BackgroundMaterial",uniforms:Hi(tn.background.uniforms),vertexShader:tn.background.vertexShader,fragmentShader:tn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=g.encoding!==yt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||h!==g.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,d=g,h=g.version,m=s.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))}function p(f,b){f.getRGB(Nr,cc(s)),n.buffers.color.setClear(Nr.r,Nr.g,Nr.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(f,b=1){a.set(f),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(f){l=f,p(a,l)},render:v}}function Wf(s,e,t,n){const i=s.getParameter(34921),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=f(null);let c=l,u=!1;function d(I,O,q,j,W){let te=!1;if(o){const se=p(j,q,O);c!==se&&(c=se,m(c.object)),te=b(I,j,q,W),te&&x(I,j,q,W)}else{const se=O.wireframe===!0;(c.geometry!==j.id||c.program!==q.id||c.wireframe!==se)&&(c.geometry=j.id,c.program=q.id,c.wireframe=se,te=!0)}W!==null&&t.update(W,34963),(te||u)&&(u=!1,y(I,O,q,j),W!==null&&s.bindBuffer(34963,t.get(W).buffer))}function h(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function m(I){return n.isWebGL2?s.bindVertexArray(I):r.bindVertexArrayOES(I)}function v(I){return n.isWebGL2?s.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function p(I,O,q){const j=q.wireframe===!0;let W=a[I.id];W===void 0&&(W={},a[I.id]=W);let te=W[O.id];te===void 0&&(te={},W[O.id]=te);let se=te[j];return se===void 0&&(se=f(h()),te[j]=se),se}function f(I){const O=[],q=[],j=[];for(let W=0;W<i;W++)O[W]=0,q[W]=0,j[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:q,attributeDivisors:j,object:I,attributes:{},index:null}}function b(I,O,q,j){const W=c.attributes,te=O.attributes;let se=0;const N=q.getAttributes();for(const V in N)if(N[V].location>=0){const le=W[V];let he=te[V];if(he===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(he=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(he=I.instanceColor)),le===void 0||le.attribute!==he||he&&le.data!==he.data)return!0;se++}return c.attributesNum!==se||c.index!==j}function x(I,O,q,j){const W={},te=O.attributes;let se=0;const N=q.getAttributes();for(const V in N)if(N[V].location>=0){let le=te[V];le===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(le=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(le=I.instanceColor));const he={};he.attribute=le,le&&le.data&&(he.data=le.data),W[V]=he,se++}c.attributes=W,c.attributesNum=se,c.index=j}function g(){const I=c.newAttributes;for(let O=0,q=I.length;O<q;O++)I[O]=0}function _(I){w(I,0)}function w(I,O){const q=c.newAttributes,j=c.enabledAttributes,W=c.attributeDivisors;q[I]=1,j[I]===0&&(s.enableVertexAttribArray(I),j[I]=1),W[I]!==O&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,O),W[I]=O)}function S(){const I=c.newAttributes,O=c.enabledAttributes;for(let q=0,j=O.length;q<j;q++)O[q]!==I[q]&&(s.disableVertexAttribArray(q),O[q]=0)}function L(I,O,q,j,W,te){n.isWebGL2===!0&&(q===5124||q===5125)?s.vertexAttribIPointer(I,O,q,W,te):s.vertexAttribPointer(I,O,q,j,W,te)}function y(I,O,q,j){if(n.isWebGL2===!1&&(I.isInstancedMesh||j.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;g();const W=j.attributes,te=q.getAttributes(),se=O.defaultAttributeValues;for(const N in te){const V=te[N];if(V.location>=0){let K=W[N];if(K===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){const le=K.normalized,he=K.itemSize,B=t.get(K);if(B===void 0)continue;const ge=B.buffer,fe=B.type,Me=B.bytesPerElement;if(K.isInterleavedBufferAttribute){const de=K.data,Ve=de.stride,ie=K.offset;if(de.isInstancedInterleavedBuffer){for(let ne=0;ne<V.locationSize;ne++)w(V.location+ne,de.meshPerAttribute);I.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ne=0;ne<V.locationSize;ne++)_(V.location+ne);s.bindBuffer(34962,ge);for(let ne=0;ne<V.locationSize;ne++)L(V.location+ne,he/V.locationSize,fe,le,Ve*Me,(ie+he/V.locationSize*ne)*Me)}else{if(K.isInstancedBufferAttribute){for(let de=0;de<V.locationSize;de++)w(V.location+de,K.meshPerAttribute);I.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let de=0;de<V.locationSize;de++)_(V.location+de);s.bindBuffer(34962,ge);for(let de=0;de<V.locationSize;de++)L(V.location+de,he/V.locationSize,fe,le,he*Me,he/V.locationSize*de*Me)}}else if(se!==void 0){const le=se[N];if(le!==void 0)switch(le.length){case 2:s.vertexAttrib2fv(V.location,le);break;case 3:s.vertexAttrib3fv(V.location,le);break;case 4:s.vertexAttrib4fv(V.location,le);break;default:s.vertexAttrib1fv(V.location,le)}}}}S()}function M(){F();for(const I in a){const O=a[I];for(const q in O){const j=O[q];for(const W in j)v(j[W].object),delete j[W];delete O[q]}delete a[I]}}function C(I){if(a[I.id]===void 0)return;const O=a[I.id];for(const q in O){const j=O[q];for(const W in j)v(j[W].object),delete j[W];delete O[q]}delete a[I.id]}function R(I){for(const O in a){const q=a[O];if(q[I.id]===void 0)continue;const j=q[I.id];for(const W in j)v(j[W].object),delete j[W];delete q[I.id]}}function F(){D(),u=!0,c!==l&&(c=l,m(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:F,resetDefaultState:D,dispose:M,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:_,disableUnusedAttributes:S}}function qf(s,e,t,n){const i=n.isWebGL2;let r;function o(c){r=c}function a(c,u){s.drawArrays(r,c,u),t.update(u,r,1)}function l(c,u,d){if(d===0)return;let h,m;if(i)h=s,m="drawArraysInstanced";else if(h=e.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",h===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}h[m](r,c,u,d),t.update(u,r,d)}this.setMode=o,this.render=a,this.renderInstances=l}function $f(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(L){if(L==="highp"){if(s.getShaderPrecisionFormat(35633,36338).precision>0&&s.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";L="mediump"}return L==="mediump"&&s.getShaderPrecisionFormat(35633,36337).precision>0&&s.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext<"u"&&s instanceof WebGL2ComputeRenderingContext;let a=t.precision!==void 0?t.precision:"highp";const l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,d=s.getParameter(34930),h=s.getParameter(35660),m=s.getParameter(3379),v=s.getParameter(34076),p=s.getParameter(34921),f=s.getParameter(36347),b=s.getParameter(36348),x=s.getParameter(36349),g=h>0,_=o||e.has("OES_texture_float"),w=g&&_,S=o?s.getParameter(36183):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:h,maxTextureSize:m,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:f,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:g,floatFragmentTextures:_,floatVertexTextures:w,maxSamples:S}}function jf(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Yn,a=new ln,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h,m){const v=d.length!==0||h||n!==0||i;return i=h,t=u(d,m,0),n=d.length,v},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1,c()},this.setState=function(d,h,m){const v=d.clippingPlanes,p=d.clipIntersection,f=d.clipShadows,b=s.get(d);if(!i||v===null||v.length===0||r&&!f)r?u(null):c();else{const x=r?0:n,g=x*4;let _=b.clippingState||null;l.value=_,_=u(v,h,g,m);for(let w=0;w!==g;++w)_[w]=t[w];b.clippingState=_,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,m,v){const p=d!==null?d.length:0;let f=null;if(p!==0){if(f=l.value,v!==!0||f===null){const b=m+p*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(f===null||f.length<b)&&(f=new Float32Array(b));for(let g=0,_=m;g!==p;++g,_+=4)o.copy(d[g]).applyMatrix4(x,a),o.normal.toArray(f,_),f[_+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,f}}function Xf(s){let e=new WeakMap;function t(o,a){return a===cs?o.mapping=Bi:a===ya&&(o.mapping=Gi),o}function n(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const a=o.mapping;if(a===cs||a===ya)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new ad(l.height/2);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class fc extends uc{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const zi=4,Vo=[.125,.215,.35,.446,.526,.582],Jn=20,ta=new fc,Ho=new st;let na=null;const Zn=(1+Math.sqrt(5))/2,Ci=1/Zn,Wo=[new z(1,1,1),new z(-1,1,1),new z(1,1,-1),new z(-1,1,-1),new z(0,Zn,Ci),new z(0,Zn,-Ci),new z(Ci,0,Zn),new z(-Ci,0,Zn),new z(Zn,Ci,0),new z(-Zn,Ci,0)];class qo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){na=this._renderer.getRenderTarget(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(na),e.scissorTest=!1,Ur(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bi||e.mapping===Gi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),na=this._renderer.getRenderTarget();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:ur,format:xn,encoding:ai,depthBuffer:!1},i=$o(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$o(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yf(r)),this._blurMaterial=Zf(r,e,t)}return i}_compileMaterial(e){const t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,ta)}_sceneToCubeUV(e,t,n,i){const a=new $t(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Ho),u.toneMapping=In,u.autoClear=!1;const m=new nn({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),v=new nt(new vr,m);let p=!1;const f=e.background;f?f.isColor&&(m.color.copy(f),e.background=null,p=!0):(m.color.copy(Ho),p=!0);for(let b=0;b<6;b++){const x=b%3;x===0?(a.up.set(0,l[b],0),a.lookAt(c[b],0,0)):x===1?(a.up.set(0,0,l[b]),a.lookAt(0,c[b],0)):(a.up.set(0,l[b],0),a.lookAt(0,0,c[b]));const g=this._cubeSize;Ur(i,x*g,b>2?g:0,g,g),u.setRenderTarget(i),p&&u.render(v,a),u.render(e,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=f}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Bi||e.mapping===Gi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jo());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Ur(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ta)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Wo[(i-1)%Wo.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new nt(this._lodPlanes[i],c),h=c.uniforms,m=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Jn-1),p=r/v,f=isFinite(r)?1+Math.floor(u*p):Jn;f>Jn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Jn}`);const b=[];let x=0;for(let L=0;L<Jn;++L){const y=L/p,M=Math.exp(-y*y/2);b.push(M),L===0?x+=M:L<f&&(x+=2*M)}for(let L=0;L<b.length;L++)b[L]=b[L]/x;h.envMap.value=e.texture,h.samples.value=f,h.weights.value=b,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:g}=this;h.dTheta.value=v,h.mipInt.value=g-n;const _=this._sizeLods[i],w=3*_*(i>g-zi?i-g+zi:0),S=4*(this._cubeSize-_);Ur(t,w,S,3*_,2*_),l.setRenderTarget(t),l.render(d,ta)}}function Yf(s){const e=[],t=[],n=[];let i=s;const r=s-zi+1+Vo.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-zi?l=Vo[o-s+zi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,v=6,p=3,f=2,b=1,x=new Float32Array(p*v*m),g=new Float32Array(f*v*m),_=new Float32Array(b*v*m);for(let S=0;S<m;S++){const L=S%3*2/3-1,y=S>2?0:-1,M=[L,y,0,L+2/3,y,0,L+2/3,y+1,0,L,y,0,L+2/3,y+1,0,L,y+1,0];x.set(M,p*v*S),g.set(h,f*v*S);const C=[S,S,S,S,S,S];_.set(C,b*v*S)}const w=new _t;w.setAttribute("position",new It(x,p)),w.setAttribute("uv",new It(g,f)),w.setAttribute("faceIndex",new It(_,b)),e.push(w),i>zi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $o(s,e,t){const n=new oi(s,e,t);return n.texture.mapping=ps,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ur(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Zf(s,e,t){const n=new Float32Array(Jn),i=new z(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Jn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ga(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function jo(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ga(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Xo(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ga(),fragmentShader:`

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
	`}function Jf(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===cs||l===ya,u=l===Bi||l===Gi;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new qo(s)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{const d=a.image;if(c&&d&&d.height>0||u&&d&&i(d)){t===null&&(t=new qo(s));const h=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,h),a.addEventListener("dispose",r),h.texture}else return null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Kf(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Qf(s,e,t,n){const i={},r=new WeakMap;function o(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const v in h.attributes)e.remove(h.attributes[v]);h.removeEventListener("dispose",o),delete i[h.id];const m=r.get(h);m&&(e.remove(m),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function l(d){const h=d.attributes;for(const v in h)e.update(h[v],34962);const m=d.morphAttributes;for(const v in m){const p=m[v];for(let f=0,b=p.length;f<b;f++)e.update(p[f],34962)}}function c(d){const h=[],m=d.index,v=d.attributes.position;let p=0;if(m!==null){const x=m.array;p=m.version;for(let g=0,_=x.length;g<_;g+=3){const w=x[g+0],S=x[g+1],L=x[g+2];h.push(w,S,S,L,L,w)}}else{const x=v.array;p=v.version;for(let g=0,_=x.length/3-1;g<_;g+=3){const w=g+0,S=g+1,L=g+2;h.push(w,S,S,L,L,w)}}const f=new(nc(h)?lc:oc)(h,1);f.version=p;const b=r.get(d);b&&e.remove(b),r.set(d,f)}function u(d){const h=r.get(d);if(h){const m=d.index;m!==null&&h.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function ep(s,e,t,n){const i=n.isWebGL2;let r;function o(h){r=h}let a,l;function c(h){a=h.type,l=h.bytesPerElement}function u(h,m){s.drawElements(r,m,a,h*l),t.update(m,r,1)}function d(h,m,v){if(v===0)return;let p,f;if(i)p=s,f="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](r,m,a,h*l,v),t.update(m,r,v)}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=d}function tp(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case 4:t.triangles+=a*(r/3);break;case 1:t.lines+=a*(r/2);break;case 3:t.lines+=a*(r-1);break;case 2:t.lines+=a*r;break;case 0:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function np(s,e){return s[0]-e[0]}function ip(s,e){return Math.abs(e[1])-Math.abs(s[1])}function rp(s,e,t){const n={},i=new Float32Array(8),r=new WeakMap,o=new pt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,d,h){const m=c.morphTargetInfluences;if(e.isWebGL2===!0){const v=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,p=v!==void 0?v.length:0;let f=r.get(u);if(f===void 0||f.count!==p){let O=function(){D.dispose(),r.delete(u),u.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();const g=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,w=u.morphAttributes.color!==void 0,S=u.morphAttributes.position||[],L=u.morphAttributes.normal||[],y=u.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),w===!0&&(M=3);let C=u.attributes.position.count*M,R=1;C>e.maxTextureSize&&(R=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const F=new Float32Array(C*R*4*p),D=new ac(F,C,R,p);D.type=ei,D.needsUpdate=!0;const I=M*4;for(let q=0;q<p;q++){const j=S[q],W=L[q],te=y[q],se=C*R*4*q;for(let N=0;N<j.count;N++){const V=N*I;g===!0&&(o.fromBufferAttribute(j,N),F[se+V+0]=o.x,F[se+V+1]=o.y,F[se+V+2]=o.z,F[se+V+3]=0),_===!0&&(o.fromBufferAttribute(W,N),F[se+V+4]=o.x,F[se+V+5]=o.y,F[se+V+6]=o.z,F[se+V+7]=0),w===!0&&(o.fromBufferAttribute(te,N),F[se+V+8]=o.x,F[se+V+9]=o.y,F[se+V+10]=o.z,F[se+V+11]=te.itemSize===4?o.w:1)}}f={count:p,texture:D,size:new Se(C,R)},r.set(u,f),u.addEventListener("dispose",O)}let b=0;for(let g=0;g<m.length;g++)b+=m[g];const x=u.morphTargetsRelative?1:1-b;h.getUniforms().setValue(s,"morphTargetBaseInfluence",x),h.getUniforms().setValue(s,"morphTargetInfluences",m),h.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}else{const v=m===void 0?0:m.length;let p=n[u.id];if(p===void 0||p.length!==v){p=[];for(let _=0;_<v;_++)p[_]=[_,0];n[u.id]=p}for(let _=0;_<v;_++){const w=p[_];w[0]=_,w[1]=m[_]}p.sort(ip);for(let _=0;_<8;_++)_<v&&p[_][1]?(a[_][0]=p[_][0],a[_][1]=p[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(np);const f=u.morphAttributes.position,b=u.morphAttributes.normal;let x=0;for(let _=0;_<8;_++){const w=a[_],S=w[0],L=w[1];S!==Number.MAX_SAFE_INTEGER&&L?(f&&u.getAttribute("morphTarget"+_)!==f[S]&&u.setAttribute("morphTarget"+_,f[S]),b&&u.getAttribute("morphNormal"+_)!==b[S]&&u.setAttribute("morphNormal"+_,b[S]),i[_]=L,x+=L):(f&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),b&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),i[_]=0)}const g=u.morphTargetsRelative?1:1-x;h.getUniforms().setValue(s,"morphTargetBaseInfluence",g),h.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function sp(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,d=e.get(l,u);return i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),t.update(l.instanceMatrix,34962),l.instanceColor!==null&&t.update(l.instanceColor,34962)),d}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const pc=new Kt,mc=new ac,gc=new qu,xc=new dc,Yo=[],Zo=[],Jo=new Float32Array(16),Ko=new Float32Array(9),Qo=new Float32Array(4);function Wi(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Yo[i];if(r===void 0&&(r=new Float32Array(i),Yo[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Nt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ut(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function xs(s,e){let t=Zo[e];t===void 0&&(t=new Int32Array(e),Zo[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function ap(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function op(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2fv(this.addr,e),Ut(t,e)}}function lp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;s.uniform3fv(this.addr,e),Ut(t,e)}}function cp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4fv(this.addr,e),Ut(t,e)}}function up(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Qo.set(n),s.uniformMatrix2fv(this.addr,!1,Qo),Ut(t,n)}}function dp(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Ko.set(n),s.uniformMatrix3fv(this.addr,!1,Ko),Ut(t,n)}}function hp(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Jo.set(n),s.uniformMatrix4fv(this.addr,!1,Jo),Ut(t,n)}}function fp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function pp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2iv(this.addr,e),Ut(t,e)}}function mp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3iv(this.addr,e),Ut(t,e)}}function gp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4iv(this.addr,e),Ut(t,e)}}function xp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function vp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2uiv(this.addr,e),Ut(t,e)}}function yp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3uiv(this.addr,e),Ut(t,e)}}function _p(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4uiv(this.addr,e),Ut(t,e)}}function bp(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2D(e||pc,i)}function wp(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||gc,i)}function Sp(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||xc,i)}function Mp(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||mc,i)}function Ep(s){switch(s){case 5126:return ap;case 35664:return op;case 35665:return lp;case 35666:return cp;case 35674:return up;case 35675:return dp;case 35676:return hp;case 5124:case 35670:return fp;case 35667:case 35671:return pp;case 35668:case 35672:return mp;case 35669:case 35673:return gp;case 5125:return xp;case 36294:return vp;case 36295:return yp;case 36296:return _p;case 35678:case 36198:case 36298:case 36306:case 35682:return bp;case 35679:case 36299:case 36307:return wp;case 35680:case 36300:case 36308:case 36293:return Sp;case 36289:case 36303:case 36311:case 36292:return Mp}}function Tp(s,e){s.uniform1fv(this.addr,e)}function Ap(s,e){const t=Wi(e,this.size,2);s.uniform2fv(this.addr,t)}function Cp(s,e){const t=Wi(e,this.size,3);s.uniform3fv(this.addr,t)}function Lp(s,e){const t=Wi(e,this.size,4);s.uniform4fv(this.addr,t)}function Pp(s,e){const t=Wi(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Rp(s,e){const t=Wi(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Dp(s,e){const t=Wi(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ip(s,e){s.uniform1iv(this.addr,e)}function zp(s,e){s.uniform2iv(this.addr,e)}function Fp(s,e){s.uniform3iv(this.addr,e)}function Op(s,e){s.uniform4iv(this.addr,e)}function kp(s,e){s.uniform1uiv(this.addr,e)}function Np(s,e){s.uniform2uiv(this.addr,e)}function Up(s,e){s.uniform3uiv(this.addr,e)}function Bp(s,e){s.uniform4uiv(this.addr,e)}function Gp(s,e,t){const n=this.cache,i=e.length,r=xs(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||pc,r[o])}function Vp(s,e,t){const n=this.cache,i=e.length,r=xs(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||gc,r[o])}function Hp(s,e,t){const n=this.cache,i=e.length,r=xs(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||xc,r[o])}function Wp(s,e,t){const n=this.cache,i=e.length,r=xs(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||mc,r[o])}function qp(s){switch(s){case 5126:return Tp;case 35664:return Ap;case 35665:return Cp;case 35666:return Lp;case 35674:return Pp;case 35675:return Rp;case 35676:return Dp;case 5124:case 35670:return Ip;case 35667:case 35671:return zp;case 35668:case 35672:return Fp;case 35669:case 35673:return Op;case 5125:return kp;case 36294:return Np;case 36295:return Up;case 36296:return Bp;case 35678:case 36198:case 36298:case 36306:case 35682:return Gp;case 35679:case 36299:case 36307:return Vp;case 35680:case 36300:case 36308:case 36293:return Hp;case 36289:case 36303:case 36311:case 36292:return Wp}}class $p{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.setValue=Ep(t.type)}}class jp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.size=t.size,this.setValue=qp(t.type)}}class Xp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const ia=/(\w+)(\])?(\[|\.)?/g;function el(s,e){s.seq.push(e),s.map[e.id]=e}function Yp(s,e,t){const n=s.name,i=n.length;for(ia.lastIndex=0;;){const r=ia.exec(n),o=ia.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){el(t,c===void 0?new $p(a,s,e):new jp(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Xp(a),el(t,d)),t=d}}}class rs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,35718);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Yp(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function tl(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}let Zp=0;function Jp(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Kp(s){switch(s){case ai:return["Linear","( value )"];case yt:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",s),["Linear","( value )"]}}function nl(s,e,t){const n=s.getShaderParameter(e,35713),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Jp(s.getShaderSource(e),o)}else return i}function Qp(s,e){const t=Kp(e);return"vec4 "+s+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function em(s,e){let t;switch(e){case su:t="Linear";break;case au:t="Reinhard";break;case ou:t="OptimizedCineon";break;case lu:t="ACESFilmic";break;case cu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function tm(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.tangentSpaceNormalMap||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ir).join(`
`)}function nm(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function im(s,e){const t={},n=s.getProgramParameter(e,35721);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===35674&&(a=2),r.type===35675&&(a=3),r.type===35676&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ir(s){return s!==""}function il(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rl(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const rm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ea(s){return s.replace(rm,sm)}function sm(s,e){const t=ct[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return Ea(t)}const am=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sl(s){return s.replace(am,om)}function om(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function al(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function lm(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Jl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===kc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===tr&&(e="SHADOWMAP_TYPE_VSM"),e}function cm(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Bi:case Gi:e="ENVMAP_TYPE_CUBE";break;case ps:e="ENVMAP_TYPE_CUBE_UV";break}return e}function um(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Gi:e="ENVMAP_MODE_REFRACTION";break}return e}function dm(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Fa:e="ENVMAP_BLENDING_MULTIPLY";break;case iu:e="ENVMAP_BLENDING_MIX";break;case ru:e="ENVMAP_BLENDING_ADD";break}return e}function hm(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function fm(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=lm(t),c=cm(t),u=um(t),d=dm(t),h=hm(t),m=t.isWebGL2?"":tm(t),v=nm(r),p=i.createProgram();let f,b,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=[v].filter(ir).join(`
`),f.length>0&&(f+=`
`),b=[m,v].filter(ir).join(`
`),b.length>0&&(b+=`
`)):(f=[al(t),"#define SHADER_NAME "+t.shaderName,v,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),b=[m,al(t),"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?ct.tonemapping_pars_fragment:"",t.toneMapping!==In?em("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.encodings_pars_fragment,Qp("linearToOutputTexel",t.outputEncoding),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ir).join(`
`)),o=Ea(o),o=il(o,t),o=rl(o,t),a=Ea(a),a=il(a,t),a=rl(a,t),o=sl(o),a=sl(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,b=["#define varying in",t.glslVersion===Po?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Po?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);const g=x+f+o,_=x+b+a,w=tl(i,35633,g),S=tl(i,35632,_);if(i.attachShader(p,w),i.attachShader(p,S),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p),s.debug.checkShaderErrors){const M=i.getProgramInfoLog(p).trim(),C=i.getShaderInfoLog(w).trim(),R=i.getShaderInfoLog(S).trim();let F=!0,D=!0;if(i.getProgramParameter(p,35714)===!1){F=!1;const I=nl(i,w,"vertex"),O=nl(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,35715)+`

Program Info Log: `+M+`
`+I+`
`+O)}else M!==""?console.warn("THREE.WebGLProgram: Program Info Log:",M):(C===""||R==="")&&(D=!1);D&&(this.diagnostics={runnable:F,programLog:M,vertexShader:{log:C,prefix:f},fragmentShader:{log:R,prefix:b}})}i.deleteShader(w),i.deleteShader(S);let L;this.getUniforms=function(){return L===void 0&&(L=new rs(i,p)),L};let y;return this.getAttributes=function(){return y===void 0&&(y=im(i,p)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.name=t.shaderName,this.id=Zp++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=S,this}let pm=0;class mm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new gm(e),t.set(e,n)),n}}class gm{constructor(e){this.id=pm++,this.code=e,this.usedTimes=0}}function xm(s,e,t,n,i,r,o){const a=new Na,l=new mm,c=[],u=i.isWebGL2,d=i.logarithmicDepthBuffer,h=i.vertexTextures;let m=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y,M,C,R,F){const D=R.fog,I=F.geometry,O=y.isMeshStandardMaterial?R.environment:null,q=(y.isMeshStandardMaterial?t:e).get(y.envMap||O),j=q&&q.mapping===ps?q.image.height:null,W=v[y.type];y.precision!==null&&(m=i.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const te=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,se=te!==void 0?te.length:0;let N=0;I.morphAttributes.position!==void 0&&(N=1),I.morphAttributes.normal!==void 0&&(N=2),I.morphAttributes.color!==void 0&&(N=3);let V,K,le,he;if(W){const Ve=tn[W];V=Ve.vertexShader,K=Ve.fragmentShader}else V=y.vertexShader,K=y.fragmentShader,l.update(y),le=l.getVertexShaderID(y),he=l.getFragmentShaderID(y);const B=s.getRenderTarget(),ge=y.alphaTest>0,fe=y.clearcoat>0,Me=y.iridescence>0;return{isWebGL2:u,shaderID:W,shaderName:y.type,vertexShader:V,fragmentShader:K,defines:y.defines,customVertexShaderID:le,customFragmentShaderID:he,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,instancing:F.isInstancedMesh===!0,instancingColor:F.isInstancedMesh===!0&&F.instanceColor!==null,supportsVertexTextures:h,outputEncoding:B===null?s.outputEncoding:B.isXRRenderTarget===!0?B.texture.encoding:ai,map:!!y.map,matcap:!!y.matcap,envMap:!!q,envMapMode:q&&q.mapping,envMapCubeUVHeight:j,lightMap:!!y.lightMap,aoMap:!!y.aoMap,emissiveMap:!!y.emissiveMap,bumpMap:!!y.bumpMap,normalMap:!!y.normalMap,objectSpaceNormalMap:y.normalMapType===Cu,tangentSpaceNormalMap:y.normalMapType===Oa,decodeVideoTexture:!!y.map&&y.map.isVideoTexture===!0&&y.map.encoding===yt,clearcoat:fe,clearcoatMap:fe&&!!y.clearcoatMap,clearcoatRoughnessMap:fe&&!!y.clearcoatRoughnessMap,clearcoatNormalMap:fe&&!!y.clearcoatNormalMap,iridescence:Me,iridescenceMap:Me&&!!y.iridescenceMap,iridescenceThicknessMap:Me&&!!y.iridescenceThicknessMap,displacementMap:!!y.displacementMap,roughnessMap:!!y.roughnessMap,metalnessMap:!!y.metalnessMap,specularMap:!!y.specularMap,specularIntensityMap:!!y.specularIntensityMap,specularColorMap:!!y.specularColorMap,opaque:y.transparent===!1&&y.blending===ki,alphaMap:!!y.alphaMap,alphaTest:ge,gradientMap:!!y.gradientMap,sheen:y.sheen>0,sheenColorMap:!!y.sheenColorMap,sheenRoughnessMap:!!y.sheenRoughnessMap,transmission:y.transmission>0,transmissionMap:!!y.transmissionMap,thicknessMap:!!y.thicknessMap,combine:y.combine,vertexTangents:!!y.normalMap&&!!I.attributes.tangent,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUvs:!!y.map||!!y.bumpMap||!!y.normalMap||!!y.specularMap||!!y.alphaMap||!!y.emissiveMap||!!y.roughnessMap||!!y.metalnessMap||!!y.clearcoatMap||!!y.clearcoatRoughnessMap||!!y.clearcoatNormalMap||!!y.iridescenceMap||!!y.iridescenceThicknessMap||!!y.displacementMap||!!y.transmissionMap||!!y.thicknessMap||!!y.specularIntensityMap||!!y.specularColorMap||!!y.sheenColorMap||!!y.sheenRoughnessMap,uvsVertexOnly:!(y.map||y.bumpMap||y.normalMap||y.specularMap||y.alphaMap||y.emissiveMap||y.roughnessMap||y.metalnessMap||y.clearcoatNormalMap||y.iridescenceMap||y.iridescenceThicknessMap||y.transmission>0||y.transmissionMap||y.thicknessMap||y.specularIntensityMap||y.specularColorMap||y.sheen>0||y.sheenColorMap||y.sheenRoughnessMap)&&!!y.displacementMap,fog:!!D,useFog:y.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:!!y.flatShading,sizeAttenuation:y.sizeAttenuation,logarithmicDepthBuffer:d,skinning:F.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:N,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:y.toneMapped?s.toneMapping:In,physicallyCorrectLights:s.physicallyCorrectLights,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Un,flipSided:y.side===Gt,useDepthPacking:!!y.depthPacking,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:y.extensions&&y.extensions.derivatives,extensionFragDepth:y.extensions&&y.extensions.fragDepth,extensionDrawBuffers:y.extensions&&y.extensions.drawBuffers,extensionShaderTextureLOD:y.extensions&&y.extensions.shaderTextureLOD,rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),customProgramCacheKey:y.customProgramCacheKey()}}function f(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)M.push(C),M.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(b(M,y),x(M,y),M.push(s.outputEncoding)),M.push(y.customProgramCacheKey),M.join()}function b(y,M){y.push(M.precision),y.push(M.outputEncoding),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.combine),y.push(M.vertexUvs),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function x(y,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.map&&a.enable(4),M.matcap&&a.enable(5),M.envMap&&a.enable(6),M.lightMap&&a.enable(7),M.aoMap&&a.enable(8),M.emissiveMap&&a.enable(9),M.bumpMap&&a.enable(10),M.normalMap&&a.enable(11),M.objectSpaceNormalMap&&a.enable(12),M.tangentSpaceNormalMap&&a.enable(13),M.clearcoat&&a.enable(14),M.clearcoatMap&&a.enable(15),M.clearcoatRoughnessMap&&a.enable(16),M.clearcoatNormalMap&&a.enable(17),M.iridescence&&a.enable(18),M.iridescenceMap&&a.enable(19),M.iridescenceThicknessMap&&a.enable(20),M.displacementMap&&a.enable(21),M.specularMap&&a.enable(22),M.roughnessMap&&a.enable(23),M.metalnessMap&&a.enable(24),M.gradientMap&&a.enable(25),M.alphaMap&&a.enable(26),M.alphaTest&&a.enable(27),M.vertexColors&&a.enable(28),M.vertexAlphas&&a.enable(29),M.vertexUvs&&a.enable(30),M.vertexTangents&&a.enable(31),M.uvsVertexOnly&&a.enable(32),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.physicallyCorrectLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.specularIntensityMap&&a.enable(15),M.specularColorMap&&a.enable(16),M.transmission&&a.enable(17),M.transmissionMap&&a.enable(18),M.thicknessMap&&a.enable(19),M.sheen&&a.enable(20),M.sheenColorMap&&a.enable(21),M.sheenRoughnessMap&&a.enable(22),M.decodeVideoTexture&&a.enable(23),M.opaque&&a.enable(24),y.push(a.mask)}function g(y){const M=v[y.type];let C;if(M){const R=tn[M];C=Ua.clone(R.uniforms)}else C=y.uniforms;return C}function _(y,M){let C;for(let R=0,F=c.length;R<F;R++){const D=c[R];if(D.cacheKey===M){C=D,++C.usedTimes;break}}return C===void 0&&(C=new fm(s,M,y,r),c.push(C)),C}function w(y){if(--y.usedTimes===0){const M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),y.destroy()}}function S(y){l.remove(y)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:g,acquireProgram:_,releaseProgram:w,releaseShaderCache:S,programs:c,dispose:L}}function vm(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function ym(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ol(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ll(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d,h,m,v,p,f){let b=s[e];return b===void 0?(b={id:d.id,object:d,geometry:h,material:m,groupOrder:v,renderOrder:d.renderOrder,z:p,group:f},s[e]=b):(b.id=d.id,b.object=d,b.geometry=h,b.material=m,b.groupOrder=v,b.renderOrder=d.renderOrder,b.z=p,b.group=f),e++,b}function a(d,h,m,v,p,f){const b=o(d,h,m,v,p,f);m.transmission>0?n.push(b):m.transparent===!0?i.push(b):t.push(b)}function l(d,h,m,v,p,f){const b=o(d,h,m,v,p,f);m.transmission>0?n.unshift(b):m.transparent===!0?i.unshift(b):t.unshift(b)}function c(d,h){t.length>1&&t.sort(d||ym),n.length>1&&n.sort(h||ol),i.length>1&&i.sort(h||ol)}function u(){for(let d=e,h=s.length;d<h;d++){const m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function _m(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new ll,s.set(n,[o])):i>=r.length?(o=new ll,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function bm(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new st};break;case"SpotLight":t={position:new z,direction:new z,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function wm(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Sm=0;function Mm(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Em(s,e){const t=new bm,n=wm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let u=0;u<9;u++)i.probe.push(new z);const r=new z,o=new wt,a=new wt;function l(u,d){let h=0,m=0,v=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let p=0,f=0,b=0,x=0,g=0,_=0,w=0,S=0,L=0,y=0;u.sort(Mm);const M=d!==!0?Math.PI:1;for(let R=0,F=u.length;R<F;R++){const D=u[R],I=D.color,O=D.intensity,q=D.distance,j=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=I.r*O*M,m+=I.g*O*M,v+=I.b*O*M;else if(D.isLightProbe)for(let W=0;W<9;W++)i.probe[W].addScaledVector(D.sh.coefficients[W],O);else if(D.isDirectionalLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity*M),D.castShadow){const te=D.shadow,se=n.get(D);se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,i.directionalShadow[p]=se,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=D.shadow.matrix,_++}i.directional[p]=W,p++}else if(D.isSpotLight){const W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(I).multiplyScalar(O*M),W.distance=q,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,i.spot[b]=W;const te=D.shadow;if(D.map&&(i.spotLightMap[L]=D.map,L++,te.updateMatrices(D),D.castShadow&&y++),i.spotLightMatrix[b]=te.matrix,D.castShadow){const se=n.get(D);se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,i.spotShadow[b]=se,i.spotShadowMap[b]=j,S++}b++}else if(D.isRectAreaLight){const W=t.get(D);W.color.copy(I).multiplyScalar(O),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),i.rectArea[x]=W,x++}else if(D.isPointLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity*M),W.distance=D.distance,W.decay=D.decay,D.castShadow){const te=D.shadow,se=n.get(D);se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,se.shadowCameraNear=te.camera.near,se.shadowCameraFar=te.camera.far,i.pointShadow[f]=se,i.pointShadowMap[f]=j,i.pointShadowMatrix[f]=D.shadow.matrix,w++}i.point[f]=W,f++}else if(D.isHemisphereLight){const W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(O*M),W.groundColor.copy(D.groundColor).multiplyScalar(O*M),i.hemi[g]=W,g++}}x>0&&(e.isWebGL2||s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=m,i.ambient[2]=v;const C=i.hash;(C.directionalLength!==p||C.pointLength!==f||C.spotLength!==b||C.rectAreaLength!==x||C.hemiLength!==g||C.numDirectionalShadows!==_||C.numPointShadows!==w||C.numSpotShadows!==S||C.numSpotMaps!==L)&&(i.directional.length=p,i.spot.length=b,i.rectArea.length=x,i.point.length=f,i.hemi.length=g,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=S+L-y,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=y,C.directionalLength=p,C.pointLength=f,C.spotLength=b,C.rectAreaLength=x,C.hemiLength=g,C.numDirectionalShadows=_,C.numPointShadows=w,C.numSpotShadows=S,C.numSpotMaps=L,i.version=Sm++)}function c(u,d){let h=0,m=0,v=0,p=0,f=0;const b=d.matrixWorldInverse;for(let x=0,g=u.length;x<g;x++){const _=u[x];if(_.isDirectionalLight){const w=i.directional[h];w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(b),h++}else if(_.isSpotLight){const w=i.spot[v];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(b),w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(b),v++}else if(_.isRectAreaLight){const w=i.rectArea[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(b),a.identity(),o.copy(_.matrixWorld),o.premultiply(b),a.extractRotation(o),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){const w=i.point[m];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(b),m++}else if(_.isHemisphereLight){const w=i.hemi[f];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(b),f++}}}return{setup:l,setupView:c,state:i}}function cl(s,e){const t=new Em(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(d){n.push(d)}function a(d){i.push(d)}function l(d){t.setup(n,d)}function c(d){t.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Tm(s,e){let t=new WeakMap;function n(r,o=0){const a=t.get(r);let l;return a===void 0?(l=new cl(s,e),t.set(r,[l])):o>=a.length?(l=new cl(s,e),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}class Am extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cm extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new z,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Lm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pm=`uniform sampler2D shadow_pass;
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
}`;function Rm(s,e,t){let n=new Ba;const i=new Se,r=new Se,o=new pt,a=new Am({depthPacking:Au}),l=new Cm,c={},u=t.maxTextureSize,d={0:Gt,1:ri,2:Un},h=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Lm,fragmentShader:Pm}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const v=new _t;v.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new nt(v,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jl,this.render=function(_,w,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||_.length===0)return;const L=s.getRenderTarget(),y=s.getActiveCubeFace(),M=s.getActiveMipmapLevel(),C=s.state;C.setBlending(Bn),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);for(let R=0,F=_.length;R<F;R++){const D=_[R],I=D.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;i.copy(I.mapSize);const O=I.getFrameExtents();if(i.multiply(O),r.copy(I.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/O.x),i.x=r.x*O.x,I.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/O.y),i.y=r.y*O.y,I.mapSize.y=r.y)),I.map===null){const j=this.type!==tr?{minFilter:Zt,magFilter:Zt}:{};I.map=new oi(i.x,i.y,j),I.map.texture.name=D.name+".shadowMap",I.camera.updateProjectionMatrix()}s.setRenderTarget(I.map),s.clear();const q=I.getViewportCount();for(let j=0;j<q;j++){const W=I.getViewport(j);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),C.viewport(o),I.updateMatrices(D,j),n=I.getFrustum(),g(w,S,I.camera,D,this.type)}I.isPointLightShadow!==!0&&this.type===tr&&b(I,S),I.needsUpdate=!1}f.needsUpdate=!1,s.setRenderTarget(L,y,M)};function b(_,w){const S=e.update(p);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,m.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new oi(i.x,i.y)),h.uniforms.shadow_pass.value=_.map.texture,h.uniforms.resolution.value=_.mapSize,h.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(w,null,S,h,p,null),m.uniforms.shadow_pass.value=_.mapPass.texture,m.uniforms.resolution.value=_.mapSize,m.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(w,null,S,m,p,null)}function x(_,w,S,L,y,M){let C=null;const R=S.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(R!==void 0)C=R;else if(C=S.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const F=C.uuid,D=w.uuid;let I=c[F];I===void 0&&(I={},c[F]=I);let O=I[D];O===void 0&&(O=C.clone(),I[D]=O),C=O}return C.visible=w.visible,C.wireframe=w.wireframe,M===tr?C.side=w.shadowSide!==null?w.shadowSide:w.side:C.side=w.shadowSide!==null?w.shadowSide:d[w.side],C.alphaMap=w.alphaMap,C.alphaTest=w.alphaTest,C.map=w.map,C.clipShadows=w.clipShadows,C.clippingPlanes=w.clippingPlanes,C.clipIntersection=w.clipIntersection,C.displacementMap=w.displacementMap,C.displacementScale=w.displacementScale,C.displacementBias=w.displacementBias,C.wireframeLinewidth=w.wireframeLinewidth,C.linewidth=w.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0&&(C.referencePosition.setFromMatrixPosition(S.matrixWorld),C.nearDistance=L,C.farDistance=y),C}function g(_,w,S,L,y){if(_.visible===!1)return;if(_.layers.test(w.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&y===tr)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,_.matrixWorld);const R=e.update(_),F=_.material;if(Array.isArray(F)){const D=R.groups;for(let I=0,O=D.length;I<O;I++){const q=D[I],j=F[q.materialIndex];if(j&&j.visible){const W=x(_,j,L,S.near,S.far,y);s.renderBufferDirect(S,null,R,W,_,q)}}}else if(F.visible){const D=x(_,F,L,S.near,S.far,y);s.renderBufferDirect(S,null,R,D,_,null)}}const C=_.children;for(let R=0,F=C.length;R<F;R++)g(C[R],w,S,L,y)}}function Dm(s,e,t){const n=t.isWebGL2;function i(){let U=!1;const ee=new pt;let me=null;const Ce=new pt(0,0,0,0);return{setMask:function(Be){me!==Be&&!U&&(s.colorMask(Be,Be,Be,Be),me=Be)},setLocked:function(Be){U=Be},setClear:function(Be,Je,ut,vt,Mt){Mt===!0&&(Be*=vt,Je*=vt,ut*=vt),ee.set(Be,Je,ut,vt),Ce.equals(ee)===!1&&(s.clearColor(Be,Je,ut,vt),Ce.copy(ee))},reset:function(){U=!1,me=null,Ce.set(-1,0,0,0)}}}function r(){let U=!1,ee=null,me=null,Ce=null;return{setTest:function(Be){Be?ge(2929):fe(2929)},setMask:function(Be){ee!==Be&&!U&&(s.depthMask(Be),ee=Be)},setFunc:function(Be){if(me!==Be){switch(Be){case Zc:s.depthFunc(512);break;case Jc:s.depthFunc(519);break;case Kc:s.depthFunc(513);break;case va:s.depthFunc(515);break;case Qc:s.depthFunc(514);break;case eu:s.depthFunc(518);break;case tu:s.depthFunc(516);break;case nu:s.depthFunc(517);break;default:s.depthFunc(515)}me=Be}},setLocked:function(Be){U=Be},setClear:function(Be){Ce!==Be&&(s.clearDepth(Be),Ce=Be)},reset:function(){U=!1,ee=null,me=null,Ce=null}}}function o(){let U=!1,ee=null,me=null,Ce=null,Be=null,Je=null,ut=null,vt=null,Mt=null;return{setTest:function(ot){U||(ot?ge(2960):fe(2960))},setMask:function(ot){ee!==ot&&!U&&(s.stencilMask(ot),ee=ot)},setFunc:function(ot,Pt,Ct){(me!==ot||Ce!==Pt||Be!==Ct)&&(s.stencilFunc(ot,Pt,Ct),me=ot,Ce=Pt,Be=Ct)},setOp:function(ot,Pt,Ct){(Je!==ot||ut!==Pt||vt!==Ct)&&(s.stencilOp(ot,Pt,Ct),Je=ot,ut=Pt,vt=Ct)},setLocked:function(ot){U=ot},setClear:function(ot){Mt!==ot&&(s.clearStencil(ot),Mt=ot)},reset:function(){U=!1,ee=null,me=null,Ce=null,Be=null,Je=null,ut=null,vt=null,Mt=null}}}const a=new i,l=new r,c=new o,u=new WeakMap,d=new WeakMap;let h={},m={},v=new WeakMap,p=[],f=null,b=!1,x=null,g=null,_=null,w=null,S=null,L=null,y=null,M=!1,C=null,R=null,F=null,D=null,I=null;const O=s.getParameter(35661);let q=!1,j=0;const W=s.getParameter(7938);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=j>=2);let te=null,se={};const N=s.getParameter(3088),V=s.getParameter(2978),K=new pt().fromArray(N),le=new pt().fromArray(V);function he(U,ee,me){const Ce=new Uint8Array(4),Be=s.createTexture();s.bindTexture(U,Be),s.texParameteri(U,10241,9728),s.texParameteri(U,10240,9728);for(let Je=0;Je<me;Je++)s.texImage2D(ee+Je,0,6408,1,1,0,6408,5121,Ce);return Be}const B={};B[3553]=he(3553,3553,1),B[34067]=he(34067,34069,6),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ge(2929),l.setFunc(va),xe(!1),Fe(no),ge(2884),ye(Bn);function ge(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function fe(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Me(U,ee){return m[U]!==ee?(s.bindFramebuffer(U,ee),m[U]=ee,n&&(U===36009&&(m[36160]=ee),U===36160&&(m[36009]=ee)),!0):!1}function de(U,ee){let me=p,Ce=!1;if(U)if(me=v.get(ee),me===void 0&&(me=[],v.set(ee,me)),U.isWebGLMultipleRenderTargets){const Be=U.texture;if(me.length!==Be.length||me[0]!==36064){for(let Je=0,ut=Be.length;Je<ut;Je++)me[Je]=36064+Je;me.length=Be.length,Ce=!0}}else me[0]!==36064&&(me[0]=36064,Ce=!0);else me[0]!==1029&&(me[0]=1029,Ce=!0);Ce&&(t.isWebGL2?s.drawBuffers(me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(me))}function Ve(U){return f!==U?(s.useProgram(U),f=U,!0):!1}const ie={[Ri]:32774,[Uc]:32778,[Bc]:32779};if(n)ie[so]=32775,ie[ao]=32776;else{const U=e.get("EXT_blend_minmax");U!==null&&(ie[so]=U.MIN_EXT,ie[ao]=U.MAX_EXT)}const ne={[Gc]:0,[Vc]:1,[Hc]:768,[Kl]:770,[Yc]:776,[jc]:774,[qc]:772,[Wc]:769,[Ql]:771,[Xc]:775,[$c]:773};function ye(U,ee,me,Ce,Be,Je,ut,vt){if(U===Bn){b===!0&&(fe(3042),b=!1);return}if(b===!1&&(ge(3042),b=!0),U!==Nc){if(U!==x||vt!==M){if((g!==Ri||S!==Ri)&&(s.blendEquation(32774),g=Ri,S=Ri),vt)switch(U){case ki:s.blendFuncSeparate(1,771,1,771);break;case bn:s.blendFunc(1,1);break;case io:s.blendFuncSeparate(0,769,0,1);break;case ro:s.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ki:s.blendFuncSeparate(770,771,1,771);break;case bn:s.blendFunc(770,1);break;case io:s.blendFuncSeparate(0,769,0,1);break;case ro:s.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,w=null,L=null,y=null,x=U,M=vt}return}Be=Be||ee,Je=Je||me,ut=ut||Ce,(ee!==g||Be!==S)&&(s.blendEquationSeparate(ie[ee],ie[Be]),g=ee,S=Be),(me!==_||Ce!==w||Je!==L||ut!==y)&&(s.blendFuncSeparate(ne[me],ne[Ce],ne[Je],ne[ut]),_=me,w=Ce,L=Je,y=ut),x=U,M=!1}function Oe(U,ee){U.side===Un?fe(2884):ge(2884);let me=U.side===Gt;ee&&(me=!me),xe(me),U.blending===ki&&U.transparent===!1?ye(Bn):ye(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),a.setMask(U.colorWrite);const Ce=U.stencilWrite;c.setTest(Ce),Ce&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ke(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ge(32926):fe(32926)}function xe(U){C!==U&&(U?s.frontFace(2304):s.frontFace(2305),C=U)}function Fe(U){U!==Fc?(ge(2884),U!==R&&(U===no?s.cullFace(1029):U===Oc?s.cullFace(1028):s.cullFace(1032))):fe(2884),R=U}function Re(U){U!==F&&(q&&s.lineWidth(U),F=U)}function ke(U,ee,me){U?(ge(32823),(D!==ee||I!==me)&&(s.polygonOffset(ee,me),D=ee,I=me)):fe(32823)}function ve(U){U?ge(3089):fe(3089)}function Ee(U){U===void 0&&(U=33984+O-1),te!==U&&(s.activeTexture(U),te=U)}function P(U,ee,me){me===void 0&&(te===null?me=33984+O-1:me=te);let Ce=se[me];Ce===void 0&&(Ce={type:void 0,texture:void 0},se[me]=Ce),(Ce.type!==U||Ce.texture!==ee)&&(te!==me&&(s.activeTexture(me),te=me),s.bindTexture(U,ee||B[U]),Ce.type=U,Ce.texture=ee)}function E(){const U=se[te];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Y(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(U){K.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),K.copy(U))}function ze(U){le.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),le.copy(U))}function $e(U,ee){let me=d.get(ee);me===void 0&&(me=new WeakMap,d.set(ee,me));let Ce=me.get(U);Ce===void 0&&(Ce=s.getUniformBlockIndex(ee,U.name),me.set(U,Ce))}function Qe(U,ee){const Ce=d.get(ee).get(U);u.get(ee)!==Ce&&(s.uniformBlockBinding(ee,Ce,U.__bindingPointIndex),u.set(ee,Ce))}function mt(){s.disable(3042),s.disable(2884),s.disable(2929),s.disable(32823),s.disable(3089),s.disable(2960),s.disable(32926),s.blendEquation(32774),s.blendFunc(1,0),s.blendFuncSeparate(1,0,1,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(513),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(519,0,4294967295),s.stencilOp(7680,7680,7680),s.clearStencil(0),s.cullFace(1029),s.frontFace(2305),s.polygonOffset(0,0),s.activeTexture(33984),s.bindFramebuffer(36160,null),n===!0&&(s.bindFramebuffer(36009,null),s.bindFramebuffer(36008,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},te=null,se={},m={},v=new WeakMap,p=[],f=null,b=!1,x=null,g=null,_=null,w=null,S=null,L=null,y=null,M=!1,C=null,R=null,F=null,D=null,I=null,K.set(0,0,s.canvas.width,s.canvas.height),le.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ge,disable:fe,bindFramebuffer:Me,drawBuffers:de,useProgram:Ve,setBlending:ye,setMaterial:Oe,setFlipSided:xe,setCullFace:Fe,setLineWidth:Re,setPolygonOffset:ke,setScissorTest:ve,activeTexture:Ee,bindTexture:P,unbindTexture:E,compressedTexImage2D:Y,compressedTexImage3D:ue,texImage2D:be,texImage3D:Te,updateUBOMapping:$e,uniformBlockBinding:Qe,texStorage2D:X,texStorage3D:Le,texSubImage2D:ce,texSubImage3D:pe,compressedTexSubImage2D:k,compressedTexSubImage3D:re,scissor:Ue,viewport:ze,reset:mt}}function Im(s,e,t,n,i,r,o){const a=i.isWebGL2,l=i.maxTextures,c=i.maxCubemapSize,u=i.maxTextureSize,d=i.maxSamples,h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new WeakMap;let p;const f=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,E){return b?new OffscreenCanvas(P,E):hr("canvas")}function g(P,E,Y,ue){let ce=1;if((P.width>ue||P.height>ue)&&(ce=ue/Math.max(P.width,P.height)),ce<1||E===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){const pe=E?ds:Math.floor,k=pe(ce*P.width),re=pe(ce*P.height);p===void 0&&(p=x(k,re));const X=Y?x(k,re):p;return X.width=k,X.height=re,X.getContext("2d").drawImage(P,0,0,k,re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+k+"x"+re+")."),X}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function _(P){return Ma(P.width)&&Ma(P.height)}function w(P){return a?!1:P.wrapS!==gn||P.wrapT!==gn||P.minFilter!==Zt&&P.minFilter!==un}function S(P,E){return P.generateMipmaps&&E&&P.minFilter!==Zt&&P.minFilter!==un}function L(P){s.generateMipmap(P)}function y(P,E,Y,ue,ce=!1){if(a===!1)return E;if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let pe=E;return E===6403&&(Y===5126&&(pe=33326),Y===5131&&(pe=33325),Y===5121&&(pe=33321)),E===33319&&(Y===5126&&(pe=33328),Y===5131&&(pe=33327),Y===5121&&(pe=33323)),E===6408&&(Y===5126&&(pe=34836),Y===5131&&(pe=34842),Y===5121&&(pe=ue===yt&&ce===!1?35907:32856),Y===32819&&(pe=32854),Y===32820&&(pe=32855)),(pe===33325||pe===33326||pe===33327||pe===33328||pe===34842||pe===34836)&&e.get("EXT_color_buffer_float"),pe}function M(P,E,Y){return S(P,Y)===!0||P.isFramebufferTexture&&P.minFilter!==Zt&&P.minFilter!==un?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){return P===Zt||P===oo||P===Ls?9728:9729}function R(P){const E=P.target;E.removeEventListener("dispose",R),D(E),E.isVideoTexture&&v.delete(E)}function F(P){const E=P.target;E.removeEventListener("dispose",F),O(E)}function D(P){const E=n.get(P);if(E.__webglInit===void 0)return;const Y=P.source,ue=f.get(Y);if(ue){const ce=ue[E.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&I(P),Object.keys(ue).length===0&&f.delete(Y)}n.remove(P)}function I(P){const E=n.get(P);s.deleteTexture(E.__webglTexture);const Y=P.source,ue=f.get(Y);delete ue[E.__cacheKey],o.memory.textures--}function O(P){const E=P.texture,Y=n.get(P),ue=n.get(E);if(ue.__webglTexture!==void 0&&(s.deleteTexture(ue.__webglTexture),o.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++)s.deleteFramebuffer(Y.__webglFramebuffer[ce]),Y.__webglDepthbuffer&&s.deleteRenderbuffer(Y.__webglDepthbuffer[ce]);else{if(s.deleteFramebuffer(Y.__webglFramebuffer),Y.__webglDepthbuffer&&s.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let ce=0;ce<Y.__webglColorRenderbuffer.length;ce++)Y.__webglColorRenderbuffer[ce]&&s.deleteRenderbuffer(Y.__webglColorRenderbuffer[ce]);Y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let ce=0,pe=E.length;ce<pe;ce++){const k=n.get(E[ce]);k.__webglTexture&&(s.deleteTexture(k.__webglTexture),o.memory.textures--),n.remove(E[ce])}n.remove(E),n.remove(P)}let q=0;function j(){q=0}function W(){const P=q;return P>=l&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l),q+=1,P}function te(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.encoding),E.join()}function se(P,E){const Y=n.get(P);if(P.isVideoTexture&&ve(P),P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){const ue=P.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(Y,P,E);return}}t.bindTexture(3553,Y.__webglTexture,33984+E)}function N(P,E){const Y=n.get(P);if(P.version>0&&Y.__version!==P.version){fe(Y,P,E);return}t.bindTexture(35866,Y.__webglTexture,33984+E)}function V(P,E){const Y=n.get(P);if(P.version>0&&Y.__version!==P.version){fe(Y,P,E);return}t.bindTexture(32879,Y.__webglTexture,33984+E)}function K(P,E){const Y=n.get(P);if(P.version>0&&Y.__version!==P.version){Me(Y,P,E);return}t.bindTexture(34067,Y.__webglTexture,33984+E)}const le={[_a]:10497,[gn]:33071,[ba]:33648},he={[Zt]:9728,[oo]:9984,[Ls]:9986,[un]:9729,[uu]:9985,[cr]:9987};function B(P,E,Y){if(Y?(s.texParameteri(P,10242,le[E.wrapS]),s.texParameteri(P,10243,le[E.wrapT]),(P===32879||P===35866)&&s.texParameteri(P,32882,le[E.wrapR]),s.texParameteri(P,10240,he[E.magFilter]),s.texParameteri(P,10241,he[E.minFilter])):(s.texParameteri(P,10242,33071),s.texParameteri(P,10243,33071),(P===32879||P===35866)&&s.texParameteri(P,32882,33071),(E.wrapS!==gn||E.wrapT!==gn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(P,10240,C(E.magFilter)),s.texParameteri(P,10241,C(E.minFilter)),E.minFilter!==Zt&&E.minFilter!==un&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const ue=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===Zt||E.minFilter!==Ls&&E.minFilter!==cr||E.type===ei&&e.has("OES_texture_float_linear")===!1||a===!1&&E.type===ur&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(s.texParameterf(P,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function ge(P,E){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",R));const ue=E.source;let ce=f.get(ue);ce===void 0&&(ce={},f.set(ue,ce));const pe=te(E);if(pe!==P.__cacheKey){ce[pe]===void 0&&(ce[pe]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ce[pe].usedTimes++;const k=ce[P.__cacheKey];k!==void 0&&(ce[P.__cacheKey].usedTimes--,k.usedTimes===0&&I(E)),P.__cacheKey=pe,P.__webglTexture=ce[pe].texture}return Y}function fe(P,E,Y){let ue=3553;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ue=35866),E.isData3DTexture&&(ue=32879);const ce=ge(P,E),pe=E.source;t.bindTexture(ue,P.__webglTexture,33984+Y);const k=n.get(pe);if(pe.version!==k.__version||ce===!0){t.activeTexture(33984+Y),s.pixelStorei(37440,E.flipY),s.pixelStorei(37441,E.premultiplyAlpha),s.pixelStorei(3317,E.unpackAlignment),s.pixelStorei(37443,0);const re=w(E)&&_(E.image)===!1;let X=g(E.image,re,!1,u);X=Ee(E,X);const Le=_(X)||a,be=r.convert(E.format,E.encoding);let Te=r.convert(E.type),Ue=y(E.internalFormat,be,Te,E.encoding,E.isVideoTexture);B(ue,E,Le);let ze;const $e=E.mipmaps,Qe=a&&E.isVideoTexture!==!0,mt=k.__version===void 0||ce===!0,U=M(E,X,Le);if(E.isDepthTexture)Ue=6402,a?E.type===ei?Ue=36012:E.type===Qn?Ue=33190:E.type===Ni?Ue=35056:Ue=33189:E.type===ei&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===ti&&Ue===6402&&E.type!==tc&&E.type!==Qn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=Qn,Te=r.convert(E.type)),E.format===Vi&&Ue===6402&&(Ue=34041,E.type!==Ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Ni,Te=r.convert(E.type))),mt&&(Qe?t.texStorage2D(3553,1,Ue,X.width,X.height):t.texImage2D(3553,0,Ue,X.width,X.height,0,be,Te,null));else if(E.isDataTexture)if($e.length>0&&Le){Qe&&mt&&t.texStorage2D(3553,U,Ue,$e[0].width,$e[0].height);for(let ee=0,me=$e.length;ee<me;ee++)ze=$e[ee],Qe?t.texSubImage2D(3553,ee,0,0,ze.width,ze.height,be,Te,ze.data):t.texImage2D(3553,ee,Ue,ze.width,ze.height,0,be,Te,ze.data);E.generateMipmaps=!1}else Qe?(mt&&t.texStorage2D(3553,U,Ue,X.width,X.height),t.texSubImage2D(3553,0,0,0,X.width,X.height,be,Te,X.data)):t.texImage2D(3553,0,Ue,X.width,X.height,0,be,Te,X.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Qe&&mt&&t.texStorage3D(35866,U,Ue,$e[0].width,$e[0].height,X.depth);for(let ee=0,me=$e.length;ee<me;ee++)ze=$e[ee],E.format!==xn?be!==null?Qe?t.compressedTexSubImage3D(35866,ee,0,0,0,ze.width,ze.height,X.depth,be,ze.data,0,0):t.compressedTexImage3D(35866,ee,Ue,ze.width,ze.height,X.depth,0,ze.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?t.texSubImage3D(35866,ee,0,0,0,ze.width,ze.height,X.depth,be,Te,ze.data):t.texImage3D(35866,ee,Ue,ze.width,ze.height,X.depth,0,be,Te,ze.data)}else{Qe&&mt&&t.texStorage2D(3553,U,Ue,$e[0].width,$e[0].height);for(let ee=0,me=$e.length;ee<me;ee++)ze=$e[ee],E.format!==xn?be!==null?Qe?t.compressedTexSubImage2D(3553,ee,0,0,ze.width,ze.height,be,ze.data):t.compressedTexImage2D(3553,ee,Ue,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?t.texSubImage2D(3553,ee,0,0,ze.width,ze.height,be,Te,ze.data):t.texImage2D(3553,ee,Ue,ze.width,ze.height,0,be,Te,ze.data)}else if(E.isDataArrayTexture)Qe?(mt&&t.texStorage3D(35866,U,Ue,X.width,X.height,X.depth),t.texSubImage3D(35866,0,0,0,0,X.width,X.height,X.depth,be,Te,X.data)):t.texImage3D(35866,0,Ue,X.width,X.height,X.depth,0,be,Te,X.data);else if(E.isData3DTexture)Qe?(mt&&t.texStorage3D(32879,U,Ue,X.width,X.height,X.depth),t.texSubImage3D(32879,0,0,0,0,X.width,X.height,X.depth,be,Te,X.data)):t.texImage3D(32879,0,Ue,X.width,X.height,X.depth,0,be,Te,X.data);else if(E.isFramebufferTexture){if(mt)if(Qe)t.texStorage2D(3553,U,Ue,X.width,X.height);else{let ee=X.width,me=X.height;for(let Ce=0;Ce<U;Ce++)t.texImage2D(3553,Ce,Ue,ee,me,0,be,Te,null),ee>>=1,me>>=1}}else if($e.length>0&&Le){Qe&&mt&&t.texStorage2D(3553,U,Ue,$e[0].width,$e[0].height);for(let ee=0,me=$e.length;ee<me;ee++)ze=$e[ee],Qe?t.texSubImage2D(3553,ee,0,0,be,Te,ze):t.texImage2D(3553,ee,Ue,be,Te,ze);E.generateMipmaps=!1}else Qe?(mt&&t.texStorage2D(3553,U,Ue,X.width,X.height),t.texSubImage2D(3553,0,0,0,be,Te,X)):t.texImage2D(3553,0,Ue,be,Te,X);S(E,Le)&&L(ue),k.__version=pe.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Me(P,E,Y){if(E.image.length!==6)return;const ue=ge(P,E),ce=E.source;t.bindTexture(34067,P.__webglTexture,33984+Y);const pe=n.get(ce);if(ce.version!==pe.__version||ue===!0){t.activeTexture(33984+Y),s.pixelStorei(37440,E.flipY),s.pixelStorei(37441,E.premultiplyAlpha),s.pixelStorei(3317,E.unpackAlignment),s.pixelStorei(37443,0);const k=E.isCompressedTexture||E.image[0].isCompressedTexture,re=E.image[0]&&E.image[0].isDataTexture,X=[];for(let ee=0;ee<6;ee++)!k&&!re?X[ee]=g(E.image[ee],!1,!0,c):X[ee]=re?E.image[ee].image:E.image[ee],X[ee]=Ee(E,X[ee]);const Le=X[0],be=_(Le)||a,Te=r.convert(E.format,E.encoding),Ue=r.convert(E.type),ze=y(E.internalFormat,Te,Ue,E.encoding),$e=a&&E.isVideoTexture!==!0,Qe=pe.__version===void 0||ue===!0;let mt=M(E,Le,be);B(34067,E,be);let U;if(k){$e&&Qe&&t.texStorage2D(34067,mt,ze,Le.width,Le.height);for(let ee=0;ee<6;ee++){U=X[ee].mipmaps;for(let me=0;me<U.length;me++){const Ce=U[me];E.format!==xn?Te!==null?$e?t.compressedTexSubImage2D(34069+ee,me,0,0,Ce.width,Ce.height,Te,Ce.data):t.compressedTexImage2D(34069+ee,me,ze,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?t.texSubImage2D(34069+ee,me,0,0,Ce.width,Ce.height,Te,Ue,Ce.data):t.texImage2D(34069+ee,me,ze,Ce.width,Ce.height,0,Te,Ue,Ce.data)}}}else{U=E.mipmaps,$e&&Qe&&(U.length>0&&mt++,t.texStorage2D(34067,mt,ze,X[0].width,X[0].height));for(let ee=0;ee<6;ee++)if(re){$e?t.texSubImage2D(34069+ee,0,0,0,X[ee].width,X[ee].height,Te,Ue,X[ee].data):t.texImage2D(34069+ee,0,ze,X[ee].width,X[ee].height,0,Te,Ue,X[ee].data);for(let me=0;me<U.length;me++){const Be=U[me].image[ee].image;$e?t.texSubImage2D(34069+ee,me+1,0,0,Be.width,Be.height,Te,Ue,Be.data):t.texImage2D(34069+ee,me+1,ze,Be.width,Be.height,0,Te,Ue,Be.data)}}else{$e?t.texSubImage2D(34069+ee,0,0,0,Te,Ue,X[ee]):t.texImage2D(34069+ee,0,ze,Te,Ue,X[ee]);for(let me=0;me<U.length;me++){const Ce=U[me];$e?t.texSubImage2D(34069+ee,me+1,0,0,Te,Ue,Ce.image[ee]):t.texImage2D(34069+ee,me+1,ze,Te,Ue,Ce.image[ee])}}}S(E,be)&&L(34067),pe.__version=ce.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function de(P,E,Y,ue,ce){const pe=r.convert(Y.format,Y.encoding),k=r.convert(Y.type),re=y(Y.internalFormat,pe,k,Y.encoding);n.get(E).__hasExternalTextures||(ce===32879||ce===35866?t.texImage3D(ce,0,re,E.width,E.height,E.depth,0,pe,k,null):t.texImage2D(ce,0,re,E.width,E.height,0,pe,k,null)),t.bindFramebuffer(36160,P),ke(E)?h.framebufferTexture2DMultisampleEXT(36160,ue,ce,n.get(Y).__webglTexture,0,Re(E)):(ce===3553||ce>=34069&&ce<=34074)&&s.framebufferTexture2D(36160,ue,ce,n.get(Y).__webglTexture,0),t.bindFramebuffer(36160,null)}function Ve(P,E,Y){if(s.bindRenderbuffer(36161,P),E.depthBuffer&&!E.stencilBuffer){let ue=33189;if(Y||ke(E)){const ce=E.depthTexture;ce&&ce.isDepthTexture&&(ce.type===ei?ue=36012:ce.type===Qn&&(ue=33190));const pe=Re(E);ke(E)?h.renderbufferStorageMultisampleEXT(36161,pe,ue,E.width,E.height):s.renderbufferStorageMultisample(36161,pe,ue,E.width,E.height)}else s.renderbufferStorage(36161,ue,E.width,E.height);s.framebufferRenderbuffer(36160,36096,36161,P)}else if(E.depthBuffer&&E.stencilBuffer){const ue=Re(E);Y&&ke(E)===!1?s.renderbufferStorageMultisample(36161,ue,35056,E.width,E.height):ke(E)?h.renderbufferStorageMultisampleEXT(36161,ue,35056,E.width,E.height):s.renderbufferStorage(36161,34041,E.width,E.height),s.framebufferRenderbuffer(36160,33306,36161,P)}else{const ue=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let ce=0;ce<ue.length;ce++){const pe=ue[ce],k=r.convert(pe.format,pe.encoding),re=r.convert(pe.type),X=y(pe.internalFormat,k,re,pe.encoding),Le=Re(E);Y&&ke(E)===!1?s.renderbufferStorageMultisample(36161,Le,X,E.width,E.height):ke(E)?h.renderbufferStorageMultisampleEXT(36161,Le,X,E.width,E.height):s.renderbufferStorage(36161,X,E.width,E.height)}}s.bindRenderbuffer(36161,null)}function ie(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),se(E.depthTexture,0);const ue=n.get(E.depthTexture).__webglTexture,ce=Re(E);if(E.depthTexture.format===ti)ke(E)?h.framebufferTexture2DMultisampleEXT(36160,36096,3553,ue,0,ce):s.framebufferTexture2D(36160,36096,3553,ue,0);else if(E.depthTexture.format===Vi)ke(E)?h.framebufferTexture2DMultisampleEXT(36160,33306,3553,ue,0,ce):s.framebufferTexture2D(36160,33306,3553,ue,0);else throw new Error("Unknown depthTexture format")}function ne(P){const E=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");ie(E.__webglFramebuffer,P)}else if(Y){E.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)t.bindFramebuffer(36160,E.__webglFramebuffer[ue]),E.__webglDepthbuffer[ue]=s.createRenderbuffer(),Ve(E.__webglDepthbuffer[ue],P,!1)}else t.bindFramebuffer(36160,E.__webglFramebuffer),E.__webglDepthbuffer=s.createRenderbuffer(),Ve(E.__webglDepthbuffer,P,!1);t.bindFramebuffer(36160,null)}function ye(P,E,Y){const ue=n.get(P);E!==void 0&&de(ue.__webglFramebuffer,P,P.texture,36064,3553),Y!==void 0&&ne(P)}function Oe(P){const E=P.texture,Y=n.get(P),ue=n.get(E);P.addEventListener("dispose",F),P.isWebGLMultipleRenderTargets!==!0&&(ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture()),ue.__version=E.version,o.memory.textures++);const ce=P.isWebGLCubeRenderTarget===!0,pe=P.isWebGLMultipleRenderTargets===!0,k=_(P)||a;if(ce){Y.__webglFramebuffer=[];for(let re=0;re<6;re++)Y.__webglFramebuffer[re]=s.createFramebuffer()}else{if(Y.__webglFramebuffer=s.createFramebuffer(),pe)if(i.drawBuffers){const re=P.texture;for(let X=0,Le=re.length;X<Le;X++){const be=n.get(re[X]);be.__webglTexture===void 0&&(be.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&P.samples>0&&ke(P)===!1){const re=pe?E:[E];Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(36160,Y.__webglMultisampledFramebuffer);for(let X=0;X<re.length;X++){const Le=re[X];Y.__webglColorRenderbuffer[X]=s.createRenderbuffer(),s.bindRenderbuffer(36161,Y.__webglColorRenderbuffer[X]);const be=r.convert(Le.format,Le.encoding),Te=r.convert(Le.type),Ue=y(Le.internalFormat,be,Te,Le.encoding,P.isXRRenderTarget===!0),ze=Re(P);s.renderbufferStorageMultisample(36161,ze,Ue,P.width,P.height),s.framebufferRenderbuffer(36160,36064+X,36161,Y.__webglColorRenderbuffer[X])}s.bindRenderbuffer(36161,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Ve(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(36160,null)}}if(ce){t.bindTexture(34067,ue.__webglTexture),B(34067,E,k);for(let re=0;re<6;re++)de(Y.__webglFramebuffer[re],P,E,36064,34069+re);S(E,k)&&L(34067),t.unbindTexture()}else if(pe){const re=P.texture;for(let X=0,Le=re.length;X<Le;X++){const be=re[X],Te=n.get(be);t.bindTexture(3553,Te.__webglTexture),B(3553,be,k),de(Y.__webglFramebuffer,P,be,36064+X,3553),S(be,k)&&L(3553)}t.unbindTexture()}else{let re=3553;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(a?re=P.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(re,ue.__webglTexture),B(re,E,k),de(Y.__webglFramebuffer,P,E,36064,re),S(E,k)&&L(re),t.unbindTexture()}P.depthBuffer&&ne(P)}function xe(P){const E=_(P)||a,Y=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let ue=0,ce=Y.length;ue<ce;ue++){const pe=Y[ue];if(S(pe,E)){const k=P.isWebGLCubeRenderTarget?34067:3553,re=n.get(pe).__webglTexture;t.bindTexture(k,re),L(k),t.unbindTexture()}}}function Fe(P){if(a&&P.samples>0&&ke(P)===!1){const E=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],Y=P.width,ue=P.height;let ce=16384;const pe=[],k=P.stencilBuffer?33306:36096,re=n.get(P),X=P.isWebGLMultipleRenderTargets===!0;if(X)for(let Le=0;Le<E.length;Le++)t.bindFramebuffer(36160,re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+Le,36161,null),t.bindFramebuffer(36160,re.__webglFramebuffer),s.framebufferTexture2D(36009,36064+Le,3553,null,0);t.bindFramebuffer(36008,re.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,re.__webglFramebuffer);for(let Le=0;Le<E.length;Le++){pe.push(36064+Le),P.depthBuffer&&pe.push(k);const be=re.__ignoreDepthValues!==void 0?re.__ignoreDepthValues:!1;if(be===!1&&(P.depthBuffer&&(ce|=256),P.stencilBuffer&&(ce|=1024)),X&&s.framebufferRenderbuffer(36008,36064,36161,re.__webglColorRenderbuffer[Le]),be===!0&&(s.invalidateFramebuffer(36008,[k]),s.invalidateFramebuffer(36009,[k])),X){const Te=n.get(E[Le]).__webglTexture;s.framebufferTexture2D(36009,36064,3553,Te,0)}s.blitFramebuffer(0,0,Y,ue,0,0,Y,ue,ce,9728),m&&s.invalidateFramebuffer(36008,pe)}if(t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,null),X)for(let Le=0;Le<E.length;Le++){t.bindFramebuffer(36160,re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+Le,36161,re.__webglColorRenderbuffer[Le]);const be=n.get(E[Le]).__webglTexture;t.bindFramebuffer(36160,re.__webglFramebuffer),s.framebufferTexture2D(36009,36064+Le,3553,be,0)}t.bindFramebuffer(36009,re.__webglMultisampledFramebuffer)}}function Re(P){return Math.min(d,P.samples)}function ke(P){const E=n.get(P);return a&&P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ve(P){const E=o.render.frame;v.get(P)!==E&&(v.set(P,E),P.update())}function Ee(P,E){const Y=P.encoding,ue=P.format,ce=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===Sa||Y!==ai&&(Y===yt?a===!1?e.has("EXT_sRGB")===!0&&ue===xn?(P.format=Sa,P.minFilter=un,P.generateMipmaps=!1):E=rc.sRGBToLinear(E):(ue!==xn||ce!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",Y)),E}this.allocateTextureUnit=W,this.resetTextureUnits=j,this.setTexture2D=se,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=K,this.rebindTextures=ye,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ke}function zm(s,e,t){const n=t.isWebGL2;function i(r,o=null){let a;if(r===si)return 5121;if(r===pu)return 32819;if(r===mu)return 32820;if(r===du)return 5120;if(r===hu)return 5122;if(r===tc)return 5123;if(r===fu)return 5124;if(r===Qn)return 5125;if(r===ei)return 5126;if(r===ur)return n?5131:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===gu)return 6406;if(r===xn)return 6408;if(r===vu)return 6409;if(r===yu)return 6410;if(r===ti)return 6402;if(r===Vi)return 34041;if(r===xu)return console.warn("THREE.WebGLRenderer: THREE.RGBFormat has been removed. Use THREE.RGBAFormat instead. https://github.com/mrdoob/three.js/pull/23228"),6408;if(r===Sa)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===_u)return 6403;if(r===bu)return 36244;if(r===wu)return 33319;if(r===Su)return 33320;if(r===Mu)return 36249;if(r===Ps||r===Rs||r===Ds||r===Is)if(o===yt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ps)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Rs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ds)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Is)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ps)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Rs)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ds)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Is)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===lo||r===co||r===uo||r===ho)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===lo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===co)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===uo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ho)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Eu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===fo||r===po)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===fo)return o===yt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===po)return o===yt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===mo||r===go||r===xo||r===vo||r===yo||r===_o||r===bo||r===wo||r===So||r===Mo||r===Eo||r===To||r===Ao||r===Co)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===mo)return o===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===go)return o===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===xo)return o===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===vo)return o===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===yo)return o===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_o)return o===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===bo)return o===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===wo)return o===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===So)return o===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Mo)return o===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Eo)return o===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===To)return o===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ao)return o===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Co)return o===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Lo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Lo)return o===yt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;return r===Ni?n?34042:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class Fm extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class an extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Om={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const p of e.hand.values()){const f=t.getJointPose(p,n),b=this._getHandJoint(c,p);f!==null&&(b.matrix.fromArray(f.transform.matrix),b.matrix.decompose(b.position,b.rotation,b.scale),b.jointRadius=f.radius),b.visible=f!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,v=.005;c.inputState.pinching&&h>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Om)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new an;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class km extends Kt{constructor(e,t,n,i,r,o,a,l,c,u){if(u=u!==void 0?u:ti,u!==ti&&u!==Vi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ti&&(n=Qn),n===void 0&&u===Vi&&(n=Ni),super(null,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Zt,this.minFilter=l!==void 0?l:Zt,this.flipY=!1,this.generateMipmaps=!1}}class Nm extends ui{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=null,c=null,u=null,d=null,h=null,m=null;const v=t.getContextAttributes();let p=null,f=null;const b=[],x=[],g=new Set,_=new Map,w=new $t;w.layers.enable(1),w.viewport=new pt;const S=new $t;S.layers.enable(2),S.viewport=new pt;const L=[w,S],y=new Fm;y.layers.enable(1),y.layers.enable(2);let M=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let V=b[N];return V===void 0&&(V=new ra,b[N]=V),V.getTargetRaySpace()},this.getControllerGrip=function(N){let V=b[N];return V===void 0&&(V=new ra,b[N]=V),V.getGripSpace()},this.getHand=function(N){let V=b[N];return V===void 0&&(V=new ra,b[N]=V),V.getHandSpace()};function R(N){const V=x.indexOf(N.inputSource);if(V===-1)return;const K=b[V];K!==void 0&&K.dispatchEvent({type:N.type,data:N.inputSource})}function F(){i.removeEventListener("select",R),i.removeEventListener("selectstart",R),i.removeEventListener("selectend",R),i.removeEventListener("squeeze",R),i.removeEventListener("squeezestart",R),i.removeEventListener("squeezeend",R),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",D);for(let N=0;N<b.length;N++){const V=x[N];V!==null&&(x[N]=null,b[N].disconnect(V))}M=null,C=null,e.setRenderTarget(p),h=null,d=null,u=null,i=null,f=null,se.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",R),i.addEventListener("selectstart",R),i.addEventListener("selectend",R),i.addEventListener("squeeze",R),i.addEventListener("squeezestart",R),i.addEventListener("squeezeend",R),i.addEventListener("end",F),i.addEventListener("inputsourceschange",D),v.xrCompatible!==!0&&await t.makeXRCompatible(),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const V={antialias:i.renderState.layers===void 0?v.antialias:!0,alpha:v.alpha,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(i,t,V),i.updateRenderState({baseLayer:h}),f=new oi(h.framebufferWidth,h.framebufferHeight,{format:xn,type:si,encoding:e.outputEncoding,stencilBuffer:v.stencil})}else{let V=null,K=null,le=null;v.depth&&(le=v.stencil?35056:33190,V=v.stencil?Vi:ti,K=v.stencil?Ni:Qn);const he={colorFormat:32856,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(he),i.updateRenderState({layers:[d]}),f=new oi(d.textureWidth,d.textureHeight,{format:xn,type:si,depthTexture:new km(d.textureWidth,d.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:v.stencil,encoding:e.outputEncoding,samples:v.antialias?4:0});const B=e.properties.get(f);B.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(1),l=null,o=await i.requestReferenceSpace(a),se.setContext(i),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function D(N){for(let V=0;V<N.removed.length;V++){const K=N.removed[V],le=x.indexOf(K);le>=0&&(x[le]=null,b[le].disconnect(K))}for(let V=0;V<N.added.length;V++){const K=N.added[V];let le=x.indexOf(K);if(le===-1){for(let B=0;B<b.length;B++)if(B>=x.length){x.push(K),le=B;break}else if(x[B]===null){x[B]=K,le=B;break}if(le===-1)break}const he=b[le];he&&he.connect(K)}}const I=new z,O=new z;function q(N,V,K){I.setFromMatrixPosition(V.matrixWorld),O.setFromMatrixPosition(K.matrixWorld);const le=I.distanceTo(O),he=V.projectionMatrix.elements,B=K.projectionMatrix.elements,ge=he[14]/(he[10]-1),fe=he[14]/(he[10]+1),Me=(he[9]+1)/he[5],de=(he[9]-1)/he[5],Ve=(he[8]-1)/he[0],ie=(B[8]+1)/B[0],ne=ge*Ve,ye=ge*ie,Oe=le/(-Ve+ie),xe=Oe*-Ve;V.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(xe),N.translateZ(Oe),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert();const Fe=ge+Oe,Re=fe+Oe,ke=ne-xe,ve=ye+(le-xe),Ee=Me*fe/Re*Fe,P=de*fe/Re*Fe;N.projectionMatrix.makePerspective(ke,ve,Ee,P,Fe,Re)}function j(N,V){V===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(V.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;y.near=S.near=w.near=N.near,y.far=S.far=w.far=N.far,(M!==y.near||C!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,C=y.far);const V=N.parent,K=y.cameras;j(y,V);for(let he=0;he<K.length;he++)j(K[he],V);y.matrixWorld.decompose(y.position,y.quaternion,y.scale),N.matrix.copy(y.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale);const le=N.children;for(let he=0,B=le.length;he<B;he++)le[he].updateMatrixWorld(!0);K.length===2?q(y,w,S):y.projectionMatrix.copy(w.projectionMatrix)},this.getCamera=function(){return y},this.getFoveation=function(){if(d!==null)return d.fixedFoveation;if(h!==null)return h.fixedFoveation},this.setFoveation=function(N){d!==null&&(d.fixedFoveation=N),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=N)},this.getPlanes=function(){return g};let W=null;function te(N,V){if(c=V.getViewerPose(l||o),m=V,c!==null){const K=c.views;h!==null&&(e.setRenderTargetFramebuffer(f,h.framebuffer),e.setRenderTarget(f));let le=!1;K.length!==y.cameras.length&&(y.cameras.length=0,le=!0);for(let he=0;he<K.length;he++){const B=K[he];let ge=null;if(h!==null)ge=h.getViewport(B);else{const Me=u.getViewSubImage(d,B);ge=Me.viewport,he===0&&(e.setRenderTargetTextures(f,Me.colorTexture,d.ignoreDepthValues?void 0:Me.depthStencilTexture),e.setRenderTarget(f))}let fe=L[he];fe===void 0&&(fe=new $t,fe.layers.enable(he),fe.viewport=new pt,L[he]=fe),fe.matrix.fromArray(B.transform.matrix),fe.projectionMatrix.fromArray(B.projectionMatrix),fe.viewport.set(ge.x,ge.y,ge.width,ge.height),he===0&&y.matrix.copy(fe.matrix),le===!0&&y.cameras.push(fe)}}for(let K=0;K<b.length;K++){const le=x[K],he=b[K];le!==null&&he!==void 0&&he.update(le,V,l||o)}if(W&&W(N,V),V.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:V.detectedPlanes});let K=null;for(const le of g)V.detectedPlanes.has(le)||(K===null&&(K=[]),K.push(le));if(K!==null)for(const le of K)g.delete(le),_.delete(le),n.dispatchEvent({type:"planeremoved",data:le});for(const le of V.detectedPlanes)if(!g.has(le))g.add(le),_.set(le,V.lastChangedTime),n.dispatchEvent({type:"planeadded",data:le});else{const he=_.get(le);le.lastChangedTime>he&&(_.set(le,le.lastChangedTime),n.dispatchEvent({type:"planechanged",data:le}))}}m=null}const se=new hc;se.setAnimationLoop(te),this.setAnimationLoop=function(N){W=N},this.dispose=function(){}}}function Um(s,e){function t(p,f){f.color.getRGB(p.fogColor.value,cc(s)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function n(p,f,b,x,g){f.isMeshBasicMaterial||f.isMeshLambertMaterial?i(p,f):f.isMeshToonMaterial?(i(p,f),u(p,f)):f.isMeshPhongMaterial?(i(p,f),c(p,f)):f.isMeshStandardMaterial?(i(p,f),d(p,f),f.isMeshPhysicalMaterial&&h(p,f,g)):f.isMeshMatcapMaterial?(i(p,f),m(p,f)):f.isMeshDepthMaterial?i(p,f):f.isMeshDistanceMaterial?(i(p,f),v(p,f)):f.isMeshNormalMaterial?i(p,f):f.isLineBasicMaterial?(r(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?a(p,f,b,x):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function i(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map),f.alphaMap&&(p.alphaMap.value=f.alphaMap),f.bumpMap&&(p.bumpMap.value=f.bumpMap,p.bumpScale.value=f.bumpScale,f.side===Gt&&(p.bumpScale.value*=-1)),f.displacementMap&&(p.displacementMap.value=f.displacementMap,p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap),f.normalMap&&(p.normalMap.value=f.normalMap,p.normalScale.value.copy(f.normalScale),f.side===Gt&&p.normalScale.value.negate()),f.specularMap&&(p.specularMap.value=f.specularMap),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const b=e.get(f).envMap;if(b&&(p.envMap.value=b,p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;const _=s.physicallyCorrectLights!==!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*_}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity);let x;f.map?x=f.map:f.specularMap?x=f.specularMap:f.displacementMap?x=f.displacementMap:f.normalMap?x=f.normalMap:f.bumpMap?x=f.bumpMap:f.roughnessMap?x=f.roughnessMap:f.metalnessMap?x=f.metalnessMap:f.alphaMap?x=f.alphaMap:f.emissiveMap?x=f.emissiveMap:f.clearcoatMap?x=f.clearcoatMap:f.clearcoatNormalMap?x=f.clearcoatNormalMap:f.clearcoatRoughnessMap?x=f.clearcoatRoughnessMap:f.iridescenceMap?x=f.iridescenceMap:f.iridescenceThicknessMap?x=f.iridescenceThicknessMap:f.specularIntensityMap?x=f.specularIntensityMap:f.specularColorMap?x=f.specularColorMap:f.transmissionMap?x=f.transmissionMap:f.thicknessMap?x=f.thicknessMap:f.sheenColorMap?x=f.sheenColorMap:f.sheenRoughnessMap&&(x=f.sheenRoughnessMap),x!==void 0&&(x.isWebGLRenderTarget&&(x=x.texture),x.matrixAutoUpdate===!0&&x.updateMatrix(),p.uvTransform.value.copy(x.matrix));let g;f.aoMap?g=f.aoMap:f.lightMap&&(g=f.lightMap),g!==void 0&&(g.isWebGLRenderTarget&&(g=g.texture),g.matrixAutoUpdate===!0&&g.updateMatrix(),p.uv2Transform.value.copy(g.matrix))}function r(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function a(p,f,b,x){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*b,p.scale.value=x*.5,f.map&&(p.map.value=f.map),f.alphaMap&&(p.alphaMap.value=f.alphaMap),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let g;f.map?g=f.map:f.alphaMap&&(g=f.alphaMap),g!==void 0&&(g.matrixAutoUpdate===!0&&g.updateMatrix(),p.uvTransform.value.copy(g.matrix))}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map),f.alphaMap&&(p.alphaMap.value=f.alphaMap),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let b;f.map?b=f.map:f.alphaMap&&(b=f.alphaMap),b!==void 0&&(b.matrixAutoUpdate===!0&&b.updateMatrix(),p.uvTransform.value.copy(b.matrix))}function c(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.roughness.value=f.roughness,p.metalness.value=f.metalness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap),f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap),e.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function h(p,f,b){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap)),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap),f.clearcoatNormalMap&&(p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),p.clearcoatNormalMap.value=f.clearcoatNormalMap,f.side===Gt&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap)),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap)}function m(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){p.referencePosition.value.copy(f.referencePosition),p.nearDistance.value=f.nearDistance,p.farDistance.value=f.farDistance}return{refreshFogUniforms:t,refreshMaterialUniforms:n}}function Bm(s,e,t,n){let i={},r={},o=[];const a=t.isWebGL2?s.getParameter(35375):0;function l(x,g){const _=g.program;n.uniformBlockBinding(x,_)}function c(x,g){let _=i[x.id];_===void 0&&(v(x),_=u(x),i[x.id]=_,x.addEventListener("dispose",f));const w=g.program;n.updateUBOMapping(x,w);const S=e.render.frame;r[x.id]!==S&&(h(x),r[x.id]=S)}function u(x){const g=d();x.__bindingPointIndex=g;const _=s.createBuffer(),w=x.__size,S=x.usage;return s.bindBuffer(35345,_),s.bufferData(35345,w,S),s.bindBuffer(35345,null),s.bindBufferBase(35345,g,_),_}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const g=i[x.id],_=x.uniforms,w=x.__cache;s.bindBuffer(35345,g);for(let S=0,L=_.length;S<L;S++){const y=_[S];if(m(y,S,w)===!0){const M=y.__offset,C=Array.isArray(y.value)?y.value:[y.value];let R=0;for(let F=0;F<C.length;F++){const D=C[F],I=p(D);typeof D=="number"?(y.__data[0]=D,s.bufferSubData(35345,M+R,y.__data)):D.isMatrix3?(y.__data[0]=D.elements[0],y.__data[1]=D.elements[1],y.__data[2]=D.elements[2],y.__data[3]=D.elements[0],y.__data[4]=D.elements[3],y.__data[5]=D.elements[4],y.__data[6]=D.elements[5],y.__data[7]=D.elements[0],y.__data[8]=D.elements[6],y.__data[9]=D.elements[7],y.__data[10]=D.elements[8],y.__data[11]=D.elements[0]):(D.toArray(y.__data,R),R+=I.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(35345,M,y.__data)}}s.bindBuffer(35345,null)}function m(x,g,_){const w=x.value;if(_[g]===void 0){if(typeof w=="number")_[g]=w;else{const S=Array.isArray(w)?w:[w],L=[];for(let y=0;y<S.length;y++)L.push(S[y].clone());_[g]=L}return!0}else if(typeof w=="number"){if(_[g]!==w)return _[g]=w,!0}else{const S=Array.isArray(_[g])?_[g]:[_[g]],L=Array.isArray(w)?w:[w];for(let y=0;y<S.length;y++){const M=S[y];if(M.equals(L[y])===!1)return M.copy(L[y]),!0}}return!1}function v(x){const g=x.uniforms;let _=0;const w=16;let S=0;for(let L=0,y=g.length;L<y;L++){const M=g[L],C={boundary:0,storage:0},R=Array.isArray(M.value)?M.value:[M.value];for(let F=0,D=R.length;F<D;F++){const I=R[F],O=p(I);C.boundary+=O.boundary,C.storage+=O.storage}if(M.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),M.__offset=_,L>0){S=_%w;const F=w-S;S!==0&&F-C.boundary<0&&(_+=w-S,M.__offset=_)}_+=C.storage}return S=_%w,S>0&&(_+=w-S),x.__size=_,x.__cache={},this}function p(x){const g={boundary:0,storage:0};return typeof x=="number"?(g.boundary=4,g.storage=4):x.isVector2?(g.boundary=8,g.storage=8):x.isVector3||x.isColor?(g.boundary=16,g.storage=12):x.isVector4?(g.boundary=16,g.storage=16):x.isMatrix3?(g.boundary=48,g.storage=48):x.isMatrix4?(g.boundary=64,g.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),g}function f(x){const g=x.target;g.removeEventListener("dispose",f);const _=o.indexOf(g.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[g.id]),delete i[g.id],delete r[g.id]}function b(){for(const x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:l,update:c,dispose:b}}function Gm(){const s=hr("canvas");return s.style.display="block",s}function yr(s={}){this.isWebGLRenderer=!0;const e=s.canvas!==void 0?s.canvas:Gm(),t=s.context!==void 0?s.context:null,n=s.depth!==void 0?s.depth:!0,i=s.stencil!==void 0?s.stencil:!0,r=s.antialias!==void 0?s.antialias:!1,o=s.premultipliedAlpha!==void 0?s.premultipliedAlpha:!0,a=s.preserveDrawingBuffer!==void 0?s.preserveDrawingBuffer:!1,l=s.powerPreference!==void 0?s.powerPreference:"default",c=s.failIfMajorPerformanceCaveat!==void 0?s.failIfMajorPerformanceCaveat:!1;let u;t!==null?u=t.getContextAttributes().alpha:u=s.alpha!==void 0?s.alpha:!1;let d=null,h=null;const m=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=ai,this.physicallyCorrectLights=!1,this.toneMapping=In,this.toneMappingExposure=1;const p=this;let f=!1,b=0,x=0,g=null,_=-1,w=null;const S=new pt,L=new pt;let y=null,M=e.width,C=e.height,R=1,F=null,D=null;const I=new pt(0,0,M,C),O=new pt(0,0,M,C);let q=!1;const j=new Ba;let W=!1,te=!1,se=null;const N=new wt,V=new Se,K=new z,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function he(){return g===null?R:1}let B=t;function ge(T,$){for(let Q=0;Q<T.length;Q++){const G=T[Q],Z=e.getContext(G,$);if(Z!==null)return Z}return null}try{const T={alpha:!0,depth:n,stencil:i,antialias:r,premultipliedAlpha:o,preserveDrawingBuffer:a,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${za}`),e.addEventListener("webglcontextlost",Ue,!1),e.addEventListener("webglcontextrestored",ze,!1),e.addEventListener("webglcontextcreationerror",$e,!1),B===null){const $=["webgl2","webgl","experimental-webgl"];if(p.isWebGL1Renderer===!0&&$.shift(),B=ge($,T),B===null)throw ge($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let fe,Me,de,Ve,ie,ne,ye,Oe,xe,Fe,Re,ke,ve,Ee,P,E,Y,ue,ce,pe,k,re,X,Le;function be(){fe=new Kf(B),Me=new $f(B,fe,s),fe.init(Me),re=new zm(B,fe,Me),de=new Dm(B,fe,Me),Ve=new tp,ie=new vm,ne=new Im(B,fe,de,ie,Me,re,Ve),ye=new Xf(p),Oe=new Jf(p),xe=new cd(B,Me),X=new Wf(B,fe,xe,Me),Fe=new Qf(B,xe,Ve,X),Re=new sp(B,Fe,xe,Ve),ce=new rp(B,Me,ne),E=new jf(ie),ke=new xm(p,ye,Oe,fe,Me,X,E),ve=new Um(p,ie),Ee=new _m,P=new Tm(fe,Me),ue=new Hf(p,ye,Oe,de,Re,u,o),Y=new Rm(p,Re,Me),Le=new Bm(B,Ve,Me,de),pe=new qf(B,fe,Ve,Me),k=new ep(B,fe,Ve,Me),Ve.programs=ke.programs,p.capabilities=Me,p.extensions=fe,p.properties=ie,p.renderLists=Ee,p.shadowMap=Y,p.state=de,p.info=Ve}be();const Te=new Nm(p,B);this.xr=Te,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const T=fe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=fe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(T){T!==void 0&&(R=T,this.setSize(M,C,!1))},this.getSize=function(T){return T.set(M,C)},this.setSize=function(T,$,Q){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}M=T,C=$,e.width=Math.floor(T*R),e.height=Math.floor($*R),Q!==!1&&(e.style.width=T+"px",e.style.height=$+"px"),this.setViewport(0,0,T,$)},this.getDrawingBufferSize=function(T){return T.set(M*R,C*R).floor()},this.setDrawingBufferSize=function(T,$,Q){M=T,C=$,R=Q,e.width=Math.floor(T*Q),e.height=Math.floor($*Q),this.setViewport(0,0,T,$)},this.getCurrentViewport=function(T){return T.copy(S)},this.getViewport=function(T){return T.copy(I)},this.setViewport=function(T,$,Q,G){T.isVector4?I.set(T.x,T.y,T.z,T.w):I.set(T,$,Q,G),de.viewport(S.copy(I).multiplyScalar(R).floor())},this.getScissor=function(T){return T.copy(O)},this.setScissor=function(T,$,Q,G){T.isVector4?O.set(T.x,T.y,T.z,T.w):O.set(T,$,Q,G),de.scissor(L.copy(O).multiplyScalar(R).floor())},this.getScissorTest=function(){return q},this.setScissorTest=function(T){de.setScissorTest(q=T)},this.setOpaqueSort=function(T){F=T},this.setTransparentSort=function(T){D=T},this.getClearColor=function(T){return T.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor.apply(ue,arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha.apply(ue,arguments)},this.clear=function(T=!0,$=!0,Q=!0){let G=0;T&&(G|=16384),$&&(G|=256),Q&&(G|=1024),B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ue,!1),e.removeEventListener("webglcontextrestored",ze,!1),e.removeEventListener("webglcontextcreationerror",$e,!1),Ee.dispose(),P.dispose(),ie.dispose(),ye.dispose(),Oe.dispose(),Re.dispose(),X.dispose(),Le.dispose(),ke.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Ce),Te.removeEventListener("sessionend",Be),se&&(se.dispose(),se=null),Je.stop()};function Ue(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),f=!0}function ze(){console.log("THREE.WebGLRenderer: Context Restored."),f=!1;const T=Ve.autoReset,$=Y.enabled,Q=Y.autoUpdate,G=Y.needsUpdate,Z=Y.type;be(),Ve.autoReset=T,Y.enabled=$,Y.autoUpdate=Q,Y.needsUpdate=G,Y.type=Z}function $e(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Qe(T){const $=T.target;$.removeEventListener("dispose",Qe),mt($)}function mt(T){U(T),ie.remove(T)}function U(T){const $=ie.get(T).programs;$!==void 0&&($.forEach(function(Q){ke.releaseProgram(Q)}),T.isShaderMaterial&&ke.releaseShaderCache(T))}this.renderBufferDirect=function(T,$,Q,G,Z,Pe){$===null&&($=le);const Ge=Z.isMesh&&Z.matrixWorld.determinant()<0,et=Mn(T,$,Q,G,Z);de.setMaterial(G,Ge);let Ne=Q.index,je=1;G.wireframe===!0&&(Ne=Fe.getWireframeAttribute(Q),je=2);const Xe=Q.drawRange,qe=Q.attributes.position;let it=Xe.start*je,dt=(Xe.start+Xe.count)*je;Pe!==null&&(it=Math.max(it,Pe.start*je),dt=Math.min(dt,(Pe.start+Pe.count)*je)),Ne!==null?(it=Math.max(it,0),dt=Math.min(dt,Ne.count)):qe!=null&&(it=Math.max(it,0),dt=Math.min(dt,qe.count));const ft=dt-it;if(ft<0||ft===1/0)return;X.setup(Z,G,et,Q,Ne);let gt,rt=pe;if(Ne!==null&&(gt=xe.get(Ne),rt=k,rt.setIndex(gt)),Z.isMesh)G.wireframe===!0?(de.setLineWidth(G.wireframeLinewidth*he()),rt.setMode(1)):rt.setMode(4);else if(Z.isLine){let Ye=G.linewidth;Ye===void 0&&(Ye=1),de.setLineWidth(Ye*he()),Z.isLineSegments?rt.setMode(1):Z.isLineLoop?rt.setMode(2):rt.setMode(3)}else Z.isPoints?rt.setMode(0):Z.isSprite&&rt.setMode(4);if(Z.isInstancedMesh)rt.renderInstances(it,ft,Z.count);else if(Q.isInstancedBufferGeometry){const Ye=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,oe=Math.min(Q.instanceCount,Ye);rt.renderInstances(it,ft,oe)}else rt.render(it,ft)},this.compile=function(T,$){function Q(G,Z,Pe){G.transparent===!0&&G.side===br?(G.side=Gt,G.needsUpdate=!0,Ct(G,Z,Pe),G.side=ri,G.needsUpdate=!0,Ct(G,Z,Pe),G.side=br):Ct(G,Z,Pe)}h=P.get(T),h.init(),v.push(h),T.traverseVisible(function(G){G.isLight&&G.layers.test($.layers)&&(h.pushLight(G),G.castShadow&&h.pushShadow(G))}),h.setupLights(p.physicallyCorrectLights),T.traverse(function(G){const Z=G.material;if(Z)if(Array.isArray(Z))for(let Pe=0;Pe<Z.length;Pe++){const Ge=Z[Pe];Q(Ge,T,G)}else Q(Z,T,G)}),v.pop(),h=null};let ee=null;function me(T){ee&&ee(T)}function Ce(){Je.stop()}function Be(){Je.start()}const Je=new hc;Je.setAnimationLoop(me),typeof self<"u"&&Je.setContext(self),this.setAnimationLoop=function(T){ee=T,Te.setAnimationLoop(T),T===null?Je.stop():Je.start()},Te.addEventListener("sessionstart",Ce),Te.addEventListener("sessionend",Be),this.render=function(T,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(f===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera($),$=Te.getCamera()),T.isScene===!0&&T.onBeforeRender(p,T,$,g),h=P.get(T,v.length),h.init(),v.push(h),N.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),j.setFromProjectionMatrix(N),te=this.localClippingEnabled,W=E.init(this.clippingPlanes,te,$),d=Ee.get(T,m.length),d.init(),m.push(d),ut(T,$,0,p.sortObjects),d.finish(),p.sortObjects===!0&&d.sort(F,D),W===!0&&E.beginShadows();const Q=h.state.shadowsArray;if(Y.render(Q,T,$),W===!0&&E.endShadows(),this.info.autoReset===!0&&this.info.reset(),ue.render(d,T),h.setupLights(p.physicallyCorrectLights),$.isArrayCamera){const G=$.cameras;for(let Z=0,Pe=G.length;Z<Pe;Z++){const Ge=G[Z];vt(d,T,Ge,Ge.viewport)}}else vt(d,T,$);g!==null&&(ne.updateMultisampleRenderTarget(g),ne.updateRenderTargetMipmap(g)),T.isScene===!0&&T.onAfterRender(p,T,$),X.resetDefaultState(),_=-1,w=null,v.pop(),v.length>0?h=v[v.length-1]:h=null,m.pop(),m.length>0?d=m[m.length-1]:d=null};function ut(T,$,Q,G){if(T.visible===!1)return;if(T.layers.test($.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update($);else if(T.isLight)h.pushLight(T),T.castShadow&&h.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||j.intersectsSprite(T)){G&&K.setFromMatrixPosition(T.matrixWorld).applyMatrix4(N);const Ge=Re.update(T),et=T.material;et.visible&&d.push(T,Ge,et,Q,K.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(T.isSkinnedMesh&&T.skeleton.frame!==Ve.render.frame&&(T.skeleton.update(),T.skeleton.frame=Ve.render.frame),!T.frustumCulled||j.intersectsObject(T))){G&&K.setFromMatrixPosition(T.matrixWorld).applyMatrix4(N);const Ge=Re.update(T),et=T.material;if(Array.isArray(et)){const Ne=Ge.groups;for(let je=0,Xe=Ne.length;je<Xe;je++){const qe=Ne[je],it=et[qe.materialIndex];it&&it.visible&&d.push(T,Ge,it,Q,K.z,qe)}}else et.visible&&d.push(T,Ge,et,Q,K.z,null)}}const Pe=T.children;for(let Ge=0,et=Pe.length;Ge<et;Ge++)ut(Pe[Ge],$,Q,G)}function vt(T,$,Q,G){const Z=T.opaque,Pe=T.transmissive,Ge=T.transparent;h.setupLightsView(Q),Pe.length>0&&Mt(Z,$,Q),G&&de.viewport(S.copy(G)),Z.length>0&&ot(Z,$,Q),Pe.length>0&&ot(Pe,$,Q),Ge.length>0&&ot(Ge,$,Q),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Mt(T,$,Q){const G=Me.isWebGL2;se===null&&(se=new oi(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")?ur:si,minFilter:cr,samples:G&&r===!0?4:0})),p.getDrawingBufferSize(V),G?se.setSize(V.x,V.y):se.setSize(ds(V.x),ds(V.y));const Z=p.getRenderTarget();p.setRenderTarget(se),p.clear();const Pe=p.toneMapping;p.toneMapping=In,ot(T,$,Q),p.toneMapping=Pe,ne.updateMultisampleRenderTarget(se),ne.updateRenderTargetMipmap(se),p.setRenderTarget(Z)}function ot(T,$,Q){const G=$.isScene===!0?$.overrideMaterial:null;for(let Z=0,Pe=T.length;Z<Pe;Z++){const Ge=T[Z],et=Ge.object,Ne=Ge.geometry,je=G===null?Ge.material:G,Xe=Ge.group;et.layers.test(Q.layers)&&Pt(et,$,Q,Ne,je,Xe)}}function Pt(T,$,Q,G,Z,Pe){T.onBeforeRender(p,$,Q,G,Z,Pe),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(p,$,Q,G,T,Pe),Z.transparent===!0&&Z.side===br?(Z.side=Gt,Z.needsUpdate=!0,p.renderBufferDirect(Q,$,G,Z,T,Pe),Z.side=ri,Z.needsUpdate=!0,p.renderBufferDirect(Q,$,G,Z,T,Pe),Z.side=br):p.renderBufferDirect(Q,$,G,Z,T,Pe),T.onAfterRender(p,$,Q,G,Z,Pe)}function Ct(T,$,Q){$.isScene!==!0&&($=le);const G=ie.get(T),Z=h.state.lights,Pe=h.state.shadowsArray,Ge=Z.state.version,et=ke.getParameters(T,Z.state,Pe,$,Q),Ne=ke.getProgramCacheKey(et);let je=G.programs;G.environment=T.isMeshStandardMaterial?$.environment:null,G.fog=$.fog,G.envMap=(T.isMeshStandardMaterial?Oe:ye).get(T.envMap||G.environment),je===void 0&&(T.addEventListener("dispose",Qe),je=new Map,G.programs=je);let Xe=je.get(Ne);if(Xe!==void 0){if(G.currentProgram===Xe&&G.lightsStateVersion===Ge)return en(T,et),Xe}else et.uniforms=ke.getUniforms(T),T.onBuild(Q,et,p),T.onBeforeCompile(et,p),Xe=ke.acquireProgram(et,Ne),je.set(Ne,Xe),G.uniforms=et.uniforms;const qe=G.uniforms;(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qe.clippingPlanes=E.uniform),en(T,et),G.needsLights=at(T),G.lightsStateVersion=Ge,G.needsLights&&(qe.ambientLightColor.value=Z.state.ambient,qe.lightProbe.value=Z.state.probe,qe.directionalLights.value=Z.state.directional,qe.directionalLightShadows.value=Z.state.directionalShadow,qe.spotLights.value=Z.state.spot,qe.spotLightShadows.value=Z.state.spotShadow,qe.rectAreaLights.value=Z.state.rectArea,qe.ltc_1.value=Z.state.rectAreaLTC1,qe.ltc_2.value=Z.state.rectAreaLTC2,qe.pointLights.value=Z.state.point,qe.pointLightShadows.value=Z.state.pointShadow,qe.hemisphereLights.value=Z.state.hemi,qe.directionalShadowMap.value=Z.state.directionalShadowMap,qe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,qe.spotShadowMap.value=Z.state.spotShadowMap,qe.spotLightMatrix.value=Z.state.spotLightMatrix,qe.spotLightMap.value=Z.state.spotLightMap,qe.pointShadowMap.value=Z.state.pointShadowMap,qe.pointShadowMatrix.value=Z.state.pointShadowMatrix);const it=Xe.getUniforms(),dt=rs.seqWithValue(it.seq,qe);return G.currentProgram=Xe,G.uniformsList=dt,Xe}function en(T,$){const Q=ie.get(T);Q.outputEncoding=$.outputEncoding,Q.instancing=$.instancing,Q.skinning=$.skinning,Q.morphTargets=$.morphTargets,Q.morphNormals=$.morphNormals,Q.morphColors=$.morphColors,Q.morphTargetsCount=$.morphTargetsCount,Q.numClippingPlanes=$.numClippingPlanes,Q.numIntersection=$.numClipIntersection,Q.vertexAlphas=$.vertexAlphas,Q.vertexTangents=$.vertexTangents,Q.toneMapping=$.toneMapping}function Mn(T,$,Q,G,Z){$.isScene!==!0&&($=le),ne.resetTextureUnits();const Pe=$.fog,Ge=G.isMeshStandardMaterial?$.environment:null,et=g===null?p.outputEncoding:g.isXRRenderTarget===!0?g.texture.encoding:ai,Ne=(G.isMeshStandardMaterial?Oe:ye).get(G.envMap||Ge),je=G.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Xe=!!G.normalMap&&!!Q.attributes.tangent,qe=!!Q.morphAttributes.position,it=!!Q.morphAttributes.normal,dt=!!Q.morphAttributes.color,ft=G.toneMapped?p.toneMapping:In,gt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,rt=gt!==void 0?gt.length:0,Ye=ie.get(G),oe=h.state.lights;if(W===!0&&(te===!0||T!==w)){const J=T===w&&G.id===_;E.setState(G,T,J)}let _e=!1;G.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==oe.state.version||Ye.outputEncoding!==et||Z.isInstancedMesh&&Ye.instancing===!1||!Z.isInstancedMesh&&Ye.instancing===!0||Z.isSkinnedMesh&&Ye.skinning===!1||!Z.isSkinnedMesh&&Ye.skinning===!0||Ye.envMap!==Ne||G.fog===!0&&Ye.fog!==Pe||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==E.numPlanes||Ye.numIntersection!==E.numIntersection)||Ye.vertexAlphas!==je||Ye.vertexTangents!==Xe||Ye.morphTargets!==qe||Ye.morphNormals!==it||Ye.morphColors!==dt||Ye.toneMapping!==ft||Me.isWebGL2===!0&&Ye.morphTargetsCount!==rt)&&(_e=!0):(_e=!0,Ye.__version=G.version);let We=Ye.currentProgram;_e===!0&&(We=Ct(G,$,Z));let Ze=!1,tt=!1,Ie=!1;const A=We.getUniforms(),H=Ye.uniforms;if(de.useProgram(We.program)&&(Ze=!0,tt=!0,Ie=!0),G.id!==_&&(_=G.id,tt=!0),Ze||w!==T){if(A.setValue(B,"projectionMatrix",T.projectionMatrix),Me.logarithmicDepthBuffer&&A.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),w!==T&&(w=T,tt=!0,Ie=!0),G.isShaderMaterial||G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshStandardMaterial||G.envMap){const J=A.map.cameraPosition;J!==void 0&&J.setValue(B,K.setFromMatrixPosition(T.matrixWorld))}(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&A.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial||G.isShadowMaterial||Z.isSkinnedMesh)&&A.setValue(B,"viewMatrix",T.matrixWorldInverse)}if(Z.isSkinnedMesh){A.setOptional(B,Z,"bindMatrix"),A.setOptional(B,Z,"bindMatrixInverse");const J=Z.skeleton;J&&(Me.floatVertexTextures?(J.boneTexture===null&&J.computeBoneTexture(),A.setValue(B,"boneTexture",J.boneTexture,ne),A.setValue(B,"boneTextureSize",J.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const ae=Q.morphAttributes;if((ae.position!==void 0||ae.normal!==void 0||ae.color!==void 0&&Me.isWebGL2===!0)&&ce.update(Z,Q,G,We),(tt||Ye.receiveShadow!==Z.receiveShadow)&&(Ye.receiveShadow=Z.receiveShadow,A.setValue(B,"receiveShadow",Z.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(H.envMap.value=Ne,H.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),tt&&(A.setValue(B,"toneMappingExposure",p.toneMappingExposure),Ye.needsLights&&Ke(H,Ie),Pe&&G.fog===!0&&ve.refreshFogUniforms(H,Pe),ve.refreshMaterialUniforms(H,G,R,C,se),rs.upload(B,Ye.uniformsList,H,ne)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(rs.upload(B,Ye.uniformsList,H,ne),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&A.setValue(B,"center",Z.center),A.setValue(B,"modelViewMatrix",Z.modelViewMatrix),A.setValue(B,"normalMatrix",Z.normalMatrix),A.setValue(B,"modelMatrix",Z.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const J=G.uniformsGroups;for(let we=0,Ae=J.length;we<Ae;we++)if(Me.isWebGL2){const He=J[we];Le.update(He,We),Le.bind(He,We)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return We}function Ke(T,$){T.ambientLightColor.needsUpdate=$,T.lightProbe.needsUpdate=$,T.directionalLights.needsUpdate=$,T.directionalLightShadows.needsUpdate=$,T.pointLights.needsUpdate=$,T.pointLightShadows.needsUpdate=$,T.spotLights.needsUpdate=$,T.spotLightShadows.needsUpdate=$,T.rectAreaLights.needsUpdate=$,T.hemisphereLights.needsUpdate=$}function at(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return g},this.setRenderTargetTextures=function(T,$,Q){ie.get(T.texture).__webglTexture=$,ie.get(T.depthTexture).__webglTexture=Q;const G=ie.get(T);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=Q===void 0,G.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,$){const Q=ie.get(T);Q.__webglFramebuffer=$,Q.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(T,$=0,Q=0){g=T,b=$,x=Q;let G=!0,Z=null,Pe=!1,Ge=!1;if(T){const Ne=ie.get(T);Ne.__useDefaultFramebuffer!==void 0?(de.bindFramebuffer(36160,null),G=!1):Ne.__webglFramebuffer===void 0?ne.setupRenderTarget(T):Ne.__hasExternalTextures&&ne.rebindTextures(T,ie.get(T.texture).__webglTexture,ie.get(T.depthTexture).__webglTexture);const je=T.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Ge=!0);const Xe=ie.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Z=Xe[$],Pe=!0):Me.isWebGL2&&T.samples>0&&ne.useMultisampledRTT(T)===!1?Z=ie.get(T).__webglMultisampledFramebuffer:Z=Xe,S.copy(T.viewport),L.copy(T.scissor),y=T.scissorTest}else S.copy(I).multiplyScalar(R).floor(),L.copy(O).multiplyScalar(R).floor(),y=q;if(de.bindFramebuffer(36160,Z)&&Me.drawBuffers&&G&&de.drawBuffers(T,Z),de.viewport(S),de.scissor(L),de.setScissorTest(y),Pe){const Ne=ie.get(T.texture);B.framebufferTexture2D(36160,36064,34069+$,Ne.__webglTexture,Q)}else if(Ge){const Ne=ie.get(T.texture),je=$||0;B.framebufferTextureLayer(36160,36064,Ne.__webglTexture,Q||0,je)}_=-1},this.readRenderTargetPixels=function(T,$,Q,G,Z,Pe,Ge){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ge!==void 0&&(et=et[Ge]),et){de.bindFramebuffer(36160,et);try{const Ne=T.texture,je=Ne.format,Xe=Ne.type;if(je!==xn&&re.convert(je)!==B.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const qe=Xe===ur&&(fe.has("EXT_color_buffer_half_float")||Me.isWebGL2&&fe.has("EXT_color_buffer_float"));if(Xe!==si&&re.convert(Xe)!==B.getParameter(35738)&&!(Xe===ei&&(Me.isWebGL2||fe.has("OES_texture_float")||fe.has("WEBGL_color_buffer_float")))&&!qe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=T.width-G&&Q>=0&&Q<=T.height-Z&&B.readPixels($,Q,G,Z,re.convert(je),re.convert(Xe),Pe)}finally{const Ne=g!==null?ie.get(g).__webglFramebuffer:null;de.bindFramebuffer(36160,Ne)}}},this.copyFramebufferToTexture=function(T,$,Q=0){const G=Math.pow(2,-Q),Z=Math.floor($.image.width*G),Pe=Math.floor($.image.height*G);ne.setTexture2D($,0),B.copyTexSubImage2D(3553,Q,0,0,T.x,T.y,Z,Pe),de.unbindTexture()},this.copyTextureToTexture=function(T,$,Q,G=0){const Z=$.image.width,Pe=$.image.height,Ge=re.convert(Q.format),et=re.convert(Q.type);ne.setTexture2D(Q,0),B.pixelStorei(37440,Q.flipY),B.pixelStorei(37441,Q.premultiplyAlpha),B.pixelStorei(3317,Q.unpackAlignment),$.isDataTexture?B.texSubImage2D(3553,G,T.x,T.y,Z,Pe,Ge,et,$.image.data):$.isCompressedTexture?B.compressedTexSubImage2D(3553,G,T.x,T.y,$.mipmaps[0].width,$.mipmaps[0].height,Ge,$.mipmaps[0].data):B.texSubImage2D(3553,G,T.x,T.y,Ge,et,$.image),G===0&&Q.generateMipmaps&&B.generateMipmap(3553),de.unbindTexture()},this.copyTextureToTexture3D=function(T,$,Q,G,Z=0){if(p.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Pe=T.max.x-T.min.x+1,Ge=T.max.y-T.min.y+1,et=T.max.z-T.min.z+1,Ne=re.convert(G.format),je=re.convert(G.type);let Xe;if(G.isData3DTexture)ne.setTexture3D(G,0),Xe=32879;else if(G.isDataArrayTexture)ne.setTexture2DArray(G,0),Xe=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}B.pixelStorei(37440,G.flipY),B.pixelStorei(37441,G.premultiplyAlpha),B.pixelStorei(3317,G.unpackAlignment);const qe=B.getParameter(3314),it=B.getParameter(32878),dt=B.getParameter(3316),ft=B.getParameter(3315),gt=B.getParameter(32877),rt=Q.isCompressedTexture?Q.mipmaps[0]:Q.image;B.pixelStorei(3314,rt.width),B.pixelStorei(32878,rt.height),B.pixelStorei(3316,T.min.x),B.pixelStorei(3315,T.min.y),B.pixelStorei(32877,T.min.z),Q.isDataTexture||Q.isData3DTexture?B.texSubImage3D(Xe,Z,$.x,$.y,$.z,Pe,Ge,et,Ne,je,rt.data):Q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),B.compressedTexSubImage3D(Xe,Z,$.x,$.y,$.z,Pe,Ge,et,Ne,rt.data)):B.texSubImage3D(Xe,Z,$.x,$.y,$.z,Pe,Ge,et,Ne,je,rt),B.pixelStorei(3314,qe),B.pixelStorei(32878,it),B.pixelStorei(3316,dt),B.pixelStorei(3315,ft),B.pixelStorei(32877,gt),Z===0&&G.generateMipmaps&&B.generateMipmap(Xe),de.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?ne.setTextureCube(T,0):T.isData3DTexture?ne.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ne.setTexture2DArray(T,0):ne.setTexture2D(T,0),de.unbindTexture()},this.resetState=function(){b=0,x=0,g=null,de.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}class Vm extends yr{}Vm.prototype.isWebGL1Renderer=!0;class vs extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.backgroundIntensity=this.backgroundIntensity),t}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(e){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=e}}class Hm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wa,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xt=new z;class on{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new on(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Fi extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ul=new z,dl=new z,hl=new wt,sa=new ms,Br=new di;class Va extends kt{constructor(e=new _t,t=new Fi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ul.fromBufferAttribute(t,i-1),dl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ul.distanceTo(dl);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(i),Br.radius+=r,e.ray.intersectsSphere(Br)===!1)return;hl.copy(i).invert(),sa.copy(e.ray).applyMatrix4(hl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new z,u=new z,d=new z,h=new z,m=this.isLineSegments?2:1,v=n.index,f=n.attributes.position;if(v!==null){const b=Math.max(0,o.start),x=Math.min(v.count,o.start+o.count);for(let g=b,_=x-1;g<_;g+=m){const w=v.getX(g),S=v.getX(g+1);if(c.fromBufferAttribute(f,w),u.fromBufferAttribute(f,S),sa.distanceSqToSegment(c,u,h,d)>l)continue;h.applyMatrix4(this.matrixWorld);const y=e.ray.origin.distanceTo(h);y<e.near||y>e.far||t.push({distance:y,point:d.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}else{const b=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let g=b,_=x-1;g<_;g+=m){if(c.fromBufferAttribute(f,g),u.fromBufferAttribute(f,g+1),sa.distanceSqToSegment(c,u,h,d)>l)continue;h.applyMatrix4(this.matrixWorld);const S=e.ray.origin.distanceTo(h);S<e.near||S>e.far||t.push({distance:S,point:d.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}class aa extends Va{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ss extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const fl=new wt,Ta=new ms,Gr=new di,Vr=new z;class oa extends kt{constructor(e=new _t,t=new ss){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(i),Gr.radius+=r,e.ray.intersectsSphere(Gr)===!1)return;fl.copy(i).invert(),Ta.copy(e.ray).applyMatrix4(fl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let v=h,p=m;v<p;v++){const f=c.getX(v);Vr.fromBufferAttribute(d,f),pl(Vr,f,l,i,e,t,this)}}else{const h=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=h,p=m;v<p;v++)Vr.fromBufferAttribute(d,v),pl(Vr,v,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function pl(s,e,t,n,i,r,o){const a=Ta.distanceSqToPoint(s);if(a<t){const l=new z;Ta.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}class ys extends Kt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const u=n[i],h=n[i+1]-u,m=(o-u)/h;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Se:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new z,i=[],r=[],o=[],a=new z,l=new wt;for(let m=0;m<=e;m++){const v=m/e;i[m]=this.getTangentAt(v,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Ot(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,v))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(Ot(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(i[v],m*v)),o[v].crossVectors(i[v],r[v])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ha extends Sn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){const n=t||new Se,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,m=c-this.aY;l=h*u-m*d+this.aX,c=h*d+m*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Wm extends Ha{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Wa(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,m*=u,i(o,a,h,m)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Hr=new z,la=new Wa,ca=new Wa,ua=new Wa;class qm extends Sn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Hr.subVectors(i[0],i[1]).add(i[0]),c=Hr);const d=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Hr.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Hr),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m),f=Math.pow(h.distanceToSquared(u),m);p<1e-4&&(p=1),v<1e-4&&(v=p),f<1e-4&&(f=p),la.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,v,p,f),ca.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,v,p,f),ua.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,v,p,f)}else this.curveType==="catmullrom"&&(la.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),ca.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),ua.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(la.calc(l),ca.calc(l),ua.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ml(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function $m(s,e){const t=1-s;return t*t*e}function jm(s,e){return 2*(1-s)*s*e}function Xm(s,e){return s*s*e}function ar(s,e,t,n){return $m(s,e)+jm(s,t)+Xm(s,n)}function Ym(s,e){const t=1-s;return t*t*t*e}function Zm(s,e){const t=1-s;return 3*t*t*s*e}function Jm(s,e){return 3*(1-s)*s*s*e}function Km(s,e){return s*s*s*e}function or(s,e,t,n,i){return Ym(s,e)+Zm(s,t)+Jm(s,n)+Km(s,i)}class vc extends Sn{constructor(e=new Se,t=new Se,n=new Se,i=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Se){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(e,i.x,r.x,o.x,a.x),or(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qm extends Sn{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(e,i.x,r.x,o.x,a.x),or(e,i.y,r.y,o.y,a.y),or(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class qa extends Sn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t){const n=t||new Se;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eg extends Sn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yc extends Sn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ar(e,i.x,r.x,o.x),ar(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tg extends Sn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ar(e,i.x,r.x,o.x),ar(e,i.y,r.y,o.y),ar(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _c extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(ml(a,l.x,c.x,u.x,d.x),ml(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Se().fromArray(i))}return this}}var bc=Object.freeze({__proto__:null,ArcCurve:Wm,CatmullRomCurve3:qm,CubicBezierCurve:vc,CubicBezierCurve3:Qm,EllipseCurve:Ha,LineCurve:qa,LineCurve3:eg,QuadraticBezierCurve:yc,QuadraticBezierCurve3:tg,SplineCurve:_c});class ng extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);e.equals(t)||this.curves.push(new qa(t,e))}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new bc[i.type]().fromJSON(i))}return this}}class Aa extends ng{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new qa(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new yc(this.currentPoint.clone(),new Se(e,t),new Se(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new vc(this.currentPoint.clone(),new Se(e,t),new Se(n,i),new Se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new _c(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new Ha(e,t,n,i,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class $a extends _t{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ot(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/t,d=new z,h=new Se,m=new z,v=new z,p=new z;let f=0,b=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:f=e[x+1].x-e[x].x,b=e[x+1].y-e[x].y,m.x=b*1,m.y=-f,m.z=b*0,p.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(p.x,p.y,p.z);break;default:f=e[x+1].x-e[x].x,b=e[x+1].y-e[x].y,m.x=b*1,m.y=-f,m.z=b*0,v.copy(m),m.x+=p.x,m.y+=p.y,m.z+=p.z,m.normalize(),l.push(m.x,m.y,m.z),p.copy(v)}for(let x=0;x<=t;x++){const g=n+x*u*i,_=Math.sin(g),w=Math.cos(g);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*_,d.y=e[S].y,d.z=e[S].x*w,o.push(d.x,d.y,d.z),h.x=x/t,h.y=S/(e.length-1),a.push(h.x,h.y);const L=l[3*S+0]*_,y=l[3*S+1],M=l[3*S+0]*w;c.push(L,y,M)}}for(let x=0;x<t;x++)for(let g=0;g<e.length-1;g++){const _=g+x*e.length,w=_,S=_+e.length,L=_+e.length+1,y=_+1;r.push(w,S,y),r.push(L,y,S)}this.setIndex(r),this.setAttribute("position",new At(o,3)),this.setAttribute("uv",new At(a,2)),this.setAttribute("normal",new At(c,3))}static fromJSON(e){return new $a(e.points,e.segments,e.phiStart,e.phiLength)}}class as extends Aa{constructor(e){super(e),this.uuid=wn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Aa().fromJSON(i))}return this}}const ig={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=wc(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,d,h,m;if(n&&(r=lg(s,e,r,t)),s.length>80*t){a=c=s[0],l=u=s[1];for(let v=t;v<i;v+=t)d=s[v],h=s[v+1],d<a&&(a=d),h<l&&(l=h),d>c&&(c=d),h>u&&(u=h);m=Math.max(c-a,u-l),m=m!==0?32767/m:0}return fr(r,o,t,a,l,m,0),o}};function wc(s,e,t,n,i){let r,o;if(i===yg(s,e,t,n)>0)for(r=e;r<t;r+=n)o=gl(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=gl(r,s[r],s[r+1],o);return o&&_s(o,o.next)&&(mr(o),o=o.next),o}function ci(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(_s(t,t.next)||St(t.prev,t,t.next)===0)){if(mr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function fr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&fg(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?sg(s,n,i,r):rg(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),mr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=ag(ci(s),e,t),fr(s,e,t,n,i,r,2)):o===2&&og(s,e,t,n,i,r):fr(ci(s),e,t,n,i,r,1);break}}}function rg(s){const e=s.prev,t=s,n=s.next;if(St(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=i<r?i<o?i:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,h=i>r?i>o?i:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c;let v=n.next;for(;v!==e;){if(v.x>=u&&v.x<=h&&v.y>=d&&v.y<=m&&Oi(i,a,r,l,o,c,v.x,v.y)&&St(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function sg(s,e,t,n){const i=s.prev,r=s,o=s.next;if(St(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,u=i.y,d=r.y,h=o.y,m=a<l?a<c?a:c:l<c?l:c,v=u<d?u<h?u:h:d<h?d:h,p=a>l?a>c?a:c:l>c?l:c,f=u>d?u>h?u:h:d>h?d:h,b=Ca(m,v,e,t,n),x=Ca(p,f,e,t,n);let g=s.prevZ,_=s.nextZ;for(;g&&g.z>=b&&_&&_.z<=x;){if(g.x>=m&&g.x<=p&&g.y>=v&&g.y<=f&&g!==i&&g!==o&&Oi(a,u,l,d,c,h,g.x,g.y)&&St(g.prev,g,g.next)>=0||(g=g.prevZ,_.x>=m&&_.x<=p&&_.y>=v&&_.y<=f&&_!==i&&_!==o&&Oi(a,u,l,d,c,h,_.x,_.y)&&St(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;g&&g.z>=b;){if(g.x>=m&&g.x<=p&&g.y>=v&&g.y<=f&&g!==i&&g!==o&&Oi(a,u,l,d,c,h,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;_&&_.z<=x;){if(_.x>=m&&_.x<=p&&_.y>=v&&_.y<=f&&_!==i&&_!==o&&Oi(a,u,l,d,c,h,_.x,_.y)&&St(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ag(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!_s(i,r)&&Sc(i,n,n.next,r)&&pr(i,r)&&pr(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),mr(n),mr(n.next),n=s=r),n=n.next}while(n!==s);return ci(n)}function og(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gg(o,a)){let l=Mc(o,a);o=ci(o,o.next),l=ci(l,l.next),fr(o,e,t,n,i,r,0),fr(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function lg(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=wc(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(mg(c));for(i.sort(cg),r=0;r<i.length;r++)t=ug(i[r],t);return t}function cg(s,e){return s.x-e.x}function ug(s,e){const t=dg(s,e);if(!t)return e;const n=Mc(t,s);return ci(n,n.next),ci(t,t.next)}function dg(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const h=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,i=t.x<t.next.x?t:t.next,h===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let u=1/0,d;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&Oi(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),pr(t,s)&&(d<u||d===u&&(t.x>i.x||t.x===i.x&&hg(i,t)))&&(i=t,u=d)),t=t.next;while(t!==a);return i}function hg(s,e){return St(s.prev,s,e.prev)<0&&St(e.next,s,s.next)<0}function fg(s,e,t,n){let i=s;do i.z===0&&(i.z=Ca(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,pg(i)}function pg(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function Ca(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function mg(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Oi(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function gg(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!xg(s,e)&&(pr(s,e)&&pr(e,s)&&vg(s,e)&&(St(s.prev,s,e.prev)||St(s,e.prev,e))||_s(s,e)&&St(s.prev,s,s.next)>0&&St(e.prev,e,e.next)>0)}function St(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function _s(s,e){return s.x===e.x&&s.y===e.y}function Sc(s,e,t,n){const i=qr(St(s,e,t)),r=qr(St(s,e,n)),o=qr(St(t,n,s)),a=qr(St(t,n,e));return!!(i!==r&&o!==a||i===0&&Wr(s,t,e)||r===0&&Wr(s,n,e)||o===0&&Wr(t,s,n)||a===0&&Wr(t,e,n))}function Wr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function qr(s){return s>0?1:s<0?-1:0}function xg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Sc(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function pr(s,e){return St(s.prev,s,s.next)<0?St(s,e,s.next)>=0&&St(s,s.prev,e)>=0:St(s,e,s.prev)<0||St(s,s.next,e)<0}function vg(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Mc(s,e){const t=new La(s.i,s.x,s.y),n=new La(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function gl(s,e,t,n){const i=new La(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function mr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function La(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function yg(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Ui{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Ui.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];xl(e),vl(n,e);let o=e.length;t.forEach(xl);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,vl(n,t[l]);const a=ig.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function xl(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function vl(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class ja extends _t{constructor(e=new as([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new At(i,3)),this.setAttribute("uv",new At(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:m-.1,p=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3;const b=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:_g;let g,_=!1,w,S,L,y;b&&(g=b.getSpacedPoints(u),_=!0,h=!1,w=b.computeFrenetFrames(u,!1),S=new z,L=new z,y=new z),h||(f=0,m=0,v=0,p=0);const M=a.extractPoints(c);let C=M.shape;const R=M.holes;if(!Ui.isClockWise(C)){C=C.reverse();for(let ie=0,ne=R.length;ie<ne;ie++){const ye=R[ie];Ui.isClockWise(ye)&&(R[ie]=ye.reverse())}}const D=Ui.triangulateShape(C,R),I=C;for(let ie=0,ne=R.length;ie<ne;ie++){const ye=R[ie];C=C.concat(ye)}function O(ie,ne,ye){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().multiplyScalar(ye).add(ie)}const q=C.length,j=D.length;function W(ie,ne,ye){let Oe,xe,Fe;const Re=ie.x-ne.x,ke=ie.y-ne.y,ve=ye.x-ie.x,Ee=ye.y-ie.y,P=Re*Re+ke*ke,E=Re*Ee-ke*ve;if(Math.abs(E)>Number.EPSILON){const Y=Math.sqrt(P),ue=Math.sqrt(ve*ve+Ee*Ee),ce=ne.x-ke/Y,pe=ne.y+Re/Y,k=ye.x-Ee/ue,re=ye.y+ve/ue,X=((k-ce)*Ee-(re-pe)*ve)/(Re*Ee-ke*ve);Oe=ce+Re*X-ie.x,xe=pe+ke*X-ie.y;const Le=Oe*Oe+xe*xe;if(Le<=2)return new Se(Oe,xe);Fe=Math.sqrt(Le/2)}else{let Y=!1;Re>Number.EPSILON?ve>Number.EPSILON&&(Y=!0):Re<-Number.EPSILON?ve<-Number.EPSILON&&(Y=!0):Math.sign(ke)===Math.sign(Ee)&&(Y=!0),Y?(Oe=-ke,xe=Re,Fe=Math.sqrt(P)):(Oe=Re,xe=ke,Fe=Math.sqrt(P/2))}return new Se(Oe/Fe,xe/Fe)}const te=[];for(let ie=0,ne=I.length,ye=ne-1,Oe=ie+1;ie<ne;ie++,ye++,Oe++)ye===ne&&(ye=0),Oe===ne&&(Oe=0),te[ie]=W(I[ie],I[ye],I[Oe]);const se=[];let N,V=te.concat();for(let ie=0,ne=R.length;ie<ne;ie++){const ye=R[ie];N=[];for(let Oe=0,xe=ye.length,Fe=xe-1,Re=Oe+1;Oe<xe;Oe++,Fe++,Re++)Fe===xe&&(Fe=0),Re===xe&&(Re=0),N[Oe]=W(ye[Oe],ye[Fe],ye[Re]);se.push(N),V=V.concat(N)}for(let ie=0;ie<f;ie++){const ne=ie/f,ye=m*Math.cos(ne*Math.PI/2),Oe=v*Math.sin(ne*Math.PI/2)+p;for(let xe=0,Fe=I.length;xe<Fe;xe++){const Re=O(I[xe],te[xe],Oe);ge(Re.x,Re.y,-ye)}for(let xe=0,Fe=R.length;xe<Fe;xe++){const Re=R[xe];N=se[xe];for(let ke=0,ve=Re.length;ke<ve;ke++){const Ee=O(Re[ke],N[ke],Oe);ge(Ee.x,Ee.y,-ye)}}}const K=v+p;for(let ie=0;ie<q;ie++){const ne=h?O(C[ie],V[ie],K):C[ie];_?(L.copy(w.normals[0]).multiplyScalar(ne.x),S.copy(w.binormals[0]).multiplyScalar(ne.y),y.copy(g[0]).add(L).add(S),ge(y.x,y.y,y.z)):ge(ne.x,ne.y,0)}for(let ie=1;ie<=u;ie++)for(let ne=0;ne<q;ne++){const ye=h?O(C[ne],V[ne],K):C[ne];_?(L.copy(w.normals[ie]).multiplyScalar(ye.x),S.copy(w.binormals[ie]).multiplyScalar(ye.y),y.copy(g[ie]).add(L).add(S),ge(y.x,y.y,y.z)):ge(ye.x,ye.y,d/u*ie)}for(let ie=f-1;ie>=0;ie--){const ne=ie/f,ye=m*Math.cos(ne*Math.PI/2),Oe=v*Math.sin(ne*Math.PI/2)+p;for(let xe=0,Fe=I.length;xe<Fe;xe++){const Re=O(I[xe],te[xe],Oe);ge(Re.x,Re.y,d+ye)}for(let xe=0,Fe=R.length;xe<Fe;xe++){const Re=R[xe];N=se[xe];for(let ke=0,ve=Re.length;ke<ve;ke++){const Ee=O(Re[ke],N[ke],Oe);_?ge(Ee.x,Ee.y+g[u-1].y,g[u-1].x+ye):ge(Ee.x,Ee.y,d+ye)}}}le(),he();function le(){const ie=i.length/3;if(h){let ne=0,ye=q*ne;for(let Oe=0;Oe<j;Oe++){const xe=D[Oe];fe(xe[2]+ye,xe[1]+ye,xe[0]+ye)}ne=u+f*2,ye=q*ne;for(let Oe=0;Oe<j;Oe++){const xe=D[Oe];fe(xe[0]+ye,xe[1]+ye,xe[2]+ye)}}else{for(let ne=0;ne<j;ne++){const ye=D[ne];fe(ye[2],ye[1],ye[0])}for(let ne=0;ne<j;ne++){const ye=D[ne];fe(ye[0]+q*u,ye[1]+q*u,ye[2]+q*u)}}n.addGroup(ie,i.length/3-ie,0)}function he(){const ie=i.length/3;let ne=0;B(I,ne),ne+=I.length;for(let ye=0,Oe=R.length;ye<Oe;ye++){const xe=R[ye];B(xe,ne),ne+=xe.length}n.addGroup(ie,i.length/3-ie,1)}function B(ie,ne){let ye=ie.length;for(;--ye>=0;){const Oe=ye;let xe=ye-1;xe<0&&(xe=ie.length-1);for(let Fe=0,Re=u+f*2;Fe<Re;Fe++){const ke=q*Fe,ve=q*(Fe+1),Ee=ne+Oe+ke,P=ne+xe+ke,E=ne+xe+ve,Y=ne+Oe+ve;Me(Ee,P,E,Y)}}}function ge(ie,ne,ye){l.push(ie),l.push(ne),l.push(ye)}function fe(ie,ne,ye){de(ie),de(ne),de(ye);const Oe=i.length/3,xe=x.generateTopUV(n,i,Oe-3,Oe-2,Oe-1);Ve(xe[0]),Ve(xe[1]),Ve(xe[2])}function Me(ie,ne,ye,Oe){de(ie),de(ne),de(Oe),de(ne),de(ye),de(Oe);const xe=i.length/3,Fe=x.generateSideWallUV(n,i,xe-6,xe-3,xe-2,xe-1);Ve(Fe[0]),Ve(Fe[1]),Ve(Fe[3]),Ve(Fe[1]),Ve(Fe[2]),Ve(Fe[3])}function de(ie){i.push(l[ie*3+0]),i.push(l[ie*3+1]),i.push(l[ie*3+2])}function Ve(ie){r.push(ie.x),r.push(ie.y)}}}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bg(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new bc[i.type]().fromJSON(i)),new ja(n,e.options)}}const _g={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Se(r,o),new Se(a,l),new Se(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[i*3],m=e[i*3+1],v=e[i*3+2],p=e[r*3],f=e[r*3+1],b=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Se(o,1-l),new Se(c,1-d),new Se(h,1-v),new Se(p,1-b)]:[new Se(a,1-l),new Se(u,1-d),new Se(m,1-v),new Se(f,1-b)]}};function bg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Xa extends _t{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],u=[];let d=e;const h=(t-e)/i,m=new z,v=new Se;for(let p=0;p<=i;p++){for(let f=0;f<=n;f++){const b=r+f/n*o;m.x=d*Math.cos(b),m.y=d*Math.sin(b),l.push(m.x,m.y,m.z),c.push(0,0,1),v.x=(m.x/t+1)/2,v.y=(m.y/t+1)/2,u.push(v.x,v.y)}d+=h}for(let p=0;p<i;p++){const f=p*(n+1);for(let b=0;b<n;b++){const x=b+f,g=x,_=x+n+1,w=x+n+2,S=x+1;a.push(g,_,S),a.push(_,w,S)}}this.setIndex(a),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(u,2))}static fromJSON(e){return new Xa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class bt extends _t{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],d=new z,h=new z,m=[],v=[],p=[],f=[];for(let b=0;b<=n;b++){const x=[],g=b/n;let _=0;b==0&&o==0?_=.5/t:b==n&&l==Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){const S=w/t;d.x=-e*Math.cos(i+S*r)*Math.sin(o+g*a),d.y=e*Math.cos(o+g*a),d.z=e*Math.sin(i+S*r)*Math.sin(o+g*a),v.push(d.x,d.y,d.z),h.copy(d).normalize(),p.push(h.x,h.y,h.z),f.push(S+_,1-g),x.push(c++)}u.push(x)}for(let b=0;b<n;b++)for(let x=0;x<t;x++){const g=u[b][x+1],_=u[b][x],w=u[b+1][x],S=u[b+1][x+1];(b!==0||o>0)&&m.push(g,_,S),(b!==n-1||l<Math.PI)&&m.push(_,w,S)}this.setIndex(m),this.setAttribute("position",new At(v,3)),this.setAttribute("normal",new At(p,3)),this.setAttribute("uv",new At(f,2))}static fromJSON(e){return new bt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wg extends _t{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,i=new z,r=new z;if(e.index!==null){const o=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){const d=l[c],h=d.start,m=d.count;for(let v=h,p=h+m;v<p;v+=3)for(let f=0;f<3;f++){const b=a.getX(v+f),x=a.getX(v+(f+1)%3);i.fromBufferAttribute(o,b),r.fromBufferAttribute(o,x),yl(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){const u=3*a+c,d=3*a+(c+1)%3;i.fromBufferAttribute(o,u),r.fromBufferAttribute(o,d),yl(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new At(t,3))}}}function yl(s,e,t){const n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}class gr extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oa,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Kn extends Vn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new st(16777215),this.specular=new st(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oa,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const hs={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Sg{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const m=c[d],v=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null}}}const Mg=new Sg;class bs{constructor(e){this.manager=e!==void 0?e:Mg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}const Pn={};class Eg extends Error{constructor(e,t){super(e),this.response=t}}class Tg extends bs{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=hs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Pn[e]!==void 0){Pn[e].push({onLoad:t,onProgress:n,onError:i});return}Pn[e]=[],Pn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Pn[e],d=c.body.getReader(),h=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),m=h?parseInt(h):0,v=m!==0;let p=0;const f=new ReadableStream({start(b){x();function x(){d.read().then(({done:g,value:_})=>{if(g)b.close();else{p+=_.byteLength;const w=new ProgressEvent("progress",{lengthComputable:v,loaded:p,total:m});for(let S=0,L=u.length;S<L;S++){const y=u[S];y.onProgress&&y.onProgress(w)}b.enqueue(_),x()}})}}});return new Response(f)}else throw new Eg(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,m=new TextDecoder(h);return c.arrayBuffer().then(v=>m.decode(v))}}}).then(c=>{hs.add(e,c);const u=Pn[e];delete Pn[e];for(let d=0,h=u.length;d<h;d++){const m=u[d];m.onLoad&&m.onLoad(c)}}).catch(c=>{const u=Pn[e];if(u===void 0)throw this.manager.itemError(e),c;delete Pn[e];for(let d=0,h=u.length;d<h;d++){const m=u[d];m.onError&&m.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Ag extends bs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=hs.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=hr("img");function l(){u(),hs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(d){u(),i&&i(d),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Tt extends bs{constructor(e){super(e)}load(e,t,n,i){const r=new Kt,o=new Ag(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class ws extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class Cg extends ws{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DefaultUp),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const da=new wt,_l=new z,bl=new z;class Ec{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ba,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;_l.setFromMatrixPosition(e.matrixWorld),t.position.copy(_l),bl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bl),t.updateMatrixWorld(),da.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(da),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(da)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const wl=new wt,Qi=new z,ha=new z;class Lg extends Ec{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qi.setFromMatrixPosition(e.matrixWorld),n.position.copy(Qi),ha.copy(n.position),ha.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ha),n.updateMatrixWorld(),i.makeTranslation(-Qi.x,-Qi.y,-Qi.z),wl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wl)}}class lr extends ws{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Lg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Pg extends Ec{constructor(){super(new fc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rg extends ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DefaultUp),this.updateMatrix(),this.target=new kt,this.shadow=new Pg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ss extends ws{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Tc extends _t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Ya{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Sl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Sl();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Sl(){return(typeof performance>"u"?Date:performance).now()}class fs extends Hm{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}class Ms{constructor(e,t,n=0,i=1/0){this.ray=new ms(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Na,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Pa(e,this,n,t),n.sort(Ml),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Pa(e[i],this,n,t);return n.sort(Ml),n}}function Ml(s,e){return s.distance-e.distance}function Pa(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){const i=s.children;for(let r=0,o=i.length;r<o;r++)Pa(i[r],e,t,!0)}}class El{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ot(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Tl=new z,$r=new z;class Dg{constructor(e=new z,t=new z){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Tl.subVectors(e,this.start),$r.subVectors(this.end,this.start);const n=$r.dot($r);let r=$r.dot(Tl)/n;return t&&(r=Ot(r,0,1)),r}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class Ig{constructor(){this.type="ShapePath",this.color=new st,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Aa,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(b){const x=[];for(let g=0,_=b.length;g<_;g++){const w=b[g],S=new as;S.curves=w.curves,x.push(S)}return x}function n(b,x){const g=x.length;let _=!1;for(let w=g-1,S=0;S<g;w=S++){let L=x[w],y=x[S],M=y.x-L.x,C=y.y-L.y;if(Math.abs(C)>Number.EPSILON){if(C<0&&(L=x[S],M=-M,y=x[w],C=-C),b.y<L.y||b.y>y.y)continue;if(b.y===L.y){if(b.x===L.x)return!0}else{const R=C*(b.x-L.x)-M*(b.y-L.y);if(R===0)return!0;if(R<0)continue;_=!_}}else{if(b.y!==L.y)continue;if(y.x<=b.x&&b.x<=L.x||L.x<=b.x&&b.x<=y.x)return!0}}return _}const i=Ui.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l;const c=[];if(r.length===1)return a=r[0],l=new as,l.curves=a.curves,c.push(l),c;let u=!i(r[0].getPoints());u=e?!u:u;const d=[],h=[];let m=[],v=0,p;h[v]=void 0,m[v]=[];for(let b=0,x=r.length;b<x;b++)a=r[b],p=a.getPoints(),o=i(p),o=e?!o:o,o?(!u&&h[v]&&v++,h[v]={s:new as,p},h[v].s.curves=a.curves,u&&v++,m[v]=[]):m[v].push({h:a,p:p[0]});if(!h[0])return t(r);if(h.length>1){let b=!1,x=0;for(let g=0,_=h.length;g<_;g++)d[g]=[];for(let g=0,_=h.length;g<_;g++){const w=m[g];for(let S=0;S<w.length;S++){const L=w[S];let y=!0;for(let M=0;M<h.length;M++)n(L.p,h[M].p)&&(g!==M&&x++,y?(y=!1,d[M].push(L)):b=!0);y&&d[g].push(L)}}x>0&&b===!1&&(m=d)}let f;for(let b=0,x=h.length;b<x;b++){l=h[b].s,c.push(l),f=m[b];for(let g=0,_=f.length;g<_;g++)l.holes.push(f[g].h)}return c}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=za);const zg="https://gis.ngdc.noaa.gov/arcgis/rest/services/DEM_mosaics/DEM_global_mosaic/ImageServer/exportImage";function Fg({planet:s,camera:e,enabled:t,status:n}){const i=new Tt,r=new z,o={regionalRelief:{value:null},regionalBounds:{value:new pt},regionalOpacity:{value:0}},a=new Map;let l="",c="",u="",d=0,h=0,m=0,v=!1;const p=s.material;p.onBeforeCompile=x=>{Object.assign(x.uniforms,o),x.fragmentShader=`
            uniform sampler2D regionalRelief;
            uniform vec4 regionalBounds;
            uniform float regionalOpacity;
        `+x.fragmentShader.replace("#include <map_fragment>",`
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
        `)};function f(x,g){a.delete(x),a.set(x,g),o.regionalRelief.value=g.texture,o.regionalBounds.value.copy(g.bounds),o.regionalOpacity.value=.93,c=x,n.textContent=`Regional detail · NOAA · ~${g.arcseconds}″ display sampling`}function b(){const x=performance.now();if(x-h<200)return;h=x,s.worldToLocal(r.copy(e.position));const g=r.length()/.11;if(!t()||!p.visible||g>=1.85){l="",c&&(o.regionalOpacity.value=0,n.textContent="",c=""),n.textContent&&!c&&(n.textContent="");return}const _=g<1.27?5:g<1.55?15:45,w=nr.radToDeg(Math.atan2(-r.z,r.x)),S=nr.radToDeg(Math.asin(r.y/r.length())),L=_/2,y=nr.clamp(Math.round(w/L)*L-L,-180,180-_),M=nr.clamp(Math.round(S/L)*L-L,-90,90-_),C=`${_}/${y}/${M}`;if(l!==C&&(d=0),l=C,c===C){n.textContent=`Regional detail · NOAA · ~${a.get(C).arcseconds}″ display sampling`;return}const R=a.get(C);if(R){f(C,R);return}if(u||x<d||x<m)return;const F=1200,D=new URLSearchParams({bbox:[y,M,y+_,M+_].join(","),bboxSR:"4326",imageSR:"4326",size:`${F},${F}`,format:"jpg",renderingRule:JSON.stringify({rasterFunction:"ColorHillshade"}),f:"image"});u=C,m=x+1100,n.textContent="Loading regional NOAA relief…",i.load(`${zg}?${D}`,I=>{if(u="",v){I.dispose();return}const O={texture:I,arcseconds:_*3600/F,bounds:new pt((y+180)/360,(M+90)/180,_/360,_/180)};for(a.set(C,O),l===C&&t()&&p.visible&&f(C,O);a.size>8;){const q=[...a.keys()].find(j=>j!==c);a.get(q).texture.dispose(),a.delete(q)}},void 0,()=>{u="",!v&&l===C&&(d=performance.now()+2e4,n.textContent="Regional map unavailable. Using global relief.")})}return{update:b,dispose(){v=!0,a.forEach(({texture:x})=>x.dispose()),a.clear()}}}function Ac({id:s,label:e,panels:t,actions:n=[],clearLabel:i="Globe",clearTitle:r="Hide windows to explore the globe"}){const o=document.createElement("div");o.id=s,o.innerHTML=`<nav class="earth-window-dock" aria-label="${e}">
        ${t.map(({key:m,label:v})=>`<button type="button" data-open="${m}">${v}</button>`).join("")}
        ${n.map(({key:m,label:v,title:p})=>`<button type="button" data-action="${m}" title="${p}">${v}</button>`).join("")}
        <button type="button" data-clear title="${r}">${i}</button>
        <button type="button" data-reset title="Restore window positions" aria-label="Reset window positions">↺</button>
    </nav>`;const a=new AbortController,l={signal:a.signal},c=[];let u=251;function d({key:m,title:v,side:p=m}){const f=document.createElement("section");f.className=`earth-window earth-window-${p}`,f.setAttribute("aria-label",v),f.innerHTML=`<header><span tabindex="0" role="button" class="earth-window-handle" title="Click to expand or minimise; drag to move">${v}</span><button data-close aria-label="Close ${v}" title="Close panel">×</button></header><div class="earth-window-body"></div>`,o.append(f);const b=f.querySelector(".earth-window-body"),x=f.querySelector(".earth-window-handle"),g=f.querySelector("[data-close]"),_=()=>{var O;(O=I.onHide)==null||O.call(I)},w=o.querySelector(`[data-open="${m}"]`),S=()=>{const O=String(!f.hidden&&!b.hidden);w.setAttribute("aria-expanded",O),x.setAttribute("aria-expanded",O)},L=()=>{f.hidden=!0,_(),S()},y=()=>{var O;innerWidth<900&&c.forEach(q=>{q.panel!==f&&q.hide()}),f.hidden=!1,b.hidden=!1,f.style.zIndex=String(++u),S(),(O=I.onShow)==null||O.call(I)};f.addEventListener("pointerdown",()=>{f.style.zIndex=String(++u)},l);const M=()=>{b.hidden=!0,_(),S()};g.onclick=O=>{O.stopPropagation(),L(),w.focus()};let C=!1;const R=()=>{b.hidden?y():M()};f.querySelector("header").addEventListener("click",O=>{if(!O.target.closest("button")){if(C){C=!1;return}R()}},l),w.onclick=()=>{!f.hidden&&!b.hidden?L():y()};const F=(O,q)=>{const j=Math.max(8,Math.min(O,innerWidth-f.offsetWidth-8)),W=Math.max(8,Math.min(q,innerHeight-150));Object.assign(f.style,{left:`${j}px`,top:`${W}px`,right:"auto",maxHeight:`${innerHeight-W-110}px`})};let D=null;x.addEventListener("pointerdown",O=>{if(O.button!==0)return;C=!1;const q=f.getBoundingClientRect();D={id:O.pointerId,x:O.clientX,y:O.clientY,left:q.left,top:q.top},x.setPointerCapture(O.pointerId)},l),x.addEventListener("pointermove",O=>{if(D&&D.id===O.pointerId){const q=O.clientX-D.x,j=O.clientY-D.y;Math.hypot(q,j)>5&&(C=!0),C&&F(D.left+q,D.top+j)}},l);for(const O of["pointerup","pointercancel","lostpointercapture"])x.addEventListener(O,()=>{D=null},l);x.addEventListener("keydown",O=>{if(O.key==="Enter"||O.key===" "){O.preventDefault(),R();return}if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(O.key))return;O.preventDefault();const q=f.getBoundingClientRect();F(q.left+(O.key==="ArrowRight"?20:O.key==="ArrowLeft"?-20:0),q.top+(O.key==="ArrowDown"?20:O.key==="ArrowUp"?-20:0))},l),window.addEventListener("resize",()=>{if(!f.hidden){const O=f.getBoundingClientRect();F(O.left,O.top)}},l);const I={panel:f,body:b,show:y,hide:L,sync:S,onHide:null,onShow:null};return f.hidden=!0,c.push(I),S(),I}const h=Object.fromEntries(t.map(m=>[m.key,d(m)]));return o.querySelector("[data-clear]").onclick=()=>c.forEach(m=>m.hide()),o.querySelector("[data-reset]").onclick=()=>c.forEach(m=>{m.panel.style.cssText=""}),window.addEventListener("keydown",m=>{m.key==="Escape"&&!document.querySelector("dialog[open]")&&c.forEach(v=>v.hide())},l),document.body.append(o),{root:o,panels:h,dispose(){a.abort(),o.remove()}}}function Og(){const s=Ac({id:"earth-workspace",label:"Earth windows",panels:[{key:"layers",label:"☷ Layers",title:"Earth layers"},{key:"details",label:"▤ Details",title:"Research & events"}]}),{layers:e,details:t}=s.panels,n={...s,layers:e.panel,layerHost:e.body,detailHost:t.body,onHideDetails:()=>{},showDetails(){t.show(),t.body.scrollTop=0}};return t.onHide=()=>n.onHideDetails(),n}const kg="https://noaa-gfs-bdp-pds.s3.amazonaws.com",jn=36e5,Di=360,Ra=181,mn=Di*Ra;function er(s,e){const t=2**(e-1);return s>=t?t-s:s}function Al(s){if(s.getUint32(0)!==1196575042||s.getUint8(7)!==2)throw new Error("Invalid GRIB2 message");const e=Number(s.getBigUint64(8));if(e>s.byteLength||e<20||s.getUint32(e-4)!==926365495)throw new Error("Incomplete GRIB2 message");const t=[];for(let x=16;x<e-4;){const g=s.getUint32(x);if(g<5||x+g>e-4)throw new Error("Invalid GRIB2 section");t[s.getUint8(x+4)]=new DataView(s.buffer,s.byteOffset+x,g),x+=g}const[,,,n,,i,r,o]=t,a=n.getInt32(50)/1e6;if(n.getUint16(12)!==0||n.getUint32(30)!==Di||n.getUint32(34)!==Ra||n.getInt32(46)!==9e7||er(n.getUint32(55),32)!==-9e7||![0,180].includes(a)||n.getUint32(63)!==1e6||n.getUint32(67)!==1e6||n.getUint8(71)!==0||r.getUint8(5)!==255||i.getUint32(5)!==mn)throw new Error("Unsupported GFS wind grid");const l=i.getUint16(9),c=i.getFloat32(11),u=2**er(i.getUint16(15),16),d=10**-er(i.getUint16(17),16),h=i.getUint8(19);let m=40;function v(x){if(x>32||m+x>o.byteLength*8)throw new Error("Invalid GRIB2 packed values");let g=0;for(;x;){const _=m%8,w=Math.min(x,8-_);g=g*2**w+(o.getUint8(Math.floor(m/8))>>8-_-w&(1<<w)-1),m+=w,x-=w}return g}function p(){m=Math.ceil(m/8)*8}const f=new Float64Array(mn);if(l===0)for(let x=0;x<mn;x++)f[x]=v(h);else if((l===2||l===3)&&i.getUint8(21)===1&&i.getUint8(22)===0){const x=l===3?i.getUint8(47):0;if(x>2)throw new Error("Unsupported GRIB2 differencing order");const g=x?i.getUint8(48)*8:0,_=Array.from({length:x},()=>er(v(g),g)),w=x?er(v(g),g):0,S=i.getUint32(31);if(!S||S>mn)throw new Error("Invalid GRIB2 group count");const L=Array.from({length:S},()=>v(h));p();const y=Array.from({length:S},()=>i.getUint8(35)+v(i.getUint8(36)));p();const M=Array.from({length:S},()=>i.getUint32(37)+i.getUint8(41)*v(i.getUint8(46)));M[S-1]=i.getUint32(42),p();let C=0;for(let R=0;R<S;R++){const F=C+M[R];if(F>mn)throw new Error("Invalid GRIB2 group length");for(;C<F;C++)f[C]=L[R]+v(y[R])}if(C!==mn)throw new Error("Incomplete GFS wind grid");if(f.set(_),x===1)for(let R=1;R<mn;R++)f[R]+=w+f[R-1];if(x===2)for(let R=2;R<mn;R++)f[R]+=w+2*f[R-1]-f[R-2]}else throw new Error("Unsupported GRIB2 packing");const b=new Int16Array(mn);for(let x=0;x<Ra;x++)for(let g=0;g<Di;g++){const _=x*Di+(g+540-a)%Di,w=(c+f[_]*u)*d;if(!Number.isFinite(w)||Math.abs(w)>150)throw new Error("Invalid wind speed");b[x*Di+g]=Math.round(w*100)}return{result:b,size:e}}function Ng(s){const e=Al(new DataView(s)),t=Al(new DataView(s,e.size));if(e.size+t.size!==s.byteLength)throw new Error("Unexpected GFS response");const n=new Int16Array(mn*2);for(let i=0;i<mn;i++)n[2*i]=e.result[i],n[2*i+1]=t.result[i];return n.buffer}const Li=new Map;async function Ug(s,e){var i,r,o;const t=Math.round(s/(3*jn))*3*jn,n=Math.floor(Math.min(s,Date.now())/(6*jn))*6*jn;for(let a=n;a>=n-18*jn;a-=6*jn){const l=(t-a)/jn,c=new Date(a).toISOString(),u=c.slice(0,10).replaceAll("-",""),d=c.slice(11,13),h=String(l).padStart(3,"0"),m=`${kg}/gfs.${u}/${d}/atmos/gfs.t${d}z.pgrb2.1p00.f${h}`;if(Li.has(m))return Li.get(m);try{const v=await fetch(`${m}.idx`,{signal:e});if(!v.ok)continue;const p=(await v.text()).trim().split(`
`).map(S=>S.split(":")),f=p.findIndex(S=>S[3]==="UGRD"&&S[4]==="10 m above ground");if(f<0||((i=p[f+1])==null?void 0:i[3])!=="VGRD"||((r=p[f+1])==null?void 0:r[4])!=="10 m above ground")continue;const b=Number(p[f][1]),x=Number((o=p[f+2])==null?void 0:o[1])-1;if(!Number.isSafeInteger(b)||!Number.isSafeInteger(x)||x<=b||x-b>1e6)continue;const g=await fetch(m,{signal:e,headers:{Range:`bytes=${b}-${x}`}});if(g.status!==206)continue;const _=await g.arrayBuffer();if(_.byteLength!==x-b+1)continue;const w={buffer:Ng(_),valid:t,cycle:a,lead:l};return Li.size>=4&&Li.delete(Li.keys().next().value),Li.set(m,w),w}catch(v){if(e.aborted)throw v}}throw new Error("Live GFS wind unavailable")}const os=[[0,"#64a4ff"],[5,"#48e5da"],[10,"#a8f578"],[15,"#ffd36a"],[20,"#ff725a"]],ls=[[0,"#a796ff"],[.1,"#df8cff"],[.2,"#ff62c2"],[.4,"#ff9264"],[.8,"#fff3a0"]],fa=14,jr=Math.PI/180,Cl=s=>((s+180)%360+360)%360-180;function Bg(s){return Cc(s*1.145,os,2700,1.15,1,.01)}function Gg(s){return Cc(s*1.085,ls,2700,16,2,.001,!0)}function Cc(s,e,t,n,i,r,o=!1){const a=e.map(([,y])=>new st(y)),l=o?45:21,c=Array.from({length:l},(y,M)=>Math.sqrt(M/(l-1))),u=360*i,d=180*i+1,h=new Tc;h.setIndex([0,1,2,2,1,3]),h.setAttribute("position",new It(new Float32Array([0,-1,0,1,-1,0,0,1,0,1,1,0]),3));const m=new fs(new Float32Array(t*(l-1)*fa),fa).setUsage(Ii);h.setAttribute("trailStart",new on(m,3,0)),h.setAttribute("trailEnd",new on(m,3,3)),h.setAttribute("startColor",new on(m,3,6)),h.setAttribute("endColor",new on(m,3,9)),h.setAttribute("trailFade",new on(m,2,12)),h.instanceCount=0;const v=new z,p=new Se,f=new Qt({transparent:!0,depthWrite:!1,uniforms:{eye:{value:v},viewport:{value:p}},vertexShader:`attribute vec3 trailStart;attribute vec3 trailEnd;attribute vec3 startColor;attribute vec3 endColor;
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
            }`}),b=new nt(h,f);b.visible=!1,b.frustumCulled=!1,b.renderOrder=4,b.onBeforeRender=(y,M,C)=>{C.getWorldPosition(v),b.worldToLocal(v),y.getSize(p)};const x=Array.from({length:t},()=>({lon:0,lat:0,life:0,count:0,index:0,history:new Float32Array(l*3),colors:o?new Float32Array(l*3):null}));let g,_=0;function w(y,M){const C=(Cl(y)+180)*i,R=(90-M)*i,F=Math.floor(C),D=Math.floor(R),I=C-F,O=R-D,q=(D*u+F)*2,j=(D*u+(F+1)%u)*2,W=q+u*2,te=j+u*2;if(o&&(g[q]===-32768||g[j]===-32768||g[W]===-32768||g[te]===-32768))return null;const se=((g[q]*(1-I)+g[j]*I)*(1-O)+(g[W]*(1-I)+g[te]*I)*O)*r,N=((g[q+1]*(1-I)+g[j+1]*I)*(1-O)+(g[W+1]*(1-I)+g[te+1]*I)*O)*r;return[se,N]}function S(y){y.lon=Math.random()*360-180,y.lat=Math.asin((Math.random()*2-1)*.995)/jr,y.life=o?6+Math.random()*4:1.9+Math.random()*2.7,y.count=0,y.index=0}function L(y){if(!b.visible||!g||(_+=y,_<1/30))return;const M=Math.min(_,.07);_=0;let C=0;const R=new st;for(const F of x){F.life-=M,(F.life<=0||Math.abs(F.lat)>86)&&S(F);const D=w(F.lon,F.lat);if(!D){F.life=0;continue}const[I,O]=D,q=Math.hypot(I,O);if(F.lon=Cl(F.lon+I*n*M/Math.max(.07,Math.cos(F.lat*jr))),F.lat+=O*n*M,o&&(Math.abs(F.lat)>86||!w(F.lon,F.lat))){F.life=0;continue}const j=F.lat*jr,W=F.lon*jr,te=F.index*3;F.history[te]=s*Math.cos(j)*Math.cos(W),F.history[te+1]=s*Math.sin(j),F.history[te+2]=-s*Math.cos(j)*Math.sin(W);const se=F.index;F.index=(se+1)%l,F.count=Math.min(l,F.count+1);let N=0;for(;N<e.length-2&&q>=e[N+1][0];)N++;const V=e[N][0],K=e[N+1][0];R.copy(a[N]).lerp(a[N+1],Math.min(1,(q-V)/(K-V))),F.colors&&R.toArray(F.colors,te);const le=Math.min(1,F.life*5);for(let he=1;he<F.count;he++){const B=(se-F.count+he+l)%l*3,ge=(B+3)%F.history.length,fe=C++*fa,Me=m.array;Me[fe]=F.history[B],Me[fe+1]=F.history[B+1],Me[fe+2]=F.history[B+2],Me[fe+3]=F.history[ge],Me[fe+4]=F.history[ge+1],Me[fe+5]=F.history[ge+2];const de=F.colors;Me[fe+6]=de?de[B]:R.r,Me[fe+7]=de?de[B+1]:R.g,Me[fe+8]=de?de[B+2]:R.b,Me[fe+9]=de?de[ge]:R.r,Me[fe+10]=de?de[ge+1]:R.g,Me[fe+11]=de?de[ge+2]:R.b,Me[fe+12]=le*c[he-1],Me[fe+13]=le*c[he]}}h.instanceCount=C,m.needsUpdate=!0}return{mesh:b,update:L,setField(y){if(y.byteLength!==u*d*4)throw new Error("Unexpected vector grid");g=new Int16Array(y);for(const M of x)M.life=0;h.instanceCount=0,_=0}}}const Vg={"17,17,17":0,"14,0,14":1,"28,0,28":2,"50,0,50":3,"64,0,64":4,"78,0,78":5,"99,0,99":6,"113,0,113":7,"135,0,135":8,"149,0,149":9,"163,0,163":10,"184,0,184":11,"198,0,198":12,"220,0,220":13,"234,0,234":14,"248,0,248":15,"241,0,255":16,"227,0,255":17,"205,0,255":18,"191,0,255":19,"177,0,255":20,"156,0,255":21,"142,0,255":22,"127,0,255":23,"106,0,255":24,"92,0,255":25,"71,0,255":26,"57,0,255":27,"42,0,255":28,"21,0,255":29,"7,0,255":30,"0,16,255":31,"0,33,255":32,"0,49,255":33,"0,74,255":34,"0,90,255":35,"0,115,255":36,"0,132,255":37,"0,148,255":38,"0,173,255":39,"0,189,255":40,"0,206,255":41,"0,230,255":42,"0,247,255":43,"0,250,241":44,"0,246,227":45,"0,241,212":46,"0,234,191":47,"0,229,177":48,"0,222,156":49,"0,217,142":50,"0,212,127":51,"0,205,106":52,"0,201,92":53,"0,194,71":54,"0,189,57":55,"0,184,42":56,"0,177,21":57,"0,172,7":58,"15,175,0":59,"30,180,0":60,"45,185,0":61,"68,193,0":62,"83,198,0":63,"98,203,0":64,"120,210,0":65,"135,215,0":66,"158,223,0":67,"173,228,0":68,"188,233,0":69,"210,240,0":70,"225,245,0":71,"248,253,0":72,"255,248,0":73,"255,234,0":74,"255,212,0":75,"255,198,0":76,"255,177,0":77,"255,163,0":78,"255,149,0":79,"255,127,0":80,"255,113,0":81,"255,99,0":82,"255,78,0":83,"255,64,0":84,"255,42,0":85,"255,28,0":86,"255,14,0":87,"255,9,9":88,"255,26,26":89,"255,51,51":90,"255,68,68":91,"255,85,85":92,"255,111,111":93,"255,128,128":94,"255,153,153":95,"255,170,170":96,"255,187,187":97,"255,213,213":98,"255,230,230":99,"255,255,255":100},Ll="https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi",Pl="GHRSST_L4_MUR_Sea_Ice_Concentration",Rl={SERVICE:"WMS",VERSION:"1.1.1"},Hg=new Map(Object.entries(Vg).map(([s,e])=>{const[t,n,i]=s.split(",").map(Number);return[t<<16|n<<8|i,e]}));async function Wg(s,e){var f;const t=new URLSearchParams({...Rl,REQUEST:"GetCapabilities"}),n=await fetch(`${Ll}?${t}`,{signal:e,cache:"no-store"});if(!n.ok)throw new Error("Sea ice catalogue unavailable");const r=[...new DOMParser().parseFromString(await n.text(),"application/xml").getElementsByTagName("Layer")].find(b=>{var x;return((x=b.querySelector(":scope > Name"))==null?void 0:x.textContent)===Pl}),o=(f=r==null?void 0:r.querySelector('Extent[name="time"]'))==null?void 0:f.getAttribute("default");if(!o||!/^\d{4}-\d{2}-\d{2}$/.test(o))throw new Error("Sea ice date unavailable");if(o===s)return{date:o};const a=new URLSearchParams({...Rl,REQUEST:"GetMap",SRS:"EPSG:4326",BBOX:"-180,-90,180,90",WIDTH:"2048",HEIGHT:"1024",FORMAT:"image/png",TRANSPARENT:"TRUE",LAYERS:Pl,STYLES:"",TIME:o}),l=await fetch(`${Ll}?${a}`,{signal:e});if(!l.ok)throw new Error("Sea ice image unavailable");const c=await createImageBitmap(await l.blob()),u=document.createElement("canvas");u.width=c.width,u.height=c.height;const d=u.getContext("2d",{willReadFrequently:!0});d.drawImage(c,0,0),c.close();const h=d.getImageData(0,0,u.width,u.height),m=h.data;let v=!1,p=!1;for(let b=0;b<m.length;b+=4){const x=m[b]<<16|m[b+1]<<8|m[b+2],g=m[b+3]?Hg.get(x)??0:0,_=g>=15?Math.round(g*2.55):0;m[b]=m[b+1]=m[b+2]=_,m[b+3]=255,_&&(b/4<u.width*u.height/2?v=!0:p=!0)}if(!v||!p)throw new Error("Sea ice map missing polar coverage");return d.putImageData(h,0,0),{date:o,texture:new ys(u)}}const Lc="https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi",Pc=["GOES-East_ABI_Band13_Clean_Infrared","GOES-West_ABI_Band13_Clean_Infrared","Himawari_AHI_Band13_Clean_Infrared"],Dl=10*60*1e3;async function qg(s){const e=await fetch(`${Lc}?SERVICE=WMS&REQUEST=GetCapabilities&VERSION=1.1.1`,{signal:s,cache:"no-store"});if(!e.ok)throw new Error("Satellite catalogue unavailable");const n=[...new DOMParser().parseFromString(await e.text(),"application/xml").getElementsByTagName("Layer")],i=Pc.map(o=>{var c;const a=n.find(u=>{var d;return((d=u.querySelector(":scope > Name"))==null?void 0:d.textContent)===o}),l=(c=a==null?void 0:a.querySelector('Extent[name="time"]'))==null?void 0:c.textContent;if(!l)throw new Error("Satellite timestamps unavailable");return l.trim().split(",").map(u=>{const[d,h]=u.split("/");return[Date.parse(d),Date.parse(h??d)]}).filter(([u,d])=>Number.isFinite(u)&&Number.isFinite(d))});if(i.some(o=>!o.length))throw new Error("Satellite timestamps unavailable");const r=Math.min(...i.map(o=>Math.max(...o.map(([,a])=>a))));for(let o=r;o>=r-24*60*60*1e3;o-=Dl)if(i.every(a=>a.some(([l,c])=>o>=l&&o<=c&&(o-l)%Dl===0)))return new Date(o).toISOString().replace(".000Z","Z");throw new Error("No recent shared satellite observation")}const $g=[{workspace:"mtg_fd",layer:"mtg_fd:ir105_hrfi",style:"mtg_fd:mtg_fd_ir105_hrfi_grayscale",interval:10},{workspace:"msg_iodc",layer:"msg_iodc:ir108",style:"",interval:15}];async function Rc(s,e,t,n){const i=await fetch(s,{signal:e});if(!i.ok)throw new Error("Satellite image unavailable");const r=await createImageBitmap(await i.blob()),o=document.createElement("canvas");o.width=t,o.height=n;const a=o.getContext("2d",{willReadFrequently:!0});return a.drawImage(r,0,0,t,n),r.close(),{canvas:o,ctx:a,pixels:a.getImageData(0,0,t,n)}}async function jg(s,e,t,n,i){const r=s.interval*6e4,o=new Date(Math.floor(Date.parse(e)/r)*r).toISOString(),a=new URLSearchParams({SERVICE:"WMS",REQUEST:"GetMap",VERSION:"1.1.1",SRS:"EPSG:4326",BBOX:"-180,-90,180,90",WIDTH:"1024",HEIGHT:"512",FORMAT:"image/png",TRANSPARENT:"TRUE",LAYERS:s.layer,STYLES:s.style,TIME:o}),l=`https://view.eumetsat.int/geoserver/${s.workspace}/wms?${a}`;return(await Rc(l,t,n,i)).pixels.data}async function Xg(s,e){const i=new URLSearchParams({SERVICE:"WMS",REQUEST:"GetMap",VERSION:"1.1.1",SRS:"EPSG:4326",BBOX:"-180,-90,180,90",WIDTH:String(2048),HEIGHT:String(1024),FORMAT:"image/png",TRANSPARENT:"TRUE",LAYERS:Pc.join(","),STYLES:",,",TIME:s}),r=AbortSignal.any([e,AbortSignal.timeout(11e3)]),[{canvas:o,ctx:a,pixels:l},c]=await Promise.all([Rc(`${Lc}?${i}`,e,2048,1024),Promise.allSettled($g.map(v=>jg(v,s,r,2048,1024)))]),u=c.filter(v=>v.status==="fulfilled").map(v=>v.value);let d=!1,h=0;for(let v=0;v<l.data.length;v+=4){const f=l.data[v+3]>12?null:u.find(_=>_[v+3]>80);f&&h++;const b=f||l.data,x=.299*b[v]+.587*b[v+1]+.114*b[v+2],g=Math.max(0,Math.min(240,(x-(f?42:85))*(f?1.45:1.85)))*b[v+3]/255;l.data[v]=l.data[v+1]=l.data[v+2]=255,l.data[v+3]=g,g>1&&(d=!0)}if(!d)throw new Error("Satellite image contains no coverage");a.putImageData(l,0,0);const m=new ys(o);return m.userData.meteosat=h>0,m}const Xr=[{city:"Graz · Austria",lon:15.44,lat:47.07,type:"Invited talk",date:"3 November 2026",title:"A song of ice and fire: From Snowball Earth to Venus",image:"img/news_Graz2026.png",credit:"Graz during the visit. Photograph supplied by Michaël Pons.",text:"Invited talk at the University of Graz, followed by discussions with the geoscience team on ocean–climate connections, paleoclimate and high-pressure metamorphism. Thank you to Menno Fraters and the Graz team for the invitation.",links:[["Visit recap","files/news.html#graz-talk-2026"]]},{city:"Lisbon · Portugal",lon:-9.14,lat:38.72,type:"Conference",date:"September 2025",title:"GeoMOD 2025",image:"https://blogs.egu.eu/wp-content/uploads/sites/32/2025/10/IMG_9496-1024x768.webp",credit:"GeoMOD 2025 participants. Photo: GeoMOD 2025 team; source: EGU Geodynamics Blog.",text:"I presented “Numerical modeling of subduction and rift network connectivity on Earth and Venus” and convened and chaired the Earthsystems, Biogeodynamics and Planetary tectonics session.",links:[["Meeting recap","https://blogs.egu.eu/divisions/gd/2025/11/05/geomod-2025-lisbon-edition/"],["My news entry","files/news.html#geomod-lisbon-2025"]]},{city:"Berlin · Germany",lon:13.405,lat:52.52,type:"Teaching",date:"21–28 September 2026",title:"Planetary Science Summer School · Freie Universität Berlin",image:"img/outreach-planetary-school-2026.png",credit:"School poster supplied by the organisers. Illustration credit on poster: ChatGPT.",text:"I taught Geodynamic World Builder alongside Yijun Wang at the Computational Planetary Science Summer School, connecting numerical tools with regional and global geodynamic modelling.",links:[["School programme","https://geodynchic.userpage.fu-berlin.de/SummerSchool2026/"],["Teaching overview","files/outreach.html#planetary-school"]]},{city:"Potsdam · Germany",lon:13.06,lat:52.4,type:"Teaching",date:"26 September–2 October 2025",title:"Geodynamic Modelling Block Course · University of Potsdam & GFZ",image:"img/news_lectures2025.jpg",credit:"Geodynamic Modelling Block Course 2025. Image from the existing website news entry.",text:"I co-taught this course with Sascha Brune, combining lectures on rheology, convection, rifting, subduction and surface processes with practical work in ASPECT, FastScape, Python and ParaView. Students designed and visualised their own models.",links:[["Course module","https://www.uni-potsdam.de/fileadmin/projects/geo/02_Studium/Modulhandbuch/GEW-MC02.pdf"],["Teaching overview","files/outreach.html#potsdam-teaching"]]},{city:"Vienna · Austria",lon:16.37,lat:48.21,type:"Conference",date:"3–8 May 2026",title:"EGU General Assembly 2026",image:"img/news_EGU2026.jpg",credit:"EGU General Assembly 2026. Image from the existing website news entry.",text:"I presented my work linking GPlately with the Geodynamic World Builder and new global geodynamic models exploring plate tectonic regimes and deep-Earth–surface coupling.",links:[["EGU26 news","files/news.html#egu26-vienna"],["Earth modelling videos","https://www.youtube.com/watch?v=KOau3vXb5KE"]],upcoming:{title:"Upcoming · EGU27, 4–9 April 2027",text:"Leading subduction dynamics, co-leading geoscientific visualization, and co-convening surface fingerprints of deep Earth dynamics. Planned event; not a completed visit.",links:[["GD2.5 · Lead convener","https://meetingorganizer.copernicus.org/EGU27/session/59791"],["GS1.18 · Co-leading organisation","https://meetingorganizer.copernicus.org/EGU27/session/61841"],["GD4.5 · Co-convener","https://meetingorganizer.copernicus.org/EGU27/session/59810"]]}}],Il=new Gn,Yr=new z;class Da extends Tc{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new At(e,3)),this.setAttribute("uv",new At(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new fs(t,6,1);return this.setAttribute("instanceStart",new on(n,3,0)),this.setAttribute("instanceEnd",new on(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new fs(t,6,1);return this.setAttribute("instanceColorStart",new on(n,3,0)),this.setAttribute("instanceColorEnd",new on(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new wg(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Il.setFromBufferAttribute(t),this.boundingBox.union(Il))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Yr.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Yr)),Yr.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Yr));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}De.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Se(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};tn.line={uniforms:Ua.merge([De.common,De.fog,De.line]),vertexShader:`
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
		`};class Ia extends Qt{constructor(e){super({type:"LineMaterial",uniforms:Ua.clone(tn.line.uniforms),vertexShader:tn.line.vertexShader,fragmentShader:tn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(t){this.uniforms.diffuse.value=t}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(t){this.uniforms.linewidth.value=t}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(t){!!t!="USE_DASH"in this.defines&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(t){this.uniforms.dashScale.value=t}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(t){this.uniforms.dashSize.value=t}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(t){this.uniforms.dashOffset.value=t}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(t){this.uniforms.gapSize.value=t}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(t){this.uniforms.opacity.value=t}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(t){this.uniforms.resolution.value.copy(t)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(t){!!t!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}const zl=new z,Fl=new z,Vt=new pt,Ht=new pt,vn=new pt,pa=new z,ma=new wt,Wt=new Dg,Ol=new z,Zr=new Gn,Jr=new di,yn=new pt;let _n,ii;function kl(s,e,t){return yn.set(0,0,-e,1).applyMatrix4(s.projectionMatrix),yn.multiplyScalar(1/yn.w),yn.x=ii/t.width,yn.y=ii/t.height,yn.applyMatrix4(s.projectionMatrixInverse),yn.multiplyScalar(1/yn.w),Math.abs(Math.max(yn.x,yn.y))}function Yg(s,e){const t=s.matrixWorld,n=s.geometry,i=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,i.count);for(let a=0,l=o;a<l;a++){Wt.start.fromBufferAttribute(i,a),Wt.end.fromBufferAttribute(r,a),Wt.applyMatrix4(t);const c=new z,u=new z;_n.distanceSqToSegment(Wt.start,Wt.end,u,c),u.distanceTo(c)<ii*.5&&e.push({point:u,pointOnLine:c,distance:_n.origin.distanceTo(u),object:s,face:null,faceIndex:a,uv:null,uv2:null})}}function Zg(s,e,t){const n=e.projectionMatrix,r=s.material.resolution,o=s.matrixWorld,a=s.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,u=Math.min(a.instanceCount,l.count),d=-e.near;_n.at(1,vn),vn.w=1,vn.applyMatrix4(e.matrixWorldInverse),vn.applyMatrix4(n),vn.multiplyScalar(1/vn.w),vn.x*=r.x/2,vn.y*=r.y/2,vn.z=0,pa.copy(vn),ma.multiplyMatrices(e.matrixWorldInverse,o);for(let h=0,m=u;h<m;h++){if(Vt.fromBufferAttribute(l,h),Ht.fromBufferAttribute(c,h),Vt.w=1,Ht.w=1,Vt.applyMatrix4(ma),Ht.applyMatrix4(ma),Vt.z>d&&Ht.z>d)continue;if(Vt.z>d){const g=Vt.z-Ht.z,_=(Vt.z-d)/g;Vt.lerp(Ht,_)}else if(Ht.z>d){const g=Ht.z-Vt.z,_=(Ht.z-d)/g;Ht.lerp(Vt,_)}Vt.applyMatrix4(n),Ht.applyMatrix4(n),Vt.multiplyScalar(1/Vt.w),Ht.multiplyScalar(1/Ht.w),Vt.x*=r.x/2,Vt.y*=r.y/2,Ht.x*=r.x/2,Ht.y*=r.y/2,Wt.start.copy(Vt),Wt.start.z=0,Wt.end.copy(Ht),Wt.end.z=0;const p=Wt.closestPointToPointParameter(pa,!0);Wt.at(p,Ol);const f=nr.lerp(Vt.z,Ht.z,p),b=f>=-1&&f<=1,x=pa.distanceTo(Ol)<ii*.5;if(b&&x){Wt.start.fromBufferAttribute(l,h),Wt.end.fromBufferAttribute(c,h),Wt.start.applyMatrix4(o),Wt.end.applyMatrix4(o);const g=new z,_=new z;_n.distanceSqToSegment(Wt.start,Wt.end,_,g),t.push({point:_,pointOnLine:g,distance:_n.origin.distanceTo(_),object:s,face:null,faceIndex:h,uv:null,uv2:null})}}}class Nl extends nt{constructor(e=new Da,t=new Ia({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)zl.fromBufferAttribute(t,o),Fl.fromBufferAttribute(n,o),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+zl.distanceTo(Fl);const r=new fs(i,2,1);return e.setAttribute("instanceDistanceStart",new on(r,1,0)),e.setAttribute("instanceDistanceEnd",new on(r,1,1)),this}raycast(e,t){const n=this.material.worldUnits,i=e.camera;i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;_n=e.ray;const o=this.matrixWorld,a=this.geometry,l=this.material;ii=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Jr.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=ii*.5;else{const d=Math.max(i.near,Jr.distanceToPoint(_n.origin));c=kl(i,d,l.resolution)}if(Jr.radius+=c,_n.intersectsSphere(Jr)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Zr.copy(a.boundingBox).applyMatrix4(o);let u;if(n)u=ii*.5;else{const d=Math.max(i.near,Zr.distanceToPoint(_n.origin));u=kl(i,d,l.resolution)}Zr.expandByScalar(u),_n.intersectsBox(Zr)!==!1&&(n?Yg(this,t):Zg(this,i,t))}}const Ul={pons22:["Pons et al. (2022)","Hindered trench migration due to slab steepening controls the formation of the Central Andes","10.1029/2022JB025229"],pons23:["Pons et al. (2023)","Localization of deformation in a non-collisional subduction orogen: Sierras Pampeanas, Argentina","10.1029/2023TC007765"],piceda:["Rodriguez Piceda et al. (2022)","Controls of the lithospheric thermal field: the southern Central Andes","10.2113/2022/2237272"],liu:["Liu et al. (2022)","Controls of the foreland deformation pattern in the orogen–foreland shortening system","10.1029/2021TC007121"],yuan:["Yuan et al. (2024)","Coordination between deformation, precipitation, and erosion during orogenic growth","10.1038/s41467-024-54690-4"],volcanic:["Li et al. (2026)","Intraplate volcanism driven by slab–plume interaction: Eifel, Massif Central and Hainan","10.1029/2025JB032799"],reefs:["Lei et al. (2026)","Geodynamic controls on the habitable basement of shallow coral reefs at rifted continental margins","10.1016/j.epsl.2026.120073"],inheritance:["Li et al. (2026)","The impact of orogenic inheritance on rifted margin formation","10.1029/2025TC009156"],active:["Koptev et al. (2026)","Numerical modeling of purely active (plume-produced) continental rifting and break-up","10.1029/2025JB033048"],sharma:["Sharma et al. (2026)","Subduction dynamics driven by crustal heterogeneities in the subducting plate","10.3389/feart.2026.1843183"],global:["Roy et al. (2025)","Lowermost mantle flow at thermochemical piles constrained by shear wave anisotropy: global simulations","10.1029/2025GC012510"],anisotropy:["Roy et al. (2025)","Modeling anisotropic signature of slab-induced mantle plumes from thermochemical piles","10.1029/2024GL113299"],temperature:["Steinberger et al. (2025)","Why are plume excess temperatures much less than the temperature drop across the lowermost-mantle thermal boundary layer?","10.1029/2024JB030111"]},Xn=[{name:"Mount Etna · Sicily, Italy",lon:15,lat:37.75,kind:"Regional modelling",papers:[],video:{id:"ZRXG1nGyR-E",title:"Etna flank collapse and strain localisation"},note:"Numerical modelling of volcanic flank collapse and strain localisation. Explore the simulation in the linked video."},{name:"Central Andes · Altiplano–Puna",lon:-67,lat:-22,kind:"Regional study & model comparisons",papers:["pons22","liu","yuan"],video:{id:"bgVbXprFRz0",title:"Flat slab subduction in Central Andes"},note:"Subduction and orogenic growth; foreland deformation and coupled rainfall–erosion comparisons."},{name:"Sierras Pampeanas · Argentina",lon:-66,lat:-31,kind:"Regional study & model application",papers:["pons23","liu"],note:"Broken foreland, flat-slab subduction and inherited plate strength."},{name:"Southern Central Andes",lon:-70,lat:-35,kind:"Regional study",papers:["piceda"],note:"Lithospheric thermal model spanning 29–39°S. The marker represents the broader study region."},{name:"Colorado Plateau & southern Rockies",lon:-108,lat:38,kind:"Model application",papers:["liu"],note:"Comparison with Laramide foreland deformation; see discussion section 4.3."},{name:"Eifel · Germany",lon:6.8,lat:50.2,kind:"Model application",papers:["volcanic"],note:"Application of slab–plume interaction models to intraplate volcanism."},{name:"Massif Central · France",lon:3,lat:45.5,kind:"Model application",papers:["volcanic"],note:"Application of slab–plume interaction models to intraplate volcanism."},{name:"Hainan · China",lon:110,lat:19.5,kind:"Model application",papers:["volcanic"],note:"Application of slab–plume interaction models to intraplate volcanism."},{name:"Himalayas",lon:84,lat:28,kind:"Natural comparison",papers:["yuan"],note:"Comparison of coupled deformation, precipitation and erosion models with mountain-belt observations."},{name:"Southern Alps · New Zealand",lon:170.5,lat:-43.5,kind:"Natural comparison",papers:["yuan"],note:"Comparison with the interaction of mountain growth, rainfall and erosion."},{name:"South China Sea",lon:114,lat:16,kind:"Natural analogue",papers:["reefs"],note:"Wide-rift example used to interpret habitable basement for shallow coral reefs; not a site-specific reef prediction."},{name:"Red Sea",lon:38,lat:21,kind:"Natural analogue",papers:["reefs"],note:"Narrow-rift example in the coral-reef basement study; not a site-specific reef prediction."}],Jg=[["global","Global mantle model"],["anisotropy","Conceptual deep-mantle model"],["temperature","Global and conceptual plume models"],["inheritance","Conceptual shortening–rifting models"],["active","Conceptual plume-driven rifting models"],["sharma","Conceptual subduction models with natural comparisons"]],Kg={pons22:{count:12,format:"MP4",url:"https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2022JB025229"},yuan:{count:6,format:"AVI",url:"https://www.nature.com/articles/s41467-024-54690-4"},volcanic:{count:3,format:"MP4",url:"https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025JB032799"},inheritance:{count:3,format:"MP4",url:"https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025TC009156"}},Ft="/website_MP/";function Nn(s,e,t){const n=(90-e)*Math.PI/180,i=(s+180)*Math.PI/180;return new z(-t*Math.sin(n)*Math.cos(i),t*Math.cos(n),t*Math.sin(n)*Math.sin(i))}function Bl(s,e,t,n,i){const r=[[0,0],[.004,.012],[.011,.035],[.016,.048],[.017,.055],[.014,.064],[.008,.07],[0,.073]],o=new $a(r.map(([l,c])=>new Se(l*s,c*s)),20),a=new nt(o,new nn({color:e,transparent:!0,opacity:.65,depthWrite:!1}));return a.position.copy(Nn(t,n,i)),a.quaternion.setFromUnitVectors(new z(0,1,0),a.position.clone().normalize()),a}function Za(s,e,t,{researchEnabled:n=!1,atmosphereEnabled:i=!0,detailHost:r=null,onSelect:o=()=>{}}={}){var _e,We,Ze,tt,Ie;const a=new an;s.add(a);let l=!0;const c=new AbortController,u=r?null:new Tt().load(`${Ft}Texture_planets/Earth-clouds.png`),d=u&&new nt(new bt(e*1.15,96,48),new nn({map:u,transparent:!0,opacity:.78,depthWrite:!1}));d&&(d.visible=i,a.add(d));const h=new nt(new bt(e*(r?1.145:1.12),48,24),new Qt({vertexShader:"varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:r?`
            varying vec3 n;
            varying vec3 v;
            void main(){
                float incidence=dot(normalize(n),normalize(v));
                float impact=sqrt(max(0.,1.-incidence*incidence));
                float inner=smoothstep(.81,.95,impact);
                float outer=1.-smoothstep(.94,1.,impact);
                gl_FragColor=vec4(.22,.57,1.,.26*inner*outer);
            }`:"varying vec3 n; varying vec3 v; void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),3.);gl_FragColor=vec4(.18,.55,1.,rim*.45);}",transparent:!0,depthWrite:!1,side:Gt,blending:bn}));h.visible=!r&&i,a.add(h);const m=e*1.148,v=new Qt({transparent:!0,depthWrite:!1,uniforms:{cloudMap:{value:null},density:{value:.9},eye:{value:new z},outerRadius:{value:m}},vertexShader:`varying vec3 shellPoint;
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
            }`}),p=new nt(new bt(m,96,64),v);p.visible=!1,p.renderOrder=1,p.onBeforeRender=(A,H,ae)=>{ae.getWorldPosition(v.uniforms.eye.value),p.worldToLocal(v.uniforms.eye.value)},a.add(p);let f=null;function b(A){f=A,v.uniforms.cloudMap.value=A}function x(A){v.uniforms.density.value=A}const g=["04","06","08","10","12"],_=new Map;let w=4,S=0,L=!1,y=0,M,C,R,F;function D(){clearTimeout(R),F==null||F.abort()}async function I(){D();const A=new AbortController;F=A;const H=setTimeout(()=>A.abort(),25e3),ae=t.querySelector(".weather-status"),J=()=>l&&F===A;(!M||!ae.textContent.startsWith("Latest available"))&&(ae.textContent="Finding latest satellite imagery…");try{const we=await qg(A.signal);if(we!==C){const Ae=await Xg(we,A.signal);if(!J()||A.signal.aborted){Ae.dispose();return}M==null||M.dispose(),M=Ae,C=we}if(!J()||A.signal.aborted)return;b(M),p.visible=!0,Ve()&&xe(),ae.textContent=`Latest available · ${C.replace("T"," ").replace(":00Z"," UTC")}${M.userData.meteosat?" · Meteosat gap fill":""}`}catch{if(!J())return;ae.textContent=C?`Refresh unavailable. Last loaded: ${C.replace("T"," ").replace(":00Z"," UTC")}`:"Latest imagery unavailable. Try the archive."}finally{clearTimeout(H),J()&&(R=setTimeout(I,10*60*1e3))}}function O(){D(),F=null,++y,j(!1);const A=t.querySelector("[data-weather-mode]").value==="latest";t.querySelector("[data-weather-archive]").hidden=A,A?(p.visible=!!M,M&&b(M),I()):(p.visible=!1,q(w))}function q(A){w=A;const H=++y,ae=t.querySelector(".weather-status"),J=`9 Dec 2026 · ${g[A]}:00 UTC`;function we(He){!l||H!==y||!t.querySelector('[data-layer="weather"]').checked||(b(He),p.visible=!0,t.querySelector("[data-weather-time]").value=String(A),Ve()&&xe(),ae.textContent=J)}const Ae=g[A];if(_.has(Ae)){we(_.get(Ae));return}ae.textContent=`Loading ${J}…`,new Tt().load(`${Ft}data/weather/ir-${Ae}.webp`,He=>{if(!l){He.dispose();return}const lt=_.get(Ae);lt?He.dispose():_.set(Ae,He),we(lt||He)},void 0,()=>{l&&H===y&&(ae.textContent="Satellite frame unavailable.")})}function j(A){L=A,S=0;const H=t.querySelector("[data-weather-play]");H&&(H.textContent=A?"Pause playback":"Play weather",H.setAttribute("aria-pressed",String(A)))}const W=r?[{key:"volcanoes",epoch:"Holocene",icon:"▲",color:"#ff742e",file:"earth-volcanoes.json"},{key:"pleistocene-volcanoes",epoch:"Pleistocene",icon:"◆",color:"#c4a4ff",file:"earth-volcanoes-pleistocene.json"}].map(A=>({...A,group:new an,entries:[]})):[];for(const{group:A}of W)A.visible=!1,a.add(A);function te({entries:A,points:H}){const ae=A.map(({lon:J,lat:we})=>Nn(J,we,Ct(J,we)+e*.009));H.geometry.dispose(),H.geometry=new _t().setFromPoints(ae)}async function se(A){if(A.points||A.loading)return;A.loading=!0;const H=A.controls.querySelector('[role="status"]');H.textContent="Loading volcanoes…";try{const ae=await fetch(`${Ft}data/${A.file}`,{signal:c.signal});if(!ae.ok)throw new Error("Unavailable");const J=await ae.json();if(!l)return;A.entries=J;const we=document.createElement("canvas");we.width=we.height=32;const Ae=we.getContext("2d");Ae.beginPath(),Ae.moveTo(16,3),A.icon==="◆"?(Ae.lineTo(29,16),Ae.lineTo(16,29),Ae.lineTo(3,16)):(Ae.lineTo(29,27),Ae.lineTo(3,27)),Ae.closePath(),Ae.fillStyle=A.color,Ae.fill(),Ae.strokeStyle="#fff2c4",Ae.lineWidth=2,Ae.stroke(),A.texture=new ys(we),A.points=new oa(new _t,new ss({map:A.texture,size:10,sizeAttenuation:!1,alphaTest:.45})),te(A),A.group.add(A.points);const He=A.select;A.entries.forEach((lt,ht)=>He.add(new Option(`${lt.name} · ${lt.country}`,String(ht)))),He.disabled=!1,H.textContent=`${A.entries.length.toLocaleString()} catalogue entries. Click a marker or choose a name below.`}catch(ae){ae.name!=="AbortError"&&(H.textContent="Could not load volcanoes. Switch off and on to retry.")}finally{A.loading=!1}}function N(A,H){const ae=A.entries[H];if(!ae||!r)return;Ye(),Q="volcano",Ne.querySelector(".global-paper-list").hidden=!0;const J=Ne.querySelector(".research-detail"),we=document.createElement("h4");we.textContent=ae.name;const Ae=document.createElement("p");Ae.textContent=[A.epoch,ae.country,ae.type].filter(Boolean).join(" · ");const He=document.createElement("a");He.href=`https://volcano.si.edu/volcano.cfm?vn=${ae.id}`,He.target="_blank",He.rel="noopener",He.textContent="Smithsonian volcano profile ↗",J.replaceChildren(we,Ae,He),A.select.value=String(H),o()}function V(A,H,ae,J){const we=W.filter(dn=>dn.group.visible&&dn.points);if(!we.length)return!1;const Ae=new z,He=new z,lt=new z,ht=s.getWorldPosition(new z),Et=A.getWorldPosition(new z);let Lt=8,Rt;for(const dn of we){const qi=dn.points.geometry.attributes.position;for(let Hn=0;Hn<qi.count;Hn++){if(He.fromBufferAttribute(qi,Hn).applyMatrix4(dn.points.matrixWorld),lt.copy(He).sub(ht).dot(Et)-lt.dot(He)<=0||(Ae.copy(He).project(A),Ae.z<-1||Ae.z>1))continue;const _r=Math.hypot(H.left+(Ae.x+1)*H.width/2-ae,H.top+(1-Ae.y)*H.height/2-J);_r<Lt&&(Lt=_r,Rt={layer:dn,index:Hn})}}return Rt?(N(Rt.layer,Rt.index),!0):!1}function K(A,H,ae,J=!1){return new Qt({transparent:!0,depthWrite:!1,uniforms:{iceMap:{value:A},terrain:{value:s.material.displacementMap},terrainScale:{value:s.material.displacementScale},iceLift:{value:H},opacity:{value:ae},sea:{value:J}},vertexShader:`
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
        `})}let le,he,B,ge,fe;const Me=Date.UTC(2026,11,10,6),de=A=>new Date(A).toISOString().slice(0,16).replace("T"," ")+" UTC";function Ve(){return t.querySelector('[data-layer="weather"]').checked?t.querySelector("[data-weather-wind]").checked:t.querySelector('[data-layer="wind"]').checked}function ie(){return t.querySelector('[data-layer="weather"]').checked?t.querySelector("[data-weather-mode]").value==="archive"?Date.UTC(2026,11,9,Number(g[w])):Date.parse(C)||Date.now():Date.now()}function ne(){he==null||he.controller.abort(),he=null,clearTimeout(B)}function ye(A,H){le||(le=Bg(e),a.add(le.mesh)),ge!==A&&le.setField(A),ge=A,fe=H,le.mesh.visible=!0}function Oe(){const A=Ve();t.querySelector(".wind-controls").hidden=!A,t.querySelector("[data-standalone-wind]").hidden=t.querySelector('[data-layer="weather"]').checked,le&&(le.mesh.visible=A),A?xe():ne()}async function xe(){const A=ie(),H=Math.round(A/108e5);if((he==null?void 0:he.period)===H)return;ne();const ae=new AbortController,J={period:H,controller:ae};he=J;const we=AbortSignal.any([ae.signal,AbortSignal.timeout(18e3)]),Ae=t.querySelector(".wind-status");ge||(Ae.textContent="Finding NOAA wind data…");const He=()=>l&&he===J;try{const{buffer:lt,valid:ht,cycle:Et,lead:Lt}=await Ug(A,we);if(!He())return;const Rt=Lt?`GFS forecast · Valid ${de(ht)} · ${Lt} h from ${de(Et)}`:`GFS analysis · ${de(ht)}`;ye(lt,Rt),Ae.textContent=Rt}catch{if(!He())return;if(!ge)try{const lt=await fetch(`${Ft}data/earth-wind-gfs.bin`,{signal:ae.signal});if(!lt.ok)throw new Error("Bundled wind unavailable");const ht=await lt.arrayBuffer();if(!He())return;ye(ht,`Saved GFS analysis · ${de(Me)}`)}catch{if(!He())return}Ae.textContent=fe?`Wind refresh unavailable · ${fe}`:"Wind data unavailable. Retrying automatically."}finally{He()&&(he=null,B=setTimeout(xe,10*60*1e3))}}let Fe,Re,ke,ve;const Ee="https://raw.githubusercontent.com/Minerallo/website_MP/ocean-data/ocean-currents.gz",P=Date.UTC(2026,11,9,12);function E(){clearTimeout(ke),Re==null||Re.abort(),Re=null}function Y(A,H){if(Fe)H!==ve&&Fe.setField(A);else{const ae=Gg(e);ae.setField(A),Fe=ae,a.add(Fe.mesh)}ve=H,Fe.mesh.visible=!0}function ue(A){const H=t.querySelector(".ocean-controls");H.hidden=!A,Fe&&(Fe.mesh.visible=A),A?ce():E()}async function ce(){E();const A=new AbortController;Re=A;const H=()=>l&&Re===A,ae=t.querySelector('.ocean-controls [role="status"]');Fe||(ae.textContent="Finding latest HYCOM surface currents…");try{const J=await fetch(Ee,{cache:"no-cache",signal:AbortSignal.any([A.signal,AbortSignal.timeout(12e3)])});if(!J.ok||!J.body)throw new Error("Ocean feed unavailable");const we=J.body.pipeThrough(new DecompressionStream("gzip")),Ae=new Uint8Array(await new Response(we).arrayBuffer()),He=Ae.indexOf(10);if(He<1||He>256||Ae.length-He-1!==720*361*4)throw new Error("Invalid ocean field");const{time:lt}=JSON.parse(new TextDecoder().decode(Ae.subarray(0,He))),ht=Date.parse(lt);if(!Number.isFinite(ht)||ht<P||ht>Date.now()+3*36e5)throw new Error("Invalid ocean timestamp");if(!H())return;(!ve||ht>ve)&&Y(Ae.slice(He+1).buffer,ht);const Et=Date.now()-ve;ae.textContent=`${Et>2*864e5?"Last available":"Latest"} HYCOM · ${de(ve)}`}catch{if(!H())return;if(!Fe)try{const J=await fetch(`${Ft}data/earth-ocean-hycom.bin`,{signal:AbortSignal.any([A.signal,AbortSignal.timeout(1e4)])});if(!J.ok)throw new Error("Saved ocean field unavailable");const we=await J.arrayBuffer();if(!H())return;Y(we,P)}catch{if(!H())return}ae.textContent=Fe?`Refresh unavailable · Showing HYCOM from ${de(ve)}`:"Ocean currents unavailable. Retrying automatically."}finally{H()&&(ke=setTimeout(ce,10*60*1e3))}}let pe,k,re,X,Le,be,Te;function Ue(){clearTimeout(be),Te==null||Te.abort(),Te=null}async function ze(){Ue();const A=new AbortController;Te=A;const H=t.querySelector(".sea-ice-status"),ae=AbortSignal.any([A.signal,AbortSignal.timeout(25e3)]);re||(H.textContent="Finding latest sea-ice analysis…");try{const{date:J,texture:we}=await Wg(Le,ae);if(!l||Te!==A){we==null||we.dispose();return}we&&(X==null||X.dispose(),X=we,Le=J,re?re.material.uniforms.iceMap.value=we:(re=new nt(s.geometry,K(we,e*.006,oe?.43:.76,!0)),a.add(re))),re.visible=!0,H.textContent=`Latest daily analysis · ${Le} UTC`}catch{if(!l||Te!==A)return;H.textContent=Le?`Refresh unavailable. Last loaded: ${Le} UTC`:"Sea-ice imagery unavailable. Toggle to retry."}finally{l&&Te===A&&(be=setTimeout(ze,60*60*1e3))}}function $e(A){if(A&&!pe){const H=t.querySelector(".ice-status");k=new Tt().load(`${Ft}data/earth-land-ice.png`,()=>{l&&(H.textContent="")},void 0,()=>{l&&(k.dispose(),a.remove(pe),pe.material.dispose(),pe=null,H.textContent="Could not load land ice. Switch off and on to retry.")});const J=K(k,e*.023,oe?.44:.65);pe=new nt(s.geometry,J),pe.renderOrder=0,a.add(pe)}pe&&(pe.visible=A)}let Qe,mt,U,ee,me=!1;function Ce(){if(!U)return;const A=[];for(const J of U){let we=null;for(const[Ae,He]of J){const lt=Nn(Ae,He,Ct(Ae,He)+e*.003);we&&A.push(we.x,we.y,we.z,lt.x,lt.y,lt.z),we=lt}}const H=new Da().setPositions(A);if(ee){ee.geometry.dispose(),ee.geometry=H;return}const ae=new Ia({color:16740813,linewidth:1.5});ee=new Nl(H,ae),ee.onBeforeRender=J=>J.getSize(ae.resolution),a.add(ee)}function Be(A){if(A&&!Qe){mt=new Tt().load(`${Ft}data/earth-lithology.png`,void 0,void 0,()=>{l&&(t.querySelector(".lithology-status").textContent="The geology texture could not load.")});const H=new Kn({map:mt,transparent:!0,opacity:oe?.35:.83,depthWrite:!1,displacementMap:s.material.displacementMap,displacementScale:s.material.displacementScale??0,displacementBias:s.material.displacementBias??0,shininess:0,polygonOffset:!0,polygonOffsetFactor:-1});Qe=new nt(s.geometry.clone(),H),Qe.scale.setScalar(1.002),Qe.renderOrder=-1,a.add(Qe)}Qe&&(Qe.visible=A)}async function Je(A){if(ee){ee.visible=A;return}if(!A||me)return;me=!0;const H=t.querySelector(".fault-status");H.textContent="Loading mapped faults…";try{const ae=await fetch(`${Ft}data/earth-active-faults.json`,{signal:c.signal});if(!ae.ok)throw new Error("Unavailable");const J=await ae.json();if(!l)return;U=J,Ce(),ee.visible=t.querySelector('[data-layer="faults"]').checked,H.textContent=`${U.length.toLocaleString()} mapped traces. Coverage varies by region.`}catch(ae){ae.name!=="AbortError"&&(H.textContent="Could not load faults. Switch off and on to retry.")}finally{me=!1}}const ut=new an;ut.visible=!1,a.add(ut);const vt={subduction:!0,transform:!0,divergent:!0,convergent:!0},Mt=new an;Mt.visible=!1,a.add(Mt);let ot=[],Pt=0,Ct=()=>e*1.075;function en(){for(const H of[...Mt.children])Mt.remove(H),H.geometry.dispose(),H.material.dispose();const A=[[],[],[]];for(const H of ot){const[ae,J,we]=H.geometry.coordinates;A[we<70?0:we<300?1:2].push(Nn(ae,J,Ct(ae,J)+e*.008))}A.forEach((H,ae)=>{H.length&&Mt.add(new oa(new _t().setFromPoints(H),new ss({color:[16765286,16743531,12423935][ae],size:5,sizeAttenuation:!1})))})}const Mn=new an;Mn.visible=n,a.add(Mn);const Ke=Xn.map((A,H)=>{const ae=Bl(e,A.kind.startsWith("Regional")?16765286:14263807,A.lon,A.lat,e*1.004);return ae.userData.region=H,Mn.add(ae),ae}),at=new an;at.visible=!!r,a.add(at);const T={"Invited talk":16745415,Conference:4446704,Teaching:8449433},$=r?Xr.map(A=>{const H=Bl(e*.85,T[A.type],A.lon,A.lat,e*1.004);return at.add(H),H}):[];let Q="research";const G=A=>A.startsWith("https://")?A:`${Ft}${A}`,Z=A=>`<ul>${A.map(([H,ae])=>`<li><a href="${G(ae)}" target="_blank" rel="noopener noreferrer">${H} ↗</a></li>`).join("")}</ul>`;function Pe(A){Q="event",Ne.querySelector(".global-paper-list").hidden=!0;const H=Xr[A];t.querySelector("[data-event]").value=String(A),o(),Ne.querySelector(".research-detail").innerHTML=`<h4>${H.city}</h4><p><strong>${H.type} · ${H.date}</strong></p><h4>${H.title}</h4><figure class="earth-event-photo"><a href="${G(H.image)}" target="_blank" rel="noopener noreferrer" aria-label="Enlarge event image"><img src="${G(H.image)}" alt="${H.title}" loading="lazy"></a><figcaption>${H.credit}</figcaption></figure><p>${H.text}</p>${Z(H.links)}${H.upcoming?`<hr><h4>${H.upcoming.title}</h4><p>${H.upcoming.text}</p>${Z(H.upcoming.links)}`:""}`,$.forEach((ae,J)=>ae.scale.setScalar(J===A?1.6:1)),Ke.forEach(ae=>ae.scale.setScalar(1))}const Ge=A=>{const[H,ae,J]=Ul[A],we=Kg[A];return`<li><a href="https://doi.org/${J}" target="_blank" rel="noopener">${H} — ${ae} ↗</a>${we?`<p><a href="${we.url}" target="_blank" rel="noopener">▶ ${we.count} supplementary movies (${we.format}) · publisher ↗</a><small>Open the article’s Supplementary / Supporting Information section. These are the paper’s model experiments, not necessarily site-specific simulations.</small></p>`:""}</li>`},et=[["d9b57b","Unconsolidated sediment"],["ec7059","Mafic volcanic"],["f0d68a","Siliciclastic sedimentary"],["ad78a8","Mafic plutonic"],["c5a276","Mixed sedimentary"],["69bbaf","Carbonate sedimentary"],["dc677b","Felsic volcanic"],["a19ada","Metamorphic"],["a96aaa","Felsic plutonic"],["f19665","Intermediate volcanic"],["77a8ce","Water bodies"],["fb9679","Pyroclastic"],["947baa","Intermediate plutonic"],["8fd5c9","Evaporites"],["d3edf7","Ice and glaciers"]];t.innerHTML=`<h3>Map overlays</h3>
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
          <ul class="lithology-legend">${et.map(([A,H])=>`<li><span aria-hidden="true" style="background:#${A}"></span>${H}</li>`).join("")}</ul>
        </details>
        <small><a href="https://doi.org/10.1594/PANGAEA.788537" target="_blank" rel="noopener">GLiM · Hartmann &amp; Moosdorf (2012)</a> · CC BY 3.0</small>
        <small class="lithology-status" role="status"></small>
      </div>
      <label><input type="checkbox" data-layer="faults"> <span style="color:#ff71cd">━</span> Mapped active faults</label>
      <div class="fault-controls" hidden>
        <small class="fault-status" role="status"></small>
        <small><a href="https://github.com/GEMScienceTools/gem-global-active-faults" target="_blank" rel="noopener">GEM Global Active Faults Database</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a></small>
      </div>`:""}

      ${W.map(({key:A,epoch:H,icon:ae,color:J})=>`<label><input type="checkbox" data-layer="${A}"> <span style="color:${J}" aria-hidden="true">${ae}</span> ${H} volcanoes</label>
      <div class="volcano-controls" data-volcano-controls="${A}" hidden>
        <small role="status"></small>
        <label>Choose a ${H} volcano <select disabled><option value="">Choose a volcano</option></select></label>
        <small><a href="https://doi.org/10.5479/si.GVP.VOTW5-2026.5.4" target="_blank" rel="noopener">Smithsonian Global Volcanism Program</a> · catalogue locations</small>
      </div>`).join("")}
      ${r?"":`<label><input type="checkbox" data-layer="air" ${i?"checked":""}> Clouds & atmosphere</label>`}
      ${r?`<label><input type="checkbox" data-layer="weather"> Satellite weather · infrared</label>
      <div class="weather-controls" hidden>
        <label><input type="checkbox" data-weather-wind checked> Show wind streamlines</label>
        <label><input type="checkbox" data-weather-atmosphere checked> Atmospheric glow</label>
        <small>Latest combines GOES East, GOES West and Himawari with Meteosat where available. Polar gaps remain. Brighter areas often indicate colder cloud tops. Cloud depth is illustrative. Latest checks every 10 minutes.</small>
        <label>Weather source <select data-weather-mode><option value="latest">Latest satellite imagery</option><option value="archive">Archived playback · 9 Dec 2026</option></select></label>
        <div data-weather-archive hidden><label>Observation time <select data-weather-time>${g.map((A,H)=>`<option value="${H}" ${H===4?"selected":""}>${A}:00 UTC</option>`).join("")}</select></label>
        <button type="button" data-weather-play aria-pressed="false">Play weather</button></div>
        <label>Satellite opacity <input type="range" data-weather-opacity min=".15" max="1" step=".05" value=".9"></label>
        <small class="weather-status" role="status"></small>
        <small><a href="https://worldview.earthdata.nasa.gov/" target="_blank" rel="noopener">Browse current imagery in NASA Worldview ↗</a></small>
      </div>`:""}
      ${r?`<label data-standalone-wind><input type="checkbox" data-layer="wind"> Wind · animated streamlines</label>
      <div class="wind-controls" hidden>
        <small class="wind-status" role="status"></small>
        <small>Wind speed · solid trails · m/s</small>
        <div class="wind-legend" style="--wind-gradient:linear-gradient(90deg,${os.map(([,A])=>A).join(",")})">
           ${os.map(([A],H)=>`<span>${A}${H===os.length-1?"+":""}</span>`).join("")}
        </div>
        <small>Model winds 10 m above the surface. Wind is updated to the model time closest to the satellite image when available. Motion is sped up.</small>
        <small><a href="https://www.nco.ncep.noaa.gov/pmb/products/gfs/nomads/" target="_blank" rel="noopener">NOAA Global Forecast System ↗</a></small>
      </div>`:""}
      ${r?`<label><input type="checkbox" data-layer="ocean"> Ocean currents · animated streamlines</label>
      <div class="ocean-controls" hidden>
        <small role="status"></small>
        <small>Surface current speed · m/s</small>
        <div class="wind-legend" style="--wind-gradient:linear-gradient(90deg,${ls.map(([,A])=>A).join(",")})">
          ${ls.map(([A],H)=>`<span>${A}${H===ls.length-1?"+":""}</span>`).join("")}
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
      ${r?`<label><input type="checkbox" data-layer="events" checked> Talks, conferences & teaching</label><div class="science-events"><p><span style="color:#ff83c7">● Invited talks</span> · <span style="color:#43d9f0">● Conferences</span> · <span style="color:#80ed99">● Teaching</span></p><label>Event city <select data-event>${Xr.map((A,H)=>`<option value="${H}">${A.city}</option>`).join("")}</select></label><button type="button" data-open-event>Open event details</button><small>City-centre markers. Nearby cities may overlap: use the list to select Berlin or Potsdam.</small></div>`:""}

      <p class="science-status" role="status"></p>
      <div class="science-sites" ${n?"":"hidden"}>
        <p class="layer-hint">${Xn.length} locations · ${Object.keys(Ul).length} papers</p>
        <label>Research region <select data-region>${Xn.map((A,H)=>`<option value="${H}">${A.name}</option>`).join("")}</select></label>
        <div class="research-detail" aria-live="polite"></div>
        <details class="layer-help"><summary>About these markers</summary><small>Approximate region centres, not simulation domains or fieldwork sites. Gold: regional studies. Purple: model applications or natural comparisons.</small></details>
        <details class="global-paper-list"><summary>Global & process models · 6 papers</summary><ul>${Jg.map(([A,H])=>Ge(A).replace("</li>",`<small>${H} · no unique surface location</small></li>`)).join("")}</ul></details>
      </div>
      <details class="layer-help"><summary>Data sources & credits</summary><small>Cloud animation and relief are illustrative, not live weather. <a href="https://github.com/mrdoob/three.js/tree/master/examples/textures/planets" target="_blank" rel="noopener">Cloud texture: Three.js examples</a>. Boundaries: <a href="https://github.com/fraxen/tectonicplates" target="_blank" rel="noopener">PB2002, Bird (2003); H. Ahlenius/Nordpil, ODC-By</a>. Earthquakes: <a href="https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php" target="_blank" rel="noopener">USGS earthquake catalogue</a>: dated one-year snapshot or recent 30-day feed. Symbols show epicentres; colour indicates depth, not rupture size.</small></details>`;const Ne=r||t;if(r){r.append(t.querySelector(".research-detail")),r.append(t.querySelector(".global-paper-list"));const A=document.createElement("button");A.type="button",A.textContent="Open papers & videos",A.onclick=()=>qe(Number(t.querySelector("[data-region]").value)),t.querySelector(".science-sites").append(A)}const je=t.querySelector(".science-status"),Xe={plates:!1,quakes:!1};r&&(t.querySelector("[data-event]").onchange=A=>Pe(Number(A.target.value)),t.querySelector("[data-open-event]").onclick=()=>Pe(Number(t.querySelector("[data-event]").value)));function qe(A=0,H=!0){Q="research",Ne.querySelector(".global-paper-list").hidden=!1,$.forEach(J=>J.scale.setScalar(1));const ae=Xn[A];if(H&&o(),t.querySelector("[data-region]").value=String(A),Ne.querySelector(".research-detail").innerHTML=`<h4>${ae.name}</h4><p>${ae.kind} · ${ae.note}</p><ul>${ae.papers.map(Ge).join("")}</ul>${ae.video?`<div class="research-video-player"></div><p><a href="https://www.youtube.com/watch?v=${ae.video.id}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></p>`:""}`,ae.video){const J=Ne.querySelector(".research-video-player"),we=()=>{const Ae=document.createElement("iframe");Ae.src=`https://www.youtube-nocookie.com/embed/${ae.video.id}?autoplay=1`,Ae.title=ae.video.title,Ae.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",Ae.allowFullscreen=!0,J.replaceChildren(Ae)};{const Ae=document.createElement("button");Ae.type="button",Ae.textContent=`▶ Play ${ae.video.title}`,Ae.onclick=we,J.append(Ae)}}Ke.forEach((J,we)=>J.scale.setScalar(we===A?1.6:1))}for(const A of W)A.controls=t.querySelector(`[data-volcano-controls="${A.key}"]`),A.select=A.controls.querySelector("select"),A.select.addEventListener("change",H=>{H.target.value!==""&&N(A,Number(H.target.value))});t.querySelector("[data-region]").onchange=A=>qe(Number(A.target.value)),qe(0,!1);async function it(){const A=++Pt,H=t.querySelector("[data-quake-period]").value,ae=t.querySelector(".quake-status");ae.textContent="Loading earthquakes…",ot=[],en();try{const J=await fetch(H==="year"?`${Ft}data/earthquakes-year.json`:"https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_month.geojson",{signal:c.signal});if(!J.ok)throw new Error("Unavailable");const we=await J.json();if(!l||A!==Pt)return;ot=we.features.filter(Ae=>{var He;return((He=Ae.geometry)==null?void 0:He.type)==="Point"}),en(),ae.textContent=`${ot.length.toLocaleString()} earthquakes · M4.5+ · ${H==="year"?"USGS snapshot, 10 Dec 2025–9 Dec 2026 (not live)":"USGS past 30 days; feed updated "+new Date(we.metadata.generated).toISOString().slice(0,16).replace("T"," ")+" UTC"}.`}catch(J){J.name!=="AbortError"&&A===Pt&&(ae.textContent="Could not load this catalogue. Select the one-year snapshot or toggle Earthquakes off and on to retry.")}}t.querySelector("[data-quake-period]").onchange=it;async function dt(A){if(!Xe[A]){Xe[A]=!0,je.textContent=`Loading ${A==="plates"?"plate boundaries":"USGS earthquakes"}…`;try{const H=await fetch(A==="plates"?`${Ft}data/plate-boundary-steps.json`:"https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_month.geojson",{signal:c.signal});if(!H.ok)throw new Error("Unavailable");const ae=await H.json();if(!l)return;if(A==="plates"){const J={SUB:"subduction",OTF:"transform",CTF:"transform",OSR:"divergent",CRB:"divergent",OCB:"convergent",CCB:"convergent"},we={subduction:16739179,transform:16765286,divergent:5629951,convergent:16755824},Ae=Object.fromEntries(Object.keys(we).map(He=>[He,[]]));for(const He of ae.features){const lt=Ae[J[He.properties.STEPCLASS]];if(!lt)continue;const ht=He.geometry.coordinates;for(let Et=1;Et<ht.length;Et++)for(const[Lt,Rt]of[ht[Et-1],ht[Et]])lt.push(...Nn(Lt,Rt,e*1.07).toArray())}for(const[He,lt]of Object.entries(Ae)){const ht=new Da;ht.setPositions(lt);const Et=new Ia({color:we[He],linewidth:3}),Lt=new Nl(ht,Et);Lt.userData.boundaryType=He,Lt.visible=vt[He],Lt.onBeforeRender=Rt=>Rt.getSize(Et.resolution),ut.add(Lt)}je.textContent="PB2002: red subduction; yellow transform faults; cyan ridges and rifts; orange other convergent boundaries."}else{const J=ae.features.filter(Ae=>{var He;return((He=Ae.geometry)==null?void 0:He.type)==="Point"}).map(Ae=>Nn(Ae.geometry.coordinates[0],Ae.geometry.coordinates[1],e*1.08));Mt.add(new oa(new _t().setFromPoints(J),new ss({color:16750677,size:4,sizeAttenuation:!1})));const we=new Date(ae.metadata.generated);je.textContent=`${J.length} M4.5+ earthquakes · USGS rolling 30-day feed ending ${we.toISOString().slice(0,10)}. Retrieved ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC. Reload this view to refresh.`}}catch(H){H.name!=="AbortError"&&(Xe[A]=!1,je.textContent="This layer could not load. Toggle it off and on to retry; the globe still works.")}}}(_e=t.querySelector("[data-weather-mode]"))==null||_e.addEventListener("change",()=>{O(),Ve()&&xe()}),(We=t.querySelector("[data-weather-wind]"))==null||We.addEventListener("change",Oe),(Ze=t.querySelector("[data-weather-time]"))==null||Ze.addEventListener("change",A=>{j(!1),q(Number(A.target.value))}),(tt=t.querySelector("[data-weather-opacity]"))==null||tt.addEventListener("input",A=>{x(Number(A.target.value))}),(Ie=t.querySelector("[data-weather-play]"))==null||Ie.addEventListener("click",()=>j(!L));const ft=t.querySelector('[data-layer="weather"]'),gt=t.querySelector("[data-weather-atmosphere]");function rt(){h.visible=ft.checked&&gt.checked}gt==null||gt.addEventListener("change",rt),t.onchange=A=>{const H=A.target.dataset.boundary;if(Object.hasOwn(vt,H)){vt[H]=A.target.checked,ut.children.filter(Ae=>Ae.userData.boundaryType===H).forEach(Ae=>{Ae.visible=A.target.checked});return}const ae=A.target.dataset.layer,J=A.target.checked,we=W.find(Ae=>Ae.key===ae);we&&(we.group.visible=J,we.controls.hidden=!J,J&&se(we)),ae==="wind"&&Oe(),ae==="ocean"&&ue(J),ae==="sea-ice"&&(t.querySelector(".sea-ice-controls").hidden=!J,re&&(re.visible=J),J?ze():Ue()),ae==="ice"&&(t.querySelector(".ice-controls").hidden=!J,$e(J)),ae==="lithology"&&(t.querySelector(".lithology-controls").hidden=!J,Be(J)),ae==="faults"&&(t.querySelector(".fault-controls").hidden=!J,Je(J)),ae==="events"&&(at.visible=J,t.querySelector(".science-events").hidden=!J),ae==="weather"&&(p.visible=J&&f!==null,rt(),t.querySelector(".weather-controls").hidden=!J,Oe(),J?O():(++y,D(),F=null,j(!1))),ae==="air"&&d&&(d.visible=J,h.visible=J),ae==="plates"&&(ut.visible=J,t.querySelector(".plate-legend").hidden=!J,J&&dt("plates")),ae==="quakes"&&(Mt.visible=J,t.querySelector(".quake-controls").hidden=!J,J&&it()),ae==="sites"&&(Mn.visible=J,t.querySelector(".science-sites").hidden=!J,Q==="research"&&qe(Number(t.querySelector("[data-region]").value),!1))};function Ye(){Q==="research"&&qe(Number(t.querySelector("[data-region]").value),!1)}let oe=!1;return{pickVolcano:V,setMantleView(A){oe=A,Qe&&(Qe.material.opacity=A?.35:.83),pe&&(pe.material.uniforms.opacity.value=A?.44:.65),re&&(re.material.uniforms.opacity.value=A?.43:.76)},alignSurface(A,H,ae){const J=A.image;if(!J)return;const we=document.createElement("canvas");we.width=J.width,we.height=J.height;const Ae=we.getContext("2d",{willReadFrequently:!0});Ae.drawImage(J,0,0);const He=Ae.getImageData(0,0,J.width,J.height).data;Ct=(lt,ht)=>{const Et=Math.max(0,Math.min(J.width-1,Math.floor((lt+180)/360*J.width))),Lt=Math.max(0,Math.min(J.height-1,Math.floor((90-ht)/180*J.height)));return H+ae*He[(Lt*J.width+Et)*4]/255},ot.length&&en(),U&&Ce();for(const lt of W)lt.points&&te(lt);[...Xn,...r?Xr:[]].forEach((lt,ht)=>{const Et=Math.min(J.width-1,Math.floor((lt.lon+180)/360*J.width)),Lt=Math.min(J.height-1,Math.floor((90-lt.lat)/180*J.height)),Rt=Ae.getImageData(Et,Lt,1,1).data[0]/255;(ht<Xn.length?Ke[ht]:$[ht-Xn.length]).position.copy(Nn(lt.lon,lt.lat,H+ae*Rt+e*.003))})},sites:[...Ke.map((A,H)=>({marker:A,openSite:()=>qe(H)})),...$.map((A,H)=>({marker:A,openSite:()=>Pe(H)}))],openSite:qe,stopMedia:Ye,update(A){le==null||le.update(A),Fe==null||Fe.update(A),d!=null&&d.visible&&(d.rotation.y+=A*.025),p.visible&&L&&(S+=A,S>=1.25&&(S=0,q((w+1)%g.length)))},dispose(){l=!1,c.abort(),ne(),E(),D(),Ue(),X==null||X.dispose(),M==null||M.dispose(),s.remove(a),a.traverse(A=>{var H,ae;A.geometry!==s.geometry&&((H=A.geometry)==null||H.dispose()),(ae=A.material)==null||ae.dispose()}),u==null||u.dispose(),_.forEach(A=>A.dispose()),mt==null||mt.dispose(),k==null||k.dispose(),W.forEach(A=>{var H;return(H=A.texture)==null?void 0:H.dispose()}),t.remove()}}}function Qg(s,e){const t=document.activeElement,n=document.createElement("dialog");n.className="science-image-viewer",n.setAttribute("aria-label",e),n.innerHTML=`<header><h2></h2><button type="button" data-close aria-label="Close enlarged image">Close ×</button></header>
      <nav aria-label="Image zoom controls"><button type="button" data-minus aria-label="Zoom out">−</button><output aria-live="polite">100%</output><button type="button" data-plus aria-label="Zoom in">+</button><button type="button" data-fit>Fit image</button><a target="_blank" rel="noopener">Open original ↗</a></nav>
      <p>Zoom in, then scroll horizontally or vertically to explore. Press Escape to close.</p>
      <div class="science-image-scroll"><img></div>`,n.querySelector("h2").textContent=e;const i=n.querySelector("img");i.src=s,i.alt=e,n.querySelector("a").href=s;let r=1;const o=()=>{i.style.width=`${r*100}%`,n.querySelector("output").textContent=`${Math.round(r*100)}%`,n.querySelector("[data-minus]").disabled=r<=1,n.querySelector("[data-plus]").disabled=r>=4};n.querySelector("[data-minus]").onclick=()=>{r=Math.max(1,r-.5),o()},n.querySelector("[data-plus]").onclick=()=>{r=Math.min(4,r+.5),o()},n.querySelector("[data-fit]").onclick=()=>{r=1,o(),n.querySelector(".science-image-scroll").scrollTo(0,0)};const a=()=>{n.close(),n.remove(),t!=null&&t.isConnected&&t.focus()};return n.querySelector("[data-close]").onclick=a,n.addEventListener("cancel",l=>{l.preventDefault(),a()}),document.body.append(n),o(),n.showModal(),a}function Dc(s,e,t,{structureHost:n}={}){let i=null;const r=new an;s.add(r);const o=new nt(new bt(e*.035,12,8),new nn({color:16765286}));o.position.copy(Nn(194.6,.5,e*1.035)),r.add(o),o.visible=!1;const a=new Qt({uniforms:{opacity:{value:.85},time:{value:0}},transparent:!0,depthWrite:!1,vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p; uniform float opacity; uniform float time;
        void main(){vec3 n=normalize(p);float lon=atan(n.z,n.x);float lat=asin(n.y);
        float bands=sin(lat*22.+sin(lon*4.+time)*1.2+sin(lon*9.-lat*7.)*.4);
        float fine=sin(lon*35.+lat*31.+bands)*sin(lat*47.-lon*17.);
        vec3 c=mix(vec3(.64,.46,.24),vec3(1.,.91,.68),.55+.19*bands+.06*fine);
        gl_FragColor=vec4(c,opacity);}`}),l=new nt(new bt(e*1.055,64,32),a);r.add(l),l.visible=!1;const c=new nt(new bt(e*1.12,48,24),new Qt({vertexShader:"varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n; varying vec3 v; void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),3.);gl_FragColor=vec4(1.,.68,.25,rim*.55);}",transparent:!0,depthWrite:!1,side:Gt,blending:bn}));r.add(c),c.visible=!1;const u=[["tesserae","Tesserae","#42d987"],["rifts","Rifts","#ff7979"],["ridges","Wrinkle ridges","#8da8ff"]];let d,h,m;function v(){const b=u.map(([x])=>Number(m.querySelector(`[data-venus-structure="${x}"]`).checked));if(!h&&b.some(Boolean)){d=new Tt().load(`${Ft}img/venus-structure-mask.png`);const x=new Qt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,uniforms:{mask:{value:d},enabled:{value:new z}},vertexShader:"varying vec2 mapUV; void main(){mapUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 mapUV;
                    uniform sampler2D mask;
                    uniform vec3 enabled;
                    void main(){
                        vec3 weights=texture2D(mask,mapUV).rgb*enabled;
                        float total=dot(weights,vec3(1.));
                        if(total<.02)discard;
                        vec3 color=(weights.r*vec3(.26,.85,.53)+weights.g*vec3(1.,.47,.47)+weights.b*vec3(.55,.66,1.))/total;
                        gl_FragColor=vec4(color,min(total,1.)*.78);
                    }`});h=new nt(new bt(e*1.003,128,64),x),r.add(h),l.renderOrder=1,c.renderOrder=2}h&&(h.visible=b.some(Boolean),h.material.uniforms.enabled.value.set(...b))}t.innerHTML=`<h3>Venus layers</h3>
    <label><input type="checkbox" data-venus="air"> Atmospheric glow</label>
    <label><input type="checkbox" data-venus="clouds"> Moving cloud cover</label>
    <label>Cloud opacity <input type="range" data-opacity min="0" max="1" step="0.05" value="0.85"></label>
    <small>Clouds and atmospheric glow are illustrative. Lower opacity reveals the radar-derived surface; this is a cutaway effect, not a visible-light view through Venus’s clouds. Animation speed is exaggerated.</small>
    <details class="venus-geology"><summary>Geological mapping · tesserae, rifts & ridges</summary>
      <div role="group" aria-label="Venus structural layers">
        ${u.map(([b,x,g])=>`<label><input type="checkbox" data-venus-structure="${b}"><span style="color:${g}">${x}</span></label>`).join("")}
      </div>
      <small>Switches colour the rotating globe. Overlays are approximate, extracted from the supplied map colours and reprojected onto the sphere. Turn off cloud cover for the clearest view.</small>
      <a href="${Ft}img/venus-geological-map.png" target="_blank" rel="noopener"><img src="${Ft}img/venus-geological-map.png" alt="Venus geological map: green tesserae, red rifts and blue wrinkle ridges over grayscale planetary radius" loading="lazy"></a>
      <button type="button" data-enlarge-map>⤢ Enlarge geological map</button>
      <p><span style="color:#42d987">Green: tesserae</span> · <span style="color:#ff7979">Red: rifts</span> · <span style="color:#8da8ff">Blue: wrinkle ridges</span>.</p>
      <small>Supplied geological compilation. Map credits: Ivanov & Head (1996), Price (2006), Bilotti & Suppe (1999). Grayscale: planetary radius, 6042–6064 km. Mollweide equal-area projection centred at 120°E; retained in its original projection. Click the map to open the full-resolution image and legend.</small>
    </details>
    <label><input type="checkbox" data-venus="site"> Maat Mons · gold marker</label>
    <p><a href="${Ft}files/research.html" target="_blank" rel="noopener">Explore my Venus research ↗</a></p>
    <p><a href="${Ft}img/Maat_mons_3d_2.png" target="_blank" rel="noopener">View Maat Mons visualisation ↗</a></p>
    <small>Marker: 0.5°N, 194.6°E · <a href="https://planetarynames.wr.usgs.gov/Feature/3550" target="_blank" rel="noopener">IAU / USGS Gazetteer</a>. Approximate location; clouds may obscure the surface marker.</small>`,m=t.querySelector('[aria-label="Venus structural layers"]'),m.addEventListener("change",v),n&&n.append(m);const p=(b,x)=>{i==null||i(),i=Qg(b,x)};t.querySelector("[data-enlarge-map]").onclick=()=>p(`${Ft}img/venus-geological-map.png`,"Venus geological map"),t.querySelector(".venus-geology a").onclick=b=>{b.preventDefault(),p(`${Ft}img/venus-geological-map.png`,"Venus geological map")};const f=t.querySelector('a[href$="Maat_mons_3d_2.png"]');return f.onclick=b=>{b.preventDefault(),p(f.href,"Maat Mons visualisation")},t.onchange=b=>{const x=b.target.dataset.venus;x==="air"&&(c.visible=b.target.checked),x==="clouds"&&(l.visible=b.target.checked),x==="site"&&(o.visible=b.target.checked)},t.querySelector("[data-opacity]").oninput=b=>{a.uniforms.opacity.value=Number(b.target.value)},{marker:o,openSite(){p(`${Ft}img/Maat_mons_3d_2.png`,"Maat Mons visualisation")},update(b){l.rotation.y-=b*.035,a.uniforms.time.value+=b*.08},dispose(){i==null||i(),m.remove(),d==null||d.dispose(),s.remove(r),r.traverse(b=>{var x,g;(x=b.geometry)==null||x.dispose(),(g=b.material)==null||g.dispose()}),t.remove()}}}const Kr=[{id:"ZRXG1nGyR-E",title:"Etna Flank collapse, and strain localisation modelling",category:"Earth"},{id:"_9DdnCVL5is",title:"EGU2026: Earth-Rodinia 1Ga, Continents 2GPa, Mantle C20MPa, Fcoef 0.03, no plate boundaries",category:"Earth"},{id:"KOau3vXb5KE",title:"EGU2026: Earth-Rodinia 1Ga, Continents 2GPa, Mantle C20MPa, Fcoef0.03",category:"Earth"},{id:"PgrQWbndY54",title:"EGU2026: Earth-Rodinia 1Ga, Continents 2GPa, Mantle C20MPa, Fcoef 0.05 (150My) to 0.03 (250My)",category:"Earth"},{id:"aYYamgdyR_4",title:"EGU2025 : Venus, Mantle C10MPa f05",category:"Venus"},{id:"qflNj0xXz9Q",title:"EGU2025 : Venus, Mantle C10MPa f01",category:"Venus"},{id:"e8Qx6NY4p9A",title:"EGU2025 : Venus, Mantle C10MPa f05 to f01 using strain rate weakening",category:"Venus"},{id:"cXiRSqr6X_I",title:"EGU2025 : Rodinia, continents 2GPa, Mantle C10MPa f005",category:"Earth"},{id:"Jy9A1wQAeO0",title:"EGU2025 : Rodinia, continents 2GPa, Mantle C20MPa f003",category:"Earth"},{id:"rlSMXNBrF5w",title:"Geodynamic World Builder logo built with Gplates and the Geodynamic World Builder",category:"Methods"},{id:"PfKEuJMkuV8",title:"Shrinking spherical shell with global ref level 1, timestep between refinement = 0 Normal projection",category:"Methods"},{id:"xMQs2K0hdZ8",title:"Shrinking spherical shell with global refinement level 1, timestep between refinement = 0",category:"Methods"},{id:"rXHt5qS6Vww",title:"Shrinking spherical shell with global refinement level 0",category:"Methods"},{id:"b1IzhLPSi9w",title:"Shrinking spherical shell with global refinement level 2",category:"Methods"},{id:"P2cjp4ToBVw",title:"Shrinking spherical shell",category:"Methods"},{id:"8ibbW8hDjAs",title:"Rodinia, continents 2GPa, Mantle C10MPa f005 LR",category:"Earth"},{id:"eszdcOUHwbY",title:"Rodinia 1Ga, continents 2GPa, Mantle C20MPa f003 LR",category:"Earth"},{id:"_6RaNKX4Dss",title:"Pokescape - ASPECT geodynamics",category:"Methods"},{id:"DCoZ0RLmczw",title:"flat subduction",category:"Earth"},{id:"7YxtL2Dl9H0",title:"Mantle subduction",category:"Earth"},{id:"8XRO73jUUy4",title:"Normal subduction",category:"Earth"},{id:"75qr-J6KyNs",title:"Climatic subduction model",category:"Earth"},{id:"bgVbXprFRz0",title:"Flat slab subduction in Central Andes",category:"Earth"},{id:"NUZhV8nhkvA",title:"Coupled surface processes and self-consistent subduction",category:"Earth"},{id:"s8XwowwDJr8",title:"Drunken sailor",category:"Other"},{id:"hIgAxBFkrts",title:"Madam Tussauds Museum - Amsterdam",category:"Other"},{id:"JYl-j9DUfiE",title:"Travel - Amsterdam",category:"Other"},{id:"wBZcnemYp-k",title:"Plateau de Gergovie",category:"Field trips"},{id:"fPLnFZ_Xqtg",title:"Boudes - Cheminées des Fées",category:"Field trips"},{id:"EJ6xAQKMwWU",title:"Vichy & Cusset 2018",category:"Other"},{id:"-eZpdjp-VLI",title:"Anomalie magnetique en Asie",category:"Earth"},{id:"gasdl6VX7Ek",title:"Un océan entre la Sibérie et la Mongolie",category:"Earth"},{id:"hX81h_6T3p0",title:"After effect - doigts lasers",category:"Other"},{id:"1_3yzDBp9-E",title:"Dynamique de la terre",category:"Earth"},{id:"6_GMBzJM8jg",title:"Subduction experiment",category:"Earth"},{id:"k3LB0-cpJAc",title:"Dingle peninsula summer 2014",category:"Field trips"},{id:"Q__IvmhkFFo",title:"Isle of Mull UCC Geology 2014",category:"Field trips"},{id:"yp0Bpf8drek",title:"Ballades Géologiques compilées 1 2012",category:"Field trips"},{id:"_Tu1mqJ0pRY",title:"Stage de terrain de Géologie L2 Lille 1 2013",category:"Field trips"}];function Ic(s="All"){const e=document.activeElement,t=document.createElement("dialog");t.className="research-video-gallery",t.setAttribute("aria-label",s==="All"?"Research video library":`${s} video library`),t.innerHTML=`<header><h2>Video library · ${Kr.length} videos</h2><button type="button" data-close>Close ×</button></header>
 <p>Public channel videos · indexed 9 December 2026. <a href="https://www.youtube.com/@MichaPons/videos" target="_blank" rel="noopener">Latest uploads on YouTube ↗</a></p>
 <div class="video-filters"><label>Search videos <input type="search" placeholder="Search titles…"></label><label>Category <select>${["All","Earth","Venus","Methods","Field trips","Other"].map(u=>`<option>${u}</option>`).join("")}</select></label></div>
 <div class="library-player" hidden></div><p class="video-count" role="status"></p><div class="video-results"></div>`;const n=t.querySelector("select"),i=t.querySelector("input"),r=t.querySelector(".video-results"),o=t.querySelector(".library-player");n.value=s;function a(u){o.replaceChildren(),o.hidden=!1;const d=document.createElement("h3");d.textContent=u.title;const h=document.createElement("iframe");h.src=`https://www.youtube-nocookie.com/embed/${u.id}`,h.title=u.title,h.allow="encrypted-media; picture-in-picture; fullscreen",h.allowFullscreen=!0;const m=document.createElement("a");m.href=`https://www.youtube.com/watch?v=${u.id}`,m.target="_blank",m.rel="noopener",m.textContent="Watch on YouTube ↗";const v=document.createElement("button");v.type="button",v.textContent="Close player",v.onclick=()=>{o.replaceChildren(),o.hidden=!0},o.append(d,h,m,v),o.scrollIntoView({block:"start",behavior:"smooth"})}function l(){const u=Kr.filter(d=>(n.value==="All"||d.category===n.value)&&d.title.toLowerCase().includes(i.value.toLowerCase()));t.querySelector("h2").textContent=n.value==="All"?`Video library · ${Kr.length} videos`:`${n.value} videos`,r.replaceChildren(),t.querySelector(".video-count").textContent=`${u.length} of ${Kr.length} videos`;for(const d of u){const h=document.createElement("article"),m=document.createElement("button");m.type="button",m.setAttribute("aria-label",`Play ${d.title}`);const v=document.createElement("img");v.src=`https://i.ytimg.com/vi/${d.id}/hqdefault.jpg`,v.alt="",v.loading="lazy";const p=document.createElement("span");p.textContent=`▶ ${d.title}`,m.append(v,p),m.onclick=()=>a(d);const f=document.createElement("small");f.textContent=d.category,h.append(m,f),r.append(h)}}i.oninput=l,n.onchange=l;const c=()=>{t.close(),t.remove(),e!=null&&e.isConnected&&e.focus()};return t.querySelector("[data-close]").onclick=c,t.oncancel=u=>{u.preventDefault(),c()},document.body.append(t),l(),t.showModal(),c}const Gl={type:"change"},ga={type:"start"},Vl={type:"end"};class Es extends ui{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:fi.ROTATE,MIDDLE:fi.DOLLY,RIGHT:fi.PAN},this.touches={ONE:pi.ROTATE,TWO:pi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(k){k.addEventListener("keydown",ve),this._domElementKeyEvents=k},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ve),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Gl),n.update(),r=i.NONE},this.update=function(){const k=new z,re=new li().setFromUnitVectors(e.up,new z(0,1,0)),X=re.clone().invert(),Le=new z,be=new li,Te=2*Math.PI;return function(){const ze=n.object.position;k.copy(ze).sub(n.target),k.applyQuaternion(re),a.setFromVector3(k),n.autoRotate&&r===i.NONE&&M(L()),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let $e=n.minAzimuthAngle,Qe=n.maxAzimuthAngle;return isFinite($e)&&isFinite(Qe)&&($e<-Math.PI?$e+=Te:$e>Math.PI&&($e-=Te),Qe<-Math.PI?Qe+=Te:Qe>Math.PI&&(Qe-=Te),$e<=Qe?a.theta=Math.max($e,Math.min(Qe,a.theta)):a.theta=a.theta>($e+Qe)/2?Math.max($e,a.theta):Math.min(Qe,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),a.radius*=c,a.radius=Math.max(n.minDistance,Math.min(n.maxDistance,a.radius)),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),k.setFromSpherical(a),k.applyQuaternion(X),ze.copy(n.target).add(k),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),u.set(0,0,0)),c=1,d||Le.distanceToSquared(n.object.position)>o||8*(1-be.dot(n.object.quaternion))>o?(n.dispatchEvent(Gl),Le.copy(n.object.position),be.copy(n.object.quaternion),d=!1,!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",E),n.domElement.removeEventListener("pointerdown",ye),n.domElement.removeEventListener("pointercancel",xe),n.domElement.removeEventListener("wheel",ke),n.domElement.removeEventListener("pointermove",Oe),n.domElement.removeEventListener("pointerup",xe),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",ve),n._domElementKeyEvents=null)};const n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=i.NONE;const o=1e-6,a=new El,l=new El;let c=1;const u=new z;let d=!1;const h=new Se,m=new Se,v=new Se,p=new Se,f=new Se,b=new Se,x=new Se,g=new Se,_=new Se,w=[],S={};function L(){return 2*Math.PI/60/60*n.autoRotateSpeed}function y(){return Math.pow(.95,n.zoomSpeed)}function M(k){l.theta-=k}function C(k){l.phi-=k}const R=function(){const k=new z;return function(X,Le){k.setFromMatrixColumn(Le,0),k.multiplyScalar(-X),u.add(k)}}(),F=function(){const k=new z;return function(X,Le){n.screenSpacePanning===!0?k.setFromMatrixColumn(Le,1):(k.setFromMatrixColumn(Le,0),k.crossVectors(n.object.up,k)),k.multiplyScalar(X),u.add(k)}}(),D=function(){const k=new z;return function(X,Le){const be=n.domElement;if(n.object.isPerspectiveCamera){const Te=n.object.position;k.copy(Te).sub(n.target);let Ue=k.length();Ue*=Math.tan(n.object.fov/2*Math.PI/180),R(2*X*Ue/be.clientHeight,n.object.matrix),F(2*Le*Ue/be.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(R(X*(n.object.right-n.object.left)/n.object.zoom/be.clientWidth,n.object.matrix),F(Le*(n.object.top-n.object.bottom)/n.object.zoom/be.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function I(k){n.object.isPerspectiveCamera?c/=k:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom*k)),n.object.updateProjectionMatrix(),d=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function O(k){n.object.isPerspectiveCamera?c*=k:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/k)),n.object.updateProjectionMatrix(),d=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function q(k){h.set(k.clientX,k.clientY)}function j(k){x.set(k.clientX,k.clientY)}function W(k){p.set(k.clientX,k.clientY)}function te(k){m.set(k.clientX,k.clientY),v.subVectors(m,h).multiplyScalar(n.rotateSpeed);const re=n.domElement;M(2*Math.PI*v.x/re.clientHeight),C(2*Math.PI*v.y/re.clientHeight),h.copy(m),n.update()}function se(k){g.set(k.clientX,k.clientY),_.subVectors(g,x),_.y>0?I(y()):_.y<0&&O(y()),x.copy(g),n.update()}function N(k){f.set(k.clientX,k.clientY),b.subVectors(f,p).multiplyScalar(n.panSpeed),D(b.x,b.y),p.copy(f),n.update()}function V(k){k.deltaY<0?O(y()):k.deltaY>0&&I(y()),n.update()}function K(k){let re=!1;switch(k.code){case n.keys.UP:k.ctrlKey||k.metaKey||k.shiftKey?C(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):D(0,n.keyPanSpeed),re=!0;break;case n.keys.BOTTOM:k.ctrlKey||k.metaKey||k.shiftKey?C(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):D(0,-n.keyPanSpeed),re=!0;break;case n.keys.LEFT:k.ctrlKey||k.metaKey||k.shiftKey?M(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):D(n.keyPanSpeed,0),re=!0;break;case n.keys.RIGHT:k.ctrlKey||k.metaKey||k.shiftKey?M(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):D(-n.keyPanSpeed,0),re=!0;break}re&&(k.preventDefault(),n.update())}function le(){if(w.length===1)h.set(w[0].pageX,w[0].pageY);else{const k=.5*(w[0].pageX+w[1].pageX),re=.5*(w[0].pageY+w[1].pageY);h.set(k,re)}}function he(){if(w.length===1)p.set(w[0].pageX,w[0].pageY);else{const k=.5*(w[0].pageX+w[1].pageX),re=.5*(w[0].pageY+w[1].pageY);p.set(k,re)}}function B(){const k=w[0].pageX-w[1].pageX,re=w[0].pageY-w[1].pageY,X=Math.sqrt(k*k+re*re);x.set(0,X)}function ge(){n.enableZoom&&B(),n.enablePan&&he()}function fe(){n.enableZoom&&B(),n.enableRotate&&le()}function Me(k){if(w.length==1)m.set(k.pageX,k.pageY);else{const X=pe(k),Le=.5*(k.pageX+X.x),be=.5*(k.pageY+X.y);m.set(Le,be)}v.subVectors(m,h).multiplyScalar(n.rotateSpeed);const re=n.domElement;M(2*Math.PI*v.x/re.clientHeight),C(2*Math.PI*v.y/re.clientHeight),h.copy(m)}function de(k){if(w.length===1)f.set(k.pageX,k.pageY);else{const re=pe(k),X=.5*(k.pageX+re.x),Le=.5*(k.pageY+re.y);f.set(X,Le)}b.subVectors(f,p).multiplyScalar(n.panSpeed),D(b.x,b.y),p.copy(f)}function Ve(k){const re=pe(k),X=k.pageX-re.x,Le=k.pageY-re.y,be=Math.sqrt(X*X+Le*Le);g.set(0,be),_.set(0,Math.pow(g.y/x.y,n.zoomSpeed)),I(_.y),x.copy(g)}function ie(k){n.enableZoom&&Ve(k),n.enablePan&&de(k)}function ne(k){n.enableZoom&&Ve(k),n.enableRotate&&Me(k)}function ye(k){n.enabled!==!1&&(w.length===0&&(n.domElement.setPointerCapture(k.pointerId),n.domElement.addEventListener("pointermove",Oe),n.domElement.addEventListener("pointerup",xe)),Y(k),k.pointerType==="touch"?Ee(k):Fe(k))}function Oe(k){n.enabled!==!1&&(k.pointerType==="touch"?P(k):Re(k))}function xe(k){ue(k),w.length===0&&(n.domElement.releasePointerCapture(k.pointerId),n.domElement.removeEventListener("pointermove",Oe),n.domElement.removeEventListener("pointerup",xe)),n.dispatchEvent(Vl),r=i.NONE}function Fe(k){let re;switch(k.button){case 0:re=n.mouseButtons.LEFT;break;case 1:re=n.mouseButtons.MIDDLE;break;case 2:re=n.mouseButtons.RIGHT;break;default:re=-1}switch(re){case fi.DOLLY:if(n.enableZoom===!1)return;j(k),r=i.DOLLY;break;case fi.ROTATE:if(k.ctrlKey||k.metaKey||k.shiftKey){if(n.enablePan===!1)return;W(k),r=i.PAN}else{if(n.enableRotate===!1)return;q(k),r=i.ROTATE}break;case fi.PAN:if(k.ctrlKey||k.metaKey||k.shiftKey){if(n.enableRotate===!1)return;q(k),r=i.ROTATE}else{if(n.enablePan===!1)return;W(k),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(ga)}function Re(k){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;te(k);break;case i.DOLLY:if(n.enableZoom===!1)return;se(k);break;case i.PAN:if(n.enablePan===!1)return;N(k);break}}function ke(k){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(k.preventDefault(),n.dispatchEvent(ga),V(k),n.dispatchEvent(Vl))}function ve(k){n.enabled===!1||n.enablePan===!1||K(k)}function Ee(k){switch(ce(k),w.length){case 1:switch(n.touches.ONE){case pi.ROTATE:if(n.enableRotate===!1)return;le(),r=i.TOUCH_ROTATE;break;case pi.PAN:if(n.enablePan===!1)return;he(),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case pi.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ge(),r=i.TOUCH_DOLLY_PAN;break;case pi.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;fe(),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(ga)}function P(k){switch(ce(k),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;Me(k),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;de(k),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ie(k),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ne(k),n.update();break;default:r=i.NONE}}function E(k){n.enabled!==!1&&k.preventDefault()}function Y(k){w.push(k)}function ue(k){delete S[k.pointerId];for(let re=0;re<w.length;re++)if(w[re].pointerId==k.pointerId){w.splice(re,1);return}}function ce(k){let re=S[k.pointerId];re===void 0&&(re=new Se,S[k.pointerId]=re),re.set(k.pageX,k.pageY)}function pe(k){const re=k.pointerId===w[0].pointerId?w[1]:w[0];return S[re.pointerId]}n.domElement.addEventListener("contextmenu",E),n.domElement.addEventListener("pointerdown",ye),n.domElement.addEventListener("pointercancel",xe),n.domElement.addEventListener("wheel",ke,{passive:!1}),this.update()}}const Hl="Mostly hydrogen and helium",Wl="Hydrogen, helium and methane",Qr="No solid surface",es=s=>`≈ ${s} °C at 1 bar`,ql={Mercury:{kind:"Rocky planet",diameter:4879,mass:.33,density:5429,gravity:3.7,orbit:88,rotation:1407.6,temperature:"≈ 167 °C mean",pressure:"Negligible",atmosphere:"Extremely thin exosphere",interior:"Silicate crust and mantle around a large metallic core"},Venus:{kind:"Rocky planet",diameter:12104,mass:4.87,density:5243,gravity:8.9,orbit:224.7,rotation:5832.5,retrograde:!0,temperature:"≈ 464 °C near the surface",pressure:"≈ 92 bar",atmosphere:"≈ 96.5% carbon dioxide and 3.5% nitrogen",interior:"Basalt at several lander sites. A silicate mantle and iron-rich core are inferred.",potential:"≈ 1,310–1,440 °C, model estimate for the source of Venera 14 basalt"},Earth:{kind:"Rocky planet",diameter:12756,mass:5.97,density:5514,gravity:9.8,orbit:365.2,rotation:23.9,temperature:"≈ 15 °C global mean",pressure:"≈ 1 bar at sea level",atmosphere:"≈ 78% nitrogen and 21% oxygen in dry air",interior:"Crust, silicate mantle, liquid outer core and solid inner core",potential:"≈ 1,300–1,400 °C for ambient mantle beneath spreading ridges"},Mars:{kind:"Rocky planet",diameter:6792,mass:.642,density:3934,gravity:3.7,orbit:687,rotation:24.6,temperature:"≈ −65 °C mean",pressure:"≈ 0.01 bar",atmosphere:"Mostly carbon dioxide",interior:"Rocky crust and mantle surrounding an iron-rich core"},Jupiter:{kind:"Gas giant",diameter:142984,mass:1898,density:1326,gravity:23.1,orbit:4331,rotation:9.9,temperature:es("−110"),pressure:Qr,atmosphere:Hl,interior:"Hydrogen-rich envelope with metallic hydrogen at depth and an inferred diffuse core"},Saturn:{kind:"Gas giant",diameter:120536,mass:568,density:687,gravity:9,orbit:10747,rotation:10.7,temperature:es("−140"),pressure:Qr,atmosphere:Hl,interior:"Hydrogen and helium envelope, metallic hydrogen at depth and a denser interior rich in rock and ice"},Uranus:{kind:"Ice giant",diameter:51118,mass:86.8,density:1270,gravity:8.7,orbit:30589,rotation:17.2,retrograde:!0,temperature:es("−195"),pressure:Qr,atmosphere:Wl,interior:"Models suggest a hot, dense interior rich in water, ammonia and methane around a small rocky core"},Neptune:{kind:"Ice giant",diameter:49528,mass:102,density:1638,gravity:11,orbit:59800,rotation:16.1,temperature:es("−200"),pressure:Qr,atmosphere:Wl,interior:"Models suggest a hot, dense interior rich in water, ammonia and methane around a rocky core"},Moon:{kind:"Rocky moon",diameter:3475,mass:.073,density:3340,gravity:1.6,orbit:27.3,primary:"Earth",rotation:655.7,temperature:"≈ −20 °C mean",pressure:"Negligible",atmosphere:"Extremely thin exosphere",interior:"Rocky crust and mantle surrounding a small metallic core"},Ganymede:{kind:"Icy moon",diameter:5262,mass:.148,density:1942,gravity:1.43,orbit:7.156,primary:"Jupiter",rotation:171.7,pressure:"Negligible",atmosphere:"Very thin oxygen atmosphere",interior:"Ice shell, evidence for a subsurface salty ocean, rocky mantle and metallic core"}},Pi=new Intl.NumberFormat("en",{maximumFractionDigits:3}),$l=[["Body type",s=>s.kind],["Diameter (km)",s=>Pi.format(s.diameter)],["Mass (10²⁴ kg)",s=>Pi.format(s.mass)],["Mean density (kg/m³)",s=>Pi.format(s.density)],["Gravity (m/s²)",s=>Pi.format(s.gravity)],["Orbital period (Earth days)",s=>`${Pi.format(s.orbit)} · around ${s.primary??"the Sun"}`],["Rotation period (hours)",s=>`${Pi.format(s.rotation)}${s.retrograde?" · retrograde":""}`],["Temperature",s=>s.temperature??"—"],["Surface pressure",s=>s.pressure],["Atmosphere",s=>s.atmosphere],["Interior",s=>s.interior]];function e0({host:s,bodies:e,planets:t,videos:n,selection:i=["Earth","Venus"]}){const r=t.filter(({name:x})=>Object.hasOwn(ql,x)),o=document.createElement("div");o.id="planet-comparison",o.innerHTML=`
        <div class="comparison-actions">
            <button type="button" class="comparison-videos">Browse research videos ▶</button>
            <button type="button" class="comparison-spin" aria-pressed="false">Pause rotation</button>
        </div>
        <p class="comparison-help">Drag to rotate and scroll to zoom. The globes are shown at the same display size.</p>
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
        <div class="comparison-grid comparison-research-grid"></div>`,s.appendChild(o);const a=o.querySelector(".comparison-grid"),l=o.querySelector(".comparison-research-grid");let c=!0,u,d;function h(x){d==null||d(),d=Ic(x)}o.querySelector(".comparison-videos").onclick=()=>h();function m(){const[x,g]=i.map(S=>ql[S]),w=!!(x.potential||g.potential)?[...$l,["Mantle potential temperature",S=>S.potential??"—"]]:$l;o.querySelector("table").innerHTML=`
            <thead><tr><th scope="col">Property</th><th scope="col">${i[0]}</th><th scope="col">${i[1]}</th></tr></thead>
            <tbody>${w.map(([S,L])=>`<tr><th scope="row">${S}</th><td>${L(x)}</td><td>${L(g)}</td></tr>`).join("")}</tbody>`,o.querySelector(".comparison-mantle-sources").hidden=!i.includes("Venus")}function v(x){const g=document.createElement("article");g.className="comparison-card",g.innerHTML=`
            <label class="comparison-picker">${x?"Right body":"Left body"}
                <select>${r.map(({name:j})=>`<option>${j}</option>`).join("")}</select>
            </label>
            <div class="comparison-globe"></div>`,a.appendChild(g);const _=g.querySelector("select"),w=g.querySelector(".comparison-globe"),S=new vs,L=new $t(40,1,.01,100),y=new yr({antialias:!0,alpha:!0});y.setPixelRatio(Math.min(devicePixelRatio,2)),y.outputColorSpace=Jt,w.appendChild(y.domElement);const M=new nt(new bt(1,128,64));S.add(M,new Ss(16777215,.65));const C=new Rg(16777215,.85);C.position.set(-3,2,4),S.add(C);const R=new Es(L,y.domElement);R.enableDamping=!0,R.enablePan=!1,R.minDistance=1.7,R.maxDistance=7,R.autoRotateSpeed=.35,R.autoRotate=c;const F=document.createElement("section");F.className="comparison-card comparison-research",l.appendChild(F);let D;function I(){const j=_.value;i[x]=j,D==null||D.dispose(),M.material.dispose(),M.material=e[t.findIndex(te=>te.name===j)].material.clone(),M.material.displacementMap&&(M.material.displacementScale=.045),M.material.bumpMap&&(M.material.bumpScale=.012),L.position.set(0,0,3.7),R.update(),w.setAttribute("aria-label",`Interactive ${j} globe`),y.domElement.setAttribute("aria-label",`${j}: drag to rotate and scroll to zoom`);const W=n[j];if(F.hidden=!W&&j!=="Ganymede",F.replaceChildren(),W?(F.innerHTML=`<h4>My ${j} models</h4>
                    <button type="button" class="planet-video-list">Browse ${j} videos ▶</button>
                    <p>${W.text}</p>
                    <div class="comparison-video"><button type="button" aria-label="Play ${j} comparison video"><img src="https://i.ytimg.com/vi/${W.id}/hqdefault.jpg" alt="" loading="lazy"><span>▶ Watch model video</span></button></div>
                    <small>${W.caption}</small>
                    <p><a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${W.id}">Watch on YouTube ↗</a> · <a target="_blank" rel="noopener" href="files/model_gallery.html">Model gallery ↗</a></p>`,F.querySelector(".planet-video-list").onclick=()=>h(j),F.querySelector(".comparison-video button").onclick=()=>{const te=document.createElement("iframe");te.src=`https://www.youtube-nocookie.com/embed/${W.id}`,te.title=W.title,te.allow="encrypted-media; picture-in-picture; fullscreen",te.allowFullscreen=!0,F.querySelector(".comparison-video").replaceChildren(te)}):j==="Ganymede"&&(F.innerHTML='<h4>Ganymede research</h4><p>Fault networks and grooved terrain · work in progress with Gianluca Frasca, Sascha Brune, and Pauline Gayrin</p><p><a href="/website_MP/ganymede/interactive.html" target="_blank" rel="noopener">Interactive FATbox viewer ↗</a> · <a href="/website_MP/files/ganymede.html">Ganymede project page ↗</a></p>'),D=null,j==="Earth"||j==="Venus"){const te=document.createElement("div");F.appendChild(te),D=j==="Earth"?Za(M,1,te):Dc(M,1,te,{structureHost:g})}m()}const O=new ResizeObserver(()=>{const j=w.clientWidth,W=w.clientHeight;!j||!W||(y.setSize(j,W),L.aspect=j/W,L.updateProjectionMatrix())});O.observe(w);let q;return y.domElement.onpointerdown=j=>{q=[j.clientX,j.clientY]},y.domElement.onpointerup=j=>{if(!D||!q||Math.hypot(j.clientX-q[0],j.clientY-q[1])>6)return;const W=y.domElement.getBoundingClientRect(),te=new Ms;te.setFromCamera(new Se((j.clientX-W.left)/W.width*2-1,1-(j.clientY-W.top)/W.height*2),L);const se=te.intersectObject(M,!1)[0],N=(D.sites||[D]).filter(K=>K.marker.visible&&K.marker.parent.visible),V=te.intersectObjects(N.map(K=>K.marker),!1)[0];V&&(!se||V.distance<se.distance)&&N.find(K=>K.marker===V.object).openSite()},_.value=i[x],_.onchange=I,I(),{controls:R,update(j){c&&(D==null||D.update(j)),R.update(),y.render(S,L)},dispose(){O.disconnect(),D==null||D.dispose(),R.dispose(),M.geometry.dispose(),M.material.dispose(),y.dispose(),y.forceContextLoss()}}}const p=[v(0),v(1)];o.querySelector(".comparison-spin").onclick=x=>{c=!c;for(const g of p)g.controls.autoRotate=c;x.currentTarget.textContent=c?"Pause rotation":"Resume rotation",x.currentTarget.setAttribute("aria-pressed",String(!c))};const f=new Ya;function b(){const x=Math.min(f.getDelta(),.1);for(const g of p)g.update(x);u=requestAnimationFrame(b)}return b(),()=>{cancelAnimationFrame(u),d==null||d();for(const x of p)x.dispose();o.remove()}}function t0({Vector3:s,planets:e,bodies:t,camera:n,controls:i,lifetime:r}){const o=Ac({id:"solar-explorer",label:"Solar System windows",panels:[{key:"planets",label:"Planets",title:"Explore the Solar System",side:"layers"},{key:"details",label:"Details",title:"Planet details"},{key:"compare",label:"Compare",title:"Planet comparison"}],actions:[{key:"videos",label:"Videos",title:"Browse research videos"}],clearLabel:"Clear",clearTitle:"Hide Solar System windows"}),a=o.root,l=["Earth","Venus","Ganymede"],{planets:c,details:u,compare:d}=o.panels;c.body.innerHTML=`
        <div class="solar-research-picker" role="group" aria-labelledby="solar-research-heading">
            <h3 id="solar-research-heading">My research</h3>
            <div class="solar-actions">
                ${l.map(N=>`<button type="button" data-research-body="${N}" aria-pressed="false">${N}</button>`).join("")}
            </div>
        </div>
        <label for="solar-planet">Choose a planet, moon or the Sun</label>
        <select id="solar-planet"><option value="overview">Whole Solar System</option>${e.map((N,V)=>`<option value="${V}">${N.name}</option>`).join("")}</select>
        <label class="solar-check"><input id="solar-follow" type="checkbox" checked> Follow selected body</label>
        <p id="solar-selection-status" role="status">Overview · drag to rotate, scroll to zoom.</p>
        <div class="solar-actions"><button type="button" id="solar-overview">Reset overview</button><button type="button" id="solar-pause" aria-pressed="false">Pause orbits</button></div>
        <label class="solar-check"><input id="solar-orbits" type="checkbox" checked> Show orbit paths</label>
        <small class="solar-scale-note">Illustrative view: sizes, distances and orbital speeds are not to scale.</small>
      `,u.body.innerHTML=`
        <h3 id="solar-body-name"></h3>
        <a class="solar-viewer-link" href="/website_MP/ganymede/interactive.html" target="_blank" rel="noopener" hidden>
            Open interactive FATbox viewer <span aria-hidden="true">↗</span>
        </a>
        <p id="solar-description"></p>
        <section id="solar-science"></section><section id="solar-venus-science"></section>
        <section id="solar-research" aria-label="Research on the selected body"></section>
        <a class="solar-channel" href="https://www.youtube.com/@MichaPons/" target="_blank" rel="noopener noreferrer">More models on my YouTube channel ↗</a>
      `,r.own(o.dispose);const h=a.querySelector("#solar-planet"),m=a.querySelector("#solar-follow"),v=a.querySelector("#solar-selection-status"),p=a.querySelector("#solar-research"),f=a.querySelector("#solar-description"),b=a.querySelector(".solar-viewer-link"),x=Array.from(a.querySelectorAll("[data-research-body]"));let g=null,_=!1,w=null;const S=["Earth","Venus"];let L=null;a.querySelector('[data-action="videos"]').onclick=()=>{L==null||L(),L=Ic(g!==null&&["Earth","Venus"].includes(e[g].name)?e[g].name:"All")},r.own(()=>L==null?void 0:L());const y=a.querySelector("#solar-science"),M=e.findIndex(N=>N.name==="Earth"),C=Za(t[M],e[M].radius,y),R=a.querySelector("#solar-venus-science"),F=e.findIndex(N=>N.name==="Venus"),D=Dc(t[F],e[F].radius,R);r.own(()=>{w==null||w(),C.dispose(),D.dispose()});const I=new s,O=new s,q={Earth:{id:"KOau3vXb5KE",title:"Earth–Rodinia: global geodynamic modelling",caption:"EGU2026 · Earth–Rodinia simulation. Video by Michaël Pons.",text:"Explore my numerical models of mantle circulation and the evolution of plate tectonics on Earth."},Venus:{id:"aYYamgdyR_4",title:"Venus: mantle and tectonic modelling",caption:"EGU2025 · Venus mantle simulation. Video by Michaël Pons.",text:"Explore my numerical models of Venus and comparisons with Earth’s tectonic evolution."}};function j(N){const V=q[N];if(a.querySelector('[data-action="videos"]').title=V?`Browse ${N} videos`:"Browse all research videos",b.hidden=N!=="Ganymede",p.replaceChildren(),N==="Ganymede"){p.innerHTML=`<h3>Ganymede · Fault networks and grooved terrain</h3>
                <p><strong>Work in progress</strong></p>
                <p>With Gianluca Frasca, Sascha Brune, and Pauline Gayrin, I am using FATbox to map and analyse fault networks in Ganymede’s grooved terrain.</p>
                <div class="solar-research-links">
                    <a href="/website_MP/files/ganymede.html">Ganymede project page ↗</a>
                    <a href="https://science.nasa.gov/svs/moon-makeover/" target="_blank" rel="noopener noreferrer">NASA / USGS geological map ↗</a>
                </div>`;return}V&&(p.innerHTML=`<h3>${N} · My research</h3><p>${V.text}</p>
          <div class="solar-video-slot"><button class="solar-video-preview" type="button" aria-label="Play ${N} research video"><img src="https://i.ytimg.com/vi/${V.id}/hqdefault.jpg" alt="Preview of Michaël Pons’s ${N} geodynamic model" loading="lazy"><span>▶ Watch model video</span></button></div>
          <p class="solar-video-caption">${V.caption}</p>
          <a href="https://www.youtube.com/watch?v=${V.id}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
          <div class="solar-research-links"><a href="files/research.html" target="_blank" rel="noopener noreferrer">Research overview ↗</a><a href="files/model_gallery.html" target="_blank" rel="noopener noreferrer">Model gallery ↗</a></div>`,p.querySelector("button").onclick=()=>{const K=document.createElement("iframe");K.src=`https://www.youtube-nocookie.com/embed/${V.id}`,K.title=V.title,K.allow="encrypted-media; picture-in-picture; fullscreen",K.allowFullscreen=!0,p.querySelector(".solar-video-slot").replaceChildren(K)})}u.onHide=()=>{var N;C.stopMedia(),p.querySelector("iframe")&&j((N=e[g])==null?void 0:N.name)};function W(){v.textContent=g===null?"Overview · drag to rotate, scroll to zoom.":`${m.checked?"Following":"Free view of"} ${e[g].name} · drag to rotate, scroll to zoom.`}function te(){var N;g=h.value==="overview"?null:Number(h.value);for(const V of x)V.setAttribute("aria-pressed",String(V.dataset.researchBody===((N=e[g])==null?void 0:N.name)));if(a.querySelector("#solar-body-name").textContent=g===null?"Solar System overview":e[g].name,u.body.scrollTop=0,y.hidden=g===null||e[g].name!=="Earth",y.hidden&&C.stopMedia(),R.hidden=g===null||e[g].name!=="Venus",i.autoRotate=!1,i.minDistance=g===null?4:Math.max(.08,e[g].radius*1.3),i.maxDistance=150,g===null)i.target.set(0,0,0),n.position.set(32,26,50),f.textContent="Click a body in the scene or select it here to explore it up close. Use My research to jump to Earth, Venus, or Ganymede.",j(null);else{const V=t[g],K=Math.max(e[g].radius*5,.65);i.target.copy(V.position),n.position.copy(V.position).add(new s(K,K*.55,K)),I.copy(V.position),f.textContent=e[g].info,j(e[g].name)}i.update(),W()}function se(N){!Number.isInteger(N)||N<0||N>=t.length||(h.value=String(N),te(),u.show())}for(const N of x){const V=e.findIndex(({name:K})=>K===N.dataset.researchBody);N.onclick=()=>se(V)}return h.onchange=te,m.onchange=()=>{g!==null&&(O.copy(t[g].position).sub(i.target),m.checked&&(n.position.add(O),i.target.copy(t[g].position)),I.copy(t[g].position)),W()},a.querySelector("#solar-overview").onclick=()=>{h.value="overview",te()},a.querySelector("#solar-pause").onclick=N=>{_=!_,N.currentTarget.textContent=_?"Resume orbits":"Pause orbits",N.currentTarget.setAttribute("aria-pressed",String(_))},d.onShow=()=>{w||(w=e0({host:d.body,bodies:t,planets:e,videos:q,selection:S}))},d.onHide=()=>{w==null||w(),w=null},te(),{get researchSites(){return[...C.sites,D]},selectBody:se,get paused(){return _},get showOrbits(){return a.querySelector("#solar-orbits").checked},update(N=0){_||(C.update(N),D.update(N)),!(g===null||!m.checked)&&(O.copy(t[g].position).sub(I),n.position.add(O),i.target.add(O),I.copy(t[g].position))}}}class n0 extends bs{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new Tg(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){const l=r.parse(JSON.parse(a));t&&t(l)},n,i)}parse(e){return new i0(e)}}class i0{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100){const n=[],i=r0(e,t,this.data);for(let r=0,o=i.length;r<o;r++)n.push(...i[r].toShapes());return n}}function r0(s,e,t){const n=Array.from(s),i=e/t.resolution,r=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*i,o=[];let a=0,l=0;for(let c=0;c<n.length;c++){const u=n[c];if(u===`
`)a=0,l-=r;else{const d=s0(u,i,a,l,t);a+=d.offsetX,o.push(d.path)}}return o}function s0(s,e,t,n,i){const r=i.glyphs[s]||i.glyphs["?"];if(!r){console.error('THREE.Font: character "'+s+'" does not exists in font family '+i.familyName+".");return}const o=new Ig;let a,l,c,u,d,h,m,v;if(r.o){const p=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let f=0,b=p.length;f<b;)switch(p[f++]){case"m":a=p[f++]*e+t,l=p[f++]*e+n,o.moveTo(a,l);break;case"l":a=p[f++]*e+t,l=p[f++]*e+n,o.lineTo(a,l);break;case"q":c=p[f++]*e+t,u=p[f++]*e+n,d=p[f++]*e+t,h=p[f++]*e+n,o.quadraticCurveTo(d,h,c,u);break;case"b":c=p[f++]*e+t,u=p[f++]*e+n,d=p[f++]*e+t,h=p[f++]*e+n,m=p[f++]*e+t,v=p[f++]*e+n,o.bezierCurveTo(d,h,m,v,c,u);break}}return{offsetX:r.ha*e,path:o}}class jl extends ja{constructor(e,t={}){const n=t.font;if(n===void 0)super();else{const i=n.generateShapes(e,t.size);t.depth=t.height!==void 0?t.height:50,t.bevelThickness===void 0&&(t.bevelThickness=10),t.bevelSize===void 0&&(t.bevelSize=8),t.bevelEnabled===void 0&&(t.bevelEnabled=!1),super(i,t)}this.type="TextGeometry"}}class Xl extends nt{constructor(e,t,n=!1,i=!1,r=1e4){const o=new _t;super(o,t),this.isMarchingCubes=!0;const a=this,l=new Float32Array(12*3),c=new Float32Array(12*3),u=new Float32Array(12*3);this.enableUvs=n,this.enableColors=i,this.init=function(x){this.resolution=x,this.isolation=80,this.size=x,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;const g=r*3;this.positionArray=new Float32Array(g*3);const _=new It(this.positionArray,3);_.setUsage(Ii),o.setAttribute("position",_),this.normalArray=new Float32Array(g*3);const w=new It(this.normalArray,3);if(w.setUsage(Ii),o.setAttribute("normal",w),this.enableUvs){this.uvArray=new Float32Array(g*2);const S=new It(this.uvArray,2);S.setUsage(Ii),o.setAttribute("uv",S)}if(this.enableColors){this.colorArray=new Float32Array(g*3);const S=new It(this.colorArray,3);S.setUsage(Ii),o.setAttribute("color",S)}};function d(x,g,_){return x+(g-x)*_}function h(x,g,_,w,S,L,y,M,C,R){const F=(_-y)/(M-y),D=a.normal_cache;l[g+0]=w+F*a.delta,l[g+1]=S,l[g+2]=L,c[g+0]=d(D[x+0],D[x+3],F),c[g+1]=d(D[x+1],D[x+4],F),c[g+2]=d(D[x+2],D[x+5],F),u[g+0]=d(a.palette[C*3+0],a.palette[R*3+0],F),u[g+1]=d(a.palette[C*3+1],a.palette[R*3+1],F),u[g+2]=d(a.palette[C*3+2],a.palette[R*3+2],F)}function m(x,g,_,w,S,L,y,M,C,R){const F=(_-y)/(M-y),D=a.normal_cache;l[g+0]=w,l[g+1]=S+F*a.delta,l[g+2]=L;const I=x+a.yd*3;c[g+0]=d(D[x+0],D[I+0],F),c[g+1]=d(D[x+1],D[I+1],F),c[g+2]=d(D[x+2],D[I+2],F),u[g+0]=d(a.palette[C*3+0],a.palette[R*3+0],F),u[g+1]=d(a.palette[C*3+1],a.palette[R*3+1],F),u[g+2]=d(a.palette[C*3+2],a.palette[R*3+2],F)}function v(x,g,_,w,S,L,y,M,C,R){const F=(_-y)/(M-y),D=a.normal_cache;l[g+0]=w,l[g+1]=S,l[g+2]=L+F*a.delta;const I=x+a.zd*3;c[g+0]=d(D[x+0],D[I+0],F),c[g+1]=d(D[x+1],D[I+1],F),c[g+2]=d(D[x+2],D[I+2],F),u[g+0]=d(a.palette[C*3+0],a.palette[R*3+0],F),u[g+1]=d(a.palette[C*3+1],a.palette[R*3+1],F),u[g+2]=d(a.palette[C*3+2],a.palette[R*3+2],F)}function p(x){const g=x*3;a.normal_cache[g]===0&&(a.normal_cache[g+0]=a.field[x-1]-a.field[x+1],a.normal_cache[g+1]=a.field[x-a.yd]-a.field[x+a.yd],a.normal_cache[g+2]=a.field[x-a.zd]-a.field[x+a.zd])}function f(x,g,_,w,S){const L=w+1,y=w+a.yd,M=w+a.zd,C=L+a.yd,R=L+a.zd,F=w+a.yd+a.zd,D=L+a.yd+a.zd;let I=0;const O=a.field[w],q=a.field[L],j=a.field[y],W=a.field[C],te=a.field[M],se=a.field[R],N=a.field[F],V=a.field[D];O<S&&(I|=1),q<S&&(I|=2),j<S&&(I|=8),W<S&&(I|=4),te<S&&(I|=16),se<S&&(I|=32),N<S&&(I|=128),V<S&&(I|=64);const K=a0[I];if(K===0)return 0;const le=a.delta,he=x+le,B=g+le,ge=_+le;K&1&&(p(w),p(L),h(w*3,0,S,x,g,_,O,q,w,L)),K&2&&(p(L),p(C),m(L*3,3,S,he,g,_,q,W,L,C)),K&4&&(p(y),p(C),h(y*3,6,S,x,B,_,j,W,y,C)),K&8&&(p(w),p(y),m(w*3,9,S,x,g,_,O,j,w,y)),K&16&&(p(M),p(R),h(M*3,12,S,x,g,ge,te,se,M,R)),K&32&&(p(R),p(D),m(R*3,15,S,he,g,ge,se,V,R,D)),K&64&&(p(F),p(D),h(F*3,18,S,x,B,ge,N,V,F,D)),K&128&&(p(M),p(F),m(M*3,21,S,x,g,ge,te,N,M,F)),K&256&&(p(w),p(M),v(w*3,24,S,x,g,_,O,te,w,M)),K&512&&(p(L),p(R),v(L*3,27,S,he,g,_,q,se,L,R)),K&1024&&(p(C),p(D),v(C*3,30,S,he,B,_,W,V,C,D)),K&2048&&(p(y),p(F),v(y*3,33,S,x,B,_,j,N,y,F)),I<<=4;let fe,Me,de,Ve=0,ie=0;for(;ts[I+ie]!=-1;)fe=I+ie,Me=fe+1,de=fe+2,b(l,c,u,3*ts[fe],3*ts[Me],3*ts[de]),ie+=3,Ve++;return Ve}function b(x,g,_,w,S,L){const y=a.count*3;if(a.positionArray[y+0]=x[w],a.positionArray[y+1]=x[w+1],a.positionArray[y+2]=x[w+2],a.positionArray[y+3]=x[S],a.positionArray[y+4]=x[S+1],a.positionArray[y+5]=x[S+2],a.positionArray[y+6]=x[L],a.positionArray[y+7]=x[L+1],a.positionArray[y+8]=x[L+2],a.material.flatShading===!0){const M=(g[w+0]+g[S+0]+g[L+0])/3,C=(g[w+1]+g[S+1]+g[L+1])/3,R=(g[w+2]+g[S+2]+g[L+2])/3;a.normalArray[y+0]=M,a.normalArray[y+1]=C,a.normalArray[y+2]=R,a.normalArray[y+3]=M,a.normalArray[y+4]=C,a.normalArray[y+5]=R,a.normalArray[y+6]=M,a.normalArray[y+7]=C,a.normalArray[y+8]=R}else a.normalArray[y+0]=g[w+0],a.normalArray[y+1]=g[w+1],a.normalArray[y+2]=g[w+2],a.normalArray[y+3]=g[S+0],a.normalArray[y+4]=g[S+1],a.normalArray[y+5]=g[S+2],a.normalArray[y+6]=g[L+0],a.normalArray[y+7]=g[L+1],a.normalArray[y+8]=g[L+2];if(a.enableUvs){const M=a.count*2;a.uvArray[M+0]=x[w+0],a.uvArray[M+1]=x[w+2],a.uvArray[M+2]=x[S+0],a.uvArray[M+3]=x[S+2],a.uvArray[M+4]=x[L+0],a.uvArray[M+5]=x[L+2]}a.enableColors&&(a.colorArray[y+0]=_[w+0],a.colorArray[y+1]=_[w+1],a.colorArray[y+2]=_[w+2],a.colorArray[y+3]=_[S+0],a.colorArray[y+4]=_[S+1],a.colorArray[y+5]=_[S+2],a.colorArray[y+6]=_[L+0],a.colorArray[y+7]=_[L+1],a.colorArray[y+8]=_[L+2]),a.count+=3}this.addBall=function(x,g,_,w,S,L){const y=Math.sign(w);w=Math.abs(w);const M=L!=null;let C=new st(x,g,_);if(M)try{C=L instanceof st?L:Array.isArray(L)?new st(Math.min(Math.abs(L[0]),1),Math.min(Math.abs(L[1]),1),Math.min(Math.abs(L[2]),1)):new st(L)}catch{C=new st(x,g,_)}const R=this.size*Math.sqrt(w/S),F=_*this.size,D=g*this.size,I=x*this.size;let O=Math.floor(F-R);O<1&&(O=1);let q=Math.floor(F+R);q>this.size-1&&(q=this.size-1);let j=Math.floor(D-R);j<1&&(j=1);let W=Math.floor(D+R);W>this.size-1&&(W=this.size-1);let te=Math.floor(I-R);te<1&&(te=1);let se=Math.floor(I+R);se>this.size-1&&(se=this.size-1);let N,V,K,le,he,B,ge,fe,Me,de,Ve;for(K=O;K<q;K++)for(he=this.size2*K,fe=K/this.size-_,Me=fe*fe,V=j;V<W;V++)for(le=he+this.size*V,ge=V/this.size-g,de=ge*ge,N=te;N<se;N++)if(B=N/this.size-x,Ve=w/(1e-6+B*B+de+Me)-S,Ve>0){this.field[le+N]+=Ve*y;const ie=Math.sqrt((N-I)*(N-I)+(V-D)*(V-D)+(K-F)*(K-F))/R,ne=1-ie*ie*ie*(ie*(ie*6-15)+10);this.palette[(le+N)*3+0]+=C.r*ne,this.palette[(le+N)*3+1]+=C.g*ne,this.palette[(le+N)*3+2]+=C.b*ne}},this.addPlaneX=function(x,g){const _=this.size,w=this.yd,S=this.zd,L=this.field;let y,M,C,R,F,D,I,O=_*Math.sqrt(x/g);for(O>_&&(O=_),y=0;y<O;y++)if(D=y/_,R=D*D,F=x/(1e-4+R)-g,F>0)for(M=0;M<_;M++)for(I=y+M*w,C=0;C<_;C++)L[S*C+I]+=F},this.addPlaneY=function(x,g){const _=this.size,w=this.yd,S=this.zd,L=this.field;let y,M,C,R,F,D,I,O,q=_*Math.sqrt(x/g);for(q>_&&(q=_),M=0;M<q;M++)if(D=M/_,R=D*D,F=x/(1e-4+R)-g,F>0)for(I=M*w,y=0;y<_;y++)for(O=I+y,C=0;C<_;C++)L[S*C+O]+=F},this.addPlaneZ=function(x,g){const _=this.size,w=this.yd,S=this.zd,L=this.field;let y,M,C,R,F,D,I,O,q=_*Math.sqrt(x/g);for(q>_&&(q=_),C=0;C<q;C++)if(D=C/_,R=D*D,F=x/(1e-4+R)-g,F>0)for(I=S*C,M=0;M<_;M++)for(O=I+M*w,y=0;y<_;y++)L[O+y]+=F},this.setCell=function(x,g,_,w){const S=this.size2*_+this.size*g+x;this.field[S]=w},this.getCell=function(x,g,_){const w=this.size2*_+this.size*g+x;return this.field[w]},this.blur=function(x=1){const g=this.field,_=g.slice(),w=this.size,S=this.size2;for(let L=0;L<w;L++)for(let y=0;y<w;y++)for(let M=0;M<w;M++){const C=S*M+w*y+L;let R=_[C],F=1;for(let D=-1;D<=1;D+=2){const I=D+L;if(!(I<0||I>=w))for(let O=-1;O<=1;O+=2){const q=O+y;if(!(q<0||q>=w))for(let j=-1;j<=1;j+=2){const W=j+M;if(W<0||W>=w)continue;const te=S*W+w*q+I,se=_[te];F++,R+=x*(se-R)/F}}}g[C]=R}},this.reset=function(){for(let x=0;x<this.size3;x++)this.normal_cache[x*3]=0,this.field[x]=0,this.palette[x*3]=this.palette[x*3+1]=this.palette[x*3+2]=0},this.update=function(){this.count=0;const x=this.size-2;for(let g=1;g<x;g++){const _=this.size2*g,w=(g-this.halfsize)/this.halfsize;for(let S=1;S<x;S++){const L=_+this.size*S,y=(S-this.halfsize)/this.halfsize;for(let M=1;M<x;M++){const C=(M-this.halfsize)/this.halfsize,R=L+M;f(C,y,w,R,this.isolation)}}}this.geometry.setDrawRange(0,this.count),o.getAttribute("position").needsUpdate=!0,o.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(o.getAttribute("uv").needsUpdate=!0),this.enableColors&&(o.getAttribute("color").needsUpdate=!0),this.count/3>r&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(e)}}const a0=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),ts=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);let Ja=document.getElementById("space-system-button"),Ka=document.getElementById("solar-system-button"),Qa=document.getElementById("earth-system-button");document.getElementById("topography-system-button");window.onload=function(){new URLSearchParams(window.location.search).get("view")==="ganymede"?Ts("Ganymede"):As()};let Yl=()=>{};function eo(){Yl();const s=new AbortController,e=new Set,t=[];let n=!0;return Yl=()=>{n=!1,s.abort(),e.forEach(i=>window.cancelAnimationFrame(i)),t.forEach(i=>i())},{frame(i){if(!n)return;const r=window.requestAnimationFrame(o=>{e.delete(r),n&&i(o)});return e.add(r),r},listen(i,r,o={}){window.addEventListener(i,r,{...o,signal:s.signal})},own(i){t.push(i)}}}function to(){for(const oe of["earth","solar","space"])document.getElementById(oe+"-system-button").setAttribute("aria-pressed",String(oe==="space"));const s=eo(),e=oe=>s.frame(oe),t=66743e-15,n=198847e25,i=1496e8,r=3154e4,o=200/i;document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(oe=>{oe.style.display="block"}),document.getElementById("cut-earth-button").style.display="none",document.getElementById("exit-clipping-button").style.display="none";let a=null,l=null;s.listen("click",()=>{const oe=document.getElementById("bg-music");oe&&oe.play()},{once:!0});const c=document.querySelector(".webgl"),u=new yr({canvas:c,antialias:!0});u.setSize(window.innerWidth,window.innerHeight),u.setClearColor(16),u.setPixelRatio(window.devicePixelRatio);const d=new vs,h=new $t(70,window.innerWidth/window.innerHeight,.1,5e3);h.position.set(0,400,800);const m=new Es(h,u.domElement);s.own(()=>{m.dispose(),u.dispose()}),m.enableDamping=!0,m.autoRotate=!0,m.autoRotateSpeed=.03;const p=new Tt().load("Texture_planets/Milkyway.jpg",()=>{u.setClearColor(0,1)});p.mapping=cs,p.colorSpace=Jt,d.background=p,s.listen("resize",()=>{u.setSize(window.innerWidth,window.innerHeight),h.aspect=window.innerWidth/window.innerHeight,h.updateProjectionMatrix()});let f=n;const b=new Tt().load("Texture_planets/Sun-texture.jpg"),x=new bt(60,64,64),g=new gr({map:b,emissive:16763955,emissiveMap:b,emissiveIntensity:1.5,metalness:.2,roughness:.5}),_=new nt(x,g);d.add(_);const w=new lr(16768392,10,0,2);w.position.set(0,0,0),d.add(w);const S=new bt(90,64,64),L=new nn({color:16755251,transparent:!0,opacity:.15,blending:bn,side:Gt,depthWrite:!1}),y=new nt(S,L),M=new Ss(3355494,.6);d.add(M);function C(){const oe=Date.now()*.001;_.rotation.y-=.002,y.rotation.y-=.001,y.material.opacity=.12+.03*Math.sin(oe*2),e(C)}C();const R=document.createElement("div");R.id="composition-chart-container",R.innerHTML=`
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
    `,document.body.appendChild(R);let F=0,D=0,I=0,O=!1,q=!0;const j=[{x:0,y:0}],W=[{x:0,y:0}],te=R.querySelector("#space-collision-count"),se=R.querySelector("#space-sun-count"),N=R.querySelector("#space-pause"),V=document.createElement("div");V.classList.add("simulation-time"),V.style.cssText=`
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
    `,V.innerText="Simulated time: 0 yr",document.body.appendChild(V),setTimeout(()=>V.style.opacity=1,100);let K=t,le=2e5,he=1e6,B=0;const ge=1e3;let fe=1;const Me=R.querySelector("#space-collision-mode"),de=R.querySelector("#space-collision-note"),Ve=te.nextSibling;function ie(){te.textContent=D,Ve.textContent=D===1?" merger ":" mergers "}function ne(){de.textContent=ot?"Two bodies aimed at each other using physical radii.":Me.value==="showcase"?`Pairs start on converging paths. Contact distance is enlarged ×${ge.toLocaleString()}.`:"Collisions use physical radii. They can be rare in a wide disk."}let ye=0;const Oe=3e3;let xe=.02*i,Fe=4e3;const Re=64;let ke={rMin:.5*i,rMax:5*i,thickness:.05*i},ve=300;const Ee=[],P=new nn({color:16777215,transparent:!0,opacity:.9});function E(oe){const _e=ke.rMin+Math.random()*(ke.rMax-ke.rMin),We=Math.random()*Math.PI*2,Ze=(oe==null?void 0:oe.pos)??new z(_e*Math.cos(We),(Math.random()-.5)*2*ke.thickness,_e*Math.sin(We)),tt=Math.hypot(Ze.x,Ze.z),Ie=Math.atan2(Ze.z,Ze.x),A=Math.sqrt(K*f/tt),H=(oe==null?void 0:oe.vel)??new z(-A*Math.sin(Ie),(Math.random()-.5)*.01*A,A*Math.cos(Ie)),ae=1e21+Math.random()*9e21,J=Math.cbrt(3*ae/(4*Math.PI*Oe)),we=3*i,Ae=tt>we?Math.random()*.3+.1:Math.random()*.05,He=tt<1.5*i?Math.random()*.4+.2:Math.random()*.1,lt=Math.max(0,1-Ae-He),ht=new st().setHSL(.6-.4*Ae,1,.55),Et=new bt(Math.max(J*o*Fe,.5),16,16),Lt=new gr({color:ht,emissive:ht.clone().multiplyScalar(.3)}),Rt=new nt(Et,Lt);Rt.position.copy(Ze.clone().multiplyScalar(o)),d.add(Rt);const dn=new _t,qi=new Float32Array(Re*3),Hn=new Float32Array(Re*3);for(let hi=0;hi<Re;hi++){Rt.position.toArray(qi,hi*3);const zc=Math.pow(hi/(Re-1),1.8);Hn.fill(zc,hi*3,hi*3+3)}dn.setAttribute("position",new It(qi,3).setUsage(Ii)),dn.setAttribute("color",new It(Hn,3)),dn.setDrawRange(0,0);const _r=new Fi({color:ht,vertexColors:!0,transparent:!0,opacity:.55,depthWrite:!1,blending:bn}),Cs=new Va(dn,_r);return Cs.frustumCulled=!1,d.add(Cs),{pos:Ze,vel:H,mass:ae,radius:J,mesh:Rt,active:!0,trail:Cs,composition:{H2O:Ae,Fe:He,SiO2:lt},trailIndex:0}}function Y(oe){for(const _e of[oe.mesh,oe.trail])d.remove(_e),_e.geometry.dispose(),_e.material.dispose()}function ue(oe){if(Me.value!=="showcase")return[];const _e=Math.min(ke.rMin,ke.rMax),Ze=Math.max(ke.rMin,ke.rMax)-_e;if(Ze<.045*i)return[];const tt=Math.min(14,Math.floor(oe/10)),Ie=[],A=Math.random()*2*Math.PI;for(let H=0;H<tt;H++){const ae=_e+Ze*(.25+.5*Math.random()),J=A+2*Math.PI*H/tt,we=new z(Math.cos(J),0,Math.sin(J)),Ae=new z(-we.z,0,we.x).multiplyScalar(Math.sqrt(K*f/ae)),He=Math.min((.026+.024*Math.random())*i,Ze*.22),lt=(Math.random()-.5)*ke.thickness,ht=500+Math.random()*650;for(const Et of[-1,1]){const Lt=we.clone().multiplyScalar(ae+Et*He);Lt.y=lt;const Rt=Ae.clone().addScaledVector(we,-Et*ht);Ie.push({pos:Lt,vel:Rt})}}return Ie}function ce(oe,_e=ue(oe)){for(const We of Ee)We.active&&Y(We);Ee.length=0;for(let We=0;We<oe;We++)Ee.push(E(_e[We]))}ce(ve);const pe=new an;d.add(pe);function k(oe){const _e=new nt(new Xa(.78,1,40),P.clone());_e.position.copy(oe).multiplyScalar(o),_e.scale.setScalar(3),pe.add(_e),_e.userData.start=performance.now()}function re(oe){for(const _e of[...pe.children]){const We=(oe-_e.userData.start)/1600;if(We>=1){pe.remove(_e),_e.geometry.dispose(),_e.material.dispose();continue}_e.quaternion.copy(h.quaternion),_e.scale.setScalar(4+33*We),_e.material.opacity=(1-We)**1.5}}const X={H2O:0,Fe:0,SiO2:0};function Le(){let oe=0,_e=0,We=0,Ze=0;for(const tt of Ee)tt.active&&(oe+=tt.mass,_e+=tt.composition.H2O*tt.mass,We+=tt.composition.Fe*tt.mass,Ze+=tt.composition.SiO2*tt.mass);oe!==0&&(X.H2O=(_e/oe).toFixed(3),X.Fe=(We/oe).toFixed(3),X.SiO2=(Ze/oe).toFixed(3))}let be={name:"None",mass:0,radius:0,density:0,H2O:0,Fe:0,SiO2:0};const Te=document.getElementById("chart-mode"),Ue=document.getElementById("toggle-chart"),ze=document.getElementById("charts"),$e=(oe,_e)=>({type:"line",data:{datasets:[{label:oe,data:[],borderColor:_e,fill:!1,tension:.2}]},options:{animation:!1,plugins:{legend:{labels:{color:"#fff"}}},scales:{x:{type:"linear",min:0,ticks:{color:"#ccc",callback:We=>Number(We.toPrecision(3))},title:{text:"Simulated years",color:"#ccc",display:!0}},y:{ticks:{color:"#ccc"},beginAtZero:!0,title:{text:"%",color:"#ccc",display:!0}}}}}),Qe=new Chart(document.getElementById("chart-h2o"),$e("H₂O (%)","#44aaff")),mt=new Chart(document.getElementById("chart-fe"),$e("Fe (%)","#ffaa44")),U=new Chart(document.getElementById("chart-sio2"),$e("SiO₂ (%)","#88ff88")),ee=[Qe,mt,U],me=$e("Body mergers","#ffb378");me.data.datasets[0].stepped="before",me.data.datasets.push({label:"Sun absorptions",borderColor:"#94ceff",stepped:"before",data:[]}),me.options.scales.y.title.text="Cumulative events",me.options.scales.y.ticks.precision=0,me.options.scales.y.suggestedMax=1,me.options.elements={point:{radius:0,hitRadius:8}};const Ce=new Chart(document.getElementById("chart-collisions"),me);s.own(()=>{for(const oe of[Ce,...ee])oe.destroy()}),Ue.addEventListener("click",()=>{ze.style.display==="none"?(ze.style.display="block",q=!0,Ue.textContent="Hide graphs"):(ze.style.display="none",Ue.textContent="Show graphs")});function Be(oe,_e,We){const Ze=oe.lengthSq()-We*We;if(Ze<=0)return 0;const tt=_e.lengthSq(),Ie=-oe.dot(_e);if(Ie<=0||tt===0)return null;const A=Ie*Ie-tt*Ze;if(A<0)return null;const H=Ze/(Ie+Math.sqrt(A));return H<=1?H:null}const Je=new z,ut=new z;function vt(oe){const _e=he*he;for(let Ie=0;Ie<Ee.length;Ie++){const A=Ee[Ie];if(!A.active)continue;const H=A.pos.lengthSq()+_e;H>0&&A.vel.addScaledVector(A.pos,-K*f*oe/H**1.5);for(let ae=Ie+1;ae<Ee.length;ae++){const J=Ee[ae];if(!J.active)continue;Je.subVectors(J.pos,A.pos);const we=Je.lengthSq()+_e;if(we===0)continue;const Ae=K*oe/we**1.5;A.vel.addScaledVector(Je,J.mass*Ae),J.vel.addScaledVector(Je,-A.mass*Ae)}}for(const Ie of Ee)Ie.active&&Ie.vel.multiplyScalar(1-B);const We=ot?1:fe*(Me.value==="showcase"?ge:1),Ze=[];for(let Ie=0;Ie<Ee.length;Ie++){const A=Ee[Ie];if(!A.active)continue;const H=Be(A.pos,ut.copy(A.vel).multiplyScalar(oe),xe);H!==null&&Ze.push({time:H,a:A});for(let ae=Ie+1;ae<Ee.length;ae++){const J=Ee[ae];if(!J.active)continue;Je.subVectors(J.pos,A.pos),ut.subVectors(J.vel,A.vel).multiplyScalar(oe);const we=Be(Je,ut,We*(A.radius+J.radius));we!==null&&Ze.push({time:we,a:A,b:J})}}Ze.sort((Ie,A)=>Ie.time-A.time);const tt=new Set;for(const{time:Ie,a:A,b:H}of Ze){if(!A.active||tt.has(A)||H&&(!H.active||tt.has(H)))continue;const ae=(F+Ie*oe)/r;if(H){const J=A.mass+H.mass,we=H.mass/J;A.pos.lerp(H.pos,we),A.vel.lerp(H.vel,we),k(Je.copy(A.pos).addScaledVector(A.vel,Ie*oe)),ye>0&&(Je.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),A.vel.addScaledVector(Je,ye*A.vel.length()));for(const He of Object.keys(A.composition))A.composition[He]+=(H.composition[He]-A.composition[He])*we;A.mass=J,A.radius=Math.cbrt(3*J/(4*Math.PI*Oe)),A.mesh.scale.setScalar(Math.max(A.radius*o*Fe,.5)/A.mesh.geometry.parameters.radius);const Ae=A.mesh.material.color.setHSL(.6-.4*A.composition.H2O,1,.55);A.mesh.material.emissive.copy(Ae).multiplyScalar(.3),A.trail.material.color.copy(Ae),A.trailIndex=0,tt.add(A),H.active=!1,Y(H),j.push({x:ae,y:++D}),ot&&(Pt=performance.now()+650)}else A.active=!1,Y(A),W.push({x:ae,y:++I});q=!0}for(const Ie of Ee){if(!Ie.active)continue;Ie.pos.addScaledVector(Ie.vel,oe),Ie.mesh.position.copy(Ie.pos).multiplyScalar(o);const A=Ie.trail.geometry.attributes.position,H=(Re-1)*3;Math.hypot(Ie.mesh.position.x-A.array[H],Ie.mesh.position.y-A.array[H+1],Ie.mesh.position.z-A.array[H+2])>Math.max(Ie.mesh.position.length()*.35,1)&&(Ie.trailIndex=0),A.array.copyWithin(0,3),Ie.mesh.position.toArray(A.array,H),Ie.trailIndex=Math.min(Ie.trailIndex+1,Re),A.needsUpdate=!0,Ie.trail.geometry.setDrawRange(Re-Ie.trailIndex,Ie.trailIndex)}F+=oe,q&&(ie(),se.textContent=`${I} absorbed by the Sun`)}let Mt=0,ot=!1,Pt=1/0;const Ct=new Intl.NumberFormat(void 0,{maximumFractionDigits:2});function en(oe){e(en),window.TWEEN&&TWEEN.update(),!O&&oe>=Pt&&(Pt=1/0,T(!0)),O||vt(ot?2e4:le);const _e=F/r;if((q||!O&&oe-Mt>=250)&&(Mt=oe,q=!1,V.textContent=`Simulated time: ${Ct.format(_e)} yr`,Le(),ze.style.display!=="none")){const We=Te.value==="average"?X:be;ee.forEach((Ze,tt)=>{const Ie=Ze.data.datasets[0].data;Ie.push({x:_e,y:Te.value==="average"?100*We[["H2O","Fe","SiO2"][tt]]:We[["H2O","Fe","SiO2"][tt]]}),Ie.length>500&&Ie.shift(),Ze.options.scales.y.max=100,Ze.update("none")}),[j,W].forEach((Ze,tt)=>{Ce.data.datasets[tt].data=[...Ze,{x:_e,y:Ze.at(-1).y}]}),Ce.update("none")}re(oe),a&&(a.visible=l.active,a.position.copy(l.mesh.position)),m.update(),u.render(d,h)}e(en),s.listen("resize",()=>{sizes.width=window.innerWidth,sizes.height=window.innerHeight,h.updateProjectionMatrix(),h.aspect=sizes.width/sizes.height,u.setSize(sizes.width,sizes.height)});const Mn=oe=>{if(oe===0)return{m:0,e:0};const _e=Math.floor(Math.log10(Math.abs(oe)));return{m:oe/Math.pow(10,_e),e:_e}},Ke=(oe,_e)=>oe*Math.pow(10,_e);function at(){for(const oe of Ee){if(!oe.active)continue;const _e=Math.max(1e-6,Math.sqrt(oe.pos.x*oe.pos.x+oe.pos.z*oe.pos.z)),We=Math.atan2(oe.pos.z,oe.pos.x),Ze=Math.sqrt(Math.max(0,K*f/_e));oe.vel.set(-Ze*Math.sin(We),0,Ze*Math.cos(We)),oe.vel.addScaledVector(new z(Math.random()-.5,(Math.random()-.5)*.1,Math.random()-.5).normalize(),Ze*.05)}}function T(oe){O=oe,N.textContent=O?"Resume":"Pause",q=!0}function $(){F=0,Pt=1/0,D=I=0,a&&(d.remove(a),a.geometry.dispose(),a.material.dispose(),a=null),Object.assign(be,{name:"None",mass:0,radius:0,density:0,H2O:0,Fe:0,SiO2:0}),j.splice(1),W.splice(1),ie(),se.textContent="0 absorbed by the Sun";for(const oe of ee)oe.data.datasets[0].data.length=0;re(1/0),T(!1),ne()}function Q(oe){ve=Math.round(oe),ot=!1,ce(ve),$()}R.querySelector("#space-impact-demo").onclick=()=>{const oe=2*i;ce(2,[-1,1].map(_e=>({pos:new z(_e*.035*i,0,oe),vel:new z(-_e*3200,0,0)}))),m.target.set(0,0,oe*o),h.position.set(0,13,oe*o+27),ot=!0,$()},R.querySelector("#space-reseed").onclick=()=>{m.target.set(0,0,0),h.position.set(0,400,800),Q(ve)},N.onclick=()=>T(!O),Me.onchange=()=>Q(ve),ne();const G=new Zl({width:320});G.domElement.style.cssText=`
        position: absolute;
        top: 160px;
        right: 20px;
        z-index: 100;
        background: rgba(0,0,0,0.6);
        border-radius: 8px;
    `;const Z=G.addFolder("Physics");Z.add({sunMass:f},"sunMass",1e28,1e32,1e28).name("Sun mass (kg)").onChange(oe=>{f=oe});const Pe=Mn(K),Ge={mantissa:Pe.m,exponent:Pe.e},et=Z.addFolder("G (scientific)");et.add(Ge,"mantissa",.1,9.99,.01).name("mantissa").onChange(()=>{K=Ke(Ge.mantissa,Ge.exponent)}),et.add(Ge,"exponent",-11,-1,1).name("exponent (10^e)").onChange(()=>{K=Ke(Ge.mantissa,Ge.exponent)}),Z.add({dt:le},"dt",1,1e6,100).name("Time step (s)").onChange(oe=>{le=oe}),Z.add({softening:he},"softening",0,1e10,1e8).name("Softening (m)").onChange(oe=>{he=oe});const Ne={sunSwallowAU:xe/i};Z.add(Ne,"sunSwallowAU",.001,.2,.001).name("Sun swallow R (AU)").onChange(oe=>{xe=oe*i}),Z.add({drag:B},"drag",0,.01,1e-4).name("Gas drag").onChange(oe=>{B=oe}),Z.add({mergeFactor:fe},"mergeFactor",.8,3,.05).name("Merge factor").onChange(oe=>{fe=oe}),Z.add({collisionNoise:ye},"collisionNoise",0,.5,.01).name("Collision noise").onChange(oe=>{ye=oe});const je=G.addFolder("Disk / Particles");je.add({N:ve},"N",50,5e3,50).name("# Planetesimals").onFinishChange(oe=>Q(oe));const Xe={rMin:ke.rMin/i,rMax:ke.rMax/i,thickness:ke.thickness/i};for(const[oe,_e,We,Ze,tt]of[["rMin",.1,10,.1,"Inner radius (AU)"],["rMax",.5,30,.1,"Outer radius (AU)"],["thickness",0,1,.01,"Half-thickness (AU)"]])je.add(Xe,oe,_e,We,Ze).name(tt).onChange(Ie=>{ke[oe]=Ie*i});G.addFolder("Visual Settings").add({visualSizeFactor:Fe},"visualSizeFactor",1,1e4,10).name("Planet size ×").onChange(oe=>{Fe=oe;for(const _e of Ee)if(_e.mesh&&_e.active){const We=Math.max(_e.radius*o*Fe,.5)/(_e.mesh.geometry.parameters.radius||1);_e.mesh.scale.setScalar(We)}});const it=G.addFolder("Actions");it.add({reseed:()=>Q(ve)},"reseed").name("Reseed disk"),it.add({reinit:()=>at()},"reinit").name("Re-init velocities");const dt=G.addFolder("Average Composition");dt.add(X,"H2O").name("Water").listen(),dt.add(X,"Fe").name("Iron").listen(),dt.add(X,"SiO2").name("Silicates").listen();const ft=G.addFolder("Selected Planet");ft.add(be,"name").name("Name").listen(),ft.add(be,"mass").name("Mass (kg)").listen(),ft.add(be,"radius").name("Radius (km)").listen(),ft.add(be,"density").name("Density (kg/m³)").listen(),ft.add(be,"H2O").name("H₂O (%)").listen(),ft.add(be,"Fe").name("Fe (%)").listen(),ft.add(be,"SiO2").name("SiO₂ (%)").listen();const gt=new Ms,rt=new Se;s.listen("click",oe=>{if(oe.target!==u.domElement)return;rt.x=oe.clientX/window.innerWidth*2-1,rt.y=-(oe.clientY/window.innerHeight)*2+1,gt.setFromCamera(rt,h);const _e=gt.ray;let We=null,Ze=1/0;const tt=2;for(const Ie of Ee){if(!Ie.active)continue;const H=new z().subVectors(Ie.mesh.position,_e.origin).dot(_e.direction);if(H<0)continue;_e.origin.clone().addScaledVector(_e.direction,H).distanceTo(Ie.mesh.position)<Ie.mesh.geometry.parameters.radius*Ie.mesh.scale.x+tt&&H<Ze&&(We=Ie,Ze=H)}if(We){const Ie=We,A=4/3*Math.PI*Math.pow(Ie.radius,3),H=Ie.mass/A,ae=Ie.composition;be.name=`Planet ${Ee.indexOf(Ie)}`,be.mass=Ie.mass.toExponential(2)+" kg",be.radius=(Ie.radius/1e3).toFixed(1)+" km",be.density=H.toFixed(0)+" kg/m³",be.H2O=(ae.H2O*100).toFixed(1),be.Fe=(ae.Fe*100).toFixed(1),be.SiO2=(ae.SiO2*100).toFixed(1),a&&d.remove(a);const J=new bt(Ie.mesh.geometry.parameters.radius*Ie.mesh.scale.x*1.4,32,32),we=new nn({color:16777215,transparent:!0,opacity:.25,blending:bn,depthWrite:!1});a=new nt(J,we),l=Ie,a.position.copy(Ie.mesh.position),d.add(a)}else a&&d.remove(a),a=null,be.name="None",be.mass=0,be.radius=0,be.density=0,be.H2O=0,be.Fe=0,be.SiO2=0});function Ye(){var oe;document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(_e=>_e.remove()),G&&((oe=G.destroy)==null||oe.call(G)),d.traverse(_e=>{_e.geometry&&_e.geometry.dispose(),_e.material&&_e.material.dispose()}),u.dispose()}Ja.onclick=()=>{Ye(),to()},Ka.onclick=()=>{Ye(),Ts()},Qa.onclick=()=>{Ye(),As()}}function Ts(s){for(const ve of["earth","solar","space"])document.getElementById(ve+"-system-button").setAttribute("aria-pressed",String(ve==="solar"));const e=eo(),t=ve=>e.frame(ve);e.listen("click",()=>{document.getElementById("bg-music").play()}),Ja.onclick=function(){n(),to()},Ka.onclick=function(){n(),Ts()},Qa.onclick=function(){n(),As()};function n(){for(let ve=o.children.length-1;ve>=0;ve--){let Ee=o.children[ve];Ee instanceof nt&&(Ee.geometry.dispose(),Ee.material.dispose(),o.remove(Ee))}}let i=document.getElementById("cut-earth-button");i.style.display="none";let r=document.getElementById("exit-clipping-button");r.style.display="none";var o=new vs,a=new $t(75,window.innerWidth/window.innerHeight,.005,1e3);const l=document.querySelector(".webgl");var c=new yr({canvas:l});c.setPixelRatio(2);const u={width:innerWidth,height:innerHeight};var d=new Es(a,c.domElement);e.own(()=>{d.dispose(),c.dispose()}),d.enableZoom=!0,d.enableRotate=!0,d.minDistance=0,d.maxDistance=50,d.rotateSpeed=.5,d.zoomSpeed=.5,d.enableDamping=!0,d.autoRotate=!0,d.autoRotateSpeed=.1;var g=[],h=new an,m=[],v=new Ya,p=new Tt().load("Texture_planets/Milkyway.jpg"),f=new bt(100,64,64),b=new nn({map:p});b.side=Gt,b.renderOrder=-1;var x=new nt(f,b);o.add(x),o.add(h);var g=[],_=[{name:"Sun",radius:3,distance:0,color:16763955,info:"Hot sun.",rotationSpeed:.01,orbitSpeed:0},{name:"Mercury",radius:.05,distance:5.8,color:12171705,info:"Mercury is the closest planet to the sun and is known for its extreme temperatures.",rotationSpeed:.02,orbitSpeed:.03},{name:"Venus",radius:.1,distance:6.2,color:16750899,info:"Venus is the second planet from the sun and is known for its thick atmosphere.",rotationSpeed:.03,orbitSpeed:.02},{name:"Earth",radius:.1,distance:6.5,color:3381759,info:"Earth is the third planet from the sun and is the only known planet to support life.",rotationSpeed:.04,orbitSpeed:.01},{name:"Mars",radius:.1,distance:9.5,color:16729344,info:"Mars is the fourth planet from the sun and is known as the Red Planet due to its reddish appearance.",rotationSpeed:.05,orbitSpeed:.009},{name:"Jupiter",radius:.25,distance:10.7,color:16113232,info:"Jupiter is the fifth planet from the sun and is the largest planet in our solar system.",rotationSpeed:.06,orbitSpeed:.008},{name:"Saturn",radius:.2,distance:16,color:15657130,info:"Saturn is the sixth planet from the sun and is known for its large ring system.",rotationSpeed:.07,orbitSpeed:.007},{name:"Uranus",radius:.15,distance:25.7,color:6724095,info:"Uranus is the seventh planet from the sun and is known for its unique tilt on its axis.",rotationSpeed:.08,orbitSpeed:.006},{name:"Neptune",radius:.15,distance:36.6,color:3394815,info:"Neptune is the eighth planet from the sun and is known for its blue color.",rotationSpeed:.08,orbitSpeed:.005}],w=new Tt().load("Texture_planets/Sun-texture.jpg"),S=new bt(_[0].radius,64,64),L=new nn({map:w}),y=new nt(S,L);h.add(y),m.push(y);for(var M=1;M<_.length;M++){const ve=_[M].name==="Earth";var C=new bt(_[M].radius,ve?180:64,ve?90:64),R=new Tt().load(ve?"Texture_planets/Earth2-texture.jpg":"Texture_planets/"+_[M].name+"-texture.jpg");if(_[M].name==="Venus"){R.flipY=!1,R.repeat.x=-1,R.offset.x=1;const Ee=R;e.own(()=>Ee.dispose())}var F;if(ve){R.colorSpace=Jt,R.anisotropy=Math.min(8,c.capabilities.getMaxAnisotropy());const Ee=new Tt().load("Texture_planets/Earth-bump-map.jpg");F=new Kn({map:R,displacementMap:Ee,displacementScale:.006,bumpMap:Ee,bumpScale:.0015,shininess:8});const P=C,E=F,Y=R;e.own(()=>{P.dispose(),E.dispose(),Y.dispose(),Ee.dispose()})}else F=new nn({map:R});var D=new nt(C,F);D.position.x=_[M].distance,h.add(D),m.push(D)}var I=new lr(16777215,1,100);I.position.set(0,0,0),o.add(I),I.intensity=2,I.color.setHex(16777215);var O=new Ss(16777215,.5);o.add(O),a.position.set(10,5,10),a.lookAt(0,0,0);const q=[],j=768,W=96;for(let ve=1;ve<_.length;ve++){const Ee=_[ve],P=Array.from({length:j},(X,Le)=>{const be=Le/j*Math.PI*2;return new z(Ee.distance*Math.cos(be),0,Ee.distance*Math.sin(be))}),E=new aa(new _t().setFromPoints(P),new Fi({color:10334148,transparent:!0,opacity:.24,depthWrite:!1}));h.add(E),g.push(E);const Y=new Float32Array((W+1)*3),ue=new Float32Array(Y.length),ce=new st(Ee.color),pe=Math.min(.45,Ee.orbitSpeed*10*2.5);for(let X=0;X<=W;X++){const Le=X/W,be=-(1-Le)*pe,Te=Math.pow(Le,1.6);Y[X*3]=Ee.distance*Math.cos(be),Y[X*3+2]=Ee.distance*Math.sin(be),ue[X*3]=ce.r*Te,ue[X*3+1]=ce.g*Te,ue[X*3+2]=ce.b*Te}const k=new _t;k.setAttribute("position",new It(Y,3)),k.setAttribute("color",new It(ue,3));const re=new Va(k,new Fi({vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1,blending:bn}));re.userData.planetIndex=ve,h.add(re),q.push(re)}e.own(()=>{for(const ve of[...g,...q])ve.geometry.dispose(),ve.material.dispose()}),e.listen("resize",()=>{u.width=window.innerWidth,u.height=window.innerHeight,a.updateProjectionMatrix(),a.aspect=u.width/u.height,c.setSize(u.width,u.height)});const te=m[3],se=.027,N=.28,V=new Tt().load("Texture_planets/Moon-texture.jpg");V.colorSpace=Jt,V.anisotropy=Math.min(8,c.capabilities.getMaxAnisotropy());const K=new nt(new bt(se,48,32),new gr({map:V,roughness:1,metalness:0}));K.position.copy(te.position).add(new z(N,0,0)),h.add(K);const le=new aa(new _t().setFromPoints(Array.from({length:96},(ve,Ee)=>new z(N*Math.cos(Ee/96*Math.PI*2),0,N*Math.sin(Ee/96*Math.PI*2)))),new Fi({color:10333892,transparent:!0,opacity:.6}));h.add(le),e.own(()=>{K.geometry.dispose(),K.material.dispose(),V.dispose(),le.geometry.dispose(),le.material.dispose()});const he=m[_.findIndex(ve=>ve.name==="Jupiter")],B=.041,ge=.65,fe=new Tt().load("Texture_planets/Ganymede-texture.jpg");fe.colorSpace=Jt,fe.anisotropy=Math.min(8,c.capabilities.getMaxAnisotropy());const Me=new nt(new bt(B,48,32),new gr({map:fe,roughness:1,metalness:0}));Me.position.copy(he.position).add(new z(ge,0,0)),h.add(Me);const de=new aa(new _t().setFromPoints(Array.from({length:96},(ve,Ee)=>new z(ge*Math.cos(Ee/96*Math.PI*2),0,ge*Math.sin(Ee/96*Math.PI*2)))),new Fi({color:12174810,transparent:!0,opacity:.6}));de.position.copy(he.position),h.add(de),e.own(()=>{Me.geometry.dispose(),Me.material.dispose(),fe.dispose(),de.geometry.dispose(),de.material.dispose()});const Ve=[...m,K,Me],ie=[..._,{name:"Moon",radius:se,info:"Earth’s natural satellite. Watch it orbit Earth as both travel around the Sun. The lunar orbit and speed are exaggerated for visibility. Surface imagery: NASA’s Scientific Visualization Studio / LROC (CGI Moon Kit)."},{name:"Ganymede",radius:B,info:"Ganymede is Jupiter’s largest moon and the largest moon in the Solar System. Explore its contrasting dark cratered terrain and bright grooved terrain. It travels around Jupiter as Jupiter orbits the Sun. Sizes, distances and speeds are exaggerated for visibility. Surface mosaic: NASA / JPL / USGS, Voyager and Galileo spacecraft."}],ne=t0({Vector3:z,planets:ie,bodies:Ve,camera:a,controls:d,lifetime:e});if(s){const ve=ie.findIndex(({name:Ee})=>Ee===s);ve>=0&&ne.selectBody(ve)}const ye=new Ms,Oe=new Se,xe=new z;let Fe=null;e.listen("pointerdown",ve=>{ve.target!==l||ve.button!==0||(Fe={x:ve.clientX,y:ve.clientY,id:ve.pointerId,dragged:!1})}),e.listen("pointermove",ve=>{Fe&&ve.pointerId===Fe.id&&Math.hypot(ve.clientX-Fe.x,ve.clientY-Fe.y)>6&&(Fe.dragged=!0)}),e.listen("pointercancel",()=>{Fe=null}),e.listen("pointerup",ve=>{const Ee=Fe;if(Fe=null,!Ee||Ee.id!==ve.pointerId||Ee.dragged||ve.target!==l)return;const P=l.getBoundingClientRect();Oe.set((ve.clientX-P.left)/P.width*2-1,-(ve.clientY-P.top)/P.height*2+1),ye.setFromCamera(Oe,a);const E=ye.intersectObjects(Ve,!1)[0];for(const ue of ne.researchSites){if(!ue.marker.visible||!ue.marker.parent.visible)continue;const ce=ye.intersectObject(ue.marker,!1)[0];if(ce&&(!E||ce.distance<E.distance)){ue.openSite();return}}let Y=E?Ve.indexOf(E.object):-1;if(Y<0){let ue=10;Ve.forEach((ce,pe)=>{if(xe.copy(ce.position).project(a),xe.z<-1||xe.z>1)return;const k=Math.hypot((xe.x+1)*P.width/2+P.left-ve.clientX,(1-xe.y)*P.height/2+P.top-ve.clientY);k<ue&&(ue=k,Y=pe)})}Y>=0&&ne.selectBody(Y)});let Re=0;function ke(){t(ke);const ve=Math.min(v.getDelta(),.1);ne.paused||(Re+=ve);for(var Ee=0;Ee<m.length;Ee++){var P=m[Ee],E=_[Ee];ne.paused||(P.rotation.y+=E.rotationSpeed*ve),P.position.x=E.distance*Math.cos(E.orbitSpeed*Re*10),P.position.z=E.distance*Math.sin(E.orbitSpeed*Re*10)}const Y=Re*1.2;K.position.copy(te.position).add(new z(N*Math.cos(Y),0,N*Math.sin(Y))),K.rotation.y=-Y,le.position.copy(te.position),le.visible=ne.showOrbits;const ue=Re*.75;Me.position.copy(he.position).add(new z(ge*Math.cos(ue),0,ge*Math.sin(ue))),Me.rotation.y=-ue,de.position.copy(he.position),de.visible=ne.showOrbits,g.forEach(ce=>{ce.visible=ne.showOrbits}),q.forEach(ce=>{ce.visible=ne.showOrbits,ce.rotation.y=-(_[ce.userData.planetIndex].orbitSpeed*Re*10)%(Math.PI*2)}),ne.update(ve),d.update(),c.setSize(u.width,u.height),c.render(o,a)}ke()}function As(){for(const B of["earth","solar","space"])document.getElementById(B+"-system-button").setAttribute("aria-pressed",String(B==="earth"));const s=eo(),e=B=>s.frame(B);s.listen("click",()=>{document.getElementById("bg-music").play()}),Ja.onclick=function(){t(),to()},Ka.onclick=function(){t(),Ts()},Qa.onclick=function(){t(),As()};function t(){document.querySelectorAll(".lil-gui").forEach(B=>B.remove()),document.querySelectorAll(".tomography-status").forEach(B=>B.remove()),document.querySelectorAll("button").forEach(B=>{(B.textContent.includes("Full Earth")||B.textContent.includes("Half Earth")||B.textContent.includes("Hidden (click for Full)"))&&B.remove()}),document.querySelectorAll("canvas").forEach(B=>{B.width===256&&B.height===32&&B.remove()});for(let B=n.children.length-1;B>=0;B--){let ge=n.children[B];ge instanceof nt&&ge!==g&&ge!==h&&(ge.geometry.dispose(),ge.material.dispose(),n.remove(ge))}}var n=new vs,i=new $t(75,window.innerWidth/window.innerHeight,.005,1e3);const r=document.querySelector(".webgl");var o=new yr({canvas:r});o.setPixelRatio(2);const a={width:innerWidth,height:innerHeight};var l=new Es(i,o.domElement);s.own(()=>{l.dispose(),o.dispose()}),l.enableZoom=!0,l.enableRotate=!0,l.minDistance=0,l.maxDistance=50,l.rotateSpeed=.5,l.zoomSpeed=.5,l.enableDamping=!0;var c=new Tt().load("Texture_planets/Milkyway.jpg"),u=new bt(100,64,64),d=new nn({map:c});d.side=Gt,d.renderOrder=-1;var h=new nt(u,d);n.add(h);for(var m=[{name:"Earth",radius:.11,color:3381759,info:"Earth is the third planet from the sun and is the only known planet to support life."}],v=0;v<m.length;v++){var p=new bt(m[v].radius,720,360),f=new Tt().load("Texture_planets/Earth2-texture.jpg"),b=new Tt().load("Texture_planets/Earth-bump-map.jpg",B=>w.alignSurface(B,.11,.015)),x=new Kn({map:f,displacementMap:b,displacementScale:.015}),g=new nt(p,x);g.position.set(0,0,0),n.add(g)}s.own(()=>{g.geometry.dispose(),g.material.dispose(),f.dispose(),b.dispose()});const _=Og();_.layers;const w=Za(g,.11,_.layerHost,{researchEnabled:!0,atmosphereEnabled:!1,detailHost:_.detailHost,onSelect:()=>_.showDetails()}),S=_.layerHost.querySelector("[data-etopo-hd]"),L=_.layerHost.querySelector(".etopo-status"),y=Fg({planet:g,camera:i,enabled:()=>S.checked,status:_.layerHost.querySelector(".regional-relief-status")});s.own(y.dispose);const M=o.capabilities.maxTextureSize>=8192?"8k":"4k";let C,R,F=null,D=!1;function I(){const B=S.checked?C??null:null;for(const ge of[g.material,F])ge&&(ge.bumpMap=B,ge.bumpScale=.006,ge.needsUpdate=!0)}S.onchange=()=>{if(I(),!S.checked){L.textContent="";return}if(C){L.textContent=M==="8k"?"8K detail loaded.":"4K detail loaded for this device.";return}L.textContent="Loading ETOPO relief…",!R&&(R=new Tt().load(`Texture_planets/Earth-ETOPO2022-${M}.jpg`,B=>{if(D){B.dispose();return}R=null,C=B,I(),S.checked&&(L.textContent=M==="8k"?"8K detail loaded.":"4K detail loaded for this device.")},void 0,()=>{D||(R==null||R.dispose(),R=null,S.checked=!1,L.textContent="Could not load ETOPO relief. Turn it on to retry.",I())}))},s.own(()=>{D=!0,C==null||C.dispose(),R==null||R.dispose()}),_.onHideDetails=()=>w.stopMedia(),s.own(()=>{w.dispose(),_.dispose()});let O=null;const q=new Ms;s.listen("pointerdown",B=>{O=B.target===r&&B.button===0?{x:B.clientX,y:B.clientY}:null}),s.listen("pointerup",B=>{if(!O||B.target!==r||!g.parent||_.root.hidden)return;const ge=Math.hypot(B.clientX-O.x,B.clientY-O.y);if(O=null,ge>6)return;const fe=r.getBoundingClientRect();if(w.pickVolcano(i,fe,B.clientX,B.clientY))return;q.setFromCamera(new Se((B.clientX-fe.left)/fe.width*2-1,-(B.clientY-fe.top)/fe.height*2+1),i);const Me=w.sites.filter(ie=>ie.marker.visible&&ie.marker.parent.visible),de=q.intersectObjects(Me.map(ie=>ie.marker),!1)[0],Ve=q.intersectObject(g,!1)[0];de&&(!Ve||de.distance<Ve.distance)&&Me.find(ie=>ie.marker===de.object).openSite()});const j=new Ya;let W=document.getElementById("cut-earth-button");W.style.display="block",W.onclick=function(){g.material.visible=!1,w.setMantleView(!0),W.style.display="none",se.style.display="block",t(),te()};function te(){const ge=[{name:"Earth",radius:.11,color:3381759,info:"Earth is the third planet from the Sun and the only known planet to support life."}][0].radius,fe=ge*.55,Me=new bt(ge,180,90),de=new Tt().load("Texture_planets/Earth2-texture.jpg"),Ve=new Tt().load("Texture_planets/Earth-bump-map.jpg"),ie=new Kn({map:de,displacementMap:Ve,displacementScale:.01,transparent:!0,opacity:.2,side:Un,depthWrite:!1,blending:bn});F=ie,I();const ne=new nt(Me,ie);n.add(ne);const ye=new bt(ge,180,90,0,Math.PI,0,Math.PI),Oe=new Tt().load("Texture_planets/Earth2-half-texture.jpg"),xe=new Tt().load("Texture_planets/Earth-half-bump-map.jpg"),Fe=new Kn({map:Oe,displacementMap:xe,displacementScale:.01,transparent:!0,opacity:.2,side:Un,depthWrite:!1,blending:bn}),Re=new nt(ye,Fe);Re.visible=!1,n.add(Re),ne.renderOrder=0,Re.renderOrder=1;const ke=new bt(fe,64,64),ve=new gr({color:5592405,roughness:.7,metalness:.4}),Ee=new nt(ke,ve);n.add(Ee);const P=new Cg(14281215,2495261,.75),E=new lr(16777215,1.8,2);E.position.set(ge*3,ge*2.2,ge*3.5);const Y=new lr(7514111,1.3,2);Y.position.set(-ge*3,ge*.8,-ge*2.5),Ee.add(P,E,Y);const ue=64;let ce,pe;function k(Ke){ce&&n.remove(ce,pe);const at=new Kn({color:4159999,emissive:465741,emissiveIntensity:.45,specular:14214911,shininess:85,transparent:!0,opacity:.74,side:Un,depthWrite:!1}),T=new Kn({color:16732223,emissive:4852485,emissiveIntensity:.4,specular:16768728,shininess:78,transparent:!0,opacity:.74,side:Un,depthWrite:!1}),$=12e4;ce=new Xl(Ke,at,!1,!1,$),pe=new Xl(Ke,T,!1,!1,$),ce.scale.setScalar(ge),pe.scale.setScalar(ge),ce.renderOrder=3,pe.renderOrder=4,n.add(ce,pe)}const re=[];for(let Ke=25;Ke<=2900;Ke+=25)re.push(Ke);const X="SP12RTS_5defquid/",be=re.map(Ke=>`SP12RTS..ES.${String(Ke).padStart(4,"0")}.eqdst.5.latlon.dat`).map(async Ke=>{const at=await fetch(`${X}${Ke}`);if(!at.ok)throw new Error(`Could not load ${Ke} (${at.status})`);return at.text()}),Te=new Zl({width:300});Te.domElement.style.cssText=`
    position:absolute;
    top:120px;
    right:20px;
    z-index:100;
    background:rgba(0,0,0,0.6);
    border-radius:8px;
  `;const Ue=document.createElement("div");Ue.className="tomography-status",Ue.textContent="Loading tomography isolayers…",Ue.style.cssText=`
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
  `,document.body.appendChild(Ue);const ze={fastThreshold:.5,slowThreshold:.6,opacity:.72,surfaceOpacity:.2,depthMin:800,depthMax:2850};let $e=null;function Qe(){return new Promise(Ke=>e(Ke))}function mt(Ke,at,T,$,Q,G,Z){const Pe=($+1)*.5*(T-1),Ge=(Q+1)*.5*(T-1),et=(G+1)*.5*(T-1),Ne=Math.floor(Pe),je=Math.floor(Ge),Xe=Math.floor(et),qe=Pe-Ne,it=Ge-je,dt=et-Xe;for(let ft=0;ft<=1;ft++){const gt=Xe+ft;if(gt<=0||gt>=T-1)continue;const rt=ft?dt:1-dt;for(let Ye=0;Ye<=1;Ye++){const oe=je+Ye;if(oe<=0||oe>=T-1)continue;const _e=Ye?it:1-it;for(let We=0;We<=1;We++){const Ze=Ne+We;if(Ze<=0||Ze>=T-1)continue;const tt=(We?qe:1-qe)*_e*rt,Ie=gt*T*T+oe*T+Ze;Ke[Ie]+=Z*tt,at[Ie]+=tt}}}}async function U(Ke){const at=ue,T=at**3,$=new Float32Array(T),Q=new Float32Array(T);for(let Ne=0;Ne<Ke.length;Ne++){const je=1-re[Ne]/6371,Xe=Ke[Ne].trim().split(`
`);for(const qe of Xe){const it=qe.trim().split(/\s+/);if(it.length<3)continue;const dt=Number(it[0])*Math.PI/180;let ft=Number(it[1]);ft>180&&(ft-=360);const gt=ft*Math.PI/180,rt=Number(it[2]);if(!Number.isFinite(rt))continue;const Ye=Math.cos(dt);mt($,Q,at,je*Ye*Math.cos(gt),je*Math.sin(dt),je*Ye*Math.sin(gt),rt)}Ne%12===0&&await Qe()}let G=new Float32Array(T),Z=new Uint8Array(T);for(let Ne=0;Ne<T;Ne++)Q[Ne]>1e-5&&(G[Ne]=$[Ne]/Q[Ne],Z[Ne]=1);const Pe=at,Ge=at*at;for(let Ne=0;Ne<3;Ne++){const je=G.slice(),Xe=Z.slice();for(let qe=1;qe<at-1;qe++){const it=qe/(at-1)*2-1;for(let dt=1;dt<at-1;dt++){const ft=dt/(at-1)*2-1;for(let gt=1;gt<at-1;gt++){const rt=qe*Ge+dt*Pe+gt;if(Z[rt])continue;const Ye=gt/(at-1)*2-1,oe=Math.sqrt(Ye*Ye+ft*ft+it*it);if(oe<1-2900/6371||oe>1.01)continue;const _e=[rt-1,rt+1,rt-Pe,rt+Pe,rt-Ge,rt+Ge];let We=0,Ze=0;for(const tt of _e)Z[tt]&&(We+=G[tt],Ze++);Ze>=2&&(je[rt]=We/Ze,Xe[rt]=1)}}}G=je,Z=Xe,await Qe()}const et=new Float32Array(T);for(let Ne=0;Ne<at;Ne++){const je=Ne/(at-1)*2-1;for(let Xe=0;Xe<at;Xe++){const qe=Xe/(at-1)*2-1;for(let it=0;it<at;it++){const dt=it/(at-1)*2-1;et[Ne*Ge+Xe*Pe+it]=(1-Math.sqrt(dt*dt+qe*qe+je*je))*6371}}}return{field:G,populated:Z,depthByCell:et}}function ee(){if(!$e)return;const{field:Ke,populated:at,depthByCell:T}=$e,$=new Float32Array(Ke.length),Q=new Float32Array(Ke.length);for(let Pe=0;Pe<Ke.length;Pe++){const Ge=T[Pe];!at[Pe]||Ge<ze.depthMin||Ge>ze.depthMax||(Ke[Pe]>0&&($[Pe]=Ke[Pe]),Ke[Pe]<0&&(Q[Pe]=-Ke[Pe]))}ce.field=$,pe.field=Q,ce.isolation=ze.fastThreshold,pe.isolation=ze.slowThreshold,ce.material.opacity=ze.opacity,pe.material.opacity=ze.opacity,ce.normal_cache.fill(0),pe.normal_cache.fill(0),ce.update(),pe.update(),ce.visible=ce.count>0,pe.visible=pe.count>0;const G=Math.round(ce.count/3),Z=Math.round(pe.count/3);Ue.textContent=`Isolayers ready: ${G.toLocaleString()} fast (blue), ${Z.toLocaleString()} slow (red)`,console.log(`✅ Mantle anomalies rendered: ${G} fast and ${Z} slow triangles`)}k(ue),Promise.all(be).then(U).then(Ke=>{$e=Ke,ee()}).catch(Ke=>{Ue.textContent=`Tomography loading failed: ${Ke.message}`,Ue.style.color="#ff8b80",console.error("Tomography loading failed:",Ke)}),Te.add(ze,"fastThreshold",.2,2.5,.1).name("Fast dlnVs (+%)").onFinishChange(ee),Te.add(ze,"slowThreshold",.2,2.5,.1).name("Slow dlnVs (-%)").onFinishChange(ee),Te.add(ze,"opacity",.1,1,.05).name("Isolayer opacity").onChange(ee),Te.add(ze,"surfaceOpacity",0,1,.05).name("Surface opacity").onChange(Ke=>{Be===0&&(ne.material.opacity=Ke),Be===1&&(Re.material.opacity=Ke)}),Te.add(ze,"depthMin",0,2800,100).name("Min Depth (km)").onFinishChange(ee),Te.add(ze,"depthMax",100,2900,100).name("Max Depth (km)").onFinishChange(ee);function me(Ke,at,T){const $=Ke.material.opacity,Q=300,G=performance.now();function Z(Pe){const Ge=Math.min((Pe-G)/Q,1);Ke.material.opacity=$+(at-$)*Ge,Ge<1?e(Z):T&&T()}e(Z),Ke.visible=!0}const Ce=document.createElement("button");Ce.textContent="🌍 Full Earth (click for Half)",Ce.style.cssText=`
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
  `,Ce.onmouseenter=()=>Ce.style.background="rgba(255,255,255,0.2)",Ce.onmouseleave=()=>Ce.style.background="rgba(0,0,0,0.7)",document.body.appendChild(Ce);let Be=0,Je=!1;Ce.addEventListener("click",()=>{Je||(Je=!0,Be=(Be+1)%3,Be===0?(me(ne,ze.surfaceOpacity,()=>Je=!1),me(Re,0,()=>Je=!1),Ce.textContent="🌍 Full Earth (click for Half)"):Be===1?(me(ne,0,()=>Je=!1),me(Re,ze.surfaceOpacity,()=>Je=!1),Ce.textContent="🌓 Half Earth (click to Hide)"):(me(ne,0,()=>Je=!1),me(Re,0,()=>Je=!1),Ce.textContent="❌ Hidden (click for Full)"))});const ut=document.createElement("canvas");ut.width=256,ut.height=32;const vt=ut.getContext("2d"),Mt=vt.createLinearGradient(0,0,256,0);Mt.addColorStop(0,"red"),Mt.addColorStop(1,"blue"),vt.fillStyle=Mt,vt.fillRect(0,0,256,32);const ot=new ys(ut),Pt=new gs(.05,.05*.12),Ct=new nn({map:ot,side:Gt,transparent:!0}),en=new nt(Pt,Ct);en.rotation.y=-Math.PI/2,en.rotation.x=-Math.PI,en.position.set(.1,-.1,0),n.add(en),new n0().load("https://threejs.org/examples/fonts/helvetiker_regular.typeface.json",function(Ke){var at="Warm",T="Cold",$=new jl(at,{font:Ke,size:.003,height:.0015}),Q=new jl(T,{font:Ke,size:.003,height:.0015}),G=new nn({color:16777215,side:Un}),Z=new nt($,G),Pe=new nt(Q,G);Z.position.set(.1,-.1,.04),Z.rotation.y=Math.PI/2,Pe.position.set(.1,-.1,-.03),Pe.rotation.y=Z.rotation.y,n.add(Z),n.add(Pe)})}let se=document.getElementById("exit-clipping-button");se.style.display="none",se.onclick=function(){t(),N()};function N(){F=null,g.material.visible=!0,w.setMantleView(!1),W.style.display="block",se.style.display="none",n.add(h),i.lookAt(g.position)}var V=new lr(16777215,1,100);V.position.set(0,3,3),n.add(V),V.intensity=.5,V.color.setHex(16777215);var K=new Ss(16777215,.8);n.add(K),i.position.z=5,i.position.set(.25,0,0),i.lookAt(g.position),s.listen("resize",()=>{a.width=window.innerWidth,a.height=window.innerHeight,i.updateProjectionMatrix(),i.aspect=a.width/a.height,o.setSize(a.width,a.height)});const le=()=>{o.render(n,i),e(le)};le();function he(){e(he),w.update(Math.min(j.getDelta(),.1)),l.update(),y.update(),o.setSize(a.width,a.height),o.render(n,i)}he()}document.querySelector(".menu-toggle").addEventListener("click",o0);document.querySelectorAll(".content a:not(.standalone-link)").forEach(s=>{s.addEventListener("click",function(){var e=this.textContent.trim();l0(e)})});function o0(){var s=document.getElementById("sidebar");s.classList.toggle("open"),s.classList.contains("open")?(document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(e=>{e.style.display="none"}),document.querySelectorAll(".lil-gui, button").forEach(e=>{e.style.zIndex="1"})):(document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(e=>{e.style.display="block",e.style.opacity="1"}),document.querySelectorAll(".lil-gui, button").forEach(e=>{e.style.zIndex="101"}))}function l0(s){document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(n=>{n.style.display="none"});var e=document.getElementById("sidebar"),t=document.getElementById("sidebarContent");document.querySelectorAll(".lil-gui, button").forEach(n=>{n.style.zIndex="1"}),s==="About me"?fetch("files/about_me.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="Research"?fetch("files/research.html").then(n=>n.text()).then(n=>{t.innerHTML=n,u0()}):s==="Publications"?fetch("files/publications.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="View my CV"?fetch("files/curriculum.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="Outreach"?fetch("files/outreach.html").then(n=>{if(!n.ok)throw new Error("Outreach unavailable");return n.text()}).then(n=>{t.innerHTML=n}).catch(()=>{t.textContent="Unable to load Outreach. Please try again."}):s==="Social Networks"||s==="Connect"?fetch("files/social_networks.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="Model Gallery"?fetch("files/model_gallery.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="News"&&fetch("files/news.html").then(n=>n.text()).then(n=>{t.innerHTML=n,c0()}),e.classList.add("open")}function c0(){document.querySelectorAll(".news-frame").forEach(s=>{const e=s.querySelector(".news-summary p");if(e&&e.scrollHeight>e.clientHeight+5){const t=document.createElement("button");t.className="expand-btn",t.textContent="Show more",t.onclick=()=>{const n=s.classList.toggle("expanded");t.textContent=n?"Show less":"Show more"},s.appendChild(t)}}),document.querySelectorAll(".news-image").forEach(s=>{s.style.cursor="pointer",s.addEventListener("click",()=>d0(s.src,s.alt))})}function u0(){document.querySelectorAll(".toggle-btn").forEach(s=>{s.addEventListener("click",()=>{const e=s.closest(".research-card");e&&(e.classList.toggle("expanded"),s.textContent=e.classList.contains("expanded")?"Show less":"Show more")})})}function d0(s,e){const t=document.createElement("div");t.className="lightbox-overlay";const n=document.createElement("img");n.src=s,n.alt=e,n.className="lightbox-image";const i=document.createElement("span");i.className="lightbox-close",i.innerHTML="&times;",i.onclick=()=>document.body.removeChild(t),t.appendChild(n),t.appendChild(i),document.body.appendChild(t),t.addEventListener("click",r=>{r.target===t&&document.body.removeChild(t)})}const xa=document.getElementById("bg-music"),ns=document.getElementById("volume-slider");xa&&ns&&(xa.volume=ns.value,ns.addEventListener("input",()=>{xa.volume=ns.value}));
