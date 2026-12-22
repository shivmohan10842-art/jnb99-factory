const F={};
const at=(s,i)=>s[Math.min(i,s.length-1)];
const cc=(x,y,r,col,ex='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" ${ex}/>`;
const ch=(x,y,p,r=44)=>cc(x,y,r,p?RED:NEG)+tx(x,y+r*.4,p?'+':'−',{s:r*1.1,f:'#0F1B2D',w:700});
const ln=(x1,y1,x2,y2,col=MUT,w=4,d)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${col}" stroke-width="${w}" ${d?`stroke-dasharray="${d}"`:''} fill="none"/>`;
const card=(x,y,w,h,col=CARD)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="${col}"/>`;
const gr=(o,body)=>`<g opacity="${o.toFixed(3)}">${body}</g>`;
const ar=(at_,x1,y1,x2,y2,col,w=9)=>arrow(x1,y1,x2,y2,col,A(at_,.7),w);
F.ptypes=(s,p,k)=>{const a=i=>at(s,k+i);
return g(a(0),ch(250,610,1,56)+tx(250,725,'Positive',{s:38,f:RED,w:600})+ch(540,610,0,56)+tx(540,725,'Negative',{s:38,f:NEG,w:600}))
+g(a(p.r||1),ch(250,850,1,44)+ch(540,850,1,44)+ar(a(p.r||1),190,850,110,850,AMB)+ar(a(p.r||1),600,850,680,850,AMB)+tx(720,862,'Like: repel',{a:'start',s:40}))
+g(a(p.r||1)+1.5,ch(250,975,1,44)+ch(540,975,0,44)+ar(a(p.r||1)+1.5,298,975,378,975,AMB)+ar(a(p.r||1)+1.5,492,975,412,975,AMB)+tx(720,987,'Unlike: attract',{a:'start',s:40}))};
F.quant=(s,p,k)=>{const a=i=>at(s,k+i);let o=g(a(0),tx(520,560,'Each dot = one electron (charge −e)',{s:36,f:MUT}));
for(let n=1;n<=4;n++){let d='';for(let j=0;j<n;j++)d+=cc(170+(n-1)*165,890-j*52,20,NEG);o+=g(a(0)+.5*n,d+tx(170+(n-1)*165,975,'n = '+n,{s:36}))}
o+=g(a(2),cc(830,890,20,NEG)+cc(830,838,20,'none',`stroke="${NEG}" stroke-width="4" stroke-dasharray="8 6"`)+tx(830,975,'1.5 e',{s:36,f:RED,w:700})+`<path d="M770 700L890 790M890 700L770 790" stroke="${RED}" stroke-width="10"/>`);return o};
F.matter=(s,p,k)=>{const a=i=>at(s,k+i);const card3=(x,at_,title,body,cap)=>g(at_,card(x,520,280,440)+tx(x+140,575,title,{s:30,f:AMB,w:700})+body+tx(x+140,935,cap,{s:26,f:MUT}));
const ion=(x,y)=>cc(x,y,13,RED);let io='';for(let i=0;i<3;i++)for(let j=0;j<3;j++)io+=ion(x0(100)+60+i*75,650+j*80);
function x0(v){return v}
const free=(x,n)=>{let e='';for(let i=0;i<n;i++)e+=cc(x+60+((i*83)%170)+14*Math.sin(t*2+i*1.7),640+((i*61)%210)+14*Math.cos(t*1.8+i),9,NEG);return e};
const lat=x=>{let r='';for(let i=0;i<3;i++)for(let j=0;j<3;j++)r+=ion(x+60+i*80,650+j*80);return r};
const bound=x=>{let r='';for(let i=0;i<3;i++)for(let j=0;j<3;j++)r+=ion(x+60+i*80,650+j*80)+cc(x+60+i*80+22,650+j*80,9,NEG);return r};
return card3(80,a(0),'Conductor',lat(80)+free(80,9),'free electrons')+card3(380,a(1),'Insulator',bound(380),'electrons bound')+card3(680,a(2),'Semiconductor',lat(680)+free(680,2),'a few free electrons')};
F.induct=(s,p,k)=>{let o='';const chips=[['Friction',1],['Contact',2],['Induction',3]];
chips.forEach((c_,i)=>{const on=A(s[c_[1]],.4);o+=g(s[0],`<rect x="${640+i*220-100}" y="455" width="200" height="56" rx="28" fill="${on>.5?AMB:CARD}"/>`+tx(640+i*220,494,c_[0],{s:32,f:on>.5?'#0F1B2D':INK,w:700}))});
const sph=(cx,showR,pos,neg)=>{let r=cc(cx,720,105,CARD,`stroke="${MUT}" stroke-width="5"`);if(showR)r+=`<rect x="${cx-320}" y="695" width="150" height="50" rx="25" fill="${RED}"/>`+tx(cx-245,732,'+ + +',{s:34,f:'#0F1B2D',w:700});
return r};
const sg=(cx,ang,col,txt,op=1)=>{const x=cx+80*Math.cos(ang*Math.PI/180),y=720+80*Math.sin(ang*Math.PI/180);return gr(op,tx(x,y+14,txt,{s:44,f:col,w:700}))};
const cxs=[500,1030,1560];
// panel 1
o+=g(s[3],sph(cxs[0],1)+[150,180,210].map(a=>sg(cxs[0],a,NEG,'−')).join('')+[-35,0,35].map(a=>sg(cxs[0],a,RED,'+')).join('')+tx(cxs[0],985,'Rod brought near, no touching',{s:30,f:MUT}));
// panel 2
const o2=1-A(s[5],.6);
o+=g(s[4],sph(cxs[1],1)+[150,180,210].map(a=>sg(cxs[1],a,NEG,'−')).join('')+[-35,0,35].map(a=>sg(cxs[1],a,RED,'+',o2)).join('')+gr(o2,ln(cxs[1],825,cxs[1],885,AMB,6)+ln(cxs[1]-45,885,cxs[1]+45,885,AMB,6)+ln(cxs[1]-28,901,cxs[1]+28,901,AMB,6)+ln(cxs[1]-12,917,cxs[1]+12,917,AMB,6))+tx(cxs[1]+70,860,'e⁻ flow in from earth',{s:30,f:AMB,a:'start'})+tx(cxs[1],985,'Far side connected to earth',{s:30,f:MUT}));
// panel 3
o+=g(s[5],sph(cxs[2],0)+[0,60,120,180,240,300].map(a=>sg(cxs[2],a,NEG,'−')).join('')+tx(cxs[2],985,'Earth removed, rod taken away',{s:30,f:MUT}));
o+=g(s[6],tx(960,1050,'Sphere ends with charge opposite to the rod',{s:38,f:AMB,w:600}));return o};
F.dielK=(s,p,k)=>{const a=i=>at(s,k+i);const pair=(x1,x2,y,len,lab,at_)=>ch(x1,y,1,40)+ch(x2,y,1,40)+ar(at_,x1-50,y,x1-50-len,y,AMB)+ar(at_,x2+50,y,x2+50+len,y,AMB)+tx(x1-50-len/2,y-30,lab,{s:34,f:AMB,w:700})+tx(x2+50+len/2,y-30,lab,{s:34,f:AMB,w:700});
if(p.only)return g(a(0),card(160,560,720,300,'#22385c')+tx(520,610,'Medium  (constant K)',{s:36,f:BLU,w:600})+pair(380,660,740,90,'F/K',a(1)))+g(a(2),tx(520,940,'Force reduces by a factor K',{s:40,f:INK}));
return g(a(0),card(100,520,380,420)+tx(290,575,'Vacuum',{s:36,f:MUT,w:600})+pair(200,380,740,70,'F',a(0))+tx(290,880,'force = F',{s:34}))+g(a(1),card(540,520,380,420,'#22385c')+tx(730,575,'Medium (K)',{s:36,f:BLU,w:600})+pair(640,820,740,35,'F/K',a(1))+tx(730,880,'force = F/K',{s:34}))};
F.coul=(s,p,k)=>{const a=i=>at(s,k+i);const sw=A(a(2)+4,.8);
let o=g(a(0),ch(250,760,1,56)+gr(1-sw,ch(790,760,1,56))+gr(sw,ch(790,760,0,56))+ln(250,880,790,880,MUT,3)+ln(250,865,250,895)+ln(790,865,790,895)+tx(520,935,'r',{s:44}));
o+=g(a(1),gr(1-sw,ar(a(1),190,760,90,760,AMB)+ar(a(1),850,760,950,760,AMB))+gr(sw,ar(a(2)+4,312,760,432,760,AMB)+ar(a(2)+4,728,760,608,760,AMB))+tx(250,650,'F',{s:44,f:AMB,w:700})+tx(790,650,'−F',{s:44,f:AMB,w:700}));
o+=g(a(2),gr(1-sw,tx(520,570,'Like charges: repulsion',{s:42,f:RED,w:600}))+gr(sw,tx(520,570,'Unlike charges: attraction',{s:42,f:BLU,w:600})));return o};
F.vec=(s,p,k)=>{const a=i=>at(s,k+i);const x1=300,y1=900,x2=680,y2=640,d=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/d,uy=(y2-y1)/d;
return g(a(0),ch(x1,y1,1,48)+ch(x2,y2,1,48)+ln(x1,y1,x2,y2,MUT,3,'10 10')+tx(x1-10,y1+90,'q₁',{s:40})+tx(x2+10,y2-70,'q₂',{s:40}))
+g(a(1),ar(a(1),x1+60*ux,y1+60*uy,x1+200*ux,y1+200*uy,BLU,9)+tx(x1+160*ux+40,y1+160*uy+50,'r̂₁₂',{s:44,f:BLU,w:700}))
+g(a(2),ar(a(2),x2+60*ux,y2+60*uy,x2+190*ux,y2+190*uy,AMB,9)+tx(x2+215*ux-70,y2+215*uy-20,'F₂₁',{s:44,f:AMB,w:700}))
+g(a(4),ar(a(4),x1-60*ux,y1-60*uy,x1-170*ux,y1-170*uy,AMB,9)+tx(x1-190*ux+10,y1-190*uy+50,'F₁₂',{s:44,f:AMB,w:700}))};
F.three=(s,p,k)=>{const a=i=>at(s,k+i);const Y=800;
return g(a(0),ln(120,Y,900,Y,MUT,3)+ch(300,Y,1,34)+ch(740,Y,1,60)+tx(300,Y+90,'small q₁',{s:30,f:MUT})+tx(740,Y+110,'large q₂',{s:30,f:MUT})+tx(520,560,'Same signs (not to scale)',{s:38,f:BLU,w:600}))
+g(a(1),cc(450,Y,18,INK)+ar(a(1),450,Y-45,380,Y-45,AMB)+ar(a(1),450,Y-45,520,Y-45,AMB)+tx(450,Y+70,'P',{s:36})+tx(450,Y-80,'forces balance',{s:30,f:AMB}))
+gr(A(a(2)-.2,.5),`<rect x="80" y="520" width="880" height="500" fill="#0F1B2D"/>`)
+g(a(2)-.1,ln(120,Y,900,Y,MUT,3)+ch(450,Y,1,34)+ch(780,Y,0,60)+tx(520,560,'Opposite signs (not to scale)',{s:38,f:BLU,w:600})+cc(260,Y,18,INK)+tx(260,Y+70,'P',{s:36})+ar(a(2),260,Y-45,190,Y-45,AMB)+ar(a(2),260,Y-45,330,Y-45,AMB)+tx(450,Y+90,'small q₁',{s:30,f:MUT})+tx(780,Y+110,'large q₂',{s:30,f:MUT})+tx(330,Y-90,'outside, near small q₁',{s:30,f:AMB}))};
F.polyg=(s,p,k)=>{const a=i=>at(s,k+i);const cx=520,cy=780,R=210;const pts=[0,1,2,3,4].map(i=>[cx+R*Math.sin(i*2*Math.PI/5),cy-R*Math.cos(i*2*Math.PI/5)]);
const gone=A(a(3),.6);let o=g(a(0),pts.map((q_,i)=>i==0?gr(1-.7*gone,ch(q_[0],q_[1],1,38)):ch(q_[0],q_[1],1,38)).join('')+cc(cx,cy,24,RED)+tx(cx,cy+9,'+',{s:30,f:'#0F1B2D',w:700}));
o+=g(a(1),pts.map((q_,i)=>{const dx=cx-q_[0],dy=cy-q_[1],dd=Math.hypot(dx,dy);const col=i==0?gr(1-gone,ar(a(1),cx,cy,cx+dx/dd*115,cy+dy/dd*115,AMB,7)):ar(a(1),cx,cy,cx+dx/dd*115,cy+dy/dd*115,AMB,7);return col}).join(''));
o+=g(a(2),tx(cx,1040,'Equal pushes cancel: net force = 0',{s:38,f:INK,w:600}));
o+=gr(gone,ar(a(3),cx,cy,cx,cy-130,BLU,12)+tx(cx+110,cy-110,'net force',{s:34,f:BLU,w:700}));return o};
F.testq=(s,p,k)=>{const a=i=>at(s,k+i);
return g(a(0),ch(230,760,1,80)+tx(230,900,'source Q',{s:36,f:MUT}))
+g(a(1),cc(720,760,28,RED)+tx(720,770,'+',{s:34,f:'#0F1B2D',w:700})+tx(720,830,'test charge q₀',{s:34,f:MUT})+ar(a(1)+1,760,760,900,760,AMB)+tx(850,720,'F',{s:44,f:AMB,w:700}))
+g(a(2),tx(520,590,'q₀ is very small, so it does not disturb Q',{s:34,f:MUT}))
+g(a(3),tx(520,990,'E = F / q₀',{s:56,f:AMB,w:700}))};
F.radial=(s,p,k)=>{const a=i=>at(s,k+i);const cx=520,cy=790;const sw=A(a(2)+.5,.8);const arrs=neg=>{let r='';for(let i=0;i<12;i++){const an=i*Math.PI/6,c1=Math.cos(an),s1=Math.sin(an);r+=neg?arrow(cx+225*c1,cy+225*s1,cx+120*c1,cy+120*s1,NEG,1,7):arrow(cx+95*c1,cy+95*s1,cx+205*c1,cy+205*s1,RED,1,7)}return r};
return g(a(0),gr(1-sw,ch(cx,cy,1,60)+arrs(0))+gr(sw,ch(cx,cy,0,60)+arrs(1)))+g(a(0),tx(cx,1010,'',{s:30}))+gr(1-sw,g(a(0)+.5,tx(cx,535,'+Q : field points outward',{s:38,f:RED,w:600})))+gr(sw,tx(cx,535,'−Q : field points inward',{s:38,f:NEG,w:600}))};
F.graphE=(s,p,k)=>{const a=i=>at(s,k+i);const x0=160,y0=1000,W=720,H=420;let pts='';for(let i=0;i<=120;i++){const r=.35+i/120*3.65,e=1/(r*r);const X=x0+r/4*W,Y=y0-Math.min(e/8.2,1)*H;pts+=(i?'L':'M')+X.toFixed(1)+' '+Y.toFixed(1)}
return g(a(0),ln(x0,y0,x0+W+30,y0,INK,4)+ln(x0,y0,x0,y0-H-30,INK,4)+tx(x0+W+10,y0-20,'r',{s:40})+tx(x0-30,y0-H-40,'E',{s:40}))
+g(a(1),`<path d="${pts}" stroke="${AMB}" stroke-width="7" fill="none"/>`+tx(x0+W*.55,y0-H*.55,'E ∝ 1/r²',{s:44,f:AMB,w:700}))
+g(a(1)+2,ln(x0+W*.25,y0,x0+W*.25,y0-Math.min(1/(1*1)/8.2,1)*H,MUT,3,'8 8')+ln(x0+W*.5,y0,x0+W*.5,y0-1/4/8.2*H,MUT,3,'8 8')+tx(x0+W*.25,y0+45,'r₀',{s:34,f:MUT})+tx(x0+W*.5,y0+45,'2r₀',{s:34,f:MUT})+tx(x0+W*.25+40,y0-1/8.2*H-24,'E',{s:34,f:BLU,w:700})+tx(x0+W*.5+10,y0-1/4/8.2*H-24,'E/4',{s:34,f:BLU,w:700}))};
F.nvec=(s,p,k)=>{const a=i=>at(s,k+i);const cx=520,cy=780,L=190;const gone=A(a(3),.6);let v='';for(let i=0;i<6;i++){const an=(i*60-90)*Math.PI/180;const e=ar(a(0),cx,cy,cx+L*Math.cos(an),cy+L*Math.sin(an),i==0?AMB:AMB,9);v+=i==0?gr(1-gone,e):e}
return g(a(0),cc(cx,cy,12,INK))+v+g(a(2),tx(cx,1040,'6 equal vectors at 60° : sum = 0',{s:38,w:600}))+gr(gone,ar(a(3),cx,cy,cx,cy+L,BLU,12)+tx(cx+130,cy+L+10,'resultant',{s:34,f:BLU,w:700}))};
F.moveq=(s,p,k)=>{const a=i=>at(s,k+i);const x0=160,x1=880;let o=`<rect x="${x0}" y="520" width="${x1-x0}" height="14" fill="${RED}"/><rect x="${x0}" y="990" width="${x1-x0}" height="14" fill="${NEG}"/>`+tx(x0-40,545,'+',{s:44,f:RED,w:700})+tx(x0-40,1015,'−',{s:44,f:NEG,w:700});
let fl='';for(let i=0;i<5;i++)fl+=arrow(250+i*140,570,250+i*140,700,MUT,1,5);
o+=g(a(0),fl+tx(520,760,'uniform E',{s:34,f:MUT}));
o+=g(a(1),cc(300,830,26,RED)+ar(a(1),300,870,300,970,AMB)+tx(350,930,'F = qE ↓',{a:'start',s:34,f:AMB,w:700})+cc(720,950,26,NEG)+ar(a(1)+.5,720,910,720,810,AMB)+tx(670,860,'F ↑',{a:'end',s:34,f:AMB,w:700}));return o};
F.fieldsup=(s,p,k)=>{const a=i=>at(s,k+i);const sg=p.sg||[1,-1],lab=p.lab||['E₁','E₂','E'];const Px=520,Py=720,A1=[210,960],A2=[830,960];
const u=(x,y,sgn)=>{const dx=Px-x,dy=Py-y,d=Math.hypot(dx,dy);return [sgn*dx/d*150,sgn*dy/d*150]};const e1=u(...A1,sg[0]>0?1:-1),e2=u(...A2,sg[1]>0?1:-1);const rs=[e1[0]+e2[0],e1[1]+e2[1]];
return g(a(0),ln(A1[0],A1[1],Px,Py,MUT,3,'8 8')+ln(A2[0],A2[1],Px,Py,MUT,3,'8 8')+ch(...A1,sg[0]>0,46)+ch(...A2,sg[1]>0,46)+tx(A1[0],A1[1]+85,'q₁',{s:34,f:MUT,w:600})+tx(A2[0],A2[1]+85,'q₂',{s:34,f:MUT,w:600})+cc(Px,Py,14,INK)+tx(Px-34,Py+10,'P',{s:38}))
+g(a(1),ar(a(1),Px,Py,Px+e1[0],Py+e1[1],AMB,9)+tx(Px+e1[0]-20,Py+e1[1]-24,lab[0],{s:38,f:AMB,w:700})+ar(a(1)+.8,Px,Py,Px+e2[0],Py+e2[1],AMB,9)+tx(Px+e2[0]+20,Py+e2[1]+(sg[1]>0?-24:48),lab[1],{s:38,f:AMB,w:700}))
+g(a(2),ln(Px+e1[0],Py+e1[1],Px+rs[0],Py+rs[1],MUT,3,'8 8')+ln(Px+e2[0],Py+e2[1],Px+rs[0],Py+rs[1],MUT,3,'8 8')+ar(a(2),Px,Py,Px+rs[0],Py+rs[1],BLU,12)+tx(Px+rs[0]+(rs[0]>50?40:0),Py+rs[1]-(rs[0]>50?0:24),lab[2],{s:42,f:BLU,w:700}))};
// ===== Part B figures =====
const arh=(x,y,dx,dy,col,sz=11)=>{const d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d;return `<path d="M${x+ux*sz} ${y+uy*sz}L${x-ux*sz*.6-uy*sz*.7} ${y-uy*sz*.6+ux*sz*.7}L${x-ux*sz*.6+uy*sz*.7} ${y-uy*sz*.6-ux*sz*.7}Z" fill="${col}"/>`};
const FLC={};
function trace(key,ch_,n,box,col=BLU){if(FLC[key])return FLC[key];const E=(x,y)=>{let ex=0,ey=0;for(const c_ of ch_){const dx=x-c_[0],dy=y-c_[1],d=Math.hypot(dx,dy)+1e-6;ex+=c_[2]*dx/d**3;ey+=c_[2]*dy/d**3}return [ex,ey]};
let out='';const pos=ch_.filter(c_=>c_[2]>0),neg=ch_.filter(c_=>c_[2]<0),srcs=pos.length?pos:neg,sgn=pos.length?1:-1;
for(const c_ of srcs)for(let i=0;i<n;i++){const an=(i+.5)*2*Math.PI/n;let x=c_[0]+14*Math.cos(an),y=c_[1]+14*Math.sin(an);let d='M'+x.toFixed(1)+' '+y.toFixed(1),mid=null;
for(let st=0;st<420;st++){const e=E(x,y),m=Math.hypot(e[0],e[1])||1;const dx=sgn*e[0]/m*5,dy=sgn*e[1]/m*5;x+=dx;y+=dy;d+='L'+x.toFixed(1)+' '+y.toFixed(1);if(st==22)mid=[x,y,dx,dy];
if(x<box[0]||x>box[2]||y<box[1]||y>box[3])break;if(ch_.some(q_=>q_!==c_&&Math.hypot(x-q_[0],y-q_[1])<12&&q_[2]*sgn<0))break}
out+=`<path d="${d}" stroke="${col}" stroke-width="3" fill="none"/>`+(mid?arh(mid[0],mid[1],mid[2]*sgn,mid[3]*sgn,col,10):'')}
return FLC[key]=out}
F.ring=(s,p,k)=>{const a=i=>p.clean&&i>0?1e9:at(s,k+i);const cx=250,cy=780,Px=660;const top=[cx,cy-170],bot=[cx,cy+170];
const v=(el,sgn)=>{const dx=Px-el[0],dy=cy-el[1],d=Math.hypot(dx,dy);return [dx/d*105,dy/d*105]};const vt=v(top),vb=v(bot);
let o=g(a(0),`<ellipse cx="${cx}" cy="${cy}" rx="50" ry="170" fill="none" stroke="${AMB}" stroke-width="9"/>`+ln(110,cy,930,cy,MUT,3,'10 8')+cc(Px,cy,12,INK)+tx(Px,cy+50,'P',{s:36})+ln(cx,cy,cx,top[1],MUT,3)+tx(cx+12,cy-60,'R',{s:36,a:'start'})+ln(cx,cy+60,Px,cy+60,MUT,3)+tx((cx+Px)/2,cy+100,'z',{s:36}));
o+=g(a(1),cc(top[0],top[1],14,RED)+tx(top[0]-30,top[1]-22,'dq',{s:32,f:RED})+ar(a(1),Px,cy,Px+vt[0],cy+vt[1],AMB,8)+ln(Px,cy,Px+vt[0],cy,BLU,4,'6 6')+ln(Px+vt[0],cy,Px+vt[0],cy+vt[1],MUT,4,'6 6'));
o+=g(a(2),cc(bot[0],bot[1],14,RED)+ar(a(2),Px,cy,Px+vb[0],cy+vb[1],AMB,8)+ln(Px+vb[0],cy,Px+vb[0],cy+vb[1],MUT,4,'6 6')+tx(520,cy-215,'perpendicular parts cancel',{s:30,f:MUT,a:'middle'}));
o+=g(a(3),ar(a(3),Px,cy,Px+vt[0]*2,cy,BLU,13)+tx(Px+vt[0]*2-30,cy-30,'E',{s:44,f:BLU,w:700}));return o};
F.inf=(s,p,k)=>{const a=i=>at(s,k+i);const Px=520,Py=640,y0=880;return g(a(0),ln(90,y0,950,y0,AMB,14)+tx(110,y0+55,'← to infinity',{a:'start',s:30,f:MUT})+tx(930,y0+55,'to infinity →',{a:'end',s:30,f:MUT})+cc(Px,Py,13,INK)+tx(Px+28,Py-14,'P',{s:36})+ln(Px,Py,Px,y0,MUT,3,'8 8')+tx(Px-26,(Py+y0)/2,'r',{s:38})+tx(520,970,'θ₁ = θ₂ = 90°',{s:38,f:BLU,w:600}))+g(a(2),ar(a(2),Px,Py,Px,Py-150,BLU,13)+tx(Px+40,Py-120,'E',{s:44,f:BLU,w:700}))};
F.disc=(s,p,k)=>{const a=i=>p.clean&&i>0?1e9:at(s,k+i);const cx=300,cy=770,Px=800;
return g(a(0),`<ellipse cx="${cx}" cy="${cy}" rx="70" ry="200" fill="${CARD}" stroke="${AMB}" stroke-width="7"/>`+ln(cx,cy,930,cy,MUT,3,'10 8')+cc(Px,cy,12,INK)+tx(Px,cy+50,'P',{s:36})+ln(cx,cy+70,Px,cy+70,MUT,3)+tx((cx+Px)/2,cy+110,'z',{s:36})+tx(cx,cy+250,'radius R',{s:30,f:MUT}))
+g(a(1),[.3,.55,.8].map(f=>`<ellipse cx="${cx}" cy="${cy}" rx="${70*f}" ry="${200*f}" fill="none" stroke="${AMB}" stroke-width="3" opacity=".7"/>`).join('')+`<ellipse cx="${cx}" cy="${cy}" rx="${70*.62}" ry="${200*.62}" fill="none" stroke="${RED}" stroke-width="9"/>`+tx(cx,cy-250,'thin rings',{s:30,f:RED}))
+g(a(2),ar(a(2),Px,cy,Px+150,cy,BLU,13)+tx(Px+120,cy-30,'E',{s:44,f:BLU,w:700}))};
F.flprops=(s,p,k)=>{const a=i=>at(s,k+i);const P0=[200,930],P1=[520,430],P2=[860,930];const B=t=>[(1-t)**2*P0[0]+2*(1-t)*t*P1[0]+t*t*P2[0],(1-t)**2*P0[1]+2*(1-t)*t*P1[1]+t*t*P2[1]];const T=t=>[2*(1-t)*(P1[0]-P0[0])+2*t*(P2[0]-P1[0]),2*(1-t)*(P1[1]-P0[1])+2*t*(P2[1]-P1[1])];
const b=B(.3),tv=T(.3),tl=Math.hypot(...tv);const mid=B(.5),mt=T(.5);
return g(a(0),`<path d="M${P0[0]} ${P0[1]}Q${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}" stroke="${BLU}" stroke-width="5" fill="none"/>`+arh(mid[0],mid[1],mt[0],mt[1],BLU,14))
+g(a(1),cc(b[0],b[1],10,AMB)+ar(a(1),b[0],b[1],b[0]+tv[0]/tl*150,b[1]+tv[1]/tl*150,AMB,8)+tx(b[0]+tv[0]/tl*150+40,b[1]+tv[1]/tl*150+20,'E',{s:42,f:AMB,w:700})+tx(b[0]-130,b[1]-30,'tangent = direction of E',{s:28,f:AMB,a:'middle'}))
+g(a(2),ch(P0[0],P0[1],1,34)+ch(P2[0],P2[1],0,34)+tx(P0[0],P0[1]+80,'start',{s:28,f:MUT})+tx(P2[0],P2[1]+80,'end',{s:28,f:MUT}))};
F.fpat=(s,p,k)=>{const a=i=>at(s,k+i);const PW=860,PH=255;const pan=(i,ox,oy,title,ch_)=>{ch_=ch_.map(c_=>[c_[0]*2.05,c_[1],c_[2]]);const tr=trace('pan'+i,ch_,14,[3,3,PW-3,PH-3]);return g(a(i),card(ox,oy,PW,PH)+`<svg x="${ox}" y="${oy}" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}" overflow="hidden">${tr}${ch_.map(c_=>cc(c_[0],c_[1],14,c_[2]>0?RED:NEG)+tx(c_[0],c_[1]+7,c_[2]>0?'+':'−',{s:22,f:'#0F1B2D',w:700})).join('')}</svg>`+tx(ox+18,oy+32,title,{a:'start',s:28,f:MUT}))};
let o=pan(0,80,480,'Single +',[[210,135,1]])+pan(1,980,480,'Dipole',[[120,135,1],[300,135,-1]])+pan(2,80,755,'Two equal +',[[120,135,1],[300,135,1]]);
let pl='';for(let i=0;i<14;i++)pl+=arrow(60+i*58,60,60+i*58,195,BLU,1,5);
o+=g(a(3),card(980,755,PW,PH)+`<rect x="1020" y="785" width="780" height="10" fill="${RED}"/><rect x="1020" y="975" width="780" height="10" fill="${NEG}"/><svg x="980" y="755" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}">${pl}</svg>`+tx(998,787,'Plates',{a:'start',s:28,f:MUT}));return o};
F.nocross=(s,p,k)=>{const a=i=>at(s,k+i);return g(a(0),`<path d="M180 960L860 600" stroke="${BLU}" stroke-width="6"/><path d="M180 600L860 960" stroke="${BLU}" stroke-width="6"/>`+arh(740,666,1,-.53,BLU,14)+arh(740,894,1,.53,BLU,14))+g(a(1),cc(520,780,12,INK)+ar(a(1),520,780,640,716,AMB,8)+ar(a(1)+.6,520,780,640,844,AMB,8)+tx(690,700,'E?',{s:36,f:AMB,w:700})+tx(690,870,'E?',{s:36,f:AMB,w:700})+tx(520,1000,'Two directions at one point: impossible',{s:36,f:RED,w:600}))};
F.flux=(s,p,k)=>{const a=i=>at(s,k+i);const cx=600,cy=790,th=40*Math.PI/180;const nx=Math.cos(th),ny=-Math.sin(th),tx_=Math.sin(th),ty=Math.cos(th);let ea='';for(let i=0;i<5;i++)ea+=arrow(120,610+i*85,300,610+i*85,BLU,1,6);
return g(a(0),ea+tx(210,570,'uniform E',{s:34,f:BLU,w:600}))
+g(a(1),`<path d="M${cx-tx_*160} ${cy-ty*160}L${cx+tx_*160} ${cy+ty*160}" stroke="${AMB}" stroke-width="14"/>`+ar(a(1),cx,cy,cx+nx*190,cy+ny*190,AMB,8)+tx(cx+nx*190+30,cy+ny*190-14,'A',{s:44,f:AMB,w:700})+ln(cx,cy,cx+230,cy,MUT,3,'8 8')+`<path d="M${cx+100} ${cy}A100 100 0 0 0 ${cx+100*nx} ${cy+100*ny}" stroke="${INK}" stroke-width="4" fill="none"/>`+tx(cx+130,cy-28,'θ',{s:38,w:700}))
+g(a(3),tx(520,1018,'θ = 0°  →  EA (max)     θ = 90°  →  0',{s:34,f:MUT,w:600}))};
F.closed=(s,p,k)=>{const a=i=>at(s,k+i);const cx=520,cy=790;let ea='';for(let i=0;i<5;i++)ea+=arrow(110,640+i*70,930,640+i*70,MUT,1,5);
return g(a(0),`<ellipse cx="${cx}" cy="${cy}" rx="190" ry="190" fill="none" stroke="${AMB}" stroke-width="7" stroke-dasharray="14 10"/>`)+g(a(1),ea)+g(a(2),tx(250,990,'in  (−)',{s:38,f:BLU,w:700})+tx(790,990,'out  (+)',{s:38,f:AMB,w:700}))+g(a(3),tx(cx,560,'net flux = 0',{s:44,f:INK,w:700}))};
F.shapes3=(s,p,k)=>{const a=i=>at(s,k+i);const ar3=(x,y)=>[0,1,2].map(i=>arrow(x,y+i*52-52,x+50,y+i*52-52,BLU,1,5)).join('');const pnl=(x,at_,name,fig,cap)=>g(at_,card(x,520,280,470)+tx(x+140,575,name,{s:34,f:AMB,w:700})+fig+tx(x+140,950,cap,{s:32,f:INK,w:600}));
return pnl(80,a(0),'Hemisphere',ar3(100,760)+`<path d="M190 670A90 90 0 0 1 190 850Z" fill="${CARD}" stroke="${AMB}" stroke-width="6"/>`,'EπR²')+pnl(380,a(1),'Cylinder',ar3(400,760)+`<rect x="465" y="700" width="140" height="120" fill="${CARD}" stroke="${AMB}" stroke-width="6"/><ellipse cx="465" cy="760" rx="22" ry="60" fill="${CARD}" stroke="${AMB}" stroke-width="6"/><ellipse cx="605" cy="760" rx="22" ry="60" fill="none" stroke="${AMB}" stroke-width="6"/>`,'net flux = 0')+pnl(680,a(2),'Cube',ar3(700,760)+`<rect x="770" y="700" width="110" height="110" fill="${CARD}" stroke="${AMB}" stroke-width="6"/><path d="M770 700L795 676L905 676L880 700M905 676L905 786L880 810" fill="none" stroke="${AMB}" stroke-width="6"/>`,'net flux = 0')};
F.gauss=(s,p,k)=>{const a=i=>at(s,k+i);const cx=470,cy=780;let o=g(a(0),`<ellipse cx="${cx}" cy="${cy}" rx="260" ry="190" fill="none" stroke="${AMB}" stroke-width="7" stroke-dasharray="14 10"/>`+tx(cx,cy-230,'Gaussian surface',{s:32,f:AMB,w:600}));
if(p.simple)return o+g(a(0),ch(cx,cy,1,46));
o+=g(a(1),ch(cx-100,cy-20,1,38)+ch(cx+80,cy+30,0,38)+tx(cx,cy+130,'enclosed charges',{s:30,f:MUT}));
o+=g(a(3),ch(870,640,1,34)+ar(a(3),836,660,520,700,MUT,5)+tx(700,585,'outside charge',{s:30,f:MUT})+tx(cx,1010,'enters and leaves: net flux 0',{s:32,f:BLU,w:600}));return o};
F.gsurf=(s,p,k)=>{const a=i=>at(s,k+i);const pn=(x,at_,name,fig,cap)=>g(at_,card(x,520,280,470)+tx(x+140,575,name,{s:32,f:AMB,w:700})+fig+tx(x+140,950,cap,{s:32,f:INK,w:600}));
return pn(80,a(0),'Spherical',ch(220,760,1,30)+cc(220,760,120,'none',`stroke="${AMB}" stroke-width="5" stroke-dasharray="12 8"`),'Gaussian sphere')+pn(380,a(1),'Cylindrical',ln(520,640,520,880,RED,10)+`<rect x="460" y="680" width="120" height="160" fill="none" stroke="${AMB}" stroke-width="5" stroke-dasharray="12 8"/><ellipse cx="520" cy="680" rx="60" ry="18" fill="none" stroke="${AMB}" stroke-width="5" stroke-dasharray="12 8"/>`+tx(520,905,'line charge',{s:26,f:MUT}),'coaxial cylinder')+pn(680,a(2),'Planar',ln(700,770,860,770,RED,12)+`<rect x="740" y="700" width="80" height="140" fill="none" stroke="${AMB}" stroke-width="5" stroke-dasharray="12 8"/>`+tx(780,880,'sheet (edge on)',{s:26,f:MUT}),'pillbox')};
F.sphq=(s,p,k)=>{const a=i=>at(s,k+i);const cx=520,cy=790;let ra='';for(let i=0;i<8;i++){const an=i*Math.PI/4;ra+=arrow(cx+160*Math.cos(an),cy+160*Math.sin(an),cx+225*Math.cos(an),cy+225*Math.sin(an),RED,1,7)}
return g(a(0),ch(cx,cy,1,40)+tx(cx,cy-60,'',{s:20}))+g(a(1),cc(cx,cy,145,'none',`stroke="${AMB}" stroke-width="5" stroke-dasharray="12 8"`)+ra+ln(cx,cy,cx+102,cy-102,MUT,3)+tx(cx+80,cy-60,'r',{s:36}))+g(a(2),tx(cx,525,'E same everywhere, along dA',{s:32,f:MUT,w:600}))};
// ===== Part C figures =====
F.gline=(s,p,k)=>{const a=i=>at(s,k+i);const x=480;let ra='';[700,770,840].forEach(y=>{ra+=arrow(650,y,770,y,RED,1,6)+arrow(310,y,190,y,RED,1,6)});
return g(a(0),ln(x,570,x,960,AMB,12)+tx(x+50,560,'line charge λ',{a:'start',s:30,f:AMB}))
+g(a(1),ra)
+g(a(2),`<path d="M330 640L330 900M630 640L630 900" stroke="${BLU}" stroke-width="5" stroke-dasharray="12 8" fill="none"/><ellipse cx="${x}" cy="640" rx="150" ry="40" fill="none" stroke="${BLU}" stroke-width="5" stroke-dasharray="12 8"/><ellipse cx="${x}" cy="900" rx="150" ry="40" fill="none" stroke="${BLU}" stroke-width="5" stroke-dasharray="12 8"/>`+ln(x,770,630,770,INK,3)+tx(560,758,'r',{s:34})+tx(770,880,'length l',{s:30,f:BLU}))
+g(a(3),tx(520,1005,'flat ends: no flux',{s:32,f:RED,w:600}))};
F.gEr=(s,p,k)=>{const a=i=>at(s,k+i);const x0=140,y0=1000,W=760,H=420,Rx=x0+W*.4;const f=r=>p.t=='shell'?(r<1?0:1/(r*r)):p.t=='sphere'?(r<1?r:1/(r*r)):(r<1?r:1/r);let d='';
const pts=[];for(let i=0;i<=160;i++){const r=i/160*2.5+0.001;pts.push([x0+Rx-x0>0?x0+r/2.5*W*1:0,f(r)])}
let path='';let first=true;for(let i=0;i<=200;i++){const r=i/200*2.5;const y=f(r);const X=x0+(r/2.5)*W,Y=y0-y*H*.95;if(p.t=='shell'&&Math.abs(r-1)<1.3/200){path+=`L${X.toFixed(1)} ${y0} L${X.toFixed(1)} ${(y0-H*.95).toFixed(1)}`;continue}path+=(first?'M':'L')+X.toFixed(1)+' '+Y.toFixed(1);first=false}
const RX_=x0+W/2.5;const lab=p.t=='shell'?'E = 0 inside':p.t=='sphere'?'E ∝ r inside':'E ∝ r inside';const lab2=p.t=='cyl'?'E ∝ 1/r outside':'E ∝ 1/r² outside';
return g(a(0),ln(x0,y0,x0+W+30,y0,INK,4)+ln(x0,y0,x0,y0-H-40,INK,4)+tx(x0+W+10,y0-18,'r',{s:40})+tx(x0-10,y0-H-60,'E',{s:40})+ln(RX_,y0,RX_,y0-H*.95,MUT,3,'8 8')+tx(RX_,y0+48,'R',{s:36,f:MUT}))
+g(a(1),`<path d="${path}" stroke="${AMB}" stroke-width="7" fill="none"/>`+tx(x0+(RX_-x0)*.5,y0-45,lab,{s:30,f:BLU,w:600}))
+g(a(2),tx(RX_+70,y0-H*.88,lab2,{s:32,f:AMB,w:600,a:'start'}))};
F.sheet=(s,p,k)=>{const a=i=>at(s,k+i);const y=770;let up='';[[440,1],[520,1]].forEach(c_=>{up+=arrow(c_[0],690,c_[0],600,RED,1,6)+arrow(c_[0],850,c_[0],940,RED,1,6)});
return g(a(0),ln(110,y,900,y,AMB,14)+tx(500,1010,'infinite sheet, density σ (edge-on)',{s:30,f:AMB}))+g(a(1),[250,740].map(x=>arrow(x,y-30,x,y-130,RED,1,6)+arrow(x,y+30,x,y+130,RED,1,6)).join('')+tx(150,y-100,'E',{s:40,f:RED,w:700}))
+g(a(2),`<rect x="400" y="650" width="160" height="240" fill="none" stroke="${BLU}" stroke-width="5" stroke-dasharray="12 8"/>`+tx(585,640,'pillbox',{s:34,f:BLU,w:600,a:'start'}))+g(a(3),up+tx(385,672,'cap A',{s:30,f:INK,a:'end'})+tx(385,885,'cap A',{s:30,f:INK,a:'end'}))};
F.conc=(s,p,k)=>{const a=i=>at(s,k+i);const cx=560,cy=770;const dsh=(r,col)=>cc(cx,cy,r,'none',`stroke="${col}" stroke-width="5" stroke-dasharray="12 8"`);
return g(a(0),cc(cx,cy,80,'none',`stroke="${RED}" stroke-width="9"`)+cc(cx,cy,160,'none',`stroke="${NEG}" stroke-width="9"`)+tx(cx+62,cy-70,'a',{s:34,f:RED})+tx(cx+135,cy-135,'b',{s:34,f:NEG})+tx(cx,cy+10,'Q₁',{s:34,f:RED,w:700})+tx(cx+140,cy+195,'Q₂',{s:34,f:NEG,w:700}))
+g(a(1),dsh(35,BLU)+tx(100,540,'r < a',{a:'start',s:36,f:BLU,w:600}))+g(a(2),dsh(120,AMB)+tx(100,595,'a < r < b',{a:'start',s:36,f:AMB,w:600}))+g(a(3),dsh(215,INK)+tx(100,650,'r > b',{a:'start',s:36,f:INK,w:600}))};
F.twosheets=(s,p,k)=>{const a=i=>at(s,k+i);const xl=330,xr=720;let mid='';[620,710,800,890,970].forEach(y=>mid+=arrow(xl+25,y,xr-25,y,BLU,1,6));
return g(a(0),`<rect x="${xl-8}" y="540" width="16" height="470" fill="${RED}"/><rect x="${xr-8}" y="540" width="16" height="470" fill="${NEG}"/>`+tx(xl,525,'+σ',{s:40,f:RED,w:700})+tx(xr,525,'−σ',{s:40,f:NEG,w:700}))+g(a(2),mid+tx((xl+xr)/2,590,'σ / ε₀',{s:40,f:BLU,w:700}))+g(a(3),tx(170,780,'E = 0',{s:40,f:MUT,w:700})+tx(880,780,'E = 0',{s:40,f:MUT,w:700}))};
F.dipole=(s,p,k)=>{const a=i=>at(s,k+i);const cy=800,xn=360,xp=680;let ax='';if(p.axes)ax=ln(100,cy,940,cy,MUT,3,'10 8')+ln(520,520,520,1010,MUT,3,'10 8')+tx(870,cy-20,'axial line',{s:28,f:MUT,a:'end'})+tx(540,1000,'equatorial line',{s:28,f:MUT,a:'start'});
return g(a(0),ax+ch(xn,cy,0,46)+ch(xp,cy,1,46)+ln(xn,cy+80,xp,cy+80,INK,3)+ln(xn,cy+65,xn,cy+95,INK,3)+ln(xp,cy+65,xp,cy+95,INK,3)+tx(520,cy+130,'2a',{s:38}))+g(a(1),ar(a(1),xn,cy-100,xp,cy-100,AMB,10)+tx(520,cy-125,'p',{s:46,f:AMB,w:700})+tx(520,cy-180,'from −q to +q',{s:30,f:MUT}))};
F.axial=(s,p,k)=>{const a=i=>at(s,k+i);const xn=250,xp=410,cy=800,Px=800;
return g(a(0),ln(100,cy,940,cy,MUT,3,'10 8')+ch(xn,cy,0,36)+ch(xp,cy,1,36)+cc(Px,cy,13,INK)+tx(Px,cy+55,'P',{s:36})+ln(330,cy+90,Px,cy+90,INK,3)+tx(570,cy+135,'r',{s:38}))
+g(a(1),ar(a(1),Px,cy-30,Px+170,cy-30,AMB,9)+tx(Px+85,cy-60,'E₊ (larger)',{s:28,f:AMB})+ar(a(1)+.8,Px,cy+30,Px-110,cy+30,AMB,9)+tx(Px-55,cy+68,'E₋',{s:28,f:AMB}))
+g(a(2),ar(a(2),Px,cy-110,Px+60,cy-110,BLU,13)+tx(Px+30,cy-145,'E net',{s:32,f:BLU,w:700})+tx(330,cy-130,'p →',{s:38,f:AMB,w:700}))};
F.eqf=(s,p,k)=>{const a=i=>at(s,k+i);const xn=360,xp=680,cy=930,Px=520,Py=610;const L=150,d=Math.hypot(160,320);const e1=[-160/d*L,-320/d*L],e2=[-160/d*L,320/d*L];
return g(a(0),ln(520,520,520,cy,MUT,3,'10 8')+ch(xn,cy,0,38)+ch(xp,cy,1,38)+cc(Px,Py,13,INK)+tx(Px+34,Py-14,'P',{s:36})+tx(Px+30,(Py+cy)/2,'r',{s:38})+tx(520,cy+90,'dipole axis →',{s:28,f:MUT}))
+g(a(1),ln(Px,Py,xp,cy,MUT,3,'8 8')+ln(Px,Py,xn,cy,MUT,3,'8 8')+ar(a(1),Px,Py,Px+e1[0],Py+e1[1],AMB,9)+tx(Px+e1[0]-70,Py+e1[1]-10,'E₊',{s:32,f:AMB,w:700})+ar(a(1)+.8,Px,Py,Px+e2[0],Py+e2[1],AMB,9)+tx(Px+e2[0]-70,Py+e2[1]+30,'E₋',{s:32,f:AMB,w:700}))
+g(a(2),ln(Px+e1[0],Py+e1[1],Px+2*e1[0],Py,MUT,3,'8 8')+ln(Px+e2[0],Py+e2[1],Px+2*e1[0],Py,MUT,3,'8 8')+ar(a(2),Px,Py,Px+2*e1[0],Py,BLU,13)+tx(Px+2*e1[0]-20,Py-34,'E net',{s:34,f:BLU,w:700}))};
// ===== Part D figures =====
F.dtorque=(s,p,k)=>{const a=i=>at(s,k+i);const cx=480,cy=790,L=150,th=Math.PI/4;const dx=L*Math.cos(th),dy=L*Math.sin(th);let E='';[620,700,780,860,940].forEach(y=>E+=arrow(110,y,250,y,BLU,1,6));
return g(a(0),E+tx(180,590,'uniform E',{s:32,f:BLU}))
+g(a(0)+.5,ln(cx-dx,cy+dy,cx+dx,cy-dy,INK,6)+ch(cx-dx,cy+dy,0,34)+ch(cx+dx,cy-dy,1,34)+ar(a(0)+.5,cx,cy,cx+dx*.9,cy-dy*.9,AMB,8)+tx(cx+dx*.9+30,cy-dy*.9+30,'p',{s:40,f:AMB,w:700})+ln(cx,cy,cx+230,cy,MUT,3,'8 8')+tx(cx+150,cy-20,'θ',{s:36,f:INK}))
+g(a(1),ar(a(1),cx+dx,cy-dy,cx+dx+130,cy-dy,RED,9)+tx(cx+dx+70,cy-dy-30,'qE',{s:34,f:RED,w:700})+ar(a(1)+.6,cx-dx,cy+dy,cx-dx-130,cy+dy,RED,9)+tx(cx-dx-70,cy+dy+50,'qE',{s:34,f:RED,w:700}))
+g(a(2),tx(cx,1000,'equal and opposite: no net force, only rotation',{s:30,f:MUT}))};
F.dpe=(s,p,k)=>{const a=i=>at(s,k+i);const x0=130,y0=800,W=760,H=170;let path='';for(let i=0;i<=120;i++){const t=i/120*Math.PI*2;const X=x0+t/(2*Math.PI)*W,Y=y0+H*Math.cos(t)*-1*-1;path+=(i?'L':'M')+X.toFixed(1)+' '+(y0-(-Math.cos(t))*H*-1).toFixed(1)}
// U=-pE cos(th): minimum at 0, max at pi (y down => min at bottom)
path='';for(let i=0;i<=120;i++){const t=i/120*Math.PI*2;path+=(i?'L':'M')+(x0+t/(2*Math.PI)*W).toFixed(1)+' '+(y0-Math.cos(t)*H).toFixed(1)}
// y0-cos*H : at theta=0 -> high; we want U min at 0 so invert
path='';for(let i=0;i<=120;i++){const t=i/120*Math.PI*2;path+=(i?'L':'M')+(x0+t/(2*Math.PI)*W).toFixed(1)+' '+(y0+Math.cos(t)*H).toFixed(1)}
return g(a(0),ln(x0,y0,x0+W+30,y0,INK,4)+ln(x0,y0-H-50,x0,y0+H+50,INK,4)+tx(x0+W+10,y0-18,'θ',{s:40})+tx(x0+20,y0-H-70,'U',{s:40,a:'start'})+tx(x0+W/2,y0+48,'π',{s:30,f:MUT})+tx(x0+W,y0+48,'2π',{s:30,f:MUT}))
+g(a(1),`<path d="${path}" stroke="${AMB}" stroke-width="7" fill="none"/>`)
+g(a(2),cc(x0,y0+H,14,'#7CE0A0')+tx(x0+30,y0+H+50,'θ = 0: minimum, −pE',{s:30,f:BLU,a:'start'}))
+g(a(3),cc(x0+W/2,y0-H,14,RED)+tx(x0+W/2,y0-H-30,'θ = π: maximum, +pE',{s:30,f:RED}))};
F.deq=(s,p,k)=>{const a=i=>at(s,k+i);const pan=(cx,cy,up,col,lab)=>{const d=up?1:-1;return ln(cx-120,cy,cx+120,cy,INK,6)+ch(cx-120,cy,up?0:1,32)+ch(cx+120,cy,up?1:0,32)+ar(0,cx-70,cy-80,cx+70,cy-80,col,9)+tx(cx,cy+90,lab,{s:32,f:col,w:600})};
let E='';[640,700].forEach(y=>E+='');
return g(a(0),tx(260,610,'stable',{s:38,f:BLU,w:700})+pan(260,790,true,BLU,'p ∥ E · θ = 0')+tx(780,610,'unstable',{s:38,f:RED,w:700})+pan(780,790,false,RED,'p anti ∥ E · θ = π')+arrow(90,960,430,960,BLU,1,6)+arrow(610,960,950,960,BLU,1,6)+tx(260,1005,'E →',{s:30,f:BLU})+tx(780,1005,'E →',{s:30,f:BLU}))};
F.dnu=(s,p,k)=>{const a=i=>at(s,k+i);const cx=560,cy=800;let fl='';[[100,700,420,740,2],[100,760,420,780,1.4],[100,820,420,820,1],[100,880,420,860,1.4],[100,940,420,900,2]].forEach(l=>fl+=`<path d="M${l[0]} ${l[1]} L${l[2]} ${l[3]}" stroke="${BLU}" stroke-width="3" fill="none"/>`);
return g(a(0),`<path d="M110 640 L500 760 M110 960 L500 840" stroke="${BLU}" stroke-width="4" fill="none"/>`+`<path d="M110 700 L500 780 M110 900 L500 820" stroke="${BLU}" stroke-width="4" fill="none"/>`+tx(190,600,'strong field here',{s:28,f:BLU})+tx(470,1010,'weak',{s:28,f:MUT}))
+g(a(1),ch(640,780,0,30)+ch(760,780,1,30)+ln(640,780,760,780,INK,6)+tx(700,720,'p',{s:36,f:AMB,w:700}))
+g(a(2),ar(a(2),640,740,470,740,BLU,9)+ar(a(2)+.3,760,760,830,760,RED,9)+tx(580,700,'F₁',{s:30,f:BLU})+tx(820,720,'F₂',{s:30,f:RED})+tx(700,980,'F₁ ≠ F₂ : net force',{s:32,f:AMB,w:600}))};
F.cubeq=(s,p,k)=>{const a=i=>at(s,k+i);const x=330,y=560,S=300,o=110;const cube=`<rect x="${x}" y="${y+o/2}" width="${S}" height="${S}" fill="none" stroke="${AMB}" stroke-width="5"/><rect x="${x+o}" y="${y}" width="${S}" height="${S}" fill="none" stroke="${AMB}" stroke-width="5"/>`+[[0,0],[S,0],[0,S],[S,S]].map(c=>ln(x+c[0],y+o/2+c[1],x+o+c[0],y+c[1],AMB,5)).join('');
return g(a(0),cube+cc(x+S/2+o/2,y+S/2+o/4,14,RED)+tx(x+S/2+o/2+30,y+S/2+o/4-20,'q',{s:38,f:RED,w:700,a:'start'})+tx(x+S/2+o/2,y+S+o/2+50,'q at the centre',{s:30,f:MUT}))
+g(a(1),tx(x+S/2+o/2,y+S+o/2+95,'each face gets q / 6ε₀',{s:34,f:BLU,w:600}))};
F.osc=(s,p,k)=>{const a=i=>at(s,k+i);const cx=480,cy=790;const t=0.35,dx=150*Math.cos(t),dy=150*Math.sin(t);let E='';[620,690,760,830,900].forEach(y=>E+=arrow(110,y,270,y,BLU,1,6));
return g(a(0),E+ln(cx-dx,cy+dy,cx+dx,cy-dy,INK,6)+ch(cx-dx,cy+dy,0,32)+ch(cx+dx,cy-dy,1,32)+`<path d="M${cx+190} ${cy-70} A190 190 0 0 1 ${cx+190} ${cy+70}" stroke="${AMB}" stroke-width="5" fill="none"/>`+tx(cx+250,cy+8,'swings',{s:30,f:AMB,a:'start'}))
+g(a(1),tx(cx,1000,'small angle: torque ∝ θ → simple harmonic',{s:32,f:BLU,w:600}))};

