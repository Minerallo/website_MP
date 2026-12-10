import"./modulepreload-polyfill-3cfb730f.js";import"./record-filters-86f6a2e7.js";import"./outreach-filters-d52f3eda.js";import ll from"https://cdn.jsdelivr.net/npm/lil-gui@0.19/+esm";function Hl(){const s=document.createElement("div");s.id="earth-workspace",s.innerHTML='<nav class="earth-window-dock" aria-label="Earth windows"><button data-open="layers">☷ Layers</button><button data-open="details">▤ Details</button><button data-clear title="Hide windows to explore the globe">Globe</button><button data-reset title="Restore window positions" aria-label="Reset window positions">↺</button></nav>';const e=new AbortController,t={signal:e.signal},n={root:s,onHideDetails:()=>{}},i=[];let r=251;function o(l,u){const h=document.createElement("section");h.className=`earth-window earth-window-${l}`,h.setAttribute("aria-label",u),h.innerHTML=`<header><span tabindex="0" role="button" class="earth-window-handle" title="Click to expand or minimise; drag to move">${u}</span><button data-close aria-label="Close ${u}" title="Close panel">×</button></header><div class="earth-window-body"></div>`,s.append(h);const d=h.querySelector(".earth-window-body"),m=h.querySelector(".earth-window-handle"),_=h.querySelector("[data-close]"),f=()=>{l==="details"&&n.onHideDetails()},p=s.querySelector(`[data-open="${l}"]`),b=()=>{const A=String(!h.hidden&&!d.hidden);p.setAttribute("aria-expanded",A),m.setAttribute("aria-expanded",A)},y=()=>{h.hidden=!0,f(),b()},g=()=>{innerWidth<900&&i.forEach(A=>{A.panel!==h&&A.hide()}),h.hidden=!1,d.hidden=!1,h.style.zIndex=String(++r),b()};h.addEventListener("pointerdown",()=>{h.style.zIndex=String(++r)},t);const v=()=>{d.hidden=!0,f(),b()};_.onclick=A=>{A.stopPropagation(),y()};let M=!1;const w=()=>{d.hidden?g():v()};h.querySelector("header").addEventListener("click",A=>{if(!A.target.closest("button")){if(M){M=!1;return}w()}},t),p.onclick=()=>{!h.hidden&&!d.hidden?y():g()};const L=(A,F)=>{const N=Math.max(8,Math.min(A,innerWidth-h.offsetWidth-8)),P=Math.max(8,Math.min(F,innerHeight-150));Object.assign(h.style,{left:`${N}px`,top:`${P}px`,right:"auto",maxHeight:`${innerHeight-P-110}px`})};let x=null;m.addEventListener("pointerdown",A=>{if(A.button!==0)return;M=!1;const F=h.getBoundingClientRect();x={id:A.pointerId,x:A.clientX,y:A.clientY,left:F.left,top:F.top},m.setPointerCapture(A.pointerId)},t),m.addEventListener("pointermove",A=>{if(x&&x.id===A.pointerId){const F=A.clientX-x.x,N=A.clientY-x.y;Math.hypot(F,N)>5&&(M=!0),M&&L(x.left+F,x.top+N)}},t);for(const A of["pointerup","pointercancel","lostpointercapture"])m.addEventListener(A,()=>{x=null},t);m.addEventListener("keydown",A=>{if(A.key==="Enter"||A.key===" "){A.preventDefault(),w();return}if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(A.key))return;A.preventDefault();const F=h.getBoundingClientRect();L(F.left+(A.key==="ArrowRight"?20:A.key==="ArrowLeft"?-20:0),F.top+(A.key==="ArrowDown"?20:A.key==="ArrowUp"?-20:0))},t),window.addEventListener("resize",()=>{if(!h.hidden){const A=h.getBoundingClientRect();L(A.left,A.top)}},t);const E={panel:h,body:d,show:g,hide:y,sync:b};return i.push(E),E}const a=o("layers","Earth layers"),c=o("details","Research & events");return a.panel.hidden=!0,c.panel.hidden=!0,i.forEach(l=>l.sync()),s.querySelector("[data-clear]").onclick=()=>i.forEach(l=>l.hide()),s.querySelector("[data-reset]").onclick=()=>i.forEach(l=>{l.panel.style.cssText=""}),window.addEventListener("keydown",l=>{l.key==="Escape"&&!document.querySelector("dialog[open]")&&i.forEach(u=>u.hide())},t),document.body.append(s),Object.assign(n,{layers:a.panel,layerHost:a.body,detailHost:c.body,showDetails(){c.show(),c.body.scrollTop=0},dispose(){e.abort(),s.remove()}})}const Ki=[{city:"Graz · Austria",lon:15.44,lat:47.07,type:"Invited talk",date:"3 November 2026",title:"A song of ice and fire: From Snowball Earth to Venus",image:"img/news_Graz2026.png",credit:"Graz during the visit. Photograph supplied by Michaël Pons.",text:"Invited talk at the University of Graz, followed by discussions with the geoscience team on ocean–climate connections, paleoclimate and high-pressure metamorphism. Thank you to Menno Fraters and the Graz team for the invitation.",links:[["Visit recap","files/news.html#graz-talk-2026"]]},{city:"Lisbon · Portugal",lon:-9.14,lat:38.72,type:"Conference",date:"September 2025",title:"GeoMOD 2025",image:"https://blogs.egu.eu/wp-content/uploads/sites/32/2025/10/IMG_9496-1024x768.webp",credit:"GeoMOD 2025 participants. Photo: GeoMOD 2025 team; source: EGU Geodynamics Blog.",text:"I presented “Numerical modeling of subduction and rift network connectivity on Earth and Venus” and convened and chaired the Earthsystems, Biogeodynamics and Planetary tectonics session.",links:[["Meeting recap","https://blogs.egu.eu/divisions/gd/2025/11/05/geomod-2025-lisbon-edition/"],["My news entry","files/news.html#geomod-lisbon-2025"]]},{city:"Berlin · Germany",lon:13.405,lat:52.52,type:"Teaching",date:"21–28 September 2026",title:"Planetary Science Summer School · Freie Universität Berlin",image:"img/outreach-planetary-school-2026.png",credit:"School poster supplied by the organisers. Illustration credit on poster: ChatGPT.",text:"I taught Geodynamic World Builder alongside Yijun Wang at the Computational Planetary Science Summer School, connecting numerical tools with regional and global geodynamic modelling.",links:[["School programme","https://geodynchic.userpage.fu-berlin.de/SummerSchool2026/"],["Teaching overview","files/outreach.html#planetary-school"]]},{city:"Potsdam · Germany",lon:13.06,lat:52.4,type:"Teaching",date:"26 September–2 October 2025",title:"Geodynamic Modelling Block Course · University of Potsdam & GFZ",image:"img/news_lectures2025.jpg",credit:"Geodynamic Modelling Block Course 2025. Image from the existing website news entry.",text:"I co-taught this course with Sascha Brune, combining lectures on rheology, convection, rifting, subduction and surface processes with practical work in ASPECT, FastScape, Python and ParaView. Students designed and visualised their own models.",links:[["Course module","https://www.uni-potsdam.de/fileadmin/projects/geo/02_Studium/Modulhandbuch/GEW-MC02.pdf"],["Teaching overview","files/outreach.html#potsdam-teaching"]]},{city:"Vienna · Austria",lon:16.37,lat:48.21,type:"Conference",date:"3–8 May 2026",title:"EGU General Assembly 2026",image:"img/news_EGU2026.jpg",credit:"EGU General Assembly 2026. Image from the existing website news entry.",text:"I presented my work linking GPlately with the Geodynamic World Builder and new global geodynamic models exploring plate tectonic regimes and deep-Earth–surface coupling.",links:[["EGU26 news","files/news.html#egu26-vienna"],["Earth modelling videos","https://www.youtube.com/watch?v=KOau3vXb5KE"]],upcoming:{title:"Upcoming · EGU27, 4–9 April 2027",text:"Leading subduction dynamics, co-leading geoscientific visualization, and co-convening surface fingerprints of deep Earth dynamics. Planned event; not a completed visit.",links:[["GD2.5 · Lead convener","https://meetingorganizer.copernicus.org/EGU27/session/59791"],["GS1.18 · Co-leading organisation","https://meetingorganizer.copernicus.org/EGU27/session/61841"],["GD4.5 · Co-convener","https://meetingorganizer.copernicus.org/EGU27/session/59810"]]}}];/**
 * @license
 * Copyright 2010-2022 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ia="148",Yn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wl=0,wa=1,ql=2,cl=1,Xl=2,Ii=3,Gn=0,mt=1,Mn=2,Qi=3,wn=0,mi=1,gn=2,Ea=3,Ta=4,jl=5,hi=100,$l=101,Yl=102,Aa=103,Ca=104,Zl=200,Jl=201,Kl=202,Ql=203,ul=204,hl=205,ec=206,tc=207,nc=208,ic=209,rc=210,sc=0,ac=1,oc=2,Vs=3,lc=4,cc=5,uc=6,hc=7,ra=0,dc=1,fc=2,xn=0,pc=1,mc=2,gc=3,xc=4,vc=5,dl=300,vi=301,_i=302,Fr=303,Hs=304,Br=306,Ws=1e3,Kt=1001,qs=1002,Ft=1003,La=1004,ns=1005,Xt=1006,_c=1007,Gi=1008,Vn=1009,yc=1010,bc=1011,fl=1012,Mc=1013,On=1014,Nn=1015,Vi=1016,Sc=1017,wc=1018,gi=1020,Ec=1021,Tc=1022,Qt=1023,Ac=1024,Cc=1025,Un=1026,yi=1027,Lc=1028,Pc=1029,Rc=1030,Dc=1031,Ic=1033,is=33776,rs=33777,ss=33778,as=33779,Pa=35840,Ra=35841,Da=35842,Ia=35843,zc=36196,za=37492,Fa=37496,Oa=37808,Na=37809,Ua=37810,ka=37811,Ba=37812,Ga=37813,Va=37814,Ha=37815,Wa=37816,qa=37817,Xa=37818,ja=37819,$a=37820,Ya=37821,Za=36492,Hn=3e3,st=3001,Fc=3200,Oc=3201,sa=0,Nc=1,Ot="srgb",Hi="srgb-linear",os=7680,Uc=519,Xs=35044,er=35048,Ja="300 es",js=1035;class jn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ka=1234567;const Fi=Math.PI/180,Or=180/Math.PI;function an(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ct[s&255]+Ct[s>>8&255]+Ct[s>>16&255]+Ct[s>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]).toLowerCase()}function xt(s,e,t){return Math.max(e,Math.min(t,s))}function aa(s,e){return(s%e+e)%e}function kc(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Bc(s,e,t){return s!==e?(t-s)/(e-s):0}function Oi(s,e,t){return(1-t)*s+t*e}function Gc(s,e,t,n){return Oi(s,e,1-Math.exp(-t*n))}function Vc(s,e=1){return e-Math.abs(aa(s,e*2)-e)}function Hc(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Wc(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function qc(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Xc(s,e){return s+Math.random()*(e-s)}function jc(s){return s*(.5-Math.random())}function $c(s){s!==void 0&&(Ka=s);let e=Ka+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yc(s){return s*Fi}function Zc(s){return s*Or}function $s(s){return(s&s-1)===0&&s!==0}function Jc(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Nr(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Kc(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),m=r((n-e)/2),_=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*d,a*l);break;case"YZY":s.set(c*d,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*d,a*u,a*l);break;case"XZX":s.set(a*u,c*_,c*m,a*l);break;case"YXY":s.set(c*m,a*u,c*_,a*l);break;case"ZYZ":s.set(c*_,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function mn(s,e){switch(e.constructor){case Float32Array:return s;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function tt(s,e){switch(e.constructor){case Float32Array:return s;case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Qc=Object.freeze({__proto__:null,DEG2RAD:Fi,RAD2DEG:Or,generateUUID:an,clamp:xt,euclideanModulo:aa,mapLinear:kc,inverseLerp:Bc,lerp:Oi,damp:Gc,pingpong:Vc,smoothstep:Hc,smootherstep:Wc,randInt:qc,randFloat:Xc,randFloatSpread:jc,seededRandom:$c,degToRad:Yc,radToDeg:Zc,isPowerOfTwo:$s,ceilPowerOfTwo:Jc,floorPowerOfTwo:Nr,setQuaternionFromProperEuler:Kc,normalize:tt,denormalize:mn});class pe{constructor(e=0,t=0){pe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],m=n[5],_=n[8],f=i[0],p=i[3],b=i[6],y=i[1],g=i[4],v=i[7],M=i[2],w=i[5],L=i[8];return r[0]=o*f+a*y+c*M,r[3]=o*p+a*g+c*w,r[6]=o*b+a*v+c*L,r[1]=l*f+u*y+h*M,r[4]=l*p+u*g+h*w,r[7]=l*b+u*v+h*L,r[2]=d*f+m*y+_*M,r[5]=d*p+m*g+_*w,r[8]=d*b+m*v+_*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,m=l*r-o*c,_=t*h+n*d+i*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const f=1/_;return e[0]=h*f,e[1]=(i*l-u*n)*f,e[2]=(a*n-i*o)*f,e[3]=d*f,e[4]=(u*t-i*c)*f,e[5]=(i*r-a*t)*f,e[6]=m*f,e[7]=(n*c-l*t)*f,e[8]=(o*t-n*r)*f,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ls.makeScale(e,t)),this}rotate(e){return this.premultiply(ls.makeRotation(-e)),this}translate(e,t){return this.premultiply(ls.makeTranslation(e,t)),this}makeTranslation(e,t){return this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ls=new Wt;function pl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Wi(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function kn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Dr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const cs={[Ot]:{[Hi]:kn},[Hi]:{[Ot]:Dr}},Dt={legacyMode:!0,get workingColorSpace(){return Hi},set workingColorSpace(s){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(s,e,t){if(this.legacyMode||e===t||!e||!t)return s;if(cs[e]&&cs[e][t]!==void 0){const n=cs[e][t];return s.r=n(s.r),s.g=n(s.g),s.b=n(s.b),s}throw new Error("Unsupported color space conversion.")},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)}},ml={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gt={r:0,g:0,b:0},Yt={h:0,s:0,l:0},tr={h:0,s:0,l:0};function us(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function nr(s,e){return e.r=s.r,e.g=s.g,e.b=s.b,e}class He{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Dt.workingColorSpace){if(e=aa(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=us(o,r,e+1/3),this.g=us(o,r,e),this.b=us(o,r,e-1/3)}return Dt.toWorkingColorSpace(this,i),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,Dt.toWorkingColorSpace(this,t),n(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,Dt.toWorkingColorSpace(this,t),n(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)){const c=parseFloat(r[1])/360,l=parseFloat(r[2])/100,u=parseFloat(r[3])/100;return n(r[4]),this.setHSL(c,l,u,t)}break}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.r=parseInt(r.charAt(0)+r.charAt(0),16)/255,this.g=parseInt(r.charAt(1)+r.charAt(1),16)/255,this.b=parseInt(r.charAt(2)+r.charAt(2),16)/255,Dt.toWorkingColorSpace(this,t),this;if(o===6)return this.r=parseInt(r.charAt(0)+r.charAt(1),16)/255,this.g=parseInt(r.charAt(2)+r.charAt(3),16)/255,this.b=parseInt(r.charAt(4)+r.charAt(5),16)/255,Dt.toWorkingColorSpace(this,t),this}return e&&e.length>0?this.setColorName(e,t):this}setColorName(e,t=Ot){const n=ml[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return Dt.fromWorkingColorSpace(nr(this,gt),e),xt(gt.r*255,0,255)<<16^xt(gt.g*255,0,255)<<8^xt(gt.b*255,0,255)<<0}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(nr(this,gt),t);const n=gt.r,i=gt.g,r=gt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(nr(this,gt),t),e.r=gt.r,e.g=gt.g,e.b=gt.b,e}getStyle(e=Ot){return Dt.fromWorkingColorSpace(nr(this,gt),e),e!==Ot?`color(${e} ${gt.r} ${gt.g} ${gt.b})`:`rgb(${gt.r*255|0},${gt.g*255|0},${gt.b*255|0})`}offsetHSL(e,t,n){return this.getHSL(Yt),Yt.h+=e,Yt.s+=t,Yt.l+=n,this.setHSL(Yt.h,Yt.s,Yt.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yt),e.getHSL(tr);const n=Oi(Yt.h,tr.h,t),i=Oi(Yt.s,tr.s,t),r=Oi(Yt.l,tr.l,t);return this.setHSL(n,i,r),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}He.NAMES=ml;let Jn;class gl{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Jn===void 0&&(Jn=Wi("canvas")),Jn.width=e.width,Jn.height=e.height;const n=Jn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Jn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Wi("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=kn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(kn(t[n]/255)*255):t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}class xl{constructor(e=null){this.isSource=!0,this.uuid=an(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(hs(i[o].image)):r.push(hs(i[o]))}else r=hs(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function hs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?gl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let eu=0;class Ut extends jn{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,n=Kt,i=Kt,r=Xt,o=Gi,a=Qt,c=Vn,l=Ut.DEFAULT_ANISOTROPY,u=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=an(),this.name="",this.source=new xl(e),this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ws:e.x=e.x-Math.floor(e.x);break;case Kt:e.x=e.x<0?0:1;break;case qs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ws:e.y=e.y-Math.floor(e.y);break;case Kt:e.y=e.y<0?0:1;break;case qs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=dl;Ut.DEFAULT_ANISOTROPY=1;class Qe{constructor(e=0,t=0,n=0,i=1){Qe.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],m=c[5],_=c[9],f=c[2],p=c[6],b=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-f)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+f)<.1&&Math.abs(_+p)<.1&&Math.abs(l+m+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(l+1)/2,v=(m+1)/2,M=(b+1)/2,w=(u+d)/4,L=(h+f)/4,x=(_+p)/4;return g>v&&g>M?g<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(g),i=w/n,r=L/n):v>M?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=w/i,r=x/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=L/r,i=x/r),this.set(n,i,r,t),this}let y=Math.sqrt((p-_)*(p-_)+(h-f)*(h-f)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-_)/y,this.y=(h-f)/y,this.z=(d-u)/y,this.w=Math.acos((l+m+b-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wn extends jn{constructor(e=1,t=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);const i={width:e,height:t,depth:1};this.texture=new Ut(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Xt,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new xl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vl extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tu extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3];const d=r[o+0],m=r[o+1],_=r[o+2],f=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=_,e[t+3]=f;return}if(h!==f||c!==d||l!==m||u!==_){let p=1-a;const b=c*d+l*m+u*_+h*f,y=b>=0?1:-1,g=1-b*b;if(g>Number.EPSILON){const M=Math.sqrt(g),w=Math.atan2(M,b*y);p=Math.sin(p*w)/M,a=Math.sin(a*w)/M}const v=a*y;if(c=c*p+d*v,l=l*p+m*v,u=u*p+_*v,h=h*p+f*v,p===1-a){const M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],d=r[o+1],m=r[o+2],_=r[o+3];return e[t]=a*_+u*h+c*m-l*d,e[t+1]=c*_+u*d+l*h-a*m,e[t+2]=l*_+u*m+a*d-c*h,e[t+3]=u*_-a*h-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),d=c(n/2),m=c(i/2),_=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*m*_,this._y=l*m*h-d*u*_,this._z=l*u*_+d*m*h,this._w=l*u*h-d*m*_;break;case"YXZ":this._x=d*u*h+l*m*_,this._y=l*m*h-d*u*_,this._z=l*u*_-d*m*h,this._w=l*u*h+d*m*_;break;case"ZXY":this._x=d*u*h-l*m*_,this._y=l*m*h+d*u*_,this._z=l*u*_+d*m*h,this._w=l*u*h-d*m*_;break;case"ZYX":this._x=d*u*h-l*m*_,this._y=l*m*h+d*u*_,this._z=l*u*_-d*m*h,this._w=l*u*h+d*m*_;break;case"YZX":this._x=d*u*h+l*m*_,this._y=l*m*h+d*u*_,this._z=l*u*_-d*m*h,this._w=l*u*h-d*m*_;break;case"XZY":this._x=d*u*h-l*m*_,this._y=l*m*h-d*u*_,this._z=l*u*_+d*m*h,this._w=l*u*h+d*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-i)*m}else if(n>a&&n>h){const m=2*Math.sqrt(1+n-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+l)/m}else if(a>h){const m=2*Math.sqrt(1+a-n-h);this._w=(r-l)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+h-n-a);this._w=(o-i)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this._onChangeCallback(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qa.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=c*t+o*i-a*n,u=c*n+a*t-r*i,h=c*i+r*n-o*t,d=-r*t-o*n-a*i;return this.x=l*c+d*-r+u*-a-h*-o,this.y=u*c+d*-o+h*-r-l*-a,this.z=h*c+d*-a+l*-o-u*-r,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ds.copy(this).projectOnVector(e),this.sub(ds)}reflect(e){return this.sub(ds.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ds=new I,Qa=new qn;class En{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,a=-1/0;for(let c=0,l=e.length;c<l;c+=3){const u=e[c],h=e[c+1],d=e[c+2];u<t&&(t=u),h<n&&(n=h),d<i&&(i=d),u>r&&(r=u),h>o&&(o=h),d>a&&(a=d)}return this.min.set(t,n,i),this.max.set(r,o,a),this}setFromBufferAttribute(e){let t=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,a=-1/0;for(let c=0,l=e.count;c<l;c++){const u=e.getX(c),h=e.getY(c),d=e.getZ(c);u<t&&(t=u),h<n&&(n=h),d<i&&(i=d),u>r&&(r=u),h>o&&(o=h),d>a&&(a=d)}return this.min.set(t,n,i),this.max.set(r,o,a),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0)if(t&&n.attributes!=null&&n.attributes.position!==void 0){const r=n.attributes.position;for(let o=0,a=r.count;o<a;o++)Cn.fromBufferAttribute(r,o).applyMatrix4(e.matrixWorld),this.expandByPoint(Cn)}else n.boundingBox===null&&n.computeBoundingBox(),fs.copy(n.boundingBox),fs.applyMatrix4(e.matrixWorld),this.union(fs);const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ei),ir.subVectors(this.max,Ei),Kn.subVectors(e.a,Ei),Qn.subVectors(e.b,Ei),ei.subVectors(e.c,Ei),vn.subVectors(Qn,Kn),_n.subVectors(ei,Qn),Ln.subVectors(Kn,ei);let t=[0,-vn.z,vn.y,0,-_n.z,_n.y,0,-Ln.z,Ln.y,vn.z,0,-vn.x,_n.z,0,-_n.x,Ln.z,0,-Ln.x,-vn.y,vn.x,0,-_n.y,_n.x,0,-Ln.y,Ln.x,0];return!ps(t,Kn,Qn,ei,ir)||(t=[1,0,0,0,1,0,0,0,1],!ps(t,Kn,Qn,ei,ir))?!1:(rr.crossVectors(vn,_n),t=[rr.x,rr.y,rr.z],ps(t,Kn,Qn,ei,ir))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return Cn.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ln=[new I,new I,new I,new I,new I,new I,new I,new I],Cn=new I,fs=new En,Kn=new I,Qn=new I,ei=new I,vn=new I,_n=new I,Ln=new I,Ei=new I,ir=new I,rr=new I,Pn=new I;function ps(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Pn.fromArray(s,r);const a=i.x*Math.abs(Pn.x)+i.y*Math.abs(Pn.y)+i.z*Math.abs(Pn.z),c=e.dot(Pn),l=t.dot(Pn),u=n.dot(Pn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const nu=new En,Ti=new I,ms=new I;class $n{constructor(e=new I,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):nu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ti.subVectors(e,this.center);const t=Ti.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ti,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ms.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ti.copy(e.center).add(ms)),this.expandByPoint(Ti.copy(e.center).sub(ms))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const cn=new I,gs=new I,sr=new I,yn=new I,xs=new I,ar=new I,vs=new I;class Gr{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cn.copy(this.direction).multiplyScalar(t).add(this.origin),cn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){gs.copy(e).add(t).multiplyScalar(.5),sr.copy(t).sub(e).normalize(),yn.copy(this.origin).sub(gs);const r=e.distanceTo(t)*.5,o=-this.direction.dot(sr),a=yn.dot(this.direction),c=-yn.dot(sr),l=yn.lengthSq(),u=Math.abs(1-o*o);let h,d,m,_;if(u>0)if(h=o*c-a,d=o*a-c,_=r*u,h>=0)if(d>=-_)if(d<=_){const f=1/u;h*=f,d*=f,m=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;else d<=-_?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),m=-h*h+d*(d+2*c)+l):d<=_?(h=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),m=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;return n&&n.copy(this.direction).multiplyScalar(h).add(this.origin),i&&i.copy(sr).multiplyScalar(d).add(gs),m}intersectSphere(e,t){cn.subVectors(e.center,this.origin);const n=cn.dot(this.direction),i=cn.dot(cn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return a<0&&c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,cn)!==null}intersectTriangle(e,t,n,i,r){xs.subVectors(t,e),ar.subVectors(n,e),vs.crossVectors(xs,ar);let o=this.direction.dot(vs),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yn.subVectors(this.origin,e);const c=a*this.direction.dot(ar.crossVectors(yn,ar));if(c<0)return null;const l=a*this.direction.dot(xs.cross(yn));if(l<0||c+l>o)return null;const u=-a*yn.dot(vs);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lt{constructor(){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(e,t,n,i,r,o,a,c,l,u,h,d,m,_,f,p){const b=this.elements;return b[0]=e,b[4]=t,b[8]=n,b[12]=i,b[1]=r,b[5]=o,b[9]=a,b[13]=c,b[2]=l,b[6]=u,b[10]=h,b[14]=d,b[3]=m,b[7]=_,b[11]=f,b[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/ti.setFromMatrixColumn(e,0).length(),r=1/ti.setFromMatrixColumn(e,1).length(),o=1/ti.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,m=o*h,_=a*u,f=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=m+_*l,t[5]=d-f*l,t[9]=-a*c,t[2]=f-d*l,t[6]=_+m*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,m=c*h,_=l*u,f=l*h;t[0]=d+f*a,t[4]=_*a-m,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-_,t[6]=f+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,m=c*h,_=l*u,f=l*h;t[0]=d-f*a,t[4]=-o*h,t[8]=_+m*a,t[1]=m+_*a,t[5]=o*u,t[9]=f-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,m=o*h,_=a*u,f=a*h;t[0]=c*u,t[4]=_*l-m,t[8]=d*l+f,t[1]=c*h,t[5]=f*l+d,t[9]=m*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,m=o*l,_=a*c,f=a*l;t[0]=c*u,t[4]=f-d*h,t[8]=_*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*h+_,t[10]=d-f*h}else if(e.order==="XZY"){const d=o*c,m=o*l,_=a*c,f=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+f,t[5]=o*u,t[9]=m*h-_,t[2]=_*h-m,t[6]=a*u,t[10]=f*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(iu,e,ru)}lookAt(e,t,n){const i=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),bn.crossVectors(n,Vt),bn.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),bn.crossVectors(n,Vt)),bn.normalize(),or.crossVectors(Vt,bn),i[0]=bn.x,i[4]=or.x,i[8]=Vt.x,i[1]=bn.y,i[5]=or.y,i[9]=Vt.y,i[2]=bn.z,i[6]=or.z,i[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],m=n[13],_=n[2],f=n[6],p=n[10],b=n[14],y=n[3],g=n[7],v=n[11],M=n[15],w=i[0],L=i[4],x=i[8],E=i[12],A=i[1],F=i[5],N=i[9],P=i[13],D=i[2],R=i[6],k=i[10],$=i[14],V=i[3],q=i[7],j=i[11],B=i[15];return r[0]=o*w+a*A+c*D+l*V,r[4]=o*L+a*F+c*R+l*q,r[8]=o*x+a*N+c*k+l*j,r[12]=o*E+a*P+c*$+l*B,r[1]=u*w+h*A+d*D+m*V,r[5]=u*L+h*F+d*R+m*q,r[9]=u*x+h*N+d*k+m*j,r[13]=u*E+h*P+d*$+m*B,r[2]=_*w+f*A+p*D+b*V,r[6]=_*L+f*F+p*R+b*q,r[10]=_*x+f*N+p*k+b*j,r[14]=_*E+f*P+p*$+b*B,r[3]=y*w+g*A+v*D+M*V,r[7]=y*L+g*F+v*R+M*q,r[11]=y*x+g*N+v*k+M*j,r[15]=y*E+g*P+v*$+M*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],m=e[14],_=e[3],f=e[7],p=e[11],b=e[15];return _*(+r*c*h-i*l*h-r*a*d+n*l*d+i*a*m-n*c*m)+f*(+t*c*m-t*l*d+r*o*d-i*o*m+i*l*u-r*c*u)+p*(+t*l*h-t*a*m-r*o*h+n*o*m+r*a*u-n*l*u)+b*(-i*a*u-t*c*h+t*a*d+i*o*h-n*o*d+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],m=e[11],_=e[12],f=e[13],p=e[14],b=e[15],y=h*p*l-f*d*l+f*c*m-a*p*m-h*c*b+a*d*b,g=_*d*l-u*p*l-_*c*m+o*p*m+u*c*b-o*d*b,v=u*f*l-_*h*l+_*a*m-o*f*m-u*a*b+o*h*b,M=_*h*c-u*f*c-_*a*d+o*f*d+u*a*p-o*h*p,w=t*y+n*g+i*v+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/w;return e[0]=y*L,e[1]=(f*d*r-h*p*r-f*i*m+n*p*m+h*i*b-n*d*b)*L,e[2]=(a*p*r-f*c*r+f*i*l-n*p*l-a*i*b+n*c*b)*L,e[3]=(h*c*r-a*d*r-h*i*l+n*d*l+a*i*m-n*c*m)*L,e[4]=g*L,e[5]=(u*p*r-_*d*r+_*i*m-t*p*m-u*i*b+t*d*b)*L,e[6]=(_*c*r-o*p*r-_*i*l+t*p*l+o*i*b-t*c*b)*L,e[7]=(o*d*r-u*c*r+u*i*l-t*d*l-o*i*m+t*c*m)*L,e[8]=v*L,e[9]=(_*h*r-u*f*r-_*n*m+t*f*m+u*n*b-t*h*b)*L,e[10]=(o*f*r-_*a*r+_*n*l-t*f*l-o*n*b+t*a*b)*L,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*m-t*a*m)*L,e[12]=M*L,e[13]=(u*f*i-_*h*i+_*n*d-t*f*d-u*n*p+t*h*p)*L,e[14]=(_*a*i-o*f*i-_*n*c+t*f*c+o*n*p-t*a*p)*L,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*d+t*a*d)*L,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,m=r*u,_=r*h,f=o*u,p=o*h,b=a*h,y=c*l,g=c*u,v=c*h,M=n.x,w=n.y,L=n.z;return i[0]=(1-(f+b))*M,i[1]=(m+v)*M,i[2]=(_-g)*M,i[3]=0,i[4]=(m-v)*w,i[5]=(1-(d+b))*w,i[6]=(p+y)*w,i[7]=0,i[8]=(_+g)*L,i[9]=(p-y)*L,i[10]=(1-(d+f))*L,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=ti.set(i[0],i[1],i[2]).length();const o=ti.set(i[4],i[5],i[6]).length(),a=ti.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Zt.copy(this);const l=1/r,u=1/o,h=1/a;return Zt.elements[0]*=l,Zt.elements[1]*=l,Zt.elements[2]*=l,Zt.elements[4]*=u,Zt.elements[5]*=u,Zt.elements[6]*=u,Zt.elements[8]*=h,Zt.elements[9]*=h,Zt.elements[10]*=h,t.setFromRotationMatrix(Zt),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o){const a=this.elements,c=2*r/(t-e),l=2*r/(n-i),u=(t+e)/(t-e),h=(n+i)/(n-i),d=-(o+r)/(o-r),m=-2*o*r/(o-r);return a[0]=c,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=l,a[9]=h,a[13]=0,a[2]=0,a[6]=0,a[10]=d,a[14]=m,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,i,r,o){const a=this.elements,c=1/(t-e),l=1/(n-i),u=1/(o-r),h=(t+e)*c,d=(n+i)*l,m=(o+r)*u;return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-h,a[1]=0,a[5]=2*l,a[9]=0,a[13]=-d,a[2]=0,a[6]=0,a[10]=-2*u,a[14]=-m,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ti=new I,Zt=new lt,iu=new I(0,0,0),ru=new I(1,1,1),bn=new I,or=new I,Vt=new I,eo=new lt,to=new qn;class Yi{constructor(e=0,t=0,n=0,i=Yi.DefaultOrder){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return eo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return to.setFromEuler(this),this.setFromQuaternion(to,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}toVector3(){console.error("THREE.Euler: .toVector3() has been removed. Use Vector3.setFromEuler() instead")}}Yi.DefaultOrder="XYZ";Yi.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];class oa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let su=0;const no=new I,ni=new qn,un=new lt,lr=new I,Ai=new I,au=new I,ou=new qn,io=new I(1,0,0),ro=new I(0,1,0),so=new I(0,0,1),lu={type:"added"},ao={type:"removed"};class vt extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=an(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DefaultUp.clone();const e=new I,t=new Yi,n=new qn,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lt},normalMatrix:{value:new Wt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=vt.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=vt.DefaultMatrixWorldAutoUpdate,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.multiply(ni),this}rotateOnWorldAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.premultiply(ni),this}rotateX(e){return this.rotateOnAxis(io,e)}rotateY(e){return this.rotateOnAxis(ro,e)}rotateZ(e){return this.rotateOnAxis(so,e)}translateOnAxis(e,t){return no.copy(e).applyQuaternion(this.quaternion),this.position.add(no.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(io,e)}translateY(e){return this.translateOnAxis(ro,e)}translateZ(e){return this.translateOnAxis(so,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lr.copy(e):lr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ai.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(Ai,lr,this.up):un.lookAt(lr,Ai,this.up),this.quaternion.setFromRotationMatrix(un),i&&(un.extractRotation(i.matrixWorld),ni.setFromRotationMatrix(un),this.quaternion.premultiply(ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(lu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ao)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(ao)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),un.multiply(e.parent.matrixWorld)),e.applyMatrix4(un),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t){let n=[];this[e]===t&&n.push(this);for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectsByProperty(e,t);o.length>0&&(n=n.concat(o))}return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ai,e,au),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ai,ou,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++){const r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++){const a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}vt.DefaultUp=new I(0,1,0);vt.DefaultMatrixAutoUpdate=!0;vt.DefaultMatrixWorldAutoUpdate=!0;const Jt=new I,hn=new I,_s=new I,dn=new I,ii=new I,ri=new I,oo=new I,ys=new I,bs=new I,Ms=new I;class pn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Jt.subVectors(e,t),i.cross(Jt);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Jt.subVectors(i,t),hn.subVectors(n,t),_s.subVectors(e,t);const o=Jt.dot(Jt),a=Jt.dot(hn),c=Jt.dot(_s),l=hn.dot(hn),u=hn.dot(_s),h=o*l-a*a;if(h===0)return r.set(-2,-1,-1);const d=1/h,m=(l*c-a*u)*d,_=(o*u-a*c)*d;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,dn),dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getUV(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,dn),c.set(0,0),c.addScaledVector(r,dn.x),c.addScaledVector(o,dn.y),c.addScaledVector(a,dn.z),c}static isFrontFacing(e,t,n,i){return Jt.subVectors(n,t),hn.subVectors(e,t),Jt.cross(hn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),hn.subVectors(this.a,this.b),Jt.cross(hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return pn.getUV(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;ii.subVectors(i,n),ri.subVectors(r,n),ys.subVectors(e,n);const c=ii.dot(ys),l=ri.dot(ys);if(c<=0&&l<=0)return t.copy(n);bs.subVectors(e,i);const u=ii.dot(bs),h=ri.dot(bs);if(u>=0&&h<=u)return t.copy(i);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(ii,o);Ms.subVectors(e,r);const m=ii.dot(Ms),_=ri.dot(Ms);if(_>=0&&m<=_)return t.copy(r);const f=m*l-c*_;if(f<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(ri,a);const p=u*_-m*h;if(p<=0&&h-u>=0&&m-_>=0)return oo.subVectors(r,i),a=(h-u)/(h-u+(m-_)),t.copy(i).addScaledVector(oo,a);const b=1/(p+f+d);return o=f*b,a=d*b,t.copy(n).addScaledVector(ii,o).addScaledVector(ri,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let cu=0;class Tn extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=an(),this.name="",this.type="Material",this.blending=mi,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=ul,this.blendDst=hl,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn("THREE.Material: '"+t+"' parameter is undefined.");continue}const i=this[t];if(i===void 0){console.warn("THREE."+this.type+": '"+t+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mi&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Nt extends Tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pt=new I,cr=new pe;class Pt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xs,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXY(t,cr.x,cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xs&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class _l extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class yl extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _t extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let uu=0;const qt=new lt,Ss=new vt,si=new I,Ht=new En,Ci=new En,St=new I;class dt extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=an(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pl(e)?yl:_l)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Wt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,n){return qt.makeTranslation(e,t,n),this.applyMatrix4(qt),this}scale(e,t,n){return qt.makeScale(e,t,n),this.applyMatrix4(qt),this}lookAt(e){return Ss.lookAt(e),Ss.updateMatrix(),this.applyMatrix4(Ss.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(si).negate(),this.translate(si.x,si.y,si.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new _t(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Ht.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Ht.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(Ht.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ci.setFromBufferAttribute(a),this.morphTargetsRelative?(St.addVectors(Ht.min,Ci.min),Ht.expandByPoint(St),St.addVectors(Ht.max,Ci.max),Ht.expandByPoint(St)):(Ht.expandByPoint(Ci.min),Ht.expandByPoint(Ci.max))}Ht.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)St.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(St));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)St.fromBufferAttribute(a,l),c&&(si.fromBufferAttribute(e,l),St.add(si)),i=Math.max(i,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*a),4));const c=this.getAttribute("tangent").array,l=[],u=[];for(let A=0;A<a;A++)l[A]=new I,u[A]=new I;const h=new I,d=new I,m=new I,_=new pe,f=new pe,p=new pe,b=new I,y=new I;function g(A,F,N){h.fromArray(i,A*3),d.fromArray(i,F*3),m.fromArray(i,N*3),_.fromArray(o,A*2),f.fromArray(o,F*2),p.fromArray(o,N*2),d.sub(h),m.sub(h),f.sub(_),p.sub(_);const P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(b.copy(d).multiplyScalar(p.y).addScaledVector(m,-f.y).multiplyScalar(P),y.copy(m).multiplyScalar(f.x).addScaledVector(d,-p.x).multiplyScalar(P),l[A].add(b),l[F].add(b),l[N].add(b),u[A].add(y),u[F].add(y),u[N].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:n.length}]);for(let A=0,F=v.length;A<F;++A){const N=v[A],P=N.start,D=N.count;for(let R=P,k=P+D;R<k;R+=3)g(n[R+0],n[R+1],n[R+2])}const M=new I,w=new I,L=new I,x=new I;function E(A){L.fromArray(r,A*3),x.copy(L);const F=l[A];M.copy(F),M.sub(L.multiplyScalar(L.dot(F))).normalize(),w.crossVectors(x,F);const P=w.dot(u[A])<0?-1:1;c[A*4]=M.x,c[A*4+1]=M.y,c[A*4+2]=M.z,c[A*4+3]=P}for(let A=0,F=v.length;A<F;++A){const N=v[A],P=N.start,D=N.count;for(let R=P,k=P+D;R<k;R+=3)E(n[R+0]),E(n[R+1]),E(n[R+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,u=new I,h=new I;if(e)for(let d=0,m=e.count;d<m;d+=3){const _=e.getX(d+0),f=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,f),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(f,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let m=0,_=0;for(let f=0,p=c.length;f<p;f++){a.isInterleavedBufferAttribute?m=c[f]*a.data.stride+a.offset:m=c[f]*u;for(let b=0;b<u;b++)d[_++]=l[m++]}return new Pt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],m=e(d,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const m=l[h];u.push(m.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,e.parameters!==void 0&&(this.parameters=Object.assign({},e.parameters)),this}dispose(){this.dispatchEvent({type:"dispose"})}}const lo=new lt,ai=new Gr,ws=new $n,Li=new I,Pi=new I,Ri=new I,Es=new I,ur=new I,hr=new pe,dr=new pe,fr=new pe,Ts=new I,pr=new I;class Xe extends vt{constructor(e=new dt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){ur.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(Es.fromBufferAttribute(h,e),o?ur.addScaledVector(Es,u):ur.addScaledVector(Es.sub(t),u))}t.add(ur)}return this.isSkinnedMesh&&this.boneTransform(e,t),t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(r),e.ray.intersectsSphere(ws)===!1)||(lo.copy(r).invert(),ai.copy(e.ray).applyMatrix4(lo),n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1))return;let o;const a=n.index,c=n.attributes.position,l=n.attributes.uv,u=n.attributes.uv2,h=n.groups,d=n.drawRange;if(a!==null)if(Array.isArray(i))for(let m=0,_=h.length;m<_;m++){const f=h[m],p=i[f.materialIndex],b=Math.max(f.start,d.start),y=Math.min(a.count,Math.min(f.start+f.count,d.start+d.count));for(let g=b,v=y;g<v;g+=3){const M=a.getX(g),w=a.getX(g+1),L=a.getX(g+2);o=mr(this,p,e,ai,l,u,M,w,L),o&&(o.faceIndex=Math.floor(g/3),o.face.materialIndex=f.materialIndex,t.push(o))}}else{const m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let f=m,p=_;f<p;f+=3){const b=a.getX(f),y=a.getX(f+1),g=a.getX(f+2);o=mr(this,i,e,ai,l,u,b,y,g),o&&(o.faceIndex=Math.floor(f/3),t.push(o))}}else if(c!==void 0)if(Array.isArray(i))for(let m=0,_=h.length;m<_;m++){const f=h[m],p=i[f.materialIndex],b=Math.max(f.start,d.start),y=Math.min(c.count,Math.min(f.start+f.count,d.start+d.count));for(let g=b,v=y;g<v;g+=3){const M=g,w=g+1,L=g+2;o=mr(this,p,e,ai,l,u,M,w,L),o&&(o.faceIndex=Math.floor(g/3),o.face.materialIndex=f.materialIndex,t.push(o))}}else{const m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let f=m,p=_;f<p;f+=3){const b=f,y=f+1,g=f+2;o=mr(this,i,e,ai,l,u,b,y,g),o&&(o.faceIndex=Math.floor(f/3),t.push(o))}}}}function hu(s,e,t,n,i,r,o,a){let c;if(e.side===mt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Gn,a),c===null)return null;pr.copy(a),pr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(pr);return l<t.near||l>t.far?null:{distance:l,point:pr.clone(),object:s}}function mr(s,e,t,n,i,r,o,a,c){s.getVertexPosition(o,Li),s.getVertexPosition(a,Pi),s.getVertexPosition(c,Ri);const l=hu(s,e,t,n,Li,Pi,Ri,Ts);if(l){i&&(hr.fromBufferAttribute(i,o),dr.fromBufferAttribute(i,a),fr.fromBufferAttribute(i,c),l.uv=pn.getUV(Ts,Li,Pi,Ri,hr,dr,fr,new pe)),r&&(hr.fromBufferAttribute(r,o),dr.fromBufferAttribute(r,a),fr.fromBufferAttribute(r,c),l.uv2=pn.getUV(Ts,Li,Pi,Ri,hr,dr,fr,new pe));const u={a:o,b:a,c,normal:new I,materialIndex:0};pn.getNormal(Li,Pi,Ri,u.normal),l.face=u}return l}class Zi extends dt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,m=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(h,2));function _(f,p,b,y,g,v,M,w,L,x,E){const A=v/L,F=M/x,N=v/2,P=M/2,D=w/2,R=L+1,k=x+1;let $=0,V=0;const q=new I;for(let j=0;j<k;j++){const B=j*F-P;for(let X=0;X<R;X++){const ae=X*A-N;q[f]=ae*y,q[p]=B*g,q[b]=D,l.push(q.x,q.y,q.z),q[f]=0,q[p]=0,q[b]=w>0?1:-1,u.push(q.x,q.y,q.z),h.push(X/L),h.push(1-j/x),$+=1}}for(let j=0;j<x;j++)for(let B=0;B<L;B++){const X=d+B+R*j,ae=d+B+R*(j+1),re=d+(B+1)+R*(j+1),oe=d+(B+1)+R*j;c.push(X,ae,oe),c.push(ae,re,oe),V+=6}a.addGroup(m,V,E),m+=V,d+=$}}static fromJSON(e){return new Zi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function bi(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function zt(s){const e={};for(let t=0;t<s.length;t++){const n=bi(s[t]);for(const i in n)e[i]=n[i]}return e}function du(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function bl(s){return s.getRenderTarget()===null&&s.outputEncoding===st?Ot:Hi}const la={clone:bi,merge:zt};var fu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class en extends Tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fu,this.fragmentShader=pu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bi(e.uniforms),this.uniformsGroups=du(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Ml extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Lt extends Ml{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Fi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fi*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const oi=-90,li=1;class mu extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n;const i=new Lt(oi,li,e,t);i.layers=this.layers,i.up.set(0,1,0),i.lookAt(1,0,0),this.add(i);const r=new Lt(oi,li,e,t);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(-1,0,0),this.add(r);const o=new Lt(oi,li,e,t);o.layers=this.layers,o.up.set(0,0,-1),o.lookAt(0,1,0),this.add(o);const a=new Lt(oi,li,e,t);a.layers=this.layers,a.up.set(0,0,1),a.lookAt(0,-1,0),this.add(a);const c=new Lt(oi,li,e,t);c.layers=this.layers,c.up.set(0,1,0),c.lookAt(0,0,1),this.add(c);const l=new Lt(oi,li,e,t);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,-1),this.add(l)}update(e,t){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[i,r,o,a,c,l]=this.children,u=e.getRenderTarget(),h=e.toneMapping,d=e.xr.enabled;e.toneMapping=xn,e.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,i),e.setRenderTarget(n,1),e.render(t,r),e.setRenderTarget(n,2),e.render(t,o),e.setRenderTarget(n,3),e.render(t,a),e.setRenderTarget(n,4),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5),e.render(t,l),e.setRenderTarget(u),e.toneMapping=h,e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}}class Sl extends Ut{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:vi,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gu extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Sl(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Zi(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mt,blending:wn});r.uniforms.tEquirect.value=t;const o=new Xe(i,r),a=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Xt),new mu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const As=new I,xu=new I,vu=new Wt;class Dn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=As.subVectors(n,t).cross(xu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){const n=e.delta(As),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(n).multiplyScalar(r).add(e.start)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||vu.getNormalMatrix(e),i=this.coplanarPoint(As).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new $n,gr=new I;class ca{constructor(e=new Dn,t=new Dn,n=new Dn,i=new Dn,r=new Dn,o=new Dn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){const t=this.planes,n=e.elements,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],u=n[6],h=n[7],d=n[8],m=n[9],_=n[10],f=n[11],p=n[12],b=n[13],y=n[14],g=n[15];return t[0].setComponents(a-i,h-c,f-d,g-p).normalize(),t[1].setComponents(a+i,h+c,f+d,g+p).normalize(),t[2].setComponents(a+r,h+l,f+m,g+b).normalize(),t[3].setComponents(a-r,h-l,f-m,g-b).normalize(),t[4].setComponents(a-o,h-u,f-_,g-y).normalize(),t[5].setComponents(a+o,h+u,f+_,g+y).normalize(),this}intersectsObject(e){const t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSprite(e){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(gr.x=i.normal.x>0?e.max.x:e.min.x,gr.y=i.normal.y>0?e.max.y:e.min.y,gr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(gr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function wl(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function _u(s,e){const t=e.isWebGL2,n=new WeakMap;function i(l,u){const h=l.array,d=l.usage,m=s.createBuffer();s.bindBuffer(u,m),s.bufferData(u,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=5126;else if(h instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)_=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=5123;else if(h instanceof Int16Array)_=5122;else if(h instanceof Uint32Array)_=5125;else if(h instanceof Int32Array)_=5124;else if(h instanceof Int8Array)_=5120;else if(h instanceof Uint8Array)_=5121;else if(h instanceof Uint8ClampedArray)_=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version}}function r(l,u,h){const d=u.array,m=u.updateRange;s.bindBuffer(h,l),m.count===-1?s.bufferSubData(h,0,d):(t?s.bufferSubData(h,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):s.bufferSubData(h,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=n.get(l);u&&(s.deleteBuffer(u.buffer),n.delete(l))}function c(l,u){if(l.isGLBufferAttribute){const d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const h=n.get(l);h===void 0?n.set(l,i(l,u)):h.version<l.version&&(r(h.buffer,l,u),h.version=l.version)}return{get:o,remove:a,update:c}}class Vr extends dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,d=t/c,m=[],_=[],f=[],p=[];for(let b=0;b<u;b++){const y=b*d-o;for(let g=0;g<l;g++){const v=g*h-r;_.push(v,-y,0),f.push(0,0,1),p.push(g/a),p.push(1-b/c)}}for(let b=0;b<c;b++)for(let y=0;y<a;y++){const g=y+l*b,v=y+l*(b+1),M=y+1+l*(b+1),w=y+1+l*b;m.push(g,v,w),m.push(v,M,w)}this.setIndex(m),this.setAttribute("position",new _t(_,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(p,2))}static fromJSON(e){return new Vr(e.width,e.height,e.widthSegments,e.heightSegments)}}var yu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,bu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mu=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Su=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Eu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tu="vec3 transformed = vec3( position );",Au=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cu=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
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
#endif`,Lu=`#ifdef USE_IRIDESCENCE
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
#endif`,Pu=`#ifdef USE_BUMPMAP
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
#endif`,Ru=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ou=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Uu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,ku=`#define PI 3.141592653589793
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
}`,Bu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gu=`vec3 transformedNormal = objectNormal;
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
#endif`,Vu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,Wu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xu="gl_FragColor = linearToOutputTexel( gl_FragColor );",ju=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$u=`#ifdef USE_ENVMAP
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
#endif`,Yu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zu=`#ifdef USE_ENVMAP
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
#endif`,Ju=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ku=`#ifdef USE_ENVMAP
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
#endif`,Qu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,th=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ih=`#ifdef USE_GRADIENTMAP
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
}`,rh=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,sh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ah=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lh=`uniform bool receiveShadow;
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
#endif`,ch=`#if defined( USE_ENVMAP )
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
#endif`,uh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ph=`PhysicalMaterial material;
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
#endif`,mh=`struct PhysicalMaterial {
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
}`,gh=`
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
#endif`,xh=`#if defined( RE_IndirectDiffuse )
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
#endif`,vh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,_h=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yh=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bh=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Mh=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Sh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Th=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ah=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ch=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lh=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ph=`#ifdef USE_MORPHNORMALS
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
#endif`,Rh=`#ifdef USE_MORPHTARGETS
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
#endif`,Dh=`#ifdef USE_MORPHTARGETS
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
#endif`,Ih=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,zh=`#ifdef OBJECTSPACE_NORMALMAP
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
#endif`,Fh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uh=`#ifdef USE_NORMALMAP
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
#endif`,kh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,Bh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,Gh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,Vh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$h=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qh=`#if defined( USE_SHADOWMAP ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ed=`float getShadowMask() {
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
}`,td=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nd=`#ifdef USE_SKINNING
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
#endif`,id=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rd=`#ifdef USE_SKINNING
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
#endif`,sd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ad=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,od=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ld=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cd=`#ifdef USE_TRANSMISSION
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
#endif`,ud=`#ifdef USE_TRANSMISSION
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
#endif`,hd=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,dd=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,fd=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,pd=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,md=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,gd=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,xd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_d=`uniform sampler2D t2D;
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
}`,yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,wd=`#include <common>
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
}`,Ed=`#if DEPTH_PACKING == 3200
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
}`,Td=`#define DISTANCE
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
}`,Ad=`#define DISTANCE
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
}`,Cd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ld=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Pd=`uniform float scale;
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
}`,Rd=`uniform vec3 diffuse;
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
}`,Dd=`#include <common>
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
}`,Id=`uniform vec3 diffuse;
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
}`,zd=`#define LAMBERT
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
}`,Fd=`#define LAMBERT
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
}`,Od=`#define MATCAP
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
}`,Nd=`#define MATCAP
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
}`,Ud=`#define NORMAL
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
}`,kd=`#define NORMAL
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
}`,Bd=`#define PHONG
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
}`,Gd=`#define PHONG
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
}`,Vd=`#define STANDARD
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
}`,Hd=`#define STANDARD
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
}`,Wd=`#define TOON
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
}`,qd=`#define TOON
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
}`,Xd=`uniform float size;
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
}`,jd=`uniform vec3 diffuse;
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
}`,$d=`#include <common>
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
}`,Yd=`uniform vec3 color;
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
}`,Zd=`uniform float rotation;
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
}`,Jd=`uniform vec3 diffuse;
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
}`,qe={alphamap_fragment:yu,alphamap_pars_fragment:bu,alphatest_fragment:Mu,alphatest_pars_fragment:Su,aomap_fragment:wu,aomap_pars_fragment:Eu,begin_vertex:Tu,beginnormal_vertex:Au,bsdfs:Cu,iridescence_fragment:Lu,bumpmap_pars_fragment:Pu,clipping_planes_fragment:Ru,clipping_planes_pars_fragment:Du,clipping_planes_pars_vertex:Iu,clipping_planes_vertex:zu,color_fragment:Fu,color_pars_fragment:Ou,color_pars_vertex:Nu,color_vertex:Uu,common:ku,cube_uv_reflection_fragment:Bu,defaultnormal_vertex:Gu,displacementmap_pars_vertex:Vu,displacementmap_vertex:Hu,emissivemap_fragment:Wu,emissivemap_pars_fragment:qu,encodings_fragment:Xu,encodings_pars_fragment:ju,envmap_fragment:$u,envmap_common_pars_fragment:Yu,envmap_pars_fragment:Zu,envmap_pars_vertex:Ju,envmap_physical_pars_fragment:ch,envmap_vertex:Ku,fog_vertex:Qu,fog_pars_vertex:eh,fog_fragment:th,fog_pars_fragment:nh,gradientmap_pars_fragment:ih,lightmap_fragment:rh,lightmap_pars_fragment:sh,lights_lambert_fragment:ah,lights_lambert_pars_fragment:oh,lights_pars_begin:lh,lights_toon_fragment:uh,lights_toon_pars_fragment:hh,lights_phong_fragment:dh,lights_phong_pars_fragment:fh,lights_physical_fragment:ph,lights_physical_pars_fragment:mh,lights_fragment_begin:gh,lights_fragment_maps:xh,lights_fragment_end:vh,logdepthbuf_fragment:_h,logdepthbuf_pars_fragment:yh,logdepthbuf_pars_vertex:bh,logdepthbuf_vertex:Mh,map_fragment:Sh,map_pars_fragment:wh,map_particle_fragment:Eh,map_particle_pars_fragment:Th,metalnessmap_fragment:Ah,metalnessmap_pars_fragment:Ch,morphcolor_vertex:Lh,morphnormal_vertex:Ph,morphtarget_pars_vertex:Rh,morphtarget_vertex:Dh,normal_fragment_begin:Ih,normal_fragment_maps:zh,normal_pars_fragment:Fh,normal_pars_vertex:Oh,normal_vertex:Nh,normalmap_pars_fragment:Uh,clearcoat_normal_fragment_begin:kh,clearcoat_normal_fragment_maps:Bh,clearcoat_pars_fragment:Gh,iridescence_pars_fragment:Vh,output_fragment:Hh,packing:Wh,premultiplied_alpha_fragment:qh,project_vertex:Xh,dithering_fragment:jh,dithering_pars_fragment:$h,roughnessmap_fragment:Yh,roughnessmap_pars_fragment:Zh,shadowmap_pars_fragment:Jh,shadowmap_pars_vertex:Kh,shadowmap_vertex:Qh,shadowmask_pars_fragment:ed,skinbase_vertex:td,skinning_pars_vertex:nd,skinning_vertex:id,skinnormal_vertex:rd,specularmap_fragment:sd,specularmap_pars_fragment:ad,tonemapping_fragment:od,tonemapping_pars_fragment:ld,transmission_fragment:cd,transmission_pars_fragment:ud,uv_pars_fragment:hd,uv_pars_vertex:dd,uv_vertex:fd,uv2_pars_fragment:pd,uv2_pars_vertex:md,uv2_vertex:gd,worldpos_vertex:xd,background_vert:vd,background_frag:_d,backgroundCube_vert:yd,backgroundCube_frag:bd,cube_vert:Md,cube_frag:Sd,depth_vert:wd,depth_frag:Ed,distanceRGBA_vert:Td,distanceRGBA_frag:Ad,equirect_vert:Cd,equirect_frag:Ld,linedashed_vert:Pd,linedashed_frag:Rd,meshbasic_vert:Dd,meshbasic_frag:Id,meshlambert_vert:zd,meshlambert_frag:Fd,meshmatcap_vert:Od,meshmatcap_frag:Nd,meshnormal_vert:Ud,meshnormal_frag:kd,meshphong_vert:Bd,meshphong_frag:Gd,meshphysical_vert:Vd,meshphysical_frag:Hd,meshtoon_vert:Wd,meshtoon_frag:qd,points_vert:Xd,points_frag:jd,shadow_vert:$d,shadow_frag:Yd,sprite_vert:Zd,sprite_frag:Jd},_e={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new Wt},uv2Transform:{value:new Wt},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Wt}}},kt={basic:{uniforms:zt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:zt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new He(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:zt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:zt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:zt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new He(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:zt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:zt([_e.points,_e.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:zt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:zt([_e.common,_e.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:zt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:zt([_e.sprite,_e.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:zt([_e.common,_e.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:zt([_e.lights,_e.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};kt.physical={uniforms:zt([kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new pe(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const xr={r:0,b:0,g:0};function Kd(s,e,t,n,i,r,o){const a=new He(0);let c=r===!0?0:1,l,u,h=null,d=0,m=null;function _(p,b){let y=!1,g=b.isScene===!0?b.background:null;g&&g.isTexture&&(g=(b.backgroundBlurriness>0?t:e).get(g));const v=s.xr,M=v.getSession&&v.getSession();M&&M.environmentBlendMode==="additive"&&(g=null),g===null?f(a,c):g&&g.isColor&&(f(g,1),y=!0),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Br)?(u===void 0&&(u=new Xe(new Zi(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:bi(kt.backgroundCube.uniforms),vertexShader:kt.backgroundCube.vertexShader,fragmentShader:kt.backgroundCube.fragmentShader,side:mt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,L,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=g,u.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.toneMapped=g.encoding!==st,(h!==g||d!==g.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,h=g,d=g.version,m=s.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Xe(new Vr(2,2),new en({name:"BackgroundMaterial",uniforms:bi(kt.background.uniforms),vertexShader:kt.background.vertexShader,fragmentShader:kt.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=g.encoding!==st,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,m=s.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function f(p,b){p.getRGB(xr,bl(s)),n.buffers.color.setClear(xr.r,xr.g,xr.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(p,b=1){a.set(p),c=b,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,f(a,c)},render:_}}function Qd(s,e,t,n){const i=s.getParameter(34921),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=p(null);let l=c,u=!1;function h(D,R,k,$,V){let q=!1;if(o){const j=f($,k,R);l!==j&&(l=j,m(l.object)),q=b(D,$,k,V),q&&y(D,$,k,V)}else{const j=R.wireframe===!0;(l.geometry!==$.id||l.program!==k.id||l.wireframe!==j)&&(l.geometry=$.id,l.program=k.id,l.wireframe=j,q=!0)}V!==null&&t.update(V,34963),(q||u)&&(u=!1,x(D,R,k,$),V!==null&&s.bindBuffer(34963,t.get(V).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function m(D){return n.isWebGL2?s.bindVertexArray(D):r.bindVertexArrayOES(D)}function _(D){return n.isWebGL2?s.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function f(D,R,k){const $=k.wireframe===!0;let V=a[D.id];V===void 0&&(V={},a[D.id]=V);let q=V[R.id];q===void 0&&(q={},V[R.id]=q);let j=q[$];return j===void 0&&(j=p(d()),q[$]=j),j}function p(D){const R=[],k=[],$=[];for(let V=0;V<i;V++)R[V]=0,k[V]=0,$[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:$,object:D,attributes:{},index:null}}function b(D,R,k,$){const V=l.attributes,q=R.attributes;let j=0;const B=k.getAttributes();for(const X in B)if(B[X].location>=0){const re=V[X];let oe=q[X];if(oe===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(oe=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(oe=D.instanceColor)),re===void 0||re.attribute!==oe||oe&&re.data!==oe.data)return!0;j++}return l.attributesNum!==j||l.index!==$}function y(D,R,k,$){const V={},q=R.attributes;let j=0;const B=k.getAttributes();for(const X in B)if(B[X].location>=0){let re=q[X];re===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(re=D.instanceColor));const oe={};oe.attribute=re,re&&re.data&&(oe.data=re.data),V[X]=oe,j++}l.attributes=V,l.attributesNum=j,l.index=$}function g(){const D=l.newAttributes;for(let R=0,k=D.length;R<k;R++)D[R]=0}function v(D){M(D,0)}function M(D,R){const k=l.newAttributes,$=l.enabledAttributes,V=l.attributeDivisors;k[D]=1,$[D]===0&&(s.enableVertexAttribArray(D),$[D]=1),V[D]!==R&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,R),V[D]=R)}function w(){const D=l.newAttributes,R=l.enabledAttributes;for(let k=0,$=R.length;k<$;k++)R[k]!==D[k]&&(s.disableVertexAttribArray(k),R[k]=0)}function L(D,R,k,$,V,q){n.isWebGL2===!0&&(k===5124||k===5125)?s.vertexAttribIPointer(D,R,k,V,q):s.vertexAttribPointer(D,R,k,$,V,q)}function x(D,R,k,$){if(n.isWebGL2===!1&&(D.isInstancedMesh||$.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;g();const V=$.attributes,q=k.getAttributes(),j=R.defaultAttributeValues;for(const B in q){const X=q[B];if(X.location>=0){let ae=V[B];if(ae===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(ae=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(ae=D.instanceColor)),ae!==void 0){const re=ae.normalized,oe=ae.itemSize,ee=t.get(ae);if(ee===void 0)continue;const Ee=ee.buffer,ve=ee.type,Me=ee.bytesPerElement;if(ae.isInterleavedBufferAttribute){const he=ae.data,Te=he.stride,se=ae.offset;if(he.isInstancedInterleavedBuffer){for(let J=0;J<X.locationSize;J++)M(X.location+J,he.meshPerAttribute);D.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let J=0;J<X.locationSize;J++)v(X.location+J);s.bindBuffer(34962,Ee);for(let J=0;J<X.locationSize;J++)L(X.location+J,oe/X.locationSize,ve,re,Te*Me,(se+oe/X.locationSize*J)*Me)}else{if(ae.isInstancedBufferAttribute){for(let he=0;he<X.locationSize;he++)M(X.location+he,ae.meshPerAttribute);D.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let he=0;he<X.locationSize;he++)v(X.location+he);s.bindBuffer(34962,Ee);for(let he=0;he<X.locationSize;he++)L(X.location+he,oe/X.locationSize,ve,re,oe*Me,oe/X.locationSize*he*Me)}}else if(j!==void 0){const re=j[B];if(re!==void 0)switch(re.length){case 2:s.vertexAttrib2fv(X.location,re);break;case 3:s.vertexAttrib3fv(X.location,re);break;case 4:s.vertexAttrib4fv(X.location,re);break;default:s.vertexAttrib1fv(X.location,re)}}}}w()}function E(){N();for(const D in a){const R=a[D];for(const k in R){const $=R[k];for(const V in $)_($[V].object),delete $[V];delete R[k]}delete a[D]}}function A(D){if(a[D.id]===void 0)return;const R=a[D.id];for(const k in R){const $=R[k];for(const V in $)_($[V].object),delete $[V];delete R[k]}delete a[D.id]}function F(D){for(const R in a){const k=a[R];if(k[D.id]===void 0)continue;const $=k[D.id];for(const V in $)_($[V].object),delete $[V];delete k[D.id]}}function N(){P(),u=!0,l!==c&&(l=c,m(l.object))}function P(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:N,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:F,initAttributes:g,enableAttribute:v,disableUnusedAttributes:w}}function ef(s,e,t,n){const i=n.isWebGL2;let r;function o(l){r=l}function a(l,u){s.drawArrays(r,l,u),t.update(u,r,1)}function c(l,u,h){if(h===0)return;let d,m;if(i)d=s,m="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[m](r,l,u,h),t.update(u,r,h)}this.setMode=o,this.render=a,this.renderInstances=c}function tf(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(L){if(L==="highp"){if(s.getShaderPrecisionFormat(35633,36338).precision>0&&s.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";L="mediump"}return L==="mediump"&&s.getShaderPrecisionFormat(35633,36337).precision>0&&s.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext<"u"&&s instanceof WebGL2ComputeRenderingContext;let a=t.precision!==void 0?t.precision:"highp";const c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);const l=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=s.getParameter(34930),d=s.getParameter(35660),m=s.getParameter(3379),_=s.getParameter(34076),f=s.getParameter(34921),p=s.getParameter(36347),b=s.getParameter(36348),y=s.getParameter(36349),g=d>0,v=o||e.has("OES_texture_float"),M=g&&v,w=o?s.getParameter(36183):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:p,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:g,floatFragmentTextures:v,floatVertexTextures:M,maxSamples:w}}function nf(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Dn,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d,m){const _=h.length!==0||d||n!==0||i;return i=d,t=u(h,m,0),n=h.length,_},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1,l()},this.setState=function(h,d,m){const _=h.clippingPlanes,f=h.clipIntersection,p=h.clipShadows,b=s.get(h);if(!i||_===null||_.length===0||r&&!p)r?u(null):l();else{const y=r?0:n,g=y*4;let v=b.clippingState||null;c.value=v,v=u(_,d,g,m);for(let M=0;M!==g;++M)v[M]=t[M];b.clippingState=v,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,m,_){const f=h!==null?h.length:0;let p=null;if(f!==0){if(p=c.value,_!==!0||p===null){const b=m+f*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<b)&&(p=new Float32Array(b));for(let g=0,v=m;g!==f;++g,v+=4)o.copy(h[g]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,p}}function rf(s){let e=new WeakMap;function t(o,a){return a===Fr?o.mapping=vi:a===Hs&&(o.mapping=_i),o}function n(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const a=o.mapping;if(a===Fr||a===Hs)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new gu(c.height/2);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class El extends Ml{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const di=4,co=[.125,.215,.35,.446,.526,.582],zn=20,Cs=new El,uo=new He;let Ls=null;const In=(1+Math.sqrt(5))/2,ui=1/In,ho=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,In,ui),new I(0,In,-ui),new I(ui,0,In),new I(-ui,0,In),new I(In,ui,0),new I(-In,ui,0)];class fo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ls=this._renderer.getRenderTarget(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=go(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ls),e.scissorTest=!1,vr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vi||e.mapping===_i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ls=this._renderer.getRenderTarget();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:Vi,format:Qt,encoding:Hn,depthBuffer:!1},i=po(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=po(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sf(r)),this._blurMaterial=af(r,e,t)}return i}_compileMaterial(e){const t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,Cs)}_sceneToCubeUV(e,t,n,i){const a=new Lt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(uo),u.toneMapping=xn,u.autoClear=!1;const m=new Nt({name:"PMREM.Background",side:mt,depthWrite:!1,depthTest:!1}),_=new Xe(new Zi,m);let f=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,f=!0):(m.color.copy(uo),f=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(a.up.set(0,c[b],0),a.lookAt(l[b],0,0)):y===1?(a.up.set(0,0,c[b]),a.lookAt(0,l[b],0)):(a.up.set(0,c[b],0),a.lookAt(0,0,l[b]));const g=this._cubeSize;vr(i,y*g,b>2?g:0,g,g),u.setRenderTarget(i),f&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===vi||e.mapping===_i;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=go()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mo());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;vr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Cs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=ho[(i-1)%ho.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Xe(this._lodPlanes[i],l),d=l.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*zn-1),f=r/_,p=isFinite(r)?1+Math.floor(u*f):zn;p>zn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${zn}`);const b=[];let y=0;for(let L=0;L<zn;++L){const x=L/f,E=Math.exp(-x*x/2);b.push(E),L===0?y+=E:L<p&&(y+=2*E)}for(let L=0;L<b.length;L++)b[L]=b[L]/y;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=b,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:g}=this;d.dTheta.value=_,d.mipInt.value=g-n;const v=this._sizeLods[i],M=3*v*(i>g-di?i-g+di:0),w=4*(this._cubeSize-v);vr(t,M,w,3*v,2*v),c.setRenderTarget(t),c.render(h,Cs)}}function sf(s){const e=[],t=[],n=[];let i=s;const r=s-di+1+co.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-di?c=co[o-s+di-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,_=6,f=3,p=2,b=1,y=new Float32Array(f*_*m),g=new Float32Array(p*_*m),v=new Float32Array(b*_*m);for(let w=0;w<m;w++){const L=w%3*2/3-1,x=w>2?0:-1,E=[L,x,0,L+2/3,x,0,L+2/3,x+1,0,L,x,0,L+2/3,x+1,0,L,x+1,0];y.set(E,f*_*w),g.set(d,p*_*w);const A=[w,w,w,w,w,w];v.set(A,b*_*w)}const M=new dt;M.setAttribute("position",new Pt(y,f)),M.setAttribute("uv",new Pt(g,p)),M.setAttribute("faceIndex",new Pt(v,b)),e.push(M),i>di&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function po(s,e,t){const n=new Wn(s,e,t);return n.texture.mapping=Br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function af(s,e,t){const n=new Float32Array(zn),i=new I(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:zn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ua(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function mo(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ua(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function go(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ua(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function ua(){return`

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
	`}function of(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Fr||c===Hs,u=c===vi||c===_i;if(l||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new fo(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{const h=a.image;if(l&&h&&h.height>0||u&&h&&i(h)){t===null&&(t=new fo(s));const d=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function lf(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function cf(s,e,t,n){const i={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete i[d.id];const m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(h){const d=h.attributes;for(const _ in d)e.update(d[_],34962);const m=h.morphAttributes;for(const _ in m){const f=m[_];for(let p=0,b=f.length;p<b;p++)e.update(f[p],34962)}}function l(h){const d=[],m=h.index,_=h.attributes.position;let f=0;if(m!==null){const y=m.array;f=m.version;for(let g=0,v=y.length;g<v;g+=3){const M=y[g+0],w=y[g+1],L=y[g+2];d.push(M,w,w,L,L,M)}}else{const y=_.array;f=_.version;for(let g=0,v=y.length/3-1;g<v;g+=3){const M=g+0,w=g+1,L=g+2;d.push(M,w,w,L,L,M)}}const p=new(pl(d)?yl:_l)(d,1);p.version=f;const b=r.get(h);b&&e.remove(b),r.set(h,p)}function u(h){const d=r.get(h);if(d){const m=h.index;m!==null&&d.version<m.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function uf(s,e,t,n){const i=n.isWebGL2;let r;function o(d){r=d}let a,c;function l(d){a=d.type,c=d.bytesPerElement}function u(d,m){s.drawElements(r,m,a,d*c),t.update(m,r,1)}function h(d,m,_){if(_===0)return;let f,p;if(i)f=s,p="drawElementsInstanced";else if(f=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[p](r,m,a,d*c,_),t.update(m,r,_)}this.setMode=o,this.setIndex=l,this.render=u,this.renderInstances=h}function hf(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case 4:t.triangles+=a*(r/3);break;case 1:t.lines+=a*(r/2);break;case 3:t.lines+=a*(r-1);break;case 2:t.lines+=a*r;break;case 0:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function df(s,e){return s[0]-e[0]}function ff(s,e){return Math.abs(e[1])-Math.abs(s[1])}function pf(s,e,t){const n={},i=new Float32Array(8),r=new WeakMap,o=new Qe,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,u,h,d){const m=l.morphTargetInfluences;if(e.isWebGL2===!0){const _=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,f=_!==void 0?_.length:0;let p=r.get(u);if(p===void 0||p.count!==f){let R=function(){P.dispose(),r.delete(u),u.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();const g=u.morphAttributes.position!==void 0,v=u.morphAttributes.normal!==void 0,M=u.morphAttributes.color!==void 0,w=u.morphAttributes.position||[],L=u.morphAttributes.normal||[],x=u.morphAttributes.color||[];let E=0;g===!0&&(E=1),v===!0&&(E=2),M===!0&&(E=3);let A=u.attributes.position.count*E,F=1;A>e.maxTextureSize&&(F=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const N=new Float32Array(A*F*4*f),P=new vl(N,A,F,f);P.type=Nn,P.needsUpdate=!0;const D=E*4;for(let k=0;k<f;k++){const $=w[k],V=L[k],q=x[k],j=A*F*4*k;for(let B=0;B<$.count;B++){const X=B*D;g===!0&&(o.fromBufferAttribute($,B),N[j+X+0]=o.x,N[j+X+1]=o.y,N[j+X+2]=o.z,N[j+X+3]=0),v===!0&&(o.fromBufferAttribute(V,B),N[j+X+4]=o.x,N[j+X+5]=o.y,N[j+X+6]=o.z,N[j+X+7]=0),M===!0&&(o.fromBufferAttribute(q,B),N[j+X+8]=o.x,N[j+X+9]=o.y,N[j+X+10]=o.z,N[j+X+11]=q.itemSize===4?o.w:1)}}p={count:f,texture:P,size:new pe(A,F)},r.set(u,p),u.addEventListener("dispose",R)}let b=0;for(let g=0;g<m.length;g++)b+=m[g];const y=u.morphTargetsRelative?1:1-b;d.getUniforms().setValue(s,"morphTargetBaseInfluence",y),d.getUniforms().setValue(s,"morphTargetInfluences",m),d.getUniforms().setValue(s,"morphTargetsTexture",p.texture,t),d.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}else{const _=m===void 0?0:m.length;let f=n[u.id];if(f===void 0||f.length!==_){f=[];for(let v=0;v<_;v++)f[v]=[v,0];n[u.id]=f}for(let v=0;v<_;v++){const M=f[v];M[0]=v,M[1]=m[v]}f.sort(ff);for(let v=0;v<8;v++)v<_&&f[v][1]?(a[v][0]=f[v][0],a[v][1]=f[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(df);const p=u.morphAttributes.position,b=u.morphAttributes.normal;let y=0;for(let v=0;v<8;v++){const M=a[v],w=M[0],L=M[1];w!==Number.MAX_SAFE_INTEGER&&L?(p&&u.getAttribute("morphTarget"+v)!==p[w]&&u.setAttribute("morphTarget"+v,p[w]),b&&u.getAttribute("morphNormal"+v)!==b[w]&&u.setAttribute("morphNormal"+v,b[w]),i[v]=L,y+=L):(p&&u.hasAttribute("morphTarget"+v)===!0&&u.deleteAttribute("morphTarget"+v),b&&u.hasAttribute("morphNormal"+v)===!0&&u.deleteAttribute("morphNormal"+v),i[v]=0)}const g=u.morphTargetsRelative?1:1-y;d.getUniforms().setValue(s,"morphTargetBaseInfluence",g),d.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function mf(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);return i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),t.update(c.instanceMatrix,34962),c.instanceColor!==null&&t.update(c.instanceColor,34962)),h}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Tl=new Ut,Al=new vl,Cl=new tu,Ll=new Sl,xo=[],vo=[],_o=new Float32Array(16),yo=new Float32Array(9),bo=new Float32Array(4);function Mi(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=xo[i];if(r===void 0&&(r=new Float32Array(i),xo[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function yt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function bt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Hr(s,e){let t=vo[e];t===void 0&&(t=new Int32Array(e),vo[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function gf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function xf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;s.uniform2fv(this.addr,e),bt(t,e)}}function vf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;s.uniform3fv(this.addr,e),bt(t,e)}}function _f(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;s.uniform4fv(this.addr,e),bt(t,e)}}function yf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(yt(t,n))return;bo.set(n),s.uniformMatrix2fv(this.addr,!1,bo),bt(t,n)}}function bf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(yt(t,n))return;yo.set(n),s.uniformMatrix3fv(this.addr,!1,yo),bt(t,n)}}function Mf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(yt(t,n))return;_o.set(n),s.uniformMatrix4fv(this.addr,!1,_o),bt(t,n)}}function Sf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function wf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;s.uniform2iv(this.addr,e),bt(t,e)}}function Ef(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;s.uniform3iv(this.addr,e),bt(t,e)}}function Tf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;s.uniform4iv(this.addr,e),bt(t,e)}}function Af(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Cf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;s.uniform2uiv(this.addr,e),bt(t,e)}}function Lf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;s.uniform3uiv(this.addr,e),bt(t,e)}}function Pf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;s.uniform4uiv(this.addr,e),bt(t,e)}}function Rf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2D(e||Tl,i)}function Df(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Cl,i)}function If(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ll,i)}function zf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Al,i)}function Ff(s){switch(s){case 5126:return gf;case 35664:return xf;case 35665:return vf;case 35666:return _f;case 35674:return yf;case 35675:return bf;case 35676:return Mf;case 5124:case 35670:return Sf;case 35667:case 35671:return wf;case 35668:case 35672:return Ef;case 35669:case 35673:return Tf;case 5125:return Af;case 36294:return Cf;case 36295:return Lf;case 36296:return Pf;case 35678:case 36198:case 36298:case 36306:case 35682:return Rf;case 35679:case 36299:case 36307:return Df;case 35680:case 36300:case 36308:case 36293:return If;case 36289:case 36303:case 36311:case 36292:return zf}}function Of(s,e){s.uniform1fv(this.addr,e)}function Nf(s,e){const t=Mi(e,this.size,2);s.uniform2fv(this.addr,t)}function Uf(s,e){const t=Mi(e,this.size,3);s.uniform3fv(this.addr,t)}function kf(s,e){const t=Mi(e,this.size,4);s.uniform4fv(this.addr,t)}function Bf(s,e){const t=Mi(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Gf(s,e){const t=Mi(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Vf(s,e){const t=Mi(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Hf(s,e){s.uniform1iv(this.addr,e)}function Wf(s,e){s.uniform2iv(this.addr,e)}function qf(s,e){s.uniform3iv(this.addr,e)}function Xf(s,e){s.uniform4iv(this.addr,e)}function jf(s,e){s.uniform1uiv(this.addr,e)}function $f(s,e){s.uniform2uiv(this.addr,e)}function Yf(s,e){s.uniform3uiv(this.addr,e)}function Zf(s,e){s.uniform4uiv(this.addr,e)}function Jf(s,e,t){const n=this.cache,i=e.length,r=Hr(t,i);yt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Tl,r[o])}function Kf(s,e,t){const n=this.cache,i=e.length,r=Hr(t,i);yt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Cl,r[o])}function Qf(s,e,t){const n=this.cache,i=e.length,r=Hr(t,i);yt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Ll,r[o])}function ep(s,e,t){const n=this.cache,i=e.length,r=Hr(t,i);yt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Al,r[o])}function tp(s){switch(s){case 5126:return Of;case 35664:return Nf;case 35665:return Uf;case 35666:return kf;case 35674:return Bf;case 35675:return Gf;case 35676:return Vf;case 5124:case 35670:return Hf;case 35667:case 35671:return Wf;case 35668:case 35672:return qf;case 35669:case 35673:return Xf;case 5125:return jf;case 36294:return $f;case 36295:return Yf;case 36296:return Zf;case 35678:case 36198:case 36298:case 36306:case 35682:return Jf;case 35679:case 36299:case 36307:return Kf;case 35680:case 36300:case 36308:case 36293:return Qf;case 36289:case 36303:case 36311:case 36292:return ep}}class np{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.setValue=Ff(t.type)}}class ip{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.size=t.size,this.setValue=tp(t.type)}}class rp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Ps=/(\w+)(\])?(\[|\.)?/g;function Mo(s,e){s.seq.push(e),s.map[e.id]=e}function sp(s,e,t){const n=s.name,i=n.length;for(Ps.lastIndex=0;;){const r=Ps.exec(n),o=Ps.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Mo(t,l===void 0?new np(a,s,e):new ip(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new rp(a),Mo(t,h)),t=h}}}class Ir{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,35718);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);sp(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function So(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}let ap=0;function op(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function lp(s){switch(s){case Hn:return["Linear","( value )"];case st:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",s),["Linear","( value )"]}}function wo(s,e,t){const n=s.getShaderParameter(e,35713),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+op(s.getShaderSource(e),o)}else return i}function cp(s,e){const t=lp(e);return"vec4 "+s+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function up(s,e){let t;switch(e){case pc:t="Linear";break;case mc:t="Reinhard";break;case gc:t="OptimizedCineon";break;case xc:t="ACESFilmic";break;case vc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function hp(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.tangentSpaceNormalMap||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(zi).join(`
`)}function dp(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fp(s,e){const t={},n=s.getProgramParameter(e,35721);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===35674&&(a=2),r.type===35675&&(a=3),r.type===35676&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function zi(s){return s!==""}function Eo(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function To(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const pp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ys(s){return s.replace(pp,mp)}function mp(s,e){const t=qe[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return Ys(t)}const gp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ao(s){return s.replace(gp,xp)}function xp(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Co(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function vp(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===cl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Xl?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function _p(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case vi:case _i:e="ENVMAP_TYPE_CUBE";break;case Br:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yp(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case _i:e="ENVMAP_MODE_REFRACTION";break}return e}function bp(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ra:e="ENVMAP_BLENDING_MULTIPLY";break;case dc:e="ENVMAP_BLENDING_MIX";break;case fc:e="ENVMAP_BLENDING_ADD";break}return e}function Mp(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Sp(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=vp(t),l=_p(t),u=yp(t),h=bp(t),d=Mp(t),m=t.isWebGL2?"":hp(t),_=dp(r),f=i.createProgram();let p,b,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=[_].filter(zi).join(`
`),p.length>0&&(p+=`
`),b=[m,_].filter(zi).join(`
`),b.length>0&&(b+=`
`)):(p=[Co(t),"#define SHADER_NAME "+t.shaderName,_,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zi).join(`
`),b=[m,Co(t),"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xn?"#define TONE_MAPPING":"",t.toneMapping!==xn?qe.tonemapping_pars_fragment:"",t.toneMapping!==xn?up("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.encodings_pars_fragment,cp("linearToOutputTexel",t.outputEncoding),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zi).join(`
`)),o=Ys(o),o=Eo(o,t),o=To(o,t),a=Ys(a),a=Eo(a,t),a=To(a,t),o=Ao(o),a=Ao(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,b=["#define varying in",t.glslVersion===Ja?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ja?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);const g=y+p+o,v=y+b+a,M=So(i,35633,g),w=So(i,35632,v);if(i.attachShader(f,M),i.attachShader(f,w),t.index0AttributeName!==void 0?i.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f),s.debug.checkShaderErrors){const E=i.getProgramInfoLog(f).trim(),A=i.getShaderInfoLog(M).trim(),F=i.getShaderInfoLog(w).trim();let N=!0,P=!0;if(i.getProgramParameter(f,35714)===!1){N=!1;const D=wo(i,M,"vertex"),R=wo(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,35715)+`

Program Info Log: `+E+`
`+D+`
`+R)}else E!==""?console.warn("THREE.WebGLProgram: Program Info Log:",E):(A===""||F==="")&&(P=!1);P&&(this.diagnostics={runnable:N,programLog:E,vertexShader:{log:A,prefix:p},fragmentShader:{log:F,prefix:b}})}i.deleteShader(M),i.deleteShader(w);let L;this.getUniforms=function(){return L===void 0&&(L=new Ir(i,f)),L};let x;return this.getAttributes=function(){return x===void 0&&(x=fp(i,f)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.name=t.shaderName,this.id=ap++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=w,this}let wp=0;class Ep{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Tp(e),t.set(e,n)),n}}class Tp{constructor(e){this.id=wp++,this.code=e,this.usedTimes=0}}function Ap(s,e,t,n,i,r,o){const a=new oa,c=new Ep,l=[],u=i.isWebGL2,h=i.logarithmicDepthBuffer,d=i.vertexTextures;let m=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x,E,A,F,N){const P=F.fog,D=N.geometry,R=x.isMeshStandardMaterial?F.environment:null,k=(x.isMeshStandardMaterial?t:e).get(x.envMap||R),$=k&&k.mapping===Br?k.image.height:null,V=_[x.type];x.precision!==null&&(m=i.getMaxPrecision(x.precision),m!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",m,"instead."));const q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,j=q!==void 0?q.length:0;let B=0;D.morphAttributes.position!==void 0&&(B=1),D.morphAttributes.normal!==void 0&&(B=2),D.morphAttributes.color!==void 0&&(B=3);let X,ae,re,oe;if(V){const Te=kt[V];X=Te.vertexShader,ae=Te.fragmentShader}else X=x.vertexShader,ae=x.fragmentShader,c.update(x),re=c.getVertexShaderID(x),oe=c.getFragmentShaderID(x);const ee=s.getRenderTarget(),Ee=x.alphaTest>0,ve=x.clearcoat>0,Me=x.iridescence>0;return{isWebGL2:u,shaderID:V,shaderName:x.type,vertexShader:X,fragmentShader:ae,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:oe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:m,instancing:N.isInstancedMesh===!0,instancingColor:N.isInstancedMesh===!0&&N.instanceColor!==null,supportsVertexTextures:d,outputEncoding:ee===null?s.outputEncoding:ee.isXRRenderTarget===!0?ee.texture.encoding:Hn,map:!!x.map,matcap:!!x.matcap,envMap:!!k,envMapMode:k&&k.mapping,envMapCubeUVHeight:$,lightMap:!!x.lightMap,aoMap:!!x.aoMap,emissiveMap:!!x.emissiveMap,bumpMap:!!x.bumpMap,normalMap:!!x.normalMap,objectSpaceNormalMap:x.normalMapType===Nc,tangentSpaceNormalMap:x.normalMapType===sa,decodeVideoTexture:!!x.map&&x.map.isVideoTexture===!0&&x.map.encoding===st,clearcoat:ve,clearcoatMap:ve&&!!x.clearcoatMap,clearcoatRoughnessMap:ve&&!!x.clearcoatRoughnessMap,clearcoatNormalMap:ve&&!!x.clearcoatNormalMap,iridescence:Me,iridescenceMap:Me&&!!x.iridescenceMap,iridescenceThicknessMap:Me&&!!x.iridescenceThicknessMap,displacementMap:!!x.displacementMap,roughnessMap:!!x.roughnessMap,metalnessMap:!!x.metalnessMap,specularMap:!!x.specularMap,specularIntensityMap:!!x.specularIntensityMap,specularColorMap:!!x.specularColorMap,opaque:x.transparent===!1&&x.blending===mi,alphaMap:!!x.alphaMap,alphaTest:Ee,gradientMap:!!x.gradientMap,sheen:x.sheen>0,sheenColorMap:!!x.sheenColorMap,sheenRoughnessMap:!!x.sheenRoughnessMap,transmission:x.transmission>0,transmissionMap:!!x.transmissionMap,thicknessMap:!!x.thicknessMap,combine:x.combine,vertexTangents:!!x.normalMap&&!!D.attributes.tangent,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUvs:!!x.map||!!x.bumpMap||!!x.normalMap||!!x.specularMap||!!x.alphaMap||!!x.emissiveMap||!!x.roughnessMap||!!x.metalnessMap||!!x.clearcoatMap||!!x.clearcoatRoughnessMap||!!x.clearcoatNormalMap||!!x.iridescenceMap||!!x.iridescenceThicknessMap||!!x.displacementMap||!!x.transmissionMap||!!x.thicknessMap||!!x.specularIntensityMap||!!x.specularColorMap||!!x.sheenColorMap||!!x.sheenRoughnessMap,uvsVertexOnly:!(x.map||x.bumpMap||x.normalMap||x.specularMap||x.alphaMap||x.emissiveMap||x.roughnessMap||x.metalnessMap||x.clearcoatNormalMap||x.iridescenceMap||x.iridescenceThicknessMap||x.transmission>0||x.transmissionMap||x.thicknessMap||x.specularIntensityMap||x.specularColorMap||x.sheen>0||x.sheenColorMap||x.sheenRoughnessMap)&&!!x.displacementMap,fog:!!P,useFog:x.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:!!x.flatShading,sizeAttenuation:x.sizeAttenuation,logarithmicDepthBuffer:h,skinning:N.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:B,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:x.toneMapped?s.toneMapping:xn,physicallyCorrectLights:s.physicallyCorrectLights,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Mn,flipSided:x.side===mt,useDepthPacking:!!x.depthPacking,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:x.extensions&&x.extensions.derivatives,extensionFragDepth:x.extensions&&x.extensions.fragDepth,extensionDrawBuffers:x.extensions&&x.extensions.drawBuffers,extensionShaderTextureLOD:x.extensions&&x.extensions.shaderTextureLOD,rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),customProgramCacheKey:x.customProgramCacheKey()}}function p(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const A in x.defines)E.push(A),E.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(b(E,x),y(E,x),E.push(s.outputEncoding)),E.push(x.customProgramCacheKey),E.join()}function b(x,E){x.push(E.precision),x.push(E.outputEncoding),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.combine),x.push(E.vertexUvs),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function y(x,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.map&&a.enable(4),E.matcap&&a.enable(5),E.envMap&&a.enable(6),E.lightMap&&a.enable(7),E.aoMap&&a.enable(8),E.emissiveMap&&a.enable(9),E.bumpMap&&a.enable(10),E.normalMap&&a.enable(11),E.objectSpaceNormalMap&&a.enable(12),E.tangentSpaceNormalMap&&a.enable(13),E.clearcoat&&a.enable(14),E.clearcoatMap&&a.enable(15),E.clearcoatRoughnessMap&&a.enable(16),E.clearcoatNormalMap&&a.enable(17),E.iridescence&&a.enable(18),E.iridescenceMap&&a.enable(19),E.iridescenceThicknessMap&&a.enable(20),E.displacementMap&&a.enable(21),E.specularMap&&a.enable(22),E.roughnessMap&&a.enable(23),E.metalnessMap&&a.enable(24),E.gradientMap&&a.enable(25),E.alphaMap&&a.enable(26),E.alphaTest&&a.enable(27),E.vertexColors&&a.enable(28),E.vertexAlphas&&a.enable(29),E.vertexUvs&&a.enable(30),E.vertexTangents&&a.enable(31),E.uvsVertexOnly&&a.enable(32),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.physicallyCorrectLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.specularIntensityMap&&a.enable(15),E.specularColorMap&&a.enable(16),E.transmission&&a.enable(17),E.transmissionMap&&a.enable(18),E.thicknessMap&&a.enable(19),E.sheen&&a.enable(20),E.sheenColorMap&&a.enable(21),E.sheenRoughnessMap&&a.enable(22),E.decodeVideoTexture&&a.enable(23),E.opaque&&a.enable(24),x.push(a.mask)}function g(x){const E=_[x.type];let A;if(E){const F=kt[E];A=la.clone(F.uniforms)}else A=x.uniforms;return A}function v(x,E){let A;for(let F=0,N=l.length;F<N;F++){const P=l[F];if(P.cacheKey===E){A=P,++A.usedTimes;break}}return A===void 0&&(A=new Sp(s,E,x,r),l.push(A)),A}function M(x){if(--x.usedTimes===0){const E=l.indexOf(x);l[E]=l[l.length-1],l.pop(),x.destroy()}}function w(x){c.remove(x)}function L(){c.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:g,acquireProgram:v,releaseProgram:M,releaseShaderCache:w,programs:l,dispose:L}}function Cp(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function Lp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Lo(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Po(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,m,_,f,p){let b=s[e];return b===void 0?(b={id:h.id,object:h,geometry:d,material:m,groupOrder:_,renderOrder:h.renderOrder,z:f,group:p},s[e]=b):(b.id=h.id,b.object=h,b.geometry=d,b.material=m,b.groupOrder=_,b.renderOrder=h.renderOrder,b.z=f,b.group=p),e++,b}function a(h,d,m,_,f,p){const b=o(h,d,m,_,f,p);m.transmission>0?n.push(b):m.transparent===!0?i.push(b):t.push(b)}function c(h,d,m,_,f,p){const b=o(h,d,m,_,f,p);m.transmission>0?n.unshift(b):m.transparent===!0?i.unshift(b):t.unshift(b)}function l(h,d){t.length>1&&t.sort(h||Lp),n.length>1&&n.sort(d||Lo),i.length>1&&i.sort(d||Lo)}function u(){for(let h=e,d=s.length;h<d;h++){const m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function Pp(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Po,s.set(n,[o])):i>=r.length?(o=new Po,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Rp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new He};break;case"SpotLight":t={position:new I,direction:new I,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function Dp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Ip=0;function zp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Fp(s,e){const t=new Rp,n=Dp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let u=0;u<9;u++)i.probe.push(new I);const r=new I,o=new lt,a=new lt;function c(u,h){let d=0,m=0,_=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,p=0,b=0,y=0,g=0,v=0,M=0,w=0,L=0,x=0;u.sort(zp);const E=h!==!0?Math.PI:1;for(let F=0,N=u.length;F<N;F++){const P=u[F],D=P.color,R=P.intensity,k=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=D.r*R*E,m+=D.g*R*E,_+=D.b*R*E;else if(P.isLightProbe)for(let V=0;V<9;V++)i.probe[V].addScaledVector(P.sh.coefficients[V],R);else if(P.isDirectionalLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity*E),P.castShadow){const q=P.shadow,j=n.get(P);j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.directionalShadow[f]=j,i.directionalShadowMap[f]=$,i.directionalShadowMatrix[f]=P.shadow.matrix,v++}i.directional[f]=V,f++}else if(P.isSpotLight){const V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(D).multiplyScalar(R*E),V.distance=k,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[b]=V;const q=P.shadow;if(P.map&&(i.spotLightMap[L]=P.map,L++,q.updateMatrices(P),P.castShadow&&x++),i.spotLightMatrix[b]=q.matrix,P.castShadow){const j=n.get(P);j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.spotShadow[b]=j,i.spotShadowMap[b]=$,w++}b++}else if(P.isRectAreaLight){const V=t.get(P);V.color.copy(D).multiplyScalar(R),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=V,y++}else if(P.isPointLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity*E),V.distance=P.distance,V.decay=P.decay,P.castShadow){const q=P.shadow,j=n.get(P);j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,i.pointShadow[p]=j,i.pointShadowMap[p]=$,i.pointShadowMatrix[p]=P.shadow.matrix,M++}i.point[p]=V,p++}else if(P.isHemisphereLight){const V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(R*E),V.groundColor.copy(P.groundColor).multiplyScalar(R*E),i.hemi[g]=V,g++}}y>0&&(e.isWebGL2||s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=m,i.ambient[2]=_;const A=i.hash;(A.directionalLength!==f||A.pointLength!==p||A.spotLength!==b||A.rectAreaLength!==y||A.hemiLength!==g||A.numDirectionalShadows!==v||A.numPointShadows!==M||A.numSpotShadows!==w||A.numSpotMaps!==L)&&(i.directional.length=f,i.spot.length=b,i.rectArea.length=y,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=w+L-x,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=x,A.directionalLength=f,A.pointLength=p,A.spotLength=b,A.rectAreaLength=y,A.hemiLength=g,A.numDirectionalShadows=v,A.numPointShadows=M,A.numSpotShadows=w,A.numSpotMaps=L,i.version=Ip++)}function l(u,h){let d=0,m=0,_=0,f=0,p=0;const b=h.matrixWorldInverse;for(let y=0,g=u.length;y<g;y++){const v=u[y];if(v.isDirectionalLight){const M=i.directional[d];M.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(b),d++}else if(v.isSpotLight){const M=i.spot[_];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(b),M.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(b),_++}else if(v.isRectAreaLight){const M=i.rectArea[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(b),a.identity(),o.copy(v.matrixWorld),o.premultiply(b),a.extractRotation(o),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),f++}else if(v.isPointLight){const M=i.point[m];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(b),m++}else if(v.isHemisphereLight){const M=i.hemi[p];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(b),p++}}}return{setup:c,setupView:l,state:i}}function Ro(s,e){const t=new Fp(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(h){n.push(h)}function a(h){i.push(h)}function c(h){t.setup(n,h)}function l(h){t.setupView(n,h)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Op(s,e){let t=new WeakMap;function n(r,o=0){const a=t.get(r);let c;return a===void 0?(c=new Ro(s,e),t.set(r,[c])):o>=a.length?(c=new Ro(s,e),a.push(c)):c=a[o],c}function i(){t=new WeakMap}return{get:n,dispose:i}}class Np extends Tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Up extends Tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new I,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const kp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bp=`uniform sampler2D shadow_pass;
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
}`;function Gp(s,e,t){let n=new ca;const i=new pe,r=new pe,o=new Qe,a=new Np({depthPacking:Oc}),c=new Up,l={},u=t.maxTextureSize,h={0:mt,1:Gn,2:Mn},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:kp,fragmentShader:Bp}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const _=new dt;_.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const f=new Xe(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cl,this.render=function(v,M,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;const L=s.getRenderTarget(),x=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),A=s.state;A.setBlending(wn),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);for(let F=0,N=v.length;F<N;F++){const P=v[F],D=P.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);const R=D.getFrameExtents();if(i.multiply(R),r.copy(D.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/R.x),i.x=r.x*R.x,D.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/R.y),i.y=r.y*R.y,D.mapSize.y=r.y)),D.map===null){const $=this.type!==Ii?{minFilter:Ft,magFilter:Ft}:{};D.map=new Wn(i.x,i.y,$),D.map.texture.name=P.name+".shadowMap",D.camera.updateProjectionMatrix()}s.setRenderTarget(D.map),s.clear();const k=D.getViewportCount();for(let $=0;$<k;$++){const V=D.getViewport($);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),A.viewport(o),D.updateMatrices(P,$),n=D.getFrustum(),g(M,w,D.camera,P,this.type)}D.isPointLightShadow!==!0&&this.type===Ii&&b(D,w),D.needsUpdate=!1}p.needsUpdate=!1,s.setRenderTarget(L,x,E)};function b(v,M){const w=e.update(f);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,m.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Wn(i.x,i.y)),d.uniforms.shadow_pass.value=v.map.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,s.setRenderTarget(v.mapPass),s.clear(),s.renderBufferDirect(M,null,w,d,f,null),m.uniforms.shadow_pass.value=v.mapPass.texture,m.uniforms.resolution.value=v.mapSize,m.uniforms.radius.value=v.radius,s.setRenderTarget(v.map),s.clear(),s.renderBufferDirect(M,null,w,m,f,null)}function y(v,M,w,L,x,E){let A=null;const F=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(F!==void 0)A=F;else if(A=w.isPointLight===!0?c:a,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){const N=A.uuid,P=M.uuid;let D=l[N];D===void 0&&(D={},l[N]=D);let R=D[P];R===void 0&&(R=A.clone(),D[P]=R),A=R}return A.visible=M.visible,A.wireframe=M.wireframe,E===Ii?A.side=M.shadowSide!==null?M.shadowSide:M.side:A.side=M.shadowSide!==null?M.shadowSide:h[M.side],A.alphaMap=M.alphaMap,A.alphaTest=M.alphaTest,A.map=M.map,A.clipShadows=M.clipShadows,A.clippingPlanes=M.clippingPlanes,A.clipIntersection=M.clipIntersection,A.displacementMap=M.displacementMap,A.displacementScale=M.displacementScale,A.displacementBias=M.displacementBias,A.wireframeLinewidth=M.wireframeLinewidth,A.linewidth=M.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(A.referencePosition.setFromMatrixPosition(w.matrixWorld),A.nearDistance=L,A.farDistance=x),A}function g(v,M,w,L,x){if(v.visible===!1)return;if(v.layers.test(M.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&x===Ii)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);const F=e.update(v),N=v.material;if(Array.isArray(N)){const P=F.groups;for(let D=0,R=P.length;D<R;D++){const k=P[D],$=N[k.materialIndex];if($&&$.visible){const V=y(v,$,L,w.near,w.far,x);s.renderBufferDirect(w,null,F,V,v,k)}}}else if(N.visible){const P=y(v,N,L,w.near,w.far,x);s.renderBufferDirect(w,null,F,P,v,null)}}const A=v.children;for(let F=0,N=A.length;F<N;F++)g(A[F],M,w,L,x)}}function Vp(s,e,t){const n=t.isWebGL2;function i(){let U=!1;const O=new Qe;let H=null;const ne=new Qe(0,0,0,0);return{setMask:function(ue){H!==ue&&!U&&(s.colorMask(ue,ue,ue,ue),H=ue)},setLocked:function(ue){U=ue},setClear:function(ue,be,Be,Ke,ut){ut===!0&&(ue*=Ke,be*=Ke,Be*=Ke),O.set(ue,be,Be,Ke),ne.equals(O)===!1&&(s.clearColor(ue,be,Be,Ke),ne.copy(O))},reset:function(){U=!1,H=null,ne.set(-1,0,0,0)}}}function r(){let U=!1,O=null,H=null,ne=null;return{setTest:function(ue){ue?Ee(2929):ve(2929)},setMask:function(ue){O!==ue&&!U&&(s.depthMask(ue),O=ue)},setFunc:function(ue){if(H!==ue){switch(ue){case sc:s.depthFunc(512);break;case ac:s.depthFunc(519);break;case oc:s.depthFunc(513);break;case Vs:s.depthFunc(515);break;case lc:s.depthFunc(514);break;case cc:s.depthFunc(518);break;case uc:s.depthFunc(516);break;case hc:s.depthFunc(517);break;default:s.depthFunc(515)}H=ue}},setLocked:function(ue){U=ue},setClear:function(ue){ne!==ue&&(s.clearDepth(ue),ne=ue)},reset:function(){U=!1,O=null,H=null,ne=null}}}function o(){let U=!1,O=null,H=null,ne=null,ue=null,be=null,Be=null,Ke=null,ut=null;return{setTest:function(Ve){U||(Ve?Ee(2960):ve(2960))},setMask:function(Ve){O!==Ve&&!U&&(s.stencilMask(Ve),O=Ve)},setFunc:function(Ve,ft,nt){(H!==Ve||ne!==ft||ue!==nt)&&(s.stencilFunc(Ve,ft,nt),H=Ve,ne=ft,ue=nt)},setOp:function(Ve,ft,nt){(be!==Ve||Be!==ft||Ke!==nt)&&(s.stencilOp(Ve,ft,nt),be=Ve,Be=ft,Ke=nt)},setLocked:function(Ve){U=Ve},setClear:function(Ve){ut!==Ve&&(s.clearStencil(Ve),ut=Ve)},reset:function(){U=!1,O=null,H=null,ne=null,ue=null,be=null,Be=null,Ke=null,ut=null}}}const a=new i,c=new r,l=new o,u=new WeakMap,h=new WeakMap;let d={},m={},_=new WeakMap,f=[],p=null,b=!1,y=null,g=null,v=null,M=null,w=null,L=null,x=null,E=!1,A=null,F=null,N=null,P=null,D=null;const R=s.getParameter(35661);let k=!1,$=0;const V=s.getParameter(7938);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=$>=2);let q=null,j={};const B=s.getParameter(3088),X=s.getParameter(2978),ae=new Qe().fromArray(B),re=new Qe().fromArray(X);function oe(U,O,H){const ne=new Uint8Array(4),ue=s.createTexture();s.bindTexture(U,ue),s.texParameteri(U,10241,9728),s.texParameteri(U,10240,9728);for(let be=0;be<H;be++)s.texImage2D(O+be,0,6408,1,1,0,6408,5121,ne);return ue}const ee={};ee[3553]=oe(3553,3553,1),ee[34067]=oe(34067,34069,6),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Ee(2929),c.setFunc(Vs),de(!1),Re(wa),Ee(2884),me(wn);function Ee(U){d[U]!==!0&&(s.enable(U),d[U]=!0)}function ve(U){d[U]!==!1&&(s.disable(U),d[U]=!1)}function Me(U,O){return m[U]!==O?(s.bindFramebuffer(U,O),m[U]=O,n&&(U===36009&&(m[36160]=O),U===36160&&(m[36009]=O)),!0):!1}function he(U,O){let H=f,ne=!1;if(U)if(H=_.get(O),H===void 0&&(H=[],_.set(O,H)),U.isWebGLMultipleRenderTargets){const ue=U.texture;if(H.length!==ue.length||H[0]!==36064){for(let be=0,Be=ue.length;be<Be;be++)H[be]=36064+be;H.length=ue.length,ne=!0}}else H[0]!==36064&&(H[0]=36064,ne=!0);else H[0]!==1029&&(H[0]=1029,ne=!0);ne&&(t.isWebGL2?s.drawBuffers(H):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(H))}function Te(U){return p!==U?(s.useProgram(U),p=U,!0):!1}const se={[hi]:32774,[$l]:32778,[Yl]:32779};if(n)se[Aa]=32775,se[Ca]=32776;else{const U=e.get("EXT_blend_minmax");U!==null&&(se[Aa]=U.MIN_EXT,se[Ca]=U.MAX_EXT)}const J={[Zl]:0,[Jl]:1,[Kl]:768,[ul]:770,[rc]:776,[nc]:774,[ec]:772,[Ql]:769,[hl]:771,[ic]:775,[tc]:773};function me(U,O,H,ne,ue,be,Be,Ke){if(U===wn){b===!0&&(ve(3042),b=!1);return}if(b===!1&&(Ee(3042),b=!0),U!==jl){if(U!==y||Ke!==E){if((g!==hi||w!==hi)&&(s.blendEquation(32774),g=hi,w=hi),Ke)switch(U){case mi:s.blendFuncSeparate(1,771,1,771);break;case gn:s.blendFunc(1,1);break;case Ea:s.blendFuncSeparate(0,769,0,1);break;case Ta:s.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case mi:s.blendFuncSeparate(770,771,1,771);break;case gn:s.blendFunc(770,1);break;case Ea:s.blendFuncSeparate(0,769,0,1);break;case Ta:s.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,M=null,L=null,x=null,y=U,E=Ke}return}ue=ue||O,be=be||H,Be=Be||ne,(O!==g||ue!==w)&&(s.blendEquationSeparate(se[O],se[ue]),g=O,w=ue),(H!==v||ne!==M||be!==L||Be!==x)&&(s.blendFuncSeparate(J[H],J[ne],J[be],J[Be]),v=H,M=ne,L=be,x=Be),y=U,E=!1}function xe(U,O){U.side===Mn?ve(2884):Ee(2884);let H=U.side===mt;O&&(H=!H),de(H),U.blending===mi&&U.transparent===!1?me(wn):me(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.premultipliedAlpha),c.setFunc(U.depthFunc),c.setTest(U.depthTest),c.setMask(U.depthWrite),a.setMask(U.colorWrite);const ne=U.stencilWrite;l.setTest(ne),ne&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),we(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Ee(32926):ve(32926)}function de(U){A!==U&&(U?s.frontFace(2304):s.frontFace(2305),A=U)}function Re(U){U!==Wl?(Ee(2884),U!==F&&(U===wa?s.cullFace(1029):U===ql?s.cullFace(1028):s.cullFace(1032))):ve(2884),F=U}function Le(U){U!==N&&(k&&s.lineWidth(U),N=U)}function we(U,O,H){U?(Ee(32823),(P!==O||D!==H)&&(s.polygonOffset(O,H),P=O,D=H)):ve(32823)}function je(U){U?Ee(3089):ve(3089)}function Ge(U){U===void 0&&(U=33984+R-1),q!==U&&(s.activeTexture(U),q=U)}function C(U,O,H){H===void 0&&(q===null?H=33984+R-1:H=q);let ne=j[H];ne===void 0&&(ne={type:void 0,texture:void 0},j[H]=ne),(ne.type!==U||ne.texture!==O)&&(q!==H&&(s.activeTexture(H),q=H),s.bindTexture(U,O||ee[U]),ne.type=U,ne.texture=O)}function S(){const U=j[q];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Y(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(U){ae.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),ae.copy(U))}function Ce(U){re.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),re.copy(U))}function De(U,O){let H=h.get(O);H===void 0&&(H=new WeakMap,h.set(O,H));let ne=H.get(U);ne===void 0&&(ne=s.getUniformBlockIndex(O,U.name),H.set(U,ne))}function ke(U,O){const ne=h.get(O).get(U);u.get(O)!==ne&&(s.uniformBlockBinding(O,ne,U.__bindingPointIndex),u.set(O,ne))}function Je(){s.disable(3042),s.disable(2884),s.disable(2929),s.disable(32823),s.disable(3089),s.disable(2960),s.disable(32926),s.blendEquation(32774),s.blendFunc(1,0),s.blendFuncSeparate(1,0,1,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(513),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(519,0,4294967295),s.stencilOp(7680,7680,7680),s.clearStencil(0),s.cullFace(1029),s.frontFace(2305),s.polygonOffset(0,0),s.activeTexture(33984),s.bindFramebuffer(36160,null),n===!0&&(s.bindFramebuffer(36009,null),s.bindFramebuffer(36008,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},q=null,j={},m={},_=new WeakMap,f=[],p=null,b=!1,y=null,g=null,v=null,M=null,w=null,L=null,x=null,E=!1,A=null,F=null,N=null,P=null,D=null,ae.set(0,0,s.canvas.width,s.canvas.height),re.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Ee,disable:ve,bindFramebuffer:Me,drawBuffers:he,useProgram:Te,setBlending:me,setMaterial:xe,setFlipSided:de,setCullFace:Re,setLineWidth:Le,setPolygonOffset:we,setScissorTest:je,activeTexture:Ge,bindTexture:C,unbindTexture:S,compressedTexImage2D:Y,compressedTexImage3D:ce,texImage2D:ge,texImage3D:ye,updateUBOMapping:De,uniformBlockBinding:ke,texStorage2D:Z,texStorage3D:fe,texSubImage2D:te,texSubImage3D:le,compressedTexSubImage2D:z,compressedTexSubImage3D:Q,scissor:Ae,viewport:Ce,reset:Je}}function Hp(s,e,t,n,i,r,o){const a=i.isWebGL2,c=i.maxTextures,l=i.maxCubemapSize,u=i.maxTextureSize,h=i.maxSamples,d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new WeakMap;let f;const p=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(C,S){return b?new OffscreenCanvas(C,S):Wi("canvas")}function g(C,S,Y,ce){let te=1;if((C.width>ce||C.height>ce)&&(te=ce/Math.max(C.width,C.height)),te<1||S===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){const le=S?Nr:Math.floor,z=le(te*C.width),Q=le(te*C.height);f===void 0&&(f=y(z,Q));const Z=Y?y(z,Q):f;return Z.width=z,Z.height=Q,Z.getContext("2d").drawImage(C,0,0,z,Q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+z+"x"+Q+")."),Z}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function v(C){return $s(C.width)&&$s(C.height)}function M(C){return a?!1:C.wrapS!==Kt||C.wrapT!==Kt||C.minFilter!==Ft&&C.minFilter!==Xt}function w(C,S){return C.generateMipmaps&&S&&C.minFilter!==Ft&&C.minFilter!==Xt}function L(C){s.generateMipmap(C)}function x(C,S,Y,ce,te=!1){if(a===!1)return S;if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let le=S;return S===6403&&(Y===5126&&(le=33326),Y===5131&&(le=33325),Y===5121&&(le=33321)),S===33319&&(Y===5126&&(le=33328),Y===5131&&(le=33327),Y===5121&&(le=33323)),S===6408&&(Y===5126&&(le=34836),Y===5131&&(le=34842),Y===5121&&(le=ce===st&&te===!1?35907:32856),Y===32819&&(le=32854),Y===32820&&(le=32855)),(le===33325||le===33326||le===33327||le===33328||le===34842||le===34836)&&e.get("EXT_color_buffer_float"),le}function E(C,S,Y){return w(C,Y)===!0||C.isFramebufferTexture&&C.minFilter!==Ft&&C.minFilter!==Xt?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function A(C){return C===Ft||C===La||C===ns?9728:9729}function F(C){const S=C.target;S.removeEventListener("dispose",F),P(S),S.isVideoTexture&&_.delete(S)}function N(C){const S=C.target;S.removeEventListener("dispose",N),R(S)}function P(C){const S=n.get(C);if(S.__webglInit===void 0)return;const Y=C.source,ce=p.get(Y);if(ce){const te=ce[S.__cacheKey];te.usedTimes--,te.usedTimes===0&&D(C),Object.keys(ce).length===0&&p.delete(Y)}n.remove(C)}function D(C){const S=n.get(C);s.deleteTexture(S.__webglTexture);const Y=C.source,ce=p.get(Y);delete ce[S.__cacheKey],o.memory.textures--}function R(C){const S=C.texture,Y=n.get(C),ce=n.get(S);if(ce.__webglTexture!==void 0&&(s.deleteTexture(ce.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++)s.deleteFramebuffer(Y.__webglFramebuffer[te]),Y.__webglDepthbuffer&&s.deleteRenderbuffer(Y.__webglDepthbuffer[te]);else{if(s.deleteFramebuffer(Y.__webglFramebuffer),Y.__webglDepthbuffer&&s.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let te=0;te<Y.__webglColorRenderbuffer.length;te++)Y.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(Y.__webglColorRenderbuffer[te]);Y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let te=0,le=S.length;te<le;te++){const z=n.get(S[te]);z.__webglTexture&&(s.deleteTexture(z.__webglTexture),o.memory.textures--),n.remove(S[te])}n.remove(S),n.remove(C)}let k=0;function $(){k=0}function V(){const C=k;return C>=c&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+c),k+=1,C}function q(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.encoding),S.join()}function j(C,S){const Y=n.get(C);if(C.isVideoTexture&&je(C),C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){const ce=C.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ve(Y,C,S);return}}t.bindTexture(3553,Y.__webglTexture,33984+S)}function B(C,S){const Y=n.get(C);if(C.version>0&&Y.__version!==C.version){ve(Y,C,S);return}t.bindTexture(35866,Y.__webglTexture,33984+S)}function X(C,S){const Y=n.get(C);if(C.version>0&&Y.__version!==C.version){ve(Y,C,S);return}t.bindTexture(32879,Y.__webglTexture,33984+S)}function ae(C,S){const Y=n.get(C);if(C.version>0&&Y.__version!==C.version){Me(Y,C,S);return}t.bindTexture(34067,Y.__webglTexture,33984+S)}const re={[Ws]:10497,[Kt]:33071,[qs]:33648},oe={[Ft]:9728,[La]:9984,[ns]:9986,[Xt]:9729,[_c]:9985,[Gi]:9987};function ee(C,S,Y){if(Y?(s.texParameteri(C,10242,re[S.wrapS]),s.texParameteri(C,10243,re[S.wrapT]),(C===32879||C===35866)&&s.texParameteri(C,32882,re[S.wrapR]),s.texParameteri(C,10240,oe[S.magFilter]),s.texParameteri(C,10241,oe[S.minFilter])):(s.texParameteri(C,10242,33071),s.texParameteri(C,10243,33071),(C===32879||C===35866)&&s.texParameteri(C,32882,33071),(S.wrapS!==Kt||S.wrapT!==Kt)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(C,10240,A(S.magFilter)),s.texParameteri(C,10241,A(S.minFilter)),S.minFilter!==Ft&&S.minFilter!==Xt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const ce=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===Ft||S.minFilter!==ns&&S.minFilter!==Gi||S.type===Nn&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===Vi&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(s.texParameterf(C,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function Ee(C,S){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",F));const ce=S.source;let te=p.get(ce);te===void 0&&(te={},p.set(ce,te));const le=q(S);if(le!==C.__cacheKey){te[le]===void 0&&(te[le]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),te[le].usedTimes++;const z=te[C.__cacheKey];z!==void 0&&(te[C.__cacheKey].usedTimes--,z.usedTimes===0&&D(S)),C.__cacheKey=le,C.__webglTexture=te[le].texture}return Y}function ve(C,S,Y){let ce=3553;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ce=35866),S.isData3DTexture&&(ce=32879);const te=Ee(C,S),le=S.source;t.bindTexture(ce,C.__webglTexture,33984+Y);const z=n.get(le);if(le.version!==z.__version||te===!0){t.activeTexture(33984+Y),s.pixelStorei(37440,S.flipY),s.pixelStorei(37441,S.premultiplyAlpha),s.pixelStorei(3317,S.unpackAlignment),s.pixelStorei(37443,0);const Q=M(S)&&v(S.image)===!1;let Z=g(S.image,Q,!1,u);Z=Ge(S,Z);const fe=v(Z)||a,ge=r.convert(S.format,S.encoding);let ye=r.convert(S.type),Ae=x(S.internalFormat,ge,ye,S.encoding,S.isVideoTexture);ee(ce,S,fe);let Ce;const De=S.mipmaps,ke=a&&S.isVideoTexture!==!0,Je=z.__version===void 0||te===!0,U=E(S,Z,fe);if(S.isDepthTexture)Ae=6402,a?S.type===Nn?Ae=36012:S.type===On?Ae=33190:S.type===gi?Ae=35056:Ae=33189:S.type===Nn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Un&&Ae===6402&&S.type!==fl&&S.type!==On&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=On,ye=r.convert(S.type)),S.format===yi&&Ae===6402&&(Ae=34041,S.type!==gi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=gi,ye=r.convert(S.type))),Je&&(ke?t.texStorage2D(3553,1,Ae,Z.width,Z.height):t.texImage2D(3553,0,Ae,Z.width,Z.height,0,ge,ye,null));else if(S.isDataTexture)if(De.length>0&&fe){ke&&Je&&t.texStorage2D(3553,U,Ae,De[0].width,De[0].height);for(let O=0,H=De.length;O<H;O++)Ce=De[O],ke?t.texSubImage2D(3553,O,0,0,Ce.width,Ce.height,ge,ye,Ce.data):t.texImage2D(3553,O,Ae,Ce.width,Ce.height,0,ge,ye,Ce.data);S.generateMipmaps=!1}else ke?(Je&&t.texStorage2D(3553,U,Ae,Z.width,Z.height),t.texSubImage2D(3553,0,0,0,Z.width,Z.height,ge,ye,Z.data)):t.texImage2D(3553,0,Ae,Z.width,Z.height,0,ge,ye,Z.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ke&&Je&&t.texStorage3D(35866,U,Ae,De[0].width,De[0].height,Z.depth);for(let O=0,H=De.length;O<H;O++)Ce=De[O],S.format!==Qt?ge!==null?ke?t.compressedTexSubImage3D(35866,O,0,0,0,Ce.width,Ce.height,Z.depth,ge,Ce.data,0,0):t.compressedTexImage3D(35866,O,Ae,Ce.width,Ce.height,Z.depth,0,Ce.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?t.texSubImage3D(35866,O,0,0,0,Ce.width,Ce.height,Z.depth,ge,ye,Ce.data):t.texImage3D(35866,O,Ae,Ce.width,Ce.height,Z.depth,0,ge,ye,Ce.data)}else{ke&&Je&&t.texStorage2D(3553,U,Ae,De[0].width,De[0].height);for(let O=0,H=De.length;O<H;O++)Ce=De[O],S.format!==Qt?ge!==null?ke?t.compressedTexSubImage2D(3553,O,0,0,Ce.width,Ce.height,ge,Ce.data):t.compressedTexImage2D(3553,O,Ae,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?t.texSubImage2D(3553,O,0,0,Ce.width,Ce.height,ge,ye,Ce.data):t.texImage2D(3553,O,Ae,Ce.width,Ce.height,0,ge,ye,Ce.data)}else if(S.isDataArrayTexture)ke?(Je&&t.texStorage3D(35866,U,Ae,Z.width,Z.height,Z.depth),t.texSubImage3D(35866,0,0,0,0,Z.width,Z.height,Z.depth,ge,ye,Z.data)):t.texImage3D(35866,0,Ae,Z.width,Z.height,Z.depth,0,ge,ye,Z.data);else if(S.isData3DTexture)ke?(Je&&t.texStorage3D(32879,U,Ae,Z.width,Z.height,Z.depth),t.texSubImage3D(32879,0,0,0,0,Z.width,Z.height,Z.depth,ge,ye,Z.data)):t.texImage3D(32879,0,Ae,Z.width,Z.height,Z.depth,0,ge,ye,Z.data);else if(S.isFramebufferTexture){if(Je)if(ke)t.texStorage2D(3553,U,Ae,Z.width,Z.height);else{let O=Z.width,H=Z.height;for(let ne=0;ne<U;ne++)t.texImage2D(3553,ne,Ae,O,H,0,ge,ye,null),O>>=1,H>>=1}}else if(De.length>0&&fe){ke&&Je&&t.texStorage2D(3553,U,Ae,De[0].width,De[0].height);for(let O=0,H=De.length;O<H;O++)Ce=De[O],ke?t.texSubImage2D(3553,O,0,0,ge,ye,Ce):t.texImage2D(3553,O,Ae,ge,ye,Ce);S.generateMipmaps=!1}else ke?(Je&&t.texStorage2D(3553,U,Ae,Z.width,Z.height),t.texSubImage2D(3553,0,0,0,ge,ye,Z)):t.texImage2D(3553,0,Ae,ge,ye,Z);w(S,fe)&&L(ce),z.__version=le.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Me(C,S,Y){if(S.image.length!==6)return;const ce=Ee(C,S),te=S.source;t.bindTexture(34067,C.__webglTexture,33984+Y);const le=n.get(te);if(te.version!==le.__version||ce===!0){t.activeTexture(33984+Y),s.pixelStorei(37440,S.flipY),s.pixelStorei(37441,S.premultiplyAlpha),s.pixelStorei(3317,S.unpackAlignment),s.pixelStorei(37443,0);const z=S.isCompressedTexture||S.image[0].isCompressedTexture,Q=S.image[0]&&S.image[0].isDataTexture,Z=[];for(let O=0;O<6;O++)!z&&!Q?Z[O]=g(S.image[O],!1,!0,l):Z[O]=Q?S.image[O].image:S.image[O],Z[O]=Ge(S,Z[O]);const fe=Z[0],ge=v(fe)||a,ye=r.convert(S.format,S.encoding),Ae=r.convert(S.type),Ce=x(S.internalFormat,ye,Ae,S.encoding),De=a&&S.isVideoTexture!==!0,ke=le.__version===void 0||ce===!0;let Je=E(S,fe,ge);ee(34067,S,ge);let U;if(z){De&&ke&&t.texStorage2D(34067,Je,Ce,fe.width,fe.height);for(let O=0;O<6;O++){U=Z[O].mipmaps;for(let H=0;H<U.length;H++){const ne=U[H];S.format!==Qt?ye!==null?De?t.compressedTexSubImage2D(34069+O,H,0,0,ne.width,ne.height,ye,ne.data):t.compressedTexImage2D(34069+O,H,Ce,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?t.texSubImage2D(34069+O,H,0,0,ne.width,ne.height,ye,Ae,ne.data):t.texImage2D(34069+O,H,Ce,ne.width,ne.height,0,ye,Ae,ne.data)}}}else{U=S.mipmaps,De&&ke&&(U.length>0&&Je++,t.texStorage2D(34067,Je,Ce,Z[0].width,Z[0].height));for(let O=0;O<6;O++)if(Q){De?t.texSubImage2D(34069+O,0,0,0,Z[O].width,Z[O].height,ye,Ae,Z[O].data):t.texImage2D(34069+O,0,Ce,Z[O].width,Z[O].height,0,ye,Ae,Z[O].data);for(let H=0;H<U.length;H++){const ue=U[H].image[O].image;De?t.texSubImage2D(34069+O,H+1,0,0,ue.width,ue.height,ye,Ae,ue.data):t.texImage2D(34069+O,H+1,Ce,ue.width,ue.height,0,ye,Ae,ue.data)}}else{De?t.texSubImage2D(34069+O,0,0,0,ye,Ae,Z[O]):t.texImage2D(34069+O,0,Ce,ye,Ae,Z[O]);for(let H=0;H<U.length;H++){const ne=U[H];De?t.texSubImage2D(34069+O,H+1,0,0,ye,Ae,ne.image[O]):t.texImage2D(34069+O,H+1,Ce,ye,Ae,ne.image[O])}}}w(S,ge)&&L(34067),le.__version=te.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function he(C,S,Y,ce,te){const le=r.convert(Y.format,Y.encoding),z=r.convert(Y.type),Q=x(Y.internalFormat,le,z,Y.encoding);n.get(S).__hasExternalTextures||(te===32879||te===35866?t.texImage3D(te,0,Q,S.width,S.height,S.depth,0,le,z,null):t.texImage2D(te,0,Q,S.width,S.height,0,le,z,null)),t.bindFramebuffer(36160,C),we(S)?d.framebufferTexture2DMultisampleEXT(36160,ce,te,n.get(Y).__webglTexture,0,Le(S)):(te===3553||te>=34069&&te<=34074)&&s.framebufferTexture2D(36160,ce,te,n.get(Y).__webglTexture,0),t.bindFramebuffer(36160,null)}function Te(C,S,Y){if(s.bindRenderbuffer(36161,C),S.depthBuffer&&!S.stencilBuffer){let ce=33189;if(Y||we(S)){const te=S.depthTexture;te&&te.isDepthTexture&&(te.type===Nn?ce=36012:te.type===On&&(ce=33190));const le=Le(S);we(S)?d.renderbufferStorageMultisampleEXT(36161,le,ce,S.width,S.height):s.renderbufferStorageMultisample(36161,le,ce,S.width,S.height)}else s.renderbufferStorage(36161,ce,S.width,S.height);s.framebufferRenderbuffer(36160,36096,36161,C)}else if(S.depthBuffer&&S.stencilBuffer){const ce=Le(S);Y&&we(S)===!1?s.renderbufferStorageMultisample(36161,ce,35056,S.width,S.height):we(S)?d.renderbufferStorageMultisampleEXT(36161,ce,35056,S.width,S.height):s.renderbufferStorage(36161,34041,S.width,S.height),s.framebufferRenderbuffer(36160,33306,36161,C)}else{const ce=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let te=0;te<ce.length;te++){const le=ce[te],z=r.convert(le.format,le.encoding),Q=r.convert(le.type),Z=x(le.internalFormat,z,Q,le.encoding),fe=Le(S);Y&&we(S)===!1?s.renderbufferStorageMultisample(36161,fe,Z,S.width,S.height):we(S)?d.renderbufferStorageMultisampleEXT(36161,fe,Z,S.width,S.height):s.renderbufferStorage(36161,Z,S.width,S.height)}}s.bindRenderbuffer(36161,null)}function se(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),j(S.depthTexture,0);const ce=n.get(S.depthTexture).__webglTexture,te=Le(S);if(S.depthTexture.format===Un)we(S)?d.framebufferTexture2DMultisampleEXT(36160,36096,3553,ce,0,te):s.framebufferTexture2D(36160,36096,3553,ce,0);else if(S.depthTexture.format===yi)we(S)?d.framebufferTexture2DMultisampleEXT(36160,33306,3553,ce,0,te):s.framebufferTexture2D(36160,33306,3553,ce,0);else throw new Error("Unknown depthTexture format")}function J(C){const S=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");se(S.__webglFramebuffer,C)}else if(Y){S.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)t.bindFramebuffer(36160,S.__webglFramebuffer[ce]),S.__webglDepthbuffer[ce]=s.createRenderbuffer(),Te(S.__webglDepthbuffer[ce],C,!1)}else t.bindFramebuffer(36160,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),Te(S.__webglDepthbuffer,C,!1);t.bindFramebuffer(36160,null)}function me(C,S,Y){const ce=n.get(C);S!==void 0&&he(ce.__webglFramebuffer,C,C.texture,36064,3553),Y!==void 0&&J(C)}function xe(C){const S=C.texture,Y=n.get(C),ce=n.get(S);C.addEventListener("dispose",N),C.isWebGLMultipleRenderTargets!==!0&&(ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture()),ce.__version=S.version,o.memory.textures++);const te=C.isWebGLCubeRenderTarget===!0,le=C.isWebGLMultipleRenderTargets===!0,z=v(C)||a;if(te){Y.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)Y.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(Y.__webglFramebuffer=s.createFramebuffer(),le)if(i.drawBuffers){const Q=C.texture;for(let Z=0,fe=Q.length;Z<fe;Z++){const ge=n.get(Q[Z]);ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&we(C)===!1){const Q=le?S:[S];Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(36160,Y.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){const fe=Q[Z];Y.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(36161,Y.__webglColorRenderbuffer[Z]);const ge=r.convert(fe.format,fe.encoding),ye=r.convert(fe.type),Ae=x(fe.internalFormat,ge,ye,fe.encoding,C.isXRRenderTarget===!0),Ce=Le(C);s.renderbufferStorageMultisample(36161,Ce,Ae,C.width,C.height),s.framebufferRenderbuffer(36160,36064+Z,36161,Y.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(36161,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Te(Y.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(36160,null)}}if(te){t.bindTexture(34067,ce.__webglTexture),ee(34067,S,z);for(let Q=0;Q<6;Q++)he(Y.__webglFramebuffer[Q],C,S,36064,34069+Q);w(S,z)&&L(34067),t.unbindTexture()}else if(le){const Q=C.texture;for(let Z=0,fe=Q.length;Z<fe;Z++){const ge=Q[Z],ye=n.get(ge);t.bindTexture(3553,ye.__webglTexture),ee(3553,ge,z),he(Y.__webglFramebuffer,C,ge,36064+Z,3553),w(ge,z)&&L(3553)}t.unbindTexture()}else{let Q=3553;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?Q=C.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Q,ce.__webglTexture),ee(Q,S,z),he(Y.__webglFramebuffer,C,S,36064,Q),w(S,z)&&L(Q),t.unbindTexture()}C.depthBuffer&&J(C)}function de(C){const S=v(C)||a,Y=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let ce=0,te=Y.length;ce<te;ce++){const le=Y[ce];if(w(le,S)){const z=C.isWebGLCubeRenderTarget?34067:3553,Q=n.get(le).__webglTexture;t.bindTexture(z,Q),L(z),t.unbindTexture()}}}function Re(C){if(a&&C.samples>0&&we(C)===!1){const S=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],Y=C.width,ce=C.height;let te=16384;const le=[],z=C.stencilBuffer?33306:36096,Q=n.get(C),Z=C.isWebGLMultipleRenderTargets===!0;if(Z)for(let fe=0;fe<S.length;fe++)t.bindFramebuffer(36160,Q.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+fe,36161,null),t.bindFramebuffer(36160,Q.__webglFramebuffer),s.framebufferTexture2D(36009,36064+fe,3553,null,0);t.bindFramebuffer(36008,Q.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,Q.__webglFramebuffer);for(let fe=0;fe<S.length;fe++){le.push(36064+fe),C.depthBuffer&&le.push(z);const ge=Q.__ignoreDepthValues!==void 0?Q.__ignoreDepthValues:!1;if(ge===!1&&(C.depthBuffer&&(te|=256),C.stencilBuffer&&(te|=1024)),Z&&s.framebufferRenderbuffer(36008,36064,36161,Q.__webglColorRenderbuffer[fe]),ge===!0&&(s.invalidateFramebuffer(36008,[z]),s.invalidateFramebuffer(36009,[z])),Z){const ye=n.get(S[fe]).__webglTexture;s.framebufferTexture2D(36009,36064,3553,ye,0)}s.blitFramebuffer(0,0,Y,ce,0,0,Y,ce,te,9728),m&&s.invalidateFramebuffer(36008,le)}if(t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,null),Z)for(let fe=0;fe<S.length;fe++){t.bindFramebuffer(36160,Q.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+fe,36161,Q.__webglColorRenderbuffer[fe]);const ge=n.get(S[fe]).__webglTexture;t.bindFramebuffer(36160,Q.__webglFramebuffer),s.framebufferTexture2D(36009,36064+fe,3553,ge,0)}t.bindFramebuffer(36009,Q.__webglMultisampledFramebuffer)}}function Le(C){return Math.min(h,C.samples)}function we(C){const S=n.get(C);return a&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function je(C){const S=o.render.frame;_.get(C)!==S&&(_.set(C,S),C.update())}function Ge(C,S){const Y=C.encoding,ce=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===js||Y!==Hn&&(Y===st?a===!1?e.has("EXT_sRGB")===!0&&ce===Qt?(C.format=js,C.minFilter=Xt,C.generateMipmaps=!1):S=gl.sRGBToLinear(S):(ce!==Qt||te!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",Y)),S}this.allocateTextureUnit=V,this.resetTextureUnits=$,this.setTexture2D=j,this.setTexture2DArray=B,this.setTexture3D=X,this.setTextureCube=ae,this.rebindTextures=me,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=he,this.useMultisampledRTT=we}function Wp(s,e,t){const n=t.isWebGL2;function i(r,o=null){let a;if(r===Vn)return 5121;if(r===Sc)return 32819;if(r===wc)return 32820;if(r===yc)return 5120;if(r===bc)return 5122;if(r===fl)return 5123;if(r===Mc)return 5124;if(r===On)return 5125;if(r===Nn)return 5126;if(r===Vi)return n?5131:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Ec)return 6406;if(r===Qt)return 6408;if(r===Ac)return 6409;if(r===Cc)return 6410;if(r===Un)return 6402;if(r===yi)return 34041;if(r===Tc)return console.warn("THREE.WebGLRenderer: THREE.RGBFormat has been removed. Use THREE.RGBAFormat instead. https://github.com/mrdoob/three.js/pull/23228"),6408;if(r===js)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Lc)return 6403;if(r===Pc)return 36244;if(r===Rc)return 33319;if(r===Dc)return 33320;if(r===Ic)return 36249;if(r===is||r===rs||r===ss||r===as)if(o===st)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===is)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===rs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ss)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===as)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===is)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===rs)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ss)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===as)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Pa||r===Ra||r===Da||r===Ia)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Pa)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ra)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Da)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ia)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===zc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===za||r===Fa)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===za)return o===st?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Fa)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Oa||r===Na||r===Ua||r===ka||r===Ba||r===Ga||r===Va||r===Ha||r===Wa||r===qa||r===Xa||r===ja||r===$a||r===Ya)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Oa)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Na)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ua)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ka)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ba)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ga)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Va)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ha)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Wa)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===qa)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Xa)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ja)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===$a)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ya)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Za)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Za)return o===st?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;return r===gi?n?34042:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class qp extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class jt extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xp={type:"move"};class Rs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const f of e.hand.values()){const p=t.getJointPose(f,n),b=this._getHandJoint(l,f);p!==null&&(b.matrix.fromArray(p.transform.matrix),b.matrix.decompose(b.position,b.rotation,b.scale),b.jointRadius=p.radius),b.visible=p!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,_=.005;l.inputState.pinching&&d>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class jp extends Ut{constructor(e,t,n,i,r,o,a,c,l,u){if(u=u!==void 0?u:Un,u!==Un&&u!==yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Un&&(n=On),n===void 0&&u===yi&&(n=gi),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ft,this.minFilter=c!==void 0?c:Ft,this.flipY=!1,this.generateMipmaps=!1}}class $p extends jn{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=null,l=null,u=null,h=null,d=null,m=null;const _=t.getContextAttributes();let f=null,p=null;const b=[],y=[],g=new Set,v=new Map,M=new Lt;M.layers.enable(1),M.viewport=new Qe;const w=new Lt;w.layers.enable(2),w.viewport=new Qe;const L=[M,w],x=new qp;x.layers.enable(1),x.layers.enable(2);let E=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let X=b[B];return X===void 0&&(X=new Rs,b[B]=X),X.getTargetRaySpace()},this.getControllerGrip=function(B){let X=b[B];return X===void 0&&(X=new Rs,b[B]=X),X.getGripSpace()},this.getHand=function(B){let X=b[B];return X===void 0&&(X=new Rs,b[B]=X),X.getHandSpace()};function F(B){const X=y.indexOf(B.inputSource);if(X===-1)return;const ae=b[X];ae!==void 0&&ae.dispatchEvent({type:B.type,data:B.inputSource})}function N(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",P);for(let B=0;B<b.length;B++){const X=y[B];X!==null&&(y[B]=null,b[B].disconnect(X))}E=null,A=null,e.setRenderTarget(f),d=null,h=null,u=null,i=null,p=null,j.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",N),i.addEventListener("inputsourceschange",P),_.xrCompatible!==!0&&await t.makeXRCompatible(),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const X={antialias:i.renderState.layers===void 0?_.antialias:!0,alpha:_.alpha,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,X),i.updateRenderState({baseLayer:d}),p=new Wn(d.framebufferWidth,d.framebufferHeight,{format:Qt,type:Vn,encoding:e.outputEncoding,stencilBuffer:_.stencil})}else{let X=null,ae=null,re=null;_.depth&&(re=_.stencil?35056:33190,X=_.stencil?yi:Un,ae=_.stencil?gi:On);const oe={colorFormat:32856,depthFormat:re,scaleFactor:r};u=new XRWebGLBinding(i,t),h=u.createProjectionLayer(oe),i.updateRenderState({layers:[h]}),p=new Wn(h.textureWidth,h.textureHeight,{format:Qt,type:Vn,depthTexture:new jp(h.textureWidth,h.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:_.stencil,encoding:e.outputEncoding,samples:_.antialias?4:0});const ee=e.properties.get(p);ee.__ignoreDepthValues=h.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(1),c=null,o=await i.requestReferenceSpace(a),j.setContext(i),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function P(B){for(let X=0;X<B.removed.length;X++){const ae=B.removed[X],re=y.indexOf(ae);re>=0&&(y[re]=null,b[re].disconnect(ae))}for(let X=0;X<B.added.length;X++){const ae=B.added[X];let re=y.indexOf(ae);if(re===-1){for(let ee=0;ee<b.length;ee++)if(ee>=y.length){y.push(ae),re=ee;break}else if(y[ee]===null){y[ee]=ae,re=ee;break}if(re===-1)break}const oe=b[re];oe&&oe.connect(ae)}}const D=new I,R=new I;function k(B,X,ae){D.setFromMatrixPosition(X.matrixWorld),R.setFromMatrixPosition(ae.matrixWorld);const re=D.distanceTo(R),oe=X.projectionMatrix.elements,ee=ae.projectionMatrix.elements,Ee=oe[14]/(oe[10]-1),ve=oe[14]/(oe[10]+1),Me=(oe[9]+1)/oe[5],he=(oe[9]-1)/oe[5],Te=(oe[8]-1)/oe[0],se=(ee[8]+1)/ee[0],J=Ee*Te,me=Ee*se,xe=re/(-Te+se),de=xe*-Te;X.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(de),B.translateZ(xe),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert();const Re=Ee+xe,Le=ve+xe,we=J-de,je=me+(re-de),Ge=Me*ve/Le*Re,C=he*ve/Le*Re;B.projectionMatrix.makePerspective(we,je,Ge,C,Re,Le)}function $(B,X){X===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(X.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;x.near=w.near=M.near=B.near,x.far=w.far=M.far=B.far,(E!==x.near||A!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),E=x.near,A=x.far);const X=B.parent,ae=x.cameras;$(x,X);for(let oe=0;oe<ae.length;oe++)$(ae[oe],X);x.matrixWorld.decompose(x.position,x.quaternion,x.scale),B.matrix.copy(x.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale);const re=B.children;for(let oe=0,ee=re.length;oe<ee;oe++)re[oe].updateMatrixWorld(!0);ae.length===2?k(x,M,w):x.projectionMatrix.copy(M.projectionMatrix)},this.getCamera=function(){return x},this.getFoveation=function(){if(h!==null)return h.fixedFoveation;if(d!==null)return d.fixedFoveation},this.setFoveation=function(B){h!==null&&(h.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.getPlanes=function(){return g};let V=null;function q(B,X){if(l=X.getViewerPose(c||o),m=X,l!==null){const ae=l.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let re=!1;ae.length!==x.cameras.length&&(x.cameras.length=0,re=!0);for(let oe=0;oe<ae.length;oe++){const ee=ae[oe];let Ee=null;if(d!==null)Ee=d.getViewport(ee);else{const Me=u.getViewSubImage(h,ee);Ee=Me.viewport,oe===0&&(e.setRenderTargetTextures(p,Me.colorTexture,h.ignoreDepthValues?void 0:Me.depthStencilTexture),e.setRenderTarget(p))}let ve=L[oe];ve===void 0&&(ve=new Lt,ve.layers.enable(oe),ve.viewport=new Qe,L[oe]=ve),ve.matrix.fromArray(ee.transform.matrix),ve.projectionMatrix.fromArray(ee.projectionMatrix),ve.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),oe===0&&x.matrix.copy(ve.matrix),re===!0&&x.cameras.push(ve)}}for(let ae=0;ae<b.length;ae++){const re=y[ae],oe=b[ae];re!==null&&oe!==void 0&&oe.update(re,X,c||o)}if(V&&V(B,X),X.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:X.detectedPlanes});let ae=null;for(const re of g)X.detectedPlanes.has(re)||(ae===null&&(ae=[]),ae.push(re));if(ae!==null)for(const re of ae)g.delete(re),v.delete(re),n.dispatchEvent({type:"planeremoved",data:re});for(const re of X.detectedPlanes)if(!g.has(re))g.add(re),v.set(re,X.lastChangedTime),n.dispatchEvent({type:"planeadded",data:re});else{const oe=v.get(re);re.lastChangedTime>oe&&(v.set(re,re.lastChangedTime),n.dispatchEvent({type:"planechanged",data:re}))}}m=null}const j=new wl;j.setAnimationLoop(q),this.setAnimationLoop=function(B){V=B},this.dispose=function(){}}}function Yp(s,e){function t(f,p){p.color.getRGB(f.fogColor.value,bl(s)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function n(f,p,b,y,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?i(f,p):p.isMeshToonMaterial?(i(f,p),u(f,p)):p.isMeshPhongMaterial?(i(f,p),l(f,p)):p.isMeshStandardMaterial?(i(f,p),h(f,p),p.isMeshPhysicalMaterial&&d(f,p,g)):p.isMeshMatcapMaterial?(i(f,p),m(f,p)):p.isMeshDepthMaterial?i(f,p):p.isMeshDistanceMaterial?(i(f,p),_(f,p)):p.isMeshNormalMaterial?i(f,p):p.isLineBasicMaterial?(r(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?a(f,p,b,y):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function i(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map),p.alphaMap&&(f.alphaMap.value=p.alphaMap),p.bumpMap&&(f.bumpMap.value=p.bumpMap,f.bumpScale.value=p.bumpScale,p.side===mt&&(f.bumpScale.value*=-1)),p.displacementMap&&(f.displacementMap.value=p.displacementMap,f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap),p.normalMap&&(f.normalMap.value=p.normalMap,f.normalScale.value.copy(p.normalScale),p.side===mt&&f.normalScale.value.negate()),p.specularMap&&(f.specularMap.value=p.specularMap),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);const b=e.get(p).envMap;if(b&&(f.envMap.value=b,f.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap){f.lightMap.value=p.lightMap;const v=s.physicallyCorrectLights!==!0?Math.PI:1;f.lightMapIntensity.value=p.lightMapIntensity*v}p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity);let y;p.map?y=p.map:p.specularMap?y=p.specularMap:p.displacementMap?y=p.displacementMap:p.normalMap?y=p.normalMap:p.bumpMap?y=p.bumpMap:p.roughnessMap?y=p.roughnessMap:p.metalnessMap?y=p.metalnessMap:p.alphaMap?y=p.alphaMap:p.emissiveMap?y=p.emissiveMap:p.clearcoatMap?y=p.clearcoatMap:p.clearcoatNormalMap?y=p.clearcoatNormalMap:p.clearcoatRoughnessMap?y=p.clearcoatRoughnessMap:p.iridescenceMap?y=p.iridescenceMap:p.iridescenceThicknessMap?y=p.iridescenceThicknessMap:p.specularIntensityMap?y=p.specularIntensityMap:p.specularColorMap?y=p.specularColorMap:p.transmissionMap?y=p.transmissionMap:p.thicknessMap?y=p.thicknessMap:p.sheenColorMap?y=p.sheenColorMap:p.sheenRoughnessMap&&(y=p.sheenRoughnessMap),y!==void 0&&(y.isWebGLRenderTarget&&(y=y.texture),y.matrixAutoUpdate===!0&&y.updateMatrix(),f.uvTransform.value.copy(y.matrix));let g;p.aoMap?g=p.aoMap:p.lightMap&&(g=p.lightMap),g!==void 0&&(g.isWebGLRenderTarget&&(g=g.texture),g.matrixAutoUpdate===!0&&g.updateMatrix(),f.uv2Transform.value.copy(g.matrix))}function r(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function a(f,p,b,y){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*b,f.scale.value=y*.5,p.map&&(f.map.value=p.map),p.alphaMap&&(f.alphaMap.value=p.alphaMap),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let g;p.map?g=p.map:p.alphaMap&&(g=p.alphaMap),g!==void 0&&(g.matrixAutoUpdate===!0&&g.updateMatrix(),f.uvTransform.value.copy(g.matrix))}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map),p.alphaMap&&(f.alphaMap.value=p.alphaMap),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let b;p.map?b=p.map:p.alphaMap&&(b=p.alphaMap),b!==void 0&&(b.matrixAutoUpdate===!0&&b.updateMatrix(),f.uvTransform.value.copy(b.matrix))}function l(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function h(f,p){f.roughness.value=p.roughness,f.metalness.value=p.metalness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap),p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap),e.get(p).envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function d(f,p,b){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap)),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap),p.clearcoatNormalMap&&(f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),f.clearcoatNormalMap.value=p.clearcoatNormalMap,p.side===mt&&f.clearcoatNormalScale.value.negate())),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap)),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap)}function m(f,p){p.matcap&&(f.matcap.value=p.matcap)}function _(f,p){f.referencePosition.value.copy(p.referencePosition),f.nearDistance.value=p.nearDistance,f.farDistance.value=p.farDistance}return{refreshFogUniforms:t,refreshMaterialUniforms:n}}function Zp(s,e,t,n){let i={},r={},o=[];const a=t.isWebGL2?s.getParameter(35375):0;function c(y,g){const v=g.program;n.uniformBlockBinding(y,v)}function l(y,g){let v=i[y.id];v===void 0&&(_(y),v=u(y),i[y.id]=v,y.addEventListener("dispose",p));const M=g.program;n.updateUBOMapping(y,M);const w=e.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function u(y){const g=h();y.__bindingPointIndex=g;const v=s.createBuffer(),M=y.__size,w=y.usage;return s.bindBuffer(35345,v),s.bufferData(35345,M,w),s.bindBuffer(35345,null),s.bindBufferBase(35345,g,v),v}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const g=i[y.id],v=y.uniforms,M=y.__cache;s.bindBuffer(35345,g);for(let w=0,L=v.length;w<L;w++){const x=v[w];if(m(x,w,M)===!0){const E=x.__offset,A=Array.isArray(x.value)?x.value:[x.value];let F=0;for(let N=0;N<A.length;N++){const P=A[N],D=f(P);typeof P=="number"?(x.__data[0]=P,s.bufferSubData(35345,E+F,x.__data)):P.isMatrix3?(x.__data[0]=P.elements[0],x.__data[1]=P.elements[1],x.__data[2]=P.elements[2],x.__data[3]=P.elements[0],x.__data[4]=P.elements[3],x.__data[5]=P.elements[4],x.__data[6]=P.elements[5],x.__data[7]=P.elements[0],x.__data[8]=P.elements[6],x.__data[9]=P.elements[7],x.__data[10]=P.elements[8],x.__data[11]=P.elements[0]):(P.toArray(x.__data,F),F+=D.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(35345,E,x.__data)}}s.bindBuffer(35345,null)}function m(y,g,v){const M=y.value;if(v[g]===void 0){if(typeof M=="number")v[g]=M;else{const w=Array.isArray(M)?M:[M],L=[];for(let x=0;x<w.length;x++)L.push(w[x].clone());v[g]=L}return!0}else if(typeof M=="number"){if(v[g]!==M)return v[g]=M,!0}else{const w=Array.isArray(v[g])?v[g]:[v[g]],L=Array.isArray(M)?M:[M];for(let x=0;x<w.length;x++){const E=w[x];if(E.equals(L[x])===!1)return E.copy(L[x]),!0}}return!1}function _(y){const g=y.uniforms;let v=0;const M=16;let w=0;for(let L=0,x=g.length;L<x;L++){const E=g[L],A={boundary:0,storage:0},F=Array.isArray(E.value)?E.value:[E.value];for(let N=0,P=F.length;N<P;N++){const D=F[N],R=f(D);A.boundary+=R.boundary,A.storage+=R.storage}if(E.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=v,L>0){w=v%M;const N=M-w;w!==0&&N-A.boundary<0&&(v+=M-w,E.__offset=v)}v+=A.storage}return w=v%M,w>0&&(v+=M-w),y.__size=v,y.__cache={},this}function f(y){const g={boundary:0,storage:0};return typeof y=="number"?(g.boundary=4,g.storage=4):y.isVector2?(g.boundary=8,g.storage=8):y.isVector3||y.isColor?(g.boundary=16,g.storage=12):y.isVector4?(g.boundary=16,g.storage=16):y.isMatrix3?(g.boundary=48,g.storage=48):y.isMatrix4?(g.boundary=64,g.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),g}function p(y){const g=y.target;g.removeEventListener("dispose",p);const v=o.indexOf(g.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[g.id]),delete i[g.id],delete r[g.id]}function b(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:b}}function Jp(){const s=Wi("canvas");return s.style.display="block",s}function Ji(s={}){this.isWebGLRenderer=!0;const e=s.canvas!==void 0?s.canvas:Jp(),t=s.context!==void 0?s.context:null,n=s.depth!==void 0?s.depth:!0,i=s.stencil!==void 0?s.stencil:!0,r=s.antialias!==void 0?s.antialias:!1,o=s.premultipliedAlpha!==void 0?s.premultipliedAlpha:!0,a=s.preserveDrawingBuffer!==void 0?s.preserveDrawingBuffer:!1,c=s.powerPreference!==void 0?s.powerPreference:"default",l=s.failIfMajorPerformanceCaveat!==void 0?s.failIfMajorPerformanceCaveat:!1;let u;t!==null?u=t.getContextAttributes().alpha:u=s.alpha!==void 0?s.alpha:!1;let h=null,d=null;const m=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=Hn,this.physicallyCorrectLights=!1,this.toneMapping=xn,this.toneMappingExposure=1;const f=this;let p=!1,b=0,y=0,g=null,v=-1,M=null;const w=new Qe,L=new Qe;let x=null,E=e.width,A=e.height,F=1,N=null,P=null;const D=new Qe(0,0,E,A),R=new Qe(0,0,E,A);let k=!1;const $=new ca;let V=!1,q=!1,j=null;const B=new lt,X=new pe,ae=new I,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function oe(){return g===null?F:1}let ee=t;function Ee(T,W){for(let K=0;K<T.length;K++){const G=T[K],ie=e.getContext(G,W);if(ie!==null)return ie}return null}try{const T={alpha:!0,depth:n,stencil:i,antialias:r,premultipliedAlpha:o,preserveDrawingBuffer:a,powerPreference:c,failIfMajorPerformanceCaveat:l};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ia}`),e.addEventListener("webglcontextlost",Ae,!1),e.addEventListener("webglcontextrestored",Ce,!1),e.addEventListener("webglcontextcreationerror",De,!1),ee===null){const W=["webgl2","webgl","experimental-webgl"];if(f.isWebGL1Renderer===!0&&W.shift(),ee=Ee(W,T),ee===null)throw Ee(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}ee.getShaderPrecisionFormat===void 0&&(ee.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ve,Me,he,Te,se,J,me,xe,de,Re,Le,we,je,Ge,C,S,Y,ce,te,le,z,Q,Z,fe;function ge(){ve=new lf(ee),Me=new tf(ee,ve,s),ve.init(Me),Q=new Wp(ee,ve,Me),he=new Vp(ee,ve,Me),Te=new hf,se=new Cp,J=new Hp(ee,ve,he,se,Me,Q,Te),me=new rf(f),xe=new of(f),de=new _u(ee,Me),Z=new Qd(ee,ve,de,Me),Re=new cf(ee,de,Te,Z),Le=new mf(ee,Re,de,Te),te=new pf(ee,Me,J),S=new nf(se),we=new Ap(f,me,xe,ve,Me,Z,S),je=new Yp(f,se),Ge=new Pp,C=new Op(ve,Me),ce=new Kd(f,me,xe,he,Le,u,o),Y=new Gp(f,Le,Me),fe=new Zp(ee,Te,Me,he),le=new ef(ee,ve,Te,Me),z=new uf(ee,ve,Te,Me),Te.programs=we.programs,f.capabilities=Me,f.extensions=ve,f.properties=se,f.renderLists=Ge,f.shadowMap=Y,f.state=he,f.info=Te}ge();const ye=new $p(f,ee);this.xr=ye,this.getContext=function(){return ee},this.getContextAttributes=function(){return ee.getContextAttributes()},this.forceContextLoss=function(){const T=ve.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ve.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(T){T!==void 0&&(F=T,this.setSize(E,A,!1))},this.getSize=function(T){return T.set(E,A)},this.setSize=function(T,W,K){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}E=T,A=W,e.width=Math.floor(T*F),e.height=Math.floor(W*F),K!==!1&&(e.style.width=T+"px",e.style.height=W+"px"),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(E*F,A*F).floor()},this.setDrawingBufferSize=function(T,W,K){E=T,A=W,F=K,e.width=Math.floor(T*K),e.height=Math.floor(W*K),this.setViewport(0,0,T,W)},this.getCurrentViewport=function(T){return T.copy(w)},this.getViewport=function(T){return T.copy(D)},this.setViewport=function(T,W,K,G){T.isVector4?D.set(T.x,T.y,T.z,T.w):D.set(T,W,K,G),he.viewport(w.copy(D).multiplyScalar(F).floor())},this.getScissor=function(T){return T.copy(R)},this.setScissor=function(T,W,K,G){T.isVector4?R.set(T.x,T.y,T.z,T.w):R.set(T,W,K,G),he.scissor(L.copy(R).multiplyScalar(F).floor())},this.getScissorTest=function(){return k},this.setScissorTest=function(T){he.setScissorTest(k=T)},this.setOpaqueSort=function(T){N=T},this.setTransparentSort=function(T){P=T},this.getClearColor=function(T){return T.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(T=!0,W=!0,K=!0){let G=0;T&&(G|=16384),W&&(G|=256),K&&(G|=1024),ee.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",Ce,!1),e.removeEventListener("webglcontextcreationerror",De,!1),Ge.dispose(),C.dispose(),se.dispose(),me.dispose(),xe.dispose(),Le.dispose(),Z.dispose(),fe.dispose(),we.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",ne),ye.removeEventListener("sessionend",ue),j&&(j.dispose(),j=null),be.stop()};function Ae(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),p=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),p=!1;const T=Te.autoReset,W=Y.enabled,K=Y.autoUpdate,G=Y.needsUpdate,ie=Y.type;ge(),Te.autoReset=T,Y.enabled=W,Y.autoUpdate=K,Y.needsUpdate=G,Y.type=ie}function De(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ke(T){const W=T.target;W.removeEventListener("dispose",ke),Je(W)}function Je(T){U(T),se.remove(T)}function U(T){const W=se.get(T).programs;W!==void 0&&(W.forEach(function(K){we.releaseProgram(K)}),T.isShaderMaterial&&we.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,K,G,ie,Pe){W===null&&(W=re);const Se=ie.isMesh&&ie.matrixWorld.determinant()<0,Ie=We(T,W,K,G,ie);he.setMaterial(G,Se);let ze=K.index,Ue=1;G.wireframe===!0&&(ze=Re.getWireframeAttribute(K),Ue=2);const Fe=K.drawRange,Ne=K.attributes.position;let Ye=Fe.start*Ue,rt=(Fe.start+Fe.count)*Ue;Pe!==null&&(Ye=Math.max(Ye,Pe.start*Ue),rt=Math.min(rt,(Pe.start+Pe.count)*Ue)),ze!==null?(Ye=Math.max(Ye,0),rt=Math.min(rt,ze.count)):Ne!=null&&(Ye=Math.max(Ye,0),rt=Math.min(rt,Ne.count));const ot=rt-Ye;if(ot<0||ot===1/0)return;Z.setup(ie,G,Ie,K,ze);let Mt,et=le;if(ze!==null&&(Mt=de.get(ze),et=z,et.setIndex(Mt)),ie.isMesh)G.wireframe===!0?(he.setLineWidth(G.wireframeLinewidth*oe()),et.setMode(1)):et.setMode(4);else if(ie.isLine){let $e=G.linewidth;$e===void 0&&($e=1),he.setLineWidth($e*oe()),ie.isLineSegments?et.setMode(1):ie.isLineLoop?et.setMode(2):et.setMode(3)}else ie.isPoints?et.setMode(0):ie.isSprite&&et.setMode(4);if(ie.isInstancedMesh)et.renderInstances(Ye,ot,ie.count);else if(K.isInstancedBufferGeometry){const $e=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,$t=Math.min(K.instanceCount,$e);et.renderInstances(Ye,ot,$t)}else et.render(Ye,ot)},this.compile=function(T,W){function K(G,ie,Pe){G.transparent===!0&&G.side===Qi?(G.side=mt,G.needsUpdate=!0,nt(G,ie,Pe),G.side=Gn,G.needsUpdate=!0,nt(G,ie,Pe),G.side=Qi):nt(G,ie,Pe)}d=C.get(T),d.init(),_.push(d),T.traverseVisible(function(G){G.isLight&&G.layers.test(W.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),d.setupLights(f.physicallyCorrectLights),T.traverse(function(G){const ie=G.material;if(ie)if(Array.isArray(ie))for(let Pe=0;Pe<ie.length;Pe++){const Se=ie[Pe];K(Se,T,G)}else K(ie,T,G)}),_.pop(),d=null};let O=null;function H(T){O&&O(T)}function ne(){be.stop()}function ue(){be.start()}const be=new wl;be.setAnimationLoop(H),typeof self<"u"&&be.setContext(self),this.setAnimationLoop=function(T){O=T,ye.setAnimationLoop(T),T===null?be.stop():be.start()},ye.addEventListener("sessionstart",ne),ye.addEventListener("sessionend",ue),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(p===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(W),W=ye.getCamera()),T.isScene===!0&&T.onBeforeRender(f,T,W,g),d=C.get(T,_.length),d.init(),_.push(d),B.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),$.setFromProjectionMatrix(B),q=this.localClippingEnabled,V=S.init(this.clippingPlanes,q,W),h=Ge.get(T,m.length),h.init(),m.push(h),Be(T,W,0,f.sortObjects),h.finish(),f.sortObjects===!0&&h.sort(N,P),V===!0&&S.beginShadows();const K=d.state.shadowsArray;if(Y.render(K,T,W),V===!0&&S.endShadows(),this.info.autoReset===!0&&this.info.reset(),ce.render(h,T),d.setupLights(f.physicallyCorrectLights),W.isArrayCamera){const G=W.cameras;for(let ie=0,Pe=G.length;ie<Pe;ie++){const Se=G[ie];Ke(h,T,Se,Se.viewport)}}else Ke(h,T,W);g!==null&&(J.updateMultisampleRenderTarget(g),J.updateRenderTargetMipmap(g)),T.isScene===!0&&T.onAfterRender(f,T,W),Z.resetDefaultState(),v=-1,M=null,_.pop(),_.length>0?d=_[_.length-1]:d=null,m.pop(),m.length>0?h=m[m.length-1]:h=null};function Be(T,W,K,G){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){G&&ae.setFromMatrixPosition(T.matrixWorld).applyMatrix4(B);const Se=Le.update(T),Ie=T.material;Ie.visible&&h.push(T,Se,Ie,K,ae.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(T.isSkinnedMesh&&T.skeleton.frame!==Te.render.frame&&(T.skeleton.update(),T.skeleton.frame=Te.render.frame),!T.frustumCulled||$.intersectsObject(T))){G&&ae.setFromMatrixPosition(T.matrixWorld).applyMatrix4(B);const Se=Le.update(T),Ie=T.material;if(Array.isArray(Ie)){const ze=Se.groups;for(let Ue=0,Fe=ze.length;Ue<Fe;Ue++){const Ne=ze[Ue],Ye=Ie[Ne.materialIndex];Ye&&Ye.visible&&h.push(T,Se,Ye,K,ae.z,Ne)}}else Ie.visible&&h.push(T,Se,Ie,K,ae.z,null)}}const Pe=T.children;for(let Se=0,Ie=Pe.length;Se<Ie;Se++)Be(Pe[Se],W,K,G)}function Ke(T,W,K,G){const ie=T.opaque,Pe=T.transmissive,Se=T.transparent;d.setupLightsView(K),Pe.length>0&&ut(ie,W,K),G&&he.viewport(w.copy(G)),ie.length>0&&Ve(ie,W,K),Pe.length>0&&Ve(Pe,W,K),Se.length>0&&Ve(Se,W,K),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function ut(T,W,K){const G=Me.isWebGL2;j===null&&(j=new Wn(1,1,{generateMipmaps:!0,type:ve.has("EXT_color_buffer_half_float")?Vi:Vn,minFilter:Gi,samples:G&&r===!0?4:0})),f.getDrawingBufferSize(X),G?j.setSize(X.x,X.y):j.setSize(Nr(X.x),Nr(X.y));const ie=f.getRenderTarget();f.setRenderTarget(j),f.clear();const Pe=f.toneMapping;f.toneMapping=xn,Ve(T,W,K),f.toneMapping=Pe,J.updateMultisampleRenderTarget(j),J.updateRenderTargetMipmap(j),f.setRenderTarget(ie)}function Ve(T,W,K){const G=W.isScene===!0?W.overrideMaterial:null;for(let ie=0,Pe=T.length;ie<Pe;ie++){const Se=T[ie],Ie=Se.object,ze=Se.geometry,Ue=G===null?Se.material:G,Fe=Se.group;Ie.layers.test(K.layers)&&ft(Ie,W,K,ze,Ue,Fe)}}function ft(T,W,K,G,ie,Pe){T.onBeforeRender(f,W,K,G,ie,Pe),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ie.onBeforeRender(f,W,K,G,T,Pe),ie.transparent===!0&&ie.side===Qi?(ie.side=mt,ie.needsUpdate=!0,f.renderBufferDirect(K,W,G,ie,T,Pe),ie.side=Gn,ie.needsUpdate=!0,f.renderBufferDirect(K,W,G,ie,T,Pe),ie.side=Qi):f.renderBufferDirect(K,W,G,ie,T,Pe),T.onAfterRender(f,W,K,G,ie,Pe)}function nt(T,W,K){W.isScene!==!0&&(W=re);const G=se.get(T),ie=d.state.lights,Pe=d.state.shadowsArray,Se=ie.state.version,Ie=we.getParameters(T,ie.state,Pe,W,K),ze=we.getProgramCacheKey(Ie);let Ue=G.programs;G.environment=T.isMeshStandardMaterial?W.environment:null,G.fog=W.fog,G.envMap=(T.isMeshStandardMaterial?xe:me).get(T.envMap||G.environment),Ue===void 0&&(T.addEventListener("dispose",ke),Ue=new Map,G.programs=Ue);let Fe=Ue.get(ze);if(Fe!==void 0){if(G.currentProgram===Fe&&G.lightsStateVersion===Se)return Oe(T,Ie),Fe}else Ie.uniforms=we.getUniforms(T),T.onBuild(K,Ie,f),T.onBeforeCompile(Ie,f),Fe=we.acquireProgram(Ie,ze),Ue.set(ze,Fe),G.uniforms=Ie.uniforms;const Ne=G.uniforms;(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=S.uniform),Oe(T,Ie),G.needsLights=ht(T),G.lightsStateVersion=Se,G.needsLights&&(Ne.ambientLightColor.value=ie.state.ambient,Ne.lightProbe.value=ie.state.probe,Ne.directionalLights.value=ie.state.directional,Ne.directionalLightShadows.value=ie.state.directionalShadow,Ne.spotLights.value=ie.state.spot,Ne.spotLightShadows.value=ie.state.spotShadow,Ne.rectAreaLights.value=ie.state.rectArea,Ne.ltc_1.value=ie.state.rectAreaLTC1,Ne.ltc_2.value=ie.state.rectAreaLTC2,Ne.pointLights.value=ie.state.point,Ne.pointLightShadows.value=ie.state.pointShadow,Ne.hemisphereLights.value=ie.state.hemi,Ne.directionalShadowMap.value=ie.state.directionalShadowMap,Ne.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ne.spotShadowMap.value=ie.state.spotShadowMap,Ne.spotLightMatrix.value=ie.state.spotLightMatrix,Ne.spotLightMap.value=ie.state.spotLightMap,Ne.pointShadowMap.value=ie.state.pointShadowMap,Ne.pointShadowMatrix.value=ie.state.pointShadowMatrix);const Ye=Fe.getUniforms(),rt=Ir.seqWithValue(Ye.seq,Ne);return G.currentProgram=Fe,G.uniformsList=rt,Fe}function Oe(T,W){const K=se.get(T);K.outputEncoding=W.outputEncoding,K.instancing=W.instancing,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function We(T,W,K,G,ie){W.isScene!==!0&&(W=re),J.resetTextureUnits();const Pe=W.fog,Se=G.isMeshStandardMaterial?W.environment:null,Ie=g===null?f.outputEncoding:g.isXRRenderTarget===!0?g.texture.encoding:Hn,ze=(G.isMeshStandardMaterial?xe:me).get(G.envMap||Se),Ue=G.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Fe=!!G.normalMap&&!!K.attributes.tangent,Ne=!!K.morphAttributes.position,Ye=!!K.morphAttributes.normal,rt=!!K.morphAttributes.color,ot=G.toneMapped?f.toneMapping:xn,Mt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,et=Mt!==void 0?Mt.length:0,$e=se.get(G),$t=d.state.lights;if(V===!0&&(q===!0||T!==M)){const Gt=T===M&&G.id===v;S.setState(G,T,Gt)}let it=!1;G.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==$t.state.version||$e.outputEncoding!==Ie||ie.isInstancedMesh&&$e.instancing===!1||!ie.isInstancedMesh&&$e.instancing===!0||ie.isSkinnedMesh&&$e.skinning===!1||!ie.isSkinnedMesh&&$e.skinning===!0||$e.envMap!==ze||G.fog===!0&&$e.fog!==Pe||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==S.numPlanes||$e.numIntersection!==S.numIntersection)||$e.vertexAlphas!==Ue||$e.vertexTangents!==Fe||$e.morphTargets!==Ne||$e.morphNormals!==Ye||$e.morphColors!==rt||$e.toneMapping!==ot||Me.isWebGL2===!0&&$e.morphTargetsCount!==et)&&(it=!0):(it=!0,$e.__version=G.version);let Bt=$e.currentProgram;it===!0&&(Bt=nt(G,W,ie));let Si=!1,wi=!1,Qr=!1;const Rt=Bt.getUniforms(),An=$e.uniforms;if(he.useProgram(Bt.program)&&(Si=!0,wi=!0,Qr=!0),G.id!==v&&(v=G.id,wi=!0),Si||M!==T){if(Rt.setValue(ee,"projectionMatrix",T.projectionMatrix),Me.logarithmicDepthBuffer&&Rt.setValue(ee,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),M!==T&&(M=T,wi=!0,Qr=!0),G.isShaderMaterial||G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshStandardMaterial||G.envMap){const Gt=Rt.map.cameraPosition;Gt!==void 0&&Gt.setValue(ee,ae.setFromMatrixPosition(T.matrixWorld))}(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Rt.setValue(ee,"isOrthographic",T.isOrthographicCamera===!0),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial||G.isShadowMaterial||ie.isSkinnedMesh)&&Rt.setValue(ee,"viewMatrix",T.matrixWorldInverse)}if(ie.isSkinnedMesh){Rt.setOptional(ee,ie,"bindMatrix"),Rt.setOptional(ee,ie,"bindMatrixInverse");const Gt=ie.skeleton;Gt&&(Me.floatVertexTextures?(Gt.boneTexture===null&&Gt.computeBoneTexture(),Rt.setValue(ee,"boneTexture",Gt.boneTexture,J),Rt.setValue(ee,"boneTextureSize",Gt.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const es=K.morphAttributes;if((es.position!==void 0||es.normal!==void 0||es.color!==void 0&&Me.isWebGL2===!0)&&te.update(ie,K,G,Bt),(wi||$e.receiveShadow!==ie.receiveShadow)&&($e.receiveShadow=ie.receiveShadow,Rt.setValue(ee,"receiveShadow",ie.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(An.envMap.value=ze,An.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),wi&&(Rt.setValue(ee,"toneMappingExposure",f.toneMappingExposure),$e.needsLights&&Ze(An,Qr),Pe&&G.fog===!0&&je.refreshFogUniforms(An,Pe),je.refreshMaterialUniforms(An,G,F,A,j),Ir.upload(ee,$e.uniformsList,An,J)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ir.upload(ee,$e.uniformsList,An,J),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Rt.setValue(ee,"center",ie.center),Rt.setValue(ee,"modelViewMatrix",ie.modelViewMatrix),Rt.setValue(ee,"normalMatrix",ie.normalMatrix),Rt.setValue(ee,"modelMatrix",ie.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Gt=G.uniformsGroups;for(let ts=0,Vl=Gt.length;ts<Vl;ts++)if(Me.isWebGL2){const Sa=Gt[ts];fe.update(Sa,Bt),fe.bind(Sa,Bt)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Bt}function Ze(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function ht(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return g},this.setRenderTargetTextures=function(T,W,K){se.get(T.texture).__webglTexture=W,se.get(T.depthTexture).__webglTexture=K;const G=se.get(T);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=K===void 0,G.__autoAllocateDepthBuffer||ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,W){const K=se.get(T);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(T,W=0,K=0){g=T,b=W,y=K;let G=!0,ie=null,Pe=!1,Se=!1;if(T){const ze=se.get(T);ze.__useDefaultFramebuffer!==void 0?(he.bindFramebuffer(36160,null),G=!1):ze.__webglFramebuffer===void 0?J.setupRenderTarget(T):ze.__hasExternalTextures&&J.rebindTextures(T,se.get(T.texture).__webglTexture,se.get(T.depthTexture).__webglTexture);const Ue=T.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Se=!0);const Fe=se.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(ie=Fe[W],Pe=!0):Me.isWebGL2&&T.samples>0&&J.useMultisampledRTT(T)===!1?ie=se.get(T).__webglMultisampledFramebuffer:ie=Fe,w.copy(T.viewport),L.copy(T.scissor),x=T.scissorTest}else w.copy(D).multiplyScalar(F).floor(),L.copy(R).multiplyScalar(F).floor(),x=k;if(he.bindFramebuffer(36160,ie)&&Me.drawBuffers&&G&&he.drawBuffers(T,ie),he.viewport(w),he.scissor(L),he.setScissorTest(x),Pe){const ze=se.get(T.texture);ee.framebufferTexture2D(36160,36064,34069+W,ze.__webglTexture,K)}else if(Se){const ze=se.get(T.texture),Ue=W||0;ee.framebufferTextureLayer(36160,36064,ze.__webglTexture,K||0,Ue)}v=-1},this.readRenderTargetPixels=function(T,W,K,G,ie,Pe,Se){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Ie=Ie[Se]),Ie){he.bindFramebuffer(36160,Ie);try{const ze=T.texture,Ue=ze.format,Fe=ze.type;if(Ue!==Qt&&Q.convert(Ue)!==ee.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Ne=Fe===Vi&&(ve.has("EXT_color_buffer_half_float")||Me.isWebGL2&&ve.has("EXT_color_buffer_float"));if(Fe!==Vn&&Q.convert(Fe)!==ee.getParameter(35738)&&!(Fe===Nn&&(Me.isWebGL2||ve.has("OES_texture_float")||ve.has("WEBGL_color_buffer_float")))&&!Ne){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-G&&K>=0&&K<=T.height-ie&&ee.readPixels(W,K,G,ie,Q.convert(Ue),Q.convert(Fe),Pe)}finally{const ze=g!==null?se.get(g).__webglFramebuffer:null;he.bindFramebuffer(36160,ze)}}},this.copyFramebufferToTexture=function(T,W,K=0){const G=Math.pow(2,-K),ie=Math.floor(W.image.width*G),Pe=Math.floor(W.image.height*G);J.setTexture2D(W,0),ee.copyTexSubImage2D(3553,K,0,0,T.x,T.y,ie,Pe),he.unbindTexture()},this.copyTextureToTexture=function(T,W,K,G=0){const ie=W.image.width,Pe=W.image.height,Se=Q.convert(K.format),Ie=Q.convert(K.type);J.setTexture2D(K,0),ee.pixelStorei(37440,K.flipY),ee.pixelStorei(37441,K.premultiplyAlpha),ee.pixelStorei(3317,K.unpackAlignment),W.isDataTexture?ee.texSubImage2D(3553,G,T.x,T.y,ie,Pe,Se,Ie,W.image.data):W.isCompressedTexture?ee.compressedTexSubImage2D(3553,G,T.x,T.y,W.mipmaps[0].width,W.mipmaps[0].height,Se,W.mipmaps[0].data):ee.texSubImage2D(3553,G,T.x,T.y,Se,Ie,W.image),G===0&&K.generateMipmaps&&ee.generateMipmap(3553),he.unbindTexture()},this.copyTextureToTexture3D=function(T,W,K,G,ie=0){if(f.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Pe=T.max.x-T.min.x+1,Se=T.max.y-T.min.y+1,Ie=T.max.z-T.min.z+1,ze=Q.convert(G.format),Ue=Q.convert(G.type);let Fe;if(G.isData3DTexture)J.setTexture3D(G,0),Fe=32879;else if(G.isDataArrayTexture)J.setTexture2DArray(G,0),Fe=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ee.pixelStorei(37440,G.flipY),ee.pixelStorei(37441,G.premultiplyAlpha),ee.pixelStorei(3317,G.unpackAlignment);const Ne=ee.getParameter(3314),Ye=ee.getParameter(32878),rt=ee.getParameter(3316),ot=ee.getParameter(3315),Mt=ee.getParameter(32877),et=K.isCompressedTexture?K.mipmaps[0]:K.image;ee.pixelStorei(3314,et.width),ee.pixelStorei(32878,et.height),ee.pixelStorei(3316,T.min.x),ee.pixelStorei(3315,T.min.y),ee.pixelStorei(32877,T.min.z),K.isDataTexture||K.isData3DTexture?ee.texSubImage3D(Fe,ie,W.x,W.y,W.z,Pe,Se,Ie,ze,Ue,et.data):K.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ee.compressedTexSubImage3D(Fe,ie,W.x,W.y,W.z,Pe,Se,Ie,ze,et.data)):ee.texSubImage3D(Fe,ie,W.x,W.y,W.z,Pe,Se,Ie,ze,Ue,et),ee.pixelStorei(3314,Ne),ee.pixelStorei(32878,Ye),ee.pixelStorei(3316,rt),ee.pixelStorei(3315,ot),ee.pixelStorei(32877,Mt),ie===0&&G.generateMipmaps&&ee.generateMipmap(Fe),he.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?J.setTextureCube(T,0):T.isData3DTexture?J.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?J.setTexture2DArray(T,0):J.setTexture2D(T,0),he.unbindTexture()},this.resetState=function(){b=0,y=0,g=null,he.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}class Kp extends Ji{}Kp.prototype.isWebGL1Renderer=!0;class Wr extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.backgroundIntensity=this.backgroundIntensity),t}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(e){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=e}}class Qp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xs,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=an()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=an()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=an()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const It=new I;class Sn{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Sn(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class fi extends Tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Do=new I,Io=new I,zo=new lt,Ds=new Gr,_r=new $n;class Ur extends vt{constructor(e=new dt,t=new fi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Do.fromBufferAttribute(t,i-1),Io.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Do.distanceTo(Io);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(i),_r.radius+=r,e.ray.intersectsSphere(_r)===!1)return;zo.copy(i).invert(),Ds.copy(e.ray).applyMatrix4(zo);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new I,u=new I,h=new I,d=new I,m=this.isLineSegments?2:1,_=n.index,p=n.attributes.position;if(_!==null){const b=Math.max(0,o.start),y=Math.min(_.count,o.start+o.count);for(let g=b,v=y-1;g<v;g+=m){const M=_.getX(g),w=_.getX(g+1);if(l.fromBufferAttribute(p,M),u.fromBufferAttribute(p,w),Ds.distanceSqToSegment(l,u,d,h)>c)continue;d.applyMatrix4(this.matrixWorld);const x=e.ray.origin.distanceTo(d);x<e.near||x>e.far||t.push({distance:x,point:h.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}else{const b=Math.max(0,o.start),y=Math.min(p.count,o.start+o.count);for(let g=b,v=y-1;g<v;g+=m){if(l.fromBufferAttribute(p,g),u.fromBufferAttribute(p,g+1),Ds.distanceSqToSegment(l,u,d,h)>c)continue;d.applyMatrix4(this.matrixWorld);const w=e.ray.origin.distanceTo(d);w<e.near||w>e.far||t.push({distance:w,point:h.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}class Fo extends Ur{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Pl extends Tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Oo=new lt,Zs=new Gr,yr=new $n,br=new I;class em extends vt{constructor(e=new dt,t=new Pl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(i),yr.radius+=r,e.ray.intersectsSphere(yr)===!1)return;Oo.copy(i).invert(),Zs.copy(e.ray).applyMatrix4(Oo);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let _=d,f=m;_<f;_++){const p=l.getX(_);br.fromBufferAttribute(h,p),No(br,p,c,i,e,t,this)}}else{const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=d,f=m;_<f;_++)br.fromBufferAttribute(h,_),No(br,_,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function No(s,e,t,n,i,r,o){const a=Zs.distanceSqToPoint(s);if(a<t){const c=new I;Zs.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:o})}}class tm extends Ut{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class on{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],d=n[i+1]-u,m=(o-u)/d;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new pe:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new I,i=[],r=[],o=[],a=new I,c=new lt;for(let m=0;m<=e;m++){const _=m/e;i[m]=this.getTangentAt(_,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(xt(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,_))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(xt(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(i[_],m*_)),o[_].crossVectors(i[_],r[_])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class qr extends on{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t){const n=t||new pe,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*u-m*h+this.aX,l=d*h+m*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class nm extends qr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ha(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,m*=u,i(o,a,d,m)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Mr=new I,Is=new ha,zs=new ha,Fs=new ha;class im extends on{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Mr.subVectors(i[0],i[1]).add(i[0]),l=Mr);const h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Mr.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Mr),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(l.distanceToSquared(h),m),f=Math.pow(h.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(u),m);f<1e-4&&(f=1),_<1e-4&&(_=f),p<1e-4&&(p=f),Is.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,_,f,p),zs.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,_,f,p),Fs.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,_,f,p)}else this.curveType==="catmullrom"&&(Is.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),zs.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Fs.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Is.calc(c),zs.calc(c),Fs.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Uo(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function rm(s,e){const t=1-s;return t*t*e}function sm(s,e){return 2*(1-s)*s*e}function am(s,e){return s*s*e}function Ni(s,e,t,n){return rm(s,e)+sm(s,t)+am(s,n)}function om(s,e){const t=1-s;return t*t*t*e}function lm(s,e){const t=1-s;return 3*t*t*s*e}function cm(s,e){return 3*(1-s)*s*s*e}function um(s,e){return s*s*s*e}function Ui(s,e,t,n,i){return om(s,e)+lm(s,t)+cm(s,n)+um(s,i)}class Rl extends on{constructor(e=new pe,t=new pe,n=new pe,i=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new pe){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ui(e,i.x,r.x,o.x,a.x),Ui(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hm extends on{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ui(e,i.x,r.x,o.x,a.x),Ui(e,i.y,r.y,o.y,a.y),Ui(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class da extends on{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t){const n=t||new pe;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dm extends on{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dl extends on{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ni(e,i.x,r.x,o.x),Ni(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fm extends on{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ni(e,i.x,r.x,o.x),Ni(e,i.y,r.y,o.y),Ni(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Il extends on{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Uo(a,c.x,l.x,u.x,h.x),Uo(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new pe().fromArray(i))}return this}}var zl=Object.freeze({__proto__:null,ArcCurve:nm,CatmullRomCurve3:im,CubicBezierCurve:Rl,CubicBezierCurve3:hm,EllipseCurve:qr,LineCurve:da,LineCurve3:dm,QuadraticBezierCurve:Dl,QuadraticBezierCurve3:fm,SplineCurve:Il});class pm extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);e.equals(t)||this.curves.push(new da(t,e))}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new zl[i.type]().fromJSON(i))}return this}}class Js extends pm{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new da(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Dl(this.currentPoint.clone(),new pe(e,t),new pe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Rl(this.currentPoint.clone(),new pe(e,t),new pe(n,i),new pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Il(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new qr(e,t,n,i,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class fa extends dt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=xt(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,h=new I,d=new pe,m=new I,_=new I,f=new I;let p=0,b=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,b=e[y+1].y-e[y].y,m.x=b*1,m.y=-p,m.z=b*0,f.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:c.push(f.x,f.y,f.z);break;default:p=e[y+1].x-e[y].x,b=e[y+1].y-e[y].y,m.x=b*1,m.y=-p,m.z=b*0,_.copy(m),m.x+=f.x,m.y+=f.y,m.z+=f.z,m.normalize(),c.push(m.x,m.y,m.z),f.copy(_)}for(let y=0;y<=t;y++){const g=n+y*u*i,v=Math.sin(g),M=Math.cos(g);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*v,h.y=e[w].y,h.z=e[w].x*M,o.push(h.x,h.y,h.z),d.x=y/t,d.y=w/(e.length-1),a.push(d.x,d.y);const L=c[3*w+0]*v,x=c[3*w+1],E=c[3*w+0]*M;l.push(L,x,E)}}for(let y=0;y<t;y++)for(let g=0;g<e.length-1;g++){const v=g+y*e.length,M=v,w=v+e.length,L=v+e.length+1,x=v+1;r.push(M,w,x),r.push(L,x,w)}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(l,3))}static fromJSON(e){return new fa(e.points,e.segments,e.phiStart,e.phiLength)}}class zr extends Js{constructor(e){super(e),this.uuid=an(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Js().fromJSON(i))}return this}}const mm={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Fl(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,h,d,m;if(n&&(r=ym(s,e,r,t)),s.length>80*t){a=l=s[0],c=u=s[1];for(let _=t;_<i;_+=t)h=s[_],d=s[_+1],h<a&&(a=h),d<c&&(c=d),h>l&&(l=h),d>u&&(u=d);m=Math.max(l-a,u-c),m=m!==0?32767/m:0}return qi(r,o,t,a,c,m,0),o}};function Fl(s,e,t,n,i){let r,o;if(i===Rm(s,e,t,n)>0)for(r=e;r<t;r+=n)o=ko(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=ko(r,s[r],s[r+1],o);return o&&Xr(o,o.next)&&(ji(o),o=o.next),o}function Xn(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Xr(t,t.next)||ct(t.prev,t,t.next)===0)){if(ji(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qi(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Em(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?xm(s,n,i,r):gm(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),ji(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=vm(Xn(s),e,t),qi(s,e,t,n,i,r,2)):o===2&&_m(s,e,t,n,i,r):qi(Xn(s),e,t,n,i,r,1);break}}}function gm(s){const e=s.prev,t=s,n=s.next;if(ct(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=i<r?i<o?i:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l;let _=n.next;for(;_!==e;){if(_.x>=u&&_.x<=d&&_.y>=h&&_.y<=m&&pi(i,a,r,c,o,l,_.x,_.y)&&ct(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function xm(s,e,t,n){const i=s.prev,r=s,o=s.next;if(ct(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,h=r.y,d=o.y,m=a<c?a<l?a:l:c<l?c:l,_=u<h?u<d?u:d:h<d?h:d,f=a>c?a>l?a:l:c>l?c:l,p=u>h?u>d?u:d:h>d?h:d,b=Ks(m,_,e,t,n),y=Ks(f,p,e,t,n);let g=s.prevZ,v=s.nextZ;for(;g&&g.z>=b&&v&&v.z<=y;){if(g.x>=m&&g.x<=f&&g.y>=_&&g.y<=p&&g!==i&&g!==o&&pi(a,u,c,h,l,d,g.x,g.y)&&ct(g.prev,g,g.next)>=0||(g=g.prevZ,v.x>=m&&v.x<=f&&v.y>=_&&v.y<=p&&v!==i&&v!==o&&pi(a,u,c,h,l,d,v.x,v.y)&&ct(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;g&&g.z>=b;){if(g.x>=m&&g.x<=f&&g.y>=_&&g.y<=p&&g!==i&&g!==o&&pi(a,u,c,h,l,d,g.x,g.y)&&ct(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;v&&v.z<=y;){if(v.x>=m&&v.x<=f&&v.y>=_&&v.y<=p&&v!==i&&v!==o&&pi(a,u,c,h,l,d,v.x,v.y)&&ct(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function vm(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Xr(i,r)&&Ol(i,n,n.next,r)&&Xi(i,r)&&Xi(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ji(n),ji(n.next),n=s=r),n=n.next}while(n!==s);return Xn(n)}function _m(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cm(o,a)){let c=Nl(o,a);o=Xn(o,o.next),c=Xn(c,c.next),qi(o,e,t,n,i,r,0),qi(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function ym(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Fl(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Am(l));for(i.sort(bm),r=0;r<i.length;r++)t=Mm(i[r],t);return t}function bm(s,e){return s.x-e.x}function Mm(s,e){const t=Sm(s,e);if(!t)return e;const n=Nl(t,s);return Xn(n,n.next),Xn(t,t.next)}function Sm(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let u=1/0,h;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&pi(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),Xi(t,s)&&(h<u||h===u&&(t.x>i.x||t.x===i.x&&wm(i,t)))&&(i=t,u=h)),t=t.next;while(t!==a);return i}function wm(s,e){return ct(s.prev,s,e.prev)<0&&ct(e.next,s,s.next)<0}function Em(s,e,t,n){let i=s;do i.z===0&&(i.z=Ks(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Tm(i)}function Tm(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function Ks(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Am(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function pi(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Cm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Lm(s,e)&&(Xi(s,e)&&Xi(e,s)&&Pm(s,e)&&(ct(s.prev,s,e.prev)||ct(s,e.prev,e))||Xr(s,e)&&ct(s.prev,s,s.next)>0&&ct(e.prev,e,e.next)>0)}function ct(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Xr(s,e){return s.x===e.x&&s.y===e.y}function Ol(s,e,t,n){const i=wr(ct(s,e,t)),r=wr(ct(s,e,n)),o=wr(ct(t,n,s)),a=wr(ct(t,n,e));return!!(i!==r&&o!==a||i===0&&Sr(s,t,e)||r===0&&Sr(s,n,e)||o===0&&Sr(t,s,n)||a===0&&Sr(t,e,n))}function Sr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function wr(s){return s>0?1:s<0?-1:0}function Lm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Ol(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Xi(s,e){return ct(s.prev,s,s.next)<0?ct(s,e,s.next)>=0&&ct(s,s.prev,e)>=0:ct(s,e,s.prev)<0||ct(s,s.next,e)<0}function Pm(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Nl(s,e){const t=new Qs(s.i,s.x,s.y),n=new Qs(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ko(s,e,t,n){const i=new Qs(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ji(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Qs(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Rm(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class xi{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return xi.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];Bo(e),Go(n,e);let o=e.length;t.forEach(Bo);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Go(n,t[c]);const a=mm.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Bo(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Go(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class pa extends dt{constructor(e=new zr([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new _t(i,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:m-.1,f=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const b=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Dm;let g,v=!1,M,w,L,x;b&&(g=b.getSpacedPoints(u),v=!0,d=!1,M=b.computeFrenetFrames(u,!1),w=new I,L=new I,x=new I),d||(p=0,m=0,_=0,f=0);const E=a.extractPoints(l);let A=E.shape;const F=E.holes;if(!xi.isClockWise(A)){A=A.reverse();for(let se=0,J=F.length;se<J;se++){const me=F[se];xi.isClockWise(me)&&(F[se]=me.reverse())}}const P=xi.triangulateShape(A,F),D=A;for(let se=0,J=F.length;se<J;se++){const me=F[se];A=A.concat(me)}function R(se,J,me){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().multiplyScalar(me).add(se)}const k=A.length,$=P.length;function V(se,J,me){let xe,de,Re;const Le=se.x-J.x,we=se.y-J.y,je=me.x-se.x,Ge=me.y-se.y,C=Le*Le+we*we,S=Le*Ge-we*je;if(Math.abs(S)>Number.EPSILON){const Y=Math.sqrt(C),ce=Math.sqrt(je*je+Ge*Ge),te=J.x-we/Y,le=J.y+Le/Y,z=me.x-Ge/ce,Q=me.y+je/ce,Z=((z-te)*Ge-(Q-le)*je)/(Le*Ge-we*je);xe=te+Le*Z-se.x,de=le+we*Z-se.y;const fe=xe*xe+de*de;if(fe<=2)return new pe(xe,de);Re=Math.sqrt(fe/2)}else{let Y=!1;Le>Number.EPSILON?je>Number.EPSILON&&(Y=!0):Le<-Number.EPSILON?je<-Number.EPSILON&&(Y=!0):Math.sign(we)===Math.sign(Ge)&&(Y=!0),Y?(xe=-we,de=Le,Re=Math.sqrt(C)):(xe=Le,de=we,Re=Math.sqrt(C/2))}return new pe(xe/Re,de/Re)}const q=[];for(let se=0,J=D.length,me=J-1,xe=se+1;se<J;se++,me++,xe++)me===J&&(me=0),xe===J&&(xe=0),q[se]=V(D[se],D[me],D[xe]);const j=[];let B,X=q.concat();for(let se=0,J=F.length;se<J;se++){const me=F[se];B=[];for(let xe=0,de=me.length,Re=de-1,Le=xe+1;xe<de;xe++,Re++,Le++)Re===de&&(Re=0),Le===de&&(Le=0),B[xe]=V(me[xe],me[Re],me[Le]);j.push(B),X=X.concat(B)}for(let se=0;se<p;se++){const J=se/p,me=m*Math.cos(J*Math.PI/2),xe=_*Math.sin(J*Math.PI/2)+f;for(let de=0,Re=D.length;de<Re;de++){const Le=R(D[de],q[de],xe);Ee(Le.x,Le.y,-me)}for(let de=0,Re=F.length;de<Re;de++){const Le=F[de];B=j[de];for(let we=0,je=Le.length;we<je;we++){const Ge=R(Le[we],B[we],xe);Ee(Ge.x,Ge.y,-me)}}}const ae=_+f;for(let se=0;se<k;se++){const J=d?R(A[se],X[se],ae):A[se];v?(L.copy(M.normals[0]).multiplyScalar(J.x),w.copy(M.binormals[0]).multiplyScalar(J.y),x.copy(g[0]).add(L).add(w),Ee(x.x,x.y,x.z)):Ee(J.x,J.y,0)}for(let se=1;se<=u;se++)for(let J=0;J<k;J++){const me=d?R(A[J],X[J],ae):A[J];v?(L.copy(M.normals[se]).multiplyScalar(me.x),w.copy(M.binormals[se]).multiplyScalar(me.y),x.copy(g[se]).add(L).add(w),Ee(x.x,x.y,x.z)):Ee(me.x,me.y,h/u*se)}for(let se=p-1;se>=0;se--){const J=se/p,me=m*Math.cos(J*Math.PI/2),xe=_*Math.sin(J*Math.PI/2)+f;for(let de=0,Re=D.length;de<Re;de++){const Le=R(D[de],q[de],xe);Ee(Le.x,Le.y,h+me)}for(let de=0,Re=F.length;de<Re;de++){const Le=F[de];B=j[de];for(let we=0,je=Le.length;we<je;we++){const Ge=R(Le[we],B[we],xe);v?Ee(Ge.x,Ge.y+g[u-1].y,g[u-1].x+me):Ee(Ge.x,Ge.y,h+me)}}}re(),oe();function re(){const se=i.length/3;if(d){let J=0,me=k*J;for(let xe=0;xe<$;xe++){const de=P[xe];ve(de[2]+me,de[1]+me,de[0]+me)}J=u+p*2,me=k*J;for(let xe=0;xe<$;xe++){const de=P[xe];ve(de[0]+me,de[1]+me,de[2]+me)}}else{for(let J=0;J<$;J++){const me=P[J];ve(me[2],me[1],me[0])}for(let J=0;J<$;J++){const me=P[J];ve(me[0]+k*u,me[1]+k*u,me[2]+k*u)}}n.addGroup(se,i.length/3-se,0)}function oe(){const se=i.length/3;let J=0;ee(D,J),J+=D.length;for(let me=0,xe=F.length;me<xe;me++){const de=F[me];ee(de,J),J+=de.length}n.addGroup(se,i.length/3-se,1)}function ee(se,J){let me=se.length;for(;--me>=0;){const xe=me;let de=me-1;de<0&&(de=se.length-1);for(let Re=0,Le=u+p*2;Re<Le;Re++){const we=k*Re,je=k*(Re+1),Ge=J+xe+we,C=J+de+we,S=J+de+je,Y=J+xe+je;Me(Ge,C,S,Y)}}}function Ee(se,J,me){c.push(se),c.push(J),c.push(me)}function ve(se,J,me){he(se),he(J),he(me);const xe=i.length/3,de=y.generateTopUV(n,i,xe-3,xe-2,xe-1);Te(de[0]),Te(de[1]),Te(de[2])}function Me(se,J,me,xe){he(se),he(J),he(xe),he(J),he(me),he(xe);const de=i.length/3,Re=y.generateSideWallUV(n,i,de-6,de-3,de-2,de-1);Te(Re[0]),Te(Re[1]),Te(Re[3]),Te(Re[1]),Te(Re[2]),Te(Re[3])}function he(se){i.push(c[se*3+0]),i.push(c[se*3+1]),i.push(c[se*3+2])}function Te(se){r.push(se.x),r.push(se.y)}}}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Im(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new zl[i.type]().fromJSON(i)),new pa(n,e.options)}}const Dm={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new pe(r,o),new pe(a,c),new pe(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],m=e[i*3+1],_=e[i*3+2],f=e[r*3],p=e[r*3+1],b=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new pe(o,1-c),new pe(l,1-h),new pe(d,1-_),new pe(f,1-b)]:[new pe(a,1-c),new pe(u,1-h),new pe(m,1-_),new pe(p,1-b)]}};function Im(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class at extends dt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new I,d=new I,m=[],_=[],f=[],p=[];for(let b=0;b<=n;b++){const y=[],g=b/n;let v=0;b==0&&o==0?v=.5/t:b==n&&c==Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){const w=M/t;h.x=-e*Math.cos(i+w*r)*Math.sin(o+g*a),h.y=e*Math.cos(o+g*a),h.z=e*Math.sin(i+w*r)*Math.sin(o+g*a),_.push(h.x,h.y,h.z),d.copy(h).normalize(),f.push(d.x,d.y,d.z),p.push(w+v,1-g),y.push(l++)}u.push(y)}for(let b=0;b<n;b++)for(let y=0;y<t;y++){const g=u[b][y+1],v=u[b][y],M=u[b+1][y],w=u[b+1][y+1];(b!==0||o>0)&&m.push(g,v,w),(b!==n-1||c<Math.PI)&&m.push(v,M,w)}this.setIndex(m),this.setAttribute("position",new _t(_,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(p,2))}static fromJSON(e){return new at(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class zm extends dt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,i=new I,r=new I;if(e.index!==null){const o=e.attributes.position,a=e.index;let c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,u=c.length;l<u;++l){const h=c[l],d=h.start,m=h.count;for(let _=d,f=d+m;_<f;_+=3)for(let p=0;p<3;p++){const b=a.getX(_+p),y=a.getX(_+(p+1)%3);i.fromBufferAttribute(o,b),r.fromBufferAttribute(o,y),Vo(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){const u=3*a+l,h=3*a+(l+1)%3;i.fromBufferAttribute(o,u),r.fromBufferAttribute(o,h),Vo(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new _t(t,3))}}}function Vo(s,e,t){const n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}class $i extends Tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sa,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fn extends Tn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new He(16777215),this.specular=new He(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sa,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const kr={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Fm{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const m=l[h],_=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null}}}const Om=new Fm;class jr{constructor(e){this.manager=e!==void 0?e:Om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}const fn={};class Nm extends Error{constructor(e,t){super(e),this.response=t}}class Um extends jr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=kr.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(fn[e]!==void 0){fn[e].push({onLoad:t,onProgress:n,onError:i});return}fn[e]=[],fn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=fn[e],h=l.body.getReader(),d=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),m=d?parseInt(d):0,_=m!==0;let f=0;const p=new ReadableStream({start(b){y();function y(){h.read().then(({done:g,value:v})=>{if(g)b.close();else{f+=v.byteLength;const M=new ProgressEvent("progress",{lengthComputable:_,loaded:f,total:m});for(let w=0,L=u.length;w<L;w++){const x=u[w];x.onProgress&&x.onProgress(M)}b.enqueue(v),y()}})}}});return new Response(p)}else throw new Nm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,m=new TextDecoder(d);return l.arrayBuffer().then(_=>m.decode(_))}}}).then(l=>{kr.add(e,l);const u=fn[e];delete fn[e];for(let h=0,d=u.length;h<d;h++){const m=u[h];m.onLoad&&m.onLoad(l)}}).catch(l=>{const u=fn[e];if(u===void 0)throw this.manager.itemError(e),l;delete fn[e];for(let h=0,d=u.length;h<d;h++){const m=u[h];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class km extends jr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=kr.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Wi("img");function c(){u(),kr.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class wt extends jr{constructor(e){super(e)}load(e,t,n,i){const r=new Ut,o=new km(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class $r extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class Bm extends $r{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DefaultUp),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Os=new lt,Ho=new I,Wo=new I;class Ul{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ca,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ho.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ho),Wo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wo),t.updateMatrixWorld(),Os.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Os),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Os)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const qo=new lt,Di=new I,Ns=new I;class Gm extends Ul{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Di.setFromMatrixPosition(e.matrixWorld),n.position.copy(Di),Ns.copy(n.position),Ns.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ns),n.updateMatrixWorld(),i.makeTranslation(-Di.x,-Di.y,-Di.z),qo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qo)}}class ki extends $r{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Gm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Vm extends Ul{constructor(){super(new El(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hm extends $r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DefaultUp),this.updateMatrix(),this.target=new vt,this.shadow=new Vm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Yr extends $r{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Wm extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class ma{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Xo(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Xo();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Xo(){return(typeof performance>"u"?Date:performance).now()}class ea extends Qp{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}class Zr{constructor(e,t,n=0,i=1/0){this.ray=new Gr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return ta(e,this,n,t),n.sort(jo),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)ta(e[i],this,n,t);return n.sort(jo),n}}function jo(s,e){return s.distance-e.distance}function ta(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){const i=s.children;for(let r=0,o=i.length;r<o;r++)ta(i[r],e,t,!0)}}class $o{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(xt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Yo=new I,Er=new I;class qm{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Yo.subVectors(e,this.start),Er.subVectors(this.end,this.start);const n=Er.dot(Er);let r=Er.dot(Yo)/n;return t&&(r=xt(r,0,1)),r}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class Xm{constructor(){this.type="ShapePath",this.color=new He,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Js,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(b){const y=[];for(let g=0,v=b.length;g<v;g++){const M=b[g],w=new zr;w.curves=M.curves,y.push(w)}return y}function n(b,y){const g=y.length;let v=!1;for(let M=g-1,w=0;w<g;M=w++){let L=y[M],x=y[w],E=x.x-L.x,A=x.y-L.y;if(Math.abs(A)>Number.EPSILON){if(A<0&&(L=y[w],E=-E,x=y[M],A=-A),b.y<L.y||b.y>x.y)continue;if(b.y===L.y){if(b.x===L.x)return!0}else{const F=A*(b.x-L.x)-E*(b.y-L.y);if(F===0)return!0;if(F<0)continue;v=!v}}else{if(b.y!==L.y)continue;if(x.x<=b.x&&b.x<=L.x||L.x<=b.x&&b.x<=x.x)return!0}}return v}const i=xi.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c;const l=[];if(r.length===1)return a=r[0],c=new zr,c.curves=a.curves,l.push(c),l;let u=!i(r[0].getPoints());u=e?!u:u;const h=[],d=[];let m=[],_=0,f;d[_]=void 0,m[_]=[];for(let b=0,y=r.length;b<y;b++)a=r[b],f=a.getPoints(),o=i(f),o=e?!o:o,o?(!u&&d[_]&&_++,d[_]={s:new zr,p:f},d[_].s.curves=a.curves,u&&_++,m[_]=[]):m[_].push({h:a,p:f[0]});if(!d[0])return t(r);if(d.length>1){let b=!1,y=0;for(let g=0,v=d.length;g<v;g++)h[g]=[];for(let g=0,v=d.length;g<v;g++){const M=m[g];for(let w=0;w<M.length;w++){const L=M[w];let x=!0;for(let E=0;E<d.length;E++)n(L.p,d[E].p)&&(g!==E&&y++,x?(x=!1,h[E].push(L)):b=!0);x&&h[g].push(L)}}y>0&&b===!1&&(m=h)}let p;for(let b=0,y=d.length;b<y;b++){c=d[b].s,l.push(c),p=m[b];for(let g=0,v=p.length;g<v;g++)c.holes.push(p[g].h)}return l}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ia}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ia);const Zo=new En,Tr=new I;class kl extends Wm{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new _t(e,3)),this.setAttribute("uv",new _t(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new ea(t,6,1);return this.setAttribute("instanceStart",new Sn(n,3,0)),this.setAttribute("instanceEnd",new Sn(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new ea(t,6,1);return this.setAttribute("instanceColorStart",new Sn(n,3,0)),this.setAttribute("instanceColorEnd",new Sn(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new zm(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Zo.setFromBufferAttribute(t),this.boundingBox.union(Zo))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Tr.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Tr)),Tr.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Tr));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}_e.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new pe(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};kt.line={uniforms:la.merge([_e.common,_e.fog,_e.line]),vertexShader:`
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
		`};class Bl extends en{constructor(e){super({type:"LineMaterial",uniforms:la.clone(kt.line.uniforms),vertexShader:kt.line.vertexShader,fragmentShader:kt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(t){this.uniforms.diffuse.value=t}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(t){this.uniforms.linewidth.value=t}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(t){!!t!="USE_DASH"in this.defines&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(t){this.uniforms.dashScale.value=t}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(t){this.uniforms.dashSize.value=t}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(t){this.uniforms.dashOffset.value=t}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(t){this.uniforms.gapSize.value=t}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(t){this.uniforms.opacity.value=t}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(t){this.uniforms.resolution.value.copy(t)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(t){!!t!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}const Jo=new I,Ko=new I,Et=new Qe,Tt=new Qe,tn=new Qe,Us=new I,ks=new lt,At=new qm,Qo=new I,Ar=new En,Cr=new $n,nn=new Qe;let sn,Bn;function el(s,e,t){return nn.set(0,0,-e,1).applyMatrix4(s.projectionMatrix),nn.multiplyScalar(1/nn.w),nn.x=Bn/t.width,nn.y=Bn/t.height,nn.applyMatrix4(s.projectionMatrixInverse),nn.multiplyScalar(1/nn.w),Math.abs(Math.max(nn.x,nn.y))}function jm(s,e){const t=s.matrixWorld,n=s.geometry,i=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,i.count);for(let a=0,c=o;a<c;a++){At.start.fromBufferAttribute(i,a),At.end.fromBufferAttribute(r,a),At.applyMatrix4(t);const l=new I,u=new I;sn.distanceSqToSegment(At.start,At.end,u,l),u.distanceTo(l)<Bn*.5&&e.push({point:u,pointOnLine:l,distance:sn.origin.distanceTo(u),object:s,face:null,faceIndex:a,uv:null,uv2:null})}}function $m(s,e,t){const n=e.projectionMatrix,r=s.material.resolution,o=s.matrixWorld,a=s.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,u=Math.min(a.instanceCount,c.count),h=-e.near;sn.at(1,tn),tn.w=1,tn.applyMatrix4(e.matrixWorldInverse),tn.applyMatrix4(n),tn.multiplyScalar(1/tn.w),tn.x*=r.x/2,tn.y*=r.y/2,tn.z=0,Us.copy(tn),ks.multiplyMatrices(e.matrixWorldInverse,o);for(let d=0,m=u;d<m;d++){if(Et.fromBufferAttribute(c,d),Tt.fromBufferAttribute(l,d),Et.w=1,Tt.w=1,Et.applyMatrix4(ks),Tt.applyMatrix4(ks),Et.z>h&&Tt.z>h)continue;if(Et.z>h){const g=Et.z-Tt.z,v=(Et.z-h)/g;Et.lerp(Tt,v)}else if(Tt.z>h){const g=Tt.z-Et.z,v=(Tt.z-h)/g;Tt.lerp(Et,v)}Et.applyMatrix4(n),Tt.applyMatrix4(n),Et.multiplyScalar(1/Et.w),Tt.multiplyScalar(1/Tt.w),Et.x*=r.x/2,Et.y*=r.y/2,Tt.x*=r.x/2,Tt.y*=r.y/2,At.start.copy(Et),At.start.z=0,At.end.copy(Tt),At.end.z=0;const f=At.closestPointToPointParameter(Us,!0);At.at(f,Qo);const p=Qc.lerp(Et.z,Tt.z,f),b=p>=-1&&p<=1,y=Us.distanceTo(Qo)<Bn*.5;if(b&&y){At.start.fromBufferAttribute(c,d),At.end.fromBufferAttribute(l,d),At.start.applyMatrix4(o),At.end.applyMatrix4(o);const g=new I,v=new I;sn.distanceSqToSegment(At.start,At.end,v,g),t.push({point:v,pointOnLine:g,distance:sn.origin.distanceTo(v),object:s,face:null,faceIndex:d,uv:null,uv2:null})}}}class Ym extends Xe{constructor(e=new kl,t=new Bl({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let o=0,a=0,c=t.count;o<c;o++,a+=2)Jo.fromBufferAttribute(t,o),Ko.fromBufferAttribute(n,o),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+Jo.distanceTo(Ko);const r=new ea(i,2,1);return e.setAttribute("instanceDistanceStart",new Sn(r,1,0)),e.setAttribute("instanceDistanceEnd",new Sn(r,1,1)),this}raycast(e,t){const n=this.material.worldUnits,i=e.camera;i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;sn=e.ray;const o=this.matrixWorld,a=this.geometry,c=this.material;Bn=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Cr.copy(a.boundingSphere).applyMatrix4(o);let l;if(n)l=Bn*.5;else{const h=Math.max(i.near,Cr.distanceToPoint(sn.origin));l=el(i,h,c.resolution)}if(Cr.radius+=l,sn.intersectsSphere(Cr)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Ar.copy(a.boundingBox).applyMatrix4(o);let u;if(n)u=Bn*.5;else{const h=Math.max(i.near,Ar.distanceToPoint(sn.origin));u=el(i,h,c.resolution)}Ar.expandByScalar(u),sn.intersectsBox(Ar)!==!1&&(n?jm(this,t):$m(this,i,t))}}const tl={pons22:["Pons et al. (2022)","Hindered trench migration due to slab steepening controls the formation of the Central Andes","10.1029/2022JB025229"],pons23:["Pons et al. (2023)","Localization of deformation in a non-collisional subduction orogen: Sierras Pampeanas, Argentina","10.1029/2023TC007765"],piceda:["Rodriguez Piceda et al. (2022)","Controls of the lithospheric thermal field: the southern Central Andes","10.2113/2022/2237272"],liu:["Liu et al. (2022)","Controls of the foreland deformation pattern in the orogen–foreland shortening system","10.1029/2021TC007121"],yuan:["Yuan et al. (2024)","Coordination between deformation, precipitation, and erosion during orogenic growth","10.1038/s41467-024-54690-4"],volcanic:["Li et al. (2026)","Intraplate volcanism driven by slab–plume interaction: Eifel, Massif Central and Hainan","10.1029/2025JB032799"],reefs:["Lei et al. (2026)","Geodynamic controls on the habitable basement of shallow coral reefs at rifted continental margins","10.1016/j.epsl.2026.120073"],inheritance:["Li et al. (2026)","The impact of orogenic inheritance on rifted margin formation","10.1029/2025TC009156"],active:["Koptev et al. (2026)","Numerical modeling of purely active (plume-produced) continental rifting and break-up","10.1029/2025JB033048"],sharma:["Sharma et al. (2026)","Subduction dynamics driven by crustal heterogeneities in the subducting plate","10.3389/feart.2026.1843183"],global:["Roy et al. (2025)","Lowermost mantle flow at thermochemical piles constrained by shear wave anisotropy: global simulations","10.1029/2025GC012510"],anisotropy:["Roy et al. (2025)","Modeling anisotropic signature of slab-induced mantle plumes from thermochemical piles","10.1029/2024GL113299"],temperature:["Steinberger et al. (2025)","Why are plume excess temperatures much less than the temperature drop across the lowermost-mantle thermal boundary layer?","10.1029/2024JB030111"]},Rn=[{name:"Mount Etna · Sicily, Italy",lon:15,lat:37.75,kind:"Regional modelling",papers:[],video:{id:"ZRXG1nGyR-E",title:"Etna flank collapse and strain localisation"},note:"Numerical modelling of volcanic flank collapse and strain localisation. Explore the simulation in the linked video."},{name:"Central Andes · Altiplano–Puna",lon:-67,lat:-22,kind:"Regional study & model comparisons",papers:["pons22","liu","yuan"],video:{id:"bgVbXprFRz0",title:"Flat slab subduction in Central Andes"},note:"Subduction and orogenic growth; foreland deformation and coupled rainfall–erosion comparisons."},{name:"Sierras Pampeanas · Argentina",lon:-66,lat:-31,kind:"Regional study & model application",papers:["pons23","liu"],note:"Broken foreland, flat-slab subduction and inherited plate strength."},{name:"Southern Central Andes",lon:-70,lat:-35,kind:"Regional study",papers:["piceda"],note:"Lithospheric thermal model spanning 29–39°S. The marker represents the broader study region."},{name:"Colorado Plateau & southern Rockies",lon:-108,lat:38,kind:"Model application",papers:["liu"],note:"Comparison with Laramide foreland deformation; see discussion section 4.3."},{name:"Eifel · Germany",lon:6.8,lat:50.2,kind:"Model application",papers:["volcanic"],note:"Application of slab–plume interaction models to intraplate volcanism."},{name:"Massif Central · France",lon:3,lat:45.5,kind:"Model application",papers:["volcanic"],note:"Application of slab–plume interaction models to intraplate volcanism."},{name:"Hainan · China",lon:110,lat:19.5,kind:"Model application",papers:["volcanic"],note:"Application of slab–plume interaction models to intraplate volcanism."},{name:"Himalayas",lon:84,lat:28,kind:"Natural comparison",papers:["yuan"],note:"Comparison of coupled deformation, precipitation and erosion models with mountain-belt observations."},{name:"Southern Alps · New Zealand",lon:170.5,lat:-43.5,kind:"Natural comparison",papers:["yuan"],note:"Comparison with the interaction of mountain growth, rainfall and erosion."},{name:"South China Sea",lon:114,lat:16,kind:"Natural analogue",papers:["reefs"],note:"Wide-rift example used to interpret habitable basement for shallow coral reefs; not a site-specific reef prediction."},{name:"Red Sea",lon:38,lat:21,kind:"Natural analogue",papers:["reefs"],note:"Narrow-rift example in the coral-reef basement study; not a site-specific reef prediction."}],Zm=[["global","Global mantle model"],["anisotropy","Conceptual deep-mantle model"],["temperature","Global and conceptual plume models"],["inheritance","Conceptual shortening–rifting models"],["active","Conceptual plume-driven rifting models"],["sharma","Conceptual subduction models with natural comparisons"]],Jm={pons22:{count:12,format:"MP4",url:"https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2022JB025229"},yuan:{count:6,format:"AVI",url:"https://www.nature.com/articles/s41467-024-54690-4"},volcanic:{count:3,format:"MP4",url:"https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025JB032799"},inheritance:{count:3,format:"MP4",url:"https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025TC009156"}},rn="/website_MP/";function Bi(s,e,t){const n=(90-e)*Math.PI/180,i=(s+180)*Math.PI/180;return new I(-t*Math.sin(n)*Math.cos(i),t*Math.cos(n),t*Math.sin(n)*Math.sin(i))}function nl(s,e,t,n,i){const r=[[0,0],[.004,.012],[.011,.035],[.016,.048],[.017,.055],[.014,.064],[.008,.07],[0,.073]],o=new fa(r.map(([c,l])=>new pe(c*s,l*s)),20),a=new Xe(o,new Nt({color:e,transparent:!0,opacity:.65,depthWrite:!1}));return a.position.copy(Bi(t,n,i)),a.quaternion.setFromUnitVectors(new I(0,1,0),a.position.clone().normalize()),a}function ga(s,e,t,{researchEnabled:n=!1,atmosphereEnabled:i=!0,detailHost:r=null,onSelect:o=()=>{}}={}){const a=new jt;s.add(a);let c=!0;const l=new AbortController,u=new wt().load(`${rn}Texture_planets/Earth-clouds.png`),h=new Xe(new at(e*1.075,64,32),new Fn({map:u,transparent:!0,opacity:.45,depthWrite:!1}));h.visible=i,a.add(h);const d=new Xe(new at(e*1.12,48,24),new en({vertexShader:"varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n; varying vec3 v; void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),3.);gl_FragColor=vec4(.18,.55,1.,rim*.45);}",transparent:!0,depthWrite:!1,side:mt,blending:gn}));d.visible=i,a.add(d);const m=new jt;m.visible=!1,a.add(m);const _={subduction:!0,transform:!0,divergent:!0,convergent:!0},f=new jt;f.visible=!1,a.add(f);const p=new jt;p.visible=n,a.add(p);const b=Rn.map((R,k)=>{const $=nl(e,R.kind.startsWith("Regional")?16765286:14263807,R.lon,R.lat,e*1.004);return $.userData.region=k,p.add($),$}),y=new jt;y.visible=!!r,a.add(y);const g={"Invited talk":16745415,Conference:4446704,Teaching:8449433},v=r?Ki.map(R=>{const k=nl(e*.85,g[R.type],R.lon,R.lat,e*1.004);return y.add(k),k}):[];let M="research";const w=R=>R.startsWith("https://")?R:`${rn}${R}`,L=R=>`<ul>${R.map(([k,$])=>`<li><a href="${w($)}" target="_blank" rel="noopener noreferrer">${k} ↗</a></li>`).join("")}</ul>`;function x(R){M="event",A.querySelector(".global-paper-list").hidden=!0;const k=Ki[R];t.querySelector("[data-event]").value=String(R),o(),A.querySelector(".research-detail").innerHTML=`<h4>${k.city}</h4><p><strong>${k.type} · ${k.date}</strong></p><h4>${k.title}</h4><figure class="earth-event-photo"><a href="${w(k.image)}" target="_blank" rel="noopener noreferrer" aria-label="Enlarge event image"><img src="${w(k.image)}" alt="${k.title}" loading="lazy"></a><figcaption>${k.credit}</figcaption></figure><p>${k.text}</p>${L(k.links)}${k.upcoming?`<hr><h4>${k.upcoming.title}</h4><p>${k.upcoming.text}</p>${L(k.upcoming.links)}`:""}`,v.forEach(($,V)=>$.scale.setScalar(V===R?1.6:1)),b.forEach($=>$.scale.setScalar(1))}const E=R=>{const[k,$,V]=tl[R],q=Jm[R];return`<li><a href="https://doi.org/${V}" target="_blank" rel="noopener">${k} — ${$} ↗</a>${q?`<p><a href="${q.url}" target="_blank" rel="noopener">▶ ${q.count} supplementary movies (${q.format}) · publisher ↗</a><small>Open the article’s Supplementary / Supporting Information section. These are the paper’s model experiments, not necessarily site-specific simulations.</small></p>`:""}</li>`};t.innerHTML=`<h3>Map overlays</h3>
      <label><input type="checkbox" data-layer="air" ${i?"checked":""}> Clouds & atmosphere</label>
      <label><input type="checkbox" data-layer="plates"> Plate boundaries</label>
      <div class="plate-legend" role="group" aria-label="Plate boundary types" hidden>
        <label><input type="checkbox" data-boundary="subduction" checked><span style="color:#ff6b6b">━</span> Subduction zones</label>
        <label><input type="checkbox" data-boundary="transform" checked><span style="color:#ffd166">━</span> Transform faults</label>
        <label><input type="checkbox" data-boundary="divergent" checked><span style="color:#55e7ff">━</span> Spreading ridges &amp; rifts</label>
        <label><input type="checkbox" data-boundary="convergent" checked><span style="color:#ffac70">━</span> Other convergent boundaries</label>
      </div>
      <label><input type="checkbox" data-layer="quakes"> Earthquakes · M4.5+, 30 days</label>
      <h3>Explore my work</h3><label><input type="checkbox" data-layer="sites" ${n?"checked":""}> Research locations</label>
      ${r?`<label><input type="checkbox" data-layer="events" checked> Talks, conferences & teaching</label><div class="science-events"><p><span style="color:#ff83c7">● Invited talks</span> · <span style="color:#43d9f0">● Conferences</span> · <span style="color:#80ed99">● Teaching</span></p><label>Event city <select data-event>${Ki.map((R,k)=>`<option value="${k}">${R.city}</option>`).join("")}</select></label><button type="button" data-open-event>Open event details</button><small>City-centre markers. Nearby cities may overlap: use the list to select Berlin or Potsdam.</small></div>`:""}

      <p class="science-status" role="status"></p>
      <div class="science-sites" ${n?"":"hidden"}>
        <p class="layer-hint">${Rn.length} locations · ${Object.keys(tl).length} papers</p>
        <label>Research region <select data-region>${Rn.map((R,k)=>`<option value="${k}">${R.name}</option>`).join("")}</select></label>
        <div class="research-detail" aria-live="polite"></div>
        <details class="layer-help"><summary>About these markers</summary><small>Approximate region centres, not simulation domains or fieldwork sites. Gold: regional studies. Purple: model applications or natural comparisons.</small></details>
        <details class="global-paper-list"><summary>Global & process models · 6 papers</summary><ul>${Zm.map(([R,k])=>E(R).replace("</li>",`<small>${k} · no unique surface location</small></li>`)).join("")}</ul></details>
      </div>
      <details class="layer-help"><summary>Data sources & credits</summary><small>Cloud animation and relief are illustrative, not live weather. <a href="https://github.com/mrdoob/three.js/tree/master/examples/textures/planets" target="_blank" rel="noopener">Cloud texture: Three.js examples</a>. Boundaries: <a href="https://github.com/fraxen/tectonicplates" target="_blank" rel="noopener">PB2002, Bird (2003); H. Ahlenius/Nordpil, ODC-By</a>. Earthquakes: <a href="https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php" target="_blank" rel="noopener">USGS past 30 days</a>, fetched on request; dots show epicentres, not depth or rupture size.</small></details>`;const A=r||t;if(r){r.append(t.querySelector(".research-detail")),r.append(t.querySelector(".global-paper-list"));const R=document.createElement("button");R.type="button",R.textContent="Open papers & videos",R.onclick=()=>P(Number(t.querySelector("[data-region]").value)),t.querySelector(".science-sites").append(R)}const F=t.querySelector(".science-status"),N={plates:!1,quakes:!1};r&&(t.querySelector("[data-event]").onchange=R=>x(Number(R.target.value)),t.querySelector("[data-open-event]").onclick=()=>x(Number(t.querySelector("[data-event]").value)));function P(R=0,k=!0){M="research",A.querySelector(".global-paper-list").hidden=!1,v.forEach(V=>V.scale.setScalar(1));const $=Rn[R];if(k&&o(),t.querySelector("[data-region]").value=String(R),A.querySelector(".research-detail").innerHTML=`<h4>${$.name}</h4><p>${$.kind} · ${$.note}</p><ul>${$.papers.map(E).join("")}</ul>${$.video?`<div class="research-video-player"></div><p><a href="https://www.youtube.com/watch?v=${$.video.id}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></p>`:""}`,$.video){const V=A.querySelector(".research-video-player"),q=()=>{const j=document.createElement("iframe");j.src=`https://www.youtube-nocookie.com/embed/${$.video.id}?autoplay=1`,j.title=$.video.title,j.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",j.allowFullscreen=!0,V.replaceChildren(j)};{const j=document.createElement("button");j.type="button",j.textContent=`▶ Play ${$.video.title}`,j.onclick=q,V.append(j)}}b.forEach((V,q)=>V.scale.setScalar(q===R?1.6:1))}t.querySelector("[data-region]").onchange=R=>P(Number(R.target.value)),P(0,!1);async function D(R){if(!N[R]){N[R]=!0,F.textContent=`Loading ${R==="plates"?"plate boundaries":"USGS earthquakes"}…`;try{const k=await fetch(R==="plates"?`${rn}data/plate-boundary-steps.json`:"https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_month.geojson",{signal:l.signal});if(!k.ok)throw new Error("Unavailable");const $=await k.json();if(!c)return;if(R==="plates"){const V={SUB:"subduction",OTF:"transform",CTF:"transform",OSR:"divergent",CRB:"divergent",OCB:"convergent",CCB:"convergent"},q={subduction:16739179,transform:16765286,divergent:5629951,convergent:16755824},j=Object.fromEntries(Object.keys(q).map(B=>[B,[]]));for(const B of $.features){const X=j[V[B.properties.STEPCLASS]];if(!X)continue;const ae=B.geometry.coordinates;for(let re=1;re<ae.length;re++)for(const[oe,ee]of[ae[re-1],ae[re]])X.push(...Bi(oe,ee,e*1.07).toArray())}for(const[B,X]of Object.entries(j)){const ae=new kl;ae.setPositions(X);const re=new Bl({color:q[B],linewidth:3}),oe=new Ym(ae,re);oe.userData.boundaryType=B,oe.visible=_[B],oe.onBeforeRender=ee=>ee.getSize(re.resolution),m.add(oe)}F.textContent="PB2002: red subduction; yellow transform faults; cyan ridges and rifts; orange other convergent boundaries."}else{const V=$.features.filter(j=>{var B;return((B=j.geometry)==null?void 0:B.type)==="Point"}).map(j=>Bi(j.geometry.coordinates[0],j.geometry.coordinates[1],e*1.08));f.add(new em(new dt().setFromPoints(V),new Pl({color:16750677,size:4,sizeAttenuation:!1})));const q=new Date($.metadata.generated);F.textContent=`${V.length} M4.5+ earthquakes · USGS rolling 30-day feed ending ${q.toISOString().slice(0,10)}. Retrieved ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC. Reload this view to refresh.`}}catch(k){k.name!=="AbortError"&&(N[R]=!1,F.textContent="This layer could not load. Toggle it off and on to retry; the globe still works.")}}}return t.onchange=R=>{const k=R.target.dataset.boundary;if(Object.hasOwn(_,k)){_[k]=R.target.checked,m.children.filter(q=>q.userData.boundaryType===k).forEach(q=>{q.visible=R.target.checked});return}const $=R.target.dataset.layer,V=R.target.checked;$==="events"&&(y.visible=V,t.querySelector(".science-events").hidden=!V),$==="air"&&(h.visible=V,d.visible=V),$==="plates"&&(m.visible=V,t.querySelector(".plate-legend").hidden=!V,V&&D("plates")),$==="quakes"&&(f.visible=V,V&&D("quakes")),$==="sites"&&(p.visible=V,t.querySelector(".science-sites").hidden=!V,M==="research"&&P(Number(t.querySelector("[data-region]").value),!1))},{alignSurface(R,k,$){const V=R.image;if(!V)return;const q=document.createElement("canvas");q.width=V.width,q.height=V.height;const j=q.getContext("2d",{willReadFrequently:!0});j.drawImage(V,0,0),[...Rn,...r?Ki:[]].forEach((B,X)=>{const ae=Math.min(V.width-1,Math.floor((B.lon+180)/360*V.width)),re=Math.min(V.height-1,Math.floor((90-B.lat)/180*V.height)),oe=j.getImageData(ae,re,1,1).data[0]/255;(X<Rn.length?b[X]:v[X-Rn.length]).position.copy(Bi(B.lon,B.lat,k+$*oe+e*.003))})},sites:[...b.map((R,k)=>({marker:R,openSite:()=>P(k)})),...v.map((R,k)=>({marker:R,openSite:()=>x(k)}))],openSite:P,stopMedia(){M==="research"&&P(Number(t.querySelector("[data-region]").value),!1)},update(R){h.rotation.y+=R*.025},dispose(){c=!1,l.abort(),s.remove(a),a.traverse(R=>{var k,$;(k=R.geometry)==null||k.dispose(),($=R.material)==null||$.dispose()}),u.dispose(),t.remove()}}}function Km(s,e){const t=document.activeElement,n=document.createElement("dialog");n.className="science-image-viewer",n.setAttribute("aria-label",e),n.innerHTML=`<header><h2></h2><button type="button" data-close aria-label="Close enlarged image">Close ×</button></header>
      <nav aria-label="Image zoom controls"><button type="button" data-minus aria-label="Zoom out">−</button><output aria-live="polite">100%</output><button type="button" data-plus aria-label="Zoom in">+</button><button type="button" data-fit>Fit image</button><a target="_blank" rel="noopener">Open original ↗</a></nav>
      <p>Zoom in, then scroll horizontally or vertically to explore. Press Escape to close.</p>
      <div class="science-image-scroll"><img></div>`,n.querySelector("h2").textContent=e;const i=n.querySelector("img");i.src=s,i.alt=e,n.querySelector("a").href=s;let r=1;const o=()=>{i.style.width=`${r*100}%`,n.querySelector("output").textContent=`${Math.round(r*100)}%`,n.querySelector("[data-minus]").disabled=r<=1,n.querySelector("[data-plus]").disabled=r>=4};n.querySelector("[data-minus]").onclick=()=>{r=Math.max(1,r-.5),o()},n.querySelector("[data-plus]").onclick=()=>{r=Math.min(4,r+.5),o()},n.querySelector("[data-fit]").onclick=()=>{r=1,o(),n.querySelector(".science-image-scroll").scrollTo(0,0)};const a=()=>{n.close(),n.remove(),t!=null&&t.isConnected&&t.focus()};return n.querySelector("[data-close]").onclick=a,n.addEventListener("cancel",c=>{c.preventDefault(),a()}),document.body.append(n),o(),n.showModal(),a}function Gl(s,e,t){let n=null;const i=new jt;s.add(i);const r=new Xe(new at(e*.035,12,8),new Nt({color:16765286}));r.position.copy(Bi(194.6,.5,e*1.035)),i.add(r),r.visible=!1;const o=new en({uniforms:{opacity:{value:.85},time:{value:0}},transparent:!0,depthWrite:!1,vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p; uniform float opacity; uniform float time;
        void main(){vec3 n=normalize(p);float lon=atan(n.z,n.x);float lat=asin(n.y);
        float bands=sin(lat*22.+sin(lon*4.+time)*1.2+sin(lon*9.-lat*7.)*.4);
        float fine=sin(lon*35.+lat*31.+bands)*sin(lat*47.-lon*17.);
        vec3 c=mix(vec3(.64,.46,.24),vec3(1.,.91,.68),.55+.19*bands+.06*fine);
        gl_FragColor=vec4(c,opacity);}`}),a=new Xe(new at(e*1.055,64,32),o);i.add(a),a.visible=!1;const c=new Xe(new at(e*1.12,48,24),new en({vertexShader:"varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n; varying vec3 v; void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),3.);gl_FragColor=vec4(1.,.68,.25,rim*.55);}",transparent:!0,depthWrite:!1,side:mt,blending:gn}));i.add(c),c.visible=!1,t.innerHTML=`<h3>Venus layers</h3>
    <label><input type="checkbox" data-venus="air"> Atmospheric glow</label>
    <label><input type="checkbox" data-venus="clouds"> Moving cloud cover</label>
    <label>Cloud opacity <input type="range" data-opacity min="0" max="1" step="0.05" value="0.85"></label>
    <small>Clouds and atmospheric glow are illustrative. Lower opacity reveals the radar-derived surface; this is a cutaway effect, not a visible-light view through Venus’s clouds. Animation speed is exaggerated.</small>
    <details class="venus-geology"><summary>Geological mapping · tesserae, rifts & ridges</summary>
      <a href="${rn}img/venus-geological-map.png" target="_blank" rel="noopener"><img src="${rn}img/venus-geological-map.png" alt="Venus geological map: green tesserae, red rifts and blue wrinkle ridges over grayscale planetary radius" loading="lazy"></a>
      <button type="button" data-enlarge-map>⤢ Enlarge geological map</button>
      <p><span style="color:#42d987">Green: tesserae</span> · <span style="color:#ff7979">Red: rifts</span> · <span style="color:#8da8ff">Blue: wrinkle ridges</span>.</p>
      <small>Supplied geological compilation. Map credits: Ivanov & Head (1996), Price (2006), Bilotti & Suppe (1999). Grayscale: planetary radius, 6042–6064 km. Mollweide equal-area projection centred at 120°E; retained in its original projection. Click the map to open the full-resolution image and legend.</small>
    </details>
    <label><input type="checkbox" data-venus="site"> Maat Mons · gold marker</label>
    <p><a href="${rn}files/research.html" target="_blank" rel="noopener">Explore my Venus research ↗</a></p>
    <p><a href="${rn}img/Maat_mons_3d_2.png" target="_blank" rel="noopener">View Maat Mons visualisation ↗</a></p>
    <small>Marker: 0.5°N, 194.6°E · <a href="https://planetarynames.wr.usgs.gov/Feature/3550" target="_blank" rel="noopener">IAU / USGS Gazetteer</a>. Approximate location; clouds may obscure the surface marker.</small>`;const l=(h,d)=>{n==null||n(),n=Km(h,d)};t.querySelector("[data-enlarge-map]").onclick=()=>l(`${rn}img/venus-geological-map.png`,"Venus geological map"),t.querySelector(".venus-geology a").onclick=h=>{h.preventDefault(),l(`${rn}img/venus-geological-map.png`,"Venus geological map")};const u=t.querySelector('a[href$="Maat_mons_3d_2.png"]');return u.onclick=h=>{h.preventDefault(),l(u.href,"Maat Mons visualisation")},t.onchange=h=>{const d=h.target.dataset.venus;d==="air"&&(c.visible=h.target.checked),d==="clouds"&&(a.visible=h.target.checked),d==="site"&&(r.visible=h.target.checked)},t.querySelector("[data-opacity]").oninput=h=>{o.uniforms.opacity.value=Number(h.target.value)},{marker:r,openSite(){l(`${rn}img/Maat_mons_3d_2.png`,"Maat Mons visualisation")},update(h){a.rotation.y-=h*.035,o.uniforms.time.value+=h*.08},dispose(){n==null||n(),s.remove(i),i.traverse(h=>{var d,m;(d=h.geometry)==null||d.dispose(),(m=h.material)==null||m.dispose()}),t.remove()}}}const Lr=[{id:"ZRXG1nGyR-E",title:"Etna Flank collapse, and strain localisation modelling",category:"Earth"},{id:"_9DdnCVL5is",title:"EGU2026: Earth-Rodinia 1Ga, Continents 2GPa, Mantle C20MPa, Fcoef 0.03, no plate boundaries",category:"Earth"},{id:"KOau3vXb5KE",title:"EGU2026: Earth-Rodinia 1Ga, Continents 2GPa, Mantle C20MPa, Fcoef0.03",category:"Earth"},{id:"PgrQWbndY54",title:"EGU2026: Earth-Rodinia 1Ga, Continents 2GPa, Mantle C20MPa, Fcoef 0.05 (150My) to 0.03 (250My)",category:"Earth"},{id:"aYYamgdyR_4",title:"EGU2025 : Venus, Mantle C10MPa f05",category:"Venus"},{id:"qflNj0xXz9Q",title:"EGU2025 : Venus, Mantle C10MPa f01",category:"Venus"},{id:"e8Qx6NY4p9A",title:"EGU2025 : Venus, Mantle C10MPa f05 to f01 using strain rate weakening",category:"Venus"},{id:"cXiRSqr6X_I",title:"EGU2025 : Rodinia, continents 2GPa, Mantle C10MPa f005",category:"Earth"},{id:"Jy9A1wQAeO0",title:"EGU2025 : Rodinia, continents 2GPa, Mantle C20MPa f003",category:"Earth"},{id:"rlSMXNBrF5w",title:"Geodynamic World Builder logo built with Gplates and the Geodynamic World Builder",category:"Methods"},{id:"PfKEuJMkuV8",title:"Shrinking spherical shell with global ref level 1, timestep between refinement = 0 Normal projection",category:"Methods"},{id:"xMQs2K0hdZ8",title:"Shrinking spherical shell with global refinement level 1, timestep between refinement = 0",category:"Methods"},{id:"rXHt5qS6Vww",title:"Shrinking spherical shell with global refinement level 0",category:"Methods"},{id:"b1IzhLPSi9w",title:"Shrinking spherical shell with global refinement level 2",category:"Methods"},{id:"P2cjp4ToBVw",title:"Shrinking spherical shell",category:"Methods"},{id:"8ibbW8hDjAs",title:"Rodinia, continents 2GPa, Mantle C10MPa f005 LR",category:"Earth"},{id:"eszdcOUHwbY",title:"Rodinia 1Ga, continents 2GPa, Mantle C20MPa f003 LR",category:"Earth"},{id:"_6RaNKX4Dss",title:"Pokescape - ASPECT geodynamics",category:"Methods"},{id:"DCoZ0RLmczw",title:"flat subduction",category:"Earth"},{id:"7YxtL2Dl9H0",title:"Mantle subduction",category:"Earth"},{id:"8XRO73jUUy4",title:"Normal subduction",category:"Earth"},{id:"75qr-J6KyNs",title:"Climatic subduction model",category:"Earth"},{id:"bgVbXprFRz0",title:"Flat slab subduction in Central Andes",category:"Earth"},{id:"NUZhV8nhkvA",title:"Coupled surface processes and self-consistent subduction",category:"Earth"},{id:"s8XwowwDJr8",title:"Drunken sailor",category:"Other"},{id:"hIgAxBFkrts",title:"Madam Tussauds Museum - Amsterdam",category:"Other"},{id:"JYl-j9DUfiE",title:"Travel - Amsterdam",category:"Other"},{id:"wBZcnemYp-k",title:"Plateau de Gergovie",category:"Field trips"},{id:"fPLnFZ_Xqtg",title:"Boudes - Cheminées des Fées",category:"Field trips"},{id:"EJ6xAQKMwWU",title:"Vichy & Cusset 2018",category:"Other"},{id:"-eZpdjp-VLI",title:"Anomalie magnetique en Asie",category:"Earth"},{id:"gasdl6VX7Ek",title:"Un océan entre la Sibérie et la Mongolie",category:"Earth"},{id:"hX81h_6T3p0",title:"After effect - doigts lasers",category:"Other"},{id:"1_3yzDBp9-E",title:"Dynamique de la terre",category:"Earth"},{id:"6_GMBzJM8jg",title:"Subduction experiment",category:"Earth"},{id:"k3LB0-cpJAc",title:"Dingle peninsula summer 2014",category:"Field trips"},{id:"Q__IvmhkFFo",title:"Isle of Mull UCC Geology 2014",category:"Field trips"},{id:"yp0Bpf8drek",title:"Ballades Géologiques compilées 1 2012",category:"Field trips"},{id:"_Tu1mqJ0pRY",title:"Stage de terrain de Géologie L2 Lille 1 2013",category:"Field trips"}];function na(s="All"){const e=document.activeElement,t=document.createElement("dialog");t.className="research-video-gallery",t.setAttribute("aria-label",s==="All"?"Research video library":`${s} video library`),t.innerHTML=`<header><h2>Video library · ${Lr.length} videos</h2><button type="button" data-close>Close ×</button></header>
 <p>Public channel videos · indexed 9 December 2026. <a href="https://www.youtube.com/@MichaPons/videos" target="_blank" rel="noopener">Latest uploads on YouTube ↗</a></p>
 <div class="video-filters"><label>Search videos <input type="search" placeholder="Search titles…"></label><label>Category <select>${["All","Earth","Venus","Methods","Field trips","Other"].map(u=>`<option>${u}</option>`).join("")}</select></label></div>
 <div class="library-player" hidden></div><p class="video-count" role="status"></p><div class="video-results"></div>`;const n=t.querySelector("select"),i=t.querySelector("input"),r=t.querySelector(".video-results"),o=t.querySelector(".library-player");n.value=s;function a(u){o.replaceChildren(),o.hidden=!1;const h=document.createElement("h3");h.textContent=u.title;const d=document.createElement("iframe");d.src=`https://www.youtube-nocookie.com/embed/${u.id}`,d.title=u.title,d.allow="encrypted-media; picture-in-picture; fullscreen",d.allowFullscreen=!0;const m=document.createElement("a");m.href=`https://www.youtube.com/watch?v=${u.id}`,m.target="_blank",m.rel="noopener",m.textContent="Watch on YouTube ↗";const _=document.createElement("button");_.type="button",_.textContent="Close player",_.onclick=()=>{o.replaceChildren(),o.hidden=!0},o.append(h,d,m,_),o.scrollIntoView({block:"start",behavior:"smooth"})}function c(){const u=Lr.filter(h=>(n.value==="All"||h.category===n.value)&&h.title.toLowerCase().includes(i.value.toLowerCase()));t.querySelector("h2").textContent=n.value==="All"?`Video library · ${Lr.length} videos`:`${n.value} videos`,r.replaceChildren(),t.querySelector(".video-count").textContent=`${u.length} of ${Lr.length} videos`;for(const h of u){const d=document.createElement("article"),m=document.createElement("button");m.type="button",m.setAttribute("aria-label",`Play ${h.title}`);const _=document.createElement("img");_.src=`https://i.ytimg.com/vi/${h.id}/hqdefault.jpg`,_.alt="",_.loading="lazy";const f=document.createElement("span");f.textContent=`▶ ${h.title}`,m.append(_,f),m.onclick=()=>a(h);const p=document.createElement("small");p.textContent=h.category,d.append(m,p),r.append(d)}}i.oninput=c,n.onchange=c;const l=()=>{t.close(),t.remove(),e!=null&&e.isConnected&&e.focus()};return t.querySelector("[data-close]").onclick=l,t.oncancel=u=>{u.preventDefault(),l()},document.body.append(t),c(),t.showModal(),l}const il={type:"change"},Bs={type:"start"},rl={type:"end"};class Jr extends jn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Yn.ROTATE,MIDDLE:Yn.DOLLY,RIGHT:Yn.PAN},this.touches={ONE:Zn.ROTATE,TWO:Zn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(z){z.addEventListener("keydown",je),this._domElementKeyEvents=z},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",je),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(il),n.update(),r=i.NONE},this.update=function(){const z=new I,Q=new qn().setFromUnitVectors(e.up,new I(0,1,0)),Z=Q.clone().invert(),fe=new I,ge=new qn,ye=2*Math.PI;return function(){const Ce=n.object.position;z.copy(Ce).sub(n.target),z.applyQuaternion(Q),a.setFromVector3(z),n.autoRotate&&r===i.NONE&&E(L()),n.enableDamping?(a.theta+=c.theta*n.dampingFactor,a.phi+=c.phi*n.dampingFactor):(a.theta+=c.theta,a.phi+=c.phi);let De=n.minAzimuthAngle,ke=n.maxAzimuthAngle;return isFinite(De)&&isFinite(ke)&&(De<-Math.PI?De+=ye:De>Math.PI&&(De-=ye),ke<-Math.PI?ke+=ye:ke>Math.PI&&(ke-=ye),De<=ke?a.theta=Math.max(De,Math.min(ke,a.theta)):a.theta=a.theta>(De+ke)/2?Math.max(De,a.theta):Math.min(ke,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),a.radius*=l,a.radius=Math.max(n.minDistance,Math.min(n.maxDistance,a.radius)),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),z.setFromSpherical(a),z.applyQuaternion(Z),Ce.copy(n.target).add(z),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),u.set(0,0,0)),l=1,h||fe.distanceToSquared(n.object.position)>o||8*(1-ge.dot(n.object.quaternion))>o?(n.dispatchEvent(il),fe.copy(n.object.position),ge.copy(n.object.quaternion),h=!1,!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",S),n.domElement.removeEventListener("pointerdown",me),n.domElement.removeEventListener("pointercancel",de),n.domElement.removeEventListener("wheel",we),n.domElement.removeEventListener("pointermove",xe),n.domElement.removeEventListener("pointerup",de),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",je),n._domElementKeyEvents=null)};const n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=i.NONE;const o=1e-6,a=new $o,c=new $o;let l=1;const u=new I;let h=!1;const d=new pe,m=new pe,_=new pe,f=new pe,p=new pe,b=new pe,y=new pe,g=new pe,v=new pe,M=[],w={};function L(){return 2*Math.PI/60/60*n.autoRotateSpeed}function x(){return Math.pow(.95,n.zoomSpeed)}function E(z){c.theta-=z}function A(z){c.phi-=z}const F=function(){const z=new I;return function(Z,fe){z.setFromMatrixColumn(fe,0),z.multiplyScalar(-Z),u.add(z)}}(),N=function(){const z=new I;return function(Z,fe){n.screenSpacePanning===!0?z.setFromMatrixColumn(fe,1):(z.setFromMatrixColumn(fe,0),z.crossVectors(n.object.up,z)),z.multiplyScalar(Z),u.add(z)}}(),P=function(){const z=new I;return function(Z,fe){const ge=n.domElement;if(n.object.isPerspectiveCamera){const ye=n.object.position;z.copy(ye).sub(n.target);let Ae=z.length();Ae*=Math.tan(n.object.fov/2*Math.PI/180),F(2*Z*Ae/ge.clientHeight,n.object.matrix),N(2*fe*Ae/ge.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(F(Z*(n.object.right-n.object.left)/n.object.zoom/ge.clientWidth,n.object.matrix),N(fe*(n.object.top-n.object.bottom)/n.object.zoom/ge.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function D(z){n.object.isPerspectiveCamera?l/=z:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom*z)),n.object.updateProjectionMatrix(),h=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function R(z){n.object.isPerspectiveCamera?l*=z:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/z)),n.object.updateProjectionMatrix(),h=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function k(z){d.set(z.clientX,z.clientY)}function $(z){y.set(z.clientX,z.clientY)}function V(z){f.set(z.clientX,z.clientY)}function q(z){m.set(z.clientX,z.clientY),_.subVectors(m,d).multiplyScalar(n.rotateSpeed);const Q=n.domElement;E(2*Math.PI*_.x/Q.clientHeight),A(2*Math.PI*_.y/Q.clientHeight),d.copy(m),n.update()}function j(z){g.set(z.clientX,z.clientY),v.subVectors(g,y),v.y>0?D(x()):v.y<0&&R(x()),y.copy(g),n.update()}function B(z){p.set(z.clientX,z.clientY),b.subVectors(p,f).multiplyScalar(n.panSpeed),P(b.x,b.y),f.copy(p),n.update()}function X(z){z.deltaY<0?R(x()):z.deltaY>0&&D(x()),n.update()}function ae(z){let Q=!1;switch(z.code){case n.keys.UP:z.ctrlKey||z.metaKey||z.shiftKey?A(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):P(0,n.keyPanSpeed),Q=!0;break;case n.keys.BOTTOM:z.ctrlKey||z.metaKey||z.shiftKey?A(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):P(0,-n.keyPanSpeed),Q=!0;break;case n.keys.LEFT:z.ctrlKey||z.metaKey||z.shiftKey?E(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):P(n.keyPanSpeed,0),Q=!0;break;case n.keys.RIGHT:z.ctrlKey||z.metaKey||z.shiftKey?E(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):P(-n.keyPanSpeed,0),Q=!0;break}Q&&(z.preventDefault(),n.update())}function re(){if(M.length===1)d.set(M[0].pageX,M[0].pageY);else{const z=.5*(M[0].pageX+M[1].pageX),Q=.5*(M[0].pageY+M[1].pageY);d.set(z,Q)}}function oe(){if(M.length===1)f.set(M[0].pageX,M[0].pageY);else{const z=.5*(M[0].pageX+M[1].pageX),Q=.5*(M[0].pageY+M[1].pageY);f.set(z,Q)}}function ee(){const z=M[0].pageX-M[1].pageX,Q=M[0].pageY-M[1].pageY,Z=Math.sqrt(z*z+Q*Q);y.set(0,Z)}function Ee(){n.enableZoom&&ee(),n.enablePan&&oe()}function ve(){n.enableZoom&&ee(),n.enableRotate&&re()}function Me(z){if(M.length==1)m.set(z.pageX,z.pageY);else{const Z=le(z),fe=.5*(z.pageX+Z.x),ge=.5*(z.pageY+Z.y);m.set(fe,ge)}_.subVectors(m,d).multiplyScalar(n.rotateSpeed);const Q=n.domElement;E(2*Math.PI*_.x/Q.clientHeight),A(2*Math.PI*_.y/Q.clientHeight),d.copy(m)}function he(z){if(M.length===1)p.set(z.pageX,z.pageY);else{const Q=le(z),Z=.5*(z.pageX+Q.x),fe=.5*(z.pageY+Q.y);p.set(Z,fe)}b.subVectors(p,f).multiplyScalar(n.panSpeed),P(b.x,b.y),f.copy(p)}function Te(z){const Q=le(z),Z=z.pageX-Q.x,fe=z.pageY-Q.y,ge=Math.sqrt(Z*Z+fe*fe);g.set(0,ge),v.set(0,Math.pow(g.y/y.y,n.zoomSpeed)),D(v.y),y.copy(g)}function se(z){n.enableZoom&&Te(z),n.enablePan&&he(z)}function J(z){n.enableZoom&&Te(z),n.enableRotate&&Me(z)}function me(z){n.enabled!==!1&&(M.length===0&&(n.domElement.setPointerCapture(z.pointerId),n.domElement.addEventListener("pointermove",xe),n.domElement.addEventListener("pointerup",de)),Y(z),z.pointerType==="touch"?Ge(z):Re(z))}function xe(z){n.enabled!==!1&&(z.pointerType==="touch"?C(z):Le(z))}function de(z){ce(z),M.length===0&&(n.domElement.releasePointerCapture(z.pointerId),n.domElement.removeEventListener("pointermove",xe),n.domElement.removeEventListener("pointerup",de)),n.dispatchEvent(rl),r=i.NONE}function Re(z){let Q;switch(z.button){case 0:Q=n.mouseButtons.LEFT;break;case 1:Q=n.mouseButtons.MIDDLE;break;case 2:Q=n.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case Yn.DOLLY:if(n.enableZoom===!1)return;$(z),r=i.DOLLY;break;case Yn.ROTATE:if(z.ctrlKey||z.metaKey||z.shiftKey){if(n.enablePan===!1)return;V(z),r=i.PAN}else{if(n.enableRotate===!1)return;k(z),r=i.ROTATE}break;case Yn.PAN:if(z.ctrlKey||z.metaKey||z.shiftKey){if(n.enableRotate===!1)return;k(z),r=i.ROTATE}else{if(n.enablePan===!1)return;V(z),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Bs)}function Le(z){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;q(z);break;case i.DOLLY:if(n.enableZoom===!1)return;j(z);break;case i.PAN:if(n.enablePan===!1)return;B(z);break}}function we(z){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(z.preventDefault(),n.dispatchEvent(Bs),X(z),n.dispatchEvent(rl))}function je(z){n.enabled===!1||n.enablePan===!1||ae(z)}function Ge(z){switch(te(z),M.length){case 1:switch(n.touches.ONE){case Zn.ROTATE:if(n.enableRotate===!1)return;re(),r=i.TOUCH_ROTATE;break;case Zn.PAN:if(n.enablePan===!1)return;oe(),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case Zn.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Ee(),r=i.TOUCH_DOLLY_PAN;break;case Zn.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ve(),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Bs)}function C(z){switch(te(z),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;Me(z),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;he(z),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;se(z),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;J(z),n.update();break;default:r=i.NONE}}function S(z){n.enabled!==!1&&z.preventDefault()}function Y(z){M.push(z)}function ce(z){delete w[z.pointerId];for(let Q=0;Q<M.length;Q++)if(M[Q].pointerId==z.pointerId){M.splice(Q,1);return}}function te(z){let Q=w[z.pointerId];Q===void 0&&(Q=new pe,w[z.pointerId]=Q),Q.set(z.pageX,z.pageY)}function le(z){const Q=z.pointerId===M[0].pointerId?M[1]:M[0];return w[Q.pointerId]}n.domElement.addEventListener("contextmenu",S),n.domElement.addEventListener("pointerdown",me),n.domElement.addEventListener("pointercancel",de),n.domElement.addEventListener("wheel",we,{passive:!1}),this.update()}}function Qm({bodies:s,planets:e,videos:t,onClose:n}){const i=document.createElement("dialog");i.id="planet-comparison",i.setAttribute("aria-label","Earth and Venus comparison"),i.innerHTML=`<header><div><span>COMPARATIVE PLANETOLOGY</span><h2>Earth & Venus</h2><p>Similar worlds. Different tectonic histories.</p></div><div><button type="button" class="comparison-videos">Browse all videos ▶</button><button type="button" class="comparison-spin" aria-pressed="false">Pause rotation</button> <button type="button" class="comparison-close">Back to Solar System ×</button></div></header>
    <p class="comparison-help">Drag each planet to rotate it; scroll to zoom. Both globes use the same display size for surface comparison, not an orbital scale. Use the Venus layer controls to reveal the surface, add clouds and atmosphere, or explore its geological map.</p>
    <div class="comparison-grid"></div>`,document.body.appendChild(i);const r=i.querySelector(".comparison-grid"),o=[];let a=!0,c;const l=document.activeElement;i.querySelector(".comparison-videos").onclick=()=>na();const u={Earth:"Explore surface relief, mantle circulation and plate tectonics.",Venus:"Explore Venusian surface structures and models of mantle and tectonic evolution."};for(const f of["Earth","Venus"]){const p=e.findIndex(R=>R.name===f),b=t[f],y=document.createElement("article");y.className="comparison-card",y.innerHTML=`<h3>${f}</h3><div class="comparison-globe" aria-label="Interactive ${f} globe"></div><p>${u[f]}</p>
        <h4>My ${f} models</h4><button type="button" class="planet-video-list">Browse ${f} videos ▶</button><p>${b.text}</p><div class="comparison-video"><button type="button" aria-label="Play ${f} comparison video"><img src="https://i.ytimg.com/vi/${b.id}/hqdefault.jpg" alt="${f} model video preview"><span>▶ Watch model video</span></button></div><small>${b.caption}</small><p><a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${b.id}">Watch on YouTube ↗</a> · <a target="_blank" rel="noopener" href="files/model_gallery.html">Model gallery ↗</a></p><div class="comparison-science"></div>`,r.appendChild(y),y.querySelector(".planet-video-list").onclick=()=>na(f);const g=y.querySelector(".comparison-globe"),v=new Wr,M=new Lt(40,1,.01,100);M.position.set(0,0,3.7);const w=new Ji({antialias:!0,alpha:!0});w.setPixelRatio(Math.min(devicePixelRatio,2)),w.outputColorSpace=Ot,g.appendChild(w.domElement),w.domElement.setAttribute("aria-label",`${f}: drag to rotate and scroll to zoom`);const L=s[p].material.clone();L.displacementScale!==void 0&&(L.displacementScale=.045),L.bumpScale!==void 0&&(L.bumpScale=.012);const x=new Xe(new at(1,128,64),L);v.add(x),v.add(new Yr(16777215,.65));const E=new Hm(16777215,.85);E.position.set(-3,2,4),v.add(E);const A=new Jr(M,w.domElement);A.enableDamping=!0,A.enablePan=!1,A.minDistance=1.7,A.maxDistance=7,A.autoRotate=!0,A.autoRotateSpeed=.35;const F=y.querySelector(".comparison-science"),N=f==="Earth"?ga(x,1,F):Gl(x,1,F),P=new ResizeObserver(()=>{const R=g.clientWidth,k=g.clientHeight;w.setSize(R,k),M.aspect=R/k,M.updateProjectionMatrix()});P.observe(g);let D;w.domElement.onpointerdown=R=>{D=[R.clientX,R.clientY]},w.domElement.onpointerup=R=>{if(!N||!D||Math.hypot(R.clientX-D[0],R.clientY-D[1])>6)return;const k=w.domElement.getBoundingClientRect(),$=new Zr;$.setFromCamera(new pe((R.clientX-k.left)/k.width*2-1,-(R.clientY-k.top)/k.height*2+1),M);const V=$.intersectObject(x,!1)[0],q=(N.sites||[N]).filter(B=>B.marker.visible&&B.marker.parent.visible),j=$.intersectObjects(q.map(B=>B.marker),!1)[0];j&&(!V||j.distance<V.distance)&&q.find(B=>B.marker===j.object).openSite()},y.querySelector(".comparison-video button").onclick=()=>{const R=document.createElement("iframe");R.src=`https://www.youtube-nocookie.com/embed/${b.id}`,R.title=b.title,R.allow="encrypted-media; picture-in-picture; fullscreen",R.allowFullscreen=!0,y.querySelector(".comparison-video").replaceChildren(R)},o.push({renderer:w,scene:v,camera:M,controls:A,layers:N,observer:P,globe:x})}let h=!0;i.querySelector(".comparison-spin").onclick=f=>{h=!h;for(const p of o)p.controls.autoRotate=h;f.currentTarget.textContent=h?"Pause rotation":"Resume rotation",f.currentTarget.setAttribute("aria-pressed",String(!h))};const d=new ma;function m(){var p;if(!a)return;const f=Math.min(d.getDelta(),.1);for(const b of o)h&&((p=b.layers)==null||p.update(f)),b.controls.update(),b.renderer.render(b.scene,b.camera);c=requestAnimationFrame(m)}function _(){var f;if(a){a=!1,cancelAnimationFrame(c);for(const p of o)p.observer.disconnect(),(f=p.layers)==null||f.dispose(),p.controls.dispose(),p.globe.geometry.dispose(),p.globe.material.dispose(),p.renderer.dispose();i.remove(),n(),l==null||l.focus()}}return i.querySelector(".comparison-close").onclick=_,i.addEventListener("cancel",f=>{f.preventDefault(),_()}),i.showModal(),m(),_}function eg({Vector3:s,planets:e,bodies:t,camera:n,controls:i,lifetime:r}){const o=document.createElement("details");o.id="solar-explorer",o.open=!0,o.innerHTML=`
      <summary>Explore the Solar System</summary>
      <div class="solar-explorer-body">
        <label for="solar-planet">Choose a planet, moon or the Sun</label>
        <select id="solar-planet"><option value="overview">Whole Solar System</option>${e.map((N,P)=>`<option value="${P}">${N.name}</option>`).join("")}</select>
        <button type="button" id="solar-videos">Browse all 39 videos ▶</button>
        <button type="button" id="solar-compare">Compare Earth & Venus ↔</button>
        <label class="solar-check"><input id="solar-follow" type="checkbox" checked> Follow selected body</label>
        <p id="solar-selection-status" role="status">Overview · drag to rotate, scroll to zoom.</p>
        <p id="solar-description"></p>
        <div class="solar-actions"><button type="button" id="solar-overview">Reset overview</button><button type="button" id="solar-pause" aria-pressed="false">Pause orbits</button></div>
        <label class="solar-check"><input id="solar-orbits" type="checkbox" checked> Show orbit paths</label>
        <small class="solar-scale-note">Illustrative view: sizes, distances and orbital speeds are not to scale.</small>
        <section id="solar-science"></section><section id="solar-venus-science"></section>
        <section id="solar-research" aria-label="Research on the selected planet"></section>
        <a class="solar-channel" href="https://www.youtube.com/@MichaPons/" target="_blank" rel="noopener noreferrer">More models on my YouTube channel ↗</a>
      </div>`,document.body.appendChild(o),r.own(()=>o.remove());const a=o.querySelector("#solar-planet"),c=o.querySelector("#solar-follow"),l=o.querySelector("#solar-selection-status"),u=o.querySelector("#solar-research"),h=o.querySelector("#solar-description");let d=null,m=!1,_=null,f=null;o.querySelector("#solar-videos").onclick=()=>{f==null||f(),f=na(d!==null&&["Earth","Venus"].includes(e[d].name)?e[d].name:"All")},r.own(()=>f==null?void 0:f());const p=o.querySelector("#solar-science"),b=e.findIndex(N=>N.name==="Earth"),y=ga(t[b],e[b].radius,p),g=o.querySelector("#solar-venus-science"),v=e.findIndex(N=>N.name==="Venus"),M=Gl(t[v],e[v].radius,g);r.own(()=>{_==null||_(),y.dispose(),M.dispose()});const w=new s,L=new s,x={Earth:{id:"KOau3vXb5KE",title:"Earth–Rodinia: global geodynamic modelling",caption:"EGU2026 · Earth–Rodinia simulation. Video by Michaël Pons.",text:"Explore my numerical models of mantle circulation and the evolution of plate tectonics on Earth."},Venus:{id:"aYYamgdyR_4",title:"Venus: mantle and tectonic modelling",caption:"EGU2025 · Venus mantle simulation. Video by Michaël Pons.",text:"Explore my numerical models of Venus and comparisons with Earth’s tectonic evolution."}};function E(N){const P=x[N];if(o.querySelector("#solar-videos").textContent=P?`Browse ${N} videos ▶`:"Browse all 39 videos ▶",u.replaceChildren(),N==="Ganymede"){u.innerHTML='<h3>Ganymede · My research</h3><p><strong>Ongoing research · FATbox</strong></p><p>I am using FATbox to analyse fault networks and grooved terrain on Ganymede.</p><h4>Explore the surface</h4><p>NASA’s Voyager and Galileo mosaic reveals cratered and grooved terrain.</p><a href="https://science.nasa.gov/svs/moon-makeover/" target="_blank" rel="noopener">Explore the NASA / USGS geological map and animation ↗</a>';return}P&&(u.innerHTML=`<h3>${N} · My research</h3><p>${P.text}</p>
          <div class="solar-video-slot"><button class="solar-video-preview" type="button" aria-label="Play ${N} research video"><img src="https://i.ytimg.com/vi/${P.id}/hqdefault.jpg" alt="Preview of Michaël Pons’s ${N} geodynamic model" loading="lazy"><span>▶ Watch model video</span></button></div>
          <p class="solar-video-caption">${P.caption}</p>
          <a href="https://www.youtube.com/watch?v=${P.id}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
          <div class="solar-research-links"><a href="files/research.html" target="_blank" rel="noopener noreferrer">Research overview ↗</a><a href="files/model_gallery.html" target="_blank" rel="noopener noreferrer">Model gallery ↗</a></div>`,u.querySelector("button").onclick=()=>{const D=document.createElement("iframe");D.src=`https://www.youtube-nocookie.com/embed/${P.id}`,D.title=P.title,D.allow="encrypted-media; picture-in-picture; fullscreen",D.allowFullscreen=!0,u.querySelector(".solar-video-slot").replaceChildren(D)})}function A(){l.textContent=d===null?"Overview · drag to rotate, scroll to zoom.":`${c.checked?"Following":"Free view of"} ${e[d].name} · drag to rotate, scroll to zoom.`}function F(){if(d=a.value==="overview"?null:Number(a.value),p.hidden=d===null||e[d].name!=="Earth",p.hidden&&y.stopMedia(),g.hidden=d===null||e[d].name!=="Venus",i.autoRotate=!1,i.minDistance=d===null?4:Math.max(.08,e[d].radius*1.3),i.maxDistance=150,d===null)i.target.set(0,0,0),n.position.set(32,26,50),h.textContent="Click a body in the scene or select it here to explore it up close. Earth and Venus include videos from my geodynamics research.",E(null);else{const N=t[d],P=Math.max(e[d].radius*5,.65);i.target.copy(N.position),n.position.copy(N.position).add(new s(P,P*.55,P)),w.copy(N.position),h.textContent=e[d].info,E(e[d].name)}i.update(),A()}return a.onchange=F,c.onchange=()=>{d!==null&&(L.copy(t[d].position).sub(i.target),c.checked&&(n.position.add(L),i.target.copy(t[d].position)),w.copy(t[d].position)),A()},o.querySelector("#solar-overview").onclick=()=>{a.value="overview",F()},o.querySelector("#solar-pause").onclick=N=>{m=!m,N.currentTarget.textContent=m?"Resume orbits":"Pause orbits",N.currentTarget.setAttribute("aria-pressed",String(m))},o.querySelector("#solar-compare").onclick=()=>{_||(_=Qm({bodies:t,planets:e,videos:x,onClose:()=>{_=null}}))},F(),{get researchSites(){return[...y.sites,M]},selectBody(N){!Number.isInteger(N)||N<0||N>=t.length||(o.open=!0,o.scrollTop=0,a.value=String(N),F())},get paused(){return m||_!==null},get showOrbits(){return o.querySelector("#solar-orbits").checked},update(N=0){!m&&!_&&(y.update(N),M.update(N)),!(d===null||!c.checked)&&(L.copy(t[d].position).sub(w),n.position.add(L),i.target.add(L),w.copy(t[d].position))}}}class tg extends jr{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new Um(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){const c=r.parse(JSON.parse(a));t&&t(c)},n,i)}parse(e){return new ng(e)}}class ng{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100){const n=[],i=ig(e,t,this.data);for(let r=0,o=i.length;r<o;r++)n.push(...i[r].toShapes());return n}}function ig(s,e,t){const n=Array.from(s),i=e/t.resolution,r=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*i,o=[];let a=0,c=0;for(let l=0;l<n.length;l++){const u=n[l];if(u===`
`)a=0,c-=r;else{const h=rg(u,i,a,c,t);a+=h.offsetX,o.push(h.path)}}return o}function rg(s,e,t,n,i){const r=i.glyphs[s]||i.glyphs["?"];if(!r){console.error('THREE.Font: character "'+s+'" does not exists in font family '+i.familyName+".");return}const o=new Xm;let a,c,l,u,h,d,m,_;if(r.o){const f=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let p=0,b=f.length;p<b;)switch(f[p++]){case"m":a=f[p++]*e+t,c=f[p++]*e+n,o.moveTo(a,c);break;case"l":a=f[p++]*e+t,c=f[p++]*e+n,o.lineTo(a,c);break;case"q":l=f[p++]*e+t,u=f[p++]*e+n,h=f[p++]*e+t,d=f[p++]*e+n,o.quadraticCurveTo(h,d,l,u);break;case"b":l=f[p++]*e+t,u=f[p++]*e+n,h=f[p++]*e+t,d=f[p++]*e+n,m=f[p++]*e+t,_=f[p++]*e+n,o.bezierCurveTo(h,d,m,_,l,u);break}}return{offsetX:r.ha*e,path:o}}class sl extends pa{constructor(e,t={}){const n=t.font;if(n===void 0)super();else{const i=n.generateShapes(e,t.size);t.depth=t.height!==void 0?t.height:50,t.bevelThickness===void 0&&(t.bevelThickness=10),t.bevelSize===void 0&&(t.bevelSize=8),t.bevelEnabled===void 0&&(t.bevelEnabled=!1),super(i,t)}this.type="TextGeometry"}}class al extends Xe{constructor(e,t,n=!1,i=!1,r=1e4){const o=new dt;super(o,t),this.isMarchingCubes=!0;const a=this,c=new Float32Array(12*3),l=new Float32Array(12*3),u=new Float32Array(12*3);this.enableUvs=n,this.enableColors=i,this.init=function(y){this.resolution=y,this.isolation=80,this.size=y,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;const g=r*3;this.positionArray=new Float32Array(g*3);const v=new Pt(this.positionArray,3);v.setUsage(er),o.setAttribute("position",v),this.normalArray=new Float32Array(g*3);const M=new Pt(this.normalArray,3);if(M.setUsage(er),o.setAttribute("normal",M),this.enableUvs){this.uvArray=new Float32Array(g*2);const w=new Pt(this.uvArray,2);w.setUsage(er),o.setAttribute("uv",w)}if(this.enableColors){this.colorArray=new Float32Array(g*3);const w=new Pt(this.colorArray,3);w.setUsage(er),o.setAttribute("color",w)}};function h(y,g,v){return y+(g-y)*v}function d(y,g,v,M,w,L,x,E,A,F){const N=(v-x)/(E-x),P=a.normal_cache;c[g+0]=M+N*a.delta,c[g+1]=w,c[g+2]=L,l[g+0]=h(P[y+0],P[y+3],N),l[g+1]=h(P[y+1],P[y+4],N),l[g+2]=h(P[y+2],P[y+5],N),u[g+0]=h(a.palette[A*3+0],a.palette[F*3+0],N),u[g+1]=h(a.palette[A*3+1],a.palette[F*3+1],N),u[g+2]=h(a.palette[A*3+2],a.palette[F*3+2],N)}function m(y,g,v,M,w,L,x,E,A,F){const N=(v-x)/(E-x),P=a.normal_cache;c[g+0]=M,c[g+1]=w+N*a.delta,c[g+2]=L;const D=y+a.yd*3;l[g+0]=h(P[y+0],P[D+0],N),l[g+1]=h(P[y+1],P[D+1],N),l[g+2]=h(P[y+2],P[D+2],N),u[g+0]=h(a.palette[A*3+0],a.palette[F*3+0],N),u[g+1]=h(a.palette[A*3+1],a.palette[F*3+1],N),u[g+2]=h(a.palette[A*3+2],a.palette[F*3+2],N)}function _(y,g,v,M,w,L,x,E,A,F){const N=(v-x)/(E-x),P=a.normal_cache;c[g+0]=M,c[g+1]=w,c[g+2]=L+N*a.delta;const D=y+a.zd*3;l[g+0]=h(P[y+0],P[D+0],N),l[g+1]=h(P[y+1],P[D+1],N),l[g+2]=h(P[y+2],P[D+2],N),u[g+0]=h(a.palette[A*3+0],a.palette[F*3+0],N),u[g+1]=h(a.palette[A*3+1],a.palette[F*3+1],N),u[g+2]=h(a.palette[A*3+2],a.palette[F*3+2],N)}function f(y){const g=y*3;a.normal_cache[g]===0&&(a.normal_cache[g+0]=a.field[y-1]-a.field[y+1],a.normal_cache[g+1]=a.field[y-a.yd]-a.field[y+a.yd],a.normal_cache[g+2]=a.field[y-a.zd]-a.field[y+a.zd])}function p(y,g,v,M,w){const L=M+1,x=M+a.yd,E=M+a.zd,A=L+a.yd,F=L+a.zd,N=M+a.yd+a.zd,P=L+a.yd+a.zd;let D=0;const R=a.field[M],k=a.field[L],$=a.field[x],V=a.field[A],q=a.field[E],j=a.field[F],B=a.field[N],X=a.field[P];R<w&&(D|=1),k<w&&(D|=2),$<w&&(D|=8),V<w&&(D|=4),q<w&&(D|=16),j<w&&(D|=32),B<w&&(D|=128),X<w&&(D|=64);const ae=sg[D];if(ae===0)return 0;const re=a.delta,oe=y+re,ee=g+re,Ee=v+re;ae&1&&(f(M),f(L),d(M*3,0,w,y,g,v,R,k,M,L)),ae&2&&(f(L),f(A),m(L*3,3,w,oe,g,v,k,V,L,A)),ae&4&&(f(x),f(A),d(x*3,6,w,y,ee,v,$,V,x,A)),ae&8&&(f(M),f(x),m(M*3,9,w,y,g,v,R,$,M,x)),ae&16&&(f(E),f(F),d(E*3,12,w,y,g,Ee,q,j,E,F)),ae&32&&(f(F),f(P),m(F*3,15,w,oe,g,Ee,j,X,F,P)),ae&64&&(f(N),f(P),d(N*3,18,w,y,ee,Ee,B,X,N,P)),ae&128&&(f(E),f(N),m(E*3,21,w,y,g,Ee,q,B,E,N)),ae&256&&(f(M),f(E),_(M*3,24,w,y,g,v,R,q,M,E)),ae&512&&(f(L),f(F),_(L*3,27,w,oe,g,v,k,j,L,F)),ae&1024&&(f(A),f(P),_(A*3,30,w,oe,ee,v,V,X,A,P)),ae&2048&&(f(x),f(N),_(x*3,33,w,y,ee,v,$,B,x,N)),D<<=4;let ve,Me,he,Te=0,se=0;for(;Pr[D+se]!=-1;)ve=D+se,Me=ve+1,he=ve+2,b(c,l,u,3*Pr[ve],3*Pr[Me],3*Pr[he]),se+=3,Te++;return Te}function b(y,g,v,M,w,L){const x=a.count*3;if(a.positionArray[x+0]=y[M],a.positionArray[x+1]=y[M+1],a.positionArray[x+2]=y[M+2],a.positionArray[x+3]=y[w],a.positionArray[x+4]=y[w+1],a.positionArray[x+5]=y[w+2],a.positionArray[x+6]=y[L],a.positionArray[x+7]=y[L+1],a.positionArray[x+8]=y[L+2],a.material.flatShading===!0){const E=(g[M+0]+g[w+0]+g[L+0])/3,A=(g[M+1]+g[w+1]+g[L+1])/3,F=(g[M+2]+g[w+2]+g[L+2])/3;a.normalArray[x+0]=E,a.normalArray[x+1]=A,a.normalArray[x+2]=F,a.normalArray[x+3]=E,a.normalArray[x+4]=A,a.normalArray[x+5]=F,a.normalArray[x+6]=E,a.normalArray[x+7]=A,a.normalArray[x+8]=F}else a.normalArray[x+0]=g[M+0],a.normalArray[x+1]=g[M+1],a.normalArray[x+2]=g[M+2],a.normalArray[x+3]=g[w+0],a.normalArray[x+4]=g[w+1],a.normalArray[x+5]=g[w+2],a.normalArray[x+6]=g[L+0],a.normalArray[x+7]=g[L+1],a.normalArray[x+8]=g[L+2];if(a.enableUvs){const E=a.count*2;a.uvArray[E+0]=y[M+0],a.uvArray[E+1]=y[M+2],a.uvArray[E+2]=y[w+0],a.uvArray[E+3]=y[w+2],a.uvArray[E+4]=y[L+0],a.uvArray[E+5]=y[L+2]}a.enableColors&&(a.colorArray[x+0]=v[M+0],a.colorArray[x+1]=v[M+1],a.colorArray[x+2]=v[M+2],a.colorArray[x+3]=v[w+0],a.colorArray[x+4]=v[w+1],a.colorArray[x+5]=v[w+2],a.colorArray[x+6]=v[L+0],a.colorArray[x+7]=v[L+1],a.colorArray[x+8]=v[L+2]),a.count+=3}this.addBall=function(y,g,v,M,w,L){const x=Math.sign(M);M=Math.abs(M);const E=L!=null;let A=new He(y,g,v);if(E)try{A=L instanceof He?L:Array.isArray(L)?new He(Math.min(Math.abs(L[0]),1),Math.min(Math.abs(L[1]),1),Math.min(Math.abs(L[2]),1)):new He(L)}catch{A=new He(y,g,v)}const F=this.size*Math.sqrt(M/w),N=v*this.size,P=g*this.size,D=y*this.size;let R=Math.floor(N-F);R<1&&(R=1);let k=Math.floor(N+F);k>this.size-1&&(k=this.size-1);let $=Math.floor(P-F);$<1&&($=1);let V=Math.floor(P+F);V>this.size-1&&(V=this.size-1);let q=Math.floor(D-F);q<1&&(q=1);let j=Math.floor(D+F);j>this.size-1&&(j=this.size-1);let B,X,ae,re,oe,ee,Ee,ve,Me,he,Te;for(ae=R;ae<k;ae++)for(oe=this.size2*ae,ve=ae/this.size-v,Me=ve*ve,X=$;X<V;X++)for(re=oe+this.size*X,Ee=X/this.size-g,he=Ee*Ee,B=q;B<j;B++)if(ee=B/this.size-y,Te=M/(1e-6+ee*ee+he+Me)-w,Te>0){this.field[re+B]+=Te*x;const se=Math.sqrt((B-D)*(B-D)+(X-P)*(X-P)+(ae-N)*(ae-N))/F,J=1-se*se*se*(se*(se*6-15)+10);this.palette[(re+B)*3+0]+=A.r*J,this.palette[(re+B)*3+1]+=A.g*J,this.palette[(re+B)*3+2]+=A.b*J}},this.addPlaneX=function(y,g){const v=this.size,M=this.yd,w=this.zd,L=this.field;let x,E,A,F,N,P,D,R=v*Math.sqrt(y/g);for(R>v&&(R=v),x=0;x<R;x++)if(P=x/v,F=P*P,N=y/(1e-4+F)-g,N>0)for(E=0;E<v;E++)for(D=x+E*M,A=0;A<v;A++)L[w*A+D]+=N},this.addPlaneY=function(y,g){const v=this.size,M=this.yd,w=this.zd,L=this.field;let x,E,A,F,N,P,D,R,k=v*Math.sqrt(y/g);for(k>v&&(k=v),E=0;E<k;E++)if(P=E/v,F=P*P,N=y/(1e-4+F)-g,N>0)for(D=E*M,x=0;x<v;x++)for(R=D+x,A=0;A<v;A++)L[w*A+R]+=N},this.addPlaneZ=function(y,g){const v=this.size,M=this.yd,w=this.zd,L=this.field;let x,E,A,F,N,P,D,R,k=v*Math.sqrt(y/g);for(k>v&&(k=v),A=0;A<k;A++)if(P=A/v,F=P*P,N=y/(1e-4+F)-g,N>0)for(D=w*A,E=0;E<v;E++)for(R=D+E*M,x=0;x<v;x++)L[R+x]+=N},this.setCell=function(y,g,v,M){const w=this.size2*v+this.size*g+y;this.field[w]=M},this.getCell=function(y,g,v){const M=this.size2*v+this.size*g+y;return this.field[M]},this.blur=function(y=1){const g=this.field,v=g.slice(),M=this.size,w=this.size2;for(let L=0;L<M;L++)for(let x=0;x<M;x++)for(let E=0;E<M;E++){const A=w*E+M*x+L;let F=v[A],N=1;for(let P=-1;P<=1;P+=2){const D=P+L;if(!(D<0||D>=M))for(let R=-1;R<=1;R+=2){const k=R+x;if(!(k<0||k>=M))for(let $=-1;$<=1;$+=2){const V=$+E;if(V<0||V>=M)continue;const q=w*V+M*k+D,j=v[q];N++,F+=y*(j-F)/N}}}g[A]=F}},this.reset=function(){for(let y=0;y<this.size3;y++)this.normal_cache[y*3]=0,this.field[y]=0,this.palette[y*3]=this.palette[y*3+1]=this.palette[y*3+2]=0},this.update=function(){this.count=0;const y=this.size-2;for(let g=1;g<y;g++){const v=this.size2*g,M=(g-this.halfsize)/this.halfsize;for(let w=1;w<y;w++){const L=v+this.size*w,x=(w-this.halfsize)/this.halfsize;for(let E=1;E<y;E++){const A=(E-this.halfsize)/this.halfsize,F=L+E;p(A,x,M,F,this.isolation)}}}this.geometry.setDrawRange(0,this.count),o.getAttribute("position").needsUpdate=!0,o.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(o.getAttribute("uv").needsUpdate=!0),this.enableColors&&(o.getAttribute("color").needsUpdate=!0),this.count/3>r&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(e)}}const sg=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),Pr=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);let xa=document.getElementById("space-system-button"),va=document.getElementById("solar-system-button"),_a=document.getElementById("earth-system-button");document.getElementById("topography-system-button");window.onload=function(){Kr()};let ol=()=>{};function ya(){ol();const s=new AbortController,e=new Set,t=[];let n=!0;return ol=()=>{n=!1,s.abort(),e.forEach(i=>window.cancelAnimationFrame(i)),t.forEach(i=>i())},{frame(i){if(!n)return;const r=window.requestAnimationFrame(o=>{e.delete(r),n&&i(o)});return e.add(r),r},listen(i,r,o={}){window.addEventListener(i,r,{...o,signal:s.signal})},own(i){t.push(i)}}}function ba(){const s=ya(),e=O=>s.frame(O),t=66743e-15,n=198847e25,i=1496e8,r=3154e4,o=200/i;document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(O=>{O.style.display="block"}),document.getElementById("cut-earth-button").style.display="none",document.getElementById("exit-clipping-button").style.display="none";let a=null;s.listen("click",()=>{const O=document.getElementById("bg-music");O&&O.play()},{once:!0});const c=document.querySelector(".webgl"),l=new Ji({canvas:c,antialias:!0});l.setSize(window.innerWidth,window.innerHeight),l.setClearColor(16),l.setPixelRatio(window.devicePixelRatio);const u=new Wr,h=new Lt(70,window.innerWidth/window.innerHeight,.1,5e3);h.position.set(0,400,800);const d=new Jr(h,l.domElement);s.own(()=>{d.dispose(),l.dispose()}),d.enableDamping=!0,d.autoRotate=!0,d.autoRotateSpeed=.03;const _=new wt().load("Texture_planets/Milkyway.jpg",()=>{l.setClearColor(0,1)});_.mapping=Fr,_.colorSpace=Ot,u.background=_,s.listen("resize",()=>{l.setSize(window.innerWidth,window.innerHeight),h.aspect=window.innerWidth/window.innerHeight,h.updateProjectionMatrix()});let f=n;const p=new wt().load("Texture_planets/Sun-texture.jpg"),b=new at(60,64,64),y=new $i({map:p,emissive:16763955,emissiveMap:p,emissiveIntensity:1.5,metalness:.2,roughness:.5}),g=new Xe(b,y);u.add(g);const v=new ki(16768392,10,0,2);v.position.set(0,0,0),u.add(v);const M=new at(90,64,64),w=new Nt({color:16755251,transparent:!0,opacity:.15,blending:gn,side:mt,depthWrite:!1}),L=new Xe(M,w),x=new Yr(3355494,.6);u.add(x);function E(){const O=Date.now()*.001;g.rotation.y-=.002,L.rotation.y-=.001,L.material.opacity=.12+.03*Math.sin(O*2),e(E)}E();const A=document.createElement("div");A.id="composition-chart-container",A.innerHTML=`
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
    `,document.body.appendChild(A);let F=0;const N=document.createElement("div");N.classList.add("simulation-time"),N.style.cssText=`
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
    `,N.innerText="Time: 0.00 Myr",document.body.appendChild(N),setTimeout(()=>N.style.opacity=1,100);let P=t,D=2e5,R=1e9,k=0,$=1.5,V=0;const q=3e3,j=.02*i;let B=4e3;const X=10;let ae={rMin:.5*i,rMax:5*i,thickness:.05*i},re=300;const oe=[],ee=new Nt({color:16777215,transparent:!0,opacity:.9});function Ee(){const O=ae.rMin+Math.random()*(ae.rMax-ae.rMin),H=Math.random()*Math.PI*2,ne=(Math.random()-.5)*(2*ae.thickness),ue=new I(O*Math.cos(H),ne,O*Math.sin(H)),be=Math.sqrt(P*f/O),Be=new I(-be*Math.sin(H),(Math.random()-.5)*.01*be,be*Math.cos(H)),Ke=1e21+Math.random()*9e21,ut=Math.cbrt(3*Ke/(4*Math.PI*q)),Ve=3*i,ft=O>Ve?Math.random()*.3+.1:Math.random()*.05,nt=O<1.5*i?Math.random()*.4+.2:Math.random()*.1,Oe=Math.max(0,1-ft-nt),We=new He().setHSL(.6-.4*ft,1,.55),Ze=new at(Math.max(ut*o*B,.5),16,16),ht=new $i({color:We,emissive:We.clone().multiplyScalar(.3)}),T=new Xe(Ze,ht);T.position.copy(ue.clone().multiplyScalar(o)),u.add(T);const W=new dt,K=new Float32Array(X*3);W.setAttribute("position",new Pt(K,3));const G=new fi({color:We,transparent:!0,opacity:.9,linewidth:3,depthTest:!1,blending:gn}),ie=new Ur(W,G);return u.add(ie),{pos:ue,vel:Be,mass:Ke,radius:ut,mesh:T,active:!0,trail:ie,composition:{H2O:ft,Fe:nt,SiO2:Oe},trailIndex:0}}function ve(O){for(const H of oe)H.mesh&&u.remove(H.mesh),H.trail&&u.remove(H.trail);oe.length=0;for(let H=0;H<O;H++)oe.push(Ee())}ve(re);const Me=new jt;u.add(Me);function he(O){const H=new at(3,8,8),ne=new Xe(H,ee.clone());if(ne.position.copy(O),ne.scale.setScalar(1),Me.add(ne),window.TWEEN)new TWEEN.Tween(ne.scale).to({x:15,y:15,z:15},400).easing(TWEEN.Easing.Quadratic.Out).onUpdate(()=>ne.material.opacity*=.95).onComplete(()=>Me.remove(ne)).start();else{let ue=1;const be=()=>{ue*=.85,ne.scale.multiplyScalar(1.15),ne.material.opacity=ue,ue>.05?e(be):Me.remove(ne)};be()}}const Te={H2O:0,Fe:0,SiO2:0};function se(){let O=0,H=0,ne=0,ue=0;for(const be of oe)be.active&&(O+=be.mass,H+=be.composition.H2O*be.mass,ne+=be.composition.Fe*be.mass,ue+=be.composition.SiO2*be.mass);O!==0&&(Te.H2O=(H/O).toFixed(3),Te.Fe=(ne/O).toFixed(3),Te.SiO2=(ue/O).toFixed(3))}let J={name:"None",mass:0,radius:0,density:0,H2O:0,Fe:0,SiO2:0};const me=document.getElementById("chart-mode"),xe=document.getElementById("toggle-chart"),de=document.getElementById("charts"),Re=(O,H)=>({type:"line",data:{datasets:[{label:O,data:[],borderColor:H,fill:!1,tension:.2}]},options:{animation:!1,plugins:{legend:{labels:{color:"#fff"}}},scales:{x:{type:"linear",min:0,ticks:{color:"#ccc",callback:ne=>ne.toFixed(2)},title:{text:"Time (Myr)",color:"#ccc",display:!0}},y:{ticks:{color:"#ccc"},beginAtZero:!0,title:{text:"%",color:"#ccc",display:!0}}}}}),Le=new Chart(document.getElementById("chart-h2o"),Re("H₂O (%)","#44aaff")),we=new Chart(document.getElementById("chart-fe"),Re("Fe (%)","#ffaa44")),je=new Chart(document.getElementById("chart-sio2"),Re("SiO₂ (%)","#88ff88"));xe.addEventListener("click",()=>{de.style.display==="none"?(de.style.display="block",xe.textContent="Hide graphs"):(de.style.display="none",xe.textContent="Show graphs")});function Ge(){e(Ge),window.TWEEN&&TWEEN.update(),F+=D*r;const O=F/r/1e6;N.innerText=`Time: ${O.toFixed(2)} Myr`;for(const H of oe){if(!H.active)continue;const ne=H.pos.clone().multiplyScalar(-1),ue=ne.lengthSq()+R,be=Math.sqrt(ue),Be=ne.normalize().multiplyScalar(P*f/ue);H.vel.addScaledVector(Be,D),be<j&&(H.active=!1,u.remove(H.mesh),u.remove(H.trail))}for(let H=0;H<oe.length;H++){const ne=oe[H];if(ne.active)for(let ue=H+1;ue<oe.length;ue++){const be=oe[ue];if(!be.active)continue;const Be=be.pos.clone().sub(ne.pos),Ke=Be.lengthSq()+R;if(Math.sqrt(Ke)<$*(ne.radius+be.radius)){const nt=ne.mass+be.mass;for(const T of Object.keys(ne.composition))ne.composition[T]=(ne.composition[T]*ne.mass+be.composition[T]*be.mass)/nt;if(ne.vel.multiplyScalar(ne.mass/nt).addScaledVector(be.vel,be.mass/nt),V>0){const T=new I(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(V*ne.vel.length());ne.vel.add(T)}ne.mass=nt;const Oe=ne.radius;ne.radius=Math.cbrt(nt);const We=ne.radius/Oe;ne.mesh.scale.multiplyScalar(We);const Ze=ne.composition.H2O,ht=new He().setHSL(.6-.4*Ze,1,.55);ne.mesh.material.color.copy(ht),ne.mesh.material.emissive.copy(ht.clone().multiplyScalar(.3)),he(ne.pos),be.active=!1,u.remove(be.mesh),u.remove(be.trail);continue}const Ve=P*be.mass/Ke,ft=Be.normalize().multiplyScalar(Ve*D);ne.vel.add(ft),be.vel.addScaledVector(ft,-(ne.mass/be.mass))}}for(const H of oe){if(!H.active)continue;H.vel.multiplyScalar(1-k),H.pos.addScaledVector(H.vel,D),H.mesh.position.copy(H.pos.clone().multiplyScalar(o));const ne=H.trail.geometry.attributes.position.array,ue=H.trailIndex%X*3;ne[ue]=H.pos.x*o,ne[ue+1]=H.pos.y*o,ne[ue+2]=H.pos.z*o,H.trailIndex++,H.trail.geometry.attributes.position.needsUpdate=!0;const be=Math.min(H.trailIndex,X);H.trail.geometry.setDrawRange(0,be)}if(se(),Math.floor(F*10)%5===0){const H=F/r/1e6,ne=me.value==="average"?Te:J;[Le,we,je].forEach((ue,be)=>{const Be=be===0?ne.H2O*100:be===1?ne.Fe*100:ne.SiO2*100;ue.data.datasets[0].data.push({x:H,y:Be}),ue.data.datasets[0].data.length>500&&ue.data.datasets[0].data.shift(),ue.options.scales.x.min=0,ue.options.scales.x.max=H;const Ke=ue.data.datasets[0].data.map(Ve=>Ve.y),ut=Math.max(...Ke)*1.2;ue.options.scales.y.max=Math.max(100,ut),ue.update()})}d.update(),l.render(u,h)}Ge(),s.listen("resize",()=>{sizes.width=window.innerWidth,sizes.height=window.innerHeight,h.updateProjectionMatrix(),h.aspect=sizes.width/sizes.height,l.setSize(sizes.width,sizes.height)});const C=O=>{if(O===0)return{m:0,e:0};const H=Math.floor(Math.log10(Math.abs(O)));return{m:O/Math.pow(10,H),e:H}},S=(O,H)=>O*Math.pow(10,H);function Y(){for(const O of oe){if(!O.active)continue;const H=Math.max(1e-6,Math.sqrt(O.pos.x*O.pos.x+O.pos.z*O.pos.z)),ne=Math.atan2(O.pos.z,O.pos.x),ue=Math.sqrt(Math.max(0,P*f/H));O.vel.set(-ue*Math.sin(ne),0,ue*Math.cos(ne)),O.vel.addScaledVector(new I(Math.random()-.5,(Math.random()-.5)*.1,Math.random()-.5).normalize(),ue*.05)}}function ce(O){re=Math.round(O),ve(re),F=0,N.innerText="Time: 0.00 Myr"}const te=new ll({width:320});te.domElement.style.cssText=`
        position: absolute;
        top: 160px;
        right: 20px;
        z-index: 100;
        background: rgba(0,0,0,0.6);
        border-radius: 8px;
    `;const le=te.addFolder("Physics");le.add({sunMass:f},"sunMass",1e28,1e32,1e28).name("Sun mass (kg)").onChange(O=>{f=O});const z=C(P),Q={mantissa:z.m,exponent:z.e},Z=le.addFolder("G (scientific)");Z.add(Q,"mantissa",.1,9.99,.01).name("mantissa").onChange(()=>{P=S(Q.mantissa,Q.exponent)}),Z.add(Q,"exponent",-11,-1,1).name("exponent (10^e)").onChange(()=>{P=S(Q.mantissa,Q.exponent)}),le.add({dt:D},"dt",1,1e6,100).name("Time step (yr)").onChange(O=>{D=O}),le.add({softening:R},"softening",0,1e10,1e8).name("Softening (m)").onChange(O=>{R=O});const fe={sunSwallowAU:j/i};le.add(fe,"sunSwallowAU",.001,.2,.001).name("Sun swallow R (AU)").onChange(O=>{j=O*i}),le.add({drag:k},"drag",0,.01,1e-4).name("Gas drag").onChange(O=>{k=O}),le.add({mergeFactor:$},"mergeFactor",.8,3,.05).name("Merge factor").onChange(O=>{$=O}),le.add({collisionNoise:V},"collisionNoise",0,.5,.01).name("Collision noise").onChange(O=>{V=O});const ge=te.addFolder("Disk / Particles");ge.add({N:re},"N",50,5e3,50).name("# Planetesimals").onFinishChange(O=>ce(O)),ge.add(ae,"rMin",.1,10,.1).name("Inner radius (AU)").onChange(O=>{ae.rMin=O*i}),ge.add(ae,"rMax",.5,30,.1).name("Outer radius (AU)").onChange(O=>{ae.rMax=O*i}),ge.add(ae,"thickness",0,1,.01).name("Half-thickness (AU)").onChange(O=>{ae.thickness=O*i}),te.addFolder("Visual Settings").add({visualSizeFactor:B},"visualSizeFactor",1,1e4,10).name("Planet size ×").onChange(O=>{B=O;for(const H of oe)if(H.mesh&&H.active){const ne=Math.max(H.radius*o*B,.5)/(H.mesh.geometry.parameters.radius||1);H.mesh.scale.setScalar(ne)}});const Ae=te.addFolder("Actions");Ae.add({reseed:()=>ce(re)},"reseed").name("Reseed disk"),Ae.add({reinit:()=>Y()},"reinit").name("Re-init velocities");const Ce=te.addFolder("Average Composition");Ce.add(Te,"H2O").name("Water").listen(),Ce.add(Te,"Fe").name("Iron").listen(),Ce.add(Te,"SiO2").name("Silicates").listen();const De=te.addFolder("Selected Planet");De.add(J,"name").name("Name").listen(),De.add(J,"mass").name("Mass (kg)").listen(),De.add(J,"radius").name("Radius (m)").listen(),De.add(J,"density").name("Density (kg/m³)").listen(),De.add(J,"H2O").name("H₂O (%)").listen(),De.add(J,"Fe").name("Fe (%)").listen(),De.add(J,"SiO2").name("SiO₂ (%)").listen();const ke=new Zr,Je=new pe;s.listen("click",O=>{if(O.target!==l.domElement)return;Je.x=O.clientX/window.innerWidth*2-1,Je.y=-(O.clientY/window.innerHeight)*2+1,ke.setFromCamera(Je,h);const H=ke.ray;let ne=null,ue=1/0;const be=80;for(const Be of oe){if(!Be.active)continue;const ut=new I().subVectors(Be.pos,H.origin).dot(H.direction);if(ut<0)continue;H.origin.clone().addScaledVector(H.direction,ut).distanceTo(Be.pos)<Be.radius+be&&ut<ue&&(ne=Be,ue=ut)}if(ne){const Be=ne,Ke=4/3*Math.PI*Math.pow(Be.radius,3),ut=Be.mass/Ke,Ve=Be.composition;J.name=`Planet ${oe.indexOf(Be)}`,J.mass=Be.mass.toExponential(2)+" kg",J.radius=(Be.radius/1e3).toFixed(1)+" km",J.density=ut.toFixed(0)+" kg/m³",J.H2O=(Ve.H2O*100).toFixed(1),J.Fe=(Ve.Fe*100).toFixed(1),J.SiO2=(Ve.SiO2*100).toFixed(1),a&&u.remove(a);const ft=new at(Be.radius*1.4,32,32),nt=new Nt({color:16777215,transparent:!0,opacity:.25,blending:gn,depthWrite:!1});a=new Xe(ft,nt),a.position.copy(Be.pos),u.add(a)}else a&&u.remove(a),a=null,J.name="None",J.mass=0,J.radius=0,J.density=0,J.H2O=0,J.Fe=0,J.SiO2=0});function U(){var O;document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(H=>H.remove()),te&&((O=te.destroy)==null||O.call(te)),u.traverse(H=>{H.geometry&&H.geometry.dispose(),H.material&&H.material.dispose()}),l.dispose()}xa.onclick=()=>{U(),ba()},va.onclick=()=>{U(),Ma()},_a.onclick=()=>{U(),Kr()}}function Ma(){const s=ya(),e=te=>s.frame(te);s.listen("click",()=>{document.getElementById("bg-music").play()}),xa.onclick=function(){t(),ba()},va.onclick=function(){t(),Ma()},_a.onclick=function(){t(),Kr()};function t(){for(let te=r.children.length-1;te>=0;te--){let le=r.children[te];le instanceof Xe&&(le.geometry.dispose(),le.material.dispose(),r.remove(le))}}let n=document.getElementById("cut-earth-button");n.style.display="none";let i=document.getElementById("exit-clipping-button");i.style.display="none";var r=new Wr,o=new Lt(75,window.innerWidth/window.innerHeight,.005,1e3);const a=document.querySelector(".webgl");var c=new Ji({canvas:a});c.setPixelRatio(2);const l={width:innerWidth,height:innerHeight};var u=new Jr(o,c.domElement);s.own(()=>{u.dispose(),c.dispose()}),u.enableZoom=!0,u.enableRotate=!0,u.minDistance=0,u.maxDistance=50,u.rotateSpeed=.5,u.zoomSpeed=.5,u.enableDamping=!0,u.autoRotate=!0,u.autoRotateSpeed=.1;var y=[],h=new jt,d=[],m=new ma,_=new wt().load("Texture_planets/Milkyway.jpg"),f=new at(100,64,64),p=new Nt({map:_});p.side=mt,p.renderOrder=-1;var b=new Xe(f,p);r.add(b),r.add(h);var y=[],g=[[],[],[],[],[],[],[],[],[]],v=[{name:"Sun",radius:3,distance:0,color:16763955,info:"Hot sun.",rotationSpeed:.01,orbitSpeed:0},{name:"Mercury",radius:.05,distance:5.8,color:12171705,info:"Mercury is the closest planet to the sun and is known for its extreme temperatures.",rotationSpeed:.02,orbitSpeed:.03},{name:"Venus",radius:.1,distance:6.2,color:16750899,info:"Venus is the second planet from the sun and is known for its thick atmosphere.",rotationSpeed:.03,orbitSpeed:.02},{name:"Earth",radius:.1,distance:6.5,color:3381759,info:"Earth is the third planet from the sun and is the only known planet to support life.",rotationSpeed:.04,orbitSpeed:.01},{name:"Mars",radius:.1,distance:9.5,color:16729344,info:"Mars is the fourth planet from the sun and is known as the Red Planet due to its reddish appearance.",rotationSpeed:.05,orbitSpeed:.009},{name:"Jupiter",radius:.25,distance:10.7,color:16113232,info:"Jupiter is the fifth planet from the sun and is the largest planet in our solar system.",rotationSpeed:.06,orbitSpeed:.008},{name:"Saturn",radius:.2,distance:16,color:15657130,info:"Saturn is the sixth planet from the sun and is known for its large ring system.",rotationSpeed:.07,orbitSpeed:.007},{name:"Uranus",radius:.15,distance:25.7,color:6724095,info:"Uranus is the seventh planet from the sun and is known for its unique tilt on its axis.",rotationSpeed:.08,orbitSpeed:.006},{name:"Neptune",radius:.15,distance:36.6,color:3394815,info:"Neptune is the eighth planet from the sun and is known for its blue color.",rotationSpeed:.08,orbitSpeed:.005}],M=new wt().load("Texture_planets/Sun-texture.jpg"),w=new at(v[0].radius,64,64),L=new Nt({map:M}),x=new Xe(w,L);h.add(x),d.push(x);for(var E=1;E<v.length;E++){const te=v[E].name==="Earth";var A=new at(v[E].radius,te?180:64,te?90:64),F=new wt().load(te?"Texture_planets/Earth2-texture.jpg":"Texture_planets/"+v[E].name+"-texture.jpg"),N;if(te){F.colorSpace=Ot,F.anisotropy=Math.min(8,c.capabilities.getMaxAnisotropy());const le=new wt().load("Texture_planets/Earth-bump-map.jpg");N=new Fn({map:F,displacementMap:le,displacementScale:.006,bumpMap:le,bumpScale:.0015,shininess:8});const z=A,Q=N,Z=F;s.own(()=>{z.dispose(),Q.dispose(),Z.dispose(),le.dispose()})}else N=new Nt({map:F});var P=new Xe(A,N);P.position.x=v[E].distance,h.add(P),d.push(P)}var D=new ki(16777215,1,100);D.position.set(0,0,0),r.add(D),D.intensity=2,D.color.setHex(16777215);var R=new Yr(16777215,.5);r.add(R),o.position.set(10,5,10),o.lookAt(0,0,0);for(var E=0;E<v.length;E++){var k=new qr(0,0,v[E].distance,v[E].distance,0,2*Math.PI,!1,0),$=k.getPoints(50),V=new dt().setFromPoints($),q=new fi({color:v[E].color}),j=new Ur(V,q);j.rotation.x=Math.PI/2,h.add(j),y.push(j)}for(var B=[],E=0;E<v.length;E++){var X=new dt,ae=new fi({color:v[E].color}),re=new Ur(X,ae);h.add(re),B.push(re)}s.listen("resize",()=>{l.width=window.innerWidth,l.height=window.innerHeight,o.updateProjectionMatrix(),o.aspect=l.width/l.height,c.setSize(l.width,l.height)});const oe=d[3],ee=.027,Ee=.28,ve=new wt().load("Texture_planets/Moon-texture.jpg");ve.colorSpace=Ot,ve.anisotropy=Math.min(8,c.capabilities.getMaxAnisotropy());const Me=new Xe(new at(ee,48,32),new $i({map:ve,roughness:1,metalness:0}));Me.position.copy(oe.position).add(new I(Ee,0,0)),h.add(Me);const he=new Fo(new dt().setFromPoints(Array.from({length:96},(te,le)=>new I(Ee*Math.cos(le/96*Math.PI*2),0,Ee*Math.sin(le/96*Math.PI*2)))),new fi({color:10333892,transparent:!0,opacity:.6}));h.add(he),s.own(()=>{Me.geometry.dispose(),Me.material.dispose(),ve.dispose(),he.geometry.dispose(),he.material.dispose()});const Te=d[v.findIndex(te=>te.name==="Jupiter")],se=.041,J=.65,me=new wt().load("Texture_planets/Ganymede-texture.jpg");me.colorSpace=Ot,me.anisotropy=Math.min(8,c.capabilities.getMaxAnisotropy());const xe=new Xe(new at(se,48,32),new $i({map:me,roughness:1,metalness:0}));xe.position.copy(Te.position).add(new I(J,0,0)),h.add(xe);const de=new Fo(new dt().setFromPoints(Array.from({length:96},(te,le)=>new I(J*Math.cos(le/96*Math.PI*2),0,J*Math.sin(le/96*Math.PI*2)))),new fi({color:12174810,transparent:!0,opacity:.6}));de.position.copy(Te.position),h.add(de),s.own(()=>{xe.geometry.dispose(),xe.material.dispose(),me.dispose(),de.geometry.dispose(),de.material.dispose()});const Re=[...d,Me,xe],Le=[...v,{name:"Moon",radius:ee,info:"Earth’s natural satellite. Watch it orbit Earth as both travel around the Sun. The lunar orbit and speed are exaggerated for visibility. Surface imagery: NASA’s Scientific Visualization Studio / LROC (CGI Moon Kit)."},{name:"Ganymede",radius:se,info:"Ganymede is Jupiter’s largest moon and the largest moon in the Solar System. Explore its contrasting dark cratered terrain and bright grooved terrain. It travels around Jupiter as Jupiter orbits the Sun. Sizes, distances and speeds are exaggerated for visibility. Surface mosaic: NASA / JPL / USGS, Voyager and Galileo spacecraft."}],we=eg({Vector3:I,planets:Le,bodies:Re,camera:o,controls:u,lifetime:s}),je=new Zr,Ge=new pe,C=new I;let S=null;s.listen("pointerdown",te=>{te.target!==a||te.button!==0||(S={x:te.clientX,y:te.clientY,id:te.pointerId,dragged:!1})}),s.listen("pointermove",te=>{S&&te.pointerId===S.id&&Math.hypot(te.clientX-S.x,te.clientY-S.y)>6&&(S.dragged=!0)}),s.listen("pointercancel",()=>{S=null}),s.listen("pointerup",te=>{const le=S;if(S=null,!le||le.id!==te.pointerId||le.dragged||te.target!==a)return;const z=a.getBoundingClientRect();Ge.set((te.clientX-z.left)/z.width*2-1,-(te.clientY-z.top)/z.height*2+1),je.setFromCamera(Ge,o);const Q=je.intersectObjects(Re,!1)[0];for(const fe of we.researchSites){if(!fe.marker.visible||!fe.marker.parent.visible)continue;const ge=je.intersectObject(fe.marker,!1)[0];if(ge&&(!Q||ge.distance<Q.distance)){fe.openSite();return}}let Z=Q?Re.indexOf(Q.object):-1;if(Z<0){let fe=10;Re.forEach((ge,ye)=>{if(C.copy(ge.position).project(o),C.z<-1||C.z>1)return;const Ae=Math.hypot((C.x+1)*z.width/2+z.left-te.clientX,(1-C.y)*z.height/2+z.top-te.clientY);Ae<fe&&(fe=Ae,Z=ye)})}Z>=0&&we.selectBody(Z)});let Y=0;function ce(){e(ce);const te=Math.min(m.getDelta(),.1);we.paused||(Y+=te);for(var le=0;le<d.length;le++){var z=d[le],Q=v[le];we.paused||(z.rotation.y+=Q.rotationSpeed*te),z.position.x=Q.distance*Math.cos(Q.orbitSpeed*Y*10),z.position.z=Q.distance*Math.sin(Q.orbitSpeed*Y*10),g[le].push(d[le].position.clone()),g[le].length>5&&g[le].shift();var Z=B[le].geometry;Z.setFromPoints(g[le])}const fe=Y*1.2;Me.position.copy(oe.position).add(new I(Ee*Math.cos(fe),0,Ee*Math.sin(fe))),Me.rotation.y=-fe,he.position.copy(oe.position),he.visible=we.showOrbits;const ge=Y*.75;xe.position.copy(Te.position).add(new I(J*Math.cos(ge),0,J*Math.sin(ge))),xe.rotation.y=-ge,de.position.copy(Te.position),de.visible=we.showOrbits,y.forEach(ye=>{ye.visible=we.showOrbits}),B.forEach(ye=>{ye.visible=we.showOrbits}),we.update(te),u.update(),c.setSize(l.width,l.height),c.render(r,o)}ce()}function Kr(){const s=ya(),e=q=>s.frame(q);s.listen("click",()=>{document.getElementById("bg-music").play()}),xa.onclick=function(){t(),ba()},va.onclick=function(){t(),Ma()},_a.onclick=function(){t(),Kr()};function t(){document.querySelectorAll(".lil-gui").forEach(q=>q.remove()),document.querySelectorAll(".tomography-status").forEach(q=>q.remove()),document.querySelectorAll("button").forEach(q=>{(q.textContent.includes("Full Earth")||q.textContent.includes("Half Earth")||q.textContent.includes("Hidden (click for Full)"))&&q.remove()}),document.querySelectorAll("canvas").forEach(q=>{q.width===256&&q.height===32&&q.remove()});for(let q=n.children.length-1;q>=0;q--){let j=n.children[q];j instanceof Xe&&(j.geometry.dispose(),j.material.dispose(),n.remove(j))}}var n=new Wr,i=new Lt(75,window.innerWidth/window.innerHeight,.005,1e3);const r=document.querySelector(".webgl");var o=new Ji({canvas:r});o.setPixelRatio(2);const a={width:innerWidth,height:innerHeight};var c=new Jr(i,o.domElement);s.own(()=>{c.dispose(),o.dispose()}),c.enableZoom=!0,c.enableRotate=!0,c.minDistance=0,c.maxDistance=50,c.rotateSpeed=.5,c.zoomSpeed=.5,c.enableDamping=!0;var l=new wt().load("Texture_planets/Milkyway.jpg"),u=new at(100,64,64),h=new Nt({map:l});h.side=mt,h.renderOrder=-1;var d=new Xe(u,h);n.add(d);for(var m=[{name:"Earth",radius:.11,color:3381759,info:"Earth is the third planet from the sun and is the only known planet to support life."}],_=0;_<m.length;_++){var f=new at(m[_].radius,720,360),p=new wt().load("Texture_planets/Earth2-texture.jpg"),b=new wt().load("Texture_planets/Earth-bump-map.jpg",q=>M.alignSurface(q,.11,.015)),y=new Fn({map:p,displacementMap:b,displacementScale:.015}),g=new Xe(f,y);g.position.set(0,0,0),n.add(g)}const v=Hl();v.layers;const M=ga(g,.11,v.layerHost,{researchEnabled:!0,atmosphereEnabled:!1,detailHost:v.detailHost,onSelect:()=>v.showDetails()});v.onHideDetails=()=>M.stopMedia(),s.own(()=>{M.dispose(),v.dispose()});let w=null;const L=new Zr;s.listen("pointerdown",q=>{w=q.target===r&&q.button===0?{x:q.clientX,y:q.clientY}:null}),s.listen("pointerup",q=>{if(!w||q.target!==r||!g.parent||v.root.hidden)return;const j=Math.hypot(q.clientX-w.x,q.clientY-w.y);if(w=null,j>6)return;const B=r.getBoundingClientRect();L.setFromCamera(new pe((q.clientX-B.left)/B.width*2-1,-(q.clientY-B.top)/B.height*2+1),i);const X=M.sites.filter(oe=>oe.marker.visible&&oe.marker.parent.visible),ae=L.intersectObjects(X.map(oe=>oe.marker),!1)[0],re=L.intersectObject(g,!1)[0];ae&&(!re||ae.distance<re.distance)&&X.find(oe=>oe.marker===ae.object).openSite()});const x=new ma;let E=document.getElementById("cut-earth-button");E.style.display="block",E.onclick=function(){M.stopMedia(),v.root.hidden=!0,t(),N()};var A=g.geometry,F=g.material;function N(){var q=new wt().load("Texture_planets/Milkyway.jpg"),j=new at(100,64,64),B=new Nt({map:q});B.side=mt,B.renderOrder=-1;var X=new Xe(j,B);n.add(X);const re=[{name:"Earth",radius:.11,color:3381759,info:"Earth is the third planet from the Sun and the only known planet to support life."}][0].radius,oe=re*.55,ee=new at(re,180,90),Ee=new wt().load("Texture_planets/Earth2-texture.jpg"),ve=new wt().load("Texture_planets/Earth-bump-map.jpg"),Me=new Fn({map:Ee,displacementMap:ve,displacementScale:.01,transparent:!0,opacity:.2,side:Mn,depthWrite:!1,blending:gn}),he=new Xe(ee,Me);n.add(he);const Te=new at(re,180,90,0,Math.PI,0,Math.PI),se=new wt().load("Texture_planets/Earth2-half-texture.jpg"),J=new wt().load("Texture_planets/Earth-half-bump-map.jpg"),me=new Fn({map:se,displacementMap:J,displacementScale:.01,transparent:!0,opacity:.2,side:Mn,depthWrite:!1,blending:gn}),xe=new Xe(Te,me);xe.visible=!1,n.add(xe),he.renderOrder=0,xe.renderOrder=1;const de=new at(oe,64,64),Re=new $i({color:5592405,roughness:.7,metalness:.4}),Le=new Xe(de,Re);n.add(Le);const we=new Bm(14281215,2495261,.75),je=new ki(16777215,1.8,2);je.position.set(re*3,re*2.2,re*3.5);const Ge=new ki(7514111,1.3,2);Ge.position.set(-re*3,re*.8,-re*2.5),Le.add(we,je,Ge);const C=64;let S,Y;function ce(Oe){S&&n.remove(S,Y);const We=new Fn({color:4159999,emissive:465741,emissiveIntensity:.45,specular:14214911,shininess:85,transparent:!0,opacity:.74,side:Mn,depthWrite:!1}),Ze=new Fn({color:16732223,emissive:4852485,emissiveIntensity:.4,specular:16768728,shininess:78,transparent:!0,opacity:.74,side:Mn,depthWrite:!1}),ht=12e4;S=new al(Oe,We,!1,!1,ht),Y=new al(Oe,Ze,!1,!1,ht),S.scale.setScalar(re),Y.scale.setScalar(re),S.renderOrder=3,Y.renderOrder=4,n.add(S,Y)}const te=[];for(let Oe=25;Oe<=2900;Oe+=25)te.push(Oe);const le="SP12RTS_5defquid/",Q=te.map(Oe=>`SP12RTS..ES.${String(Oe).padStart(4,"0")}.eqdst.5.latlon.dat`).map(async Oe=>{const We=await fetch(`${le}${Oe}`);if(!We.ok)throw new Error(`Could not load ${Oe} (${We.status})`);return We.text()}),Z=new ll({width:300});Z.domElement.style.cssText=`
    position:absolute;
    top:120px;
    right:20px;
    z-index:100;
    background:rgba(0,0,0,0.6);
    border-radius:8px;
  `;const fe=document.createElement("div");fe.className="tomography-status",fe.textContent="Loading tomography isolayers…",fe.style.cssText=`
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
  `,document.body.appendChild(fe);const ge={fastThreshold:.5,slowThreshold:.6,opacity:.72,surfaceOpacity:.2,depthMin:800,depthMax:2850};let ye=null;function Ae(){return new Promise(Oe=>e(Oe))}function Ce(Oe,We,Ze,ht,T,W,K){const G=(ht+1)*.5*(Ze-1),ie=(T+1)*.5*(Ze-1),Pe=(W+1)*.5*(Ze-1),Se=Math.floor(G),Ie=Math.floor(ie),ze=Math.floor(Pe),Ue=G-Se,Fe=ie-Ie,Ne=Pe-ze;for(let Ye=0;Ye<=1;Ye++){const rt=ze+Ye;if(rt<=0||rt>=Ze-1)continue;const ot=Ye?Ne:1-Ne;for(let Mt=0;Mt<=1;Mt++){const et=Ie+Mt;if(et<=0||et>=Ze-1)continue;const $e=Mt?Fe:1-Fe;for(let $t=0;$t<=1;$t++){const it=Se+$t;if(it<=0||it>=Ze-1)continue;const Bt=($t?Ue:1-Ue)*$e*ot,Si=rt*Ze*Ze+et*Ze+it;Oe[Si]+=K*Bt,We[Si]+=Bt}}}}async function De(Oe){const We=C,Ze=We**3,ht=new Float32Array(Ze),T=new Float32Array(Ze);for(let Se=0;Se<Oe.length;Se++){const Ie=1-te[Se]/6371,ze=Oe[Se].trim().split(`
`);for(const Ue of ze){const Fe=Ue.trim().split(/\s+/);if(Fe.length<3)continue;const Ne=Number(Fe[0])*Math.PI/180;let Ye=Number(Fe[1]);Ye>180&&(Ye-=360);const rt=Ye*Math.PI/180,ot=Number(Fe[2]);if(!Number.isFinite(ot))continue;const Mt=Math.cos(Ne);Ce(ht,T,We,Ie*Mt*Math.cos(rt),Ie*Math.sin(Ne),Ie*Mt*Math.sin(rt),ot)}Se%12===0&&await Ae()}let W=new Float32Array(Ze),K=new Uint8Array(Ze);for(let Se=0;Se<Ze;Se++)T[Se]>1e-5&&(W[Se]=ht[Se]/T[Se],K[Se]=1);const G=We,ie=We*We;for(let Se=0;Se<3;Se++){const Ie=W.slice(),ze=K.slice();for(let Ue=1;Ue<We-1;Ue++){const Fe=Ue/(We-1)*2-1;for(let Ne=1;Ne<We-1;Ne++){const Ye=Ne/(We-1)*2-1;for(let rt=1;rt<We-1;rt++){const ot=Ue*ie+Ne*G+rt;if(K[ot])continue;const Mt=rt/(We-1)*2-1,et=Math.sqrt(Mt*Mt+Ye*Ye+Fe*Fe);if(et<1-2900/6371||et>1.01)continue;const $e=[ot-1,ot+1,ot-G,ot+G,ot-ie,ot+ie];let $t=0,it=0;for(const Bt of $e)K[Bt]&&($t+=W[Bt],it++);it>=2&&(Ie[ot]=$t/it,ze[ot]=1)}}}W=Ie,K=ze,await Ae()}const Pe=new Float32Array(Ze);for(let Se=0;Se<We;Se++){const Ie=Se/(We-1)*2-1;for(let ze=0;ze<We;ze++){const Ue=ze/(We-1)*2-1;for(let Fe=0;Fe<We;Fe++){const Ne=Fe/(We-1)*2-1;Pe[Se*ie+ze*G+Fe]=(1-Math.sqrt(Ne*Ne+Ue*Ue+Ie*Ie))*6371}}}return{field:W,populated:K,depthByCell:Pe}}function ke(){if(!ye)return;const{field:Oe,populated:We,depthByCell:Ze}=ye,ht=new Float32Array(Oe.length),T=new Float32Array(Oe.length);for(let G=0;G<Oe.length;G++){const ie=Ze[G];!We[G]||ie<ge.depthMin||ie>ge.depthMax||(Oe[G]>0&&(ht[G]=Oe[G]),Oe[G]<0&&(T[G]=-Oe[G]))}S.field=ht,Y.field=T,S.isolation=ge.fastThreshold,Y.isolation=ge.slowThreshold,S.material.opacity=ge.opacity,Y.material.opacity=ge.opacity,S.normal_cache.fill(0),Y.normal_cache.fill(0),S.update(),Y.update(),S.visible=S.count>0,Y.visible=Y.count>0;const W=Math.round(S.count/3),K=Math.round(Y.count/3);fe.textContent=`Isolayers ready: ${W.toLocaleString()} fast (blue), ${K.toLocaleString()} slow (red)`,console.log(`✅ Mantle anomalies rendered: ${W} fast and ${K} slow triangles`)}ce(C),Promise.all(Q).then(De).then(Oe=>{ye=Oe,ke()}).catch(Oe=>{fe.textContent=`Tomography loading failed: ${Oe.message}`,fe.style.color="#ff8b80",console.error("Tomography loading failed:",Oe)}),Z.add(ge,"fastThreshold",.2,2.5,.1).name("Fast dlnVs (+%)").onFinishChange(ke),Z.add(ge,"slowThreshold",.2,2.5,.1).name("Slow dlnVs (-%)").onFinishChange(ke),Z.add(ge,"opacity",.1,1,.05).name("Isolayer opacity").onChange(ke),Z.add(ge,"surfaceOpacity",0,1,.05).name("Surface opacity").onChange(Oe=>{O===0&&(he.material.opacity=Oe),O===1&&(xe.material.opacity=Oe)}),Z.add(ge,"depthMin",0,2800,100).name("Min Depth (km)").onFinishChange(ke),Z.add(ge,"depthMax",100,2900,100).name("Max Depth (km)").onFinishChange(ke);function Je(Oe,We,Ze){const ht=Oe.material.opacity,T=300,W=performance.now();function K(G){const ie=Math.min((G-W)/T,1);Oe.material.opacity=ht+(We-ht)*ie,ie<1?e(K):Ze&&Ze()}e(K),Oe.visible=!0}const U=document.createElement("button");U.textContent="🌍 Full Earth (click for Half)",U.style.cssText=`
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
  `,U.onmouseenter=()=>U.style.background="rgba(255,255,255,0.2)",U.onmouseleave=()=>U.style.background="rgba(0,0,0,0.7)",document.body.appendChild(U);let O=0,H=!1;U.addEventListener("click",()=>{H||(H=!0,O=(O+1)%3,O===0?(Je(he,ge.surfaceOpacity,()=>H=!1),Je(xe,0,()=>H=!1),U.textContent="🌍 Full Earth (click for Half)"):O===1?(Je(he,0,()=>H=!1),Je(xe,ge.surfaceOpacity,()=>H=!1),U.textContent="🌓 Half Earth (click to Hide)"):(Je(he,0,()=>H=!1),Je(xe,0,()=>H=!1),U.textContent="❌ Hidden (click for Full)"))});const ne=document.createElement("canvas");ne.width=256,ne.height=32;const ue=ne.getContext("2d"),be=ue.createLinearGradient(0,0,256,0);be.addColorStop(0,"red"),be.addColorStop(1,"blue"),ue.fillStyle=be,ue.fillRect(0,0,256,32);const Be=new tm(ne),Ke=new Vr(.05,.05*.12),ut=new Nt({map:Be,side:mt,transparent:!0}),Ve=new Xe(Ke,ut);Ve.rotation.y=-Math.PI/2,Ve.rotation.x=-Math.PI,Ve.position.set(.1,-.1,0),n.add(Ve),new tg().load("https://threejs.org/examples/fonts/helvetiker_regular.typeface.json",function(Oe){var We="Warm",Ze="Cold",ht=new sl(We,{font:Oe,size:.003,height:.0015}),T=new sl(Ze,{font:Oe,size:.003,height:.0015}),W=new Nt({color:16777215,side:Mn}),K=new Xe(ht,W),G=new Xe(T,W);K.position.set(.1,-.1,.04),K.rotation.y=Math.PI/2,G.position.set(.1,-.1,-.03),G.rotation.y=K.rotation.y,n.add(K),n.add(G)});function nt(){e(nt),c.update(),o.setSize(a.width,a.height),i.aspect=r.offsetWidth/r.offsetHeight,i.updateProjectionMatrix(),o.render(n,i)}nt()}let P=document.getElementById("exit-clipping-button");P.style.display="block",P.onclick=function(){t(),D()};function D(){v.root.hidden=!1;var q=new wt().load("Texture_planets/Milkyway.jpg"),j=new at(100,64,64),B=new Nt({map:q});B.side=mt,B.renderOrder=-1;var X=new Xe(j,B);n.add(X),g.material=F,g.geometry=A,F=null,A=null,g.material.needsUpdate=!0,g.geometry.needsUpdate=!0,n.add(g),i.lookAt(g.position)}var R=new ki(16777215,1,100);R.position.set(0,3,3),n.add(R),R.intensity=.5,R.color.setHex(16777215);var k=new Yr(16777215,.8);n.add(k),i.position.z=5,i.position.set(.25,0,0),i.lookAt(g.position),s.listen("resize",()=>{a.width=window.innerWidth,a.height=window.innerHeight,i.updateProjectionMatrix(),i.aspect=a.width/a.height,o.setSize(a.width,a.height)});const $=()=>{o.render(n,i),e($)};$();function V(){e(V),M.update(Math.min(x.getDelta(),.1)),c.update(),o.setSize(a.width,a.height),o.render(n,i)}V()}document.querySelector(".menu-toggle").addEventListener("click",ag);document.querySelectorAll(".content a:not(.standalone-link)").forEach(s=>{s.addEventListener("click",function(){var e=this.textContent.trim();og(e)})});function ag(){var s=document.getElementById("sidebar");s.classList.toggle("open"),s.classList.contains("open")?(document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(e=>{e.style.display="none"}),document.querySelectorAll(".lil-gui, button").forEach(e=>{e.style.zIndex="1"})):(document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(e=>{e.style.display="block",e.style.opacity="1"}),document.querySelectorAll(".lil-gui, button").forEach(e=>{e.style.zIndex="101"}))}function og(s){document.querySelectorAll("#composition-chart-container, .simulation-time, #solar-explorer, #earth-workspace").forEach(n=>{n.style.display="none"});var e=document.getElementById("sidebar"),t=document.getElementById("sidebarContent");document.querySelectorAll(".lil-gui, button").forEach(n=>{n.style.zIndex="1"}),s==="About me"?fetch("files/about_me.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="Research"?fetch("files/research.html").then(n=>n.text()).then(n=>{t.innerHTML=n,cg()}):s==="Publications"?fetch("files/publications.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="View my CV"?fetch("files/curriculum.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="Outreach"?fetch("files/outreach.html").then(n=>{if(!n.ok)throw new Error("Outreach unavailable");return n.text()}).then(n=>{t.innerHTML=n}).catch(()=>{t.textContent="Unable to load Outreach. Please try again."}):s==="Social Networks"||s==="Connect"?fetch("files/social_networks.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="Model Gallery"?fetch("files/model_gallery.html").then(n=>n.text()).then(n=>{t.innerHTML=n}):s==="News"&&fetch("files/news.html").then(n=>n.text()).then(n=>{t.innerHTML=n,lg()}),e.classList.add("open")}function lg(){document.querySelectorAll(".news-frame").forEach(s=>{const e=s.querySelector(".news-summary p");if(e&&e.scrollHeight>e.clientHeight+5){const t=document.createElement("button");t.className="expand-btn",t.textContent="Show more",t.onclick=()=>{const n=s.classList.toggle("expanded");t.textContent=n?"Show less":"Show more"},s.appendChild(t)}}),document.querySelectorAll(".news-image").forEach(s=>{s.style.cursor="pointer",s.addEventListener("click",()=>ug(s.src,s.alt))})}function cg(){document.querySelectorAll(".toggle-btn").forEach(s=>{s.addEventListener("click",()=>{const e=s.closest(".research-card");e&&(e.classList.toggle("expanded"),s.textContent=e.classList.contains("expanded")?"Show less":"Show more")})})}function ug(s,e){const t=document.createElement("div");t.className="lightbox-overlay";const n=document.createElement("img");n.src=s,n.alt=e,n.className="lightbox-image";const i=document.createElement("span");i.className="lightbox-close",i.innerHTML="&times;",i.onclick=()=>document.body.removeChild(t),t.appendChild(n),t.appendChild(i),document.body.appendChild(t),t.addEventListener("click",r=>{r.target===t&&document.body.removeChild(t)})}const Gs=document.getElementById("bg-music"),Rr=document.getElementById("volume-slider");Gs&&Rr&&(Gs.volume=Rr.value,Rr.addEventListener("input",()=>{Gs.volume=Rr.value}));
