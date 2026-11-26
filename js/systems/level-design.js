/* ===== Yaya yerleşimi (level design): erken bölümlerde en kalabalık birim; roketatar daha seyrek ve daha güçlü ===== */
function gInf(e,i,ty,B,E){
 if(e=='o')return[];
 const r=R32(SEED[e]*1777+i*53+3),ri=(a,b)=>a+r()*(b-a),CW=24*.7,
 n=10, /* sınır yok: yaya aralığı sabit (~240 px), görev ilerledikçe azalmaz */
 rf=Math.min(.45,.05+i*.022),
 nR=Math.round(n*rf),
 fm=1,
 lo=620,hi=3050,out=[],
 flatRoof=bi=>{const w=BTY[B[bi][3]|0]?BTY[B[bi][3]|0].w:'grid';return w!='shop'&&w!='balc'},
 roofs=[];
 B.forEach(([x0,c,rw,tp],bi)=>{if(!flatRoof(bi)||rw<3)return;const w=BTY[tp|0].w;for(let cx=0;cx<c;cx++){const hs=(cx*7+(rw-1)*13+bi*5)%6;if(hs==2||hs==3||hs==4)continue;if((tp==1||tp==10)&&cx==(c>>1))continue;if(w=='fact'&&cx==1)continue;if(c>=3&&(cx==0||cx==c-1))continue;roofs.push({bi,cx,lx:x0+cx*CW+CW/2,rw})}});
 const usedR=[];
 for(let k=0;k<nR&&roofs.length;k++){
  let pool=roofs.filter(q=>!usedR.some(u=>u.bi==q.bi&&Math.abs(u.cx-q.cx)<2)&&usedR.filter(u=>u.bi==q.bi).length<3);
  if(!pool.length)break;
  if(i>=6){const mx=Math.max(...pool.map(q=>q.rw));pool=pool.filter(q=>q.rw>=mx-3)}
  const q=pool[Math.floor(r()*pool.length)];usedR.push(q);
  out.push({x:Math.round(q.lx),rb:q.bi,rc:q.cx,fm})}
 const spans=B.map(([x0,c])=>[x0,x0+c*CW]),
 ok=(x,m)=>{if(x<lo||x>hi||MT(ZX(i)+x)<70)return 0;
  for(const[a,b]of spans)if(x>a-m&&x<b+m)return 0;
  for(const q of E){if(q[0]=='drone'||q[0]=='shahed')continue;const d=Math.abs(q[1]-x);if(d<(q[0]=='s300'?64:30))return 0}
  for(const o of out)if(o.rb===undefined&&Math.abs(o.x-x)<26)return 0;
  return 1},
 nG=n-out.length;
 for(let k=0;k<nG;k++){
  const sx=lo+(k+ri(.15,.85))/nG*(hi-lo);let px=null;
  for(const m of [140,120,102]){for(let d=0;d<=640&&px===null;d+=16)for(const sg of d?[1,-1]:[1]){const x=sx+sg*d;if(ok(x,m)){px=x;break}}if(px!==null)break}
  if(px===null)continue;
  out.push({x:Math.round(px),fm})}
 // ---- tür ve ateş hızı haritadaki mesafeye (metre) göre: uçaksavar piyade 150m'den sonra ----
 out.forEach(o=>{const p=MT(ZX(i)+o.x),pb=p*(BFA[e]||1),pR=pb<150?0:Math.min(.35,.05+(pb-150)*.0001),pM=p<800?0:Math.min(.25,.06+(p-800)*.0001),z=r();
  o.fm=Math.max(1,1.9-(p-130)*.0004);
  if(o.rb!==undefined)o.t=pb>=150&&z<Math.min(.85,.12+(pb-150)*.0002)?'aap':'inf';
  else o.t=z<pR?'aap':'inf'});
 return out}
