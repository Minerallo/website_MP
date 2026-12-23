import {association} from './associations.js';
import {clusters} from './geo.js';
import {esc,csv} from './figures.js';
const fmt=n=>Number.isFinite(n)?Number(n.toPrecision(4)):'—';
export function fit(p){
 let mx=0,my=0,xx=0,xy=0,yy=0,i=0;
 for(const [x,y] of p){
  const a=x-mx,b=y-my;
  mx+=a/++i;my+=b/i;xx+=a*(x-mx);xy+=a*(y-my);yy+=b*(y-my);
 }
 if(i<3||!(xx>0&&yy>0))return null;
 return {slope:xy/xx,intercept:my-mx*xy/xx,r:Math.max(-1,Math.min(1,xy/Math.sqrt(xx*yy)))};
}
// Deterministic nonparametric percentile intervals. Resample entire clusters,
// including repeated sites, or contiguous time blocks on the original grid.
export function bootstrap(groups){
 if(groups.length<6)return null;
 let seed=12831;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const results=[];
 for(let j=0;j<599;j++){
  const rows=[];
  for(let i=0;i<groups.length;i++)for(const pair of groups[Math.floor(rand()*groups.length)])rows.push(pair);
  const model=fit(rows);
  if(model)results.push(model);
 }
 if(results.length<540)return null;
 return ['slope','r'].map(key=>{
  const s=results.map(m=>m[key]).sort((a,b)=>a-b);
  return [s[Math.floor(.025*(s.length-1))],s[Math.ceil(.975*(s.length-1))]];
 });
}
function groupsBy(p,keys){
 const g=new Map();
 keys.forEach((key,i)=>{if(!g.has(key))g.set(key,[]);g.get(key).push(p[i])});
 return Array.from(g.values());
}
export function summary(p,groups){
 const m=fit(p);
 if(!m)return 'A fit needs at least three pairs and variation on both axes.';
 const ci=bootstrap(groups);
 const interval=i=>ci?' ['+ci[i].map(fmt).join(', ')+']':'';
 return '<b>OLS slope '+fmt(m.slope)+'</b>'+interval(0)+' · intercept '+fmt(m.intercept)+' · R² '+fmt(m.r**2)+'<br>Pearson r '+fmt(m.r)+interval(1)+' · Spearman ρ '+fmt(association(p.map(r=>r[0]),p.map(r=>r[1]),true))+
  '<br><small>'+(ci?'Brackets give exploratory 95% percentile intervals from 599 block resamples.':'Intervals need ≥6 blocks and ≥90% valid resamples.')+' '+groups.length+(groups.length===1?' block.':' blocks.')+' Residual dependence can make intervals too narrow.</small>';
}
export function spatialStats(host,sets,fields,rows,read,axes,state={},showFit=null){
 const d=document.createElement('details');d.className='spatialStats';
 d.innerHTML='<summary>Regression & spatial clusters</summary><label>Series <select></select></label> <label>Link distance <select><option>50</option><option selected>100</option><option>200</option><option>300</option><option>500</option></select> km</label><div class="fitReport"></div><small>Sites connected by steps within this distance form one cluster. Cluster resampling keeps nearby observations together. Slopes use native Y per X units. Repeated events can share the same profile.</small>';
 host.append(d);
 const [which,radius]=d.querySelectorAll('select');
 sets.forEach(({name},i)=>which.add(new Option(name,i)));
 const selected=sets.findIndex(g=>g.name===state.series);
 if(selected>=0)which.selectedIndex=selected;
 if([50,100,200,300,500].includes(state.radius))radius.value=state.radius;
 function update(){
  if(!d.isConnected)return;
  state.open=d.open;state.radius=+radius.value;
  if(!d.open){showFit?.(null);return}
  const set=sets[+which.value],report=d.querySelector('.fitReport');
  if(!set){report.textContent='No pairs in this selection.';return}
  state.series=set.name;
  const sites=new Map();
  const keys=set.group.map(r=>{
   const lat=r.eqLat??r.lat,lon=r.eqLon??r.lon,key=lat+','+lon;
   if(!sites.has(key))sites.set(key,{lat,lon,i:sites.size});
   return sites.get(key).i;
  });
  const labels=clusters([...sites.values()],+radius.value);
  const ids=new Map();
  const membership=keys.map(k=>{
   if(!ids.has(labels[k]))ids.set(labels[k],ids.size+1);
   return ids.get(labels[k]);
  });
  const groups=groupsBy(set.pairs,membership);
  report.innerHTML='<p>'+set.group.length+' pairs · '+groups.length+(groups.length===1?' cluster':' clusters')+' · largest group size '+Math.max(...groups.map(g=>g.length))+'</p>'+
   (groups.length<6?'<p class="smallSample">Fewer than six spatial clusters. Nearby points may share the same signal. Treat this comparison as descriptive.</p>':'')+summary(set.pairs,groups);
  if(showFit?.(set))report.insertAdjacentHTML('beforeend','<br><small>Orange line · least-squares fit for the selected series</small>');
  const save=document.createElement('button');save.type='button';save.textContent='Clusters CSV ↓';
  save.onclick=()=>csv('SPHERE-spatial-clusters.csv',[
   ['row','cluster','link_km','latitude','longitude','X · '+set.xLabel,'Y · '+set.name,'atlas_id','event_utc'],
   ...set.group.map((r,i)=>[i+1,membership[i],+radius.value,r.eqLat??r.lat,r.eqLon??r.lon,...set.pairs[i],r.site||r.id||'',r.utc||''])
  ]);
  report.append(document.createElement('br'),save);
  if(fields.length>2){
   const table=document.createElement('div');table.style.overflow='auto';
   table.innerHTML='<p>Pearson matrix · pairwise available rows across all groups</p><table><tr><th>Field</th>'+fields.map((_,i)=>'<th>'+(i+1)+'</th>').join('')+'</tr>'+fields.map((x,i)=>'<tr><td>'+(i+1)+' '+esc(axes[x].name)+'</td>'+fields.map(y=>{
    const p=rows.map(r=>[read(r,x),read(r,y)]).filter(pair=>pair.every(Number.isFinite));
    const r=association(p.map(row=>row[0]),p.map(row=>row[1]));
    return '<td>'+fmt(r)+'<br>n='+p.length+'</td>';
   }).join('')+'</tr>').join('')+'</table>';
   report.append(table);
  }
 }
 d.ontoggle=d.onchange=update;
 d.open=!!state.open;
}
export function timeStats(panel,p,width,lag,pairAt,correlate,seek,state={}){
 const div=document.createElement('div');div.className='lagScan';
 div.innerHTML='<label>Time block <select>'+[2,3,5,10].map(n=>'<option value="'+n+'" '+(n===3?'selected':'')+'>'+n*width+' Myr</option>').join('')+'</select></label><p></p><b>Lag scan</b> · select a bar to refit<br><small>Negative lags place Y earlier. Teal indicates positive correlation and orange indicates negative correlation. Tests across lags are exploratory and share observations.</small><div class="lagBars"></div><output></output>';
 panel.append(div);
 const step=div.querySelector('select');
 if([2,3,5,10].includes(state.blocks))step.value=state.blocks;
 (step.onchange=()=>{state.blocks=+step.value;const data=p.map(r=>[r[1],r[3]]);
  div.querySelector('p').innerHTML=summary(data,groupsBy(data,p.map(r=>Math.floor(r[0]/(width*step.value)))))+
   '<br><small>Fixed age blocks anchored at 0 Ma. Ordinary least squares uses the selected transform in native units.</small>';
 })();
 const limit=Math.min(10,Math.floor(500/width));
 for(let k=-limit;k<=limit;k++){
  const pairs=pairAt(k),r=correlate(pairs),button=document.createElement('button');
  const label=k*width+' Myr · '+fmt(r)+' · '+pairs.length+' pairs';
  button.type='button';button.title=label;button.setAttribute('aria-label',label);
  button.setAttribute('aria-pressed',k*width===lag);button.disabled=r===null;
  button.innerHTML='<i style="height:'+Math.max(1,Math.abs(r)*48)+'%;'+(r<0?'top:50%;background:#f4a673':'bottom:50%;background:#74d9c9')+'"></i>';
  button.onclick=()=>seek(k*width);
  button.onfocus=button.onpointerenter=()=>div.querySelector('output').textContent=label;
  div.querySelector('.lagBars').append(button);
 }
 div.querySelector('output').textContent='−'+limit*width+' to +'+limit*width+' Myr · '+width+' Myr steps';
 const save=document.createElement('button');save.textContent='Lag scan CSV ↓';
 save.onclick=()=>{
  const rows=[['lag_Myr','pairs','correlation','X','Y','method','transform','bin_Myr','block_Myr']];
  for(let k=-limit;k<=limit;k++){
   const data=pairAt(k);rows.push([k*width,data.length,correlate(data),state.x,state.y,state.method,state.transform,width,width*state.blocks]);
  }
  csv('SPHERE-lag-scan.csv',rows);
 };
 div.append(document.createElement('br'),save);
}
