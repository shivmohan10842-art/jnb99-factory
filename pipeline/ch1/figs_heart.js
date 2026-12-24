// Heart figures (own schematic drawings). Pre-shift coords: x 80..940, y 470..1060 (screen y = y-170). Loaded after figs_bio.js.
const RED2='#FF6B6B',BLUE2='#7CC8FF';
const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const frac=x=>x-Math.floor(x);
const polyPt=(P,u)=>{let L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const d=u*L[L.length-1];let i=1;while(i<P.length-1&&L[i]<d)i++;const f=(d-L[i-1])/(L[i]-L[i-1]||1);return[P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f]};
const polyPart=(P,f)=>{if(f<=0)return'';let L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const d=f*L[L.length-1];let s='M'+P[0][0]+' '+P[0][1];for(let i=1;i<P.length;i++){if(L[i]<=d)s+='L'+P[i][0]+' '+P[i][1];else{const g_=(d-L[i-1])/(L[i]-L[i-1]);s+='L'+(P[i-1][0]+(P[i][0]-P[i-1][0])*g_).toFixed(1)+' '+(P[i-1][1]+(P[i][1]-P[i-1][1])*g_).toFixed(1);break}}return s};
const HR={RA:[250,530,250,160],LA:[510,530,260,160],RV:[250,710,230,235],LV:[540,710,240,235]};
const PTH={fillR:[[300,510],[300,560],[330,640],[370,700],[370,780],[365,880]],fillL:[[730,510],[730,560],[690,640],[650,700],[650,780],[660,880]],
 ejR:[[365,880],[330,840],[290,825],[250,825],[170,825],[170,600]],ejL:[[660,880],[700,840],[740,825],[780,825],[860,825],[860,600]]};
const NOD={SAN:[285,560],AVN:[462,678],bun:[[462,678],[470,700],[500,722],[508,760]],lb:[[508,760],[560,830],[600,920]],rb:[[508,760],[455,830],[420,920]],
 pk:[[[600,920],[700,900],[765,800]],[[600,920],[640,860],[700,780]],[[420,920],[330,900],[262,800]],[[420,920],[360,850],[300,780]]]};
