function scenery(s,T,SK){const SO=SK*MW;
 const d=T=='d',fo=T=='f',nt=T=='n',oc=T=='o',Rn=Math.random;let sd=(SEED[T]+SK*7919)%2147483646+1;
 const rn=()=>(sd=sd*16807%2147483647)/2147483647,ri=(a,b)=>a+rn()*(b-a),pk=a=>a[Math.floor(rn()*a.length)],
 L=(f,dp)=>s.add.graphics().setScrollFactor(f).setDepth(dp).setPosition((1-f)*DX,(1-f)*DY),
 ht=(x,b,a,fr,ph)=>b+Math.sin(x*.005+ph)*a+Math.sin(x*.013+1+ph)*a*.4+Math.sin(x*fr+ph)*a*.12,
 ridge=(g,f,c,b,a,fr,ph)=>{const m=MW*f+W+40;g.fillStyle(c).beginPath().moveTo(0,H);for(let x=0;x<=m;x+=20)g.lineTo(x,ht(x+SO*f,b,a,fr,ph));g.lineTo(m,H).closePath().fillPath()},
 RG=(f,dp,c,b,a,fr,ph)=>ridge(L(f,dp),f,c,b,a,fr||.1,ph||0),
 strip=(f,dp,b,a,c,ph)=>{RG(f,dp+.02,c,b,a,.1,ph||0);return b+a*1.55+2},
 mk=(k,w,h,fn)=>{if(!s.textures.exists(k)){const g=s.make.graphics({x:0,y:0,add:false});g.scaleCanvas(K,K);fn(g,w,h);g.generateTexture(k,Math.ceil(w*K),Math.ceil(h*K));g.destroy()}return k},
 put=(k,x,y,f,dp,sc,fl)=>s.add.image(x+(1-f)*DX,y+(1-f)*DY,k).setOrigin(.5,1).setScrollFactor(f).setDepth(dp).setScale((sc||1)/K).setFlipX(!!fl),
 gro=(k,f,dp,b,a,fr,ph,gap,s0,s1,dy)=>{const m=MW*f;for(let x=-30;x<m;x+=gap*(.7+rn()*.6))put(k,x,ht(x+SO*f,b,a,fr,ph)+dy,f,dp+.01,ri(s0,s1),rn()<.5)},
 cl=(g,x,y,z)=>{const n=9;for(const[o,c,al,k]of[[0,0xffffff,.14,1.3],[.09,0xc3d0e0,.7,1],[0,0xffffff,.93,.95]])for(let i=0;i<n;i++)g.fillStyle(c,al).fillCircle(x+(i-(n-1)/2)*z*.26,y+o*z-Math.abs(Math.sin(i*1.3+x))*z*.2,z*k*(.24+.1*Math.sin(i*2+x)))};
 // ---- doku (texture) üreticileri ----
 const grove=(w,h,c0,c1,c2)=>mk('gv'+[w,h,c0,c1,c2].join('_'),w,h,g=>{const n=Math.max(3,Math.round(w/7));g.fillStyle(c0).fillRect(0,h*.55,w,h*.45);for(let i=0;i<n;i++){const u=i/(n-1),x=w*(.05+.9*u),r=h*(.16+Rn()*.14),y=h*.56-Math.sin(Math.PI*u)*h*.14-Rn()*h*.1;g.fillStyle(c0).fillCircle(x,y,r);g.fillStyle(Rn()<.5?c1:c0).fillCircle(x-r*.15,y-r*.2,r*.78);g.fillStyle(c2,.75).fillCircle(x-r*.3,y-r*.4,r*.38)}}),
 leafy=(w,h,c1,c2,c3)=>mk('lf'+[w,h,c1,c2,c3].join('_'),w,h,g=>{const bl=[[.5,.36,.3],[.3,.5,.22],[.7,.5,.22],[.38,.24,.2],[.62,.24,.2],[.5,.14,.16]];g.fillStyle(0x4a3322).fillRect(w*.46,h*.5,w*.08,h*.5);bl.forEach(([x,y,r])=>g.fillStyle(c3).fillCircle(w*x+1,h*y+h*.03,w*r));bl.forEach(([x,y,r])=>g.fillStyle(c1).fillCircle(w*x,h*y,w*r*.92));bl.forEach(([x,y,r])=>g.fillStyle(c2,.8).fillCircle(w*x-w*.05,h*y-h*.04,w*r*.5))}),
 pine=(w,h,c1,c2)=>mk('pn'+[w,h,c1,c2].join('_'),w,h,g=>{const cx=w/2;g.fillStyle(0x4a3322).fillRect(cx-w*.04,h*.82,w*.08,h*.18);for(let i=0;i<5;i++){const t=h*(.02+i*.15),b=h*(.3+i*.14),hw=w*(.18+i*.08);g.fillStyle(c2).fillTriangle(cx,t,cx-hw,b,cx+hw,b);g.fillStyle(c1).fillTriangle(cx,t,cx-hw,b,cx,b)}}),
 bush=(w,h,c1,c2)=>mk('bs'+[w,h,c1,c2].join('_'),w,h,g=>{[[.3,.66,.3],[.62,.62,.32],[.5,.46,.28]].forEach(([x,y,r])=>{g.fillStyle(c2).fillCircle(w*x+1,h*y+1,w*r*.9);g.fillStyle(c1).fillCircle(w*x-1,h*y-1,w*r*.75)})}),
 rock=(w,h,c1,c2)=>mk('rk'+[w,h,c1,c2].join('_'),w,h,g=>{g.fillStyle(c2).fillEllipse(w*.5,h*.7,w,h*.6);g.fillStyle(c1).fillEllipse(w*.45,h*.62,w*.85,h*.5);g.fillStyle(0xffffff,.18).fillEllipse(w*.38,h*.5,w*.4,h*.2);g.fillStyle(c2).fillEllipse(w*.8,h*.78,w*.36,h*.34)}),
 palm=(w,h)=>mk('pm'+w+'_'+h,w,h,g=>{const cx=w*.5,tx=w*.55,ty=h*.18;g.lineStyle(Math.max(3,w*.07),0x6b4a2a).beginPath().moveTo(cx,h).lineTo(cx-w*.04,h*.6).lineTo(tx,ty).strokePath();for(let i=0;i<7;i++){const a=-Math.PI*(.05+.9*i/6),l=w*.48,ex=tx+Math.cos(a)*l,ey=ty+Math.sin(a)*l*.5+l*.32;g.fillStyle(i%2?0x3f6e2a:0x4f8434).fillTriangle(tx,ty,(tx+ex)/2+Math.sin(a)*4,(ty+ey)/2-7,ex,ey)}g.fillStyle(0x5a3b1e).fillCircle(tx,ty+2,2.5)}),
 cactus=(w,h,c1,c2)=>mk('cc'+[w,h,c1,c2].join('_'),w,h,g=>{const cx=w/2,t=w*.16;g.fillStyle(c1).fillRoundedRect(cx-t,0,t*2,h,t);g.fillStyle(c2).fillRect(cx+t*.1,t,t*.9,h-t);g.fillStyle(c1);g.fillRoundedRect(w*.08,h*.42,cx-w*.08,t*1.3,t*.6);g.fillRoundedRect(w*.08,h*.18,t*1.3,h*.4,t*.6);g.fillRoundedRect(cx,h*.52,w*.92-cx,t*1.3,t*.6);g.fillRoundedRect(w*.92-t*1.3,h*.3,t*1.3,h*.4,t*.6)}),
 panel=(w,h,body,roof,win)=>mk('pb'+[w,h,body,roof,win].join('_'),w,h,g=>{g.fillStyle(body).fillRect(0,0,w,h);g.fillStyle(0,.12).fillRect(w*.82,0,w*.18,h);g.fillStyle(0xffffff,.12).fillRect(0,0,w*.05,h);g.fillStyle(roof).fillRect(0,0,w,Math.max(2,h*.09));g.fillStyle(0,.12).fillRect(w*.5-1,h*.09,2,h*.91);const cw=6,nx=Math.floor((w-4)/cw),ny=Math.floor((h*.9-3)/7);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)g.fillStyle(win,Rn()<.15?.45:.9).fillRect(2+i*cw+(w-4-nx*cw)/2,h*.12+j*7,3.6,3.6);g.fillStyle(0xffffff,.16).fillRect(0,h*.09,w,1)}),
 adobe=(w,h,body,ex)=>mk('ad'+[w,h,body,ex].join('_'),w,h,g=>{const top=ex==1?w*.3:ex==3?7:3;g.fillStyle(body).fillRect(0,top,w,h-top);if(ex==1)g.fillCircle(w*.5,top+1,w*.27);if(ex==3)g.fillStyle(0x8a8f95).fillRect(w*.3,0,w*.3,top+1);g.fillStyle(0,.14).fillRect(w*.78,top,w*.22,h-top);g.fillStyle(0xffffff,.14).fillRect(0,top,w,2);g.fillStyle(0x4a3b28,.85);const nx=Math.floor(w/11),ny=Math.floor((h-top-12)/12);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)g.fillRect(4+i*11+(w-8-nx*11)/2,top+6+j*12,4,6);g.fillStyle(0x3a2d1d).fillRect(w*.42,h-9,w*.16,9)}),
 mina=h=>mk('mn'+h,Math.round(h*.2),h,g=>{const w=Math.round(h*.2);g.fillStyle(0xe2d4b0).fillRect(w*.25,h*.2,w*.5,h*.8);g.fillStyle(0,.15).fillRect(w*.55,h*.2,w*.2,h*.8);g.fillStyle(0xd4c29a).fillRect(w*.1,h*.5,w*.8,3);g.fillStyle(0xcdb98e).fillTriangle(w*.5,0,w*.2,h*.22,w*.8,h*.22)}),
 tower=(w,h,body,lit)=>mk('tw'+[w,h,body,lit].join('_'),w,h,g=>{g.fillStyle(body).fillRect(0,h*.06,w,h*.94);g.fillStyle(0xffffff,.07).fillRect(0,h*.06,w*.12,h*.94);g.fillStyle(0,.25).fillRect(w*.78,h*.06,w*.22,h*.94);g.fillStyle(body).fillRect(w*.3,0,w*.4,h*.08);g.fillStyle(0x8892b8).fillRect(w*.5-.5,0,1,h*.04);const nx=Math.max(1,Math.floor((w-4)/5)),ny=Math.floor((h*.9-4)/6);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const on=Rn()<lit;g.fillStyle(on?(Rn()<.8?0xffd878:0xbcd4ff):0x0c1226,on?.95:.7).fillRect(2.5+i*5+(w-4-nx*5)/2,h*.1+j*6,2.6,3.2)}}),
 lamp=()=>mk('lp',90,80,g=>{g.fillStyle(0x2a2f36).fillRect(44,14,3,66);g.fillRect(44,12,16,3);for(let i=4;i>=1;i--)g.fillStyle(0xffd478,.07).fillCircle(58,18,i*10);g.fillStyle(0xfff0b8).fillRect(55,15,7,3)}),
 patch=(w,h,c,a)=>mk('pt'+[w,h,c,a].join('_'),w,h,g=>g.fillStyle(c,a).fillEllipse(w/2,h/2,w,h)),
 cap=w=>mk('cp'+w,w,6,g=>{g.fillStyle(0xffffff,.5).fillEllipse(w*.5,3,w,3);g.fillStyle(0xffffff,.3).fillEllipse(w*.3,5,w*.5,2)}),
 fship=(w,c)=>mk('sh'+w+'_'+c,w,Math.round(w*.4),g=>{const h=w*.4;g.fillStyle(c).fillPoints([{x:0,y:h*.62},{x:w,y:h*.6},{x:w*.9,y:h},{x:w*.08,y:h}],true);g.fillRect(w*.25,h*.28,w*.4,h*.34);g.fillRect(w*.38,h*.08,w*.16,h*.22);g.fillStyle(0xffffff,.5).fillRect(w*.27,h*.4,w*.36,2)}),
 lh=()=>mk('lh',46,96,g=>{g.fillStyle(0x4d5b63).fillEllipse(23,90,46,16);g.fillStyle(0x6a7882).fillEllipse(19,86,30,12);g.fillStyle(0xf2f2f0).fillPoints([{x:16,y:84},{x:30,y:84},{x:27,y:26},{x:19,y:26}],true);g.fillStyle(0xc44a3a).fillPoints([{x:17.6,y:62},{x:28.6,y:62},{x:27.9,y:48},{x:18.2,y:48}],true);g.fillStyle(0x2d3236).fillRect(17,20,12,6);g.fillStyle(0xffe08a).fillRect(19,12,8,8);g.fillStyle(0xc44a3a).fillTriangle(23,2,16,12,30,12)}),
 gull=()=>mk('gl',16,8,g=>{g.lineStyle(1.6,0xf4f6f8).beginPath().moveTo(0,5).lineTo(4,1).lineTo(8,5).lineTo(12,1).lineTo(16,5).strokePath()}),
 stack=(w,h)=>mk('st'+w+'_'+h,w,h,g=>{g.fillStyle(0x4d5560).fillPoints([{x:0,y:h},{x:w*.12,y:h*.4},{x:w*.3,y:h*.1},{x:w*.5,y:h*.22},{x:w*.62,y:0},{x:w*.82,y:h*.35},{x:w,y:h}],true);g.fillStyle(0x6a737e).fillPoints([{x:w*.12,y:h*.4},{x:w*.3,y:h*.1},{x:w*.4,y:h*.5},{x:w*.2,y:h}],true);g.fillStyle(0xffffff,.5).fillEllipse(w*.5,h*.98,w*1.05,5)});
 // ---- bulutlar ----
 // ---- ORMAN ----
 if(fo){
  RG(.06,.8,0xa4bdca,GY-150,38,.04,2);
  RG(.1,1,0x86a898,GY-102,24,.07,0);gro(grove(64,26,0x86a898,0x93b5a3,0xa4c4b2),.1,1,GY-102,24,.07,0,36,.8,1.1,8);
  RG(.18,1.2,0x5f8f64,GY-82,20,.09,4);gro(grove(64,28,0x5f8f64,0x6fa070,0x82b57f),.18,1.2,GY-82,20,.09,4,36,.8,1.2,8);
  const pal=[[0xd9cdb0,0x8d8d86],[0xb7bcc0,0x7a7f86],[0xc9b99c,0x86796a],[0xa9aeb4,0x6f747c],[0xdfd5c0,0x9a9486]],by=strip(.28,1.4,GY-52,5,0x4a7a4a,3);
  for(let x=-30,m=MW*.28;x<m;x+=ri(36,86)){const p=pk(pal);put(panel(pk([44,60,76,92]),pk([28,36,44]),p[0],p[1],0x45627a),x,by,.28,1.4,1,rn()<.5)}
  gro(grove(70,30,0x4a7a4a,0x5c8f56,0x72a868),.28,1.44,GY-52,5,.1,3,36,.9,1.2,10);
  RG(.45,1.6,0x3f7a36,GY-36,12,.2,5);gro(grove(80,36,0x3f7a36,0x4e8f40,0x68aa50),.45,1.6,GY-36,12,.2,5,40,.9,1.3,10);
  RG(.7,1.8,0x3f8a2c,GY-12,6,.15,1);gro(grove(90,30,0x3f8a2c,0x53a038,0x70bd4a),.7,1.8,GY-12,6,.15,1,46,.8,1.2,6);
  for(let x=0;x<MW;x+=ri(60,140))put(patch(pk([90,140,200]),pk([14,22,30]),rn()<.5?0x8be04e:0x2a6a1a,.16),x,GH(x+SO)+ri(14,H-GH(x+SO)-4),1,3.1,1);
  const gc=[[0x3d8f35,0x6bbd4e,0x2c6d27],[0x4a9a3a,0x7cc65a,0x336f2b],[0x2f7a30,0x56a443,0x225c25],[0x6a9a2e,0x95c746,0x4d7a22]];
  for(let x=24;x<MW;x+=ri(34,100)){const u=rn(),yb=GH(x+SO)+3+u*(H-GH(x+SO)-24),sc=.55+.75*u,r=rn(),c=pk(gc);let k;if(r<.45)k=leafy(40,56,c[0],c[1],c[2]);else if(r<.8)k=pine(30,64,c[1],c[2]);else k=bush(34,20,c[0],c[2]);put(k,x,yb,1,4+yb/1000,sc,rn()<.5)}
 }
 // ---- ÇÖL ----
 else if(d){
  {const g=L(.06,.8),m=MW*.06;for(let x=30;x<m;x+=ri(170,300)){const w=ri(70,150),h=ri(26,54),b=GY-76;g.fillStyle(0xcdb48c).fillPoints([{x,y:b},{x:x+10,y:b-h},{x:x+w-10,y:b-h},{x:x+w,y:b}],true);g.fillStyle(0xbea27a).fillPoints([{x:x+w*.6,y:b-h},{x:x+w-10,y:b-h},{x:x+w,y:b},{x:x+w*.62,y:b}],true)}ridge(g,.06,0xdbc7a4,GY-122,26,.05,1)}
  RG(.1,1,0xd9bf8f,GY-96,22,.03,0);
  RG(.18,1.2,0xcaa974,GY-80,18,.07,4);gro(grove(50,16,0xcaa974,0xa9944f,0xbba95e),.18,1.2,GY-80,18,.07,4,90,.8,1.2,6);
  const by=strip(.28,1.4,GY-52,5,0xc29f6a,3);
  for(let x=-30,m=MW*.28;x<m;x+=ri(34,80)){rn();put(adobe(pk([30,44,58]),pk([24,34,46]),pk([0xd8c39a,0xcdb68a,0xe0cfa8,0xbfa57a]),pk([0,0,0,1,3])),x,by,.28,1.4,1,rn()<.5)}
  gro(grove(60,18,0xc29f6a,0xa8924f,0xbfa95e),.28,1.43,GY-52,5,.1,3,60,.8,1.2,8);gro(palm(34,64),.28,1.46,GY-52,5,.1,3,120,.45,.75,8);
  RG(.45,1.6,0xcaa56a,GY-36,12,.2,5);gro(grove(70,20,0xcaa56a,0xa49150,0xbba95e),.45,1.6,GY-36,12,.2,5,70,.8,1.2,8);
  RG(.7,1.8,0xd9bb7e,GY-10,8,.1,1);
  for(let x=0;x<MW;x+=ri(60,140))put(patch(pk([90,140,200]),pk([14,22,30]),rn()<.5?0xe8d4a0:0x8b6b3a,.18),x,GH(x+SO)+ri(14,H-GH(x+SO)-4),1,3.1,1);
  for(let x=24;x<MW;x+=ri(40,120)){const u=rn(),yb=GH(x+SO)+3+u*(H-GH(x+SO)-24),sc=.55+.7*u,r=rn();let k;if(r<.3)k=cactus(26,54,0x4f7a3a,0x3a5f2c);else if(r<.55)k=rock(36,20,0x9c8a6a,0x7a6a50);else if(r<.85)k=bush(34,18,0x8f8a4a,0x6f6b38);else k=palm(40,76);put(k,x,yb,1,4+yb/1000,sc,rn()<.5)}
 }
 // ---- GECE ŞEHRİ ----
 else if(nt){
  RG(.06,.8,0x1c2b4c,GY-140,34,.04,2);RG(.1,1,0x17233f,GY-104,22,.07,0);
  const sk=(f,dp,b,a,gc,body,lit,ws,hs,gap)=>{const by=strip(f,dp,b,a,gc,2);for(let x=-20,m=MW*f;x<m;x+=ri(gap*.6,gap*1.3))put(tower(pk(ws),pk(hs),body,lit),x,by,f,dp,1)};
  sk(.14,1.1,GY-80,3,0x131a33,0x1b2444,.18,[18,24,32],[70,100,130],34);
  sk(.22,1.25,GY-66,3,0x161e38,0x242e52,.32,[20,28,36],[52,78,104],32);
  sk(.32,1.4,GY-52,5,0x1b2620,0x2c3760,.5,[24,32,44],[40,56,76],36);
  gro(grove(70,30,0x1b2620,0x24352a,0x2f4a38),.32,1.44,GY-52,5,.1,2,40,.9,1.2,10);
  RG(.45,1.6,0x18241b,GY-36,12,.2,5);gro(grove(80,34,0x18241b,0x213127,0x2d4034),.45,1.6,GY-36,12,.2,5,40,.9,1.3,10);
  RG(.7,1.8,0x16221a,GY-12,6,.15,1);gro(grove(90,28,0x16221a,0x1f3025,0x2a4232),.7,1.8,GY-12,6,.15,1,46,.8,1.2,6);
  for(let x=0;x<MW;x+=ri(60,140))put(patch(pk([90,140,200]),pk([14,22,30]),0x000000,.22),x,GH(x+SO)+ri(14,H-GH(x+SO)-4),1,3.1,1);
  for(let x=24;x<MW;x+=ri(40,110)){const u=rn(),yb=GH(x+SO)+3+u*(H-GH(x+SO)-24),sc=.55+.75*u,r=rn();let k;if(r<.45)k=leafy(38,54,0x1d3326,0x2a4a36,0x142219);else if(r<.8)k=pine(28,62,0x2a4a36,0x1a3022);else k=bush(32,18,0x1d3326,0x142219);put(k,x,yb,1,4+yb/1000,sc,rn()<.5)}
  for(let x=150;x<MW;x+=ri(230,360)){const yb=GH(x+SO)+ri(6,40);put(lamp(),x,yb,1,4+yb/1000,.6)}
 }
 // ---- DENİZ ----
 else{
  const band=(f,dp,y,c)=>{const g=L(f,dp);g.fillStyle(c).fillRect(0,y,MW*f+W+40,H-y)},
  isl=(f,dp,c,b,a,ph)=>{const g=L(f,dp),m=MW*f+W+40;g.fillStyle(c).beginPath().moveTo(0,b);for(let x=0;x<=m;x+=14){const v=Math.sin((x+SO*f)*.0045+ph)+.6*Math.sin((x+SO*f)*.012+ph*2)-.55;g.lineTo(x,b-Math.max(0,v)*a)}g.lineTo(m,b).closePath().fillPath()},
  caps=(f,dp,y0,y1,gap,s0,s1)=>{const m=MW*f;for(let x=0;x<m;x+=gap*(.5+rn()))put(cap(pk([16,24,34])),x,ri(y0,y1),f,dp,ri(s0,s1))};
  isl(.06,.8,0xa9c1cf,GY-86,60,1);band(.06,.85,GY-86,0x8db5cb);
  isl(.1,1,0x8fa9b6,GY-72,34,3);band(.1,1.05,GY-72,0x78a5c1);
  for(let x=60,m=MW*.1;x<m;x+=ri(180,380))put(fship(pk([26,34,44]),0x9db3c1),x,GY-70,.1,1.06,1);
  band(.18,1.2,GY-58,0x65a0bf);
  for(let x=80,m=MW*.18;x<m;x+=ri(260,520))put(fship(pk([40,52,64]),0x8aa0ae),x,GY-55,.18,1.21,1,rn()<.5);
  band(.28,1.4,GY-44,0x5390b3);
  for(let x=300,m=MW*.28;x<m;x+=ri(900,1500))put(lh(),x,GY-40,.28,1.41,1);
  RG(.45,1.6,0x4584a8,GY-28,5,.2,2);RG(.7,1.8,0x3a779c,GY-12,4,.3,1);
  caps(.18,1.22,GY-56,GY-46,60,.5,.9);caps(.28,1.42,GY-42,GY-30,50,.6,1);caps(.45,1.62,GY-26,GY-14,50,.8,1.3);caps(.7,1.82,GY-10,GY-2,50,1,1.5);
  for(let x=0;x<MW;x+=ri(30,90)){const u=rn(),yb=GY+5+u*(H-GY-12);put(cap(pk([16,24,34])),x,yb,1,3.1,.8+u*1.4)}
  for(let i=0;i<16;i++){const gi=put(gull(),ri(0,MW*.15),ri(50,210),pk([.08,.12,.2]),1.9,ri(.9,1.8));s.tweens.add({targets:gi,y:gi.y+ri(4,9),duration:ri(1200,2200),yoyo:true,repeat:-1})}
  for(let x=400;x<MW;x+=ri(600,1100)){const yb=GY+ri(10,H-GY-10);put(stack(pk([40,60,80]),pk([30,44,60])),x,yb,1,4+yb/1000,1)}
 }
}

