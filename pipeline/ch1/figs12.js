// Ch12 (Atoms) figures. Loaded after figs11.js. Pre-shift coords: x 80..940, y 470..1000 (screen y = y-225).
const S12=S3;
const nuc12=(x,y,r=16)=>cc(x,y,r,RED)+lb(x,y+7,'+',INK,24);
F.c12plum=(s,p,k)=>{let pl='',el='';const pts=[[-100,-80],[0,-110],[100,-80],[-135,0],[-40,-20],[70,-10],[135,20],[-100,85],[0,100],[100,90],[-40,55],[50,65]];
 for(const q of pts)pl+=lb(460+q[0],715+q[1],'+',RED,34);
 for(const q of [[-70,-55],[60,-45],[-90,35],[20,30],[85,55],[-20,-85]])el+=cc(460+q[0],715+q[1],11,BLU);
 return S12(s,k,p,[circ4(460,715,175,MUT,6)+lb(460,505,"Thomson's model",INK,30),pl+lb(460,925,'uniform positive charge',RED,28),el+lb(740,640,'electrons',BLU,28)])};
F.c12scat=(s,p,k)=>S12(s,k,p,[rc10(110,700,80,60,'#0000',MUT,4)+lb(150,690,'source',AMB,24)+rc10(210,640,24,70,MUT,MUT,2)+rc10(210,760,24,70,MUT,MUT,2)+lb(222,870,'lead bricks',MUT,24)+arrow(234,730,500,730,AMB,1,7)+lb(370,705,'α beam',AMB,26),
 ln(520,620,520,840,AMB,12)+lb(520,885,'gold foil',AMB,26)+ra9(520,730,700,600,BLU,5)+ra9(520,730,720,780,BLU,5),
 ln(520,730,740,960,MUT,3,'8 6')+`<g transform="rotate(46 520 730)">`+rc10(700,715,50,30,GRN2,GRN2,2)+ln(750,730,820,730,GRN2,9)+`</g>`+lb(735,975,'ZnS screen + microscope',GRN2,24)+arc4(520,730,200,0,0.8,MUT,3)+lb(660,845,'θ',INK,30)]);
F.c12imp=(s,p,k)=>{const bez=(x0,y0,cx,cy,x1,y1)=>{const o=[];for(let t=0;t<=1.001;t+=0.04)o.push([(1-t)*(1-t)*x0+2*(1-t)*t*cx+t*t*x1,(1-t)*(1-t)*y0+2*(1-t)*t*cy+t*t*y1]);return o};
 return S12(s,k,p,[nuc12(560,730)+lb(560,780,'nucleus',RED,24)+ln(100,730,520,730,AMB,3,'8 6')+ln(100,640,900,640,AMB,3,'8 6')+ln(100,540,900,540,AMB,3,'8 6')+lb(110,525,'α particles',AMB,24,'start'),
  dbl10(180,540,180,730,GRN2,4)+lb(215,640,'b',GRN2,36)+lb(260,985,'impact parameter b: perpendicular distance from the nucleus',GRN2,24,'start'),
  pl9(bez(100,640,560,640,860,470),BLU,7)+pl9(bez(100,540,600,540,900,470),GRN2,7)+pl9([[100,730],[500,730]],RED,7)+pl9([[500,730],[300,760],[100,785]],RED,7)+lb(880,520,'small θ',GRN2,24,'end')+lb(880,455,'',INK,1)])};
F.c12orb=(s,p,k)=>S12(s,k,p,[circ4(460,740,190,MUT,5)+nuc12(460,740),cc(460,550,13,BLU)+arrow(460,550,640,550,GRN2,1,7)+lb(655,545,'v',GRN2,34,'start'),arrow(460,550,460,715,RED,1,7)+lb(500,650,'F',RED,36,'start')+lb(460,985,'attraction supplies the centripetal force',MUT,24)]);
F.c12spiral=(s,p,k)=>{const pts=[];for(let t=0;t<=1.0001;t+=0.01){const a=t*6*Math.PI,r=200*(1-t)+12;pts.push([460+r*Math.cos(a),740+r*Math.sin(a)])}
 return S12(s,k,p,[nuc12(460,740)+circ4(460,740,200,MUT,4,'10 8')+lb(460,985,'starting orbit',MUT,24),pl9(pts,BLU,5)+lb(460,520,'electron spirals in',BLU,28),arrow(670,640,740,600,AMB,1,5)+arrow(250,830,180,870,AMB,1,5)+lb(840,585,'radiation',AMB,26)+lb(240,905,'radiation',AMB,26,'end')])};
const lev12=(E,x0=200,x1=560,lab=true)=>{const y=E=>940-(E+13.6)/13.6*420;return {y}};
F.c12lev=(s,p,k)=>{const Y={1:940,2:700,3:620,4:575,5:545,9:515},EN={1:'−13.6 eV',2:'−3.40 eV',3:'−1.51 eV',4:'−0.85 eV',5:'−0.54 eV',9:'0 eV'},NM={1:'n=1',2:'n=2',3:'n=3',4:'n=4',5:'n=5',9:'n=∞'},L=(n,c=INK)=>ln(200,Y[n],620,Y[n],c,5)+lb(180,Y[n]+8,NM[n],c,24,'end')+lb(640,Y[n]+8,EN[n],c,24,'start');
 return S12(s,k,p,[ln(120,500,120,960,INK,4)+lb(110,485,'E',INK,24,'start')+L(1)+L(2),L(3)+L(4,MUT)+L(5,MUT)+L(9,MUT),arrow(400,Y[1]-5,400,Y[9]+8,RED,1,7)+lb(440,800,'ionisation: 13.6 eV',RED,26,'start')+lb(300,492,'free electron: continuum above 0 eV',GRN2,24,'start')])};
F.c12lev2=(s,p,k)=>{const Y={1:900,2:720,3:600},L=(n)=>ln(250,Y[n],650,Y[n],INK,5)+lb(230,Y[n]+9,'n='+n,INK,28,'end');
 let w=[];for(let i=0;i<=20;i++)w.push([450+i*12,690+14*Math.sin(i*1.2)]);
 return S12(s,k,p,[L(1)+L(2)+L(3),arrow(400,Y[3]+6,400,Y[2]-6,RED,1,8)+lb(380,660,'3 → 2',RED,28,'end'),pl9(w,BLU,5)+lb(690,668,'photon  hν = E₃ − E₂',BLU,26,'start')])};
F.c12stand=(s,p,k)=>{const pts=[];for(let i=0;i<=400;i++){const a=i/400*2*Math.PI,r=170+26*Math.sin(4*a);pts.push([460+r*Math.cos(a),740+r*Math.sin(a)])}
 return S12(s,k,p,[nuc12(460,740)+circ4(460,740,170,MUT,4,'10 8')+lb(460,985,'orbit of radius r',MUT,24),pl9(pts,BLU,6),lb(460,520,'2πrₙ = 4λ  (n = 4)',INK,30)])};
