/* Oyun akışı (başlat/duraklat/bitir), başarımlar, satın alma. Son satır menu() oyunu açar -> EN SON yüklenmeli. */
function endS(){if(!paused)return;paused=0;const s=game.scene.getScene('p');game.scene.resume('p');if(AC)AC.resume();s.end=3;fin(2)}
const GPD=()=>{if(window._gpx)return null;try{return(navigator.getGamepads?[...navigator.getGamepads()]:[]).find(x=>x&&x.connected)}catch(e){window._gpx=1;return null}};
setInterval(()=>{const g=GPD(),d=!!(g&&g.buttons[9]&&g.buttons[9].pressed);if(paused&&d&&!window._sp)resume();window._sp=d},100);
function pauseG(){if(paused||!game||!game.scene.isActive('p'))return;const sc=game.scene.getScene('p');if(!sc||sc.end)return;paused=1;game.scene.pause('p');save();if(AC)AC.suspend();pmenu()}


function resume(){if(!paused)return;paused=0;ov.style.display='none';game.scene.resume('p');if(AC)AC.resume()}
function quit(f){if(game)game.scene.stop('p');paused=0;f()}
addEventListener('keydown',e=>{if(e.repeat||!(e.key=='Escape'||e.key=='p'||e.key=='P'))return;paused?resume():pauseG()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseG()});
function go(v,m){paused=0;lastV=v;lastM=m||'d';SV.lv=lastV;SV.lm=lastM;save();ov.style.display='none';
 if(!game){game=new Phaser.Game({banner:false,type:Phaser.AUTO,fps:{target:60,limit:60},render:{antialiasGL:false},parent:'g',width:W*K,height:H*K,callbacks:{postBoot:g=>{if(K<=1)return;const sm=g.scale,im=g.input;if(sm.transformX){const a=sm.transformX.bind(sm),b=sm.transformY.bind(sm);sm.transformX=x=>a(x)/K;sm.transformY=y=>b(y)/K}else{const t=im.transformPointer;im.transformPointer=function(q,a,b,m){t.call(this,q,a,b,m);q.position.x/=K;q.position.y/=K}}}},backgroundColor:'#1d211a',scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},input:{activePointers:3},scene:[]});game.scene.add('p',Play,true,{v,m:lastM})}
 else{game.scene.stop('p');game.scene.start('p',{v,m:lastM})}}
function fin(k){if(!k)SFX.play('mission_failed',1);const s=game.scene.getScene('p'),e=lastM,nb=s.sc>(SV.bs[e]||0);if(nb)SV.bs[e]=s.sc;if(s.nc>(SV.bm[e]||0))SV.bm[e]=s.nc;chk({nr:s.nc,me:e,mx:s.mx||0});save();
const pd=s.pd||0,bn=s.bon||0,tt=pd+bn;let ri=0;
const RW=(l,v,to,c,pre)=>'<div class="rr'+(c?' '+c:'')+'" style="--i:'+(ri++)+'"><span>'+l+'</span><b'+(to!=null?' data-to="'+to+'" data-pre="'+(pre||'')+'"':'')+'>'+(to!=null?(pre||'')+'0':v)+'</b></div>';
const x='<p class="rt">'+EN[e]+'</p>'+RW('Skor',0,s.sc)+(nb?'<div class="nr" style="--i:'+(ri++)+'">YENİ REKOR</div>':'')+RW('Tamamlanan görev',0,s.nc)+RW('Mesafe',DF(s.dm||0))+'<div class="rs" style="--i:'+(ri++)+'"></div>'+RW('Hedef ödülleri',0,pd,'m','$')+(bn>0?RW('Bonus hedef',0,bn,'m','$'):'')+RW('Toplam kazanç (kaydedildi)',0,tt,'tot','$'),bd=(ri*.28+.7).toFixed(2);
show(vsvg(lastV,'hg')+'<h1 class="ttl sm">'+(k?'Sortie bitti':'Araç düştü')+'</h1><div class="res fz" onclick="cu(1)">'+x+'</div><div class="mm" style="--bd:'+bd+'s"><button class="pr" onclick="go(lastV,lastM)">Tekrar oyna</button><button onclick="garage(SV.v)">Garaj / Haritalar</button></div>','hangar');cu()}
function cu(skip){const r=document.querySelector('.res.fz');if(!r)return;const bs=r.querySelectorAll('[data-to]');if(skip){r._k=1;r.classList.add('sk');bs.forEach(b=>b.textContent=b.dataset.pre+b.dataset.to);if(!r._mg&&bs.length&&+bs[bs.length-1].dataset.to>0){r._mg=1;SFX.play('money_gain',1)}return}
 const t0=performance.now();r._k=0;bs.forEach(b=>{const to=+b.dataset.to,pre=b.dataset.pre,dl=(parseFloat(b.parentNode.style.getPropertyValue('--i'))||0)*280+300;if(b.parentNode.classList.contains('tot')&&to>0)setTimeout(()=>{if(!r._k&&!r._mg&&b.isConnected){r._mg=1;SFX.play('money_gain',1)}},dl);
  const st=ts=>{if(r._k||!b.isConnected)return;const t=ts-t0-dl;if(t<0){requestAnimationFrame(st);return}const q=Math.min(1,t/750);b.textContent=pre+Math.round(to*(1-Math.pow(1-q,3)));if(q<1)requestAnimationFrame(st)};requestAnimationFrame(st)})}
