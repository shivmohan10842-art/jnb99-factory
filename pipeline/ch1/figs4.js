// Ch4 (Moving Charges and Magnetism) figures. Loaded after figs.js, figs2.js, figs3.js. Pre-shift coords: x 80..940, y 470..1000 (screen y = y-225).
const S4=S3;
const OUTc=(x,y,r=24,col=INK)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="5"/>`+cc(x,y,r*.3,col);
const INc=(x,y,r=24,col=INK)=>{const d=r*.62;return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="5"/>`+ln(x-d,y-d,x+d,y+d,col,5)+ln(x-d,y+d,x+d,y-d,col,5)};
const ang=(a)=>[Math.cos(a),Math.sin(a)];
const circ4=(x,y,r,col=MUT,w=4,d='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" ${d?`stroke-dasharray="${d}"`:''}/>`;
const ell=(x,y,rx,ry,col=MUT,w=4,d='',f='none')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${col}" stroke-width="${w}" ${d?`stroke-dasharray="${d}"`:''}/>`;
const arc4=(cx,cy,r,a0,a1,col=AMB,w=4)=>{const p=[];for(let j=0;j<=16;j++){const a=a0+(a1-a0)*j/16;p.push((j?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1))}return `<path d="${p.join('')}" stroke="${col}" stroke-width="${w}" fill="none"/>`};
// ---- V1
F.c4oer=(s,p,k)=>{const cx=330,cy=730,R=125;let nd='',fl='',rev='';for(let i=0;i<8;i++){const a=i*Math.PI/4+.4,px=cx+R*Math.cos(a),py=cy-R*Math.sin(a),tx_=-Math.sin(a),ty=-Math.cos(a);nd+=arrow(px-tx_*26,py-ty*26,px+tx_*26,py+ty*26,AMB,1,7)}
for(const r_ of [200,245])fl+=circ4(cx,cy,r_,MUT,4,'3 9');
const x2=780,y2=730;for(let i=0;i<6;i++){const a=i*Math.PI/3+.3,px=x2+85*Math.cos(a),py=y2-85*Math.sin(a),tx_=Math.sin(a),ty=Math.cos(a);rev+=arrow(px-tx_*18,py-ty*18,px+tx_*18,py+ty*18,AMB,1,6)}
return S4(s,k,p,[OUTc(cx,cy,26,BLU)+lb(cx,490,'(a) current out of the page',BLU,30)+lb(cx,cy+72,'wire',BLU,28),
 nd+lb(cx,cy+R+50,'needles',AMB,26),
 fl+lb(cx,cy+245+50,'iron filings: concentric circles',MUT,28),
 INc(x2,y2,22,BLU)+rev+lb(x2,490,'(b) current into the page',BLU,28)+lb(x2,y2+140,'needles reverse',AMB,28)])};
F.c4lor=(s,p,k)=>{const ox=170,oy=840,a=0.65;const vx=ox+230*Math.cos(a),vy=oy-230*Math.sin(a);let g='';for(const x of [640,760,880])for(const y of [570,700,800,930])g+=INc(x,y,12,BLU);
return S4(s,k,p,[arrow(ox,oy,vx,vy,INK,1,8)+lb(vx+34,vy-12,'v',INK,44)+cc(ox,oy,9,INK),
 arrow(ox-40,oy,ox+330,oy,BLU,1,8)+lb(ox+360,oy+14,'B',BLU,44)+arc4(ox,oy,80,-a,0,AMB,5)+lb(ox+112,oy-34,'θ',AMB,38),
 OUTc(200,600,28,RED)+lb(245,608,'F (out of the page)',RED,26,'start')+lb(300,940,'right hand rule: v → B, screw gives F',MUT,24),
 lb(760,500,'(b) B into the page',BLU,30)+g+cc(590,640,18,RED)+tx(590,648,'+',{s:28,f:'#0F1B2D',w:800})+arrow(612,640,700,640,INK,1,6)+arrow(590,616,590,545,RED,1,7)+lb(560,560,'F',RED,32,'end')+lb(715,646,'v',INK,28,'start')+cc(590,860,18,NEG)+tx(590,868,'−',{s:30,f:'#0F1B2D',w:800})+arrow(612,860,700,860,INK,1,6)+arrow(590,884,590,955,NEG,1,7)+lb(560,945,'F',NEG,32,'end')+lb(715,866,'v',INK,28,'start')]);};
// ---- V2
F.c4rod=(s,p,k)=>{let car='',xs='';for(let i=0;i<5;i++)car+=cc(250+i*110,690,10,RED);for(let i=0;i<6;i++)xs+=INc(220+i*120,890,13,BLU);
return S4(s,k,p,[`<rect x="180" y="650" width="560" height="120" rx="20" fill="rgba(124,196,255,.15)" stroke="${BLU}" stroke-width="5"/>`+lb(460,615,'rod: length l, area A',BLU,30)+arrow(80,710,176,710,AMB,1,7)+lb(124,672,'I',AMB,36),
 car+arrow(250,740,420,740,RED,1,7)+lb(450,748,'v_d',RED,34,'start')+lb(460,820,'charge carriers',RED,28),
 xs+lb(480,960,'external field B (into the page)',BLU,30)+arrow(700,648,700,540,GRN2,1,8)+lb(730,570,'F = I l B',GRN2,32,'start')])};
F.c4circ=(s,p,k)=>{const cx=510,cy=730,r=170;let xs='';for(const x of [150,270,390,630,750,870])for(const y of [520,635,750,865,980])xs+=INc(x,y,11,BLU);
return S4(s,k,p,[xs+lb(150,1040,'B into the page',BLU,28,'start'),
 circ4(cx,cy,r,MUT,5,'10 8')+cc(cx,cy+r,16,RED)+arrow(cx,cy+r,cx+140,cy+r,INK,1,8)+lb(cx+165,cy+r+12,'v',INK,38),
 arrow(cx,cy+r-20,cx,cy+22,GRN2,1,8)+lb(cx+40,cy+r-85,'F',GRN2,38)+ln(cx,cy,cx+r*.94,cy-r*.34,AMB,4)+lb(cx+r*.5,cy-r*.17-24,'r',AMB,36)+cc(cx,cy,7,AMB)])};
F.c4helix=(s,p,k)=>{const P=[];const a=36,r=95;for(let j=0;j<=140;j++){const th=j/140*6*Math.PI;P.push([130+a*th+r*Math.sin(th),740-r*Math.cos(th)])}
const d='M'+P.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L');
return S4(s,k,p,[ln(110,740,900,740,BLU,3,'12 8')+arrow(800,740,925,740,BLU,1,7)+lb(900,700,'B',BLU,40)+`<path d="${d}" stroke="${RED}" stroke-width="6" fill="none"/>`+lb(300,900,'v∥ along B',INK,32)+arrow(180,930,420,930,INK,1,7),
 circ4(780,900,60,AMB,5)+lb(780,990,'v⊥ → circle',AMB,30)+arrow(780,840,810,845,AMB,1,5),
 `<path d="M${130+a*2*Math.PI} 575L${130+a*4*Math.PI} 575" stroke="${GRN2}" stroke-width="5"/>`+ln(130+a*2*Math.PI,560,130+a*2*Math.PI,590,GRN2,5)+ln(130+a*4*Math.PI,560,130+a*4*Math.PI,590,GRN2,5)+lb(130+a*3*Math.PI,545,'pitch p',GRN2,36)])};
// ---- V3
F.c4bs=(s,p,k)=>{const x1=120,y1=950,x2=890,y2=800,ex=400,ey=y1+(y2-y1)*(ex-x1)/(x2-x1),ux=(x2-x1)/Math.hypot(x2-x1,y2-y1),uy=(y2-y1)/Math.hypot(x2-x1,y2-y1),Px=650,Py=560;
const dx=Px-ex,dy=Py-ey,L=Math.hypot(dx,dy),th=Math.atan2(dy,dx)-Math.atan2(uy,ux);
return S4(s,k,p,[ln(x1,y1,x2,y2,MUT,10)+lb(x1-20,y1+44,'X',MUT,36)+lb(x2+16,y2-14,'Y',MUT,36)+arrow(220,y1+(y2-y1)*(100/770)-26,330,y1+(y2-y1)*(210/770)-26,AMB,1,6)+lb(250,y1+(y2-y1)*.1-70,'I',AMB,34)+ln(ex-26*ux,ey-26*uy,ex+26*ux,ey+26*uy,GRN2,14)+lb(ex+10,ey+52,'dl',GRN2,36),
 ln(ex,ey,Px,Py,AMB,4,'10 8')+cc(Px,Py,11,INK)+lb(Px+30,Py-14,'P',INK,38)+lb((ex+Px)/2-30,(ey+Py)/2,'r',AMB,38),
 arc4(ex,ey,80,Math.atan2(uy,ux),Math.atan2(dy,dx),AMB,5)+lb(ex+110,ey-52,'θ',AMB,40),
 INc(Px+110,Py+10,24,BLU)+lb(Px+110,Py+75,'dB (into the page)',BLU,28)])};
// ---- V4
const loopBase=(cx,cy,rx,ry)=>ell(cx,cy,rx,ry,AMB,7)+ln(cx,cy,900,cy,MUT,3,'12 8')+lb(920,cy+8,'x',MUT,34,'start')+cc(cx,cy,8,INK)+lb(cx-34,cy+46,'O',INK,32)+ln(cx,cy,cx+rx,cy-ry*0.0,MUT,0);
F.c4loopaxis=(s,p,k)=>{const cx=330,cy=730,rx=70,ry=200,Px=800,Py=730,ex=cx+rx*Math.cos(1.25),ey=cy-ry*Math.sin(1.25);const vx=Px-ex,vy=Py-ey,L=Math.hypot(vx,vy),bx=vy/L,by=-vx/L;
return S4(s,k,p,[loopBase(cx,cy,rx,ry)+lb(cx,cy+ry+50,'loop of radius R',AMB,30)+ln(cx,cy,cx,cy-ry,GRN2,3)+lb(cx-26,cy-ry/2,'R',GRN2,30)+cc(Px,Py,10,INK)+lb(Px,Py+50,'P',INK,36)+lb((cx+Px)/2+60,Py+48,'x',MUT,32),
 cc(ex,ey,10,RED)+lb(ex-10,ey-28,'dl',RED,36),
 ln(ex,ey,Px,Py,GRN2,4,'10 8')+lb((ex+Px)/2+10,(ey+Py)/2-30,'r',GRN2,38),
 arrow(Px,Py,Px+bx*170,Py+by*170,BLU,1,8)+lb(Px+bx*170+34,Py+by*170-4,'dB',BLU,38)])};
F.c4loopres=(s,p,k)=>{const cx=330,cy=730,rx=70,ry=200,Px=760,Py=730,a=1.25,e1=[cx+rx*Math.cos(a),cy-ry*Math.sin(a)],e2=[cx+rx*Math.cos(a),cy+ry*Math.sin(a)];
const dB=(e,sg)=>{const vx=Px-e[0],vy=Py-e[1],L=Math.hypot(vx,vy);return [vy/L*sg,-vx/L*sg]};const b1=dB(e1,1),b2=dB(e2,-1);const Z=130;
return S4(s,k,p,[loopBase(cx,cy,rx,ry)+cc(e1[0],e1[1],9,RED)+cc(e2[0],e2[1],9,RED)+ln(e1[0],e1[1],Px,Py,MUT,3,'8 8')+ln(e2[0],e2[1],Px,Py,MUT,3,'8 8')+cc(Px,Py,10,INK)+lb(Px-30,Py+50,'P',INK,34)+arrow(Px,Py,Px+b1[0]*Z,Py+b1[1]*Z,BLU,1,6)+arrow(Px,Py,Px,Py-Z*0.95,AMB,1,7)+lb(Px+20,Py-Z*0.95+10,'dB⊥',AMB,30,'start'),
 arrow(Px,Py,Px+b2[0]*Z,Py+b2[1]*Z,BLU,1,6)+arrow(Px,Py,Px,Py+Z*0.95,AMB,1,7)+lb(Px+20,Py+Z*0.95,'dB⊥',AMB,30,'start'),
 arrow(Px,Py,Px+110,Py,GRN2,1,9)+lb(Px+120,Py-14,'dBₓ',GRN2,34,'start')])};
F.c4loopfield=(s,p,k)=>{const cx=510,cy=740;let mid='',ret='';for(const d of [-70,-35,35,70]){const sg=d>0?1:-1,X=cx+d,R=330+Math.abs(d);mid+=`<path d="M${X} 860L${X} 620" stroke="${BLU}" stroke-width="4" fill="none"/>`;ret+=`<path d="M${X} 620C${X} 500 ${cx+sg*R} 520 ${cx+sg*R} 740C${cx+sg*R} 960 ${X} 980 ${X} 860" stroke="${BLU}" stroke-width="4" fill="none" opacity=".75"/>`}
return S4(s,k,p,[ln(cx-130,cy,cx+130,cy,AMB,9)+OUTc(cx-130,cy,22,AMB)+INc(cx+130,cy,22,AMB)+lb(cx-130,cy+58,'I out',AMB,26)+lb(cx+130,cy+58,'I in',AMB,26),
 mid+arrow(cx,830,cx,560,BLU,1,8)+lb(cx+38,510,'N',RED,44)+lb(cx+38,985,'S',NEG,44),
 ret])};
// ---- V5
F.c4surf=(s,p,k)=>{const cx=500,cy=760,rx=300,ry=120;const f=-0.52,px=cx+rx*Math.cos(f),py=cy-ry*Math.sin(f),tx_=-rx*Math.sin(f),ty=-ry*Math.cos(f),L=Math.hypot(tx_,ty),ux=tx_/L,uy=ty/L;let cur='';[[400,'I₁'],[500,'I₂'],[600,'I₃']].forEach(([x,l])=>cur+=arrow(x,990,x,520,AMB,1,6)+lb(x+34,575,l,AMB,30,'start'));
return S4(s,k,p,[cur+ell(cx,cy,rx,ry,BLU,2,'',`rgba(124,196,255,.18)`)+lb(cx-150,cy+64,'surface S',BLU,34),
 ell(cx,cy,rx,ry,GRN2,7)+lb(cx+rx+10,cy-ry-10,'boundary C',GRN2,32,'end'),
 arrow(px-ux*50,py-uy*50,px+ux*50,py+uy*50,RED,1,8)+lb(px+22,py+60,'dl',RED,34)+arrow(px+8,py-6,px+8+ux*120,py-6+uy*120-30,INK,1,6)+lb(px+120,py-70,'B_t',INK,34)])};
F.c4wire=(s,p,k)=>{const cx=510,cy=700,R=170;let b='';for(let i=0;i<4;i++){const a=i*Math.PI/2+.7,px=cx+R*Math.cos(a),py=cy-R*Math.sin(a),tx_=-Math.sin(a),ty=-Math.cos(a);b+=arrow(px-tx_*36,py-ty*36,px+tx_*36,py+ty*36,BLU,1,8)}
return S4(s,k,p,[OUTc(cx,cy,26,AMB)+lb(cx,cy-55,'wire, current I',AMB,30),
 circ4(cx,cy,R,GRN2,5,'12 8')+ln(cx,cy,cx+R*.7,cy+R*.7,MUT,3)+lb(cx+R*.35+34,cy+R*.35+42,'r',GRN2,34)+lb(cx,cy+R+52,'Amperian loop',GRN2,30),
 b+lb(cx,cy+R+100,'curl fingers along B, thumb along I',MUT,26)])};
F.c4thick=(s,p,k)=>{const cx=510,cy=730,a=130;let dots='';for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(i*i+j*j<=5)dots+=cc(cx+i*42,cy+j*42,6,AMB);
return S4(s,k,p,[cc(cx,cy,a,'rgba(255,176,32,.12)')+circ4(cx,cy,a,AMB,6)+dots+ln(cx,cy,cx-a*.7,cy+a*.7,MUT,3)+lb(cx-a*.7-18,cy+a*.7+10,'a',MUT,34)+lb(cx,1010,'wire: radius a, current I out of the page',AMB,28),
 circ4(cx,cy,215,GRN2,5,'12 8')+ln(cx,cy,cx+215*.7,cy+215*.7,GRN2,3)+lb(cx+215*.35+30,cy+215*.35+44,'r',GRN2,34)+lb(cx,1050,'loop 2: r > a (outside)',GRN2,28),
 circ4(cx,cy,75,BLU,5,'12 8')+lb(cx,1090,'loop 1: r < a (inside)',BLU,28)])};
F.c4Bgraph=(s,p,k)=>{const x0=160,y0=900,a=470,pk=560;const P=[];for(let j=0;j<=30;j++){const x=a+j*13;P.push((j?'L':'M')+x+' '+(y0-(y0-pk)*(a-x0)/(x-x0)).toFixed(1))}
return S4(s,k,p,[AX(x0,y0,900,500,'r','B')+pth(`M${x0} ${y0}L${a} ${pk}`,BLU,8)+lb(400,800,'B ∝ r',BLU,34,'start')+ln(a,y0,a,y0+12,MUT,4)+lb(a,y0+48,'a',MUT,34),
 cc(a,pk,12,AMB)+ln(a,pk,a,y0,AMB,3,'8 8')+lb(a+20,pk-30,'B max at r = a',AMB,32,'start'),
 pth(P.join(''),RED,8)+lb(680,800,'B ∝ 1/r',RED,34,'start')])};
// ---- V6
F.c4sol=(s,p,k)=>{let t='',cir='';for(let i=0;i<4;i++){const x=220+i*150;t+=INc(x,580,16,AMB);cir+=circ4(x,580,62,BLU,3)}
let coil='',lines='';for(let i=0;i<9;i++)coil+=ln(250+i*60,790,250+i*60,930,AMB,7);for(const d of [-40,0,40])lines+=arrow(260,860+d,740,860+d,BLU,1,5);
return S4(s,k,p,[lb(420,500,'(a) neighbouring turns: loops cancel between turns',MUT,28)+t+cir,
 coil+ln(250,790,730,790,AMB,6)+ln(250,930,730,930,AMB,6)+lb(490,770,'solenoid',AMB,30)+lines+cc(490,860,10,GRN2)+lb(515,850,'P',GRN2,34,'start'),
 `<path d="M250 790C250 690 730 690 730 790" stroke="${BLU}" stroke-width="3" fill="none" opacity=".6"/>`+`<path d="M250 930C250 1030 730 1030 730 930" stroke="${BLU}" stroke-width="3" fill="none" opacity=".6"/>`+cc(490,985,10,RED)+lb(515,980,'Q (outside, weak)',RED,30,'start')])};
F.c4amp=(s,p,k)=>{let top='',bot='';for(let i=0;i<9;i++){top+=OUTc(250+i*60,640,10,AMB);bot+=INc(250+i*60,830,10,AMB)}
return S4(s,k,p,[`<rect x="220" y="620" width="580" height="230" rx="10" fill="rgba(255,176,32,.08)" stroke="${AMB}" stroke-width="4"/>`+top+bot+lb(510,580,'solenoid, n turns per unit length',AMB,28)+`<path d="M340 735L680 735L680 920L340 920Z" stroke="${GRN2}" stroke-width="6" fill="none" stroke-linejoin="round"/>`+lb(325,730,'a',GRN2,34,'end')+lb(695,730,'b',GRN2,34,'start')+lb(325,935,'d',GRN2,34,'end')+lb(695,935,'c',GRN2,34,'start'),
 arrow(360,735,660,735,BLU,1,9)+lb(510,705,'ab: length h, B inside',BLU,30),
 lb(510,975,'cd outside: B ≈ 0',RED,32)])};
F.c4par=(s,p,k)=>{const fl=`<path d="M140 960L440 690L900 690L600 960Z" fill="rgba(124,196,255,.10)" stroke="${MUT}" stroke-width="3"/>`;
return S4(s,k,p,[fl+ln(250,750,800,750,AMB,9)+arrow(640,750,800,750,AMB,1,7)+lb(250,742,'a',AMB,40,'end')+lb(820,740,'I_a',AMB,34,'start'),
 arrow(560,880,560,990,BLU,1,9)+lb(590,990,'B_a at b',BLU,32,'start'),
 ln(190,900,720,900,GRN2,9)+arrow(560,900,720,900,GRN2,1,7)+lb(170,910,'b',GRN2,40,'end')+lb(740,900,'I_b',GRN2,34,'start'),
 arrow(330,885,400,775,RED,1,10)+lb(325,840,'F_ba',RED,34,'end')+ln(900,755,900,895,MUT,3)+lb(925,840,'d',MUT,36,'start')])};
// ---- V7
F.c4loopT=(s,p,k)=>{const A=[240,620],B=[240,900],C=[740,900],D=[740,620];let bx='';for(const y of [540,960])bx+=arrow(100,y,900,y,BLU,1,5);
return S4(s,k,p,[bx.replace(/(<path[^>]*>)(?=.*$)/,'$1')+`<path d="M${A}L${B}L${C}L${D}Z" fill="rgba(255,176,32,.14)" stroke="${AMB}" stroke-width="7" stroke-linejoin="round"/>`+lb(A[0]-28,A[1]-8,'A',AMB,38)+lb(B[0]-28,B[1]+36,'B',AMB,38)+lb(C[0]+28,C[1]+36,'C',AMB,38)+lb(D[0]+28,D[1]-8,'D',AMB,38)+lb(490,602,'a',MUT,32)+lb(775,770,'b',MUT,32,'start')+arrow(240,850,240,790,AMB,1,9)+arrow(430,620,540,620,AMB,1,9)+arrow(740,670,740,730,AMB,1,9)+arrow(540,900,430,900,AMB,1,9)+lb(205,830,'I',AMB,36,'end')+lb(100,505,'B in the plane of the loop',BLU,28,'start'),
 INc(240,720,30,RED)+lb(90,1010,'F₁ on AB: into the page',RED,28,'start'),
 OUTc(740,800,30,GRN2)+lb(90,1050,'F₂ on CD: out of the page',GRN2,28,'start'),
 INc(490,760,24,INK)+lb(490,820,'m',INK,36)+lb(90,1090,'m: into the page.  F₁ and F₂ not on one line: a couple',AMB,28,'start')])};
F.c4loopA=(s,p,k)=>{const cx=420,cy=760,th=0.9,u=[Math.sin(th),Math.cos(th)],n=[Math.cos(th),-Math.sin(th)],H=150,P1=[cx-H*u[0],cy-H*u[1]],P2=[cx+H*u[0],cy+H*u[1]],F=110;
return S4(s,k,p,[ln(P1[0],P1[1],P2[0],P2[1],AMB,10)+lb(P1[0]-30,P1[1]-14,'AB',AMB,30,'end')+lb(P2[0]+30,P2[1]+36,'CD',AMB,30,'start')+cc(cx,cy,8,INK)+lb(cx-60,cy+70,'loop, edge on',MUT,28,'end')+arrow(cx,cy,cx+210*n[0],cy+210*n[1],GRN2,1,8)+lb(cx+230*n[0]+16,cy+230*n[1]-10,'n̂ (normal)',GRN2,30,'start')+arrow(cx-60,cy,cx+340,cy,BLU,1,6)+lb(cx+370,cy+10,'B',BLU,40),
 arc4(cx,cy,110,-th,0,AMB,6)+lb(cx+140,cy-50,'θ',AMB,42),
 ln(P1[0],P1[1]-F-10,P1[0],P1[1]+60,RED,3,'8 8')+ln(P2[0],P2[1]-60,P2[0],P2[1]+F+10,RED,3,'8 8')+arrow(P1[0],P1[1],P1[0],P1[1]-F,RED,1,9)+lb(P1[0]-20,P1[1]-F+10,'F₁',RED,34,'end')+arrow(P2[0],P2[1],P2[0],P2[1]+F,RED,1,9)+lb(P2[0]+22,P2[1]+F-6,'F₂',RED,34,'start')+ln(cx,cy,cx,cy+175,AMB,3,'6 6')+arrow(cx+4,cy+175,P2[0]-4,cy+175,AMB,1,5)+arrow(P2[0]-4,cy+175,cx+4,cy+175,AMB,1,5)+lb(cx+10,cy+222,'(a/2) sin θ',AMB,28)])};
// ---- V8
F.c4mcg=(s,p,k)=>{const cx=510,cy=770;let pole='',fl='';pole+=`<path d="M300 560C400 620 400 920 300 980" stroke="${RED}" stroke-width="22" fill="none"/>`+`<path d="M720 560C620 620 620 920 720 980" stroke="${BLU}" stroke-width="22" fill="none"/>`+lb(240,780,'N',RED,56)+lb(780,780,'S',BLU,56);
for(let i=0;i<5;i++){const y=640+i*70;fl+=arrow(360,y,430,y,MUT,1,4)+arrow(590,y,520,y,MUT,1,4)}
let spr='';for(let i=0;i<28;i++){const a=i*.55,r=8+i*1.9;spr+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+' '+(520+r*Math.sin(a)*.5).toFixed(1)}
return S4(s,k,p,[`<rect x="445" y="640" width="130" height="260" rx="10" fill="rgba(255,176,32,.12)" stroke="${AMB}" stroke-width="8"/>`+[0,1,2].map(i=>ln(445,670+i*20,575,670+i*20,AMB,4)).join('')+lb(cx,610,'coil, N turns',AMB,32),
 pole+cc(cx,770,45,'rgba(169,182,200,.35)')+lb(cx,778,'core',INK,26)+fl+lb(cx,1075,'curved poles make the field radial',MUT,28),
 `<path d="${spr}" stroke="${GRN2}" stroke-width="4" fill="none"/>`+lb(cx+85,525,'spring Sp',GRN2,30,'start'),
 ln(cx,780,cx+40,955,RED,6)+lb(cx+50,1000,'pointer',RED,30,'start')+`<path d="M390 940C450 1000 570 1000 630 940" stroke="${MUT}" stroke-width="4" fill="none"/>`+lb(cx-125,1040,'scale',MUT,28,'end')])};
F.c4shunt=(s,p,k)=>{return S4(s,k,p,[ln(120,745,260,745,INK,6)+`<path d="M260 745L260 640L420 640" stroke="${INK}" stroke-width="6" fill="none"/>`+cc(510,640,65,'rgba(124,196,255,.15)')+circ4(510,640,65,BLU,6)+lb(510,658,'G',BLU,58)+`<path d="M600 640L760 640L760 745L900 745" stroke="${INK}" stroke-width="6" fill="none"/>`+arrow(130,700,220,700,AMB,1,8)+lb(160,665,'I',AMB,38)+arrow(430,610,470,610,AMB,1,5)+lb(510,560,'small current I_g',BLU,28),
 `<path d="M260 745L260 880L360 880" stroke="${INK}" stroke-width="6" fill="none"/>`+zg(360,880,660,880,INK,5,20,6)+`<path d="M660 880L760 880L760 745" stroke="${INK}" stroke-width="6" fill="none"/>`+lb(510,950,'shunt r_s (small)',GRN2,34)+arrow(300,860,350,860,GRN2,1,10)+lb(510,990,'most of the current goes through r_s',GRN2,28)+cc(260,745,9,INK)+cc(760,745,9,INK)])};
F.c4volt=(s,p,k)=>{return S4(s,k,p,[`<path d="M240 690L330 690" stroke="${INK}" stroke-width="6"/>`+zg(330,690,670,690,INK,6,20,6)+`<path d="M670 690L760 690" stroke="${INK}" stroke-width="6"/>`+cc(240,690,10,INK)+cc(760,690,10,INK)+lb(500,630,'circuit element, resistance R₀',MUT,28)+lb(240,650,'X',INK,30)+lb(760,650,'Y',INK,30),
 `<path d="M240 690L240 850L330 850" stroke="${INK}" stroke-width="6" fill="none"/>`+circ4(400,850,55,BLU,6)+lb(400,868,'G',BLU,50)+`<path d="M455 850L500 850" stroke="${INK}" stroke-width="6"/>`+zg(500,850,640,850,INK,4,20,6)+`<path d="M640 850L760 850L760 690" stroke="${INK}" stroke-width="6" fill="none"/>`+lb(570,915,'R (large)',GRN2,30)+`<rect x="320" y="775" width="340" height="165" rx="12" fill="none" stroke="${GRN2}" stroke-width="3" stroke-dasharray="8 8"/>`+lb(490,965,'voltmeter, in parallel with the element',GRN2,26)])};
