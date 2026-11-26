const INPC={joy:{mode:'fixed',size:62,maxDist:1,dead:.1,knob:.4,grab:1.8,alpha:.55,sens:{heliX:1,heliY:1,jet:1},curve:{heli:1,jet:1},floatX:.42,floatY:.4},
 btn:{w:76,h:62,gap:8,hit:4},fire:{r:46,hit:6},lay:{margin:16,minPx:48,maxScale:1.5,topGap:10},ui:{w:300,h:56},
 pad:{dead:.2,aimDead:.3,aimRange:380,fire:[7,0],next:[5,15],prev:[4,14],pause:9,reload:[2]},sens:{move:1,aim:1}};
/* Dokunmatik yerleşim: ekranın gerçek (CSS px) ölçeğine göre düğme/joystick boyutu büyür; sol altta joystick, sağ altta silah düğmeleri + ATEŞ.
   Dönüş: {joy:{x,y,r,rm,grab,re,knob}|null, fire:{x,y,r}|null, b:[{x,y,w,h}], top (kontrollerin üst kenarı), promptY/hintY (kontrol üstündeki metin şeritleri)} */
function ctlLayout(s){
 const P=INPC,JC=P.joy,B=P.btn,F=P.fire,Y=P.lay,n=s.sl?s.sl.length:3,tch=s.tch?1:0,cl=flightClamp;
 let ds=1;try{const d=s.scale&&s.scale.displaySize;if(d&&d.width>0)ds=d.width/W}catch(e){}
 ds=Math.max(.15,ds);
 const key=[tch,n,ds.toFixed(3),JC.size,JC.maxDist,JC.mode,B.w,B.h,B.gap,F.r,Y.margin,Y.minPx,Y.maxScale].join();
 if(s.L&&s.L.key===key)return s.L;
 const L={key,tch,ds,n,b:[],fire:null,joy:null,bs:1,rows:1};
 if(!tch){for(let i=0;i<n;i++)L.b.push({x:W-82-(n-1-i)*84,y:BY,w:76,h:62});L.rld={x:W-82-(n-1)*84-38-34,y:BY,r:28};L.top=BY-31;L.promptY=H-34;L.hintY=H-136;L.legacy=1;return s.L=L}
 const mp=Y.minPx/ds,m=Y.margin,bs=cl(mp/B.h,1,Y.maxScale),bw=B.w*bs,bh=B.h*bs,g=B.gap,
  R=cl(Math.max(JC.size,mp*.9),20,H*.24),Re=R*Math.max(1,JC.maxDist),fr=cl(Math.max(F.r,mp*.75),20,H*.2);
 L.bs=bs;L.joy={x:m+Re,y:H-m-Re,r:R,rm:R*JC.maxDist,grab:R*JC.grab,re:Re,knob:R*JC.knob};
 L.fire={x:W-m-fr,y:H-m-fr,r:fr};{const rr=cl(fr*.55,18,fr);L.rld={x:L.fire.x,y:L.fire.y-fr-g-rr,r:rr}}
 const re=L.fire.x-fr-g*1.5,lim=L.joy.x+Re+10,x0=c=>re-c*bw-(c-1)*g;
 let cols=n;while(cols>1&&x0(cols)<lim)cols--;
 const rows=Math.ceil(n/cols);L.rows=rows;
 for(let i=0;i<n;i++){const j=n-1-i,c=j%cols,r=Math.floor(j/cols);L.b.push({x:re-bw/2-c*(bw+g),y:H-m-bh/2-r*(bh+g),w:bw,h:bh})}
 L.top=H-m-Math.max(2*Re,2*fr,rows*bh+(rows-1)*g);L.promptY=L.top-Y.topGap-28;L.hintY=L.promptY-36;
 return s.L=L}
function ctlInit(s){
 s.cs={move:{x:0,y:0},aim:{ox:0,oy:0,wx:0,wy:0,on:0,src:''},fire:-1,weapon:0,sens:{move:INPC.sens.move,aim:INPC.sens.aim},dev:s.tch?'touch':'kbd',joy:null};s.ct={};s.pb={};
 const h=()=>{for(const id in s.ct)s.ct[id].r='dead'},vh=()=>{if(document.hidden)h()};
 addEventListener('blur',h);document.addEventListener('visibilitychange',vh);
 s.events.once('shutdown',()=>{removeEventListener('blur',h);document.removeEventListener('visibilitychange',vh)})}
