/* Çizim yardımcıları: MU, RS, DK, FP */
const MU=(c,f)=>(((c>>16&255)*f|0)<<16)|(((c>>8&255)*f|0)<<8)|((c&255)*f|0);
const RS=(g,pts,x,y,a,f,c,al,yc)=>{const co=Math.cos(a),si=Math.sin(a),q=[],o=[];for(let i=0;i<pts.length;i+=2){const lx=pts[i],ly=pts[i+1]*f;q.push({x:x+lx*co-ly*si,y:y+lx*si+ly*co})}for(let i=0;i<q.length;i++){const A=q[i],B=q[(i+1)%q.length],ia=A.y<=yc,ib=B.y<=yc;if(ia)o.push(A);if(ia!=ib){const t=(yc-A.y)/(B.y-A.y);o.push({x:A.x+(B.x-A.x)*t,y:yc})}}if(o.length>2){g.fillStyle(c,al).fillPoints(o,true);if(al>=.95)g.lineStyle(1.6,0x151515,1).strokePoints(o,true)}};
const DK=(c,d)=>(Math.max(0,(c>>16&255)-d)<<16)|(Math.max(0,(c>>8&255)-d)<<8)|Math.max(0,(c&255)-d);
const FP=(g,x,y,f,pts,c,al=1)=>{const q=[];for(let i=0;i<pts.length;i+=2)q.push({x:x+pts[i]*f,y:y+pts[i+1]});g.fillStyle(c,al).fillPoints(q,true);if(al>=.95)g.lineStyle(1.6/(g.scaleX||1),0x151515,1).strokePoints(q,true)},RC=(a,b,c,d)=>[a,b,c,b,c,d,a,d];
