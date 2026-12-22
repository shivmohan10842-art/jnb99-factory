// Ch6 (Electromagnetic Induction) figures. Loaded after figs5.js. Pre-shift coords: x 80..940, y 470..1000 (screen y = y-225).
const S6=S3;
const coil6=(x0,n,sp,cy,rx,ry,col=AMB)=>{let o='';for(let i=0;i<n;i++)o+=ell(x0+i*sp,cy,rx,ry,col,5);return o};
const gal6=(x,y,deflect)=>{const a=-Math.PI/2+deflect;return circ4(x,y,46,INK,5)+ln(x,y,x+34*Math.cos(a),y+34*Math.sin(a),RED,5)+cc(x,y,6,INK)+lb(x,y+75,'G',INK,32)};
const bar6=(x,y,w,h,lN,lS)=>`<rect x="${x}" y="${y}" width="${w/2}" height="${h}" fill="${NEG}" opacity=".9"/><rect x="${x+w/2}" y="${y}" width="${w/2}" height="${h}" fill="${RED}" opacity=".9"/>`+lb(x+w/4,y+h/2+13,'S',INK,40)+lb(x+3*w/4,y+h/2+13,'N',INK,40);
const wire6=(pts,col=MUT,w=4)=>`<path d="M${pts.map(p=>p.join(' ')).join('L')}" stroke="${col}" stroke-width="${w}" fill="none"/>`;
const bat6=(x,y)=>ln(x,y-24,x,y+24,INK,6)+ln(x+26,y-14,x+26,y+14,INK,6)+lb(x+13,y+62,'battery',MUT,24);
F.c6mag=(s,p,k)=>S6(s,k,p,[
 coil6(560,6,26,740,26,90)+wire6([[560,830],[560,905],[594,905]])+wire6([[690,830],[690,905],[686,905]])+gal6(640,905,0.5)+lb(625,615,'coil C₁',AMB,30),
 bar6(130,700,240,80)+lb(250,655,'bar magnet',MUT,28),
 arrow(180,610,400,610,GRN2,1,8)+lb(290,585,'v',GRN2,38)]);
F.c6twocoil=(s,p,k)=>S6(s,k,p,[
 coil6(600,5,26,740,26,90)+wire6([[600,830],[600,905],[634,905]])+wire6([[704,830],[704,905],[680,905]])+gal6(657,905,0.5)+lb(650,615,'C₁',AMB,32),
 coil6(250,5,26,740,26,90,GRN2)+lb(300,615,'C₂',GRN2,32)+wire6([[250,830],[250,915],[300,915]])+wire6([[354,830],[354,915],[330,915]])+bat6(300,915),
 arrow(230,545,430,545,RED,1,8)+lb(330,520,'v',RED,38)]);
F.c6key=(s,p,k)=>S6(s,k,p,[
 coil6(620,5,26,740,26,90)+wire6([[620,830],[620,900],[654,900]])+wire6([[724,830],[724,900],[700,900]])+gal6(677,900,0.5)+lb(670,615,'C₁',AMB,32),
 coil6(250,5,26,740,26,90,GRN2)+lb(300,615,'C₂',GRN2,32),
 wire6([[250,830],[250,920],[290,920]])+ln(290,906,290,934,INK,6)+ln(316,912,316,928,INK,6)+wire6([[316,920],[370,920]])+ln(370,920,420,890,INK,5)+cc(440,920,7,INK)+wire6([[440,920],[460,920],[460,790],[354,790],[354,830]])+lb(405,872,'K',INK,34)+lb(300,975,'battery',MUT,24)]);
F.c6plane=(s,p,k)=>{const cx=520,cy=760;let b='';for(const y of [600,690,780,870,950])b+=arrow(100,y,300,y,BLU,1,5)+arrow(740,y,900,y,BLU,1,5);
 return S6(s,k,p,[b+lb(100,565,'B',BLU,36,'start')+`<polygon points="360,${cy+80} 640,${cy+80} 690,${cy-60} 410,${cy-60}" fill="rgba(255,176,32,.18)" stroke="${AMB}" stroke-width="5"/>`+lb(520,cy+30,'plane of area A',AMB,28),
 arrow(cx,cy,cx,cy-190,GRN2,1,9)+lb(cx+24,cy-195,'A (normal)',GRN2,30,'start'),
 arrow(cx,cy,cx+170,cy,BLU,1,9)+arc4(cx,cy,110,-Math.PI/2,0,RED,6)+lb(cx+92,cy-92,'θ',RED,40)])};