// ===== v2 figures (sentence-synced) =====
const pl=(a0,d=2.2)=>{const u=t-a0;return u<0||u>d?0:Math.sin(u/d*Math.PI)};
const win=(a0,a1,body)=>`<g opacity="${(A(a0)*(1-A(a1))).toFixed(3)}" transform="translate(0 ${((1-A(a0))*18).toFixed(1)})">${body}</g>`;
const GRN2='#8FE5A0';
const arcp=(cx,cy,r,a1,a2,sw,col,w=4)=>{const p=an=>[cx+r*Math.sin(an),cy+r*Math.cos(an)];const A1=p(a1),A2=p(a2);return `<path d="M${A1[0]} ${A1[1]}A${r} ${r} 0 0 ${sw} ${A2[0]} ${A2[1]}" stroke="${col}" stroke-width="${w}" fill="none"/>`};
F.dens=(s,p,k)=>{const a=i=>at(s,k+i);
const cardT=(x,at_,t1)=>g(at_,card(x,520,280,450)+tx(x+140,580,t1,{s:34,f:AMB,w:700}));
const dots=(x1,x2,y,n)=>{let r='';for(let i=0;i<n;i++)r+=cc(x1+(x2-x1)*i/(n-1),y,6,RED);return r};
const sq=[[465,665],[520,665],[575,665],[465,715],[520,715],[575,715],[465,765],[520,765],[575,765]].map(q=>cc(q[0],q[1],6,RED)).join('');
const vol=[[790,700],[840,690],[870,740],[820,770],[780,750],[830,730],[800,725]].map(q=>cc(q[0],q[1],6,RED)).join('');
let o=cardT(80,a(1),'Rod')+cardT(380,a(1),'Surface')+cardT(680,a(1),'Volume');
o+=g(a(2),dots(120,320,770,9)+ln(120,770,320,770,AMB,6)+tx(220,830,'length L',{s:28,f:MUT})+tx(220,925,'λ = Q / L',{s:38,f:INK,w:600}))+`<g opacity="${pl(a(2)).toFixed(3)}">${ln(110,770,330,770,AMB,26)}</g>`;
o+=g(a(3),`<rect x="440" y="640" width="160" height="170" fill="none" stroke="${AMB}" stroke-width="6"/>`+sq+tx(520,860,'area A',{s:28,f:MUT})+tx(520,925,'σ = Q / A',{s:38,f:INK,w:600}))+`<g opacity="${(pl(a(3))*.45).toFixed(3)}"><rect x="440" y="640" width="160" height="170" fill="${AMB}"/></g>`;
o+=g(a(4),cc(820,730,90,'none',`stroke="${AMB}" stroke-width="6"`)+vol+tx(820,860,'volume V',{s:28,f:MUT})+tx(820,925,'ρ = Q / V',{s:38,f:INK,w:600}))+`<g opacity="${(pl(a(4))*.45).toFixed(3)}">${cc(820,730,90,AMB)}</g>`;
o+=g(a(5),ln(195,770,245,770,INK,16)+tx(220,730,'dq',{s:32,f:INK,w:700})+`<rect x="490" y="700" width="40" height="36" fill="${INK}" opacity=".9"/>`+tx(555,700,'dq',{s:32,f:INK,w:700})+cc(850,700,15,INK)+tx(895,690,'dq',{s:32,f:INK,w:700}));
return o};
F.rod=(s,p,k)=>{const a=i=>p.clean&&i>0?1e9:at(s,k+i);const Px=480,Py=640,y0=900,xl=250,xr=830,ex=690;
const th=atan=>Math.atan2(atan,y0-Py);const te=th(ex-Px),t1=th(Px-xl),t2=th(xr-Px);
let o=g(a(0),ln(xl,y0,xr,y0,AMB,14)+cc(Px,Py,13,INK)+tx(Px+30,Py-14,'P',{s:36})+ln(Px,Py,Px,y0,MUT,3,'8 8')+tx(Px-28,(Py+y0)/2+40,p.clean?'y':'r',{s:38})+tx(480,1040,p.clean?'length ℓ, density λ':'length L, density λ',{s:30,f:MUT}));
const eL=170;const ux=(Px-ex)/Math.hypot(Px-ex,Py-y0),uy=(Py-y0)/Math.hypot(Px-ex,Py-y0);
o+=g(a(1),ln(ex-12,y0,ex+12,y0,RED,22)+tx(ex,y0-30,'dx',{s:30,f:RED,w:700}))+win(a(1),a(3),ln(Px,y0+34,ex,y0+34,MUT,3)+tx((Px+ex)/2,y0+80,'x',{s:34,f:MUT})+ln(Px,Py,ex,y0,MUT,3,'8 8')+arcp(Px,Py,100,0,te,0,BLU,5)+tx(Px+40,Py+135,'θ',{s:38,f:BLU,w:700}));
o+=win(a(2),a(3),ar(a(2),Px,Py,Px+ux*eL,Py+uy*eL,AMB,9)+tx(Px+ux*eL-55,Py+uy*eL-10,'dE',{s:34,f:AMB,w:700}));
const cx_=Px+ux*eL,cy_=Py+uy*eL;
o+=win(a(2)+.8,a(3),ln(Px,Py,Px,cy_,BLU,3,'6 6')+ln(cx_,cy_,cx_,Py,GRN2,3,'6 6')+ln(Px,cy_,cx_,cy_,MUT,3,'6 6')+ar(a(2)+.8,Px,Py,Px,cy_,BLU,9)+ar(a(2)+1.6,Px,Py,cx_,Py,GRN2,9)+tx(Px+22,cy_+(Py-cy_)/2+60,'dE cosθ',{s:30,f:BLU,w:700,a:'start'})+tx(cx_+(Px-cx_)/2,Py+40,'dE sinθ',{s:30,f:GRN2,w:700}));
o+=g(a(3),ln(Px,Py,xl,y0,MUT,3,'8 8')+ln(Px,Py,xr,y0,MUT,3,'8 8')+arcp(Px,Py,170,0,t1*-1,1,BLU,5)+arcp(Px,Py,170,0,t2,0,BLU,5)+tx(Px-95,Py+245,'θ₁',{s:40,f:BLU,w:700})+tx(Px+110,Py+245,'θ₂',{s:40,f:BLU,w:700})+cc(xl,y0,10,RED)+cc(xr,y0,10,RED));
o+=g(a(4),ar(a(4),Px,Py,Px,Py-170,BLU,12)+tx(Px+24,Py-150,'E⊥',{s:42,f:BLU,w:700,a:'start'}));
o+=g(a(5),ar(a(5),Px,Py,Px-90,Py,GRN2,12)+tx(Px-100,Py-18,'E∥',{s:42,f:GRN2,w:700,a:'end'}));
return o};
F.arc=(s,p,k)=>{const a=i=>at(s,k+i);const ox=520,oy=790,R=190,ph=35*Math.PI/180;
const pt=an=>[ox+R*Math.sin(an),oy-R*Math.cos(an)];const e=pt(ph),m=pt(-ph);const L=135;const ux=-Math.sin(ph),uy=Math.cos(ph);
const seg=(an,col)=>{const q1=pt(an-.07),q2=pt(an+.07);return ln(q1[0],q1[1],q2[0],q2[1],col,22)};
let o=g(a(0),`<path d="M${ox-R} ${oy}A${R} ${R} 0 0 1 ${ox+R} ${oy}" stroke="${AMB}" stroke-width="12" fill="none"/>`+cc(ox,oy,12,INK)+tx(ox-26,oy+44,'O',{s:36,a:'end'})+ln(ox,oy,ox-R*.707,oy-R*.707,MUT,3,'6 6')+tx(ox-R*.4-24,oy-R*.4-20,'R',{s:34,f:MUT})+ln(ox,oy+190,ox,oy-R-40,MUT,3,'10 8')+tx(ox+16,oy-R-52,'axis of symmetry',{s:26,f:MUT,a:'start'}));
o+=g(a(1),seg(ph,RED)+ln(ox,oy,e[0],e[1],MUT,3,'6 6')+arcp(ox,oy-0,0,0,0,0,BLU,1)+`<path d="M${ox} ${oy-95}A95 95 0 0 1 ${ox+95*Math.sin(ph)} ${oy-95*Math.cos(ph)}" stroke="${BLU}" stroke-width="5" fill="none"/>`+tx(ox+36,oy-112,'θ',{s:38,f:BLU,w:700,a:'start'})+tx(e[0]+50,e[1]-24,'dθ',{s:30,f:RED,w:700}));
o+=win(a(2),a(4),ar(a(2),ox,oy,ox+ux*L,oy+uy*L,AMB,9)+tx(ox+ux*L-56,oy+uy*L+4,'dE',{s:34,f:AMB,w:700}));
o+=win(a(2)+.8,a(4),ln(ox,oy,ox,oy+uy*L,BLU,3,'6 6')+ln(ox+ux*L,oy+uy*L,ox,oy+uy*L,MUT,3,'6 6')+ln(ox+ux*L,oy+uy*L,ox+ux*L,oy,MUT,3,'6 6')+ar(a(2)+.8,ox,oy,ox,oy+uy*L,BLU,9)+ar(a(2)+1.6,ox,oy,ox+ux*L,oy,GRN2,9)+tx(ox+18,oy+uy*L*.5+10,'dE cosθ',{s:28,f:BLU,w:700,a:'start'})+tx(ox+ux*L-40,oy-16,'dE sinθ',{s:28,f:GRN2,w:700}));
o+=g(a(3),seg(-ph,RED)+ln(ox,oy,m[0],m[1],MUT,3,'6 6')+ar(a(3),ox,oy,ox-ux*L,oy+uy*L,AMB,9)+ar(a(3)+.6,ox,oy,ox-ux*L,oy,GRN2,9)+tx(ox-60,oy+90,'sideways parts cancel',{s:30,f:MUT,a:'end'}));
o+=g(a(4),ar(a(4),ox,oy,ox,oy+uy*L*2,BLU,13)+tx(ox+30,oy+uy*L*2-6,'E',{s:44,f:BLU,w:700,a:'start'}));
return o};
// ===== Part D figures v2 =====
F.thirdq=(s,p,k)=>{const a=i=>at(s,k+i);
let o=g(a(0),ch(190,690,1,48)+tx(190,775,'q₁ (larger)',{s:28,f:MUT})+ch(750,690,1,30)+tx(750,755,'q₂ (smaller)',{s:28,f:MUT}));
o+=g(a(1),cc(590,690,13,INK)+tx(590,650,'X',{s:34,f:INK,w:700})+ar(a(1),590,690,690,690,RED,8)+ar(a(1)+.5,590,690,490,690,BLU,8)+tx(470,830,'same sign: X lies between, near q₂',{s:30,f:AMB,w:600}));
o+=g(a(2),ch(190,930,1,48)+ch(500,930,0,30)+cc(740,930,13,INK)+tx(740,890,'X',{s:34,f:INK,w:700})+ar(a(2),740,930,840,930,RED,8)+ar(a(2)+.5,740,930,640,930,BLU,8)+tx(470,1030,'opposite sign: X lies outside, near the smaller',{s:30,f:AMB,w:600}));
return o};
F.torqkey=(s,p,k)=>{const a=i=>at(s,k+i);
let o=g(a(0),tx(290,610,'θ = 90°',{s:36,f:BLU,w:700})+ar(a(0),110,660,470,660,BLU,6)+tx(490,670,'E',{s:34,f:BLU,w:700,a:'start'})+ln(290,720,290,880,INK,6)+ch(290,720,1,32)+ch(290,880,0,32)+ar(a(0)+.4,322,720,420,720,RED,8)+ar(a(0)+.4,258,880,160,880,RED,8)+`<path d="M215 770A100 100 0 0 0 365 830" stroke="${AMB}" stroke-width="7" fill="none"/>`+tx(290,1030,'τ = pE  (maximum)',{s:34,f:AMB,w:700}));
o+=g(a(1),tx(740,610,'θ = 0° or 180°',{s:36,f:BLU,w:700})+ar(a(1),600,660,880,660,BLU,6)+tx(900,670,'E',{s:34,f:BLU,w:700,a:'start'})+ln(680,800,820,800,INK,6)+ch(820,800,1,32)+ch(680,800,0,32)+ar(a(1)+.4,852,800,930,800,RED,8)+ar(a(1)+.4,648,800,570,800,RED,8)+tx(740,1030,'τ = 0  (forces on one line)',{s:34,f:AMB,w:700}));
o+=g(a(2),cc(800,900,30,'none',`stroke="${GRN2}" stroke-width="5"`)+ln(783,883,817,917,GRN2,6)+ln(817,883,783,917,GRN2,6)+tx(800,975,'τ ⟂ plane of p and E',{s:26,f:GRN2,w:600}));
return o};
F.nonuni=(s,p,k)=>{const a=i=>at(s,k+i);const cx=480,cy=800,R=210;let sh='';for(let i=0;i<7;i++){const r=R*(1-i/7);sh+=cc(cx,cy,r,AMB,`opacity="${(0.07+i*0.045).toFixed(3)}"`)}
let o=g(a(0),sh+cc(cx,cy,R,'none',`stroke="${AMB}" stroke-width="5"`)+tx(cx,cy+R+55,'ρ changes with r',{s:32,f:AMB,w:600}));
const r1=130,dr=24;o+=g(a(1),cc(cx,cy,r1+dr/2,'none',`stroke="${BLU}" stroke-width="${dr}" opacity=".85"`)+tx(cx+r1+40,cy-r1-18,'shell: thickness dr',{s:28,f:BLU,w:700,a:'start'}));
o+=g(a(2),cc(cx,cy,r1+dr+10,'none',`stroke="${INK}" stroke-width="5" stroke-dasharray="12 8"`)+ln(cx,cy,cx-(r1+dr+10)*.71,cy-(r1+dr+10)*.71,INK,3)+tx(cx-90,cy-60,'r',{s:36})+tx(cx,cy+R+105,'Gaussian sphere of radius r',{s:28,f:INK}));
return o};
F.cubeq=(s,p,k)=>{const a=i=>at(s,k+i);const x=330,y=560,S=300,o=110;const cube=`<rect x="${x}" y="${y+o/2}" width="${S}" height="${S}" fill="none" stroke="${AMB}" stroke-width="5"/><rect x="${x+o}" y="${y}" width="${S}" height="${S}" fill="none" stroke="${AMB}" stroke-width="5"/>`+[[0,0],[S,0],[0,S],[S,S]].map(c=>ln(x+c[0],y+o/2+c[1],x+o+c[0],y+c[1],AMB,5)).join('');
const mx=x+S/2+o/2,my=y+S/2+o/4;
let r=g(a(0),cube+cc(mx,my,14,RED)+tx(mx+28,my-18,'q',{s:38,f:RED,w:700,a:'start'})+tx(mx,y+S+o/2+48,'q at the centre',{s:30,f:MUT}));
r+=g(a(1),tx(mx,y+S+o/2+92,'each face gets q / 6ε₀',{s:34,f:BLU,w:600}));
const hS=S/2,ho=o/2;
r+=g(a(2),`<path d="M${x+hS} ${y+o/2}L${x+hS} ${y+o/2+S}M${x} ${y+o/2+hS}L${x+S} ${y+o/2+hS}M${x+o+hS} ${y}L${x+o+hS} ${y+S}M${x+o} ${y+hS}L${x+o+S} ${y+hS}M${x+hS+ho} ${y+o/4}L${x+hS+ho} ${y+o/4+S}M${x+ho} ${y+o/4+hS}L${x+S+ho} ${y+o/4+hS}" stroke="${MUT}" stroke-width="3" stroke-dasharray="8 8" fill="none"/>`+tx(mx,y-28,'8 equal cubes meet at the charge',{s:30,f:MUT}));
r+=g(a(3),`<path d="M${x} ${y+o/2+hS}L${x+hS} ${y+o/2+hS}L${x+hS} ${y+o/2+S}L${x} ${y+o/2+S}Z" fill="${AMB}" opacity=".35"/>`+tx(x-20,y+o/2+hS+40,'one cube: q / 8ε₀',{s:28,f:AMB,w:700,a:'end'}));
r+=g(a(4),tx(mx+40,y+S+o/2+140,'3 faces through q: 0  ·  3 far faces: q / 24ε₀ each',{s:28,f:AMB,w:600}));
return r};

