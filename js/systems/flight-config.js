/* ===== UÇUŞ FİZİĞİ KONFİGÜRASYONU (yalnızca oyuncu araçları; düşmanlar dahil DEĞİL) =====
 Merkezi katman. Helikopter (hphys/hmass) ve uçak (jphys/jcol) parametreleri s.F'den okunur; kütle her ikisinde de zırh + silah yüküne (wload) bağlıdır; fizik fstep ile <=1/120 sn alt-adımlarla çalışır.
 Kategoriler ayrı: FLIGHT.heli (AH-6, AH-1, Mi-24, AH-64, Ka-52) ve FLIGHT.jet (F-16, Su-25, A-10). Sonuç = def + araca özel ov.
 maxSpeed/accel ov içinde yoksa VEH.spd/VEH.acc kullanılır (tek kaynak); yükseltmeler VEH/V ile aynı formülden gelir (FUP).
 Parametre anlamları (heli): massBase/massPerHp/massAmmo=kütle=massBase+massPerHp*V.hp+massAmmo*cephaneDoluluk; g=yerçekimi; thrustBase/thrustPerAcc=motor gücü (itki/ağırlık=(thrustBase+thrustPerAcc*acc)/m);
  tiltMin/tiltMax/tiltGain=azami yatış (kaldırma vektörü eğimi); effK/effExp=yatış->yatay ivme verimi; dragLin/dragQuad=yatay sürtünme (azami hıza göre ölçeklenir); overBrake=azami hız aşımı freni;
  vDragLin/vDragQuad=dikey sürtünme; climbGain=tırmanış kolektifi, descendGain=alçalma kolektifi azalması, hoverWobble=asılı kalma salınımı; pitchK/inertiaExp=açısal atalet (wn²=pitchK*acc/m^inertiaExp); pitchZeta=sönümleme;
  inLag/inLagExp=joystick filtresi (sn; kütle^inLagExp ile ağırlaşır); brakeSpan/brakeMax=joystick bırakılınca hıza karşı otomatik yatış (azami hız oranı / yatışın oranı); hoverGain=dikey hız PD kazancı (irtifa tutma); descRate/descMax=alçalma hızı (azami hız oranı / px/s); rotorLag=kolektif gecikmesi (sn, √kütle ile artar); geH/geK=yer etkisi yüksekliği/kazancı; dmgStart=hasar etkisinin başladığı can oranı; dmgAuth/dmgPower/dmgHover=hasarda yatış otoritesi/güç/irtifa tutma kaybı;
  stunDamp/stunAuth=sersemleme sönümü/otoritesi; vyCap=azami dikey hız/maxSpeed; ctrlSens=kontrol hassasiyeti çarpanı (1=mevcut).
 jet: turnPerAcc=dönüş hızı (rad/s = acc*turnPerAcc); speedLag=hız yakınsama (1/s); cruiseFrac/throttleSpan=seyir ve gaz aralığı; turnBleed=keskin dönüşte hız kaybı; climbBias=tırmanış/dalış hız etkisi; stunTurn=sersemleme dönüşü; ctrlSens=kontrol hassasiyeti.
  Jet v2 (jphys): g=yerçekimi; thrustG=itki/ağırlık (g biriminde, kütleye bölünür); enginePower/liftCoef/dragCoef/angularInertia=çarpanlar (dragCoef=1: azami hız=VEH.spd); stallFrac=stall hızı/azami hız; liftKnee=kaldırmanın doyduğu hız/stall hızı;
  clTrim=yatay uçuşta ağırlığı taşıyan taban kaldırma; clSlope=hücum açısı->kaldırma; aoaStall=stall hücum açısı (rad); nMax=azami yük çarpanı; d1=doğrusal sürtünme payı; slipDrag=burun-hız sapması sürtünmesi; turnBleed=dönüşte indüklenmiş sürtünme;
  cornerFrac/hiSpeedExp=köşe hızı/yüksek hızda manevra kaybı; angAcc=açısal ivme (rad/s²); pK=burun hizalama kazancı; thrLag=motor gecikmesi; stallDrop/stallAuth=stallde burun düşürme hızı/pilot yetkisi kalan oran; gaH/gaLift/gaPitch=istemsiz yere sürüklenmeye karşı yer yardımı.
  turnPerAcc=dönüş hızı (rad/s = acc*turnPerAcc); cruiseFrac/throttleSpan=seyir ve gaz aralığı; stunTurn=sersemleme dönüşü; ctrlSens=kontrol hassasiyeti. speedLag/climbBias ve flightJetTurn/flightJetTarget eski kinematik modele aittir, jphys kullanmaz. */
