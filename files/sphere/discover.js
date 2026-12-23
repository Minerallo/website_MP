// A guided visit uses the same frames, camera and clock as the analysis workspace.
// Only base-map settings go in a share link. Local datasets stay in Saved views.
function createEarthGuide(q,workspace,navigate){
 let tracks,drawSites,requested=false;
 function siteOverlay(t){
  if(!requested){
   requested=true;
   import('./atlantic.js').then(async module=>{
    tracks=await module.atlanticSites();
    drawSites=module.drawSites;
    if(active&&story?.id==='atlantic')update(map().frame(workspace.snapshot().age));
    workspace.repaint();
   }).catch(()=>{
    q('atlanticPins').disabled=true;
    q('atlanticPins').textContent='Site rotations unavailable';
    if(active&&story?.id==='atlantic')update(map().frame(workspace.snapshot().age));
   });
  }
  const pair=tracks?.get(t);
  if(pair)return (ctx,project)=>drawSites(ctx,project,pair);
 }
 const stories=[
  {id:'atlantic',series:['atlantic'],range:[260,0],name:'Continents',title:'Was the Atlantic always here?',
   text:'Find Brazil and Angola on opposite sides of the ocean. Press play to travel back to Pangaea and watch the Atlantic open.',
   views:[['Today',0,-32,-8],['100 million years ago',100,-17,-10],['Pangaea',250,-8,-23]],
   layers:[false,true,false,false,false,false,true,true,true,true,true],
   fact:f=>{
    const t=f.a[0],pair=tracks?.get(t);
    if(!pair)return [km(f.a[3]),'of spreading ridges worldwide','Turquoise lines mark ridges where new ocean floor forms.'];
    return [(Math.round(pair.km/10)*10).toLocaleString('en-US')+' km','between the two marked sites',
     t===0?'The turquoise line marks the Mid-Atlantic Ridge, where new ocean floor forms. The distance includes land on both sides.':
     t===250?'The two dots are on land. Even when the continents were joined, these sites were over a thousand kilometres apart.':
     'The dots follow two places on moving plates. The distance between them includes land. Pale areas show continental crust, including submerged margins.'];
   },
   target:'rms-ratio',link:'Compare plate speeds'},
  {id:'rocks',series:['19','7'],range:[540,0],name:'Ancient forests',title:'Where did forests leave coal?',
   text:'Each gold dot marks a coal deposit. Coal can preserve traces of ancient swamps. Rotate the globe to see how close the dots lie to the dashed equator.',
   views:[['310 million years ago',310,24,4],['100 million years ago',100,-25,32],['50 million years ago',50,25,32]],
   layers:[false,false,false,false,false,true,true,false,false,false],
   fact:f=>f.interval?[String(f.points[0].length/2),'mapped coal records · '+f.interval.join('–')+' million years ago',
    'Select a dot to see its location. The count depends on which rocks survived and where people looked. It cannot tell us the size of the forests.']:
    ['—','No coal records for this age','Try 310 million years ago. This collection only covers part of Earth’s history. A gap in the record does not imply an absence of forests.'],
   target:'climate',link:'Compare rocks and climate'},
  {id:'ice',series:['7','1'],range:[730,620],name:'Snowball Earth',title:'What if ice reached the equator?',
   text:'Earth went through two extreme ice ages. Compare the positions of the continents during each one and in the warmer interval between them.',
   views:[['First ice age',700,108,-30],['In between',655,108,-30],['Second ice age',637,108,-30]],
   layers:[false,false,false,false,false,false,true,true,true,true],
   fact:f=>[f.a[7].toFixed(1)+'%','of continental crust in the tropics',
    'The dashed line is the equator. This globe shows where the continents may have been. Open the ice illustration to see what a frozen Earth might have looked like.'],
   target:'snowball',link:'See the ice illustration'},
  {id:'trenches',series:['2','24'],range:[1000,0],name:'Ocean trenches',title:'Where does the ocean floor go?',
   text:'Follow the orange lines around the Pacific. At these boundaries, one plate sinks beneath another, forming a deep trench. The triangles point towards the upper plate.',
   views:[['Peru–Chile',0,-71.35,-22.76],['Japan',0,143.94,38.18],['Tonga',0,-173.5,-20.2]],
   layers:[true,false,false,true,false,false,true,true,true,true],
   fact:f=>[km(f.a[2]),'of subduction zones worldwide',
    f.a[0]?'The boundaries move through time. Pick a named trench to return to its position today.':
    'Switch between trenches, then look beneath the one you chose. How does a sinking plate carry sediment into Earth?'],
   target:'profile',link:'Look beneath the trench'}
 ];
 const km=x=>(Math.round(x/100)*100).toLocaleString('en-US')+' km';
 const plain=t=>t?t.toLocaleString('en-US')+' million years ago':'Today';
 const isGuide=h=>!h||h==='discover'||stories.some(s=>h==='discover/'+s.id);
 const follows=e=>!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&e.button===0;
 const mode=q('observatory'),map=()=>workspace.mapView;
 let active=false,story,scene,tools,previous,returnTo='',transfer=false,lastStory='discover',resume=null;
 const chapters=stories.map(s=>{
  const a=document.createElement('a');
  a.href='#discover/'+s.id;a.textContent=s.name;
  a.onclick=e=>{if(follows(e)){e.preventDefault();navigate(a.hash.slice(1))}};
  q('chapters').append(a);return a;
 });
 let pausedChart=null;
 function layout(hash){
  const directory=hash==='tools';
  if(!active&&!mode.classList.contains('directoryOpen')&&(isGuide(hash)||directory)&&q('comparison')){
   const panel=q('comparison');
   pausedChart=panel.hidden?(!q('reopenComparison').hidden?'minimised':null):
    panel.classList.contains('max')?'max':q('atlasLive').classList.contains('withSeries')?'split':'float';
  }
  active=isGuide(hash);
  mode.classList.toggle('discovering',active);
  mode.classList.toggle('directoryOpen',directory);
  q('toTools').setAttribute('aria-current',directory?'page':'false');
  for(const id of ['journey','rotateGuide','storyTime'])q(id).hidden=!active;
  q('earth').setAttribute('aria-describedby',active?'rotateGuide':'hint');
  q('toDiscover').setAttribute('aria-current',active?'page':'false');
  q('toResearch').setAttribute('aria-current',active||directory?'false':'page');
  if(!active&&!directory){
   returnTo=hash.startsWith('map/')?'history':hash;
   q('toDiscover').href='#'+lastStory;
  }
  if(directory)q('toDiscover').href='#'+lastStory;
  if(active||directory)q('toResearch').href='#'+(returnTo||'history');
 }
 for(const id of ['toResearch','toDiscover']){
  const a=q(id);
  a.onclick=e=>{
   if(!follows(e))return;
   e.preventDefault();
   if(a.getAttribute('aria-current')==='page')return;
   const chart=id==='toResearch'&&pausedChart;
   navigate(a.hash.slice(1),true,e.detail===0).then(()=>{
    if(!chart||active||!q('comparison').hidden)return;
    const restore=q('reopenComparison');
    if(chart==='minimised'){restore.hidden=false;return}
    restore.click();
    if(chart==='max')q('comparisonMax').click();
    else if(!q('comparisonDock').hidden&&q('atlasLive').classList.contains('withSeries')!==(chart==='split'))q('comparisonDock').click();
   });
  };
 }
 function choose(i){
  scene=i;
  const [,age,lon,lat]=story.views[i];
  workspace.restore({age,mode:'globe',manual:true,centre:{lon,lat},layers:story.layers});
  update(map().frame(age));
 }
 function enter(hash){
  const next=stories.find(s=>hash==='discover/'+s.id)||stories[0];
  if(!story&&returnTo)previous=workspace.snapshot();
  q('ticks').firstElementChild.textContent='1,000';
  q('ticks').setAttribute('aria-label','Millions of years ago');
  q('scenes').setAttribute('aria-label',next.id==='trenches'?'Choose a present-day trench':'Compare moments in time');
  story=next;
  lastStory='discover/'+story.id;
  const n=stories.indexOf(story);
  chapters.forEach((a,i)=>a.setAttribute('aria-current',i===n?'step':'false'));
  q('storyNumber').textContent='Guided exploration  /  0'+(n+1);
  q('storyTitle').textContent=story.title;
  q('storyText').textContent=story.text;
  q('recordSource').textContent=story.id==='rocks'?' · Coal records from Boucot et al. (2013)':'';
  q('storyMap').textContent=story.id==='atlantic'?'Plot the distance →':'Plot these data →';
  q('goDeeper').href='#'+story.target;q('goDeeper').textContent=story.link+' →';
  q('scenes').replaceChildren(...story.views.map(([name,t],i)=>{
   const b=document.createElement('button');b.textContent=name;
   b.title=story.id==='trenches'?name+' Trench today':plain(t);
   b.onclick=()=>choose(i);return b;
  }));
  if(resume?.id===story.id&&hash===lastStory){
   scene=resume.scene;workspace.restore(resume.map);
  }else choose(0);
  resume=null;
  q('earth').style.cursor='';
 }
 function leave(hash){
  if(!story)return;
  tools.stop();
  const current=workspace.snapshot();
  resume={id:story.id,map:current,scene};
  story=null;
  // Switching back resumes the research workspace. A story's analysis link
  // explicitly carries the selected reconstruction into that workspace.
  const restoring=previous&&!transfer;
  if(restoring)workspace.restore(previous);
  else if(!transfer&&hash==='history'){
   workspace.restore({...current,mode:'both',layers:[true,true,true,true,true,false,true,true,true,true,!!current.layers[10]]});
  }
  previous=null;transfer=false;
  q('ticks').removeAttribute('aria-label');
  return !!restoring;
 }
 function update(f){
  const t=f.a[0];
  notice('');
  if(document.activeElement!==q('setMa'))q('setMa').value=t;
  if(!active||!story)return;
  q('storyTime').textContent=plain(t);
  q('ticks').firstElementChild.textContent='1,000';
  q('geotime').setAttribute('aria-valuetext',plain(t));
  if(story.id==='atlantic'){
   q('storyText').textContent=t===0?story.text:t===250?
    'The two sites are now neighbours on the supercontinent Pangaea. Press play and watch the gap grow between them.':
    'Compare the continents at three moments in time. Can you trace the edges of South America and Africa as the ocean opens between them?';
  }
  q('scenes').querySelectorAll('button').forEach((b,i)=>{
   b.setAttribute('aria-pressed',story.views[i][1]===t&&(story.id!=='trenches'||i===scene));
  });
  const [value,label,note]=story.fact(f);
  q('factValue').textContent=value;q('factLabel').textContent=label;
  q('observation').textContent=note;
  moved(workspace.snapshot().centre);
 }
 function moved(centre){
  if(!active||!story)return;
  q('storyMap').href='#'+linkHash({...workspace.snapshot(),centre});
 }
 q('storyReset').onclick=()=>choose(scene);
 q('storyMap').onclick=async e=>{
  if(!follows(e))return;
  e.preventDefault();
  transfer=true;
  const {range}=story;
  const series=story.id==='atlantic'&&!tracks?['3','2']:story.series;
  const s=workspace.snapshot();
  await navigate(linkHash(s),true,true);
  if(!workspace.plotStory)return notice('The plot could not load. Please reload to try again.');
  try{
   await workspace.plotStory(series,[Math.min(1000,Math.max(range[0],s.age+10)),Math.max(0,Math.min(range[1],s.age-10))]);
  }catch(err){notice(err.message)}
 };
 q('goDeeper').onclick=async e=>{
  if(!follows(e))return;
  e.preventDefault();
  transfer=true;
  if(story.id==='trenches'){
   const [,,lon,lat]=story.views[scene];
   await map().section({lon,lat});
   q('profile').scrollIntoView({block:'nearest'});
   q('closeCut').focus({preventScroll:true});
  }else{
   if(story.id==='ice')tools.ice(workspace.snapshot().age<=645?637:700);
   navigate(story.target,true,true);
  }
 };
 function linkHash(s){
  const {lon,lat}=s.centre;
  return ['map',s.age,lon.toFixed(3),lat.toFixed(3),s.mode,s.layers.map(Number).join(''),+s.focus,s.floor?s.floorLayer:'off'].join('/');
 }
 function fromLink(hash){
  const [,a,x,y,view,bits,zoom,bed]=hash.split('/');
  if(!/^\d{1,4}$/.test(a)||+a>1000||!x||!y||!(Math.abs(+x)<=180&&Math.abs(+y)<=90)||
     !['globe','map','both'].includes(view)||!/^[01]{10,11}$/.test(bits)||!/^([01])$/.test(zoom)||
     !/^(off|[012])$/.test(bed)||(+zoom&&(+a<620||+a>730))||(bed!=='off'&&+a!==0)){
   notice('Invalid map link. Use the timeline to choose an age.');return;
  }
  workspace.restore({age:+a,mode:view,manual:true,centre:{lon:+x,lat:+y},layers:[...bits].map(Number),focus:!!+zoom,floor:bed!=='off',floorLayer:+bed});
 }
 const notice=text=>q('mapNotice').textContent=text;
 q('mapActions').onsubmit=e=>{
  e.preventDefault();
  const t=q('setMa').valueAsNumber;
  if(!Number.isFinite(t)||t<0||t>1000)return;
  const s=workspace.snapshot();
  if(s.focus&&(t<620||t>730))tools.zoom(false,t);
  else{tools.stop();tools.set(t)}
  const a=workspace.snapshot().age;
  q('setMa').value=a;
  notice(a!==t?'Closest available age · '+a+' Ma':'');
 };
 q('setMa').onblur=()=>{if(!q('setMa').value)q('setMa').value=workspace.snapshot().age};
 q('mapLink').onclick=async()=>{
  tools.stop();
  const url=new URL(location.href);
  url.search='';url.hash=linkHash(workspace.snapshot());
  try{await navigator.clipboard.writeText(url.href);notice('Map link copied. Use Saved views for plots, sections and local data.')}
  catch{
   const input=document.createElement('input');input.readOnly=true;input.value=url.href;
   input.setAttribute('aria-label','Map link');q('mapNotice').replaceChildren(input);input.select();
  }
 };
 q('mapCsv').onclick=()=>{tools.stop();q('trenchCsv').click()};
 function replayAtlantic(){
  if(story?.id!=='atlantic')return false;
  scene=2;map().aim(-8,-23);
  return true;
 }
 return {layout,enter,leave,update,moved,fromLink,replayAtlantic,siteOverlay,bind:api=>{tools=api},get active(){return active}};
}
