function garage(k,keep){if(!keep)eqo=null;paused=0;if(game)game.scene.stop('p');gv=k||SV.v;const own=OW(gv);if(own&&SV.v!=gv){SV.v=gv;save()}
 const B=VEH[gv],U=SV.uu[gv],hp=Math.round(B.hp*(1+.1*U[0])),sp=Math.round(B.spd*(1+.04*U[1])),mn=+(MAN[gv]*(1+.05*U[5])).toFixed(1),ns=B.w.length;
 const vb=v=>{const o=OW(v),nw=!o&&CAN(v);return `<button class="vt${v==gv?' on':''}${o?'':' lk'}" onclick="garage('${v}')">${nw?'<em>YENİ!</em>':''}${vsvg(v)}${SH[v]}${o||nw?'':'<small>'+(TS()>UL[v][0]?'$'+UL[v][1]:(UL[v][0]+1)+' görev')+'</small>'}</button>`},strip=`<div class="grp h"><h4>Helikopterler</h4><div class="gr">${GH_.map(vb).join('')}</div></div><div class="grp j"><h4>Uçaklar</h4><div class="gr">${GJ_.map(vb).join('')}</div></div>`;
 if(!me&&SV.sm)me=SV.sm;if(!me||!UNL(me))me=EV.filter(UNL).pop()||'d';if(SV.sm!=me){SV.sm=me;save()}const mlk=!UNL(me),mtabs=EV.map(x=>{const lk=!UNL(x);return `<button class="vt${x==me?' on':''}" ${lk?'disabled':''} onclick="selm('${x}')">${EN[x]}<small>${lk?IC.lk+' '+EN[UK[x][0]]+' '+DF(MD(UK[x][0]))+' / '+DF(UK[x][1]*PXM):''}</small></button>`}).join(''),hk=HOK(me),hz=`<button class="vt${hk&&SV.hm&&SV.hm[me]?'':' on'}" onclick="shm('${me}',0)">Normal</button><button class="vt${hk&&SV.hm&&SV.hm[me]?' on':''}" ${hk?'':'disabled'} onclick="shm('${me}',1)">Zor<small>${hk?'Skor ×2':IC.lk+' 10 görev gerekli ('+Math.min(10,(SV.nm&&SV.nm[me])||0)+'/10)'}</small></button>`,mp=`<div class="pn mp"><h3>HARİTA</h3><div class="strip">${mtabs}</div><div class="mpi"><span class="ws">En yüksek skor: ${SV.bs[me]||0} · En çok görev: ${SV.bm[me]||0} · En uzak: ${DF(MD(me))}${own?'':' · Önce aracı aç'}</span><div class="strip" style="flex:0 0 auto;gap:6px">${hz}</div><button class="pr big" ${own&&!mlk?'':'disabled'} onclick="go(SV.v,me)">Oyna ${IC.pl}</button></div></div>`;
 const hc=(B.k||gv)=='jet'?'j':'h',cl=LO(gv);
 const eqp=own?'<div class="eqr">'+cl.map((w0,j)=>{const w=WP[w0];let wd0=wdat(gv,w0),sw=j>=2,op=sw&&eqo===j,h=`<div class="wc${sw?' sw':''}"><div class="wh"><b>${WN(gv,w0)[0]}</b><span>${Math.max(1,Math.round(((AM[gv]||{})[w0]||w.ammo/KF(gv,w0))*(1+.05*U[4])/5))} ⁞</span></div>${wsvg(gv,w0,'wi')}<div class="wt">${wkind(wd0)}${wd0.len?' · '+wd0.len+' m · Ø'+wd0.mm+' mm':''}</div><div class="ws">GÜÇ ${Math.round(w.dmg*KF(gv,w0)*(1+.05*U[2]))} · DOLUM ${(w.rl*(1-.04*U[3])).toFixed(1)}s</div><div class="mb"><i style="width:${Math.min(100,w.dmg*KF(gv,w0)*(1+.05*U[2])/1.6)}%"></i></div>`;
  if(!sw)h+='<div class="ws">Sabit silah</div>';else{h+=`<button class="dd${op?' open':''}" onclick="teq(${j})">Mühimmat değiştir <span>${op?'▴':'▾'}</span></button>`;
   if(op)h+='<div class="dl">'+(ALW[gv]||[]).filter(x=>!cl.slice(0,2).includes(x)&&(x==cl[j]||!cl.includes(x))).map(x=>{const o=SV.wo.includes(x),lk=!o&&WP[x].e&&!UNL(WP[x].e),nb=!o&&!lk&&SV.m<WP[x].p;return `<button class="di${x==cl[j]?' on':''}" ${(lk||nb)?'disabled':''} onclick="eq('${x}',${j})">${wsvg(gv,x,'wm')}<b>${WN(gv,x)[0]}</b><span>${x==cl[j]?IC.ok:o?'':lk?IC.lk+' '+EN[WP[x].e]:'$'+WP[x].p}</span></button>`}).join('')+'</div>'}
  return h+'</div>'}).join('')+'</div>':'<p class="mt">Silah ayarı için önce aracı aç.</p>';
 const PL=['Can','Hız','Hasar','Dolum süresi','Mermi kapasitesi','Manevra'],pc=x=>'%'+Math.round(100*(1+.05*x)),PV=[x=>Math.round(B.hp*(1+.1*x)),x=>Math.round(B.spd*(1+.04*x)),pc,x=>'%'+Math.round(100*(1-.04*x)),pc,x=>+(MAN[gv]*(1+.05*x)).toFixed(1)];
 const ups=own?UP.map((n,i)=>{const l=U[i],c=cost(l);return `<div class="upw"><div class="upr"><span>${n}</span><div class="sg">${Array.from({length:10},(_,q)=>`<span${q<l?' class="on"':''}></span>`).join('')}</div>${l>=10?'<b>MAKS</b>':`<button ${SV.m<c?'disabled':''} onclick="buy(${i})">$${c}</button>`}</div>${l<10?`<div class="upv">${PL[i]}: ${PV[i](l)} ${IC.nx} <b>${PV[i](l+1)}</b> · Seviye ${l}/10</div>`:''}</div>`}).join('')+'<p class="mt" style="font-size:12px;margin:6px 0 0">Her seviye bir öncekinden %35 daha pahalıdır.</p>':'<p class="mt">Yükseltmeler araç açılınca kullanılır.</p>';
 const st=(a,b,c,d)=>`<div class="stat"><div><span>${a}</span><b>${b}</b></div><div class="mb"><i style="width:${Math.min(100,c/d*100)}%"></i></div></div>`;
 const buyb=own?'':(rq(gv)&&rq(gv).indexOf('para')<0&&TS()<=UL[gv][0]?`<p class="mt">${IC.lk} ${rq(gv)}</p>`:CAN(gv)?`<button class="pr" onclick="pick('${gv}')">Satın al ($${UL[gv][1]})</button>`:`<p class="mt">${IC.lk} ${rq(gv)}</p>`);
 const TABS=[['v','Araç'],['e','Ekipman'],['u','Yükseltme'],['m','Harita']],tbar=`<div class="strip gtabs">${TABS.map(([k,n])=>`<button class="vt${gt==k?' on':''}" onclick="gtab('${k}')">${n}</button>`).join('')}<button class="pr" ${own&&!mlk?'':'disabled'} onclick="go(SV.v,me)">Oyna ${IC.pl}</button></div>`,vpn=`<div class="pn"><div class="vh"><button class="ib ar" onclick="gn(-1)">${IC.pv}</button><h2>${B.n}</h2><button class="ib ar" onclick="gn(1)">${IC.pl}</button></div><p class="sub">${CLS[gv]}</p><div class="vw">${vsvg(gv,'vs')}${own?'':'<div class="lkt">KİLİTLİ</div>'}</div><div class="stats">${st('Zırh',hp,hp,600)}${st('Hız',sp,sp,730)}${st('Manevra',mn,mn,15)}${st('Silah slotu',ns,ns,4)}</div>${buyb}</div>`,body=gt=='e'?`<div class="pn"><h3>EKİPMAN</h3>${eqp}</div>`:gt=='u'?`<div class="pn"><h3>YÜKSELTMELER</h3>${ups}</div>`:gt=='m'?mp:vpn;
 show(tb('menu()')+`<div class="strip vs2">${strip}</div>${tbar}<div class="gbody"${gt=='e'?' style="max-width:1100px"':''}>${body}</div>`)}



