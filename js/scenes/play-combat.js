'use strict';
/* Play: nişan, atış, geri tepme, hasar, ölüm, patlama */
Object.assign(Play.prototype,{
syncAim(){const s=this,p=s.p;if(s.vk=='heli')s.tl=p.pt||0;else if((s.tch||s.gpa)&&!s.an){s.aim.ox=Math.cos(p.ang)*420;s.aim.oy=Math.sin(p.ang)*420}return[p.x+s.aim.ox,p.y+s.aim.oy]}
/* Uçak: namlu ucundan nişana hesaplanan atış açısını burun eksenine göre ARC konisine sınırlar (merkezden değil namludan bakıldığında koni dışına taşmayı önler). */,
jcl(d,a){if(this.vk=='heli'||d.bm||d.vt)return a;const p=this.p,f=p.f||1,K=(d.ms||d.gd)?'ms':d.r?'rk':'gn',A=((ARC.v[this.vid]||{})[K])||ARC.j[K],r=Phaser.Math.Angle.Wrap(a-(p.ang||0))*f,c=Math.max(A[0],Math.min(A[1],r));return c===r?a:(p.ang||0)+c*f},
arcAim(d,ax,ay){this.oe=0;if(d.bm||d.vt)return[ax,ay];const p=this.p,hel=this.vk=='heli',f=p.f||1,id=this.vid,
 K=(d.ms||d.gd)?'ms':d.r?'rk':'gn',AR=(hel?ARC.h:ARC.j),A=((ARC.v[id]||{})[K])||AR[K],base=hel?(f>0?0:Math.PI)+(this.tl||0):(p.ang||0),sg=f,
 dx=ax-p.x,dy=ay-p.y,dist=Math.hypot(dx,dy)||1,W=Phaser.Math.Angle.Wrap;
 let r=W(Math.atan2(dy,dx)-base)*sg;const c=Math.max(A[0],Math.min(A[1],r));this.oe=Math.abs(r-c);if(!this.oe)return[ax,ay];
 const a=base+c*sg;return[p.x+Math.cos(a)*dist,p.y+Math.sin(a)*dist]},
shoot(d,ax,ay){[ax,ay]=this.arcAim(d,ax,ay);this.shot=1;if(!d.r)this.gun=1;const p=this.p,M=this.muz(d,ax,ay);let a=M.a;const b={x:M.x,y:M.y,d,l:d.lf||2.5,tg:null};
 if(d.bm){b.vx=p.vx*(d.bih||.9);b.vy=p.vy*(d.bih||.5);if(d.gd)b.tg=this.lock(ax,ay)}else{if(!d.r){a+=(Math.random()-.5)*.06;b.l=d.lf||3.6;if(d.tn)b.tr=(d.nn=(d.nn||0)+1)%d.tn==0}if(d.vt)a=-Math.PI/2+(Math.cos(a)>=0?.5:-.5);const v0=d.v0!=null?d.v0:d.spd;const ih=d.ih!=null?d.ih:(this.vk=='heli'&&!d.gd?1:0);b.vx=Math.cos(a)*v0+p.vx*ih;b.vy=Math.sin(a)*v0+p.vy*ih;this.recoil(d,a);if(d.gd)b.tg=this.lock(ax,ay);if(d.ihl&&b.tg){b.vx+=p.vx*d.ihl;b.vy+=p.vy*d.ihl}if(d.vt)b.aim=[ax,ay]}
 {let tm=ay>=GH(ax)-3;if(!tm)for(const c of this.bd){const c0=c[0]&&c[0][0];if(!c0)continue;const l=c0.x-12*BK,rt=l+c.length*24*BK,tp=GY-c0.r*20*BK;if(ax>=l&&ax<=rt&&ay>=tp&&ay<=GY&&c.some(q=>q.some(z=>z.a))){tm=1;break}}
 if(d.bm&&ay<=b.y)tm=0;if(tm){b.tm=1;b.tx=ax;b.ty=ay}}
 this.PB.push(b);SFX.shot(d);snd(d.r?'r':'s')}
/* Geri tepme: itki = mermi kütlesi*çıkış hızı / helikopter kütlesi. d.rc = atış başına hız değişimi (px/s, kütle=1). Namlu gövdenin altında -> yunuslama momenti. */,
recoil(d,a){if(this.vk!='heli'||d.bm)return;const rc=d.rc!=null?d.rc:(d.r?(d.ms?12:5):(d.dmg>=5?1.4:.3)),p=this.p,m=this.hmass(),J=rc/m,fx=-Math.cos(a)*J,fy=-Math.sin(a)*J;p.vx+=fx;p.vy+=fy;p.w=(p.w||0)-fx*.02}
/* Mühimmatın gerçek çıkış noktası: namlu ucu / roketatar-füze kovanı / bomba yuvası */,
muz(d,ax,ay){const s=this,p=s.p,f=p.f||1,id=s.vid,gun=!d.r&&!d.bm,ms=!!d.ms;
 if(s.vk=='heli'){const D=HLD[id]||HLD.heli,co=Math.cos(s.tl||0),si=Math.sin(s.tl||0),PS=(HLS[id]||HLS.heli).ps,T=(u,v)=>[p.x+PS*(u*f*co-v*si),p.y+PS*(u*f*si+v*co)];
  if(gun){const B=D.bar,pv=T(B.pv[0],B.pv[1]),an=Math.atan2(ay-pv[1],ax-pv[0]);return{x:pv[0]+Math.cos(an)*B.L*PS,y:pv[1]+Math.sin(an)*B.L*PS,a:an}}
  const H=MZH[id]||MZH.heli,q=ms&&H.m?H.m:H.p,t=T(q[0],q[1]);return s.mzf(d,t[0],t[1],ax,ay,ms)}
 const J=MZJ[id]||MZJ.jet,q=gun?J.g:d.bm?J.b:J.r,a0=p.ang,co=Math.cos(a0),si=Math.sin(a0),x=p.x+q[0]*co-q[1]*f*si,y=p.y+q[0]*si+q[1]*f*co;
 return s.mzf(d,x,y,ax,ay,ms)},
mzf(d,x,y,ax,ay,ms){const s=this,a=s.jcl(d,Math.atan2(ay-y,ax-x));if(ms&&d.len){const h=d.len*BPM*.5;x-=Math.cos(a)*h;y-=Math.sin(a)*h}
 if(!d.bm){const g=!d.r;s.fx.push({x:x+Math.cos(a)*(g?2:4),y:y+Math.sin(a)*(g?2:4),vx:0,vy:g?0:-10,l:g?.05:.25,m:g?.05:.25,r:g?4:7,c:g?0xffe9a8:0xcfc4a8})}
 return{x,y,a}},
lock(ax,ay){let m=150,r=null;this.en.forEach(e=>{const d=Math.hypot(e.x-ax,e.y-ay);if(!e.dead&&!e.dc&&d<m){m=d;r=e}});return r},
kill(b,x,y,r){b.a=0;if(!r)SFX.collapse();this.sc+=10;this.bk=(this.bk||0)+1;const k=r?160/r:0,n=Math.random;
 for(let i=0;i<3;i++){const q=i?3:4,sz=(i?5+n()*4:9+n()*3)*BK*1.2,pts=[];for(let j=0;j<q;j++){const a=j*(6.28/q)+n()*.8,rr=sz*(.6+n()*.6);pts.push(Math.cos(a)*rr,Math.sin(a)*rr)}
  this.D.push({x:b.x+(n()-.5)*14,y:b.y+(n()-.5)*12,w:sz,h:sz*.8,vx:(b.x-x)*k+n()*60-30,vy:(b.y-y)*k-80-n()*60,a:n()*6,vr:n()*8-4,pts,c:i?DK(b.c,0x15):b.c})}
 if(n()<.4)this.fx.push({x:b.x,y:b.y,vx:n()*40-20,vy:-n()*40,l:.9,m:.9,r:8+n()*8,c:0xcfc4a8})},
pdie(e){const s=this,q=PR[e.t],n=Math.random,c=e.pc==null?e.c:e.pc;s.sc+=e.val*(s.hd||1);
 for(let i=0;i<6;i++)s.D.push({x:e.x+(n()-.5)*e.w,y:e.y,w:5+n()*6,h:4+n()*3,vx:n()*320-160,vy:-n()*340,c:i%3?c:0x2a2c2e});
 if(q.wt)SFX.play('water_splash',.7*SFX.dv(s,e.x,e.y));if(q.wt)for(let i=0;i<22;i++)s.fx.push({x:e.x+(n()-.5)*8,y:e.y,vx:(n()-.5)*90,vy:-(160+n()*220),l:.9+n()*.4,m:1.3,r:2.5+n()*2,c:0xbfe6ff});
 if(q.sp)for(let i=0;i<12;i++)s.fx.push({x:e.x,y:e.y-e.h*.2,vx:(n()-.5)*320,vy:-n()*300,l:.35+n()*.3,m:.65,r:1.6+n()*1.4,c:0xffe27a});
 s.ex(e.x,e.y,q.r,q.dmg);
 if(q.wk)s.wr.push({t:e.t,x:e.x,y:e.y,w:e.w,h:e.h,dir:e.dir,pc:c,vr:e.vr,wk:1,hp:0,mhp:1,gl:0,k:e.k||1})},
hurt(e,d){e.hp-=d;if(e.hp<=0&&!e.dead){e.dead=1;if(e.dc){this.pdie(e);return}this.kc=(this.kc||0)+1;this.sc+=e.val*(this.hd||1);this.cnt[e.m]=(this.cnt[e.m]||0)+e.o;if(e.m===this.mi)this.done=this.cnt[e.m];if(e.t=='fuel')this.fkc[e.m]=(this.fkc[e.m]||0)+1;for(let i=0;i<5;i++)this.D.push({x:e.x+(Math.random()-.5)*e.w,y:e.y,w:12,h:8,vx:Math.random()*300-150,vy:-Math.random()*320,c:e.c});const f=e.t=='fuel';if(f){SFX.play('fuel_fireball',.9*SFX.dv(this,e.x,e.y));this._nb=1}else if(e.t=='frg'||e.t=='ddg'){SFX.play('warship_explosion',.95*SFX.dv(this,e.x,e.y));this._nb=1}if(e.t=='shahed'){const pd=Math.hypot(this.p.x-e.x,this.p.y-e.y);if(pd<75&&!this.end)this.hurtP(80*(1-pd/75*.65)*(this.hd>1?1.6:1))}this.ex(e.x,e.y,f?170:{inf:28,drone:45,bm21:95,shahed:70,s300:125,top:80,zsu:80,boat:60,frg:130,ddg:160}[e.t]||70,f?90:{inf:5,drone:20,bm21:45,shahed:46,s300:55,top:38,zsu:40,boat:30,frg:65,ddg:80}[e.t]||35);if(e.t=='boat'||e.t=='frg'||e.t=='ddg')this.sk.push({x:e.x,y:e.y,t:0,T:e.t=='ddg'?16:e.t=='frg'?13:8,f:e.dir||1,fg:e.t=='frg',dd:e.t=='ddg',sg:Math.random()<.6?-1:1,e})}},
ex(x,y,r,dmg,o){const s=this;if(s._nb)s._nb=0;else SFX.boom(r,o,Math.hypot(s.p.x-x,s.p.y-y),s.me=='o'&&GY-y<r*.8+20);if(r>=30)for(let j=s.eb.length-1;j>=0;j--){const m=s.eb[j];if((m.hm||m.bt)&&Math.hypot(m.x-x,m.y-y)<r)mkill(s,m)}const k0=s.kc||0,pd=Math.hypot(s.p.x-x,s.p.y-y),zr=r*1.8;if(r>=70&&pd<zr&&!s.end){const k=1-pd/zr,q=pd||1;const P=s.p;P.st=Math.max(P.st||0,.9*k+.2);if(s.vk=='heli'){const m=s.hmass(),dx=(P.x-x)/q,dy=(P.y-y)/q;P.vx+=dx*300*k/m;P.vy+=dy*230*k/m;P.w=(P.w||0)+(dx*.9+(Math.random()-.5)*1.2)*10*k/Math.pow(m,1.2)}else{P.vx+=(P.x-x)/q*260*k;P.vy+=(P.y-y)/q*200*k}}s.cam.shake(120,Math.min(.003,r*.00003));s.fx.push({x,y,vx:0,vy:0,l:.12,m:.12,r:r*.5,c:0xffe9a8});{const g0=GH(x);if(g0-y<r&&s.me!='o')s.D.push({x,y:g0-1,w:r*.7,h:3,c:0x15130f,rest:1})}
 for(let i=0;i<r/4;i++){const q=Math.random();s.fx.push({x:x+(Math.random()-.5)*r*.5,y:y+(Math.random()-.5)*r*.4,vx:(Math.random()-.5)*r*3,vy:-Math.random()*r*2.2,l:.5+Math.random()*.7,m:1.2,r:4+Math.random()*r*.2,c:q<.4?0xf2a900:q<.7?0xd9521e:0x3a3a34})}
 for(let i=0;i<r/5;i++){const sg=i%2?1:-1;s.fx.push({x:x+sg*Math.random()*r*.3,y:GH(x)-3,vx:sg*(r*2+Math.random()*r*2),vy:-Math.random()*14,l:.35+Math.random()*.25,m:.6,r:3+Math.random()*3,c:0xb9a888})}
 if(o&&o.tb){for(let i=0;i<r/3;i++){const a=Math.random()*6.283,q=Math.random()*r*.8;s.fx.push({x:x+Math.cos(a)*q,y:y+Math.sin(a)*q*.7-r*.1,vx:Math.cos(a)*30,vy:-20-Math.random()*30,l:.9+Math.random()*.9,m:1.8,r:r*.12+Math.random()*r*.1,c:Math.random()<.6?0xf2a900:0xd9521e})}s.cam.shake(260,Math.min(.005,r*.00004))}
 s.bl.forEach(b=>{if(!b.a)return;const d=Math.hypot(b.x-x,b.y-y);if(d<r+12*BK){b.hp-=dmg*(1-d/(r+12*BK)*.6)*(.6+Math.random()*.8);if(b.hp<=0)s.kill(b,x,y,r)}});
 s.bd.forEach(c=>c.forEach(col=>{let dead=0;col.forEach(b=>{if(!b.a)dead=1;else if(dead)s.kill(b,b.x,b.y,0)})}));
 s.en.forEach(e=>{if(e.dead)return;const d=Math.hypot(e.x-x,e.y-y),rr=r+e.w/2;if(d<rr)s.hurt(e,o&&o.tb?dmg:dmg*(1-d/rr*.5));else if(o&&o.fr&&d<o.fr+e.w/2&&Math.random()<.7)s.hurt(e,dmg*.3*(1-d/(o.fr+e.w/2)))});s.mx=Math.max(s.mx||0,(s.kc||0)-k0);s.mb.mx=Math.max(s.mb.mx||0,(s.kc||0)-k0)}
/* ===== UÇAK ÇARPIŞMASI v3 (jcol): burun açısıyla dönen daire-kapsül gövde (JCG), süpürmeli alt-adım, impuls tabanlı tepki =====
 Gövde JCG dairelerinden oluşur (yerel u=ileri, v=aşağı; f ile aynalanır, p.ang ile döner). Alt-adım sayısı ~5px/adım: ince nesnelerden geçmeyi önler.
 Arazi/bina/enkaz(s.wr, s.D) temasında temas noktasındaki doğrusal+açısal hızdan normal hız (vn) hesaplanır; impuls p.vx/p.vy/p.aw'yi değiştirir (geri tepme, savrulma, sürtünmeyle yavaşlama).
 Hasar = (vn - eşik) * katsayı: hız arttıkça artar; karın (kind 1) düşük hızda zararsız kayar. Büyük darbede p.cs (kontrol kaybı) gövdeyi kısa süre savrulmaya bırakır. Konum/irtifa/can sınırları (x>=40, tavan, hurtP) korunur. */,
hurtP(d){if(!isFinite(d))return;this.p.hp-=d;this.cam.shake(60,.0015)}
});