F.c6patch=(s,p,k)=>S6(s,k,p,[
 `<path d="M220 880C300 720 400 620 560 640C700 660 780 760 850 880Z" fill="rgba(255,176,32,.12)" stroke="${AMB}" stroke-width="5"/><path d="M290 820L330 880M380 700L430 880M480 650L540 880M600 650L650 880M700 690L750 880" stroke="${AMB}" stroke-width="2.5" opacity=".6"/>`+lb(520,935,'surface divided into small area elements',MUT,26),
 `<polygon points="520,700 580,690 588,716 528,726" fill="rgba(255,107,94,.55)" stroke="${RED}" stroke-width="4"/>`+arrow(554,708,520,600,GRN2,1,8)+lb(500,585,'dAᵢ',GRN2,36),
 arrow(554,708,700,640,BLU,1,8)+lb(715,628,'Bᵢ',BLU,36,'start')]);
const rot6=(cx,cy,r,ccw)=>{const a0=ccw?0.3:-0.3,a1=ccw?-4.7:4.7,ex=cx+r*Math.cos(a1),ey=cy+r*Math.sin(a1),dx=ccw?Math.sin(a1):-Math.sin(a1),dy=ccw?-Math.cos(a1):Math.cos(a1);
 return arc4(cx,cy,r,a0,a1,AMB,8)+arrow(ex-dx*14,ey-dy*14,ex+dx*8,ey+dy*8,AMB,1,9)};
const lenz6=(rec)=>[
 bar6(130,700,240,80)+lb(250,660,'bar magnet',MUT,28)+coil6(620,6,26,740,26,95)+arrow(rec?330:200,610,rec?150:380,610,GRN2,1,8)+lb(265,585,'v',GRN2,38)+lb(690,620,'coil',AMB,30),
 rot6(850,835,44,!rec)+lb(850,918,'seen from magnet:',MUT,22)+lb(850,945,rec?'clockwise':'counter-clockwise',AMB,24),
 lb(556,742,rec?'S':'N',rec?NEG:RED,44)+arrow(rec?250:330,860,rec?400:180,860,RED,1,9)+lb(rec?325:255,905,rec?'attraction':'repulsion',RED,28)];
F.c6lenzA=(s,p,k)=>S6(s,k,p,lenz6(false));
F.c6lenzB=(s,p,k)=>S6(s,k,p,lenz6(true));
F.c6rail=(s,p,k)=>{let x='';for(let i=0;i<4;i++)for(let j=0;j<3;j++)x+=lb(560+i*70,665+j*100,'×',BLU,40);
 return S6(s,k,p,[ln(780,600,780,900,INK,7)+ln(480,600,780,600,INK,7)+ln(480,900,780,900,INK,7)+lb(805,590,'S',INK,32)+lb(805,925,'R',INK,32)+x+lb(660,565,'B into page',BLU,26),
 ln(480,590,480,910,AMB,12)+lb(455,585,'P',INK,32)+lb(455,935,'Q',INK,32)+arrow(470,750,330,750,GRN2,1,9)+lb(390,725,'v',GRN2,38),
 arrow(480,955,780,955,MUT,1,5)+arrow(780,955,480,955,MUT,1,5)+lb(630,992,'x',MUT,32)+arrow(870,610,870,890,MUT,1,5)+arrow(870,890,870,610,MUT,1,5)+lb(905,760,'l',MUT,32)])};
F.c6rot=(s,p,k)=>{const cx=510,cy=760,R=200,a=-0.75,px=cx+R*Math.cos(a),py=cy+R*Math.sin(a);let x='';for(const [dx,dy] of [[-120,-120],[120,-140],[-130,110],[110,130],[0,-30]])x+=lb(cx+dx,cy+dy+14,'×',BLU,36);
 return S6(s,k,p,[circ4(cx,cy,R,INK,6)+x,
 ln(cx,cy,px,py,AMB,12)+cc(cx,cy,9,INK)+lb(cx-24,cy+30,'O',INK,30)+lb(px+22,py-14,'P',INK,30),
 arc4(cx,cy,90,0.3,-1.5,GRN2,7)+arrow(cx+90*Math.cos(-1.5)+14,cy+90*Math.sin(-1.5)+4,cx+90*Math.cos(-1.5)-4,cy+90*Math.sin(-1.5)-2,GRN2,1,8)+lb(cx+80,cy-95,'ω',GRN2,38)])};
F.c6coax=(s,p,k)=>{let o1='',o2='';for(let i=0;i<12;i++){const x=215+i*45;o1+=ln(x,700,x,800,BLU,4);o2+=ln(x,630,x,700,AMB,4)+ln(x,800,x,870,AMB,4)}
 return S6(s,k,p,[`<rect x="200" y="700" width="540" height="100" fill="rgba(124,196,255,.08)" stroke="${BLU}" stroke-width="5"/>`+o1+lb(140,760,'S₁',BLU,36)+ln(150,750,880,750,MUT,2,'8 8')+arrow(790,750,790,700,BLU,1,6)+lb(830,735,'r₁',BLU,30),
 `<rect x="200" y="630" width="540" height="240" fill="none" stroke="${AMB}" stroke-width="5"/>`+o2+lb(140,650,'S₂',AMB,36)+arrow(860,750,860,630,AMB,1,6)+lb(900,700,'r₂',AMB,30),
 arrow(200,925,740,925,MUT,1,5)+arrow(740,925,200,925,MUT,1,5)+lb(470,965,'length l (both)',MUT,28)+arrow(150,615,200,615,RED,1,6)+lb(130,600,'I₂',RED,32,'end')])};
