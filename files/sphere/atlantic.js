// Two inland reference sites. Do not interpret their separation as basin width.
import {plateAt,trace} from './plate-geometry.js';

const sites = [
 {name:'Brazil',lon:-43,lat:-17},
 {name:'Angola',lon:16,lat:-14}
];
const rad=Math.PI/180;
export function sitePairs(db){
 const tracks=sites.map(site=>trace(db,{...site,plate:plateAt(db,site.lon,site.lat),frame:'pmag'}));
 const result=new Map();
 db.ages.forEach((t,i)=>{
  const [a,b]=tracks.map(rows=>rows[i]);
  if(![a.lat,b.lat,a.lon,b.lon].every(Number.isFinite))return;
  const h=Math.sin((a.lat-b.lat)*rad/2)**2+
   Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((a.lon-b.lon)*rad/2)**2;
  result.set(t,{a,b,km:2*6371*Math.asin(Math.sqrt(Math.min(1,h)))});
 });
 return result;
}
let loaded;
export function atlanticSites(){
 return loaded??=fetch(new URL('./plate-paths.json',import.meta.url))
  .then(r=>{if(!r.ok)throw Error('No rotations available');return r.json()})
  .then(sitePairs).catch(e=>{loaded=null;throw e});
}
export function drawSites(ctx,project,pair){
 if(!pair)return;
 const canvas=ctx.canvas,w=canvas.width,h=canvas.height;
 const scale=w/Math.max(canvas.clientWidth,1),fs=Math.min(14,Math.max(11,canvas.clientWidth*.032))*scale;
 const left=project(pair.a.lon,pair.a.lat),right=project(pair.b.lon,pair.b.lat);
 const sign=left[0]<=right[0]?-1:1;
 ctx.save();
 ctx.font='550 '+fs+'px "DM Sans",sans-serif';ctx.textBaseline='middle';
 ctx.lineWidth=1.25*scale;ctx.lineJoin='round';ctx.lineCap='round';
 const visible=([,,z=1])=>z>=0;
 for(const [i,pt] of [left,right].entries()){
  if(!visible(pt))continue;
  const [x,y]=pt,ink=i?'#ffd394':'#bdf4ff';
  const direction=i?-sign:sign;
  const text=sites[i].name,ww=ctx.measureText(text).width+fs,hh=fs*1.78;
  const pad=2*scale;
  const edge=x+direction*fs*1.35;
  const tx=Math.min(w-ww-pad,Math.max(pad,edge-(direction<0?ww:0)));
  const ty=Math.min(h-hh-pad,Math.max(pad,y+(i?1:-1)*fs*1.63-hh/2));
  ctx.strokeStyle='#092338';ctx.lineWidth=3*scale;
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(Math.max(tx,Math.min(tx+ww,x)),ty+hh/2);ctx.stroke();
  ctx.strokeStyle=ink;ctx.lineWidth=scale;ctx.stroke();
  ctx.beginPath();ctx.roundRect(tx,ty,ww,hh,fs*.32);ctx.fillStyle='#031826ec';ctx.fill();
  ctx.fillStyle=ink;ctx.fillText(text,tx+.5*fs,ty+hh*.5);
 }
 for(const [i,pt] of [left,right].entries()){
  if(!visible(pt))continue;
  ctx.beginPath();ctx.arc(pt[0],pt[1],scale*4.1,0,2*Math.PI);
  ctx.lineWidth=1.85*scale;ctx.strokeStyle='#06213b';ctx.fillStyle=i?'#ffd394':'#bdf4ff';ctx.fill();ctx.stroke();
 }
 ctx.restore();
}