const tube=(d,col)=>`<path d="${d}" stroke="${WHT}" stroke-width="46" opacity=".55" fill="none"/><path d="${d}" stroke="#000" stroke-width="36" fill="none"/><path d="${d}" stroke="${col}" stroke-width="36" opacity=".25" fill="none"/>`;
const valveAV=(cx,open,col)=>{const o=sm(open);const tL=[lerp(cx-4,cx-48,o),lerp(714,744,o)],tR=[lerp(cx+4,cx+48,o),lerp(714,744,o)];return `<path d="M${cx-32} 700L${tL[0].toFixed(1)} ${tL[1].toFixed(1)}M${cx+32} 700L${tR[0].toFixed(1)} ${tR[1].toFixed(1)}" stroke="${col}" stroke-width="9" stroke-linecap="round" fill="none"/>`};
const valveSL=(x,dir,open,col)=>{const o=sm(open);const tx_=x+dir*lerp(-12,44,o);const ty1=lerp(824,806,o),ty2=lerp(826,844,o);return `<path d="M${x} 795L${tx_.toFixed(1)} ${ty1.toFixed(1)}M${x} 855L${tx_.toFixed(1)} ${ty2.toFixed(1)}" stroke="${col}" stroke-width="9" stroke-linecap="round" fill="none"/>`};
// o: {a,v,av,sl,col(bool),lab(bool),hi:{key:strength},flow:[{p,u0,u1,sp,w,c}],nod:{...},vcol:{tri,mit,sl}}
const heart=(o)=>{const hi=o.hi||{};const blink=k=>hi[k]?(.55+.45*Math.sin(t*7)):0;
 const colR=o.col?BLUE2:'#A9B7C4',colL=o.col?RED2:'#A9B7C4';
 let s=tube('M300 510V540',colR)+tube('M730 510V540',colL)+tube('M250 825H170V590',colR)+tube('M780 825H860V590',colL);
 const ch=(k,col,wall,cn,lab)=>{const[x,y,w,h]=HR[k];const sq=1-.34*cn;const iw=(w-14)*sq,ih=(h-14)*sq;const hl=hi[k]||hi.walls?blink(k)||blink('walls'):0;
  const wc=cn>.05?YEL:(hl>0?YEL:WHT);const ww=wall+4*cn+(hl>0?5*hl:0);
  return `<rect x="${(x+w/2-iw/2).toFixed(1)}" y="${(y+h/2-ih/2).toFixed(1)}" width="${iw.toFixed(1)}" height="${ih.toFixed(1)}" rx="${(Math.min(iw,ih)*.28).toFixed(1)}" fill="${col}" opacity=".30"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${k[1]=='A'?44:58}" fill="none" stroke="${wc}" stroke-width="${ww.toFixed(1)}"/>`+(lab?`<text x="${x+w/2}" y="${y+h/2-6}" font-size="44" fill="${WHT}" text-anchor="middle" style="font-family:Handlee">${lab[0]}</text><text x="${x+w/2}" y="${y+h/2+44}" font-size="44" fill="${WHT}" text-anchor="middle" style="font-family:Handlee">${lab[1]}</text>`:'')};
 s+=ch('RA',colR,5,o.a||0,o.lab?['right','atrium']:null)+ch('LA',colL,5,o.a||0,o.lab?['left','atrium']:null)+ch('RV',colR,9,o.v||0,o.lab?['right','ventricle']:null)+ch('LV',colL,14,o.v||0,o.lab?['left','ventricle']:null);
 // septa and AV septum
 const sb=blink('isep'),vb=blink('vsep'),ab=blink('avsep');
 s+=`<path d="M505 536V684" stroke="${sb>0?YEL:WHT}" stroke-width="${6+4*sb}" fill="none"/>`;
 s+=`<rect x="480" y="716" width="60" height="224" fill="${vb>0?YEL:WHT}" opacity="${(.2+.5*vb).toFixed(2)}"/>`;
 s+=`<rect x="250" y="690" width="230" height="20" fill="${ab>0?YEL:WHT}" opacity="${(.22+.5*ab).toFixed(2)}"/><rect x="510" y="690" width="270" height="20" fill="${ab>0?YEL:WHT}" opacity="${(.22+.5*ab).toFixed(2)}"/>`;
 // openings (mask walls)
 s+=`<rect x="338" y="682" width="64" height="36" fill="#000"/><rect x="618" y="682" width="64" height="36" fill="#000"/><rect x="238" y="792" width="26" height="66" fill="#000"/><rect x="766" y="792" width="26" height="66" fill="#000"/>`;
 s+=`<rect x="338" y="682" width="64" height="36" fill="${colR}" opacity=".18"/><rect x="618" y="682" width="64" height="36" fill="${colL}" opacity=".18"/>`;
 // valves
 const vc=o.vcol||{};const bt=blink('tri'),bm=blink('mit'),bs=blink('sl');
 s+=valveAV(370,o.av==null?1:o.av,bt>0?YEL:(vc.tri||GRN))+valveAV(650,o.av==null?1:o.av,bm>0?YEL:(vc.mit||SKY))+valveSL(250,-1,o.sl||0,bs>0?YEL:(vc.sl||PNK))+valveSL(780,1,o.sl||0,bs>0?YEL:(vc.sl||PNK));
 if(bt>0)s+=`<circle cx="370" cy="715" r="${(46+8*bt).toFixed(0)}" fill="none" stroke="${YEL}" stroke-width="5" opacity="${bt.toFixed(2)}"/>`;
 if(bm>0)s+=`<circle cx="650" cy="715" r="${(46+8*bm).toFixed(0)}" fill="none" stroke="${YEL}" stroke-width="5" opacity="${bm.toFixed(2)}"/>`;
 if(bs>0)s+=`<circle cx="250" cy="825" r="${(46+8*bs).toFixed(0)}" fill="none" stroke="${YEL}" stroke-width="5" opacity="${bs.toFixed(2)}"/><circle cx="780" cy="825" r="${(46+8*bs).toFixed(0)}" fill="none" stroke="${YEL}" stroke-width="5" opacity="${bs.toFixed(2)}"/>`;
 if(o.vl)s+=tx(300,498,'vena cava',{s:44,f:BLUE2})+tx(730,498,'pulmonary veins',{s:44,f:RED2})+tx(170,572,'to lungs',{s:44,f:BLUE2})+tx(860,572,'to body',{s:44,f:RED2});
 // blood particles
 (o.flow||[]).forEach(f=>{if(f.w<=.02)return;for(let i=0;i<7;i++){const ph=frac(t*f.sp+i/7),u=f.u0+(f.u1-f.u0)*ph,pt=polyPt(PTH[f.p],u),edge=Math.min(1,ph*8,(1-ph)*8);s+=cc(pt[0].toFixed(1),pt[1].toFixed(1),9,f.p.slice(-1)=='R'?BLUE2:RED2,`opacity="${(f.w*edge*.95).toFixed(2)}"`)}});
 // nodal system
 const n=o.nod;if(n){const dotc=(p,r,on)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${YEL}" opacity="${(.45+.55*on).toFixed(2)}"/>`;
  if(n.san)s+=dotc(NOD.SAN,16+10*(n.sanGlow||0),n.sanGlow||0)+(n.sanGlow>0?`<circle cx="${NOD.SAN[0]}" cy="${NOD.SAN[1]}" r="${30+60*n.sanGlow2}" fill="none" stroke="${YEL}" stroke-width="5" opacity="${(1-n.sanGlow2).toFixed(2)}"/>`:'');
  if(n.avn)s+=dotc(NOD.AVN,14,n.avnOn||0);
  if(n.bun){s+=`<path d="${polyPart(NOD.bun,n.bun)}" stroke="${YEL}" stroke-width="8" fill="none" stroke-linecap="round"/>`}
  if(n.br){s+=`<path d="${polyPart(NOD.lb,n.br)}" stroke="${YEL}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="${polyPart(NOD.rb,n.br)}" stroke="${YEL}" stroke-width="7" fill="none" stroke-linecap="round"/>`}
  if(n.pk){NOD.pk.forEach(p=>s+=`<path d="${polyPart(p,n.pk)}" stroke="${YEL}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>`)}
  if(n.spark!=null){const seq=[NOD.SAN,NOD.AVN].concat(NOD.bun.slice(1)).concat(NOD.rb.slice(1));const pt=polyPt(seq,n.spark);s+=`<circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="15" fill="#fff"/><circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="26" fill="none" stroke="${YEL}" stroke-width="5"/>`}}
 return s};
