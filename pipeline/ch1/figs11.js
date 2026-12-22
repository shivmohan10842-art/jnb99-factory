// Ch11 (Dual Nature) figures. Loaded after figs10.js. Pre-shift coords: x 80..940, y 470..1000 (screen y = y-225).
const S11=S3;
const tube11=()=>`<rect x="140" y="600" width="700" height="190" rx="60" fill="none" stroke="${MUT}" stroke-width="5"/>`+ln(230,640,230,750,INK,14)+lb(230,590,'cathode (−)',INK,28)+ln(750,640,750,750,INK,14)+lb(750,590,'anode (+)',INK,28)+ln(230,750,230,880,INK,4)+ln(750,750,750,880,INK,4)+ln(230,880,750,880,INK,4)+rc10(440,855,100,50,'#0000',INK,4)+lb(490,940,'high voltage',MUT,28);
F.c11tube=(s,p,k)=>S11(s,k,p,[tube11(),[0,1,2].map(i=>arrow(260,665+i*40,720,665+i*40,BLU,1,6)).join('')+lb(490,775,'cathode rays',BLU,28),lb(935,845,'glass glows',GRN2,26,'end')+ln(840,640,840,750,GRN2,8)]);
F.c11tubeEB=(s,p,k)=>{let cr='';for(let i=0;i<6;i++){const x=400+i*40;cr+=lb(x,740,'×',AMB,30)}
 return S11(s,k,p,[tube11()+arrow(260,695,720,695,BLU,1,6),ln(400,640,600,640,RED,8)+ln(400,750,600,750,RED,8)+lb(500,620,'+',RED,26)+lb(500,785,'−',RED,26)+arrow(640,650,640,740,RED,1,6)+lb(672,735,'E',RED,34),cr+lb(500,835,'B into the page ×',AMB,26)])};
const app11=()=>`<rect x="150" y="610" width="620" height="180" rx="50" fill="none" stroke="${MUT}" stroke-width="5"/>`+ln(300,660,300,750,INK,14)+lb(335,715,'C',INK,32)+ln(640,660,640,750,INK,14)+lb(605,715,'A',INK,32)+lb(690,585,'evacuated tube',MUT,26);
F.c11app=(s,p,k)=>S11(s,k,p,[app11(),
 cc(150,525,16,AMB)+lb(150,492,'light source S',AMB,26)+arrow(160,540,290,665,AMB,1,6)+arrow(160,538,290,725,AMB,1,6)+ln(215,610,290,610,GRN2,12)+lb(330,590,'quartz window W',GRN2,24,'start'),
 ln(300,750,300,900,INK,4)+ln(640,750,640,900,INK,4)+ln(300,900,640,900,INK,4)+rc10(440,875,60,50,'#0000',INK,4)+lb(470,960,'battery',MUT,24)+cc(370,900,28,'#0000','stroke="'+INK+'" stroke-width="4"')+lb(370,860,'V',INK,26)+cc(580,900,28,'#0000','stroke="'+INK+'" stroke-width="4"')+lb(580,860,'µA',INK,26)]);
const ax11=(xl,yl,ox=120,oy=900,xe=900,ye=520)=>arrow(ox,oy,xe,oy,INK,1,6)+arrow(ox,oy,ox,ye,INK,1,6)+lb(xe-10,oy+44,xl,INK,28,'end')+lb(ox+10,ye-14,yl,INK,28,'start');
F.c11iint=(s,p,k)=>S11(s,k,p,[ax11('intensity of light','photocurrent'),ln(120,900,800,580,BLU,8)+lb(560,590,'straight line through the origin',BLU,26)]);
const cur11=(xs,P,col,w=7)=>{const X0=620,Y0=900,yz=Y0-0.45*(Y0-P),pts=[];for(let x=xs;x<X0;x+=10){const u=(x-xs)/(X0-xs);pts.push([x,Y0-(Y0-yz)*Math.pow(u,1.5)])}
 pts.push([X0,yz]);for(let x=X0+10;x<=900;x+=10)pts.push([x,P+(yz-P)*Math.exp(-(x-X0)/90)]);return pl9(pts,col,w)};
const ivax11=()=>arrow(100,900,920,900,INK,1,6)+arrow(620,940,620,520,INK,1,6)+lb(920,940,'potential of A',INK,26,'end')+lb(640,515,'photocurrent',INK,26,'start')+lb(620,940,'0',INK,26);
F.c11iv=(s,p,k)=>S11(s,k,p,[ivax11(),cur11(620,640,BLU),dsh9(620,640,900,640,GRN2,4)+lb(760,615,'saturation current',GRN2,26),
 cur11(300,640,BLU)+ln(300,890,300,910,RED,6)+lb(300,860,'−V₀',RED,32)]);
F.c11i3=(s,p,k)=>S11(s,k,p,[ivax11()+cur11(300,780,BLU,6)+lb(880,770,'I₁',BLU,28),cur11(300,670,GRN2,6)+lb(880,660,'I₂',GRN2,28),cur11(300,560,AMB,6)+lb(880,550,'I₃',AMB,28)+ln(300,890,300,910,RED,6)+lb(300,860,'−V₀ (same)',RED,30)]);
F.c11vnu3=(s,p,k)=>S11(s,k,p,[ivax11()+cur11(380,640,BLU,6)+ln(380,890,380,910,RED,6)+lb(380,940,'−V₀₁',RED,26)+lb(140,560,'ν₁ (lowest)',BLU,28,'start'),cur11(260,640,GRN2,6)+ln(260,890,260,910,RED,6)+lb(260,940,'−V₀₂',RED,26)+lb(140,600,'ν₂',GRN2,28,'start'),cur11(140,640,AMB,6)+ln(140,890,140,910,RED,6)+lb(140,940,'−V₀₃',RED,26,'start')+lb(140,640,'ν₃ (highest)',AMB,28,'start')]);
const vn11=(slope)=>{const ox=180,oy=900,x0=420,x1=860,y1=560;let a=arrow(ox,oy,920,oy,INK,1,6)+arrow(ox,oy,ox,520,INK,1,6)+lb(920,945,'frequency ν',INK,28,'end')+lb(ox+10,505,'V₀',INK,30,'start'); 
 return {a,x0,oy,x1,y1,ox}};
F.c11v0nu=(s,p,k)=>{const g=vn11();return S11(s,k,p,[g.a,ln(g.x0,g.oy,g.x1,g.y1,BLU,8),cc(g.x0,g.oy,10,RED)+lb(g.x0,g.oy+46,'ν₀',RED,34)+lb(560,600,'straight line',BLU,26,'start')])};
F.c11v0nu2=(s,p,k)=>{const g=vn11();return S11(s,k,p,[g.a,ln(g.x0,g.oy,g.x1,g.y1,BLU,8)+lb(g.x1-10,g.y1-14,'slope = h/e',BLU,28,'end'),cc(g.x0,g.oy,10,RED)+lb(g.x0,g.oy+46,'ν₀',RED,34)+ln(640,g.oy-171,640,g.oy,GRN2,4,'8 6')+ln(g.x0+(640-g.x0)*0+0,g.oy,640,g.oy,GRN2,4,'8 6')+lb(670,g.oy-90,'slope triangle',GRN2,24,'start')])};
