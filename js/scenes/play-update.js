'use strict';
/* Play: ana güncelleme döngüsü (update) */
Object.assign(Play.prototype,{
update(_,ms){
 const dt=Math.min(ms/1000,.033),s=this,p=s.p,V=s.V,k=s.k,cam=s.cam,ip=s.input,live=!s.end;s.tm+=dt;s.gen();s.wea(dt);
 const C=ctlPoll(s);let ix=C.move.x,iy=C.move.y,fire=C.fire;
 if(s.vk!='heli'&&(s.tch||s.gpa)&&!s.an){s.aim.ox=Math.cos(p.ang)*420;s.aim.oy=Math.sin(p.ang)*420}
 let ax=p.x+s.aim.ox,ay=p.y+s.aim.oy;
 if(live){
  {const n=Math.max(1,Math.min(5,Math.ceil(dt/FHZ-1e-6))),h=dt/n;s.sub=n;for(let i=0;i<n;i++)s.fstep(h,ix,iy);if(PDBG)s.pdbg(C,ix,iy,dt)}
  [ax,ay]=s.syncAim();s.sl.forEach(w=>{w.cd=Math.max(w.cd-dt,-dt);if(w.rl>0){w.rl-=dt;if(w.rl<=0)w.a=w.d.ammo}});
  if(live){SFX.veh(s);SFX.foes(s)}
  {if(s.pcur!==s.cur){SFX.play('weapon_switch');s.pcur=s.cur}const cw=s.sl[s.cur],lt=cw&&cw.d.gd&&live?s.lock(ax,ay):null;if(lt&&lt!==s.plk)SFX.play('lock_tone');s.plk=lt;if(s.PB.some(b=>b.d&&b.d.gd&&!b.d.bm))SFX.flight()}
  {const rw=s.sl[s.cur];if(C.reload&&rw&&rw.rl<=0&&rw.a<rw.d.ammo){rw.rl=rw.d.rl;SFX.play('reload')}}
  const _pf=s.pfire;s.pfire=fire;if(fire>=0){const w=s.sl[fire];if(_pf!==fire&&(w.rl>0||w.a<=0))SFX.empty();let n=0;s.arcAim(w.d,ax,ay);while(n++<6&&w.cd<=0&&w.rl<=0&&w.a>0){w.cd+=w.d.rate;if(--w.a<=0){w.rl=w.d.rl;SFX.play('reload')}s.shoot(w.d,ax,ay)}}
 }
 {const z=cam.zoom/K,lo=W/(2*z)-W*K/2,ly=H/(2*z),hy=H-ly,cy=Phaser.Math.Clamp(p.y,-1000,hy);cam.setZoom((z+(s.zm-z)*Math.min(1,8*dt))*K);s.cla=(s.cla||0)+(p.vx*.25-(s.cla||0))*(1-Math.exp(-1.8*dt));cam.scrollX+=(Phaser.Math.Clamp(p.x-W*K/2+s.cla+(.5-CXF)*W/z,lo,1e9)-cam.scrollX)*(1-Math.exp(-3*dt));cam.scrollY+=(cy-H*K/2-cam.scrollY)*(1-Math.exp(-2.2*dt))};
 // projectiles
 for(let i=s.PB.length-1;i>=0;i--){const b=s.PB[i],d=b.d;let gone=0;
  if(d.vt&&(b.age||0)<d.vt){const c=Math.atan2(b.vy,b.vx),n=c+Phaser.Math.Clamp(Phaser.Math.Angle.Wrap(-Math.PI/2-c),-(d.vr||3)*dt,(d.vr||3)*dt),sp=Math.hypot(b.vx,b.vy);b.vx=Math.cos(n)*sp;b.vy=Math.sin(n)*sp}else if(d.gd&&(b.age||0)>=(d.gl||0)&&((b.tg&&!b.tg.dead)||b.aim)){const T=b.tg&&!b.tg.dead?b.tg:{x:b.aim[0],y:b.aim[1]},c=Math.atan2(b.vy,b.vx),n=c+Phaser.Math.Clamp(Phaser.Math.Angle.Wrap(Math.atan2(T.y-b.y,T.x-b.x)-c),-(d.tr||4)*dt,(d.tr||4)*dt),sp=Math.hypot(b.vx,b.vy);b.vx=Math.cos(n)*sp;b.vy=Math.sin(n)*sp}
  bphys(b,(d.ch&&b.age>=d.ch)||(d.gd&&!d.bm&&d.ms&&(b.age||0)>=(d.gl||0)&&((b.tg&&!b.tg.dead)||b.aim))?{...d,g:0}:d,dt);if(d.ch&&b.age>=d.ch){b.vx*=Math.exp(-1.6*dt);b.vy+=(bMS(60)-b.vy)*(1-Math.exp(-4*dt))}if(d.bm&&d.g==null)b.vy+=700*dt;
  let tarr=0;if(b.tm&&!d.bm&&Math.hypot(b.tx-b.x,b.ty-b.y)<=Math.hypot(b.vx,b.vy)*dt+1){b.x=b.tx;b.y=b.ty;tarr=1}else{b.x+=b.vx*dt;b.y+=b.vy*dt}b.l-=dt;
  if(d.r){if(!d.bt)s.fx.push({x:b.x,y:b.y,vx:0,vy:-8,l:1.6,m:1.6,r:3.5,c:0x9a9a96});else{const bn=b.age<d.bt;if((bn||Math.random()<.25)&&(d.sm==null||Math.random()<d.sm)){const q=Math.atan2(b.vy,b.vx),L=d.len*BPM*.5;s.fx.push({x:b.x-Math.cos(q)*L,y:b.y-Math.sin(q)*L,vx:0,vy:-8,l:bn?1.8:.8,m:bn?1.8:.8,r:bn?2.2+d.mm/50:1.8,c:bn?0xb4b4b0:0x8e8e8a})}}}
  if(d.cl&&d.sub&&!b.op&&b.y>=(b.tm?b.ty:GH(b.x))-d.co){b.op=1;SFX.play('cluster_open');for(let j=0;j<d.cl;j++)s.PB.push({x:b.x,y:b.y,vx:b.vx*.5+(j-(d.cl-1)/2)*d.sp,vy:b.vy*.3-Math.random()*40,d:d.sub,l:d.sub.lf,age:0,tg:null});s.fx.push({x:b.x,y:b.y,vx:0,vy:-20,l:.25,m:.25,r:9,c:0xffe9a0});s.PB.splice(i,1);continue}
  let hit=b.tm?(tarr||(d.bm&&b.y>=b.ty-(d.hb||0))):b.y>=GH(b.x)-(d.hb||0);if(!hit&&d.ab)for(const e of s.en)if(!e.dead&&Math.hypot(b.x-e.x,b.y-e.y)<d.ab){hit=1;break}
  if(!hit&&!d.bm){const bx0=b.x-b.vx*dt,by0=b.y-b.vy*dt;for(let j=s.eb.length-1;j>=0;j--){const m=s.eb[j];if(!(m.hm||m.bt))continue;const rr=14+(m.len?m.len*BPM*.35:0)+(d.r?10:0);
   if(segd(bx0-m.x,by0-m.y,b.x-(m.x+m.vx*dt),b.y-(m.y+m.vy*dt))<rr){hit=1;if(m.hp==null)m.hp=Math.max(3,(m.dm||10)*.25);m.hp-=d.r?999:d.dmg;if(m.hp<=0)mkill(s,m);else s.fx.push({x:m.x,y:m.y,vx:(Math.random()-.5)*80,vy:(Math.random()-.5)*80,l:.2,m:.2,r:3,c:0xffd45a});break}}}
  if(!hit)for(const e of s.en)if(!e.dead&&Math.abs(b.x-e.x)<e.w/2+4&&Math.abs(b.y-e.y)<e.h/2+4){hit=1;if(!d.r)s.hurt(e,d.dmg);break}
  if(tarr&&!d.r)for(const q of s.bl)if(q.a&&Math.abs(b.x-q.x)<12*BK+2&&Math.abs(b.y-q.y)<10*BK+2){q.hp-=d.dmg;if(q.hp<=0)s.kill(q,b.x,b.y,30);break}
  if(hit||b.l<=0){gone=1;if(d.cl){for(let i=0;i<d.cl;i++){const xx=b.x+(i-(d.cl-1)/2)*46+(Math.random()-.5)*14;s.ex(xx,GH(xx)-8,d.r,d.dmg,d)}}else if(d.r)s.ex(b.x,b.y,d.r,d.dmg,d);else if(hit)s.fx.push({x:b.x,y:b.y,vx:0,vy:-30,l:.2,m:.2,r:4,c:0xffd45a})}
  if(gone)s.PB.splice(i,1)}
 // enemies
 s.en.forEach(e=>{if(e.dead)return;if(e.t!='drone'&&e.t!='shahed'&&!(e.t=='ah6'&&e.st))e.y=(e.rb?s.rfY(e,dt):GH(e.x))-e.h/2;if(e.dc)return;e.cd-=dt*(s.hd>1?1.5:1);const dx=p.x-e.x,dy=p.y-e.y,dist=Math.hypot(dx,dy);
  const EG=ELM[e.t];if(EG){const w=live&&dist<EG[2],c=ELC(Math.atan2(dy,dx),EG[0]),tg=w?c.a:((e.dir||1)>0?-.2:Math.PI+.2);if(e.ta==null)e.ta=tg;e.ta+=Phaser.Math.Clamp(Phaser.Math.Angle.Wrap(tg-e.ta),-EG[1]*dt,EG[1]*dt);e.tok=w&&c.ex<.12&&Math.abs(Phaser.Math.Angle.Wrap(c.a-e.ta))<.15}
  if(e.t=='shahed'){if(!e.fy){e.fy=1;e.y=GY-230-(e.x%5)*34;e.y0=e.y;e.an=(Math.floor(e.x)%2)?0:Math.PI;e.sp=160;e.pd=Math.cos(e.an)>0?1:-1;e.pt=0}
   const lk=!!live&&dist<(e.lk?2400:2000);e.lk=lk;let tx,ty;
   if(lk){tx=p.x;ty=p.y}else{if(Math.abs(e.x-e.x0)>520)e.pd=e.x>e.x0?-1:1;tx=e.x+e.pd*400;ty=e.y0}
   let da=Math.atan2(ty-e.y,tx-e.x)-e.an;da=Math.atan2(Math.sin(da),Math.cos(da));e.an+=Math.max(-1.3*dt,Math.min(1.3*dt,da));
   e.sp+=((lk?225:160)-e.sp)*Math.min(1,dt*1.2);e.x+=Math.cos(e.an)*e.sp*dt;e.y=Math.max(GY-800,e.y+Math.sin(e.an)*e.sp*dt);e.dir=Math.cos(e.an)>=0?1:-1;
   if((e.pt-=dt)<0){e.pt=.07;s.fx.push({x:e.x-Math.cos(e.an)*e.w/2,y:e.y-Math.sin(e.an)*e.w/2,vx:-Math.cos(e.an)*20,vy:-8,l:.7,m:.7,r:1.6,c:0xb9b9b0})}
   if((lk&&dist<26)||e.y>=GH(e.x)-8){e.val=0;s.hurt(e,9999)}
   return}
  if(e.t=='drone'){if(!e.fy){e.fy=1;e.y=GY-170-(e.x%7)*25;e.y0=e.y}
   const al=live&&dist<800;let tx=p.x,ty=p.y;
   if(al){e.sp=Math.min(250,(e.sp||80)+160*dt);const a=Math.atan2(ty-e.y,tx-e.x);e.x+=Math.cos(a)*e.sp*dt;e.y+=Math.sin(a)*e.sp*dt;e.dir=Math.cos(a)>=0?1:-1;
    if(dist<26){s.hurtP(25*(s.hd>1?1.6:1));e.val=0;s.hurt(e,9999)}}
   else e.y=e.y0+Math.sin(s.tm*2+e.x)*8;
   return}
  if(e.t=='ah6'){const K=e.k||1,hh=e.h/2;
   if(e.vx==null){e.vx=0;e.vy=0;e.bn=0;e.c3=12+Math.random()*4;e.sw=6+Math.random()*4;e.sd=e.x0>p.x?1:-1;e.ho=150+(Math.floor(e.x0)%4)*30;e.dir=(Math.floor(e.x0)%2)?1:-1;if(e.st)e.y=GH(e.x)-hh-e.ho}
   if(e.st==0)return;
   const dust=()=>{if(TE=='o')return;if(Math.random()<dt*28)s.fx.push({x:e.x+(Math.random()-.5)*70,y:GH(e.x)-2,vx:(Math.random()-.5)*190,vy:-12,l:.7,m:.7,r:5+Math.random()*4,c:0xb9a888})};
   const act=live&&dist<2500;let tx,ty;
   if(act){if((e.sw-=dt)<=0){e.sd=-e.sd;e.sw=7+Math.random()*5}tx=p.x+e.sd*360;ty=Phaser.Math.Clamp(p.y-30+Math.sin(s.tm*1.1+e.x0)*45,GY-700,GH(e.x)-hh-60)}
   else{tx=e.x0+Math.sin(s.tm*.35+e.x0)*200;ty=GH(e.x)-hh-e.ho+Math.sin(s.tm*1.3+e.x0)*6}
   const sp=act?190:60,k1=Math.min(1,dt*1.6);
   e.vx+=(Phaser.Math.Clamp((tx-e.x)*1.1,-sp,sp)-e.vx)*k1;e.vy+=(Phaser.Math.Clamp((ty-e.y)*1.4,-120,120)-e.vy)*k1;
   e.x+=e.vx*dt;e.y=Math.min(e.y+e.vy*dt,GH(e.x)-hh-25);
   if(e.y>GH(e.x)-hh-110)dust();
   e.dir=act?(dx>=0?1:-1):(Math.abs(e.vx)>8?(e.vx>0?1:-1):e.dir);
   const f2=e.dir,lt=dist/520,a0=Math.atan2(dy+(p.vy||0)*lt*.5,dx+(p.vx||0)*lt*.5),ag=ARCE(a0,f2,-.3,.8),ar=ARCE(a0,f2,-.1,.35),a=ag.a;e.aa=a;
   const mx=e.x+K*(f2*24+Math.cos(a)*14),my=e.y+K*(10.6+Math.sin(a)*14);
   if(act&&dist<760&&ag.ex<ARCT&&e.cd<=0){e.bn++;SFX.at('mg_shot',s,e.x,e.y);const b=a+(Math.random()-.5)*.1;s.eb.push({x:mx,y:my,vx:Math.cos(b)*bMS(850),vy:Math.sin(b)*bMS(850),l:1.5,dm:5,dr:bMD(.3),g:bGR});s.fx.push({x:mx,y:my,vx:0,vy:0,l:.05,m:.05,r:4,c:0xffd08a});if(e.bn>=8){e.bn=0;e.cd=2.4+Math.random()*1.2}else e.cd=.09}
   e.c3-=dt;if(act&&e.bn==0&&dist>260&&dist<900&&ar.ex<ARCT&&e.c3<=0){e.c3=12+Math.random()*4;SFX.at('rocket_small',s,e.x,e.y,.9);for(let q=-1;q<=1;q+=2){const b=ar.a+(Math.random()-.5)*.06;s.eb.push({x:mx,y:my+q*3,vx:Math.cos(b)*bMS(40),vy:Math.sin(b)*bMS(40),l:2.6,dm:20,bt:bMT(1.1),ma:bMA(660/1.1),vm:bMS(700),dr:bMD(.12),g:bGR})}s.fx.push({x:mx,y:my,vx:0,vy:0,l:.2,m:.2,r:9,c:0xdfe3e6})}
   return}
  if(e.t=='truck'||e.t=='cargo'){}else if(e.t=='pick'){if(live&&dist<1000&&dy<-30&&e.cd<=0&&e.tok){const K=e.k||1,a=ELC(Math.atan2(dy,dx),1.2).a+(Math.random()-.5)*.12,mx=e.x-(e.dir||1)*9*K+Math.cos(a)*10*K,my=e.y+.5*K+Math.sin(a)*10*K;e.bn=(e.bn||0)+1;SFX.at('mg_shot',s,e.x,e.y);e.ft=s.tm;s.eb.push({x:mx,y:my,vx:Math.cos(a)*bMS(850),vy:Math.sin(a)*bMS(850),l:2.2,dm:5,dr:bMD(.3),g:bGR});if(e.bn>=6){e.bn=0;e.cd=2.2+Math.random()*.6}else e.cd=.11}}else if(e.t=='tank'){if(live&&HLS[s.vid]&&dist<1800&&dy<-40&&e.cd<=0&&e.tok){e.cd=8;s.eb.push({x:e.x,y:e.y-7,vx:Math.cos(e.ta)*380,vy:Math.sin(e.ta)*380,l:5,dm:20});SFX.at('tank_cannon',s,e.x,e.y)}}
  else if(e.t=='inf'||e.t=='aap'){e.dir=dx>=0?1:-1;if(live){ if(e.t=='inf'&&dist<1500&&e.cd<=0&&e.tok){e.cd=(1.8+Math.random()*.4)*(e.fm||1);SFX.at('rifle_shot',s,e.x,e.y);const a=ELC(Math.atan2(dy,dx),1.2).a+(Math.random()-.5)*.25;s.eb.push({x:e.x,y:e.y-1.2,vx:Math.cos(a)*IB.v,vy:Math.sin(a)*IB.v,l:2.2,dm:3,dr:IB.dr,g:bGR})}
 if(e.t=='aap'&&dist<1000&&dist>140&&p.y>GY-450&&(e.c3=(e.c3||1.5)-dt)<=0&&e.tok){e.c3=(9.5+Math.random())*(1+((e.fm||1)-1)*.5);const a=ELC(Math.atan2(dy,dx),1.3).a;s.eb.push({x:e.x,y:e.y-1.5,vx:Math.cos(a)*bMS(24),vy:Math.sin(a)*bMS(24)-45,l:8,dm:15,hm:1,ms:bMS(570),ac:bMA(390),tr:1.5,len:1.7,fl:1.2,fb:bMT(1.4)});SFX.at('manpads_launch',s,e.x,e.y)}}}
  else if(e.t=='s300'){const K=e.k||1,act=live&&dist<4000&&dy<-80,tg=act?Phaser.Math.Clamp(Math.atan2(-dy,Math.abs(dx)),.62,1.3):0;
   if(e.el==null){e.el=0;e.sn=0}
   if(e.el<.06&&act)e.dir=dx>=0?1:-1;
   e.el+=(tg-e.el)*Math.min(1,dt*1.5);
   if(act&&e.cd<=0&&e.el>.55&&Math.abs(e.el-tg)<.12){const f2=e.dir||1,ex=-35+53*Math.cos(e.el),ey=2.4-53*Math.sin(e.el),mx=e.x+K*f2*ex,my=e.y+K*ey;
    s.eb.push({x:mx,y:my,vx:f2*Math.cos(e.el)*190,vy:-Math.sin(e.el)*190,l:9.5,dm:80,hm:1,ms:bMS(1200),tr:1.9,ac:bMA(150)});
    s.fx.push({x:mx,y:my,vx:0,vy:0,l:.15,m:.15,r:12,c:0xffd08a});for(let k=0;k<3;k++)s.fx.push({x:mx,y:my+k*4,vx:-f2*20,vy:25,l:.7,m:.7,r:8+k*2,c:0xdfe3e6});SFX.at('s300_launch',s,e.x,e.y);
    e.sn++;if(e.sn>=2){e.sn=0;e.cd=10+Math.random()*2}else e.cd=.7}}
  else if(e.t=='bm21'){e.bs=e.bs||0;e.dp=e.dp||0;if(e.th==null)e.th=.6;const K=e.k||1,tth=Phaser.Math.Clamp(Math.atan2(-dy,Math.abs(dx)),.2,1.05);
   if(e.bs==0){e.dp=Math.max(0,e.dp-dt*.8);if(live&&dist<2500&&dist>260&&dy<-30&&e.cd<=0){e.bs=1;e.dir=dx>=0?-1:1}}
   else if(e.bs==1){e.dp=Math.min(1,e.dp+dt*.9);e.th+=(tth-e.th)*Math.min(1,dt*3);if(!live||dist>2750)e.bs=3;else if(e.dp>=1){e.bs=2;e.bn=0;e.c3=.25}}
   else if(e.bs==2){e.th+=(tth-e.th)*Math.min(1,dt*1.2);if(!live||dist>2850){e.bs=3;e.cd=15+Math.random()*5}else if((e.c3-=dt)<=0){e.c3=.13;e.bn++;const f2=e.dir||1,mx=e.x+K*f2*(1-26*Math.cos(e.th)),my=e.y+K*(-7.6-26*Math.sin(e.th)),an=Math.atan2(-Math.sin(e.th),-f2*Math.cos(e.th))+(Math.random()-.5)*.16,sp=bMS(40);s.eb.push({x:mx,y:my,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,l:7,dm:12,bt:bMT(1.2),ma:bMA(650/1.2),vm:bMS(690),dr:bMD(.05),g:bGR});s.fx.push({x:mx,y:my,vx:-f2*40,vy:-10,l:.35,m:.35,r:7,c:0xdfe3e6});if(e.bn==1)SFX.at('grad_volley',s,e.x,e.y);if(e.bn>=8){e.bs=3;e.cd=15+Math.random()*5}}}
   else{e.dp=Math.max(0,e.dp-dt*.8);if(e.dp<=0){e.bs=0;if(e.cd<3)e.cd=3}}}
  else if(e.t=='ddg'){const f2=e.dir||1,hk=s.hd>1?1.5:1,W2=Phaser.Math.Angle.Wrap,
   aim=k=>{const w=DW[k],px=e.x+w[0]*f2,py=e.y+w[1],l=Math.hypot(p.x-px,p.y-py)/w[2];let q=Math.atan2(p.y+(p.vy||0)*l*.5-py,p.x+(p.vx||0)*l*.5-px);if(Math.sin(q)>-w[4])q=Math.cos(q)>=0?-w[4]:-Math.PI+w[4];return q},
   trn=k=>{const w=DW[k],n='q'+k;if(e[n]==null)e[n]=-.25;const t=live&&dy<-10?aim(k):-.25;e[n]+=Phaser.Math.Clamp(W2(t-e[n]),-w[3]*dt,w[3]*dt);return t},
   rdy=(k,t)=>Math.abs(W2(t-e['q'+k]))<.22,
   org=(k,l)=>{const w=DW[k],q=e['q'+k];return[e.x+w[0]*f2+Math.cos(q)*l,e.y+w[1]+Math.sin(q)*l]},
   shot=(k,l,v,sp,life,dm)=>{const[mx,my]=org(k,l),b=e['q'+k]+(Math.random()-.5)*sp;s.eb.push({x:mx,y:my,vx:Math.cos(b)*v,vy:Math.sin(b)*v,l:life,dm,dr:bMD(.25),g:bGR});e['ft'+k]=s.tm;return[mx,my]},
   vls=(k,vy,ms,tr,ac,l,dm)=>{const w=DW[k],mx=e.x+w[0]*f2,my=e.y+w[1];s.eb.push({x:mx,y:my,vx:Math.sign(dx||1)*50,vy:-vy,l,dm,hm:1,ms,tr,ac});e['ft'+k]=s.tm;s.fx.push({x:mx,y:my-4,vx:0,vy:-20,l:.2,m:.2,r:12,c:0xffd08a});for(let j=0;j<4;j++)s.fx.push({x:mx,y:my-2+j*3,vx:(Math.random()-.5)*30,vy:10,l:.9,m:.9,r:9+j*2,c:0xdfe3e6});SFX.at(k=='vf'?'s300_launch':'cruise_launch',s,mx,my,.9)};
   if(e.fi==null){e.fi=1;e.c127=1.5;e.b127=0;e.cc=[.5,1.4];e.bc=[0,0];e.csm=3;e.nsm=0;e.ctm=5}
   const tg=trn('g127'),t1=trn('cw1'),t2=trn('cw2'),act=live&&dy<-20;
   /* 127mm: 2'li seri, hızlı ve ağır mermi */
   if((e.c127-=dt*hk)<=0){if(act&&dist<2000&&dist>150&&rdy('g127',tg)){const[mx,my]=shot('g127',28,bMS(808),.025,2.9,50);s.fx.push({x:mx,y:my,vx:Math.cos(e.qg127)*60,vy:Math.sin(e.qg127)*60-10,l:.45,m:.45,r:11,c:0xdfe3e6});SFX.at('naval_gun',s,mx,my);if(++e.b127>=2){e.b127=0;e.c127=3+Math.random()*.6}else e.c127=.5}else e.c127=.12}
   /* 2x CIWS: çok hızlı 12'li seri */
   [['cw1',t1],['cw2',t2]].forEach(([k,t],i)=>{if((e.cc[i]-=dt*hk)<=0){if(act&&dist<1000&&rdy(k,t)){const[mx,my]=shot(k,7,bMS(1050),.08,1.4,8);if(!e.bc[i])SFX.at('ciws_burst',s,mx,my);s.fx.push({x:mx,y:my,vx:0,vy:0,l:.04,m:.04,r:3,c:0xffd08a});if(++e.bc[i]>=12){e.bc[i]=0;e.cc[i]=2.6+Math.random()*.8}else e.cc[i]=.05}else e.cc[i]=.1}});
   /* ön VLS: SM-6 (hızlı, çevik), 2'li salvo */
   if((e.csm-=dt*hk)<=0){if(act&&dist>250&&dist<3400){vls('vf',330,bMS(900),2.3,500,8,70);if(++e.nsm>=2){e.nsm=0;e.csm=6.5+Math.random()}else e.csm=1}else e.csm=.15}
   /* arka VLS: Tomahawk (yavaş, ağır başlık, kaçılabilir) */
   if((e.ctm-=dt*hk)<=0){if(act&&dist>350&&dist<3600){vls('va',260,bMS(250),1.1,200,10,100);e.ctm=9+Math.random()*2}else e.ctm=.2}}
  else if(e.t=='frg'){const f2=e.dir||1,hk=s.hd>1?1.5:1,W2=Phaser.Math.Angle.Wrap,
   aim=k=>{const w=FW[k],px=e.x+w[0]*f2,py=e.y+w[1],l=Math.hypot(p.x-px,p.y-py)/w[2];let q=Math.atan2(p.y+(p.vy||0)*l*.5-py,p.x+(p.vx||0)*l*.5-px);if(Math.sin(q)>-w[4])q=Math.cos(q)>=0?-w[4]:-Math.PI+w[4];return q},
   trn=k=>{const w=FW[k],n='q'+k;if(e[n]==null)e[n]=-.25;const t=live&&dy<-10?aim(k):-.25;e[n]+=Phaser.Math.Clamp(W2(t-e[n]),-w[3]*dt,w[3]*dt);return t},
   rdy=(k,t)=>Math.abs(W2(t-e['q'+k]))<.22,
   org=(k,l)=>{const w=FW[k],q=e['q'+k];return[e.x+w[0]*f2+Math.cos(q)*l,e.y+w[1]+Math.sin(q)*l]},
   shot=(k,l,v,sp,life,dm)=>{const[mx,my]=org(k,l),b=e['q'+k]+(Math.random()-.5)*sp;s.eb.push({x:mx,y:my,vx:Math.cos(b)*v,vy:Math.sin(b)*v,l:life,dm,dr:bMD(.25),g:bGR});e['ft'+k]=s.tm;return[mx,my]};
   if(e.fi==null){e.fi=1;e.c57=1.2;e.b57=0;e.cg=[.4,1.6];e.bg=[0,0];e.cmg=1;e.bmg=0;e.cr=2.5;e.nr=0}
   const t57=trn('g57'),ta=trn('g30a'),tb=trn('g30b'),tmg=trn('mg'),trm=trn('ram'),act=live&&dy<-20;
   /* 57mm: 3 mermilik seri */
   if((e.c57-=dt*hk)<=0){if(act&&dist<1500&&dist>120&&rdy('g57',t57)){const[mx,my]=shot('g57',20,bMS(1000),.03,2.4,25);s.fx.push({x:mx,y:my,vx:Math.cos(e.qg57)*60,vy:Math.sin(e.qg57)*60-10,l:.4,m:.4,r:9,c:0xdfe3e6});SFX.at('naval_gun',s,mx,my,.7);if(++e.b57>=3){e.b57=0;e.c57=2.8+Math.random()*.6}else e.c57=.3}else e.c57=.12}
   /* 2x30mm: iki top ayrı ayrı 6'lı seri */
   [['g30a',ta],['g30b',tb]].forEach(([k,t],i)=>{if((e.cg[i]-=dt*hk)<=0){if(act&&dist<1050&&rdy(k,t)){const[mx,my]=shot(k,8,640,.1,1.6,5);s.fx.push({x:mx,y:my,vx:0,vy:0,l:.06,m:.06,r:4,c:0xffd08a});SFX.at('shilka_shot',s,mx,my,.8);if(++e.bg[i]>=6){e.bg[i]=0;e.cg[i]=2.6+Math.random()*.8}else e.cg[i]=.17}else e.cg[i]=.1}});
   /* 12.7mm makineli: 8'li seri */
   if((e.cmg-=dt*hk)<=0){if(act&&dist<820&&rdy('mg',tmg)){shot('mg',7,bMS(850),.12,1.4,3);SFX.at('mg_shot',s,e.x,e.y,.9);if(++e.bmg>=8){e.bmg=0;e.cmg=2.2+Math.random()*.6}else e.cmg=.09}else e.cmg=.1}
   /* SAM (RAM): güdümlü, 2'li salvo */
   if((e.cr-=dt*hk)<=0){if(act&&dist>220&&dist<1800&&rdy('ram',trm)){const[mx,my]=org('ram',7),q=e.qram;s.eb.push({x:mx,y:my,vx:Math.cos(q)*220,vy:Math.sin(q)*220,l:5.5,dm:40,hm:1,ms:540,tr:2.1,ac:300});e.ftram=s.tm;s.fx.push({x:mx,y:my,vx:0,vy:0,l:.15,m:.15,r:11,c:0xffd08a});for(let k=0;k<3;k++)s.fx.push({x:mx,y:my+k*4,vx:-Math.cos(q)*20,vy:25,l:.7,m:.7,r:8+k*2,c:0xdfe3e6});SFX.at('manpads_launch',s,mx,my,.9);if(++e.nr>=2){e.nr=0;e.cr=7.5+Math.random()*1.5}else e.cr=.8}else e.cr=.15}}
  else if(e.t=='boat'&&live&&dist<2000&&dy<0&&e.cd<=0&&e.tok){e.n=(e.n||0)+1;const f2=e.dir||1,a=ELC(Math.atan2(dy,dx),1.3).a+(Math.random()-.5)*.14,mx=e.x+56*f2+Math.cos(a)*16,my=e.y-11+Math.sin(a)*16;if(e.n%6==0)e.cd=1.5;else e.cd=.16;e.ft=s.tm;s.eb.push({x:mx,y:my,vx:Math.cos(a)*bMS(1000),vy:Math.sin(a)*bMS(1000),l:3.7,dm:8,dr:bMD(.2),g:bGR});SFX.at('mg_shot',s,e.x,e.y)}
  else if(e.t=='zsu'&&live&&dist<2000&&dy<-40&&e.cd<=0&&e.tok){const K=e.k||1,l=dist/640,a=ELC(Math.atan2(dy+(p.vy||0)*l*.5,dx+(p.vx||0)*l*.5),1.45).a,tf=Math.cos(a)<0?-1:1,ca=Math.cos(a),sa=Math.sin(a),ox=e.x+tf*13.2*K+ca*17*K,oy=e.y-1.8*K+sa*17*K;
   e.bn=(e.bn||0)+1;SFX.at('shilka_shot',s,e.x,e.y);e.ft=s.tm;
   [-3.6,-1.2,1.2,3.6].forEach(o=>{const b=a+(Math.random()-.5)*.1;s.eb.push({x:ox+sa*tf*o*K,y:oy-ca*tf*o*K,vx:Math.cos(b)*bMS(970),vy:Math.sin(b)*bMS(970),l:3.3,dm:5,dr:bMD(.25),g:bGR})});
   s.fx.push({x:ox,y:oy,vx:ca*50,vy:sa*50,l:.08,m:.08,r:5,c:0xffd08a});
   if(e.bn>=6){e.bn=0;e.cd=2.2+Math.random()*.8}else e.cd=.12}
  else if(e.t=='top'&&live&&dist<1250&&dy<-60&&e.cd<=0&&e.tok){const K=e.k||1,l=dist/640,a=ELC(Math.atan2(dy+(p.vy||0)*l*.5,dx+(p.vx||0)*l*.5),1.2).a+(Math.random()-.5)*.1,mx=e.x+Math.cos(a)*28*K,my=e.y-.6*K+Math.sin(a)*28*K;e.cd=15;e.ft=s.tm;s.eb.push({x:mx,y:my,vx:Math.cos(a)*bMS(530),vy:Math.sin(a)*bMS(530),l:2.6,dm:30,dr:bMD(.15),g:bGR});s.fx.push({x:mx,y:my,vx:Math.cos(a)*60,vy:Math.sin(a)*60-10,l:.4,m:.4,r:8,c:0xdfe3e6});SFX.at('tank_cannon',s,e.x,e.y,.9)}
  });
 s.en=s.en.filter(e=>{if(e.dead){if(e.gr)e.gr.destroy();return false}return true});
 
 for(let i=s.eb.length-1;i>=0;i--){const b=s.eb[i];if(b.hm){const c=Math.atan2(b.vy,b.vx),n=c+Phaser.Math.Clamp(Phaser.Math.Angle.Wrap(Math.atan2(p.y-b.y,p.x-b.x)-c),-(b.tr||1.5)*dt,(b.tr||1.5)*dt),sp=Math.min(b.ms||330,Math.hypot(b.vx,b.vy)+(b.ac||120)*dt);b.vx=Math.cos(n)*sp;b.vy=Math.sin(n)*sp;if(Math.random()<dt*40)s.fx.push({x:b.x,y:b.y,vx:0,vy:0,l:.5,m:.5,r:3,c:0xdfe3e6})}bphys(b,b,dt);b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;let rm=b.l<=0||b.y>GH(b.x);if(live&&Math.hypot(p.x-b.x,p.y-b.y)<20*PSC){s.hurtP(b.dm*(s.hd>1?1.6:1));rm=1}if(rm)s.eb.splice(i,1)}
 s.sk.forEach(k=>{k.t+=dt;const st=SKS(k),Ln=k.dd?560:k.fg?420:110,co=Math.cos(st.an),si=Math.sin(st.an),Pt=(lx,ly)=>({x:k.x+lx*co-ly*si,y:k.y+st.dy+lx*si+ly*co});
  if(k.t<k.T*.35&&Math.random()<dt*1.5){const q=Pt((Math.random()-.5)*Ln*k.f,-10);if(q.y<GY)s.ex(q.x,q.y,55,18)}
  if(st.u<.8&&Math.random()<dt*14){const q=Pt((Math.random()-.5)*Ln*.9*k.f,-20);if(q.y<GY-4)s.fx.push({x:q.x,y:q.y,vx:0,vy:-50,l:.9,m:.9,r:7,c:Math.random()<.5?0xd9521e:0x3a3a34})}
  if(st.u<.95&&Math.random()<dt*10)s.fx.push({x:k.x+(Math.random()-.5)*Ln*.9,y:GY,vx:(Math.random()-.5)*30,vy:-(15+Math.random()*25),l:.8,m:.8,r:2+Math.random()*2.5,c:0xe8f4ff});
  if(st.u>.88&&!k.bs){k.bs=1;SFX.play('water_splash',.8*SFX.dv(s,k.x,k.y));for(let i=0;i<30;i++)s.fx.push({x:k.x+(Math.random()-.5)*Ln*.5,y:GY,vx:(Math.random()-.5)*160,vy:-(120+Math.random()*220),l:1+Math.random()*.5,m:1.5,r:2.5+Math.random()*2.5,c:0xbfe6ff})}});s.sk=s.sk.filter(k=>k.t<k.T);
 // debris, particles
 s.q=s.q||1;s.qt=(s.qt||0)+dt;if(s.qt>1){s.qt=0;const fp=s.game.loop.actualFps;if(fp<40)s.q=Math.max(.25,s.q-.15);else if(fp>56)s.q=Math.min(1,s.q+.05)}const slow=s.q<.85,dc=Math.round(700*s.q),fcap=Math.round(420*s.q);while(s.D.length>dc)s.D.shift();while(s.fx.length>fcap)s.fx.shift();
 s.D.forEach(d=>{if(d.rest)return;d.vy+=900*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;if(d.vr)d.a+=d.vr*dt;const gg=GH(d.x)-d.h/2;if(d.y>gg){if(TE=='o'){d.gone=1;return}d.y=gg;d.vy*=-.25;d.vx*=.6;if(d.vr)d.vr*=.5;if(Math.abs(d.vy)<25){d.vy=0;d.rest=1;d.vr=0}}});s.D=s.D.filter(d=>!d.gone);
 for(let i=s.fx.length-1;i>=0;i--){const f=s.fx[i];f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.97;f.l-=dt;if(f.l<=0)s.fx.splice(i,1)}
if(live&&s.cm&&s.done>=s.tot)s.mdone();
 if(live&&p.hp<=0){s.end=1;s.ex(p.x,p.y,110,40);s.time.delayedCall(1300,()=>fin(0))}
 {const du=Math.round(s.sc*.5)-s.pd;if(du>0){SV.m+=du;SV.te+=du;s.pd+=du;s.sv=1}if(s.sv&&(s.sv2=(s.sv2||0)+dt)>2){s.sv=0;s.sv2=0;save()}}s.draw(ax,ay);
}
});
