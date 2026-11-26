'use strict';
/* Play: HUD, ipuçları, öğretici ve ana draw() */
Object.assign(Play.prototype,{
wx(x){const c=this.cam;return c.scrollX+W*K/2+(x-W/2)/(c.zoom/K)},
wy(y){const c=this.cam;return c.scrollY+H*K/2+(y-H/2)/(c.zoom/K)},
sy(y){const c=this.cam;return H/2+(y-c.scrollY-H*K/2)*(c.zoom/K)},
zset(z){this.zm=Phaser.Math.Clamp(Math.round(z*1000)/1000,.8,1.5);SV.zm=this.zm},
zx(x){this.zset(.8+(Phaser.Math.Clamp(x,W-244,W-106)-(W-244))/138*.7)},
zin(q){if(q.y>52||q.x<W-296||q.x>W-52)return 0;if(q.x<W-254)this.zset(this.zm-.1);else if(q.x<=W-96)this.zx(q.x);else this.zset(this.zm+.1);save();return 1},
pl(u,x,y,w,h,f,b){u.fillStyle(0x151515).fillRect(x,y,w,h).fillStyle(b).fillRect(x+1,y+1,w-2,h-2).fillStyle(f).fillRect(x+3,y+3,w-6,h-6).fillStyle(0xffffff,.1).fillRect(x+3,y+3,w-6,2).fillStyle(0,.18).fillRect(x+3,y+h-5,w-6,2)},
zdraw(u){const s=this,I=0xf0f0f0,bt=x=>s.pl(u,x,10,36,36,0x575757,0x9c9c9c),mg=(x,pl)=>{bt(x);u.lineStyle(3,I).strokeCircle(x+16,26,8).lineBetween(x+22,32,x+29,39).lineBetween(x+12,26,x+20,26);if(pl)u.lineBetween(x+16,22,x+16,30)};mg(W-294,0);mg(W-90,1);bt(W-48);u.lineStyle(3,I).lineBetween(W-40,21,W-20,21).lineBetween(W-40,28,W-20,28).lineBetween(W-40,35,W-20,35);
 s.pl(u,W-252,16,154,24,0x2f3f4e,0x66788a);const kx=W-244+(s.zm-.8)/.7*138;s.pl(u,kx-8,12,16,32,0x8d9299,0xc9cdd2)},
hints(g,u){this.zdraw(u);const s=this,p=s.p,t=s.tm,d=s.sl[s.cur].d,tu=s.mi==0&&s.ts<4,ax=p.x+s.aim.ox,ay=p.y+s.aim.oy,Q=(id,x)=>{if(!SV.hs[id]&&!s.hq.some(h=>h[0]==id)&&!(s.hc&&s.hc[0]==id))s.hq.push([id,x])};
 if(!s.end&&t>1&&!tu){if(s.vk=='jet')Q('jet',s.tch?'Jet durmaz: joystick yönü belirler, burun döner':'Jet durmaz: WASD yönü belirler, burun döner');if(s.vk=='jet')Q('jcr','Binalara çarpma: hız ne kadar yüksekse hasar o kadar büyük');if(d.gd)Q('lock','Güdümlü silah: nişanı hedefe yaklaştır, kilitlenir');if(s.pfire>=0&&s.oe>ARCT)Q('arc','Hedef açı sınırının dışında: atışlar sınıra gider, aracı o yöne çevir');if(d.bm)Q('bomb','Bomba yay çizerek düşer: hedefin önünde bırak');if(s.sl.some(q=>q.rl>0))Q('rl','Cephane bitti, reload otomatik: başka silaha geç')}
 if(!s.hc&&s.hq.length&&!tu&&!s.end){s.hc=s.hq.shift();s.hcT=t+5;SFX.play('hint_popup',1);SV.hs[s.hc[0]]=1;save()}
 if(s.hc&&t>s.hcT)s.hc=null;
 if(s.hc&&!tu){const hy=s.L?s.L.hintY:H-136;s.pl(u,W/2-230,hy,460,30,0x4a4a4a,0x9b9b9b);s.tx.hi.setPosition(W/2,hy+7).setText(s.hc[1])}else s.tx.hi.setText('');
 if(d.gd&&!s.end){const e=s.lock(ax,ay);if(e){const r=Math.max(e.w,e.h)/2+8,k=8+Math.sin(t*10)*2;g.lineStyle(3,0xf2a900);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{const cx=e.x+a*r,cy=e.y+b*r;g.lineBetween(cx,cy,cx-a*k,cy).lineBetween(cx,cy,cx,cy-b*k)})}}},
mhud(u,hide){const s=this,T0=s.tx,cm=s.cm,A=0xf2a900;
 if(hide||!cm||!s.p){T0.ob.setText('');T0.mk.setText('');T0.bn.setText('');return}
 const PW=340,x0=W/2-PW/2,tot=s.tot||0,r=tot>0?Phaser.Math.Clamp((s.done||0)/tot,0,1):0,full=tot>0&&(s.done||0)>=tot;
 if(s.pmi!==s.mi){s.pmi=s.mi;s.pg=r}else s.pg+=(r-s.pg)*.18;
 T0.ob.setText(('GÖREV '+(s.mi+1)+' · '+cm.n).toLocaleUpperCase('tr')).setFontSize(12);if(T0.ob.width>PW-20)T0.ob.setFontSize(10);
 T0.mk.setText((cm.l+' '+(s.done||0)+'/'+tot).toLocaleUpperCase('tr'));
 s.pl(u,x0,8,PW,46,0x3f3f3f,0x9b9b9b);
 u.fillStyle(0x151515).fillRect(x0+10,31,PW-20,16).fillStyle(0x2a2d26).fillRect(x0+11,32,PW-22,14);
 const fw=(PW-22)*s.pg;if(fw>.5)u.fillStyle(full?0xffc21a:0x4fa84f).fillRect(x0+11,32,fw,14).fillStyle(0xffffff,.22).fillRect(x0+11,32,fw,5);
 /* radar şeridi: oyuncu ortada, ±400 m */
 const ry=58,R=4000,hw=PW/2-5,cx=W/2,p=s.p,mx=x=>cx+Phaser.Math.Clamp((x-p.x)/R,-1,1)*hw;
 u.fillStyle(0x151515,.8).fillRect(x0,ry,PW,10).fillStyle(0x23281f,.85).fillRect(x0+1,ry+1,PW-2,8);
 for(let i=-3;i<=3;i++)if(i)u.fillStyle(0xffffff,.12).fillRect(cx+i*hw/4-.5,ry+2,1,6);
 {const cam=s.cam,z=cam.zoom/K,v0=cam.scrollX+W*K/2-W/(2*z),v1=cam.scrollX+W*K/2+W/(2*z);u.fillStyle(0xffffff,.16).fillRect(mx(v0),ry+1,mx(v1)-mx(v0),8)}
 s.en.forEach(e=>{if(e.dead||(e.o&&e.m===s.mi))return;if((e.t=='drone'||e.t=='shahed'||(e.t=='ah6'&&e.st))&&Math.abs(e.x-p.x)<R)u.fillStyle(0xe5322a).fillRect(mx(e.x)-1.5,ry+2,3,6)});
 s.en.forEach(e=>{if(e.dead||!(e.o&&e.m===s.mi))return;u.fillStyle(A,Math.abs(e.x-p.x)>R?.55:1).fillRect(mx(e.x)-1.5,ry+1,3,8)});
 u.fillStyle(0xffffff).fillRect(cx-1.5,ry-1,3,12);
 /* bonus hedef */
 const bo=cm.bo;if(bo&&OBJ[bo[0]]){const k=bo[0],n=bo[1],ok=OBJ[k][1](s,n);T0.bn.setText((OBJ[k][0](n)+(OBJ[k][2]?' '+OBJ[k][2](s,n):'')).toLocaleUpperCase('tr'));
  const bw=T0.bn.width+34,bh=T0.bn.height;u.fillStyle(0,.42).fillRect(W/2-bw/2,70,bw,bh+2);
  const ix=W/2-T0.bn.width/2-9,iy=70+bh/2+1;if(ok)u.lineStyle(2.5,0x7bd36e).beginPath().moveTo(ix-4,iy).lineTo(ix-1,iy+3.5).lineTo(ix+5,iy-4).strokePath();else u.fillStyle(A).fillRect(ix-2.5,iy-2.5,5,5)}else T0.bn.setText('')},
tut(tp,g,u){const s=this,t=s.tm,T=s.tx.tip,tc=s.tch,st=s.ts,A=0xf2a900,C=0xe8d9a8,pl=Math.sin(t*6)*.5+.5;s.tx.sk.setText(s.mi==0&&st<4?'ATLA ›':'');
 if(s.mi==0&&st<4){s.pl(u,W/2-45,136,90,26,0x4a4a4a,0x9b9b9b);
  s.pl(u,W/2-120,44,240,88,0x3f3f3f,0x9b9b9b);
  for(let i=0;i<4;i++)u.fillStyle(i<st?0x6f8f3a:i==st?A:0x4a5240).fillCircle(W/2-30+i*20,56,5);
  const cx=W/2-60,cy=98,K=(x,y,on,n)=>{u.fillStyle(on?A:0x3b4032).fillRoundedRect(cx+x-11,cy+y-11,22,22,4).lineStyle(2,C).strokeRoundedRect(cx+x-11,cy+y-11,22,22,4);for(let i=0;i<n;i++)u.fillStyle(on?0x1d211a:C).fillCircle(cx+x-6+i*6,cy+y,2)};
  if(st==0){if(tc){u.lineStyle(3,C).strokeCircle(cx,cy,28);u.fillStyle(A).fillCircle(cx+Math.cos(t*3)*15,cy+Math.sin(t*3)*15,11)}else{const k=Math.floor(t*2.5)%4;K(0,-22,k==0,0);K(-24,4,k==3,0);K(0,4,k==2,0);K(24,4,k==1,0)}}
  else if(st==1){const ox=Math.cos(t*2.5)*18,oy=Math.sin(t*2.5)*10,mx=cx+ox,my=cy+oy;if(!tc)u.fillStyle(0x3b4032).fillRoundedRect(mx-12,my+8,24,32,10).lineStyle(2,C).strokeRoundedRect(mx-12,my+8,24,32,10);
   u.lineStyle(2,A).strokeCircle(mx,my-8,9).lineBetween(mx-15,my-8,mx-5,my-8).lineBetween(mx+5,my-8,mx+15,my-8).lineBetween(mx,my-23,mx,my-13).lineBetween(mx,my-3,mx,my+7);if(tc)u.fillStyle(C,.85).fillCircle(mx,my+16,10)}
  else if(st==2){const b=pl>.5;if(tc){u.fillStyle(b?A:0x3b4032).fillCircle(cx,cy,24).lineStyle(3,C).strokeCircle(cx,cy,24)}else{u.fillStyle(0x3b4032).fillRoundedRect(cx-14,cy-22,28,44,12).fillStyle(b?A:0x3b4032).fillRoundedRect(cx-14,cy-22,14,18,6).lineStyle(2,C).strokeRoundedRect(cx-14,cy-22,28,44,12).lineBetween(cx-14,cy-4,cx+14,cy-4).lineBetween(cx,cy-22,cx,cy-4)}
   for(let i=0;i<3;i++){const x=(t*120+i*20)%60;u.lineStyle(3,0xfff0b8,1-x/60).lineBetween(cx+34+x,cy,cx+44+x,cy)}}
  else{if(tc){const on=Math.floor(t*1.6)%2;[0,1].forEach(i=>u.fillStyle(on==i?A:0x3b4032).fillRoundedRect(cx-48+i*52,cy-18,44,36,4).lineStyle(3,C).strokeRoundedRect(cx-48+i*52,cy-18,44,36,4))}else{const k=Math.floor(t*1.6)%3;[0,1,2].forEach(i=>K(-30+i*30,0,k==i,i+1))}}
  if(tc){const rg=(x,y,r)=>u.lineStyle(4,A,.4+pl*.6).strokeCircle(x,y,r+pl*5);const L=s.L;if(L&&L.joy&&st==0&&!s.joy)rg(L.joy.x,L.joy.y,L.joy.r+1);if(L&&L.fire&&st==2)rg(L.fire.x,L.fire.y,L.fire.r);if(L&&L.b[1]&&st==3)rg(L.b[1].x,L.b[1].y,Math.min(L.b[1].w,L.b[1].h)/2+2)}
  if(st==2){let n=null,nd=1e9;s.en.forEach(e=>{const d=Math.abs(e.x-s.p.x);if(!e.dead&&e.o&&e.m===s.mi&&d<nd){nd=d;n=e}});if(n){const by=Math.sin(t*8)*5,ty=n.y-n.h/2-34+by;g.fillStyle(A).fillTriangle(n.x-10,ty,n.x+10,ty,n.x,ty+16)}}
  const tw=tc?(s.vk=='jet'?['SOL JOYSTICK\nBURUN YÖNÜ','BOŞ ALANA DOKUN\nNİŞAN AL','ATEŞ DÜĞMESİ\nBASILI TUT','SİLAH DÜĞMESİ\nİLE SEÇ']:['SOL JOYSTICK\nİRTİFA + EĞİM','BOŞ ALANA DOKUN\nNİŞAN AL','ATEŞ DÜĞMESİ\nBASILI TUT','SİLAH DÜĞMESİ\nİLE SEÇ']):['UÇ','NİŞAN','ATEŞ','SİLAH'];T.setColor('#e8e4d0').setFontSize(tc?11:20).setPosition(W/2+(tc?54:80),tc?78:86).setText(tw[st])}
 else if(tp){const py=s.L?s.L.promptY:H-34;T.setColor('#ffffff').setFontSize(13).setPosition(W/2,py+12).setText(tp);s.pl(u,W/2-250,py,500,28,0x4a4a4a,0x9b9b9b)}else T.setText('');
 s.hints(g,u);
 if(s.mi==0&&s.okT!==undefined&&t-s.okT<.8){const k=(t-s.okT)/.8;u.lineStyle(6,0x6f8f3a,1-k).strokeCircle(W/2,200,30+k*60).lineBetween(W/2-18,200,W/2-4,214).lineBetween(W/2-4,214,W/2+20,186)}},
draw(ax,ay){
 const s=this,g=s.g,p=s.p,u=s.ui,cam=s.cam,V=s.V,x0=cam.scrollX+W*K/2-W*K/(2*cam.zoom)-40,x1=cam.scrollX+W*K/2+W*K/(2*cam.zoom)+40;g.clear();s.g2.clear();
 let GR=s._gbR;const gcnt=(a,z)=>{let al=0,cr=0;for(const b of s.bl){if(b.x<a||b.x>z||!b.a)continue;al++;if(b.hp<30)cr++}return al*65536+cr};
 if(GR&&x0>=GR[0]+20&&x1<=GR[1]-20&&gcnt(GR[0],GR[1])===GR[2]);else{const xa=x0-300,xb=x1+300;s._gbR=[xa,xb,gcnt(xa,xb)];s.gb.clear();s.bl.forEach(b=>{if(b.x<xa||b.x>xb)return;const g=s.gb,k=b.k,x=b.ux,y=b.uy;
  if(!b.a){const L=k[b.cx-1],R=k[b.cx+1];if(L&&L[b.cy].a&&R&&R[b.cy].a)g.fillStyle(0x2c2822).fillRect(x-12,y-10,24,20);return}
  const U=b.cy<b.r-1&&!k[b.cx][b.cy+1].a,Rr=k[b.cx+1]&&!k[b.cx+1][b.cy].a,Lf=k[b.cx-1]&&!k[b.cx-1][b.cy].a,Dn=b.cy>0&&!k[b.cx][b.cy-1].a,sd=b.cx*7+b.cy*13+b.bi*5,P=[];
  const ed=(x1,y1,x2,y2,nx,ny,ex,q)=>{P.push({x:x1,y:y1});if(ex)for(let i=1;i<4;i++){const d=((sd+q*5+i*11)*37%7)-1;P.push({x:x1+(x2-x1)*i/4+nx*d,y:y1+(y2-y1)*i/4+ny*d})}};
  ed(x-12,y-10,x+12,y-10,0,1,U,1);ed(x+12,y-10,x+12,y+10,-1,0,Rr,2);ed(x+12,y+10,x-12,y+10,0,-1,Dn,3);ed(x-12,y+10,x-12,y-10,1,0,Lf,4);
  g.fillStyle(b.c).fillPoints(P,true).lineStyle(1.6/BK,0x151515,.55).strokePoints(P,true).fillStyle(0,.16*(1-b.cy/b.r)).fillRect(x-12,y-10,24,20).fillStyle(0,.14).fillRect(x-12,y+9,24,1);
  if(b.cx==0)g.fillStyle(0xffffff,.14).fillRect(x-12,y-10,3,20);if(b.cx==b.n-1)g.fillStyle(0,.2).fillRect(x+7,y-10,5,20);
  const hs=(b.cx*7+b.cy*13+b.bi*5)%6;
  BDW(g,b,x,y,hs,s.me=='n');
  if(b.hp<30)g.fillStyle(0x15130f,.22).fillRect(x-12,y-10,24,20).lineStyle(1.5,0x1d1a14,.7).lineBetween(x-8+hs,y-9,x-2,y+1).lineBetween(x-2,y+1,x+6-hs,y+9);
  if(b.cy==b.r-1)BDR(g,b,x,y,hs)})}
 s.D.forEach(d=>{if(d.x>x0&&d.x<x1){if(d.pts)R(g,d.pts,d.x,d.y,d.a,1,d.c);else g.fillStyle(d.c).fillRect(d.x-d.w/2,d.y-d.h/2,d.w,d.h)}});
 const g2=s.g2;
 s.en.forEach(e=>{if(e.x<x0||e.x>x1){if(e.gr)e.gr.clear();return}const a=(ELM[e.t]&&e.ta!=null)?e.ta:Math.atan2(Math.min(p.y-e.y,-10),p.x-e.x),ks=e.k||1;if(!e.gr)e.gr=s.add.graphics().setDepth(4.95);const tl=(e.t=='drone'||e.t=='shahed'||e.t=='boat'||e.t=='frg'||e.t=='ddg'||e.rb||(e.t=='ah6'&&e.st))?0:Phaser.Math.Clamp(Math.atan2(GH(e.x+12)-GH(e.x-12),24),-.4,.4),cs=Math.cos(tl),sn=Math.sin(tl),lx=e.x,ly=e.y+e.h/ks/2;e.gr.clear().setScale(ks).setRotation(tl).setPosition(e.x-ks*(cs*lx-sn*ly),e.y+e.h/2-ks*(sn*lx+cs*ly));s.g=e.gr;s.dE(e,a-tl);s.g=g;
  if(e.hp<e.mhp&&!e.dc)g.fillStyle(0x1d211a).fillRect(e.x-20,e.y-e.h/2-10,40,5).fillStyle(0xf2a900).fillRect(e.x-20,e.y-e.h/2-10,40*e.hp/e.mhp,5)});
 s.wr.forEach(w=>{if(w.x<x0||w.x>x1){if(w.gr)w.gr.clear();return}w.y=GH(w.x)-w.h/2;const k=w.k||1;if(!w.gr)w.gr=s.add.graphics().setDepth(4.95);w.gr.clear().setScale(k).setPosition(w.x*(1-k),w.y*(1-k));PRD(w.gr,w,s.tm,s.fx)});
 s.sk.forEach(k=>SKD(g,k));
 s.PB.forEach(b=>{const d=b.d,an=Math.atan2(b.vy,b.vx);if(!d.r){const w=d.w||1.5,k0=Math.min(.03,b.age||0),tx=b.x-b.vx*k0,ty=b.y-b.vy*k0;if(b.tr===false)g2.lineStyle(1,0xffe6b0,.14).lineBetween(b.x,b.y,tx,ty);else g2.lineStyle(w*2.6,0xff9a30,.3).lineBetween(b.x,b.y,tx,ty).lineStyle(w,0xfff0b8).lineBetween(b.x,b.y,tx,ty)}else if(d.bm&&!d.len)R(g2,[5.5,0,2.5,-1.5,-5,-1.5,-5,1.5,2.5,1.5],b.x,b.y,an,1,0x33362c);else if(d.ms||d.bm){const L=d.len*BPM,h=Math.max(1.1,d.mm*BPM/2000),wd=!d.wd||b.age>=d.wd;
R(g2,[L*.5,0,L*.4,-h*.55,L*.28,-h,-L*.5,-h,-L*.5,h,L*.28,h,L*.4,h*.55],b.x,b.y,an,1,d.col,.95);
R(g2,[L*.5,0,L*.4,-h*.55,L*.34,-h*.8,L*.34,h*.8,L*.4,h*.55],b.x,b.y,an,1,d.nc,.95);
if(d.wg&&wd){const x1=L*(d.wg[0]+d.wg[1]/2),x0=L*(d.wg[0]-d.wg[1]/2),sp=Math.max(2,d.wg[2]*BPM/2);for(const q of[-1,1])R(g2,[x1,q*h,x0+(x1-x0)*.3,q*(h+sp),x0,q*(h+sp),x0,q*h],b.x,b.y,an,1,0x9a9a8e,.95)}
if(d.fn){const c=L*d.fn[0],sp=Math.max(1.5,d.fn[1]*BPM/2);for(const q of[-1,1])R(g2,[-L*.5+c,q*h,-L*.5+c*.35,q*(h+sp),-L*.5,q*(h+sp),-L*.5,q*h],b.x,b.y,an,1,0x8d8a7c,.95)}
if(d.ch&&b.age>=d.ch){R(g2,[-L*.5,0,-L*.5-14,-6,-L*.5-18,0,-L*.5-14,6],b.x,b.y,an,1,0xd8d8cc,.95)}
if(b.age<d.bt){const f=d.fl*BPM*(.7+.3*Math.random());R(g2,[-L*.5,h*.8,-L*.5-f,0,-L*.5,-h*.8],b.x,b.y,an,1,0xffb040,.9)}}
else if(d.len){const L=d.len*BPM,h=Math.max(1,d.mm*BPM/2000);R(g2,[L*.5,0,L*.3,-h*.85,L*.08,-h,-L*.5,-h,-L*.5,h,L*.08,h,L*.3,h*.85],b.x,b.y,an,1,0xc9c6b6,.94);R(g2,[-L*.5+L*.2,h,-L*.5,h*2.4,-L*.5,h],b.x,b.y,an,1,0x8d8a7c,.94);R(g2,[-L*.5+L*.2,-h,-L*.5,-h*2.4,-L*.5,-h],b.x,b.y,an,1,0x8d8a7c,.94);if(b.age<d.bt){const f=d.fl*BPM*(.7+.3*Math.random());R(g2,[-L*.5,h*.8,-L*.5-f,0,-L*.5,-h*.8],b.x,b.y,an,1,0xffb040,.9)}}
else{R(g2,[4.2,0,2.4,-1,-4.2,-1,-4.2,1,2.4,1],b.x,b.y,an,1,0xc9c6b6);g2.fillStyle(0xffb040,.9).fillCircle(b.x-Math.cos(an)*6,b.y-Math.sin(an)*6,2)}});
 s.eb.forEach(b=>{if(b.len){const an=Math.atan2(b.vy,b.vx),L=b.len*BPM,h=1.1;R(g2,[L*.5,0,L*.3,-h*.8,-L*.5,-h,-L*.5,h,L*.3,h*.8],b.x,b.y,an,1,0xb7b39f,.94);if(b.age<b.fb)R(g2,[-L*.5,h*.8,-L*.5-b.fl*BPM*(.7+.3*Math.random()),0,-L*.5,-h*.8],b.x,b.y,an,1,0xffb040,.9)}else g2.lineStyle(4,0xff6a20,.3).lineBetween(b.x,b.y,b.x-b.vx*.03,b.y-b.vy*.03).lineStyle(1.8,0xffd08a).lineBetween(b.x,b.y,b.x-b.vx*.03,b.y-b.vy*.03)});
 if(s.end!=1){const f=p.f;
  if(s.vk!='heli'){const sa=Math.max(.15,1-(GH(p.x)-p.y)/420);g.fillStyle(0,.25*sa).fillEllipse(p.x,GH(p.x)+3,(80*sa+20)*PSC,6*PSC)}
  if(s.vk=='heli')s.dH(f,...s.arcAim({},ax,ay));
  else{const a=p.ang,J=JDS[s.vid]||JDS.jet,tl=J.tail;R(g,[tl+2,-2,tl-4-(p.sp||V.spd)/V.spd*12-Math.random()*8,0,tl+2,2],p.x,p.y,a,f,0xf2a900,.9);JDr(g,p.x,p.y,a,f,s.vid)}}
 s.fx.forEach(q=>g2.fillStyle(q.c,Math.min(1,q.l/q.m+.2)*(q.c==0x3a3a34?.55:1)).fillCircle(q.x,q.y,q.r*(.6+.4*q.l/q.m)));
 {const w=s.sl[s.cur];if(w)s.arcAim(w.d,ax,ay)}
 if(s.sl[s.cur].d.gd){const t=s.lock(ax,ay);if(t)g2.lineStyle(3,0xd9521e).strokeRect(t.x-t.w/2-6,t.y-t.h/2-6,t.w+12,t.h+12)}
 // HUD
 u.clear();s.pl(u,10,10,252,38,0x2b2b2b,0x969696);u.fillStyle(0x3d3d3d).fillRect(14,14,244,30).fillStyle(0x1a1a1a).fillRect(14,14,244,3);{const r=Math.max(0,p.hp)/V.hp,hd=Math.max(0,Math.min(.1,s.tm-(s.hT===undefined?s.tm:s.hT)));s.hT=s.tm;if(s.hpP===undefined)s.hpP=s.hpG=r;if(r<s.hpP-.0005)s.dmF=Math.min(1,s.dmF+(s.hpP-r)*5+.28);s.hpP=r;s.dmF=Math.max(0,s.dmF-hd*2.2);s.hpG=r>=s.hpG?r:Math.max(r,s.hpG-hd*.35);s.lowHP=r>0&&r<=.3;if(s.hpG>r)u.fillStyle(0xf2c14a).fillRect(14+244*r,14,244*(s.hpG-r),30);u.fillStyle(r>.3?0x35a335:0xc4491c).fillRect(14,14,244*r,30).fillStyle(0xffffff,.2).fillRect(14,14,244*r,7)}
 s.dm=Math.max(s.dm||0,p.x-300);if(s.dm>MD(s.me)){const o=MD(s.me);SV.md[s.me]=s.dm;s.sv=1;for(const n in UK)if(UK[n][0]==s.me&&o<UK[n][1]*PXM&&s.dm>=UK[n][1]*PXM)toast(EN[n]+' haritası açıldı!','ul')}u.fillStyle(0,.38).fillRect(10,87,252,20);u.fillStyle(0x1b4d1d).fillRect(12,62,34,20).fillStyle(0x4fa84f).fillRect(14,64,30,16).fillStyle(0x8fe08f,.5).fillRect(14,64,30,3).fillStyle(0x2e7d32).fillCircle(29,72,5);
 s.tx.tip.setAlpha(Math.max(0,Math.min(1,((s.tch?9:16)-s.tm)/2)));s.tx.zv.setText(s.zm.toFixed(1)+'x');s.tx.hp.setText('HP: '+Math.max(0,Math.ceil(p.hp)));s.tx.mn.setText('$'+SV.m);s.tx.mp.setText('+$'+(s.pd+s.bon)).setX(s.tx.mn.x+s.tx.mn.width+6);s.tx.dd.setText(DF(s.dm).toUpperCase());s.tx.sc.setText('SKOR '+s.sc);s.tx.nb.setText(s.tm<s.nbT?s.nbm:'');
 const L=s.L||ctlLayout(s),JC=INPC.joy;
 s.sl.forEach((w,i)=>{const b=L.b[i],cx=b.x,x0=b.x-b.w/2,y0=b.y-b.h/2,k=L.bs,on=i==s.cur,ar=w.d.ammo>0?w.a/w.d.ammo:1,lv=w.rl>0?0:(w.a<=0||ar<=.15)?2:ar<=.35?1:0,bl=lv==2&&(s.tm*4%2<1);
  s.pl(u,x0,y0,b.w,b.h,lv==2?(bl?0x7a2a22:0x5c2420):lv==1?(on?0x6e5c1c:0x574a18):on?0x666666:0x444444,on?0xffc21a:0x9b9b9b);s.tx.w[i].setColor(lv==2?'#ff6a5a':lv==1?'#ffe14a':on?'#ffffff':'#dfe3d6');
  const by=y0+b.h-9*k,bw=b.w-8*k;u.fillStyle(0x151515).fillRect(x0+4*k,by,bw,5);
  if(w.rl>0)u.fillStyle(0xffc21a).fillRect(x0+4*k,by,bw*(1-w.rl/w.d.rl),5);else u.fillStyle(lv==2?0xe5322a:lv==1?0xffd34d:0x7fb56a).fillRect(x0+4*k,by,bw*Math.max(0,ar),5);
  {const nm=((s.tch?'':(i+1)+' ')+(w.d.sn||w.d.n)).toUpperCase();s.tx.w[i].setPosition(cx,y0+13*k).setFontSize((nm.length>9?9:nm.length>7?10:11)*k).setText(nm+'\n'+(w.rl>0?'···':w.a+'/'+w.d.ammo))}});
 if(s.tch&&L.fire){const F=L.fire,fo=s.pfire>=0&&!s.end,sw=s.sl[s.cur],lv=sw?(sw.rl>0?0:(sw.a<=0?2:0)):0;
  u.fillStyle(0x151515,.9).fillCircle(F.x,F.y,F.r+3).fillStyle(fo?0xffc21a:0x9b9b9b).fillCircle(F.x,F.y,F.r+1).fillStyle(fo?0xb8402a:lv==2?0x4a2a26:0x5c2420).fillCircle(F.x,F.y,F.r-3).fillStyle(0xffffff,.12).fillCircle(F.x,F.y-F.r*.25,F.r*.55);
  s.tx.fb.setPosition(F.x,F.y-8).setFontSize(Math.max(12,F.r*.3)).setText('ATEŞ').setVisible(true)}else s.tx.fb.setText('').setVisible(false);
 if(s.tch&&L.rld){const D=L.rld,sw=s.sl[s.cur],bz=sw&&sw.rl>0,fl=sw&&!bz&&sw.a<sw.d.ammo;
  u.fillStyle(0x151515,.9).fillCircle(D.x,D.y,D.r+3).fillStyle(bz?0xffc21a:0x9b9b9b).fillCircle(D.x,D.y,D.r+1).fillStyle(bz?0x6e5c1c:fl?0x4a4f3a:0x3a3a3a).fillCircle(D.x,D.y,D.r-3).fillStyle(0xffffff,.12).fillCircle(D.x,D.y-D.r*.25,D.r*.55);
  if(bz)u.lineStyle(4,0xffc21a,1).beginPath().arc(D.x,D.y,D.r-1,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-sw.rl/sw.d.rl)).strokePath();
  s.tx.rb.setPosition(D.x,D.y-6).setFontSize(Math.max(10,D.r*.42)).setText('DOLUM').setColor(fl||bz?'#ffffff':'#8a8a8a').setVisible(true)}else s.tx.rb.setText('').setVisible(false);
 if(s.tch&&L.joy){const JL=L.joy,j=s.joy,bx=j?j[0]:JL.x,by=j?j[1]:JL.y,a=j?1:JC.alpha,R=JL.r;
  for(let q=4;q>=1;q--)u.fillStyle(0x9aa690,.08*a).fillCircle(bx,by,R*(.55+q*.11));
  u.lineStyle(2,0xffffff,.3*a).strokeCircle(bx,by,R);if(JC.dead>0)u.lineStyle(1,0xffffff,.14*a).strokeCircle(bx,by,JL.rm*JC.dead);
  {const t=R*.8,z=R*.09;u.fillStyle(0xffffff,.26*a);[[0,-1],[0,1],[-1,0],[1,0]].forEach(([dx,dy])=>{const cx=bx+dx*t,cy=by+dy*t;u.fillTriangle(cx+dx*z,cy+dy*z,cx-dy*z*1.2-dx*z*.6,cy+dx*z*1.2-dy*z*.6,cx+dy*z*1.2-dx*z*.6,cy-dx*z*1.2-dy*z*.6)})}
  let kx=bx,ky=by;if(j){const d=Math.hypot(j[2]-bx,j[3]-by),c=Math.min(JL.rm,d)/(d||1);kx+=(j[2]-bx)*c;ky+=(j[3]-by)*c}
  u.fillStyle(0x2d3128,.5+.35*a).fillCircle(kx,ky,JL.knob).lineStyle(2,0xffffff,.25+.25*a).strokeCircle(kx,ky,JL.knob)}
 let n=null,nd=1e9;s.en.forEach(e=>{if(e.o&&!e.dead&&e.m===s.mi){const d=Math.abs(e.x-p.x);if(d<nd){nd=d;n=e}}});
 s.tx.ar.setText('');s.tx.al.forEach(t=>t.setText(''));{const z=cam.zoom/K,v0=cam.scrollX+W*K/2-W/(2*z),v1=cam.scrollX+W*K/2+W/(2*z),A=[[],[]];s.en.forEach(e=>{if(e.dead)return;const o=e.x<v0?0:e.x>v1?1:-1;if(o<0)return;const d=Math.abs(e.x-p.x);if(e.o&&e.m===s.mi)A[o].push([e,d,0xf2a900]);else if((e.t=='drone'||e.t=='shahed'||(e.t=='ah6'&&e.st))&&d<(e.t=='shahed'?1300:900))A[o].push([e,d,0xe5322a])});let ai=0;A.forEach((a,o)=>{const sd=o?1:-1,rows=a.sort((q,w)=>q[1]-w[1]).slice(0,L.legacy?4:3).map(r=>[Phaser.Math.Clamp(s.sy(r[0].y),o?70:190,H-112),r]).sort((q,w)=>q[0]-w[0]);let py=-99;const ys=[];rows.forEach(([y0])=>{py=Math.max(y0,py+26);ys.push(py)});{let lim=(L.legacy?BY-44:L.top-18);for(let q=ys.length-1;q>=0;q--){ys[q]=Math.min(ys[q],lim);lim=ys[q]-26}}let ri=0;rows.forEach(([y0,[e,d,c]])=>{const y=ys[ri++],x=o?W-22:22;u.fillStyle(0x151515,.9).fillTriangle(x+sd*13,y,x-sd*12,y-14,x-sd*12,y+14).fillStyle(c,.98).fillTriangle(x+sd*10,y,x-sd*9,y-11,x-sd*9,y+11);s.tx.al[ai++].setPosition(o?W-62:62,y-7).setColor(c==0xf2a900?'#ffd34d':'#ff5444').setText(o?Math.round(MT(d))+'M>':'<'+Math.round(MT(d))+'M')})})}
 let tp=null;if(s.mi==0&&s.ts<4){{const sx=p.x+s.aim.ox-cam.scrollX;if(s.ts==1&&s.axb===undefined)s.axb=sx;const q=[s.vk=='jet'?Math.abs(Phaser.Math.Angle.Wrap(p.ang))>.3:Math.hypot(p.vx,p.vy)>60,s.axb!==undefined&&Math.abs(sx-s.axb)>40,s.shot,s.cur!=0][s.ts];if(q){s.ts++;s.okT=s.tm;if(s.ts>=4){SV.td=1;save()}}if(s.ts<4)tp='Adım '+(s.ts+1)+'/4: '+[(s.vk=='jet'?'Sol joystick burnu çevirir, jet hep ileri gider|WASD ile yönü ver, jet hep ileri gider':'Sol joystick: yukarı-aşağı irtifa, sağa-sola eğim|WASD ile uçur'),'Boş alana dokunup sürükleyerek nişan al|Fareyi oynatarak nişan al','Sağdaki ATEŞ düğmesini basılı tut|Sol tık ile ateş et','Silah düğmelerinden birine dokunarak seç|1-'+s.sl.length+' ile silah değiştir'][s.ts].split('|')[s.tch?0:1]}}else if(s.tm<=9)tp=s.tch?'Sol: joystick   Boş alan: nişan   Sağ: silah + ATEŞ':'WASD uçuş   Fare nişan   Sol tık ateş   1-'+s.sl.length+' silah   R dolum';
 s.mhud(u,s.mi==0&&s.ts<4);{const a=s.dmF*.5+(s.lowHP?.07+.06*Math.sin(s.tm*6):0);if(a>.01){const c=0xd01818;u.fillGradientStyle(c,c,c,c,a,a,0,0).fillRect(0,0,W,70).fillGradientStyle(c,c,c,c,0,0,a,a).fillRect(0,H-70,W,70).fillGradientStyle(c,c,c,c,a,0,a,0).fillRect(0,0,90,H).fillGradientStyle(c,c,c,c,0,a,0,a).fillRect(W-90,0,90,H)}}
 s.tut(tp,g,u)
}
});
