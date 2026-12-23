// Local data only. Reject ambiguous columns, skipped geometries and malformed rows.
export function readTable(input){
 const text=input.replace(/^\uFEFF/,'').trim();
 if(text.startsWith('{')){
  const obj=JSON.parse(text);
  if(obj.type!=='FeatureCollection'||!Array.isArray(obj.features)||!obj.features.length)throw Error('Choose a GeoJSON FeatureCollection of points.');
  const rows=obj.features.map(f=>{
   if(f?.geometry?.type!=='Point'||!Array.isArray(f.geometry.coordinates))throw Error('Only GeoJSON Point geometries are supported.');
   const [lon,lat]=f.geometry.coordinates;
   const properties=Object.entries(f.properties||{}).filter(([k])=>!/^(lon|long|longitude|lon_deg|longitude_deg|lat|latitude|lat_deg|latitude_deg)$/i.test(k));
   return {lon,lat,...Object.fromEntries(properties)};
  });
  const columns=[...new Set(rows.flatMap(r=>Object.keys(r)))];
  return [columns,...rows.map(r=>columns.map(k=>Object.hasOwn(r,k)?r[k]:null))];
 }
 const rows=[];let row=[],cell='',quoted=false;
 for(let i=0;i<=text.length;i++){
  const c=text[i]??'\n';
  if(c==='"'){
   if(quoted&&text[i+1]==='"'){cell+='"';i++}else quoted=!quoted;
  }else if(!quoted&&(c===','||c==='\n'||c==='\r')){
   row.push(cell.trim());cell='';
   if(c!==','){if(row.some(Boolean))rows.push(row);row=[]}
  }else cell+=c;
 }
 if(quoted||rows.length<2||rows.some(r=>r.length!==rows[0].length))throw Error('Check the CSV headers, quotes and columns.');
 return rows;
}
const number=s=>typeof s==='number'?s:typeof s==='string'&&s.trim()!==''?Number(s):NaN;
export function parseUpload(text){
 const [names,...rows]=readTable(text);
 if(new Set(names).size!==names.length||names.some(k=>!k||k.length>80)||names.length>100||rows.length>10000)throw Error('Use up to 10,000 rows and 100 unique, nonempty headers of at most 80 characters.');
 const match=re=>names.findIndex(k=>re.test(k));
 const x=match(/^(lon|long|longitude|lon_deg|longitude_deg)$/i),y=match(/^(lat|latitude|lat_deg|latitude_deg)$/i),t=match(/^(age[ _-]?ma|ma|time_ma)$/i);
 const spatial=x>=0&&y>=0;
 if(!spatial&&t<0)throw Error('Include lon and lat in decimal degrees or an age_Ma column for geological time.');
 const keys=names.map((n,i)=>i).filter(i=>!(spatial?[x,y]:[t]).includes(i)&&rows.some(r=>Number.isFinite(number(r[i]))));
 if(!keys.length)throw Error('No numeric fields to compare.');
 const points=rows.map((r,i)=>{
  const lon=number(r[x]),lat=number(r[y]),age=number(r[t]);
  if(spatial?!(Math.abs(lat)<=90&&Math.abs(lon)<=180):!(age>=0&&age<=1000))throw Error('Check row '+(i+2)+'. Use ±180° longitude, ±90° latitude or ages from 0 to 1,000 Ma.');
  const values=keys.map(k=>{const v=number(r[k]);return Number.isFinite(v)?v:null});
  return spatial?{lon,lat,values}:{age,values};
 });
 return {spatial,fields:keys.map(k=>names[k]),points};
}
export function coverage(d){
 const k=d.id;
 if(k==='atlantic')return ['Sites',0,1000,'0–1,000 Ma · 5 Myr · great-circle distance between two inland sites'];
 if(d.kind==='calendar')return k==='modern'?['Global',0,0,'1880–2025 · annual · station and ocean coverage varies']:['Sites',0,0,'2025–26 · M ≥ 4.5 · catalogue snapshot'];
 if(k.startsWith('eq'))return ['Sites',0,0,'2025–26 · M ≥ 4.5 · aftershocks included'];
 if(k.startsWith('slab'))return ['Grid',0,0,'Modern · nearest 0.2° Slab2 node · overlaps excluded'];
 if(k.startsWith('grid'))return ['Grid',0,0,'Modern · 0.2° · coarse near coastlines'];
 if(k.startsWith('region:'))return ['Regional',0,1000,'0–1,000 Ma · 5 Myr · fixed geographic window'];
 if(d.group==='Regional models')return ['Regional',0,0,k==='heat'?'Modern · age-derived · ±10 mW/m² (2σ)':k==='stress'?'Modern · model estimate · experiment 3':'Modern · assumed model parameter'];
 if(d.kind==='atlas')return ['Sites',0,0,k.endsWith('0')?'0 Ma · model match within 300 km':'Modern · profile coverage varies by field'];
 if(d.group==='Global temperature')return ['Global',0,485,'0–485 Ma · stage values · 16th–84th percentiles available'];
 if(d.group==='Sedimentary record')return ['Global',10,540,'10–540 Ma · broad intervals · preservation bias'];
 if(['h0','h5','h6'].includes(k))return ['Global',5,540,'5–540 Ma · 5 Myr samples · geological record bias'];
 if(k==='h4')return ['Global',0,1000,'0–1,000 Ma · 10 Myr counts · sampling bias'];
 return ['Global',0,1000,'0–1,000 Ma · 5 Myr samples · reconstruction dependent'];
}
