'use strict';
/* Play: birim çizimleri (d* metotları) */
Object.assign(Play.prototype,{
dH(f,ax,ay){const s=this,g=s.g,p=s.p,x=p.x,y=p.y,al=Math.max(.15,1-(GH(x)-y)/420),_t=(s.tl=p.pt||0);const co=Math.cos(s.tl),si=Math.sin(s.tl),PS=(HLS[s.vid]||HLS.heli).ps,T=(px,py)=>[x+PS*(px*f*co-py*si),y+PS*(px*f*si+py*co)],P=(a,c,o)=>{const q=[];for(let i=0;i<a.length;i+=2){const lx=a[i]*f*PS,ly=a[i+1]*PS;q.push(lx*co-ly*si,lx*si+ly*co)}FP(g,x,y,1,q,c,o)};
 g.fillStyle(0,.25*al).fillEllipse(x,GH(x)+3,(80*al+20)*PS,6*PS);
 if(HLD[s.vid]){HLdraw(s,f,x,y,co,si,PS,T,ax,ay);return}
 if(s.vid=='cobra'){P([-12,-4,-64,-3,-64,1,-12,4],0x3b4030);P([-54,-3,-66,-19,-59,-19,-47,-3],0x4a5237);P(RC(-58,-1,-46,1),0x2d3225);
 P([36,5,29,-3,14,-7,-6,-8,-16,-4,-16,7,10,9,26,8],0x4a5237);P([29,-3,14,-7,-6,-8,-16,-4,-4,-4,12,-4],0x5f6947);P([-16,7,10,9,26,8,12,5,-12,4],0x2c3124);
 P([-14,-8,-10,-15,2,-15,4,-8],0x262a1e);P([30,3,26,-3,17,-6,13,-6,15,2],0x587c8b,.9);P([8,-6,5,-12,-5,-12,-8,-6],0x587c8b,.9);P([5,-6,3,-10,-2,-10],0xcfe4ea,.45);
 P(RC(-6,6,6,8),0x30352a);P(RC(-10,8,10,13),0x5a5d4a);P(RC(-8,10,8,11),0xf2a900,.6);P([10,8,13,10.5,10,13],0x2d3225)}else if(s.vid=='hind'){P([-18,-5,-66,-3,-66,1,-18,6],0x3b432c);P([-56,-3,-70,-20,-62,-20,-48,-3],0x4a5439);P(RC(-62,-1,-48,1),0x2d3225);
P([44,6,38,-1,28,-6,10,-10,-10,-12,-22,-9,-24,2,-14,11,16,12,34,11],0x4f5a3a);P([28,-6,10,-10,-10,-12,-22,-9,-8,-6,12,-6],0x65724a);P([-24,2,-14,11,16,12,34,11,14,8,-14,6],0x2c3124);
P([40,4,36,-2,29,-5,25,-5,26,3],0x587c8b,.9);P([20,-6,15,-12,6,-12,4,-6],0x587c8b,.9);P([15,-7,11,-11,8,-11],0xcfe4ea,.4);P([-14,-12,-12,-18,2,-18,6,-12],0x262a1e);
P([-6,3,-16,7,2,9,12,5],0x3b432c);P(RC(-14,8,-2,11),0x2d3225);P(RC(-8,6,6,7),0xf2a900,.55)}else if(s.vid=='apache'){P([-12,-4,-66,-3,-66,1,-12,5],0x353b2e);P([-56,-3,-68,-22,-60,-22,-48,-3],0x40473a);P(RC(-64,-1,-50,1),0x2a2e23);
P([34,7,26,-2,12,-8,-8,-10,-18,-6,-18,6,-6,11,14,11,28,10],0x424a38);P([26,-2,12,-8,-8,-10,-18,-6,-6,-5,10,-4],0x575f48);P([-18,6,-6,11,14,11,28,10,12,6,-10,5],0x282c22);
P([28,5,24,-3,17,-6,14,-6,16,3],0x587c8b,.9);P([10,-7,7,-13,-3,-13,-6,-7],0x587c8b,.9);P([7,-8,4,-12,0,-12],0xcfe4ea,.4);P([34,7,38,5,38,9,34,10],0x262a1e);
P([-2,3,-12,6,2,7,12,4],0x353b2e);P(RC(-8,7,8,10),0x2a2e23);P(RC(-6,5,4,6),0xf2a900,.55)}else if(s.vid=='ka52'){KB.forEach(([pt,c,a])=>P(pt,c,a))}else{
P([-12,-3,-64,-3,-64,2,-12,6],0x363c2b);P([-56,-3,-68,-20,-61,-20,-49,-3],0x424931);P([-52,0,-65,-1,-65,3,-52,3],0x2d3225);
 P([27,5,23,-6,10,-12,-6,-13,-18,-9,-20,2,-10,10,14,10],0x4a5237);P([23,-6,10,-12,-6,-13,-18,-9,-9,-6,9,-8],0x5f6947);P([-20,2,-10,10,14,10,27,5,12,4,-12,3],0x2c3124);
 P([0,10,14,10,14,14,0,14],0x30352a);
 P([25,4,22,-5,13,-10,4,-10,5,2],0x587c8b,.9);P([20,-4,13,-9,8,-9,13,-3],0xcfe4ea,.45);
 P([-6,-13,-12,-18,-3,-18,2,-13],0x262a1e);P(RC(-2,-20,2,-17),0x1e2018);}
 g.lineStyle(2.5*PS,0x1b1d15);[[-16,16,18,16],[-8,9,-10,16],[10,9,12,16],[18,16,23,12]].forEach(([a,b,c,d])=>{const m=T(a,b),n=T(c,d);g.lineBetween(m[0],m[1],n[0],n[1])});
 const rl=64*Math.cos(s.tm*40),rc=T(0,-21),r1=T(0,-18),ra=T(-rl,-21),rb=T(rl,-21);g.fillStyle(0x15170f,.13).fillEllipse(rc[0],rc[1],136*PS,5*PS);g.lineStyle(2,0x15170f,.85).lineBetween(ra[0],ra[1],rb[0],rb[1]).lineBetween(r1[0],r1[1],rc[0],rc[1]);
 const tr=9*PS*Math.cos(s.tm*45),tq=T(-65,-9);if(s.vid!='ka52'){g.fillStyle(0x15170f,.15).fillCircle(tq[0],tq[1],9*PS);g.lineStyle(1.5,0x15170f).lineBetween(tq[0],tq[1]-tr,tq[0],tq[1]+tr)}else{const rm=64*Math.sin(s.tm*37),a2=T(-rm,-27),b2=T(rm,-27),m2=T(0,-27);g.fillStyle(0x15170f,.13).fillEllipse(m2[0],m2[1],136*PS,5*PS);g.lineStyle(2,0x15170f,.85).lineBetween(a2[0],a2[1],b2[0],b2[1]).lineBetween(rc[0],rc[1],m2[0],m2[1])}
 if(s.vid=='apache'){const rd=T(0,-25);g.fillStyle(0x2a2e23).fillEllipse(rd[0],rd[1],12*PS,7*PS)}
 const a=Math.atan2(ay-y,ax-x),tb=T({cobra:20,hind:34,apache:26,ka52:30}[s.vid]||0,9);g.fillStyle(0x24271c).fillCircle(tb[0],tb[1],4*PS);g.lineStyle(4*PS,0x1b1d15).lineBetween(tb[0],tb[1],tb[0]+Math.cos(a)*22*PS,tb[1]+Math.sin(a)*22*PS)},
dPr(e){PRD(this.g,e,this.tm,this.fx)},
dE(e,a){const g=this.g,x=e.x,y=e.y,f=e.dir||1,yy=y+e.h/(e.k||1)/2,P=(pt,c,o)=>FP(g,x,y,f,pt,c,o);
 if(e.t!='drone'&&e.t!='shahed'&&!(e.t=='ah6'&&e.st))g.fillStyle(0,.28).fillEllipse(x,yy,e.w/(e.k||1)+8,6);
 if(e.dc)this.dPr(e);
 else if(e.t=='tank')this.dTk(e,a);
 else if(e.t=='frg')this.dFr(e,a);
 else if(e.t=='ddg')this.dDd(e,a);
 else if(e.t=='boat')this.dBt(e,a);
 else if(e.t=='inf'||e.t=='aap')this.dInf(e,a);
 else if(e.t=='drone')this.dDr(e);
 else if(e.t=='shahed')this.dSh(e);
 else if(e.t=='ah6')this.dAH(e);
 else if(e.t=='top')this.dTop(e,a);
 else if(e.t=='zsu')this.dZS(e,a);
 else if(e.t=='pick')this.dPk(e,a);
 else if(e.t=='truck')this.dTr(e);
 else if(e.t=='cargo')this.dCg(e);
 else if(e.t=='bm21')this.dBM(e);
 else if(e.t=='s300')this.dS3(e);
 else this.dFu(e)},
dAH(e){const g=this.g,x=e.x,y=e.y,f=e.dir||1,t=this.tm,up=e.st>0,RR=49.4;
 const th=t*(up?45:3)+x*.01,tx=x-67*f,ty=y-10;g.fillStyle(0x1a1d16,up?.13:.06).fillCircle(tx,ty,8);g.lineStyle(1.4,0x1a1d16,.6);for(let k=0;k<2;k++){const a=th+Math.PI*k;g.lineBetween(tx,ty,tx+Math.cos(a)*8,ty+Math.sin(a)*8)}
 UG(g,x,y,f,AHL(),1);
 const aa=up&&e.aa!=null?e.aa:(f>0?.4:Math.PI-.4),dx=Math.cos(aa),dy=Math.sin(aa),nx=-dy,ny=dx,px=x+24*f,py=y+10.6;
 for(let k=-1;k<=1;k++){const o=k*1.3;g.lineStyle(1.2,0x23261f,.95).lineBetween(px+nx*o,py+ny*o,px+nx*o+dx*14,py+ny*o+dy*14)}
 g.fillStyle(0x30342b,1).fillCircle(px,py,2.2);
 const ry=y-23.8,rl=RR*(up?Math.cos(t*40):Math.cos(t*1.2+x*.01));
 if(up)g.fillStyle(0x1a1d16,.1).fillEllipse(x,ry,2*RR+8,5);
 g.lineStyle(2,0x1c2018,up?.55:.8).lineBetween(x-rl,ry,x+rl,ry);g.lineStyle(3,0x1c2018,.75).lineBetween(x-rl*.3,ry,x+rl*.3,ry)},
dTk(e,a){const g=this.g,x=e.x,y=e.y,f=e.dir||1,k=1,ca=Math.cos(a),sa=Math.sin(a),tf=ca<0?-1:1,t=this.tm,pl=PT1,n='a';
UG(g,x,y,f,UM('tkh'+n,pl,TKH),k);
g.lineStyle(1,0x343729);const of=((x*f)%2.8+2.8)%2.8;for(let i=0;i<19;i++){const lx=x+(-25+of+i*2.8)*k;if(lx>x+25*k)break;g.lineBetween(lx,y+11.9*k,lx,y+13.3*k)}
UG(g,x,y,tf,UM('tkt'+n,pl,TKT),k);
const mx=x-tf*4*k,my=y-19.6*k;g.lineStyle(1.3*k,0x1b1d15).lineBetween(mx,my,mx+ca*7*k,my+sa*7*k);
const ax=x-tf*12*k,ay=y-15*k;g.lineStyle(1,0x2b2e22).lineBetween(ax,ay,ax-tf*(4+Math.sin(t*5+x*.05)*2)*k,ay-16*k);
const px=x+tf*17.5*k,py=y-11.4*k,gx=l=>px+ca*l*k,gy=l=>py+sa*l*k,hx=sa*tf*1.2*k,hy=-ca*tf*1.2*k;
g.lineStyle(3.8*k+1.4,0x151515).lineBetween(px,py,gx(32),gy(32));g.lineStyle(3.8*k,0x2c3024).lineBetween(px,py,gx(32),gy(32));g.lineStyle(.9*k,0x5d6150,.7).lineBetween(px+hx,py+hy,gx(30)+hx,gy(30)+hy);
g.lineStyle(5.4*k,0x3a3e2e).lineBetween(gx(6),gy(6),gx(20),gy(20));g.lineStyle(6.2*k,0x2a2d22).lineBetween(gx(21),gy(21),gx(24),gy(24));g.lineStyle(4.6*k,0x1d1f17).lineBetween(gx(30.5),gy(30.5),gx(32.5),gy(32.5));},
dTop(e,a){const g=this.g,x=e.x,y=e.y,f=e.dir||1,ca=Math.cos(a),sa=Math.sin(a),tf=ca<0?-1:1,t=this.tm,fr=t-(e.ft===undefined?-9:e.ft),rb=2.8*Math.max(0,1-fr/.3);
UG(g,x,y,f,UM('toph',PAA,TOPB),1);
const px=x,py=y-.6,nx=sa*tf,ny=-ca*tf,Q=(u,v)=>({x:px+ca*u+nx*v,y:py+sa*u+ny*v}),
R=(u0,u1,v0,v1,c,o)=>{const p=[Q(u0,v0),Q(u1,v0),Q(u1,v1),Q(u0,v1)];g.fillStyle(c,1).fillPoints(p,true);if(o)g.lineStyle(1.1,0x161a12,o).strokePoints(p,true)},
L=(u0,u1,w,c)=>{const A=Q(u0,0),B=Q(u1,0);g.lineStyle(w,c,1).lineBetween(A.x,A.y,B.x,B.y)};
/* geri tepen kısım: kundak + kama */
L(-3-rb,10-rb,6.8,0x151515);L(-3-rb,10-rb,5.2,0x3a3e2e);R(-8-rb,-1-rb,-2.4,2.4,0x2a2d22,.9);
const hw=Q(-3,-3.4);g.fillStyle(0x15160f).fillCircle(hw.x,hw.y,1.7).fillStyle(0x5a5d4c).fillCircle(hw.x,hw.y,.8);
/* kalkan */
R(3.4,5.8,-5.2,5,0x3b3f33,.9);R(3.8,5.4,-4.6,4.4,0x4c5144,0);R(4.3,5.2,-3.8,3.4,0x62674f,0);
/* namlu: 75mm L/50 ≈ 3.75 m + ağız freni */
R(5.8,7.6,-2.4,2.4,0x2a2d22,.9);L(6-rb,28-rb,4.4,0x151515);L(6-rb,28-rb,3,0x2c3024);const h1=Q(8-rb,.9),h2=Q(26-rb,.9);g.lineStyle(.9,0x5d6150,.7).lineBetween(h1.x,h1.y,h2.x,h2.y);L(24.6-rb,28.2-rb,5.4,0x151515);L(24.8-rb,28-rb,4,0x1d1f17);
g.fillStyle(0x15160f).fillCircle(px,py,2.3).fillStyle(0x5a5d4c).fillCircle(px,py,1.2);
if(fr<.1){const m=Q(30-rb,0);g.fillStyle(0xffe9a8,.85).fillCircle(m.x,m.y,5.6).fillStyle(0xff9a3a,.9).fillCircle(m.x,m.y,3.2)}},
dZS(e,a){const g=this.g,x=e.x,y=e.y,f=e.dir||1,ca=Math.cos(a),sa=Math.sin(a),tf=ca<0?-1:1,t=this.tm,fr=t-(e.ft===undefined?-9:e.ft),rb=1.6*Math.max(0,1-fr/.08);
UG(g,x,y,f,UM('zsh',PAA,ZSH),1);
g.lineStyle(1,0x343729);const of=((x*f)%2.8+2.8)%2.8;for(let i=0;i<19;i++){const lx=x-25+of+i*2.8;if(lx>x+25)break;g.lineBetween(lx,y+11.9,lx,y+13.3)}
UG(g,x,y,tf,UM('zst',PAA,ZST),1);
const mx=x-tf*10,rw=Math.max(1.6,Math.abs(Math.cos(t*2.6))*10);
g.lineStyle(2,0x2b2e22).lineBetween(mx,y-7.2,mx,y-8.6);g.fillStyle(0x7d826e).fillEllipse(mx,y-9.4,rw,8).fillStyle(0x4d5242,.8).fillEllipse(mx,y-9.4,rw*.45,3.6);g.lineStyle(1,0x151515).strokeEllipse(mx,y-9.4,rw,8);
const px=x+tf*13.2,py=y-1.8,nx=sa*tf,ny=-ca*tf,O=[-3.6,-1.2,1.2,3.6];
O.forEach(o=>{const bx=px+nx*o,by=py+ny*o;g.lineStyle(3.2,0x151515).lineBetween(bx+ca*(-rb),by+sa*(-rb),bx+ca*(9-rb),by+sa*(9-rb));g.lineStyle(2.4,0x151515).lineBetween(bx+ca*(8-rb),by+sa*(8-rb),bx+ca*(17.4-rb),by+sa*(17.4-rb))});
O.forEach(o=>{const bx=px+nx*o,by=py+ny*o;g.lineStyle(1.8,0x484d3b).lineBetween(bx-ca*rb,by-sa*rb,bx+ca*(9-rb),by+sa*(9-rb));g.lineStyle(1.1,0x2c3024).lineBetween(bx+ca*(9-rb),by+sa*(9-rb),bx+ca*(16-rb),by+sa*(16-rb));g.lineStyle(2,0x1d1f17).lineBetween(bx+ca*(14.6-rb),by+sa*(14.6-rb),bx+ca*(17.2-rb),by+sa*(17.2-rb))});
g.fillStyle(0x15160f).fillCircle(px,py,2.2).fillStyle(0x5a5d4c).fillCircle(px,py,1);
if(fr<.06)O.forEach(o=>{const m={x:px+nx*o+ca*(18-rb),y:py+ny*o+sa*(18-rb)};g.fillStyle(0xffe9a8,.85).fillCircle(m.x,m.y,2.8).fillStyle(0xff9a3a,.9).fillCircle(m.x,m.y,1.5)})},
dPk(e,a){const g=this.g,x=e.x,y=e.y,f=e.dir||1,ca=Math.cos(a),sa=Math.sin(a),tf=ca<0?-1:1,t=this.tm,fr=t-(e.ft===undefined?-9:e.ft),rb=1.2*Math.max(0,1-fr/.08);
UG(g,x,y,f,UM('pkh',PTC,PKB),1);
const px=x-f*9,py=y+.5,nx=sa*tf,ny=-ca*tf,Q=(u,v)=>({x:px+ca*u+nx*v,y:py+sa*u+ny*v}),
R=(u0,u1,v0,v1,c,o)=>{const q=[Q(u0,v0),Q(u1,v0),Q(u1,v1),Q(u0,v1)];g.fillStyle(c,1).fillPoints(q,true);if(o)g.lineStyle(1,0x161a12,o).strokePoints(q,true)},
L=(u0,u1,w,c)=>{const A=Q(u0,0),B=Q(u1,0);g.lineStyle(w,c,1).lineBetween(A.x,A.y,B.x,B.y)};
/* ayak + pintle: kasa tabanından (y+4.4) ağır makineliye */
g.lineStyle(2.2,0x151515).lineBetween(px,y+4.4,px,py+1);g.lineStyle(1.2,0x3a3e2e).lineBetween(px,y+4.4,px,py+1);
R(-4.4-rb,1.4-rb,-1.4,1.5,0x2a2d22,.9);
L(-4-rb,-1.8-rb,1.4,0x151515);
R(1.2,2.2,-3.2,3.2,0x3b3f33,.9);R(1.5,2,-2.6,2.6,0x5d6450,0);
L(1.4-rb,10-rb,2.6,0x151515);L(1.4-rb,10-rb,1.6,0x2c3024);L(8.2-rb,10.4-rb,2.8,0x15160f);
g.fillStyle(0x15160f).fillCircle(px,py,1.5).fillStyle(0x5a5d4c).fillCircle(px,py,.7);
if(fr<.06){const m=Q(11.6-rb,0);g.fillStyle(0xffe9a8,.9).fillCircle(m.x,m.y,3.4).fillStyle(0xff9a3a,.9).fillCircle(m.x,m.y,1.8)}},
dS3(e){const g=this.g,x=e.x,y=e.y,f=e.dir||1,el=e.el||0,q=Math.round(el/.07);
UG(g,x,y,f,UM('s3h',PS3,S3H),1);
[25,13.5,-13,-25].forEach(o=>{const cx=x+o*f,cy=y+8.6,ph=x*f*.21;g.fillStyle(0x15160f).fillCircle(cx,cy,4.5).fillStyle(0x5a5d4c).fillCircle(cx,cy,2.4);g.lineStyle(1,0x23251d);for(let j=0;j<5;j++){const aa=ph+j*1.2566;g.lineBetween(cx+Math.cos(aa)*.9,cy+Math.sin(aa)*.9,cx+Math.cos(aa)*3.9,cy+Math.sin(aa)*3.9)}g.fillStyle(0x23251d).fillCircle(cx,cy,.9)});
if(el>.08){const jx=x-33*f;g.lineStyle(2.6,0x15160f).lineBetween(jx,y+6.6,jx-f,y+12.2);g.fillStyle(0x23261c).fillRect(jx-f-3,y+12.2,6,1.6)}
UG(g,x,y,f,UM('s3b'+q,PS3B,S3B(-q*.07)),1);
UG(g,x,y,f,UM('s3c',PS3,S3C),1)},
dTr(e){const g=this.g,x=e.x,y=e.y,f=e.dir||1;
UG(g,x,y,f,UM('trb',PTC,TRB),1);
[-15,-5.6,14.5].forEach(o=>{const cx=x+o*f,cy=y+7.4,ph=x*f*.21;g.fillStyle(0x15160f).fillCircle(cx,cy,4.7).fillStyle(0x5a5d4c).fillCircle(cx,cy,2.3);g.lineStyle(1,0x23251d);for(let j=0;j<5;j++){const aa=ph+j*1.2566;g.lineBetween(cx+Math.cos(aa)*.9,cy+Math.sin(aa)*.9,cx+Math.cos(aa)*3.9,cy+Math.sin(aa)*3.9)}g.fillStyle(0x23251d).fillCircle(cx,cy,.9)});
UG(g,x,y,f,UM('trc',PTC,TRC),1)},
dCg(e){const g=this.g,x=e.x,y=e.y,f=e.dir||1;
UG(g,x,y,f,UM('cgb',PTC,CGB),1);
[-17,-8,15].forEach(o=>{const cx=x+o*f,cy=y+7.4,ph=x*f*.21;g.fillStyle(0x15160f).fillCircle(cx,cy,4.7).fillStyle(0x5a5d4c).fillCircle(cx,cy,2.3);g.lineStyle(1,0x23251d);for(let j=0;j<5;j++){const aa=ph+j*1.2566;g.lineBetween(cx+Math.cos(aa)*.9,cy+Math.sin(aa)*.9,cx+Math.cos(aa)*3.9,cy+Math.sin(aa)*3.9)}g.fillStyle(0x23251d).fillCircle(cx,cy,.9)});
UG(g,x,y,f,UM('cgc',PTB,CGC),1)},
dBt(e,a){const g=this.g,x=e.x,y=e.y,f=e.dir||1,ca=Math.cos(a),sa=Math.sin(a),t=this.tm,mx=x+56*f,my=y-11,gn=(l,w)=>{g.lineStyle(w+1.2,0x15160f).lineBetween(mx,my,mx+ca*l,my+sa*l);g.lineStyle(w,0x3a3e34).lineBetween(mx,my,mx+ca*l,my+sa*l)};
UG(g,x,y,f,UM('bth',PBO,BTH),1);gn(16,2.2);g.fillStyle(0x23251d).fillCircle(mx,my,2.4);if(e.ft!=null&&t-e.ft<.06)g.fillStyle(0xffd08a,.9).fillCircle(mx+ca*18,my+sa*18,4).fillStyle(0xffffff,.8).fillCircle(mx+ca*18,my+sa*18,2);
g.fillStyle(0xffffff,.3).fillRect(x-78,y+12,156,2);g.fillStyle(0xffffff,.4).fillEllipse(x+62*f,y+12.5,14,3.5).fillEllipse(x-82*f,y+12.5,22,3)},
dFr(e,a){const g=this.g,x=e.x,y=e.y,f=e.dir||1,t=this.tm,qa=k=>e['q'+k]==null?a:e['q'+k],
 br=(k,l,w,fr)=>{const o=FW[k],q=qa(k),ca=Math.cos(q),sa=Math.sin(q),px=x+o[0]*f,py=y+o[1];g.lineStyle(w+1.2,0x15160f).lineBetween(px,py,px+ca*l,py+sa*l);g.lineStyle(w,0x3a3e34).lineBetween(px,py,px+ca*l,py+sa*l);g.fillStyle(0x23251d).fillCircle(px,py,w*.9);const ft=e['ft'+k];if(ft!=null&&t-ft<.06)g.fillStyle(0xffd08a,.9).fillCircle(px+ca*(l+2),py+sa*(l+2),fr).fillStyle(0xffffff,.8).fillCircle(px+ca*(l+2),py+sa*(l+2),fr*.5)};
UG(g,x,y,f,UM('frg',PBO,FRG),1);
br('g57',17.6,2.6,5);br('g30a',8.4,1.5,2.6);br('g30b',8.4,1.5,2.6);br('mg',6.5,1.4,2);
{const o=FW.ram,q=qa('ram'),px=x+o[0]*f,py=y+o[1],r=RT([-5,-3.6,5,-3.6,5,3.6,-5,3.6],q,px,py),L=[];for(let i=0;i<8;i+=2)L.push({x:r[i],y:r[i+1]});g.fillStyle(0x5a5f56).fillPoints(L,true);g.lineStyle(1,0x161a12,.8).strokePoints(L,true);g.lineStyle(1.2,0x23261c).lineBetween(r[2],r[3],r[4],r[5]);g.fillStyle(0x23261c).fillCircle(px,py,1.3);const ft=e.ftram;if(ft!=null&&t-ft<.08){const ca=Math.cos(q),sa=Math.sin(q);g.fillStyle(0xffd08a,.9).fillCircle(px+ca*8,py+sa*8,4).fillStyle(0xffffff,.8).fillCircle(px+ca*8,py+sa*8,2)}}
g.fillStyle(0xffffff,.3).fillRect(x-250,y+47,500,2);g.fillStyle(0xffffff,.4).fillEllipse(x+238*f,y+48.5,30,5).fillEllipse(x-256*f,y+48.5,40,4)},
dDd(e,a){const g=this.g,x=e.x,y=e.y,f=e.dir||1,t=this.tm,qa=k=>e['q'+k]==null?a:e['q'+k],
 br=(k,l,w,fr)=>{const o=DW[k],q=qa(k),ca=Math.cos(q),sa=Math.sin(q),px=x+o[0]*f,py=y+o[1];g.lineStyle(w+1.2,0x15160f).lineBetween(px,py,px+ca*l,py+sa*l);g.lineStyle(w,0x3a3e34).lineBetween(px,py,px+ca*l,py+sa*l);g.fillStyle(0x23251d).fillCircle(px,py,w*.9);const ft=e['ft'+k];if(ft!=null&&t-ft<.06)g.fillStyle(0xffd08a,.9).fillCircle(px+ca*(l+2),py+sa*(l+2),fr).fillStyle(0xffffff,.8).fillCircle(px+ca*(l+2),py+sa*(l+2),fr*.5)};
UG(g,x,y,f,UM('ddg',PBO,DDG),1);
br('g127',28,3.4,7);br('cw1',7,1.8,3);br('cw2',7,1.8,3);
['vf','va'].forEach(k=>{const ft=e['ft'+k];if(ft!=null&&t-ft<.25){const o=DW[k],px=x+o[0]*f,py=y+o[1];g.fillStyle(0xffd08a,.85).fillEllipse(px,py-5,7,12).fillStyle(0xffffff,.8).fillEllipse(px,py-4,3,7)}});
g.fillStyle(0xffffff,.3).fillRect(x-335,y+59,670,2);g.fillStyle(0xffffff,.4).fillEllipse(x+318*f,y+60.5,34,5).fillEllipse(x-345*f,y+60.5,44,4)},
dBM(e){const g=this.g,x=e.x,y=e.y,f=e.dir||1,dp=e.dp||0,th=(e.th==null?.6:e.th)*dp,cth=Math.cos(th),sth=Math.sin(th);
UG(g,x,y,f,UM('bmb',PTB,BMB),1);
[-19.5,-9,17].forEach(o=>{const cx=x+o*f,cy=y+7.3,ph=x*f*.21;g.fillStyle(0x15160f).fillCircle(cx,cy,4.7).fillStyle(0x5a5d4c).fillCircle(cx,cy,2.3);g.lineStyle(1,0x23251d);for(let j=0;j<5;j++){const aa=ph+j*1.2566;g.lineBetween(cx+Math.cos(aa)*.9,cy+Math.sin(aa)*.9,cx+Math.cos(aa)*3.9,cy+Math.sin(aa)*3.9)}g.fillStyle(0x23251d).fillCircle(cx,cy,.9)});
UG(g,x,y,f,UM('bmc',PTB,BMC),1);
const Q=(u,v)=>[x+f*(1-u*cth+v*sth),y-7.6-u*sth-v*cth],R=(u0,u1,v0,v1,c,a,o)=>{const p=[Q(u0,v0),Q(u1,v0),Q(u1,v1),Q(u0,v1)].map(q=>({x:q[0],y:q[1]}));g.fillStyle(c,a);g.fillPoints(p,true);if(o)g.lineStyle(1.1,0x161a12,o).strokePoints(p,true)},L=(u0,v0,u1,v1,c,a,w)=>{const A=Q(u0,v0),B=Q(u1,v1);g.lineStyle(w,c,a).lineBetween(A[0],A[1],B[0],B[1])};
if(dp>.25){const j=Math.min(1,(dp-.25)/.35),ex=x-f*(25+2.5*j),ey=y+3.6+8.6*j;g.lineStyle(2,0x2d3025).lineBetween(x-f*25,y+3.6,ex,ey);FP(g,x,y,f,[-30,11.8,-24.6,11.8,-24.6,12.6,-30,12.6],0x2d3025,1)}
if(th>.05){const C=Q(15,-3.1);g.lineStyle(3,0x15170f).lineBetween(x-f*7,y+1,C[0],C[1]);g.lineStyle(1.6,0x8a8f7a,.9).lineBetween(x-f*7,y+1,C[0],C[1])}
R(-1.3,.5,-3.4,3.4,0x23261c,1,.5);R(0,26,-3.1,3.1,0x3b4229,1,.5);R(0,26,1.5,3.1,0x56603f,.85);R(0,26,-3.1,-1.5,0x262a1d,.75);
[-1.55,0,1.55].forEach(v=>L(.8,v,25.4,v,0x151810,.55,.8));[4.5,12,19.5].forEach(u=>R(u-.8,u+.8,-3.5,3.5,0x2a2e22,1,.4));R(25.2,26.8,-3.5,3.5,0x23261c,1,.5);
if(e.bs==2&&e.c3>.08){const m=Q(27.5,(Math.random()-.5)*4);g.fillStyle(0xff8a2a,.6).fillCircle(m[0],m[1],5.4);g.fillStyle(0xffe9a8,.9).fillCircle(m[0],m[1],3.2)}},
dFu(e){UG(this.g,e.x,e.y,1,UM('ful',[0x5a2118,0x7a2f22,0x9a3a2b,0xb4503c],FUL),1)},
dSh(e){const g=this.g,x=e.x,y=e.y,a=e.an||0,t=this.tm,ca=Math.cos(a),sa=Math.sin(a),s=ca>=0?1:-1,dx=-sa*s,dy=ca*s,
R=(l,h)=>[x+l*ca+h*dx,y+l*sa+h*dy],
PL=(p,col,al=1)=>{const q=[];for(let i=0;i<p.length;i+=2){const r=R(p[i],p[i+1]);q.push({x:r[0],y:r[1]})}g.fillStyle(col,al).fillPoints(q,true);if(al>=.95)g.lineStyle(.8,0x151515,1).strokePoints(q,true)},
LN=(p,q,col,w,al=1)=>{const u=R(p[0],p[1]),v=R(q[0],q[1]);g.lineStyle(w,col,al).lineBetween(u[0],u[1],v[0],v[1])};
/* Shahed-136: gövde 3,5 m (30,8 birim), kanat açıklığı 2,5 m (delta kanat, yandan ince şerit), uç kanatçıklar, arkada itici pervane */
PL([5,-.3,-13.5,-.3,-14.2,-.9,-11.5,-.9],0x6b6e63);
PL([-11.5,-2.9,-14.6,-2.9,-15,1.1,-11.9,1.1],0x676a5f);
PL([-15.4,-.7,-10,-1.4,-2,-1.6,6,-1.6,11,-1.1,15.4,0,11,1.1,6,1.6,-2,1.6,-10,1.4,-15.4,.7],0x9a9c92);
PL([-10,.3,-2,.4,6,.4,6,1.6,-2,1.6,-10,1.4],0x777a70,.55);
PL([6,-1.6,11,-1.1,15.4,0,11,1.1,6,1.6],0x6e7166);PL([13,-.55,15.4,0,13,.55],0x3b3e33);
LN([8.3,-1.6],[8.3,1.6],0xd9a21b,1.1);LN([-3,-1.6],[-3,1.6],0x5a5d52,.6);
PL([5,.3,-13.5,.3,-14.2,.9,-11.5,.9],0x84877c);
PL([-11.5,-1.1,-14.6,-1.1,-15,2.9,-11.9,2.9],0x6f7268);LN([-14.7,-1.1],[-14.9,2.9],0x3b3e33,.7);
const m=R(-15.7,0),h=2.4*Math.cos(t*70+x*.1);PL((()=>{const o=[];for(let i=0;i<16;i++){const q=i/16*6.2832;o.push(-15.7+Math.cos(q)*.6,Math.sin(q)*2.4)}return o})(),0xdfe3e6,.28);
g.fillStyle(0x15170f).fillCircle(m[0],m[1],.55);LN([-15.7,-h],[-15.7,h],0x23261c,.8,.9)},
dDr(e){const g=this.g,x=e.x,y=e.y,f=e.dir||1,t=this.tm,ps=e.sp?Math.min(.55,e.sp/320):.1,c=Math.cos(ps*f),sn=Math.sin(ps*f),
R=(l,h)=>{const u=l*f;return[x+u*c-h*sn,y+u*sn+h*c]},
PL=(p,col,al=1)=>{const q=[];for(let i=0;i<p.length;i+=2){const r=R(p[i],p[i+1]);q.push({x:r[0],y:r[1]})}g.fillStyle(col,al).fillPoints(q,true);if(al>=.95)g.lineStyle(.8,0x151515,1).strokePoints(q,true)},
LN=(a,b,col,w,al=1)=>{const p=R(a[0],a[1]),q=R(b[0],b[1]);g.lineStyle(w,col,al).lineBetween(p[0],p[1],q[0],q[1])};
[-1,1].forEach(k=>LN([k*1,1.2],[k*1,2.2],0x15170f,.9));
PL([-2.8,2.2,2.2,2.2,3.7,3.1,2.2,4.1,-2.8,4.1],0x4a5038);PL([-2.8,2.4,-4.4,1.2,-4.4,2.4],0x3b3e33);PL([-2.8,3.9,-4.4,5.1,-4.4,3.9],0x3b3e33);LN([2.2,2.4],[2.2,3.9],0xd9a21b,.9);
LN([-1.8,.2],[-3.6,-1.3],0x151515,1.9);LN([-1.8,.2],[-3.6,-1.3],0x3b3e33,1.2);LN([1.8,.2],[3.5,-1.3],0x151515,1.9);LN([1.8,.2],[3.5,-1.3],0x3b3e33,1.2);
PL([-2.8,-.4,2.8,-.4,2.8,1.3,-2.8,1.3],0x23261c);PL([-1.5,-1,1.5,-1,1.5,-.4,-1.5,-.4],0x4a4d42);
PL([-2.1,-2.5,1.7,-2.5,1.7,-1,-2.1,-1],0x5a5d4c);LN([-.2,-2.5],[-.2,-1],0x15170f,.8);
PL([2.8,-.9,4,-1.1,4,.7,2.8,.9],0x15170f);{const l=R(4,-.2);g.fillStyle(0x7ea3b4).fillCircle(l[0],l[1],.55)}
LN([-2.5,-.4],[-3.9,-3.1],0x2a2d25,.8);
[-3.9,3.7].forEach((px,j)=>{const m=R(px,-1.5),h=2.3*Math.cos(t*70+x*.1+j);PL(LEL(px+.9,-2,2.2,.42),0xdfe3e6,.16);PL(LEL(px,-1.5,2.4,.45),0xdfe3e6,.3);g.fillStyle(0x15170f).fillCircle(m[0],m[1],.7);LN([px-h,-1.5],[px+h,-1.5],0x23261c,.8,.9)});
if(Math.sin(t*12+x)>0){const l=R(-2.7,-.9);g.fillStyle(0xd9521e).fillCircle(l[0],l[1],.55)}},
dInf(e,a){const g=this.g,x=e.x,y=e.y,ca=Math.cos(a),sa=Math.sin(a),f=ca<0?-1:1,t=this.tm,mv=0,sw=0;
[[-1,0x33382a],[1,0x454c33]].forEach(([s,c])=>{const hx=x-f*.5,hy=y+3,fx=x+sw*s*f,fy=y+11,kx=(hx+fx)/2+f*(.5+mv*Math.abs(sw)*.35),ky=y+7.2;g.lineStyle(3.3,c).lineBetween(hx,hy,kx,ky).lineBetween(kx,ky,fx,fy);g.fillStyle(0x1c1a14).fillRect(Math.min(fx,fx+f*3.4)-.8,fy-1,4.4,2.6)});
UG(g,x,y,f,e.t=='aap'?UM('aap',PRP,INT):UM('inf',PIN,INT),1);
const sx=x+f*.5,sy=y-4.6,px=x+ca*1.5,py=y-2.8+sa*1.5,nx=-sa*f,ny=ca*f;
if(e.t=='aap'){const bx=px-ca*8,by=py-sa*8,tx=px+ca*14,ty=py+sa*14,q=(l,o)=>[px+ca*l+nx*o,py+sa*l+ny*o],L=(a,b,w,c)=>g.lineStyle(w,c).lineBetween(a[0],a[1],b[0],b[1]);
L([bx,by],[tx,ty],4.4,0x15170f);L([bx,by],[tx,ty],3.1,0x4d5a3c);L(q(-7,-.9),q(13,-.9),.9,0x8a9470);L([bx,by],[bx+ca*2.4,by+sa*2.4],3.2,0xb8a273);L([tx-ca*3.4,ty-sa*3.4],[tx,ty],3.2,0xb8a273);g.fillStyle(0x23261c).fillCircle(bx,by,1.9);
L(q(3,1.4),q(2.2,5.4),2.2,0x1b1d15);L(q(5.6,2.5),q(9,2.5),3.2,0x15170f);L(q(5.6,2.5),q(9,2.5),2,0x8a8f7a);
L(q(9,-1.4),q(9.6,-4.6),1.3,0x15170f);g.lineStyle(1,0x15170f).strokeCircle(q(9.6,-4.6)[0],q(9.6,-4.6)[1],1.3);L(q(-1,-1.4),q(-2.4,-4.2),1,0x2a241a);
const h1=q(2.2,5.4),h2=q(8,1.6);L([sx,sy],h1,2.4,0x5f6247);L([sx,sy],h2,2.4,0x5f6247);g.fillStyle(0xc9a27a).fillCircle(h1[0],h1[1],1.2).fillCircle(h2[0],h2[1],1.2);g.fillStyle(0xd9521e).fillRect(x+f*.9-3.2,y-12.8,6.4,1.8);return}
g.lineStyle(3,0x1b1b17).lineBetween(px-ca*7,py-sa*7,px+ca*13,py+sa*13);g.lineStyle(1.4,0x44463a).lineBetween(px+ca*10,py+sa*10,px+ca*19,py+sa*19);g.lineStyle(1.8,0x2a241a).lineBetween(px+ca*4,py+sa*4,px+ca*5+nx*3.4,py+sa*5+ny*3.4);g.lineStyle(1,0x6a6c5a).lineBetween(px+ca*1-nx*1.4,py+sa*1-ny*1.4,px+ca*6-nx*1.4,py+sa*6-ny*1.4);
g.lineStyle(2.4,0x5f6247).lineBetween(sx,sy,px+ca*4,py+sa*4).lineBetween(sx,sy,px+ca*10,py+sa*10);g.fillStyle(0xc9a27a).fillCircle(px+ca*4,py+sa*4,1.2).fillCircle(px+ca*10,py+sa*10,1.2)}

});
