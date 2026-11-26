/* Zemin/arazi (GH), bina tabloları, ölçekler (KS) */
const R=(g,pts,x,y,a,f,c,al=1)=>{const co=Math.cos(a),si=Math.sin(a),q=[];for(let i=0;i<pts.length;i+=2){const lx=pts[i],ly=pts[i+1]*f;q.push({x:x+lx*co-ly*si,y:y+lx*si+ly*co})}g.fillStyle(c,al).fillPoints(q,true);if(al>=.95)g.lineStyle(1.6/(g.scaleX||1),0x151515,1).strokePoints(q,true)};

let TE='o',FZ=[];
const GH=x=>{if(TE=='o')return GY;const o=(Math.sin(x*.0042+1)*14+Math.sin(x*.0097+2)*8+Math.sin(x*.021)*3)*(.3+.7*(.5+.5*Math.sin(x*.0011+3)))*.8;let m=1;for(let i=0;i<FZ.length;i++){const a=FZ[i][0],b=FZ[i][1],t=x<a?a-x:x>b?x-b:0;if(t<120)m=Math.min(m,t/120)}m=m*m*(3-2*m);return GY-o*m};
const KS0=0;const BTY=[
{w:'grid',c:[8,16],r:[5,9],p:[0xa89f8a,0x9b927e,0xb5ac96,0xb99b7e,0x8e8a86,0xc4b08c,0xb77a55]},
{w:'grid',c:[2,4],r:[10,16],p:[0xc9c3b4,0xb7b2a6,0xa9a49a,0xd2c6a8]},
{w:'band',c:[5,9],r:[6,12],p:[0x6f8ea3,0x5d7f96,0x7b97a8,0x8aa3b3]},
{w:'arch',c:[3,7],r:[3,6],p:[0x9a4f3b,0xa85a44,0x8b4636,0xb3694e]},
{w:'blank',c:[3,5],r:[6,9],p:[0xc9843f,0xb97a3a,0xd09550,0x8d8a82,0xd9c38a]},
{w:'shop',c:[7,14],r:[1,2],p:[0x7d8286,0x8a8f82,0x6f7b7e,0xa3835a]},
{w:'strip',c:[10,18],r:[6,9],p:[0xb9b2a0,0xa8a190,0xc7b7a0,0x9c9f9a]},
{w:'tiny',c:[3,6],r:[2,4],p:[0xd2bd92,0xc6ae80,0xdcc9a2,0xbfa57a]},
{w:'balc',c:[4,8],r:[4,7],p:[0xe3b6a0,0xa8cfb8,0xe8d28c,0x9fc2d9,0xd9a6b6]},
{w:'fact',c:[6,10],r:[3,4],p:[0x8a7f78,0x7a7f84,0x9a8a74]},
{w:'band',c:[3,5],r:[13,18],p:[0x2b3d4f,0x33475c,0x253443]}],
BTL={d:[0,1,2,4,5,6,7,7,7,8,9,3,10],f:[0,0,1,2,3,3,5,6,8,8,9,4,10],n:[0,1,2,2,4,6,9,10,3,10],o:[0,2,5,9]},
BPICK=(e,ri)=>{const a=BTL[e]||BTL.d;return a[Math.min(a.length-1,Math.floor(ri(0,999)/1000*a.length))]},
BDIM=(t,ri)=>{const y=BTY[t]||BTY[0],f=(a,b)=>Math.min(b,a+Math.floor(ri(0,999)/1000*(b-a+1)));return[f(y.c[0],y.c[1]),f(y.r[0],y.r[1])]},
BCOL=(t,k,nt)=>{const a=(BTY[t]||BTY[0]).p;let c=a[Math.abs(k*7+t*3)%a.length];if(nt){const r=(c>>16&255)*.55|0,g=(c>>8&255)*.55|0,b=(c&255)*.55|0;c=r<<16|g<<8|b}return c},
BDW=(g,b,x,y,hs,nt)=>{const t=BTY[b.t|0]?b.t|0:0,w=BTY[t].w,lit=nt&&hs<3,gl=lit?0xffd070:hs==0?0xd9b25a:hs==1?0x2f4254:0x3d5568,mid=b.cx==(b.n>>1),FR=0x3a3a32,door=()=>g.fillStyle(0x2f261c).fillRect(x-7,y-3,14,13).fillStyle(0x8a6a3a).fillRect(x-7,y-3,14,2),grid=()=>{g.fillStyle(FR).fillRect(x-7,y-6,14,12).fillStyle(gl).fillRect(x-6,y-5,12,10).fillStyle(0xffffff,.16).fillRect(x-6,y-5,12,2).fillStyle(FR).fillRect(x-1,y-5,2,10).fillStyle(0xe6dcc6,.55).fillRect(x-8,y+6,16,2)};
 if(b.cy==0){
  if(w=='shop'){if(mid)g.fillStyle(0x1c1c1a).fillRect(x-9,y-8,18,17).fillStyle(0xe6b020).fillRect(x-9,y-8,18,2);else{g.fillStyle(0x6a6f73).fillRect(x-10,y-8,20,17);for(let i=1;i<5;i++)g.fillStyle(0,.25).fillRect(x-10,y-8+i*3.4,20,1);if(hs<2)g.fillStyle(hs?0xc0392b:0x2e7d9a).fillRect(x-11,y-10,22,4)}return}
  if(w=='band'){g.fillStyle(0x24323f).fillRect(x-11,y-8,22,17).fillStyle(0x7fb4d4,.55).fillRect(x-10,y-7,20,7).fillStyle(0x24323f).fillRect(x-1,y-8,2,17);return}
  if(w=='fact'){if(mid||b.cx==(b.n>>1)+1)g.fillStyle(0x4e5256).fillRect(x-11,y-9,22,19).fillStyle(0x2a2c2e).fillRect(x-9,y-7,18,17);else grid();return}
  if(w=='strip'&&b.cx%6==3){g.fillStyle(0x27384a).fillRect(x-7,y-10,14,20).fillStyle(0x5d8db0,.7).fillRect(x-6,y-10,12,12);return}
  if(w=='tiny'){if(mid){g.fillStyle(0x2a241c).fillRect(x-4,y-2,8,12).fillCircle(x,y-2,4)}return}
  if(w=='blank'){if(mid)door();return}
  if(mid)door();else grid();return}
 if(w=='grid'||w=='shop'){grid();return}
 if(w=='band'){const dk=t==10,c=lit?0xffd070:dk?(hs<3?0x41698a:0x2d4a63):hs<2?0x8cc3e0:hs<4?0x5f9bc4:0x4a86b0;g.fillStyle(0x1f2c38).fillRect(x-12,y-7,24,12).fillStyle(c).fillRect(x-12,y-6,24,10).fillStyle(0xffffff,.2).fillRect(x-12,y-6,24,2).fillStyle(0x1f2c38,.8).fillRect(x-1,y-6,2,10);return}
 if(w=='arch'){g.fillStyle(0xeae3d2).fillRect(x-7,y-5,14,14).fillCircle(x,y-5,7).fillStyle(gl).fillRect(x-5,y-4,10,12).fillCircle(x,y-4,5).fillStyle(0xeae3d2).fillRect(x-.7,y-9,1.4,17).fillStyle(0x8f8672).fillRect(x-9,y+8,18,2);return}
 if(w=='blank'){if(hs==0)g.fillStyle(FR).fillRect(x-4,y-2,8,5);if(b.cy%3==1)g.fillStyle(0,.08).fillRect(x-12,y+8,24,2);return}
 if(w=='strip'){if(b.cx%6==3){g.fillStyle(0x27384a).fillRect(x-7,y-10,14,20).fillStyle(lit?0xffd070:0x5d8db0,.85).fillRect(x-6,y-10,12,20).fillStyle(0x27384a).fillRect(x-6,y-1,12,2)}else grid();return}
 if(w=='tiny'){if(hs<5){g.fillStyle(0xd8cfb8).fillRect(x-4,y-4,8,10).fillStyle(lit?0xffd070:0x2a241c).fillRect(x-3,y-3,6,8)}return}
 if(w=='balc'){g.fillStyle(FR).fillRect(x-7,y-8,14,11).fillStyle(gl).fillRect(x-6,y-7,12,9).fillStyle(0xffffff,.16).fillRect(x-6,y-7,12,2);g.fillStyle([0xd35f4a,0x4aa3d3,0xe0b94a][hs%3],.9).fillRect(x-9,y-10,18,2);g.fillStyle(0xf0e8d4,.95).fillRect(x-10,y+3,20,2);for(let i=0;i<5;i++)g.fillStyle(0x6a6458).fillRect(x-9+i*4.5,y+5,1,4);g.fillStyle(0xf0e8d4,.95).fillRect(x-10,y+8,20,1.5);return}
 if(w=='fact'){g.fillStyle(0x3a3a32).fillRect(x-10,y-8,20,14).fillStyle(hs==1?0x4c5a64:0x7a9bb0).fillRect(x-9,y-7,18,12).fillStyle(0x3a3a32).fillRect(x-.7,y-7,1.4,12).fillRect(x-9,y-1.5,18,1.4);return}
 grid()},
