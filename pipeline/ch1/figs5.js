// Ch5 (Magnetism and Matter) figures. Loaded after figs.js .. figs4.js. Pre-shift coords: x 80..940, y 470..1000 (screen y = y-225).
const S5=S3;
const dip5=(cx,cy,sc,kind,lab)=>{ // dipole-like field lines, source drawn by kind: bar | sol | elec ; N / + on the right
 const H=110*sc;let o='';
 const sets=[[10,80],[25,150],[32,230]];
 for(const [a,h] of sets){for(const sg of [-1,1]){const y0=cy+sg*a*sc,hh=h*sc,k1=0.9*hh,k2=1.3*hh;
  const p0=[cx+H,y0],p1=[cx+H+k1,y0+sg*k2],p2=[cx-H-k1,y0+sg*k2],p3=[cx-H,y0];
  o+=`<path d="M${p0}C${p1} ${p2} ${p3}" stroke="${BLU}" stroke-width="${Math.max(3,5*sc)}" fill="none" opacity=".9"/>`;
  const mx=cx,my=y0+sg*(k2*.75);o+=arrow(mx+16*sc,my,mx-16*sc,my,BLU,1,Math.max(4,6*sc));}}
 // inside lines
 if(kind=='elec'){for(const d of [-18,0,18])o+=arrow(cx+H-10,cy+d*sc,cx-H+10,cy+d*sc,BLU,1,Math.max(3,5*sc))}
 else{for(const d of [-18,0,18])o+=arrow(cx-H+10,cy+d*sc,cx+H-10,cy+d*sc,BLU,1,Math.max(3,5*sc))}
 if(kind=='bar')o+=`<rect x="${cx-H}" y="${cy-38*sc}" width="${H}" height="${76*sc}" fill="${NEG}" opacity=".9"/><rect x="${cx}" y="${cy-38*sc}" width="${H}" height="${76*sc}" fill="${RED}" opacity=".9"/>`+lb(cx-H/2,cy+13*sc,'S',INK,Math.max(26,46*sc))+lb(cx+H/2,cy+13*sc,'N',INK,Math.max(26,46*sc));
 if(kind=='sol'){o+=`<rect x="${cx-H}" y="${cy-38*sc}" width="${2*H}" height="${76*sc}" rx="8" fill="rgba(255,176,32,.10)" stroke="${AMB}" stroke-width="${Math.max(3,5*sc)}"/>`;for(let i=0;i<9;i++)o+=ln(cx-H+(i+.5)*2*H/9,cy-38*sc,cx-H+(i+.5)*2*H/9,cy+38*sc,AMB,Math.max(2,3.5*sc))}
 if(kind=='elec')o+=cc(cx+H,cy,22*sc+6,RED)+tx(cx+H,cy+9*sc+6,'+',{s:36*sc+10,f:'#0F1B2D',w:800})+cc(cx-H,cy,22*sc+6,NEG)+tx(cx-H,cy+9*sc+6,'−',{s:36*sc+10,f:'#0F1B2D',w:800});
 if(lab)o+=lb(cx,cy+235*sc+40,lab,INK,28);
 return o};
F.c5filings=(s,p,k)=>S5(s,k,p,[
 `<rect x="400" y="692" width="110" height="76" fill="${NEG}" opacity=".9"/><rect x="510" y="692" width="110" height="76" fill="${RED}" opacity=".9"/>`+lb(455,742,'S',INK,46)+lb(565,742,'N',INK,46),
 dip5(510,730,1,'none')+`<rect x="400" y="692" width="110" height="76" fill="${NEG}" opacity=".9"/><rect x="510" y="692" width="110" height="76" fill="${RED}" opacity=".9"/>`+lb(455,742,'S',INK,46)+lb(565,742,'N',INK,46)+lb(510,1060,'iron filings trace the field lines',MUT,28)]);
F.c5barregs=(s,p,k)=>S5(s,k,p,[
 dip5(510,730,1,'bar')+circ4(660,730,42,AMB,5,'10 8')+lb(660,670,'ii',AMB,36)+lb(790,740,'stronger B',AMB,26,'start'),
 circ4(800,590,42,GRN2,5,'10 8')+lb(800,530,'i',GRN2,36)+lb(800,665,'weaker B',GRN2,26)]);
