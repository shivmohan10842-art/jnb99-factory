// Ch8 (Electromagnetic Waves) figures. Loaded after figs7.js. Pre-shift coords: x 80..940, y 470..1000 (screen y = y-225).
const S8=S3;
const plates8=(x1,x2,y1,y2,col=BLU)=>ln(x1,y1,x1,y2,col,10)+ln(x2,y1,x2,y2,col,10);
// Fig 8.1(a): capacitor in a circuit, loop of radius r around the wire, point P on the loop
F.c8cap=(s,p,k)=>{const y=730,lx=330;
 return S8(s,k,p,[wire7([[130,y],[560,y]],MUT,6)+wire7([[640,y],[900,y]],MUT,6)+plates8(560,640,640,820)+lb(600,610,'C',BLU,38)+lb(600,860,'capacitor',BLU,26),
  arrow(160,y-30,300,y-30,RED,1,7)+lb(230,y-48,'i(t)',RED,34),
  ell(lx,y,44,118,GRN2,6)+cc(lx,y-118,10,GRN2)+lb(lx+16,y-134,'P',GRN2,34,'start')+ln(lx,y,lx,y-118,GRN2,4,'8 8')+lb(lx-16,y-52,'r',GRN2,32,'end')+lb(lx,y+170,'loop of radius r',GRN2,26)])};
// Fig 8.1(b)(c): pot shaped surface between the plates, its mouth is the loop
F.c8pot=(s,p,k)=>{const y=730,lx=300;
 return S8(s,k,p,[wire7([[130,y],[560,y]],MUT,6)+wire7([[640,y],[900,y]],MUT,6)+plates8(560,640,640,820)+ell(lx,y,44,118,GRN2,6)+lb(lx,y+152,'loop',GRN2,26),
  `<path d="M${lx} ${y-118}C${lx+170} ${y-168} 580 ${y-130} 600 ${y-70}L600 ${y+70}C580 ${y+130} ${lx+170} ${y+168} ${lx} ${y+118}" stroke="${AMB}" stroke-width="6" fill="none" stroke-dasharray="14 8"/>`+lb(450,y-196,'pot shaped surface',AMB,28),
  lb(700,y+110,'bottom of the pot:',INK,26,'start')+lb(700,y+146,'between the plates',INK,26,'start')+lb(450,y+196,'no current passes through the surface',RED,28)])};
// Fig 8.2: E between the plates, B around the axis; cross section
F.c8fld=(s,p,k)=>{const y=730;
 return S8(s,k,p,[plates8(160,300,600,860)+arrow(180,660,280,660,AMB,1,8)+arrow(180,730,280,730,AMB,1,8)+arrow(180,800,280,800,AMB,1,8)+lb(230,570,'E',AMB,34)+lb(230,900,'(a)',MUT,28),
  ell(230,y,40,125,BLU,6)+arrow(230,y-125,250,y-125,BLU,1,6)+cc(230,y-125,9,BLU)+lb(262,y-132,'M',BLU,32,'start')+lb(110,y-60,'B',BLU,34,'end'),
  circ4(700,y,120,BLU,6)+arrow(700,y-120,740,y-120,BLU,1,6)+arrow(700,y+120,660,y+120,BLU,1,6)+circ4(700,y,12,AMB,5)+cc(700,y,5,AMB)+lb(700,y+62,'E (out of page)',AMB,24)+lb(700,y-150,'B',BLU,34)+lb(700,900,'(b) cross section',MUT,28)])};
// Fig 8.3: plane em wave along z, E_x along x (vertical), B_y along y (oblique)
F.c8wave=(s,p,k)=>{const ox=170,oy=770,w=730,aE=130,aB=130,dx=-0.55,dy=0.5;const pts=(a,f)=>{const q=[];for(let j=0;j<=100;j++){const t=4*Math.PI*j/100,sv=Math.sin(t);q.push(`${(ox+w*j/100+f*dx*a*sv).toFixed(1)} ${(oy-(f?-1:1)*a*sv*(f?dy:1)).toFixed(1)}`)}return `<path d="M${q.join('L')}" stroke-width="7" fill="none"/>`};
 const E=pts(aE,0).replace('<path','<path stroke="'+AMB+'"'),B=pts(aB,1).replace('<path','<path stroke="'+BLU+'"');
 return S8(s,k,p,[arrow(ox-10,oy,ox+w+40,oy,MUT,1,5)+lb(ox+w+54,oy+10,'z',INK,36,'start')+arrow(ox,oy,ox,oy-190,MUT,1,5)+lb(ox+18,oy-190,'x',INK,34,'start')+arrow(ox,oy,ox-110,oy+88,MUT,1,5)+lb(ox-118,oy+112,'y',INK,34,'end'),
  E+lb(ox+w/8-26,oy-aE-14,'E_x',AMB,36),
  B+lb(ox+3*w/8-92,oy+aB*dy+54,'B_y',BLU,36),
  arrow(500,540,740,540,GRN2,1,8)+lb(620,512,'direction of propagation',GRN2,28)])};
// Fig 8.4: the electromagnetic spectrum as a bar (wavelength ranges of Table 8.1)
F.c8spec=(s,p,k)=>{const x0=100,sw=120,y0=640,h=100;const nm=[['Radio'],['Micro-','wave'],['Infra-','red'],['Visible'],['Ultra-','violet'],['X-','rays'],['Gamma','rays']];
 const cols=['#5B6B8C','#3F8FC9','#D9534F','','#8C5CC8','#4B6FD6','#B7A8F0'];const rg=['> 0.1 m','0.1 m to 1 mm','1 mm to 700 nm','700 to 400 nm','400 to 1 nm','1 nm to 10⁻³ nm','< 10⁻³ nm'];
 let bar='',names='',rng='';const vis=['#9B5DE5','#4361EE','#4CC9F0','#80ED99','#F9E04B','#F8961E','#E63946'];
 nm.forEach((n,i)=>{const x=x0+sw*i;
  if(i===3){vis.forEach((c,j)=>{bar+=`<rect x="${x+j*sw/7}" y="${y0}" width="${sw/7+0.6}" height="${h}" fill="${c}" opacity=".85"/>`})}
  else bar+=`<rect x="${x}" y="${y0}" width="${sw}" height="${h}" fill="${cols[i]}" opacity=".85"/>`;
  bar+=`<rect x="${x}" y="${y0}" width="${sw}" height="${h}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2"/>`;
  n.forEach((t,j)=>{names+=lb(x+sw/2,y0+(n.length===1?h/2+11:h/2-4+j*30),t,i===3?'#0F1B2D':INK,24)});
  rng+=lb(x+sw/2,y0+h+(i%2?92:46),rg[i],MUT,20)+ln(x+sw/2,y0+h+4,x+sw/2,y0+h+(i%2?66:20),MUT,2)});
 return S8(s,k,p,[bar,names,rng,arrow(x0,y0-50,x0+7*sw,y0-50,GRN2,1,8)+lb(x0+3.5*sw,y0-72,'wavelength decreases, frequency increases',GRN2,28)])};