function ctlPoll(s){
 const P=INPC,cs=s.cs,ip=s.input,k=s.k,p=s.p,n=s.sl.length,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 let rq=0,mx=(k.D.isDown||k.RIGHT.isDown?1:0)-(k.A.isDown||k.LEFT.isDown?1:0),my=(k.S.isDown||k.DOWN.isDown?1:0)-(k.W.isDown||k.UP.isDown?1:0),fire=-1;
 if(mx||my)cs.dev='kbd';
 s.joy=null;s.an=0;cs.joy=null;cs.aim.src='';
 const ptrs=ip.manager.pointers;
 if(ptrs.some(q=>q.isDown&&q.wasTouch))s.tch=1;
 const L=ctlLayout(s),JC=P.joy;
 for(const id in s.ct){const q=ptrs.find(z=>String(z.id)===id);if(!q||!q.isDown||!q.wasTouch)delete s.ct[id]} /* kalkan parmakların rolü hemen silinir */
 /* parmağın ilk bastığı noktaya göre rol: ui > silah düğmesi > ATEŞ > joystick > nişan (joystick tek parmak; ikinci parmak joystick bölgesinde ise yok sayılır) */
 const roleFor=(dx,dy,joyOwned)=>{
  if(dy<P.ui.h&&dx>W-P.ui.w)return{r:'ui'};
  if(L.rld&&Math.hypot(dx-L.rld.x,dy-L.rld.y)<=L.rld.r+P.fire.hit)return{r:'rld'};
  if(!L.legacy){
   let bi=-1,bd=1e9;L.b.forEach((b,i)=>{if(Math.abs(dx-b.x)<=b.w/2+P.btn.hit&&Math.abs(dy-b.y)<=b.h/2+P.btn.hit){const d=Math.hypot(dx-b.x,dy-b.y);if(d<bd){bd=d;bi=i}}});
   if(bi>=0){s.cur=bi;return{r:'fire',i:bi}}
   if(L.fire&&Math.hypot(dx-L.fire.x,dy-L.fire.y)<=L.fire.r+P.fire.hit)return{r:'fire',i:-1};
   if(L.joy){const jl=L.joy;
    if(JC.mode==='float'){if(dx<W*JC.floatX&&dy>H*(1-JC.floatY))return joyOwned?{r:'dead'}:{r:'joy',bx:Math.max(jl.re+P.lay.margin,Math.min(W*JC.floatX,dx)),by:Math.max(H*(1-JC.floatY),Math.min(H-P.lay.margin-jl.re,dy))}}
    else if(Math.hypot(dx-jl.x,dy-jl.y)<=jl.grab)return joyOwned?{r:'dead'}:{r:'joy',bx:jl.x,by:jl.y}}
   return{r:'aim'}}
  /* eski (masaüstü dokunmatik ekran) yerleşim: eski mantık */
  let bi=-1;s.sl.forEach((_,i)=>{if(Math.hypot(dx-s.bx(i),dy-BY)<46)bi=i});
  if(bi>=0){s.cur=bi;return{r:'fire',i:bi}}
  return{r:'aim'}};
 ptrs.forEach(q=>{if(!q.isDown||!q.wasTouch)return;s.tch=1;cs.dev='touch';
  let r=s.ct[q.id];
  if(!r||r.dt!==q.downTime){let joyOwned=0;for(const id in s.ct)if(s.ct[id].r==='joy'&&String(q.id)!==id)joyOwned=1;
   r=roleFor(q.downX,q.downY,joyOwned);r.dt=q.downTime;s.ct[q.id]=r;if(r.r==='rld')rq=1}
  if(r.r==='joy'){const bx=r.bx,by=r.by,dx=q.x-bx,dy=q.y-by,m=Math.hypot(dx,dy),Rm=Math.max(1,L.joy?L.joy.rm:55),u0=Math.min(1,m/Rm),dz=Math.max(0,Math.min(.9,JC.dead)),u=u0<=dz?0:(u0-dz)/(1-dz);
   if(u>0){const cx=dx/m,cy=dy/m;
    if(s.vk==='heli'){const f=(v,k)=>Math.max(-1,Math.min(1,Math.sign(v)*Math.pow(Math.abs(v),JC.curve.heli)*k));mx=f(cx*u,JC.sens.heliX);my=f(cy*u,JC.sens.heliY)} /* yatay=gövde eğimi, dikey=kolektif (hphys) */
    else{const g=Math.max(0,Math.min(1,Math.pow(u,JC.curve.jet)*JC.sens.jet));mx=cx*g;my=cy*g} /* uçak: yön=burun yönü, büyüklük=gaz (jphys) */}
   s.joy=cs.joy=[bx,by,q.x,q.y]}
  else if(r.r==='fire')fire=r.i>=0?r.i:s.cur;
  else if(r.r==='aim'){s.aim.ox=s.wx(q.x)-p.x;s.aim.oy=s.wy(q.y)-p.y;s.an=1;cs.aim.src='touch'}});
 const m=ip.mousePointer;if(m&&(m.x!==s.lmx||m.y!==s.lmy)){s.lmx=m.x;s.lmy=m.y;s.gpa=0}
 if(m&&!s.tch){if(!s.gpa){s.aim.ox=s.wx(m.x)-p.x;s.aim.oy=s.wy(m.y)-p.y;cs.aim.src='mouse'}if(m.leftButtonDown()&&!(m.y<P.ui.h&&m.x>W-P.ui.w)){fire=s.cur;cs.dev='mouse'}}
 if(Phaser.Input.Keyboard.JustDown(k.R))rq=1;
 ['ONE','TWO','THREE','FOUR'].forEach((nm,i)=>{if(Phaser.Input.Keyboard.JustDown(k[nm])&&i<n)s.cur=i});
 const gp=GPD();
 if(gp){const dz=v=>Math.abs(v)<P.pad.dead?0:v,Bt=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed),lx=dz(gp.axes[0]||0),ly=dz(gp.axes[1]||0),rx=gp.axes[2]||0,ry=gp.axes[3]||0,
  ed=i=>{const d=Bt(i),r=d&&!s.pb[i];s.pb[i]=d;return r},any=a=>a.map(ed).some(Boolean),fb=P.pad.fire.some(Bt);
  if(lx||ly){mx=lx;my=ly;cs.dev='pad'}
  if(Math.hypot(rx,ry)>P.pad.aimDead){s.aim.ox=rx*P.pad.aimRange*cs.sens.aim;s.aim.oy=ry*P.pad.aimRange*cs.sens.aim;s.gpa=1;s.an=1;cs.aim.src='pad';cs.dev='pad'}
  if(s.vk!='heli'&&(lx||ly||fb))s.gpa=1;
  if(fb){fire=s.cur;cs.dev='pad'}
  if(any(P.pad.reload))rq=1;
  if(any(P.pad.next))s.cur=(s.cur+1)%n;if(any(P.pad.prev))s.cur=(s.cur+n-1)%n;
  if(ed(P.pad.pause)){window._sp=1;pauseG()}}
 cs.move.x=cl(mx*cs.sens.move,-1,1);cs.move.y=cl(my*cs.sens.move,-1,1);cs.fire=fire;cs.reload=rq;cs.weapon=s.cur;cs.aim.on=s.an;
 cs.aim.ox=s.aim.ox;cs.aim.oy=s.aim.oy;cs.aim.wx=p.x+s.aim.ox;cs.aim.wy=p.y+s.aim.oy;return cs}
const AM={heli:{rkt:14,hf:4},cobra:{m230:750,rkt:28,hf:8},hind:{gun:1470,s8:40,hf:4},apache:{m230:1200,rkt:38,hf:16},su25:{vul:250,s13:10,bomb:4},ka52:{a42:460,s8:40,hf:12,rkt:38},a10:{gau:1174,zuni:16,bomb:6,mav:6},jet:{vul:511,bomb:4,mav:4}};
