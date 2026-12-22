// Ch14 (Semiconductor Electronics) figures. Loaded after figs13.js. Pre-shift coords: x 80..940, y 470..1000 (screen y = y-225).
const S14=S3,BG14='#0F1B2D',CBF='#5aa9ff44',VBF='#8FE5A044';
const sine14=(x0,x1,yb,amp,P,fn)=>{const o=[];for(let x=x0;x<=x1;x+=3)o.push([x,yb-amp*fn(Math.sin(2*Math.PI*(x-x0)/P))]);return o};
F.c14gap=(s,p,k)=>S14(s,k,p,[ln(150,960,150,520,INK,4)+lb(150,505,'Energy',INK,24)+rc10(260,540,520,130,CBF,BLU,5)+lb(520,600,'conduction band',BLU,28)+lb(520,640,'empty at 0 K: 4N states',MUT,22)+rc10(260,780,520,150,VBF,GRN2,5)+lb(520,840,'valence band',GRN2,28)+lb(520,885,'full: 4N electrons',MUT,22),
 lb(245,680,'Ec',BLU,30,'end')+lb(245,790,'Ev',GRN2,30,'end'),
 dbl10(830,670,830,780,RED,6)+lb(850,735,'Eg',RED,32,'start')]);
F.c14band=(s,p,k)=>{const w=230,X=[90,370,650];
 const pn=(i,t)=>lb(X[i]+w/2,520,t,INK,28);
 const cb=(i,y,h)=>rc10(X[i],y,w,h,CBF,BLU,4),vb=(i,y,h)=>rc10(X[i],y,w,h,VBF,GRN2,4);
 return S14(s,k,p,[pn(0,'metal')+cb(0,570,170)+vb(0,690,190)+lb(X[0]+w/2,625,'conduction',BLU,22)+lb(X[0]+w/2,720,'overlap',RED,24)+lb(X[0]+w/2,835,'valence',GRN2,22),
 pn(1,'insulator')+cb(1,570,110)+vb(1,780,100)+lb(X[1]+w/2,632,'conduction',BLU,22)+lb(X[1]+w/2,838,'valence',GRN2,22)+dbl10(X[1]+28,682,X[1]+28,778,RED,5)+lb(X[1]+50,738,'Eg > 3 eV',RED,22,'start'),
 pn(2,'semiconductor')+cb(2,570,100)+vb(2,730,110)+lb(X[2]+w/2,600,'conduction',BLU,22)+lb(X[2]+w/2,825,'valence',GRN2,22)+lb(X[2]+w/2+20,708,'Eg < 3 eV',RED,22)+cc(X[2]+50,640,9,BLU)+cc(X[2]+110,650,9,BLU)+cc(X[2]+170,635,9,BLU)+circ4(X[2]+50,765,9,GRN2,3)+circ4(X[2]+110,775,9,GRN2,3)+circ4(X[2]+170,760,9,GRN2,3)+arrow(X[2]+22,745,X[2]+22,672,AMB,1,4)])};
F.c14lat=(s,p,k)=>{const C=[200,360,520,680,840],R=[600,740,880];let a='',b='';
 for(const y of R)for(let i=0;i<5;i++){a+=circ4(C[i],y,32,BLU,4)+lb(C[i],y+9,'+4',INK,24);}
 for(const y of R)for(let i=0;i<4;i++){const x1=C[i]+34,x2=C[i+1]-34;a+=ln(x1,y-6,x2,y-6,AMB,3)+ln(x1,y+6,x2,y+6,AMB,3);}
 for(let j=0;j<2;j++)for(let i=0;i<5;i++){const y1=R[j]+34,y2=R[j+1]-34;a+=ln(C[i]-6,y1,C[i]-6,y2,AMB,3)+ln(C[i]+6,y1,C[i]+6,y2,AMB,3);}
 b=rc10(398,722,84,36,BG14,BG14,0)+circ4(440,740,15,GRN2,4)+lb(440,690,'hole',GRN2,24)+cc(600,805,11,BLU)+lb(600,838,'free electron',BLU,20);
 return S14(s,k,p,[a,b])};
F.c14intr=(s,p,k)=>{const panel=(x,t,e)=>lb(x+165,520,t,INK,28)+rc10(x,570,330,110,CBF,BLU,4)+lb(x+165,630,'conduction band'+(e?'':' (empty)'),BLU,22)+rc10(x,780,330,120,VBF,GRN2,4)+lb(x+165,840,'valence band'+(e?'':' (full)'),GRN2,22);
 let el='';for(const dx of [60,140,220,300])el+=cc(510+dx,655,10,BLU)+circ4(510+dx,870,10,GRN2,3);
 return S14(s,k,p,[panel(100,'T = 0 K',0)+lb(265,945,'behaves like an insulator',MUT,22),panel(510,'T > 0 K',1)+el+lb(675,945,'equal numbers of electrons and holes',MUT,22)])};
