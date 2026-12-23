import {spatialStats,fit as regression} from './statistics.js';
import {graphSVG,csv} from './figures.js';
import {data,distance,inside as within,motion,sample} from './trench-motion.js';
const inside=(r,b=box)=>within(r,b);
import {association} from './associations.js';
const el=id=>document.getElementById(id);
const supp='https://comptes-rendus.academie-sciences.fr/geoscience/article/10.5802/crgeos.252/file/attach/crgeos-252-suppl.pdf';
const num=Number.isFinite;
const params=new URLSearchParams(location.search);
const dock=params.has('workspace')&&parent!==window;
const kind=r=>num(r.fill)?'Measured':num(r.fill_est)?'Extrapolated':'Unavailable';
const fill=r=>reading(r,'fill');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const x=r=>(r.lon+180)*3,y=r=>(90-r.lat)*3;
// Keep scale breaks fixed when zooming or filtering, including the zero class.
import {seafloorGrid} from './seafloor.js';
import {fields,models,regionalFields,locations,eventFields,axes,fieldGroups,gridFields,slabFields} from './explorer-data.js';
import {slabIndex} from './geo.js';
import {sampleSlabs,mapGroups,regionalValue,distribution} from './profile-fields.js';
const sampledFields={...gridFields,...slabFields};
const colours=dock?['#75baff','#55e1c4','#ffc05d','#ff7782']:['#214986','#008981','#ce7108','#a22449'],radii=[2.2,3.7,5.3,7];
const modelColours=dock?['#dfcfff','#c199fa','#a36def','#8240e9']:['#a28edb','#8052bc','#5b258d','#2e0753'];
const displayKeys=['mapColour','mapSize','mapRegion','mapQuakes'];
for(const id of ['mapColour','mapSize']){
 for(const [label,options] of mapGroups(fieldGroups,fields,id==='mapSize')){
  const group=document.createElement('optgroup');
  group.label=label;
  for(const [key,name] of options)group.append(new Option(name,key));
  el(id).append(group);
 }
}
const mapKeys=()=>[...new Set([val('mapColour'),val('mapSize')].filter(Boolean))];
const reading=(r,k)=>num(r[k])?r[k]:num(r[k+'_est'])?r[k+'_est']:null;
const estimated=(r,k)=>!num(r[k])&&num(r[k+'_est']);
function description(r,k){
 const v=reading(r,k);
 if(slabFields[k]&&v===null)return r.slabStatus||(r.slabCode?'No value':'Slab2 unavailable');
 if(v===null)return (r[k]??r[k+'_est'])==='C'?'Continental crust':'No value';
 return (axes[k].labels?.[v-1]??+v.toFixed(4)+' '+(axes[k].unit||'km'))+(estimated(r,k)?' (extrapolated)':'')+(slabFields[k]&&r.slabCode?' · '+r.slabCode:'');
}
function category(field,v){
 return field.labels?v-1:field.breaks.filter(limit=>v>=limit).length;
}
function colour(v,field=fields.fill){
 return v===null?'#78818a':(field.colours||colours)[category(field,v)];
}
let rows=[],filtered=[],current,single=null,binFilter=null;

if(params.has('embed'))document.body.classList.add('embedded');
// The dock reuses the standalone atlas controls, field definitions and filtered rows.

let notifyPending=false,epicentres=[],located=null;
function modelLocation(row){
 const [margin,lat,lon,,,name]=row;
 const key=val('mapRegion'),field=regionalFields[key];
 const label=(name||margin)+' · '+(field?field.name+' '+regionalValue(row,key)+' '+field.unit+(key.endsWith('Mu')?' (assumed)':''):'Regional model section');
 return {lon,lat,margin,key:'section-'+regions.indexOf(row),label,
  tip:label+' · Lamb (2006)'};
}
function eventLocation(e,i){
 const label='Earthquake · M '+e.mag+' · '+new Date(e.time).toISOString().slice(0,10);
 return {lon:e.lon,lat:e.lat,mag:e.mag,key:'event-'+i,label,tip:label+' · '+e.z+' km deep · USGS'};
}
function focusLocation(point,site,caption){
 // Keep the actual section/epicentre distinct from its nearest measured profile.
 const pool=point.margin?filtered.filter(r=>r.margin===point.margin):filtered;
 if(!pool.length)return;
 const nearest=site||pool.reduce((a,b)=>distance(a,point)<distance(b,point)?a:b);
 select(nearest,true);
 located=point;
 highlight();syncAtlasLink();
 el('probe').textContent=caption||point.tip;
}
const tellExplorer=(type,data={})=>parent.postMessage({type,...data},location.origin);
function updateWorkspace(){
 if(!dock||notifyPending)return;
 notifyPending=true;
 queueMicrotask(()=>{
  notifyPending=false;
  const k=val('mapColour'),s=val('mapSize'),field=fields[k],size=fields[s],model=regionalFields[val('mapRegion')];
  const active=mapKeys();
  const points=filtered.map(r=>{
   const v=reading(r,k),z=size?reading(r,s):null;
   return {id:r.id,lon:r.lon,lat:r.lat,margin:r.margin,color:colour(v,field),
    hollow:active.some(key=>estimated(r,key)),missing:!!size&&z===null,
    radius:!size?3.45:z===null?3.3:radii[category(size,z)],
    tip:[r.margin,r.id,...active.map(key=>fields[key].name+' · '+description(r,key))].join(' · '),
    summary:active.map(key=>fields[key].name+' · '+description(r,key)).join(' / ')};
  });
  const legends=[k,s].filter(Boolean).map((key,j)=>{
   const f=fields[key];
   const items=legend(f).map((label,i)=>({label,color:j?'#b4c9d6':(f.colours||colours)[i],radius:j?radii[i]:0}));
   if(filtered.some(r=>reading(r,key)===null))items.push({label:'No data',color:j?'#b4c9d6':'#78818a',square:!!j});
   return {title:(j?'Size · ':'')+(quakeField(key)?'Per profile · ':'')+f.name+(f.labels?'':' ('+(f.unit||'km')+')'),items};
  });
  if(points.some(p=>p.hollow))legends.push({title:'Hollow dots indicate extrapolated values',items:[]});
  if(eqMap()||el('mapQuakes').checked)legends.push({title:quakeCaption(),items:el('mapQuakes').checked&&!quakeStatus?[{color:'#ff75b5',label:epicentres.length+(epicentres.length===1?' epicentre':' epicentres')}]:[]});
  const sections=model?selectedRegions().map(row=>({...modelLocation(row),color:modelColours[category(model,regionalValue(row,val('mapRegion')))]})):[];
  if(model)legends.push({title:model.name+' ('+model.unit+')'+(val('mapRegion').endsWith('Mu')?' · assumed':'')+' · '+(sections.length?sections.length+' sections':'no sections here'),items:sections.length?legend(model).map((label,i)=>({color:modelColours[i],label,diamond:true})):[]});
  const margins=[...new Set(points.map(p=>p.margin))];
  const display=Object.fromEntries(displayKeys.map(key=>[key,key==='mapQuakes'?el(key).checked:val(key)]));
  display.plotPair=!!mapPairReady();
  display.example=el('quickPair').value;
  tellExplorer('atlas-state',{display,points,legends,sections,events:epicentres,box,located,current:current?.id,
   region:margins.length===1?margins[0]:box?'Selected area':margins.length+' margins',
   margin:val('margin'),margins:[...el('margin').options].slice(1).map(o=>o.value),url:el('standaloneAtlas').href});
 });
}
function installDock(){
 const main=el('main');
 document.body.classList.add('dock');
 el('extraTitle').closest('details').addEventListener('toggle',e=>{if(e.target.open)el('sourceTitle').closest('details').open=false});
 el('sourceTitle').closest('details').addEventListener('toggle',e=>{if(e.target.open)el('extraTitle').closest('details').open=false});
 const nav=document.createElement('nav');
 nav.id='dockTabs';nav.setAttribute('aria-label','Trench analysis');
 main.prepend(nav);
 for(const a of el('atlasMethods').querySelectorAll('a'))if(a.getAttribute('href')?.startsWith('msca_sphere_explorer.html'))a.removeAttribute('target');
 // Keep the full profile inspector with the catalogue, separate from the map controls.
 el('profiles').prepend(el('detail'));
 el('profiles').prepend(el('isolate').parentElement);
 el('stats').after(el('metrics'));
 // Only the shared globe/map should be visible in the dock.
 el('mapFields').append(el('mapEvidence'),el('quakeKey'));
 el('map').append(el('unbrush'),el('clearBin'));el('unbrush').hidden=!box;
 const labels={plot:'Plot',filters:'Filters & layers',profiles:'Profiles',sources:'Studies & methods'};
 function tab(name){
  if(name!=='plot'&&el('analysis').classList.contains('wide'))setPlotSize(false);
  document.body.dataset.dock=name;
  for(const b of nav.children)b.setAttribute('aria-pressed',b.dataset.tab===name);
  el('analysis').open=true;
  if(name!=='plot')stop();
  window.scrollTo(0,0);
  if(name==='plot')requestAnimationFrame(()=>drawPlot?.());
  if(name==='profiles'&&current){
   if(located)el('probe').textContent='';
   select(current,true);highlight();syncAtlasLink();
  }
 }
 for(const [id,label] of Object.entries(labels)){
  const button=document.createElement('button');button.textContent=label;button.dataset.tab=id;
  button.onclick=()=>tab(id);nav.append(button);
 }
 tab('plot');
 el('openPlot').onclick=()=>tab('plot');
 el('openPlot').textContent='View plot';
 el('records').onclick=e=>{
  const r=filtered.find(p=>p.id===e.target.closest('tr')?.id);
  if(r){select(r);syncAtlasLink();highlight();tab('profiles')}
 };
 el('mapPair').addEventListener('click',()=>{window.scrollTo(0,0)});
 main.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const url=new URL(a.href);
  if(url.origin!==location.origin){a.target='_blank';a.rel='noopener';return}
  if(url.pathname.endsWith('/msca_sphere_series.html')){e.preventDefault();tellExplorer('atlas-series')}
  else if(url.pathname.endsWith('/msca_sphere_explorer.html')){
   e.preventDefault();
   if(url.hash==='#profile')tellExplorer('atlas-section');
   else tellExplorer('atlas-page',{page:url.hash.slice(1)||'history'});
  }else if(url.pathname===location.pathname&&url.hash){
   e.preventDefault();
   const name=url.hash.slice(1);
   tab(({analysis:'plot',map:'filters',profiles:'profiles'})[name]||'sources');
   el(name)?.scrollIntoView({block:'start'});
  }else if(url.pathname!==location.pathname){a.target='_blank';a.rel='noopener'}
 });
 window.addEventListener('message',e=>{
  if(e.origin!==location.origin||e.source!==parent)return;
  const msg=e.data;
  switch(msg?.type){
   case 'atlas-pause':stop();break;
   case 'atlas-resume':if(el('analysis').classList.contains('wide'))setPlotSize(false);break;
   case 'atlas-reset':el('clearAtlas').click();break;
   case 'atlas-margin':single=null;el('margin').value=msg.margin;render();break;
   case 'atlas-box':single=null;setBox(msg.box);render();break;
   case 'atlas-details':tab('profiles');break;
   case 'atlas-display':{
    if(!displayKeys.includes(msg.key))break;
    const control=el(msg.key);
    if(control.type==='checkbox')control.checked=msg.value===true;
    else if([...control.options].some(o=>o.value===msg.value))control.value=msg.value;
    else break;
    control.oninput();
    break;
   }
   case 'atlas-example':quickPair(msg.pair);break;
   case 'atlas-plot-fields':el('plotMapFields').click();break;
   case 'atlas-plot':tab('plot');break;
   case 'atlas-hover':previewPlot(msg.key);break;
   case 'atlas-nearest':{
    const point=rows.reduce((a,b)=>distance(a,msg)<distance(b,msg)?a:b);
    if(!filtered.includes(point))el('clearAtlas').click();
    pick(point);tab('plot');break;
   }
   case 'atlas-location':{
    const point=msg.key.startsWith('section-')?selectedRegions().map(modelLocation).find(p=>p.key===msg.key):epicentres.find(p=>p.key===msg.key);
    if(point)focusLocation(point);
    break;
   }
   case 'atlas-pick':{
    const row=filtered.find(r=>r.id===msg.id);
    if(!row)break;
    if(msg.filter&&val('margin')!==row.margin)pick(row);
    else{select(row,true);highlight();syncAtlasLink()}
    el('probe').textContent='';
    if(document.body.dataset.dock==='sources')tab('profiles');
    break;
   }
  }
 });
}