const callout=(txt,col=YEL,y=1000)=>tx(510,y,txt,{s:44,f:col});
// ---- state of one cardiac cycle at phase p (0..1)
const cyc=p=>{const a=p<.25?0:p<.30?sm((p-.25)/.05):p<.37?1:p<.43?1-sm((p-.37)/.06):0;
 const v=p<.44?0:p<.52?sm((p-.44)/.08):p<.62?1:p<.72?1-sm((p-.62)/.10):0;
 const av=p<.45?1:p<.47?1-sm((p-.45)/.02):p<.78?0:p<.80?sm((p-.78)/.02):1;
 const sl=p<.50?0:p<.52?sm((p-.50)/.02):p<.63?1:p<.65?1-sm((p-.63)/.02):0;
 let stage='Joint diastole';if(p>=.25&&p<.38)stage='Atrial systole';else if(p>=.38&&p<.44)stage='Impulse reaches the ventricles';else if(p>=.44&&p<.63)stage='Ventricular systole';else if(p>=.63&&p<.80)stage='Ventricular diastole';
 let fl=[];
 if(p<.25||p>=.78)fl.push({p:'fillR',u0:0,u1:1,sp:.35,w:1},{p:'fillL',u0:0,u1:1,sp:.35,w:1});
 else if(p<.40)fl.push({p:'fillR',u0:.4,u1:1,sp:.8,w:1},{p:'fillL',u0:.4,u1:1,sp:.8,w:1});
 else if(p>=.45)fl.push({p:'fillR',u0:0,u1:.52,sp:.3,w:.8},{p:'fillL',u0:0,u1:.52,sp:.3,w:.8});
 if(p>=.51&&p<.64)fl.push({p:'ejR',u0:0,u1:1,sp:.55,w:1},{p:'ejL',u0:0,u1:1,sp:.55,w:1});
 return{a,v,av,sl,stage,fl,spark:(p>=.38&&p<.44)?(p-.38)/.06:null,san:(p>=.25&&p<.29)?1-(p-.25)/.04:0}};
