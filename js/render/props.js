/* ===== DEKOR NESNELERİ: oyuncuya saldırmaz, patlatılabilir; haritanın temasına göre seçilir ===== */
const PSH=(c,k)=>(Math.min(255,(c>>16&255)*k)|0)<<16|(Math.min(255,(c>>8&255)*k)|0)<<8|(Math.min(255,(c&255)*k)|0);
/* Oyunun mat paletine uyum: renkleri hafif griye çeker */
const PMU=c=>{const r=c>>16&255,g=c>>8&255,b=c&255,l=.3*r+.59*g+.11*b,m=v=>Math.max(0,Math.min(255,Math.round((v+(l-v)*.24)*.94)));return m(r)<<16|m(g)<<8|m(b)};
/* Araç renk paletleri (harita temasına göre: şehir canlı, çöl tozlu, orman sade) */
const CPL={n:[0xc0392b,0x2e5fa8,0xe6e6e6,0x23272d,0xa9b0b8,0x3f7d4e,0x7d2233,0xd9a21b,0x5b4a9a,0xd2691e],d:[0xc9b38a,0xa8683a,0x6f7550,0xd8d2c0,0x8a5a3a,0x9b9486],f:[0x4a6b8a,0x9a3b2c,0x6b7d4a,0xd9d4c0,0x2f4a3a,0x8a6a3a],o:[0xe6e6e6]};
/* w,h: boyut · hp: dayanıklılık · val: puan · r,dmg: patlama yarıçapı/hasarı · wk: yanmış enkaz kalır · wt: su fışkırır · sp: kıvılcım · fl: suda yüzer · pal: araç paleti · cols: sabit renk seçenekleri */
const PR={
 /* ---- ARAÇLAR (tür × renk) ---- */
 sedan:{w:34,h:13,hp:45,val:15,r:48,dmg:24,wk:1,pal:1},
 hatch:{w:30,h:13,hp:40,val:15,r:46,dmg:22,wk:1,pal:1},
 suv:{w:36,h:16,hp:55,val:20,r:52,dmg:26,wk:1,pal:1},
 pickup:{w:42,h:16,hp:55,val:20,r:52,dmg:26,wk:1,pal:1},
 van:{w:40,h:18,hp:60,val:22,r:55,dmg:28,wk:1,pal:1},
 minibus:{w:52,h:19,hp:75,val:25,r:58,dmg:28,wk:1,cols:[0xe6e6e6,0xf2c21b,0x2e5fa8,0xc0392b]},
 taxi:{w:34,h:13,hp:45,val:18,r:48,dmg:24,wk:1,cols:[0xf2c21b]},
 police:{w:34,h:13,hp:50,val:20,r:48,dmg:24,wk:1,cols:[0xf0f0f0]},
 truck:{w:62,h:26,hp:90,val:30,r:62,dmg:30,wk:1,cols:[0xe6e6e6,0xc9c2a8,0x2e5fa8,0xc0392b,0x3f7d4e]},
 bus:{w:76,h:22,hp:110,val:40,r:66,dmg:30,wk:1,cols:[0xc43d2e,0x2f6fb5,0x3f8f4e,0xe8b020]},
 dbus:{w:70,h:31,hp:130,val:50,r:68,dmg:32,wk:1,cols:[0xc8281e]},
 moto:{w:16,h:11,hp:20,val:10,r:30,dmg:12,cols:[0xc0392b,0x2e5fa8,0x23272d,0xd9a21b,0xe6e6e6]},
 tractor:{w:44,h:26,hp:70,val:25,r:50,dmg:22,wk:1,cols:[0x3f8f3a,0xc0392b,0x2e5fa8,0xd9a21b]},
 /* ---- ŞEHİR SOKAK DONATISI ---- */
 pump:{w:14,h:24,hp:40,val:35,r:115,dmg:55,cols:[0xc0392b,0x2e5fa8,0x3f8f4e,0xd9a21b]},
 dump:{w:26,h:16,hp:50,val:10,r:28,dmg:6,cols:[0x2f6b46,0x2a4f8a,0x5a5f66,0x7a2f27]},
 phone:{w:12,h:30,hp:25,val:10,r:26,dmg:4,sp:1,cols:[0xc0392b,0x2e5fa8,0x2a2d31]},
 hydrant:{w:8,h:12,hp:20,val:10,r:30,dmg:2,wt:1,cols:[0xc0392b,0xd9a21b]},
 tlight:{w:10,h:40,hp:25,val:10,r:26,dmg:4,sp:1},
 lamp:{w:22,h:46,hp:25,val:10,r:26,dmg:5,sp:1},
 billb:{w:56,h:54,hp:80,val:25,r:50,dmg:12},
 kiosk:{w:28,h:26,hp:45,val:15,r:40,dmg:10,cols:[0xc0392b,0x2e5fa8,0x3f7d4e,0xd9a21b]},
 trafo:{w:20,h:24,hp:40,val:25,r:62,dmg:20,sp:1},
 bench:{w:22,h:12,hp:15,val:5,r:20,dmg:3},
 busstop:{w:40,h:34,hp:35,val:12,r:30,dmg:6},
 cone:{w:8,h:10,hp:8,val:3,r:16,dmg:1},
 /* ---- ÇÖL ---- */
 barrels:{w:24,h:20,hp:35,val:30,r:80,dmg:38,cols:[0xb4402a,0x3a5f8a,0x5a7a3a,0xc9a23a]},
 tent:{w:44,h:26,hp:30,val:10,r:36,dmg:6,cols:[0xc9b98a,0x6f7550,0xd9d3c0,0x8a5a3a]},
 crates:{w:28,h:24,hp:40,val:12,r:36,dmg:8,cols:[0x8a6a3a,0x5a6a45]},
 sandbag:{w:30,h:14,hp:30,val:8,r:28,dmg:4},
 wtower:{w:30,h:56,hp:70,val:30,r:62,dmg:15,wt:1,cols:[0x8a8f95,0xa8683a,0xcfcab8]},
 well:{w:22,h:20,hp:35,val:10,r:30,dmg:5},
 mast:{w:10,h:60,hp:35,val:15,r:30,dmg:6,sp:1},
 /* ---- ORMAN ---- */
 hay:{w:22,h:20,hp:25,val:8,r:42,dmg:10,cols:[0xd9bb5a,0xc9a84a,0xe8e8e0,0x7fa860]},
 logs:{w:30,h:22,hp:35,val:8,r:36,dmg:6},
 shed:{w:44,h:34,hp:60,val:20,r:50,dmg:12,cols:[0x8f3a2c,0x6f5a3a,0x4a6a8a]},
 pole:{w:22,h:54,hp:30,val:12,r:28,dmg:5,sp:1},
 mbox:{w:10,h:16,hp:10,val:3,r:18,dmg:1,cols:[0x2e5fa8,0xc0392b,0x3f7d4e]},
 /* ---- AÇIK DENİZ ---- */
 buoy:{w:12,h:24,hp:25,val:10,r:30,dmg:4,fl:1,cols:[0xc0392b,0x3f9f4e,0xe6b81a,0x2e5fa8]},
 barge:{w:48,h:28,hp:70,val:30,r:55,dmg:14,fl:1,cols:[0xc0392b,0x2e5fa8,0xd9a21b,0x3f7d4e,0x7a7f86]},
 fboat:{w:46,h:24,hp:55,val:25,r:55,dmg:18,fl:1,cols:[0x2e5fa8,0xc0392b,0x3f7d4e,0xd9a21b,0xe6e6e0]},
 sail:{w:36,h:44,hp:45,val:25,r:44,dmg:14,fl:1,cols:[0xf4f4ee,0xe8a33a,0xc0392b,0x4a7fb5]},
 fbarrel:{w:14,h:14,hp:20,val:10,r:60,dmg:28,fl:1,cols:[0xb4402a,0x3a5f8a,0x5a7a3a]},
 jetski:{w:24,h:14,hp:30,val:15,r:45,dmg:18,fl:1,cols:[0xd9a21b,0xc0392b,0x2e5fa8,0x3f9fdc]},
 marker:{w:10,h:40,hp:30,val:12,r:26,dmg:4,fl:1,cols:[0xc0392b,0x3f9f4e]}
};
/* Harita temasına göre dekor listesi: [tür, ağırlık, kümedeki en çok adet] */
const PM={
 n:[['sedan',7,3],['hatch',5,2],['suv',4,2],['pickup',3,2],['van',3,1],['minibus',2,1],['taxi',3,2],['police',1.5,1],['truck',2,1],['bus',2.5,1],['dbus',1,1],['moto',2,2],
    ['pump',1.5,2],['dump',2,1],['phone',1,1],['hydrant',2,1],['tlight',2,1],['lamp',4,1],['billb',1,1],['kiosk',1,1],['trafo',1,1],['bench',1.5,1],['busstop',1.5,1],['cone',2,3]],
 d:[['barrels',4,2],['tent',3,2],['pickup',3,1],['suv',2,1],['truck',1.5,1],['crates',3,2],['sandbag',3,2],['wtower',1.5,1],['well',1.5,1],['mast',1.5,1],['moto',1,1]],
 f:[['tractor',3,1],['hay',4,3],['logs',3,1],['pickup',2,1],['suv',1.2,1],['shed',2,1],['pole',3,1],['tent',2,2],['mbox',1.5,1]],
 o:[['buoy',4,2],['barge',2,1],['fboat',3,1],['sail',2,1],['fbarrel',3,3],['jetski',2,1],['marker',1.5,1]]
};
const PRN={sedan:'Sedan',hatch:'Hatchback',suv:'SUV',pickup:'Pikap',van:'Panelvan',minibus:'Minibüs',taxi:'Taksi',police:'Polis arabası',truck:'Kamyon',bus:'Otobüs',dbus:'Çift katlı otobüs',moto:'Motosiklet',tractor:'Traktör',pump:'Akaryakıt pompası',dump:'Çöp konteyneri',phone:'Telefon kulübesi',hydrant:'Yangın musluğu',tlight:'Trafik lambası',lamp:'Sokak lambası',billb:'Reklam panosu',kiosk:'Gazete bayii',trafo:'Trafo',bench:'Bank',busstop:'Otobüs durağı',cone:'Trafik konisi',barrels:'Varil yığını',tent:'Çadır',crates:'Sandık yığını',sandbag:'Kum torbası siperi',wtower:'Su kulesi',well:'Kuyu',mast:'Anten direği',hay:'Saman balyası',logs:'Kütük yığını',shed:'Ahır',pole:'Elektrik direği',mbox:'Posta kutusu',buoy:'Şamandıra',barge:'Konteyner mavnası',fboat:'Balıkçı teknesi',sail:'Yelkenli',fbarrel:'Yüzen varil',jetski:'Jet ski',marker:'İşaret direği'};

