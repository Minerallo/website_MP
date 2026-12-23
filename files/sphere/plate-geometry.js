// Coordinates are longitude, latitude in degrees. Row-major orthogonal matrices.
const rad=Math.PI/180;
export const identity=[1,0,0,0,1,0,0,0,1];
export const wrap=x=>((x+180)%360+360)%360-180;
export const inverse=([a,b,c,d,e,f,g,h,i])=>[a,d,g,b,e,h,c,f,i];
export function product(a,b){
 return a.map((_,i)=>{
  const r=i-i%3,c=i%3;
  return a[r]*b[c]+a[r+1]*b[c+3]+a[r+2]*b[c+6];
 });
}
function vector(lon,lat){
 const c=Math.cos(lat*rad);
 return [c*Math.cos(lon*rad),c*Math.sin(lon*rad),Math.sin(lat*rad)];
}
export function rotation([lat,lon,degrees]){
 const [x,y,z]=vector(lon,lat),s=Math.sin(degrees*rad),c=Math.cos(degrees*rad),v=1-c;
 return [c+x*x*v,x*y*v-z*s,x*z*v+y*s,y*x*v+z*s,c+y*y*v,y*z*v-x*s,z*x*v-y*s,z*y*v+x*s,c+z*z*v];
}
export function rotate(m,lon,lat){
 if(m===identity)return [lon,lat];
 const [a,b,c]=vector(lon,lat);
 const x=m[0]*a+m[1]*b+m[2]*c,y=m[3]*a+m[4]*b+m[5]*c,z=m[6]*a+m[7]*b+m[8]*c;
 return [Math.atan2(y,x)/rad,Math.atan2(z,Math.hypot(x,y))/rad];
}
export function plateAt(db,lon,lat){
 const row=db.grid[Math.min(359,Math.floor(2*(90-lat)))],col=(wrap(lon)+180)*2;
 for(let i=row.length-2;i>=0;i-=2)if(row[i]<=col)return row[i+1];
 return null;
}
export function basis(db,frame,index){
 if(frame==='pmag')return identity;
 const pole=frame==='mantle'?db.shift[index]:db.rotations[frame]?.[index];
 if(!pole)return null;
 return frame==='mantle'?rotation(pole):inverse(rotation(pole));
}
// Forward movement from the older reconstruction to the younger one.
// R (km) / 10 converts rad/Myr to cm/yr.
export function velocity(now,older,lon,lat,dt){
 const m=product(now,inverse(older));
 const a=m[7]-m[5],b=m[2]-m[6],c=m[3]-m[1],n=Math.hypot(a,b,c);
 if(n<1e-12)return {speed:0,azimuth:null};
 const w=637.1*Math.atan2(n,m[0]+m[4]+m[8]-1)/(dt*n);
 const east=w*(c*Math.cos(lat*rad)-(a*Math.cos(lon*rad)+b*Math.sin(lon*rad))*Math.sin(lat*rad));
 const north=w*(a*Math.sin(lon*rad)-b*Math.cos(lon*rad));
 const speed=Math.hypot(east,north);
 return {speed,azimuth:speed<1e-8||Math.abs(lat)>89.999999?null:(Math.atan2(east,north)/rad+360)%360};
}
export function trace(db,{lon,lat,plate,frame}){
 const rotations=db.stageAges.map((age,i)=>{
  const pole=db.rotations[plate]?.[i],m=basis(db,frame,i);
  return pole&&m?product(m,rotation(pole)):null;
 });
 const idx=new Map(db.stageAges.map((t,i)=>[t,i]));
 return db.ages.map((age,i)=>{
  const now=rotations[i];
  if(!now)return {age,lon:null,lat:null,speed:null,azimuth:null};
  const [x,y]=rotate(now,lon,lat),older=rotations[idx.get(age+5)];
  const v=older?velocity(now,older,x,y,5):{speed:null,azimuth:null};
  return {age,lon:x,lat:y,...v};
 });
}
export function unpack(bundle){
 const frames=new Map();
 for(const f of bundle.frames){
  for(let i=1;i<f.mask.length;i++)f.mask[i]+=f.mask[i-1];
  for(const layer of f.lines)for(const path of layer)for(let i=2;i<path.length;i++)path[i]+=path[i-2];
  frames.set(f.a[0],f);
 }
 return frames;
}
// Apply the inverse rotation to the output raster, avoiding gaps near the poles.
const lonTrig=Array.from({length:720},(_,i)=>{const a=(i*.5-179.75)*rad;return [Math.cos(a),Math.sin(a)]});
export function landRaster(frame,transform){
 const cells=new Uint8Array(720*360);
 for(let i=0;i<frame.mask.length;i+=2)cells.fill(1,frame.mask[i],frame.mask[i+1]);
 if(transform===identity)return cells;
 const out=new Uint8Array(cells.length),m=inverse(transform);
 for(let j=0;j<360;j++){
  const lat=(89.75-j*.5)*rad,c=Math.sin(lat),h=Math.cos(lat);
  for(let i=0;i<720;i++){
   const a=lonTrig[i][0]*h,b=lonTrig[i][1]*h;
   const x=m[0]*a+m[1]*b+m[2]*c,y=m[3]*a+m[4]*b+m[5]*c,z=m[6]*a+m[7]*b+m[8]*c;
   const col=Math.floor(360+2*Math.atan2(y,x)/rad)%720;
   const row=Math.max(0,Math.min(359,Math.floor(180-2*Math.asin(Math.min(1,Math.max(-1,z)))/rad)));
   out[720*j+i]=cells[720*row+col];
  }
 }
 return out;
}
// Clip a line to a lon/lat window. Split at the date line before clipping.
// Each end of a cut is retained, even if the segment has no vertex in the box.
export function clip(a,b,[west,south,east,north]){
 const dx=b[0]-a[0],dy=b[1]-a[1];
 let lo=0,hi=1;
 for(const [p,q] of [[-dx,a[0]-west],[dx,east-a[0]],[-dy,a[1]-south],[dy,north-a[1]]]){
  if(!p){if(q<0)return null;continue}
  if(p<0)lo=Math.max(lo,q/p);else hi=Math.min(hi,q/p);
  if(lo>=hi)return null;
 }
 return [lo,hi].map(t=>[Math.max(west,Math.min(east,a[0]+t*dx)),Math.max(south,Math.min(north,a[1]+t*dy))]);
}
export const world=[-180,-90,180,90];
export function segments(a,b,box=world){
 const delta=b[0]-a[0];
 const pairs=Math.abs(delta)<=180?[[a,b]]:[[a,[b[0]-Math.sign(delta)*360,b[1]]],[[a[0]+Math.sign(delta)*360,a[1]],b]];
 const [w,s,e,n]=box,boxes=w<=e?[box]:[[w,s,180,n],[-180,s,e,n]];
 const result=[];
 for(const [a,b] of pairs)for(const area of boxes){
  const cut=clip(a,b,area);
  if(cut&&(cut[0][0]!==cut[1][0]||cut[0][1]!==cut[1][1]))result.push(cut);
 }
 return result;
}
export function boundaries(frame,transform,visible,box=world){
 const output=[];
 function add(layer,a,b,attrs){
  for(const coordinates of segments(a,b,box))output.push({layer,coordinates,...attrs});
 }
 if(visible[0])for(const [left,right,sign,l0,p0,...steps] of frame.trenches){
  let l=l0,p=p0,a=rotate(transform,wrap(l/100),p/100);
  for(let i=0;i<steps.length;i+=3){
   l+=steps[i];p+=steps[i+1];
   const b=rotate(transform,wrap(l/100),p/100);
   const sub=sign===1?right:left,over=sign===1?left:right;
   add(0,a,b,{subducting_id:sign&&sub>=0?sub:null,overriding_id:sign&&over>=0?over:null,
    convergence_cm_yr:steps[i+2]==null?null:steps[i+2]/100});
   a=b;
  }
 }
 for(const layer of [1,2])if(visible[layer])for(const path of frame.lines[layer]){
  let a;
  for(let j=0;j<path.length;j+=2){
   const b=rotate(transform,wrap(path[j]/10),path[j+1]/10);
   if(a)add(layer,a,b,{});a=b;
  }
 }
 return output;
}
export const kinds=['Subduction','Ridge','Other boundary'];
export function geojson(lines,age,frame,box,refs){
 return {type:'FeatureCollection',name:'SPHERE plate boundaries',sources:refs,selection_W_S_E_N:box,
  features:lines.map(({coordinates,layer,...values},i)=>({type:'Feature',id:i+1,
   properties:{type:kinds[layer],age_Ma:age,reference_frame:frame,...values},
   geometry:{type:'LineString',coordinates:coordinates.map(p=>p.map(v=>+v.toFixed(6)))}}))};
}