BDR=(g,b,x,y,hs)=>{const t=BTY[b.t|0]?b.t|0:0,w=BTY[t].w,n=b.n,mid=b.cx==(n>>1);
 if(t==1||t==10){g.fillStyle(t==10?0x2a3440:0xcfc8b6).fillRect(x-13,y-12,26,3).fillStyle(0,.25).fillRect(x-13,y-9,26,1);if(mid){g.lineStyle(2,0x3a3a32).lineBetween(x,y-12,x,y-36);g.fillStyle(0xe03030).fillCircle(x,y-37,2.2)}if(hs==2&&!mid)g.fillStyle(0x7d8288).fillRect(x-6,y-18,12,6);return}
 if(w=='band'){g.fillStyle(0x2a3440).fillRect(x-13,y-12,26,3);if(hs==2)g.fillStyle(0x8a9096).fillRect(x-7,y-18,14,6).fillStyle(0x6a7076).fillRect(x-7,y-18,14,2);return}
 if(w=='arch'){g.fillStyle(0xe0d6bc).fillRect(x-13,y-13,26,4).fillStyle(0,.22).fillRect(x-13,y-9,26,1);for(let i=0;i<4;i++)g.fillStyle(0xc9bfa5).fillRect(x-12+i*6.5,y-9,3,2);if(hs==3)g.fillStyle(0x7a3f30).fillRect(x-4,y-26,8,14).fillStyle(0x3a3a32).fillRect(x-5,y-27,10,2);return}
 if(w=='blank'){g.fillStyle(0x8a7f6a).fillRect(x-13,y-12,26,3).fillStyle(0,.22).fillRect(x-13,y-9,26,1);if(hs==4)g.fillStyle(0x5b6065).fillRect(x-6,y-20,12,8).fillStyle(0x3a3d40).fillRect(x-6,y-20,12,2);return}
 if(w=='shop'){g.fillStyle(0x8d9398).fillTriangle(x-12,y-10,x-12,y-21,x+12,y-10).fillStyle(0xa9cde0).fillRect(x-12,y-21,2.5,11);return}
 if(w=='tiny'){g.fillStyle(0xe2d3ac).fillRect(x-13,y-12,26,3);if(b.cx==0||b.cx==n-1)g.fillRect(x-13,y-16,26,4);return}
 if(w=='balc'){const m=(n-1)/2,f=c=>Math.max(2,14*(1-Math.abs(c-m)/(m+1))),l=f(b.cx-.5),r=f(b.cx+.5);g.fillStyle(0xb5533c).fillPoints([{x:x-12,y:y-10},{x:x+12,y:y-10},{x:x+12,y:y-10-r},{x:x-12,y:y-10-l}],true).fillStyle(0x7d3a2a).fillRect(x-13,y-12,26,3);return}
 if(w=='fact'){g.fillStyle(0x6b7075).fillRect(x-13,y-12,26,3);if(b.cx==1){g.fillStyle(0x9b4a3a).fillRect(x-4,y-42,8,30).fillStyle(0xe8e8e8).fillRect(x-4,y-32,8,3).fillRect(x-4,y-24,8,3).fillStyle(0x3a3a32).fillRect(x-5,y-44,10,3)}else if(hs==2)g.fillStyle(0x7d8288).fillRect(x-6,y-18,12,6);return}
 g.fillStyle(0xe4dcc4).fillRect(x-13,y-12,26,4).fillStyle(0,.25).fillRect(x-13,y-8,26,1);if(hs==2)g.fillStyle(0x7d8288).fillRect(x-6,y-18,12,6).fillStyle(0x5b6065).fillRect(x-6,y-18,12,2);if(hs==4)g.lineStyle(2,0x3a3a32).lineBetween(x+4,y-12,x+4,y-26)};
const PRP=[0x3a2f26,0x4d3f33,0x5f4f40,0x74624f];
const KS={tank:.59,fuel:.69,truck:.64,inf:.3,aap:.3,drone:.57,shahed:.5,ah6:.45,boat:1,frg:1,ddg:1,bm21:.6,s300:.65,top:.65,pick:.6,cargo:.68,zsu:.6},BK=.7,MP=4.4,HLS={heli:{ps:.37,rr:49.4},cobra:{ps:.49,rr:65.6},hind:{ps:.59,rr:64.5},apache:{ps:.6,rr:53.5},ka52:{ps:.568,rr:56.2}};