/* Dekorları bir bölgeye yerleştirir (gm() rastgele dizisine dokunmaz → mevcut görevler aynı kalır) */
const PRK={sedan:[4.7,'w'],hatch:[4,'w'],suv:[4.9,'w'],pickup:[5.6,'w'],van:[5.5,'w'],minibus:[6.5,'w'],taxi:[4.7,'w'],police:[4.8,'w'],truck:[8.5,'w'],bus:[12,'w'],dbus:[11,'w'],moto:[2.1,'w'],tractor:[4.5,'w'],pump:[1.6,'h'],dump:[1.8,'w'],phone:[2.3,'h'],hydrant:[.75,'h'],tlight:[4.5,'h'],lamp:[8,'h'],billb:[7,'h'],kiosk:[2.7,'h'],trafo:[3,'h'],bench:[1.8,'w'],busstop:[4,'w'],cone:[.7,'h'],barrels:[.88,'h',10],tent:[5,'w'],crates:[2.4,'w'],sandbag:[2.5,'w'],wtower:[12,'h'],well:[2.4,'h'],mast:[25,'h'],hay:[1.6,'w'],logs:[2.5,'w'],shed:[8,'w'],pole:[10,'h'],mbox:[1.4,'h'],buoy:[3,'h'],barge:[20,'w'],fboat:[12,'w'],sail:[10,'w'],fbarrel:[.88,'h',10],jetski:[3.3,'w'],marker:[5,'h']};
const PK=t=>{const[m,d,u]=PRK[t];return m*MP/(u||PR[t][d])};
function PRSP(s,M,X,i){
 const T=s.me,tab=PM[T];if(!tab)return;
 const r=R32(SEED[T]*313+i*17+9),ri=(a,b)=>a+r()*(b-a),big=[],occ=[];
 (M.B||[]).forEach(([x0,c])=>occ.push([x0-34,x0+c*16.8+34]));
 (M.E||[]).forEach(q=>{const b=big.includes(q[0]),w=b?210:(ET[q[0]]?ET[q[0]].w*.8+26:44);occ.push([q[1]-w,q[1]+w])});
 (M.I||[]).forEach(q=>occ.push([q.x-30,q.x+30]));
 const tot=tab.reduce((a,q)=>a+q[1],0),pick=()=>{let z=r()*tot;for(const q of tab){if(z<q[1])return q;z-=q[1]}return tab[tab.length-1]},dens=T=='n'?1:T=='o'?1.15:1.6;
 let x=ri(380,560);
 while(x<3150){
  const q=pick(),k=q[0],sp=PR[k],n=1+Math.floor(r()*q[2]),dir=r()<.5?1:-1,cols=sp.cols||(sp.pal&&CPL[T]);const ks=PK(k),sw=sp.w*ks,sh=sp.h*ks;let cx=x+sw/2;
  for(let j=0;j<n;j++){
   const a=cx-sw/2-5,b=cx+sw/2+5;if(occ.some(([u,v])=>b>u&&a<v))break;
   occ.push([a,b]);
   const pc=cols?cols[Math.floor(r()*cols.length)]:0x888888;
   s.en.push({t:k,x:X+cx,x0:X+cx,y:GY-sh/2,w:sw,h:sh,k:ks,hp:sp.hp,mhp:sp.hp,val:sp.val,c:pc,o:0,dir,cd:9,m:i,dc:1,pc,vr:Math.floor(r()*4),gl:T=='n'?1:0});
   cx+=sw+ri(5,14)}
  x=cx+ri(60,220)*dens}}