const map=el('worldMap'), keys=['west','east','south','north'],world=[-180,180,-90,90];
let box=null,start=null,events,series,modern,frames,timer,plotRows=[],inspect,version=0;
const val=k=>el(k).value;
if(window.matchMedia('(max-width: 840px)').matches)el('eqTools').open=false;
let initialSpan=params.get('span');
// Carry the selection from the embedded map into a normal, bookmarkable atlas URL.
for(const id of ['pairX','pairY']){
 for(const [title,names] of Object.entries(fieldGroups)){
  const group=document.createElement('optgroup');group.label=title;
  for(const key of names)group.append(new Option(axes[key].name,key));
  el(id).append(group);
 }
}
el('pairY').value='depth';
const controls=['compareAt','matchKm','common','groupColour','pairX','pairY','pairEvidence','margin','kind','studyFilter','regime','minFill','maxFill','viewPlot','since','until','minM','zMax','radius','mapColour','mapSize','mapRegion'];
const defaults=Object.fromEntries(controls.map(key=>[key,val(key)]));
function syncAtlasLink(){
 const example=el('quickPair');
 example.value=activeExample();
 example.title=example.selectedOptions[0].text;
 const url=new URL('msca_sphere_trenches.html',location.href),query=url.searchParams;
 for(const key of controls)if(val(key)!==defaults[key])query.set(key,val(key));
 if(isRegional()&&!val('mapRegion'))query.set('mapRegion','');
 if(el('mapQuakes').checked!==(val('viewPlot')==='eq'))query.set('quakes',el('mapQuakes').checked?'1':'0');
 for(const key of extras)query.append('extra',key);
 for(const source of chosen)query.append('citation',source);
 if(box)query.set('box',box.join(','));
 if(binFilter!==null)query.set('bin',binFilter);
 if(current)query.set('profile',current.id);
 if(single)query.set('only',single.id);
 if(!el('timeTools').hidden&&val('windowYears'))query.set('span',val('windowYears'));
 if(!params.has('embed')){
  const back=new URL('msca_sphere_explorer.html#trenches',location.href);
  back.searchParams.set('atlas',query.toString());
  el('backExplorer').href=back.href;
  return;
 }
 el('standaloneAtlas').href=url.href;updateWorkspace();
}
function applySelection(query){
 restoreSelection(query);
 if(isRegional()&&!query.has('mapRegion'))el('mapRegion').value=regionalKey();
 for(const key of query.getAll('extra'))if(Object.hasOwn(axes,key)&&axes[key].breaks)extras.add(key);
 for(const source of query.getAll('citation'))if(rows.some(r=>r.source===source))chosen.add(source);
 render();
}
function restoreSelection(query){
 for(const key of controls){
   if(!query.has(key))continue;
   const field=el(key),value=query.get(key);
   field.value=value;
   if(field.value!==value||!field.checkValidity()||field.selectedIndex===-1)field.value=defaults[key];
 }
 el('mapQuakes').checked=query.has('quakes')?query.get('quakes')==='1':val('viewPlot')==='eq';
 if(query.has('box')){
   const b=query.get('box').split(',').map(Number);
   if(b.length===4&&b.every((n,i)=>num(n)&&Math.abs(n)<=(i<2?180:90))&&b[0]!==b[1]&&b[2]<b[3])setBox(b);
 }
 if(val('pairX')===val('pairY'))el('pairY').value=val('pairX')==='depth'?'fill':'depth';
 const bin=Number(query.get('bin'));
 if(query.has('bin')&&Number.isInteger(bin)&&bin>=0)binFilter=bin;
 single=rows.find(r=>r.id===query.get('only'))||null;
 current=single||rows.find(r=>r.id===query.get('profile'))||current;
 if(box||val('minFill')||val('maxFill')||val('regime'))document.querySelector('.extras').open=true;
}
function matches(r){
 if(single&&r!==single)return false;
 if(binFilter!==null&&(!num(fill(r))||Math.floor(fill(r))!==binFilter))return false;
 return inside(r)&&(!val('regime')||Number(r.type??r.type_est)===+val('regime'))&&
 (!val('minFill')||(num(fill(r))&&fill(r)>=+val('minFill')))&&(!val('maxFill')||(num(fill(r))&&fill(r)<=+val('maxFill')));
}
function drawBox(b){
 const [w,e,s,n]=b||world;
 el('rects').innerHTML=b?(w<=e?[[w,e]]:[[w,180],[-180,e]]).map(([l,r])=>'<rect x="'+(l+180)*3+'" y="'+(90-n)*3+'" width="'+(r-l)*3+'" height="'+(n-s)*3+'" fill="#196bb522" stroke="#185689" stroke-width="2"/>').join(''):'';
}
function setBox(b){
 if(dock)el('unbrush').hidden=!b;
 box=b;drawBox(b);keys.forEach((k,i)=>el(k).value=(b||world)[i]);
 el('areaLabel').textContent=b?'Area · '+b[0]+'° to '+b[1]+'° longitude, '+b[2]+'° to '+b[3]+'° latitude':'Enter geographic bounds';
}
function brush(on){map.classList.toggle('drawing',on);el('brush').setAttribute('aria-pressed',on);el('brush').textContent=on?'Drag on map…':'Draw area'}
el('brush').onclick=()=>brush(!map.classList.contains('drawing'));
el('unbrush').onclick=()=>{brush(false);setBox(null);render()};
el('applyBox').onclick=()=>{
 const b=keys.map(k=>el(k).valueAsNumber);
 if(!b.every(num)||b[2]>=b[3]||b[0]===b[1]||keys.some(k=>!el(k).checkValidity())){el('areaLabel').textContent='Check latitude and longitude limits';return}
 setBox(b);brush(false);render();el('analysis').open=true;
};
function point(e){
 const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(map.getScreenCTM().inverse());
 return [p.x/3-180,90-p.y/3].map((v,i)=>Math.max(-world[2*i+1],Math.min(world[2*i+1],+v.toFixed(2))));
}
function extent(e){const [a,b]=point(e);return [Math.min(start[0],a),Math.max(start[0],a),Math.min(start[1],b),Math.max(start[1],b)]}
map.onpointerdown=e=>{if(map.classList.contains('drawing')){map.setPointerCapture(e.pointerId);start=point(e)}};
map.onpointermove=e=>{if(start)drawBox(extent(e))};
map.onpointercancel=()=>{start=null;drawBox(box)};
map.onpointerup=e=>{
 if(!start)return;
 const b=extent(e);start=null;
 if(b[0]===b[1]||b[2]===b[3]){drawBox(box);return}
 setBox(b);brush(false);render();el('analysis').open=true;
};
el('openPlot').onclick=()=>{el('analysis').open=true;el('analysis').scrollIntoView()};
const regions=[['Hikurangi',-40,178,58,11],['Tonga',-20,-174,44,18.3],['Izu-Bonin',32,140,41,8.9],['Nankai',32,134,124,9.7],['Japan',39,143,43,12.2,'North Japan'],['Aleutians',51,-173,62,11],['Alaska',60,-147,71,10.9,'West Alaska'],['Cascadia',46,-124,152,7.1],['Chile',-21,-70,40,36.7,'North Chile'],['Chile',-42,-72,116,14.2,'South Chile'],['Sumatra',0,99,70,15.2]];
function selectedRegions(){
 const names=new Set(filtered.map(r=>r.margin));
 return regions.filter(([m,lat,lon])=>names.has(m)&&inside({lat,lon}));
}
function legend(field){
 if(field.labels)return field.labels;
 const [a,b,c]=field.breaks;
 return ['<'+a,a+'–<'+b,b+'–<'+c,'≥'+c];
}
function keyItems(field,palette,shape=''){
 return legend(field).map((label,i)=>{
  const style=palette?'--c:'+palette[i]:'--d:'+2*radii[i]+'px';
  return '<span><i class="'+shape+'" style="'+style+'"></i>'+esc(label)+'</span>';
 }).join('');
}
function profileKey(k,size=false){
 const field=fields[k],title=(size?'Size':'Colour')+' · '+(quakeField(k)?'Per profile · ':'')+field.name+(field.labels?'':' ('+(field.unit||'km')+')');
 const missing=filtered.some(r=>reading(r,k)===null);
 return '<div class="keyRow"><b>'+title+'</b>'+keyItems(field,size?null:field.colours||colours)+
  (missing?'<span><i class="'+(size?'unknown':'')+'" style="--c:#78818a"></i>No value</span>':'')+'</div>';
}
// Marker dimensions are in screen pixels. A change of map extent must not change the scale.
const mapUnit=()=>map.viewBox.baseVal.width/(map.clientWidth||1080);
function rescaleMarkers(){
 const unit=mapUnit();
 for(const mark of map.querySelectorAll('[data-px]')){
  const radius=+mark.dataset.px*unit;
  if(mark.tagName==='circle')mark.setAttribute('r',radius);
  else mark.setAttribute('transform','translate('+mark.dataset.xy+') scale('+radius+')');
 }
}
new ResizeObserver(rescaleMarkers).observe(map);
function drawHalo(){
 el('dots').querySelector('.halo')?.remove();
 if(!current)return;
 const radius=val('mapSize')?10:7;
 el('dots').insertAdjacentHTML('beforeend','<circle class="halo" pointer-events="none" cx="'+x(current)+'" cy="'+y(current)+'" data-px="'+radius+'" r="'+radius*mapUnit()+'" fill="none" stroke="#102d46" stroke-width="2" vector-effect="non-scaling-stroke"/>');
}
// Keep the readout within the map and away from the pointer.
const readout=el('mapReadout');
map.addEventListener('pointerover',e=>{
 const tip=e.target.querySelector(':scope > title');
 if(!tip||map.classList.contains('drawing')){readout.textContent='';return}
 readout.classList.toggle('top',e.clientY>map.getBoundingClientRect().top+map.clientHeight*.6);
 readout.textContent=tip.textContent.replaceAll('\n',' · ');
});
map.addEventListener('pointerleave',()=>{readout.textContent=''});
function catalogue(active){
 const n=filtered.length;
 const columns=active.map(key=>{
  const f=fields[key],values=filtered.map(r=>reading(r,key)).filter(num).sort((a,b)=>a-b);
  const count=values.length,estimates=filtered.filter(r=>estimated(r,key)).length;
  const q=p=>{const i=(count-1)*p,j=Math.floor(i);return +(values[j]+(i-j)*((values[j+1]??values[j])-values[j])).toFixed(3)};
  const title=f.name+' · '+count+'/'+n;
  const unit=f.unit||'km';
  const detail=!count?'No values':f.labels?f.labels.map((label,i)=>label+' '+values.filter(v=>v===i+1).length).join(' · '):
   'Median '+q(.5)+' '+unit+' · middle 50% '+q(.25)+'–'+q(.75)+' '+unit;
  return {title,detail:detail+(estimates?' · '+estimates+' extrapolated':'')};
 });
 const margins=new Set(filtered.map(r=>r.margin)).size;
 el('count').textContent=n+(n===1?' profile · ':' profiles · ')+margins+(margins===1?' margin · ':' margins · ')+columns.map(c=>c.title).join(' · ');
 el('stats').textContent='Values follow the map fields. Profile sources refer to the original catalogue.';
 el('metrics').innerHTML=columns.map(c=>'<div><b>'+esc(c.title)+'</b>'+esc(c.detail)+'</div>').join('');
 const records=el('records');
 const headings=['Profile','Margin','Lat °','Lon °',...active.map(key=>fields[key].name),'Profile source · Table S1'];
 records.closest('table').tHead.rows[0].innerHTML=headings.map(s=>'<th>'+esc(s)+'</th>').join('');
 records.innerHTML=filtered.map(r=>'<tr id="'+r.id+'"'+(r===current?' class="selected"':'')+'><td><button>'+r.id+'</button></td>'+
  [r.margin,r.lat,r.lon,...active.map(key=>description(r,key)),r.source].map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('');
}
function drawProfiles(){
 readout.textContent='';
 const k=val('mapColour'),s=val('mapSize'),field=fields[k],size=fields[s];
 const active=mapKeys();
 catalogue(active);
 el('plotMapFields').textContent=mapPairReady()?'Plot pair':'Distribution';
 const marks=filtered.map(r=>{
  const c=colour(reading(r,k),field),v=size?reading(r,s):null,missing=size&&v===null;
  const px=!size?3:missing?3.3:radii[category(size,v)];
  const hollow=active.some(key=>estimated(r,key));
  const tip=[r.id,r.margin,...active.map(key=>fields[key].name+' · '+description(r,key))].join('\n');
  const shape=missing?'<path data-xy="'+x(r)+' '+y(r)+'" d="M-1 -1H1V1H-1Z"':'<circle cx="'+x(r)+'" cy="'+y(r)+'"';
  const svg=shape+' data-id="'+r.id+'" data-px="'+px+'" fill="'+(hollow?'white':c)+'" stroke="'+c+'" stroke-width="'+(hollow?1.6:.7)+'" vector-effect="non-scaling-stroke"><title>'+esc(tip)+'</title>'+(missing?'</path>':'</circle>');
  return {px,svg};
 });
 // Paint small points last so larger symbols do not hide them.
 el('dots').innerHTML=marks.sort((a,b)=>b.px-a.px).map(m=>m.svg).join('');
 el('profileKey').innerHTML=profileKey(k)+(s?profileKey(s,true):'');
 const complete=filtered.filter(r=>active.every(key=>reading(r,key)!==null));
 const hollowCount=filtered.filter(r=>active.some(key=>estimated(r,key))).length;
 el('mapEvidence').textContent=filtered.length?
  (active.length===2?'Paired values':'Available values')+' · '+complete.length+' of '+filtered.length+(filtered.length===1?' profile.':' profiles.')+
  (hollowCount?' Hollow markers show extrapolated values ('+hollowCount+').':''):'No matching profiles.';
 map.setAttribute('aria-label','Trench profiles coloured by '+field.name+(size?', sized by '+size.name:'')+'. See the catalogue for individual records.');
}
function drawModels(){
 const field=regionalFields[val('mapRegion')],key=el('modelKey'),sections=selectedRegions();
 key.hidden=!field;
 el('modelMarks').replaceChildren();
 if(!field)return;
 key.innerHTML='<a href="#mechanics"><b>'+field.name+' ('+field.unit+')</b></a>'+
  (sections.length?keyItems(field,modelColours,'diamond')+'<span>'+sections.length+' regional section'+(sections.length===1?'':'s')+'</span>':'No regional section in this selection.');
 el('modelMarks').innerHTML=sections.map(row=>{
  const [,lat,lon]=row,pt={lat,lon},c=modelColours[category(field,regionalValue(row,val('mapRegion')))];
  const tip=modelLocation(row).tip;
  return '<path data-xy="'+x(pt)+' '+y(pt)+'" data-px="8" d="M0 -1L1 0L0 1L-1 0Z" vector-effect="non-scaling-stroke" fill="none" stroke="'+c+'" stroke-width="3"><title>'+esc(tip)+'</title></path>';
 }).join('');
}
function redrawMap(){
 drawProfiles();
 drawHalo();
 drawModels();
 rescaleMarkers();
 syncAtlasLink();
}
function summary(){
 el('clearBin').hidden=binFilter===null;
 el('clearBin').textContent=binFilter+'–<'+(binFilter+1)+' km ×';
 el('isolate').disabled=!current||!!single;el('zoneOnly').disabled=!current;
 el('analysisName').textContent=(single?single.id:val('margin')||(box?'Selected area':'All margins'))+' · '+filtered.length+' profile'+(filtered.length===1?'':'s');

 el('regional').innerHTML=selectedRegions().map(([m,lat,lon,h,t,name])=>'<tr><td>'+(name||m)+'</td><td>'+lat+', '+lon+'</td><td>'+h+'</td><td>'+t.toFixed(1)+'</td><td>'+(t>=18?'0.095 / 0.026':'0.032 / 0.019')+'</td></tr>').join('')||'<tr><td colspan="5">No reference section for this selection.</td></tr>';
 updatePlot();
}
function stop(){clearInterval(timer);timer=null;el('playGraph').textContent='Play'}
el('playGraph').onclick=()=>{
 if(timer)return stop();
 if(!inspect)return;
 const c=el('cursor');el('playGraph').textContent='Pause';
 timer=setInterval(()=>{if(!el('analysis').open||document.hidden)return stop();c.value=(+c.value+1)%(+c.max+1);inspect(+c.value);if(c.value===c.max)stop()},180);
};
el('cursor').oninput=e=>{stop();inspect?.(+e.target.value)};
el('plotCSV').onclick=()=>csv('SPHERE-'+(val('viewPlot')==='distribution'?val('mapColour')+'-':'')+val('viewPlot')+'.csv',plotRows);
// Redraw only the geometry when the panel changes size. Keep the selection and playback state.
const chart=el('chart'),resizePlot=el('resizePlot');
let drawPlot,hoverKey=null;
let plotIndex=new Map();
function previewPlot(key){
 const previous=plotIndex.get(hoverKey)||[];
 for(const dot of previous)dot.classList.remove('linkedPoint');
 hoverKey=key;
 const dots=plotIndex.get(key)||[];
 for(const dot of dots)dot.classList.add('linkedPoint');
 const hint=el('plotHover');
 hint.hidden=!dots.length;
 if(dots.length)hint.textContent=dots.map(d=>d.textContent).join(' · ');
}
if(dock){
 const hint=document.createElement('div');hint.id='plotHover';hint.hidden=true;
 // Keep the preview outside the SVG so a resize cannot clear a pinned readout.
 chart.after(hint);
 let last=null;
 function preview(key){
  if(key===last)return;
  last=key;
  tellExplorer('chart-hover',{key});
 }
 chart.addEventListener('pointerover',e=>preview(e.target.dataset.profile||null));
 for(const event of ['pointerleave','pointercancel','pointerdown'])chart.addEventListener(event,()=>preview(null));
}
new ResizeObserver(()=>drawPlot?.()).observe(chart);
function setPlotSize(wide){
 el('analysis').classList.toggle('wide',wide);
 resizePlot.querySelector('span').textContent=wide?'Restore size':'Enlarge plot';
 resizePlot.querySelector('use').setAttribute('href',wide?'#cross':'#expand');
 drawPlot?.();
 // Earth Explorer sizes the iframe to its document. Align the heading in the outer viewport.
 requestAnimationFrame(()=>{
  const heading=resizePlot.closest('.plotHeading');
  if(dock){tellExplorer('atlas-wide',{wide});window.scrollTo(0,0)}
  else if(window.frameElement&&params.has('embed')&&!params.has('comparator')){
   const top=window.frameElement.getBoundingClientRect().top+heading.getBoundingClientRect().top;
   window.parent.scrollBy({top:top-16,behavior:'instant'});
  }else heading.scrollIntoView({block:'start'});
 });
}
function exportFigure(){
 const legend=[el('analysisName').textContent,el('plotSample').textContent,val('viewPlot')==='compare'?el('pairStats').innerText.split('Regression & spatial')[0]:'',
  val('viewPlot')==='compare'&&statsState.open?'Cluster link '+statsState.radius+' km · '+statsState.series+' · '+(el('pairStats').querySelector('.fitReport')?.innerText.split('Clusters CSV')[0]||''):'',el('eqScope').innerText,el('chartNote').textContent,
  ...[...el('chartNote').querySelectorAll('a')].filter(a=>a.href.startsWith('https:')).map(a=>a.href)].filter(Boolean);
 graphSVG(chart.firstElementChild,el('chartTitle').textContent,legend.map(v=>v.replace(/\s+/g,' ')));
}
el('plotVector').onclick=exportFigure;
resizePlot.onclick=()=>setPlotSize(!el('analysis').classList.contains('wide'));
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&el('analysis').matches('.wide[open]')&&!document.querySelector('dialog[open]')){
  setPlotSize(false);
  resizePlot.focus({preventScroll:true});
 }
});
function graph(points,title,label,mode){
 el('chartTitle').textContent=title;
 const good=points.filter(p=>num(p[1]));
 if(!good.length){el('chart').textContent='No values in this selection.';return}
 const ys=good.map(p=>p[1]);
 const lo=Math.min(...points.map(p=>p[0]-(p[5]||0))),hi=Math.max(...points.map(p=>p[0]+(p[5]||0))),base=Math.min(0,...ys),counts=mode==='bar'||mode==='eq'||mode==='distribution',top=counts?Math.max(4,4*Math.ceil(Math.max(...ys)/4)):Math.max(...ys,base+.1);
 const c=el('cursor');
 c.max=points.length-1;c.value=c.max;
 let X,lastWidth,lastWide,currentFit,paintFit;
 const changeFit=set=>{currentFit=set;return paintFit?.()};
 drawPlot=()=>{
  const w=chart.clientWidth,wide=el('analysis').classList.contains('wide');
  if(!w||(w===lastWidth&&wide===lastWide&&chart.childElementCount))return;
  lastWidth=w;lastWide=wide;
  const h=dock?Math.round(Math.min(wide?630:465,Math.max(wide?355:245,Math.min(w*.68,innerHeight-248)))):
   wide?Math.round(Math.min(560,Math.max(410,w*.70))):Math.round(Math.min(440,Math.max(280,w*.62)));
  const left=48,right=w-(w<420?23:28),bottom=h-54,plotWidth=right-left;
  const step=plotWidth/points.length,pad=counts?step/2:0;
  X=v=>hi===lo?(left+right)/2:left+pad+(plotWidth-2*pad)*(v-lo)/(hi-lo);
  const Y=v=>bottom-(bottom-16)*(v-base)/(top-base);
  let svg='<svg viewBox="0 0 '+w+' '+h+'" role="img" class="'+mode+'" aria-label="'+esc(title)+'">';
  // Narrow profile ranges need enough precision to distinguish adjacent ticks.
  const digits=step=>step>0?Math.min(3,Math.max(1,Math.ceil(-Math.log10(step)))):1;
  const yDigits=digits((top-base)/4);
  for(let i=0;i<=4;i++){
   const v=base+(top-base)*i/4;
   svg+='<path d="M'+left+' '+Y(v)+'H'+right+'" stroke="#d0dce6" stroke-width="1"/><text class="yTick" x="'+(left-9)+'" y="'+(Y(v)+5)+'">'+(+v.toFixed(yDigits))+'</text>';
  }
  const ticks=(mode==='distribution'||mode==='bar'&&step>=30)?points.length-1:Math.min(counts?points.length-1:Infinity,plotWidth<260?2:4);
  const xDigits=digits(ticks?(hi-lo)/ticks:0);
  for(let i=0;i<=ticks;i++){
   const f=ticks?i/ticks:0,k=counts?points[Math.round((points.length-1)*f)][0]:lo+(hi-lo)*f;
   const tick=mode==='distribution'?legend(fields[val('mapColour')])[k]:mode==='eq'?new Date(k).toISOString().slice(5,10):+(mode==='line'?Math.abs(k):k).toFixed(xDigits);
   svg+='<text x="'+X(k)+'" y="'+(bottom+21)+'">'+esc(tick)+'</text>';
   if(hi===lo)break;
  }
  for(const [k,v,,,paint,error] of points){
   if(!error||!num(v))continue;
   const a=X(k-error),b=X(k+error),y=Y(v);
   svg+='<path class="uncertainty" d="M'+a+' '+y+'H'+b+'M'+a+' '+(y-4)+'v8M'+b+' '+(y-4)+'v8" stroke="'+paint+'" stroke-width="1.6" opacity=".7" fill="none"/>';
  }
  let line='',pen=false;
  for(const [k,v,info,id,paint] of points){
   if(!num(v)){pen=false;continue}
   const x=X(k),y=Y(v);
   if(mode==='line')line+=(pen?'L':'M')+x+' '+y;
   pen=true;
   svg+=counts?'<rect x="'+(x-step*5/12)+'" y="'+y+'" width="'+step*5/6+'" height="'+(bottom-y)+'" fill="'+(paint||'#24669a')+'"><title>'+esc(info)+'</title></rect>':'<circle cx="'+x+'" cy="'+y+'" r="'+(id?5:2)+'" fill="'+(paint||(id?colour(k):'#126e77'))+'" opacity=".82" '+(id?'data-profile="'+id+'"':'')+'><title>'+esc(info)+'</title></circle>';
  }
  chart.innerHTML=svg+'<path d="'+line+'" fill="none" stroke="#126e77" stroke-width="2"/><text class="axisLabel" x="'+(left+right)/2+'" y="'+(h-7)+'">'+label+'</text><path id="guide" stroke="#bc552d" stroke-width="2"/></svg>';
  if(mode==='line'){
   inspect=i=>{const p=points[i];el('guide').setAttribute('d','M'+X(p[0])+' 10V'+bottom);el('probe').textContent=p[2]};
   inspect(+c.value);
  }
  if(mode==='scatter'){
   paintFit=()=>{
    chart.querySelector('[data-fit]')?.remove();
    if(!currentFit?.spread)return false;
    const model=regression(currentFit.pairs);
    if(!model)return false;
    const slope=model.slope/currentFit.spread,intercept=(model.intercept-currentFit.center)/currentFit.spread;
    const xs=currentFit.pairs.map(p=>p[0]);
    let a=Math.min(...xs),b=Math.max(...xs);
    if(slope){
     const y0=(base-intercept)/slope,y1=(top-intercept)/slope;
     a=Math.max(a,Math.min(y0,y1));b=Math.min(b,Math.max(y0,y1));
    }
    if(!(b>a))return false;
    chart.firstElementChild.insertAdjacentHTML('beforeend','<path data-fit="ols" pointer-events="none" d="M'+X(a)+' '+Y(slope*a+intercept)+'L'+X(b)+' '+Y(slope*b+intercept)+'" fill="none" stroke="#ed8838" stroke-width="2.5"/>');
    return true;
   };
   paintFit();
   if(dock){
    plotIndex=new Map();
    for(const dot of chart.querySelectorAll('[data-profile]')){
     const key=dot.dataset.profile;
     if(!plotIndex.has(key))plotIndex.set(key,[]);
     plotIndex.get(key).push(dot);
    }
    previewPlot(hoverKey);
   }
   highlight();
  }
 };
 drawPlot();
 chart.onclick=e=>{
  if(/^(section|event)-/.test(e.target.dataset.profile||'')){
   const key=e.target.dataset.profile;
   const point=points.find(p=>p[3]===key&&p[2]===e.target.textContent);
   const site=filtered.find(r=>r.id===point?.[6]);
   if(dock&&point?.[7]){
    focusLocation({...point[7],key},site,e.target.textContent);
    return;
   }
   if(site){select(site,true);syncAtlasLink()}
   for(const dot of chart.querySelectorAll('circle')){
    dot.setAttribute('stroke',dot===e.target?'#081d29':'none');
    dot.setAttribute('r',dot===e.target?8:5);
   }
   el('probe').textContent=e.target.textContent;
   return;
  }
  if(e.target.dataset.profile){select(filtered.find(r=>r.id===e.target.dataset.profile),true);syncAtlasLink();highlight();el('probe').textContent=e.target.textContent;return}
  if(mode==='bar'&&e.target.matches('rect')){
    const i=[...e.currentTarget.querySelectorAll('rect')].indexOf(e.target);
    binFilter=binFilter===i?null:i;render();return
  }
  if(mode!=='line'||!chart.firstElementChild)return;
  const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(chart.firstChild.getScreenCTM().inverse()).x;
  c.value=points.reduce((j,p,i)=>Math.abs(X(p[0])-x)<Math.abs(X(points[j][0])-x)?i:j,0);inspect(+c.value);
 };
 return changeFit;
}
// The map overlay and weekly histogram use the same event selection.
const isRegional=()=>['strength','heat'].includes(val('viewPlot'));
const regionalKey=()=>val('viewPlot')==='heat'?'heat':'stress';
let quakeVersion=0;
const quakeHome=el('eqTools').parentNode;
const selectedAxes=()=>[val('pairX'),val('pairY'),...extras];
const sectionPair=()=>val('viewPlot')==='compare'&&(val('compareAt')==='section'||selectedAxes().some(k=>Object.hasOwn(regionalFields,k)));
const individual=()=>val('viewPlot')==='compare'&&selectedAxes().some(k=>Object.hasOwn(eventFields,k));
function matchEvents(candidates,events){
 const output=[],limit=+val('radius');
 for(const [i,event] of events.entries()){
  let site,best=Infinity;
  for(const p of candidates){
   if(Math.abs(p.lat-event.lat)>limit/111)continue;
   const km=distance(p,event);
   if(km<=limit&&km<best){best=km;site=p}
  }
  if(site)output.push({...site,id:'event-'+i,site:site.id,eqMag:event.mag,eqZ:event.z,eqDist:best,
    eqLat:event.lat,eqLon:event.lon,utc:new Date(event.time).toISOString()});
 }
 return output;
}
const quakeField=k=>k.startsWith('eq');
const eqPair=()=>val('viewPlot')==='compare'&&selectedAxes().some(quakeField);
function addEvent(p,e){
 p.eqCount++;
 p.eqMean=(p.eqMean||0)+(e.mag-(p.eqMean||0))/p.eqCount;
 p.eqDepth=(p.eqDepth||0)+(e.z-(p.eqDepth||0))/p.eqCount;
 p.eqMax=Math.max(p.eqMax??-Infinity,e.mag);
}
function sectionRows(){
 const all=val('pairEvidence')==='all';
 const radius=+val('matchKm');
 const result=[];
 for(const row of selectedRegions()){
  const [margin,lat,lon,heat,stress,name]=row;
  const section={margin,lat,lon,heat,stress,name:name||margin,id:'section-'+regions.indexOf(row),eqCount:0,
   crustMu:regionalValue(row,'crustMu'),mantleMu:regionalValue(row,'mantleMu'),contributors:{},source:'Lamb (2006)'};
  const nearby=filtered.filter(p=>p.margin===margin&&(!sectionPair()||!chosen.size||chosen.has(p.source))&&distance(p,section)<=radius);
  if(sectionPair()&&chosen.size&&!nearby.length)continue;
  for(const key of ['fill','depth','channel','plate','close0','down0','up0',...Object.keys(sampledFields)]){
   const matches=nearby.filter(p=>num(all?reading(p,key):p[key])).sort((a,b)=>reading(a,key)-reading(b,key));
   if(!matches.length)continue;
   section.contributors[key]=matches;
   const mid=(matches.length-1)/2;
   const median=(reading(matches[Math.floor(mid)],key)+reading(matches[Math.ceil(mid)],key))/2;
   section[key+(matches.some(p=>estimated(p,key))?'_est':'')]=median;
  }
  result.push(section);
 }
 return result;
}
const eqMap=()=>[val('mapColour'),val('mapSize')].some(quakeField);
const quakeSettings=()=>[val('since'),val('until'),val('minM'),val('zMax'),val('radius')];