F.c14ext=(s,p,k)=>{const panel=(x,t)=>lb(x+150,520,t,INK,28)+rc10(x,570,300,100,CBF,BLU,4)+lb(x+150,558,'conduction band',BLU,22)+rc10(x,810,300,100,VBF,GRN2,4)+lb(x+150,940,'valence band',GRN2,22)+lb(x-8,680,'Ec',BLU,24,'end')+lb(x-8,820,'Ev',GRN2,24,'end');
 let n='',pp='';for(const dx of [70,150,230]){n+=cc(130+dx,700,9,BLU)+arrow(130+dx,690,130+dx,655,BLU,1,3)+cc(130+dx,635,9,BLU);}
 for(const dx of [70,150,230]){pp+=circ4(530+dx,880,9,GRN2,3)+arrow(530+dx,862,530+dx,790,BLU,1,3);}
 return S14(s,k,p,[panel(130,'n-type, T > 0 K')+ln(130,700,430,700,RED,3,'10 8')+lb(440,707,'Ed',RED,24,'start')+n+lb(280,760,'donor level just below Ec',RED,20),
 panel(530,'p-type, T > 0 K')+ln(530,780,830,780,RED,3,'10 8')+lb(840,787,'Ea',RED,24,'start')+pp+lb(680,760,'acceptor level just above Ev',RED,20)])};
F.c14pn=(s,p,k)=>{let h='',e='',pls='';
 for(const [x,y] of [[170,640],[250,690],[330,640],[190,780],[300,810],[370,730]])h+=circ4(x,y,11,GRN2,3);
 for(const [x,y] of [[790,640],[710,690],[630,640],[770,780],[660,810],[590,730]])e+=cc(x,y,11,BLU);
 for(const y of [630,690,750,810]){pls+=lb(450,y+10,'−',RED,34)+lb(510,y+10,'+',RED,34);}
 return S14(s,k,p,[rc10(120,600,720,260,'none',MUT,4)+lb(250,580,'p-type',GRN2,28)+lb(710,580,'n-type',BLU,28)+h+e+arrow(190,870,400,870,AMB,1,5)+lb(300,905,'holes diffuse p → n',AMB,22)+arrow(770,870,560,870,AMB,1,5)+lb(660,905,'electrons diffuse n → p',AMB,22),
 rc10(420,600,120,260,'#ffffff18',MUT,2)+pls+arrow(530,840,430,840,GRN2,1,5)+lb(480,938,'depletion region, field E: n → p',GRN2,22),
 arrow(400,962,200,962,RED,1,5)+arrow(560,962,760,962,RED,1,5)+lb(480,992,'drift opposes diffusion: equal at equilibrium',RED,22)])};
F.c14sym=(s,p,k)=>S14(s,k,p,[ln(200,740,380,740,INK,6)+pl9([[380,680],[380,800],[500,740],[380,680]],INK,6)+ln(500,680,500,800,INK,8)+ln(500,740,700,740,INK,6)+lb(290,715,'p',GRN2,30)+lb(610,715,'n',BLU,30)+arrow(380,860,520,860,AMB,1,6)+lb(450,905,'forward current',AMB,26)]);
F.c14vi=(s,p,k)=>{const f=[];for(let t=0;t<=1.001;t+=0.02){const g=(Math.exp(6*t)-1)/(Math.exp(6)-1);f.push([500+t*340,740-230*g])}
 return S14(s,k,p,[ln(160,740,900,740,INK,4)+ln(500,500,500,980,INK,4)+lb(900,715,'V (forward)',INK,22,'end')+lb(170,715,'V (reverse)',INK,22,'start')+lb(512,515,'I (mA)',INK,22,'start')+lb(512,985,'I (μA)',INK,22,'start'),
 pl9(f,BLU,6)+ln(704,740,704,770,MUT,3)+lb(704,800,'cut-in voltage: about 0.7 V (Si)',MUT,22),
 pl9([[500,740],[480,762],[300,765],[250,768],[232,800],[222,900],[218,975]],RED,6)+lb(262,812,'reverse saturation current',MUT,20,'start')+lb(240,955,'breakdown Vbr',RED,22,'start')])};
