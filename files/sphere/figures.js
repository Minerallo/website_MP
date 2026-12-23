export const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function download(name,text,mime='text/plain'){
 let doc=document;
 try{if(parent!==window&&parent.location.origin===location.origin)doc=parent.document}catch{}
 const a=doc.createElement('a');
 a.href=URL.createObjectURL(text instanceof Blob?text:new Blob([text],{type:mime+';charset=utf-8'}));a.download=name;
 doc.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
export function csv(name,rows){
 download(name,rows.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n'),'text/csv');
}
export function figure(name,title,body,height,lines){
 const labels=[];
 for(const text of lines){
  let row='';
  for(const word of text.split(' ')){
   if(row&&row.length+word.length>126){labels.push(row);row=''}
   row+=(row?' ':'')+word;
  }
  if(row)labels.push(row);
 }
 const h=height+88+labels.length*19;
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 '+h+'" width="1100" height="'+h+'" font-family="Arial,sans-serif" font-size="15" fill="#18374a"><title>'+esc(title)+'</title><rect width="100%" height="100%" fill="white"/><text x="34" y="36" font-size="21" font-weight="bold">'+esc(title)+'</text><g transform="translate(30,55)">'+body+'</g>'+labels.map((t,i)=>'<text font-size="14" x="34" y="'+(height+75+i*19)+'">'+esc(t)+'</text>').join('')+'</svg>';
}
export function saveSVG(name,...args){download(name+'.svg',figure(name,...args),'image/svg+xml')}
export function graphSVG(svg,title,notes){
 if(!svg)return;
 const copy=svg.cloneNode(true);
 const {width,height}=svg.viewBox.baseVal;
 copy.setAttribute('width',1040);copy.setAttribute('height',1040*height/width);
 const source=svg.querySelectorAll('*');
 copy.querySelectorAll('*').forEach((el,i)=>{
  const style=getComputedStyle(source[i]);
  if(el.tagName==='text'){
   el.setAttribute('fill','#17354a');el.setAttribute('font-size',style.fontSize);el.setAttribute('text-anchor',style.textAnchor);
   el.setAttribute('font-weight',style.fontWeight);
  }
  if(el.tagName==='path'&&!el.hasAttribute('stroke')){el.setAttribute('stroke','#c7d4de');el.setAttribute('fill','none')}
  if(el.id==='guide')el.remove();
  if(el.tagName==='path'&&el.getAttribute('stroke')==='#d0dce6')el.setAttribute('fill','none');
  el.removeAttribute('class');
 });
 saveSVG('SPHERE-plot',title,copy.outerHTML,1040*height/width,notes);
}
export function timelineSVG(lines,bins,width,label){
 const vals=lines.flatMap(l=>l.y.filter(Number.isFinite));
 if(!vals.length)return;
 const lo=Math.min(...vals),hi=Math.max(...vals);
 const x=i=>78+935*(i+.5)/bins.length,y=v=>365-345*(hi===lo?.5:(v-lo)/(hi-lo));
 let svg='';
 for(let k=0;k<=5;k++){
  const t=lo+(hi-lo)*k/5;
  svg+='<path stroke="#d9e1e7" d="M78 '+y(t)+'H1013"/><text x="69" text-anchor="end" y="'+(y(t)+4)+'">'+Number(t.toPrecision(4))+'</text>';
  if(hi===lo)break;
 }
 for(let k=0;k<=5;k++)svg+='<text text-anchor="middle" x="'+(78+187*k)+'" y="392">'+(bins[0]+width-width*bins.length*k/5)+'</text>';
 svg+='<text x="545" y="415" text-anchor="middle">Age (Ma)</text>';
 const notes=[label];
 for(const [i,l] of lines.entries()){
  const color=['#007866','#b64110','#58429d','#9a6500','#ac2975','#075fb2','#466a1f','#9e2c38'][i%8];
  let path='',pen=false;
  l.y.forEach((v,j)=>{
   if(!Number.isFinite(v)){pen=false;return}
   path+=(pen?'L':'M')+x(j)+' '+y(v);pen=true;
   svg+='<circle cx="'+x(j)+'" cy="'+y(v)+'" r="2.7" fill="'+color+'"/>';
  });
  svg+='<path d="'+path+'" fill="none" stroke="'+color+'" stroke-width="2"/><text x="78" y="'+(448+21*i)+'" fill="'+color+'">'+esc(l.label+' ('+l.unit+') · '+l.source[0])+'</text>';
  notes.push([l.label,...l.source,l.method?.split('<details>')[0]].filter(Boolean).join(' · '));
 }
 saveSVG('SPHERE-time-series','Earth history',svg,457+lines.length*21,notes);
}