// ===== rub + semi-infinite =====
F.rub=(s,p,k)=>{const a0=at(s,k),a1=at(s,k+1),u=t-a0;const sep=ease((u-4.2)/1.1);const shake=(u>.8&&u<4.2)?58*Math.sin((u-.8)*5.5):0;
const cx=330+shake+sep*300,cy=846+sep*70;let b='';
b+=`<rect x="250" y="780" width="420" height="46" rx="23" fill="rgba(124,196,255,.35)" stroke="${BLU}" stroke-width="5"/>`+tx(215,812,'glass rod',{s:30,f:BLU,a:'end'});
b+=`<rect x="${cx}" y="${cy}" width="260" height="68" rx="18" fill="#E8A0C8" opacity=".92"/><path d="M${cx+60} ${cy+8}L${cx+60} ${cy+60}M${cx+130} ${cy+8}L${cx+130} ${cy+60}M${cx+200} ${cy+8}L${cx+200} ${cy+60}" stroke="#B9739B" stroke-width="3" fill="none"/>`+tx(cx+130,cy+44,'silk',{s:30,f:'#0F1B2D',w:700});
if(u>1&&u<4.3){for(let i=0;i<5;i++){const ph=(u*.9+i/5)%1;b+=cc(700+Math.sin(ph*3.14)*30,803+ph*62,8,NEG)}b+=tx(760,835,'electrons move from rod to silk',{s:28,f:NEG,a:'start'})}
const sg=c=>c;
b+=`<g opacity="${sep.toFixed(3)}">`+[300,380,460,540,620].map(x=>ch(x,745,1,17)).join('')+[0,1,2].map(i=>ch(cx+50+i*80,cy-26,0,17)).join('')+tx(110,935,'rod: positive',{s:34,f:RED,w:700,a:'start'})+tx(110,985,'silk: negative',{s:34,f:NEG,w:700,a:'start'})+`</g>`;
return win(a0,a1,`<g transform="translate(0,55)">${b}</g>`)};
F.semi=(s,p,k)=>{const a=i=>at(s,k+i);const Px=330,Py=680,y0=910;
let o=g(a(0),ln(Px,y0,900,y0,AMB,14)+ar(a(0),870,y0,950,y0,AMB,10)+tx(850,y0+55,'to infinity',{s:28,f:MUT})+cc(Px,y0,10,RED)+tx(Px,y0+55,'end',{s:28,f:MUT}));
o+=g(a(1),cc(Px,Py,13,INK)+tx(Px+28,Py-14,'P',{s:36})+ln(Px,Py,Px,y0,MUT,3,'8 8')+tx(Px-26,(Py+y0)/2+75,'r',{s:38,a:'end'}));
o+=g(a(2),ln(Px,Py,Px,y0,BLU,7)+tx(Px-24,(Py+y0)/2+10,'θ₁ = 0',{s:36,f:BLU,w:700,a:'end'}));
o+=g(a(3),ln(Px,Py,930,Py,MUT,3,'8 8')+tx(900,Py-16,'to infinity',{s:28,f:MUT,a:'end'})+arcp(Px,Py,120,0,Math.PI/2,0,BLU,5)+tx(Px+95,Py+160,'θ₂ = 90°',{s:36,f:BLU,w:700}));
o+=g(a(4),ar(a(4),Px,Py,Px,Py-140,BLU,10)+tx(Px+22,Py-120,'E⊥',{s:40,f:BLU,w:700,a:'start'}));
o+=g(a(5),ar(a(5),Px,Py,Px-140,Py,GRN2,10)+tx(Px-150,Py-18,'E∥',{s:40,f:GRN2,w:700,a:'end'}));
o+=g(a(6),ar(a(6),Px,Py,Px-132,Py-132,AMB,12)+tx(Px-150,Py-150,'E',{s:44,f:AMB,w:700,a:'end'})+tx(Px+60,Py-190,'45° with the rod',{s:30,f:AMB,w:600,a:'start'}));
return o};