const chip=(x,y,txt,on)=>`<rect x="${x-170}" y="${y-44}" width="340" height="64" rx="30" fill="none" stroke="${on?GRN:PNK}" stroke-width="5"/>`+tx(x,y,txt,{s:44,f:on?GRN:PNK});
const cycFig=(p,extra)=>{const c_=cyc(p);let s=heart(Object.assign({vl:1,a:c_.a,v:c_.v,av:c_.av,sl:c_.sl,col:1,flow:c_.fl,nod:{san:1,sanGlow:c_.san,sanGlow2:c_.san>0?1-c_.san:1,spark:c_.spark,avn:1,avnOn:c_.spark!=null&&c_.spark>.3?1:0}},extra||{}));return[s,c_]};
// ---- S1: heart pulse + beat counter
F.hrtS1=(s,p,k)=>{const t0=at(s,k),t1=at(s,k+1),P_=60/72;const u=Math.max(0,t-t0),sc_=1+.13*Math.exp(-Math.pow((frac(u/P_)-.1)/.07,2))+.09*Math.exp(-Math.pow((frac(u/P_)-.33)/.07,2));
 const hp='M0 -30C0 -85 -95 -85 -95 -20C-95 35 -35 65 0 105C35 65 95 35 95 -20C95 -85 0 -85 0 -30Z';
 let o=g(t0,`<g transform="translate(510 700) scale(${(1.35*sc_).toFixed(3)})"><path d="${hp}" fill="rgba(255,77,109,.35)" stroke="${PNK}" stroke-width="7"/></g>`);
 o+=g(t0+.5,tx(510,980,'beats so far: '+Math.floor(u/P_),{s:44,f:DIM}));
 o+=g(t1,tx(510,545,'72 × 60 × 24 ≈ 1,03,680 beats a day',{s:44,f:YEL}));
 return o};
// ---- S2: where is the heart
F.hrtLoc=(s,p,k)=>{const t0=at(s,k),t1=at(s,k+1),t2=at(s,k+2);const hp='M0 -30C0 -85 -95 -85 -95 -20C-95 35 -35 65 0 105C35 65 95 35 95 -20C95 -85 0 -85 0 -30Z';
 let o=g(t0,`<ellipse cx="250" cy="720" rx="135" ry="205" fill="rgba(169,183,196,.10)" stroke="${DIM}" stroke-width="6"/><ellipse cx="770" cy="720" rx="135" ry="205" fill="rgba(169,183,196,.10)" stroke="${DIM}" stroke-width="6"/>`+tx(250,990,'right lung',{s:44,f:DIM})+tx(770,990,'left lung',{s:44,f:DIM})+`<g transform="translate(520 740) rotate(-18) scale(.95)"><path d="${hp}" fill="rgba(255,77,109,.35)" stroke="${PNK}" stroke-width="7"/></g>`+tx(510,560,'thoracic cavity',{s:44,f:SKY}));
 o+=g(t1,`<ellipse cx="520" cy="750" rx="150" ry="170" fill="none" stroke="${YEL}" stroke-width="5" stroke-dasharray="14 10"/>`+tx(510,990-0,'',{s:44}));
 if(t>=t1&&t<t2)o+=tx(510,1050,'about the size of a clenched fist',{s:44,f:YEL});
 o+=g(t2,`<ellipse cx="520" cy="750" rx="172" ry="196" fill="none" stroke="${GRN}" stroke-width="5"/>`+tx(510,1050,'pericardium + pericardial fluid',{s:44,f:GRN}));
 return o};