export const metrics={lat:'Latitude (°N)',lon:'Longitude (°E)',speed:'Speed (cm/yr)'};
export function parseSettings(db,params){
 function number(key,limit,fallback){
  const s=params.get(key);
  return s?.trim()&&Math.abs(Number(s))<=limit?+s:fallback;
 }
 const plate=params.get('plate'),frame=params.get('frame'),metric=params.get('metric');
 const usable=id=>Object.hasOwn(db.rotations,id)&&db.rotations[id][0]!=null;
 const box=(params.get('bounds')||'').split(',').map(Number);
 const layers=params.get('layers');
 const age=Math.max(0,number('age',1000,100));
 return {lon:number('lon',180,-68),lat:number('lat',90,-22),plate:usable(plate)?plate:'auto',
  frame:frame==='mantle'||usable(frame)?frame:'pmag',metric:Object.hasOwn(metrics,metric)?metric:'lat',
  age:nearestAge(db,age),
  regional:params.get('tool')==='region',box:validBox(box)?box:world,
  layers:/^[01]{5}$/.test(layers)?[...layers].map(v=>v==='1'):[true,true,true,true,true]};
}
export function validBox(box){
 const [w,s,e,n]=box;
 return box.length===4&&box.every(Number.isFinite)&&Math.abs(w)<=180&&Math.abs(e)<=180&&
  w!==e&&w-e!==360&&s>=-90&&s<n&&n<=90;
}
export function frameLabel(db,key){
 return key==='pmag'?'Palaeomagnetic':key==='mantle'?'Optimised mantle':db.names[key]+' fixed ('+key+')';
}
export function comparison(db,s){
 const plate=s.plate==='auto'?plateAt(db,s.lon,s.lat):s.plate;
 const curves=[];
 for(const frame of [...new Set([s.frame,'pmag','mantle'])]){
  const points=trace(db,{...s,plate,frame}).filter(p=>p.age%5===0&&p.age<1000&&Number.isFinite(p[s.metric])).map(p=>[p.age,p[s.metric]]);
  // Avoid arithmetic means across the ±180° seam in the linear comparator.
  if(s.metric==='lon')for(let i=1;i<points.length;i++){
   const prior=points[i-1][1];
   points[i][1]=prior+wrap(points[i][1]-prior);
  }
  if(points.length)curves.push({
   name:'Merdith 2021'+(frame==='mantle'?' / Müller 2022':'')+' / '+plate+' / '+s.lon+'°E '+s.lat+'°N / '+frameLabel(db,frame),
   label:(s.metric==='lon'?'Unwrapped longitude (°E)':metrics[s.metric])+' · '+frameLabel(db,frame)+' · '+plate,points
  });
 }
 return curves;
}

