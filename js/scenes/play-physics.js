'use strict';
/* Play: uçak/helikopter fiziği ve çarpışma */
Object.assign(Play.prototype,{
jcol(dt){const s=this,p=s.p,W=Phaser.Math.Angle.Wrap,F=s.F||(s.F=flightBuild(s.vid,SV.uu[s.vid])),CG=JCG[s.vid]||JCG.jet,cl=flightClamp,
 ox=p._ox==null?p.x:p._ox,oy=p._oy==null?p.y:p._oy,oa=p._oa==null?p.ang:p._oa,X1=p.x,Y1=p.y,tr=Math.hypot(X1-ox,Y1-oy),da0=W(p.ang-oa),
 m=flightMass(F,s.wload()),I=m*441*(F.angularInertia||1),cx0=(ox+X1)/2,cy0=(oy+Y1)/2,R=60+tr/2,bs=[],ds=[],ws=[];
 for(const b of s.bl)if(b.a&&Math.abs(b.x-cx0)<R&&Math.abs(b.y-cy0)<R)bs.push(b);
 for(const d of s.D)if(!d.rest&&!d.ph&&d.w>=9&&Math.abs(d.x-cx0)<R&&Math.abs(d.y-cy0)<R)ds.push(d);
 for(const w of s.wr){if(Math.abs(w.x-cx0)>R+40)continue;const k=w.k||1;ws.push({x:w.x,y:GH(w.x)-w.h/2,hw:w.w*k/2,hh:w.h*k/2})}
 let ter=0;{const x0=Math.min(ox,X1)-46,x1=Math.max(ox,X1)+46;let g=1e9;for(let x=x0;x<=x1+10;x+=16)g=Math.min(g,GH(x));if(Math.max(oy,Y1)+46>g)ter=1}
 if(!ter&&!bs.length&&!ds.length&&!ws.length){if(p.y>GH(p.x)-4)s.jhit();return}
 const aw0=p.aw||0,N=Math.min(12,Math.max(1,Math.ceil((tr+Math.abs(da0)*38)/5))),h=dt/N,da=da0/N;
 let dmx=0,dpx=p.x,dpy=p.y,dvn=0,scr=0,sx=0,sy=0,kl=0,dd=0;
 const imp=(rx,ry,nx,ny,e,mu,sc)=>{const vx=p.vx-p.aw*ry,vy=p.vy+p.aw*rx,vn=vx*nx+vy*ny;if(vn>=0)return null;
  const rn=rx*ny-ry*nx,j=-(1+(-vn>200?e*.4:e))*vn/(1/m+rn*rn/I)*sc;p.vx+=j*nx/m;p.vy+=j*ny/m;p.aw+=j*rn/I;
  const tx=-ny,ty=nx,vt=vx*tx+vy*ty,rt=rx*ty-ry*tx,jt=cl(-vt/(1/m+rt*rt/I),-mu*j,mu*j);p.vx+=jt*tx/m;p.vy+=jt*ty/m;p.aw=cl(p.aw+jt*rt/I,-7,7);return{vn:-vn,vt:Math.abs(vt)}},
 reg=(vn,thr,kf,x,y)=>{const d=(vn-thr)*kf;if(d>dmx){dmx=d;dpx=x;dpy=y}if(vn>dvn)dvn=vn},
 KT=[.3,.22,.26],TT=[70,120,70],KB=[1,.6,.8],
 box=(P,bx,by,hw,hh,b)=>{let be=null;
  for(const c of P){const dx=c[0]-bx,dy=c[1]-by,ex=dx-cl(dx,-hw,hw),ey=dy-cl(dy,-hh,hh),d2=ex*ex+ey*ey;if(d2>=c[2]*c[2])continue;let nx,ny,pen;
   if(d2>1e-6){const d=Math.sqrt(d2);nx=ex/d;ny=ey/d;pen=c[2]-d}else{const a=hw-Math.abs(dx),q=hh-Math.abs(dy);if(a<q){nx=dx<0?-1:1;ny=0;pen=a+c[2]}else{nx=0;ny=dy<0?-1:1;pen=q+c[2]}}
   if(!be||pen>be.pen)be={c,nx,ny,pen}}
  if(!be)return 0;const c=be.c,rx=c[0]-p.x,ry=c[1]-p.y,vn0=(p.vx-p.aw*ry)*be.nx+(p.vy+p.aw*rx)*be.ny;let dead=0;
  if(b&&vn0<0&&s.tm-(b.ht||-9)>.25){b.ht=s.tm;b.hp-=-vn0*.35+6;if(b.hp<=0){dead=1;kl=1;s.kill(b,p.x,p.y,40)}}
  const soft=!b&&vn0<-150,r=imp(rx,ry,be.nx,be.ny,dead||soft?0:.18,.4,dead?.1:soft?.15:1);
  if(r&&b&&r.vn<40&&Math.hypot(p.vx,p.vy)<80){scr+=h*8;sx=c[0];sy=c[1]}
  if(r)reg(r.vn,b?15:60,(b?1.5:.05)*KB[c[3]]*(dead?1:1),c[0],c[1]);
  if(!dead&&!soft){p.x+=be.nx*be.pen*.8;p.y+=be.ny*be.pen*.8}return 1},
 step=()=>{const f=Math.cos(p.ang)>=0?1:-1,co=Math.cos(p.ang),si=Math.sin(p.ang);let any=0;
  const P=CG.map(c=>[p.x+c[0]*co-c[1]*f*si,p.y+c[0]*si+c[1]*f*co,c[2],c[3]]);
  if(ter){let mp=0,bn=null;
   for(const c of P){const g=GH(c[0]),sl=(GH(c[0]+5)-GH(c[0]-5))/10,ln=Math.hypot(sl,1),nx=sl/ln,ny=-1/ln,pen=c[2]-(g-c[1])/ln;if(pen<=0)continue;any=1;
    const r=imp(c[0]-p.x,c[1]-p.y,nx,ny,.2,.5,1);
    if(r){reg(r.vn,TT[c[3]],KT[c[3]],c[0],c[1]);if(c[3]==1&&r.vt>60&&r.vn<110){scr+=r.vt*h*.03;sx=c[0];sy=c[1]}}
    if(pen>mp){mp=pen;bn=[nx,ny]}}
   if(bn){p.x+=bn[0]*mp*.9;p.y+=bn[1]*mp*.9}}
  for(const b of bs)if(b.a&&box(P,b.x,b.y,12*BK,10*BK,b))any=1;
  for(const w of ws)if(box(P,w.x,w.y,w.hw,w.hh,null))any=1;
  return any};
 p.x=ox;p.y=oy;p.ang=oa;
 for(let k=0;k<N;k++){p.x+=p.vx*h;p.y+=p.vy*h;p.ang=W(p.ang+da+(p.aw-aw0)*h);
  for(let it=0;it<2;it++)if(!step())break;
  if(ds.length){const f=Math.cos(p.ang)>=0?1:-1,co=Math.cos(p.ang),si=Math.sin(p.ang);
   for(const d of ds){if(d.ph)continue;const rx=(d.vx||0)-p.vx,ry=(d.vy||0)-p.vy,rv=Math.hypot(rx,ry);if(rv<140)continue;
    for(const c of CG){const qx=c[0]*co-c[1]*f*si,qy=c[0]*si+c[1]*f*co;if(Math.hypot(p.x+qx-d.x,p.y+qy-d.y)<d.w*.6+c[2]){d.ph=1;p.vx+=rx*.04/m;p.vy+=ry*.04/m;p.aw=cl(p.aw+(qx*ry-qy*rx)*.04/I,-7,7);dd=Math.max(dd,Math.min(8,rv*.018));d.vx*=-.3;break}}}}}
 p.f=Math.cos(p.ang)>=0?1:-1;
 if(p.x<40){p.x=40;if(p.vx<0){p.vx=-p.vx;p.ang=W(Math.PI-p.ang);p.aw=-p.aw}}
 if(p.y<-570){p.y=-570;if(p.vy<0)p.vy=0}
 p.sp=Math.hypot(p.vx,p.vy);p._sq=p.sp;
 if(kl)s.bd.forEach(c=>c.forEach(col=>{let dead=0;col.forEach(b=>{if(!b.a)dead=1;else if(dead)s.kill(b,b.x,b.y,0)})}));
 if(dd>dmx){dmx=dd;dpx=p.x;dpy=p.y}
 if(dvn>110){p.cs=Math.max(p.cs||0,Math.min(1.3,.25+dvn/450));p.st=Math.max(p.st||0,.2)}
 if(scr>.005){p.hp-=scr;if(Math.random()<.7)s.fx.push({x:sx+(Math.random()-.5)*8,y:sy,vx:-p.vx*.1+(Math.random()-.5)*80,vy:-30-Math.random()*70,l:.25+Math.random()*.2,m:.45,r:1.6+Math.random()*1.4,c:0xffe27a})}
 if(dmx>0&&(s.tm-(p.jt||-9)>.2||dmx>(p.jd||0)*1.8)){p.jt=s.tm;p.jd=dmx;s.hurtP(dmx);SFX.play('impact_ground',Math.min(1,.55+dmx*.012));s.cam.shake(160,Math.min(.007,.002+dvn*.00001));
  s.fx.push({x:dpx,y:dpy,vx:0,vy:0,l:.12,m:.12,r:Math.min(26,10+dmx*.5),c:0xffe9a8});
  for(let i=0;i<8;i++){const q=Math.random();s.fx.push({x:dpx+(Math.random()-.5)*20,y:dpy+(Math.random()-.5)*20,vx:(Math.random()-.5)*160,vy:-Math.random()*120,l:.5+Math.random()*.5,m:1,r:4+Math.random()*5,c:q<.4?0xf2a900:q<.7?0xd9521e:0x3a3a34})}}
 if(p.y>GH(p.x)-4)s.jhit()}
/* ===== HELİKOPTER FİZİĞİ v2: 2B rijit gövde + itki vektörü =====
 p.pt: gövde yunuslama açısı (rad, + = saat yönü = sağa yatış), p.w: açısal hız.
 İtki gövdenin "yukarı" ekseni boyunca: a = G*coll*(sinθ, -cosθ). Yerçekimi G. Kütle m (zırh+yük) ve motor (V.acc) -> itki/ağırlık oranı.
 v3: parametreler s.F'den (FLIGHT.heli) okunur; joystick filtresi, kolektif gecikmesi, dikey hız komutu + irtifa tutma, bırakınca hıza karşı yumuşak yatış, yer etkisi, kademeli hasar etkisi. p.cl=kolektif, p.fx/p.fy=filtreli joystick. */
/* ===== UÇAK FİZİĞİ v2 (jphys): 2B yandan görünüm, arcade aerodinamik =====
 Durum: p.ang burun açısı, p.aw açısal hız, p.vx/p.vy gerçek hız vektörü, p.sp hız büyüklüğü, p.thr motor itkisi (0..1), p.stl stall bayrağı, p.aoa hücum açısı (hız-burun farkı), p._sq jcol uyumu için son hız.
 Kuvvetler: itki (burun yönünde, motor hep açık; joystick gazı artırır) - sürtünme (hız^1/hız^2 + burun-hız sapması + dönüşte indüklenmiş) + kaldırma (hız vektörüne dik, hücum açısıyla artar, hız^2 ile ölçeklenir, stall hızı altında düşer) + yerçekimi.
 Burun: joystick yönüne açısal hız/ivme sınırıyla döner (atalet); dönüş hızı düşük hızda zayıf, köşe hızı üstünde azalır. Stallde burun kendiliğinden düşer ve hız toplanınca toparlanır; yere yakın istemsiz alçalmada yer yardımı devreye girer. */,
jphys(dt,ix,iy){const s=this,p=s.p,V=s.V,W=Phaser.Math.Angle.Wrap,F=s.F||(s.F=flightBuild(s.vid,SV.uu[s.vid])),cl=flightClamp,G=F.g,Vm=V.spd,Vs=F.stallFrac*Vm,Vk=Vs*F.liftKnee,m=flightMass(F,s.wload()),sm=p.st>0?(p.st-=dt,F.stunTurn):1,cs=p.cs>0?(p.cs-=dt,.2+.8*(1-Math.min(1,Math.max(0,p.cs)/1.3))):1;
 p._ox=p.x;p._oy=p.y;p._oa=p.ang||0;
 let a=p.ang||0,vx=p.vx||0,vy=p.vy||0,sp=Math.hypot(vx,vy);
 if(p.aw==null)p.aw=0;if(p.thr==null)p.thr=F.cruiseFrac;
 if(p.sp==null||sp<1){const s0=p.sp||Vm*.7;vx=Math.cos(a)*s0;vy=Math.sin(a)*s0;sp=s0}
 else if(p._sq>0&&p.sp<p._sq-1e-6){const k=p.sp/p._sq;vx*=k;vy*=k;sp*=k}
 const mg=Math.hypot(ix,iy),hAgl=GH(p.x)-p.y;
 if(p.stl){if(sp>Vs*1.18)p.stl=0}else if(sp<Vs)p.stl=1;
 const stl=p.stl,f=Math.cos(a)>=0?1:-1,fs=cl(Math.cos(a)/.35,-1,1),
 lt=cl((sp-.45*Vs)/(.7*Vs),0,1),low=lt*lt*(3-2*lt),Vc=F.cornerFrac*Vm,hs=sp>Vc?Math.pow(Vc/sp,F.hiSpeedExp):1,
 wc=Math.max(.05,F.accel*F.turnPerAcc*F.ctrlSens*sm*cs*(.28+.72*low)*hs),am=F.angAcc/F.angularInertia*(.5+.5*low)*cs,
 asst=(stl||mg<=.1)&&vy>0&&hAgl<F.gaH;
 /* burun: hedef açısal hız (sqrt profili aşmayı önler) -> açısal ivme sınırı */
 let wd=0;if(mg>.1){const e=W(Math.atan2(iy,ix)-a);wd=Math.sign(e)*Math.min(wc,Math.sqrt(1.4*am*Math.abs(e)),F.pK*Math.abs(e))}
 if(stl){const b=.2+.85*cl((hAgl-80)/260,0,1),e=W((f>0?b:Math.PI-b)-a);wd=wd*F.stallAuth+cl(2.5*e,-F.stallDrop,F.stallDrop)}
 if(asst&&Math.sin(a)>-.2)wd-=f*F.gaPitch*(1-Math.max(0,hAgl)/F.gaH);
 {const k=cl((p.y+570)/220,0,1),mc=k*k*(3-2*k);if(mc<1&&(Math.sin(a)<0||vy<0)){wd=wd*mc+cl(W((f>0?0:Math.PI)-a)*3,-wc,wc)*(1-mc);if(vy<0)vy*=Math.exp(-5*(1-mc)*dt)}}
 const wl=Math.max(wc,stl?F.stallDrop:0,asst?F.gaPitch:0);wd=cl(wd,-wl,wl);
 p.aw+=cl(wd-p.aw,-am*dt,am*dt);
 a=W(a+p.aw*dt+(p.hp<V.hp*.25?Math.sin(s.tm*6)*.6*dt:0));
 /* motor: hep açık, joystick gazı artırır, stallde tam gaz; gecikmeli */
 const thT=stl?1:(mg>.1?F.cruiseFrac+F.throttleSpan*Math.min(1,mg):F.cruiseFrac);p.thr+=(thT-p.thr)*(1-Math.exp(-F.thrLag*dt));
 /* kuvvetler */
 const u=sp/Vm,aT=F.enginePower*F.thrustG*G/m*(Vm/(F.baseSpeed||Vm))*flightThrustK(F),ca=Math.cos(a),sa=Math.sin(a),gam=Math.atan2(vy,vx),D=W(gam-a),ad=Math.abs(D),as=F.aoaStall,
 sat=Math.sign(D)*(ad<=as?ad:as*Math.max(.35,1-.65*(ad-as)/.8)),
 uf=Math.min(1,(sp/Vk)*(sp/Vk))*(sp>=Vs?1:.25+.75*(sp/Vs)*(sp/Vs)),
 aL=cl(G*F.liftCoef*uf*(F.clTrim*fs+F.clSlope*sat),-F.nMax*G,F.nMax*G),
 dr=F.dragCoef*aT*(F.d1*u+(1-F.d1)*u*u)+aT*F.slipDrag*Math.sin(D)*Math.sin(D)*u*u+aT*F.turnBleed*.35*Math.pow(Math.max(0,Math.abs(aL)/G-1),2),
 ax=aT*p.thr*ca-dr*vx/sp+aL*vy/sp,ay=aT*p.thr*sa-dr*vy/sp-aL*vx/sp+G-(asst?F.gaLift*G*Math.pow(1-Math.max(0,hAgl)/F.gaH,2):0);
 vx+=ax*dt;vy+=ay*dt;sp=Math.hypot(vx,vy);if(sp>Vm*1.3){const k=Vm*1.3/sp;vx*=k;vy*=k;sp=Vm*1.3}
 if(p.x+vx*dt<40&&vx<0){p.x=40;vx=-vx;a=W(Math.PI-a);p.aw=-p.aw}
 p.ang=a;p.vx=vx;p.vy=vy;p.sp=sp;p._sq=sp;p.f=Math.cos(a)>=0?1:-1;p.aoa=D;
 if(Math.random()<dt*30)s.fx.push({x:p.x-Math.cos(a)*30,y:p.y-Math.sin(a)*30,vx:0,vy:0,l:.7,m:.7,r:3,c:0xdfe3e6})}
/* zemin teması (jphys sonrası, konum entegrasyonundan sonra): hasar + burnu yukarı kaldırıp uçağı yerden ayırır; hız vektörü yeni burun yönüne hizalanır */,
jhit(){const s=this,p=s.p,V=s.V;p.y=GH(p.x)-14;
 if(s.tm-(p.gt||-9)>.3){p.gt=s.tm;s.hurtP(Math.max(0,p.vy)*.25+8);SFX.play('impact_ground',.9)}
 const sp=Math.max(p.sp||0,V.spd*.35)*.92,f=Math.cos(p.ang)>=0?1:-1,a=f>0?-.5:-Math.PI+.5;
 p.ang=a;p.aw=0;p.stl=0;p.vx=Math.cos(a)*sp;p.vy=Math.sin(a)*sp;p.sp=sp;p._sq=sp;p.f=f}
/* Silah yükü: tüm silahların dolu cephane oranlarının toplamı (0..silah sayısı). Heli ve uçak kütlesi aynı yükü kullanır; cephane azaldıkça araç hafifler. */,
wload(){let l=0;for(const w of this.sl)if(w.d&&w.d.ammo)l+=Math.max(0,w.a)/w.d.ammo;return l},
hmass(){const s=this,F=s.F,l=s.wload();return F?F.massBase+F.massPerHp*s.V.hp+F.massAmmo*l:.75+s.V.hp*.0016+.04*l},
hphys(dt,ix,iy){const s=this,p=s.p,V=s.V,W=Phaser.Math.Angle.Wrap,F=s.F||(s.F=flightBuild(s.vid,SV.uu[s.vid])),cl=flightClamp,G=F.g,m=s.hmass(),Hd=flightHeli(F,m);
 if(p.pt==null)p.pt=0;if(p.w==null)p.w=0;if(p.cl==null)p.cl=1;if(p.fx==null)p.fx=0;if(p.fy==null)p.fy=0
 /* hasar: can oranı dmgStart altına düştükçe otorite/güç/irtifa tutma kademeli azalır; %25 altında eski titreşim (dm) sürer */
 const hf=cl(p.hp/V.hp,0,1),sev=cl((F.dmgStart-hf)/F.dmgStart,0,1),dm=hf<.25,sm=p.st>0?(p.st-=dt,F.stunAuth):1,
 /* joystick filtresi: ağır araç daha geç tepki verir; hasar gecikmeyi artırır */
 lg=F.inLag*Math.pow(m,F.inLagExp)*(1+.6*sev),kf=1-Math.exp(-dt/lg),sx=cl(ix*F.ctrlSens,-1,1),sy=cl(iy*F.ctrlSens,-1,1);
 p.fx+=(sx-p.fx)*kf;p.fy+=(sy-p.fy)*kf;const fx=p.fx,fy=p.fy,
 tw=Hd.twr*(1-F.dmgPower*sev),coMax=Math.max(1.02,tw),coMin=1-F.descendGain,th=Hd.th,
 wn2=Hd.wn2*(1-F.dmgAuth*sev),kd=2*F.pitchZeta*Math.sqrt(wn2),
 /* yatış hedefi: joystick X + joystick bırakılınca hıza karşı yumuşak denge yatışı (momentum korunur, ani durmaz) */
 fr=cl(p.vx/(F.maxSpeed*F.brakeSpan),-1,1)*F.brakeMax*(1-Math.min(1,Math.abs(fx)*3)),
 tp=cl(fx*th-fr*th+sev*Math.sin(s.tm*1.7+.6)*.04,-th*1.05,th*1.05),
 al=wn2*W(tp-p.pt)*sm+(dm?Math.sin(s.tm*7)*wn2*.08:0)+sev*Math.sin(s.tm*4.3+.7)*wn2*.05-kd*(F.stunDamp+(1-F.stunDamp)*sm)*p.w;
 /* kolektif: joystick Y = dikey hız komutu (itki/ağırlıkla sınırlı); ortada irtifa tutma + yatış telafisi */
 const vQ=(A)=>A<=0?0:F.vDragQuad>0?(-F.vDragLin+Math.sqrt(F.vDragLin*F.vDragLin+4*F.vDragQuad*A))/(2*F.vDragQuad):A/F.vDragLin,
 vUp=Math.min(V.spd*F.vyCap,vQ(G*(tw-1)*F.climbGain)*.85),vDn=Math.min(V.spd*F.descRate,F.descMax),
 vt=fy<0?fy*vUp:fy*vDn,ff=1/Math.max(.55,Math.cos(p.pt));
 let cc=ff+F.hoverGain*(1-F.dmgHover*sev)*(p.vy-vt)/G;
 if(Math.abs(fy)<.1)cc+=Math.sin(s.tm*2.2)*F.hoverWobble;if(dm)cc*=1+Math.sin(s.tm*7)*.1;cc+=sev*Math.sin(s.tm*3.1+1.3)*.05;
 /* rotor/kolektif gecikmesi: ağır helikopter itkiyi daha yavaş değiştirir */
 p.cl+=(cl(cc,coMin,coMax)-p.cl)*(1-Math.exp(-dt/(F.rotorLag*Math.sqrt(m)*(1+.5*sev))));
 /* yer etkisi: zemine yakınken küçük ek kaldırma (yumuşak iniş) */
 const gh=GH(p.x)-p.y,ge=gh<F.geH&&gh>-20?1+F.geK*(1-Math.max(0,gh)/F.geH):1,co=p.cl*ge,
 sn=Math.sin(p.pt),cs=Math.cos(p.pt),ox=p.vx,ex=Math.abs(p.vx)-V.spd,
 ax=G*co*sn*Hd.ef-(Hd.c1*p.vx+Hd.c2*Math.abs(p.vx)*p.vx)-(ex>0?F.overBrake*ex*Math.sign(p.vx):0),
 ay=G-G*co*cs-(F.vDragLin*p.vy+F.vDragQuad*Math.abs(p.vy)*p.vy);
 p.vx+=ax*dt;p.vy+=ay*dt;p.w+=al*dt;p.pt=W(p.pt+p.w*dt);p.ax=(p.vx-ox)/dt;
 if(p.vy<-V.spd*F.vyCap)p.vy=-V.spd*F.vyCap;
 {const k=Math.max(0,Math.min(1,(p.y+570)/220));if(p.vy<0&&k<1)p.vy*=Math.exp(-4*(1-k*k*(3-2*k))*dt)}},
hcol(dt){const s=this,p=s.p,HS=HLS[s.vid]||HLS.heli,PS=HS.ps,hd=HLD[s.vid],ry0=hd&&hd.rot&&hd.rot[0]?hd.rot[0].y:-23,tx=hd&&hd.tail?hd.tail.c[0]-8:-62,m=s.hmass(),I=m*Math.pow(PS*34,2),f=p.f||1,
 co=Math.cos(p.pt||0),si=Math.sin(p.pt||0),PT=[[28,18,1],[-26,18,1],[50,4,0],[tx,-8,0],[-HS.rr,ry0,2],[HS.rr,ry0,2],[0,ry0,2]],
 loc=q=>{const lx=q[0]*f*PS,ly=q[1]*PS;return[lx*co-ly*si,lx*si+ly*co]},
 imp=(rx,ry,nx,ny)=>{const vx=p.vx-p.w*ry,vy=p.vy+p.w*rx,vn=vx*nx+vy*ny;if(vn>=0)return 0;
  const rn=rx*ny-ry*nx,j=-(1+(-vn>40?.2:0))*vn/(1/m+rn*rn/I);p.vx+=j*nx/m;p.vy+=j*ny/m;p.w+=j*rn/I;
  const tx=-ny,ty=nx,vt=vx*tx+vy*ty,rt=rx*ty-ry*tx,jt=Math.max(-.7*j,Math.min(.7*j,-vt/(1/m+rt*rt/I)));p.vx+=jt*tx/m;p.vy+=jt*ty/m;p.w+=jt*rt/I;return -vn},
 hurt=(vi,thr,kf,st)=>{const d=(vi-thr)*kf;if(d>0&&s.tm-(p.ht||-9)>.2){p.ht=s.tm;s.hurtP(Math.min(40,d));SFX.play('impact_ground',Math.min(1,.5+d*.05));p.st=Math.max(p.st||0,st)}};
 /* arazi */
 let mx=0,vs=0,vb=0,vr=0;
 for(let it=0;it<2;it++)for(const q of PT){const[rx,ry]=loc(q),wx=p.x+rx,pen=p.y+ry-(GH(wx)-6);if(pen<=0)continue;
  const sl=(GH(wx+5)-GH(wx-5))/10,ln=Math.hypot(sl,1),vi=imp(rx,ry,sl/ln,-1/ln);if(!it){mx=Math.max(mx,pen);if(q[2]==1)vs=Math.max(vs,vi);else if(q[2]==2)vr=Math.max(vr,vi);else vb=Math.max(vb,vi)}}
 if(mx>0)p.y-=mx*.9;
 hurt(vs,Math.abs(p.pt)<.45?170:60,.15,.25);hurt(vb,60,.18,.3);hurt(vr,35,.3,.6);
 /* binalar: helikopterler binalarla çarpışmaz (yalnızca uçaklar çarpışır, bkz. jcol) */
 /* enkaz parçaları */
 for(const d of s.D){if(d.rest||d.ph||d.w<9||Math.abs(d.x-p.x)>60||Math.abs(d.y-p.y)>60)continue;const rx=(d.vx||0)-p.vx,ry=(d.vy||0)-p.vy,rv=Math.hypot(rx,ry);if(rv<140)continue;
  for(const q of PT){const[ox,oy]=loc(q);if(Math.hypot(p.x+ox-d.x,p.y+oy-d.y)<d.w*.6+3){d.ph=1;p.vx+=rx*.03/m;p.vy+=ry*.03/m;p.w+=(ox*ry-oy*rx)*.03/I;s.hurtP(Math.min(6,rv*.015));d.vx*=-.3;break}}}}
/* Fizik debug paneli (PDBG): 4 Hz yenilenir. Hız, irtifa, hareket yönü, gövde açısı, ham/filtreli joystick, kütle, alt-adım sayısı, NaN sayacı, en kötü kare süresi. window.__rs = sahne (konsoldan deney için). */,
pdbg(C,ix,iy,dt){const s=this,p=s.p,F=s.F;
 if(!s.dbgT){s.dbgT=s.add.text(8,78,'',{fontFamily:'monospace',fontSize:'11px',color:'#b6ffb0',backgroundColor:'rgba(0,0,0,.62)',padding:{x:4,y:3},resolution:K}).setScrollFactor(0).setDepth(1e4);s.cam.ignore(s.dbgT);s.dbgA=0;s.dbgN=0;s.dbgW=0;window.__rs=s}
 s.dbgA+=dt;s.dbgN++;s.dbgW=Math.max(s.dbgW,dt);if(s.dbgA<.25)return;
 const d=x=>(x*57.2958).toFixed(1),f=(x,n)=>(+x).toFixed(n==null?1:n),jet=s.vk=='jet',sp=Math.hypot(p.vx,p.vy),al=GH(p.x)-p.y;
 s.dbgT.setText(['PHYS '+s.vid+(jet?' (uçak)':' (heli)')+'  FPS '+f(s.dbgN/s.dbgA,0)+'  alt-adım x'+(s.sub||1)+'  h '+f(dt/(s.sub||1)*1000,2)+'ms  en uzun kare '+f(s.dbgW*1000,1)+'ms',
  'hız '+f(sp,0)+' px/s ('+f(sp/(s.V.spd||1)*100,0)+'% max)  vx '+f(p.vx,0)+'  vy '+f(p.vy,0),
  'irtifa '+f(al,0)+' px   x '+f(p.x,0)+'  y '+f(p.y,0),
  'hareket yönü '+d(Math.atan2(p.vy,p.vx))+'°   gövde '+(jet?'ang '+d(p.ang)+'°  aoa '+d(p.aoa||0)+'°  aw '+f(p.aw||0,2):'pt '+d(p.pt||0)+'°  w '+f(p.w||0,2)+'  kolektif '+f(p.cl||0,2)),
  'girdi ham ('+f(ix,2)+', '+f(iy,2)+')  filtre ('+f(p.fx||0,2)+', '+f(p.fy||0,2)+')  cihaz '+(C.dev||'-'),
  'kütle '+f(jet?flightMass(F,s.wload()):s.hmass(),3)+'  gaz '+f(p.thr||0,2)+'  stall '+(p.stl?'EVET':'-')+'  can '+f(p.hp,0)+'/'+f(s.V.hp,0),
  'nişan oe '+f(s.oe||0,2)+' (ARCT '+ARCT+')  NaN sayacı '+(s.nanN||0)].join('\n'));
 s.dbgA=0;s.dbgN=0;s.dbgW=0}
/* Oyuncu aracı sabit üst sınırlı zaman adımı: kare süresi n eşit alt-adıma bölünür (her adım <= 1/120 sn). Fizik, konum entegrasyonu, sınırlar ve çarpışma her alt-adımda sırayla çalışır;
 30/60/120 FPS'te aynı yörünge ve aynı çarpışma süpürmesi elde edilir. Global zaman sistemi (dt, s.tm) değişmez. NaN/sonsuz değer olursa son sağlam durum geri yüklenir ve sayaç artar. */,
fstep(h,ix,iy){const s=this,p=s.p,V=s.V,g=s._pg||(s._pg={});
 for(const k of FPK){const v=p[k];if(typeof v==='number'&&isFinite(v))g[k]=v}
  if(s.vk=='heli'){s.hphys(h,ix,iy);if(Math.abs(p.vx)>20){const nf=Math.sign(p.vx);if(nf!==p.f&&(s.tch||s.gpa))s.aim.ox=-s.aim.ox;p.f=nf}}
  else s.jphys(h,ix,iy)
  p.x+=p.vx*h;{const CL=-570,ZN=220,k=Math.max(0,Math.min(1,(p.y-CL)/ZN)),m=k*k*(3-2*k);let vE=p.vy;if(p.vy<0&&k<1&&s.vk!='jet')vE=p.vy*m;p.y+=vE*h}
  if(s.vk=='heli'&&p.y>GH(p.x)-90&&Math.random()<h*40*(1-(GH(p.x)-p.y)/90))s.fx.push({x:p.x+(Math.random()-.5)*80,y:GH(p.x)-2,vx:(Math.random()<.5?-1:1)*(80+Math.random()*80),vy:-Math.random()*25,l:.6,m:.6,r:4+Math.random()*4,c:0xcfc4a8});
  if(p.hp<V.hp*.25&&Math.random()<h*25)s.fx.push({x:p.x-20*p.f,y:p.y-8,vx:-p.vx*.2,vy:-30,l:.9,m:.9,r:6,c:Math.random()<.3?0xd9521e:0x3a3a34});
  if(p.x<40){p.x=40;if(s.vk=='jet'){if(p.vx<0){p.vx=-p.vx;p.ang=Phaser.Math.Angle.Wrap(Math.PI-p.ang);p.aw=-(p.aw||0)}}else{p.ang=Math.PI-p.ang;if(p.vx<0)p.vx=0}}
  if(p.y<-570){p.y=-570;if(s.vk=='jet'&&p.vy<0)p.vy=0}
  if(s.vk=='heli')s.hcol(h);
  if(s.vk=='jet')s.jcol(h);
 let bad=0;for(const k of FPK){const v=p[k];if(typeof v==='number'&&!isFinite(v)){bad=1;break}}
 if(bad){for(const k of FPK)if(g[k]!==undefined)p[k]=g[k];s.nanN=(s.nanN||0)+1;try{console.warn('Oyuncu fiziği: geçersiz değer, son sağlam durum geri yüklendi',s.vid)}catch(e){}}
 else{const sp=Math.hypot(p.vx,p.vy);if(sp>2600){const k=2600/sp;p.vx*=k;p.vy*=k}}}
});