let quakeStatus='';
function quakeCaption(){return quakeStatus||quakeSummary()}
function quakeSummary(){
 const [a,b,m,z,r]=quakeSettings();
 return 'USGS · '+a+' to '+b+' · M ≥ '+m+' · depth ≤ '+z+' km · '+r+' km radius';
}
async function updateQuakes(){
 const id=++quakeVersion,show=el('mapQuakes').checked,weekly=val('viewPlot')==='eq';
 const key=el('quakeKey');
 const count=eqPair()&&!sectionPair()||eqMap();
 const regional=isRegional()||sectionPair()&&eqPair();
 const sections=regional?sectionRows():[];
 const home=isRegional()?el('strengthFilters'):eqPair()?el('eqSlot'):quakeHome;
 if(el('eqTools').parentNode!==home){home.append(el('eqTools'));el('eqTools').open=true}
 el('radius').parentElement.firstChild.textContent=regional?'Section radius (km)':'Profile radius (km)';
 el('eqTools').hidden=!show&&!weekly&&!count&&!regional;
 for(const r of rows)for(const k of ['eqCount','eqMax','eqMean','eqDepth'])delete r[k];
 if(eqMap())redrawMap();
 if(current)select(current);

 map.classList.toggle('seismic',show);
 readout.textContent='';
 key.hidden=!show&&!eqMap();
 el('quakes').replaceChildren();
 if(dock){epicentres=[];updateWorkspace()}
 if(!show&&!weekly&&!count&&!regional)return;
 const a=el('since').valueAsNumber,b=el('until').valueAsNumber,day=86400000,limit=+val('radius');
 if(!(a<=b)||['since','until','zMax'].some(n=>!el(n).checkValidity()||!val(n))){
  key.textContent=quakeStatus='Choose a valid date range and depth within the catalogue.';
  return;
 }
 key.textContent=quakeStatus='Loading USGS epicentres…';
 try{
  events??=data('../../data/earthquakes-year.json').then(r=>r.json()).then(d=>d.features.map(({geometry:{coordinates:[lon,lat,z]},properties:{mag,time}})=>({lon,lat,z,mag,time})));
  const catalogue=await events;
  if(id!==quakeVersion)return;
  const minM=+val('minM'),maxDepth=+val('zMax');
  const matches=[];
  if(count)for(const r of filtered)r.eqCount=0;
  for(const e of catalogue){
   if(e.time<a||e.time>=b+day||!num(e.mag)||e.mag<minM||!num(e.z)||e.z>maxDepth||!inside(e))continue;
   let matched=false;
   for(const section of sections){
    if(distance(e,section)<=limit){addEvent(section,e);matched=true}
   }
   if(!regional||count)for(const r of filtered){
    if(Math.abs(e.lat-r.lat)>limit/111||distance(e,r)>limit)continue;
    if(!regional)matched=true;
    if(!count)break;
    addEvent(r,e);
   }
   if(matched)matches.push(e);
  }
  quakeStatus='';
  if(!show)key.textContent=eqMap()?quakeSummary():'';
  if(eqMap())redrawMap();
  if(count&&current)select(current);
  if(show){
   if(dock){epicentres=matches.map(eventLocation);updateWorkspace()}
   const unit=mapUnit();
   if(!dock)el('quakes').innerHTML=matches.map(e=>{
    const px=e.mag-2.6;
    return '<circle cx="'+x(e)+'" cy="'+y(e)+'" data-px="'+px+'" r="'+px*unit+'" fill="#d41656" opacity=".80" stroke="#fff" stroke-width=".45" vector-effect="non-scaling-stroke"><title>'+new Date(e.time).toISOString().slice(0,10)+' · M '+e.mag+' · '+e.z+' km</title></circle>';
   }).join('');
   key.textContent=matches.length.toLocaleString('en')+' USGS epicentre'+(matches.length===1?'':'s')+' within '+limit+' km'+(regional?' of regional sections':'')+(matches.length?' · Larger rose dots indicate higher magnitude.':'.');
  }
  return {matches,a,b,day,limit,sections:sections.map(p=>({...p,n:p.eqCount}))};
 }catch(err){
  if(id===quakeVersion){
   events=null;
   key.textContent=quakeStatus='The USGS catalogue could not be loaded. Please try again.';
   updateWorkspace();
   console.error(err);
  }
 }
}

