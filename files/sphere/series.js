import {atlanticSites} from './atlantic.js';
import {timeStats,fit} from './statistics.js';
import {timelineSVG,graphSVG} from './figures.js';
import {motion,sample,data} from './trench-motion.js';
import {association} from './associations.js';
const $=id=>document.getElementById(id);
import {model,seriesGroups,quantities} from './explorer-data.js';
const palette=['#62e3cf','#ffab74','#a7b0ff','#ffd56a','#ef91cc','#68baff','#b1dd79','#e87883'];
const catalogue=[],active=new Map();
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
const sd=a=>{const m=mean(a);return Math.sqrt(mean(a.map(v=>(v-m)**2)))};
const valid=Number.isFinite,fmt=v=>valid(v)?v.toLocaleString('en',{maximumSignificantDigits:5}):'—';
let globeAge=null,beside=false;
let old=1000,young=0,width=10,bins=[],lines=[],cursor=-1,drag=null,tab='stats';
const canvas=$('plot'),ctx=canvas.getContext('2d');
const tell=s=>$('notice').textContent=s;
async function load(){
 const read=async file=>{const res=await fetch(new URL(file,import.meta.url));if(!res.ok)throw Error(file);return res};
 const [csv,history]=await Promise.all([read('SPHERE-timeseries.csv').then(r=>r.text()),read('earth-history.json').then(r=>r.json())]);
 const [header,...records]=csv.trim().split(/\r?\n/).map(row=>row.split(','));
 if(header.length!==30||records.some(r=>r.length!==header.length)||history.length!==7)throw Error('Unexpected data layout');
 // Missing optional rotations must not prevent loading the other series.
 const sites=await atlanticSites().catch(()=>null);
 function group(name,source,items){
  for(const [id,label,unit] of items){
   if(id==='atlantic'){
    if(sites)catalogue.push({id,label,unit,name,source,span:'1,000–0 Ma',
     points:Array.from(sites,([t,pair])=>[t,pair.km]).filter(([t])=>t%5===0)});
    continue;
   }
   const extra=typeof id==='string';
   // Use the regular 5 Myr subset so the denser Cryogenian sampling cannot dominate.
   const points=(extra?history[+id.slice(1)]:records.filter(r=>r[id]!=='').map(r=>[+r[0],+r[id]])).filter(([t,v])=>t%5===0&&valid(v));
   const ages=points.map(p=>p[0]);
   const span=(Math.max(...ages)+(id==='h4'?10:0))+'–'+Math.min(...ages)+' Ma';
   catalogue.push({id:String(id),label,unit,name,source,points,span,extra});
  }
 }
 for(const args of seriesGroups)group(...args);
 const params=new URLSearchParams(location.search);
 const ids=params.get('series')?.split(',')||['h4','1','h0'];
 for(const id of ids)if(catalogue.some(s=>s.id===id))add(id);
 if(params.has('old')&&params.has('young'))setRange(+params.get('old'),+params.get('young'));
 $('total').textContent=catalogue.length+' series';
 buildList();refresh();$('sets').disabled=false;$('openAtlas').disabled=false;
 window.addEventListener('message',e=>{
  if(e.source!==parent||e.origin!==location.origin||e.data?.type!=='compare')return;
  const p=new URLSearchParams(e.data.query);
  for(const id of (p.get('series')||'').split(','))if(catalogue.some(s=>s.id===id))add(id);
  if(p.has('old')&&p.has('young'))setRange(+p.get('old'),+p.get('young'));
  refresh();
 });
 if(linked){
  window.explorerSeries={capture:()=>active.size?verify(captureSet()):null,restore:restoreSet,plot:plotSeries,vector:()=>$('vector').click(),
    async siteHistory(curves,metric){
     const entries=curves.map(({name,label,points})=>{
      const spec={name:name.slice(0,120),label:label.slice(0,80),points,metric};
      const known=catalogue.find(s=>s.site&&s.local.name===spec.name&&s.local.metric===metric&&JSON.stringify(s.points)===JSON.stringify(points));
      return known?.local??{id:'user-'+crypto.randomUUID(),...spec};
     });
     entries.forEach(registerLocal);
     await plotSeries(entries.map(r=>r.id),false);
     const last=Math.max(...entries.flatMap(r=>r.points.map(p=>p[0])));
     setRange(Math.min(1000,last+5),0);$('scale').value='raw';refresh();
    },
    async localCurve(name,label,points,key){
     const spec={id:'user-'+crypto.randomUUID(),name:name.slice(0,120),label,points};
     registerLocal(spec);
     if(key)await plotSeries([spec.id,key],false);
     else await plotSeries([spec.id],true);
     const ages=points.map(p=>p[0]);
     if(key||!points.some(([t])=>t>=young&&t<old))setRange(Math.min(1000,Math.max(...ages)+1),Math.min(...ages));
     refresh();
    },
    range(a,b){setRange(a,b);refresh()},
    async platePair({sub,over}){
     const keys=[];
     for(const key of ['speed','length','sub','over']){
      const spec={id:'atlas-'+crypto.randomUUID(),key,pair:[sub,over]};
      await register(spec);if(catalogue.find(l=>l.id===spec.id)?.points.length)keys.push(spec.id);
     }
     if(!keys.length)throw Error('No resolved time series for this pair.');
     await plotSeries([keys[0],'15',...keys.slice(1)],false);
     const oldest=Math.max(...catalogue.find(l=>l.id===keys[0]).points.map(p=>p[0]));
     setRange(Math.max(10,oldest+5),0);refresh();
    },
    references:()=>lines.map(l=>l.source.join(' ')),analysePair(){ $('tabs').querySelector('[data-tab=stats]').click();if(lines.length>1)inspectPair(0,1,true)}};
  parent.dispatchEvent(new Event('explorer-ready'));
 }
}
async function plotSeries(request,append,area){
 // Resolve every reconstructed series before replacing the current chart.
 const ids=[];
 for(const key of request){
  if(key==='atlantic'&&!catalogue.some(s=>s.id===key))throw Error('Site rotations unavailable. Reload to try again.');
  if(!key.startsWith('region:')){ids.push(key);continue}
  if(!area?.ids.length)throw Error('Select at least one trench profile first.');
  const spec=motionSpec(key.slice(7),area);
  await register(spec);ids.push(spec.id);
 }
 selectedPair=null;focus(false);browser(false);
 if(!append){
  active.clear();width=10;$('step').value=width;$('lag').step=width;$('lag').value=0;
  $('scale').value=ids.length===1?'raw':'z';$('transform').selectedIndex=0;
  setRange(ids.some(id=>['14','15','16'].includes(id))?490:1000,0);
 }
 for(const id of ids)add(id);
 buildList();$('search').dispatchEvent(new Event('input'));refresh();window.scrollTo(0,0);
}
function add(id){
 if(active.has(id))return;
 const used=new Set(active.values());
 let i=0,c=palette.find(c=>!used.has(c));
 while(!c||used.has(c))c='hsl('+(++i*137.51%360)+' 80% 72%)';
 active.set(id,c);
}
function buildList(){
 $('list').replaceChildren();
 const groups=new Map();
 for(const s of catalogue){
  if(!groups.has(s.name)){
   const d=document.createElement('details');d.open=true;
   d.innerHTML='<summary>'+s.name+'</summary>';$('list').append(d);groups.set(s.name,d);
  }
  const label=document.createElement('label');
  label.innerHTML='<input type="checkbox" value="'+s.id+'"><span>'+s.label+'<small>'+s.unit+' · '+s.span+'</small></span>';
  label.dataset.search=[s.name,s.label,s.source[0],s.unit].join(' ').toLowerCase();
  groups.get(s.name).append(label);
 }
}
$('search').oninput=e=>{
 const text=e.target.value.trim().toLowerCase(),terms=text.split(/\s+/);
 for(const label of $('list').querySelectorAll('label'))label.hidden=!terms.every(t=>label.dataset.search.includes(t));
 for(const d of $('list').children){d.hidden=!d.querySelector('label:not([hidden])');if(text)d.open=true}
 const count=$('list').querySelectorAll('label:not([hidden])').length;
 $('total').textContent=count+' series';
 $('noSeries').hidden=count>0||!text;
};
$('resetSeriesSearch').onclick=()=>{
 $('search').value='';$('search').dispatchEvent(new Event('input'));$('search').focus();
};
$('list').onchange=e=>{const id=e.target.value;if(e.target.checked)add(id);else active.delete(id);refresh()};
$('legend').onclick=e=>{const button=e.target.closest('button');if(button){active.delete(button.value);refresh()}};
$('clear').onclick=()=>{active.clear();refresh()};
function setRange(a,b){
 if(!valid(a)||!valid(b)||a>1000||b<0||a<=b)return false;
 old=Math.ceil(a/width)*width;young=Math.floor(b/width)*width;
 $('old').value=old;$('young').value=young;
 return true;
}
function apply(){
 if(!$('old').value||!$('young').value||!setRange(+$('old').value,+$('young').value)){
  tell('Use ages from 0 to 1,000 Ma, with the older age first.');return;
 }
 refresh();
}
$('apply').onclick=apply;
for(const id of ['old','young'])$(id).onkeydown=e=>{if(e.key==='Enter')apply()};
$('all').onclick=()=>{setRange(1000,0);refresh()};
$('phan').onclick=()=>{setRange(540,0);refresh()};
$('step').onchange=()=>{
 width=+$('step').value;$('lag').step=width;$('lag').value=Math.round(+$('lag').value/width)*width;
 setRange(old,young);refresh();
};
$('scale').onchange=refresh;
function refresh(){
 bins=Array.from({length:(old-young)/width},(_,i)=>old-width*(i+1));
 const pairIds=selectedPair?.map(i=>lines[i]?.id);
 lines=[...active].map(([id,color])=>{
  const s=catalogue.find(v=>v.id===id);
  const raw=bins.map(t=>{
   const vals=s.points.filter(([a])=>a>=t&&a<t+width).map(p=>p[1]);
   return !vals.length?null:id==='h4'?vals.reduce((x,y)=>x+y,0):mean(vals);
  });
  return {...s,color,raw,values:raw.filter(valid)};
 });
 if(pairIds){
  const next=pairIds.map(id=>lines.findIndex(l=>l.id===id));
  selectedPair=next.includes(-1)?null:next;
 }
 const scale=$('scale');
 const mismatch=new Set(lines.map(l=>l.local&&!l.site?l.id:l.unit)).size>1;
 const reset=mismatch&&scale.value==='raw';
 scale.querySelector('[value=raw]').disabled=mismatch;
 if(reset)scale.value='z';
 tell(!lines.length?'Select Choose curves and tick a series to draw it here.':reset?'Switched to z-scores because the units differ.':!lines.some(l=>l.values.length)?'No observations in this interval. Select a wider range.':'');
 for(const l of lines){
  const a=l.values,avg=mean(a),spread=sd(a),lo=Math.min(...a),hi=Math.max(...a);
  l.y=l.raw.map(v=>!valid(v)?null:scale.value==='raw'?v:scale.value==='norm'?(v-lo)/(hi-lo||1):(v-avg)/(spread||1));
 }
 $('legend').innerHTML=lines.map(l=>'<button style="--series:'+l.color+'" value="'+l.id+'" aria-label="Remove '+l.label+'">'+l.label+(!l.values.length?' · no data':'')+' ×</button>').join('');
 $('axis').textContent=old+' → '+young+' Ma · '+width+' Myr bins · '+(scale.value==='raw'?lines[0]?.unit||'':scale.value==='z'?'Standard deviations from each curve’s mean':'Each curve scaled from 0 to 1');
 $('count').textContent=lines.length+' selected';
 for(const input of $('list').querySelectorAll('input')){input.checked=active.has(input.value);input.style.accentColor=active.get(input.value)||''}
 $('export').disabled=!lines.length;$('vector').disabled=!lines.some(l=>l.values.length);
 cursor=-1;drag=null;if($('showEpoch'))$('showEpoch').hidden=true;draw();analyse();
}
const left=60;
function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight,ratio=window.devicePixelRatio||1;
 if(!w||!h||!bins.length)return;
 if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)}
 ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h);
 const right=w-20,base=h-33,dx=(right-left)/bins.length,X=i=>left+(i+.5)*dx;
 const values=lines.flatMap(l=>l.y.filter(valid)),min=values.length?Math.min(...values):0,max=values.length?Math.max(...values):1;
 const pad=(max-min||Math.abs(max)||1)*.06,lo=min-pad,hi=max+pad;
 const Y=v=>base-(base-18)*(v-lo)/(hi-lo);
 const stroke=(x,y,a,b,c)=>{ctx.strokeStyle=c;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()};
 ctx.font='12px DM, sans-serif';ctx.fillStyle='#abc2d1';ctx.textAlign='right';ctx.lineWidth=1;
 for(let i=0;i<=5;i++){
  const v=lo+(hi-lo)*i/5,y=Y(v);
  stroke(left,y,right,y,'#233b4a');ctx.fillText(Intl.NumberFormat('en',{notation:'compact',maximumSignificantDigits:4}).format(v),left-7,y+4,50);
 }
 const maxTicks=Math.max(2,Math.floor((right-left)/85));
 const ticks=[10,8,6,5,4,3,2].find(n=>n<=maxTicks&&bins.length%n===0)||Math.min(bins.length,maxTicks);
 for(let i=0;i<=ticks;i++){
  const n=Math.round(i*bins.length/ticks),x=left+n*dx;
  stroke(x,18,x,base,'#203746');ctx.textAlign=i===ticks?'right':'center';ctx.fillText((old-n*width)+(i===ticks?' Ma':''),x,base+21);
 }
 if(lo<0&&hi>0)stroke(left,Y(0),right,Y(0),'#526774');
 for(const l of lines){
  ctx.lineWidth=2;ctx.lineJoin='round';ctx.strokeStyle=l.color;ctx.fillStyle=l.color;ctx.beginPath();
  l.y.forEach((v,i)=>{
   if(!valid(v))return;
   if(valid(l.y[i-1]))ctx.lineTo(X(i),Y(v));else ctx.moveTo(X(i),Y(v));
   if(!valid(l.y[i-1])&&!valid(l.y[i+1]))ctx.fillRect(X(i)-2,Y(v)-2,4,4);
  });ctx.stroke();
 }
 if(beside&&valid(globeAge)&&globeAge>=young&&globeAge<=old){
  const now=left+(old-globeAge)*(right-left)/(old-young);
  ctx.save();ctx.setLineDash([4,3]);ctx.lineWidth=1.5;
  stroke(now,18,now,base,'#ffd994');ctx.restore();
  ctx.fillStyle='#ffd994';ctx.textAlign=now>w*.70?'right':'left';
  ctx.fillText(globeAge+' Ma',now,13);
 }
 const tip=$('tip');tip.hidden=cursor<0||!lines.length;
 if(tip.hidden)return;
 const x=X(cursor);
 if(drag!==null){ctx.fillStyle='#81cbff30';ctx.fillRect(X(Math.min(drag,cursor))-dx/2,18,(Math.abs(cursor-drag)+1)*dx,base-18)}
 ctx.lineWidth=1;stroke(x,18,x,base,'#d4e9f5');
 for(const l of lines)if(valid(l.y[cursor])){ctx.beginPath();ctx.arc(x,Y(l.y[cursor]),4,0,Math.PI*2);ctx.fillStyle=l.color;ctx.fill()}
 tip.innerHTML='<b>'+bins[cursor]+'–&lt;'+(bins[cursor]+width)+' Ma</b>'+lines.map(l=>'<div><span style="color:'+l.color+'">'+l.label+'</span><b>'+fmt(l.raw[cursor])+' '+l.unit+'</b></div>').join('');
 tip.style.left=Math.max(4,Math.min(w-tip.offsetWidth-4,x>w/2?x-tip.offsetWidth-12:x+12))+'px';tip.style.top='6px';
}
function offerEpoch(){
 const button=$('showEpoch');
 if(!button||!valid(bins[cursor]))return;
 const age=Math.min(1000,bins[cursor]+width/2);
 if(beside&&valid(globeAge)){
  parent.postMessage({type:'series-seek',age},location.origin);
  button.hidden=true;
 }else{
  button.hidden=false;button.dataset.age=age;button.textContent='Show '+age+' Ma on globe';
 }
}
function inspect(e){cursor=Math.max(0,Math.min(bins.length-1,Math.floor((e.clientX-canvas.getBoundingClientRect().left-left)*bins.length/(canvas.clientWidth-left-20))));draw()}
canvas.onpointermove=inspect;
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);inspect(e);drag=cursor};
canvas.onpointerup=e=>{if(drag===null)return;inspect(e);const a=drag;drag=null;if(a!==cursor){setRange(bins[Math.min(a,cursor)]+width,bins[Math.max(a,cursor)]);refresh()}else{draw();offerEpoch()}};
canvas.onpointercancel=()=>{drag=null;cursor=-1;draw()};
canvas.onpointerleave=()=>{if(drag===null){cursor=-1;draw()}};
canvas.ondblclick=$('all').onclick;
canvas.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();cursor=Math.max(0,Math.min(bins.length-1,cursor+(e.key==='ArrowRight'?1:-1)));draw();offerEpoch()}};
new ResizeObserver(draw).observe(canvas);
function pairs(a,b,lag=+$('lag').value/width){
 const changes=$('transform').selectedIndex===1;
 const value=(l,i)=>!changes?l.raw[i]:valid(l.raw[i])&&valid(l.raw[i-1])?l.raw[i]-l.raw[i-1]:null;
 return bins.map((t,i)=>[t,value(a,i),bins[i+lag],value(b,i+lag)]).filter(p=>valid(p[1])&&valid(p[3]));
}
function correlate(p){
 return association(p.map(row=>row[1]),p.map(row=>row[3]),$('corr').selectedIndex===1);
}
const table=(head,rows)=>'<table><thead><tr>'+head.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(t=>'<td>'+t+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
function analyse(){
 pairObserver.disconnect();
 $('pair').replaceChildren();
 if(tab==='sources'){
  $('sources').innerHTML='<p>Windows snap outward to whole bins. Ages include the younger edge and exclude the older edge. Zircon counts sum the Explorer’s 10 Myr bins. Other curves average available Explorer samples on a regular 5 Myr grid. The extra 1 Myr Cryogenian frames are omitted. Missing bins stay empty. Partially sampled bins use only available values.</p><p>Z-scores use the mean and population standard deviation of each visible series. The 0–1 scale uses its visible minimum and maximum. Flat curves display at zero on both scales. Statistics and CSV use the original binned units. First differences subtract the preceding, older bin and skip gaps. Spearman uses average ranks for ties.</p><p>Zircon counts represent dated analyses across host rocks. Preservation and sampling affect their distribution. Temperature stages and broad rock intervals repeat across samples, so paired bin counts overstate independent information. Related model outputs may share inputs. <a target="_blank" rel="noopener" href="msca_sphere_explorer.html#data">Explorer methods</a></p>'+
  lines.map(l=>l.local?'<article><b>'+l.label+'</b> · '+l.source[0]+' · '+l.span+(l.site?' · '+l.unit+' · Rigid plate rotations, 5 Myr sampling. <a href="msca_sphere_plates.html#methods" target="_blank" rel="noopener">Methods and source models ↗</a>':' · Imported ages averaged within each bin. Units as supplied.')+'</article>':'<article><b style="color:'+l.color+'">'+l.label+'</b> · '+l.span+' · '+l.unit+'<br>'+l.source[0]+' · '+(l.source[1]?'<a target="_blank" rel="noopener" href="'+l.source[1]+'">Paper ↗</a> · ':'')+'<a target="_blank" rel="noopener" href="'+l.source[2]+'">Source data ↗</a> · '+(l.id==='atlantic'?'<a href="./sphere/plate-paths.json" download>Rotations ↓</a><br>Great-circle distance (Earth radius 6,371 km) between two inland sites, Brazil (17° S, 43° W, plate 201) and Angola (14° S, 16° E, plate 701). Rigid-plate reconstructions include land on both sides. This is not ocean width.':l.spec?'<a href="./sphere/trench.json" download>Profiles ↓</a><br>'+l.method:'<a download href="./sphere/'+(l.extra?'earth-history.json':'SPHERE-timeseries.csv')+'">Local data ↓</a>')+'</article>').join('');
  return;
 }
 if(tab==='summary'){
  $('summary').innerHTML=table(['Series','Unit','Bins','Mean','SD','Min','Max','Peak age (Ma)'],lines.map(l=>{
   const a=l.values,peak=Math.max(...a),t=bins[l.raw.indexOf(peak)];
   return [l.label,l.unit,a.length,fmt(mean(a)),fmt(sd(a)),fmt(Math.min(...a)),fmt(peak),valid(t)?t+'–<'+(t+width):'—'];
  }))+'<p>Statistics use binned values in native units. Where maxima tie, the oldest peak is listed.</p>';
  return;
 }
 const lag=$('lag');lag.step=width;
 $('lagNote').textContent='Positive lag places the column series later than the row series.';
 if(!lag.value||!lag.checkValidity()){$('matrix').textContent='Enter a multiple of '+width+' Myr from −500 to 500.';return}
 if(lines.length<2){$('matrix').textContent='Add at least two series to compare.';return}
 $('matrix').innerHTML=table(['Row ↓ / Column →',...lines.map((l,i)=>'<span style="color:'+l.color+'">'+(i+1)+'</span>')],lines.map((a,i)=>[
  '<span style="color:'+a.color+'">'+(i+1)+' · '+a.label+'</span>',...lines.map((b,j)=>{
   const p=pairs(a,b),r=correlate(p);
   const bg=r===null?'#142532':'rgba('+(r<0?'204,101,47':'21,142,141')+','+(.08+.68*Math.abs(r))+')';
   return '<button data-i="'+i+'" data-j="'+j+'" title="'+a.label+' × '+b.label+'" style="background:'+bg+'">'+(r===null?'—':(Math.abs(r)<.005?0:r).toFixed(2))+' <small>n='+p.length+'</small></button>';
  })]))+'<p>Teal indicates positive correlation and amber indicates negative correlation. A dash means fewer than three pairs or a constant series.</p>';
 if(selectedPair)inspectPair(...selectedPair);
}
function inspectPair(i,j,scroll=false){
 const a=lines[i],b=lines[j],p=pairs(a,b),panel=$('pair');
 selectedPair=[i,j];
 for(const btn of $('matrix').querySelectorAll('button'))btn.setAttribute('aria-pressed',+btn.dataset.i===i&&+btn.dataset.j===j);
 const delta=$('transform').selectedIndex?'Δ ':'';
 const xLabel=delta+a.label+' ('+a.unit+')',yLabel=delta+b.label+' ('+b.unit+')';
 const heading='<div class="row"><b>'+a.label+' × '+b.label+'</b><button id="closePair">Close comparison</button></div>'+
  '<p>'+$('transform').value+' · '+$('corr').value+' = '+fmt(correlate(p))+' · '+p.length+' pairs · Lag '+$('lag').value+' Myr</p>'+
  (p.length&&p.length<6?'<p class="smallSample">Only '+p.length+' paired '+(p.length===1?'bin':'bins')+'. A single observation can dominate the estimate. Treat this comparison as descriptive.</p>':'');
 panel.innerHTML=heading;
 $('closePair').onclick=()=>{selectedPair=null;analyse()};
 if(!p.length){panel.insertAdjacentHTML('beforeend','<p>No shared bins at this lag. Widen the interval or reduce the lag.</p>');displayLag();return}
 panel.insertAdjacentHTML('beforeend','<div class="pairAxes"><b>Y · '+yLabel+'</b><span>Row age · <i></i> Older → younger</span></div><div id="cloud"></div><div class="pairX">X · '+xLabel+'</div><output id="pointInfo">Select a point to read both ages and values.</output><div class="row"><button id="pairExport">Export pairs ↓</button><button id="toTimeline" disabled>Locate on timeline ↑</button></div><details><summary>Paired values</summary><div class="pairRows">'+
 table(['Row age (Ma)',xLabel,'Column age (Ma)',yLabel],p.map(([t,x,u,y])=>[t+'–&lt;'+(t+width),fmt(x),u+'–&lt;'+(u+width),fmt(y)]))+'</div></details>');
 const describe=([t,x,u,y])=>'X · '+t+'–<'+(t+width)+' Ma · '+fmt(x)+' '+a.unit+'   /   Y · '+u+'–<'+(u+width)+' Ma · '+fmt(y)+' '+b.unit;
 const cloud=$('cloud');
 let chosen=-1;
 function mark(index){
  chosen=index;
  for(const dot of cloud.querySelectorAll('circle'))dot.classList.toggle('chosen',+dot.dataset.index===index);
  $('pointInfo').textContent=describe(p[index]);$('toTimeline').disabled=false;
 }
 function paint(){
  const w=cloud.clientWidth,h=285;
  if(!w)return;
  const bounds=k=>{
   const vals=p.map(row=>row[k]),lo=Math.min(...vals),hi=Math.max(...vals);
   const pad=(hi-lo||Math.abs(hi)||1)*.06;
   return [lo-pad,hi+pad];
  };
  const [l,r]=bounds(1),[bottom,top]=bounds(3);
  const X=v=>66+(w-104)*(v-l)/(r-l),Y=v=>h-32-(h-50)*(v-bottom)/(top-bottom);
  let svg='<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Paired bins coloured by row age">';
  const n=w<540?3:5;
  for(let k=0;k<=n;k++){
   const x=l+(r-l)*k/n,y=bottom+(top-bottom)*k/n;
   svg+='<path d="M66 '+Y(y)+'H'+(w-38)+' M'+X(x)+' 18V'+(h-32)+'"/><text x="58" text-anchor="end" y="'+(Y(y)+4)+'">'+fmt(y)+'</text><text x="'+X(x)+'" text-anchor="middle" y="'+(h-10)+'">'+fmt(x)+'</text>';
  }
  const model=fit(p.map(r=>[r[1],r[3]]));
  if(model){
   const xa=Math.min(...p.map(r=>r[1])),xb=Math.max(...p.map(r=>r[1]));
   svg+='<defs><clipPath id="fitBounds"><rect x="66" y="18" width="'+(w-104)+'" height="'+(h-50)+'"/></clipPath></defs><line clip-path="url(#fitBounds)" x1="'+X(xa)+'" y1="'+Y(model.slope*xa+model.intercept)+'" x2="'+X(xb)+'" y2="'+Y(model.slope*xb+model.intercept)+'" stroke="#d28840" stroke-width="2"/>';
  }
  cloud.innerHTML=svg+p.map(([t,x,u,y],k)=>'<circle data-index="'+k+'" cx="'+X(x)+'" cy="'+Y(y)+'" r="5" fill="hsl('+(195-161*(old-t)/ (old-young))+' 86% 65%)"><title>'+describe(p[k]).replaceAll('<','&lt;')+'</title></circle>').join('')+'</svg>';
  if(chosen>=0)mark(chosen);
 }
 pairObserver.disconnect();pairObserver.observe(cloud);cloud.redraw=paint;paint();
 cloud.onclick=cloud.onpointerover=e=>{if(e.target.dataset.index!==undefined)mark(+e.target.dataset.index)};
 $('toTimeline').onclick=()=>{
  canvas.focus({preventScroll:true});canvas.scrollIntoView({block:'center'});
  cursor=bins.indexOf(p[chosen][0]);draw();
 };
 $('pairExport').onclick=()=>{
  const head=['row_young_Ma','row_'+a.id+'_'+a.unit,'column_young_Ma','column_'+b.id+'_'+b.unit,'bin_Myr','lag_Myr','transform'];
  saveCSV([head,...p.map(row=>[...row,width,$('lag').value,$('transform').value])],'SPHERE-pairs.csv');
 };
 const vector=document.createElement('button');vector.textContent='Pair SVG ↓';$('pairExport').after(vector);
 vector.onclick=()=>graphSVG(cloud.firstChild,'Paired bins · '+$('lag').value+' Myr lag',['X · '+xLabel,'Y · '+yLabel,$('transform').value+' · '+width+' Myr bins · orange line = OLS','n = '+p.length+' · '+$('corr').value+' = '+fmt(correlate(p))+' · '+statSettings.blocks*width+' Myr blocks',a.source.join(' '),b.source.join(' ')]);
 displayLag();
 function displayLag(){
  Object.assign(statSettings,{x:xLabel,y:yLabel,method:$('corr').value,transform:$('transform').value});
  timeStats(panel,p,width,+$('lag').value,k=>pairs(a,b,k),correlate,value=>{
   $('lag').value=value;analyse();$('pair').querySelector('.lagScan')?.scrollIntoView({block:'nearest'});
  },statSettings);
 }
 if(scroll&&!$('manager').open)panel.scrollIntoView({block:'nearest'});
}
const pairObserver=new ResizeObserver(entries=>{for(const {target} of entries)if(target.isConnected)target.redraw()});
$('matrix').onclick=e=>{
 const btn=e.target.closest('button');if(btn)inspectPair(+btn.dataset.i,+btn.dataset.j,true);
};
for(const id of ['lag','transform','corr'])$(id).oninput=analyse;
$('tabs').onclick=e=>{
 if(!e.target.dataset.tab)return;
 tab=e.target.dataset.tab;
 for(const button of $('tabs').children){const chosen=button.dataset.tab===tab;button.setAttribute('aria-pressed',chosen);$(button.dataset.tab).hidden=!chosen}
 analyse();
};
// Start downloads from the top-level document when hosted in Earth Explorer.
let downloadDocument=document;
if(window!==parent&&document.referrer){
 try{if(parent.document.getElementById('comparisonFrame')===window.frameElement)downloadDocument=parent.document}catch{}
}
$('vector').onclick=()=>timelineSVG(lines,bins,width,$('axis').textContent);
$('export').onclick=()=>saveCSV([['young_Ma_inclusive','old_Ma_exclusive',...lines.map(l=>l.label+' ('+l.unit+')')],...bins.map((t,i)=>[t,t+width,...lines.map(l=>l.raw[i])])],'SPHERE-'+old+'-'+young+'Ma-'+width+'Myr.csv');
function saveCSV(rows,filename){
 const csv=rows.map(r=>r.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n');
 const a=downloadDocument.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download=filename;downloadDocument.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
function browser(show){$('library').hidden=!show;$('browse').setAttribute('aria-expanded',show)}
$('browse').onclick=()=>browser($('library').hidden);
let previousBrowser;
function focus(on){
 if(on&&!document.body.classList.contains('focus')){previousBrowser=!$('library').hidden;browser(false)}
 if(!on&&document.body.classList.contains('focus'))browser(previousBrowser);
 if(!on&&document.body.classList.contains('fallback')){
  document.body.classList.remove('fallback');$('full').textContent='⛶ Full screen';tell('');
 }
 document.body.classList.toggle('focus',on);$('focus').setAttribute('aria-pressed',on);$('focus').textContent=on?'Restore chart':'Expand chart';
 window.scrollTo(0,0);
}
$('focus').onclick=()=>focus(!document.body.classList.contains('focus'));
$('full').onclick=async()=>{
 if(document.fullscreenElement){await document.exitFullscreen();return}
 if(document.body.classList.contains('fallback')){focus(false);return}
 try{await document.documentElement.requestFullscreen()}
 catch{document.body.classList.add('fallback');focus(true);$('full').textContent='Exit expanded view';tell('Browser full screen unavailable. Chart expanded to the window.')}
};
document.onfullscreenchange=()=>{focus(!!document.fullscreenElement);$('full').textContent=document.fullscreenElement?'Exit full screen':'⛶ Full screen'};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(document.body.classList.contains('fallback'))$('full').click();else focus(false)}});
if(window!==parent){
 document.body.classList.add('embedded');
 for(const link of document.querySelectorAll('header a'))link.target='_top';
}
if(innerWidth<=850)browser(false);
// Keep each named set in its own key so separate tabs can save independently.
const prefix='sphere.series.v1.';
let selectedPair=null;
const statSettings={blocks:3};
const message=text=>$('setMessage').textContent=text;
function validLocal(s){
 return typeof s?.id==='string'&&/^user-[a-z0-9-]{1,60}$/.test(s.id)&&typeof s.name==='string'&&s.name.length<=120&&typeof s.label==='string'&&s.label.length<=80&&Array.isArray(s.points)&&s.points.length&&s.points.length<=10000&&s.points.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&p[0]>=0&&p[0]<1000);
}
function registerLocal(s){
 if(!validLocal(s))throw Error('Invalid local curve.');
 const existing=catalogue.find(l=>l.id===s.id);
 if(existing){if(JSON.stringify(existing.local)!==JSON.stringify(s))throw Error('Local curve conflict');return}
 // Labels are used inside HTML and attribute values by the existing comparator.
 const clean=v=>v.replace(/[^\p{L}\p{N} ._()\/°%+−-]/gu,' ').trim();
 const ages=s.points.map(p=>p[0]);
 const site=['lat','lon','speed'].includes(s.metric);
 catalogue.push({id:s.id,local:s,site,points:s.points,label:clean(s.label)||'Imported values',name:site?'Reconstructed sites':'Imported data',
  unit:site?{lat:'°N',lon:'°E',speed:'cm/yr'}[s.metric]:'as supplied',
  source:[clean(s.name)||'Local file',site?model[2]:'',site?'https://doi.org/10.5281/zenodo.10699350':''],span:Math.max(...ages)+'–'+Math.min(...ages)+' Ma'});
}
function captureSet(){
 if(!lines.length)throw Error('Select at least one series before saving.');
 if(!$('lag').value||!$('lag').checkValidity())throw Error('Enter a valid lag before saving.');
 return {
  format:'SPHERE-series',version:1,name:$('setName').value.trim()||'Earth history',
  series:[...active],old,young,width,scale:$('scale').value,tab,
  correlation:$('corr').selectedIndex,transform:$('transform').selectedIndex,
  lag:+$('lag').value,blocks:statSettings.blocks,pair:selectedPair,expanded:document.body.classList.contains('focus'),
  local:lines.filter(l=>l.local).map(l=>l.local),trenches:lines.filter(l=>l.spec).map(l=>l.spec),library:!$('library').hidden,search:$('search').value.slice(0,150)
 };
}
function verify(s){
 const local=s?.local??[];
 if(!Array.isArray(local)||!local.every(validLocal))throw Error('Invalid local series.');
 const specs=s?.trenches??[];
 if(!Array.isArray(specs)||specs.length>60||!specs.every(validSpec))throw Error('Invalid trench selection');
 const known=new Set([...catalogue.filter(l=>!l.spec&&!l.local).map(l=>l.id),...local.map(l=>l.id),...specs.map(spec=>spec.id)]);
 const colour=c=>palette.includes(c)||(/^hsl\(\d+(\.\d+)? 80% 72%\)$/.test(c)&&c.length<45);
 const aligned=n=>Number.isInteger(n)&&n%s.width===0;
 if(!s||s.format!=='SPHERE-series'||s.version!==1||typeof s.name!=='string'||!s.name.trim()||s.name.length>80||
  !Array.isArray(s.series)||!s.series.length||s.series.length>known.size||
  !s.series.every(v=>Array.isArray(v)&&v.length===2&&known.has(v[0])&&typeof v[1]==='string'&&colour(v[1]))||
  new Map(s.series).size!==s.series.length||![10,20,50].includes(s.width)||
  !aligned(s.old)||!aligned(s.young)||s.young<0||s.old>1000||s.old<=s.young||
  !aligned(s.lag)||Math.abs(s.lag)>500||!['stats','summary','sources'].includes(s.tab)||
  !['raw','norm','z'].includes(s.scale)||![0,1].includes(s.transform)||![0,1].includes(s.correlation)||
  typeof s.expanded!=='boolean'||typeof s.library!=='boolean'||typeof s.search!=='string'||s.search.length>150||
  (s.pair!==null&&(!Array.isArray(s.pair)||s.pair.length!==2||!s.pair.every(i=>Number.isInteger(i)&&i>=0&&i<s.series.length)))){
  throw Error('This file is not a compatible SPHERE plot set.');
 }
 return s;
}
async function restoreSet(s){
 try{
  verify(s);
  for(const entry of s.local||[])registerLocal(entry);buildList();
  if(s.trenches?.length){
   message('Restoring trench reconstructions…');
   for(const spec of s.trenches){await register(spec);if(!catalogue.some(l=>l.id===spec.id))throw Error("Missing plate series")}
   buildList();
  }
 }catch{message('Unable to restore trench series. Check the dataset and reload.');return false}

 selectedPair=null;focus(false);
 statSettings.blocks=[2,3,5,10].includes(s.blocks)?s.blocks:3;
 active.clear();
 for(const [id,c] of s.series)active.set(id,c);
 width=s.width;$('step').value=width;setRange(s.old,s.young);
 $('scale').value=s.scale;$('lag').step=width;$('lag').value=s.lag;
 $('corr').selectedIndex=s.correlation;$('transform').selectedIndex=s.transform;
 $('search').value=s.search;$('search').oninput({target:$('search')});
 $('tabs').querySelector('[data-tab="'+s.tab+'"]').click();
 refresh();
 if(s.pair&&s.tab==='stats')$('matrix').querySelector('[data-i="'+s.pair[0]+'"][data-j="'+s.pair[1]+'"]')?.click();
 if(s.expanded)focus(true);
 browser(s.library);$('setName').value=s.name;
 $('manager').close();window.scrollTo(0,0);return true;
}
function downloadSet(s){
 const a=downloadDocument.createElement('a');
 a.download=s.name.replace(/[^A-Za-z0-9_-]+/g,'-')+'.sphere.json';
 a.href=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:'application/json'}));
 downloadDocument.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1500);
}
function listSets(){
 const root=$('saved');root.replaceChildren();
 try{
  const keys=Object.keys(localStorage).filter(k=>k.startsWith(prefix)).sort().reverse();
  for(const key of keys){
   let s;
   try{s=verify(JSON.parse(localStorage.getItem(key)))}catch{continue}
   const row=document.createElement('div'),name=document.createElement('div'),info=document.createElement('small');
   row.className='row';name.textContent=s.name;
   info.textContent=s.series.length+' curves · '+s.old+'–'+s.young+' Ma · '+s.width+' Myr bins';
   name.append(info);row.append(name);
   const button=(text,handler)=>{
    const b=document.createElement('button');b.textContent=text;b.onclick=()=>handler(b);row.append(b);
   };
   button('Open',()=>restoreSet(s));
   button('Delete',b=>{
    if(b.textContent==='Delete'){b.textContent='Confirm delete';return}
    try{localStorage.removeItem(key);listSets()}catch{message('Could not remove this set.')}
   });
   root.append(row);
  }
  if(!root.children.length)root.textContent='No saved sets yet.';
 }catch{root.textContent='Browser storage unavailable. Download a set to save it.'}
}
$('sets').onclick=()=>{message('');listSets();$('manager').showModal()};
$('saveSet').onsubmit=e=>{
 e.preventDefault();
 try{
  const s=captureSet();
  if(!$('setName').value.trim())return message('Enter a name for this set.');
  const key=prefix+encodeURIComponent(s.name);
  if(localStorage.getItem(key)!==null)return message('That name is already in use. Choose a different name to keep both versions.');
  localStorage.setItem(key,JSON.stringify(s));
  listSets();message('Saved in this browser.');
 }catch(err){message(err.name==='Error'?err.message:'Storage unavailable. Download a set instead.')}
};
$('downloadSet').onclick=()=>{try{downloadSet(captureSet())}catch(err){message(err.message)}};
$('importSet').onclick=()=>$('setFile').click();
$('setFile').onchange=async e=>{
 const file=e.target.files[0];e.target.value='';
 if(!file)return;
 if(file.size>5000000)return message('Choose a SPHERE plot set under 5 MB.');
 try{restoreSet(JSON.parse(await file.text()))}
 catch{message('Cannot open this file. Choose a compatible .sphere.json plot set.')}
};