function gm(e,i){let ty=mty(e,i);const r=R32(SEED[e]*977+i*31+11),ri=(a,b)=>Math.round(a+r()*(b-a)),E=[],B=[],at=(t,x,g)=>E.push(g?[t,Math.round(x),1]:[t,Math.round(x)]),lv=Math.min(4,Math.floor(i/4)),BF=BFA[e]||1;
if(e!='o'){let bx=ri(450,700);for(let k=0,n=Math.floor(ri(3,5.99));k<n&&bx<3200;k++){const t0=BPICK(e,ri),d0=BDIM(t0,ri);B.push([bx,d0[0],d0[1],t0]);bx+=d0[0]*16.8+ri(120,420)}}
const sp=B.map(([x0,c])=>[x0,x0+c*16.8]);
if(ty=='ship'||ty=='fleet'){
 /* Açık deniz: sınır yok. Birimler haritadaki MESAFEYE göre başlar (Devriye Botu 80 m, Freedom LCS 500 m, Arleigh Burke 1000 m) ve aralarında en az `gap` px boşluk bırakarak dizilir. Güçsüz birim sık, güçlü birim seyrek çıkar. Filo görevinde yoğunluk x1,4. */
 const fl=ty=='fleet',WD={boat:150,frg:507,ddg:682},pl2=[],
 sl=(tp,sd,S,gap,d0,gr,cap)=>{const rr=R32(SEED.o*977+i*31+sd);let ac=rr();for(let x=800+WD[tp]/2;x<=2950-WD[tp]/2;x+=25){const p=MT(ZX(i)+x)*BF;if(p<S)continue;ac+=Math.min(cap,d0+(p-S)*gr)*(fl?1.4:1)*25/1000*(.5+rr());if(ac<1)continue;ac-=1;const xx=Math.round(x+rr()*20-10);if(pl2.some(([u,w,g])=>Math.abs(u-xx)<(w+WD[tp])/2+Math.max(g,gap)))continue;pl2.push([xx,WD[tp],gap]);at(tp,xx)}};
 sl('ddg',9797,1000,700,.35,.0003,.5);sl('frg',9696,500,400,.6,.0004,.9);sl('boat',9595,80,120,2.4,.0005,4);
 if(!E.some(q=>ET[q[0]].o))at('boat',1500)}
else if(ty=='land'){
 /* Sınır yok: her birim haritadaki MESAFEYE (metre) göre başlar, yoğunluğu mesafeyle artar ve aralarında en az `gap` px boşluk kalır.
    Güçsüz birimlerin boşluğu küçük/yoğunluğu yüksek, güçlü birimlerin boşluğu büyük/yoğunluğu düşüktür. Ağır olanlar önce yerleştirilir.
    lane(birim,tohum,başlangıç m,aralık px,başlangıç yoğunluğu /1000px,artış /m,azami yoğunluk,bina payı) */
 const pl=[],lane=(tp,sd,S,gap,d0,gr,cap,mg)=>{const rr=R32(SEED[e]*977+i*31+sd);let ac=rr();for(let x=800;x<=2950;x+=25){const p=MT(ZX(i)+x)*BF;if(p<S)continue;ac+=Math.min(cap,d0+(p-S)*gr)*25/1000*(.5+rr());if(ac<1)continue;ac-=1;const xx=Math.round(x+rr()*20-10);if(MT(ZX(i)+xx)*BF<S)continue;if(sp.some(([a,b])=>xx>a-mg&&xx<b+mg)||pl.some(([u,g])=>Math.abs(u-xx)<Math.max(g,gap)))continue;pl.push([xx,gap]);at(tp,xx,tp=='tank'&&sp.some(([a,b])=>xx>a-170&&xx<b+170)?1:0)}};
 lane('s300',5151,2200,300,.15,.00007,.6,60);   /* 250 can: en seyrek */
 lane('zsu',7272,1100,200,.25,.00015,.9,45);     /* 200 can */
 lane('bm21',4242,1500,170,.25,.00012,.8,42);    /* 150 can */
 lane('top',6262,600,150,.4,.0002,1.2,50);      /* 100 can */
 lane('tank',11,800,110,.8,.0004,2.6,42);       /* 100 can */
 lane('pick',8383,300,80,1,.0004,1.8,45);      /* 40 can */
 lane('truck',3333,300,56,1.6,.0008,3,42);    /* 20 can: en sık */
 lane('cargo',9494,500,70,1.2,.0005,2.2,48);    /* 30 can */
 lane('fuel',4444,800,80,.6,.002,1.2,42);      /* 40 can */
 const has=k=>E.some(q=>q[0]==k),na=E.filter(q=>ET[q[0]].o).length,hs=has('s300');
 ty=!na?'inf':has('top')||has('zsu')?(hs&&has('tank')?'mix':'aa'):hs?'ac':has('tank')?'tank':'conv'}
/* Hava birimleri (sınırsız): drone sık, Shahed daha seyrek, AH-6 en seyrek. air(birim,tohum,başlangıç m,aralık px,başlangıç yoğunluğu,artış,azami yoğunluk,yerleştirici) */
const air=(tp,sd,S,gap,d0,gr,cap,fn)=>{const rr=R32(SEED[e]*977+i*31+sd),al=[];let ac=rr();for(let x=900;x<=2800;x+=25){const p=MT(ZX(i)+x)*BF;if(p<S)continue;ac+=Math.min(cap,d0+(p-S)*gr)*25/1000*(.5+rr());if(ac<1)continue;ac-=1;const xx=Math.round(x+rr()*20-10);if(al.some(u=>Math.abs(u-xx)<gap))continue;al.push(xx);fn(xx,rr)}};
air('drone',1234,e=='o'?800:1000,90,.5,.0003,3,x=>at('drone',x));
air('shahed',7777,e=='o'?1800:2600,300,.25,.00012,1.3,x=>at('shahed',x));
air('ah6',6161,e=='o'?2400:3500,500,.2,.00008,.8,(x7,rr)=>{let md=e=='o'?1:rr()<.5?0:1;if(!md&&(sp.some(([a,b])=>x7>a-70&&x7<b+70)||E.some(q=>q[0]!='drone'&&q[0]!='shahed'&&q[0]!='ah6'&&Math.abs(q[1]-x7)<80)||E.some(q=>q[0]=='ah6'&&Math.abs(q[1]-x7)<150)))md=1;E.push(['ah6',x7,0,md])});
const I=gInf(e,i,ty,B,E);
const na0=E.filter(q=>ET[q[0]].o).length,io=e!='o'&&na0<3?1:0,tot=na0+(io?I.length:0),fT=E.filter(q=>q[0]=='fuel').length,bp=[];
{if(fT)bp.push(['fuel']);bp.push(['chain',3+(i>12?1:0)],['time',(i<4?150:i<10?110:90)+tot*15]);if(i>=3)bp.push(['hp',i<8?70:50]);if(i>=5)bp.push(['rk']);if(B.length)bp.push(['bld',40+B.length*10])}
return{I,io,n:(ty=='conv'&&!fT?'Konvoy temizleme':NMS[ty])+(io&&ty!='inf'?' + piyade':''),l:ty=='ship'||ty=='fleet'?'Gemi batır':'Hedef yok et',E,B,tot,fkT:fT,bo:bp[Math.floor(r()*bp.length)],ty,hs:1}}