const extras=new Set(),chosen=new Set();
let statsState={};
const inks=dock?['#75baff','#ffa271','#55e1c4','#d3a5ff','#fd80b6','#ffdc74','#a7bdda','#b4df7e']:['#1463a0','#ca521e','#008071','#75439b','#b32662','#776409','#44566d','#4a7b18'];
const ink=i=>inks[i]||'hsl('+Math.round(137.51*i%360)+' 65% 36%)';
function checkItem(root,key,label,set,callback){
 const tag=document.createElement('label'),input=document.createElement('input');
 input.type='checkbox';input.checked=set.has(key);
 input.onchange=()=>{if(input.checked)set.add(key);else set.delete(key);callback()};
 tag.append(input,document.createTextNode(label));root.append(tag);
}
function listSources(){
 const root=el('sourcePick'),scroll=root.scrollTop;
 const counts=new Map();
 for(const r of filtered)counts.set(r.source,(counts.get(r.source)||0)+1);
 const query=val('sourceSearch').trim().toLowerCase();
 root.replaceChildren();
 const sources=[...new Set([...chosen,...counts.keys()])].sort((a,b)=>(counts.get(b)||0)-(counts.get(a)||0)||a.localeCompare(b));
 for(const src of sources)if(src.toLowerCase().includes(query))
  checkItem(root,src,src+' · '+(counts.get(src)||0),chosen,updatePlot);
 if(!root.children.length)root.textContent='No matching citations';
 root.scrollTop=scroll;
 el('sourceTitle').textContent='Select sources · '+(chosen.size||'all');
}
el('sourceSearch').oninput=listSources;
el('resetSources').onclick=()=>{chosen.clear();el('sourceSearch').value='';updatePlot()};
for(const id of ['common','groupColour','compareAt','matchKm'])el(id).oninput=updatePlot;
function compareProfiles(note,sections,events){
 const regional=sectionPair(),noun=individual()?'matched earthquakes':regional?'regional sections':'profiles';
 const groupMode=val('groupColour');
 const members=(r,k)=>r.contributors?.[k]?.map(p=>p.id).join(' ')||'';

 const x=val('pairX'),ys=[val('pairY'),...extras],all=val('pairEvidence')==='all';
 const unit=k=>axes[k].unit||'km',axis=k=>axes[k].name+' ('+unit(k)+')';
 const has=(r,k)=>num(all?reading(r,k):r[k]);
 const evidence=(r,k)=>sampledFields[k]?(regional?'median_grid_':'grid_')+sampledFields[k].source[0]+(slabFields[k]&&r.slabCode?'_'+r.slabCode:''):quakeField(k)?'USGS':regionalFields[k]?'Lamb 2006':locations[k]?'coordinates':regional?'median_'+(estimated(r,k)?'including_estimates':axes[k].unit?'model_0Ma':'reported'):axes[k].unit?'model_0Ma':estimated(r,k)?'extrapolated':'reported';
 el('extraFields').replaceChildren();
 for(const key of Object.keys(axes))if(axes[key].breaks&&key!==x&&key!==ys[0])
  checkItem(el('extraFields'),key,axis(key),extras,updatePlot);
 el('extraTitle').textContent='Add Y fields · '+ys.length+' plotted';
 listSources();
 const candidates=regional?(sections||sectionRows()):filtered.filter(r=>!chosen.size||chosen.has(r.source));
 const pool=individual()?matchEvents(candidates,events):candidates;
 const rowsX=pool.filter(r=>has(r,x)&&(val('common')==='pair'||ys.every(y=>has(r,y))));
 const mixed=new Set(ys.map(unit)).size>1;
 const sources=groupMode==='margin'||!regional&&(groupMode==='type'||groupMode==='source'||groupMode==='auto'&&chosen.size>0&&ys.length===1);
 const byField=!sources&&(ys.length>1||val('groupColour')==='field');
 const sets=[],points=[],stats=[],colours=new Map(),profiles=new Set(),inferred=new Set(),represented=new Set();
 plotRows=[[regional?'section':'profile','source','margin','latitude','longitude','x_field','x_unit','x_value','x_evidence','y_field','y_unit','y_value','y_evidence','plotted_y','scale','model_midpoint_distance_km','x_profile_ids','y_profile_ids','profile_radius_km','heat_flow_2sigma_mW_m2','section_doi']];
 if(individual())plotRows[0].push('utc','event_lat','event_lon','event_depth_km','magnitude','distance_km');
 for(const [i,y] of ys.entries()){
  const pairs=rowsX.filter(r=>has(r,y));
  const values=pairs.map(r=>reading(r,y)),avg=values.reduce((s,v)=>s+v,0)/values.length;
  const sd=Math.sqrt(values.reduce((s,v)=>s+(v-avg)**2,0)/values.length);
  const groups=new Map();
  for(const r of pairs){
   const key=!sources?axes[y].name:groupMode==='margin'?r.margin:groupMode==='type'?description(r,'type'):r.source;
   const series=sources?key+' · '+y:key;
   if(!groups.has(key))groups.set(key,[]);
   groups.get(key).push(r);
   if(!colours.has(series))colours.set(series,ink(sources?colours.size:i));
   const X=reading(r,x),Y=reading(r,y),v=mixed?(sd?(Y-avg)/sd:0):Y;
   profiles.add(r.id);represented.add(r.source);
   if(estimated(r,x)||estimated(r,y))inferred.add(r.id);
   const tip=(individual()?r.utc+' · '+r.eqDist.toFixed(1)+' km from ':'')+(regional?r.name:(r.site||r.id)+' · '+r.margin)+' · '+axes[x].name+' '+description(r,x)+' × '+axes[y].name+' '+description(r,y)+' · '+r.source+(regional?' · contributing profiles X / Y '+(r.contributors[x]?.length??'—')+' / '+(r.contributors[y]?.length??'—'):'');
   points.push([X,v,tip,r.id,byField||sources?colours.get(series):colour(X,axes[x]),x==='heat'?10:0,r.site,
    individual()?{lon:r.eqLon,lat:r.eqLat,label:'Earthquake · M '+r.eqMag+' · '+r.utc.slice(0,10)}:
    regional?{lon:r.lon,lat:r.lat,margin:r.margin,label:r.name+' · Regional model section'}:null]);
   plotRows.push([regional?r.name:(r.site||r.id),r.source,r.margin,r.lat,r.lon,axes[x].name,unit(x),X,evidence(r,x),axes[y].name,unit(y),Y,evidence(r,y),v,mixed?'z-score':unit(y),r.offsetKm??'',members(r,x),members(r,y),regional?val('matchKm'):'',x==='heat'||y==='heat'?10:'',regional?'10.1029/2005JB003916':'']);
   if(individual())plotRows.at(-1).push(r.utc,r.eqLat,r.eqLon,r.eqZ,r.eqMag,r.eqDist);
  }
  if(!groups.size)stats.push('<div>'+esc(axes[y].name)+' · No paired values</div>');
  for(const [key,group] of groups){
   const X=group.map(r=>reading(r,x)),Y=group.map(r=>reading(r,y));
   sets.push({name:(sources?key+' · ':'')+axis(y),xLabel:axis(x),center:mixed?avg:0,spread:mixed?sd:1,group,pairs:X.map((v,i)=>[v,Y[i]])});
   const coeff=rank=>association(X,Y,rank)?.toFixed(3)??'—';
   stats.push('<div>'+((byField||sources)?'<i style="background:'+colours.get(sources?key+' · '+y:key)+'"></i>':'')+
    esc((sources?key+' · ':'')+axis(y))+' · n = '+group.length+' · Pearson r <b>'+coeff(false)+'</b> · Spearman ρ <b>'+coeff(true)+'</b></div>');
  }
 }
 const absent=regional?[]:[...chosen].filter(src=>!represented.has(src));
 if(absent.length)stats.unshift('<div>No paired values for '+absent.map(esc).join(' · ')+'. Check the evidence and map filters.</div>');
 const sample=profiles.size+' of '+pool.length+' '+(pool.length===1?noun.slice(0,-1):noun);
 el('plotSample').textContent=sample+(points.length!==profiles.size?' · '+points.length+' points':'')+
  (regional&&individual()?' · nearest section':individual()?' · nearest profile':'')+
  (inferred.size?' · '+inferred.size+' with extrapolation':'');
 el('pairStats').innerHTML=
 '<div class="statList">'+stats.join('')+'</div>';
 const showFit=graph(points,mixed?'Y fields · z-score':ys.length===1?axis(ys[0]):'Y fields ('+unit(ys[0])+')',axis(x),'scatter');
 spatialStats(el('pairStats'),sets,[x,...ys],val('common')==='shared'?rowsX:pool,(r,k)=>has(r,k)?reading(r,k):null,axes,statsState,showFit);
 note.textContent=(sources?'Colour identifies each group and Y field. ':byField?'Colour identifies the Y field. ':'Colour shows the X value. ')+
 (mixed?'Each Y field is standardised over its plotted locations. Constant values appear at zero. ':'')+
 'Statistics use original values per group. A dash indicates fewer than three pairs or a constant field. Select a point to inspect its values. Source choices apply to this plot only.';
 if(regional)note.insertAdjacentHTML('beforeend',' <a href="https://doi.org/10.1029/2005JB003916" target="_blank" rel="noopener">Lamb (2006) ↗</a> · <a href="#mechanics">Section values</a>');
 if(eqPair()){
  plotRows[0].push('from_utc','through_utc','min_magnitude','max_depth_km','radius_km','bounds_W_E_S_N');
  for(const row of plotRows.slice(1))row.push(...quakeSettings(),box?.join(' ')||'global');
  const [a,b,m,z,r]=quakeSettings();
  el('eqScope').textContent=([x,...ys].includes('depth')?'Trench depth describes the seafloor. The depth filter applies to earthquake hypocentres. ':'')+'USGS · '+a+' to '+b+' UTC · M ≥ '+m+' · depth ≤ '+z+' km · '+r+' km radius'+(box?' · clipped to the map selection':'')+'. Counts include zeros. Magnitudes and mean depths require at least one event. Nearby locations can share events. Counts include all earthquake types in the catalogue and do not measure fault coupling.';
  note.innerHTML+=' <a href="../data/earthquakes-year.json" target="_blank" rel="noopener">USGS catalogue ↗</a>';
 }
 const grids=[x,...ys].filter(k=>sampledFields[k]);
 if(grids.length){
  note.append(' Grid values sample 0.2° cells at the profile coordinates. They can differ from seismic measurements. Missing cells are excluded. ');
  if(grids.some(k=>slabFields[k]))note.append(' Slab2 uses the nearest node. Overlapping models are excluded. ');
  for(const k of grids){
   const [name,url]=sampledFields[k].source,a=document.createElement('a');
   a.textContent=name+' ↗';a.href=url;a.target='_blank';a.rel='noopener';note.append(a,' ');
  }
 }
 if([x,...ys].some(k=>axes[k].unit==='cm/yr'))note.append(' Model speeds use the nearest 0 Ma trench midpoint within 300 km. Several profiles can share one segment. Evidence filters apply to observations.');
}
function plotDistribution(note){
 const key=val('mapColour'),f=fields[key],labels=legend(f),unit=f.labels?'':(f.unit||'km');
 const {bins,missing}=distribution(filtered,key,f,reading,category);
 const count=filtered.length-missing;
 const points=bins.map(({n,estimates},i)=>[i,n,labels[i]+' · '+n+' profiles · '+estimates+' extrapolated',null,(f.colours||colours)[i]]);
 plotRows=[['field','unit','class','profiles','extrapolated','missing_total'],...bins.map(({n,estimates},i)=>[f.name,unit,labels[i],n,estimates,missing])];
 if(quakeField(key)){
  plotRows[0].push('from_utc','through_utc','min_magnitude','max_depth_km','radius_km');
  for(const row of plotRows.slice(1))row.push(...quakeSettings());
 }
 if(!count)plotRows.length=1;
 graph(count?points:[],'Profile count by '+f.name,f.name+(unit?' ('+unit+')':''),'distribution');
 el('plotSample').textContent=count+' profiles · '+missing+' missing';
 note.textContent='Bars use the map colour classes. Each profile with a value counts once, including extrapolations. '+
  (slabFields[key]?'Overlapping slab models and gaps are excluded. ':'')+
  (quakeField(key)?quakeCaption()+' · Neighbouring profiles can share events. ':'');
}
async function updatePlot(){
 if(dock){
  previewPlot(null);plotIndex.clear();tellExplorer('chart-hover',{key:null});
 }
 located=null;
 const id=++version,k=val('viewPlot'),geo=['speed','sub','over','temp'].includes(k),time=geo||k==='modern';
 stop();inspect=null;drawPlot=null;chart.onclick=null;el('plotCSV').disabled=true;el('timeTools').hidden=!time;
 el('strengthPlot').hidden=!isRegional();
 el('sectionMethod').textContent=k==='heat'?'Slab-top heat flow is estimated from plate age. Horizontal bars show ±10 mW/m² (2σ). Correlations use the central estimates.':'Fault strength is represented by modelled mean megathrust shear stress from experiment 3.';
 el('strengthStats').textContent='';
 el('pairFields').hidden=el('pairControls').hidden=k!=='compare';
 extras.delete(val('pairX'));extras.delete(val('pairY'));
 el('eqScope').hidden=!eqPair();el('eqScope').textContent='';
 const regional=sectionPair();
 el('sectionRange').hidden=!regional;
 el('matchInfo').textContent=regional?'One point per Lamb (2006) section per Y field. Profile and plate-motion values are medians within '+val('matchKm')+' km on the same margin. Each field uses available profiles. Earthquakes are centred on the section. Heat flow is age-derived (±10 mW/m², 2σ). Friction values are shared model assumptions.':'One point per trench profile per Y field. Adding a regional model switches the whole plot to section comparisons.';
 for(const opt of el('groupColour').options)opt.disabled=regional&&['source','type'].includes(opt.value);
 if(el('groupColour').selectedOptions[0]?.disabled)el('groupColour').value='auto';
 if(individual())el('matchInfo').textContent='Each earthquake is matched once to its nearest selected '+(regional?'regional section. Profile fields are same-margin medians within '+val('matchKm')+' km of that section.':'profile.')+' The earthquake radius limits this match. Location summaries can repeat across events, so points are not independent.';
 el('mapPair').hidden=individual()||regional||[val('pairX'),val('pairY')].some(k=>!fields[k]);
 const quakeData=updateQuakes();
 for(const key of ['chart','probe','chartNote','chartTitle','plotSample'])el(key).textContent='';
 el('plotVector').disabled=true;el('chart').textContent='Loading…';
 const note=el('chartNote'),span=el('windowYears');
 if(k!=='compare')el('pairStats').replaceChildren();
 if(!time)syncAtlasLink();
 try{
 if(k==='distribution'){
  if(eqMap()){
   const result=await quakeData;
   if(id!==version)return;
   if(!result){el('chart').textContent=el('quakeKey').textContent;return}
  }
  plotDistribution(note);
 }else if(k==='fill'){
  const a=filtered.filter(r=>num(fill(r)));
  const bins=Array.from({length:Math.max(0,...a.map(r=>Math.floor(fill(r))))+1},(_,i)=>[i,0,0]);
  for(const r of a)bins[Math.floor(fill(r))][num(r.fill)?1:2]++;
  plotRows=[['lower_km','measured_n','extrapolated_n'],...bins];
  graph(a.length?bins.map(([i,m,e])=>[i,m+e,i+'–<'+(i+1)+' km · '+m+' measured, '+e+' extrapolated']):[],'Profile count by trench fill','Lower edge of 1 km bins (km)','bar');
  note.textContent='Each profile counts once. Use the evidence filter to isolate measured or extrapolated values. Click a bar to filter. Hover for the breakdown.';
 }else if(k==='compare'){
  let pairedSections,matchedEvents;
  if(eqPair()){
   el('pairStats').textContent='';
   const result=await quakeData;
   if(id!==version)return;
   if(!result){el('chart').textContent=el('quakeKey').textContent;return}
   pairedSections=result.sections;matchedEvents=result.matches;
  }
  compareProfiles(note,pairedSections,matchedEvents);
 }else if(isRegional()){
  const result=await quakeData;
  if(id!==version)return;
  if(!result){chart.textContent=el('quakeKey').textContent;return}
  const {sections,matches}=result;
  const key=regionalKey(),field=models[key],heat=key==='heat';
  const values=sections.map(p=>p[key]),counts=sections.map(p=>p.n);
  const coefficient=rank=>association(values,counts,rank)?.toFixed(3)??'—';
  const [from,to,m,z,r]=quakeSettings();
  el('strengthStats').textContent=sections.length+' regional sections · '+matches.length+' distinct events · Pearson r '+coefficient(false)+' · Spearman ρ '+coefficient(true);
  plotRows=[['section','latitude','longitude','model_shear_stress_MPa','estimated_slab_heat_flow_mW_m2','heat_flow_2sigma_mW_m2','plotted_field','event_count','from_utc','through_utc','min_magnitude','max_depth_km','radius_km','bounds_W_E_S_N','section_doi','catalogue'],
   ...sections.map(p=>[p.name,p.lat,p.lon,p.stress,p.heat,10,key,p.n,from,to,m,z,r,box?.join(' ')||'global','10.1029/2005JB003916','USGS'])];
  graph(sections.map(p=>[p[key],p.n,p.name+' · '+p[key]+(heat?' ± 10':'')+' '+field.unit+' · '+p.n+' events · '+p.lat+'°, '+p.lon+'°',p.id,modelColours[category(field,p[key])],heat?10:0,null,{lon:p.lon,lat:p.lat,margin:p.margin,label:p.name+' · Regional model section'}]),
   'Nearby earthquakes · '+r+' km · M ≥ '+m,heat?'Slab-top heat flow (mW/m²)':'Modelled shear stress (MPa)','scatter');
  if(!sections.length)chart.textContent='No reference section here. Clear filters or select a margin listed under Fault strength.';
  note.innerHTML='USGS · '+from+' to '+to+' UTC · depth ≤ '+z+' km. Zero counts are included. A dash indicates fewer than three sections or a constant variable. Small samples and earthquake clusters can strongly affect these correlations. <a href="../data/earthquakes-year.json" target="_blank" rel="noopener">USGS catalogue ↗</a> · <a href="#mechanics">Regional estimates</a>';
 }else if(k==='eq'){
  const result=await quakeData;
  if(id!==version)return;
  if(!result){el('chart').textContent=el('quakeKey').textContent;return}
  const {matches,a,b,day,limit}=result;
  const week=7*day,bins=Array.from({length:1+Math.floor((b-a)/week)},(_,i)=>[a+i*week,0]);
  for(const e of matches)bins[Math.floor((e.time-a)/week)][1]++;
  plotRows=[['UTC','latitude','longitude','depth_km','magnitude','source'],...matches.map(e=>[new Date(e.time).toISOString(),e.lat,e.lon,e.z,e.mag,'USGS'])];
  graph(filtered.length?bins.map(([t,n])=>[t,n,new Date(t).toISOString().slice(0,10)+' · '+n+' events']):[],matches.length+(matches.length===1?' earthquake':' earthquakes')+(matches.length?' · largest M '+Math.max(...matches.map(e=>e.mag)):'')+' · weekly counts','Week starting (UTC, MM-DD)','eq');
  note.textContent='The count includes USGS epicentres within '+limit+' km of any selected profile and inside the area. Each event counts once. The last week may be partial. Proximity cannot identify megathrust events or establish a sediment effect. CSV exports individual events.';
 }else if(time){
  const spans=k==='modern'?[146,50,20]:k==='temp'?[485,250,100,50]:[1000,485,250,100,50];
  if(span.dataset.key!==k){span.dataset.key=k;span.replaceChildren(...spans.map(n=>new Option(k==='modern'?'Last '+n+' years':n+' Ma to present',n)))}
  if(initialSpan&&spans.includes(+initialSpan))span.value=String(+initialSpan);
  initialSpan=null;
  syncAtlasLink();
  const n=+span.value;
  let points,title;
  if(k==='modern'){
   modern??=await data('gistemp.json').then(r=>r.json());if(id!==version)return;
   points=modern.slice(-n).map(([y,v])=>[y,v,y+' · '+v+' °C']);
   plotRows=[['year','GISTEMP_anomaly_C'],...points.map(p=>p.slice(0,2))];
   title='Global temperature anomaly (°C)';
   note.textContent='NASA GISTEMP v4 · relative to the 1951–1980 mean. Complete calendar years only. Geographic filters do not change this global series.';
  }else if(k==='temp'){
   series??=await data('SPHERE-timeseries.csv').then(r=>r.text()).then(t=>t.trim().split(/\r?\n/).slice(1).map(s=>s.split(',')));if(id!==version)return;
   const ages=series.filter(r=>+r[0]<=n);
   points=ages.map(r=>[-r[0],r[15]?+r[15]:null,r[0]+' Ma · '+(r[15]?r[11]+' · '+r[15]+' °C · 16th–84th percentiles '+r[14]+'–'+r[16]+' °C':'No reconstruction')]);
   plotRows=[['age_Ma','stage','p16_C','median_C','p84_C'],...ages.map(r=>[r[0],r[11],...r.slice(14,17)])];
   title='Global mean surface temperature (°C)';
   note.textContent='PhanDA stage medians sampled at Explorer ages. The youngest value represents the Holocene. Geographic filters do not change this global series.';
  }else{
   frames??=await motion();if(id!==version)return;
   const local=!!box||filtered.length!==rows.length;
   const stats=frames.filter(([age])=>age<=n).map(([age,arcs])=>[age,...sample(arcs,local?filtered:null,box,k)]);
   points=stats.map(([a,v,len,total])=>[-a,v,a+' Ma · '+(num(v)?v.toFixed(2)+' cm/yr':'No estimate')+' · '+Math.round(len)+' of '+Math.round(total)+' km resolved']);
   plotRows=[['age_Ma',k+'_cm_yr','resolved_km','selected_km'],...stats];
   title=el('viewPlot').selectedOptions[0].text+' (cm/yr)';
   note.textContent=(local?'Fixed window within 300 km of selected modern profiles, clipped to the drawn area. Plate identities can change. ':'All trench midpoints in the selected area. ')+'Length-weighted mean. Gaps indicate no resolved motion. '+(k==='speed'?'Positive means closing.':'Absolute speed in the optimised mantle frame.')+' Sediment observations remain at present day.';
  }
  graph(points,title,k==='modern'?'Calendar year':'Age (Ma) → present','line');
 }else{
  const pairs=filtered.filter(r=>num(fill(r))&&num(r[k]));
  plotRows=[['profile','fill_km','fill_evidence',k+'_km'],...pairs.map(r=>[r.id,fill(r),kind(r),r[k]])];
  graph(pairs.map(r=>[fill(r),r[k],r.id+' · '+r.margin+' · '+fill(r)+' / '+r[k]+' km',r.id]),el('viewPlot').selectedOptions[0].text.split(' vs ')[1].replace(/^./,ch=>ch.toUpperCase())+' (km) · '+pairs.length+(pairs.length===1?' pair':' pairs'),'Trench fill (km)','scatter');
  note.textContent='Select a dot to inspect its profile. Only numeric, non-extrapolated vertical-axis values are included. The evidence filter applies to trench fill.';
 }
 el('plotVector').disabled=el('plotCSV').disabled=plotRows.length<2;
 const fieldKey=val('mapColour');
 const mapSource=fields[fieldKey].source||(quakeField(fieldKey)?['USGS catalogue','../data/earthquakes-year.json']:fieldKey==='close0'?['Merdith et al. (2021)','https://doi.org/10.1016/j.earscirev.2020.103477']:fieldKey.endsWith('0')?['Müller et al. (2022)','https://doi.org/10.5194/se-13-1127-2022']:null);
 const source=k==='distribution'&&mapSource?mapSource:isRegional()?['Lamb (2006)','https://doi.org/10.1029/2005JB003916']:k==='eq'?['USGS catalogue','../data/earthquakes-year.json']:k==='temp'?['Judd et al. (2024)','https://doi.org/10.1126/science.adk3705']:k==='modern'?['NASA GISTEMP v4','https://data.giss.nasa.gov/gistemp/']:k==='speed'?['Merdith et al. (2021)','https://doi.org/10.1016/j.earscirev.2020.103477']:geo?['Müller et al. (2022)','https://doi.org/10.5194/se-13-1127-2022']:['Lallemand et al. (2024)','https://doi.org/10.5802/crgeos.252'];
 note.insertAdjacentHTML('beforeend',' <a target="_blank" rel="noopener" href="'+source[1]+'">'+source[0]+' ↗</a> · <a href="#atlasMethods">Methods</a>');
 highlight();
 }catch(err){if(id===version)el('chart').textContent='Series unavailable. Please reload or check the data links below.';console.error(err)}
}
for(const k of ['regime','minFill','maxFill'])el(k).oninput=render;
function choosePlot(){
 if(isRegional()){el('mapRegion').value=regionalKey();drawModels();rescaleMarkers()}
 if(val('viewPlot')==='eq')el('mapQuakes').checked=true;
 updatePlot();
}
function refreshQuakes(){
 if(['distribution','eq'].includes(val('viewPlot'))||isRegional()||eqPair())updatePlot();
 else {updateQuakes();syncAtlasLink()}
}
el('viewPlot').oninput=choosePlot;
for(const id of ['pairX','pairY']){
 el(id).oninput=()=>{
  const other=id==='pairX'?'pairY':'pairX';
  if(val(id)===val(other))el(other).value=val(id)==='fill'?'depth':'fill';
  updatePlot();
 };
}
el('pairEvidence').oninput=updatePlot;
el('swapAxes').onclick=()=>{
 const x=val('pairX');el('pairX').value=val('pairY');el('pairY').value=x;updatePlot();
};
const mapPairReady=()=>val('mapSize')&&val('mapSize')!==val('mapColour')&&val('mapColour')!=='type';
el('plotMapFields').onclick=()=>{
 if(mapPairReady()){
  extras.clear();
  el('viewPlot').value='compare';
  el('compareAt').value='auto';
  el('pairX').value=val('mapColour');
  el('pairY').value=val('mapSize');
 }else el('viewPlot').value='distribution';
 el('openPlot').click();
 updatePlot();
};
el('mapPair').textContent='Show axes on map';
el('mapPair').onclick=()=>{
 el('mapColour').value=val('pairX');el('mapSize').value=val('pairY');redrawMap();refreshQuakes();
 if(el('analysis').classList.contains('wide'))setPlotSize(false);
 if(!dock)requestAnimationFrame(()=>map.scrollIntoView({block:'center'}));
};
el('windowYears').oninput=updatePlot;
for(const k of ['since','until','minM','zMax','radius','mapQuakes'])el(k).oninput=refreshQuakes;
for(const k of ['mapColour','mapSize','mapRegion'])el(k).oninput=()=>{redrawMap();refreshQuakes()};
el('resetLayers').onclick=()=>{
 for(const k of ['mapColour','mapSize','mapRegion'])el(k).value=defaults[k];
 el('mapQuakes').checked=false;
 redrawMap();refreshQuakes();
};
function highlight(){
 for(const c of el('chart').querySelectorAll('[data-profile]')){const on=c.dataset.profile===(located?.key||current?.id);c.setAttribute('stroke',on?'#081d29':'none');c.setAttribute('r',on?9:5)}
}
function fit(worldView=false){
 let w=1080,l=0,t=0;
 if(filtered.length&&!worldView){
  const xs=filtered.map(x),ys=filtered.map(y);
  const a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys);
  w=Math.min(1080,Math.max(65,(b-a)*1.24,(d-c)*2.45));
  l=Math.max(0,Math.min(1080-w,(a+b-w)/2));t=Math.max(0,Math.min(540-w/2,(c+d-w/2)/2));
 }
 map.setAttribute('viewBox',[l,t,w,w/2].join(' '));
 rescaleMarkers();
}
function pick(r,only=false){
 if(!r)return;
 single=only?r:null;current=r;el('margin').value=r.margin;el('analysis').open=true;render();highlight();
}
el('zoneOnly').onclick=()=>{const r=current;el('clearAtlas').click();pick(r,val('margin')===r.margin&&!single)};
el('isolate').onclick=()=>pick(current,true);
el('clearBin').onclick=()=>{binFilter=null;render()};
el('zoomArea').onclick=()=>fit();el('worldView').onclick=()=>fit(true);
function comparisonMap(){
 const keys=selectedAxes(),regional=sectionPair();
 // Event aggregates on profile symbols have different centres from regional counts.
 const mapped=keys.filter(k=>Object.hasOwn(fields,k)&&!(regional&&quakeField(k)));
 return {
  mapColour:mapped[0]||'fill',mapSize:mapped[1]||'',
  mapRegion:keys.find(k=>Object.hasOwn(regionalFields,k))||(regional?'stress':''),
  mapQuakes:keys.some(quakeField)
 };
}
function activeExample(){
 if(val('viewPlot')!=='compare'||val('compareAt')!=='auto'||extras.size)return '';
 const pair=val('pairX')+'/'+val('pairY');
 if(![...el('quickPair').options].some(o=>o.value===pair))return '';
 const synced=Object.entries(comparisonMap()).every(([key,value])=>
  (key==='mapQuakes'?el(key).checked:val(key))===value);
 return synced?pair:'';
}
function plotAndMap(){
 for(const [key,value] of Object.entries(comparisonMap())){
  if(key==='mapQuakes')el(key).checked=value;else el(key).value=value;
 }
 redrawMap();return updatePlot();
}
// Both views offer the same shortcuts. Keep the user's spatial and evidence filters.
function quickPair(pair){
 if(!pair||![...el('quickPair').options].some(option=>option.value===pair))return;
 const [x,y]=pair.split('/');
 el('viewPlot').value='compare';el('compareAt').value='auto';
 el('pairX').value=x;el('pairY').value=y;extras.clear();
 el('openPlot').click();plotAndMap();
}
el('quickPair').onchange=e=>quickPair(e.target.value);
el('map').addEventListener('input',()=>{single=null;el('analysis').open=true},true);
map.addEventListener('dragstart',e=>e.preventDefault());


