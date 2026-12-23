import {readTable} from './research-data.js';
import {readSites,reconstructSites,nearestAge,plateAt,trace,basis,parseSettings,frameLabel,landRaster,world,validBox,segments,boundaries,geojson,kinds,unpack} from './plate-geometry.js';
import {csv,download} from './figures.js';
import {data} from './trench-motion.js';
const $=id=>document.getElementById(id);
const embedded=document.documentElement.classList.contains('embedded');
const params=new URLSearchParams(location.search);
const round=(x,d=2)=>Number.isFinite(x)?+x.toFixed(d):null;
const coord=(x,y)=>Math.abs(y).toFixed(2)+'°'+(y<0?'S':'N')+'   '+Math.abs(x).toFixed(2)+'°'+(x<0?'W':'E');
const samples={andes:[-68,-22],india:[78,20],australia:[147,-22],africa:[23,-22],greenland:[-42,72]};
const keys=['showTrench','showRidge','showOther','showLand','showPath'];
const areas=['west','south','east','north'];
const inks=['#ffa16b','#59ecdc','#8baec2'];
const palette={pmag:'#89eada',mantle:'#ffac76',fixed:'#baafff'};
const url=(name,query)=>name+'?'+query;
const fmt=t=>t?t.toLocaleString('en')+' Ma':'Today';
const map=$('map'),chart=$('chart');
async function load(){
 const db=await data('plate-paths.json').then(r=>r.json());
 let frames=embedded&&window.frameElement?.plateFrames;
 if(!frames){
  const file=await data('plates.bin');
  frames=unpack(await new Response(file.body.pipeThrough(new DecompressionStream('gzip'))).json());
 }
 if(!db.stageAges||db.ages.some(t=>!frames.has(t)))throw Error('The rotation and map versions differ.');
 const s=parseSettings(db,params);
 let position=db.ages.indexOf(s.age),plate,lines=[],paths=[],cacheKey,coastKey,boxStart,boxEnd,timer,placing=false;
 let batch=params.get('tool')==='samples',sites=[],rows=[],byAge=false,page=0;
 const terrain=document.createElement('canvas');
 terrain.width=720;terrain.height=360;
 const sorted=Object.keys(db.names).sort((a,b)=>db.names[a].localeCompare(db.names[b]));
 for(const id of sorted){
  if(!db.rotations[id][0])continue;
  const name=db.names[id]+' ('+id+')';
  $('plate').add(new Option(name,id));$('anchors').append(new Option(name,id));
 }
 $('plate').value=s.plate;$('frame').value=s.frame;$('metric').value=s.metric;
 keys.forEach((k,i)=>{$(k).checked=s.layers[i];$(k).onchange=()=>{s.layers[i]=$(k).checked;render()}});
 const reference=()=>frameLabel(db,s.frame);
 const selected=()=>paths.find(p=>p.id===s.frame).rows;
 const information=()=>db.sources.slice(0,s.frame==='mantle'?2:1).concat('SPHERE derived geometry · CC BY 4.0 https://creativecommons.org/licenses/by/4.0/');
 function state(){
  const query=new URLSearchParams({age:s.age,lon:s.lon,lat:s.lat,frame:s.frame,plate:s.plate,metric:s.metric,layers:s.layers.map(Number).join('')});
  if(batch)query.set('tool','samples');
  else if(s.regional){query.set('tool','region');query.set('bounds',s.box.join(','))}
  return query;
 }
 function link(){
  const href=url('msca_sphere_plates.html',state());
  $('standalone').href=href;
  if(!embedded){if(!timer&&document.location.href!==$('standalone').href+location.hash)history.replaceState(null,'',href+location.hash);}
  else parent.postMessage({type:'plate-state',query:state().toString()},location.origin);
 }
 function notice(text=''){$('feedback').textContent=text}
 $('share').onclick=async()=>{
  stop();const link=$('standalone').href;
  try{await navigator.clipboard.writeText(link);notice(batch?'View link copied. Local samples are excluded.':'View link copied.')}
  catch{notice('Copy this link · '+link)}
 };
 function site(){
  for(const key of ['lon','lat'])$(key).value=s[key];
  $('sample').value=Object.keys(samples).find(k=>samples[k][0]===s.lon&&samples[k][1]===s.lat)||'';
  const auto=plateAt(db,s.lon,s.lat);
  plate=s.plate==='auto'?auto:Number(s.plate);
  $('plate').options[0].text=auto?'Auto · '+db.names[auto]+' ('+auto+')':'Auto · unresolved';
  const adjacent=[-.5,0,.5].some(x=>[-.5,0,.5].some(y=>plateAt(db,s.lon+x,Math.max(-90,Math.min(90,s.lat+y)))!==auto));
  $('assignment').textContent=s.plate!=='auto'?'Manual plate ID. The site moves with '+db.names[plate]+'.':
   !auto||!db.rotations[auto]?.[0]?'No resolved rotation. Choose a moving plate manually.':
   adjacent?'Near a plate boundary. Check the suggested plate ID.':'Assigned from the present-day 0.5° plate grid.';
  paths=[...new Set(['pmag','mantle',s.frame])].map(id=>({id,label:frameLabel(db,id),ink:palette[id]||palette.fixed,rows:trace(db,{...s,plate,frame:id})}));
  $('legend').replaceChildren(...paths.map(p=>{
   const el=document.createElement('span');el.textContent=p.label;
   el.style.setProperty('--line',p.ink);if(p.id===s.frame)el.className='selected';return el;
  }));
  const rows=selected().filter(p=>p.lat!==null);
  $('caution').textContent=rows.length&&rows.at(-1).age<1000?'Rotations end at '+fmt(rows.at(-1).age)+'. The plate ID may predate the crust at this site.':
   'Rigid plate path. The rotation record can predate the rocks at the site.';
  if(plate===901)$('caution').textContent+=' Pacific motion at 250–83 Ma is particularly uncertain.';
  $('csv').disabled=$('pathGeo').disabled=$('plot').disabled=!rows.length;
 }
 function age(t){
  position=db.ages.indexOf(nearestAge(db,t));
  s.age=db.ages[position];render();
 }
 function stop(){
  const running=!!timer;clearInterval(timer);timer=null;if(running)link();$('play').textContent='▶';$('play').setAttribute('aria-label','Play through time');
 }
 $('play').onclick=()=>{
  if(timer){stop();return}
  cancelMap();if(position===0)age(1000);
  $('play').textContent='Ⅱ';$('play').setAttribute('aria-label','Pause reconstruction');
  timer=setInterval(()=>{age(db.ages[position-1]);if(position===0)stop()},215);
 };
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 $('younger').onclick=()=>{stop();cancelMap();age(db.ages[position-1])};
 $('older').onclick=()=>{stop();cancelMap();age(db.ages[position+1])};
 $('time').oninput=e=>{stop();cancelMap();age(+e.target.value)};
 $('time').onkeydown=e=>{
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();$(e.key==='ArrowLeft'||e.key==='ArrowUp'?'older':'younger').click();
  }
 };
 const ageInput=$('age');
 ageInput.oninput=()=>{stop();cancelMap()};
 ageInput.onkeydown=e=>{if(e.key==='Enter')ageInput.blur()};
 ageInput.onblur=e=>{
  stop();cancelMap();
  if(!e.target.value.trim()||!e.target.checkValidity()){e.target.value=s.age;notice('Use an age between 0 and 1,000 Ma.');return}
  const value=+e.target.value;age(value);
  if(value!==s.age)notice('Nearest available reconstruction · '+fmt(s.age));
 };
 $('frame').onchange=()=>{stop();cancelMap();s.frame=$('frame').value;site();render()};
 $('sample').onchange=e=>{
  stop();
  if(!e.target.value){$('lon').focus();return}
  [s.lon,s.lat]=samples[e.target.value];s.plate=$('plate').value='auto';cancelMap();site();render();
 };
 $('plate').onchange=e=>{stop();cancelMap();s.plate=e.target.value;site();render()};
 $('metric').onchange=e=>{stop();s.metric=e.target.value;render()};
 for(const key of ['lon','lat']){
  $(key).onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
  $(key).onblur=()=>{
  if($(key).valueAsNumber===s[key])return;
  stop();cancelMap();
  for(const k of ['lon','lat'])if(!$(k).checkValidity()){$(k).reportValidity();$(k).value=s[k];return}
  s.lon=+$('lon').value;s.lat=+$('lat').value;site();render();
  };
 }
 function setBox(box){s.box=box;areas.forEach((id,i)=>$(id).value=box[i])}
 for(const k of areas)$(k).oninput=()=>{
  const bounds=areas.map(id=>$(id).valueAsNumber);
  stop();cancelMap();const ok=validBox(bounds);
  if(!ok){notice('Check bounds. South must be below north and the area must have a non-zero width.');$('geo').disabled=$('table').disabled=true;return}
  s.box=bounds;render();
 };
 $('global').onclick=()=>{stop();cancelMap();setBox(world);render()};
 function cancelMap(){
  placing=false;boxStart=boxEnd=null;
  map.classList.remove('active');$('mapHint').hidden=true;
  $('pick').setAttribute('aria-pressed','false');$('drawBox').setAttribute('aria-pressed','false');
 }
 function changeMode(regional,collection=false){
  stop();cancelMap();s.regional=regional;batch=collection;
  $('batch').setAttribute('aria-pressed',batch);$('batchPanel').hidden=!batch;
  $('sites').setAttribute('aria-pressed',!regional&&!batch);$('region').setAttribute('aria-pressed',regional);
  for(const el of ['sitePanel','pathKey','chartPanel'])$(el).hidden=regional||batch;
  $('areaPanel').hidden=!regional;setBox(s.box);render();
 }
 $('batch').onclick=()=>changeMode(false,true);
 $('sites').onclick=()=>changeMode(false);$('region').onclick=()=>changeMode(true);
 function picking(area){
  const was=placing;stop();cancelMap();
  if(!was){
   placing=true;map.classList.add('active');$(area?'drawBox':'pick').setAttribute('aria-pressed','true');
   $('mapHint').hidden=false;$('mapHint').textContent=area?'Drag a box · Esc to cancel':'Select a present-day location · Esc to cancel';
  }
  render();
 }
 $('pick').onclick=()=>picking(false);$('drawBox').onclick=()=>picking(true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&placing){cancelMap();render()}});
 const locate=e=>{
  const r=map.getBoundingClientRect(),unit=x=>Math.max(0,Math.min(1,x));
  return [round(unit((e.clientX-r.left)/r.width)*360-180,3),round(90-unit((e.clientY-r.top)/r.height)*180,3)];
 };
 function extent(a,b){return [Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
 map.onpointerdown=e=>{
  if(!placing||!e.isPrimary||e.button!==0)return;
  map.setPointerCapture(e.pointerId);boxStart=locate(e);
 };
 map.onpointermove=e=>{
  const p=locate(e);
  if(boxStart&&s.regional){boxEnd=p;drawMap();return}
  $('mapRead').textContent=coord(...p)+' · '+(placing&&!s.regional?'Present day':fmt(s.age))+' · '+reference();
 };
 map.onpointerup=e=>{
  if(!e.isPrimary||!boxStart)return;
  const p=locate(e);
  if(s.regional){
   const b=extent(boxStart,p);
   if(!validBox(b)){boxStart=boxEnd=null;drawMap();notice('Drag between opposite corners to select an area.');return}
   setBox(b);
  }else{
   [s.lon,s.lat]=p;s.plate=$('plate').value='auto';site();
  }
  cancelMap();render();
 };
 map.onpointercancel=()=>{cancelMap();render()};
 function render(){
  notice();link();
  $('time').value=$('age').value=s.age;$('epoch').textContent=fmt(s.age);
  $('younger').disabled=position===0;$('older').disabled=position===db.ages.length-1;
  const p=selected()[position],valid=p.lat!==null;
  $('atAge').textContent=fmt(s.age)+' · '+reference();
  $('position').textContent=valid?coord(p.lon,p.lat):'No rotation at this age';
  $('speed').textContent=p.speed==null?'—':p.speed.toFixed(2)+' cm/yr';
  $('az').textContent=p.azimuth==null?'—':round(p.azimuth,1)%360+'°';
  $('stage').textContent=p.speed==null?'A speed needs rotations at both ends of the stage.':'Forward motion · '+(s.age+5)+' to '+s.age+' Ma';
  if(batch)updateSamples();else $('sampleResults').hidden=true;
  drawMap();if(!s.regional&&!batch)drawChart();
 }
 function drawMap(){
  const ctx=map.getContext('2d'),present=placing&&!s.regional;
  const i=present?0:position,t=db.ages[i],f=frames.get(t),m=basis(db,s.frame,i);
  const x=l=>(180+l)*4,y=p=>(90-p)*4;
  const region=s.regional?(boxStart&&boxEnd?extent(boxStart,boxEnd):s.box):world;
  const key=t+'/'+s.frame;
  ctx.fillStyle='#10344a';ctx.fillRect(0,0,1440,720);
  if(m&&s.layers[3]){
   if(coastKey!==key){
    const c=terrain.getContext('2d'),pixels=c.createImageData(720,360),raster=landRaster(f,m);
    for(let j=0;j<raster.length;j++)if(raster[j]){
     const edge=!raster[j-1]||!raster[j+1]||!raster[j-720]||!raster[j+720];
     pixels.data.set(edge?[154,188,172,255]:[105,144,134,255],j*4);
    }
    c.putImageData(pixels,0,0);coastKey=key;
   }
   ctx.drawImage(terrain,0,0,1440,720);
  }
  ctx.beginPath();
  for(let l=-150;l<=150;l+=30){ctx.moveTo(x(l),0);ctx.lineTo(x(l),720)}
  for(let l=-60;l<=60;l+=30){ctx.moveTo(0,y(l));ctx.lineTo(1440,y(l))}
  ctx.strokeStyle='#badbea36';ctx.lineWidth=1.2;ctx.stroke();
  ctx.font='18px "DM Sans",sans-serif';ctx.fillStyle='#d4eaf4b5';
  for(let l=-60;l<=60;l+=30)ctx.fillText(l+'°',10,y(l)-6);
  for(let l=-150;l<=150;l+=30)ctx.fillText(l+'°',x(l)+6,708);
  const allKey=key+'/'+s.layers.slice(0,3);
  if(cacheKey!==allKey){lines=m?boundaries(f,m,s.layers):[];cacheKey=allKey}
  function stroke(rows,opacity){
   ctx.globalAlpha=opacity;
   for(const layer of [2,1,0]){
    ctx.beginPath();
    for(const v of rows)if(v.layer===layer){
     const [a,b]=v.coordinates;
     ctx.moveTo(x(a[0]),y(a[1]));ctx.lineTo(x(b[0]),y(b[1]));
    }
    ctx.lineWidth=[3.4,2.8,1.6][layer];ctx.strokeStyle=inks[layer];ctx.lineCap='round';ctx.stroke();
   }
   ctx.globalAlpha=1;
  }
  const clipArea=s.regional&&region.some((v,j)=>v!==world[j]);
  stroke(lines,clipArea ? .35 : 1);
  if(s.regional){
   const slice=m&&clipArea?boundaries(f,m,s.layers,region):lines;
   if(clipArea){
    const [w,a,e,b]=region;ctx.strokeStyle='#ffdd86';ctx.fillStyle='#ffde8712';ctx.lineWidth=2.7;
    for(const [l,r] of w>e?[[w,180],[-180,e]]:[[w,e]]){
     ctx.fillRect(x(l),y(b),x(r)-x(l),y(a)-y(b));ctx.strokeRect(x(l),y(b),x(r)-x(l),y(a)-y(b));
    }
    stroke(slice,1);
   }
   $('counts').textContent=slice.length+' line segments · '+fmt(t);
   $('byType').innerHTML=kinds.map((k,j)=>'<span style="color:'+inks[j]+'">'+k+'</span><span>'+slice.filter(l=>l.layer===j).length+'</span>').join('');
   const ok=validBox(areas.map(id=>$(id).valueAsNumber));
   $('geo').disabled=$('table').disabled=!slice.length||!ok||!!boxStart;
   if(!ok)notice('Enter valid west, east, south and north bounds.');
  }else if(batch&&m){
   ctx.fillStyle='#ffdb82';ctx.strokeStyle='#081924';ctx.lineWidth=2;
   for(const r of rows){
    if(r.age!==t||r.lat==null)continue;
    ctx.beginPath();ctx.arc(x(r.lon),y(r.lat),rows.length>500?3:6,0,Math.PI*2);ctx.fill();ctx.stroke();
   }
  }else if(m){
   const rows=selected();
   if(s.layers[4]&&!present){
    ctx.beginPath();
    for(let j=1;j<=i;j++){
     const a=rows[j-1],b=rows[j];if(a.lat==null||b.lat==null)continue;
     for(const [u,v] of segments([a.lon,a.lat],[b.lon,b.lat])){
      ctx.moveTo(x(u[0]),y(u[1]));ctx.lineTo(x(v[0]),y(v[1]));
     }
    }
    ctx.strokeStyle='#051624c0';ctx.lineWidth=7.5;ctx.stroke();ctx.strokeStyle='#ffdc80';ctx.lineWidth=3.8;ctx.stroke();
   }
   function dot(l,p,r,fill){
    ctx.beginPath();ctx.arc(x(l),y(p),r,0,2*Math.PI);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle='#071926';ctx.lineWidth=3.5;ctx.stroke();
   }
   if(s.layers[4]&&t)dot(s.lon,s.lat,7,'#f5fafa');
   if(rows[i].lat!==null)dot(rows[i].lon,rows[i].lat,10,'#ffda6b');
  }
  if(!m){
   ctx.textAlign='center';ctx.fillStyle='#f8dbaa';ctx.font='26px "DM Sans",sans-serif';
   ctx.fillText('Fixed plate unavailable at this age',720,360);ctx.textAlign='left';
  }
  const count=batch?rows.filter(r=>r.age===t&&r.lat!==null).length:0;
  $('mapRead').textContent=!m?'Choose another frame or age.':s.regional?
   'Bounds follow the selected frame. Only checked lines inside the selection are exported.':
   batch?(rows.length?'Gold · '+count+(count===1?' site at ':' sites at ')+fmt(t)+'     /     '+reference():'Choose a file or try the example to plot sites here.'):
   present?'Present-day map · your selected age will be restored.':selected()[i].lat==null?
   'No moving-plate rotation. Choose a younger age or change plate.':
   'Gold · '+fmt(t)+(s.layers[4]&&t?'     /     White · present site':'')+'     /     '+reference();
 }
 map.onpointerleave=()=>{if(!boxStart)drawMap()};
 function exported(){
  const m=basis(db,s.frame,position);
  return m?boundaries(frames.get(s.age),m,s.layers,s.box):[];
 }
 for(const id of ['geo','table','csv','pathGeo'])$(id).addEventListener('click',stop);
 const slug=()=>s.age+'Ma-'+s.frame;
 function downloadJSON(name,content){download('SPHERE-'+name+'.geojson',JSON.stringify(content),'application/geo+json')}
 $('geo').onclick=()=>downloadJSON('boundaries-'+slug(),geojson(exported(),s.age,reference(),s.box,information()));
 $('table').onclick=()=>csv('SPHERE-boundaries-'+slug()+'.csv',[
  ['age_Ma','frame','type','from_lon','from_lat','to_lon','to_lat','subducting_id','overriding_id','signed_convergence_cm_yr','sources'],
  ...exported().map(r=>[s.age,reference(),kinds[r.layer],...r.coordinates.flat().map(v=>round(v,6)),r.subducting_id,r.overriding_id,r.convergence_cm_yr,information().join(' · ')])]);
 $('csv').onclick=()=>csv('SPHERE-site-'+plate+'-'+s.frame+'.csv',[
  ['age_Ma','present_lon','present_lat','plate_id','frame','longitude_deg_E','latitude_deg_N','speed_cm_yr','azimuth_deg','stage_from_Ma','sources'],
  ...paths.flatMap(p=>p.rows.map(r=>[r.age,s.lon,s.lat,plate,p.label,round(r.lon,6),round(r.lat,6),round(r.speed,5),round(r.azimuth,3),r.speed==null?null:r.age+5,db.sources.slice(0,p.id==='mantle'?2:1).join(' · ')+' · SPHERE derived rotations · CC BY 4.0']))]);
 $('pathGeo').onclick=()=>{
  const features=[],rows=selected();
  let prev=null;
  for(const p of rows){
   if(p.lat!==null){
    const properties={plate_id:plate,frame:reference(),age_Ma:p.age,speed_cm_yr:p.speed,azimuth_deg:p.azimuth};
    features.push({type:'Feature',properties,geometry:{type:'Point',coordinates:[p.lon,p.lat]}});
    if(prev?.lat!=null)for(const coordinates of segments([prev.lon,prev.lat],[p.lon,p.lat])){
     features.push({type:'Feature',properties:{plate_id:plate,frame:reference(),younger_Ma:prev.age,older_Ma:p.age},geometry:{type:'LineString',coordinates}});
    }
   }
   prev=p;
  }
  downloadJSON('site-'+plate+'-'+s.frame,{type:'FeatureCollection',sources:information(),features});
 };
 const example='id,lon,lat,age_Ma,plate_id\nAndes,-68,-22,100,\nIndia,78,20,125,501\nQueensland,147,-22,635,801\nGreenland,-42,72,100,';
 const pageSize=12;
 let sampleAges=[],batchKey='';
 function loadSamples(text,name){
  const parsed=readSites(db,typeof text==='string'?readTable(text):text);
  stop();page=0;batchKey='';sites=parsed;byAge=false;
  $('batchName').textContent=name;$('batchError').textContent='';
  $('batchMode').value='map';$('batchMode').options[1].disabled=sites[0].ageMa===null;
  render();
 }
 $('file').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  try{
   if(file.size>2000000)throw Error('Choose a file under 2 MB.');
   loadSamples(await file.text(),file.name);
  }catch(e){$('batchError').textContent=e.message+(sites.length?' Previous samples remain active.':'');stop()}
  finally{$('file').value=''}
 };
 $('trySites').onclick=()=>loadSamples(example,'Example sites');
 $('template').onclick=()=>download('SPHERE-sample-sites.csv',example,'text/csv');
 $('clearSites').onclick=()=>{
  stop();sites=[];rows=[];batchKey='';page=0;byAge=false;
  $('sampleRows').replaceChildren();$('batchName').textContent=$('batchError').textContent='';render();
 };
 $('batchMode').onchange=()=>{
  stop();page=0;byAge=$('batchMode').value==='sample';
  if(byAge)age(sites[0].ageMa);else render();
 };
 const jumpSample=step=>{
  stop();const next=step>0?sampleAges.find(t=>t>s.age):sampleAges.findLast(t=>t<s.age);
  if(next!==undefined)age(next);
 };
 $('earlier').onclick=()=>jumpSample(1);$('later').onclick=()=>jumpSample(-1);
 $('prevSamples').onclick=()=>{page--;sampleTable()};
 $('nextSamples').onclick=()=>{page++;sampleTable()};
 function sampleTable(){
  const body=$('sampleRows');body.replaceChildren();
  const start=page*pageSize;
  $('prevSamples').disabled=!page;$('nextSamples').disabled=start+pageSize>=rows.length;
  $('samplePage').textContent=(start+1)+'–'+Math.min(start+pageSize,rows.length)+' of '+rows.length;
  for(const r of rows.slice(start,start+pageSize)){
   const p=r.site,tr=body.insertRow(),button=document.createElement('button');
   if(r.age===s.age)tr.className='current';
   button.textContent=button.title=p.id;
   button.disabled=!db.rotations[p.plate]?.[0];
   button.onclick=()=>{
    s.lon=p.lon;s.lat=p.lat;s.plate=$('plate').value=p.manual?String(p.plate):'auto';
    site();changeMode(false);age(r.age);$('epoch').scrollIntoView({block:'nearest'});
   };
   tr.insertCell().append(button);
   for(const value of [p.plate,r.requested,r.age,round(r.lon,3),round(r.lat,3),round(r.speed),round(r.azimuth,1),r.status])
    tr.insertCell().textContent=value??'—';
  }
 }
 function updateSamples(){
  $('loadedSites').hidden=$('sampleResults').hidden=!sites.length;
  if(!sites.length)return;
  const key=s.frame+'/'+(byAge?'each':s.age);
  if(key!==batchKey){
   batchKey=key;
   rows=reconstructSites(db,sites,s.frame,byAge?null:s.age);
   sampleAges=[...new Set(rows.map(r=>r.age))].sort((a,b)=>a-b);
  }
  $('mapped').textContent=rows.filter(r=>r.lat!==null).length+' of '+rows.length+(rows.length===1?' site resolved':' sites resolved');
  $('batchInfo').textContent=byAge?(sampleAges.length===1?'All samples at '+fmt(sampleAges[0])+'.':sampleAges.length+' distinct model ages. Step between them to inspect each group.'):'All sites at '+fmt(s.age)+'. Check automatic plate IDs near boundaries.';
  $('sampleTimes').hidden=!byAge;$('earlier').disabled=s.age>=sampleAges.at(-1);$('later').disabled=s.age<=sampleAges[0];
  sampleTable();
 }
 const rowValues=r=>({row:r.site.row,id:r.site.id,present_lon:r.site.lon,present_lat:r.site.lat,plate_id:r.site.plate,
  assigned_by:r.site.manual?'Supplied ID':'Grid',sample_age_Ma:r.site.ageMa,requested_Ma:r.requested,age_Ma:r.age,
  frame:reference(),lon:round(r.lon,6),lat:round(r.lat,6),speed_cm_yr:round(r.speed,5),azimuth_deg:round(r.azimuth,3),
  stage_from_Ma:r.speed==null?null:r.age+5,status:r.status});
 const batchSlug=()=>byAge?'sample-ages-'+s.frame:slug();
 $('sampleCSV').onclick=()=>{
  stop();const header=Object.keys(rowValues(rows[0]));
  csv('SPHERE-sites-'+batchSlug()+'.csv',[[...header,'sources'],...rows.map(r=>{
   const v=rowValues(r);
   if(/^[=+@-]/.test(v.id))v.id="'"+v.id;
   return [...Object.values(v),information().join(' · ')];
  })]);
 };
 $('sampleGeo').onclick=()=>{
  stop();downloadJSON('sites-'+batchSlug(),{type:'FeatureCollection',sources:information(),
   features:rows.map(r=>({type:'Feature',properties:rowValues(r),geometry:r.lon==null?null:{type:'Point',coordinates:[r.lon,r.lat]}}))});
 };

 function graphScale(){
  const w=chart.clientWidth,h=chart.clientHeight;
  const ticks=w<520?4:10;
  const values=paths.flatMap(p=>p.rows.map(r=>r[s.metric]).filter(Number.isFinite));
  const lim=s.metric==='speed'?Math.max(1,Math.ceil(Math.max(...values)/4)*4):s.metric==='lat'?90:180;
  const lo=s.metric==='speed'?0:-lim;
  return {w,h,lim,lo,ticks,X:t=>43+(w-58)*(1-t/1000),Y:v=>12+(h-44)*(lim-v)/(lim-lo)};
 }
 function probe(t){
  $('probe').textContent=fmt(t)+'   ·   '+paths.map(p=>{
   const r=p.rows[db.ages.indexOf(t)],value=r?.[s.metric];
   return p.label+' '+(value==null?'—':value.toFixed(2)+(s.metric==='speed'?' cm/yr':'°'));
  }).join('     /     ');
 }
 function drawChart(){
  if(batch||s.regional||chart.clientWidth<1)return;
  const {w,h,ticks,lo,lim,X,Y}=graphScale(),scale=Math.min(3,devicePixelRatio||1);
  chart.width=Math.round(w*scale);chart.height=Math.round(h*scale);
  const ctx=chart.getContext('2d');ctx.scale(scale,scale);
  ctx.font='12px "DM Sans",sans-serif';ctx.fillStyle='#b0c5d3';
  ctx.lineWidth=1;ctx.textAlign='right';
  for(let i=0;i<=4;i++){
   const v=lo+(lim-lo)*i/4;
   ctx.beginPath();ctx.moveTo(X(0),Y(v));ctx.lineTo(X(1000),Y(v));ctx.strokeStyle=v===0?'#52788c':'#254254';ctx.stroke();
   ctx.fillText(v,X(0)-9,Y(v)+4);
  }
  for(let i=0;i<=ticks;i++){
   const t=1000-i*1000/ticks;
   ctx.textAlign=i===ticks?'right':i?'center':'left';
   ctx.fillText(t===1000?'1,000 Ma':fmt(t).replace(' Ma',''),X(t),h-10);
  }
  for(const p of paths){
   ctx.beginPath();let prev;
   for(const r of p.rows){
    const v=r[s.metric];if(v===null){prev=null;continue}
    if(prev==null||s.metric==='lon'&&Math.abs(v-prev)>180)ctx.moveTo(X(r.age),Y(v));
    else ctx.lineTo(X(r.age),Y(v));
    prev=v;
   }
   ctx.strokeStyle=p.ink;ctx.lineWidth=p.id===s.frame?2.5:1.7;ctx.stroke();
  }
  ctx.beginPath();ctx.moveTo(X(s.age),10);ctx.lineTo(X(s.age),h-27);ctx.lineWidth=1;ctx.strokeStyle='#dcf0fd';ctx.stroke();
  for(const p of paths){
   const v=p.rows[position][s.metric];if(v==null)continue;
   ctx.beginPath();ctx.arc(X(s.age),Y(v),4.8,0,7);ctx.fillStyle=p.ink;ctx.fill();ctx.strokeStyle='#041520';ctx.lineWidth=1.8;ctx.stroke();
  }
  probe(s.age);
 }
 const atPointer=e=>{
  const t=1000-(e.clientX-chart.getBoundingClientRect().left-43)/(chart.clientWidth-58)*1000;
  return db.ages.reduce((a,b)=>Math.abs(t-a)<Math.abs(t-b)?a:b);
 };
 chart.onpointermove=e=>probe(atPointer(e));chart.onpointerleave=()=>probe(s.age);
 chart.onclick=e=>{stop();cancelMap();age(atPointer(e))};
 new ResizeObserver(drawChart).observe(chart);
 $('plot').onclick=()=>{
  stop();
  const query=state();
  if(embedded)parent.postMessage({type:'plate-chart',query:query.toString()},location.origin);
  else location.href='msca_sphere_explorer.html?'+new URLSearchParams({siteHistory:query.toString()})+'#history';
 };
 if(embedded){
  $('plot').textContent='Compare time series →';
  window.addEventListener('message',e=>{
   if(e.source!==parent||e.origin!==location.origin)return;
   if(e.data?.type==='plate-stop')stop();
   if(e.data?.type==='plate-error')notice('Could not open this comparison. Please try another site.');
  });
 }
 $('load').hidden=true;$('workspace').hidden=false;
 site();changeMode(s.regional,batch);
 if(embedded&&batch&&window.frameElement.sampleData){
  const {table,name}=window.frameElement.sampleData;
  delete window.frameElement.sampleData;
  try{loadSamples(table,name)}
  catch(e){$('batchError').textContent=e.message}
 }
 if(location.hash==='#methods'){$('methods').open=true;$('methods').scrollIntoView()}
 document.querySelector('.intro a').onclick=()=>{$('methods').open=true};
}
load().catch(e=>{
 $('load').hidden=false;$('load').textContent='Plate reconstruction unavailable. '+e.message+' Reload this page to try again.';
 console.error(e);
});
