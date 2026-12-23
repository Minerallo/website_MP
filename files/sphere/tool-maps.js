// Schematic thumbnails, sampled in geographic coordinates from the Explorer data.
// These views never supply numerical values to the research workspace.
const views={
 submap:[145,37,52],etopo:[-76,-18,85],quakes:[117,-4,77],slabs:[-73,-18,42],
 gmrt:[-34,26,74],faults:[29,37,32],cmt:[-179,-18,59],plates:[-106,-12,128],gmt:[86,32,42]
};
const relief=[
 [0,3,10,27],[79,6,39,77],[101,15,71,118],[124,31,132,163],[138,98,201,197],
 [140,80,129,109],[146,128,161,113],[159,205,187,128],[181,199,144,90],[204,246,227,191],[225,255,255,248]
];
const palette=Array.from({length:256},(_,v)=>{
 const i=relief.findIndex(p=>p[0]>=v);
 if(i<=0)return relief[i===0?0:relief.length-1].slice(1);
 const a=relief[i-1],b=relief[i];
 return a.slice(1).map((base,j)=>base+(b[j+1]-base)*(v-a[0])/(b[0]-a[0]));
});
let base;
function terrain(){
 if(!base)base=(async()=>{
  const img=new Image();
  img.src='../Texture_planets/Earth-ETOPO2022-4k.jpg';
  await img.decode();
  const off=document.createElement('canvas'),w=off.width=img.naturalWidth,h=off.height=img.naturalHeight;
  const g=off.getContext('2d',{willReadFrequently:true});
  g.drawImage(img,0,0);
  const depths=new Uint8Array(w*h);
  for(let row=0;row<h;row+=128){
   const pixels=g.getImageData(0,row,w,Math.min(128,h-row)).data;
   for(let i=0;i<pixels.length;i+=4)depths[row*w+i/4]=pixels[i];
  }
  off.width=off.height=1;
  return {depths,w,h};
 })();
 return base;
}
const sources={submap:'./sphere/trench.json',slabs:'./sphere/slab-sections.json',
 quakes:'../data/earthquakes-year.json',cmt:'../data/earthquakes-year.json',
 faults:'../data/earth-active-faults.json',plates:'../data/plate-boundary-steps.json'};
async function overlay(key){
 if(!sources[key])return;
 const r=await fetch(sources[key]);
 if(!r.ok)throw Error(r.status);
 return r.json();
}
const wrap=lon=>((lon+180)%360+360)%360-180;
export async function drawMap(canvas,key){
 const [{depths,w,h},data]=await Promise.all([terrain(),overlay(key)]);
 const [lon,lat,span]=views[key],width=canvas.width=720,height=canvas.height=360;
 const g=canvas.getContext('2d'),pixels=g.createImageData(width,height);
 const dx=width/span,dy=dx/Math.cos(lat*Math.PI/180);
 const px=x=>width/2+wrap(x-lon)*dx,py=y=>height/2+(lat-y)*dy;
 const shade=data ? .72 : 1;
 for(let y=0;y<height;y++){
  const row=Math.max(1,Math.min(h-2,Math.floor((90-lat+(y-height/2)/dy)*h/180)));
  for(let x=0;x<width;x++){
   const col=Math.max(1,Math.min(w-2,Math.floor((180+wrap(lon+(x-width/2)/dx))*w/360)));
   const k=row*w+col,d=depths[k],rgb=palette[d];
   const illumination=shade*(1+Math.max(-.42,Math.min(.56,(depths[k+1]-depths[k-1]+depths[k+w]-depths[k-w])*.044)));
   const i=4*(y*width+x);
   for(let j=0;j<3;j++)pixels.data[i+j]=rgb[j]*illumination;
   pixels.data[i+3]=255;
  }
 }
 g.putImageData(pixels,0,0);
 const dot=(x,y,size,color)=>{
  const a=px(x),b=py(y);
  if(a<0||a>width||b<0||b>height)return;
  g.beginPath();g.arc(a,b,size,0,Math.PI*2);
  g.fillStyle=color;g.fill();g.strokeStyle='#001220b0';g.lineWidth=.9;g.stroke();
 };
 if(key==='submap'){
  for(const p of data)dot(p.lon,p.lat,4.1,'#ffce69');
 }else if(key==='quakes'||key==='cmt'){
  for(const event of data.features){
   const [x,y,z]=event.geometry.coordinates;
   dot(x,y,1.6+(event.properties.mag-4.5)*1.4,z<70?'#fff398df':z<300?'#ff8256df':'#d199ffeb');
  }
 }else if(key==='slabs'){
  const m=data.models.find(m=>m.code==='sam');
  for(const [r,c,...v] of m.rows){
   for(let i=0;i<v.length;i+=2){
    const u=px(m.x+(c+i/2)*data.step),b=py(m.y+r*data.step);
    const depth=v[i]/10;
    g.fillStyle=depth<50?'#fbe787d9':depth<100?'#fbae60da':depth<200?'#ef694bdb':depth<350?'#c84678d9':'#895bbcdb';
    g.fillRect(u-dx*.1,b-dy*.1,dx*.2+.6,dy*.2+.6);
   }
  }
 }else if(key==='faults'||key==='plates'){
  const color={SUB:'#fa8f5a',OTF:'#ffe09a',CTF:'#ffe09a',OSR:'#65fff6',CRB:'#65fff6'};
  g.lineJoin=g.lineCap='round';
  for(const line of key==='faults'?data:data.features){
   const points=line.geometry?.coordinates||line;
   if(Math.abs(px(points[0][0])-width/2)>width||Math.abs(py(points[0][1])-height/2)>height)continue;
   g.beginPath();let last;
   for(const [x,y] of points){
    const a=px(x);
    if(last===undefined||Math.abs(a-last)>width)g.moveTo(a,py(y));else g.lineTo(a,py(y));
    last=a;
   }
   g.strokeStyle=key==='faults'?'#ffcb70':color[line.properties.STEPCLASS]||'#eef8fe';
   g.lineWidth=key==='faults'?1.7:3.1;g.stroke();
  }
 }
}