// Sample collections use the same finite rotations as the single-site plots.
// Cache one rotation pair per (plate, age) instead of computing a full path per row.
export function readSites(db,table){
 const [header,...rows]=table;
 if(!rows.length||rows.length>10000||header.length>100)throw Error('Use 1–10,000 rows and at most 100 columns.');
 const match=re=>{
  const ids=header.flatMap((h,i)=>re.test(h.trim())?[i]:[]);
  if(ids.length>1)throw Error('Ambiguous columns. Keep only one '+header[ids[0]]+' field.');
  return ids[0]??-1;
 };
 const x=match(/^(lon|long|longitude|lon_deg|longitude_deg)$/i),y=match(/^(lat|latitude|lat_deg|latitude_deg)$/i);
 const key=match(/^(id|sample_id|site_id)$/i),id=match(/^plate[ _-]?id$/i),age=match(/^(age[ _-]?ma|time_ma|ma)$/i);
 if(x<0||y<0)throw Error('Include lon and lat in decimal degrees.');
 const str=v=>typeof v==='number'||typeof v==='string'?String(v).trim():'';
 const num=v=>str(v)?Number(v):NaN;
 return rows.map((r,i)=>{
  const lon=num(r[x]),lat=num(r[y]),manual=!!str(r[id]);
  const ageMa=age<0?null:num(r[age]);
  const error=x=>{throw Error('Row '+(i+1)+' · '+x)};
  if(!(Math.abs(lon)<=180&&Math.abs(lat)<=90))error('Use longitude within ±180° and latitude within ±90°.');
  const plate=manual?num(r[id]):plateAt(db,lon,lat);
  if(manual&&(!Number.isSafeInteger(plate)||plate<0))error('Use an integer plate ID or leave it blank.');
  if(age>=0&&!(ageMa>=0&&ageMa<=1000))error('Supply an age from 0 to 1,000 Ma for every row or remove the age column.');
  if(str(r[key]).length>150)error('Use a shorter sample ID.');
  return {row:i+1,id:str(r[key])||String(i+1),lon,lat,plate,manual,ageMa};
 });
}
export function reconstructSites(db,sites,frame,mapAge){
 const indices=new Map(db.stageAges.map((t,i)=>[t,i])),matrices=new Map();
 function at(pid,t){
  const i=indices.get(t),pole=db.rotations[pid]?.[i];
  if(!pole)return null;
  const key=pid+'_'+t;
  if(!matrices.has(key)){
   const m=basis(db,frame,i);
   matrices.set(key,m?product(m,rotation(pole)):null);
  }
  return matrices.get(key);
 }
 return sites.map(p=>{
  const requested=mapAge??p.ageMa;
  if(!Number.isFinite(requested))throw Error('Choose a valid map age or supply sample ages.');
  const age=indices.has(requested)?requested:nearestAge(db,requested);
  const m=at(p.plate,age),prior=at(p.plate,age+5);
  const [lon,lat]=m?rotate(m,p.lon,p.lat):[null,null];
  const v=m&&prior?velocity(m,prior,lon,lat,5):{speed:null,azimuth:null};
  return {site:p,requested,age,lon,lat,...v,status:!m?'No rotation':p.manual?'Supplied ID':'Grid'};
 });
}
export const nearestAge=(db,t)=>db.ages.reduce((a,b)=>Math.abs(t-a)<Math.abs(t-b)?a:b);
