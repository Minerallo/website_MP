import {parseUpload} from "./research-data.js";
import {axes} from "./explorer-data.js";
import {spatialStats} from "./statistics.js";
import {data,distance} from './trench-motion.js';
import {section,destination,slabIndex,wrap,bearing as bearingOf} from './geo.js';
import {seafloorGrid} from './seafloor.js';
import {csv,esc,saveSVG,download} from './figures.js';

const fmt=(x,d=1)=>Number.isFinite(x)?+x.toFixed(d):'—';
const sources=['Hayes (2018) · Slab2 · https://doi.org/10.5066/F7PV6JNV · March 2018 files, CC0 1.0',
 'SRTM15+ v2.7 · https://doi.org/10.1029/2019EA000658 · GlobSed · https://doi.org/10.1029/2018GC008115',
 'Seton et al. (2020) · https://doi.org/10.1029/2020GC009214 · USGS FDSN earthquake catalogue'];
const presets={
 Chile:[-77,-23,-65,-23],Japan:[146,38,136,38],Java:[110,-13,110,-4],Tonga:[-168,-20,179,-20],Cascadia:[-129,46,-119,46]
};
let cache;
async function loadSection(){
 if(!cache)cache=Promise.all([
  data('seafloor.bin').then(r=>new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()).then(seafloorGrid),
  data('slab-sections.json').then(r=>r.json()).then(slabIndex),
  data('../../data/earthquakes-year.json').then(r=>r.json()).then(d=>d.features.map(({geometry:{coordinates:[lon,lat,z]},properties:{mag,time}})=>({lon,lat,z,mag,time})).filter(e=>[e.lon,e.lat,e.z,e.mag,e.time].every(Number.isFinite)))
 ]).catch(e=>{cache=null;throw e});
 return cache;
}
const coords=p=>[fmt(p.lon,4),fmt(p.lat,4)];
const coordText=p=>coords(p).join('°, ')+'°';
const unpack=([x,y,u,v])=>[{lon:x,lat:y},{lon:u,lat:v}];
const endpoint=p=>p&&Number.isFinite(p.lon)&&Math.abs(p.lon)<=180&&Number.isFinite(p.lat)&&Math.abs(p.lat)<=90;
export function sectionFigure(s,band,limit,print=false){
 const ink=print?'#16364c':'#cde2f0',water=print?'#2284ab':'#72d4f4',sed=print?'#a45b0a':'#ffd290',event=print?'#be3571':'#ff84ac',slab=print?'#0b745a':'#6ce1bd';
 const X=v=>70+935*v/s.length,Y=z=>228+z*241/limit;
 const max=Math.max(10,...s.samples.map(p=>(p.water||0)+(p.sed||0))),U=z=>47+110*z/max;
 let svg='<g font-size="14" fill="'+ink+'"><g font-weight="bold"><text x="12" y="24">A</text><text x="1024" y="24">B</text><text x="72" y="24" fill="'+water+'">Water depth</text><text x="245" y="24" fill="'+sed+'">Sediment thickness</text><text x="675" y="24">Marine grids · km below sea level</text><text x="72" y="205" fill="'+slab+'">Slab2 · '+(s.models.join(' / ').toUpperCase()||'outside coverage')+'</text><text x="638" y="205" fill="'+event+'">USGS · '+s.quakes.length+(s.quakes.length===1?' event':' events')+' in corridor</text></g>';
 for(let i=0;i<=4;i++){
  const z=max*i/4,v=limit*i/4;
  for(const [l,y] of [[fmt(z),U(z)],[fmt(v),Y(v)]])svg+='<path d="M70 '+y+'H1005" stroke="'+ink+'" opacity=".2"/><text text-anchor="end" x="60" y="'+(y+5)+'">'+l+'</text>';
 }
 for(let i=0;i<=6;i++){
  const t=s.length*i/6,x=X(t);svg+='<path d="M'+x+' 47V157M'+x+' 228V469" stroke="'+ink+'" opacity=".13"/><text text-anchor="middle" x="'+x+'" y="492">'+fmt(t)+'</text>';
 }
 svg+='<text x="540" y="518" text-anchor="middle">Distance from A (km)</text><text transform="translate(17 350) rotate(-90)" text-anchor="middle">Depth (km)</text>';
 function trace(y,colour,fill,reverse){
  let segment=[];
  function flush(){
   if(!segment.length)return;
   const path=segment.map(p=>X(p.along)+','+y(p));
   if(reverse)path.push(...segment.reverse().map(p=>X(p.along)+','+reverse(p)));
   svg+='<path stroke="'+colour+'" stroke-width="2.2" fill="'+(fill||'none')+'" d="M'+path.join('L')+(reverse?'Z':'')+'"/>';
   segment=[];
  }
  for(const p of s.samples)if(Number.isFinite(y(p))&&(!reverse||Number.isFinite(reverse(p))))segment.push(p);else flush();
  flush();
 }
 const bottom=p=>p.water===null?null:U(p.water);
 trace(p=>p.sed===null||p.water===null?null:U(p.sed+p.water),sed,sed,bottom);
 trace(bottom,water,water+'35',()=>U(0));
 svg+='<defs><clipPath id="deepClip"><rect x="69" y="227" width="938" height="244"/></clipPath></defs><g clip-path="url(#deepClip)">';
 for(const id of s.models){
  const edge=(p,sign)=>p.data[id]?.u!=null?Y(p.data[id].z+sign*p.data[id].u):null;
  if(band)trace(p=>edge(p,1),'none',slab+'33',p=>edge(p,-1));
  trace(p=>p.data[id]?Y(p.data[id].z):null,slab);
 }
 for(const q of s.quakes)svg+='<circle cx="'+X(q.along)+'" cy="'+Y(q.z)+'" r="'+Math.max(3,(q.mag-3)*2.3)+'" fill="'+event+'" stroke="#251b31" stroke-width=".8" opacity=".92"><title>'+new Date(q.time).toISOString().slice(0,10)+' · M '+q.mag+' · '+fmt(q.z)+' km deep · '+fmt(Math.abs(q.across))+' km off line</title></circle>';
 return svg+'</g></g>';
}
export function installLab(api){
 const {q,workspace,navigate,atlas,series,plot,capture,restore}=api;
 const dlg=q('researchLab'),body=q('labBody');
 let ticket=0,draw=false,first=null,config=null,cursor=null,draft=null,track=null,custom=null;
 const mode=()=>q('history').classList.contains('survey');
 function show(title,html,root=false){
  ticket++;q('labTitle').textContent=title;body.innerHTML=html+'<p id="labError" role="alert"></p>';body.scrollTop=0;
  q('labBack').hidden=root;if(!dlg.open)dlg.showModal();return ticket;
 }
 const fail=e=>{if(q('labError'))q('labError').textContent=e.message||'Could not load data.'};
 const on=(id,f)=>q(id).onclick=()=>Promise.resolve().then(f).catch(fail);
 function home(){
  const tools=[
   ['section','Cross-section','Draw A–B and inspect seafloor, Slab2 and earthquakes.'],
   ['stats','Spatial statistics','Compare trench measurements, fit slopes and cluster nearby sites.'],
   ['plates','Plate reconstructions','Reconstruct sites, compare reference frames and export regional boundaries.'],
   ['follow','Plate-pair history','Follow a reconstructed subduction system in geological time.'],
   ['climate','Climate & tectonics','Compare climate proxies and plate motion. Test time lags.'],
   ['catalogue','Data catalogue','Filter fields by period, coverage and source.'],
   ['import','Import data','Compare local CSV or GeoJSON observations with the Explorer.'],
   ['figures','Export figures','Download the map, active graph and citations.'],
   ['notes','Research notebooks','Group views, transects and interpretations.']
  ];
  show('Analysis tools','<div class="labGrid">'+tools.map(([id,t,desc])=>'<button id="tool-'+id+'"><b>'+t+' →</b><small>'+desc+'</small></button>').join('')+'</div>',true);
  on('tool-section',()=>openSection());on('tool-stats',async()=>{
   if(!mode())await navigate('trenches');
   if(!q('comparison').hidden)q('comparisonClose').click();
   const a=await atlas();dlg.close();await a.stats();
  });
  on('tool-catalogue',()=>{dlg.close();q('findData').click()});
  on('tool-plates',plateTools);on('tool-climate',climate);on('tool-follow',follow);on('tool-import',imports);on('tool-figures',figures);on('tool-notes',notes);
 }
 // The same standalone workspace runs inside the Explorer. Reuse the
 // unpacked atlas so entering this tool does not download a second copy.
 let plateQuery='',plateDB;
 const plateInfo=()=>plateDB??=data('plate-paths.json').then(r=>r.json()).catch(e=>{plateDB=null;throw e});
 function plateTools(source){
  const query=new URLSearchParams(source==='map'?'':plateQuery);
  const sel=mode()&&workspace.selection;
  if(!plateQuery||source)query.set('age',workspace.mapView?workspace.snapshot().age:0);
  if(sel&&(!plateQuery||source==='profile')){
   query.set('lon',sel.lon);query.set('lat',sel.lat);query.set('plate','auto');query.delete('tool');
  }
  if(source==='profile')query.set('age','0');
  if(source==='box'){
   const [w,e,s,n]=workspace.area.box;
   query.set('tool','region');query.set('bounds',[w,s,e,n].join(','));
   query.set('frame','pmag');query.set('age','0');
  }
  if(source==='map'){
   const {layers}=workspace.snapshot();
   query.set('tool','region');
   // A deposits-only map has no lines. Start the export with all boundary types.
   const mask=layers.slice(0,3).map(Number).join('');
   query.set('layers',(mask==='000'?'111':mask)+'10');
  }
  if(source==='upload')query.set('tool','samples');
  query.set('embed','1');
  show('Plate reconstructions','<iframe id="plateTools" title="Plate reconstructions" allow="clipboard-write"></iframe>');
  const frame=q('plateTools'),map=workspace.mapView;
  if(source==='upload'){
   // Copy only the fields needed for the reconstruction, never the original file.
   const keys=upload.fields.map((f,i)=>[f,i]).filter(([f])=>/^(plate[ _-]?id|age[ _-]?ma|time_ma|ma)$/i.test(f));
   frame.sampleData={name:upload.name,table:[['lon','lat',...keys.map(([f])=>f)],
    ...upload.points.map(p=>[p.lon,p.lat,...keys.map(([,i])=>p.values[i])])]};
  }
  if(map)frame.plateFrames=new Map(map.ages.map(age=>[age,map.frame(age)]));
  frame.src='msca_sphere_plates.html?'+query;
 }
 async function openPlateChart(query){
  const [db,{comparison,parseSettings}]=await Promise.all([plateInfo(),import('./plate-geometry.js')]);
  const settings=parseSettings(db,new URLSearchParams(query));
  const curves=comparison(db,settings);
  if(!curves.length)throw Error('The selected plate has no rotations.');
  plateQuery=query;
  if(mode()||!workspace.mapView||q('history').hidden)await navigate('history',false);
  if(!workspace.mapView)throw Error('The Earth map is missing. Reload the Explorer.');
  if(dlg.open)dlg.close();
  workspace.mapView.seek(settings.age);
  const chart=await api.openChart();
  await chart.siteHistory(curves,settings.metric);
  const url=new URL(location.href);
  if(url.searchParams.has('siteHistory')){
   url.searchParams.delete('siteHistory');history.replaceState(history.state,'',url);
  }
 }
 window.addEventListener('message',e=>{
  const frame=q('plateTools'),msg=e.data;
  if(e.origin!==location.origin||!frame||e.source!==frame.contentWindow||!dlg.open||typeof msg?.query!=='string'||msg.query.length>800)return;
  if(msg.type==='plate-state')plateQuery=msg.query;
  if(msg.type==='plate-chart')openPlateChart(msg.query).catch(err=>{
   if(dlg.open)fail(err);else show('Site history','<p>'+esc(err.message)+'</p>');
  });
 });
 dlg.addEventListener('close',()=>{const f=q('plateTools');if(f)f.remove()});
 const initialPlate=new URLSearchParams(location.search).get('siteHistory');
 if(initialPlate&&initialPlate.length<=800&&location.hash==='#history'){
  openPlateChart(initialPlate).catch(err=>show('Site history','<p>'+esc(err.message)+'</p>'));
 }
 q('mapExport').disabled=false;
 q('mapExport').onclick=()=>{workspace.mapView.pause();plateTools('map')};
 q('labOpen').onclick=q('labBack').onclick=home;
 q('chartLab').onclick=home;
 q('labClose').onclick=()=>dlg.close();
 dlg.addEventListener('close',()=>{cursor=null;workspace.repaint()});
 const hint=q('sectionHint');
 function drawing(on){
  draw=on;first=null;draft=null;hint.hidden=!on;
  q('history').classList.toggle('drawingLine',on);q('sectionOpen').setAttribute('aria-pressed',on);
  hint.textContent='Choose A on the globe or map, then B. Press Escape to cancel.';
  if(on){workspace.cancelDraw();q('arcTip').hidden=true}
  workspace.repaint();
 }
 function pick([lon,lat]){
  const p={lon:wrap(lon),lat};
  if(!first){first=p;hint.textContent='A · '+coordText(p)+' — choose B. Press Escape to cancel.';workspace.repaint();return}
  const km=distance(first,p);
  if(km<20||km>18000){hint.textContent='Choose B between 20 and 18,000 km from A.';return}
  const ends=[...coords(first),...coords(p)];drawing(false);openSection(ends);
 }
 q('sectionOpen').onclick=()=>draw?drawing(false):openSection();
 q('surveySection').onclick=()=>openSection(null,true);
 const here=document.createElement('button'),boxButton=document.createElement('button');
 here.textContent='Reconstruct site';here.title='Follow the selected coordinates on a rigid plate. The trench may migrate independently.';here.onclick=()=>plateTools('profile');
 boxButton.textContent='Export boundaries';boxButton.onclick=()=>plateTools('box');
 q('profileControls').append(here,boxButton);
 const updateLinks=()=>{
  here.disabled=!workspace.selection;boxButton.hidden=!workspace.area?.box;
 };
 updateLinks();
 q('surveyDraw').addEventListener('click',()=>drawing(false),true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&draw)drawing(false)});
 function line(ctx,project,pts,color='#ffdc83'){
  const ratio=ctx.canvas.width/ctx.canvas.clientWidth;
  ctx.save();ctx.lineWidth=ratio*2;ctx.strokeStyle=color;ctx.fillStyle=color;
  let prev;
  ctx.beginPath();
  for(const p of pts){
   if(!p){prev=null;continue}
   const [x,y,z]=project(p.lon,p.lat);
   if(z<0){prev=null;continue}
   if(prev!==null&&prev!==undefined&&Math.abs(prev-x)<ctx.canvas.width/2)ctx.lineTo(x,y);else ctx.moveTo(x,y);
   prev=x;
  }
  ctx.stroke();ctx.restore();
 }
 function mark(ctx,proj,p,label,color='#ffe093'){
  const [x,y,z]=proj(p.lon,p.lat);if(z<0)return;
  const scale=ctx.canvas.width/ctx.canvas.clientWidth;
  ctx.save();ctx.fillStyle=color;ctx.strokeStyle='#071623';ctx.lineWidth=2*scale;
  ctx.beginPath();ctx.arc(x,y,4*scale,0,7);ctx.fill();ctx.stroke();
  ctx.font='bold '+13*scale+'px sans-serif';ctx.strokeText(label,x+5*scale,y-6*scale);ctx.fillText(label,x+5*scale,y-6*scale);ctx.restore();
 }
 function overlay(ctx,proj,age){
  if(track&&!mode())drawTrack(ctx,proj,age);
  if(age!==0)return;
  if(custom)drawCustom(ctx,proj);
  if(draw&&first){
   mark(ctx,proj,first,'A');
   if(draft){const az=bearingOf(first,draft),len=distance(first,draft);line(ctx,proj,Array.from({length:81},(_,i)=>destination(first,az,len*i/80)))}
   return;
  }
  if(!config||draw)return;
  const [a,b]=unpack(config.ends),az=bearingOf(a,b),len=distance(a,b);
  line(ctx,proj,Array.from({length:121},(_,i)=>destination(a,az,len*i/120)));mark(ctx,proj,a,'A');mark(ctx,proj,b,'B');
  if(cursor)mark(ctx,proj,cursor,'');
 }
 function nearby(){
  const p=workspace.selection||{lon:-71.4,lat:-23},arc=workspace.arc(p);
  const az=arc?.az??90;
  return [...coords(destination(p,az,-335)),...coords(destination(p,az,725))];
 }
 async function openSection(ends,fromSite=false){
  const vals=ends||(!fromSite&&config?.ends)||(mode()&&workspace.selection?nearby():presets.Chile);
  const t=show('Cross-section · present day','<div class="labRow"><select id="sectionPreset" aria-label="Section presets"><option value="">Example transects</option>'+Object.keys(presets).map(k=>'<option>'+k+'</option>').join('')+'</select><button id="drawAB" class="primary">Draw on map</button><button id="siteAB">Through selected profile</button><button id="eraseAB">Clear line</button><button id="sectionNotes" class="moveRight">Add to notebook</button></div>'+
   '<form id="sectionForm" class="labRow">'+['A lon','A lat','B lon','B lat'].map((s,i)=>'<label>'+s+'<input required type="number" step="any" min="-'+(i%2?90:180)+'" max="'+(i%2?90:180)+'" value="'+vals[i]+'"></label>').join('')+
   '<label>Half-width <select id="corridor">'+[10,25,50,100,200,300].map(k=>'<option value="'+k+'">±'+k+' km</option>').join('')+'</select></label><button>Update</button></form>'+
   '<div class="labRow"><label>Deep panel <select id="depthLimit"><option value="0">Auto</option><option value="100">100 km</option><option value="300">300 km</option><option value="750">750 km</option></select></label><label><input type="checkbox" id="uncertainty" checked>Slab uncertainty</label><label>Minimum M <select id="sectionMag">'+[4.5,5,5.5,6,6.5,7].map(k=>'<option>'+k+'</option>').join('')+'</select></label><button class="moveRight" id="vectorAB">SVG ↓</button><button id="sampleAB">Profile CSV ↓</button><button id="eventsAB">Events CSV ↓</button></div>'+
   '<div id="abChart" class="chartBox">Loading regional grids…</div><input type="range" aria-label="Distance along section" id="kmAB" min="0"><output id="abInfo"></output><p id="abStatus"></p>'+
   '<details><summary>Sampling, limits and references</summary><p>The upper panel shows water depth and total marine sediment thickness on a 0.2° grid. Blank areas lack marine coverage. The vertical scales differ. The deep panel samples the nearest 0.2° Slab2 node and preserves overlapping models and gaps. Shading uses the supplied depth uncertainty. The displayed line is a model, independent of the projected events.</p><p>USGS snapshot, 10 Dec 2025–9 Dec 2026 UTC, M ≥ 4.5. Events are projected normally onto the shorter great-circle segment and sized by magnitude. This corridor has its own filters and uses the full catalogue. The automatic line runs towards the overriding plate normal to the nearest resolved trench.</p>'+sources.map(s=>'<p>'+s.replace(/https:\S+/g,url=>'<a target="_blank" rel="noopener" href="'+url+'">'+url+'</a>')+'</p>').join('')+'<a href="../data/earthquakes-year.json">Earthquake data ↗</a> · <a href="./sphere/slab-sections.json">Slab grids and source checksums ↗</a></details>');
  const form=q('sectionForm'),inputs=[...form.querySelectorAll('input')];
  const identify=()=>q('sectionPreset').value=Object.keys(presets).find(k=>inputs.every((e,i)=>+e.value===presets[k][i]))||'';
  identify();
  q('siteAB').disabled=!mode()||!workspace.selection;
  q('corridor').value=config?.half||100;q('depthLimit').value=config?.limit||0;q('sectionMag').value=config?.mag||4.5;q('uncertainty').checked=config?.band??true;
  on('drawAB',async()=>{dlg.close();if(!mode())await navigate('trenches');if(!q('comparison').hidden)q('comparisonClose').click();(await atlas()).map();drawing(true);q('surveyBar').scrollIntoView({block:'start'})});
  on('siteAB',()=>openSection(null,true));on('eraseAB',()=>{config=null;dlg.close();workspace.repaint()});
  q('sectionPreset').onchange=e=>{if(e.target.value)openSection(presets[e.target.value])};
  const exports=['sampleAB','eventsAB','vectorAB','sectionNotes'];exports.forEach(id=>q(id).disabled=true);
  try{
   const [grid,slabs,events]=await loadSection();if(ticket!==t)return;
   function update(){
    try{
     exports.forEach(id=>q(id).disabled=true);
     if(!form.reportValidity())return;
     const ends=inputs.map(el=>+el.value),[a,b]=unpack(ends);
     const half=+q('corridor').value,mag=+q('sectionMag').value,band=q('uncertainty').checked,limit=+q('depthLimit').value;
     const s=section(a,b,half,grid,slabs,events.filter(e=>e.mag>=mag));
     identify();config={ends,half,band,limit,mag};workspace.repaint();q('labError').textContent='';
     const max=limit||Math.max(100,50*Math.ceil(Math.max(...s.quakes.map(e=>e.z),...s.samples.flatMap(p=>Object.values(p.data).map(d=>d.z+(band?d.u||0:0))),0)/50));
     const chart=q('abChart'),slider=q('kmAB');
     chart.innerHTML='<svg viewBox="0 0 1040 535" role="img" aria-label="Water depth, sediment thickness, modelled slabs and earthquake hypocentres from A to B">'+sectionFigure(s,band,max)+'<path id="abCursor" stroke="#ffffff95" stroke-dasharray="4 3"/></svg>';
     slider.max=s.samples.length-1;slider.value=Math.floor(s.samples.length/2);
     (slider.oninput=()=>{
      const p=cursor=s.samples[+slider.value],x=70+935*p.along/s.length;
      q('abCursor').setAttribute('d','M'+x+' 47V157 M'+x+' 228V469');
      q('abInfo').textContent=fmt(p.along)+' km · '+coordText(p)+' · Water '+fmt(p.water,2)+' km · Sediment '+fmt(p.sed,2)+' km · Crust '+fmt(p.age)+' Myr · '+(Object.entries(p.data).map(([k,d])=>k.toUpperCase()+' '+d.z+(d.u===null?'':' ± '+d.u)+' km').join(' / ')||'No slab value');workspace.repaint();
     })();
     chart.onpointermove=e=>{const r=chart.firstElementChild.getBoundingClientRect();slider.value=Math.round(((e.clientX-r.left)*1040/r.width-70)/935*slider.max);slider.oninput()};
     const summary='A '+coordText(a)+' → B '+coordText(b)+' · '+fmt(s.length)+' km · ±'+half+' km · M ≥ '+mag+' · '+s.quakes.filter(e=>e.z>=0&&e.z<=max).length+' of '+s.quakes.length+(s.quakes.length===1?' event':' events')+' shown · 10 Dec 2025–9 Dec 2026';
     q('abStatus').textContent=summary+'. Depth scales differ. Hover over an earthquake for its date and depth.';
     on('sampleAB',()=>csv('SPHERE-section.csv',[['distance_km','longitude','latitude','water_km','sediment_km','crust_Myr',...s.models.flatMap(id=>[id+'_depth_km',id+'_unc_km'])],...s.samples.map(p=>[p.along,p.lon,p.lat,p.water,p.sed,p.age,...s.models.flatMap(id=>[p.data[id]?.z,p.data[id]?.u])])]));
     on('eventsAB',()=>csv('SPHERE-hypocentres.csv',[['utc','lon','lat','depth_km','mag','along_km','right_km','A_lon','A_lat','B_lon','B_lat','half_width_km','minimum_M'],...s.quakes.map(e=>[new Date(e.time).toISOString(),e.lon,e.lat,e.z,e.mag,e.along,e.across,...ends,half,mag])]));
     on('vectorAB',()=>saveSVG('SPHERE-section','Present-day cross-section · depth in km',sectionFigure(s,band,max,true),535,[summary,...sources]));
     on('sectionNotes',()=>notes(true));exports.forEach(id=>q(id).disabled=false);
    }catch(e){fail(e)}
   }
   form.onsubmit=e=>{e.preventDefault();update()};
   for(const field of inputs)field.oninput=()=>{
    identify();exports.forEach(id=>q(id).disabled=true);q('labError').textContent='Select Update to apply the new coordinates.';
   };
   for(const id of ['sectionMag','corridor','depthLimit','uncertainty'])q(id).onchange=update;
   update();
  }catch(e){if(ticket===t){q('abChart').textContent='Section data unavailable.';fail(e)}}
 }
 const trackRows=(id,t)=>workspace.mapView.arcs(t).filter(p=>p.sub===id.sub&&p.over===id.over);
 function drawTrack(ctx,proj,t){
  const pts=[];
  for(const p of trackRows(track,t))pts.push({lon:wrap(p.lo1),lat:p.la1},{lon:wrap(p.lo2),lat:p.la2},null);
  line(ctx,proj,pts,'#ffed78');
 }
 function stopTrack(){
  track=null;q('tracking').hidden=true;workspace.repaint();
 }
 function trackStatus(age){
  if(!track||mode()||!workspace.mapView){q('tracking').hidden=true;return}
  q('tracking').hidden=false;
  const n=trackRows(track,age).length;
  q('trackInfo').textContent='Plate '+track.sub+' beneath '+track.over+' · '+age+' Ma · '+(n?n+' segments highlighted':'no matching boundary');
 }
 q('stopTrack').onclick=stopTrack;q('trackOptions').onclick=follow;
 function follow(){
  const map=workspace.mapView;
  const age=workspace.snapshot().age;
  const pairs=new Map();
  for(const p of map.arcs(age)){
   if(p.sub<0||p.over<0)continue;
   const id=p.sub+'-'+p.over;
   if(!pairs.has(id))pairs.set(id,{sub:p.sub,over:p.over,n:0});
   pairs.get(id).n++;
  }
  const near=mode()&&workspace.selection?workspace.arc(workspace.selection):null;
  const suggested=track||near||{sub:911,over:201};
  if(track)pairs.set(track.sub+'-'+track.over,track);
  const names={101:'North America',201:'South America',224:'Caribbean',301:'Eurasia',801:'Australia',802:'Antarctica',821:'Tonga',901:'Pacific',903:'Juan de Fuca',909:'Cocos',911:'Nazca'};
  const plate=k=>!age&&names[k]?names[k]+' ('+k+')':k;
  show('Plate-pair history','<p>Choose a subducting and overriding plate at '+age+' Ma. '+(near?'The nearest resolved pair to your profile is suggested.':'')+' Tracks use the same ordered plate IDs at every age. They can include disconnected arcs. Renumbering, polarity changes or a missing boundary interrupt the record.</p>'+
   '<div class="labRow"><select id="trackSelect" aria-label="Subducting and overriding plates">'+[...pairs].map(([id,p])=>'<option value="'+id+'">'+plate(p.sub)+' beneath '+plate(p.over)+'</option>').join('')+'</select><button class="primary" id="followNow">Follow on globe</button><button id="trackPlot">Compare with climate</button><button id="trackCSV">CSV ↓</button></div><output id="trackSummary"></output><div id="trackChart" class="chartBox"></div><p>Select an age on the chart to inspect the highlighted boundary. Normal convergence is length-weighted across resolved segments. Blank intervals have no matching pair or velocity. The chart and CSV include every reconstruction frame. The climate comparison samples a regular 5 Myr grid below 1,000 Ma.</p><a target="_blank" rel="noopener" href="https://doi.org/10.1016/j.earscirev.2020.103477">Merdith et al. (2021) ↗</a>');
  const select=q('trackSelect'),key=suggested.sub+'-'+suggested.over;
  if(!pairs.size){q('trackSummary').textContent='No resolved plate pairs at this age.';for(const k of ['followNow','trackPlot','trackCSV'])q(k).disabled=true;return}
  if(pairs.has(key))select.value=key;
  let rows;
  async function go(t){
   track=pairs.get(select.value);dlg.close();if(!q('comparison').hidden)q('comparisonClose').click();
   if(mode())await navigate('history');
   map.seek(t);
   const segments=trackRows(track,t);
   if(segments.length)map.aim(segments[0].lon,segments[0].lat);
   trackStatus(t);workspace.repaint();
  }
  (select.onchange=()=>{
   const id=pairs.get(select.value);
   rows=map.ages.map(t=>{
    let km=0,valid=0,sum=0;
    for(const p of trackRows(id,t)){
     const len=distance({lon:p.lo1,lat:p.la1},{lon:p.lo2,lat:p.la2});
     km+=len;if(p.rate!==null){sum+=len*p.rate;valid+=len}
    }
    return [t,km||null,valid||null,valid?sum/valid:null,id.sub,id.over];
   });
   const matched=rows.filter(r=>r[1]),ts=matched.map(r=>r[0]);
   q('followNow').disabled=!ts.length;
   q('trackPlot').disabled=!ts.some(t=>t%5===0&&t<1000);
   if(!ts.length){q('trackSummary').textContent='No matching boundaries in this reconstruction.';q('trackChart').replaceChildren();q('trackCSV').disabled=true;return}
   q('trackCSV').disabled=false;
   q('trackSummary').textContent=matched.length+' of '+rows.length+' frames · '+Math.max(...ts)+' to '+Math.min(...ts)+' Ma · select a bar to go there';
   const max=Math.max(...matched.map(r=>r[1])),X=t=>60+(1000-t)*.95;
   q('trackChart').innerHTML='<svg viewBox="0 0 1040 220" fill="#b9d8e7" font-size="15"><text x="58" y="26">Trench length · maximum '+fmt(max,0)+' km</text>'+matched.map(([t,km,,rate])=>'<rect x="'+(X(t)-2)+'" width="4" y="'+(180-136*km/max)+'" height="'+(136*km/max)+'" fill="#8ae4cc" data-t="'+t+'" style="cursor:pointer"><title>'+t+' Ma · '+fmt(km)+' km · '+fmt(rate,2)+' cm/yr</title></rect>').join('')+[1000,800,600,400,200,0].map(t=>'<text text-anchor="middle" x="'+X(t)+'" y="207">'+t+' Ma</text>').join('')+'</svg>';
   q('trackChart').onclick=e=>{if(e.target.dataset.t)go(+e.target.dataset.t)};
   on('followNow',()=>go(ts.reduce((a,b)=>Math.abs(age-a)<Math.abs(age-b)?a:b)));
   on('trackCSV',()=>csv('SPHERE-plate-pair.csv',[['age_Ma','trench_km','resolved_km','convergence_cm_year','subducting_ID','overriding_ID'],...rows]));
   on('trackPlot',async()=>{
    await go(Math.min(...ts));const chart=await api.openChart();
    await chart.platePair(id);chart.analysePair();
   });
  })();
 }
 function climate(){
  const suites=[
   ['Climate & plate motion','Surface temperature, plate speed, convergence and glacial deposits.',['15','1','24','22']],
   ['Continents & climate','Fragmentation, temperature, tropical area and zircon counts.',['h0','15','7','h4']],
   ['Glaciation & sedimentary record','Glacial deposits, convergence, coal and evaporites.',['22','24','19','20']],
   ['Deep time','Continental speed, trench and ridge lengths, zircon counts and large blocks over 1 Ga.',['1','2','3','h4','h1']]
  ];
  show('Climate & tectonics','<p>Select a comparison, then click a matrix cell to test a different pair. The first two fields open with a lag scan and regression.</p><div class="labGrid">'+suites.map(([title,desc],i)=>'<button id="suite'+i+'"><b>'+title+' →</b><small>'+desc+'</small></button>').join('')+'</div><p>Temperature estimates span 0–485 Ma. Sedimentary records are counts of preserved occurrences. They do not directly measure sediment flux or global ice volume. Present-day seismicity and stress estimates cannot be compared as billion-year histories.</p><p>Try first differences and several bin widths. A peak at one lag can reflect common trends, uneven preservation or chance. Screening many pairs increases that risk.</p>');
  suites.forEach(([,desc,ids],i)=>on('suite'+i,async()=>{
   const chart=await api.openChart();await chart.plot(ids,false);if(i===2)chart.range(540,0);dlg.close();chart.analysePair();
  }));
 }
 function drawCustom(ctx,proj){
  ctx.save();ctx.fillStyle='#f9ec73';ctx.strokeStyle='#131420';
  const scale=ctx.canvas.width/ctx.canvas.clientWidth;
  for(const p of custom.points){
   const [x,y,z]=proj(p.lon,p.lat);if(z<0)continue;
   ctx.fillRect(x-2*scale,y-2*scale,4*scale,4*scale);ctx.strokeRect(x-2*scale,y-2*scale,4*scale,4*scale);
  }
  ctx.restore();
 }
 let upload=null,join=null;
 function imports(){
  show('Import data','<p>Files stay in this browser. Use CSV with <b>age_Ma</b> for curves, or <b>lon, lat</b> in degrees for sites. GeoJSON Point collections also work. Include units in the numeric column names. Coordinates take precedence when both are present.</p>'+
   '<div class="labRow"><input type="file" id="localFile" aria-label="Local CSV or GeoJSON" accept=".csv,.geojson,.json"><button id="demoPoints">Try sample sites</button><button id="demoTime">Try sample ages</button><button id="removeLocal">Clear site layer</button></div>'+
   '<details><summary>Paste CSV or GeoJSON</summary><textarea id="pasteTable" aria-label="Paste data" placeholder="age_Ma,value&#10;5,2.7&#10;15,3.4"></textarea><button id="readPaste">Read data</button></details><div id="importPreview"></div><p>Up to 10,000 rows or 2 MB. Empty and nonnumeric fields are omitted. Convert sentinel values such as −9999 to blanks before loading. Saved views and notebooks include any imported points or series used in them.</p>');
  function read(text,name){
   if(text.length>2000000)throw Error('Choose a file under 2 MB.');
   const parsed=parseUpload(text);upload={...parsed,name};join=null;previewUpload();
  }
  q('localFile').onchange=async e=>{
   const file=e.target.files[0];if(!file)return;
   try{if(file.size>2000000)throw Error('Choose a file under 2 MB.');read(await file.text(),file.name)}catch(e){fail(e)}
  };
  on('readPaste',()=>read(q('pasteTable').value,'Pasted data'));
  on('demoPoints',()=>read('lon,lat,Example model (km)\n-72,-21,1.2\n-72,-24,2.4\n-73,-27,1.1\n-73,-30,2.5\n-73,-33,3.6\n-75,-36,3.9\n-75,-39,2.1','Illustrative sites'));
  on('demoTime',()=>read('age_Ma,Example index\n'+Array.from({length:30},(_,i)=>[i*10+5,Number(Math.sin(i/4).toFixed(2))].join(',')).join('\n'),'Illustrative curve'));
  on('removeLocal',()=>{custom=upload=join=null;q('importPreview').textContent='Site layer cleared.';workspace.repaint()});
  if(!upload&&custom)upload=custom;
  if(upload)previewUpload();
 }
 q('toImport').onclick=()=>{q('dataFinder').close();imports()};
 function previewUpload(){
  const {points,fields,name,spatial}=upload,box=q('importPreview');
  q('labError').textContent='';
  box.innerHTML='<output>'+esc(name)+' · '+points.length+' rows · '+fields.length+' numeric fields</output><div class="labRow"><label>Field <select id="localField">'+fields.map((v,i)=>'<option value="'+i+'">'+esc(v)+'</option>').join('')+'</select></label>'+
   (spatial?'<label>Compare with <select id="localOther"></select></label><label>Max distance <select id="maxJoin"><option>25</option><option>50</option><option selected>100</option><option>250</option><option>500</option></select> km</label><button id="joinSites" class="primary">Compare sites</button><button id="mapUpload">Map sites</button><button id="rebuildSites">Reconstruct sites</button>':
   '<label>Compare with <select id="localTime"><option value="">Current curves</option>'+api.items.filter(d=>d.kind==='time'&&!d.id.startsWith('region:')).map(d=>'<option value="'+d.id+'">'+esc(d.label)+'</option>').join('')+'</select></label><button class="primary" id="addUpload">Plot series</button>')+
   '</div><div id="joinResult"></div>';
  if(!spatial){
   on('addUpload',async()=>{
    const i=+q('localField').value,key=q('localTime').value;
    const pointsMa=points.filter(p=>p.values[i]!==null).map(p=>[p.age,p.values[i]]);
    if(pointsMa.some(([a])=>a>=1000))throw Error('Use ages below 1,000 Ma. The oldest bin excludes its upper edge.');
    const chart=await api.openChart();
    await chart.localCurve(name,fields[i],pointsMa,key);dlg.close();
   });return;
  }
  const other=q('localOther');
  for(const key of ['fill','depth','plate','channel','gridAge','gridDepth','gridSed','slabDepth','slabUnc','close0','down0','up0'])
   other.add(new Option(axes[key].name+' ('+(axes[key].unit||'km')+')',key));
  fields.forEach((f,i)=>other.add(new Option('Imported · '+f,'local-'+i)));
  for(const key of ['localField','localOther','maxJoin'])q(key).onchange=()=>{
   join=null;q('joinResult').replaceChildren();q('maxJoin').disabled=other.value.startsWith('local-');
  };
  on('rebuildSites',()=>plateTools('upload'));
  on('mapUpload',async()=>{
   custom=upload;if(!mode())await navigate('trenches');
   if(!q('comparison').hidden)q('comparisonClose').click();
   (await atlas()).map();dlg.close();workspace.mapView.aim(points[0].lon,points[0].lat);workspace.repaint();
  });
  on('joinSites',async()=>{
   const request=ticket;
   const i=+q('localField').value,key=other.value,max=+q('maxJoin').value,local=key.startsWith('local-'),j=+key.slice(6);
   if(local&&i===j)throw Error('Choose two different fields.');
   let profiles;
   if(!local){
    if(!mode())await navigate('trenches');
    profiles=(await atlas()).profiles();if(request!==ticket||upload.points!==points)return;
   }
   const pairs=[],rows=[],ids=new Set(),locations=[];
   for(const p of points){
    if(!Number.isFinite(p.values[i]))continue;
    let y,km=Infinity,id='';
    if(local)y=p.values[j];
    else for(const r of profiles){
     if(Math.abs(p.lat-r.lat)*111>max||!Number.isFinite(r[key]))continue;
     const d=distance(p,r);
     if(d<=max&&d<km){km=d;y=r[key];id=r.id}
    }
    if(!Number.isFinite(y))continue;
    rows.push([p.lon,p.lat,p.values[i],y,id,local?null:km]);ids.add(id);
    locations.push(p);pairs.push([p.values[i],y]);
   }
   const result=q('joinResult');if(!result)return;
   const subtitle=local?'Same imported locations':ids.size+' distinct profiles · nearest available value within '+max+' km · no extrapolated values';
   result.innerHTML='<output>'+pairs.length+' of '+points.length+' paired sites · '+subtitle+'</output>';
   if(!pairs.length){join=null;result.append('Change the match distance or the atlas filters.');return}
   const xLabel=fields[i],yLabel=other.selectedOptions[0].text;
   join={key,i,max,settings:join?.settings||{}};
   const X=pairs.map(r=>r[0]),Y=pairs.map(r=>r[1]);
   const scale=(a,l,w)=>{const lo=Math.min(...a),hi=Math.max(...a);return v=>l+w*(hi===lo?.5:(v-lo)/(hi-lo))};
   const sx=scale(X,101,876),sy=scale(Y,300,-260);
   let graph='<g fill="currentColor" font-size="15"><text x="48" y="18">Y · '+esc(yLabel)+'</text><text x="530" y="361" text-anchor="middle">X · '+esc(xLabel)+'</text>';
   for(let k=0;k<=5;k++){
    const xx=101+876*k/5,yy=300-260*k/5;
    const tick=a=>fmt(Math.min(...a)+(Math.max(...a)-Math.min(...a))*k/5,3);
    graph+='<path stroke="#668598" opacity=".45" d="M101 '+yy+'H977M'+xx+' 40V300"/><text text-anchor="end" x="93" y="'+(yy+4)+'">'+tick(Y)+'</text><text text-anchor="middle" x="'+xx+'" y="325">'+tick(X)+'</text>';
   }
   graph+=pairs.map(([x,y],i)=>'<circle fill="#2caaa0" r="5" cx="'+sx(x)+'" cy="'+sy(y)+'"><title>'+x+' × '+y+' · '+coordText(locations[i])+' · '+rows[i][4]+'</title></circle>').join('')+'</g>';
   result.insertAdjacentHTML('beforeend','<div class="chartBox"><svg viewBox="0 0 1040 385">'+graph+'</svg></div><div class="labRow"><button id="joinedCSV">Pairs CSV ↓</button><button id="joinedSVG">SVG ↓</button><button id="joinBook">Add to notebook</button></div>');
   spatialStats(result,[{name:yLabel,xLabel,group:locations,pairs}],[],[],null,null,join.settings);
   on('joinBook',()=>notes(false,true));
   on('joinedCSV',()=>csv('SPHERE-site-comparison.csv',[['longitude','latitude','X_'+xLabel,'Y_'+yLabel,'atlas_id','distance_km'],...rows]));
   on('joinedSVG',()=>saveSVG('SPHERE-site-comparison','Local comparison · '+name,graph,385,[subtitle,local?'Imported columns':api.items.find(d=>d.id===key).source.join(' ')]));
  });
  if(join){
   const option=[...other.options].find(o=>o.value===join.key);
   if(option&&Number.isInteger(join.i)&&fields[join.i]&&[25,50,100,250,500].includes(join.max)){
    q('localField').value=join.i;other.value=join.key;q('maxJoin').value=join.max;
    q('maxJoin').disabled=other.value.startsWith('local-');
    q('joinSites').click();
   }else join=null;
  }
 }
 function references(){
  const refs=['Merdith et al. (2021) · https://doi.org/10.1016/j.earscirev.2020.103477 · https://doi.org/10.5281/zenodo.13635864'];
  if(config)refs.push(...sources);
  if(mode()){
   refs.push('Lallemand et al. (2024), Table S1 · https://doi.org/10.5802/crgeos.252 · CC BY 4.0');
   const frame=q('trenchAtlas').contentWindow.explorerTrench;
   refs.push(...(frame?.references()||[]));
   for(const k of frame?.keys?.()||[]){
    const d=api.items.find(d=>d.id===k);
    if(d)refs.push(d.source.filter(Boolean).join(' · '));
   }
  }
  if(custom)refs.push('Imported points · '+custom.name);
  if(!q('comparison').hidden)refs.push(...(q('comparisonFrame').contentWindow.explorerSeries?.references()||[]));
  if(workspace.snapshot().layers[5])refs.push('Boucot et al. (2013) · '+api.items.find(d=>d.id==='22').source[2]);
  // A DOI may appear in the chart and the dataset record under different labels.
  const seen=new Set();
  return refs.filter(text=>{
   const key=text.match(/https:\/\/doi\.org\/\S+/g)?.join(' ')||text.replace(' ↗','');
   if(seen.has(key))return false;seen.add(key);return true;
  });
 }
 function exportMap(){
  const {age,layers}=workspace.snapshot(),f=workspace.mapView.frame(age);
  const X=lon=>20+(wrap(lon)+180)*1000/360,Y=lat=>20+(90-lat)*500/180;
  let svg='<rect x="20" y="20" width="1000" height="500" fill="#e7f4fa"/>';
  let land='';
  for(let k=0;k<f.mask.length;k+=2){
   let p=f.mask[k];
   while(p<f.mask[k+1]){
    const r=Math.floor(p/720),end=Math.min((r+1)*720,f.mask[k+1]);
    land+='M'+fmt(20+(p%720)*1000/720,3)+' '+fmt(20+r*500/360,3)+'h'+fmt((end-p)*1000/720,3)+'v1.405H'+fmt(20+(p%720)*1000/720,3)+'Z';p=end;
   }
  }
  svg+='<g id="continental-crust"><path fill="#b8c9bb" d="'+land+'"/></g>';
  for(let l=-150;l<=150;l+=30)svg+='<path d="M'+X(l)+' 20v500" stroke="#718999" opacity=".3"/><text text-anchor="middle" x="'+X(l)+'" y="539">'+l+'°</text>';
  for(let l=-60;l<=60;l+=30)svg+='<path d="M20 '+Y(l)+'h1000" stroke="#718999" opacity=".3"/>';
  function lines(points,color,width){
   let pen=false,last,d='';
   for(const p of points){
    if(!p){pen=false;continue}
    const x=X(p.lon);d+=(pen&&Math.abs(last-x)<500?'L':'M')+fmt(x,2)+' '+fmt(Y(p.lat),2);pen=true;last=x;
   }
   return '<path stroke="'+color+'" stroke-width="'+width+'" fill="none" d="'+d+'"/>';
  }
  const keys=['Continental crust · green-grey'],labels=['Subduction · orange','Ridges · teal','Other boundaries · grey'];
  for(const i of [2,1,0])if(layers[i]){
   const points=[];
   for(const path of f.lines[i]){
    for(let j=0;j<path.length;j+=2)points.push({lon:path[j]/10,lat:path[j+1]/10});
    points.push(null);
   }
   svg+=lines(points,['#c04a17','#008382','#81939b'][i],i===2?.8:1.7);keys.push(labels[i]);
  }
  if(track&&!mode()){
   for(const p of trackRows(track,age))svg+=lines([{lon:p.lo1,lat:p.la1},{lon:p.lo2,lat:p.la2}],'#773ab2',3);
   keys.push('Plate '+track.sub+' beneath '+track.over+' · purple');
  }
  if(layers[5])for(let k=0;k<4;k++)if(layers[k+6]){
   const set=f.points[k],color=['#b47900','#cc598b','#863822','#225fb1'][k];
   for(let j=0;j<set.length;j+=2)svg+='<circle fill="'+color+'" cx="'+X(set[j]/10)+'" cy="'+Y(set[j+1]/10)+'" r="2"/>';
   keys.push(['Coal · ochre','Evaporites · pink','Bauxite · brown','Glacial deposits · blue'][k]);
  }
  if(mode()&&workspace.atlasState){
   const state=workspace.atlasState;
   for(const p of state.events)svg+='<circle fill="#c02268" cx="'+X(p.lon)+'" cy="'+Y(p.lat)+'" r="'+Math.max(.8,p.mag-3.8)+'" opacity=".65"/>';
   for(const p of state.points){
    const mark=p.missing?'<rect x="-2" y="-2" width="4" height="4"':'<circle r="'+p.radius*.65+'"';
    svg+=mark+' transform="translate('+X(p.lon)+' '+Y(p.lat)+')" stroke="'+(p.hollow?p.color:'#123147')+'" fill="'+(p.hollow?'white':p.color)+'" stroke-width=".8"><title>'+esc(p.tip)+'</title>'+(p.missing?'</rect>':'</circle>');
   }
   for(const p of state.sections)svg+='<path transform="translate('+X(p.lon)+' '+Y(p.lat)+')" d="M0 -5L5 0L0 5L-5 0Z" stroke="'+p.color+'" stroke-width="2" fill="none"/>';
   keys.push(state.region+' · '+state.points.length+' profiles');
   let dy=562;
   for(const row of state.legends){
    let dx=28;
    svg+='<text x="28" y="'+dy+'" font-weight="bold">'+esc(row.title)+'</text>';dy+=22;
    for(const item of row.items){
     const symbol=item.diamond?'<path d="M0 -5L5 0L0 5L-5 0Z" fill="none" stroke="'+item.color+'" stroke-width="2"/>':
      item.square?'<rect x="-3" y="-3" width="6" height="6" fill="'+item.color+'" stroke="#23394a"/>':
      '<circle r="'+(item.radius?item.radius*.65:4)+'" fill="'+item.color+'" stroke="#23394a" stroke-width=".6"/>';
     svg+='<g transform="translate('+(dx+4)+' '+(dy-5)+')">'+symbol+'</g><text x="'+(dx+18)+'" y="'+dy+'">'+esc(item.label)+'</text>';
     dx+=Math.max(100,item.label.length*9+42);
    }
    dy+=24;
   }
  }
  if(!age&&custom){
   for(const p of custom.points)svg+='<rect x="'+(X(p.lon)-2)+'" y="'+(Y(p.lat)-2)+'" width="4" height="4" fill="#875623"/>';
   keys.push('Imported sites · brown squares');
  }
  if(!age&&config){
   const [a,b]=unpack(config.ends);
   svg+=lines(Array.from({length:121},(_,i)=>destination(a,bearingOf(a,b),distance(a,b)*i/120)),'#111827',2);
   for(const [p,label] of [[a,'A'],[b,'B']])svg+='<text font-weight="bold" x="'+X(p.lon)+'" y="'+(Y(p.lat)-4)+'">'+label+'</text>';
   keys.push('A–B · '+coordText(a)+' → '+coordText(b));
  }
  saveSVG('SPHERE-map','Earth · '+age+' Ma · equirectangular projection',svg,555+(mode()?46*(workspace.atlasState?.legends.length||0):0),[keys.join('   /   '),...references()]);
 }
 function figures(){
  const time=!q('comparison').hidden;
  show('Export figures','<p>Editable SVG files use a white background and include references. The vector map uses a global equirectangular projection with the continental crust mask and selected boundaries, deposits and sites. Use PNG for the current camera and rendered terrain.</p><div class="labRow"><button id="saveMap" class="primary">Map SVG ↓</button>'+
   ['earth','historyMap'].filter(k=>q(k).clientWidth).map(k=>'<button id="png'+k+'">'+(k==='earth'?'Globe':'Map')+' PNG ↓</button>').join('')+
   (time?'<button id="saveTime">Time series SVG ↓</button>':mode()?'<button id="saveScatter">Atlas plot SVG ↓</button>':'')+
   (config?'<button id="saveCut">Review section</button>':'')+
   '<button id="saveRefs">References ↓</button></div><h3>Sources for this view</h3>'+references().map(r=>'<p>'+esc(r)+'</p>').join(''));
  on('saveMap',exportMap);on('saveRefs',()=>download('SPHERE-references.txt',references().join('\n')));
  if(config)on('saveCut',()=>openSection());
  if(time)on('saveTime',async()=>{(await series()).vector()});
  else if(mode())on('saveScatter',async()=>{const dock=await atlas();await dock.exportPlot()});
  for(const k of ['earth','historyMap'])if(q('png'+k))on('png'+k,()=>{
   const name='SPHERE-'+k+'-'+workspace.snapshot().age+'Ma.png';
   return new Promise((resolve,reject)=>q(k).toBlob(blob=>{
    if(!blob)return reject(Error('This view could not be encoded. Reopen the map and try again.'));
    download(name,blob,'image/png');resolve();
   },'image/png'));
  });
 }
 const prefix='sphere.notebook.v1.';
 let selectedBook;
 function notes(sectionOnly=false,siteComparison=false){
  show('Research notebooks','<div class="labRow"><select id="bookList" aria-label="Notebook"><option value="">New notebook</option></select><input id="newBook" aria-label="Notebook name" placeholder="Notebook name" maxlength="70" style="width:15rem"><button id="saveBook">Download JSON ↓</button><button id="openBook">Open JSON ↑</button><button id="removeBook" hidden>Delete notebook</button><input type="file" id="bookFile" accept=".json" hidden></div>'+
   '<p>Each entry stores the current view, filters, visible charts, transect and notes in this browser. Export the notebook to use it elsewhere. Imported data used by the view are included. Built-in datasets are referenced by the current version of the site.</p>'+
   '<div class="labRow"><input id="entryTitle" placeholder="Observation title" aria-label="Observation title" maxlength="120"></div><textarea id="entryBody" placeholder="Interpretation, assumptions or questions…" aria-label="Interpretation"></textarea><div class="labRow"><button id="addEntry" class="primary">Save current view & notes</button><span role="status" id="bookStatus"></span></div><div id="entries"></div>');
  const select=q('bookList'),title=q('entryTitle'),name=q('newBook'),text=q('entryBody');
  title.value=siteComparison?('Site comparison · '+upload.name).slice(0,120):sectionOnly?'Cross-section · '+config.ends.join(', '):mode()?'Trench atlas · '+(workspace.area?.region||'Global'):'Earth history · '+workspace.snapshot().age+' Ma';
  let book;
  function commit(next){
   try{localStorage.setItem(prefix+next.id,JSON.stringify(next))}catch{throw Error('Notebook storage is full or unavailable. Download a copy before continuing.')}
   selectedBook=next.id;book=next;render();
  }
  function render(){
   name.hidden=!!book;select.value=book?.id||'';q('saveBook').disabled=!book;
   q('removeBook').hidden=!book;q('removeBook').textContent='Delete notebook';
   q('bookStatus').textContent='';
   q('entries').replaceChildren();
   if(!book)return;
   if(!select.value){select.add(new Option(book.name,book.id));select.value=book.id}
   book.entries.forEach((entry,i)=>{
    const box=document.createElement('div');box.className='labNote';
    box.innerHTML='<div class="labRow"><b>'+esc(entry.title)+'</b><small>'+new Date(entry.date).toLocaleDateString()+'</small><button class="moveRight">Restore view</button>'+(entry.section?'<button data-section>Section</button>':'')+'<button data-edit>Edit</button><button data-remove>Remove</button></div><p style="white-space:pre-wrap">'+esc(entry.text)+'</p><details><summary>References</summary>'+entry.refs.map(r=>'<p>'+esc(r)+'</p>').join('')+'</details>';
    const open=async section=>{
     try{
      await restore(entry.view);dlg.close();
      if(section&&config)await openSection(config.ends);
      else if(entry.join&&validSites(entry.join.data)){
       upload=entry.join.data;join={...entry.join.options,settings:{...entry.join.options?.settings}};
       imports();
      }
     }catch(e){fail(e)}
    };
    const primary=box.querySelector('button');
    if(entry.join)primary.textContent='Restore site comparison';
    if(entry.sectionOnly&&entry.section){
     primary.textContent='Restore section';box.querySelector('[data-section]').textContent='Map only';
    }
    primary.onclick=()=>open(!!entry.sectionOnly);
    if(entry.section)box.querySelector('[data-section]').onclick=()=>open(!entry.sectionOnly);
    box.querySelector('[data-edit]').onclick=()=>{
     if(box.querySelector('textarea'))return;
     const input=document.createElement('textarea'),edit=document.createElement('button');input.value=entry.text;
     edit.textContent='Save interpretation';box.append(input,edit);input.focus();
     edit.onclick=()=>{try{commit({...book,entries:book.entries.map((v,j)=>j===i?{...v,text:input.value}:v)})}catch(e){fail(e)}};
    };
    const remove=box.querySelector('[data-remove]');
    remove.onclick=()=>{if(remove.textContent==='Remove'){remove.textContent='Confirm removal';return}
     try{commit({...book,entries:book.entries.filter((_,j)=>j!==i)})}catch(e){fail(e)}};
    remove.onblur=()=>remove.textContent='Remove';
    q('entries').append(box);
   });
  }
  try{
   for(const key of Object.keys(localStorage).filter(k=>k.startsWith(prefix))){
    const b=JSON.parse(localStorage.getItem(key));select.add(new Option(b.name,b.id));
   }
   select.value=selectedBook||'';
   (select.onchange=()=>{selectedBook=select.value;book=selectedBook?JSON.parse(localStorage.getItem(prefix+selectedBook)):null;render()})();
  }catch{fail(Error('Browser storage unavailable.'))}
  on('addEntry',async()=>{
   if(!book&&!name.value.trim())throw Error('Enter a notebook name.');
   if(!title.value.trim())throw Error('Enter an observation title.');
   const view=await capture();
   const entry={title:title.value.trim(),text:text.value,refs:references(),date:Date.now(),view,section:!!config,sectionOnly};
   if(siteComparison&&join&&upload?.spatial){
    entry.join={data:upload,options:structuredClone(join)};
    entry.refs.push('Imported sites · '+upload.name);
    const ref=api.items.find(d=>d.id===join.key);
    if(ref)entry.refs.push(ref.source.join(' · '));
   }
   const next=book||{format:'SPHERE-notebook',version:1,id:crypto.randomUUID(),name:name.value.trim(),entries:[]};
   commit({...next,entries:[entry,...next.entries]});text.value='';q('labError').textContent='';q('bookStatus').textContent='Saved in this browser.';
  });
  const discard=q('removeBook');
  discard.onblur=()=>discard.textContent='Delete notebook';
  on('removeBook',()=>{
   if(!book)return;
   if(discard.textContent==='Delete notebook'){discard.textContent='Confirm deletion';q('bookStatus').textContent='This removes all entries in this browser. Download JSON first to keep a copy.';return}
   localStorage.removeItem(prefix+book.id);select.remove(select.selectedIndex);
   book=null;selectedBook='';name.value='';render();q('bookStatus').textContent='Notebook deleted from this browser.';
  });
  on('saveBook',()=>download('SPHERE-notebook.json',JSON.stringify(book),'application/json'));
  on('openBook',()=>q('bookFile').click());
  q('bookFile').onchange=async e=>{
   const file=e.target.files[0];if(!file)return;e.target.value='';
   try{
    if(file.size>5000000)throw Error();
    const b=JSON.parse(await file.text());
    if(b.format!=='SPHERE-notebook'||b.version!==1||typeof b.name!=='string'||!Array.isArray(b.entries)||!b.entries.every(entry=>{
     const v=entry.view,m=v?.map;
     return v?.version===1&&typeof entry.title==='string'&&typeof entry.text==='string'&&Array.isArray(entry.refs)&&entry.refs.every(r=>typeof r==='string')&&Number.isFinite(entry.date)&&
      (!entry.join||validSites(entry.join.data))&&(!v.trench||typeof v.trench.query==='string')&&Array.isArray(m?.layers)&&Number.isFinite(m?.age)&&m.age>=0&&m.age<=1000&&
      (!m.manual||endpoint(m.centre))&&(!m.cut||Array.isArray(m.cut)&&m.cut.length===2&&m.cut.every(Number.isFinite))&&
      (!v.research?.config||validCut(v.research.config))&&(!v.research?.custom||validSites(v.research.custom));
    }))throw Error();
    commit({...b,id:crypto.randomUUID(),name:b.name+' · imported'});q('bookStatus').textContent='Opened a separate copy.';
   }catch{fail(Error('Choose a compatible SPHERE notebook under 5 MB and check browser storage.'))}
  };
 }
 function validCut(c){
  return Array.isArray(c?.ends)&&c.ends.length===4&&unpack(c.ends).every(endpoint)&&[0,100,300,750].includes(c.limit)&&[10,25,50,100,200,300].includes(c.half)&&[4.5,5,5.5,6,6.5,7].includes(c.mag)&&typeof c.band==='boolean';
 }
 function validSites(c){
  return c?.spatial===true&&typeof c.name==='string'&&Array.isArray(c.fields)&&c.fields.length>0&&c.fields.length<=100&&
   c.fields.every(k=>typeof k==='string'&&k.length>0&&k.length<=80)&&Array.isArray(c.points)&&c.points.length>0&&c.points.length<=10000&&
   c.points.every(p=>endpoint(p)&&Array.isArray(p.values)&&p.values.length===c.fields.length&&p.values.every(v=>v===null||Number.isFinite(v)));
 }
 return {
  capture:()=>({config,track,custom,plateQuery}),
  restore:s=>{
   config=null;track=null;custom=upload=join=null;
   plateQuery=typeof s?.plateQuery==='string'&&s.plateQuery.length<=800?s.plateQuery:'';
   if(validCut(s?.config))config=s.config;
   if(s?.track&&[s.track.sub,s.track.over].every(v=>Number.isInteger(v)&&v>=0&&v<1000000))track=s.track;
   if(s?.custom&&validSites(s.custom))upload=custom=s.custom;trackStatus(workspace.snapshot().age);workspace.repaint();
  },
  updateLinks,trackStatus,overlay,visible:age=>!!track||(!age&&!!(config||custom)),get drawing(){return draw},
  pick,move:p=>{if(first){draft=p&&{lon:wrap(p[0]),lat:p[1]};workspace.repaint()}},
  cancel:()=>{if(draw)drawing(false)}
 };
}