// ---- S3: chambers
F.hrtS3=(s,p,k)=>{const T=i=>at(s,k+i);const ph=t>=T(5);const hi={};
 const on=(i,a,b)=>t>=T(i)&&t<T(i)+4.5;
 if(on(1))hi.isep=1;if(on(2))hi.vsep=1;if(on(3))hi.avsep=1;if(on(4))hi.walls=1;
 let o=g(T(0),heart({col:ph,lab:1,hi:hi,vcol:{}}));
 const txts=[[0,'2 atria (upper)    2 ventricles (lower)',YEL],[1,'inter-atrial septum: thin',YEL],[2,'inter-ventricular septum: thick',YEL],[3,'AV septum: fibrous, with an opening each side',YEL],[4,'ventricle walls: much thicker than atria',YEL],[5,'right: deoxygenated    left: oxygenated',GRN]];
 let cur=null;txts.forEach(a=>{if(t>=T(a[0]))cur=a});if(cur)o+=tx(510,1000,cur[1],{s:44,f:cur[2]});
 return o};
// ---- S4: valves
F.hrtS4=(s,p,k)=>{const T=i=>at(s,k+i);const hi={};
 const on=(i)=>t>=T(i)&&t<T(i+1);
 if(on(1))hi.tri=1;if(on(2))hi.mit=1;if(on(3))hi.sl=1;
 const ph=Math.min(1,Math.max(0,(t-T(4))));let fl=[];if(t>=T(4))fl=[{p:'fillR',u0:0,u1:1,sp:.35,w:1},{p:'fillL',u0:0,u1:1,sp:.35,w:1},{p:'ejR',u0:0,u1:1,sp:.4,w:1},{p:'ejL',u0:0,u1:1,sp:.4,w:1}];
 const open=t<T(4)?(t>=T(1)?1:0.5):1;
 let o=g(T(0),heart({vl:1,col:1,av:open,sl:t>=T(3)?1:0,hi:hi,flow:fl,vcol:{tri:GRN,mit:SKY,sl:PNK}}));
 const txts=[[0,'valves: one-way doors',YEL],[1,'tricuspid valve (right): 3 cusps',GRN],[2,'bicuspid / mitral valve (left)',SKY],[3,'semilunar valves: at the arteries',PNK],[4,'blood moves forward only ✓   backflow ✗',YEL]];
 let cur=null;txts.forEach(a=>{if(t>=T(a[0]))cur=a});if(cur)o+=tx(510,1000,cur[1],{s:44,f:cur[2]});
 if(t>=T(4)){o+=`<path d="M370 735L370 690" stroke="${PNK}" stroke-width="7" fill="none" stroke-dasharray="10 8"/>`+tx(425,676,'✗',{s:60,f:PNK})}
 return o};
// ---- S5: nodal tissue
F.hrtS5=(s,p,k)=>{const T=i=>at(s,k+i);const P_=60/72;const u=Math.max(0,t-T(6));
 const nod={san:t>=T(1),avn:t>=T(2),sanGlow:0,sanGlow2:1,avnOn:0};
 if(t>=T(5)){const q=frac(u/P_);nod.sanGlow=t>=T(6)?Math.max(0,1-q*2.5):.0;nod.sanGlow2=t>=T(6)?Math.min(1,q*2.5):1;if(t>=T(5)&&t<T(6)){nod.sanGlow=.5+.5*Math.sin((t-T(5))*5);nod.sanGlow2=frac((t-T(5))*.8)}}
 if(t>=T(3))nod.bun=sm((t-T(3))/2.0),nod.br=sm((t-T(3)-1.5)/2.5);
 if(t>=T(4))nod.pk=sm((t-T(4))/3.5);
 const hi={};if(t>=T(1)&&t<T(2))hi.walls=0;
 let o=g(T(0),heart({col:0,nod:nod,hi:{}}));
 const txts=[[0,'nodal tissue: special cardiac muscle',YEL],[1,'SAN: sino-atrial node',YEL],[2,'AVN: atrio-ventricular node',YEL],[3,'AV bundle → right and left bundle',YEL],[4,'Purkinje fibres in ventricle walls',YEL],[5,'autoexcitable: makes its own signal',GRN],[6,'SAN: 70–75 per min = pacemaker',GRN]];
 let cur=null;txts.forEach(a=>{if(t>=T(a[0]))cur=a});if(cur)o+=tx(510,1000,cur[1],{s:44,f:cur[2]});
 if(t>=T(1))o+=g(T(1),tx(352,548,'SAN',{s:44,f:YEL,a:'start'}));
 if(t>=T(2))o+=g(T(2),tx(410,660,'AVN',{s:44,f:YEL,a:'end'}));
 return o};