F.c5fig52=(s,p,k)=>S5(s,k,p,[
 dip5(220,740,.6,'bar','(a) bar magnet'),
 dip5(520,740,.6,'sol','(b) finite solenoid'),
 dip5(820,740,.6,'elec','(c) electric dipole')]);
F.c5solax=(s,p,k)=>{let t='';for(let i=0;i<9;i++)t+=ln(240+i*30,690,240+i*30,790,AMB,7);
return S5(s,k,p,[`<rect x="230" y="690" width="260" height="100" rx="8" fill="rgba(255,176,32,.10)" stroke="${AMB}" stroke-width="5"/>`+t+ln(100,740,920,740,MUT,3,'12 8')+cc(360,740,8,INK)+lb(360,830,'centre',MUT,28)+lb(360,660,'finite solenoid, length l',AMB,30),
 cc(780,740,11,INK)+lb(780,700,'P',INK,38)+ln(360,880,780,880,GRN2,3)+arrow(500,880,780,880,GRN2,1,6)+arrow(640,880,360,880,GRN2,1,6)+lb(570,925,'r  (r much larger than l)',GRN2,30)+ln(360,850,360,910,GRN2,3)+ln(780,850,780,910,GRN2,3),
 arrow(780,740,900,740,BLU,1,9)+lb(860,700,'B',BLU,44)+lb(560,990,'B = (μ₀/4π)(2m/r³)',BLU,32)])};
F.c5needle=(s,p,k)=>{const cx=470,cy=780,th=0.9,ux=Math.cos(th),uy=-Math.sin(th);let b='';for(const y of [560,670,780,890])b+=arrow(110,y,860,y,BLU,1,5);
return S5(s,k,p,[b+lb(100,520,'uniform field B',BLU,32,'start'),
 `<path d="M${cx-110*ux} ${cy-110*uy}L${cx} ${cy}" stroke="${NEG}" stroke-width="22" stroke-linecap="round"/><path d="M${cx} ${cy}L${cx+110*ux} ${cy+110*uy}" stroke="${RED}" stroke-width="22" stroke-linecap="round"/>`+cc(cx,cy,9,INK)+lb(cx+150*ux+10,cy+150*uy-12,'N',RED,36)+lb(cx-150*ux-14,cy-150*uy+36,'S',NEG,36)+arrow(cx,cy,cx+230*ux,cy+230*uy,AMB,1,8)+lb(cx+255*ux,cy+255*uy+8,'m',AMB,42),
 arc4(cx,cy,120,-th,0,AMB,6)+lb(cx+150,cy-45,'θ',AMB,40)+lb(cx,cy+190,'restoring torque τ = m × B',AMB,30)+`<path d="M${cx+190*ux*0.95} ${cy+190*uy*0.95}C${cx+190} ${cy-250*0.2} ${cx+220} ${cy-100} ${cx+205} ${cy-40}" stroke="${GRN2}" stroke-width="5" fill="none"/>`+arrow(cx+206,cy-60,cx+200,cy-10,GRN2,1,6)])};
F.c5gauss=(s,p,k)=>S5(s,k,p,[
 dip5(250,760,.62,'elec')+ell(250,760,170,195,AMB,5,'10 8')+lb(395,590,'i',AMB,38)+lb(250,1010,'electric dipole',MUT,28),
 circ4(250+68,760,44,GRN2,5,'10 8')+lb(250+110,690,'ii',GRN2,36),
 dip5(700,760,.62,'bar')+ell(700,760,170,195,AMB,5,'10 8')+lb(845,590,'i',AMB,38)+circ4(700+68,760,48,GRN2,5,'10 8')+lb(700+110,690,'ii',GRN2,36)+lb(700,1010,'bar magnet',MUT,28)]);