const ACH=[['a1','İlk görev',200,c=>!!c.mc],['a5','Bonus hedef tamamla',200,c=>!!c.bo],['a6','Pilot (toplam 15 görev)',200,()=>TS()>=15],['a7','Usta pilot (toplam 30 görev)',300,()=>TS()>=30],['a8','Zincirleme patlama (5 hedef)',200,c=>(c.mx||0)>=5],['a9','Dokunulmaz (hasarsız görev)',300,c=>!!c.f],['a10','Yeni üye: Cobra',200,()=>!!SV.cb],['a11','Jet çağı: F-16',200,()=>!!SV.jb],['a12','Tam güç (bir yükseltme maks)',300,()=>Object.values(SV.uu).some(u=>u.some(l=>l>=10))],['a13','Cephanelik (3 yeni silah)',200,()=>SV.wo.length>=7],['a14','Açık denize çıkış',200,()=>UNL('o')],['a15','Zengin (10000 kazanç)',300,()=>SV.te>=10000],['a16','Tam cephanelik ('+AWL.length+' silah)',400,()=>AWL.every(k=>SV.wo.includes(k))],['a17','Tam filo (8 araç)',400,()=>!!(SV.cb&&SV.jb&&SV.kb&&SV.ab&&SV.hb&&SV.pb&&SV.sb)],['a19','Zincir ustası (8 hedef)',300,c=>(c.mx||0)>=8]];
function toast(t,ic){const d=document.createElement('div');d.className='ts';d.innerHTML=(ic?IC[ic]:'')+'<span></span>';d.lastChild.textContent=t;d.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:'+(12+document.querySelectorAll('.ts').length*46)+'px;z-index:20;display:flex;align-items:center;gap:8px;background:linear-gradient(#5e5e5e,#444);color:#fff;text-shadow:var(--o1);font-family:Russo One,Rubik,sans-serif;border-radius:3px;box-shadow:inset 0 0 0 2px #9b9b9b,0 3px 0 rgba(0,0,0,.45);padding:10px 18px;font-size:16px;border:3px solid #1c1c1c;pointer-events:none';document.body.appendChild(d);setTimeout(()=>d.remove(),3500)}
function chk(c){c=c||{};let n=0;ACH.forEach(a=>{if(!SV.ac[a[0]]&&a[3](c)){SV.ac[a[0]]=1;SV.m+=a[2];n++;toast(a[1]+'  +'+a[2],'tr')}});if(n){SFX.play('money_gain',1);save()}}


function pick(k){if(!OW(k)){if(CAN(k)){SFX.play('unlock_vehicle',1);SV.m-=UL[k][1];SV[UL[k][2]]=1}else return}SV.v=k;chk();save();garage()}
function eq(k,j){j=j||2;if(!SV.wo.includes(k)){if(WP[k].e&&!UNL(WP[k].e))return;if(SV.m>=WP[k].p){SFX.play('ui_buy',1);SV.m-=WP[k].p;SV.wo.push(k)}else return}{let a=SV.lo[SV.v];a=Array.isArray(a)?a.slice():a?[a]:[];a[j-2]=k;SV.lo[SV.v]=a}eqo=null;chk();save();garage(gv,1)}
function buy(i){const l=UQ()[i],c=cost(l);if(l<10&&SV.m>=c){SFX.play('ui_buy',1);SV.m-=c;UQ()[i]=l+1;chk();save();garage()}}
menu();