F.c6gen=(s,p,k)=>{let b='';for(const y of [660,710,760,810])b+=arrow(235,y,785,y,BLU,1,4);
 return S6(s,k,p,[`<rect x="100" y="620" width="135" height="220" fill="${RED}" opacity=".9"/><rect x="785" y="620" width="135" height="220" fill="${NEG}" opacity=".9"/>`+lb(167,745,'N',INK,52)+lb(852,745,'S',INK,52)+b+lb(330,640,'B',BLU,36),
 ln(510,600,510,865,MUT,8)+`<rect x="420" y="650" width="180" height="170" fill="rgba(255,176,32,.14)" stroke="${AMB}" stroke-width="6"/>`+lb(465,745,'coil',AMB,28)+arc4(510,625,60,3.3,6.1,GRN2,6)+lb(600,612,'ω',GRN2,36),
 `<rect x="480" y="870" width="60" height="9" fill="${INK}"/><rect x="480" y="892" width="60" height="9" fill="${INK}"/>`+wire6([[540,874],[700,874]],MUT,4)+wire6([[540,896],[700,896]],MUT,4)+`<rect x="700" y="860" width="170" height="50" fill="none" stroke="${INK}" stroke-width="5"/>`+lb(785,895,'load',INK,28)+lb(510,945,'slip rings and brushes',MUT,26)])};
F.c6sine=(s,p,k)=>{const X=t=>160+720*t/360;let pts=[];for(let t=0;t<=360;t+=6)pts.push(`${X(t).toFixed(1)} ${(730-140*Math.sin(t*Math.PI/180)).toFixed(1)}`);
 let ic='';[0,90,180,270,360].forEach(t=>{const a=t*Math.PI/180,dx=-Math.sin(a)*28,dy=Math.cos(a)*28;ic+=ln(X(t)-dx,925-dy,X(t)+dx,925+dy,AMB,8)});
 return S6(s,k,p,[ln(120,730,910,730,MUT,4)+ln(160,570,160,890,MUT,4)+lb(140,580,'ε',INK,32,'end')+lb(910,700,'θ',INK,32)+['0','90°','180°','270°','360°'].map((t,i)=>lb(X(i*90),815,t,MUT,24)).join(''),
 `<path d="M${pts.join('L')}" stroke="${BLU}" stroke-width="6" fill="none"/>`,
 cc(X(90),590,10,RED)+lb(X(90)+16,575,'ε₀',RED,32,'start')+cc(X(270),870,10,RED)+lb(X(270)-18,885,'−ε₀',RED,32,'end')+ic])};
F.c6sector=(s,p,k)=>{const ox=250,oy=900,R=360,th=0.95,px=ox+R,py=oy,qx=ox+R*Math.cos(th),qy=oy-R*Math.sin(th);let xs='';for(const [x,y] of [[380,830],[460,780],[540,830],[470,870],[560,740],[400,760]])xs+=lb(x,y+9,'×',BLU,34);
 const zz=(x1,x2,y)=>{const n=6,d=(x2-x1)/n;let q=`${x1} ${y}`;for(let i=0;i<n;i++)q+=`L${x1+d*(i+.5)} ${y+(i%2?-18:18)}`;q+=`L${x2} ${y}`;return `<path d="M${q}" stroke="${AMB}" stroke-width="6" fill="none"/>`};
 return S6(s,k,p,[wire6([[ox,oy],[ox+R/2-60,oy]],MUT,5)+zz(ox+R/2-60,ox+R/2+60,oy)+wire6([[ox+R/2+60,oy],[px,py]],MUT,5)+arc4(ox,oy,R,0,-th,MUT,5)+wire6([[qx,qy],[ox,oy]],GRN2,7)+xs+cc(ox,oy,9,INK)+lb(ox-28,oy+10,'O',INK,34,'end')+lb(px+18,py+10,'P',INK,34,'start')+lb(qx+12,qy-14,'Q',INK,34,'start')+lb(ox+R/2,oy+54,'resistor',AMB,26),
  lb(ox+R*0.5*Math.cos(th)-30,oy-R*0.5*Math.sin(th)-12,'R',GRN2,32,'end')+arc4(ox,oy,90,0,-th,RED,6)+lb(ox+118,oy-52,'θ',RED,38),
  lb(800,700,'rod OQ rotates',AMB,28)+lb(800,770,'B into the page',BLU,28)])};