// ---- S6: cardiac cycle (synchronised with narration), then a slow loop while the Think question is shown
F.hrtCycle=(s,p,k)=>{const T=i=>at(s,k+i);const kf=[[1,0],[2,.10],[3,.25],[4,.33],[5,.40],[6,.44],[7,.50],[8,.56],[9,.68],[10,.78],[11,.86],[12,1.0]];
 let ph=0;if(t>=T(12)){ph=frac((t-T(12))/2.4)}else if(t>=T(1)){for(let i=0;i<kf.length-1;i++){const a=T(kf[i][0]),b=T(kf[i+1][0]);if(t>=a&&t<b){ph=kf[i][1]+(kf[i+1][1]-kf[i][1])*(t-a)/(b-a)}}}
 const[sv,c_]=cycFig(ph);
 let o=g(T(0),sv)+g(T(0),tx(510,1000,c_.stage+(t>=T(12)?'  (slowed down 3×)':''),{s:44,f:YEL})+chip(300,1060,'AV valves: '+(c_.av>.5?'open':'closed'),c_.av>.5)+chip(720,1060,'Semilunar: '+(c_.sl>.5?'open':'closed'),c_.sl>.5));
 return o};
F.hrtTbl=(s,p,k)=>{const rows=[['Joint diastole','open','closed',2],['Atrial systole','open','closed',3],['Ventricular systole','closed','open',7],['Ventricular diastole','closed','closed',9]];const x0=1030,y0=470,rh=92;const cw=[400,200,200];
 let o=g(at(s,2),['','AV valves','Semilunar'].map((h,j)=>tx(x0+[0,420,640][j],y0+60,h,{s:44,f:YEL,a:'start'})).join('')+`<path d="M${x0} ${y0+78}H${x0+810}" stroke="${WHT}" stroke-width="3" opacity=".8" fill="none"/>`);
 rows.forEach((r,i)=>{const y=y0+78+(i+1)*rh;o+=g(at(s,r[3]),tx(x0,y-24,r[0],{s:44,f:SKY,a:'start'})+tx(x0+420,y-24,r[1],{s:44,f:r[1]=='open'?GRN:PNK,a:'start'})+tx(x0+640,y-24,r[2],{s:44,f:r[2]=='open'?GRN:PNK,a:'start'})+`<path d="M${x0} ${y}H${x0+810}" stroke="${WHT}" stroke-width="2" opacity=".4" fill="none"/>`)});
 o+=g(at(s,13),tx(x0,y0+78+5*rh+60,'Think…',{s:56,f:YEL,a:'start'})+tx(x0,y0+78+5*rh+130,'valves during ventricular systole?',{s:44,f:WHT,a:'start'}));
 return o};
// ---- S7: loop with LUB / DUB
F.hrtLoop=(s,p,k)=>{const T=i=>at(s,k+i);const t0=T(0),per=2.4;const ph=frac((t-t0)/per);const[sv,c_]=cycFig(ph,{nod:null});
 let o=g(t0,sv.replace(/<circle[^>]*fill="#fff"[^>]*\/>/,''));
 const lub=Math.exp(-Math.pow((ph-.47)/.025,2)),dub=Math.exp(-Math.pow((ph-.66)/.025,2));
 if(t>=T(1))o+=tx(510,520,'LUB',{s:90,f:PNK}).replace('<text ',`<text opacity="${lub.toFixed(2)}" `);
 if(t>=T(2))o+=tx(510,985,'DUB',{s:90,f:YEL}).replace('<text ',`<text opacity="${dub.toFixed(2)}" `);
 o+=g(t0,tx(510,1075,'slowed down 3×',{s:44,f:DIM}));
 return o};
