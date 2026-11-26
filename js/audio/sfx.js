/* Ses motoru: SFX (Web Audio). Veri: sfx-data-*.js (SFXD) */
const SFX=(()=>{
 let dpv={},ctx,master,buf={},loops={},voices={},last={e:-1e9},lp={},cc=[],lastC=-1e9,lastU=-1e9;
 const SFXN={"explosion_small":0.672,"explosion_medium":0.62,"explosion_large":1.02,"explosion_huge":1.409,"fuel_fireball":0.43,"warship_explosion":1.078,"building_collapse":0.997,"impact_ground":0.927,"water_splash":0.665,"autocannon_shot":1.073,"rocket_small":0.492,"rocket_big":0.45,"missile_launch":2.184,"cruise_launch":0.912,"flechette":0.852,"bomb_drop":1.103,"minigun_loop":0.824,"vulcan_loop":0.499,"gau8_loop":0.315,"missile_flight_loop":0.896,"reload":0.387,"weapon_switch":0.56,"empty_click":0.453,"cluster_open":0.541,"lock_tone":0.17,"jet_engine":0.328,"rotor_light":1.82,"rotor_heavy":0.956,"alarm_lowhp":2.487,"missile_warning":2.046,"ciws_burst":0.835,"fpv_drone_loop":4.855,"grad_volley":0.839,"manpads_launch":0.382,"mg_shot":4.779,"naval_gun":0.974,"rifle_shot":1.783,"s300_launch":0.707,"shahed_loop":1.952,"shilka_shot":0.691,"tank_cannon":0.65,"ui_click":0.654,"ui_buy":1.985,"hint_popup":0.138,"money_gain":1.773,"unlock_vehicle":0.805,"mission_complete":1.032,"mission_failed":1.602},SFXV={"autocannon_shot":0.5,"rocket_small":0.5,"rocket_big":0.55,"missile_launch":0.6,"cruise_launch":0.65,"flechette":0.55,"bomb_drop":0.55,"minigun_loop":0.5,"vulcan_loop":0.5,"gau8_loop":0.55,"missile_flight_loop":0.3,"reload":0.6,"weapon_switch":0.6,"lock_tone":0.5,"cluster_open":0.6,"empty_click":0.6,"explosion_small":0.6,"explosion_medium":0.75,"explosion_large":0.85,"explosion_huge":0.95,"fuel_fireball":0.9,"warship_explosion":0.95,"building_collapse":0.8,"impact_ground":0.85,"water_splash":0.55,"jet_engine":0.3,"rotor_light":0.4,"rotor_heavy":0.4,"alarm_lowhp":0.4,"missile_warning":0.4,"ciws_burst":1,"fpv_drone_loop":1,"grad_volley":1,"manpads_launch":1,"mg_shot":1,"naval_gun":1,"rifle_shot":1,"s300_launch":1,"shahed_loop":1,"shilka_shot":1,"tank_cannon":1,"ui_click":1,"ui_buy":1,"hint_popup":1,"money_gain":1,"unlock_vehicle":1,"mission_complete":1,"mission_failed":1},EG=(n,v)=>(SFXN[n]||1)*v/(SFXV[n]||1);
 const GAP={ui_click:40,hint_popup:300,rifle_shot:40,mg_shot:55,shilka_shot:70,tank_cannon:80,naval_gun:100,ciws_burst:250,grad_volley:800,manpads_launch:150,s300_launch:200,impact_ground:350,explosion_small:45,explosion_medium:60,explosion_large:80,explosion_huge:120,water_splash:120};
 const MAP={gun:['L','minigun_loop',.5],vul:['L','vulcan_loop',.5],gau:['L','gau8_loop',.55],
  m230:['S','autocannon_shot',.5,1],a42:['S','autocannon_shot',.5,.88],
  rkt:['S','rocket_small',.5,1],s8:['S','rocket_small',.45,1.12],zuni:['S','rocket_big',.55,.94],s13:['S','rocket_big',.55,1.06],
  hf:['S','missile_launch',.6,1],ataka:['S','missile_launch',.6,.9],mav:['S','missile_launch',.6,1.06],kh25:['S','missile_launch',.6,.84],apkws:['S','missile_launch',.5,1.14],
  jassm:['S','cruise_launch',.65,1],flech:['S','flechette',.55,1],
  bomb:['S','bomb_drop',.55,1],mk84:['S','bomb_drop',.6,.86],fab500:['S','bomb_drop',.6,.8],gbu12:['S','bomb_drop',.55,.94],odab:['S','bomb_drop',.6,.74],cbu97:['S','bomb_drop',.5,1.12]};
 const VOL={reload:.6,weapon_switch:.6,lock_tone:.5,cluster_open:.6,empty_click:.6};
 /* Perde ayarı: JIT=ses başına rastgele perde oynaması (±oran; 0=sabit), VC=eşzamanlı ses sınırı, SPIN=döner namlu [başlangıç hızı, ivmelenme sn], RT=silaha özel taban perde (MAP 4. eleman) */
 const JIT={ui_click:0,ui_buy:0,money_gain:0,unlock_vehicle:0,mission_complete:0,mission_failed:0,hint_popup:0,alarm_lowhp:0,missile_warning:0,lock_tone:0,reload:.03,weapon_switch:.03,empty_click:.02,cluster_open:.03,
  autocannon_shot:.07,rocket_small:.06,rocket_big:.05,missile_launch:.04,cruise_launch:.03,flechette:.05,bomb_drop:.04,mg_shot:.07,rifle_shot:.08,shilka_shot:.06,tank_cannon:.05,naval_gun:.04,ciws_burst:.04,grad_volley:.03,manpads_launch:.04,s300_launch:.03,
  explosion_small:.05,explosion_medium:.05,explosion_large:.04,explosion_huge:.03,fuel_fireball:.05,warship_explosion:.04,building_collapse:.05,impact_ground:.07,water_splash:.06},
  VC={autocannon_shot:10,rocket_small:10,mg_shot:8,rifle_shot:8},lastJ={},
  SPIN={minigun_loop:[.6,.28],vulcan_loop:[.55,.22],gau8_loop:[.6,.35]};
 function jit(n){const a=JIT[n]!=null?JIT[n]:.03;if(!a)return 1;let r=(Math.random()*2-1)*a;const l=lastJ[n]||0;if(Math.abs(r-l)<a*.35)r=Math.max(-a,Math.min(a,l>0?l-a*.9:l+a*.9));lastJ[n]=r;return 1+r}
 const muted=()=>{try{return !!SV.mu}catch(e){return false}};
 function init(){
  if(ctx){if(ctx.state!=='running')ctx.resume().catch(()=>{});return}
  const AX=window.AudioContext||window.webkitAudioContext;if(!AX)return;
  try{ctx=new AX()}catch(e){return}
  master=ctx.createGain();master.gain.value=.85;const cmp=ctx.createDynamicsCompressor();cmp.threshold.value=-16;cmp.knee.value=10;cmp.ratio.value=6;cmp.attack.value=.004;cmp.release.value=.25;master.connect(cmp);cmp.connect(ctx.destination);
  Object.keys(SFXD).forEach(n=>{
   const b=atob(SFXD[n]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
   try{const p=ctx.decodeAudioData(u.buffer,a=>{buf[n]=a},()=>{});if(p&&p.catch)p.catch(()=>{})}catch(e){}
  });
  setInterval(tick,60);
 }
 function play(n,vol,rate,dist){
  if(!ctx||!buf[n]||muted())return;
  const tn=performance.now(),gp=GAP[n];if(gp){if(tn-(lp[n]||-1e9)<gp)return;lp[n]=tn}
  if(n=='ui_buy'||n=='unlock_vehicle')lastU=tn;
  const v=voices[n]||(voices[n]=[]);
  while(v.length>=(VC[n]||6)){const o=v.shift();try{o.g.gain.setTargetAtTime(0,ctx.currentTime,.03);o.s.stop(ctx.currentTime+.1)}catch(e){}}
  const s=ctx.createBufferSource(),g=ctx.createGain();
  s.buffer=buf[n];s.playbackRate.value=(rate||1)*jit(n);g.gain.value=EG(n,vol!=null?vol:(VOL[n]!=null?VOL[n]:1));
  if(dist>480){const fl=ctx.createBiquadFilter(),q=Math.min(1,dist/3200);fl.type='lowpass';fl.frequency.value=16000*Math.pow(.16,q);s.connect(fl);fl.connect(g)}else s.connect(g);
  g.connect(master);
  const o={s,g};v.push(o);s.onended=()=>{const i=v.indexOf(o);if(i>=0)v.splice(i,1)};
  s.start();
 }
 function loop(n,vol,rate){
  const now=performance.now(),l=loops[n];
  if(l){l.t=now;if(ctx)try{if(rate)l.s.playbackRate.setTargetAtTime(rate,ctx.currentTime,SPIN[n]?.05:.15);if(vol!=null&&Math.abs(vol-(l.v==null?vol:l.v))>.005){l.v=vol;l.g.gain.setTargetAtTime(EG(n,vol),ctx.currentTime,.12)}}catch(e){}return}
  if(!ctx||!buf[n]||muted())return;
  const s=ctx.createBufferSource(),g=ctx.createGain(),t=ctx.currentTime;
  s.buffer=buf[n];s.loop=true;if(rate)s.playbackRate.value=rate;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(EG(n,vol),t+.03);
  s.connect(g);g.connect(master);s.start();
  loops[n]={s,g,t:now,v:vol,t0:now};
 }
 function stopLoop(n){
  const l=loops[n];if(!l)return;delete loops[n];
  const sp=SPIN[n];if(sp&&!document.hidden){try{const t=ctx.currentTime,d=sp[1]*1.1,r0=l.s.playbackRate.value;l.s.playbackRate.cancelScheduledValues(t);l.s.playbackRate.setValueAtTime(r0,t);l.s.playbackRate.linearRampToValueAtTime(sp[0]*.8,t+d);l.g.gain.cancelScheduledValues(t);l.g.gain.setValueAtTime(l.g.gain.value,t);l.g.gain.linearRampToValueAtTime(0,t+d);l.s.stop(t+d+.03)}catch(e){}return}
  try{const t=ctx.currentTime;l.g.gain.cancelScheduledValues(t);l.g.gain.setValueAtTime(l.g.gain.value,t);l.g.gain.linearRampToValueAtTime(0,t+.06);l.s.stop(t+.08)}catch(e){}
 }
 function tick(){const now=performance.now();for(const n in loops)if(now-loops[n].t>170)stopLoop(n)}
 ['pointerdown','mousedown','touchstart','keydown'].forEach(e=>addEventListener(e,init,{passive:true}));
 document.addEventListener('visibilitychange',()=>{if(document.hidden)Object.keys(loops).forEach(stopLoop)});
 document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest||!t.closest('#ov')||t.closest('.res'))return;if(!t.closest('button,[onclick]'))return;setTimeout(()=>{if(!SFX.recent())play('ui_click',1)},0)},true);
 return{
  play,
  shot(d){const m=MAP[d.sfk];if(!m)return;if(m[0]=='L'){const sp=SPIN[m[1]],l=loops[m[1]],age=l?(performance.now()-l.t0)/1000:0;loop(m[1],m[2],sp?sp[0]+(1-sp[0])*Math.min(1,age/sp[1]):0)}else play(m[1],m[2],m[3])},
  empty(){const t=performance.now();if(t-last.e<350)return;last.e=t;play('empty_click')},
  flight(){loop('missile_flight_loop',.3)},
  veh(s){const p=s.p,V=s.V,sp=Math.min(1,Math.hypot(p.vx,p.vy)/V.spd);
   if(s.vk=='jet')loop('jet_engine',.3,.9+sp*.25);
   else loop(s.vid=='hind'||s.vid=='apache'||s.vid=='ka52'?'rotor_heavy':'rotor_light',.4,(.93+sp*.12)*(1+Math.max(-.03,Math.min(.03,-p.vy/V.spd*.05)))*(p.hp<V.hp*.3?.94:1));
   const mw=s.eb.some(m=>(m.hm||m.bt)&&Math.hypot(m.x-p.x,m.y-p.y)<1100);
   const low=p.hp<V.hp*.25;if(low&&p.lw==null)p.lw=s.tm;
   if(mw)loop('missile_warning',.4);else if(low){const el=s.tm-p.lw,f=el<3?1:el<10?(10-el)/7:0;if(f>0)loop('alarm_lowhp',.4*f)}},
  recent(){return performance.now()-lastU<200},
  at(n,s,x,y,rel,rate){let d=0;try{d=Math.hypot(s.p.x-x,s.p.y-y)}catch(e){}play(n,(SFXV[n]||1)*Math.max(.3,1-d/3200)*(rel||1),rate,d)},
  foes(s){const p=s.p,nw=performance.now(),dpl=(k,d)=>{const q=dpv[k];dpv[k]={d,t:nw};if(!q||nw-q.t>200||nw-q.t<1)return 1;return 1+Math.max(-.045,Math.min(.045,(q.d-d)/((nw-q.t)/1000)/12000))};let dd=1e9,sh=1e9;
   for(const e of s.en){if(e.dead)continue;if(e.t=='drone'){const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<dd)dd=d}else if(e.t=='shahed'){const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<sh)sh=d}}
   if(dd<1500){const a=Math.pow(1-dd/1500,1.5),dp=dpl('d',dd);if(a>.02)loop('fpv_drone_loop',a,(.95+.1*a)*dp)}else dpv.d=null;
   if(sh<2200){const a=Math.pow(1-sh/2200,1.5),dp=dpl('s',sh);if(a>.02)loop('shahed_loop',a,(.94+.12*a)*dp)}else dpv.s=null},
  dv(s,x,y){try{return Math.max(.3,1-Math.hypot(s.p.x-x,s.p.y-y)/3200)}catch(e){return 1}},
  boom(r,o,pd,wet){const f=Math.max(.3,1-pd/3200),dm=1-.05*Math.min(1,pd/3200),X=(n,v,r0,r1,hi,lo)=>play(n,v*f,(hi+(lo-hi)*Math.max(0,Math.min(1,(r-r0)/(r1-r0))))*dm,pd);
   if(o&&o.tb)play('fuel_fireball',.9*f,dm,pd);
   else if(r<30)X('explosion_small',.6,0,30,1.18,.98);
   else if(r<75)X('explosion_medium',.75,30,75,1.08,.92);
   else if(r<125)X('explosion_large',.85,75,125,1.06,.9);
   else X('explosion_huge',.95,125,540,.95,.78);
   if(wet)play('water_splash',.55*f,1,pd)},
  collapse(){const t=performance.now();cc=cc.filter(x=>t-x<500);cc.push(t);if(cc.length>=4&&t-lastC>3000){lastC=t;play('building_collapse',.8)}}
 };
})();