load().catch(err=>{tell('The time series could not be loaded. Reload this page to try again.');console.error(err)});

const atlas=$('atlasFrame'),dialog=$('atlasDialog');
const linked=window.frameElement?.id==='comparisonFrame';
if(linked){
 // The parent owns a single map. Reuse its live profile set rather than loading a second atlas.
 const tools=dialog.querySelector('.tools');
 const instructions=document.querySelector('.foot span:last-child');
 const defaultInstructions=instructions.textContent;
 window.addEventListener('message',e=>{
  if(e.origin!==location.origin||e.source!==parent)return;
  const msg=e.data;
  if(msg?.type==='series-layout'){
   if(msg.beside&&!beside)browser(false);
   beside=msg.beside;
   document.body.classList.toggle('beside',beside);
   if(beside&&!msg.history)globeAge=null;
   if(beside&&msg.history)$('showEpoch').hidden=true;
  }else if(msg?.type==='earth-age')globeAge=msg.age;
  else return;
  instructions.textContent=beside&&valid(globeAge)?'Click a bin to move the globe · Drag to zoom':defaultInstructions;
  draw();
 });
 tools.id='linkedSelection';tools.hidden=true;
 for(const id of ['profilesPlot','profilesMap'])$(id).hidden=true;
 document.querySelector('header').after(tools);
 const help=document.createElement('span');
 help.id='selectionHelp';
 tools.append(help);
 $('openAtlas').textContent='Map & profiles';
 const seek=document.createElement('button');
 seek.id='showEpoch';seek.textContent='Show age on globe';seek.hidden=true;
 document.querySelector('.foot').prepend(seek);
 seek.onclick=()=>{
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  parent.postMessage({type:'explorer-age',age:+seek.dataset.age},location.origin);
 };
}
let selection,profiles,historyFrames,addingMotion=false;
$('openAtlas').onclick=()=>{
 if(linked){
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  parent.postMessage({type:'explorer-atlas'},location.origin);return
 }
 dialog.showModal();
 if(!atlas.hasAttribute('src'))atlas.src='msca_sphere_trenches.html?embed=1&comparator=1&viewPlot=compare&pairX=fill&pairY=close0';
};
$('backPlot').onclick=()=>dialog.close();
$('profilesPlot').onclick=()=>{
 const doc=atlas.contentDocument;
 doc.querySelector('[data-view="compare"]')?.click();
 const panel=doc.getElementById('analysis');
 if(panel){panel.open=true;panel.scrollIntoView()}
};
$('profilesMap').onclick=()=>atlas.contentWindow.scrollTo(0,0);
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||e.source!==(linked?parent:atlas.contentWindow)||e.data?.type!=='atlas-selection')return;
 if(linked){
  $('linkedSelection').hidden=false;
  $('selectionHelp').textContent=e.data.ids.length===535&&!e.data.box?'Global reconstruction across all trenches.':
   'Fixed search within 300 km of modern profiles. Plate identities can change.';
 }
 selection=e.data;
 $('selection').textContent=selectionLabel();
 $('addMotion').disabled=!selection.ids.length||addingMotion;
});
if(linked)parent.postMessage({type:'series-ready'},location.origin);
function selectionLabel(){
 return (selection.region?selection.region+' · ':'')+selection.ids.length+(selection.ids.length===1?' profile':' profiles');
}
function validSpec(s){
 if(s?.pair)return typeof s.id==='string'&&/^atlas-[a-z0-9-]{1,60}$/.test(s.id)&&Object.hasOwn(quantities,s.key)&&Array.isArray(s.pair)&&s.pair.length===2&&s.pair.every(n=>Number.isInteger(n)&&n>=0&&n<1000000);
 return typeof s?.id==='string'&&/^atlas-[a-z0-9-]{1,60}$/.test(s.id)&&Object.hasOwn(quantities,s.key)&&Array.isArray(s.ids)&&s.ids.length>0&&s.ids.length<=535&&
 s.ids.every(id=>typeof id==='string'&&/^S1-[0-9-]+$/.test(id))&&new Set(s.ids).size===s.ids.length&&
 (s.box===null||Array.isArray(s.box)&&s.box.length===4&&s.box.every((v,i)=>valid(v)&&Math.abs(v)<=(i<2?180:90))&&s.box[2]<s.box[3]);
}
async function register(spec){
 if(!validSpec(spec))throw Error('Bad selection');
 const prior=catalogue.find(l=>l.id===spec.id);
 if(prior){if(JSON.stringify(prior.spec)!==JSON.stringify(spec))throw Error('Selection conflict');return}
 profiles??=await data('trench.json').then(r=>r.json());
 historyFrames??=await motion();
 if(spec.pair){
  const [sub,over]=spec.pair,key=spec.key,points=[];
  for(const [t,segments] of historyFrames){
   if(t%5||t>=1000)continue;
   const a=segments.filter(p=>p.subId===sub&&p.overId===over);
   if(!a.length)continue;
   const [v,,km]=sample(a,null,null,key);
   if(key==='length'||valid(v))points.push([t,key==='length'?km:v]);
  }
  const ages=points.map(p=>p[0]),absolute=key==='sub'||key==='over';
  if(points.length)catalogue.push({id:spec.id,spec,name:'Plate pairs',label:sub+' → '+over+' · '+quantities[key],unit:key==='length'?'km':'cm/yr',
   points,span:Math.max(...ages)+'–'+Math.min(...ages)+' Ma',source:absolute?['Müller et al. (2022) · Merdith et al. (2021)','https://doi.org/10.5194/se-13-1127-2022',model[2]]:model,
   method:'All resolved segments with subducting plate '+sub+' and overriding plate '+over+'. Speeds are length-weighted. Missing boundaries remain blank.'});
  return;
 }
 const ids=new Set(spec.ids),rows=profiles.filter(r=>ids.has(r.id));
 if(rows.length!==ids.size)throw Error('Missing profiles');
 const global=rows.length===profiles.length&&!spec.box,key=spec.key;
 const names=[...new Set(rows.map(r=>r.margin))];
 const region=global?'Global':names.length===1?names[0]:names.length+' margins';
 const points=[];
 for(const [age,arcs] of historyFrames){
  if(age%5||age>=1000)continue;
  const [value,,km]=sample(arcs,global?null:rows,spec.box,key);
  if(key==='length'||valid(value))points.push([age,key==='length'?km:value]);
 }
 if(!points.length)throw Error('No model data in this area');
 const ages=points.map(p=>p[0]);
 const index=catalogue.filter(l=>l.spec).length+1;
 const absolute=key==='sub'||key==='over';
 catalogue.push({id:spec.id,spec,points,name:'Trench atlas',label:region+' · '+quantities[key]+' #'+index,
  unit:key==='length'?'km':'cm/yr',span:Math.max(...ages)+'–'+Math.min(...ages)+' Ma',
  source:[absolute?'Müller et al. (2022) · Merdith et al. (2021)':model[0],absolute?'https://doi.org/10.5194/se-13-1127-2022':model[1],'msca_sphere_trenches.html#atlasMethods'],
  method:(global?'All reconstructed trenches':'Fixed window within 300 km of '+rows.length+' modern profiles from Lallemand et al. (2024)')+
   (spec.box?' · bounds W/E/S/N '+spec.box.join(' / '):'')+'. '+(key==='length'?'Total model segment length, including zero where absent.':'Length-weighted mean of resolved segments. '+(absolute?'Absolute speed in the optimised mantle frame.':'Positive values indicate convergence.'))+
   ' Plate identities can change. '+(global?'':'<details><summary>Selected profiles</summary>'+rows.map(r=>r.id).join(', ')+'</details>')});
}
function motionSpec(key,{ids,box}){
 const existing=catalogue.find(l=>l.spec?.key===key&&JSON.stringify([ids,box])===JSON.stringify([l.spec.ids,l.spec.box]));
 return existing?.spec||{id:'atlas-'+crypto.randomUUID(),key,ids,box};
}
$('addMotion').onclick=async()=>{
 if(!selection?.ids.length||addingMotion)return;
 const spec=motionSpec($('quantity').value,selection);
 addingMotion=true;$('addMotion').disabled=true;$('selection').textContent='Calculating motion…';
 try{
  await register(spec);
  add(spec.id);buildList();$('search').dispatchEvent(new Event('input'));refresh();if(dialog.open)dialog.close();window.scrollTo(0,0);
  $('selection').textContent=selectionLabel();
 }catch(err){$('selection').textContent=err.message+' · Try another selection.'}
 finally{addingMotion=false;$('addMotion').disabled=!selection.ids.length}
};