// ===== v5 animated figures =====
F.coul=(s,p,k)=>{const a=i=>at(s,k+i);const sw=A(a(2)+4,.8);const u=Math.max(0,t-a(1)-.4);const x1=250,x2=t>a(1)?730+90*Math.sin(u*1.1):790,d=x2-x1,fl=Math.min(150,95*Math.pow(480/d,2));
let o=g(a(0),ch(x1,760,1,56)+gr(1-sw,ch(x2,760,1,56))+gr(sw,ch(x2,760,0,56))+ln(x1,880,x2,880,MUT,3)+ln(x1,865,x1,895,MUT,3)+ln(x2,865,x2,895,MUT,3)+tx((x1+x2)/2,935,'r',{s:44}));
o+=g(a(1),gr(1-sw,arrow(x1-62,760,x1-62-fl,760,AMB,1,9)+arrow(x2+62,760,x2+62+fl,760,AMB,1,9))+gr(sw,arrow(x1+62,760,x1+62+fl,760,AMB,1,9)+arrow(x2-62,760,x2-62-fl,760,AMB,1,9))+tx(x1,650,'F',{s:44,f:AMB,w:700})+tx(x2,650,'−F',{s:44,f:AMB,w:700}));
o+=g(a(2),gr(1-sw,tx(520,570,'Like charges: repulsion',{s:42,f:RED,w:600}))+gr(sw,tx(520,570,'Unlike charges: attraction',{s:42,f:BLU,w:600})));
o+=g(a(1)+2.5,tx(520,1010,'closer: stronger force   ·   farther: weaker',{s:32,f:MUT,w:600}));return o};
F.testq=(s,p,k)=>{const a=i=>at(s,k+i);const u=Math.max(0,t-a(1)-.6);const x=t>a(1)?660+210*Math.sin(u*.9):720,d=x-230,fl=Math.min(190,120*Math.pow(490/d,2));
return g(a(0),ch(230,760,1,80)+tx(230,900,'source Q',{s:36,f:MUT}))
+g(a(1),cc(x,760,28,RED)+tx(x,770,'+',{s:34,f:'#0F1B2D',w:700})+tx(x,830,'test charge q₀',{s:34,f:MUT})+arrow(x+34,760,x+34+fl,760,AMB,1,9)+tx(x+34+fl/2,712,'F',{s:44,f:AMB,w:700}))
+g(a(2),tx(520,590,'q₀ is very small, so it does not disturb Q',{s:34,f:MUT}))
+g(a(3),tx(520,990,'E = F / q₀',{s:56,f:AMB,w:700}))};
F.radial=(s,p,k)=>{const a=i=>at(s,k+i);const cx=520,cy=790;const sw=A(a(2)+.5,.8);const arrs=neg=>{let r='';for(let i=0;i<12;i++){const an=i*Math.PI/6,c1=Math.cos(an),s1=Math.sin(an);r+=neg?arrow(cx+225*c1,cy+225*s1,cx+120*c1,cy+120*s1,NEG,1,7):arrow(cx+95*c1,cy+95*s1,cx+205*c1,cy+205*s1,RED,1,7)}return r};
let fl='';if(t>a(0)+1){const f=A(a(0)+1,1);for(let i=0;i<12;i++){const an=i*Math.PI/6;for(let j=0;j<3;j++){let ph=((t*.45+j/3+i*.07)%1);const neg=sw>.5;const r=neg?240-ph*150:95+ph*150;fl+=`<circle cx="${(cx+r*Math.cos(an)).toFixed(1)}" cy="${(cy+r*Math.sin(an)).toFixed(1)}" r="5" fill="${neg?NEG:RED}" opacity="${(f*Math.sin(ph*Math.PI)*.9).toFixed(2)}"/>`}}}
return g(a(0),gr(1-sw,ch(cx,cy,1,60)+arrs(0))+gr(sw,ch(cx,cy,0,60)+arrs(1)))+fl+gr(1-sw,g(a(0)+.5,tx(cx,535,'+Q : field points outward',{s:38,f:RED,w:600})))+gr(sw,tx(cx,535,'−Q : field points inward',{s:38,f:NEG,w:600}))};
F.flux=(s,p,k)=>{const a=i=>at(s,k+i);const u=Math.max(0,t-a(2));const deg=t>a(2)?45+45*Math.sin(u*.9):40;const th=deg*Math.PI/180;const cx=600,cy=790;const nx=Math.cos(th),ny=-Math.sin(th),tx_=Math.sin(th),ty=Math.cos(th);let ea='';for(let i=0;i<5;i++)ea+=arrow(120,610+i*85,300,610+i*85,BLU,1,6);
return g(a(0),ea+tx(210,570,'uniform E',{s:34,f:BLU,w:600}))
+g(a(1),`<path d="M${cx-tx_*160} ${cy-ty*160}L${cx+tx_*160} ${cy+ty*160}" stroke="${AMB}" stroke-width="14"/>`+arrow(cx,cy,cx+nx*190,cy+ny*190,AMB,1,8)+tx(cx+nx*190+30,cy+ny*190-14,'A',{s:44,f:AMB,w:700})+ln(cx,cy,cx+230,cy,MUT,3,'8 8')+`<path d="M${cx+100} ${cy}A100 100 0 0 0 ${cx+100*nx} ${cy+100*ny}" stroke="${INK}" stroke-width="4" fill="none"/>`+tx(cx+130,cy-28,'θ',{s:38,w:700}))
+g(a(2),tx(520,965,'θ = '+deg.toFixed(0)+'°     Φ = '+(Math.cos(th)).toFixed(2)+' EA',{s:40,f:AMB,w:700}))
+g(a(3),tx(520,1030,'θ = 0°  →  EA (max)     θ = 90°  →  0',{s:32,f:MUT,w:600}))};
F.sphq=(s,p,k)=>{const a=i=>at(s,k+i);const cx=520,cy=790;const R=t>a(1)+1?150+55*Math.sin((t-a(1)-1)*1.0):145;let ra='';const L=Math.min(80,60*Math.pow(150/R,2));for(let i=0;i<8;i++){const an=i*Math.PI/4;ra+=arrow(cx+R*Math.cos(an),cy+R*Math.sin(an),cx+(R+L)*Math.cos(an),cy+(R+L)*Math.sin(an),RED,1,7)}
return g(a(0),ch(cx,cy,1,40))+g(a(1),cc(cx,cy,R,'none',`stroke="${AMB}" stroke-width="5" stroke-dasharray="12 8"`)+ra+ln(cx,cy,cx+R*.7,cy-R*.7,MUT,3)+tx(cx+R*.55,cy-R*.35,'r',{s:36}))+g(a(2),tx(cx,525,'E same everywhere, along dA',{s:32,f:MUT,w:600}))+g(a(2)+1.5,tx(cx,1030,'bigger sphere: weaker E, bigger area, same flux',{s:30,f:AMB,w:600}))};
F.dtorque=(s,p,k)=>{const a=i=>at(s,k+i);const cx=480,cy=790,L=150;const u=Math.max(0,t-a(2));const th=t>a(2)?(Math.PI/4)*Math.cos(1.5*u)*Math.exp(-.1*u):Math.PI/4;const dx=L*Math.cos(th),dy=L*Math.sin(th);let E='';[620,700,780,860,940].forEach(y=>E+=arrow(110,y,250,y,BLU,1,6));
return g(a(0),E+tx(180,590,'uniform E',{s:32,f:BLU}))
+g(a(0)+.5,ln(cx-dx,cy+dy,cx+dx,cy-dy,INK,6)+ch(cx-dx,cy+dy,0,34)+ch(cx+dx,cy-dy,1,34)+arrow(cx,cy,cx+dx*.9,cy-dy*.9,AMB,1,8)+tx(cx+dx*.9+30,cy-dy*.9+30,'p',{s:40,f:AMB,w:700})+ln(cx,cy,cx+230,cy,MUT,3,'8 8')+tx(cx+170,cy-20,'θ',{s:36,f:INK}))
+g(a(1),arrow(cx+dx,cy-dy,cx+dx+130,cy-dy,RED,1,9)+tx(cx+dx+70,cy-dy-30,'qE',{s:34,f:RED,w:700})+arrow(cx-dx,cy+dy,cx-dx-130,cy+dy,RED,1,9)+tx(cx-dx-70,cy+dy+50,'qE',{s:34,f:RED,w:700}))
+g(a(2),tx(cx,1000,'equal and opposite: no net force, only rotation',{s:30,f:MUT}))};
F.osc=(s,p,k)=>{const a=i=>at(s,k+i);const cx=480,cy=790;const tt=t>a(0)?.45*Math.sin(2.4*(t-a(0))):.35,dx=150*Math.cos(tt),dy=150*Math.sin(tt);let E='';[620,690,760,830,900].forEach(y=>E+=arrow(110,y,270,y,BLU,1,6));
return g(a(0),E+ln(cx-dx,cy+dy,cx+dx,cy-dy,INK,6)+ch(cx-dx,cy+dy,0,32)+ch(cx+dx,cy-dy,1,32)+`<path d="M${cx+190} ${cy-70} A190 190 0 0 1 ${cx+190} ${cy+70}" stroke="${AMB}" stroke-width="5" fill="none"/>`+tx(cx+250,cy+8,'swings',{s:30,f:AMB,a:'start'}))
+g(a(1),tx(cx,1000,'small angle: torque ∝ θ → simple harmonic',{s:32,f:BLU,w:600}))};
F.moveq=(s,p,k)=>{const a=i=>at(s,k+i);const x0=160,x1=880;let o=`<rect x="${x0}" y="520" width="${x1-x0}" height="14" fill="${RED}"/><rect x="${x0}" y="990" width="${x1-x0}" height="14" fill="${NEG}"/>`+tx(x0-40,545,'+',{s:44,f:RED,w:700})+tx(x0-40,1015,'−',{s:44,f:NEG,w:700});
let fl='';for(let i=0;i<5;i++)fl+=arrow(250+i*140,570,250+i*140,700,MUT,1,5);
o+=g(a(0),fl+tx(520,760,'uniform E',{s:34,f:MUT}));
const u=Math.max(0,t-a(1)-.4),ph=Math.min(1,(u%3.8)/3.2),yy=ph*ph*120;
o+=g(a(1),cc(300,820+yy,26,RED)+tx(300,830+yy,'+',{s:34,f:'#0F1B2D',w:700})+arrow(300,862+yy,300,905+yy,AMB,1,9)+tx(350,920+yy,'F = qE ↓',{a:'start',s:34,f:AMB,w:700})+cc(720,950-yy,26,NEG)+tx(720,960-yy,'−',{s:34,f:'#0F1B2D',w:700})+arrow(720,912-yy,720,840-yy,AMB,1,9)+tx(670,870-yy,'F ↑',{a:'end',s:34,f:AMB,w:700}));return o};
// v6: geometry + Gaussian surface for gEr scenes (sphere, shell, cylinder)
F.gEr_old=F.gEr;
F.gEr=(s,p,k)=>{const a=i=>at(s,k+i);const cx=420,cy=548,R=80,typ=p.t,SC_=.72;
const f=r=>typ=='shell'?(r<1?0:1/(r*r)):typ=='sphere'?(r<1?r:1/(r*r)):(r<1?r:1/r);
let body='';
if(typ=='shell'){body=cc(cx,cy,R,'none',`stroke="${RED}" stroke-width="10"`)+tx(cx,cy+9,'hollow',{s:24,f:MUT,w:600})}
else{body=cc(cx,cy,R,'rgba(255,107,94,.25)',`stroke="${RED}" stroke-width="6"`);for(let i=0;i<12;i++){const an=i*2.4,rr=Math.sqrt((i+.5)/12)*R*.8;body+=tx(cx+rr*Math.cos(an),cy+rr*Math.sin(an)+9,'+',{s:24,f:RED,w:700})}}
body+=ln(cx,cy,cx+R*.707,cy-R*.707,INK,3)+tx(cx+R*.5+4,cy-R*.5-10,'R',{s:28,f:INK,w:700,a:'start'});
const cap=typ=='cyl'?'solid cylinder':typ=='shell'?'spherical shell':'solid sphere';const cap2=typ=='cyl'?'(end view)':'(uniform charge)';
body+=tx(700,cy-40,cap,{s:30,f:INK,w:600,a:'start'})+tx(700,cy-4,typ=='shell'?'(charge on surface)':cap2,{s:24,f:MUT,a:'start'});
const t0=a(1),on=t>=t0;const r=on?1+.8*Math.sin((t-t0)*1.1):1;
let gs=cc(cx,cy,r*R,'none',`stroke="${BLU}" stroke-width="5" stroke-dasharray="12 8"`);
const len=Math.min(70,f(r)*70);
if(len>4)for(let i=0;i<8;i++){const an=i*Math.PI/4+.2,x1=cx+r*R*Math.cos(an),y1=cy+r*R*Math.sin(an);gs+=arrow(x1,y1,x1+len*Math.cos(an),y1+len*Math.sin(an),AMB,1,6)}
gs+=tx(700,cy+46,'Gaussian surface',{s:28,f:BLU,w:600,a:'start'})+tx(700,cy+80,'radius r, amber arrows = E',{s:22,f:MUT,a:'start'});
const x0=140,W=760,y0=1000,H=420,X=x0+(r/2.5)*W,Y=y0-f(r)*H*.95;
const mk=`<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="14" fill="${BLU}" stroke="${INK}" stroke-width="3"/>`;
return `<g transform="translate(140 1000) scale(${SC_}) translate(-140 -1000)">`+F.gEr_old(s,p,k)+g(a(1),mk)+`</g>`+g(a(0),body)+g(a(1),gs)};
// v6: geometry strip for graphE (point charge, test points at r and 2r)
F.graphE_old=F.graphE;
F.graphE=(s,p,k)=>{const a=i=>at(s,k+i);const y=490,x=210;
const geo=q(x,y,true,34)+ln(x+34,y,x+560,y,MUT,3,'8 8')+[[330,'r'],[450,'2r']].map(c_=>`<circle cx="${x+c_[0]-210+120}" cy="${y}" r="9" fill="${BLU}"/>`).join('')+tx(x+230,y+48,'r',{s:28,f:BLU,w:600})+tx(x+360,y+48,'2r',{s:28,f:BLU,w:600});
const ar=arrow(x+240,y-25,x+240+90,y-25,AMB,1,6)+arrow(x+360,y-25,x+360+22,y-25,AMB,1,6)+tx(x+300,y-62,'E : E/4',{s:26,f:AMB,w:600});
return F.graphE_old(s,p,k)+g(a(0),geo)+g(a(2),ar)};
// ===== Chapter 2 figures (geometry first) =====
const SW=Math.sin,CO=Math.cos,PI=Math.PI,L8=(v,a=0)=>v.toFixed(a);
const plateH=(x1,x2,y,col,th=14)=>`<rect x="${x1}" y="${y-th/2}" width="${x2-x1}" height="${th}" rx="5" fill="${col}"/>`;
const signs=(x1,x2,y,n,ch_,col,dy)=>{let o='';for(let i=0;i<n;i++)o+=tx(x1+(x2-x1)*(i+.5)/n,y+dy,ch_,{s:34,f:col,w:700});return o};
const flowDots=(pts,n,sp,col,r=6)=>{let L=0,seg=[];for(let i=0;i<pts.length-1;i++){const d=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);seg.push(d);L+=d}
let o='';for(let k=0;k<n;k++){let d=((t*sp+k*L/n)%L),i=0;while(i<seg.length-1&&d>seg[i]){d-=seg[i];i++}const f=d/seg[i];o+=`<circle cx="${(pts[i][0]+(pts[i+1][0]-pts[i][0])*f).toFixed(1)}" cy="${(pts[i][1]+(pts[i+1][1]-pts[i][1])*f).toFixed(1)}" r="${r}" fill="${col}"/>`}return o};
const lbl=(x,y,s_,col=INK,sz=30,a='middle')=>tx(x,y,s_,{s:sz,f:col,w:600,a});
const rightAng=(x,y,dx,dy,sz=22)=>`<path d="M${x+dx*sz} ${y}L${x+dx*sz} ${y+dy*sz}L${x} ${y+dy*sz}" stroke="${AMB}" stroke-width="3" fill="none"/>`;
// 1. PE: moving q against a fixed charge
F.peWork=(s,p,k)=>{const a=i=>at(s,k+i);const yy=740,Qx=220;
const t0=a(1),ph=t>t0?SW((t-t0)*.9-1.2)*.5+.5:0,xq=880-ph*390,r=xq-Qx,len=Math.min(170,40*Math.pow(630/r,2));
const base=ch(Qx,yy,1,58)+tx(Qx,yy+100,'fixed Q',{s:30,f:MUT})+ln(Qx+60,yy,960,yy,MUT,3,'10 8')+`<circle cx="880" cy="${yy}" r="9" fill="${BLU}"/><circle cx="490" cy="${yy}" r="9" fill="${BLU}"/>`+lbl(880,yy+48,'R',BLU)+lbl(490,yy+48,'P',BLU);
const mv=ch(xq,yy,1,30)+lbl(xq,yy-52,'q',INK,34)+arrow(xq+36,yy-70,xq+36+len,yy-70,RED,1,8)+lbl(xq+36+len/2,yy-98,'F electric',RED,26)+arrow(xq-36,yy+74,xq-36-len,yy+74,AMB,1,8)+lbl(xq-36-len/2,yy+120,'F ext (slow)',AMB,26);
return g(a(0),base)+g(a(1),mv)+g(a(2),lbl(520,990,'F ext = − F electric  ⇒  W ext = ΔU',INK,34))};
// 2. potential of a point charge: equipotential circles
F.potPt=(s,p,k)=>{const a=i=>at(s,k+i);const cx=480,cy=740,neg=p.neg,col=neg?NEG:RED;let o=ch(cx,cy,neg?0:1,50);
const R=[110,190,270,350],V=['V','V/2','V/3','V/4'];
let rings='';R.forEach((r,i)=>{rings+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${BLU}" stroke-width="3" stroke-dasharray="12 8" opacity="${.9-i*.12}"/>`+lbl(cx+r*.72,cy-r*.72-6,(neg?'−':'')+V[i],BLU,28)});
const ph=((t*.35)%1);const pulse=`<circle cx="${cx}" cy="${cy}" r="${60+ph*300}" fill="none" stroke="${col}" stroke-width="4" opacity="${.5*(1-ph)}"/>`;
let ar_='';for(let i=0;i<8;i++){const an=i*PI/4+.4;ar_+=arrow(cx+56*CO(an),cy+56*SW(an),cx+(56+60)*CO(an),cy+(56+60)*SW(an),AMB,1,5)}
return g(a(0),o+ar_)+g(a(1),rings+pulse)+g(a(2),lbl(cx,1020,'same distance ⇒ same V (V ∝ 1/r)',INK,32))};
// 3. V-r graph of +q and -q
F.vGraph=(s,p,k)=>{const a=i=>at(s,k+i);const x0=170,y0=740,W=760;let o=ln(x0,y0,x0+W,y0,INK,4)+ln(x0,480,x0,1010,INK,4)+lbl(x0-6,470,'V',INK,32,'end')+lbl(x0+W,y0+40,'r',INK,32);
const P=(sg)=>{let d='';for(let i=0;i<=90;i++){const r=.4+i/90*3.6,X=x0+r/4.2*W,Y=y0-sg*Math.min(125/r,290);d+=(i?'L':'M')+L8(X,1)+' '+L8(Y,1)}return `<path d="${d}" stroke="${sg>0?RED:NEG}" stroke-width="7" fill="none"/>`};
const rr=.9+1.6*(SW(t*.8)*.5+.5);const dot=sg=>`<circle cx="${x0+rr/4.2*W}" cy="${y0-sg*Math.min(125/rr,290)}" r="13" fill="${sg>0?RED:NEG}" stroke="${INK}" stroke-width="3"/>`;
return g(a(0),o+ch(x0,y0,1,26))+g(a(1),P(1)+dot(1)+lbl(x0+330,560,'+q :  V = kq / r',RED,30))+g(a(2),P(-1)+dot(-1)+lbl(x0+330,930,'−q :  V = − k|q| / r',NEG,30))};
// 4. dipole potential
F.dipV=(s,p,k)=>{const a=i=>at(s,k+i);const cx=480,cy=740,R=270;
const geo=ln(cx-330,cy,cx+330,cy,MUT,3,'10 8')+q(cx-80,cy,0,34)+q(cx+80,cy,1,34)+arrow(cx-70,cy-70,cx+70,cy-70,AMB,1,7)+lbl(cx,cy-92,'p',AMB,30)+ln(cx,cy-230,cx,cy+230,AMB,3,'8 8')+lbl(cx+10,cy+256,'equatorial line: V = 0',AMB,26);
const th=PI*(.5+.5*SW(t*.6))*.99+.01*0,P=[cx+R*CO(th),cy-R*SW(th)];const cs=CO(th),colv=Math.abs(cs)<.06?AMB:(cs>0?RED:NEG);
const live=ln(cx,cy,P[0],P[1],BLU,4)+`<circle cx="${P[0]}" cy="${P[1]}" r="14" fill="${colv}" stroke="${INK}" stroke-width="3"/>`+lbl(P[0]+(cs>=0?26:-26),P[1]-20,'P',INK,28,cs>=0?'start':'end')+lbl((cx+P[0])/2,(cy+P[1])/2-12,'r',BLU,28)+`<path d="M${cx+80} ${cy}A80 80 0 0 0 ${cx+80*CO(th)} ${cy-80*SW(th)}" stroke="${AMB}" stroke-width="4" fill="none"/>`+lbl(cx+110,cy-34,'θ',AMB,28);
return g(a(0),geo)+g(a(1),live)+g(a(2),lbl(cx,1062,'V ∝ cos θ :  '+(Math.abs(cs)<.06?'zero':cs>0?'positive':'negative'),colv,32))};
// 5. system of charges
F.sysV=(s,p,k)=>{const a=i=>at(s,k+i);const Pp=[500,740],C=[[300,560,1],[720,540,0],[260,900,0],[760,920,1]];
let o='';C.forEach((c_,i)=>{o+=`<path d="M${c_[0]} ${c_[1]}L${Pp[0]} ${Pp[1]}" stroke="${MUT}" stroke-width="3" stroke-dasharray="10 8" stroke-dashoffset="${(-t*20).toFixed(0)}"/>`+lbl((c_[0]+Pp[0])/2+(i%2?22:-22),(c_[1]+Pp[1])/2-8,'r'+(i+1),BLU,26)});
let ch_='';C.forEach(c_=>ch_+=ch(c_[0],c_[1],c_[2],36));
return g(a(0),ch_+`<circle cx="${Pp[0]}" cy="${Pp[1]}" r="14" fill="${AMB}"/>`+lbl(Pp[0]+24,Pp[1]-18,'P',AMB,30,'start'))+g(a(1),o)+g(a(2),lbl(500,1020,'V = V₁ + V₂ + V₃ + V₄  (scalar sum, with signs)',INK,30))};
// 6. continuous distributions (rod, ring, disc), potential at P on axis
F.contV=(s,p,k)=>{const a=i=>at(s,k+i),ty=p.t||'rod';let o='',el='';const yy=740;
if(ty=='rod'){o=`<rect x="170" y="${yy-9}" width="400" height="18" rx="6" fill="${RED}"/>`+ln(170,yy+46,570,yy+46,MUT,3)+lbl(370,yy+84,'length ℓ,  density λ',MUT,28)+`<circle cx="790" cy="${yy}" r="12" fill="${AMB}"/>`+lbl(790,yy-26,'P',AMB,30);
const ex=200+(t*70%340);el=`<rect x="${ex}" y="${yy-17}" width="26" height="34" fill="${AMB}" rx="5"/>`+ln(ex+13,yy,790,yy-0,BLU,4,'8 8')+lbl((ex+790)/2,yy-24,'r',BLU,28)+lbl(ex+13,yy-34,'dq',AMB,26)}
else{const cx=330,ry=190,rx=70;const body=ty=='ring'?`<ellipse cx="${cx}" cy="${yy}" rx="${rx}" ry="${ry}" fill="none" stroke="${RED}" stroke-width="9"/>`:`<ellipse cx="${cx}" cy="${yy}" rx="${rx}" ry="${ry}" fill="rgba(255,107,94,.28)" stroke="${RED}" stroke-width="6"/>`;
o=body+ln(cx,yy,900,yy,MUT,3,'10 8')+`<circle cx="780" cy="${yy}" r="12" fill="${AMB}"/>`+lbl(780,yy-26,'P',AMB,30)+ln(cx,yy,cx,yy-ry,INK,3)+lbl(cx+18,yy-ry/2,'R',INK,28,'start')+lbl((cx+780)/2,yy+48,'z',BLU,28);
if(ty=='ring'){const ph=t*1.1,ex=cx+rx*CO(ph),ey=yy+ry*SW(ph);el=`<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="13" fill="${AMB}"/>`+ln(ex,ey,780,yy,BLU,4,'8 8')+lbl((ex+780)/2,(ey+yy)/2-12,'r',BLU,28)+lbl(ex+(CO(ph)>0?18:-18),ey,'dq',AMB,24,CO(ph)>0?'start':'end')}
else{const rr=.25+.7*(SW(t*.9)*.5+.5);el=`<ellipse cx="${cx}" cy="${yy}" rx="${rx*rr}" ry="${ry*rr}" fill="none" stroke="${AMB}" stroke-width="9"/>`+ln(cx+rx*rr*.2,yy-ry*rr,780,yy,BLU,4,'8 8')+lbl(cx+rx*1.35,yy-ry*rr-12,'ring of radius r′, width dr′',AMB,24,'start')}}
return g(a(0),o)+g(a(1),el)+g(a(2),lbl(480,1025,ty=='rod'?'V = ∫ k dq / r':ty=='ring'?'every dq is at the same distance r':'add up thin rings: dq = σ·2πr′dr′',INK,30))};
// 7. field from potential: equipotentials and slope
F.fieldPot=(s,p,k)=>{const a=i=>at(s,k+i);let top='';const xs=[250,420,590,760];const Vl=['V','V − dV','V − 2dV','V − 3dV'];
xs.forEach((x,i)=>{top+=ln(x,460,x,600,BLU,4,'8 8')+lbl(x,630,Vl[i],BLU,24)});
top+=arrow(150,530,880,530,AMB,1,6)+lbl(515,490,'E points toward lower V, ⟂ to equipotentials',AMB,24)+`<path d="M250 575L420 575" stroke="${INK}" stroke-width="3"/>`+lbl(335,572,'dl',INK,22);
const x0=150,y0=1010,W=740,H=330;let d='';for(let i=0;i<=80;i++){const x=i/80*3.2,V=1/(.55+x);d+=(i?'L':'M')+L8(x0+x/3.2*W,1)+' '+L8(y0-V*H*.55,1)}
const xx=.4+2.2*(SW(t*.7)*.5+.5),V=1/(.55+xx),sl=-1/((.55+xx)*(.55+xx)),X=x0+xx/3.2*W,Y=y0-V*H*.55,dx=.6;
const tan=ln(X-dx*W/3.2,Y+sl*(-dx)*H*.55*(-1)*-1,X+dx*W/3.2,Y-sl*dx*H*.55*-1*-1,AMB,5);
const gx=ln(x0,y0,x0+W,y0,INK,4)+ln(x0,650,x0,y0,INK,4)+lbl(x0-4,640,'V',INK,28,'end')+lbl(x0+W,y0+38,'x',INK,28);
return g(a(0),top)+g(a(1),gx+`<path d="${d}" stroke="${RED}" stroke-width="7" fill="none"/>`+`<circle cx="${X}" cy="${Y}" r="12" fill="${AMB}"/>`+ln(X-90,Y-sl*90*H*.55/W*3.2*-1*-1,X+90,Y+sl*90*H*.55/W*3.2*-1*-1,AMB,5))+g(a(2),lbl(700,700,'steep V ⇒ strong E',AMB,28))};
// 8. equipotential surfaces: point charge and uniform field
F.equiPt=(s,p,k)=>{const a=i=>at(s,k+i);const cx=300,cy=770;let L1=ch(cx,cy,1,40);[90,160,230].forEach(r=>L1+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${BLU}" stroke-width="3" stroke-dasharray="10 8"/>`);
for(let i=0;i<8;i++){const an=i*PI/4+.4;L1+=ln(cx+44*CO(an),cy+44*SW(an),cx+240*CO(an),cy+240*SW(an),AMB,2)}
L1+=lbl(cx,1035,'point charge',MUT,26)+rightAng(cx+160*CO(.4),cy+160*SW(.4),-1,-1,20);
let dots='';for(let i=0;i<8;i++){const an=i*PI/4+.4,ph=((t*.3+i*.13)%1),r=50+ph*185;dots+=`<circle cx="${cx+r*CO(an)}" cy="${cy+r*SW(an)}" r="5" fill="${AMB}"/>`}
const ux=620;let L2='';[0,1,2,3].forEach(i=>L2+=ln(ux+i*90,520,ux+i*90,1000,BLU,4,'10 8')+lbl(ux+i*90,505,'V'+(i?'−'+(i>1?i:'')+'dV':''),BLU,22));
for(let i=0;i<5;i++)L2+=arrow(ux-30,590+i*90,ux+280,590+i*90,AMB,1,5);L2+=lbl(ux+150,1035,'uniform field',MUT,26)+rightAng(ux+90,680,-1,1,20);
return g(a(0),L1+dots)+g(a(1),L2)+g(a(2),lbl(480,470,'E ⟂ equipotential, always',INK,30))};
// 9. conducting sphere: charge on surface, E=0 inside, V const
F.condSph=(s,p,k)=>{const a=i=>at(s,k+i);const cx=270,cy=700,R=130;let o=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(124,196,255,.15)" stroke="${INK}" stroke-width="6"/>`;
for(let i=0;i<14;i++){const an=i*2*PI/14;o+=tx(cx+(R-20)*CO(an),cy+(R-20)*SW(an)+11,'+',{s:30,f:RED,w:700})}
o+=lbl(cx,cy+10,'E = 0',INK,34)+lbl(cx,cy+R+50,'conducting sphere',MUT,26);
const x0=520,y0=1010,W=420,H=330;let d='';for(let i=0;i<=80;i++){const r=i/80*3,V=r<1?1:1/r;d+=(i?'L':'M')+L8(x0+r/3*W,1)+' '+L8(y0-V*H*.85,1)}
const rr=.3+2.4*(SW(t*.8)*.5+.5),V=rr<1?1:1/rr;
const gx=ln(x0,y0,x0+W,y0,INK,4)+ln(x0,y0-H,x0,y0,INK,4)+lbl(x0-4,y0-H-10,'V',INK,26,'end')+lbl(x0+W,y0+36,'r',INK,26)+lbl(x0+W/3,y0+36,'R',INK,24);
return g(a(0),o)+g(a(1),gx+`<path d="${d}" stroke="${RED}" stroke-width="7" fill="none"/><circle cx="${x0+rr/3*W}" cy="${y0-V*H*.85}" r="12" fill="${AMB}"/>`+lbl(x0+80,y0-H*.85-16,'V = const inside',AMB,24,'start'))};
// 10. cavity shielding
F.cavity=(s,p,k)=>{const a=i=>at(s,k+i);let o=`<rect x="360" y="520" width="440" height="440" rx="36" fill="rgba(169,182,200,.22)" stroke="${INK}" stroke-width="5"/><ellipse cx="580" cy="740" rx="120" ry="100" fill="#0F1B2D" stroke="${INK}" stroke-width="4"/>`+lbl(580,750,'E = 0',INK,34)+lbl(580,990,'conductor with a cavity',MUT,26);
let fl='';[580,660,740,820,900].forEach(y=>{fl+=arrow(120,y,340,y,AMB,1,6);fl+=arrow(820,y,930,y,AMB,1,6)});
fl+=flowDots([[100,560],[340,560]],3,90,AMB,5)+flowDots([[100,920],[340,920]],3,90,AMB,5);
let ind='';for(let i=0;i<5;i++){ind+=tx(372,590+i*85,'−',{s:30,f:NEG,w:700,a:'start'})+tx(788,590+i*85,'+',{s:30,f:RED,w:700,a:'end'})}
return g(a(0),o)+g(a(1),fl)+g(a(2),ind)};
// 11. parallel plate capacitor
F.ppc=(s,p,k)=>{const a=i=>at(s,k+i);const x1=360,x2=880,yt=580,yb=840;
let o=plateH(x1,x2,yt,RED)+plateH(x1,x2,yb,NEG)+lbl(x2+10,yt+8,'+Q',RED,30,'start')+lbl(x2+10,yb+8,'−Q',NEG,30,'start')+ln(x2+70,yt+10,x2+70,yb-10,INK,3)+lbl(x2+70,(yt+yb)/2+10,'d',INK,30)+lbl((x1+x2)/2,yb+78,'plate area A',MUT,28);
const bat=`<path d="M150 560L150 650M118 650L182 650M134 685L166 685M150 685L150 760M150 760L150 840" stroke="${INK}" stroke-width="5" fill="none"/>`+ln(150,560,x1,yt,INK,4)+ln(150,840,x1,yb,INK,4)+lbl(110,665,'+',RED,30,'end')+lbl(110,712,'−',NEG,30,'end')+lbl(150,890,'V',INK,30);
const n=Math.round(1+8*E_((t-at(s,k+1))/2.5));const ch_=signs(x1,x2,yt,n,'+',INK,-26)+signs(x1,x2,yb,n,'−',INK,40);
let fl='';for(let i=0;i<6;i++){const x=x1+60+i*(x2-x1-120)/5;fl+=ln(x,yt+10,x,yb-10,AMB,2)+flowDots([[x,yt+12],[x,yb-12]],1,70,AMB,5)}
return g(a(0),o+bat)+g(a(1),ch_)+g(a(2),fl+lbl((x1+x2)/2,(yt+yb)/2+10,'E',AMB,34))};
// 12. series / parallel
F.cnet=(s,p,k)=>{const a=i=>at(s,k+i),ser=p.t!='par';const xL=130,xR=900,yT=560,yB=900;
let o=`<path d="M${xL} ${yT}L${xR} ${yT}L${xR} ${yB}L${xL} ${yB}Z" fill="none" stroke="${MUT}" stroke-width="4"/>`;
o+=`<rect x="${xL-40}" y="${(yT+yB)/2-60}" width="80" height="120" fill="#0F1B2D"/><path d="M${xL-34} ${(yT+yB)/2-14}L${xL+34} ${(yT+yB)/2-14}M${xL-18} ${(yT+yB)/2+14}L${xL+18} ${(yT+yB)/2+14}" stroke="${INK}" stroke-width="6"/>`+lbl(xL+60,(yT+yB)/2-4,'V',INK,28,'start');
let cp='',cl='';
if(ser){[360,540,720].forEach((x,i)=>{cp+=`<rect x="${x-14}" y="${yT-3}" width="28" height="6" fill="#0F1B2D"/><path d="M${x-12} ${yT-34}L${x-12} ${yT+34}M${x+12} ${yT-34}L${x+12} ${yT+34}" stroke="${INK}" stroke-width="6"/>`+lbl(x,yT-52,'C'+(i+1),AMB,28)+lbl(x,yT+78,'V'+(i+1),BLU,26)+lbl(x,yT+114,'Q',RED,26)});cl=lbl(510,1010,'same Q  ·  V = V₁ + V₂ + V₃',INK,30)}
else{[360,540,720].forEach((x,i)=>{cp+=`<rect x="${x-3}" y="${(yT+yB)/2-14}" width="6" height="28" fill="#0F1B2D"/>`+ln(x,yT,x,(yT+yB)/2-16,MUT,4)+ln(x,(yT+yB)/2+16,x,yB,MUT,4)+`<path d="M${x-34} ${(yT+yB)/2-12}L${x+34} ${(yT+yB)/2-12}M${x-34} ${(yT+yB)/2+12}L${x+34} ${(yT+yB)/2+12}" stroke="${INK}" stroke-width="6"/>`+lbl(x+44,(yT+yB)/2+10,'C'+(i+1),AMB,26,'start')+lbl(x-46,(yT+yB)/2-34,'+Q'+(i+1),RED,28,'end')+lbl(x-46,(yT+yB)/2+58,'−Q'+(i+1),NEG,28,'end')+lbl(x,yB+44,'V',INK,26)});cl=lbl(510,1010,'same V  ·  Q = Q₁ + Q₂ + Q₃',INK,30)}
const fl=flowDots([[xL,yT],[xR,yT],[xR,yB],[xL,yB],[xL,yT]],10,110,RED,6);
return g(a(0),o+cp)+g(a(1),fl)+g(a(2),cl)};
// 13. dielectric polarisation
F.dielP=(s,p,k)=>{const a=i=>at(s,k+i);const x1=220,x2=860,yt=560,yb=880;
let o=plateH(x1,x2,yt,RED)+plateH(x1,x2,yb,NEG)+signs(x1,x2,yt,6,'+',INK,-24)+signs(x1,x2,yb,6,'−',INK,42)+`<rect x="270" y="610" width="540" height="220" fill="rgba(124,196,255,.12)" stroke="${BLU}" stroke-width="3" stroke-dasharray="10 8"/>`;
o+=arrow(150,620,150,820,AMB,1,7)+lbl(120,730,'E₀',AMB,30,'end');
const ph=E_((t-at(s,k+1))/2.8);let mol='';for(let i=0;i<5;i++)for(let j=0;j<3;j++){const cx=340+i*100+(j%2)*30,cy=660+j*70,ang0=(i*1.7+j*2.3)%6.28,ang=ang0*(1-ph)+(PI/2)*ph*(ang0>3.14?1:1)-0*ph;const ax=22*CO(ang),ay=22*SW(ang);mol+=`<circle cx="${cx-ax}" cy="${cy-ay}" r="9" fill="${NEG}"/><circle cx="${cx+ax}" cy="${cy+ay}" r="9" fill="${RED}"/><path d="M${cx-ax} ${cy-ay}L${cx+ax} ${cy+ay}" stroke="${MUT}" stroke-width="3"/>`}
const ind=ph>.5?tx(290,640,'− − − − −',{s:26,f:NEG,w:700,a:'start'})+tx(290,830,'+ + + + +',{s:26,f:RED,w:700,a:'start'}):'';
return g(a(0),o)+g(a(1),mol+ind)+g(a(2),lbl(540,980,'induced charges oppose E₀  ⇒  E = E₀ / K',INK,30))};
// 14. slab insertion: V const or Q const
F.insert=(s,p,k)=>{const a=i=>at(s,k+i),V=p.t!='Q';const x1=240,x2=860,yt=600,yb=800;const ph=SW((t-at(s,k+1))*.7)*.5+.5,xs=x2-ph*(x2-x1-40);
let o=plateH(x1,x2,yt,RED)+plateH(x1,x2,yb,NEG);
let sl=`<rect x="${xs}" y="${yt+14}" width="${x2+70-xs}" height="${yb-yt-28}" fill="rgba(124,196,255,.35)" stroke="${BLU}" stroke-width="3"/>`+lbl(xs+40,yt+104,'K',BLU,30,'start');
let note=V?`<path d="M120 ${yt}L120 ${yt+60}M92 ${yt+60}L148 ${yt+60}M106 ${yt+90}L134 ${yt+90}M120 ${yt+90}L120 ${yb}" stroke="${INK}" stroke-width="5" fill="none"/>`+ln(120,yt,x1,yt,INK,4)+ln(120,yb,x1,yb,INK,4)+lbl(120,yb+50,'V fixed',INK,26):lbl(550,yb+84,'isolated: Q fixed',INK,28);
const res=V?lbl(550,990,'C ↑ ,  Q = CV ↑  (V fixed)',AMB,32):lbl(550,990,'C ↑ ,  V = Q/C ↓  (Q fixed)',AMB,32);
return g(a(0),o+note)+g(a(1),sl)+g(a(2),res)};
// 15. charge sharing
F.share=(s,p,k)=>{const a=i=>at(s,k+i);const t1=at(s,k+1),ph=E_((t-t1-.4)/2.2);const c=[[300,0],[700,1]];
const q1=1-.35*ph,q2=.3+.35*ph;let o='';
[[300,q1,'C₁'],[700,q2,'C₂']].forEach(([x,q_,n])=>{o+=plateH(x-110,x+110,600,RED,12)+plateH(x-110,x+110,860,NEG,12)+lbl(x+60,588,n,AMB,28,'start')+`<rect x="${x-90}" y="${860-q_*240}" width="180" height="${q_*240-8}" fill="rgba(255,176,32,.35)"/>`+lbl(x,930,x==300?'Q₁':'Q₂',INK,26)});
const sw=ph>0?ln(410,600,590,600,INK,6):ln(410,600,540,560,INK,6)+ln(590,600,560,600,INK,0);
const wires=`<path d="M300 590L300 520L700 520L700 590" stroke="${MUT}" stroke-width="4" fill="none"/>`+(ph>0?'':`<path d="M500 520L500 520" />`);
const flow=(ph>0&&ph<1)?arrow(380,520,620,520,AMB,1,7):'';
return g(a(0),o+`<path d="M300 590L300 520L480 520M520 520L700 520L700 590" stroke="${MUT}" stroke-width="4" fill="none"/>`+(ph>0?ln(480,520,520,520,INK,6):ln(480,520,515,490,INK,6)))+g(a(1),flow+lbl(500,480,ph>.95?'common potential reached':'charge flows until V₁ = V₂',AMB,28))};
// 16. energy density in the gap
F.enerD=(s,p,k)=>{const a=i=>at(s,k+i);const x1=300,x2=860,yt=620,yb=840;const pul=.18+.1*SW(t*2.2);
let o=plateH(x1,x2,yt,RED)+plateH(x1,x2,yb,NEG)+`<rect x="${x1}" y="${yt+8}" width="${x2-x1}" height="${yb-yt-16}" fill="rgba(255,176,32,${pul.toFixed(3)})"/>`+lbl((x1+x2)/2,yb+80,'volume = A · d',MUT,28)+ln(x2+50,yt,x2+50,yb,INK,3)+lbl(x2+80,(yt+yb)/2+10,'d',INK,28,'start');
let fl='';for(let i=0;i<6;i++){const x=x1+60+i*(x2-x1-120)/5;fl+=flowDots([[x,yt+12],[x,yb-12]],1,80,AMB,5)}
return g(a(0),o)+g(a(1),fl)+g(a(2),lbl((x1+x2)/2,570,'energy is stored in the field:  u = ½ ε₀ E²',INK,30))};
// extra ch2 figs
F.sphCap=(s,p,k)=>{const a=i=>at(s,k+i);const cx=480,cy=740,a_=110,b_=270;
let o=`<circle cx="${cx}" cy="${cy}" r="${b_}" fill="none" stroke="${NEG}" stroke-width="10"/><circle cx="${cx}" cy="${cy}" r="${a_}" fill="rgba(255,107,94,.3)" stroke="${RED}" stroke-width="10"/>`+tx(cx,cy+14,'+Q',{s:44,f:RED,w:700})+tx(cx+b_*.72,cy-b_*.72-14,'−Q',{s:36,f:NEG,w:700})+ln(cx,cy,cx-a_*.7,cy-a_*.7,INK,3)+lbl(cx-a_*.5-18,cy-a_*.8,'a',INK,28)+ln(cx,cy,cx+b_*.0,cy+b_,INK,3)+lbl(cx+20,cy+b_*.6,'b',INK,28,'start');
let fl='';for(let i=0;i<12;i++){const an=i*PI/6,ph=(t*.4+i*.07)%1,r=a_+ph*(b_-a_);fl+=ln(cx+a_*CO(an),cy+a_*SW(an),cx+b_*CO(an),cy+b_*SW(an),AMB,2)+`<circle cx="${cx+r*CO(an)}" cy="${cy+r*SW(an)}" r="5" fill="${AMB}"/>`}
return g(a(0),o)+g(a(1),fl)+g(a(2),lbl(cx,1040,'field exists only between a and b',INK,28))};
F.cylCap=(s,p,k)=>{const a=i=>at(s,k+i);const x1=160,x2=860,cy=740;
let o=`<rect x="${x1}" y="${cy-150}" width="${x2-x1}" height="300" rx="30" fill="none" stroke="${NEG}" stroke-width="9"/><rect x="${x1-30}" y="${cy-45}" width="${x2-x1+60}" height="90" rx="20" fill="rgba(255,107,94,.35)" stroke="${RED}" stroke-width="9"/>`+lbl((x1+x2)/2,cy+12,'+Q  inner, radius a',INK,28)+lbl((x1+x2)/2,cy-170,'outer, radius b,  −Q',NEG,28)+ln(x1,cy+210,x2,cy+210,MUT,3)+lbl((x1+x2)/2,cy+250,'length l',MUT,28);
let fl='';for(let i=0;i<5;i++){const xx=x1+80+i*140;fl+=arrow(xx,cy-48,xx,cy-140,AMB,1,5)+arrow(xx,cy+48,xx,cy+140,AMB,1,5)}
return g(a(0),o)+g(a(1),fl)+g(a(2),lbl((x1+x2)/2,1040,'field points radially outward, E ∝ 1/r',INK,28))};
F.solidV=(s,p,k)=>{const a=i=>at(s,k+i);const cx=270,cy=700,R=130;
let o=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(255,107,94,.22)" stroke="${INK}" stroke-width="6"/>`;
for(let i=0;i<10;i++){const an=i*2.399,r=R*.8*Math.sqrt((i+.5)/10);o+=tx(cx+r*CO(an),cy+r*SW(an)+10,'+',{s:28,f:RED,w:700})}
o+=lbl(cx,cy+R+50,'uniformly charged solid sphere',MUT,26);
const x0=520,y0=1010,W=420,H=330;let d='';for(let i=0;i<=80;i++){const r=i/80*3,V=r<1?(3-r*r)/2:1/r;d+=(i?'L':'M')+L8(x0+r/3*W,1)+' '+L8(y0-V*H*.62,1)}
const rr=.3+2.4*(SW(t*.8)*.5+.5),V=rr<1?(3-rr*rr)/2:1/rr;
const gx=ln(x0,y0,x0+W,y0,INK,4)+ln(x0,y0-H,x0,y0,INK,4)+lbl(x0-4,y0-H-10,'V',INK,26,'end')+lbl(x0+W,y0+36,'r',INK,26)+lbl(x0+W/3,y0+36,'R',INK,24);
return g(a(0),o)+g(a(1),gx+`<path d="${d}" stroke="${RED}" stroke-width="7" fill="none"/><circle cx="${x0+rr/3*W}" cy="${y0-V*H*.62}" r="12" fill="${AMB}"/>`+lbl(x0+60,y0-H*.62*1.5-14,'centre = 1.5 × surface value',AMB,24,'start'))};
F.bridge=(s,p,k)=>{const a=i=>at(s,k+i);const P={A:[140,820],B:[500,560],C:[860,820],D:[500,1000]};
const cap=(p1,p2,n,off)=>{const m=[(p1[0]+p2[0])/2,(p1[1]+p2[1])/2],an=Math.atan2(p2[1]-p1[1],p2[0]-p1[0]);return ln(p1[0],p1[1],p2[0],p2[1],MUT,4)+`<g transform="translate(${m[0]} ${m[1]}) rotate(${an*180/PI})"><rect x="-10" y="-30" width="20" height="60" fill="#0F1B2D"/><path d="M-9 -30L-9 30M9 -30L9 30" stroke="${INK}" stroke-width="6"/></g>`+lbl(m[0]+off[0],m[1]+off[1],n,AMB,26)};
let o=cap(P.A,P.B,'C₁',[-40,-30])+cap(P.B,P.C,'C₂',[40,-30])+cap(P.A,P.D,'C₃',[-40,40])+cap(P.D,P.C,'C₄',[40,40])+cap(P.B,P.D,'C₅',[44,0]);
let nd='';for(const kk in P)nd+=`<circle cx="${P[kk][0]}" cy="${P[kk][1]}" r="12" fill="${BLU}"/>`+lbl(P[kk][0]+(kk=='A'?-30:kk=='C'?30:0),P[kk][1]+(kk=='B'?-24:kk=='D'?46:8),kk,BLU,26);
return g(a(0),o+nd)+g(a(1),lbl(500,1076,'if V_B = V_D, C₅ carries no charge',AMB,26))};

// ---- review fixes ----
F.twoQ=(s,p,k)=>{const a=i=>at(s,k+i);const y=740,x1=250,x2=750;const ph=Math.floor((t-at(s,k))/5)%2,like=(t<at(s,k)+5)||ph==0;
const c2=(t-at(s,k)<5||ph==0)?1:0;const lk=((Math.floor((t-at(s,k))/5)%2)==0)!=!!p.f;
const col2=lk?1:0;
let o=ch(x1,y,1,44)+tx(x1,y-80,'q₁',{s:34,f:INK,w:700})+ch(x2,y,col2,44)+tx(x2,y-80,'q₂',{s:34,f:INK,w:700});
o+=ln(x1+50,y+90,x2-50,y+90,MUT,3)+lbl((x1+x2)/2,y+135,'r',BLU,34);
const f_=lk?[arrow(x1-50,y,x1-130,y,AMB,1,8),arrow(x2+50,y,x2+130,y,AMB,1,8)]:[arrow(x1+50,y,x1+130,y,AMB,1,8),arrow(x2-50,y,x2-130,y,AMB,1,8)];
return g(a(0),o)+g(a(1),f_.join('')+lbl((x1+x2)/2,y-130,lk?'like charges: U > 0':'unlike charges: U < 0',lk?RED:NEG,34)+lbl((x1+x2)/2,y+215,lk?'push them together: we do + work':'pull them apart: we supply energy',MUT,28))};
F.potAB=(s,p,k)=>{const a=i=>at(s,k+i);const QL=p.q||'q₀';const cx=200,cy=740;
let o=ch(cx,cy,1,48)+lbl(cx,cy+100,'source Q',MUT,26)+ln(cx+50,cy,900,cy,MUT,3,'10 8');
const A=[420,cy],B=[640,cy],I=[880,cy];
o+=`<circle cx="${A[0]}" cy="${cy}" r="12" fill="${BLU}"/>`+lbl(A[0],cy-30,'A',BLU,32)+lbl(A[0],cy+56,'V_A',INK,30)+`<circle cx="${B[0]}" cy="${cy}" r="12" fill="${BLU}"/>`+lbl(B[0],cy-30,'B',BLU,32)+lbl(B[0],cy+56,'V_B',INK,30)+`<circle cx="${I[0]}" cy="${cy}" r="12" fill="${MUT}"/>`+lbl(I[0],cy-30,'∞',MUT,32)+lbl(I[0],cy+56,'V = 0',MUT,28);
const ph=(t*.35)%1,x=A[0]+(B[0]-A[0])*ph;
const mv=ch(x,cy-110,1,22)+lbl(x,cy-158,QL,INK,26)+arrow(A[0],cy-70,B[0],cy-70,AMB,1,6);
return g(a(0),o)+(p.noV?'':g(a(1),lbl(500,cy+150,'V = U / q₀  (work per unit charge from ∞)',INK,28)))+g(a(2),mv+lbl(530,p.noV?cy+160:cy+205,'W by agent (A→B) = '+QL+' (V_B − V_A)',AMB,30))};
F.ground=(s,p,k)=>{const a=i=>at(s,k+i);
// left: earthed sphere with nearby +Q
const cx=260,cy=640,R=95;
let L=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(124,196,255,.15)" stroke="${INK}" stroke-width="6"/>`+ch(cx-260+70,cy,1,34)+lbl(cx-260+70,cy+70,'+Q nearby',RED,24)+lbl(cx,cy+8,'V = 0',INK,30);
L+=ln(cx,cy+R,cx,cy+R+80,INK,5)+ln(cx-40,cy+R+80,cx+40,cy+R+80,INK,6)+ln(cx-26,cy+R+94,cx+26,cy+R+94,INK,5)+ln(cx-12,cy+R+108,cx+12,cy+R+108,INK,4)+lbl(cx,cy+R+150,'earthed conductor',MUT,26);
for(let i=0;i<4;i++)L+=tx(cx-R+22,cy-45+i*30,'−',{s:30,f:NEG,w:700});
const ph=E_((t-at(s,k+1))/1.5);
L+=g(a(1),lbl(cx,cy-R-30,'induced −q on the sphere',NEG,26))+flowDots([[cx,cy+R+80],[cx,cy+R]],3,50,NEG,6);
// right: concentric shells
const sx=700,sy=640;
let Rr=`<circle cx="${sx}" cy="${sy}" r="150" fill="none" stroke="${NEG}" stroke-width="8"/><circle cx="${sx}" cy="${sy}" r="75" fill="none" stroke="${RED}" stroke-width="8"/>`+lbl(sx,sy+10,'q₁',RED,28)+lbl(sx+110,sy-110,'q₂',NEG,28)+ln(sx,sy,sx-53,sy-53,INK,3)+lbl(sx-60,sy-62,'a',INK,24,'end')+ln(sx,sy,sx+106,sy+106,INK,3)+lbl(sx+90,sy+135,'b',INK,24);
return g(a(0),L)+g(a(2),Rr+lbl(sx,sy+215,'V(r) = sum over both shells',INK,26))+g(a(3),lbl(sx,sy-180,'earth the outer shell: V_b = 0',AMB,26)+lbl(sx,sy+255,'V_b = k(q₁+q₂)/b = 0 ⇒ q₂ = −q₁',AMB,26))};

// ===== Section-1 script figures (Ch2 source-faithful rebuild) =====
const CL=(x,a,b)=>Math.max(a,Math.min(b,x));
const agent=(x,y,txt)=>`<rect x="${x}" y="${y-27}" width="128" height="54" rx="14" fill="${AMB}" opacity=".95"/>`+tx(x+64,y+9,txt||'agent',{s:26,f:'#0F1B2D',a:'middle'});
// definition: two charges brought from infinity to final positions by an external agent
F.defn=(s,p,k)=>{const a=i=>at(s,k+i);const yy=740,fx=[300,520],ix=[880,880],iy=[640,740];
const t0=a(1),p1=CL((t-t0)/3.2,0,1),p2=CL((t-t0-3.8)/3.2,0,1),e=u=>u*u*(3-2*u);
const x1=ix[0]+(fx[0]-ix[0])*e(p1),y1=iy[0]+(yy-iy[0])*e(p1),x2=ix[1]+(fx[1]-ix[1])*e(p2),y2=iy[1]+(yy-iy[1])*e(p2);
const base=`<circle cx="${fx[0]}" cy="${yy}" r="30" fill="none" stroke="${MUT}" stroke-width="3" stroke-dasharray="8 8"/><circle cx="${fx[1]}" cy="${yy}" r="30" fill="none" stroke="${MUT}" stroke-width="3" stroke-dasharray="8 8"/>`+lbl(410,yy+90,'final positions',MUT,28)+lbl(880,560,'infinity',MUT,30)+ln(780,600,960,600,MUT,2,'6 8')+ln(780,880,960,880,MUT,2,'6 8');
const chg=ch(x1,y1,1,30)+ch(x2,y2,1,30);
const moving=p1<1?[x1,y1]:(p2<1?[x2,y2]:null);
const hand=moving?agent(moving[0]+34,moving[1],'external agent'):'';
const W=moving?lbl(moving[0]+98,moving[1]-52,'work done',AMB,28):'';
return g(a(0),base+chg)+g(a(1),hand+W)};
// two-charge system: q1 fixed, q2 brought in from infinity (modes in|work|ref|res)
F.qIn=(s,p,k)=>{const a=i=>at(s,k+i);const yy=740,Qx=220,Px=470,Ix=820,m=p.mode;
const t0=a(1),ph=(m==='in'||m==='work')?(t>t0?SW((t-t0)*.9-1.2)*.5+.5:0):0;
const xq=(m==='in'||m==='work')?Ix-ph*(Ix-Px):Px,r=xq-Qx,len=Math.min(150,40*Math.pow(630/r,2));
let b=ch(Qx,yy,1,58)+lbl(Qx,yy+100,p.l1||'q₁ (fixed)',MUT,30)+ln(Qx+60,yy,960,yy,MUT,3,'10 8')+`<circle cx="${Px}" cy="${yy}" r="9" fill="${BLU}"/>`+lbl(Px,yy+48,'P',BLU)+`<circle cx="${Ix}" cy="${yy}" r="9" fill="${BLU}"/>`+lbl(Ix,yy+48,'∞',BLU,34);
if(m==='res'||m==='ref'||p.ruler)b+=ln(Qx,yy+150,Px,yy+150,BLU,3)+ln(Qx,yy+136,Qx,yy+164,BLU,3)+ln(Px,yy+136,Px,yy+164,BLU,3)+lbl((Qx+Px)/2,yy+196,'r',BLU,32);
const q2=ch(xq,yy,1,30)+lbl(xq,yy-50,p.l2||'q₂',INK,34);
const hand=(m==='in'||m==='work')?agent(xq+34,yy,'agent'):'';
const arr=(m==='in'||m==='work')?arrow(xq+36,yy-100,xq+36+len,yy-100,RED,1,8)+lbl(xq+36+len/2,yy-128,p.fe||'F_E',RED,26)+arrow(xq-36,yy+80,xq-36-len,yy+80,AMB,1,8)+lbl(xq-36-len/2,yy+128,p.fx||'F_ext',AMB,26):'';
let ex='';
if(m==='work'){const h=ph*160;ex=`<rect x="880" y="470" width="44" height="170" fill="none" stroke="${MUT}" stroke-width="3"/><rect x="880" y="${640-h}" width="44" height="${h}" fill="${AMB}"/>`+lbl(902,452,'stored U',AMB,26)+g(a(2),ln(Px-80,yy-70,Px-40,yy-70,INK,4)+lbl(Px-60,yy-90,'dr',INK,28))}
if(m==='ref'){ex=g(a(3),lbl(Ix,yy-60,'U = 0',AMB,36)+`<circle cx="${Ix}" cy="${yy}" r="22" fill="none" stroke="${AMB}" stroke-width="4"/>`)+g(a(4),lbl(Px,yy-60,'U_P = W',AMB,32))}
if(m==='res'){ex=g(a(1),arrow(Px+36,yy-100,Px+36+110,yy-100,RED,1,8)+lbl(Px+90,yy-128,'F_E',RED,26))+g(a(2),ln(Px+160,yy-40,Px+200,yy-40,INK,4)+lbl(Px+180,yy-58,'dr',INK,28))}
if(p.dr!=null)ex+=g(a(p.dr),ln(Px-80,yy-70,Px-40,yy-70,INK,4)+lbl(Px-60,yy-90,'dr',INK,28));
return g(a(0),b)+g(a(m==='ref'||m==='res'?0:0),q2)+(m==='in'||m==='work'?g(a(1),hand):'')+(m==='in'?g(a(2),arr)+g(a(3),lbl(xq+30,yy-200,'slowly',INK,28)):(m==='work'?g(a(1),arr):''))+(m==='in'?g(a(p.ti!=null?p.ti:4),lbl(520,1000,p.ft||'F_ext = −F_E',INK,34)):'')+ex};
// U vs r for like/unlike charges
F.uGraph=(s,p,k)=>{const a=i=>at(s,k+i);const x0=170,y0=740,W=760;
const ax=ln(x0,y0,x0+W,y0,INK,4)+ln(x0,480,x0,1010,INK,4)+lbl(x0-6,470,'U',INK,32,'end')+lbl(x0+W,y0+40,'r',INK,32);
const P=(sg,c)=>{let d='';for(let i=0;i<=90;i++){const r=.4+i/90*3.6,X=x0+r/4.2*W,Y=y0-sg*Math.min(125/r,250);d+=(i?'L':'M')+L8(X,1)+' '+L8(Y,1)}return `<path d="${d}" stroke="${c}" stroke-width="7" fill="none"/>`};
const rr=.9+1.6*(SW(t*.8)*.5+.5);const dot=(sg,c)=>`<circle cx="${x0+rr/4.2*W}" cy="${y0-sg*Math.min(125/rr,250)}" r="13" fill="${c}" stroke="${INK}" stroke-width="3"/>`;
return g(a(0),ax)+g(a(1),P(1,AMB)+dot(1,AMB)+lbl(x0+330,560,'like: U = +  q₁q₂/4πε₀r',AMB,28))+g(a(2),P(-1,BLU)+dot(-1,BLU)+lbl(x0+330,950,'unlike: U = −  |q₁q₂|/4πε₀r',BLU,28))+g(a(3),lbl(x0+W-20,y0-26,'U → 0',INK,30,'end'))};
// three charges brought in one at a time
F.threeIn=(s,p,k)=>{const a=i=>at(s,k+i);const A=[250,850],B=[650,850],C=[450,580];
const ring=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="34" fill="none" stroke="${MUT}" stroke-width="3" stroke-dasharray="8 8"/>`+lbl(x,y+72,n,MUT,28);
const base=ring(A[0],A[1],'1')+ring(B[0],B[1],'2')+ring(C[0],C[1],'3')+lbl(870,520,'∞',MUT,34)+`<circle cx="870" cy="570" r="16" fill="${MUT}" opacity=".5"/><circle cx="870" cy="620" r="16" fill="${MUT}" opacity=".5"/><circle cx="870" cy="670" r="16" fill="${MUT}" opacity=".5"/>`;
return g(a(0),base)+g(a(1),ch(A[0],A[1],1,32)+lbl(A[0],A[1]-60,'W = 0',AMB,28))+g(a(2),ch(B[0],B[1],1,32)+ln(A[0]+34,A[1],B[0]-34,B[1],AMB,6)+lbl(450,A[1]+34,'U₁₂',AMB,28))+g(a(3),ch(C[0],C[1],1,32)+ln(A[0]+20,A[1]-30,C[0]-20,C[1]+30,AMB,6)+ln(B[0]-20,B[1]-30,C[0]+20,C[1]+30,AMB,6)+lbl(300,700,'U₁₃',AMB,28)+lbl(610,700,'U₂₃',AMB,28))};

// ===== Part 2 figures =====
F.qScale=(s,p,k)=>{const a=i=>at(s,k+i);const yy=720,Qx=170,Px=470,mx=p.max||2;
const m=t>a(2)?Math.floor((t-a(2))/3)%mx+1:1;
const base=ch(Qx,yy,1,60)+lbl(Qx,yy+104,'source',MUT,30)+ln(Qx+62,yy,960,yy,MUT,3,'10 8')+`<circle cx="${Px}" cy="${yy}" r="9" fill="${BLU}"/>`+lbl(Px,yy+48,'P',BLU);
const sz=22+m*8,lab=m===1?'q':m+'q',ulab=m===1?'U':m+'U';
const tc=ch(Px-60,yy,1,sz)+lbl(Px-60,yy-sz-26,lab,INK,34);
const bh=m*70;
const bar=`<rect x="720" y="${yy-230}" width="60" height="230" fill="none" stroke="${MUT}" stroke-width="3"/><rect x="720" y="${yy-bh}" width="60" height="${bh}" fill="${AMB}"/>`+lbl(750,yy-250,'PE at P',AMB,28)+lbl(750,yy+46,ulab,AMB,34);
const ratio=lbl(520,yy+200,'U / q  =  same for every q',AMB,38);
return g(a(0),base)+g(a(1),tc+bar)+(p.ratio?g(a(3),ratio):'')};
F.potDiff=(s,p,k)=>{const a=i=>at(s,k+i);const yy=780,Qx=170,Rx=760,Px=420;
const hR=Math.round(520/(Rx-Qx)*130),hP=Math.round(520/(Px-Qx)*130);
const base=ch(Qx,yy,1,56)+ln(Qx+60,yy,960,yy,MUT,3,'10 8')+`<circle cx="${Rx}" cy="${yy}" r="9" fill="${BLU}"/>`+lbl(Rx,yy+48,'R',BLU)+`<circle cx="${Px}" cy="${yy}" r="9" fill="${BLU}"/>`+lbl(Px,yy+48,'P',BLU);
const t0=a(3),ph=t>t0?CL(((t-t0)*.5),0,1):0,xc=Rx+(Px-Rx)*ph;
const lv=`<rect x="${Rx-20}" y="${yy-hR-20}" width="40" height="${hR+20}" fill="${BLU}" opacity=".85"/><rect x="${Px-20}" y="${yy-hP-20}" width="40" height="${hP+20}" fill="${AMB}" opacity=".9"/>`+lbl(Rx,yy-hR-36,'V(R)',BLU,32)+lbl(Px,yy-hP-36,'V(P)',AMB,32)+ch(xc,yy-8,1,22)+lbl(xc,yy-52,'+1',INK,28);
const dl=ln(Px+60,yy-hP-20,Px+60,yy-hR-20,INK,4,'6 6')+ln(Px+40,yy-hP-20,Px+80,yy-hP-20,INK,3)+ln(Px+40,yy-hR-20,Px+80,yy-hR-20,INK,3)+lbl(Px+190,yy-(hP+hR)/2-30,'V(P) − V(R)',INK,32);
return g(a(0),base)+g(a(3),lv)+g(a(4),dl)};
F.vE=(s,p,k)=>{const a=i=>at(s,k+i);const x0=170,y0=760,W=760;
const ax=ln(x0,y0,x0+W,y0,INK,4)+ln(x0,470,x0,1030,INK,4)+lbl(x0+W,y0+40,'r',INK,32);
const C=(fn,col,dash,sg)=>{let d='';for(let i=0;i<=100;i++){const r=.55+i/100*3.7,X=x0+r/4.4*W,Y=y0-sg*Math.min(260,fn(r));d+=(i?'L':'M')+L8(X,1)+' '+L8(Y,1)}return `<path d="${d}" stroke="${col}" stroke-width="7" fill="none" ${dash?'stroke-dasharray="3 14" stroke-linecap="round"':''}/>`};
const V=r=>150/r,E=r=>100/(r*r);
return g(a(0),ax+C(V,AMB,0,1)+lbl(x0+360,y0-190,'V ∝ 1/r',AMB,32))+g(a(1),C(E,RED,1,1)+lbl(x0+250,y0-60,'E ∝ 1/r²',RED,32))+g(a(2),`<circle cx="${x0+.55/4.4*W}" cy="${y0-260}" r="12" fill="${INK}"/>`+lbl(x0+120,y0-300,'r → 0 : V → ∞  (not defined)',INK,26,'start'))+g(a(3),C(V,BLU,0,-1)+lbl(x0+360,y0+215,'negative charge: V < 0',BLU,30))};
F.extField=(s,p,k)=>{const a=i=>at(s,k+i);const A=[520,640],B=[720,860];
let fl='';for(let i=0;i<7;i++){const an=-.9+i*.3;fl+=arrow(215*1+Math.cos(an)*0,740+Math.sin(an)*0,215+Math.cos(an)*120,740+Math.sin(an)*120,MUT,1,5)}
const base=`<circle cx="130" cy="740" r="86" fill="#1A2A44" stroke="${MUT}" stroke-width="4"/>`+lbl(130,748,'ext.',INK,30)+lbl(130,848,'external source',MUT,26)+fl+`<circle cx="${A[0]}" cy="${A[1]}" r="9" fill="${BLU}"/>`+lbl(A[0],A[1]-50,'A',BLU,32)+`<circle cx="${B[0]}" cy="${B[1]}" r="9" fill="${BLU}"/>`+lbl(B[0],B[1]+50,'B',BLU,32);
const pr=(t0)=>CL((t-t0)*.9,0,1);const p1=pr(a(1)),p2=pr(a(2));
const c1=ch(900+(A[0]-900)*p1,560+(A[1]-560)*p1,1,26)+lbl(A[0]-4,A[1]+60,'q₁',INK,32),c2=ch(960+(B[0]-960)*p2,1000+(B[1]-1000)*p2,1,26)+lbl(B[0]+40,B[1]-30,'q₂',INK,32);
const rl=ln(A[0]+14,A[1]+8,B[0]-14,B[1]-8,AMB,5,'10 8')+lbl((A[0]+B[0])/2+60,(A[1]+B[1])/2,'r₁₂',AMB,32);
return g(a(0),base)+g(a(1),c1)+g(a(2),c2)+g(a(3),rl)};

// ===== Part 3 figures =====
F.dipDeriv=(s,p,k)=>{const a=i=>at(s,k+i);const lv=p.lv||0;const O=[380,800],th=35*PI/180,u=[Math.cos(th),-Math.sin(th)],R=520,aa=110;
const A=[O[0]-aa,O[1]],B=[O[0]+aa,O[1]],P=[O[0]+R*u[0],O[1]+R*u[1]];
const pr=(v,d)=>[O[0]+u[0]*d,O[1]+u[1]*d];const C=pr(A,-aa*Math.cos(th)),D=pr(B,aa*Math.cos(th));
const pt=(q,n,c=BLU,dx=0,dy=-30)=>`<circle cx="${q[0]}" cy="${q[1]}" r="7" fill="${c}"/>`+lbl(q[0]+dx,q[1]+dy,n,c,30);
let g0=ln(120,O[1],700,O[1],MUT,3)+ln(O[0],O[1],P[0],P[1],MUT,4,'10 8')+ch(A[0],A[1],0,26)+ch(B[0],B[1],1,26)+pt(O,'O',BLU,0,46)+pt(P,'P',BLU,26,-14)+lbl(A[0]-4,A[1]+62,'A (−q)',NEG,26)+lbl(B[0]+14,B[1]+62,'B (+q)',RED,26)+lbl(O[0]+250,O[1]-150,'r',INK,32)+`<path d="M${O[0]+90} ${O[1]} A90 90 0 0 0 ${O[0]+90*u[0]} ${O[1]+90*u[1]}" stroke="${AMB}" stroke-width="4" fill="none"/>`+lbl(O[0]+120,O[1]-34,'θ',AMB,32)+lbl(O[0]-55,O[1]-60,'a',MUT,26)+lbl(O[0]+55,O[1]-60,'a',MUT,26);
const g1=ln(A[0],A[1],C[0],C[1],MUT,3,'6 6')+ln(B[0],B[1],D[0],D[1],MUT,3,'6 6')+pt(C,'C',BLU,-8,40)+pt(D,'D',BLU,34,26);
const g2=lbl((O[0]+C[0])/2-52,(O[1]+C[1])/2+34,'a cosθ',AMB,26)+lbl((O[0]+D[0])/2+60,(O[1]+D[1])/2-6,'a cosθ',AMB,26);
const g3=lbl(P[0]-150,P[1]+110,'PA ≈ PC = r + a cosθ',INK,26,'middle')+lbl(P[0]-150,P[1]+146,'PB ≈ PD = r − a cosθ',INK,26,'middle');
const L=(n,at_,b)=>n<=lv?b:g(at_,b);
if(p.no)return g(a(0),g0);
return g(a(0),g0)+L(1,a(2),g1)+L(2,a(3),g2)+L(3,a(4),g3)};
F.dipCases=(s,p,k)=>{const a=i=>at(s,k+i);const O=[420,800];
const base=ln(100,O[1],740,O[1],MUT,3)+ln(O[0],560,O[0],1010,MUT,3,'10 8')+ch(O[0]-40,O[1],0,22)+ch(O[0]+40,O[1],1,22)+lbl(O[0],O[1]+58,'O',BLU,28)+lbl(560,1010,'equatorial line',MUT,24);
const P=(x,y,n,v,c)=>`<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>`+lbl(x,y-30,n,c,28)+lbl(x,y+46,v,c,30);
return g(a(0),base)+g(a(1),P(O[0]+250,O[1],'θ = 0°','V > 0',AMB))+g(a(2),P(O[0]-250,O[1],'θ = 180°','V < 0',BLU))+g(a(3),P(O[0],640,'θ = 90°','V = 0',INK))};
F.dipCone=(s,p,k)=>{const a=i=>at(s,k+i);const O=[400,800],th=40*PI/180,R=330;
const base=ln(100,O[1],720,O[1],MUT,3)+ch(O[0]-30,O[1],0,20)+ch(O[0]+30,O[1],1,20)+lbl(O[0],O[1]+56,'O',BLU,28);
const P1=[O[0]+R*Math.cos(th),O[1]-R*Math.sin(th)],P2=[O[0]+R*Math.cos(th),O[1]+R*Math.sin(th)];
const cone=ln(O[0],O[1],P1[0],P1[1],AMB,4,'10 8')+ln(O[0],O[1],P2[0],P2[1],AMB,4,'10 8')+`<circle cx="${P1[0]}" cy="${P1[1]}" r="9" fill="${AMB}"/><circle cx="${P2[0]}" cy="${P2[1]}" r="9" fill="${AMB}"/>`+`<ellipse cx="${P1[0]}" cy="${O[1]}" rx="${Math.abs(P1[1]-O[1])*.28}" ry="${Math.abs(P1[1]-O[1])}" fill="none" stroke="${AMB}" stroke-width="4"/>`+lbl(P1[0]+130,P1[1]+4,'same θ: same V',AMB,28)+lbl(O[0]+130,O[1]-30,'θ',AMB,28);
return g(a(0),base)+g(a(1),cone)};
F.superP=(s,p,k)=>{const a=i=>at(s,k+i);const P=[760,620];const Q=[[220,560,1,'q₁'],[320,900,0,'q₂'],[640,950,1,'q₃']];
let b=`<circle cx="${P[0]}" cy="${P[1]}" r="10" fill="${BLU}"/>`+lbl(P[0]+4,P[1]-30,'P',BLU,32);
Q.forEach(q=>b+=ch(q[0],q[1],q[2],28)+lbl(q[0],q[1]+(q[1]>800?-50:-50),q[3],INK,30));
let d='';Q.forEach((q,i)=>{d+=ln(q[0]+(P[0]>q[0]?30:-30)*.9,q[1]-(q[1]>P[1]?20:-20),P[0]-14,P[1]+(q[1]>P[1]?14:-14),AMB,4,'8 8')});
const rl=lbl(440,560,'r₁P',AMB,26)+lbl(600,780,'r₂P',AMB,26)+lbl(740,820,'r₃P',AMB,26);
const vs=lbl(220,620,'V₁ > 0',RED,24)+lbl(320,960,'V₂ < 0',NEG,24)+lbl(640,1010,'V₃ > 0',RED,24);
return g(a(0),b)+g(a(1),d+rl)+g(a(2),vs)};
F.shellV=(s,p,k)=>{const a=i=>at(s,k+i);const x0=150,y0=900,R=330,h=400;
let ax=ln(x0,y0,x0+780,y0,INK,4)+ln(x0,y0-470,x0,y0,INK,4)+lbl(x0+780,y0+44,'r',INK,30)+lbl(x0+R,y0+44,'R',AMB,30)+lbl(x0+60,y0-490,'V',INK,30);
let d='';for(let i=0;i<=60;i++){const r=1+i/60*1.3,X=x0+R*r,Y=y0-h/r;d+=(i?'L':'M')+X.toFixed(1)+' '+Y.toFixed(1)}
const out=`<path d="${d}" stroke="${AMB}" stroke-width="7" fill="none"/>`+lbl(x0+R+250,y0-h/1.9-30,'∝ 1/r',AMB,30);
const inn=ln(x0,y0-h,x0+R,y0-h,BLU,7)+lbl(x0+R/2,y0-h-30,'constant',BLU,30)+ln(x0+R,y0-h,x0+R,y0,MUT,3,'8 8');
const sh=`<circle cx="${x0+110}" cy="${y0-560}" r="46" fill="none" stroke="${RED}" stroke-width="7"/>`+lbl(x0+110,y0-552,'+',RED,40)+lbl(x0+230,y0-545,'shell',MUT,26,'start');
return g(a(0),ax+sh)+g(a(1),out)+g(a(2),inn)};

// ===== Part 3 fixes (override) =====
F.dipDeriv=(s,p,k)=>{const a=i=>at(s,k+i);const lv=p.lv||0;const O=[420,900],th=35*PI/180,u=[Math.cos(th),-Math.sin(th)],nr=[-Math.sin(th)*-1*-1,0];const R=520,aa=170;
const A=[O[0]-aa,O[1]],B=[O[0]+aa,O[1]],P=[O[0]+R*u[0],O[1]+R*u[1]];
const C=[O[0]-aa*Math.cos(th)*u[0],O[1]-aa*Math.cos(th)*u[1]],D=[O[0]+aa*Math.cos(th)*u[0],O[1]+aa*Math.cos(th)*u[1]];
const pt=(q,n,c=BLU,dx=0,dy=-30)=>`<circle cx="${q[0]}" cy="${q[1]}" r="7" fill="${c}"/>`+lbl(q[0]+dx,q[1]+dy,n,c,32);
const nn=[-.574,-.819];
let g0=ln(110,O[1],760,O[1],MUT,3)+ln(O[0],O[1],P[0],P[1],MUT,4,'10 8')+ch(A[0],A[1],0,26)+ch(B[0],B[1],1,26)+pt(O,'O',BLU,0,46)+pt(P,'P',BLU,26,-14)+lbl(A[0],A[1]-52,'A (−q)',NEG,28)+lbl(B[0]+95,B[1]-8,'B (+q)',RED,28)+lbl(O[0]+236,O[1]-158,'r',INK,34)+`<path d="M${O[0]+70} ${O[1]} A70 70 0 0 0 ${O[0]+70*u[0]} ${O[1]+70*u[1]}" stroke="${AMB}" stroke-width="4" fill="none"/>`+lbl(O[0]+104,O[1]-18,'θ',AMB,32)+lbl(O[0]-85,O[1]+40,'a',MUT,28)+lbl(O[0]+85,O[1]+40,'a',MUT,28);
const g1=ln(A[0],A[1],C[0],C[1],MUT,3,'6 6')+ln(B[0],B[1],D[0],D[1],MUT,3,'6 6')+pt(C,'C',BLU,-14,40)+pt(D,'D',BLU,30,-4);
const g2=lbl((O[0]+D[0])/2+nn[0]*70,(O[1]+D[1])/2+nn[1]*70,'a cosθ',AMB,28)+lbl((O[0]+C[0])/2-nn[0]*70-10,(O[1]+C[1])/2-nn[1]*70,'a cosθ',AMB,28);
const g3=lbl(700,975,'PA ≈ PC = r + a cosθ',INK,30)+lbl(700,1020,'PB ≈ PD = r − a cosθ',INK,30);
const L=(n,at_,b)=>n<=lv?b:g(at_,b);
return g(a(0),g0)+L(1,a(2),g1)+L(2,a(3),g2)+L(3,a(4),g3)};
F.shellV=(s,p,k)=>{const a=i=>at(s,k+i);const x0=150,y0=1000,R=330,h=330;
let ax=ln(x0,y0,x0+780,y0,INK,4)+ln(x0,y0-440,x0,y0,INK,4)+lbl(x0+780,y0+44,'r',INK,30)+lbl(x0+R,y0+44,'R',AMB,30)+lbl(x0+50,y0-455,'V',INK,30);
let d='';for(let i=0;i<=60;i++){const r=1+i/60*1.3,X=x0+R*r,Y=y0-h/r;d+=(i?'L':'M')+X.toFixed(1)+' '+Y.toFixed(1)}
const out=`<path d="${d}" stroke="${AMB}" stroke-width="7" fill="none"/>`+lbl(x0+R+250,y0-h/1.9-30,'∝ 1/r',AMB,30);
const inn=ln(x0,y0-h,x0+R,y0-h,BLU,7)+lbl(x0+R/2,y0-h-24,'constant',BLU,30)+ln(x0+R,y0-h,x0+R,y0,MUT,3,'8 8');
const sh=`<circle cx="760" cy="560" r="46" fill="none" stroke="${RED}" stroke-width="7"/>`+lbl(760,574,'+',RED,40)+lbl(760,640,'charged shell',MUT,26);
return g(a(0),ax+sh)+g(a(1),out)+g(a(2),inn)};

F.annulus=(s,p,k)=>{const a=i=>at(s,k+i);const cx=300,cy=770,Px=800,rx=70,ry=200,fr=p.z?.12:.45;
return g(a(0),`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${CARD}" stroke="${AMB}" stroke-width="7"/><ellipse cx="${cx}" cy="${cy}" rx="${rx*fr}" ry="${ry*fr}" fill="#0F1B2D" stroke="${AMB}" stroke-width="5"/>`+ln(cx,cy,930,cy,MUT,3,'10 8')+cc(Px,cy,12,INK)+tx(Px,cy+50,'P',{s:36})+ln(cx,cy+ry+25,Px,cy+ry+25,MUT,3)+tx((cx+Px)/2,cy+ry+65,'z',{s:36}))
+g(a(1),ln(cx,cy,cx,cy-ry,INK,3)+tx(cx+14,cy-ry*.6,'b',{s:32,f:INK,w:700,a:'start'})+ln(cx,cy,cx,cy+ry*fr,BLU,4)+tx(cx+rx*fr+16,cy+ry*fr*.75+10,'a',{s:32,f:BLU,w:700,a:'start'}))};
F.gdiff=(s,p,k)=>{const a=i=>at(s,k+i);const x=250,y0=520,y1=900,P1=520,P2=820,yy=680;
return g(a(0),ln(x,y0,x,y1,AMB,12)+tx(x+30,y1+40,'line charge λ',{a:'start',s:30,f:AMB})+ln(x,yy,980,yy,MUT,3,'10 8'))
+g(a(1),arrow(x+60,yy-110,x+170,yy-110,RED,1,8)+arrow(P1+40,yy-110,P1+120,yy-110,RED,1,7)+arrow(P2-30,yy-110,P2+20,yy-110,RED,1,5)+tx(x+115,yy-145,'E',{s:34,f:RED,w:700}))
+g(a(2),cc(P1,yy,13,BLU)+tx(P1,yy+48,'1',{s:36,f:BLU,w:700})+cc(P2,yy,13,AMB)+tx(P2,yy+48,'2',{s:36,f:AMB,w:700})+ln(x,yy+110,P1,yy+110,BLU,4)+tx((x+P1)/2,yy+152,'r₁',{s:34,f:BLU})+ln(x,yy+200,P2,yy+200,AMB,4)+tx((x+P2)/2,yy+242,'r₂',{s:34,f:AMB}))
+g(a(3),tx(P1,yy-30,'V₁',{s:34,f:BLU,w:700})+tx(P2,yy-30,'V₂',{s:34,f:AMB,w:700})+tx(520,1040,'V(∞) is not defined for an infinite line',{s:30,f:MUT}))};
F.sdiff=(s,p,k)=>{const a=i=>at(s,k+i);const y=900,x0=600,h1=730,h2=540;
return g(a(0),ln(110,y,900,y,AMB,14)+tx(500,1010,'infinite sheet, density σ (edge-on)',{s:30,f:AMB}))
+g(a(1),[720,830].map(x=>arrow(x,y-30,x,y-130,RED,1,6)+arrow(x,y-230,x,y-330,RED,1,6)).join('')+tx(775,y-355,'E (uniform)',{s:32,f:RED,w:700}))
+g(a(2),cc(x0,h1,13,BLU)+tx(x0+26,h1+10,'1',{s:36,f:BLU,w:700,a:'start'})+cc(x0,h2,13,AMB)+tx(x0+26,h2+10,'2',{s:36,f:AMB,w:700,a:'start'})+ln(x0-90,y,x0-90,h1,BLU,4)+ln(x0-90,h1,x0,h1,BLU,2,'6 6')+tx(x0-115,(y+h1)/2,'r₁',{s:34,f:BLU,a:'end'})+ln(x0-190,y,x0-190,h2,AMB,4)+ln(x0-190,h2,x0,h2,AMB,2,'6 6')+tx(x0-215,(y+h2)/2,'r₂',{s:34,f:AMB,a:'end'}))};
// ===== NCERT series figures =====
F.spark=(s,p,k)=>{const a=i=>at(s,k+i);let neg='';for(let i=0;i<9;i++)neg+=tx(230+i*80,640+(i%2)*40,'−',{s:46,f:NEG,w:700});let pos='';for(let i=0;i<9;i++)pos+=tx(150+i*95,975,'+',{s:46,f:RED,w:700});
const cloud=`<ellipse cx="560" cy="640" rx="430" ry="95" fill="${CARD}" stroke="${MUT}" stroke-width="4"/>`;
const bolt=`<path d="M620 735L560 835L615 835L545 960L700 805L640 805L690 735Z" fill="${AMB}" style="filter:drop-shadow(0 0 14px rgba(255,176,32,.7))"/>`;
return g(a(0),cloud+neg+ln(110,985,960,985,MUT,6)+pos+tx(535,1040,'ground',{s:28,f:MUT}))+g(a(3),bolt+tx(840,860,'discharge',{s:32,f:AMB,w:700,a:'start'}))};
F.rods=(s,p,k)=>{const a=i=>at(s,k+i);const rod=(x,y,c,l)=>`<rect x="${x}" y="${y}" width="190" height="46" rx="23" fill="${c}"/>`+tx(x+95,y+78,l,{s:26,f:MUT});
const rep=(y,c1,c2,l1,l2)=>rod(270,y,c1,l1)+rod(500,y,c2,l2)+arrow(260,y+23,170,y+23,AMB,1,9)+arrow(700,y+23,790,y+23,AMB,1,9)+tx(850,y+34,'repel',{s:32,f:AMB,w:700,a:'start'});
const att=(y)=>rod(150,y,RED,'glass rod')+rod(700,y,BLU,'plastic rod')+arrow(350,y+23,450,y+23,AMB,1,9)+arrow(690,y+23,590,y+23,AMB,1,9)+tx(520,y+34,'attract',{s:30,f:AMB,w:700});
return g(a(0),tx(520,540,'amber + wool → attracts light objects',{s:34,f:MUT}))+g(a(1),rep(610,RED,RED,'glass rod','glass rod')+rep(770,BLU,BLU,'plastic rod','plastic rod'))+g(a(2),att(930))};
F.etrans=(s,p,k)=>{const a=i=>at(s,k+i);const ph=Math.max(0,Math.min(1,(t-a(3))*.45));
const bodyL=`<rect x="90" y="640" width="330" height="260" rx="24" fill="${CARD}" stroke="${RED}" stroke-width="5"/>`+tx(255,945,'glass rod',{s:30,f:MUT});
const bodyR=`<rect x="570" y="640" width="400" height="260" rx="24" fill="${CARD}" stroke="${BLU}" stroke-width="5"/>`+tx(770,945,'silk',{s:30,f:MUT});
let ions='',els='';const px=(x,y)=>tx(x,y,'+',{s:46,f:RED,w:700}),ex=(x,y)=>tx(x,y,'−',{s:46,f:NEG,w:700});
for(let i=0;i<3;i++)for(let j=0;j<3;j++){const x=150+i*95,y=700+j*85;ions+=px(x,y);const mv=(i==2&&j!=1)?ph:0;const sx=x+45,sy=y+8,tx_=915,ty=y+8;els+=ex(sx+mv*(tx_-sx),sy+mv*(ty-sy))}
for(let i=0;i<3;i++)for(let j=0;j<3;j++){const x=630+i*95,y=700+j*85;ions+=px(x,y);els+=ex(x+45,y+8)}
const lab=ph>.99?tx(255,600,'positive',{s:36,f:RED,w:700})+tx(770,600,'negative',{s:36,f:NEG,w:700}):'';
return g(a(0),bodyL+bodyR+ions+els)+g(a(3),arrow(430,570,560,570,AMB,1,10)+tx(495,545,'electrons',{s:30,f:AMB,w:700}))+lab};
F.electro=(s,p,k)=>{const a=i=>at(s,k+i);const ch_=Math.max(0,Math.min(1,(t-a(2))*.8)),ang=ch_*.55;const cx=400,top=560,bot=790;
const leaf=sg=>`<path d="M${cx} ${bot}L${cx+sg*Math.sin(ang)*130} ${bot+Math.cos(ang)*130}" stroke="${AMB}" stroke-width="12" stroke-linecap="round"/>`;
return g(a(0),`<rect x="${cx-190}" y="${top+100}" width="380" height="300" rx="36" fill="none" stroke="${MUT}" stroke-width="5"/>`+ln(cx,top-20,cx,bot,INK,10)+cc(cx,top-40,30,INK)+tx(cx+50,top-30,'knob',{s:28,f:MUT,a:'start'})+tx(cx+25,top+200,'metal rod',{s:28,f:MUT,a:'start'}))+g(a(1),leaf(-1)+leaf(1)+tx(cx,top+455,'gold leaves',{s:28,f:MUT}))+g(a(2),`<rect x="175" y="${top-60}" width="200" height="40" rx="20" fill="${RED}"/>`+tx(175,top-75,'charged rod touches knob',{s:28,f:RED,a:'start'})+(ch_>.5?tx(cx+205,bot+60,'leaves diverge',{s:30,f:AMB,w:700,a:'start'}):''))};
F.condIns=(s,p,k)=>{const a=i=>at(s,k+i),ins=p.t=='ins';const cx=420,cy=760,R=170;let d='';const n=14;for(let i=0;i<n;i++){const th=i/n*6.283;d+=ins?'':tx(cx+Math.cos(th)*(R-26),cy+Math.sin(th)*(R-26)+14,'+',{s:42,f:RED,w:700})}
if(ins){for(let i=0;i<5;i++){d+=tx(cx+10+(i%3)*44,cy-50+Math.floor(i/3)*50+(i%2)*14,'+',{s:42,f:RED,w:700})}}
return g(a(0),`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${ins?CARD:'#2A3B57'}" stroke="${ins?MUT:INK}" stroke-width="6"/>`+tx(cx,cy+R+60,ins?'insulator':'conductor',{s:32,f:MUT}))+g(a(1),d+tx(cx,cy+R+110,ins?'charge stays where placed':'charge spreads over the surface',{s:30,f:AMB,w:700}))};
F.ptc=(s,p,k)=>{const a=i=>at(s,k+i);return g(a(0),ch(260,780,1,34)+ch(760,780,0,34)+ln(310,860,710,860,MUT,3)+tx(510,905,'distance r',{s:30,f:BLU})+tx(260,710,'small size',{s:28,f:MUT})+tx(760,710,'small size',{s:28,f:MUT}))+g(a(1),`<circle cx="260" cy="780" r="6" fill="${AMB}"/><circle cx="760" cy="780" r="6" fill="${AMB}"/>`+tx(510,990,'size ≪ r: treat as points',{s:34,f:AMB,w:700}))};
F.addq=(s,p,k)=>{const a=i=>at(s,k+i);const v=[1,2,-3,4,-5];let o='';v.forEach((q,i)=>{const x=190+i*150;o+=ch(x,780,q>0,44)+tx(x,880,(q>0?'+':'−')+Math.abs(q),{s:38,f:q>0?RED:NEG,w:700})});
return g(a(0),o)+g(a(1),tx(520,990,'(+1) + (+2) + (−3) + (+4) + (−5) = −1',{s:36,f:AMB,w:700}))};
F.neutron=(s,p,k)=>{const a=i=>at(s,k+i);return g(a(0),cc(230,780,60,MUT)+tx(230,790,'n',{s:50,w:700})+tx(230,880,'neutron, 0',{s:28,f:MUT})+arrow(330,780,450,780,AMB,1,10)+ch(560,720,1,46)+tx(560,810,'proton +e',{s:28,f:RED})+ch(760,840,0,46)+tx(760,930,'electron −e',{s:28,f:NEG})+tx(520,990,'total charge: 0 → (+e) + (−e) = 0',{s:34,f:AMB,w:700}))};
F.cl=(s,p,k)=>{const a=i=>at(s,k+i);const y=780,x1=250,x2=750,m=p.m||'basic';
let q2p=1,cap='',arrs='';
if(m=='sign'){const ph=Math.floor((t-at(s,k))/4)%2;q2p=ph==0?1:0}
const F1=q2p?[arrow(x1-50,y,x1-150,y,AMB,1,9),arrow(x2+50,y,x2+150,y,AMB,1,9)]:[arrow(x1+50,y,x1+150,y,AMB,1,9),arrow(x2-50,y,x2-150,y,AMB,1,9)];
const base=ch(x1,y,1,44)+tx(x1,y-80,'q₁',{s:36,w:700})+ch(x2,y,m=='sign'?q2p:1,44)+tx(x2,y-80,'q₂',{s:36,w:700})+ln(x1+50,y+95,x2-50,y+95,MUT,3)+tx((x1+x2)/2,y+140,'r',{s:34,f:BLU});
if(m=='basic')return g(a(0),base)+g(a(1),F1.join('')+tx(510,y-150,'F on each, along the line joining them',{s:30,f:AMB,w:700}));
return g(a(0),base+F1.join('')+tx(510,y-150,q2p?'like charges: repel':'unlike charges: attract',{s:34,f:q2p?RED:NEG,w:700}))+g(a(3),tx(510,y+230,'F₁₂ = −F₂₁ (equal and opposite)',{s:32,f:AMB,w:700}))};
F.touch=(s,p,k)=>{const a=i=>at(s,k+i);const ph=Math.max(0,Math.min(1,(t-a(1))*.6));const xA=240,xB=640-ph*220;const lab=ph>.8;
return g(a(0),cc(xA,780,90,'#2A3B57',`stroke="${INK}" stroke-width="5"`)+tx(xA,800,lab?'q/2':'q',{s:44,f:RED,w:700})+tx(xA,930,'charged',{s:28,f:MUT})+cc(xB+ph*0,780,90,'#2A3B57',`stroke="${INK}" stroke-width="5"`)+tx(xB,800,lab?'q/2':'0',{s:44,f:lab?RED:MUT,w:700})+tx(xB,930,'identical, neutral',{s:28,f:MUT}))+g(a(2),tx(440,620,'touch → charge shared equally',{s:32,f:AMB,w:700})+tx(440,1000,'vary r at fixed charges, then vary charges at fixed r',{s:28,f:MUT}))};
F.vec=(s,p,k)=>{const a=i=>at(s,k+i);const O=[180,930],P1=[420,720],P2=[820,640];
let o=cc(O[0],O[1],9,INK)+tx(O[0]-14,O[1]+44,'O',{s:30,a:'end'})+ch(P1[0],P1[1],1,34)+tx(P1[0]-40,P1[1]-36,'q₁',{s:32,w:700})+ch(P2[0],P2[1],1,34)+tx(P2[0]+40,P2[1]-36,'q₂',{s:32,w:700});
return g(a(0),o+arrow(O[0],O[1],P1[0]-26,P1[1]+18,BLU,1,6)+tx(250,805,'r₁',{s:32,f:BLU,w:700})+arrow(O[0],O[1],P2[0]-30,P2[1]+22,GRN2,1,6)+tx(560,860,'r₂',{s:32,f:GRN2,w:700}))+g(a(1),arrow(P1[0]+40,P1[1]-8,P2[0]-40,P2[1]+8,AMB,1,9)+tx(640,660,'r₂₁',{s:34,f:AMB,w:700}))+g(a(2),arrow(P2[0]+45,P2[1]-4,P2[0]+175,P2[1]-34,RED,1,9)+tx(P2[0]+130,P2[1]-70,'F₂₁',{s:34,f:RED,w:700})+tx(520,1010,'F₂₁ is along r̂₂₁ for like charges',{s:28,f:MUT}))};

F.tbl=(s,p,k)=>{const a=i=>at(s,k+i);const R=p.rows,cw=p.cw||[.22,.26,.26,.26];const x0=80,W=1760,y0=500,rh=p.rh||110;let o='';R.forEach((r,i)=>{let x=x0,body='';const y=y0+i*rh;if(i==0)body+=`<rect x="${x0}" y="${y}" width="${W}" height="${rh-8}" rx="14" fill="${CARD}"/>`;else body+=`<line x1="${x0}" y1="${y+rh-4}" x2="${x0+W}" y2="${y+rh-4}" stroke="#263a5c" stroke-width="2"/>`;r.forEach((c,j)=>{body+=tx(x+24,y+rh*.56,c,{a:'start',s:i==0?36:38,f:i==0?AMB:(j==0?BLU:INK),w:(i==0||j==0)?700:500});x+=cw[j]*W});o+=g(a(i),body)});return o};
F.mnem=(s,p,k)=>{const a=i=>at(s,k+i);const it=p.items,n=it.length,gap=30,w=(1760-gap*(n-1))/n;let o=g(a(0),tx(80,485,p.hint||'',{a:'start',s:42,f:BLU,w:700}));it.forEach((c,i)=>{const x=80+i*(w+gap);o+=g(a(i+1),`<rect x="${x}" y="540" width="${w}" height="330" rx="28" fill="${CARD}"/>`+tx(x+w/2,700,c[0],{s:p.sz||150,f:AMB,w:800})+tx(x+w/2,775,c[1],{s:44,f:INK,w:700})+tx(x+w/2,830,c[2],{s:28,f:MUT}))});return o};
F.pause=(s,p,k)=>{const a=i=>at(s,k+i);const v=p.vals||[1,2,-3,4,-5];let o='';v.forEach((q,i)=>{const x=190+i*150;o+=ch(x,720,q>0,44)+tx(x,820,(q>0?'+':'−')+Math.abs(q),{s:38,f:q>0?RED:NEG,w:700})});
const sec=p.sec||5,el=t-a(2),n=Math.max(0,Math.ceil(sec-el));const cd=(el>=0&&el<sec)?tx(520,960,String(n),{s:120,f:AMB,w:800})+`<circle cx="520" cy="925" r="${(80+8*Math.sin(el*6)).toFixed(0)}" fill="none" stroke="${AMB}" stroke-width="5" opacity=".5"/>`:'';
const ans=t>=a(3)?tx(520,985,p.ans||'',{s:60,f:AMB,w:800}):'';
return g(a(1),o)+g(a(2),tx(520,540,'🤔 Pause and try',{s:44,f:BLU,w:700}))+cd+g(a(3),ans)+(el>=0&&el<sec?g(a(2),`<rect x="700" y="880" width="330" height="90" rx="40" fill="${INK}"/>`+tx(865,940,'😄 Think…',{s:42,f:'#0F1B2D',w:700})):'')};

/* ---- NCERT Ch1 V2 figures ---- */
const nrm=(dx,dy)=>{const d=Math.hypot(dx,dy);return [dx/d,dy/d]};
F.sup3=(s,p,k)=>{const a=i=>at(s,k+i);const q1=[480,800],q2=[760,580],q3=[860,860];
const u12=nrm(q1[0]-q2[0],q1[1]-q2[1]),u13=nrm(q1[0]-q3[0],q1[1]-q3[1]);
const e12=[q1[0]+u12[0]*170,q1[1]+u12[1]*170],e13=[q1[0]+u13[0]*140,q1[1]+u13[1]*140],er=[e12[0]+e13[0]-q1[0],e12[1]+e13[1]-q1[1]];
const lab=(P,t_,dx,dy,col)=>tx(P[0]+dx,P[1]+dy,t_,{s:34,f:col,w:700});
const tF=a(2)+3;
return g(a(0),ch(q1[0],q1[1],1,38)+lab(q1,'q₁',0,-56,INK)+ch(q2[0],q2[1],1,38)+lab(q2,'q₂',0,-56,INK)+ch(q3[0],q3[1],1,38)+lab(q3,'q₃',0,-56,INK))
+g(a(2),arrow(q1[0]+u12[0]*44,q1[1]+u12[1]*44,e12[0],e12[1],BLU,1,8)+lab(e12,'F₁₂',58,28,BLU))
+g(tF,arrow(q1[0]+u13[0]*44,q1[1]+u13[1]*44,e13[0],e13[1],GRN2,1,8)+lab(e13,'F₁₃',-10,-24,GRN2))
+g(a(3),ln(e12[0],e12[1],er[0],er[1],MUT,3,'8 8')+ln(e13[0],e13[1],er[0],er[1],MUT,3,'8 8')+arrow(q1[0]+u12[0]*44-6,q1[1]+8,er[0],er[1],AMB,1,10)+lab(er,'F₁ = F₁₂ + F₁₃',70,100,AMB))};
F.supn=(s,p,k)=>{const a=i=>at(s,k+i);const c=[480,760];const Q=[[780,620],[800,900],[200,980]];let o='',sx=0,sy=0,ar_='';
Q.forEach((q,i)=>{o+=ch(q[0],q[1],1,32)+tx(q[0],q[1]-48,'q'+'₂₃₄'[i],{s:30,w:700});const u=nrm(c[0]-q[0],c[1]-q[1]),r=Math.hypot(c[0]-q[0],c[1]-q[1]),L=Math.min(170,60000/r);
 sx+=u[0]*L;sy+=u[1]*L;ar_+=g(a(3)+i*.5,ln(q[0],q[1],c[0]-u[0]*50,c[1]-u[1]*50,MUT,2,'6 8')+arrow(c[0]+u[0]*46,c[1]+u[1]*46,c[0]+u[0]*(46+L),c[1]+u[1]*(46+L),i%2?GRN2:BLU,1,7))});
return g(a(0),o+ch(c[0],c[1],1,46)+tx(c[0],c[1]-62,'q₁',{s:36,w:700}))+ar_+g(a(4),arrow(c[0]+4,c[1]+4,c[0]+sx,c[1]+sy,AMB,1,12)+tx(c[0]+sx-10,c[1]+sy+(sy>0?44:-24),'F₁ (total)',{s:34,f:AMB,w:700}))};
F.pzA=(s,p,k)=>{const a=i=>at(s,k+i);const y=770;let o=ch(200,y,1,44)+tx(200,y-70,'+q',{s:36,w:700})+ch(840,y,1,44)+tx(840,y-70,'+q',{s:36,w:700})+ch(520,y,1,34)+tx(520,y-62,'Q',{s:36,w:700})+ln(200,y+80,840,y+80,MUT,3)+tx(360,y+125,'a',{s:34,f:BLU})+tx(680,y+125,'a',{s:34,f:BLU})+tx(520,y+60,'',{s:20});
const ans=g(a(3),arrow(560,y,680,y,AMB,1,9)+arrow(480,y,360,y,GRN2,1,9)+tx(520,650,'equal and opposite',{s:34,f:AMB,w:700}));
return g(a(1),o)+ans+pzCount(a,p)};
F.pzB=(s,p,k)=>{const a=i=>at(s,k+i);const y=770;let o=ch(200,y,1,44)+tx(200,y-70,'+q',{s:36,w:700})+ch(840,y,0,44)+tx(840,y-70,'−q',{s:36,w:700})+`<path d="M505 ${y-15}L535 ${y+15}M535 ${y-15}L505 ${y+15}" stroke="${INK}" stroke-width="6"/>`+tx(520,y-50,'P',{s:36,w:700})+ln(200,y+80,840,y+80,MUT,3)+tx(520,y+125,'d',{s:34,f:BLU});
const ans=g(a(3),arrow(545,y+10,665,y+10,BLU,1,9)+arrow(545,y-30,665,y-30,GRN2,1,9)+tx(610,y-75,'E₁',{s:30,f:BLU,w:700})+tx(610,y+68,'E₂',{s:30,f:GRN2,w:700}));
return g(a(1),o)+ans+pzCount(a,p)};
const pzCount=(a,p)=>{const sec=p.sec||5,el=t-a(2),n=Math.max(0,Math.ceil(sec-el));const cd=(el>=0&&el<sec)?tx(520,985,String(n),{s:120,f:AMB,w:800})+`<circle cx="520" cy="950" r="${(80+8*Math.sin(el*6)).toFixed(0)}" fill="none" stroke="${AMB}" stroke-width="5" opacity=".5"/>`:'';
return g(a(0),tx(520,540,'🤔 Pause and try',{s:44,f:BLU,w:700}))+cd+(el>=0&&el<sec?g(a(2),`<rect x="700" y="905" width="330" height="90" rx="40" fill="${INK}"/>`+tx(865,965,'😄 Think…',{s:42,f:'#0F1B2D',w:700})):'')};
F.fieldQ=(s,p,k)=>{const a=i=>at(s,k+i);const Q=[400,790],P=[720,640];let o=ch(Q[0],Q[1],1,46)+tx(Q[0]-60,Q[1]+8,'Q',{s:40,w:700,a:'end'});
const ray=ang=>{const c=Math.cos(ang),sn=Math.sin(ang);return arrow(Q[0]+c*80,Q[1]+sn*80,Q[0]+c*190,Q[1]+sn*190,'#5F7FB0',1,5)};let rr='';for(let i=0;i<10;i++)rr+=ray(i*Math.PI/5+.3);
const u=nrm(P[0]-Q[0],P[1]-Q[1]),r=Math.hypot(P[0]-Q[0],P[1]-Q[1]);
return g(a(0),o+cc(P[0],P[1],9,INK)+tx(P[0]+16,P[1]+36,'P',{s:36,w:700})+ln(Q[0]+50*u[0],Q[1]+50*u[1],P[0]-10*u[0],P[1]-10*u[1],MUT,3,'8 8')+tx(590,700,'r',{s:36,f:BLU,w:700}))
+g(a(2),rr+tx(400,985,'field exists all around Q',{s:32,f:MUT}))
+g(a(4),arrow(P[0]+8*u[0],P[1]+8*u[1],P[0]+130*u[0],P[1]+130*u[1],AMB,1,10)+tx(P[0]+120*u[0]+40,P[1]+120*u[1]-24,'E',{s:44,f:AMB,w:800}))
+g(a(5),arrow(Q[0]+50*u[0],Q[1]+50*u[1],Q[0]+130*u[0],Q[1]+130*u[1],GRN2,1,8)+tx(Q[0]+150*u[0]-30,Q[1]+150*u[1]+36,'r̂',{s:40,f:GRN2,w:800}))};
F.fq=(s,p,k)=>{const a=i=>at(s,k+i);let E='';for(let i=0;i<4;i++)E+=arrow(110,600+i*95,360,600+i*95,'#5F7FB0',1,5);
const row=(y,pos,t0,labF,dirF)=>g(t0,ch(640,y,pos,40)+tx(640,y-62,pos?'+q':'−q',{s:34,w:700})+arrow(640+dirF*48,y,640+dirF*190,y,AMB,1,9)+tx(640+dirF*120,y-30,'F',{s:38,f:AMB,w:800})+tx(800,y+60,labF,{s:30,f:MUT}));
return g(a(0),E+tx(235,570,'uniform field E →',{s:34,f:BLU,w:700}))+row(720,1,a(4),'F = qE  (along E)',1)+row(900,0,a(4)+4,'F opposite to E',-1)};
F.src=(s,p,k)=>{const a=i=>at(s,k+i);const y=780;const shift=Math.max(0,Math.min(1,(t-a(1))*.8));const small=t>=a(2);
let o=g(a(0),ch(300+(-40*shift),y,1,62)+tx(300,y-100,'source Q',{s:36,f:RED,w:700})+tx(300,y+115,'(must stay put)',{s:28,f:MUT}));
const qr=small?16:42,qx=720;
o+=g(a(0),ch(qx,y,1,qr)+tx(qx,y-qr-36,small?'tiny test q':'test q',{s:36,f:BLU,w:700})+arrow(qx+qr+8,y,qx+qr+8+(small?35:110),y,AMB,1,small?5:9)+tx(qx+qr+(small?30:70),y+(small?50:-30),'F',{s:34,f:AMB,w:800}));
o+=g(a(1),arrow(190,y+8,110,y+8,RED,1,6)+tx(110,y-30,'pushed!',{s:28,f:RED,w:700}));
if(small)o+=tx(520,970,'F → 0 but  F/q  stays finite',{s:36,f:AMB,w:700});return o};
F.fvq=(s,p,k)=>{const a=i=>at(s,k+i);const y=900;let o=ch(180,y-120,1,46)+tx(180,y-190,'Q',{s:38,w:700});
const T=[[1,640,'q','F = qE'],[2,640,'2q','F = 2qE'],[3,640,'3q','F = 3qE']];let r='';
T.forEach((q,i)=>{const yy=640+i*130;r+=g(a(0)+i*1.2,cc(480,yy,18+4*q[0],NEG)+tx(430,yy+10,q[2],{s:34,w:700,a:'end'})+arrow(520,yy,520+q[0]*120,yy,AMB,1,9)+tx(520+q[0]*120+20,yy+10,q[3],{s:34,f:GRN2,w:700,a:'start'}))});
return g(a(0),tx(520,560,'Same point, different test charges',{s:34,f:BLU,w:700}))+r+g(a(0)+3.6,tx(520,1010,'Ratio F/q is the same: E does not depend on q',{s:32,f:AMB,w:700}))};
F.fsign=(s,p,k)=>{const a=i=>at(s,k+i);const mk=(cx,pos,t0)=>{let o='';for(let i=0;i<8;i++){const an=i*Math.PI/4+.4,c=Math.cos(an),sn=Math.sin(an);o+=pos?arrow(cx+c*60,770+sn*60,cx+c*165,770+sn*165,AMB,1,7):arrow(cx+c*165,770+sn*165,cx+c*60,770+sn*60,AMB,1,7)}
return g(t0,ch(cx,770,pos,40)+o+tx(cx,990,pos?'+Q : field points outward':'−Q : field points inward',{s:30,f:pos?RED:NEG,w:700}))};
const circ=cx=>`<circle cx="${cx}" cy="770" r="165" fill="none" stroke="${BLU}" stroke-width="3" stroke-dasharray="10 10"/>`;
return mk(280,1,a(0))+mk(740,0,a(0)+3.5)+g(a(1),circ(280)+circ(740)+tx(510,590,'same |E| at equal distance',{s:34,f:BLU,w:700}))};
F.fsys=(s,p,k)=>{const a=i=>at(s,k+i);const P=[560,780];const C=[[240,900,1,'q₁'],[420,580,0,'q₂'],[830,930,1,'q₃']];
const dirs=C.map(c=>{const u=nrm(P[0]-c[0],P[1]-c[1]);const sg=c[2]?1:-1;return [u[0]*sg,u[1]*sg]}),Ls=[110,150,95];
let o='',sx=0,sy=0,ar_='';C.forEach((c,i)=>{o+=ch(c[0],c[1],c[2],36)+tx(c[0],c[1]-56,c[3],{s:32,w:700});sx+=dirs[i][0]*Ls[i];sy+=dirs[i][1]*Ls[i];
 ar_+=g(a(2)+i*1.5,ln(c[0],c[1],P[0],P[1],MUT,2,'6 8')+arrow(P[0],P[1],P[0]+dirs[i][0]*Ls[i],P[1]+dirs[i][1]*Ls[i],[BLU,GRN2,'#C79BFF'][i],1,8)+tx(P[0]+dirs[i][0]*Ls[i]*1.15,P[1]+dirs[i][1]*Ls[i]*1.15+(dirs[i][1]>0?36:-14),'E'+'₁₂₃'[i],{s:32,f:[BLU,GRN2,'#C79BFF'][i],w:700}))});
return g(a(0),o+cc(P[0],P[1],9,INK)+tx(P[0]-18,P[1]+40,'P',{s:36,w:700,a:'end'}))+ar_+g(a(4),arrow(P[0],P[1],P[0]+sx,P[1]+sy,AMB,1,11)+tx(P[0]+sx+10,P[1]+sy+(sy>0?46:-18),'E (total)',{s:36,f:AMB,w:800,a:'start'}))};
F.vfield=(s,p,k)=>{const a=i=>at(s,k+i);const Q=[300,770];let o=ch(Q[0],Q[1],1,40);let gr_='';
for(let i=0;i<5;i++)for(let j=0;j<5;j++){const x=140+i*190,y=530+j*90;if(Math.hypot(x-Q[0],y-Q[1])<70)continue;const u=nrm(x-Q[0],y-Q[1]),r=Math.hypot(x-Q[0],y-Q[1]),L=Math.max(16,Math.min(70,9000/r));gr_+=arrow(x,y,x+u[0]*L,y+u[1]*L,AMB,Math.min(1,.4+L/60),5)}
return g(a(0),o)+g(a(2),gr_+tx(520,1015,'a vector at every point: the field gets weaker with distance',{s:30,f:MUT}))};
F.fdel=(s,p,k)=>{const a=i=>at(s,k+i);const y=790,x1=190,x2=840;const t0=a(2),el=Math.max(0,t-t0),R=el*140;let w='';
for(let i=0;i<4;i++){const r=R-i*70;if(r>20&&x1+r<x2+10)w+=`<path d="M${x1+r} ${y-r*.6}A${r} ${r} 0 0 1 ${x1+r} ${y+r*.6}" stroke="${BLU}" stroke-width="4" fill="none" opacity="${(.9-i*.2).toFixed(2)}"/>`}
const arr=(x1+R>=x2-40);
return g(a(0),ch(x1,y,1,40)+tx(x1,y-62,'q₁',{s:36,w:700})+ch(x2,y,1,40)+tx(x2,y-62,'q₂',{s:36,w:700})+ln(x1+50,y+110,x2-50,y+110,MUT,3)+tx(515,y+158,'r',{s:34,f:BLU}))
+g(a(1),arrow(x1,y-120,x1+70,y-170,AMB,1,8)+tx(x1+110,y-175,'accelerates',{s:30,f:AMB,w:700,a:'start'}))+g(t0,w)
+g(t0,tx(515,1005,'speed of the signal ≤ c  →  time delay ≈ r / c',{s:34,f:AMB,w:700}))+(arr?tx(x2,y-110,'force on q₂ only now',{s:30,f:RED,w:700}):'')};

/* ---- NCERT Ch1 V3 figures ---- */
F.fa=(s,p,k)=>{const a=i=>at(s,k+i);const Q=[400,740];let o='',ln_='';
for(const [r,L] of [[110,90],[165,42],[235,21]])for(let i=0;i<8;i++){const an=i*Math.PI/4+.2,c=Math.cos(an),sn=Math.sin(an);o+=arrow(Q[0]+c*r,Q[1]+sn*r,Q[0]+c*(r+L),Q[1]+sn*(r+L),AMB,1,Math.max(3,L/12))}
for(let i=0;i<8;i++){const an=i*Math.PI/4+.2,c=Math.cos(an),sn=Math.sin(an);ln_+=ln(Q[0]+c*50,Q[1]+sn*50,Q[0]+c*245,Q[1]+sn*245,BLU,3)}
return g(a(0),ch(Q[0],Q[1],1,40))+g(a(1),o+tx(Q[0],1015,'arrow length ∝ strength of E: shorter farther away',{s:30,f:MUT}))+g(a(2),ln_)};
F.fdens=(s,p,k)=>{const a=i=>at(s,k+i);const Q=[330,760];let o='';const N=20;
for(let i=0;i<N;i++){const an=i*2*Math.PI/N,c=Math.cos(an),sn=Math.sin(an);o+=arrow(Q[0]+c*48,Q[1]+sn*48,Q[0]+c*240,Q[1]+sn*240,BLU,1,3)}
const seg=(r,lab,col)=>{const x=Q[0]+r*Math.cos(-.5),y=Q[1]+r*Math.sin(-.5);return `<path d="M${x-30*Math.sin(-.5)} ${y+30*Math.cos(-.5)}L${x+30*Math.sin(-.5)} ${y-30*Math.cos(-.5)}" stroke="${col}" stroke-width="9"/>`+tx(x+(lab=='R'?-14:30),y-34,lab,{s:38,f:col,w:800})};
return g(a(0),ch(Q[0],Q[1],1,40)+o)+g(a(1),seg(110,'R',AMB)+seg(215,'S',GRN2)+tx(620,850,'equal small areas ⊥ lines',{s:26,f:MUT,a:'start'})+tx(620,900,'R: crowded → strong E',{s:30,f:AMB,w:700,a:'start'})+tx(620,945,'S: spread → weak E',{s:30,f:GRN2,w:700,a:'start'}))};
F.solid=(s,p,k)=>{const a=i=>at(s,k+i);const Q=[110,770],r1=340,r2=680,h=.17;
const L=r=>r*h*.95,dep=l=>[.34*l,-.24*l];
const cor=r=>{const l=L(r),x=Q[0]+r,d=dep(l);return [[x-d[0],Q[1]-l-d[1]],[x+d[0],Q[1]-l+d[1]],[x+d[0],Q[1]+l+d[1]],[x-d[0],Q[1]+l-d[1]]]};
let rays='';cor(r2).forEach(q=>{rays+=ln(Q[0],Q[1],q[0],q[1],MUT,2.5,'8 8')});
let lines='';for(let i=-1;i<=1;i++)lines+=arrow(Q[0]+30,Q[1]+i*8,Q[0]+r2+70,Q[1]+i*(L(r2)*.5)*(r2+70)/r2,BLU,1,3);
const arc=(r,c)=>{const hh=L(r)*1.45,sh=Math.sqrt(r*r-hh*hh);return `<path d="M${Q[0]+sh} ${Q[1]-hh}A${r} ${r} 0 0 1 ${Q[0]+sh} ${Q[1]+hh}" stroke="${c}" stroke-width="3" fill="none" opacity=".5"/>`};
const patch=(r,c,t0,lab,rl,ly,ry)=>{const pts=cor(r),x=Q[0]+r;
 const poly=`<path d="M${pts.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')}Z" fill="${c}" fill-opacity=".38" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>`;
 return g(t0,arc(r,c)+poly+tx(x,ly,lab,{s:32,f:c,w:700})+ln(Q[0]+40,ry,x,ry,c,2)+tx((Q[0]+40+x)/2,ry-12,rl,{s:30,f:c,w:700}))};
const o=ln(0,0,0,0,MUT,0)+ch(Q[0],Q[1],1,34)+`<path d="M${Q[0]+170} ${Q[1]-22}A170 170 0 0 1 ${Q[0]+170} ${Q[1]+22}" stroke="${INK}" stroke-width="3" fill="none"/>`+tx(Q[0]+120,Q[1]-40,'ΔΩ',{s:34,f:INK,w:700});
return g(a(0),rays+lines+o)+patch(r1,AMB,a(2),'ΔS₁ = r₁² ΔΩ','r₁',640,950)+patch(r2,GRN2,a(2)+3,'ΔS₂ = r₂² ΔΩ','r₂',975,1015)+g(a(3),tx(540,560,'same number n of lines cuts both areas',{s:34,f:AMB,w:700}))};
const flCache={};
const flField=(C,x,y)=>{let ex=0,ey=0;C.forEach(c=>{const dx=x-c[0],dy=y-c[1],r2=dx*dx+dy*dy,r=Math.sqrt(r2);ex+=c[2]*dx/(r2*r);ey+=c[2]*dy/(r2*r)});return [ex,ey]};
const flTrace=(C,x0,y0,dir,B)=>{let x=x0,y=y0,pts=[[x,y]];for(let i=0;i<500;i++){const [ex,ey]=flField(C,x,y);const m=Math.hypot(ex,ey);if(m<1e-9)break;
 const st=7;const k1=[ex/m,ey/m];const [e2x,e2y]=flField(C,x+dir*k1[0]*st/2,y+dir*k1[1]*st/2);const m2=Math.hypot(e2x,e2y);x+=dir*st*e2x/m2;y+=dir*st*e2y/m2;
 if(x<B[0]||x>B[2]||y<B[1]||y>B[3])break;let hit=false;C.forEach(c=>{if(Math.hypot(x-c[0],y-c[1])<24)hit=true});pts.push([x,y]);if(hit)break}return pts};
F.flines=(s,p,k)=>{const a=i=>at(s,k+i);let o='';
p.panels.forEach((pn,pi)=>{const C=pn.ch.map(c=>[pn.cx+c[0],pn.cy+c[1],c[2]]);const B=[pn.cx-pn.w/2,pn.cy-pn.h/2,pn.cx+pn.w/2,pn.cy+pn.h/2];
 const key=JSON.stringify([C,B,pn.n]);if(!flCache[key]){const L=[];const pos=C.filter(c=>c[2]>0),neg=C.filter(c=>c[2]<0);const src=pos.length?pos:neg,dir=pos.length?1:-1;
  src.forEach((c,ci)=>{for(let i=0;i<pn.n;i++){const an=i*2*Math.PI/pn.n+(ci?.2:0)+(pn.rot||0);if(pos.length&&neg.length==0&&C.length>1&&Math.cos(an)*(c[0]-pn.cx)>0&&false)continue;L.push(flTrace(C,c[0]+26*Math.cos(an),c[1]+26*Math.sin(an),dir,B))}});flCache[key]=L}
 const t0=a(pn.at||0),fr=Math.max(0,Math.min(1,(t-t0)*.6));let body=`<rect x="${B[0]}" y="${B[1]}" width="${pn.w}" height="${pn.h}" rx="20" fill="none" stroke="#263a5c" stroke-width="2"/>`;
 flCache[key].forEach(pts=>{const m=Math.max(2,Math.floor(pts.length*fr));const sl=pts.slice(0,m);if(sl.length<2)return;body+=`<path d="M${sl.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')}" stroke="${BLU}" stroke-width="3.5" fill="none"/>`;
  const mi=Math.floor(sl.length*.45);if(mi>1&&mi<sl.length-1){const p0=sl[mi-1],p1=sl[mi+1];const d=pn.neg_only?-1:1;const an=Math.atan2(p1[1]-p0[1],p1[0]-p0[0]);const cx=sl[mi][0],cy=sl[mi][1];body+=`<path d="M${cx+11*Math.cos(an)} ${cy+11*Math.sin(an)}L${cx-8*Math.cos(an)+9*Math.sin(an)} ${cy-8*Math.sin(an)-9*Math.cos(an)}L${cx-8*Math.cos(an)-9*Math.sin(an)} ${cy-8*Math.sin(an)+9*Math.cos(an)}Z" fill="${BLU}"/>`}});
 C.forEach(c=>{body+=ch(c[0],c[1],c[2]>0,22)});if(pn.cap)body+=tx(pn.cx,B[3]+36,pn.cap,{s:30,f:MUT,w:700});o+=g(t0,body)});return o};
F.flow=(s,p,k)=>{const a=i=>at(s,k+i);const cx=560,cy=720,th=40,rd=th*Math.PI/180;let fl='';for(let i=0;i<7;i++)fl+=arrow(90,cy-150+i*50,400,cy-150+i*50,'#5F7FB0',1,5);
const seg=(ang,col,o)=>`<g transform="translate(${cx} ${cy}) rotate(${ang})" opacity="${o}"><path d="M0 -110L0 110" stroke="${col}" stroke-width="12"/></g>`;
const tl=t>=a(2);
return g(a(0),fl+tx(250,cy-200,'liquid flow, velocity v',{s:30,f:BLU,w:700}))+g(a(1),seg(0,AMB,tl?.35:1)+(tl?'':tx(cx,cy+205,'surface normal to flow:  flux = v dS',{s:32,f:AMB,w:700})))
+g(a(2),seg(th,RED,1)+`<path d="M${cx+60} ${cy-110*Math.cos(rd)}L${cx+60} ${cy+110*Math.cos(rd)}" stroke="${GRN2}" stroke-width="6" stroke-dasharray="10 8"/>`+tx(cx+75,cy-130,'dS cos θ',{s:30,f:GRN2,w:700,a:'start'})+tx(cx,cy+205,'tilted by θ:  flux = v dS cos θ = v·n̂ dS',{s:32,f:RED,w:700}))};
F.fluxt=(s,p,k)=>{const a=i=>at(s,k+i);const cx=500,cy=770;const th=Math.max(0,Math.min(90,45+45*Math.sin((t-a(2))*.7-Math.PI/2)))*(t>=a(2)?1:0)+(t<a(2)?0:0);const T=t>=a(2)?th:0;const rad=T*Math.PI/180;
let L='';const half=120;const proj=half*Math.cos(rad);for(let i=-5;i<=5;i++){const y=cy+i*28;const hit=Math.abs(i*28)<=proj;L+=arrow(110,y,860,y,hit?AMB:'#3E5B8C',hit?1:.6,hit?5:3)}
return g(a(0),L+tx(480,cy-200,'electric field lines (E →)',{s:30,f:BLU,w:700}))+g(a(1),`<g transform="translate(${cx} ${cy}) rotate(${T})"><path d="M0 -${half}L0 ${half}" stroke="${RED}" stroke-width="12"/><path d="M0 0L${-70} 0" stroke="${INK}" stroke-width="5"/></g>`+tx(cx+40,cy+half+70,'ΔS',{s:36,f:RED,w:700}))
+g(a(2),tx(480,cy+240,'θ = '+T.toFixed(0)+'°   lines cut ∝ E ΔS cos θ = '+(Math.cos(rad)).toFixed(2)+' × max',{s:34,f:AMB,w:700}))};
F.areav=(s,p,k)=>{const a=i=>at(s,k+i);const c1=[240,720];
const flat=g(a(2),`<path d="M${c1[0]-120} ${c1[1]+30}L${c1[0]+120} ${c1[1]-30}L${c1[0]+170} ${c1[1]+40}L${c1[0]-70} ${c1[1]+100}Z" fill="#2A3B57" stroke="${INK}" stroke-width="4"/>`)
+g(a(4),arrow(c1[0]+30,c1[1]+40,c1[0]+10,c1[1]-120,AMB,1,8)+arrow(c1[0]+30,c1[1]+40,c1[0]+50,c1[1]+200,GRN2,1,8)+tx(c1[0]+30,c1[1]-140,'n̂ ?',{s:36,f:AMB,w:700})+tx(c1[0]+90,c1[1]+240,'or −n̂ ?',{s:36,f:GRN2,w:700})+tx(c1[0],c1[1]+290,'two possible normals',{s:28,f:MUT}));
const C2=[730,730];let cl=`<ellipse cx="${C2[0]}" cy="${C2[1]}" rx="170" ry="120" fill="#2A3B57" stroke="${INK}" stroke-width="4"/>`;
for(let i=0;i<8;i++){const an=i*Math.PI/4+.3,x=C2[0]+170*Math.cos(an),y=C2[1]+120*Math.sin(an),nx=Math.cos(an)*120/Math.hypot(170*Math.sin(an),120*Math.cos(an))*0+Math.cos(an),ny=Math.sin(an);
 const gx=120*Math.cos(an),gy=170*Math.sin(an),gl=Math.hypot(gx,gy);cl+=arrow(x,y,x+gx/gl*70,y+gy/gl*70,AMB,1,6)}
return flat+g(a(5),cl+tx(C2[0],C2[1]+205,'closed surface: outward n̂',{s:32,f:AMB,w:700})+tx(C2[0],C2[1]+10,'ΔS = ΔS n̂',{s:38,w:700}))};
F.fluxd=(s,p,k)=>{const a=i=>at(s,k+i);const cx=560,cy=770,th=35*Math.PI/180;let E='';for(let i=-3;i<=3;i++)E+=arrow(90,cy+i*55,460,cy+i*55,'#5F7FB0',1,5);
const half=110,nx=Math.cos(Math.PI-th)*0+Math.cos(th),ny=-Math.sin(th);
const seg=`<g transform="translate(${cx} ${cy}) rotate(${35})"><path d="M0 -${half}L0 ${half}" stroke="${RED}" stroke-width="12"/></g>`;
return g(a(0),E+tx(260,cy-200,'E',{s:44,f:'#5F7FB0',w:800})+seg)+g(a(1),arrow(cx,cy,cx+nx*170,cy+ny*170,AMB,1,9)+tx(cx+nx*170+30,cy+ny*170-10,'ΔS',{s:40,f:AMB,w:800,a:'start'}))
+g(a(2),arrow(cx-150,cy,cx-30,cy,GRN2,1,6)+`<path d="M${cx+90} ${cy}A90 90 0 0 0 ${cx+90*Math.cos(th)} ${cy-90*Math.sin(th)}" stroke="${AMB}" stroke-width="5" fill="none"/>`+tx(cx+125,cy-30,'θ',{s:40,f:AMB,w:800}))
+g(a(3),tx(520,cy+250,'Δφ = E ΔS cos θ = E · ΔS',{s:40,f:AMB,w:800}))};
F.pzC=(s,p,k)=>{const a=i=>at(s,k+i);const cx=560,cy=790,th=60*Math.PI/180;let E='';for(let i=-3;i<=3;i++)E+=arrow(90,cy+i*50,430,cy+i*50,'#5F7FB0',1,5);
const nx=Math.cos(th),ny=-Math.sin(th);
const body=E+`<g transform="translate(${cx} ${cy}) rotate(60)"><path d="M0 -100L0 100" stroke="${RED}" stroke-width="12"/></g>`+arrow(cx,cy,cx+nx*150,cy+ny*150,AMB,1,9)+tx(cx+nx*150+25,cy+ny*150,'ΔS',{s:38,f:AMB,w:800,a:'start'})+tx(260,cy-190,'E = 200 N/C',{s:36,f:BLU,w:700})+tx(700,cy+190,'|ΔS| = 0.5 m²',{s:34,f:AMB,w:700})+tx(700,cy+235,'angle between E and ΔS: 60°',{s:30,f:MUT});
return g(a(1),body)+pzCount(a,p)};

F.ftan=(s,p,k)=>{const a=i=>at(s,k+i);const P0=[150,930],P1=[330,520],P2=[740,520],P3=[880,930];const bz=u=>{const m=1-u;return [m*m*m*P0[0]+3*m*m*u*P1[0]+3*m*u*u*P2[0]+u*u*u*P3[0],m*m*m*P0[1]+3*m*m*u*P1[1]+3*m*u*u*P2[1]+u*u*u*P3[1]]};
const u0=.27,pt=bz(u0),pn=bz(u0+.01),d=nrm(pn[0]-pt[0],pn[1]-pt[1]);let pa='M'+P0.join(' ')+'C'+P1.join(' ')+' '+P2.join(' ')+' '+P3.join(' ');
const mid=bz(.5),m2=bz(.51),dm=nrm(m2[0]-mid[0],m2[1]-mid[1]);
return g(a(0),`<path d="${pa}" stroke="${BLU}" stroke-width="5" fill="none"/>`+cc(pt[0],pt[1],10,INK)+arrow(pt[0]-d[0]*130,pt[1]-d[1]*130,pt[0]+d[0]*150,pt[1]+d[1]*150,AMB,1,7)+tx(pt[0]+d[0]*150+20,pt[1]+d[1]*150-20,'E (tangent)',{s:34,f:AMB,w:700,a:'start'})+tx(pt[0]-70,pt[1]+60,'P',{s:36,w:700}))
+g(a(1),`<path d="M${mid[0]-dm[0]*10} ${mid[1]-dm[1]*10}L${mid[0]+dm[0]*26} ${mid[1]+dm[1]*26}" stroke="${BLU}" stroke-width="5"/>`+`<path d="M${mid[0]+dm[0]*30} ${mid[1]+dm[1]*30}L${mid[0]-dm[1]*14} ${mid[1]+dm[0]*14}L${mid[0]+dm[1]*14} ${mid[1]-dm[0]*14}Z" fill="${BLU}"/>`+tx(520,1010,'the arrow gives the direction of E along the line',{s:30,f:MUT}))};
F.props=(s,p,k)=>{const a=i=>at(s,k+i);const card_=(x,y,t0,cap,body)=>g(t0,`<rect x="${x}" y="${y}" width="430" height="230" rx="24" fill="${CARD}"/>`+body+tx(x+215,y+210,cap,{s:28,f:AMB,w:700}));
const cr=(x,y)=>`<path d="M${x-22} ${y-22}L${x+22} ${y+22}M${x+22} ${y-22}L${x-22} ${y+22}" stroke="${RED}" stroke-width="8"/>`;
const X0=70,X1=520,Y0=500,Y1=750;
return card_(X0,Y0,a(1),'start on +, end on −',ch(X0+70,Y0+100,1,28)+ch(X0+360,Y0+100,0,28)+arrow(X0+105,Y0+100,X0+320,Y0+100,BLU,1,6))
+card_(X1,Y0,a(2),'continuous: no breaks',`<path d="M${X1+60} ${Y0+110}L${X1+170} ${Y0+110}M${X1+260} ${Y0+110}L${X1+370} ${Y0+110}" stroke="${BLU}" stroke-width="6"/>`+cr(X1+215,Y0+110))
+card_(X0,Y1,a(3),'never cross',`<path d="M${X0+70} ${Y1+60}L${X0+360} ${Y1+160}M${X0+70} ${Y1+160}L${X0+360} ${Y1+60}" stroke="${BLU}" stroke-width="6"/>`+cr(X0+215,Y1+110))
+card_(X1,Y1,a(4),'no closed loops',`<ellipse cx="${X1+215}" cy="${Y1+105}" rx="110" ry="55" fill="none" stroke="${BLU}" stroke-width="6"/>`+cr(X1+215,Y1+105))};
F.fsum=(s,p,k)=>{const a=i=>at(s,k+i);const C2=[520,740];let E='';for(let i=-4;i<=4;i++)E+=arrow(60,C2[1]+i*55,150,C2[1]+i*55,'#5F7FB0',1,4)+arrow(890,C2[1]+i*55,950,C2[1]+i*55,'#5F7FB0',1,4);
let cl=`<ellipse cx="${C2[0]}" cy="${C2[1]}" rx="270" ry="190" fill="#2A3B57" stroke="${INK}" stroke-width="4"/>`;let pat='';
for(let i=0;i<14;i++){const an=i*2*Math.PI/14+.2,x=C2[0]+270*Math.cos(an),y=C2[1]+190*Math.sin(an),gx=190*Math.cos(an),gy=270*Math.sin(an),gl=Math.hypot(gx,gy),nx=gx/gl,ny=gy/gl;
 pat+=`<path d="M${x-ny*24} ${y+nx*24}L${x+ny*24} ${y-nx*24}" stroke="${AMB}" stroke-width="11"/>`+arrow(x,y,x+nx*60,y+ny*60,GRN2,1,5)}
return g(a(0),cl+tx(C2[0],C2[1]+8,'surface S',{s:36,f:INK,w:700}))+g(a(0)+.5,E)+g(a(1),pat+tx(520,1022,'many small elements ΔS, each with its own flux',{s:30,f:MUT}))+g(a(2),tx(C2[0],C2[1]+60,'φ ≈ Σ E · ΔS',{s:44,f:AMB,w:800}))};

/* ---- NCERT Ch1 V4 figures (dipole) ---- */
F.dip=(s,p,k)=>{const a=i=>at(s,k+i);const y=800,xm=480,A_=190;let o=ch(xm-A_,y,0,42)+tx(xm-A_,y-70,'−q',{s:38,f:NEG,w:700})+ch(xm+A_,y,1,42)+tx(xm+A_,y-70,'+q',{s:38,f:RED,w:700});
return g(a(0),o)+g(a(1),ln(xm-A_,y+110,xm+A_,y+110,MUT,3)+tx(xm,y+160,'2a',{s:40,f:BLU,w:700})+cc(xm,y,8,INK)+tx(xm,y+50,'centre O',{s:28,f:MUT}))
+g(a(2),arrow(xm-A_+60,y-130,xm+A_-60,y-130,AMB,1,9)+tx(xm,y-160,(p&&p.pm)?'p = q × 2a,  from −q to +q':'direction: from −q to +q',{s:32,f:AMB,w:700}))};
const dimL=(x1,x2,yy,lab,c)=>ln(x1,yy,x2,yy,c,3)+ln(x1,yy-10,x1,yy+10,c,3)+ln(x2,yy-10,x2,yy+10,c,3)+tx((x1+x2)/2,yy+36,lab,{s:30,f:c,w:700});
F.dipaxis=(s,p,k)=>{const a=i=>at(s,k+i);const y=700,xm=300,A_=100,Px=830;let o=ch(xm-A_,y,0,34)+tx(xm-A_,y-56,'−q',{s:32,f:NEG,w:700})+ch(xm+A_,y,1,34)+tx(xm+A_,y-56,'+q',{s:32,f:RED,w:700})+cc(xm,y,7,INK)+tx(xm,y+42,'O',{s:28,w:700});
const R_=(p||{}).mode=='result',tP=a(0)+.4,tm=R_?a(0):a(1),tpl=R_?a(0):a(2),tn=R_?a(1):a(3)+3;
return g(a(0),o+ln(80,y,930,y,MUT,2,'8 8'))+g(tP,cc(Px,y,10,INK)+tx(Px,y-30,'P',{s:36,w:700})+dimL(xm,Px,y+110,'r',BLU)+dimL(xm+A_,Px,y+190,'r − a',GRN2)+dimL(xm-A_,Px,y+270,'r + a',GRN2))
+g(tpl,arrow(Px+14,y-70,Px+14+90,y-70,AMB,1,9)+tx(Px+60,y-100,'E₊q',{s:32,f:AMB,w:800}))
+g(tm,arrow(Px-14,y-70,Px-14-60,y-70,GRN2,1,9)+tx(Px-45,y-100,'E₋q',{s:32,f:GRN2,w:800}))
+g(tn,arrow(Px,y+55,Px+60,y+55,RED,1,10)+tx(Px+20,y+92,'net E: along p̂',{s:30,f:RED,w:800,a:'middle'}))};
F.dipeq=(s,p,k)=>{const a=i=>at(s,k+i);const y=950,xm=480,A_=130,Py=670;const P=[xm,Py];let o=ch(xm-A_,y,0,34)+tx(xm-A_,y+68,'−q',{s:32,f:NEG,w:700})+ch(xm+A_,y,1,34)+tx(xm+A_,y+68,'+q',{s:32,f:RED,w:700})+cc(xm,y,7,INK)+tx(xm+30,y+40,'O',{s:28,w:700});
const L=150,d1=nrm(-A_,-(y-Py)),d2=nrm(-A_,(y-Py));const RR=(p||{}).mode=='result',t1=RR?a(0):a(2),t2=RR?a(0):a(2)+2.5,t3=RR?a(0):a(3),t4=RR?a(2):a(3)+3.5;
const e1=[P[0]+d1[0]*L,P[1]+d1[1]*L],e2=[P[0]+d2[0]*L,P[1]+d2[1]*L];
return g(a(0),o+ln(xm,y-40,xm,Py+12,MUT,2,'8 8')+ln(xm,y+35,xm,y+60,'none',0)+cc(P[0],P[1],10,INK)+tx(P[0]+34,P[1]-12,'P',{s:36,w:700})+tx(xm-18,(y+Py)/2,'r',{s:34,f:BLU,w:700,a:'end'})+ln(xm-A_-60,y,xm+A_+60,y,MUT,2,'8 8'))
+g(t1,ln(xm+A_,y-40,P[0]+8,P[1]+10,MUT,2,'6 6')+arrow(P[0],P[1],e1[0],e1[1],AMB,1,9)+tx(e1[0]-14,e1[1]-18,'E₊q',{s:32,f:AMB,w:700,a:'end'}))
+g(t2,ln(xm-A_,y-40,P[0]-8,P[1]+10,MUT,2,'6 6')+arrow(P[0],P[1],e2[0],e2[1],GRN2,1,9)+tx(e2[0]-14,e2[1]+36,'E₋q',{s:32,f:GRN2,w:700,a:'end'}))
+g(t3,`<path d="M${P[0]-20} ${P[1]-60}L${P[0]-20} ${P[1]+60}" stroke="${RED}" stroke-width="4" stroke-dasharray="6 6"/>`+tx(P[0]+70,P[1]+110,'normal parts cancel',{s:28,f:RED,w:700,a:'start'}))
+g(t4,arrow(P[0],P[1]+4,P[0]-2*Math.abs(d1[0])*L,P[1]+4,BLU,1,12)+tx(P[0]-2*Math.abs(d1[0])*L-10,P[1]+54,'net E: opposite to p̂',{s:32,f:BLU,w:800,a:'end'}))};
F.polar=(s,p,k)=>{const a=i=>at(s,k+i);
const co2=cc(560,640,36,'#7A8CA5')+cc(710,640,46,'#3A4A66')+cc(860,640,36,'#7A8CA5')+tx(560,650,'O',{s:32,f:'#0F1B2D',w:800})+tx(710,652,'C',{s:36,f:INK,w:800})+tx(860,650,'O',{s:32,f:'#0F1B2D',w:800})+tx(80,625,'CO₂ , CH₄',{s:36,f:INK,w:700,a:'start'})+tx(80,675,'centres of + and − coincide',{s:28,f:MUT,a:'start'})+tx(80,715,'p = 0',{s:34,f:AMB,w:800,a:'start'});
const h2o=cc(760,850,50,NEG)+cc(690,965,32,'#F4F1EA')+cc(830,965,32,'#F4F1EA')+tx(760,865,'O',{s:40,f:'#0F1B2D',w:800})+tx(690,977,'H',{s:30,f:'#0F1B2D',w:800})+tx(830,977,'H',{s:30,f:'#0F1B2D',w:800})+arrow(760,905,760,955,AMB,1,8)+tx(885,935,'p',{s:44,f:AMB,w:800})+tx(80,850,'H₂O',{s:36,f:INK,w:700,a:'start'})+tx(80,900,'centres of + and − do not coincide',{s:28,f:MUT,a:'start'})+tx(80,940,'permanent p',{s:34,f:AMB,w:800,a:'start'});
return g(a(0),co2)+g(a(2),h2o)};
F.pzD=(s,p,k)=>{const a=i=>at(s,k+i);const y=800,xm=170,A_=60;let o=ch(xm-A_,y,0,26)+ch(xm+A_,y,1,26)+tx(xm,y+60,'dipole',{s:26,f:MUT})+ln(100,y,950,y,MUT,2,'8 8');
const P1=450,P2=730;const lab=(x,t_)=>cc(x,y,8,INK)+tx(x,y+40,t_,{s:30,f:BLU,w:700});
const body=o+lab(P1,'r')+lab(P2,'2r')+arrow(P1,y-60,P1+160,y-60,AMB,1,10)+tx(P1+80,y-90,'E',{s:34,f:AMB,w:800})+arrow(P2,y-60,P2+20,y-60,AMB,1,5)+tx(P2+10,y-90,'E ?',{s:34,f:AMB,w:800});
return g(a(1),body)+pzCount(a,p)};

F.dipfar=(s,p,k)=>{const a=i=>at(s,k+i);const xm=420,y=800;let o=ch(xm-40,y,0,24)+ch(xm+40,y,1,24)+cc(xm,y,5,INK)+tx(xm,y+60,'dipole, p →',{s:28,f:MUT});
return g(a(0),o+ln(80,y,940,y,MUT,2,'8 8')+ln(xm,500,xm,1000,MUT,2,'8 8'))
+g(a(2),cc(800,y,9,INK)+arrow(808,y-40,928,y-40,AMB,1,10)+tx(790,y-70,'axis: 2p / 4πε₀r³  →',{s:30,f:AMB,w:800,a:'end'}))
+g(a(3),cc(xm,560,9,INK)+arrow(xm-12,525,xm-72,525,GRN2,1,10)+tx(xm+30,540,'equator: p / 4πε₀r³  ←',{s:30,f:GRN2,w:800,a:'start'}))
+g(a(4),tx(500,1020,'at the same r:  axial = 2 × equatorial, opposite directions',{s:30,f:RED,w:700}))};

/* ---- NCERT Ch1 V5 figures ---- */
F.dtorq=(s,p,k)=>{const a=i=>at(s,k+i);const M=(p||{}).mode=='torque';const cx=480,cy=780,A_=150,th=40*Math.PI/180,c=Math.cos(th),sn=Math.sin(th);
const qp=[cx+A_*c,cy-A_*sn],qm=[cx-A_*c,cy+A_*sn];let E='';for(let i=-3;i<=3;i++)E+=arrow(70,cy+i*70,250,cy+i*70,'#5F7FB0',1,4)+arrow(710,cy+i*70,890,cy+i*70,'#5F7FB0',1,4);
const base=E+tx(160,cy-250,'uniform field E',{s:32,f:BLU,w:700})+ln(qm[0],qm[1],qp[0],qp[1],INK,6)+ch(qp[0],qp[1],1,32)+ch(qm[0],qm[1],0,32)+cc(cx,cy,6,INK)+tx(qp[0]+10,qp[1]-52,'+q',{s:32,f:RED,w:700})+tx(qm[0]-10,qm[1]+68,'−q',{s:32,f:NEG,w:700})
+arrow(cx+70,cy-80+0,cx+70+0,cy-80,AMB,0,1);
const t1=M?a(0):a(1);
let o=g(a(0),base);
o+=g(t1,arrow(qp[0]+40,qp[1],qp[0]+190,qp[1],AMB,1,10)+tx(qp[0]+205,qp[1]-14,'qE',{s:36,f:AMB,w:800,a:'start'})+arrow(qm[0]-40,qm[1],qm[0]-190,qm[1],GRN2,1,10)+tx(qm[0]-205,qm[1]+40,'−qE',{s:36,f:GRN2,w:800,a:'end'}));
o+=g(a(0),`<path d="M${cx+110} ${cy}A110 110 0 0 0 ${cx+110*c} ${cy-110*sn}" stroke="${BLU}" stroke-width="4" fill="none"/>`+tx(cx+135,cy-28,'θ',{s:36,f:BLU,w:700,a:'start'})+ln(cx,cy,cx+200,cy,MUT,2,'6 6'));
if(M){const tt=M?a(1):0;o+=g(tt,ln(qp[0],qp[1]+0,qp[0],qm[1],RED,3,'8 6')+tx(qp[0]+14,(qp[1]+qm[1])/2+10,'arm = 2a sin θ',{s:30,f:RED,w:700,a:'start'}))
 +g(a(2),`<path d="M${cx-80} ${cy-170}A170 170 0 0 1 ${cx+80} ${cy-170}" stroke="${AMB}" stroke-width="6" fill="none"/>`+tx(cx,cy-205,'torque: turns p towards E',{s:30,f:AMB,w:700}))}
return o};
F.dnonu=(s,p,k)=>{const a=i=>at(s,k+i);const row=(y,par,t0)=>{let E='';for(let i=0;i<4;i++){const x=110+i*165,L=30+i*30;E+=arrow(x,y-62,x+L,y-62,'#5F7FB0',1,3+i)+arrow(x,y+62,x+L,y+62,'#5F7FB0',1,3+i)}
 const xq=par?640:360,xm=par?360:640;
 let body=E+tx(480,y-100,par?'p ∥ E':'p anti-parallel to E',{s:32,f:BLU,w:700})+ln(xm,y,xq,y,INK,6)+ch(xq,y,1,28)+ch(xm,y,0,28);
 if(par){body+=arrow(xq+34,y,xq+34+110,y,AMB,1,9)+arrow(xm-34,y,xm-34-60,y,GRN2,1,9)+tx(480,y+108,'net force →  towards the stronger field',{s:28,f:AMB,w:700})}
 else{body+=arrow(xq+34,y,xq+34+60,y,AMB,1,9)+arrow(xm-34,y,xm-34-110,y,GRN2,1,9)+tx(480,y+108,'← net force: towards the weaker field',{s:28,f:GRN2,w:700})}
 return g(t0,body)};
return g(a(0),tx(500,1050,'field gets stronger towards the right  →',{s:26,f:MUT}))+row(620,1,a(1))+row(890,0,a(2))};
F.comb=(s,p,k)=>{const a=i=>at(s,k+i);let o=`<rect x="90" y="640" width="90" height="300" rx="14" fill="#2A3B57" stroke="${INK}" stroke-width="4"/>`;for(let i=0;i<5;i++)o+=tx(135,690+i*55,'−',{s:42,f:NEG,w:800});o+=tx(135,990,'charged comb',{s:30,f:MUT});
let fl='';for(let i=0;i<5;i++){const y=660+i*60;fl+=arrow(190,y,300+Math.max(0,60-i*0),y,'#5F7FB0',1,4)}
const px=560,py=790;const paper=`<rect x="${px-70}" y="${py-30}" width="140" height="60" rx="8" fill="#F4F1EA" opacity=".9"/>`;
const ind=tx(px-48,py+10,'+',{s:40,f:'#B42318',w:800})+tx(px+48,py+10,'−',{s:40,f:'#1D4ED8',w:800});
return g(a(0),o)+g(a(1),fl+tx(330,620,'non-uniform field',{s:28,f:BLU,w:700}))+g(a(2),paper+ind+tx(px,py+90,'paper: induced dipole',{s:28,f:MUT}))+g(a(3),arrow(px-85,py,px-185,py,AMB,1,10)+tx(px-135,py-45,'net force',{s:30,f:AMB,w:800}))};
F.cont=(s,p,k)=>{const a=i=>at(s,k+i);const O=[110,980],E_=[380,760],Pp=[740,650];
const u=nrm(Pp[0]-E_[0],Pp[1]-E_[1]);
return g(a(0),`<ellipse cx="350" cy="790" rx="250" ry="170" fill="#2A3B57" stroke="${INK}" stroke-width="4"/>`+tx(250,800,'charge density ρ',{s:30,f:MUT,a:'start'})+cc(O[0],O[1],7,INK)+tx(O[0]+10,O[1]+40,'O',{s:30,w:700,a:'start'}))
+g(a(1),`<rect x="${E_[0]-18}" y="${E_[1]-18}" width="36" height="36" fill="${AMB}"/>`+tx(E_[0]-20,E_[1]-36,'ΔV : charge ρ ΔV',{s:30,f:AMB,w:700,a:'start'})+arrow(O[0]+6,O[1]-6,E_[0]-14,E_[1]+16,BLU,1,5)+tx(210,880,'r',{s:34,f:BLU,w:700}))
+g(a(2),cc(Pp[0],Pp[1],10,INK)+tx(Pp[0]+16,Pp[1]-16,'P',{s:36,w:700,a:'start'})+ln(E_[0]+22*u[0],E_[1]+22*u[1],Pp[0]-10*u[0],Pp[1]-10*u[1],MUT,3,'8 8')+tx(640,650,"r′",{s:36,f:GRN2,w:700})+arrow(O[0]+6,O[1]-10,Pp[0]-12,Pp[1]+8,'#7A8CA5',1,3)+tx(520,930,'R',{s:34,f:'#9FB4D0',w:700}))
+g(a(3),arrow(Pp[0]+12*u[0],Pp[1]+12*u[1],Pp[0]+120*u[0],Pp[1]+120*u[1],RED,1,10)+tx(Pp[0]+120*u[0]+8,Pp[1]+120*u[1]-18,'ΔE',{s:38,f:RED,w:800,a:'start'}))};
F.surf=(s,p,k)=>{const a=i=>at(s,k+i);let d='';for(let i=0;i<14;i++)for(let j=0;j<9;j++){const x=130+i*52+((j%2)*20),y=600+j*46;d+=cc(x,y,5,NEG)}
return g(a(0),`<rect x="100" y="570" width="760" height="440" rx="20" fill="#223048" stroke="${INK}" stroke-width="3"/>`+d+tx(480,1040,'charged conductor surface: far too many charges to list',{s:28,f:MUT}))
+g(a(1),`<rect x="420" y="750" width="130" height="110" fill="none" stroke="${AMB}" stroke-width="6"/>`+tx(485,735,'ΔS',{s:36,f:AMB,w:800})+tx(485,900,'ΔQ',{s:34,f:AMB,w:800})+tx(485,960,'σ = ΔQ / ΔS',{s:34,f:AMB,w:800}))};
F.pzE=(s,p,k)=>{const a=i=>at(s,k+i);const cx=560,cy=790,th=30*Math.PI/180,A_=120,c=Math.cos(th),sn=Math.sin(th);let E='';for(let i=-3;i<=3;i++)E+=arrow(70,cy+i*55,300,cy+i*55,'#5F7FB0',1,4);
const body=E+tx(190,cy-215,'E = 5×10⁴ N/C',{s:34,f:BLU,w:700})+ln(cx-A_*c,cy+A_*sn,cx+A_*c,cy-A_*sn,INK,6)+ch(cx+A_*c,cy-A_*sn,1,26)+ch(cx-A_*c,cy+A_*sn,0,26)+arrow(cx-60*c,cy+60*sn+70,cx+60*c,cy-60*sn+70,AMB,1,8)+tx(cx+120,cy+85,'p = 4×10⁻⁹ C m',{s:30,f:AMB,w:700,a:'start'})
+`<path d="M${cx+110} ${cy}A110 110 0 0 0 ${cx+110*c} ${cy-110*sn}" stroke="${BLU}" stroke-width="4" fill="none"/>`+tx(cx+135,cy-18,'30°',{s:32,f:BLU,w:700,a:'start'})+ln(cx,cy,cx+190,cy,MUT,2,'6 6');
return g(a(1),body)+pzCount(a,p)};

F.lv=(s,p,k)=>{const a=i=>at(s,k+i);let w='';for(let i=0;i<15;i++)w+=cc(120+i*52,650,7,NEG);
let cube='';for(let i=0;i<6;i++)for(let j=0;j<4;j++)cube+=cc(150+i*55+j*14,800+j*40,6,NEG);
return g(a(0),`<path d="M100 650L860 650" stroke="#7A8CA5" stroke-width="5"/>`+w+tx(100,600,'wire',{s:30,f:MUT,a:'start'}))
+g(a(1),`<rect x="380" y="615" width="110" height="70" fill="none" stroke="${AMB}" stroke-width="6"/>`+tx(435,720,'Δl',{s:36,f:AMB,w:800})+tx(700,730,'λ = ΔQ / Δl',{s:34,f:AMB,w:800}))
+g(a(2),`<path d="M110 760L720 760L720 960L110 960Z" fill="#223048" stroke="${INK}" stroke-width="3"/>`+cube+`<rect x="330" y="820" width="110" height="90" fill="none" stroke="${GRN2}" stroke-width="6"/>`+tx(385,880,'ΔV',{s:34,f:GRN2,w:800})+tx(800,870,'ρ = ΔQ / ΔV',{s:34,f:GRN2,w:800,a:'end'}))};

/* ---- NCERT Ch1 V6 figures (Gauss law) ---- */
F.gsph=(s,p,k)=>{const a=i=>at(s,k+i);const C=[480,775],R=160;let o=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="${INK}" stroke-width="4"/>`+ch(C[0],C[1],1,34)+tx(C[0],C[1]+75,'q',{s:34,f:RED,w:700});
let el='',es='';for(let i=0;i<10;i++){const an=i*Math.PI/5+.35,c=Math.cos(an),sn=Math.sin(an);es+=arrow(C[0]+c*(R+8),C[1]+sn*(R+8),C[0]+c*(R+62),C[1]+sn*(R+62),AMB,1,6);el+=`<path d="M${C[0]+c*R-sn*22} ${C[1]+sn*R+c*22}L${C[0]+c*R+sn*22} ${C[1]+sn*R-c*22}" stroke="${GRN2}" stroke-width="11"/>`}
return g(a(0),o+ln(C[0],C[1],C[0]+R*Math.cos(-.6),C[1]+R*Math.sin(-.6),BLU,3)+tx(C[0]+R*.5*Math.cos(-.6)+18,C[1]+R*.5*Math.sin(-.6)-12,'r',{s:34,f:BLU,w:700,a:'start'}))+g(a(1),el+tx(C[0],552,'small area elements ΔS',{s:30,f:GRN2,w:700}))+g(a(2),es+tx(C[0],1045,'E and ΔS: both radially outward',{s:30,f:AMB,w:700}))};
F.gcyl=(s,p,k)=>{const a=i=>at(s,k+i);const x1=330,x2=680,yt=640,yb=880;let E='';for(let i=0;i<6;i++){const y=560+i*60;E+=arrow(70,y,260,y,'#5F7FB0',1,4)+arrow(760,y,930,y,'#5F7FB0',1,4)}
const cy=`<path d="M${x1} ${yt}L${x2} ${yt}M${x1} ${yb}L${x2} ${yb}" stroke="${INK}" stroke-width="5"/><ellipse cx="${x1}" cy="${(yt+yb)/2}" rx="40" ry="${(yb-yt)/2}" fill="#2A3B57" stroke="${INK}" stroke-width="5"/><ellipse cx="${x2}" cy="${(yt+yb)/2}" rx="40" ry="${(yb-yt)/2}" fill="none" stroke="${INK}" stroke-width="5"/>`;
return g(a(0),E+cy+tx(165,520,'uniform E',{s:30,f:BLU,w:700}))
+g(a(1),arrow(x1-30,760,x1-120,760,GRN2,1,8)+tx(x1-60,945,'face 1: φ₁ = −E S',{s:28,f:GRN2,w:700})+arrow(x2+40,760,x2+130,760,AMB,1,8)+tx(x2+60,945,'face 2: φ₂ = +E S',{s:28,f:AMB,w:700}))
+g(a(2),arrow(505,yt-4,505,yt-70,RED,1,8)+tx(505,yt-100,'curved part: normal ⊥ E, φ₃ = 0',{s:28,f:RED,w:700}))
+g(a(3),tx(505,1010,'φ = φ₁ + φ₂ + φ₃ = 0',{s:44,f:AMB,w:800}))};
F.gin=(s,p,k)=>{const a=i=>at(s,k+i);const bl=`<path d="M300 650C420 560 620 580 700 700C760 800 680 940 520 950C360 960 240 880 250 780C255 730 270 680 300 650Z" fill="#223048" stroke="${AMB}" stroke-width="5"/>`;
return g(a(0),bl+ch(420,740,1,28)+tx(420,700,'q₁',{s:30,w:700})+ch(560,830,0,28)+tx(560,790,'q₂',{s:30,w:700})+tx(480,1000,'closed surface S',{s:28,f:AMB,w:700}))+g(a(1),ch(830,720,1,28)+tx(830,680,'q₃ (outside)',{s:28,w:700}))+g(a(2),tx(480,540,'φ through S = (q₁ + q₂) / ε₀',{s:36,f:AMB,w:800})+tx(480,585,'q₃ does not count in the right side',{s:28,f:MUT}))};
F.gpt=(s,p,k)=>{const a=i=>at(s,k+i);const cx=290,cy=790;
return g(a(0),`<circle cx="${cx}" cy="${cy}" r="140" fill="none" stroke="${RED}" stroke-width="5" stroke-dasharray="12 8"/>`+ch(cx+140,cy,1,26)+`<path d="M${cx+105} ${cy-35}L${cx+175} ${cy+35}M${cx+175} ${cy-35}L${cx+105} ${cy+35}" stroke="${RED}" stroke-width="9"/>`+tx(cx,cy+205,'through a point charge:',{s:28,f:RED,w:700})+tx(cx,cy+245,'E is not defined there',{s:28,f:RED,w:700}))
+g(a(1),`<ellipse cx="700" cy="${cy}" rx="150" ry="120" fill="#2A3B57" stroke="${INK}" stroke-width="3"/>`+`<circle cx="700" cy="${cy}" r="140" fill="none" stroke="${GRN2}" stroke-width="5" stroke-dasharray="12 8"/>`+tx(700,cy+10,'continuous charge',{s:26,f:INK})+tx(700,cy+205,'through a continuous distribution:',{s:28,f:GRN2,w:700})+tx(700,cy+245,'allowed',{s:28,f:GRN2,w:700}))};
F.pzF=(s,p,k)=>{const a=i=>at(s,k+i);const bl=`<path d="M200 650C300 570 520 580 600 690C660 790 580 920 420 930C260 940 150 870 160 770C165 720 175 690 200 650Z" fill="#223048" stroke="${AMB}" stroke-width="5"/>`;
const body=bl+ch(280,740,1,24)+tx(280,705,'+2 μC',{s:26,w:700})+ch(450,780,0,24)+tx(450,745,'−5 μC',{s:26,w:700})+ch(360,860,1,24)+tx(360,905,'+1 μC',{s:26,w:700})+ch(780,740,1,24)+tx(780,705,'+4 μC (outside)',{s:26,w:700,a:'middle'});
return g(a(1),body)+pzCount(a,p)};
F.gwire=(s,p,k)=>{const a=i=>at(s,k+i);const X=500,x1=380,x2=620,yt=640,yb=900;let o=`<path d="M${X} 520L${X} 1020" stroke="${RED}" stroke-width="12"/>`+tx(X+30,545,'λ',{s:36,f:RED,w:700,a:'start'});
let ar='';for(const y of [700,800,900,980]){ar+=arrow(X+14,y,X+120,y,AMB,1,5)+arrow(X-14,y,X-120,y,AMB,1,5)}
const cyl=`<path d="M${x1} ${yt}L${x1} ${yb}M${x2} ${yt}L${x2} ${yb}" stroke="${GRN2}" stroke-width="5"/><ellipse cx="${X}" cy="${yt}" rx="120" ry="28" fill="none" stroke="${GRN2}" stroke-width="5"/><ellipse cx="${X}" cy="${yb}" rx="120" ry="28" fill="none" stroke="${GRN2}" stroke-width="5" stroke-dasharray="10 8"/>`;
return g(a(0),o+ar+tx(X-135,708,'E radial',{s:28,f:AMB,w:700,a:'end'}))
+g(a(1),cyl+ln(X,770,x2,770,BLU,4)+tx(X+60,755,'r',{s:34,f:BLU,w:700})+`<path d="M${x2+50} ${yt}L${x2+50} ${yb}M${x2+38} ${yt}L${x2+62} ${yt}M${x2+38} ${yb}L${x2+62} ${yb}" stroke="${MUT}" stroke-width="4"/>`+tx(x2+80,775,'l',{s:36,f:INK,w:700,a:'start'}))
+g(a(2),tx(X-25,585,'ends: E ∥ surface, φ = 0',{s:28,f:RED,w:700,a:'end'}))
+g(a(3),tx(X-25,1030,'curved part: area = 2πrl',{s:28,f:GRN2,w:700,a:'end'}))};
F.gsheet=(s,p,k)=>{const a=i=>at(s,k+i);const X=500;let o=`<path d="M${X} 520L${X} 1020" stroke="${RED}" stroke-width="14"/>`+tx(X+30,545,'σ',{s:36,f:RED,w:700,a:'start'});
let ar='';for(const y of [590,650,940]){ar+=arrow(X+14,y,X+150,y,AMB,1,5)+arrow(X-14,y,X-150,y,AMB,1,5)}
const bx=`<rect x="330" y="720" width="340" height="110" fill="none" stroke="${GRN2}" stroke-width="5" stroke-dasharray="12 8"/>`;
return g(a(0),o+ar)+g(a(1),bx+tx(X-25,700,'Gaussian box, cross-section A',{s:28,f:GRN2,w:700,a:'end'}))
+g(a(2),arrow(330,775,230,775,AMB,1,9)+arrow(670,775,770,775,AMB,1,9)+tx(300,880,'face 1',{s:28,f:AMB,w:700})+tx(700,880,'face 2',{s:28,f:AMB,w:700}))
+g(a(3),tx(X-25,1045,'other faces: E ∥ face, φ = 0',{s:28,f:RED,w:700,a:'end'}))};
F.gshell=(s,p,k)=>{const a=i=>at(s,k+i);const C=[480,780],R=105;let o=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="${RED}" stroke-width="12"/>`+tx(C[0],C[1]+10,'σ , R',{s:32,f:RED,w:700});
const out=`<circle cx="${C[0]}" cy="${C[1]}" r="215" fill="none" stroke="${GRN2}" stroke-width="5" stroke-dasharray="12 8"/>`+cc(C[0]+215,C[1],11,AMB)+tx(C[0]+235,C[1]-20,'P',{s:34,f:AMB,w:700,a:'start'})+arrow(C[0]+226,C[1],C[0]+300,C[1],AMB,1,6)+ln(C[0],C[1],C[0]-152,C[1]-152,BLU,3)+tx(C[0]-100,C[1]-125,'r',{s:34,f:BLU,w:700});
const inn=`<circle cx="${C[0]}" cy="${C[1]}" r="55" fill="none" stroke="${BLU}" stroke-width="5" stroke-dasharray="10 7"/>`+cc(C[0]+55,C[1],9,AMB)+tx(C[0],C[1]+120+R,'inside: E = 0',{s:34,f:BLU,w:700});
const md=(p||{}).mode;const cap='inside, r < R: no charge enclosed'.replace('inside','Gaussian sphere inside');const inn2=inn.replace(/<text[^]*$/,'').replace('inside: E = 0','');
if(md=='in')return g(a(0),o)+g(a(1),inn2+tx(C[0]+70,C[1]-5,'P',{s:34,f:AMB,w:700,a:'start'})+tx(C[0],1035,'Gaussian sphere inside, r < R: no charge enclosed',{s:28,f:BLU,w:700}));
return g(a(0),o)+g(a(1),out+tx(C[0],565,'Gaussian sphere, r > R',{s:30,f:GRN2,w:700}))};
F.gEr=(s,p,k)=>{const a=i=>at(s,k+i);const x0=110,y0=980,xR=340;let o=arrow(x0,y0,900,y0,INK,1,4)+arrow(x0,y0,x0,540,INK,1,4)+tx(900,y0+45,'r',{s:34,f:INK,w:700})+tx(x0+20,545,'E',{s:34,f:INK,w:700,a:'start'})+ln(xR,y0-8,xR,y0+10,INK,4)+tx(xR,y0+45,'R',{s:32,f:INK,w:700});
o+='';let d='';for(let r=xR;r<=880;r+=10){const e=(xR/r)**2;d+=(r==xR?'M':'L')+r+' '+(y0-380*e)}
return g(a(0),o+`<path d="M${x0} ${y0}L${xR} ${y0}" stroke="${BLU}" stroke-width="7"/>`+tx(215,y0-30,'E = 0',{s:30,f:BLU,w:700}))+g(a(1),`<path d="${d}" stroke="${AMB}" stroke-width="7" fill="none"/>`+ln(xR,y0,xR,y0-380,MUT,3,'8 6')+tx(560,640,'E ∝ 1/r²',{s:32,f:AMB,w:700}))+g(a(2),tx(xR+30,y0-410,'q / 4πε₀R²',{s:28,f:INK,w:700,a:'start'}))};
F.pzF2=(s,p,k)=>{const a=i=>at(s,k+i);return g(a(1),tx(520,700,'Work it out on paper first ✍',{s:44,f:INK,w:700}))+pzCount(a,p)};
F.sph2=(s,p,k)=>{const a=i=>at(s,k+i);const sp=(x,y,r,c,lab)=>cc(x,y,r,c)+tx(x,y+10,lab,{s:26,f:'#0F1B2D',w:700});
return g(a(1),sp(250,620,52,'#F29B9B','A: q')+sp(750,620,52,'#F29B9B',"B: q'")+ln(302,620,698,620,MUT,3,'8 6')+tx(500,590,'r = 10 cm',{s:30,f:INK,w:700}))
+g(a(2),sp(250,820,52,'#8FB4E8','C')+sp(750,820,52,'#8FB4E8','D')+arrow(250,760,250,690,AMB,1,5)+arrow(750,760,750,690,AMB,1,5)+tx(500,790,'C, D touch A, B',{s:28,f:AMB,w:700}))
+g(a(3),tx(250,985,'A: q/2',{s:30,f:RED,w:700})+tx(750,985,"B: q'/2",{s:30,f:RED,w:700})+ln(300,960,700,960,MUT,3,'8 6')+tx(500,1020,'r′ = 5 cm',{s:30,f:INK,w:700}))};
F.pzG=(s,p,k)=>{const a=i=>at(s,k+i);return g(a(1),tx(520,760,'Try it first ✍',{s:50,f:INK,w:700})+tx(520,830,'then watch the solution',{s:34,f:MUT}))+pzCount(a,p)};
F.tri5=(s,p,k)=>{const a=i=>at(s,k+i);const A=[480,570],B=[240,986],C=[720,986],O=[480,846];
const tri=`<path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${C[0]} ${C[1]}Z" fill="none" stroke="${MUT}" stroke-width="4"/>`+ch(A[0],A[1],1,30)+ch(B[0],B[1],1,30)+ch(C[0],C[1],1,30)+tx(A[0]-50,A[1]+10,'A  q',{s:30,w:700,a:'end'})+tx(B[0]-50,B[1]+10,'B  q',{s:30,w:700,a:'end'})+tx(C[0]+50,C[1]+10,'C  q',{s:30,w:700,a:'start'})+ch(O[0],O[1],1,26)+tx(O[0]+36,O[1]+6,'Q',{s:32,w:700,a:'start',f:RED});
const u=(P)=>{const dx=O[0]-P[0],dy=O[1]-P[1],d=Math.hypot(dx,dy);return [dx/d,dy/d]};
let ar='';for(const [P,c,l] of [[A,AMB,'F₁'],[B,GRN2,'F₂'],[C,BLU,'F₃']]){const v=u(P);ar+=arrow(O[0]+v[0]*30,O[1]+v[1]*30,O[0]+v[0]*120,O[1]+v[1]*120,c,1,7)+tx(O[0]+v[0]*150,O[1]+v[1]*150+10,l,{s:30,f:c,w:700})}
return g(a(1),tri+tx(480,1040,'side l, centroid O: AO = BO = CO = l/√3',{s:28,f:MUT}))+g(a(2),ar)+g(a(3),tx(480,540,'F₁ + F₂ + F₃ = 0',{s:40,f:AMB,w:800}))};
F.tri6=(s,p,k)=>{const a=i=>at(s,k+i);const A=[480,570],B=[280,916],C=[680,916];
const tri=`<path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${C[0]} ${C[1]}Z" fill="none" stroke="${MUT}" stroke-width="4"/>`+ch(A[0],A[1],1,30)+ch(B[0],B[1],1,30)+ch(C[0],C[1],0,30)+tx(A[0]-50,A[1]+10,'A  q',{s:30,w:700,a:'end'})+tx(B[0]-50,B[1]+10,'B  q',{s:30,w:700,a:'end'})+tx(C[0]+50,C[1]+10,'C  −q',{s:30,w:700,a:'start'});
const L=100,r3=Math.sqrt(3);
return g(a(1),tri)+g(a(2),arrow(A[0]+36,A[1],A[0]+36+L,A[1],AMB,1,8)+tx(A[0]+36+L+10,A[1]-14,'F₁ ∥ BC',{s:28,f:AMB,w:700,a:'start'}))
+g(a(3),arrow(B[0]+26,B[1]+16,B[0]+26+L*.5,B[1]+16+L*.866,GRN2,1,8)+tx(B[0]+30,B[1]+16+L*.866+36,'F₂ ∥ AC',{s:28,f:GRN2,w:700,a:'start'}))
+g(a(4),arrow(C[0]-26,C[1]-14,C[0]-26-L*r3*.866,C[1]-14-L*r3*.5,BLU,1,8)+tx(C[0]-250,C[1]-30,'F₃ = √3 F',{s:28,f:BLU,w:700,a:'middle'}))};
F.fall=(s,p,k)=>{const a=i=>at(s,k+i);const col=(x,up,c,lab,m,fl)=>{let o='';for(const dx of [-120,120]){o+=up?arrow(x+dx,990,x+dx,600,'#5F7FB0',1,3):arrow(x+dx,600,x+dx,990,'#5F7FB0',1,3)}
o+=ch(x,640,m,34)+tx(x+60,650,lab,{s:30,w:700,a:'start'})+arrow(x,690,x,780,AMB,1,8)+tx(x+16,790,'F = eE',{s:28,f:AMB,w:700,a:'start'})+ln(x-150,640,x-150,940,MUT,3)+tx(x-170,800,'h',{s:34,f:INK,w:700,a:'end'});return o+tx(x,1040,fl,{s:28,f:MUT})};
return g(a(1),col(260,1,0,'electron',0,'field E upward'))+g(a(2),col(720,0,1,'proton',1,'field E downward'))};
F.dip8=(s,p,k)=>{const a=i=>at(s,k+i);const md=(p||{}).mode;const y=890,x1=400,x2=700,xa=550,xb=250,cx=550,cy=630;
const base=ch(x1,y,1,30)+ch(x2,y,0,30)+tx(x1,y+70,'q₁ = +10⁻⁸ C',{s:26,w:700})+tx(x2,y+70,'q₂ = −10⁻⁸ C',{s:26,w:700})+ln(120,y,900,y,MUT,2,'6 8')+cc(xa,y,8,AMB)+tx(xa,y+34,'A',{s:30,f:AMB,w:700})+cc(xb,y,8,AMB)+tx(xb,y+34,'B',{s:30,f:AMB,w:700})+(md=='ab'?'':cc(cx,cy,8,AMB)+tx(cx,cy-26,'C',{s:30,f:AMB,w:700}))+tx(550,y+112,'q₁ and q₂ are 0.1 m apart',{s:26,f:MUT});
if(md=='c')return g(a(1),base+ln(x1,y,cx,cy,MUT,2,'6 8')+ln(x2,y,cx,cy,MUT,2,'6 8'))+g(a(2),arrow(cx+6,cy-6,cx+66,cy-110,AMB,1,6)+arrow(cx+6,cy+6,cx+66,cy+110,GRN2,1,6)+tx(cx+80,cy-100,'E₁C',{s:26,f:AMB,w:700,a:'start'})+tx(cx+80,cy+130,'E₂C',{s:26,f:GRN2,w:700,a:'start'}))+g(a(3),arrow(cx+14,cy+10,cx+150,cy+10,BLU,1,8)+tx(cx+90,cy-14,'E_C →',{s:28,f:BLU,w:700}));
return g(a(1),base)+g(a(2),arrow(xa+14,y-26,xa+150,y-26,AMB,1,8)+tx(xa+80,y-52,'E_A →',{s:28,f:AMB,w:700}))
+g(a(3),arrow(xb-14,y-26,xb-130,y-26,GRN2,1,8)+tx(xb-70,y-52,'E_B ←',{s:28,f:GRN2,w:700}))
};
F.dip9=(s,p,k)=>{const a=i=>at(s,k+i);const md=(p||{}).mode;const y=930,xa=420,xb=520,xo=470,xp=830,yq=640;
let base=ln(120,y,930,y,MUT,2,'6 8')+ch(xa,y,0,24)+ch(xb,y,1,24)+tx(xa-4,y+62,'A (−q)',{s:26,w:700,a:'end'})+tx(xb+4,y+62,'B (+q)',{s:26,w:700,a:'start'})+cc(xo,y,6,MUT)+tx(xo,y-28,'O',{s:26,f:MUT,w:700});
if(md=='p'){base+=cc(xp,y,9,AMB)+tx(xp,y-26,'P',{s:30,f:AMB,w:700})+tx((xo+xp)/2+20,y+112,'OP = 15 cm,  AB = 5 mm',{s:26,f:MUT});
return g(a(1),base+arrow(xp+16,y-24,xp+110,y-24,AMB,1,8)+tx(xp+60,y-52,'E₊',{s:26,f:AMB,w:700}))+g(a(2),arrow(xp-16,y+24,xp-80,y+24,GRN2,1,6)+tx(xp-48,y+60,'E₋',{s:26,f:GRN2,w:700}))+g(a(3),tx(xp-100,y-100,'E_P = E₊ − E₋',{s:28,f:AMB,w:700,a:'middle'}))}
base+=cc(xo,yq,9,AMB)+tx(xo+20,yq+10,'Q',{s:30,f:AMB,w:700,a:'start'})+ln(xo,y,xo,yq,MUT,2,'6 8')+tx(xo+14,(y+yq)/2,'15 cm',{s:26,f:MUT,a:'start'});
return g(a(1),base+arrow(xo,yq-8,xo-20,yq-90,AMB,1,6)+tx(xo+24,yq-70,'E_B (along BQ)',{s:24,f:AMB,w:700,a:'start'}))+g(a(2),arrow(xo,yq+8,xo-20,yq+90,GRN2,1,6)+tx(xo+24,yq+90,'E_A (along QA)',{s:24,f:GRN2,w:700,a:'start'}))+g(a(4),arrow(xo-22,yq,xo-150,yq,BLU,1,9)+tx(xo-152,yq-22,'E_Q (along BA)',{s:26,f:BLU,w:700,a:'end'}))};
F.cube=(s,p,k)=>{const a=i=>at(s,k+i);const x0=330,y0=730,w=200,dx=90,dy=-80;
const fr=`<path d="M${x0} ${y0}L${x0+w} ${y0}L${x0+w} ${y0+w}L${x0} ${y0+w}Z" fill="none" stroke="${INK}" stroke-width="4"/>`;
const bk=`<path d="M${x0+dx} ${y0+dy}L${x0+dx+w} ${y0+dy}L${x0+dx+w} ${y0+dy+w}M${x0} ${y0}L${x0+dx} ${y0+dy}M${x0+w} ${y0}L${x0+w+dx} ${y0+dy}M${x0+w} ${y0+w}L${x0+w+dx} ${y0+dy+w}" fill="none" stroke="${INK}" stroke-width="4"/>`;
const L=`<path d="M${x0} ${y0}L${x0+dx} ${y0+dy}L${x0+dx} ${y0+dy+w}L${x0} ${y0+w}Z" fill="${BLU}" fill-opacity=".45" stroke="${INK}" stroke-width="4"/>`;
const R=`<path d="M${x0+w} ${y0}L${x0+w+dx} ${y0+dy}L${x0+w+dx} ${y0+dy+w}L${x0+w} ${y0+w}Z" fill="${AMB}" fill-opacity=".45" stroke="${INK}" stroke-width="4"/>`;
return g(a(1),fr+bk+arrow(110,y0+w+100,860,y0+w+100,MUT,1,4)+tx(880,y0+w+110,'x',{s:34,f:MUT,w:700})+tx(x0+dx/2,y0+w+50,'x = a',{s:28,f:BLU,w:700})+tx(x0+w+dx/2,y0+w+50,'x = 2a',{s:28,f:AMB,w:700}))
+g(a(2),L+R+tx(x0+dx/2-30,y0-70,'left face',{s:26,f:BLU,w:700,a:'end'})+tx(x0+w+dx+10,y0-70,'right face',{s:26,f:AMB,w:700,a:'start'}))
+g(a(3),arrow(150,y0+100,300,y0+100,BLU,1,5)+tx(150,y0+70,'E_L',{s:28,f:BLU,w:700,a:'start'})+arrow(560,y0+100,800,y0+100,AMB,1,9)+tx(740,y0+70,'E_R > E_L',{s:28,f:AMB,w:700,a:'start'}))};
F.cylE=(s,p,k)=>{const a=i=>at(s,k+i);const x1=360,x2=640,yt=700,yb=880,ym=790;
const cy=`<path d="M${x1} ${yt}L${x2} ${yt}M${x1} ${yb}L${x2} ${yb}" stroke="${INK}" stroke-width="5"/><ellipse cx="${x1}" cy="${ym}" rx="30" ry="90" fill="#2A3B57" stroke="${INK}" stroke-width="5"/><ellipse cx="${x2}" cy="${ym}" rx="30" ry="90" fill="none" stroke="${INK}" stroke-width="5"/>`;
let E='';for(const y of [640,940]){E+=arrow(330,y,150,y,'#5F7FB0',1,4)+arrow(670,y,850,y,'#5F7FB0',1,4)}
return g(a(1),cy+E+tx(200,590,'E = −200 î',{s:28,f:BLU,w:700,a:'middle'})+tx(800,590,'E = +200 î',{s:28,f:BLU,w:700,a:'middle'})+tx(x1,990,'x = −10 cm',{s:26,f:MUT})+tx(x2,990,'x = +10 cm',{s:26,f:MUT})+cc(500,ym,6,MUT)+tx(500,ym+36,'O',{s:24,f:MUT}))
+g(a(2),tx(x1-48,ym+6,'+1.57',{s:28,f:GRN2,w:700,a:'end'})+tx(x2+48,ym+6,'+1.57',{s:28,f:GRN2,w:700,a:'start'}))
+g(a(3),tx(500,yt-24,'side: 0',{s:28,f:RED,w:700}))};
F.atom=(s,p,k)=>{const a=i=>at(s,k+i);const C=[480,790],R=170;
const m=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="${BLU}" fill-opacity=".25" stroke="${BLU}" stroke-width="4"/>`+ch(C[0],C[1],1,22)+tx(C[0]+34,C[1]+8,'+Ze',{s:28,f:RED,w:700,a:'start'})+tx(C[0],C[1]+R-20,'uniform −Ze',{s:26,f:BLU,w:700})+tx(C[0]+R*.7+6,C[1]-R*.7-10,'R',{s:30,f:BLU,w:700,a:'start'});
return g(a(1),m)+g(a(2),`<circle cx="${C[0]}" cy="${C[1]}" r="90" fill="none" stroke="${GRN2}" stroke-width="5" stroke-dasharray="10 7"/>`+tx(C[0]-10,C[1]-100,'r < R',{s:28,f:GRN2,w:700,a:'end'}))+g(a(3),`<circle cx="${C[0]}" cy="${C[1]}" r="235" fill="none" stroke="${AMB}" stroke-width="5" stroke-dasharray="10 7"/>`+tx(C[0],C[1]-245,'r > R: net charge 0',{s:28,f:AMB,w:700}))};
F.sq6=(s,p,k)=>{const a=i=>at(s,k+i);const A=[340,610],B=[640,610],C=[640,910],D=[340,910],O=[490,760];
const sq=`<path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${C[0]} ${C[1]}L${D[0]} ${D[1]}Z" fill="none" stroke="${MUT}" stroke-width="4"/>`+ln(A[0],A[1],C[0],C[1],MUT,2,'6 8')+ln(B[0],B[1],D[0],D[1],MUT,2,'6 8');
const q=(P,pos,lab,dx,dy)=>ch(P[0],P[1],pos,28)+tx(P[0]+dx,P[1]+dy,lab,{s:26,w:700,a:dx<0?'end':'start'});
return g(a(1),sq+q(A,1,'A: +2 μC',-44,-14)+q(B,0,'B: −5 μC',44,-14)+q(C,1,'C: +2 μC',44,44)+q(D,0,'D: −5 μC',-44,44)+ch(O[0],O[1],1,18)+tx(O[0]+30,O[1]-8,'+1 μC',{s:24,f:RED,w:700,a:'start'})+tx(490,1000,'side 10 cm, O is the centre',{s:26,f:MUT}))
+g(a(2),arrow(O[0]-8,O[1]-8,O[0]+60,O[1]+60,AMB,1,6)+arrow(O[0]+8,O[1]+8,O[0]-60,O[1]-60,GRN2,1,6)+tx(490,540,'A and C cancel',{s:28,f:AMB,w:700}))
+g(a(3),arrow(O[0]+8,O[1]-8,O[0]-60,O[1]+60,BLU,1,6)+arrow(O[0]-8,O[1]+8,O[0]+60,O[1]-60,RED,1,6)+tx(490,1045,'B and D cancel: net force = 0',{s:30,f:BLU,w:700}))};
F.ex18=(s,p,k)=>{const a=i=>at(s,k+i);const y=790,xa=250,xb=730,xo=490;
const base=ln(160,y,820,y,MUT,2,'6 8')+ch(xa,y,1,34)+ch(xb,y,0,34)+tx(xa,y+80,'A: +3 μC',{s:26,w:700})+tx(xb,y+80,'B: −3 μC',{s:26,w:700})+cc(xo,y,9,AMB)+tx(xo,y+44,'O',{s:30,f:AMB,w:700})+tx(xo,y+112,'AB = 20 cm, AO = OB = 10 cm',{s:26,f:MUT});
return g(a(1),base)+g(a(2),arrow(xo+14,y-40,xo+130,y-40,AMB,1,8)+tx(xo+70,y-72,'E (toward B)',{s:26,f:AMB,w:700}))
+g(a(3),arrow(xo-14,y+150,xo-110,y+150,BLU,1,8)+tx(xo-60,y+190,'force on −q: toward A',{s:26,f:BLU,w:700}))};
F.dip19=(s,p,k)=>{const a=i=>at(s,k+i);const X=480,yA=900,yB=640;
const base=ln(X,540,X,1010,MUT,2,'6 8')+tx(X+20,560,'z',{s:32,f:MUT,w:700,a:'start'})+ch(X,yA,1,32)+ch(X,yB,0,32)+tx(X+60,yA+10,'A (+2.5×10⁻⁷ C) at z = −15 cm',{s:26,w:700,a:'start'})+tx(X+60,yB+10,'B (−2.5×10⁻⁷ C) at z = +15 cm',{s:26,w:700,a:'start'})+cc(X,770,6,MUT)+tx(X+16,776,'O',{s:24,f:MUT,a:'start'});
return g(a(1),base)+g(a(2),arrow(X-90,yB+30,X-90,yA-30,AMB,1,9)+tx(X-110,775,'p',{s:44,f:AMB,w:800,a:'end'})+tx(X-110,830,'from −q to +q',{s:24,f:AMB,a:'end'}))};
F.trk=(s,p,k)=>{const a=i=>at(s,k+i);
const plates=`<path d="M200 590L620 590" stroke="${INK}" stroke-width="5"/><path d="M200 880L620 880" stroke="${INK}" stroke-width="5"/>`+tx(410,570,'+  +  +  +  +  +  +  +',{s:30,f:RED,w:700})+tx(410,925,'−  −  −  −  −  −  −  −',{s:30,f:BLU,w:700})+arrow(130,620,130,850,MUT,1,3)+tx(100,740,'E',{s:32,f:MUT,w:700,a:'end'});
const c=(y0,y1,col,lab)=>`<path d="M60 ${y0}C300 ${y0} 500 ${y0+(y1-y0)*.15} 620 ${y0+(y1-y0)*.35}L900 ${y1}" fill="none" stroke="${col}" stroke-width="6"/>`+tx(925,y1+10,lab,{s:34,f:col,w:800,a:'start'});
return g(a(1),plates)+g(a(2),c(660,590,AMB,'①')+c(710,650,AMB,'②'))+g(a(3),c(775,980,GRN2,'③'))};
F.sqE=(s,p,k)=>{const a=i=>at(s,k+i);let E='';for(const y of [600,680,760,840,920]){E+=arrow(60,y,900,y,'#5F7FB0',1,3)}
return g(a(1),E+tx(480,560,'E = 3×10³ î N/C',{s:30,f:BLU,w:700}))
+g(a(2),`<path d="M720 650L720 870" stroke="${AMB}" stroke-width="10"/>`+arrow(726,760,840,760,RED,1,8)+tx(850,745,'n̂',{s:34,f:RED,w:700,a:'start'})+tx(740,960,'(a) n̂ ∥ E',{s:28,f:AMB,w:700}))
+g(a(3),`<path d="M196 700L404 820" stroke="${GRN2}" stroke-width="10"/>`+arrow(300,760,355,665,RED,1,8)+tx(368,660,'n̂',{s:30,f:RED,w:700,a:'start'})+tx(300,960,'(b) n̂ at 60° to E',{s:28,f:GRN2,w:700}))};
F.cube17=(s,p,k)=>{const a=i=>at(s,k+i);const x0=330,y0=760,w=220,dx=100,dy=-90;
const fr=`<path d="M${x0} ${y0}L${x0+w} ${y0}L${x0+w} ${y0+w}L${x0} ${y0+w}Z M${x0+dx} ${y0+dy}L${x0+dx+w} ${y0+dy}L${x0+dx+w} ${y0+dy+w}M${x0} ${y0}L${x0+dx} ${y0+dy}M${x0+w} ${y0}L${x0+w+dx} ${y0+dy}M${x0+w} ${y0+w}L${x0+w+dx} ${y0+dy+w}" fill="none" stroke="${INK}" stroke-width="4"/>`;
const face=`<path d="M${x0} ${y0}L${x0+w} ${y0}L${x0+w} ${y0+w}L${x0} ${y0+w}Z" fill="${AMB}" fill-opacity=".45" stroke="${AMB}" stroke-width="4"/>`;
const cx=x0+(w+dx)/2,cy=y0+(w+dy)/2;
return g(a(1),fr+ch(cx,cy,1,18)+tx(cx+30,cy-6,'q',{s:30,f:RED,w:700,a:'start'})+tx(500,1010,'cube of edge 10 cm, charge at its centre',{s:26,f:MUT}))+g(a(2),face+tx(x0+w/2,y0+w/2+10,'1 face',{s:30,f:AMB,w:800}))};
F.plates2=(s,p,k)=>{const a=i=>at(s,k+i);const x1=330,x2=650;
const pl=`<path d="M${x1} 560L${x1} 960" stroke="${INK}" stroke-width="10"/><path d="M${x2} 560L${x2} 960" stroke="${INK}" stroke-width="10"/>`+tx(x1+34,600,'+',{s:36,f:RED,w:800})+tx(x1+34,700,'+',{s:36,f:RED,w:800})+tx(x1+34,800,'+',{s:36,f:RED,w:800})+tx(x1+34,900,'+',{s:36,f:RED,w:800})+tx(x2-34,600,'−',{s:36,f:BLU,w:800})+tx(x2-34,700,'−',{s:36,f:BLU,w:800})+tx(x2-34,800,'−',{s:36,f:BLU,w:800})+tx(x2-34,900,'−',{s:36,f:BLU,w:800})+tx(x1-10,1000,'plate 1: +σ',{s:26,f:RED,w:700,a:'end'})+tx(x2+10,1000,'plate 2: −σ',{s:26,f:BLU,w:700,a:'start'});
return g(a(1),pl)+g(a(2),arrow(x1+60,640,x2-60,640,AMB,1,6)+arrow(x1+60,760,x2-60,760,AMB,1,6)+arrow(x1+60,880,x2-60,880,AMB,1,6)+tx(490,540,'between: E = σ/ε₀',{s:28,f:AMB,w:700}))+g(a(3),tx(160,760,'outside: 0',{s:28,f:GRN2,w:700,a:'middle'})+tx(820,760,'outside: 0',{s:28,f:GRN2,w:700,a:'middle'}))};
