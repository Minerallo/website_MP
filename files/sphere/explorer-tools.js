import {coverage} from './research-data.js';
import {installLab} from './lab.js';
import {seriesGroups,fieldGroups,axes,quantities,model} from './explorer-data.js';

const sediment=['Lallemand et al. (2024)','https://doi.org/10.5802/crgeos.252'];
const regional=['Lamb (2006)','https://doi.org/10.1029/2005JB003916'];
const seismic=['USGS catalogue','../data/earthquakes-year.json'];
const mantle=['Müller et al. (2022)','https://doi.org/10.5194/se-13-1127-2022'];
const presets=[
 ['Earthquakes × sediment',['fill','eqCount']],
 ['Earthquakes × depth',['depth','eqCount']],
 ['Earthquakes × heat flow',['heat','eqCount']],
 ['Earthquakes × shear stress',['stress','eqCount']],
 ['Climate × plate speed',['15','1']],
 ['Zircons × fragmentation',['h4','h0']]
];
const aliases={
 atlantic:'south atlantic brazil angola africa distance site separation pangaea',
 gridAge:'age ocean crust plate seafloor',gridDepth:'bathymetry ocean seafloor',gridSed:'sediments glob sediment',
 fill:'sediment thickness sediments',plate:'sediment thickness plate sediments',stress:'fault strength megathrust modelled',
 heat:'heatflow estimated thermal',crustMu:'fault strength coefficient',mantleMu:'fault strength coefficient',
 h4:'zircons chronology u-pb geochronology',h0:'breakup continents',1:'plate velocity tectonics',
 22:'glaciation snowball earth glacial ice',eqCount:'frequency number count seismicity'
};
const items=[];
function entry(kind,group,id,label,unit,source){
 const keywords=[group,label,unit,source[0],aliases[id],id.startsWith('eq')?'eq earthquakes seismicity usgs':'',
  group==='Global temperature'||id==='modern'?'climate':'',kind==='atlas'?'trench':''].join(' ').toLowerCase();
 items.push({kind,group,id,label,unit,source,keywords});
}
for(const [group,source,fields] of seriesGroups){
 for(const [id,label,unit] of fields)entry('time',group,String(id),label,unit,source);
}
for(const [key,label] of Object.entries(quantities)){
 entry('time','Plate motion in selected area','region:'+key,label,key==='length'?'km':'cm/yr',['sub','over'].includes(key)?mantle:model);
}
for(const [group,fields] of Object.entries(fieldGroups)){
 for(const key of fields){
  const {name,unit}=axes[key];
  const source=axes[key].source|| (key.startsWith('eq')?seismic:group==='Regional models'?regional:key==='close0'?model:['down0','up0'].includes(key)?mantle:sediment);
  entry('atlas',group,key,name,unit||'km',source);
 }
}
entry('calendar','Instrumental records','modern','Global temperature anomaly','°C · annual',['NASA GISTEMP v4','https://data.giss.nasa.gov/gistemp/']);
entry('calendar','Instrumental records','eq','Earthquakes near selected profiles','events · weekly',seismic);
const byId=new Map(items.map(item=>[item.id,item]));
const node=(tag,text='')=>Object.assign(document.createElement(tag),{textContent:text});
function button(label,click){
 const b=node('button',label);b.type='button';b.onclick=click;return b;
}
// A frame can finish loading before its data are ready. Wait for the module's
// signal, and leave the current dialog open if the dataset fails to load.
function ready(frame,api){
 return new Promise((resolve,reject)=>{
  const finish=()=>{clearTimeout(timer);window.removeEventListener('explorer-ready',check)};
  function check(){
   const module=frame.contentWindow?.[api];
   if(module){finish();resolve(module)}
  }
  const timer=setTimeout(()=>{finish();reject(Error('The dataset could not be loaded. Please reload the Explorer.'))},20000);
  window.addEventListener('explorer-ready',check);check();
 });
}
export function installTools(q,navigate,workspace){
 const finder=q('dataFinder'),views=q('viewLibrary'),panel=q('comparison');
 q('chartFind').onclick=()=>q('findData').click();
 q('chartSave').onclick=()=>q('savedViews').click();
 const atlas=()=>ready(q('trenchAtlas'),'explorerTrench');
 const series=()=>ready(q('comparisonFrame'),'explorerSeries');
 const survey=()=>q('history').classList.contains('survey');
 let busy=false;
 for(const dlg of [finder,views]){
  dlg.querySelector('[data-close]').onclick=()=>dlg.close();
  dlg.addEventListener('cancel',e=>{if(busy)e.preventDefault()});
  dlg.addEventListener('click',e=>{
   if(busy||e.target!==dlg)return;
   const r=dlg.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();
  });
 }
 async function run(dlg,action){
  if(busy)return;
  const error=dlg.querySelector('.toolError');
  error.textContent='';busy=true;dlg.inert=true;dlg.setAttribute('aria-busy','true');
  try{await action()}catch(e){error.textContent=e.message||'Could not open this selection.'}
  finally{dlg.inert=false;busy=false;dlg.removeAttribute('aria-busy')}
 }
 function openChart(){
  if(panel.hidden)q('surveySeries').click();
  return series();
 }
 // Story plots open in the normal comparator. Retain any existing curves.
 workspace.plotStory=async (ids,range)=>{
  const fresh=!q('comparisonFrame').hasAttribute('src');
  const api=await openChart();
  if(q('comparison').hidden)return;
  const prior=fresh?null:api.capture();
  await api.plot(ids,!!prior);
  if(prior)api.range(Math.max(range[0],prior.old),Math.min(range[1],prior.young));
  else api.range(...range);
 };
 const chosen=new Set(),query=q('datasetQuery'),results=q('matchingData');
 let kind='all';
 const selected=()=>byId.get(chosen.values().next().value)?.kind;
 function selection(){
  const time=selected()==='time',ids=[...chosen],n=ids.length;
  q('plotSelection').replaceChildren(...ids.map((id,i)=>{
   const item=byId.get(id);
   const b=button((time?(id.startsWith('region:')?'Area · ':''):i?'Y · ':'X · ')+item.label+' ×',()=>toggle(item,false));
   b.setAttribute('aria-label','Remove '+item.label);return b;
  }));
  q('clearFields').hidden=!n;
  q('starterPlots').hidden=!!q('dataAge').value||!!q('dataScope').value||!!query.value.trim()||kind!=='all'||!!n;
  q('addFields').hidden=kind==='calendar'||!time||!q('comparisonFrame').hasAttribute('src');
  q('showFields').hidden=kind==='calendar';
  q('showFields').disabled=!n;
  q('showFields').textContent=time?'Plot '+n+' series':n?'Plot comparison':'Plot selection';
  q('plotAdvice').textContent=kind==='calendar'?'Open one record in the atlas. Weekly event counts and annual temperatures have different time scales.':
    !n?'Overlay time series or select trench fields for a scatter plot.':
    time?(ids.some(id=>id.startsWith('region:'))?'Reconstructed trenches near the selected modern profiles. Plate identities can change.':'Select more curves to overlay. Clear to switch to trench fields.'):
    n===1?'Choose one or more Y fields. The default is '+(ids[0]==='fill'?'trench depth.':'trench fill.'):
    'First field on X, remaining fields on Y. Current atlas filters apply.';
  if(n&&kind!=='all'&&kind!=='calendar'&&kind!==selected())q('plotAdvice').textContent='Clear the selection to switch between geological time and trench comparisons.';
  for(const box of results.querySelectorAll('input')){
   box.checked=chosen.has(box.value);
   box.disabled=!!n&&byId.get(box.value).kind!==selected();
   box.closest('.dataRow').title=box.disabled?'Clear the selection to switch between time series and trench fields.':'';
  }
 }
 function toggle(item,on){
  if(on)chosen.add(item.id);else chosen.delete(item.id);
  selection();
 }
 function search(){
  const words=query.value.trim().toLowerCase().split(/\s+/);
  const period=q('dataAge').value,scope=q('dataScope').value;
  const [lo,hi=0]=period.split(',').map(Number);
  const visible=items.filter(d=>{
   const [place,young,old]=coverage(d);
   return (!period||young<=hi&&old>=lo)&&(!scope||scope===place);
  }).filter(d=>(kind==='all'||kind===d.kind)&&words.every(w=>d.keywords.includes(w)));
  q('matchCount').textContent=visible.length+' found';
  results.replaceChildren();
  let last='';
  for(const d of visible){
   const title=d.kind==='calendar'?d.group:(d.kind==='atlas'?'Atlas':'Series')+' · '+d.group;
   if(last!==title){
    results.append(node('h3',title));last=title;
    if(d.id.startsWith('region:'))results.append(node('p',workspace.area?
      workspace.area.region+' · '+workspace.area.ids.length+' modern profiles.':'All margins. Filter the atlas first to restrict the area.'));
   }
   const row=node('div'),label=node('label'),box=node('input'),text=node('span',d.label),link=node('a',d.source[0]+' ↗');
   row.className='dataRow';box.type='checkbox';box.value=d.id;
   box.onchange=()=>toggle(d,box.checked);
   text.append(' ',node('small',d.unit));label.append(box,text);
   const [place,,,info]=coverage(d);
   const detail=node('small',place+' · '+info);detail.className='coverage';text.append(detail);
   link.href=d.source[1]||d.source[2];link.target='_blank';link.rel='noopener';
   if(d.kind==='calendar'){
    const launch=button(d.label+' ↗',()=>plot([d.id]));
    launch.className='recordLink';launch.textContent=d.label;
    launch.append(' ',node('small',d.unit),' →',detail);row.append(launch,link);
   }else{
    row.append(label,link);
   }
   results.append(row);
  }
  if(!visible.length)results.append(node('p','No matches. Try “zircon”, “EQ”, “heat flow” or an author’s name.'));
  q('dataResults').scrollTop=0;selection();
 }
 function category(next){
  kind=next;
  for(const b of finder.querySelectorAll('[data-kind]'))b.setAttribute('aria-pressed',kind===b.dataset.kind);
  search();
 }
 for(const b of finder.querySelectorAll('[data-kind]'))b.onclick=()=>category(b.dataset.kind);
 q('dataScope').onchange=q('dataAge').onchange=query.oninput=search;
 q('clearFields').onclick=()=>{chosen.clear();search()};
 q('findData').onclick=()=>{
  q('dataScope').value=q('dataAge').value=query.value='';chosen.clear();category('all');finder.querySelector('.toolError').textContent='';
  finder.showModal();query.focus();
 };
 document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!q('history').hidden&&!document.querySelector('dialog[open]')&&
    !e.target.closest('input,textarea,select,[contenteditable]')){
   e.preventDefault();
   if(q('observatory').classList.contains('discovering'))navigate('history').then(()=>q('findData').click());
   else q('findData').click();
  }
 });
 async function plot(ids,append=false){
  await run(finder,async()=>{
   const target=byId.get(ids[0]).kind;
   if(target!=='time'){
    if(!survey())await navigate('trenches');
    else if(!panel.hidden)q('comparisonClose').click();
    const dock=await atlas();
    if(target==='calendar')await dock.calendar(ids[0]);
    else await dock.plot(ids);
   }else{
    let area;
    if(ids.some(id=>id.startsWith('region:'))){
     if(!q('trenchAtlas').hasAttribute('src'))await navigate('trenches');
     area=(await atlas()).area();
     if(!area.ids.length)throw Error('Select at least one trench profile first.');
    }
    await (await openChart()).plot(ids,append,area);
   }
   finder.close();
   if(target!=='time'&&innerWidth<=840)q('surveyDock').scrollIntoView({block:'start'});
  });
 }
 for(const [label,ids] of presets)q('starterPlots').querySelector('div').append(button(label,()=>plot(ids)));
 q('showFields').onclick=()=>plot([...chosen]);
 q('addFields').onclick=()=>plot([...chosen],true);

 // One named entry per view. Large datasets are never copied to browser storage.
 const lab=workspace.lab=installLab({q,navigate,workspace,atlas,series,plot,capture,restore,openChart,items});
 const prefix='sphere.explorer.view.v1.';
 const list=q('savedItems'),status=q('viewStatus'),name=q('viewName');
 async function capture(){
  const map=workspace.snapshot();
  const trench=q('trenchAtlas').hasAttribute('src')?(await atlas()).capture():null;
  const chart=panel.hidden?null:(await series()).capture();
  return {research:lab.capture(),version:1,name:name.value.trim(),date:Date.now(),map,trench,chart,survey:survey(),
   layout:panel.classList.contains('max')?'max':q('atlasLive').classList.contains('withSeries')?'split':'float'};
 }
 async function restore(s){
  if(!s.map||!['globe','map','both'].includes(s.map.mode)||!Number.isFinite(s.map.age)||!Array.isArray(s.map.layers))
   throw Error('This view is incompatible with the current Explorer.');
  if(!panel.hidden)q('comparisonClose').click();
  if(s.trench){
   if(!survey())await navigate('trenches',s.survey);
   await (await atlas()).restore(s.trench);
  }
  if(!s.survey&&survey())await navigate('history');
  await workspace.restore(s.map);lab.restore(s.research);
  if(s.chart){
   const api=await openChart();
   if(s.layout==='max'&&innerWidth>760)q('comparisonMax').click();
   else if(s.layout==='float'&&q('atlasLive').classList.contains('withSeries'))q('comparisonDock').click();
   if(!await api.restore(s.chart))throw Error('The chart could not be restored. Check the source data.');
  }
  views.close();window.scrollTo(0,0);
 }
 function showList(){
  list.replaceChildren();
  const saved=[];
  for(const key of Object.keys(localStorage).filter(k=>k.startsWith(prefix))){
   try{
    const s=JSON.parse(localStorage.getItem(key));
    if(s?.version===1&&typeof s.name==='string')saved.push({key,s});
   }catch{/* Ignore incomplete entries without affecting other saved views. */}
  }
  if(!saved.length)list.append(node('p','No views saved yet.'));
  for(const {key,s} of saved.sort((a,b)=>b.s.date-a.s.date)){
   const row=node('div'),info=node('div');
   row.className='savedRow';
   const desc=s.survey?s.trench?.label:'Earth history · '+s.map?.age+' Ma';
   info.append(node('strong',s.name),node('small',desc+(s.chart?' · '+s.chart.series.length+' series':'')+' · '+new Date(s.date).toLocaleDateString()));
   const remove=button('Delete',()=>{
    if(remove.textContent==='Delete'){remove.textContent='Confirm delete';return}
    localStorage.removeItem(key);showList();status.textContent='View deleted.';
   });
   remove.onblur=()=>{remove.textContent='Delete'};
   row.append(info,button('Open',()=>run(views,()=>restore(s))),remove);list.append(row);
  }
 }
 q('savedViews').onclick=()=>{
  views.querySelector('.toolError').textContent='';name.value='';status.textContent='';
  views.showModal();
  try{showList()}catch{status.textContent='Browser storage is unavailable.'}
 };
 q('storeView').onsubmit=e=>{
  e.preventDefault();
  run(views,async()=>{
   const label=name.value.trim();
   if(!label)throw Error('Give this view a name.');
   const key=prefix+label.toLowerCase();
   if(localStorage.getItem(key)!==null)throw Error('That name is already in use. Choose a different name.');
   const view=await capture();
   try{localStorage.setItem(key,JSON.stringify(view))}catch{throw Error('Could not save. Check the available browser storage.')}
   name.value='';showList();list.scrollTop=0;status.textContent='Saved “'+label+'” in this browser.';
  });
 };
}