/* Fizik debug modu: yalnızca adres çubuğuna ?physdebug eklenirse açılır; kapalıyken tek bir boolean kontrolünden başka maliyeti yoktur (metin nesnesi bile oluşturulmaz). */
const PDBG=(()=>{try{return /[?&#]physdebug(=|&|$)/.test(location.search+location.hash)&&!/physdebug=0/.test(location.search)}catch(e){return false}})();
const FHZ=1/120,FPK=['x','y','vx','vy','ang','pt','w','aw','sp','_sq','cl','fx','fy','thr','st','cs'];
const FUP={hp:l=>1+.1*l,spd:l=>1+.04*l,acc:l=>1+.05*l};
const FLIGHT={
 heli:{def:{g:420,massBase:.75,massPerHp:.0016,massAmmo:.04,thrustBase:1,thrustPerAcc:.45,tiltMin:.32,tiltMax:.52,tiltGain:.8,effK:1.35,effExp:1.2,dragLin:.45,dragQuad:.55,overBrake:4,vDragLin:1,vDragQuad:.002,climbGain:1,descendGain:.75,hoverWobble:.03,pitchK:14,inertiaExp:1.5,pitchZeta:.85,stunDamp:.15,stunAuth:.2,vyCap:.9,ctrlSens:1,inLag:.09,inLagExp:.8,brakeSpan:.6,brakeMax:.28,hoverGain:3.2,descRate:.6,descMax:150,rotorLag:.16,geH:70,geK:.06,dmgStart:.6,dmgAuth:.3,dmgPower:.2,dmgHover:.5},
  ids:['heli','cobra','hind','apache','ka52'],
  /* Araç karakterleri (yalnızca fark yazılır): AH-6 çevik/hafif, Cobra hızlı, Hind ağır ve dayanıklı (hasarda az bozulur), Apache dengeli, Ka-52 kararlı/güçlü dikey (koaksiyel). */
  ov:{heli:{tiltMax:.58,pitchK:17,inLag:.07,rotorLag:.13,ctrlSens:1.05,climbGain:1.05},
   cobra:{tiltMax:.55,pitchK:15,inLag:.08,rotorLag:.14},
   hind:{tiltMax:.44,pitchK:12,inLag:.12,rotorLag:.2,dragLin:.5,hoverWobble:.02,dmgAuth:.2,dmgPower:.12,dmgHover:.35,stunAuth:.35},
   apache:{tiltMax:.5,pitchK:13.5,inLag:.1,rotorLag:.17},
   ka52:{tiltMax:.5,pitchK:13,inLag:.095,rotorLag:.12,climbGain:1.1,hoverWobble:.015}}},
 jet:{def:{turnPerAcc:1.6,speedLag:1.2,cruiseFrac:.7,throttleSpan:.3,turnBleed:.25,climbBias:.25,stunTurn:.35,ctrlSens:1,massBase:.75,massPerHp:.0016,massAmmo:.035,angularInertia:1,dragCoef:1,enginePower:1,liftCoef:1,used:true,
  g:270,thrustG:1.1,stallFrac:.36,liftKnee:1.45,clTrim:1,clSlope:6,aoaStall:.6,nMax:5,d1:.4,slipDrag:.6,cornerFrac:.62,hiSpeedExp:.6,angAcc:7,pK:8,thrLag:2.2,stallDrop:1.1,stallAuth:.35,gaH:150,gaLift:.9,gaPitch:1.6},
  ids:['jet','su25','a10'],
  ov:{jet:{thrustG:1.55,stallFrac:.36,angAcc:9.5,angularInertia:.85,cornerFrac:.78,hiSpeedExp:.5,clSlope:6.5,nMax:6,turnBleed:.2,liftKnee:1.4},
   su25:{thrustG:1.15,stallFrac:.34,angAcc:6,angularInertia:1.15,cornerFrac:.8,hiSpeedExp:.6,clSlope:6,nMax:4.5,turnBleed:.3,liftKnee:1.4,stunTurn:.5},
   a10:{thrustG:1.2,stallFrac:.31,angAcc:4.6,angularInertia:1.35,cornerFrac:.82,hiSpeedExp:.7,clSlope:5.5,nMax:3.8,turnBleed:.38,aoaStall:.7,liftKnee:1.35,stunTurn:.45}}}
};
const flightCat=id=>FLIGHT.heli.ids.includes(id)?'heli':FLIGHT.jet.ids.includes(id)?'jet':null;
const flightClamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const flightGet=(F,k,d)=>F&&typeof F[k]==='number'&&isFinite(F[k])?F[k]:d;
/* Taban konfigürasyon (yükseltmesiz). Oyuncu aracı değilse null (düşmanlar bu sisteme dahil değildir). */
function flightCfg(id){const c=flightCat(id);if(!c||!VEH[id])return null;const T=FLIGHT[c];return{id,cat:c,hp:VEH[id].hp,maxSpeed:VEH[id].spd,baseSpeed:VEH[id].spd,baseHp:VEH[id].hp,accel:VEH[id].acc,...T.def,...(T.ov[id]||{})}}
/* Yükseltmeli konfigürasyon: U=SV.uu[id]; hp/maxSpeed/accel create() içindeki V ile aynı formüller. */
function flightBuild(id,U){const F=flightCfg(id);if(!F)return null;U=U||[0,0,0,0,0,0];F.hp*=FUP.hp(U[0]);F.maxSpeed*=FUP.spd(U[1]);F.accel*=FUP.acc(U[5]);F.up=U;return F}
/* Kütle (heli: hmass ile aynı; load=0..1 cephane doluluk toplamı) */
const flightMass=(F,load)=>F.massBase+F.massPerHp*F.hp+(F.massAmmo||0)*(load||0);
/* Zırh yükseltmesinin eklediği gövde kütlesini rotor/motor gücü %80 karşılar: aksi halde Zırh 10 Mi-24/Ka-52'yi uçuramaz hale getirirdi (itki/ağırlık 1.0). */
const flightThrustK=F=>{const b=F.baseHp||F.hp;return 1+.8*F.massPerHp*(F.hp-b)/(F.massBase+F.massPerHp*b)};
/* Helikopter türetilmiş değerleri: hphys'in her karede hesapladığı katsayılarla birebir aynı formüller */
function flightHeli(F,m){const twr=(F.thrustBase+F.thrustPerAcc*F.accel)*flightThrustK(F)/m,th=flightClamp(F.tiltGain*Math.acos(1/twr),F.tiltMin,F.tiltMax),ef=F.effK*Math.pow(m,-F.effExp)*(F.maxSpeed/(F.baseSpeed||F.maxSpeed)),ah=F.g*Math.sin(th)*ef,
 wn2=F.pitchK*F.accel/Math.pow(m,F.inertiaExp);return{m,twr,th,ef,ah,c1:F.dragLin*ah/F.maxSpeed,c2:F.dragQuad*ah/(F.maxSpeed*F.maxSpeed),wn2,kd:2*F.pitchZeta*Math.sqrt(wn2)}}
/* Uçak: dönüş hızı ve hedef hız (mevcut uçak döngüsüyle aynı formüller; mg=stick büyüklüğü, da=açı farkı, ang=burun açısı) */
const flightJetTurn=(F,stunned)=>F.accel*F.turnPerAcc*(stunned?F.stunTurn:1)*F.ctrlSens;
const flightJetTarget=(F,mg,da,ang)=>F.maxSpeed*((mg>.1?F.cruiseFrac+F.throttleSpan*Math.min(1,mg):F.cruiseFrac)*(1-F.turnBleed*Math.abs(da)/Math.PI)+Math.sin(ang)*F.climbBias);
/* Doğrulama: yapılandırmanın VEH/V ile uyumunu denetler; uyumsuzluk varsa konsola uyarı yazar (oyunu durdurmaz) */
function flightCheck(){let ok=true;for(const c of['heli','jet'])for(const id of FLIGHT[c].ids){const F=flightBuild(id,[0,0,0,0,0,0]);if(!F||!VEH[id]||(VEH[id].k||id)!==c||Math.abs(F.maxSpeed-VEH[id].spd)>1e-9||Math.abs(F.accel-VEH[id].acc)>1e-9){ok=false;try{console.warn('FLIGHT uyumsuz:',id)}catch(e){}}}return ok}
flightCheck();
/* ===== MERKEZİ GİRDİ YÖNETİMİ (oyuncu kontrolü) =====
 Klavye (WASD/oklar/1-4), fare, mobil dokunmatik ve gamepad tek ortak duruma (s.cs) dönüştürülür; hphys/uçak fiziği yalnızca bu durumu okur.
 s.cs = {move:{x,y} -1..1, aim:{ox,oy (oyuncuya göre), wx,wy (dünya), on (açık nişan girdisi var mı), src}, fire:-1|silah indeksi, weapon:seçili silah, sens:{move,aim}, dev:son kullanılan aygıt, joy:[tabanX,tabanY,x,y]|null}
 Parmak takibi: her dokunuş basıldığı anda bir ROL alır ('joy' joystick, 'fire' silah düğmesi, 'aim' nişan, 'ui' pause/zoom çubuğu, 'dead' iptal) ve parmak kalkana dek o rolde kalır; roller pointer.downTime ile doğrulanır.
 INPC (dokunmatik düzen + joystick merkezi ayarları; mantıksal 960x540 px):
  joy.mode='fixed' (sol altta sabit taban) | 'float' (sol-alt bölgede dokunulan yerde belirir); joy.size=taban yarıçapı; joy.maxDist=tam sapma mesafesi (size çarpanı, topuz bununla sınırlı);
  joy.dead=ölü bölge (maxDist oranı 0-1, sonrası 0'dan yeniden ölçeklenir); joy.sens.heliX/heliY/jet=eksen kazancı; joy.curve.heli/jet=tepki üssü (1=doğrusal, >1=merkezde ince kontrol);
  joy.knob=topuz yarıçapı (size oranı); joy.grab=sabit modda yakalama bölgesi (size çarpanı); joy.alpha=boştayken görünürlük; joy.floatX/floatY=float bölgesi (ekran oranı).
  btn.w/h/gap=silah düğmesi ölçüleri; btn.hit=dokunma payı; fire.r=büyük ATEŞ düğmesi yarıçapı; lay.margin=kenar boşluğu; lay.minPx=parmak için asgari fiziksel hedef (CSS px, ekran küçüldükçe düğmeler büyür);
  lay.maxScale=büyütme sınırı; lay.topGap=kontrol üstü metin boşluğu. pad.*=gamepad eşikleri/tuşları; sens=kontrol hassasiyeti çarpanları (1=mevcut davranış).
  Yerleşim ctlLayout(s) ile hesaplanır (s.L): joystick sol altta, [silah düğmeleri + ATEŞ] sağ altta; hepsi birbirinden ayrı, HUD metinleri kontrollerin üstüne taşınır. Masaüstünde eski yerleşim aynen kalır. */