// ---- S8: cardiac output tank
F.hrtCO=(s,p,k)=>{const T=i=>at(s,k+i);const P_=60/72;const hp='M0 -30C0 -85 -95 -85 -95 -20C-95 35 -35 65 0 105C35 65 95 35 95 -20C95 -85 0 -85 0 -30Z';
 const u=Math.max(0,t-T(0)),sc_=1+.12*Math.exp(-Math.pow((frac(u/P_)-.1)/.07,2));
 let o=g(T(0),`<g transform="translate(250 700) scale(${(.95*sc_).toFixed(3)})"><path d="${hp}" fill="rgba(255,77,109,.35)" stroke="${PNK}" stroke-width="7"/></g>`);
 o+=g(T(2),tx(250,890,'70 mL per beat',{s:44,f:SKY}));
 const f4=c((t-T(4))/7),n=Math.floor(72*f4),vol=n*70/1000;
 o+=g(T(4),`<rect x="640" y="520" width="190" height="420" rx="14" fill="none" stroke="${WHT}" stroke-width="6"/><rect x="646" y="${(934-414*(n/72*1.0)).toFixed(1)}" width="178" height="${(414*(n/72)).toFixed(1)}" fill="${RED2}" opacity=".45"/>`+[0,1,2,3,4,5].map(i=>tx(900,940-i*(414/5)+14,String(i),{s:44,f:DIM,a:'start'})).join('')+tx(735,490,'litres',{s:44,f:DIM})+`<path d="M360 700H620" stroke="${YEL}" stroke-width="6" stroke-dasharray="12 10" fill="none"/>`+tx(490,660,'beats: '+n,{s:44,f:YEL})+tx(735,1000,vol.toFixed(2)+' L in 1 min',{s:44,f:GRN}));
 return o};
// ---- S9: regulation
F.hrtReg=(s,p,k)=>{const T=i=>at(s,k+i);const hp='M0 -30C0 -85 -95 -85 -95 -20C-95 35 -35 65 0 105C35 65 95 35 95 -20C95 -85 0 -85 0 -30Z';const sc_=1+.1*Math.exp(-Math.pow((frac(t/(60/72))-.1)/.07,2));
 let o=g(T(0),`<g transform="translate(510 790) scale(${(.75*sc_).toFixed(3)})"><path d="${hp}" fill="rgba(255,77,109,.35)" stroke="${PNK}" stroke-width="7"/></g>`+`<circle cx="455" cy="760" r="16" fill="${YEL}"/>`+tx(510,985,'own nodal tissue: myogenic',{s:44,f:YEL}));
 o+=g(T(1),`<rect x="240" y="500" width="540" height="80" rx="30" fill="none" stroke="${SKY}" stroke-width="5"/>`+tx(510,555,'medulla oblongata',{s:44,f:SKY})+arrow(510,585,510,680,SKY,1,6)+tx(560,640,'via ANS',{s:44,f:SKY,a:'start'}));
 o+=g(T(2),arrow(260,800,380,800,GRN,1,8)+tx(90,750,'sympathetic: ↑',{s:44,f:GRN,a:'start'}));
 o+=g(T(3),arrow(760,800,640,800,PNK,1,8)+tx(850,750,'parasympathetic: ↓',{s:44,f:PNK,a:'end'})+tx(510,920,'adrenal medulla hormones: ↑ output',{s:44,f:YEL}));
 return o};
// ---- S10: recap
F.hrtRec=(s,p,k)=>{const T=i=>at(s,k+i);const L=['4 chambers','4 valves','SAN = pacemaker','4 steps of the cardiac cycle','0.8 s per cycle, 5 L/min'];let o='';
 L.forEach((l,i)=>{o+=g(T(0)+.9*i,tx(150,590+i*95,'✓',{s:60,f:GRN,a:'start'})+tx(250,590+i*95,l,{s:52,f:WHT,a:'start'}))});
 return o};
