// One persistent atlas supplies both Earth projections and the time-series comparator.
function createEarthWorkspace(q, navigate) {
 let api;
 const host=q('history'), frame=q('trenchAtlas');
 const margin=q('surveyMargin'), profile=q('surveyProfile'), flat=q('historyMap');
 const hits=new Map();
 // The hover ring is a lightweight overlay: no redraw of topography and no camera motion.
 const rings=new Map();
 let mapKey=null;
 function preview(key){
  for(const [canvas,targets] of hits){
   let ring=rings.get(canvas);
   if(!ring){
    ring=document.createElement('span');ring.className='profilePreview';ring.hidden=true;
    ring.setAttribute('aria-hidden','true');canvas.after(ring);rings.set(canvas,ring);
   }
   const target=key&&targets.find(({p})=>(p.key||p.id)===key);
   ring.hidden=!target;
   if(target){
    ring.style.left=target.x*100+'%';ring.style.top=target.y*100+'%';
   }
  }
 }
 function hoverPlot(key){
  if(key===mapKey)return;
  mapKey=key;send('atlas-hover',{key});
 }
 for(const target of [flat,q('earth')]){
  for(const event of ['pointerleave','pointerdown','blur'])target.addEventListener(event,()=>hoverPlot(null));
 }
 let state, view, pendingSite, start, bounds, drawing=false, skipClick=false,copyTimer,age=0;
 const initialView=new URLSearchParams(location.search).get('projection');
 function epoch(value){
  age=value;api.lab?.trackStatus(value);
  const frame=q('comparisonFrame');
  if(frame?.hasAttribute('src'))frame.contentWindow.postMessage({type:'earth-age',age:host.classList.contains('survey')?null:age},location.origin);
 }
 const send=(type,data={})=>frame.contentWindow.postMessage({type,...data},location.origin);
 function syncSeries(){
  const timeline=q('comparisonFrame');
  if(state && timeline?.hasAttribute('src'))timeline.contentWindow.postMessage({
   type:'atlas-selection',ids:state.points.map(p=>p.id),box:state.box,region:state.region
  },location.origin);
 }
 function open(active){
  preview(null);hoverPlot(null);
  host.classList.toggle('survey',active);api.lab?.trackStatus(age);
  q('surveyDock').hidden=q('surveyBar').hidden=q('surveyFields').hidden=q('profileReadout').hidden=!active;
  if(active && !frame.hasAttribute('src')){
   const query=new URLSearchParams(location.search);
   const shared=query.has('atlas');
   const options=shared?new URLSearchParams(query.get('atlas')):new URLSearchParams('viewPlot=compare&pairX=fill&pairY=depth&mapSize=depth');
   options.set('embed','1');options.set('workspace','1');options.delete('comparator');
   frame.src='msca_sphere_trenches.html?'+options;
  }else if(active&&state&&host.classList.contains('plotOnly'))send('atlas-resume');
  if(!active){api.lab?.cancel();if(drawing)setDraw(false);if(state)send('atlas-pause')}
 }
 function locate(point){
  if(point && view && host.classList.contains('survey'))view.aim(point.lon,point.lat);
 }
 function showSection(){
  if(!view||!state?.current)return;
  view.section(state.located||state.points.find(p=>p.id===state.current));
 }
 // The embedded atlas owns the fields, units, grouping, filters and link state.
 const displayControls={mapColour:q('surveyColour'),mapSize:q('surveySize'),mapRegion:q('surveyModel'),mapQuakes:q('surveyEvents')};
 for(const [key,input] of Object.entries(displayControls)){
  input.onchange=()=>send('atlas-display',{key,value:input.type==='checkbox'?input.checked:input.value});
 }
 function updateDisplay(display,initial){
  if(initial){
   const examples=q('surveyExample'),source=frame.contentDocument.getElementById('quickPair');
   examples.replaceChildren(...Array.from(source.children,child=>child.cloneNode(true)));
   examples.disabled=false;
  }
  for(const [key,input] of Object.entries(displayControls)){
   if(initial){
    if(input.type!=='checkbox'){
     const original=frame.contentDocument.getElementById(key);
     input.replaceChildren(...Array.from(original.children,child=>child.cloneNode(true)));
     if(key==='mapRegion')input.options[0].text='Regional model · off';
    }
    input.disabled=false;
   }
   if(input.type==='checkbox')input.checked=display[key];
   else{
    input.value=display[key];
    input.title=input.selectedOptions[0]?.text||'';
   }
  }
  const example=q('surveyExample');
  example.value=display.example;
  example.title=example.selectedOptions[0]?.text||'Choose a graph';
  const plot=q('surveyPlot');
  plot.disabled=false;
  const pair=display.plotPair;
  plot.textContent=pair?'Plot pair':'Distribution';
  plot.title=pair?'Plot colour against size for the selected profiles':'Count profiles in each colour class';
 }
 function update(next){
  const previous=state;
  state=next;
  if(!previous){
   for(const name of state.margins)margin.add(new Option(name,name));
   margin.disabled=false;
  }
  updateDisplay(state.display,!previous);
  margin.value=state.margin;
  const points=state.points, selected=points.find(p=>p.id===state.current);
  if(!previous || points.length!==previous.points.length || points.some((p,i)=>p.id!==previous.points[i].id)){
   profile.replaceChildren(...points.map(p=>new Option(p.margin+' · '+p.id,p.id)));
  }
  profile.value=state.current||'';
  profile.disabled=q('surveyDetails').disabled=q('surveySection').disabled=!selected;
  profile.setAttribute('aria-label',state.located?'Nearest profile':'Selected profile');
  q('surveyDetails').textContent=state.located?'Nearest profile':'Details';
  q('surveyCount').textContent=points.length+(points.length===1?' profile':' profiles')+(state.box?' in area':'');
  q('surveyInfo').textContent=state.located?(state.located.tip||state.located.label)+' · '+state.located.lat.toFixed(2)+'°, '+state.located.lon.toFixed(2)+'°':selected?selected.summary:'No matching profiles. Clear filters or change the area.';
  api.lab?.updateLinks();
  q('surveyKey').replaceChildren();
  for(const line of state.legends){
   const row=document.createElement('div'), title=document.createElement('b');
   title.textContent=line.title;row.append(title);
   for(const item of line.items){
    const span=document.createElement('span'),dot=document.createElement('i');
    dot.style.background=item.color;
    if(item.square||item.diamond)dot.style.borderRadius=0;
    if(item.diamond)dot.style.transform='rotate(45deg)';
    if(item.radius)dot.style.width=dot.style.height=2*item.radius+'px';
    span.append(dot,item.label);row.append(span);
   }
   q('surveyKey').append(row);
  }
  q('atlasStandalone').href=state.url;
  q('copySurvey').disabled=false;
  if(pendingSite){send('atlas-nearest',pendingSite);pendingSite=null}
  else if(state.located){
   if(state.located.key!==previous?.located?.key)locate(state.located);
  }
  else if(selected && (previous?.located||previous?.current!==state.current || previous?.margin!==state.margin))locate(selected);
  if(host.classList.contains('survey'))view?.repaint();
  syncSeries();
 }
 window.addEventListener('message',e=>{
  if(e.origin!==location.origin)return;
  const msg=e.data;
  if(e.source===q('comparisonFrame')?.contentWindow){
   if(msg?.type==='series-ready'){syncSeries();epoch(age)}
   if(msg?.type==='series-seek'&&Number.isFinite(msg.age)&&!host.hidden&&!host.classList.contains('survey'))view?.seek(msg.age);
   if(msg?.type==='explorer-atlas'||msg?.type==='explorer-age'){
    const split=q('atlasLive').classList.contains('withSeries');
    q('comparisonMin').click();
    if(msg.type==='explorer-atlas')navigate('trenches');
    else if(Number.isFinite(msg.age))navigate('history').then(()=>{
     view?.seek(msg.age);
     if(split)q('surveySeries').click();
    });
   }
   return;
  }
  if(e.source!==frame.contentWindow)return;
  switch(msg?.type){
   case 'atlas-state': update(msg);break;
   case 'atlas-restore-end': send('atlas-restored');break;
   case 'chart-hover': preview(msg.key);break;
   case 'atlas-wide': host.classList.toggle('plotOnly',msg.wide);break;
   case 'atlas-section': showSection();break;
   case 'atlas-series': q('surveySeries').click();break;
   case 'atlas-page': navigate(msg.page);break;
   case 'atlas-error': q('surveyCount').textContent='Catalogue unavailable';break;
  }
 });
 q('copySurvey').onclick=async()=>{
  const link=new URL(location.href);
  link.search='';link.hash='trenches';
  link.searchParams.set('atlas',new URL(state.url).searchParams.toString());
  link.searchParams.set('projection',q('experience').dataset.view);
  try{
   await navigator.clipboard.writeText(link.href);
   q('copySurvey').textContent='Link copied';
   clearTimeout(copyTimer);copyTimer=setTimeout(()=>q('copySurvey').textContent='Copy view link',1900);
  }catch{window.prompt('Copy this Explorer link',link.href)}
 };
 margin.onchange=()=>send('atlas-margin',{margin:margin.value});
 profile.onchange=()=>send('atlas-pick',{id:profile.value});
 q('surveyReset').onclick=()=>{setDraw(false);send('atlas-reset')};
 q('surveySection').onclick=showSection;
 function openPanel(type,data){
  if(q('atlasLive').classList.contains('withSeries'))q('comparisonClose').click();
  send(type,data);
  if(innerWidth<=840)q('surveyDock').scrollIntoView({block:'start'});
 }
 q('surveyExample').onchange=e=>{
  if(e.target.value)openPanel('atlas-example',{pair:e.target.value});
 };
 q('surveyPlot').onclick=()=>openPanel('atlas-plot-fields');
 q('surveyDetails').onclick=()=>openPanel('atlas-details');
 q('jumpPlot').onclick=()=>openPanel('atlas-plot');
 q('jumpMap').onclick=()=>q('surveyBar').scrollIntoView({block:'start'});
 q('nearAtlas').onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  const p=new URL(e.currentTarget.href).searchParams;
  if(p.has('lon'))pendingSite={lon:+p.get('lon'),lat:+p.get('lat')};
  navigate('trenches');
  if(state && pendingSite){send('atlas-nearest',pendingSite);pendingSite=null}
 };
 // All hit targets are calculated in the drawing projection, including the limb test.
 function draw(ctx,project){
  const canvas=ctx.canvas, w=canvas.width,h=canvas.height, scale=w/canvas.clientWidth;
  const targets=[];
  hits.set(canvas,targets);
  if(!state)return;
  ctx.save();
  const area=bounds||state.box;
  if(area){
   const [west,east,south,north]=area;
   ctx.beginPath();
   for(const [a,b] of west>east?[[west,180],[-180,east]]:[[west,east]]){
    for(const [x1,y1,x2,y2] of [[a,north,b,north],[b,north,b,south],[b,south,a,south],[a,south,a,north]]){
     let pen=false;
     const steps=Math.ceil(Math.max(Math.abs(x1-x2),Math.abs(y1-y2)))||1;
     for(let i=0;i<=steps;i++){
      const [x,y,z]=project(x1+(x2-x1)*i/steps,y1+(y2-y1)*i/steps);
      if(z<0){pen=false;continue}
      if(pen)ctx.lineTo(x,y);else ctx.moveTo(x,y);
      pen=true;
     }
    }
   }
   ctx.strokeStyle='#fff6b3';ctx.lineWidth=scale*1.6;ctx.stroke();
  }
  for(const p of state.events){
   const [x,y,z]=project(p.lon,p.lat);if(z<0)continue;
   targets.push({x:x/w,y:y/h,p});
   ctx.beginPath();ctx.arc(x,y,Math.max(.9,p.mag-3.6)*scale,0,Math.PI*2);ctx.fillStyle='#ff75b5c9';ctx.fill();
  }
  let active;
  for(const p of state.points){
   const [x,y,z]=project(p.lon,p.lat);if(z<0)continue;
   targets.push({x:x/w,y:y/h,p});
   if(p.id===state.current)active=[x,y,p];
   ctx.beginPath();
   if(p.missing)ctx.rect(x-3*scale,y-3*scale,6*scale,6*scale);
   else ctx.arc(x,y,p.radius*scale,0,Math.PI*2);
   ctx.fillStyle=p.hollow?'#071520':p.color;ctx.fill();
   ctx.strokeStyle=p.hollow?p.color:'#041626';ctx.lineWidth=(p.hollow?1.6:.85)*scale;ctx.stroke();
  }
  for(const p of state.sections){
   const [x,y,z]=project(p.lon,p.lat);if(z<0)continue;
   targets.push({x:x/w,y:y/h,p});
   ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);ctx.lineWidth=2*scale;
   ctx.strokeStyle=p.color;ctx.strokeRect(-5*scale,-5*scale,10*scale,10*scale);ctx.restore();
  }
  if(state.located){
   const [x,y,z]=project(state.located.lon,state.located.lat);
   active=z<0?null:[x,y,{radius:5}];
   if(active){ctx.beginPath();ctx.arc(x,y,4*scale,0,Math.PI*2);ctx.fillStyle='#fff3a9';ctx.fill()}
  }
  if(active){
   const [x,y,p]=active;
   ctx.beginPath();ctx.arc(x,y,(p.radius+4)*scale,0,Math.PI*2);
   ctx.lineWidth=4*scale;ctx.strokeStyle='#041626';ctx.stroke();
   ctx.lineWidth=2*scale;ctx.strokeStyle='white';ctx.stroke();
  }
  ctx.restore();api.lab?.overlay(ctx,project,0);
 }
 function hit(target,event){
  const rect=target.getBoundingClientRect();
  let best=event.pointerType==='touch'?14:9,point;
  for(const {x,y,p} of hits.get(target)||[]){
   const d=Math.hypot(x*rect.width+rect.left-event.clientX,y*rect.height+rect.top-event.clientY);
   if(d<best && (!p.key || d<=(event.pointerType==='touch'?11:p.mag?4:7))){best=d;point=p}
  }
  return point;
 }
 function position(target,event){
  const r=target.getBoundingClientRect();
  return (target===flat?view.invert:view.invertGlobe)((event.clientX-r.left)/r.width,(event.clientY-r.top)/r.height);
 }
 function pick(target,event){
  if(api.lab?.drawing){
   const p=position(target,event);if(p)api.lab.pick(p);return true;
  }
  if(drawing)return true;
  const p=hit(target,event);
  if(!p)return false;
  if(p.key)send('atlas-location',{key:p.key});
  else send('atlas-pick',{id:p.id,filter:true});
  return true;
 }
 function hover(target,e){
  if(api.lab?.drawing){api.lab.move(position(target,e));return}
  const p=e.buttons||drawing?null:hit(target,e);
  hoverPlot(p?.key||p?.id||null);
  target.style.cursor=p?'pointer':'';
  q('arcTip').hidden=!p;
  if(p)q('arcTip').textContent=p.tip;
 }
 function coords(e){
  const r=flat.getBoundingClientRect();
  return view.invert((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
 }
 function setDraw(on){
  drawing=on;start=bounds=null;
  q('surveyDraw').setAttribute('aria-pressed',on);
  q('surveyDraw').textContent=on?'Cancel drawing':'Draw area';
  flat.style.touchAction=on?'none':'';
  if(on)view?.map();
  view?.repaint();
 }
 q('surveyDraw').onclick=()=>setDraw(!drawing);
 flat.addEventListener('pointerdown',e=>{
  skipClick=false;
  if(!drawing||e.button!==0)return;
  start=coords(e);if(start)flat.setPointerCapture(e.pointerId);
 });
 flat.addEventListener('pointermove',e=>{
  if(!start)return;
  const pos=coords(e);if(!pos)return;
  const [x,y]=pos,[a,b]=start;
  bounds=[Math.min(x,a),Math.max(x,a),Math.min(y,b),Math.max(y,b)].map(n=>+n.toFixed(2));
  view.repaint();
 });
 flat.addEventListener('pointerup',()=>{
  if(!start)return;
  if(bounds&&bounds[0]!==bounds[1]&&bounds[2]!==bounds[3]){
   skipClick=true;send('atlas-box',{box:bounds});setDraw(false);
  }else start=bounds=null;
 });
 flat.addEventListener('pointercancel',()=>setDraw(false));
 flat.addEventListener('click',e=>{if(drawing||skipClick)e.stopImmediatePropagation();skipClick=false},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drawing)setDraw(false)});
 return api={open,draw,hover,pick,epoch,
  repaint:()=>view?.repaint(),arc:p=>view?.arc(p),get mapView(){return view},get atlasState(){return state},projection:['globe','both','map'].includes(initialView)?initialView:null,
  snapshot:()=>view.snapshot(),restore:s=>view.restore(s),
  get area(){return state&&{ids:state.points.map(p=>p.id),box:state.box,region:state.region}},
  connect(api){view=api},get selection(){return state?.located||state?.points.find(p=>p.id===state.current)},
  cancelDraw(){if(drawing)setDraw(false)}};
}
