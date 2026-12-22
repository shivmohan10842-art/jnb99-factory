// Ch10 (Wave Optics) figures. Loaded after figs9.js. Pre-shift coords: x 80..940, y 470..1000 (screen y = y-225).
const S10=S3;
const BX10=[80,482,940,992];
const rc10=(x,y,w,h,fill='none',col=MUT,sw=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${col}" stroke-width="${sw}"/>`;
const dbl10=(x1,y1,x2,y2,col=MUT,w=4)=>arrow(x1,y1,x2,y2,col,1,w)+arrow(x2,y2,x1,y1,col,1,w);
const ang10=(p,q)=>Math.atan2(q[1]-p[1],q[0]-p[0]);
// circle (or arc a0..a1) clipped to the figure box
const cir10=(cx,cy,r,col=MUT,w=3,d,a0=0,a1=2*Math.PI,box=BX10)=>{let o='',seg=[];const N=Math.max(60,Math.ceil(r/3));const flush=()=>{if(seg.length>1)o+=pl9(seg,col,w,d);seg=[]};
 for(let j=0;j<=N;j++){const a=a0+(a1-a0)*j/N,x=cx+r*Math.cos(a),y=cy+r*Math.sin(a);if(x>=box[0]&&x<=box[2]&&y>=box[1]&&y<=box[3])seg.push([x,y]);else flush()}flush();return o};
// ---------- video 1 ----------
F.c10stone=(s,p,k)=>{const x=510,y=730;return S10(s,k,p,[cc(x,y,11,AMB)+lb(x,y+250,'point of impact (centre)',AMB,26),
 circ4(x,y,70,BLU,6)+circ4(x,y,140,BLU,6)+circ4(x,y,210,BLU,6)+lb(x,y-232,'wavefronts (circles)',BLU,30),
 arrow(x+150,y-150,x+232,y-232,GRN2,1,7)+lb(x,y+290,'energy flows perpendicular to the wavefront',GRN2,26)])};
F.c10sphpl=(s,p,k)=>{const x=300,y=720,bx=[80,482,540,992];let c='';for(const r of [55,105,155,205])c+=cir10(x,y,r,BLU,5,'',0,2*Math.PI,bx);
 let pl='';for(const xx of [640,700,760,820])pl+=ln(xx,590,xx,890,BLU,6);
 return S10(s,k,p,[cc(x,y,11,AMB)+c+lb(x,975,'spherical wave',BLU,30),pl+arrow(580,740,900,740,GRN2,1,6)+lb(730,970,'plane wave',BLU,30)])};
const huyParts10=()=>{const O=[130,740],R=330,w=120;const P=a=>[O[0]+R*Math.cos(a),O[1]+R*Math.sin(a)];const d2r=Math.PI/180;
 let f=cc(O[0],O[1],9,AMB)+lb(O[0]-6,O[1]+46,'O',AMB,32)+arc4(O[0],O[1],R,-34*d2r,34*d2r,INK,7)+lb(P(-34*d2r)[0]+10,P(-34*d2r)[1]-18,'F1',INK,30,'start')+lb(P(34*d2r)[0]+10,P(34*d2r)[1]+36,'F2',INK,30,'start');
 let wv='';for(const a of [-30,-15,0,15,30]){const q=P(a*d2r);wv+=cir10(q[0],q[1],w,MUT,3,'8 6')+cc(q[0],q[1],6,AMB)}
 const q0=P(0);wv+=arrow(q0[0],q0[1],q0[0]+w,q0[1],RED,1,5)+lb(q0[0]+w/2,q0[1]-14,'vt',RED,30);
 const G=arc4(O[0],O[1],R+w,-30*d2r,30*d2r,BLU,8)+lb(P(-30*d2r)[0]+w+14,P(-30*d2r)[1]-6,'G1',BLU,30,'start')+lb(P(30*d2r)[0]+w+14,P(30*d2r)[1]+26,'G2',BLU,30,'start');
 const D=cir10(O[0],O[1],R-w,RED,6,'12 8',-30*d2r,30*d2r)+lb(O[0]+R-w-12,O[1]-100,'D1D2',RED,30,'end')+lb(500,1000,'D1D2: the backwave, not present',RED,26);
 return {f,wv,G,D}};
F.c10huy=(s,p,k)=>{const h=huyParts10();return S10(s,k,p,[h.f,h.wv,h.G])};
F.c10back=(s,p,k)=>{const h=huyParts10();return S10(s,k,p,[h.f+h.wv,h.G,h.D])};
F.c10plane=(s,p,k)=>{let w='';for(const y of [560,650,740,830,920])w+=cir10(420,y,180,MUT,3,'8 6');let rs='';for(const y of [605,695,785,875])rs+=arrow(420,y,600,y,GRN2,1,6);
 return S10(s,k,p,[ln(420,520,420,960,INK,8)+lb(420,500,'F1',INK,30)+lb(420,1000,'F2',INK,30),w,ln(600,520,600,960,BLU,8)+lb(600,500,'G1',BLU,30)+lb(600,1000,'G2',BLU,30),rs+lb(750,745,'rays: perpendicular',GRN2,28)+lb(750,780,'to the wavefronts',GRN2,28)])};
// ---------- video 2 / 3 : wavefront constructions ----------
const wfr10=(ratio,iDeg,AC,Y0,kind,Ax=300)=>{const i=iDeg*Math.PI/180,A=[Ax,Y0],C=[Ax+AC,Y0],L=AC*Math.sin(i),d=[Math.sin(i),Math.cos(i)];let B,E,r,lay=[];
 B=[C[0]-L*d[0],Y0-L*d[1]];
 if(kind=='refl'){E=[A[0]+L*d[0],Y0-L*d[1]];r=i}else{const sr=ratio*Math.sin(i);r=Math.asin(sr);E=[A[0]+L*ratio*Math.sin(r),Y0+L*ratio*Math.cos(r)]}
 const surf=kind=='refl'?ln(150,Y0,880,Y0,INK,8)+[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(j=>ln(160+j*50,Y0,150+j*50,Y0+24,MUT,3)).join('')+lb(150,Y0-18,'M',INK,32)+lb(880,Y0-18,'N',INK,32):ln(150,Y0,880,Y0,INK,8)+lb(150,Y0-18,'P',INK,32)+lb(880,Y0-18,"P′",INK,32)+lb(870,Y0+((kind=='dense')?150:150),'medium 2',MUT,30,'end')+lb(870,540,'medium 1',MUT,30,'end');
 lay.push(surf+cc(A[0],A[1],9,AMB)+lb(A[0]-26,Y0+44,'A',AMB,32)+cc(C[0],C[1],9,AMB)+lb(C[0]+30,Y0+44,'C',AMB,32));
 const mid=[(B[0]+C[0])/2,(B[1]+C[1])/2];
 lay.push(ln(A[0],A[1],B[0],B[1],AMB,8)+lb(B[0]-24,B[1]-10,'B',AMB,32)+dsh9(B[0],B[1],C[0],C[1],GRN2,4)+lb(mid[0]+36,mid[1]-12,kind=='refl'?'vt':'v1 t',GRN2,30)+arc4(A[0],A[1],75,ang10(A,B),0,GRN2,5)+lb(A[0]+98*Math.cos(ang10(A,B)/2),A[1]+98*Math.sin(ang10(A,B)/2)+10,'i',GRN2,34));
 if(kind=='refl'){lay.push(cir10(A[0],A[1],L,MUT,3,'8 6',-Math.PI,0)+ln(A[0],A[1],E[0],E[1],BLU,5)+cc(E[0],E[1],8,BLU)+lb(E[0]-10,E[1]-18,'E',BLU,32,'end')+lb((A[0]+E[0])/2-34,(A[1]+E[1])/2+8,'vt',BLU,30,'end'));
  lay.push(ln(C[0],C[1],E[0],E[1],BLU,8)+arc4(C[0],C[1],75,ang10(C,E),-Math.PI,BLU,5)+lb(C[0]+80*Math.cos((ang10(C,E)-Math.PI)/2)-20,C[1]+80*Math.sin((ang10(C,E)-Math.PI)/2)+10,'r',BLU,34))}
 else{lay.push(cir10(A[0],A[1],L*ratio,MUT,3,'8 6',0,Math.PI)+ln(A[0],A[1],E[0],E[1],BLU,5)+cc(E[0],E[1],8,BLU)+lb(E[0]-16,E[1]+34,'E',BLU,32)+lb((A[0]+E[0])/2-40,(A[1]+E[1])/2+22,'v2 t',BLU,30,'end'));
  lay.push(ln(C[0],C[1],E[0],E[1],BLU,8)+arc4(C[0],C[1],75,ang10(C,E),Math.PI,BLU,5)+lb(C[0]+100*Math.cos((ang10(C,E)+Math.PI)/2),C[1]+100*Math.sin((ang10(C,E)+Math.PI)/2)+10,'r',BLU,34))}
 return lay};
F.c10wr=(s,p,k)=>S10(s,k,p,wfr10(0.65,50,400,780,'dense'));
F.c10wrr=(s,p,k)=>S10(s,k,p,wfr10(1.5,28,340,780,'rare',380));
F.c10wfl=(s,p,k)=>S10(s,k,p,wfr10(1,40,420,800,'refl'));
F.c10wprism=(s,p,k)=>{const pr=`<path d="M470 520L470 960L590 960Z" fill="rgba(110,150,230,.16)" stroke="${BLU}" stroke-width="6"/>`;
 return S10(s,k,p,[pr+lb(560,975,'thin prism',MUT,26)+lb(500,505,'apex',MUT,26),
 ln(230,500,230,980,AMB,7)+ln(320,500,320,980,AMB,7)+arrow(150,740,430,740,GRN2,1,6)+lb(275,975,'incoming plane wavefronts',AMB,24),
 ln(790,520,710,960,BLU,7)+ln(870,534,790,974,BLU,7)+arrow(660,640,760,664,GRN2,1,6)+lb(780,500,'emerging wavefront is tilted',BLU,26)+lb(790,975,'lower part delayed',BLU,24)])};
F.c10wlens=(s,p,k)=>{const F0=[780,740];let ar='';for(const r of [300,200,110])ar+=arc4(F0[0],F0[1],r,Math.PI-0.55,Math.PI+0.55,BLU,7);
 return S10(s,k,p,[lensC9(420,740,230)+ln(110,740,900,740,MUT,3)+cc(F0[0],F0[1],9,AMB)+lb(F0[0]+12,F0[1]+52,'F (focus)',AMB,30,'middle'),
 ln(180,520,180,960,AMB,7)+ln(260,520,260,960,AMB,7)+arrow(110,740,160,740,GRN2,1,6)+lb(220,985,'plane wavefronts',AMB,24),
 ar+lb(700,520,'centre is delayed most:',BLU,26)+lb(700,552,'wavefront becomes spherical',BLU,26)])};
F.c10wmir=(s,p,k)=>{const px=840,R=520,Fx=px-R/2;let ar='';for(const r of [180,110,45])ar+=arc4(Fx,740,r,-0.65,0.65,BLU,7);
 return S10(s,k,p,[mir9(px,740,R,1,210)+ln(110,740,900,740,MUT,3)+cc(Fx,740,9,AMB)+lb(Fx-6,740+52,'F',AMB,32),
 ln(170,520,170,960,AMB,7)+ln(260,520,260,960,AMB,7)+arrow(110,640,150,640,GRN2,1,6)+lb(215,985,'plane wavefronts',AMB,24),
 ar+lb(560,520,'spherical wavefronts',BLU,26)+lb(560,552,'converging to F',BLU,26)])};
F.c10eqt=(s,p,k)=>{const O=[190,740],I=[850,740];return S10(s,k,p,[lensC9(520,740,200)+cc(O[0],O[1],10,AMB)+lb(O[0],O[1]+50,'object point',AMB,28)+cc(I[0],I[1],10,AMB)+lb(I[0],I[1]+50,'image point',AMB,28),
 ra9(O[0],O[1],I[0],I[1],AMB,7)+lb(520,880,'central ray: shorter path, more time in thick glass',AMB,26),
 ra9(O[0],O[1],520,620,BLU,6)+ra9(520,620,I[0],I[1],BLU,6)+lb(520,560,'edge ray: longer path, less time in glass',BLU,26)+lb(520,940,'same total time along every ray',GRN2,30)])};
// ---------- video 4 : two sources ----------
const twoSrc10=(ptc,label)=>{const S1=[190,640],S2=[190,840],lam=70;let cr='',tr='';for(let j=1;j<=7;j++){cr+=cir10(S1[0],S1[1],j*lam,AMB,3,'',-1.5,1.5)+cir10(S2[0],S2[1],j*lam,BLU,3,'',-1.5,1.5);tr+=cir10(S1[0],S1[1],(j-.5)*lam,'rgba(255,200,120,.45)',2.5,'7 6',-1.5,1.5)+cir10(S2[0],S2[1],(j-.5)*lam,'rgba(130,170,255,.45)',2.5,'7 6',-1.5,1.5)}
 const src=cc(S1[0],S1[1],11,AMB)+lb(S1[0]-26,S1[1]+10,'S1',AMB,30,'end')+cc(S2[0],S2[1],11,BLU)+lb(S2[0]-26,S2[1]+10,'S2',BLU,30,'end')+dbl10(110,S1[1],110,S2[1],MUT,4)+lb(100,740+10,'d',MUT,30,'end');
 const lay=[src,cr,tr];
 if(ptc)lay.push(ln(S1[0],S1[1],ptc[0],ptc[1],GRN2,4)+ln(S2[0],S2[1],ptc[0],ptc[1],GRN2,4)+cc(ptc[0],ptc[1],11,RED)+lb(ptc[0]+16,ptc[1]-16,label[0],RED,34,'start')+lb(510,1020,label[1],RED,30));
 return lay};
F.c10two=(s,p,k)=>S10(s,k,p,twoSrc10());
F.c10twoP=(s,p,k)=>S10(s,k,p,twoSrc10([620,740],['P','S1P = S2P']));
F.c10twoQ=(s,p,k)=>S10(s,k,p,twoSrc10([377,544],['Q','S2Q − S1Q = 2λ']));
F.c10twoR=(s,p,k)=>S10(s,k,p,twoSrc10([289,939],['R','path difference 2.5λ']));
const cosFig10=(avg)=>{const x0=510,y0=900,sc=100/Math.PI,H=340;let pts=[];for(let j=0;j<=240;j++){const ph=-4*Math.PI+8*Math.PI*j/240;pts.push([x0+ph*sc,y0-H*Math.cos(ph/2)**2])}
 let ticks='';for(let m=-4;m<=4;m++){ticks+=ln(x0+m*100,y0-8,x0+m*100,y0+8,MUT,3)+lb(x0+m*100,y0+44,m==0?'0':(m==1?'π':m==-1?'−π':(m+'π')),MUT,26)}
 const ax=ln(110,y0,910,y0,MUT,4)+ln(x0,y0,x0,500,MUT,4)+lb(920,y0+10,'φ',INK,34,'start')+lb(x0-16,520,'I',INK,34,'end')+ticks+lb(x0-14,y0-H+8,'4I₀',AMB,28,'end')+lb(x0-14,y0+8,'0',MUT,24,'end');
 let mk='';for(const m of [-4,-2,0,2,4])mk+=cc(x0+m*100,y0-H,9,AMB);for(const m of [-3,-1,1,3])mk+=cc(x0+m*100,y0,9,RED);
 return [ax,pl9(pts,BLU,7),avg?ln(110,y0-H/2,910,y0-H/2,RED,5,'12 9')+lb(900,y0-H/2-14,'2I₀ (incoherent, averaged)',RED,26,'end'):mk+lb(x0+200,y0-H-22,'maxima 4I₀',AMB,26)]};
F.c10cos2=(s,p,k)=>S10(s,k,p,cosFig10(false));
F.c10cosav=(s,p,k)=>S10(s,k,p,cosFig10(true));
// ---------- video 5 : Young ----------
F.c10lamps=(s,p,k)=>{const lamp=(y,c)=>cc(150,y,30,c)+[0,1,2,3,4,5].map(j=>{const a=j*Math.PI/3;return ln(150+42*Math.cos(a),y+42*Math.sin(a),150+62*Math.cos(a),y+62*Math.sin(a),c,4)}).join('');
 return S10(s,k,p,[lamp(640,AMB)+lamp(840,AMB)+lb(150,950,'two sodium lamps',AMB,28)+lb(150,540,'independent',AMB,26),
 ln(430,480,430,610,INK,10)+ln(430,670,430,810,INK,10)+ln(430,870,430,990,INK,10)+cc(430,640,8,AMB)+lb(455,630,'S1',INK,30,'start')+cc(430,840,8,AMB)+lb(455,830,'S2',INK,30,'start')+arrow(200,640,420,640,AMB,1,5)+arrow(200,840,420,840,AMB,1,5),
 ln(850,500,850,980,INK,8)+rc10(850,590,50,300,'rgba(255,190,90,.7)','none',0)+lb(780,570,'no fringes:',AMB,26,'end')+lb(780,602,'uniform patch',AMB,26,'end')])};
F.c10young=(s,p,k)=>{let w1='',w2='';for(const r of [60,110,160])w1+=cir10(290,740,r,MUT,3,'',-1.2,1.2);for(const r of [60,100,140,180,220,260,300])w2+=cir10(510,690,r,AMB,3,'',-1.1,1.1)+cir10(510,790,r,BLU,3,'',-1.1,1.1);
 let bars='';for(let j=0;j<10;j++)bars+=rc10(880,520+j*46,34,46,j%2?'rgba(20,20,30,.9)':'rgba(255,200,100,.95)','none',0);
 return S10(s,k,p,[cc(110,740,18,AMB)+lb(110,800,'source',AMB,26)+ln(290,480,290,716,INK,10)+ln(290,764,290,990,INK,10)+lb(262,700,'S',INK,32,'end')+cc(290,740,6,AMB)+w1,
 ln(510,480,510,672,INK,10)+ln(510,708,510,772,INK,10)+ln(510,808,510,990,INK,10)+lb(480,682,'S1',AMB,30,'end')+lb(480,800,'S2',BLU,30,'end'),w2,
 ln(860,480,860,990,INK,8)+bars+lb(840,470,'G',INK,28,'end')+lb(840,1000,'G′',INK,28,'end')])};
F.c10ygeo=(s,p,k)=>{const S1=[200,700],S2=[200,800],O=[800,750],P=[800,560];return S10(s,k,p,[cc(S1[0],S1[1],10,AMB)+lb(S1[0]-24,S1[1]+8,'S1',AMB,30,'end')+cc(S2[0],S2[1],10,BLU)+lb(S2[0]-24,S2[1]+8,'S2',BLU,30,'end')+dbl10(110,S1[1],110,S2[1],MUT,4)+lb(94,757,'d',MUT,30,'end'),
 ln(800,490,800,990,INK,7)+dsh9(200,750,800,750,MUT,3)+cc(O[0],O[1],9,GRN2)+lb(O[0]+24,O[1]+44,'O',GRN2,30)+dbl10(200,900,800,900,GRN2,5)+lb(500,950,'D',GRN2,34),
 cc(P[0],P[1],10,RED)+lb(P[0]+22,P[1]-14,'P',RED,32,'start')+dbl10(870,P[1],870,O[1],RED,5)+lb(890,655,'x',RED,34,'start'),
 ln(S1[0],S1[1],P[0],P[1],AMB,4)+ln(S2[0],S2[1],P[0],P[1],BLU,4)+lb(500,590,'S1P',AMB,26)+lb(560,720,'S2P',BLU,26)])};
F.c10fringe=(s,p,k)=>{const sp=130,x0=510;let bars='',mk='',gp='';for(let n=-3;n<=3;n++){bars+=rc10(x0+n*sp-34,600,68,170,'rgba(255,200,100,.95)','none',0)}
 for(let n=0;n<=3;n++)mk+=ln(x0+n*sp,780,x0+n*sp,820,MUT,3)+lb(x0+n*sp,860,'x'+n,MUT,28);
 gp=dbl10(x0+sp,900,x0+2*sp,900,GRN2,5)+lb(x0+1.5*sp,950,'λD / d',GRN2,32)+dbl10(x0,900,x0+sp,900,GRN2,5)+lb(x0+.5*sp,950,'λD / d',GRN2,32);
 return S10(s,k,p,[rc10(110,590,800,190,'rgba(15,15,25,.9)',MUT,2)+bars+lb(110,570,'screen',MUT,26,'start'),mk,gp])};
// ---------- video 6 : diffraction ----------
F.c10shadow=(s,p,k)=>{let r='';for(const y of [790,850,910,970])r+=arrow(130,y,330,y,AMB,1,6)+ln(330,y,790,y,AMB,3);let br='';for(let j=0;j<5;j++)br+=rc10(870,692-j*0+0,0,0);
 let fr='';for(let j=0;j<6;j++)fr+=rc10(850,690+j*14,40,14,j%2?'rgba(255,200,100,'+(0.35+0.1*j)+')':'rgba(20,20,30,.9)','none',0);
 return S10(s,k,p,[rc10(330,480,70,300,'rgba(90,100,130,.9)',MUT,4)+lb(365,470,'opaque block',MUT,26)+r,
 ln(820,480,820,990,INK,8)+rc10(850,774,40,216,'rgba(255,200,100,.95)','none',0)+lb(790,640,'shadow',MUT,26,'end')+lb(790,950,'bright',AMB,26,'end'),
 fr+lb(790,740,'dark and bright bands',RED,26,'end')+lb(790,772,'near the shadow edge',RED,26,'end')])};
const sdiff10=(second)=>{const x0=510,y0=900,u=130,H=360;let pts=[];for(let j=0;j<=300;j++){const t=-3.5+7*j/300,v=Math.abs(t)<1e-6?1:(Math.sin(Math.PI*t)/(Math.PI*t))**2;pts.push([x0+t*u,y0-H*v])}
 let tk='';for(let m=-3;m<=3;m++){tk+=ln(x0+m*u,y0-8,x0+m*u,y0+8,MUT,3);if(m!=0)tk+=lb(x0+m*u,y0+44,(m==1?'λ/a':m==-1?'−λ/a':m+'λ/a'),MUT,24)}
 const ax=ln(110,y0,910,y0,MUT,4)+ln(x0,y0,x0,500,MUT,4)+lb(915,y0+10,'θ',INK,34,'start')+lb(x0-14,520,'I',INK,34,'end')+tk;
 let a3='';if(second){for(const m of [-2.5,-1.5,1.5,2.5])a3+=ln(x0+m*u,y0,x0+m*u,y0-120,GRN2,3,'8 6')+cc(x0+m*u,y0-120,0.1,GRN2);for(const m of [-3,-2,-1,1,2,3])a3+=cc(x0+m*u,y0,9,RED);a3+=lb(x0+1.5*u,y0-135,'(n+½)λ/a',GRN2,24)+lb(x0+2.5*u,y0-135,'(n+½)λ/a',GRN2,24)+lb(x0+u*1.1,y0-60,'zeros',RED,24)}
 else a3=lb(x0+10,y0-H-18,'central maximum',AMB,28)+lb(x0+2*u,y0-70,'weaker maxima',BLU,26);
 return [ax,pl9(pts,BLU,7),a3]};
F.c10sdiff=(s,p,k)=>S10(s,k,p,sdiff10(false));
F.c10sdiff2=(s,p,k)=>S10(s,k,p,sdiff10(true));
F.c10slit=(s,p,k)=>{const L=[240,670],N=[240,810],M=[240,740],C=[820,740],P=[820,560];let rs='';for(const y of [690,740,790])rs+=arrow(100,y,230,y,AMB,1,5);
 return S10(s,k,p,[ln(240,482,240,670,INK,12)+ln(240,810,240,992,INK,12)+rs+cc(L[0],L[1],8,AMB)+lb(214,L[1]-8,'L',AMB,30,'end')+cc(N[0],N[1],8,AMB)+lb(214,N[1]+30,'N',AMB,30,'end')+cc(M[0],M[1],8,AMB)+lb(214,M[1]+8,'M',AMB,30,'end')+dbl10(300,L[1],300,N[1],GRN2,4)+lb(318,745,'a',GRN2,32,'start'),
 ln(820,482,820,992,INK,8)+dsh9(M[0],M[1],C[0],C[1],MUT,3)+cc(C[0],C[1],9,GRN2)+lb(C[0]+22,C[1]+10,'C',GRN2,32,'start'),
 ln(L[0],L[1],P[0],P[1],BLU,3)+ln(M[0],M[1],P[0],P[1],BLU,5)+ln(N[0],N[1],P[0],P[1],BLU,3)+cc(P[0],P[1],10,RED)+lb(P[0]+22,P[1]-6,'P',RED,32,'start')+arc4(M[0],M[1],130,ang10(M,P),0,GRN2,5)+lb(M[0]+160,M[1]-22,'θ',GRN2,34)])};
// ---------- video 7 : polarisation ----------
F.c10string=(s,p,k)=>{const x0=150,y0=740,A=120,lam=400;let pts=[];for(let x=x0;x<=900;x+=5)pts.push([x,y0-A*Math.sin(2*Math.PI*(x-x0)/lam)]);
 return S10(s,k,p,[ln(110,y0,920,y0,MUT,3)+lb(930,y0+10,'x',INK,34,'start')+ln(x0,540,x0,940,MUT,3)+lb(x0+14,550,'y',INK,34,'start'),pl9(pts,BLU,7),
 dbl10(x0+lam/4+4,y0,x0+lam/4+4,y0-A,GRN2,5)+lb(x0+lam/4+24,y0-A/2+10,'a',GRN2,32,'start')+dbl10(x0+lam/4,y0+A+40,x0+lam/4+lam,y0+A+40,RED,5)+lb(x0+lam*0.75,y0+A+86,'λ',RED,34)+arrow(560,950,860,950,AMB,1,7)+lb(710,985,'propagation (+x)',AMB,28)])};
F.c10pol=(s,p,k)=>{const th=35*Math.PI/180;let un='';for(const a of [0,45,90,135]){const r=a*Math.PI/180;un+=dbl10(260-45*Math.cos(r),740-45*Math.sin(r),260+45*Math.cos(r),740+45*Math.sin(r),AMB,4)}
 const pol=(x)=>rc10(x-12,560,24,360,'rgba(110,150,230,.2)',BLU,4);
 return S10(s,k,p,[cc(120,740,30,AMB)+lb(120,810,'lamp',AMB,26)+un+lb(260,850,'unpolarised',AMB,26),
 pol(400)+dbl10(400,640,400,840,GRN2,5)+lb(400,950,'first polaroid',BLU,26)+dbl10(530,650,530,830,BLU,6)+lb(530,880,'polarised',BLU,26),
 pol(680)+ln(680-110*Math.sin(th),740+110*Math.cos(th),680+110*Math.sin(th),740-110*Math.cos(th),GRN2,5)+dsh9(680,740,680,640,MUT,3)+arc4(680,740,90,-Math.PI/2,-Math.PI/2+th,GRN2,5)+lb(722,650,'θ',GRN2,32)+lb(680,950,'second polaroid',BLU,26)+dbl10(830-50*Math.sin(th),740+50*Math.cos(th),830+50*Math.sin(th),740-50*Math.cos(th),RED,6)+lb(830,860,'E cos θ',RED,28)])};
