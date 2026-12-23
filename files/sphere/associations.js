// Midranks keep equal measurements tied. Inputs must already be paired.
function ranks(values){
 const sorted=[...values].sort((a,b)=>a-b),rank=new Map();
 for(let i=0;i<sorted.length;){
  let j=i+1;
  while(j<sorted.length&&sorted[i]===sorted[j])j++;
  rank.set(sorted[i],(i+j-1)/2);i=j;
 }
 return values.map(v=>rank.get(v));
}
export function association(x,y,ranked=false){
 if(x.length!==y.length||x.length<3)return null;
 if(ranked){x=ranks(x);y=ranks(y)}
 if(x.every(v=>v===x[0])||y.every(v=>v===y[0]))return null;
 const mean=a=>a.reduce((sum,v)=>sum+v,0)/a.length;
 const mx=mean(x),my=mean(y);
 let xx=0,yy=0,xy=0;
 for(let i=0;i<x.length;i++){
  const a=x[i]-mx,b=y[i]-my;
  xx+=a*a;yy+=b*b;xy+=a*b;
 }
 return Math.max(-1,Math.min(1,xy/Math.sqrt(xx*yy)));
}
