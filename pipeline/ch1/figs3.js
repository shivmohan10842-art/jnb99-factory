// Ch3 (Current Electricity) figures. Loaded after figs.js and figs2.js. Pre-shift coords like figs2: x 80..940, y 470..960 (screen y = y-225).
const S3=(s,k,p,L)=>{L=p.n?L.slice(0,p.n):L;if(p.dy)L=L.map(b=>`<g transform="translate(0 ${p.dy})">${b}</g>`);return S2(s,k,p,L)};
const zgp=(x1,y1,x2,y2,n=6,amp=18)=>{const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,px=-uy,py=ux,l0=L*.18;let d=`M${x1} ${y1}L${x1+ux*l0} ${y1+uy*l0}`;for(let i=0;i<n;i++){const f=(i+.5)/n,m=(i%2?-1:1)*amp,bx=x1+ux*(l0+(L-2*l0)*f)+px*m,by=y1+uy*(l0+(L-2*l0)*f)+py*m;d+=`L${bx.toFixed(1)} ${by.toFixed(1)}`}return d+`L${x2-ux*l0} ${y2-uy*l0}L${x2} ${y2}`};
const zg=(x1,y1,x2,y2,col=INK,n=6,amp=18,w=5)=>`<path d="${zgp(x1,y1,x2,y2,n,amp)}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`;
const wr=(d,col=MUT,w=5)=>`<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`;
// cell symbol, horizontal, + on the left: long thin line (+) then short thick line (-). centre x,y
const cellH=(x,y,col=INK)=>ln(x-12,y-38,x-12,y+38,col,5)+ln(x+12,y-20,x+12,y+20,col,11)+tx(x-40,y-46,'+',{s:34,f:RED,w:800})+tx(x+40,y-46,'−',{s:34,f:NEG,w:800});
const cellV=(x,y,col=INK)=>ln(x-38,y-12,x+38,y-12,col,5)+ln(x-20,y+12,x+20,y+12,col,11)+tx(x+62,y-14,'+',{s:34,f:RED,w:800})+tx(x+62,y+34,'−',{s:34,f:NEG,w:800});
const dot=(x,y,col=INK,r=9)=>cc(x,y,r,col);
const edot=(x,y,r=13)=>cc(x,y,r,NEG)+tx(x,y+r*.55,'−',{s:r*1.6,f:'#0F1B2D',w:800});
const pdot=(x,y,r=13)=>cc(x,y,r,RED)+tx(x,y+r*.55,'+',{s:r*1.6,f:'#0F1B2D',w:800});
const lb=(x,y,l,col=INK,s=34,a='middle')=>tx(x,y,l,{s,f:col,w:700,a});
const hbx=(x,y,w,h,col,lab)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="none" stroke="${col}" stroke-width="4" stroke-dasharray="14 8"/>`+(lab?lb(x+w/2,y-14,lab,col,30):'');
const smooth=(P)=>{let d=`M${P[0][0]} ${P[0][1]}`;for(let i=0;i<P.length-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];d+=`C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`}return d};
// ---- V1
F.c3area=(s,p,k)=>S3(s,k,p,[
 `<rect x="470" y="560" width="26" height="360" rx="6" fill="rgba(124,196,255,.25)" stroke="${BLU}" stroke-width="4"/>`+lb(483,540,'small area, normal to the flow',BLU,32)+arrow(130,990,380,990,MUT,1,6)+lb(260,950,'forward',MUT,32),
 pdot(170,640)+pdot(250,700)+pdot(330,650)+arrow(350,690,640,690,RED,1,7)+lb(250,600,'q₊',RED,40)+tx(540,640,'net positive charge, forward',{s:28,f:RED,w:600,a:'start'}),
 edot(170,820)+edot(250,880)+edot(330,830)+arrow(350,850,640,850,NEG,1,7)+lb(250,785,'q₋',NEG,40)+tx(540,800,'net negative charge, forward',{s:28,f:NEG,w:600,a:'start'})+lb(560,950,'q = q₊ − q₋',AMB,44)]);
F.c3rand=(s,p,k)=>{let ions='';for(let i=0;i<5;i++)for(let j=0;j<3;j++)ions+=cc(190+i*160,560+j*140,16,RED)+tx(190+i*160,568+j*140,'+',{s:22,f:'#0F1B2D',w:800});
const P=[[130,540],[250,620],[330,520],[450,600],[520,690],[640,630],[700,760],[600,830],[760,860],[880,800]];
return S3(s,k,p,[ions+lb(510,500,'fixed positive ions',RED,30)+`<path d="${'M'+P.map(a=>a.join(' ')).join('L')}" stroke="${NEG}" stroke-width="5" fill="none"/>`+edot(P[0][0],P[0][1],16)+lb(130,520,'electron',NEG,28),
 [[-.4,-1],[1,-.5],[1,.8],[-.8,.9],[-1,-.1],[.1,1]].map((v,i)=>arrow(200,985,200+v[0]*80,985+v[1]*50,AMB,1,6)).join('')+tx(330,995,'directions are completely random',{s:32,f:AMB,w:700,a:'start'})])};
F.c3f31=(s,p,k)=>S3(s,k,p,[
 `<rect x="260" y="620" width="520" height="220" rx="22" fill="rgba(169,182,200,.12)" stroke="${MUT}" stroke-width="5"/>`+lb(520,700,'metallic cylinder, radius R',MUT,32)+`<rect x="215" y="600" width="26" height="260" rx="8" fill="${CARD}" stroke="${RED}" stroke-width="5"/>`+lb(225,570,'+Q',RED,40)+`<rect x="799" y="600" width="26" height="260" rx="8" fill="${CARD}" stroke="${NEG}" stroke-width="5"/>`+lb(812,570,'−Q',NEG,40)+lb(228,930,'dielectric disc',MUT,26)+lb(812,930,'dielectric disc',MUT,26),
 arrow(300,975,740,975,AMB,1,9)+lb(520,1020,'electric field E (from + to −)',AMB,34),
 edot(640,780)+edot(560,730)+edot(700,800)+arrow(610,770,330,770,NEG,1,8)+lb(520,880,'electrons move towards +Q',NEG,30)]);
F.c3f32ab=(s,p,k)=>S3(s,k,p,[
 `<rect x="150" y="580" width="260" height="110" rx="10" fill="rgba(124,196,255,.15)" stroke="${BLU}" stroke-width="5"/>`+arrow(60,635,148,635,AMB,1,7)+arrow(412,635,500,635,AMB,1,7)+lb(280,560,'length l',INK,32)+lb(280,640,'A',INK,36)+lb(110,690,'I',AMB,34)+lb(560,640,'V',BLU,38)+lb(280,740,'(a)  V = R I',MUT,32),
 `<rect x="150" y="810" width="260" height="110" rx="10" fill="rgba(124,196,255,.15)" stroke="${BLU}" stroke-width="5"/><rect x="410" y="810" width="260" height="110" rx="10" fill="rgba(124,196,255,.15)" stroke="${AMB}" stroke-width="5"/>`+arrow(60,865,148,865,AMB,1,7)+arrow(672,865,760,865,AMB,1,7)+lb(410,790,'length 2l',INK,32)+lb(280,870,'V',BLU,36)+lb(540,870,'V',BLU,36)+lb(110,920,'I',AMB,34)+lb(850,870,'2V',AMB,40)+lb(410,975,'(b)  R_C = 2V/I = 2R',MUT,32)]);
F.c3f32c=(s,p,k)=>S3(s,k,p,[
 `<rect x="190" y="580" width="480" height="280" rx="10" fill="rgba(124,196,255,.15)" stroke="${BLU}" stroke-width="5"/>`+ln(190,720,670,720,AMB,5,'14 10')+lb(430,560,'length l, area A, cut lengthwise',INK,32)+arrow(80,720,188,720,AMB,1,8)+lb(130,690,'I',AMB,36)+lb(430,660,'A/2',INK,34)+lb(430,800,'A/2',INK,34),
 arrow(672,650,790,650,AMB,1,7)+lb(850,640,'I/2',AMB,36)+arrow(672,790,790,790,AMB,1,7)+lb(850,780,'I/2',AMB,36)+lb(430,920,'each half: R₁ = V/(I/2) = 2R',AMB,34)]);
// ---- V2
F.c3f33=(s,p,k)=>{const P=[[150,860],[230,790],[300,850],[400,760],[470,820],[560,720],[650,780],[720,680],[800,720]];const P2=P.map((a,i)=>[a[0]-i*8,a[1]]);
return S3(s,k,p,[
 `<path d="M${P.map(a=>a.join(' ')).join('L')}" stroke="${BLU}" stroke-width="5" fill="none"/>`+P.slice(1,-1).map(a=>dot(a[0],a[1],INK,8)).join('')+dot(150,860,AMB,13)+lb(130,915,'A',AMB,38)+dot(800,720,AMB,13)+lb(850,715,'B',AMB,38)+lb(480,945,'full line: no field (random collisions)',BLU,30),
 `<path d="M${P2.map(a=>a.join(' ')).join('L')}" stroke="${AMB}" stroke-width="5" fill="none" stroke-dasharray="12 9"/>`+dot(P2[8][0],P2[8][1],RED,13)+lb(P2[8][0]-10,P2[8][1]-26,'B′',RED,38)+arrow(300,580,640,580,AMB,1,8)+lb(470,550,'E',AMB,40)+lb(500,990,'dotted line: field applied',AMB,30),
 arrow(792,760,P2[8][0]+6,760,RED,1,8)+lb(745,820,'drift displacement, opposite to E',RED,28)])};
F.c3f34=(s,p,k)=>S3(s,k,p,[
 `<rect x="130" y="600" width="780" height="260" rx="24" fill="rgba(169,182,200,.10)" stroke="${MUT}" stroke-width="5"/>`+ln(640,580,640,880,BLU,6)+lb(660,570,'area A',BLU,36,'start'),
 `<rect x="400" y="620" width="240" height="220" fill="rgba(255,176,32,.20)" stroke="${AMB}" stroke-width="4" stroke-dasharray="12 8"/>`+arrow(400,905,640,905,AMB,1,7)+lb(520,950,'|v_d| Δt  (cylinder of electrons)',AMB,30),
 edot(450,680)+edot(520,780)+edot(590,700)+edot(480,810)+arrow(450,730,560,730,NEG,1,7)+arrow(300,555,180,555,RED,1,8)+lb(240,525,'E',RED,40)+lb(790,740,'electrons →',NEG,28)]);
// ---- V3
F.c3f35=(s,p,k)=>{const x0=160,y0=900,cur=()=>{let d='';for(let j=0;j<=40;j++){const I=j/40,X=x0+I*700,Y=y0-(I*290+Math.pow(I,3)*80);d+=(j?'L':'M')+X.toFixed(1)+' '+Y.toFixed(1)}return d};
return S3(s,k,p,[AX(x0,y0,900,500,'I','V')+pth(`M${x0} ${y0}L${x0+700} ${y0-290}`,MUT,5,'10 10')+lb(560,870,'linear Ohm’s law',MUT,32,'start'),
 pth(cur(),BLU,8)+lb(300,640,'good conductor',BLU,34,'start')])};
F.c3f36=(s,p,k)=>{const x0=560,y0=790,fw=[],rv=[];for(let j=0;j<=40;j++){const v=j/40;fw.push([x0+v*320,y0-300*(Math.exp(3.4*v)-1)/(Math.exp(3.4)-1)])}for(let j=0;j<=30;j++){const v=j/30;rv.push([x0-v*380,y0+46*(1-Math.exp(-7*v))])}
const d=a=>'M'+a.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L');
return S3(s,k,p,[arrow(110,y0,930,y0,MUT,1,5)+arrow(x0,y0+120,x0,500,MUT,1,5)+lb(950,y0+14,'V',INK,36,'start')+lb(x0,480,'I',INK,36)+pth(d(fw),BLU,8)+lb(520,560,'forward: mA scale',BLU,30,'end')+lb(x0+170,y0+38,'0.2 V',MUT,26),
 pth(d(rv),AMB,8)+lb(300,y0+120,'reverse: μA scale',AMB,30)+lb(x0-380,y0-14,'−2 V',MUT,26)])};
F.c3f37=(s,p,k)=>{const x0=160,y0=900,P=[[160,900],[290,730],[400,640],[500,610],[600,660],[690,740],[760,745],[840,650],[905,530]];
return S3(s,k,p,[AX(x0,y0,920,480,'V','')+lb(x0-4,470,'I',INK,36)+pth(smooth(P.slice(0,4)),BLU,8)+lb(180,570,'non-linear region',BLU,30,'start'),
 pth(smooth(P.slice(3)),AMB,8)+ln(500,610,500,900,MUT,3,'8 8')+ln(760,745,760,900,MUT,3,'8 8')+lb(630,935,'negative resistance region',AMB,30)+ln(170,700,900,700,RED,3,'10 8')+[330,650,800].map(x=>dot(x,700,RED,10)).join('')+lb(120,705,'I₀',RED,30)])};
F.c3f38=(s,p,k)=>{const pan=(x,title,col,curve)=>`<rect x="${x}" y="520" width="270" height="400" rx="20" fill="${CARD}"/>`+arrow(x+30,880,x+250,880,MUT,1,4)+arrow(x+30,880,x+30,560,MUT,1,4)+lb(x+250,915,'T',INK,30)+lb(x+12,600,'ρ',INK,30)+curve(x)+lb(x+150,552,title,col,28);
const cu=x=>{let d='';for(let j=0;j<=30;j++){const u=j/30;d+=(j?'L':'M')+(x+40+u*200).toFixed(1)+' '+(868-Math.pow(u,2)*250-10*u).toFixed(1)}return pth(d,AMB,7)};
const ni=x=>pth(`M${x+40} 700L${x+240} 640`,BLU,7);
const sc_=x=>{let d='';for(let j=0;j<=30;j++){const u=.05+j/30*.95;d+=(j?'L':'M')+(x+40+j/30*200).toFixed(1)+' '+(840-120*(.18/u)*1.0).toFixed(1)}return pth(d.replace(/(\d+\.\d) (-?\d+\.\d)/,'$1 $2'),RED,7)};
return S3(s,k,p,[pan(80,'Copper',AMB,cu),pan(380,'Nichrome',BLU,ni),pan(680,'Semiconductor',RED,x=>pth(`M${x+40} 600Q${x+80} 800 ${x+240} 835`,RED,7))])};
// ---- V4
F.c3cond=(s,p,k)=>S3(s,k,p,[
 `<rect x="220" y="650" width="560" height="120" rx="22" fill="rgba(169,182,200,.12)" stroke="${MUT}" stroke-width="5"/>`+dot(220,710,AMB,13)+lb(190,810,'A',AMB,40)+dot(780,710,AMB,13)+lb(810,810,'B',AMB,40)+arrow(260,610,740,610,AMB,1,8)+lb(500,585,'current I (A to B)',AMB,34),
 lb(220,640,'V(A)',BLU,36)+lb(780,640,'V(B)',BLU,36)+lb(500,900,'V(A) > V(B)   V = V(A) − V(B) > 0',BLU,36),
 pdot(320,710,17)+arrow(350,710,660,710,RED,1,6)+lb(500,740,'',INK,10)+lb(500,975,'ΔQ = I Δt moves from A to B',RED,34)]);
F.c3f311=(s,p,k)=>S3(s,k,p,[
 wr('M240 600L240 720M240 770L240 880L800 880L800 600')+cellV(240,745)+lb(160,745,'cell',INK,34)+wr('M240 600L420 600M580 600L800 600'),
 zg(420,600,580,600,INK,6,20,6)+lb(500,655,'R',AMB,40)+[0,1,2].map(i=>`<path d="M${450+i*50} 520Q${465+i*50} 500 ${450+i*50} 480Q${435+i*50} 460 ${450+i*50} 440" stroke="${RED}" stroke-width="5" fill="none"/>`).join('')+lb(500,420,'heat',RED,34)+arrow(300,640,380,640,AMB,1,6)+lb(840,745,'I',AMB,36)]);
const beaker=()=>`<rect x="220" y="580" width="540" height="320" rx="26" fill="rgba(124,196,255,.13)" stroke="${BLU}" stroke-width="5"/>`+lb(490,940,'electrolyte',BLU,30)+`<rect x="320" y="500" width="30" height="300" rx="6" fill="${RED}"/>`+`<rect x="640" y="500" width="30" height="300" rx="6" fill="${NEG}"/>`;
F.c3f312=(s,p,k)=>S3(s,k,p,[beaker()+lb(335,480,'P (+)',RED,34)+lb(655,480,'N (−)',NEG,34),
 dot(400,720,AMB,13)+lb(400,770,'A',AMB,38)+dot(580,720,AMB,13)+lb(580,770,'B',AMB,38),
 cellH(850,640)+lb(850,740,'cell symbol',MUT,26)]);
F.c3f312r=(s,p,k)=>S3(s,k,p,[
 beaker()+lb(305,650,'P+',RED,32,'end')+lb(690,650,'N−',NEG,32,'start')+wr('M335 500L335 470L655 470L655 500')+zg(440,470,550,470,INK,5,16,5)+lb(495,425,'R',AMB,40)+arrow(360,455,420,455,AMB,1,6)+lb(450,420,'I (P to N outside)',AMB,28,'end')+dot(335,470,AMB,10)+lb(305,462,'C',AMB,34)+dot(655,470,AMB,10)+lb(690,462,'D',AMB,34),
 dot(400,720,AMB,11)+lb(400,770,'A',AMB,34)+dot(580,720,AMB,11)+lb(580,770,'B',AMB,34)+zg(420,720,560,720,INK,5,14,5)+lb(490,682,'r',RED,36)+arrow(540,820,420,820,AMB,1,7)+lb(490,865,'I (N to P inside)',AMB,28)]);
// ---- V5
F.c3f313=(s,p,k)=>S3(s,k,p,[
 hbx(190,650,280,170,BLU,'cell 1')+cellH(260,735)+zg(320,735,430,735,INK,4,16,5)+lb(260,800,'ε₁',BLU,32)+lb(375,800,'r₁',RED,32)+wr('M130 735L190 735')+dot(130,735,AMB,12)+lb(130,690,'A',AMB,38),
 hbx(540,650,280,170,AMB,'cell 2')+cellH(610,735)+zg(670,735,780,735,INK,4,16,5)+lb(610,800,'ε₂',AMB,32)+lb(725,800,'r₂',RED,32)+wr('M470 735L540 735M820 735L880 735')+dot(505,735,AMB,12)+lb(505,690,'B',AMB,38)+dot(880,735,AMB,12)+lb(880,690,'C',AMB,38),
 `<path d="M130 880L130 910L880 910L880 880" stroke="${INK}" stroke-width="4" fill="none"/>`+lb(505,955,'one equivalent cell:  ε_eq , r_eq',INK,34)+arrow(840,860,170,860,AMB,1,6)+lb(505,850,'I',AMB,36)]);
F.c3f314=(s,p,k)=>S3(s,k,p,[
 wr('M200 620L330 620M430 620L520 620')+cellH(380,620)+zg(520,620,660,620,INK,4,14,5)+wr('M660 620L760 620')+lb(380,560,'ε₁',BLU,32)+lb(590,570,'r₁',RED,32)+arrow(330,670,250,670,AMB,1,6)+lb(285,710,'I₁',AMB,34),
 wr('M200 860L330 860M430 860L520 860')+cellH(380,860)+zg(520,860,660,860,INK,4,14,5)+wr('M660 860L760 860')+lb(380,800,'ε₂',AMB,32)+lb(590,810,'r₂',RED,32)+arrow(330,910,250,910,AMB,1,6)+lb(285,950,'I₂',AMB,34),
 wr('M200 620L200 860M760 620L760 860M200 740L110 740M760 740L850 740')+dot(200,740,AMB,12)+lb(235,745,'B₁',AMB,34,'start')+dot(760,740,AMB,12)+lb(720,745,'B₂',AMB,34,'end')+arrow(200,740,115,740,AMB,1,7)+lb(150,700,'I',AMB,36)+lb(100,780,'A',AMB,34)+lb(860,780,'C',AMB,34)]);
F.c3f315=(s,p,k)=>S3(s,k,p,[
 arrow(110,640,440,640,BLU,1,8)+arrow(520,600,840,520,RED,1,8)+arrow(520,680,840,760,RED,1,8)+dot(480,640,AMB,16)+lb(480,700,'a',AMB,38)+lb(260,600,'I₃ in',BLU,36)+lb(790,490,'I₁ out',RED,36)+lb(790,805,'I₂ out',RED,36),
 ln(110,900,860,900,MUT,5)+dot(480,900,AMB,14)+lb(480,945,'h',AMB,38)+arrow(150,900,440,900,BLU,1,7)+arrow(520,900,820,900,BLU,1,7)+lb(290,865,'I₁ in',BLU,32)+lb(680,865,'I₁ out',BLU,32),
 lb(480,990,'at a:  I₃ = I₁ + I₂',AMB,38)]);
// ---- V6
F.c3f318=(s,p,k)=>{const A=[260,660],B=[500,520],C=[740,660],D=[500,800];
return S3(s,k,p,[
 zg(A[0],A[1],B[0],B[1],INK,5,15,5)+zg(B[0],B[1],C[0],C[1],INK,5,15,5)+zg(A[0],A[1],D[0],D[1],INK,5,15,5)+zg(D[0],D[1],C[0],C[1],INK,5,15,5)+[A,B,C,D].map(q=>dot(q[0],q[1],AMB,13)).join('')+lb(A[0]-40,A[1]+10,'A',AMB,40)+lb(B[0],B[1]-30,'B',AMB,40)+lb(C[0]+40,C[1]+10,'C',AMB,40)+lb(D[0],D[1]+50,'D',AMB,40)+lb(340,570,'R₂',BLU,36)+lb(660,570,'R₄',BLU,36)+lb(340,770,'R₁',BLU,36)+lb(660,770,'R₃',BLU,36),
 wr(`M${A[0]} ${A[1]}L130 ${A[1]}L130 920L490 920M530 920L870 920L870 ${C[1]}L${C[0]} ${C[1]}`)+cellH(510,920)+lb(510,970,'battery arm A–C',AMB,30),
 wr(`M${B[0]} ${B[1]}L${B[0]} 625M${B[0]} 695L${D[0]} ${D[1]}`)+`<circle cx="500" cy="660" r="36" fill="${CARD}" stroke="${INK}" stroke-width="5"/>`+lb(500,672,'G',INK,38)+lb(545,505,'galvanometer arm B–D',BLU,28,'start')])};