/* ===== Garaj: silah/mühimmat görseli (oyun içi çizimle aynı veriden) ===== */
function wdat(v,k){return {...WP[k],...((RB[v]||{})[k]||{})}}
function wkind(d){return !d.len?'Top / makineli mermisi':d.bm?(d.cl?'Misket bomba':d.gd?'Güdümlü bomba':'Serbest düşen bomba'):d.ms?'Güdümlü füze':'Güdümsüz roket'}
function wsvg(v,k,cls){const d=wdat(v,k),h=n=>'#'+n.toString(16).padStart(6,'0'),pt=a=>a.map(n=>+n.toFixed(2)).join(',');
 let s='<svg class="'+(cls||'')+'" viewBox="-60 -34 120 68" xmlns="http://www.w3.org/2000/svg">';
 const pg=(a,c,o)=>'<polygon points="'+pt(a)+'" fill="'+h(c)+'" stroke="#151515" stroke-width="'+(o==null?1.2:o)+'" stroke-linejoin="round"/>';
 if(!d.len){
  const f=Math.min(1.1,.75+(d.w||1)*.1),hh=10*f;
  [-17,0,17].forEach((y,i)=>{const x=10+(i-1)*-6,H=hh/2;
   s+='<g transform="translate('+x+','+y+')">'+pg([-46,-H-1,-43,-H-1,-43,H+1,-46,H+1],0x9a7a2a,1)+pg([-43,-H,-10,-H,-4,-H*.64,-4,H*.64,-10,H,-43,H],0xc9a24a,1.1)+pg([-4,-H*.64,14,-H*.64,26,0,14,H*.64,-4,H*.64],0x8a8d90,1.1)+pg([20,-H*.3,26,0,20,H*.3],0xc0392b,.6)+'<line x1="-40" y1="'+(-H*.4)+'" x2="-12" y2="'+(-H*.4)+'" stroke="#fff" stroke-opacity=".35" stroke-width="1.2"/></g>'});
  return s+'</svg>'}
 const L=d.len,sc=100/L,r=Math.min(14,Math.max(3,d.mm/2000*sc*1.5)),col=d.col||0xc9c6b6,nc=d.nc||0x8d8a7c,fc=0x8d8a7c,X=n=>n*100;
 s+='<g transform="translate(0,0)">';
 const fin=(c,sp)=>{let o='';for(const q of[-1,1])o+=pg([-50+c,q*r,-50+c*.35,q*(r+sp),-50,q*(r+sp),-50,q*r],fc,1);return o};
 const hasFin=d.fn||(!d.ms&&!d.bm);
 if(d.fn)s+=fin(X(d.fn[0]),Math.min(24,Math.max(4,d.fn[1]/L*50)));else if(hasFin)s+=fin(20,r*1.5);
 if(d.wg){const x1=X(d.wg[0]+d.wg[1]/2)-0,x0=X(d.wg[0]-d.wg[1]/2),sp=Math.min(30,Math.max(4,d.wg[2]/L*50));for(const q of[-1,1])s+=pg([x1,q*r,x0+(x1-x0)*.3,q*(r+sp),x0,q*(r+sp),x0,q*r],0x9a9a8e,1)}
 s+=pg([50,0,40,-r*.55,28,-r,-50,-r,-50,r,28,r,40,r*.55],col,1.2)+pg([50,0,40,-r*.55,34,-r*.8,34,r*.8,40,r*.55],nc,1.2);
 if(d.ms||(!d.bm))s+=pg([-50,-r*.6,-54,-r*.8,-54,r*.8,-50,r*.6],0x3a3d40,.8);
 if(d.bm)s+='<line x1="-20" y1="'+-r+'" x2="-20" y2="'+r+'" stroke="#2a2d22" stroke-opacity=".5" stroke-width="1.2"/><line x1="10" y1="'+-r+'" x2="10" y2="'+r+'" stroke="#2a2d22" stroke-opacity=".5" stroke-width="1.2"/>';
 return s+'</g></svg>'}
