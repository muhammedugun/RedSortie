/* Balistik altyapı: BPM=px/m (birim çizim ölçeği), BTS=oyun zaman ölçeği. Gerçek değer -> oyun değeri çeviriciler */
const BPM=4.4,BTS=.25,bMS=v=>v*BPM*BTS,bMA=a=>a*BPM*BTS*BTS,bMD=k=>k*BTS,bMT=t=>t/BTS,bGR=bMA(9.81),bBR=w=>Math.round(16.5*Math.cbrt(w));
/* Mermi/füze fizik adımı. o alanları: bt=motor yanma süresi(sn), ma=motor ivmesi(px/s²), vm=azami hız, dr=sürtünme(1/s), g=yerçekimi(px/s²) */
function bphys(b,o,dt){b.age=(b.age||0)+dt;const sp=Math.hypot(b.vx,b.vy);let ns=sp;if(o.bt&&b.age<o.bt)ns=Math.min(o.vm||1e4,sp+o.ma*dt);if(o.dr)ns*=Math.exp(-o.dr*dt);if(sp>0&&ns!==sp){const k=ns/sp;b.vx*=k;b.vy*=k}if(o.g)b.vy+=o.g*dt*(o.bt&&b.age<o.bt&&!o.bm?.15:1)}
/* Düşman füzesi vurma: süpürmeli (tünellemesiz) çarpışma + füze canı */
function segd(ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy,u=l>0?Math.max(0,Math.min(1,-(ax*dx+ay*dy)/l)):0;return Math.hypot(ax+dx*u,ay+dy*u)}
function mkill(s,m){const i=s.eb.indexOf(m);if(i<0)return;s.eb.splice(i,1);s.sc+=10*(s.hd||1);s.fx.push({x:m.x,y:m.y,vx:0,vy:-10,l:.3,m:.3,r:18,c:0xffd08a});for(let q=0;q<8;q++)s.fx.push({x:m.x,y:m.y,vx:(Math.random()-.5)*180,vy:(Math.random()-.5)*180,l:.5,m:.5,r:4,c:Math.random()<.5?0xff9a3a:0x555555});SFX.play('explosion_small',.45*SFX.dv(s,m.x,m.y))}
/* ARC: h=helikopter, j=uçak; gn=namlu, rk=roket, ms=güdümlü füze. v={araç:{tür:[min,max]}} ile araca özel ayar yapılır (2. adım) */
 const ARC={h:{gn:[-.4363,1.0472],rk:[-.1,.32],ms:[-.3,.55]},j:{gn:[-.5236,.5236],rk:[-.06,.14],ms:[-.1,.35]},
  v:{heli:{gn:[-.4363,1.0472]},cobra:{gn:[-.4363,1.0472]},hind:{gn:[-.4363,1.0472]},apache:{gn:[-.4363,1.0472]},ka52:{gn:[-.4363,1.0472]},a10:{gn:[-.5236,.5236]}}},ARCT=.14; /* ARCT: sınır dışı tolerans (rad ~8°); aşılırsa ateş edilmez, mermi harcanmaz */
