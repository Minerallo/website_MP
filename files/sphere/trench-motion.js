const rad=Math.PI/180;
export function distance(a,b){
 const h=Math.sin((a.lat-b.lat)*rad/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((a.lon-b.lon)*rad/2)**2;
 return 12742*Math.asin(Math.sqrt(Math.min(1,h)));
}
export function inside(r,b){
 if(!b)return true;
 const [w,e,s,n]=b;
 return r.lat>=s&&r.lat<=n&&(w<=e?r.lon>=w&&r.lon<=e:r.lon>=w||r.lon<=e);
}
export const data=async name=>{const r=await fetch(new URL(name,import.meta.url));if(!r.ok)throw Error(name);return r};
export async function motion(present=false){
 const [file,spin]=await Promise.all([data('plates.bin'),data('spin.json').then(r=>r.json())]);
 const raw=await new Response(file.body.pipeThrough(new DecompressionStream('gzip'))).json();
 return raw.frames.filter(f=>!present||f.a[0]===0).map(f=>{
  const age=f.a[0],arcs=[];
  for(const [left,right,sign,x0,y0,...steps] of f.trenches){
   let lon=x0/100,lat=y0/100;
   for(let i=0;i<steps.length;i+=3){
    const a=lon,b=lat;lon+=steps[i]/100;lat+=steps[i+1]/100;
    const u=b*rad,v=lat*rad,d=(lon-a)*rad,bx=Math.cos(v)*Math.cos(d),by=Math.cos(v)*Math.sin(d);
    const h=Math.atan2(Math.sin(u)+Math.sin(v),Math.hypot(Math.cos(u)+bx,by)),l=a*rad+Math.atan2(by,Math.cos(u)+bx);
    function speed(id){
     const w=spin[age]?.[id];if(!sign||!w)return null;
     const dot=(w[0]*Math.cos(l)+w[1]*Math.sin(l))*Math.cos(h)+w[2]*Math.sin(h);
     return Math.sqrt(Math.max(0,w.reduce((s,c)=>s+c*c,0)-dot*dot));
    }
    arcs.push({subId:!sign?-1:sign===1?right:left,overId:!sign?-1:sign===1?left:right,lon:((l/rad+540)%360)-180,lat:h/rad,km:distance({lat:b,lon:a},{lat,lon}),speed:steps[i+2]==null?null:steps[i+2]/100,sub:speed(sign===1?right:left),over:speed(sign===1?left:right)});
   }
  }
  return [age,arcs];
 });
}

export function sample(arcs,profiles,box,key){
 let sum=0,km=0,total=0;
 for(const p of arcs){
  if(!inside(p,box)||profiles&&!profiles.some(r=>Math.abs(p.lat-r.lat)<2.71&&distance(p,r)<=300))continue;
  total+=p.km;
  if(Number.isFinite(p[key])){km+=p.km;sum+=p.km*p[key]}
 }
 return [km?sum/km:null,km,total];
}