/* Dekor çizimi: g = grafik, e = nesne, tm = oyun zamanı, fx = parçacıklar */
function PRD(g,e,tm,fx){
 const t=e.t,sp=PR[t],x=e.x,f=e.dir||1,wk=!!e.wk,vr=e.vr|0,pc0=e.pc==null?0x888888:e.pc,lt=PSH(pc0,1.18),dk=PSH(pc0,.72),
 y=e.y+(sp.fl?Math.sin(tm*1.8+x*.013)*1.4:0),GLS=0x5f86a3,AC=[0x2e5fa8,0xc0392b,0xf2c21b,0x3f7d4e][vr&3],
 C=c=>wk?PSH(c,.2):PMU(c),X=o=>x+o*f,
 Q=p=>{const q=[];for(let i=0;i<p.length;i+=2)q.push({x:x+p[i]*f,y:y+p[i+1]});return q},
 BB=p=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=0;i<p.length;i+=2){a=Math.min(a,p[i]);b=Math.max(b,p[i]);c=Math.min(c,p[i+1]);d=Math.max(d,p[i+1])}return[a,b,c,d]},
 Pf=(p,c,a,ol)=>{g.fillStyle(C(c),a==null?1:a).fillPoints(Q(p),true);if((a==null||a>=.95)&&ol!==0)g.lineStyle(1,0x161a12,ol||.42).strokePoints(Q(p),true)},
 SB=(p,c)=>{const[x0,x1,y0]=BB(p),ax=(x0+x1)/2,cc=C(c);g.fillStyle(PSH(cc,.62),1).fillPoints(Q(p),true);
  [[.97,.8,.82,.9],[.92,.55,1,.75],[.8,.28,1.22,.5]].forEach(([kx,ky,sh,al])=>g.fillStyle(PSH(cc,sh),al).fillPoints(Q(LSC(p,ax,y0,kx,ky)),true));
  g.lineStyle(1,0x161a12,.42).strokePoints(Q(p),true)},
 P=(p,c,a)=>{if(a!=null)return Pf(p,c,a);const[x0,x1,y0,y1]=BB(p);
  if(c===GLS&&!wk){const ax=(x0+x1)/2;Pf(p,0x2f4753,.9,.5);g.fillStyle(0x7ea3b4,.42).fillPoints(Q(LSC(p,ax,y0,.97,.55)),true);g.fillStyle(0xc9e0ea,.3).fillPoints(Q(LSC(p,ax,y0,.7,.22)),true);return}
  if(wk||x1-x0<5.5||y1-y0<4.5)return Pf(p,c);SB(p,c)},
 R=(a,b,c,d,col,al)=>P(RC(a,b,c,d),col,al),
 L=(a,b,c,d,w,col,al)=>{g.lineStyle(w,C(col),al==null?1:al).lineBetween(X(a),y+b,X(c),y+d)},
 Ci=(ox,oy,r,col,al)=>{const cc=C(col),cx=X(ox),cy=y+oy;if(r<3.5||al!=null||wk){g.fillStyle(cc,al==null?1:al).fillCircle(cx,cy,r);return}
  g.fillStyle(PSH(cc,.62)).fillCircle(cx,cy,r);g.fillStyle(PSH(cc,.9)).fillCircle(cx-r*.12,cy-r*.14,r*.86);g.fillStyle(PSH(cc,1.22),.55).fillCircle(cx-r*.22,cy-r*.28,r*.45);g.lineStyle(1,0x161a12,.42).strokeCircle(cx,cy,r)},
 Wh=(ox,oy,r)=>{const cx=X(ox),cy=y+oy;g.fillStyle(0x15160f,.5).fillCircle(cx,cy,r+.8);g.fillStyle(0x181a15).fillCircle(cx,cy,r);g.fillStyle(C(0x6b7160),.9).fillCircle(cx,cy,r*.5);g.fillStyle(0xffffff,.1).fillCircle(cx-r*.15,cy-r*.15,r*.28)},
 GL=(ox,oy,r,col,al)=>{if(e.gl&&!wk)g.fillStyle(col,al).fillCircle(X(ox),y+oy,r)},
 HL=(hx,hy)=>{R(hx-1.8,hy-.8,hx,hy+.8,0xfff0b0);R(-hx,hy-.8,-hx+1.4,hy+.8,0xe03a2a);GL(hx+4,hy,7,0xffe9a0,.13);GL(hx+8,hy,12,0xffe9a0,.07)},
 Ob=(a,b,w,h,col)=>{const cc=C(col),cx=X(a),cy=y+b;g.fillStyle(PSH(cc,.65)).fillEllipse(cx,cy,w,h);g.fillStyle(cc,.95).fillEllipse(cx,cy-h*.1,w*.88,h*.72);g.fillStyle(PSH(cc,1.2),.5).fillEllipse(cx-w*.08,cy-h*.22,w*.5,h*.3);g.lineStyle(1,0x161a12,.4).strokeEllipse(cx,cy,w,h)},
 brl=(cx,cy,col)=>{R(cx-4.6,cy-5,cx+4.6,cy+5,col);R(cx-4.6,cy-3,cx+4.6,cy-2,PSH(col,.6));R(cx-4.6,cy+2,cx+4.6,cy+3,PSH(col,.6));R(cx-3.6,cy-5.8,cx+3.6,cy-5,PSH(col,1.25))};
 switch(t){
 case'sedan':case'taxi':case'police':{
  P([-17,4.6,-17.6,.2,-15.5,-1.5,15,-1.5,17.6,.6,17.4,4.6],pc0);
  P([-9.8,-1.5,-6.6,-6.3,4.6,-6.3,9.4,-1.5],lt);
  P([-8.4,-1.9,-6.2,-5.5,-.7,-5.5,-.7,-1.9],GLS);P([.7,-1.9,.7,-5.5,4.2,-5.5,7.8,-1.9],GLS);
  L(.1,-1.4,.1,4,.7,0x000000,.3);R(-17.8,2.8,-16.2,4.6,0x2a2c2e);R(16.2,2.8,17.8,4.6,0x2a2c2e);
  if(t=='taxi'){R(-2.8,-8.5,3.6,-6.3,0xfff4b0);for(let i=0;i<8;i++)R(-8+i*2,.5,-6+i*2,1.8,i%2?0x15160f:0xf0f0f0)}
  if(t=='police'){R(-16,.4,16,2.2,0x2457b8);const bl=Math.floor(tm*5)%2;R(-3.8,-8,-.3,-6.3,bl?0xff3030:0x6a1a1a);R(.3,-8,3.8,-6.3,bl?0x2a4a6a:0x3a7aff);if(!wk)g.fillStyle(bl?0xff3030:0x3a7aff,.16).fillCircle(X(bl?-2:2),y-7.2,4.6)}
  Ci(-10.8,3.7,3.5,0x15160f,.8);Ci(10.8,3.7,3.5,0x15160f,.8);Wh(-10.8,3.7,2.8);Wh(10.8,3.7,2.8);HL(17.6,.2);break}
 case'hatch':{
  P([-15,4.6,-15.6,-.4,-13,-1.5,13,-1.5,15.6,1,15.2,4.6],pc0);
  P([-13.6,-1.5,-12.8,-6.4,2.6,-6.4,8.6,-1.5],lt);
  P([-12.5,-1.9,-11.9,-5.6,-.6,-5.6,-.6,-1.9],GLS);P([.8,-1.9,.8,-5.6,2.2,-5.6,7,-1.9],GLS);
  L(.1,-1.4,.1,4,.7,0x000000,.3);R(-15.8,2.8,-14.4,4.6,0x2a2c2e);R(14.4,2.8,15.8,4.6,0x2a2c2e);
  Ci(-9.6,3.7,3.5,0x15160f,.8);Ci(9.6,3.7,3.5,0x15160f,.8);Wh(-9.6,3.7,2.8);Wh(9.6,3.7,2.8);HL(15.6,.2);break}
 case'suv':{
  P([-18,6,-18.4,-3,-16,-4,15,-4,18.2,.5,18,6],pc0);
  P([-16,-4,-15.4,-9.6,7.5,-9.6,12.6,-4],lt);
  P([-14.6,-4.6,-14,-8.9,-1,-8.9,-1,-4.6],GLS);P([.6,-4.6,.6,-8.9,6.8,-8.9,10.7,-4.6],GLS);
  R(-14.5,-10.7,6.5,-9.6,0x2a2c2e);L(.1,-3.5,.1,5,.7,0x000000,.3);R(-18.6,3.8,-17,6,0x2a2c2e);R(17,3.8,18.4,6,0x2a2c2e);
  Ci(-11.6,4.7,4,0x15160f,.8);Ci(11.6,4.7,4,0x15160f,.8);Wh(-11.6,4.7,3.3);Wh(11.6,4.7,3.3);HL(18.2,-.8);break}
 case'pickup':{
  const cg=vr&3;
  if(cg==1){R(-18,-6.4,-11.5,-2.6,0x9a7a4a);R(-10.5,-5.4,-4.5,-2.6,0xb08a55);L(-18,-4.6,-11.5,-4.6,.7,0x5a4426);L(-10.5,-4,-4.5,-4,.7,0x5a4426)}
  else if(cg==2){R(-18,-6.4,-12.6,-2.6,0x3a6ea5);R(-11.6,-6.4,-6.2,-2.6,0xb4402a);R(-18,-4.4,-12.6,-3.8,0x1c3a60);R(-11.6,-4.4,-6.2,-3.8,0x5a2010)}
  else if(cg==3)P([-19.5,-2.6,-17.5,-6.6,-4,-7.2,-1.2,-2.6],0x4a6a45);
  P([-21,5.8,-21.2,-2.6,-.4,-2.6,-.4,5.8],pc0);R(-21.4,-3.4,-.2,-2.4,dk);
  P([-.4,5.8,-.4,-2.6,14.2,-2.6,20.6,-1,21.4,1,21,5.8],pc0);
  P([1.5,-2.6,3.2,-8.8,10.6,-8.8,15,-2.6],lt);P([3.4,-3.2,4.4,-7.9,9.9,-7.9,13,-3.2],GLS);
  L(.6,-2,.6,5,.7,0x000000,.3);R(20.4,-.8,21.4,.8,0xfff0b0);R(-21.6,-.6,-20.8,.8,0xe03a2a);R(-21.6,3.6,-19,5.8,0x2a2c2e);R(19.6,3.6,21.6,5.8,0x2a2c2e);
  Ci(-13,4.7,4,0x15160f,.8);Ci(12.5,4.7,4,0x15160f,.8);Wh(-13,4.7,3.3);Wh(12.5,4.7,3.3);GL(25,0,7,0xffe9a0,.13);GL(29,0,12,0xffe9a0,.07);break}
 case'van':{
  P([-20,6.8,-20,-8.6,10,-8.6,16,-2.2,20.6,-.6,20.6,6.8],pc0);
  R(-20,.2,20.6,2,AC);P([10.6,-7.7,15.4,-2.8,10.6,-2.8],GLS);R(3.2,-7.2,9.6,-3,GLS);R(-8,-7,0,-3,GLS);
  L(-19.6,-8,-19.6,6,1,0x000000,.3);L(-8.6,-8,-8.6,6,.7,0x000000,.25);R(19.4,-.8,20.6,.8,0xfff0b0);R(-20.2,-1.2,-19.2,.6,0xe03a2a);R(-20.2,4.4,-17,6.8,0x2a2c2e);R(18,4.4,20.8,6.8,0x2a2c2e);
  Ci(-11,5.6,4.1,0x15160f,.8);Ci(11,5.6,4.1,0x15160f,.8);Wh(-11,5.6,3.4);Wh(11,5.6,3.4);GL(24,-.4,7,0xffe9a0,.13);GL(28,-.4,12,0xffe9a0,.07);break}
 case'minibus':{
  P([-26,7.2,-26,-9.4,16,-9.4,22,-3.2,26,-1,26,7.2],pc0);
  for(let i=0;i<6;i++)R(-23.5+i*6.6,-7.6,-18.5+i*6.6,-3.4,GLS);
  P([16.6,-8.2,21.4,-3.4,16.6,-3.4],GLS);R(-26,1.2,26,2.8,AC);R(-1,-7.6,.6,6.6,0x000000,.18);
  R(24.8,-.6,26,1,0xfff0b0);R(-26.4,-1.4,-25.2,.6,0xe03a2a);R(-26.4,4.6,-22.6,7.2,0x2a2c2e);R(22.6,4.6,26.4,7.2,0x2a2c2e);
  Ci(-15,6,4.3,0x15160f,.8);Ci(15,6,4.3,0x15160f,.8);Wh(-15,6,3.6);Wh(15,6,3.6);GL(30,-.4,8,0xffe9a0,.13);GL(35,-.4,13,0xffe9a0,.07);break}
 case'truck':{
  R(-31,8,31.4,11.6,0x2a2c2e);R(-30.6,-11.6,13.2,8,pc0);R(-30.6,-11.6,13.2,-10,lt);L(-18,-11,-18,7.6,.7,0x000000,.2);L(-6,-11,-6,7.6,.7,0x000000,.2);R(-30.6,1,13.2,3,AC);
  P([14.4,8,14.4,-7,21.6,-7,26.6,-1,31.2,1,31.2,8],AC);P([16,-6,21,-6,25.2,-1,16,-1],GLS);
  R(30.2,1,31.4,3,0xfff0b0);R(-31.2,2,-30.2,4,0xe03a2a);
  Ci(-22,8.8,4.3,0x15160f,.8);Ci(-9,8.8,4.3,0x15160f,.8);Ci(21,8.8,4.3,0x15160f,.8);Wh(-22,8.8,3.6);Wh(-9,8.8,3.6);Wh(21,8.8,3.6);GL(35,2,8,0xffe9a0,.13);GL(40,2,13,0xffe9a0,.07);break}
 case'bus':{
  P([-38,8.8,-38,-9.4,33.6,-9.4,38,-4,38,8.8],pc0);R(-38,-9.4,33.6,-7.8,0xe8e8e8);R(-38,2.4,38,4,0xe8e8e8);R(-38,4,38,5.4,dk);
  for(let i=0;i<8;i++)R(-35.5+i*7.2,-7.2,-30.2+i*7.2,-1.8,GLS);
  R(25.4,-7.2,30.6,6.8,0x2d4658);L(28,-7.2,28,6.8,.8,0x000000,.5);P([32,-7.2,36.8,-3.6,36.8,-1.8,32,-1.8],GLS);R(32.4,-9,36.4,-7.6,0xffa020);
  R(-22,-11.4,-8,-9.4,0xb8bcc0);R(37,-.6,38.4,1,0xfff0b0);R(-38.4,-.6,-37.2,1.2,0xe03a2a);
  Ci(-24,6.8,4.7,0x15160f,.8);Ci(23,6.8,4.7,0x15160f,.8);Wh(-24,6.8,4);Wh(23,6.8,4);GL(42,-.4,8,0xffe9a0,.13);GL(47,-.4,13,0xffe9a0,.07);break}
 case'dbus':{
  P([-35,12.4,-35,-15,30.4,-15,35,-9.6,35,12.4],pc0);R(-35,-15,30.4,-13.4,PSH(pc0,.8));
  for(let i=0;i<8;i++)R(-32.5+i*6.6,-12.4,-27.4+i*6.6,-8,GLS);
  R(-35,-7.2,35,-5.6,0xf0e6c8);
  for(let i=0;i<6;i++)R(-32.5+i*6.6,-3.8,-27.4+i*6.6,1.6,GLS);
  R(20.6,-3.8,26.2,11.6,0x2d4658);L(23.4,-3.8,23.4,11.6,.8,0x000000,.5);P([28.4,-3.8,33.6,.4,33.6,1.6,28.4,1.6],GLS);P([28.4,-12.4,33.4,-9,33.4,-8,28.4,-8],GLS);
  R(-35,4.6,35,6,0xf0e6c8);R(33.8,-.6,35.2,1,0xfff0b0);R(-35.4,-.6,-34.2,1.2,0xe03a2a);
  Ci(-22,10.9,5.2,0x15160f,.8);Ci(20,10.9,5.2,0x15160f,.8);Wh(-22,10.9,4.6);Wh(20,10.9,4.6);GL(39,-.4,8,0xffe9a0,.13);GL(44,-.4,13,0xffe9a0,.07);break}
 case'moto':{
  Wh(-5.5,2.4,3);Wh(5.5,2.4,3);L(-5.5,2.4,-1,-1.6,1.5,0x15160f);L(-1,-1.6,4.4,-4,1.5,0x15160f);L(5.5,2.4,3.8,-3.6,1.4,0x9aa0a6);L(3,-4.8,5,-4.8,1.6,0x15160f);
  P([-3.8,-.6,-3.2,-3.4,1.8,-3.4,3,-.6],pc0);P([-7.4,-1.4,-5.6,-3,-2.6,-3,-3,-1.2],0x222426);R(4.2,-3.6,5.2,-2.4,0xfff0b0);GL(8,-3,6,0xffe9a0,.14);break}
 case'tractor':{
  R(2,-3.4,20,5.6,pc0);R(2,-3.4,20,-2,lt);R(18.6,-.6,20.4,4,0x2a2c2e);R(14.8,-10.4,16.2,-3.4,0x2d3034);
  R(-12,-14,3.4,5.8,pc0);R(-10.6,-12.6,1.8,-3.4,GLS);R(-13.4,-16,4.6,-14,0x2d3034);
  Ci(-10,5,8.2,0x15160f);Ci(-10,5,3.6,0xd9a21b);Ci(-10,5,1.4,0x9aa0a6);Ci(14.4,8.8,4.4,0x15160f);Ci(14.4,8.8,1.9,0xd9a21b);
  for(let i=0;i<10;i++){const a=i*.628+x*f*.02;g.lineStyle(1,C(0x2a2c2e)).lineBetween(X(-10+Math.cos(a)*6.4),y+5+Math.sin(a)*6.4,X(-10+Math.cos(a)*8.2),y+5+Math.sin(a)*8.2)}break}
 case'pump':{
  R(-6.4,10,6.4,12,0x555a5e);R(-5,-8,5,10,pc0);R(-3.6,-6,3.6,-1,0x1b2a1b);R(-2.6,-4.8,2.6,-2.2,0x7bff8a);R(-6.4,-11,6.4,-8,0x33363a);R(-5,3,5,4.4,dk);
  L(5,-1,8,-1,1.4,0x15160f);L(8,-1,8,6,1.4,0x15160f);R(5,3,8,6,0x2a2c2e);GL(0,-3.6,9,0x7bff8a,.1);break}
 case'dump':{
  P([-13,8,-12,-4,12,-4,13,8],pc0);P([-14,-4,-13.4,-7.4,13.4,-7.4,14,-4],dk);for(let i=-2;i<=2;i++)L(i*4.6,-3.4,i*4.4,7.6,.7,0x000000,.25);
  Ci(-9,6.7,1.5,0x121310);Ci(9,6.7,1.5,0x121310);break}
 case'phone':{
  R(-6,-14.4,6,15,pc0);R(-6.8,-15.4,6.8,-12.8,dk);for(let i=0;i<3;i++)for(let j=0;j<3;j++)R(-4.6+i*3.2,-10.6+j*5.2,-1.8+i*3.2,-6.6+j*5.2,GLS);
  R(-4.6,6,4.6,13.4,pc0==0x2a2d31?0x3a3d42:dk);GL(0,0,11,0xfff0b0,.1);break}
 case'hydrant':{
  R(-3.4,4.8,3.4,6,dk);R(-2.4,-3,2.4,4.8,pc0);P([-3,-3,-2,-5.6,2,-5.6,3,-3],lt);R(-4.8,-1,-2.4,1.4,dk);R(2.4,-1,4.8,1.4,dk);R(-.9,-6.8,.9,-5.6,0x2a2c2e);break}
 case'tlight':{
  R(-1,-8,1,20,0x3a3f44);R(-3.6,-20,3.6,-6,0x1c1e20);const st=Math.floor((tm*.4+x*.003)%3),lc=[0xe03a2a,0xf2c21b,0x4ad25a];
  for(let i=0;i<3;i++){const on=!wk&&i==st;Ci(0,-16.4+i*4.4,1.7,on?lc[i]:PSH(lc[i],.25));if(on)GL(0,-16.4+i*4.4,7,lc[i],.2)}break}
 case'lamp':{
  R(-2.4,20,2.4,23,0x2e3338);R(-1,-20,1,20,0x2e3338);R(-1,-22.4,11,-20.4,0x2e3338);R(8,-20.4,13.6,-19,0xfff0b8);
  if(e.gl&&!wk)for(let i=4;i>=1;i--)g.fillStyle(0xffd478,.07).fillCircle(X(10.8),y-18.6,i*9);break}
 case'billb':{
  R(-14,2,-12,27,0x3a3f44);R(12,2,14,27,0x3a3f44);R(-26.4,-27,26.4,2.2,0x23272d);
  const PS=[[0x2a6fd6,0xffd21a],[0xd6362a,0xffffff],[0x2aa05a,0xf0f0f0],[0x7a3fb5,0xffb347]][vr&3];
  R(-24.6,-25.2,24.6,.4,PS[0]);Ci(-14,-12.4,8,PS[1]);R(-2,-20,20,-17,PS[1]);R(-2,-13.4,16,-11.4,PS[1],.8);R(-2,-8,22,-6,PS[1],.8);
  for(let i=0;i<3;i++){R(-22+i*18,-29,-19+i*18,-27,0x2a2c2e);GL(-20.5+i*18,-28,6,0xfff0c0,.15)}break}
 case'kiosk':{
  R(-12,-6,12,13,PSH(0x8a8f95,1));R(-14,-11.4,14,-6,pc0);for(let i=0;i<6;i++)if(i%2)R(-14+i*4.67,-11.4,-9.33+i*4.67,-6,0xf0f0f0);
  R(-9.4,-3,9.4,3.4,0xffe9a8);R(-10.6,3.4,10.6,5.6,0x4a3b28);
  [0xc0392b,0x2e5fa8,0xd9a21b,0x3f7d4e,0xe6e6e6].forEach((c,i)=>R(-8.6+i*3.6,-2.6,-6+i*3.6,.6,c));GL(0,0,12,0xffe9a8,.1);break}
 case'trafo':{
  R(-9,-10,9,12,0x6b7280);R(-7.4,-8.4,7.4,10.4,PSH(0x6b7280,.85));L(0,-8.4,0,10.4,.8,0x000000,.4);P([0,-6.4,3.6,-.4,-3.6,-.4],0xf2c500);
  for(let i=0;i<4;i++)L(-6,4+i*1.6,6,4+i*1.6,.6,0x000000,.35);[-5,0,5].forEach(o=>{R(o-1,-14.4,o+1,-10,0xb87a3a);R(o-1.6,-14.8,o+1.6,-13.8,0xe0a050)});break}
 case'bench':{
  R(-10,0,10,2,0x8a6a3a);R(-10,-5,10,-3.2,0x8a6a3a);R(-9,2,-7.4,6,0x2d3034);R(7.4,2,9,6,0x2d3034);R(-10.4,-5,-9,2,0x2d3034);R(9,-5,10.4,2,0x2d3034);break}
 case'busstop':{
  R(-20,-17,20,-15,0x3a4048);R(-18,-15,18,12,0x6fa3c7,.35);R(-19.4,-15,-17.6,17,0x3a4048);R(17.6,-15,19.4,17,0x3a4048);
  R(-10,6,10,8,0x8a6a3a);R(-9,8,-7.6,17,0x2d3034);R(7.6,8,9,17,0x2d3034);R(10,-12,16,4,0xffd21a);R(-16,-12,-12,-7,0x2457b8);GL(0,-14,16,0xfff0c0,.07);break}
 case'cone':{
  R(-4,3.6,4,5,0x222426);P([-3,3.6,0,-5,3,3.6],0xff6a1a);R(-1.8,-.4,1.8,.8,0xffffff);break}
 case'barrels':{
  brl(-6,5,pc0);brl(6,5,PSH(pc0,.9));brl(0,-5,PSH(pc0,1.1));break}
 case'tent':{
  P([-22,13,0,-12,22,13],pc0);P([0,-12,22,13,2,13],PSH(pc0,.78));P([-4,13,0,-2,4,13],0x2a241c);R(-.6,-15,.6,-11.6,0x3a3f44);
  L(-22,13,-26,13,.8,0x15130f,.7);L(22,13,26,13,.8,0x15130f,.7);break}
 case'crates':{
  const cc=(a,b,c,d)=>{R(a,b,c,d,pc0);R(a+1.2,b+1.2,c-1.2,d-1.2,PSH(pc0,.85));L(a,b,c,d,1,PSH(pc0,.55));L(a,d,c,b,1,PSH(pc0,.55))};
  cc(-14,2,-.6,12);cc(.6,2,14,12);cc(-6.6,-10,6.6,2);break}
 case'sandbag':{
  for(let i=0;i<4;i++)Ob(-10.5+i*7,3.4,7.6,5.6,0xb9a577);for(let i=0;i<3;i++)Ob(-7+i*7,-1.6,7.6,5.6,0xa89566);for(let i=0;i<2;i++)Ob(-3.5+i*7,-6.4,7.6,5.4,0xb9a577);break}
 case'wtower':{
  L(-9,3,-13,28,1.8,0x3a3f44);L(9,3,13,28,1.8,0x3a3f44);L(-11,15,11,15,1,0x3a3f44);L(-9,3,11,15,1,0x3a3f44);L(9,3,-11,15,1,0x3a3f44);
  R(-14,-20,14,3,pc0);P([-14,-20,0,-28,14,-20],dk);R(-14,-12,14,-10.6,dk);R(-14,-4,14,-2.6,dk);L(14,3,15,-20,1,0x3a3f44);break}
 case'well':{
  R(-8.4,0,8.4,10,0x9b927e);for(let i=0;i<3;i++)L(-8.4,i*3.4+1.4,8.4,i*3.4+1.4,.7,0x000000,.3);R(-8.4,-10,-6.8,0,0x6b4a2a);R(6.8,-10,8.4,0,0x6b4a2a);P([-10.4,-10,0,-16,10.4,-10],0x6b4a2a);L(0,-10,0,-3,.8,0x15130f);R(-2,-3,2,.6,0x6b5a42);break}
 case'mast':{
  L(-2.6,30,-.7,-28,1.2,0x3a3f44);L(2.6,30,.7,-28,1.2,0x3a3f44);for(let i=0;i<9;i++){const a=28-i*6.4,b=a-6.4;L(i%2?-2.4+i*.2:2.4-i*.2,a,i%2?2.4-i*.2:-2.4+i*.2,b,.8,0x3a3f44)}
  if(!wk)Ci(0,-30,1.8,0xff3030,.5+.5*Math.sin(tm*4));break}
 case'hay':{
  Ci(0,0,10,pc0);g.lineStyle(.9,C(PSH(pc0,.72)),.9);[7,4,1.6].forEach(r=>g.strokeCircle(X(0),y,r));L(-10,-2,10,-2,.8,PSH(pc0,.6),.6);L(-10,2.4,10,2.4,.8,PSH(pc0,.6),.6);break}
 case'logs':{
  const lg=(a,b)=>{Ci(a,b,3.8,0x8a5a2a);Ci(a,b,3,0xb8844a);Ci(a,b,1.6,0xd9b27a)};
  for(let i=0;i<4;i++)lg(-10.5+i*7,7.2);for(let i=0;i<3;i++)lg(-7+i*7,.4);for(let i=0;i<2;i++)lg(-3.5+i*7,-6.4);break}
 case'shed':{
  R(-20,-6,20,17,pc0);for(let i=0;i<8;i++)L(-17.5+i*5,-5.6,-17.5+i*5,16.6,.7,0x000000,.2);P([-24,-6,0,-18,24,-6],0x4a4038);
  R(-6.4,2.6,6.4,17,0x3a2c20);L(-6.4,2.6,6.4,17,1,0xe8e0cc);L(6.4,2.6,-6.4,17,1,0xe8e0cc);R(10,-1,16,5,0x2a2c2a);R(-16,-1,-10,5,0x2a2c2a);break}
 case'pole':{
  R(-1.4,-26,1.4,27,0x5f4a33);R(-10.4,-23.4,10.4,-21.4,0x4a3a28);[-8,0,8].forEach(o=>Ci(o,-24.6,1.5,0x8aa0b0));
  L(-8,-23,-11,-20,.8,0x15130f);L(8,-23,11,-20,.8,0x15130f);break}
 case'mbox':{
  R(-.8,-1,.8,8,0x5f4a33);R(-4.6,-6.4,4.6,-.4,pc0);P([-4.6,-6.4,-3.6,-8.4,3.6,-8.4,4.6,-6.4],lt);R(4.6,-7,5.8,-3,0xd9a21b);break}
 case'buoy':{
  P([-5.6,12,-4,4,4,4,5.6,12],pc0);R(-4.8,8,4.8,10,0xffffff);R(-.8,-8,.8,4,0x3a3f44);R(-3,-12,3,-8,pc0);
  if(!wk)Ci(0,-14,2,0xffffff,.45+.5*Math.sin(tm*3+x));break}
 case'barge':{
  const k1=PSH(pc0,1),k2=[0x2e5fa8,0xc0392b,0xd9a21b,0x3f7d4e,0x7a7f86][(vr+1)%5],k3=[0xd9a21b,0x2e5fa8,0xc0392b,0x7a7f86,0x3f7d4e][(vr+2)%5];
  const cn=(a,b,c,d,col)=>{R(a,b,c,d,col);for(let i=1;i<8;i++)L(a+(c-a)*i/8,b+.8,a+(c-a)*i/8,d-.8,.6,0x000000,.22)};
  P([-24,8,-22,13,22,13,24,8],0x3a3f44);R(-24,8,24,9.4,0x6b7280);cn(-22,-1,-1.4,8,k1);cn(.4,-1,21,8,k2);cn(-11,-10,10,-1,k3);break}
 case'fboat':{
  P([-22,0,23,-1,19,9.6,-18,9.6],pc0);R(-21,3,21,4.4,0xf0f0f0);R(-8.4,-10,5.4,0,0xe6e6e0);R(-6.8,-8,3.8,-3,GLS);R(-9.4,-11.6,6.4,-10,0x333638);
  L(13,-1,13,-15,1.4,0x3a3f44);L(13,-14,-2,-6,.8,0x3a3f44);R(-20.4,-3.6,-12.4,0,0xd9822b);R(-20.4,-3.6,-12.4,-2.4,0xf2a63a);if(!wk)R(13,-15,17,-13,0xe03a2a);break}
 case'sail':{
  P([-17,12,-14,19,13,19,18,12],pc0);R(-15,14,15,15.4,0xf0f0f0);R(-.8,-20,.8,12,0x6b5a42);P([-1,-19,-1,10,-14.4,10],pc0,.99);P([1.2,-17,1.2,10,16,10],PSH(pc0,.9),.99);if(vr&1)R(-9,-1,-4,3,pc0,.9);break}
 case'fbarrel':{
  R(-5.6,-4.4,5.6,5.2,pc0);R(-5.6,-2,5.6,-1,PSH(pc0,.6));R(-5.6,2,5.6,3,PSH(pc0,.6));R(-4.6,-5.2,4.6,-4.4,PSH(pc0,1.25));break}
 case'jetski':{
  P([-12,4,-10.4,-.6,6,-2,12.4,1,9,5.4],pc0);R(-6.4,-4.6,2,-2,0x222426);P([2.4,-2,5.4,-6.4,6.6,-6.4,6.4,-2],GLS);R(-12,2,10,3.2,0xf0f0f0);break}
 case'marker':{
  R(-1.4,-16,1.4,16,0xd8d8d0);R(-1.4,-11,1.4,-6,pc0);R(-1.4,0,1.4,5,pc0);R(-3,-20.4,3,-16,0x2d3036);R(-3.8,-16.4,3.8,-15.4,0x3a3f44);
  if(!wk)Ci(0,-18.4,2.4,pc0==0xc0392b?0xff5a40:0x5aff7a,.5+.5*Math.sin(tm*3.4+x));g.fillStyle(C(0x6b7280)).fillEllipse(X(0),y+16,10,3);break}
 }
 if(sp.fl){g.fillStyle(0xcfe8f6,.55).fillEllipse(x,e.y+sp.h/2-.5,sp.w+8,4);g.fillStyle(0xffffff,.45).fillEllipse(x+Math.sin(tm*1.8+x)*3,e.y+sp.h/2+1,sp.w*.7,2)}
 if(wk){g.fillStyle(0xff5a1a,.28+.2*Math.sin(tm*7+x)).fillEllipse(X(0),y,sp.w*.5,sp.h*.35);if(fx&&Math.random()<.07)fx.push({x:x+(Math.random()-.5)*sp.w*.5,y:y-sp.h*.3,vx:(Math.random()-.5)*14,vy:-38,l:1.1,m:1.1,r:5+Math.random()*3,c:0x3a3a34})}
 else if(fx&&e.hp<e.mhp*.55&&Math.random()<.2)fx.push({x:x+(Math.random()-.5)*sp.w*.5,y:y-sp.h*.4,vx:(Math.random()-.5)*10,vy:-40,l:.7,m:.7,r:4+Math.random()*3,c:Math.random()<.35?0xf2a900:0x3a3a34})}