F.c5flux=(s,p,k)=>{const cx=470,cy=750,rx=270,ry=170,a=-0.62,px=cx+rx*Math.cos(a),py=cy+ry*Math.sin(a),nx=Math.cos(a)/rx*1,ny=Math.sin(a)/ry,nl=Math.hypot(nx,ny),ux=nx/nl,uy=ny/nl;let b='';for(const y of [620,700,780,860]){b+=arrow(120,y,260,y,BLU,1,5)+arrow(680,y,820,y,BLU,1,5)}
return S5(s,k,p,[ell(cx,cy,rx,ry,AMB,6,'','rgba(255,176,32,.10)')+lb(cx,cy+8,'closed surface S',AMB,34)+b,
 `<g transform="translate(${px} ${py}) rotate(${Math.atan2(uy,ux)*180/Math.PI+90})"><rect x="-34" y="-12" width="68" height="24" fill="rgba(255,107,94,.5)" stroke="${RED}" stroke-width="4"/></g>`+arrow(px,py,px+110*ux,py+110*uy,RED,1,8)+lb(px+125*ux,py+125*uy-16,'ΔS',RED,40),
 lb(190,585,'B',BLU,40)])};
const barFld=(mode)=>{const cx=500,cy=740,P=[];let o='';for(const d of [-150,-90,-30,30,90,150]){const pts=[];for(let x=140;x<=860;x+=20){const e=Math.exp(-Math.pow((x-cx)/120,2));const sg=d>0?1:-1;const y=mode=='dia'?cy+d+sg*55*e:cy+d*(1-.62*e);pts.push(`${x} ${y.toFixed(1)}`)}
 o+=`<path d="M${pts.join('L')}" stroke="${BLU}" stroke-width="4" fill="none"/>`+arrow(170,cy+d,215,cy+d,BLU,1,5)}return o};
const bar5=(cx,cy,lab,col)=>`<rect x="${cx-90}" y="${cy-45}" width="180" height="90" rx="10" fill="${col}" opacity=".35" stroke="${col}" stroke-width="5"/>`+lb(cx,cy+12,lab,INK,30);
F.c5dia=(s,p,k)=>S5(s,k,p,[bar5(500,740,'diamagnetic',AMB),
 barFld('dia')]);
F.c5para=(s,p,k)=>S5(s,k,p,[bar5(500,740,'paramagnetic',GRN2),
 barFld('para')]);
const domBlock=(merged)=>{let o=`<rect x="300" y="560" width="440" height="340" rx="6" fill="rgba(124,196,255,.07)" stroke="${MUT}" stroke-width="5"/>`;
 if(!merged){o+=`<path d="M447 560L440 650L455 740L442 830L448 900" stroke="${MUT}" stroke-width="3" fill="none"/><path d="M593 560L600 640L585 735L598 820L592 900" stroke="${MUT}" stroke-width="3" fill="none"/><path d="M300 673L390 680L520 665L640 678L740 670" stroke="${MUT}" stroke-width="3" fill="none"/><path d="M300 788L400 780L510 795L650 782L740 790" stroke="${MUT}" stroke-width="3" fill="none"/>`}
 return o};
const domAr=(angs)=>{let o='';const cs=[[370,615],[520,615],[665,615],[370,730],[520,730],[665,730],[370,845],[520,845],[665,845]];cs.forEach((c,i)=>{const a=angs[i];o+=arrow(c[0]-30*Math.cos(a),c[1]+30*Math.sin(a),c[0]+30*Math.cos(a),c[1]-30*Math.sin(a),AMB,1,8)});return o};
F.c5dom1=(s,p,k)=>S5(s,k,p,[domBlock(false)+lb(520,525,'ferromagnet: many domains',MUT,30),
 domAr([0.5,3.9,2.2,5.4,1.2,3.0,4.4,0.1,2.6])]);
F.c5dom2=(s,p,k)=>S5(s,k,p,[arrow(110,730,280,730,BLU,1,10)+lb(190,690,'B₀',BLU,42)+domBlock(true)+lb(520,525,'external field applied',MUT,30),
 domAr([0,0,0,0,0,0,0,0,0])+lb(520,960,'(b) domains aligned and merged: one giant domain',AMB,28)]);
