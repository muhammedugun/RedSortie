/* Play sahnesi: sınıf iskeleti + create(). Diğer metotlar play-*.js dosyalarında Object.assign ile eklenir. */
class Play extends Phaser.Scene{
constructor(){super('p')}
init(d){this.vid=d.v;this.vk=VEH[d.v].k||d.v;this.me=d.m||'d';this.mi=0}
bx(i){const L=this.L;return L&&L.b[i]?L.b[i].x:W-82-((this.sl?this.sl.length:3)-1-i)*84}
create(){
 const s=this,B=VEH[s.vid],U=SV.uu[s.vid],V={...B,hp:B.hp*(1+.1*U[0]),spd:B.spd*(1+.04*U[1]),acc:B.acc*(1+.05*U[5])};s.V=V;s.F=flightBuild(s.vid,U);TE=s.me;FZ=[];s.ms=[];s.nz=0;s.sk0=0;s.gk0=0;s.ch={};s.gi={};s.cnt={};s.fkc={};s.hd=SV.hm&&SV.hm[s.me]&&HOK(s.me)?2:1;s.pd=0;s.bon=0;s.nc=0;s.hpP=s.hpG=s.hT=undefined;s.dmF=0;s.pg=0;s.pmi=-1;s.cam=s.cameras.main;s.cam.setBackgroundColor('#7da2d4');
 const sky=s.add.graphics().setScrollFactor(0).setDepth(0).setPosition(DX,DY);
 const C=Phaser.Display.Color,c1=C.ValueToColor(TH[s.me].s1),c2=C.ValueToColor(TH[s.me].s2);for(let i=0;i<24;i++){const o=C.Interpolate.ColorWithColor(c1,c2,23,i);sky.fillStyle(C.GetColor(o.r,o.g,o.b)).fillRect(-W,i*GY/23-(i?0:H),3*W,GY/23+2+(i?0:H))}
 for(let i=1;i<8;i++)sky.fillStyle(TH[s.me].gl,.04).fillCircle(230,150,i*34);
 if(s.me=='n'){for(let i=0;i<90;i++)sky.fillStyle(0xffffff,.3+Math.random()*.6).fillRect(Math.random()*W,Math.random()*GY*.7,1.5,1.5);{const ax=230,ay=140,ra=22,bx=240,by=134,rb=20,t0=Math.atan2(ay-by,ax-bx),A=[],B=[];for(let i=0;i<=48;i++){const a=t0-Math.PI+i*Math.PI/24,x=ax+Math.cos(a)*ra,y=ay+Math.sin(a)*ra;if(Math.hypot(x-bx,y-by)>=rb)A.push({x,y})}for(let i=48;i>=0;i--){const a=t0-Math.PI+i*Math.PI/24,x=bx+Math.cos(a)*rb,y=by+Math.sin(a)*rb;if(Math.hypot(x-ax,y-ay)<=ra)B.push({x,y})}sky.fillStyle(0xe8ecff).fillPoints(A.concat(B),true)}}
 if(s.me=='n')s.add.rectangle(-W+DX,-H+DY,3*W,3*H,0x050a1e,.3).setOrigin(0).setScrollFactor(0).setDepth(7);
 const hz=s.add.graphics().setScrollFactor(0).setDepth(2.5).setPosition(DX,DY);hz.fillGradientStyle(TH[s.me].s2,TH[s.me].s2,TH[s.me].s2,TH[s.me].s2,0,0,.3,.3).fillRect(-W,GY-200,3*W,200);
 const vg=s.add.graphics().setScrollFactor(0).setDepth(8);vg.fillGradientStyle(0,0,0,0,.2,.2,0,0).fillRect(0,0,W,110);vg.fillGradientStyle(0,0,0,0,0,0,.25,.25).fillRect(0,H-140,W,140);vg.fillGradientStyle(0,0,0,0,.12,0,.12,0).fillRect(0,0,150,H);vg.fillGradientStyle(0,0,0,0,0,.12,0,.12).fillRect(W-150,0,150,H);
 {const q=TH[s.me].gr,css=c=>'#'+c.toString(16).padStart(6,'0'),CW=1650;s.gnd=ci=>{let g0=(SEED[s.me]*31+ci*977)%2147483646+1;const R0=()=>(g0=g0*16807%2147483647)/2147483647;const ox=ci*CW,key='gnd'+ci;if(s.textures.exists(key))s.textures.remove(key);const cv=s.textures.createCanvas(key,CW*K,H*K),ctx=cv.getContext();ctx.scale(K,K);
 ctx.beginPath();ctx.moveTo(0,H);for(let x=0;x<=CW;x+=10)ctx.lineTo(x,GH(ox+x));ctx.lineTo(CW,H);ctx.closePath();
 const gd=ctx.createLinearGradient(0,GY-30,0,H);gd.addColorStop(0,css(q[1]));gd.addColorStop(1,css(q[0]));ctx.fillStyle=gd;ctx.fill();
 ctx.save();ctx.clip();ctx.globalAlpha=.55;ctx.fillStyle=css(q[2]);ctx.fillRect(0,GY+34,CW,H);
 for(let k=0;k<260;k++){const x=R0()*CW,y0=GH(ox+x)+4;ctx.globalAlpha=.08+R0()*.08;ctx.fillStyle=R0()<.5?'#000':'#fff';ctx.fillRect(x,y0+R0()*(H-y0-4),2+R0()*5,1+R0()*2)}
 ctx.restore();ctx.globalAlpha=1;
 if(s.me!='o'){ctx.lineWidth=12;ctx.strokeStyle='rgba(43,37,27,.35)';ctx.beginPath();for(let x=0;x<=CW;x+=10)ctx[x?'lineTo':'moveTo'](x,GH(ox+x)+14);ctx.stroke()}
 ctx.lineWidth=2;ctx.strokeStyle='rgba(255,255,255,.1)';ctx.beginPath();for(let x=0;x<=CW;x+=10)ctx[x?'lineTo':'moveTo'](x,GH(ox+x)+1);ctx.stroke();
 cv.refresh();s.gi[ci]=s.add.image(ox,0,key).setOrigin(0).setDepth(3).setScale(1/K)}}
 s.g=s.add.graphics().setDepth(5);s.g2=s.add.graphics().setDepth(7.5);s.gb=s.add.graphics().setDepth(4.9).setScale(BK).setPosition(0,GY*(1-BK));s.ui=s.add.graphics().setScrollFactor(0).setDepth(9);
 const cols=TH[s.me].cols;s.cc=[{},{}];s._gbR=null;s.bl=[];s.bd=[];s.D=[];s.fx=[];s.PB=[];s.eb=[];s.en=[];s.sk=[];s.wr=[];


 s.sl=LO(s.vid).map(k=>{const w=WP[k],ov=(RV[s.vid]||{})[k],kk=ov?ov/w.rate:1,d={...w,...((RB[s.vid]||{})[k]||{}),sfk:k,n:WN(s.vid,k)[0],sn:WN(s.vid,k)[1],rate:ov||w.rate,dmg:w.dmg*kk*(1+.05*U[2]),rl:w.rl*(1-.04*U[3]),ammo:Math.max(1,Math.round(((AM[s.vid]||{})[k]||w.ammo/kk)*(1+.05*U[4])/5))};return{d,a:d.ammo,rl:0,cd:0}});s.cur=0;s.pcur=0;s.pfire=-1;s.plk=null;
 s.p={x:170,y:300,vx:0,vy:0,hp:V.hp,ang:0,f:1};s.sc=0;s.done=0;s.end=0;s.tm=0;s.aim={ox:300,oy:60};
 s.tch=s.sys.game.device.os.desktop?0:1;s.ts=SV.td?4:0;s.shot=0;s.mb={sc0:0,bk0:0,h0:V.hp,t0:0,mx:0};s.gen();s.act(0);
 s.k=s.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT,ONE,TWO,THREE,FOUR,R');s.input.addPointer(3);ctlInit(s);s.input.mouse&&s.input.mouse.disableContextMenu();
 const T=(x,y,sz,col,o)=>s.add.text(x,y,'',{fontFamily:FN,fontSize:sz+'px',color:col,align:'center',resolution:K}).setScrollFactor(0).setDepth(10).setOrigin(o,0);
 s.tx={hp:T(20,15,21,'#ffffff',0),mn:T(58,61,17,'#ffffff',0),mp:T(0,67,11,'#ffffff',0),dd:T(262,90,13,'#ffffff',1),sc:T(14,90,13,'#ffffff',0),mk:T(W/2,32,11,'#ffffff',.5),ob:T(W/2,12,12,'#ffffff',.5),bn:T(W/2,70,11,'#ffffff',.5),w:s.sl.map((_,i)=>T(s.bx(i),BY-18,11,'#e8e4d0',.5)),ar:T(0,H/2+16,13,'#f2a900',.5),tip:T(W/2,H-22,13,'#ffffff',.5),nb:T(W/2,175,20,'#ffc21a',.5),fb:T(0,0,14,'#ffffff',.5),rb:T(0,0,12,'#ffffff',.5)};
 ['hp','mn','mp','dd','sc','mk','ob','nb','tip'].forEach(k=>s.tx[k].setStroke('#111111',4));s.tx.w.forEach(t=>t.setStroke('#111111',3));s.tx.fb.setStroke('#111111',3);s.tx.rb.setStroke('#111111',3);
 ['mk','ob','bn'].forEach(k=>s.tx[k].setStroke('#111111',3));s.tx.zv=T(W-175,50,11,'#ffffff',.5).setStroke('#111111',3);s.tx.tip.setText(s.tch?'Sol: joystick   Boş alan: nişan   Sağ: silah + ATEŞ':'WASD uçuş   Fare nişan   Sol tık ateş   1-'+s.sl.length+' silah   R dolum');
 s.tx.hi=T(W/2,H-129,13,'#ffffff',.5).setStroke('#151515',3);s.tx.sk=T(W/2,141,13,'#e8e4d0',.5).setStroke('#151515',3);s.hq=[];s.hc=null;
 s.input.on('pointerdown',q=>{if(s.zin(q))return;if(q.x>W-52&&q.y<52&&!s.end){pauseG();return}if(s.mi==0&&s.ts<4&&q.x>W/2-45&&q.x<W/2+45&&q.y>136&&q.y<162){s.ts=4;SV.td=1;save()}});
 s.tx.al=[0,1,2,3,4,5,6,7].map(()=>T(0,0,11,'#e8e4d0',.5).setStroke('#101410',3));
 s.zm=Phaser.Math.Clamp(SV.zm||1,.8,1.5);s.cam.setZoom(s.zm*K);
 s.input.on('wheel',(q,o,dx,dy)=>s.zset(s.zm-dy*.001));s.input.on('pointermove',q=>{if(q.isDown&&q.downY<52&&q.downX>=W-254&&q.downX<=W-96)s.zx(q.x)});
 s.wg=s.add.graphics().setScrollFactor(0).setDepth(7.5);s.wp=[];const UI=[vg,s.ui,s.wg,...Object.values(s.tx).flat()];s.uc=s.cameras.add(0,0,W*K,H*K).setOrigin(0,0).setZoom(K);s.cam.ignore(UI);s.uc.ignore(s.children.list.filter(o=>!UI.includes(o)));const uc=s.uc,ah=o=>{if(!UI.includes(o))uc.ignore(o)};s.events.on('addedtoscene',ah);s.events.once('shutdown',()=>s.events.off('addedtoscene',ah));
}
zone(i){const s=this,e=s.me,M=gm(e,i),X=ZX(i),hd=s.hard||1;M.i=i;s.ms[i]=M;
const BC=[];M.B.forEach(([x0,c,r,tp],bi)=>{const x=X+x0,cells=[];FZ.push([x,x+c*24*BK]);for(let a=0;a<c;a++){cells.push([]);for(let j=0;j<r;j++){const b={x:x+a*24*BK+12*BK,y:GY-j*20*BK-10*BK,ux:x/BK+a*24+12,uy:GY-j*20-10,hp:30,a:1,c:BCOL(tp|0,bi+i,e=='n'),t:tp|0,cx:a,cy:j,n:c,r,bi,k:cells};cells[a].push(b);s.bl.push(b)}}s.bd.push(cells);BC[bi]=cells});
M.E.filter(q=>q[0]=='boat').forEach(q=>FZ.push([X+q[1]-110,X+q[1]+110]));M.E.filter(q=>q[0]=='frg').forEach(q=>FZ.push([X+q[1]-300,X+q[1]+300]));M.E.filter(q=>q[0]=='ddg').forEach(q=>FZ.push([X+q[1]-400,X+q[1]+400]));
M.E.forEach(([t,lx,gd,md])=>{const d=ET[t],k=KS[t]||1,hp=d.hp*M.hs*(s.hd>1?2:1),en={t,x:X+lx,x0:X+lx,y:GY-d.h*k/2,w:d.w*k,h:d.h*k,k,hp,mhp:hp,val:d.val,c:d.c,o:d.o,dir:1,cd:1+Math.random(),gd,m:i};if(t=='ah6')en.st=md?1:0;s.en.push(en)});
(M.I||[]).forEach(q=>{const d=ET[q.t],k=KS[q.t],hp=d.hp*M.hs*(s.hd>1?2:1),en={t:q.t,x:X+q.x,x0:X+q.x,y:GY-d.h*k/2,w:d.w*k,h:d.h*k,k,hp,mhp:hp,val:d.val,c:d.c,o:M.io?1:0,dir:1,cd:1.5+Math.random()*1.5,m:i,fm:q.fm};if(q.rb!==undefined&&BC[q.rb]){en.rb=BC[q.rb];en.rc=q.rc}s.en.push(en)});PRSP(s,M,X,i)}
rfY(e,dt){const c=e.rb&&e.rb[e.rc];let ty=null;if(c)for(let j=c.length-1;j>=0;j--)if(c[j].a){ty=GY-(j+1)*14;break}if(ty===null){e.rb=null;return GH(e.x)}e.ry=e.ry===undefined?ty:ty>e.ry?Math.min(ty,e.ry+420*dt):ty;return e.ry}
wea(dt){const s=this,g=s.wg,e=s.me,p=s.p,q=s.q||1,t=s.wt2=(s.wt2||0)+dt,P=s.wp=s.wp||[],n=Math.round({d:35,f:55,n:65,o:60}[e]*q),y0=e=='o'?H*.4:0;g.clear();
while(P.length<n)P.push({x:Math.random()*W,y:y0+Math.random()*(H-y0),z:.35+Math.random()*.65,s:Math.random()*6.28});if(P.length>n)P.length=n;
const vx=-(p.vx||0)*.3,wr=o=>{if(o.x<-40)o.x+=W+80;else if(o.x>W+40)o.x-=W+80;if(o.y<y0)o.y+=H-y0;else if(o.y>H)o.y-=H-y0},rn=(o,a,b,l,c,al)=>{o.x+=a*dt;o.y+=b*dt;wr(o);g.lineStyle(1,c,al).lineBetween(o.x,o.y,o.x-a*l,o.y-b*l)};
if(e=='d'){const gu=.55+.45*Math.sin(t*.35)+.2*Math.sin(t*1.1),wd=(220+260*gu)*.6;g.fillStyle(0xe2c98f,.04+.07*gu).fillRect(0,0,W,H);g.fillGradientStyle(0xd9bc82,0xd9bc82,0xd9bc82,0xd9bc82,0,0,.1+.14*gu,.1+.14*gu).fillRect(0,H-210,W,210);
 P.forEach(o=>{o.x+=(-wd*o.z+vx*o.z)*dt;o.y+=Math.sin(t*1.5+o.s)*14*dt;wr(o);g.fillStyle(0xe8d29c,.16+.28*o.z).fillRect(o.x,o.y,6+wd*.05*o.z,1+o.z)})}
else if(e=='f'){g.fillStyle(0x2f5a3a,.05).fillRect(0,0,W,H);g.fillGradientStyle(0xcfe0d2,0xcfe0d2,0xcfe0d2,0xcfe0d2,0,0,.24,.24).fillRect(0,H*.55,W,H*.45);
 for(let i=0;i<4;i++)g.fillStyle(0xdfe9dc,.07).fillEllipse(((i*330+t*(9+i*5))%(W+500))-250,H*.68+i*22,460,56);
 P.forEach(o=>rn(o,-40+vx*o.z,420+260*o.z,.025,0xcfe3d6,.18+.2*o.z))}
else if(e=='n'){g.fillGradientStyle(0x8fa8d8,0x8fa8d8,0x8fa8d8,0x8fa8d8,0,0,.12,.12).fillRect(0,H*.6,W,H*.4);
 P.forEach(o=>rn(o,-96+vx*o.z,492+312*o.z,.047,0xb4cfff,.22+.3*o.z));
 if(s.lt===undefined)s.lt=5+Math.random()*6;s.lt-=dt;if(s.lt<0){s.lt=7+Math.random()*10;s.fl=.3;s.fq=1}
 if(s.fl>0){s.fl=Math.max(0,s.fl-dt*.9);g.fillStyle(0xdbe6ff,s.fl).fillRect(0,0,W,H)}else if(s.fq>0){s.fq--;s.fl=.18}}
else{const wd=320+120*Math.sin(t*.5);g.fillGradientStyle(0xcfe4f2,0xcfe4f2,0xcfe4f2,0xcfe4f2,0,0,.16,.16).fillRect(0,H*.5,W,H*.5);
 P.forEach(o=>{o.x+=(-wd*o.z+vx*o.z)*dt;o.y+=Math.sin(t*2+o.s)*10*dt;wr(o);g.fillStyle(0xffffff,.18+.3*o.z).fillRect(o.x,o.y,2+4*o.z,1.5)})}}
clouds(){const s=this,c=s.cam,d=s.me=='d',nt=s.me=='n',z=(c.zoom/K)||1,hv=W/(2*z),cl=(g,x,y,z)=>{const n=9;for(const[o,cc,al,k]of[[0,0xffffff,.14,1.3],[.09,0xc3d0e0,.7,1],[0,0xffffff,.93,.95]])for(let i=0;i<n;i++)g.fillStyle(nt?MU(cc,.4):cc,al).fillCircle(x+(i-(n-1)/2)*z*.26,y+o*z-Math.abs(Math.sin(i*1.3+x))*z*.2,z*k*(.24+.1*Math.sin(i*2+x)))};
[[.05,1],[.14,1.2]].forEach(([f,k],j)=>{const M=s.cc[j],cx=c.scrollX*f+W*K/2-(1-f)*DX,lo=Math.floor((cx-hv-500)/1200),hi=Math.floor((cx+hv+500)/1200);
for(let i=lo;i<=hi;i++)if(!M[i]){let sd=(SEED[s.me]*13+(i+5000)*7919+j*131)%2147483646+1;const rn=()=>(sd=sd*16807%2147483647)/2147483647,g=s.add.graphics().setScrollFactor(f).setDepth(.5+j*.1).setPosition((1-f)*DX,(1-f)*DY);M[i]=g;
for(let x=i*1200+rn()*200;x<(i+1)*1200;x+=(d?420:200)+rn()*220)cl(g,x,40+rn()*(d?150:230),(d?30+rn()*40:46+rn()*60)*k)}
for(const q in M)if(+q<lo-1){M[q].destroy();delete M[q]}})}
gen(){const s=this;s.clouds();const px=s.p?s.p.x:300,c=Math.floor((px+3000)/MW),zx=Math.max(px+5200,(c+1)*MW+400);
while(ZX(s.nz)<zx)s.zone(s.nz++);
const cs=Math.floor((px+11000)/MW);for(let k=s.sk0;k<=cs;k++){const n0=s.children.list.length;scenery(s,s.me,k);const L=s.children.list.slice(n0);L.forEach(o=>{o.x+=k*MW*o.scrollFactorX});s.ch[k]=L}s.sk0=Math.max(s.sk0,cs+1);
const gc=Math.floor((px+W*1.5)/1650)+1;for(let ci=s.gk0;ci<=gc;ci++)s.gnd(ci);s.gk0=Math.max(s.gk0,gc+1);
if((s.gt=(s.gt||0)+1)%120==0){const kc=Math.floor(px/MW);for(const k in s.ch)if(k<kc-1){s.ch[k].forEach(o=>o.destroy());delete s.ch[k]}
for(const ci in s.gi)if(ci<Math.floor(px/1650)-2){s.gi[ci].destroy();s.textures.remove('gnd'+ci);delete s.gi[ci]}
s.en=s.en.filter(e=>{if(!e.dead&&e.m<s.mi&&e.x<px-5000){if(e.gr)e.gr.destroy();return false}return true});
s.bl=s.bl.filter(b=>b.x>px-6000);s.wr=s.wr.filter(w=>{if(w.x>px-5000)return true;if(w.gr)w.gr.destroy();return false});s.bd=s.bd.filter(q=>q[0][0].x>px-6000);FZ=FZ.filter(z=>z[1]>px-4000)}}
act(i){const s=this;while(!s.ms[i])s.zone(s.nz++);s.mi=i;const M=s.cm=s.ms[i];s.tot=M.tot;s.done=s.cnt[i]||0;s.mb={sc0:s.sc||0,bk0:s.bk||0,h0:s.p.hp,t0:s.tm,mx:0};s.gun=0;
s.nbm=('GÖREV '+(i+1)+': '+M.n).toLocaleUpperCase('tr');s.nbT=s.tm+3.5}
mdone(){SFX.play('mission_complete',1);const s=this,M=s.cm,k=M.bo,bo=!!OBJ[k[0]][1](s,k[1]),b=bo?Math.round((s.sc-s.mb.sc0)*.25):0;s.bon+=b;SV.m+=b;SV.te+=b;s.nc++;SV.tc=(SV.tc||0)+1;if(s.hd<2){SV.nm=SV.nm||{};SV.nm[s.me]=(SV.nm[s.me]||0)+1}
chk({mc:1,me:s.me,nr:s.nc,bo,mx:s.mb.mx,f:s.p.hp>=s.mb.h0});save();
s.act(s.mi+1);s.nbm='GÖREV TAMAM'+(bo?'  BONUS +$'+b:'')+'\n'+s.nbm;s.nbT=s.tm+3.5}
/* Ateş açısı sistemi: silah türüne göre izin verilen koni. Değerler radyan, +aşağı. Heli: gövde yönüne (f), uçak: burun yönüne (p.ang) göre. */
/* Fizik adımı sonrası yenilenen durum: heli yunuslaması (tl) ve dokunmatik/pad uçak nişanı güncel burun açısına göre. Dönen [ax,ay] güncel araç konumuna bağlı nişan noktasıdır. */
}