F.c14hw=(s,p,k)=>{const P=365,x0=150,x1=880;
 return S14(s,k,p,[ln(130,620,900,620,MUT,3)+lb(x0,525,'input ac',INK,26,'start')+pl9(sine14(x0,x1,620,70,P,v=>v),BLU,6),
 ln(130,900,900,900,MUT,3)+lb(x0,785,'output across the load',INK,26,'start')+pl9(sine14(x0,x1,900,70,P,v=>Math.max(0,v)),AMB,6)])};
F.c14fw=(s,p,k)=>{const P=365,x0=150,x1=880;
 return S14(s,k,p,[ln(130,620,900,620,MUT,3)+lb(x0-20,500,'input at A',INK,26,'start')+pl9(sine14(x0,x1,620,70,P,v=>v),BLU,6)+lb(x0+P/4,538,'D1',GRN2,24)+lb(x0+3*P/4,715,'D2',RED,24)+lb(x0+5*P/4,538,'D1',GRN2,24)+lb(x0+7*P/4,715,'D2',RED,24),
 ln(130,900,900,900,MUT,3)+lb(x0,785,'output across the load',INK,26,'start')+pl9(sine14(x0,x1,900,70,P,v=>Math.abs(v)),AMB,6)])};
// circuits for Ch14 V7 (own sketches)
const dio14=(x,y)=>`<path d="M${x} ${y-36}L${x} ${y+36}L${x+80} ${y}Z" fill="none" stroke="${AMB}" stroke-width="5"/>`+ln(x+80,y-36,x+80,y+36,AMB,6);
const coil14=(x,y0,n,r)=>{let o='';for(let i=0;i<n;i++)o+=circ4(x,y0+i*2*r,r,INK,4);return o};
const res14=(x,y,w,h)=>rc10(x,y,w,h,'none',INK,5);
F.c14hwc=(s,p,k)=>S14(s,k,p,[
 coil14(170,660,4,22)+ln(170,600,170,638,MUT,4)+ln(170,836,170,900,MUT,4)+cc(170,600,9,INK)+cc(170,900,9,INK)+lb(135,612,'A',INK,30,'end')+lb(135,912,'B',INK,30,'end')+lb(215,775,'secondary',MUT,22,'start')
 +ln(170,600,330,600,MUT,4)+dio14(330,600)+lb(370,555,'D',AMB,28)+ln(410,600,760,600,MUT,4)+ln(760,600,760,690,MUT,4)+res14(735,690,50,140)+ln(760,830,760,900,MUT,4)+ln(760,900,170,900,MUT,4)+lb(810,770,'R_L',INK,30,'start')]);
F.c14fwc=(s,p,k)=>S14(s,k,p,[
 coil14(170,650,6,22)+ln(170,600,170,628,MUT,4)+ln(170,892,170,920,MUT,4)+cc(170,600,9,INK)+cc(170,920,9,INK)+cc(192,760,7,INK)+lb(135,612,'A',INK,30,'end')+lb(135,932,'B',INK,30,'end')+lb(300,742,'centre tap',MUT,22,'start')
 +ln(170,600,330,600,MUT,4)+dio14(330,600)+lb(370,555,'D₁',AMB,28)+ln(410,600,900,600,MUT,4)
 +ln(170,920,330,920,MUT,4)+dio14(330,920)+lb(370,875,'D₂',AMB,28)+ln(410,920,900,920,MUT,4)
 +ln(900,600,900,920,MUT,4)+ln(192,760,640,760,MUT,4)+res14(640,740,160,40)+ln(800,760,900,760,MUT,4)+cc(900,760,8,INK)+lb(720,722,'R_L',INK,30)]);
F.c14flt=(s,p,k)=>S14(s,k,p,[
 coil14(170,660,4,22)+ln(170,600,170,638,MUT,4)+ln(170,836,170,900,MUT,4)+cc(170,600,9,INK)+cc(170,900,9,INK)+lb(135,612,'A',INK,30,'end')+lb(135,912,'B',INK,30,'end')
 +ln(170,600,330,600,MUT,4)+dio14(330,600)+lb(370,555,'D',AMB,28)+ln(410,600,760,600,MUT,4)
 +ln(560,600,560,725,MUT,4)+ln(520,725,600,725,BLU,6)+ln(520,765,600,765,BLU,6)+ln(560,765,560,900,MUT,4)+cc(560,600,8,INK)+cc(560,900,8,INK)+lb(620,758,'C',BLU,30,'start')
 +ln(760,600,760,690,MUT,4)+res14(735,690,50,140)+ln(760,830,760,900,MUT,4)+ln(760,900,170,900,MUT,4)+lb(810,770,'R_L',INK,30,'start')]);