/* Düşman: ARCE=yön(f)'e göre [alt,üst] koni (+aşağı); ELC=yer birimi yükselme sınırı; ELM={tür:[azami yükselme rad, taret dönüş rad/sn, menzil]} */
const ARCE=(a,f,lo,hi)=>{const W=Phaser.Math.Angle.Wrap,b=f>0?0:Math.PI,r=W(a-b)*f,c=Math.max(lo,Math.min(hi,r));return{a:b+c*f,ex:Math.abs(r-c)}};
const ELC=(a,mx)=>{const f=Math.cos(a)>=0?1:-1,el=Math.atan2(-Math.sin(a),Math.abs(Math.cos(a))),c=Math.min(el,mx);return{a:Math.atan2(-Math.sin(c),f*Math.cos(c)),ex:Math.max(0,el-mx)}};
const ELM={tank:[.3,.8,1800],pick:[1.2,3,1000],inf:[1.2,6,1500],aap:[1.3,4,1000],zsu:[1.45,3.5,2000],top:[1.2,.7,1250],boat:[1.3,2,2000]};
 const WP={gun:{n:'M134',ammo:1500,rl:8,rate:.02,dmg:1.2,spd:950,r:0,p:400,e:'d'},vul:{n:'M61',ammo:511,rl:7,rate:.01,dmg:3,spd:1100,r:0,p:400,e:'d'},
rkt:{n:'Hydra 70',ammo:14,rl:8,rate:.1,dmg:25,spd:720,r:bBR(1.4)},hf:{n:'Hellfire',ammo:4,rl:10,rate:.5,dmg:110,spd:600,r:bBR(10),gd:1},
bomb:{n:'Mk 82',ammo:4,rl:10,rate:.2,dmg:90,spd:0,r:bBR(113),bm:1},mav:{n:'Maverick',ammo:3,rl:10,rate:.5,dmg:160,spd:680,r:bBR(74),gd:1}};
Object.assign(WP,{m230:{n:'M230 30mm',ammo:1200,rl:7,rate:.096,dmg:8,spd:980,r:0,p:500,e:'d'},s8:{n:'S-8',ammo:20,rl:8,rate:.06,dmg:20,spd:760,r:bBR(4.7),p:500,e:'d'},ataka:{n:'Ataka',ammo:4,rl:10,rate:.5,dmg:110,spd:650,r:bBR(8.4),gd:1,p:1100,e:'n'},zuni:{n:'Zuni',ammo:8,rl:8,rate:.15,dmg:45,spd:780,r:bBR(8.8),p:800,e:'d'},mk84:{n:'Mk 84',ammo:2,rl:10,rate:.3,dmg:200,spd:0,r:bBR(556),bm:1,p:1400,e:'o'},kh25:{n:'Kh-25',ammo:3,rl:10,rate:.5,dmg:150,spd:720,r:bBR(117),gd:1,p:1000,e:'o'}});
Object.assign(WP,{a42:{n:'2A42 30mm',ammo:460,rl:6,rate:0.109,dmg:9,spd:980,r:0,p:700,e:'f'},gau:{n:'GAU-8 Avenger',sn:'GAU-8',ammo:1174,rl:10,rate:0.0154,dmg:8,spd:1100,r:0,p:1200,e:'f'},
apkws:{n:'APKWS',ammo:8,rl:8,rate:.25,dmg:45,spd:700,r:bBR(5.6),gd:1,p:1100,e:'f'},flech:{n:'Hydra 70 Flechette',sn:'Flechette',ammo:8,rl:4,rate:.1,dmg:35,spd:720,r:85,ab:90,p:1500,e:'n'},
s13:{n:'S-13',ammo:5,rl:9,rate:.25,dmg:70,spd:740,r:bBR(42),p:1300,e:'f'},fab500:{n:'FAB-500',ammo:3,rl:10,rate:.25,dmg:150,spd:0,r:bBR(200),bm:1,p:1300,e:'f'},
gbu12:{n:'GBU-12 Paveway',sn:'GBU-12',ammo:3,rl:10,rate:.3,dmg:90,spd:0,r:bBR(113),bm:1,gd:1,p:1700,e:'n'},cbu97:{n:'CBU-97',ammo:2,rl:5,rate:.3,dmg:45,spd:0,r:bBR(1.5),bm:1,cl:6,p:1900,e:'n'},
jassm:{n:'AGM-158 JASSM',sn:'JASSM',ammo:2,rl:12,rate:.8,dmg:220,spd:560,r:bBR(540),gd:1,lf:6,p:2400,e:'o'},odab:{n:'ODAB-500',ammo:2,rl:10,rate:.3,dmg:140,spd:0,r:bBR(480),bm:1,ab:95,p:2000,e:'o'}});
['gun','rkt','hf','m230','s8','ataka','a42','apkws','flech'].forEach(k=>WP[k].c='h');['vul','bomb','mav','zuni','mk84','kh25','gau','s13','fab500','gbu12','cbu97','jassm','odab'].forEach(k=>WP[k].c='j');
Object.assign(WP.rkt,{fr:45});Object.assign(WP.hf,{fr:90});Object.assign(WP.s8,{fr:50});Object.assign(WP.ataka,{fr:85});Object.assign(WP.zuni,{fr:110});Object.assign(WP.s13,{fr:140});Object.assign(WP.apkws,{fr:70});Object.assign(WP.mav,{fr:110});Object.assign(WP.kh25,{fr:150});Object.assign(WP.bomb,{fr:200});Object.assign(WP.gbu12,{fr:200});Object.assign(WP.fab500,{fr:260});Object.assign(WP.mk84,{fr:300});Object.assign(WP.jassm,{fr:320});Object.assign(WP.cbu97,{fr:60});Object.assign(WP.odab,{tb:1});
/* Atış aralıkları (sn). Toplar/makineli: gerçek dakikadaki atış sayısından (60/rpm): M134 3000, M61 6000, M230 625, 2A42 550, GAU-8 3900 rpm. Güdümlü füze/bomba: kilit + ayrılma güvenliği nedeniyle ardışık atış arası gerçekçi süre. Roket/serbest bomba: ripple (seri) atış aralığı. */
Object.assign(WP.hf,{rate:2});Object.assign(WP.ataka,{rate:2.5});Object.assign(WP.mav,{rate:2});Object.assign(WP.kh25,{rate:3});Object.assign(WP.jassm,{rate:5});Object.assign(WP.gbu12,{rate:1});Object.assign(WP.apkws,{rate:.5});
Object.assign(WP.rkt,{rate:.2});Object.assign(WP.flech,{rate:.2});Object.assign(WP.s8,{rate:.12});Object.assign(WP.zuni,{rate:.3});Object.assign(WP.s13,{rate:.5});Object.assign(WP.bomb,{rate:.4});Object.assign(WP.mk84,{rate:.6});Object.assign(WP.fab500,{rate:.5});Object.assign(WP.cbu97,{rate:.6});Object.assign(WP.odab,{rate:.6});
/* ===== Adım 3: gerçekçi dış balistik (mermi + güdümsüz roket). Değerler gerçek m/s, 1/s, m, mm, s ===== */
const GB=(v,k,w,tn)=>({v0:bMS(v),dr:bMD(k),g:bGR,w,tn,lf:3.4}),
RK=(len,mm,v0,vm,bt,fl,k)=>({len,mm,v0:bMS(v0),vm:bMS(vm),bt:bMT(bt),ma:bMA((vm-v0)/bt),dr:bMD(k),g:bGR,fl,lf:5.5});
Object.assign(WP.gun,GB(850,.35,1.2,5));Object.assign(WP.vul,GB(1050,.25,2,5));Object.assign(WP.m230,GB(805,.30,2.6,4));Object.assign(WP.a42,GB(960,.22,2.6,3));Object.assign(WP.gau,GB(1070,.12,3.2,5));
Object.assign(WP.rkt,RK(1.4,70,40,700,1.1,2.2,.12));Object.assign(WP.flech,RK(1.4,70,40,700,1.1,2.2,.12));Object.assign(WP.s8,RK(1.4,80,30,600,.7,2,.12));Object.assign(WP.zuni,RK(2.8,127,40,680,1.2,3,.1));Object.assign(WP.s13,RK(2.9,122,40,600,.9,3,.1));
const RB={cobra:{m230:GB(1030,.25,2,3)},hind:{gun:GB(810,.30,1.8,4)},su25:{vul:GB(880,.25,2.6,3)},ka52:{rkt:RK(1.4,80,30,600,.7,2,.12)}},IB={v:bMS(715),dr:bMD(.35)};

