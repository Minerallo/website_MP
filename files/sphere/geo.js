// Great-circle distances in km. Bearings are clockwise from north.
import {distance} from './trench-motion.js';
const rad=Math.PI/180,R=6371;
export const wrap=x=>((x+180)%360+360)%360-180;
export function bearing(a,b){
 const d=(b.lon-a.lon)*rad,y=a.lat*rad,z=b.lat*rad;
 return Math.atan2(Math.sin(d)*Math.cos(z),Math.cos(y)*Math.sin(z)-Math.sin(y)*Math.cos(z)*Math.cos(d))/rad;
}
export function destination(a,az,km){
 const b=az*rad,d=km/R,p=a.lat*rad;
 const lat=Math.asin(Math.max(-1,Math.min(1,Math.sin(p)*Math.cos(d)+Math.cos(p)*Math.sin(d)*Math.cos(b))));
 return {lon:wrap(a.lon+Math.atan2(Math.sin(b)*Math.sin(d)*Math.cos(p),Math.cos(d)-Math.sin(p)*Math.sin(lat))/rad),lat:lat/rad};
}
export function offset(a,az,p){
 const d=distance(a,p)/R,b=(bearing(a,p)-az)*rad;
 return {along:R*Math.atan2(Math.sin(d)*Math.cos(b),Math.cos(d)),across:R*Math.asin(Math.max(-1,Math.min(1,Math.sin(d)*Math.sin(b))))};
}
export function slabIndex(bundle){
 const cells=new Map();
 for(const model of bundle.models){
  for(const [row,start,...values] of model.rows){
   for(let k=0;k<values.length;k+=2){
    const key=(Math.round(model.y*5)+row)*1800+((Math.round(model.x*5)+start+k/2)%1800+1800)%1800;
    if(!cells.has(key))cells.set(key,[]);
    cells.get(key).push([model.code,values[k]/10,values[k+1]<0?null:values[k+1]/10]);
   }
  }
 }
 return p=>cells.get(Math.round(p.lat*5)*1800+(Math.round(p.lon*5)+1800)%1800)||[];
}
export function section(a,b,halfWidth,grid,slabs,events){
 const length=distance(a,b),az=bearing(a,b);
 if(!(length>=20&&length<=18000))throw Error('Place the two ends between 20 and 18,000 km apart.');
 const count=Math.ceil(length/Math.max(5,length/760)),samples=[],models=new Set();
 for(let i=0;i<=count;i++){
  const along=i/count*length,p=destination(a,az,along);
  const [age,water,sed]=grid.sampleCell(p.lon,p.lat);
  const data=Object.fromEntries(slabs(p).map(([id,z,u])=>{models.add(id);return [id,{z,u}]}));
  samples.push({...p,along,age,water:water===null?null:water/1000,sed:sed===null?null:sed/1000,data});
 }
 const quakes=[];
 for(const e of events){
  const o=offset(a,az,e);
  if(o.along>=0&&o.along<=length&&Math.abs(o.across)<=halfWidth)quakes.push({...e,...o});
 }
 return {length,az,samples,models:[...models],quakes};
}
// A spatial cluster is a connected component of sites within the specified distance.
export function clusters(rows,radius){
 const parent=rows.map((_,i)=>i);
 function root(i){while(i!==parent[i]){parent[i]=parent[parent[i]];i=parent[i]}return i}
 for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++){
  if(Math.abs(rows[i].lat-rows[j].lat)*111>radius)continue;
  if(distance(rows[i],rows[j])<=radius)parent[root(i)]=root(j);
 }
 return parent.map((_,i)=>root(i));
}
