// Profile fields are defined once in explorer-data. Both map views use this list.
export function mapGroups(groups, fields, size=false){
 return Object.entries(groups).map(([label,keys])=>{
  const choices=keys.filter(key=>Object.hasOwn(fields,key));
  if(!size&&choices.includes('fill'))choices.push('type');
  return [label,choices.map(key=>[key,fields[key].name])];
 }).filter(([,keys])=>keys.length);
}

export function sampleSlabs(rows,lookup){
 for(const r of rows){
  const matches=lookup(r);
  // Multiple grids at one location need a cross-section, not an arbitrary pick.
  const [code,depth,uncertainty]=matches.length===1?matches[0]:[null,null,null];
  Object.assign(r,{slabCode:code,slabDepth:depth,slabUnc:uncertainty,
   slabStatus:matches.length>1?'Overlapping models':matches.length?'':'Outside coverage'});
 }
}

export function regionalValue(row,key){
 const stress=row[4];
 switch(key){
  case 'heat':return row[3];
  case 'stress':return stress;
  case 'crustMu':return stress>=18 ? .095 : .032;
  case 'mantleMu':return stress>=18 ? .026 : .019;
 }
}

export function distribution(rows,key,field,reading,category){
 const bins=Array.from({length:field.labels?.length??field.breaks.length+1},()=>({n:0,estimates:0}));
 let missing=0;
 for(const row of rows){
  const value=reading(row,key);
  if(!Number.isFinite(value)){missing++;continue}
  const bin=bins[category(field,value)];
  bin.n++;
  if(!Number.isFinite(row[key]))bin.estimates++;
 }
 return {bins,missing};
}