/* ===== Adım 4: gerçekçi füzeler. MS(boy m, çap mm, çıkış m/s, azami m/s, motor sn, alev m, sürtünme 1/s, ek)
 tr=güdüm dönüş hızı, gl=güdüm gecikmesi, sm=duman yoğunluğu, ihl=kilitliyken taşıyıcı hızı devralma,
 wg=[merkez,kord,kanat açıklığı m] fn=[kord,açıklık m] vt/vr=dik kalkış, wd=kanat açılma ===== */
const MS=(len,mm,v0,vm,bt,fl,k,o)=>({...RK(len,mm,v0,vm,bt,fl,k),ms:1,lf:12,...o});
Object.assign(WP.hf,MS(1.63,178,30,425,2.5,1.8,.05,{tr:2.2,gl:.35,sm:.25,ihl:.5,col:0x8a8f6e,nc:0x3b3f44,wg:[-.08,.14,.33]}));
Object.assign(WP.mav,MS(2.46,305,90,340,5.5,2.2,.03,{lf:14,tr:1.6,gl:.5,sm:.8,ihl:.6,col:0xdcddd8,nc:0x3a3d40,wg:[-.3,.22,.72]}));
Object.assign(WP.ataka,MS(1.8,130,30,550,2.2,1.2,.04,{tr:2.4,gl:.3,sm:.7,ihl:.5,col:0xd6d3c4,nc:0x4a4d50,wg:[.05,.1,.36],fn:[.1,.3]}));
Object.assign(WP.kh25,MS(3.75,275,120,700,5,2.6,.03,{lf:14,tr:1.3,gl:.7,sm:1,ihl:.7,col:0xc8c9c2,nc:0x3d4046,wg:[-.05,.16,.82],fn:[.08,.55]}));
Object.assign(WP.apkws,MS(1.9,70,40,520,1.3,1.4,.05,{tr:1.9,gl:.25,sm:.7,ihl:.4,col:0xb9bcb8,nc:0x2d3d5a,wg:[-.38,.1,.28]}));
Object.assign(WP.jassm,MS(4.27,550,40,272,14,.6,.02,{lf:60,tr:1.1,gl:1.2,sm:.12,ihl:.5,col:0xd7d9d6,nc:0x45494d,vt:bMT(1.2),vr:2.2,wd:bMT(1.2),wg:[.05,.25,2.4],fn:[.06,.7]}));
RB.hind.hf=MS(1.83,130,30,400,2,1.2,.05,{tr:2,gl:.4,sm:.7,ihl:.5,col:0xcfccbd,nc:0x4a4d50,wg:[.05,.1,.36],fn:[.1,.3]});
RB.ka52.hf=MS(2.75,130,40,600,3,1.8,.04,{tr:2.2,gl:.4,sm:.8,ihl:.5,col:0xd0cdbf,nc:0x4a4d50,wg:[.05,.1,.36],fn:[.1,.3]});