function select(r,scroll=false){
 located=null;updateWorkspace();
 current=r;
 el('dots').querySelector('.halo')?.remove();
 el('records').querySelector('.selected')?.classList.remove('selected');
 if(!r){el('detail').textContent='No matching profiles. Try clearing the filters.';return}
 const tr=el(r.id);
 tr.classList.add('selected');
 if(scroll)el('records').parentElement.parentElement.scrollTop=tr.getBoundingClientRect().top-el('records').getBoundingClientRect().top;
 const first=mapKeys();
 const rank=key=>first.includes(key)?first.indexOf(key):first.length;
 const details=Object.fromEntries(Object.entries(fields).sort(([a],[b])=>rank(a)-rank(b)).filter(([k])=>first.includes(k)||!quakeField(k)||num(r[k])).map(([k,f])=>[f.name,description(r,k)]));
 if(r.offsetKm!=null)details['Model midpoint distance']=r.offsetKm+' km';
 el('detail').innerHTML='<small>'+r.id+' · '+esc(first.map(k=>fields[k].name).join(' / '))+'</small><h2>'+esc(r.margin)+'</h2>'+r.lat+'° latitude · '+r.lon+'° longitude<dl>'+Object.entries(details).map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl><p>'+esc(r.source)+'</p><a target="_blank" rel="noopener" href="'+supp+'#page='+r.page+'">Table S1 · page '+r.page+' ↗</a>';
 el('detail').insertAdjacentHTML('beforeend','<a target="_top" href="msca_sphere_explorer.html?lon='+r.lon+'&lat='+r.lat+'#profile">Nearest model section ↗</a>');
 drawHalo();
}
function render(){
 const q=el('studyFilter').value.toLowerCase().trim();
 filtered=rows.filter(r=>matches(r)&&(!el('margin').value||r.margin===el('margin').value)&&(!el('kind').value||kind(r)===el('kind').value)&&[r.source,r.margin,r.id].join(' ').toLowerCase().includes(q));
 if(params.has('comparator'))parent.postMessage({type:'atlas-selection',ids:filtered.map(r=>r.id),box},location.origin);
 el('export').disabled=!filtered.length;
 drawProfiles();drawModels();
 select(filtered.includes(current)?current:filtered.find(r=>r.id==='S1-03-11')||filtered[0],true);summary();fit(filtered.length===rows.length);highlight();
}
el('dots').onclick=e=>{const r=filtered.find(r=>r.id===e.target.dataset.id);if(r&&!map.classList.contains('drawing'))pick(r,val('margin')===r.margin&&!single)};
el('records').onclick=e=>{const r=filtered.find(r=>r.id===e.target.closest('tr')?.id);if(r){pick(r);el('map').scrollIntoView()}};
for(const k of ['studyFilter','kind','margin'])el(k).oninput=render;
el('clearAtlas').onclick=()=>{chosen.clear();el('sourceSearch').value='';for(const k of ['studyFilter','kind','margin'])el(k).value='';for(const k of ['minFill','maxFill','regime'])el(k).value='';for(const k of ['since','until','zMax'])el(k).value=el(k).defaultValue;el('minM').value='4.5';el('radius').value='100';setBox(null);brush(false);single=null;binFilter=null;current=null;render()};
el('export').onclick=()=>{
 // Keep the original Table S1 columns and identify supplemental data separately.
 const raw=['id','margin','lat','lon','depth','plate','plate_est','fill','fill_est','channel','channel_est','type','type_est','source','page','doi','survey_date','age_ma','uncertainty_km'];
 const headers=raw.map(k=>['depth','plate','plate_est','fill','fill_est','channel','channel_est'].includes(k)?k+'_km':k);
 const additional=mapKeys().filter(k=>!raw.includes(k));
 const extra=additional.map(k=>[k+' ('+fields[k].unit+')',r=>r[k]]);
 for(const k of additional)if(fields[k].source)extra.push([k+'_source',()=>fields[k].source[1]]);
 if(additional.some(k=>slabFields[k]))extra.push(['slab_model',r=>r.slabCode],['slab_status',r=>r.slabStatus??'Slab2 unavailable']);
 if(additional.some(k=>k.endsWith('0'))){
  extra.push(['motion_offset_km',r=>r.offsetKm]);
  for(const key of additional.filter(k=>k.endsWith('0')))extra.push([key+'_source',()=>key==='close0'?'10.1016/j.earscirev.2020.103477':'10.5194/se-13-1127-2022']);
 }
 if(eqMap())extra.push(['USGS_selection',quakeCaption],['bounds_W_E_S_N',()=>box?.join(' ')||'global']);
 csv('SPHERE-trench-profiles.csv',[[...headers,...extra.map(([label])=>label)],
  ...filtered.map(r=>[...raw.map(k=>k==='doi'?'10.5802/crgeos.252':r[k]),...extra.map(([,value])=>value(r))])]);
};
try{
 const res=await fetch(new URL('trench.json',import.meta.url));
 if(!res.ok)throw Error(res.status);
 rows=await res.json();
 // Use the same quantised grid cells as Earth history. No inland interpolation.
 const slabs=data('slab-sections.json').then(r=>r.json()).then(bundle=>sampleSlabs(rows,slabIndex(bundle)))
  .catch(error=>{console.warn(error);el('slabWarning').hidden=false});
 const grids=(async()=>{
  const file=await data('seafloor.bin');
  const grid=seafloorGrid(await new Response(file.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  for(const r of rows){
   const [age,depth,sediment]=grid.sampleCell(r.lon,r.lat);
   r.gridAge=age;r.gridDepth=depth===null?null:depth/1000;r.gridSed=sediment===null?null:sediment/1000;
  }
 })().catch(error=>{console.warn(error);el('gridWarning').hidden=false});
 try{
  const [[,arcs]]=await motion(true);
  for(const r of rows){
   let best=Infinity;
   for(const p of arcs){
    if(Math.abs(p.lat-r.lat)>2.71)continue;
    const km=distance(p,r);
    if(km<=300&&km<best){
     best=km;
     Object.assign(r,{close0:p.speed,down0:p.sub,up0:p.over,offsetKm:+km.toFixed(2)});
    }
   }
  }
 }catch(error){console.warn(error);el('map').insertAdjacentHTML('beforebegin','<p>Motion data unavailable. Profile observations are still available.</p>')}

 await Promise.all([grids,slabs]);
 if(params.has('lon')&&params.has('lat')){
  const pt={lon:+params.get('lon'),lat:+params.get('lat')};
  if(num(pt.lon)&&num(pt.lat)&&Math.abs(pt.lat)<=90){
   current=rows.reduce((a,b)=>distance(a,pt)<distance(b,pt)?a:b);
   el('map').insertAdjacentHTML('beforebegin','<p>Nearest profile to the Explorer section · '+current.id+' · '+Math.round(distance(current,pt))+' km away</p>');
  }
 }
 for(const a of document.querySelectorAll('a[href^="msca_sphere_explorer"]'))a.target='_top';
 for(const name of [...new Set(rows.map(r=>r.margin))].sort())el('margin').add(new Option(name,name));
 if(dock)installDock();
 applySelection(params);
 if(dock){
  window.explorerTrench={
   area:()=>({ids:filtered.map(r=>r.id),box}),
   profiles:()=>filtered.map(r=>({...r})),
   map(){if(el('analysis').classList.contains('wide'))setPlotSize(false)},
   keys:()=>[...selectedAxes(),val('mapColour'),val('mapSize'),val('mapRegion'),...(el('mapQuakes').checked?['eqCount']:[])],
   async exportPlot(){
    el('openPlot').click();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    if(!chart.querySelector('svg'))throw Error('Plot unavailable. Select a field with data.');
    exportFigure();
   },
   references:()=>[...el('chartNote').querySelectorAll('a')].filter(a=>!a.hash).map(a=>a.textContent+' '+a.href),
   async stats(){
    el('openPlot').click();
    if(val('viewPlot')!=='compare')await this.plot(['fill','eqCount']);
    else if(!el('pairStats').querySelector('details'))await updatePlot();
    const d=el('pairStats').querySelector('details');
    if(d){d.open=true;requestAnimationFrame(()=>d.scrollIntoView({block:'center'}))}
   },
   capture(){
    syncAtlasLink();
    return {query:new URL(el('standaloneAtlas').href).search,tab:document.body.dataset.dock,
     stats:{...statsState},wide:el('analysis').classList.contains('wide'),label:el('analysisName').textContent};
   },
   async restore(s){
    stop();chosen.clear();extras.clear();setBox(null);binFilter=single=current=located=null;
    for(const key of controls)el(key).value=defaults[key];
    el('sourceSearch').value='';
    statsState={open:!!s.stats?.open,series:typeof s.stats?.series==='string'?s.stats.series:'',radius:s.stats?.radius};
    const query=new URLSearchParams(s.query);
    initialSpan=query.get('span');applySelection(query);
    for(const b of el('dockTabs').children)if(b.dataset.tab===s.tab)b.click();
    setPlotSize(!!s.wide&&s.tab==='plot');
    // Send the restored selection through the same channel as a normal map pick,
    // then wait for the host before restoring the saved camera orientation.
    await new Promise(resolve=>{
     function done(e){
      if(e.origin!==location.origin||e.source!==parent||e.data?.type!=='atlas-restored')return;
      window.removeEventListener('message',done);resolve();
     }
     window.addEventListener('message',done);
     queueMicrotask(()=>tellExplorer('atlas-restore-end'));
    });
   },
   async calendar(key){
    if(!['eq','modern'].includes(key))return;
    if(el('analysis').classList.contains('wide'))setPlotSize(false);
    el('viewPlot').value=key;el('mapQuakes').checked=key==='eq';
    el('openPlot').click();await updatePlot();
   },
   async plot(ids){
    const [x,y=x==='fill'?'depth':'fill',...more]=ids;
    el('viewPlot').value='compare';el('compareAt').value='auto';
    el('pairX').value=x;el('pairY').value=y;
    extras.clear();more.forEach(k=>extras.add(k));
    if(el('analysis').classList.contains('wide'))setPlotSize(false);
    el('openPlot').click();await plotAndMap();
   }
  };
  parent.dispatchEvent(new Event('explorer-ready'));
 }
}catch(error){if(dock)tellExplorer('atlas-error');el('count').textContent='Could not load the catalogue. See Table S1 below.';console.error(error)}
