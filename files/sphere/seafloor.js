// Shared decoding and cell lookup for the map and the trench catalogue.
// Coordinates are degrees east/north. Returned units are Myr, m and m.
export function seafloorGrid(buffer){
  const w=1800,h=900,n=w*h;
  const data=new Uint8Array(buffer);
  if(data.length!==5*n)throw Error('Unexpected size of seafloor grids');
  const value=(i,j)=>{
    if(!data[2*n+i])return null;
    if(j===1)return data[2*n+i]*50;
    const k=j===0?i:i+3*n,v=data[k]+256*data[k+n];
    return v===65535?null:v*(j===0?.5:10);
  };
  function sampleCell(x,y){
    const ix=Math.floor(((x+180)%360+360)%360*5)%w,iy=Math.min(h-1,Math.max(0,Math.floor((90-y)*5))),i=iy*w+ix;
    return [0,1,2].map(j=>value(i,j));
  }
  return {w,h,n,data,value,sampleCell};
}