/* ===== Adım 5: gerçekçi bombalar. BM(boy m, çap mm, ek): serbest düşüş, taşıyıcı hızı tam devralınır, sürtünme.
 g=oyun yerçekimi (gerçeğin ~100 katı, oynanabilir düşme süresi için), co=küme açılma yüksekliği, ch=paraşüt açılma süresi, hb=patlama yüksekliği ===== */
const BG=bGR*100,BM=(len,mm,o)=>({len,mm,bih:1,g:BG,dr:bMD(.03),lf:14,...o});
const SUBM=BM(.79,133,{r:45,dmg:45,col:0x8a8c7a,nc:0x333333,dr:bMD(.2),lf:8,fn:[.15,.2]});
Object.assign(WP.bomb,BM(2.2,273,{col:0x6e7358,nc:0x4a4a44,fn:[.14,.5]}));
Object.assign(WP.mk84,BM(3.84,458,{col:0x6e7358,nc:0x4a4a44,fn:[.12,.8]}));
Object.assign(WP.fab500,BM(2.43,400,{col:0x7d8068,nc:0x55574a,fn:[.14,.7]}));
Object.assign(WP.gbu12,BM(3.33,273,{col:0x7a7d68,nc:0x2d3d5a,g:BG*.6,tr:1.2,gl:1,wg:[.38,.05,.42],fn:[.15,.64]}));
Object.assign(WP.cbu97,BM(2.34,390,{col:0x8b8d78,nc:0x55574a,fn:[.1,.7],co:260,sp:70,sub:SUBM}));
Object.assign(WP.odab,BM(2.4,450,{col:0x8e8f7c,nc:0x4a4a44,fn:[.1,.5],ch:bMT(.8),hb:44,lf:24}));
RB.su25.bomb=BM(2.06,285,{col:0x7a7d5f,nc:0x4a4a44,fn:[.1,.5]});
const SEED={d:20260,f:40712,n:77031,o:51923},R32=a=>()=>{a|=0;a=a+1831565813|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},ZS=3200,ZX=i=>1300+i*ZS,TY={d:[],f:[],n:[],o:[]},TW={d:[['conv',4],['tank',4],['mix',3]],f:[['aa',3],['conv',2],['tank',2],['mix',2]],n:[['tank',3],['ac',3],['mix',3]],o:[['ship',4],['fleet',3]]},NMS={inf:'Piyade temizleme',conv:'Yakıt konvoyu temizleme',tank:'Tank temizleme',aa:'Hava savunma bastırma',mix:'Karma saldırı',ac:'Hava savunma + konvoy',ship:'Gemi batırma',fleet:'Gemi filosu'};
const BFA={d:1,f:1.3,n:1.7,o:1.5};
function mty(e,i){const a=TY[e];while(a.length<=i){const j=a.length,g=R32(SEED[e]*131+j*7+5),q=g();let t;
if(e=='o'){const w=TW.o.filter(([k])=>!(j>1&&a[j-1]==k&&a[j-2]==k)),tt=w.reduce((x,y)=>x+y[1],0);let z=q*tt;t=w[w.length-1][0];for(const[k,v]of w){if(z<v){t=k;break}z-=v}}
else t='land';
a.push(t)}return a[i]}

