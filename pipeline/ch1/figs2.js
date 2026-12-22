// Ch2 (Electrostatic Potential and Capacitance) figures. Loaded after figs.js. Pre-shift coords: x 80..940, y 470..960 (screen y = y-225).
const hb=(t0,t1,body)=>{const on=c((t-t0)/.25)*(1-c((t-t1)/.35));if(on<=0)return body;const px=(10+7*Math.sin(t*5))*on;return `<g style="filter:drop-shadow(0 0 ${px.toFixed(1)}px rgba(255,176,32,${(.9*on).toFixed(2)}))">${body}</g>`};
const S2=(s,k,p,L)=>{const o=(p&&p.o)||L.map((_,i)=>i);return L.map((b,i)=>{const t0=at(s,k+o[i]),nx=i+1<L.length?at(s,k+o[i+1]):t0+3;return g(t0,hb(t0+.25,Math.max(nx,t0+1.4),b))}).join('')};
const P2=(x,y,l,dx=0,dy=48,col=INK)=>cc(x,y,9,INK)+tx(x+dx,y+dy,l,{s:36,f:col,w:700});
const T2=(x,y,l,col=BLU,s_=36,a_='middle')=>tx(x,y,l,{s:s_,f:col,w:700,a:a_});
const sph3=(x,y,r,col,id)=>`<defs><radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset=".4" stop-color="${col}"/><stop offset="1" stop-color="#0A1220"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`;
const pth=(d,col=MUT,w=4,dash='',fill='none')=>`<path d="${d}" stroke="${col}" stroke-width="${w}" fill="${fill}" ${dash?`stroke-dasharray="${dash}"`:''}/>`;
const AX=(x0,y0,x1,y1,l1,l2)=>arrow(x0,y0,x1,y0,MUT,1,5)+arrow(x0,y0,x0,y1,MUT,1,5)+tx(x1+22,y0+14,l1,{s:36,a:'start'})+tx(x0,y1-16,l2,{s:36});
const cnt=(x,y,n,p,t0)=>{const sec=p.sec||5,el=t-t0,m=Math.max(0,Math.ceil(sec-el));return (el>=0&&el<sec)?tx(x,y,String(m),{s:120,f:AMB,w:800})+`<circle cx="${x}" cy="${y-35}" r="${(80+8*Math.sin(el*6)).toFixed(0)}" fill="none" stroke="${AMB}" stroke-width="5" opacity=".5"/>`:''};
// ---- generic: table (right column or full), pause card
F.c2tbl=(s,p,k)=>{const R=p.rows,cw=p.cw,x0=p.x0||80,W=p.W||1760,y0=p.y0||500,rh=p.rh||110,fs=p.fs||38;let o='';R.forEach((r,i)=>{let x=x0,body='';const y=y0+i*rh;if(i==0)body+=`<rect x="${x0}" y="${y}" width="${W}" height="${rh-8}" rx="14" fill="${CARD}"/>`;else body+=`<line x1="${x0}" y1="${y+rh-4}" x2="${x0+W}" y2="${y+rh-4}" stroke="#263a5c" stroke-width="2"/>`;r.forEach((c_,j)=>{body+=tx(x+18,y+rh*.58,c_,{a:'start',s:i==0?fs-2:fs,f:i==0?AMB:(j==0?BLU:INK),w:(i==0||j==0)?700:500,max:cw[j]*W-26});x+=cw[j]*W});o+=g(at(s,k+(p.o?p.o[Math.min(i,p.o.length-1)]:Math.min(i,3))),body)});return o};
F.c2pz=(s,p,k)=>{let o=g(at(s,k),tx(510,640,'🤔  Think…',{s:96,f:AMB,w:800,h:1})+tx(510,720,'pause the video and try',{s:40,f:MUT}));(p.cds||[p.cd]).forEach(cd=>{o+=cnt(510,900,0,p,at(s,k+cd))});return o};
// ---- V1
F.c2f21=(s,p,k)=>S2(s,k,p,[
 ch(210,730,1,52)+T2(210,632,'Q',RED)+ln(266,730,890,730,MUT,3,'10 8')+P2(830,730,'R',0,60)+P2(470,730,'P',0,60)+tx(600,610,'Q at the origin',{s:34,f:MUT}),
 cc(470,730,26,RED)+tx(470,740,'q',{s:34,f:'#0F1B2D',w:800})+arrow(790,680,520,680,AMB,1,7)+T2(655,650,'q moved R → P',AMB,32),
 arrow(470,800,640,800,AMB,1,9)+T2(560,850,'F_E (repulsion)',AMB,32)+arrow(470,900,300,900,BLU,1,9)+T2(390,950,'F_ext = −F_E',BLU,32)]);
F.c2f22=(s,p,k)=>S2(s,k,p,[
 P2(190,830,'R',-10,58)+P2(800,590,'P',16,-26)+tx(500,520,'Same start R, same end P',{s:34,f:MUT}),
 pth('M190 830 Q250 560 800 590',AMB,8)+T2(380,610,'path 1',AMB,32),
 pth('M190 830 Q700 960 800 590',BLU,8)+T2(600,930,'path 2',BLU,32)+tx(520,730,'W is the same',{s:46,f:INK,w:700})]);
F.c2f23=(s,p,k)=>S2(s,k,p,[
 ch(190,740,1,50)+T2(190,650,'Q',RED)+ln(244,740,900,740,MUT,3,'10 8')+tx(870,700,'to ∞',{s:32,f:MUT}),
 P2(470,740,'P',0,66)+arrow(194,880,470,880,BLU,1,6)+T2(330,925,'r',BLU,40),
 arrow(860,790,500,790,AMB,1,8)+P2(660,740,"P′",0,-26,INK)+arrow(660,700,760,700,AMB,1,6)+T2(740,672,"r̂′",AMB,32)]);
F.c2f24=(s,p,k)=>{const x0=160,y0=900,pV=x=>{let d='';for(let i=0;i<=40;i++){const r=.35+i*.075,X=x0+(r-.2)*190,Y=y0-Math.min(430,x(r)*330);d+=(i?'L':'M')+X.toFixed(1)+' '+Y.toFixed(1)}return d};
return S2(s,k,p,[AX(x0,y0,880,500,'r','')+T2(x0-8,480,'V , E',INK,34),
 pth(pV(r=>1/r*.9),BLU,8)+T2(430,610,'V ∝ 1/r',BLU,36,'start'),
 pth(pV(r=>1/(r*r)*.9),AMB,8)+T2(260,540,'E ∝ 1/r²',AMB,36,'start')])};
// ---- V2
F.c2dip=(s,p,k)=>S2(s,k,p,[ch(250,760,0,46)+T2(250,690,'−q',NEG)+ch(710,760,1,46)+T2(710,690,'+q',RED)+cc(480,760,8,INK)+tx(480,812,'centre O',{s:30,f:MUT}),
 pth('M250 880 H710',BLU,3)+ln(250,860,250,900,BLU,3)+ln(710,860,710,900,BLU,3)+T2(480,935,'2a',BLU,40),
 arrow(330,610,650,610,AMB,1,10)+T2(490,570,'p = q × 2a  (from −q to +q)',AMB,34)]);
F.c2f25=(s,p,k)=>S2(s,k,p,[
 ch(230,820,0,38)+ch(430,820,1,38)+P2(330,820,'O',0,56)+T2(230,880,'−q',NEG,32)+T2(430,880,'+q',RED,32)+arrow(250,760,410,760,AMB,1,7)+T2(330,730,'p',AMB,34)+ln(100,820,560,820,MUT,2,'8 8'),
 P2(760,590,'P',20,-24)+arrow(334,818,752,596,BLU,1,6)+T2(540,660,'r',BLU,38)+pth('M450 820 A120 120 0 0 0 420 745',INK,3)+T2(480,780,'θ',INK,32),
 ln(430,820,760,590,RED,5)+T2(620,735,'r₁',RED,38),
 ln(230,820,760,590,NEG,5)+T2(430,650,'r₂',NEG,38)]);
F.c2dipsp=(s,p,k)=>S2(s,k,p,[
 ch(380,740,0,36)+ch(580,740,1,36)+cc(480,740,7,INK)+arrow(400,690,560,690,AMB,1,6)+T2(480,665,'p',AMB,32),
 ln(150,740,880,740,MUT,2,'8 8')+P2(780,740,'θ = 0',0,62,AMB)+T2(770,870,'V = +p / 4πε₀r²',RED,28)+P2(190,740,'θ = π',0,62,AMB)+T2(240,870,'V = −p / 4πε₀r²',NEG,28),
 ln(480,470,480,960,BLU,5,'14 10')+T2(660,520,'equatorial plane',BLU,32)+T2(480,985,'θ = π/2 :  V = 0',BLU,36)]);
F.c2f26=(s,p,k)=>{const Q=[[190,560,'q₁',1],[260,860,'q₂',0],[520,500,'q₃',1],[600,930,'q n',0]],Pp=[790,720];
 return S2(s,k,p,[Q.map(([x,y,l,sg])=>ch(x,y,sg,30)+tx(x+(x<400?-52:50),y+10,l,{s:32,f:sg?RED:NEG,w:700,a:x<400?'end':'start'})).join('')+P2(Pp[0],Pp[1],'P',22,-22),
  ...Q.map(([x,y],i)=>ln(x,y,Pp[0],Pp[1],[AMB,BLU,AMB,BLU][i],4,'8 6')+tx((x+Pp[0])/2,(y+Pp[1])/2-14+i*8,'r'+(i<3?i+1:'n')+'P',{s:30,f:MUT,w:700}))])};
F.c2shell=(s,p,k)=>{const x0=150,y0=900,Vf=r=>r<=1?1:1/r;let d1='M'+x0+' 560L'+(x0+260)+' 560',d2='';for(let i=0;i<=30;i++){const r=1+i*.1,X=x0+260+(r-1)*230/2*1.0*1.0+i*0,Y=y0-(Vf(r)*340);d2+=(i?'L':'M')+(x0+260+i*14).toFixed(1)+' '+(y0-340*Vf(r)).toFixed(1)}
 return S2(s,k,p,[sph3(300,560,0,'#FF6B5E','sg0')+AX(x0,y0,880,520,'r','V')+ln(x0+260,y0,x0+260,y0-340,MUT,3,'8 8')+T2(x0+260,y0+50,'R',BLU,36),
  pth(d1.replace(/560/g,String(y0-340)),AMB,8)+T2(x0+130,y0-370,'inside: constant',AMB,30),pth('M'+(x0+260)+' '+(y0-340)+d2.slice(d2.indexOf('L')),BLU,8)+T2(640,y0-200,'outside: ∝ 1/r',BLU,32)])};
// ---- V3
const memoI={};
const iso=(key,f,lv,x0,x1,y0,y1,n)=>{const kk=key+lv;if(memoI[kk])return memoI[kk];let d='';const dx=(x1-x0)/n,dy=(y1-y0)/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=x0+i*dx,y=y0+j*dy;const v=[f(x,y)-lv,f(x+dx,y)-lv,f(x+dx,y+dy)-lv,f(x,y+dy)-lv];const pts=[];for(const[a,b,px,py,ddx,ddy]of[[0,1,x,y,dx,0],[1,2,x+dx,y,0,dy],[3,2,x,y+dy,dx,0],[0,3,x,y,0,dy]]){if((v[a]>0)!=(v[b]>0)){const u=v[a]/(v[a]-v[b]);pts.push([px+ddx*u,py+ddy*u])}}if(pts.length>=2)d+=`M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}L${pts[1][0].toFixed(1)} ${pts[1][1].toFixed(1)}`;if(pts.length==4)d+=`M${pts[2][0].toFixed(1)} ${pts[2][1].toFixed(1)}L${pts[3][0].toFixed(1)} ${pts[3][1].toFixed(1)}`}return memoI[kk]=d};
const hid=(s,k,p,body)=>p&&p.hide!==undefined?gr(1-c((t-at(s,k+p.hide))/.4),body):body;
F.c2f29=(s,p,k)=>{const sg=(r,i)=>`<defs><radialGradient id="sq${i}"><stop offset=".55" stop-color="${BLU}" stop-opacity="0"/><stop offset="1" stop-color="${BLU}" stop-opacity=".30"/></radialGradient></defs><circle cx="510" cy="730" r="${r}" fill="url(#sq${i})" stroke="${BLU}" stroke-width="4"/>`;
 let rl='';for(let i=0;i<8;i++){const a=i*Math.PI/4+.2;rl+=arrow(510+60*Math.cos(a),730+60*Math.sin(a),510+265*Math.cos(a),730+265*Math.sin(a),AMB,1,5)}
 return S2(s,k,p,[sg(250,3)+sg(170,2)+sg(95,1)+ch(510,730,1,36)+T2(510,1025,'equipotential surfaces: concentric spheres',BLU,30),rl+T2(510,450,'field lines: radial, normal to every sphere',AMB,30)])};
F.c2normal=(s,p,k)=>S2(s,k,p,[ln(120,820,900,820,BLU,10)+cc(400,820,10,INK)+T2(760,780,'equipotential surface',BLU,30),
 arrow(400,820,610,640,AMB,1,9)+T2(630,625,'E',AMB,40)+ln(400,830,610,830,RED,5,'8 8')+ln(610,820,610,640,MUT,3,'8 8')+T2(505,880,'E along the surface ≠ 0',RED,30),
 T2(300,885,'✗',RED,64)+T2(510,950,'not allowed: E must be normal',RED,34)]);
F.c2f210=(s,p,k)=>{let f='';for(let i=0;i<4;i++)f+=arrow(120,570+i*110,890,570+i*110,'#4F6D96',1,6);let pl='';[[260,'V₁'],[500,'V₂'],[740,'V₃']].forEach(([x,l])=>{pl+=`<path d="M${x} 540L${x+80} 500L${x+80} 930L${x} 970Z" fill="${BLU}" fill-opacity=".16" stroke="${BLU}" stroke-width="4"/>`+T2(x+40,1010,l,BLU,36)});
 return hid(s,k,p,S2(s,k,p,[f+T2(500,470,'uniform field E →',AMB,34),pl+T2(500,1060,'V₁ > V₂ > V₃  (planes ⟂ E)',INK,30)]))};
F.c2f211=(s,p,k)=>{const dp=(x,y)=>{const a=Math.max(8,Math.hypot(x-210,y-730)),b=Math.max(8,Math.hypot(x-390,y-730));return 600*(1/b-1/a)},tw=(x,y)=>{const a=Math.max(8,Math.hypot(x-700,y-730)),b=Math.max(8,Math.hypot(x-850,y-730));return 600*(1/a+1/b)};
 const isoD=[-6,-3,0,3,6].map(l=>pth(iso('d',dp,l,90,500,470,990,56),AMB,3,'10 6')).join(''),isoT=[3,4.2,6,9].map(l=>pth(iso('t',tw,l,560,940,470,990,56),AMB,3,'10 6')).join('');
 return S2(s,k,p,[trace('c2d',[[210,730,-1],[390,730,1]],8,[90,470,500,990])+trace('c2t',[[700,730,1],[850,730,1]],6,[560,470,940,990])+ch(210,730,0,26)+ch(390,730,1,26)+ch(700,730,1,26)+ch(850,730,1,26)+T2(300,1030,'(a) dipole',INK,34)+T2(750,1030,'(b) two equal +',INK,34),isoD+isoT])};
F.c2f212=(s,p,k)=>S2(s,k,p,[pth('M330 500Q370 730 330 960',BLU,8)+T2(330,470,'A : V',BLU,36)+pth('M620 500Q660 730 620 960',BLU,8)+T2(630,470,'B : V + dV',BLU,36),
 P2(640,730,'P',24,-18)+ln(352,730,640,730,INK,4)+T2(500,770,'dl',INK,34)+arrow(350,600,600,600,AMB,1,7)+T2(480,580,'E',AMB,36),
 arrow(610,860,360,860,RED,1,8)+T2(485,905,'against E',RED,30)]);
F.c2f213=(s,p,k)=>S2(s,k,p,[ch(220,760,1,44)+T2(220,690,'q₁',RED)+ch(730,760,1,44)+T2(730,690,'q₂',RED),ln(220,860,730,860,BLU,3)+ln(220,845,220,875,BLU,3)+ln(730,845,730,875,BLU,3)+T2(475,920,'r₁₂',BLU,40)]);
F.c2f214=(s,p,k)=>S2(s,k,p,[ch(250,880,1,40)+T2(190,935,'q₁',RED,34)+ch(770,880,1,40)+T2(830,935,'q₂',RED,34)+ch(510,560,1,40)+T2(510,495,'q₃',RED,34),
 ln(250,880,770,880,AMB,6)+T2(510,935,'r₁₂',AMB,36),ln(250,880,510,560,BLU,6)+T2(340,700,'r₁₃',BLU,36)+ln(770,880,510,560,RED,6)+T2(690,700,'r₂₃',RED,36)]);
// ---- V4
F.c2f216=(s,p,k)=>{const O=[510,760],a=40*Math.PI/180,L=170,pl=[O[0]+L*Math.cos(a),O[1]-L*Math.sin(a)],mi=[O[0]-L*Math.cos(a),O[1]+L*Math.sin(a)],b=75*Math.PI/180,p2=[O[0]+L*Math.cos(b),O[1]-L*Math.sin(b)];
 let fl='';[545,585,960].forEach(y=>{fl+=arrow(110,y,330,y,'#4F6D96',1,5)});
 return S2(s,k,p,[fl+T2(220,520,'uniform E →',AMB,34)+ln(mi[0],mi[1],pl[0],pl[1],INK,6)+ch(mi[0],mi[1],0,38)+ch(pl[0],pl[1],1,38)+cc(O[0],O[1],8,INK)+arrow(mi[0]+30,mi[1]-24,pl[0]-30,pl[1]+24,AMB,1,8)+T2(O[0]-30,O[1]-120,'p',AMB,38),
 arrow(pl[0]+34,pl[1],pl[0]+190,pl[1],RED,1,9)+T2(pl[0]+150,pl[1]-26,'qE',RED,32)+arrow(mi[0]-34,mi[1],mi[0]-190,mi[1],NEG,1,9)+T2(mi[0]-150,mi[1]+50,'qE',NEG,32)+T2(510,1030,'equal and opposite forces: a torque, no net force',INK,30),
 ln(O[0],O[1],O[0]+260,O[1],MUT,3,'8 8')+pth(`M${O[0]+120} ${O[1]} A120 120 0 0 0 ${(O[0]+120*Math.cos(a)).toFixed(0)} ${(O[1]-120*Math.sin(a)).toFixed(0)}`,INK,4)+T2(O[0]+160,O[1]-30,'θ',INK,38)+ln(O[0],O[1],p2[0],p2[1],AMB,4,'10 8')+T2(p2[0]+10,p2[1]-30,'θ₁',AMB,34)+T2(O[0]+235,O[1]+50,'θ₀ → θ₁ (slowly)',AMB,30)]);};
// ---- V5
const metal=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#2B3F5E"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="none" stroke="${MUT}" stroke-width="4"/>`;
const plus=(x,y,col=RED,r=15)=>cc(x,y,r,col)+tx(x,y+r*.4,col===RED?'+':'−',{s:r*1.2,f:'#0F1B2D',w:700});
F.c2f217=(s,p,k)=>{let sg='';for(let i=0;i<8;i++)sg+=plus(140+i*100,770);
 return S2(s,k,p,[metal(100,760,780,200)+sg+T2(490,930,'conductor: E = 0 inside',INK,36)+T2(490,1010,'+ σ on the surface',RED,32),
 `<path d="M400 690V840" stroke="${BLU}" stroke-width="6"/><path d="M600 690V840" stroke="${BLU}" stroke-width="6"/><ellipse cx="500" cy="690" rx="100" ry="34" fill="${BLU}" fill-opacity=".22" stroke="${BLU}" stroke-width="6"/><ellipse cx="500" cy="840" rx="100" ry="34" fill="none" stroke="${BLU}" stroke-width="6" stroke-dasharray="10 8"/>`+T2(750,700,'pill box',BLU,34),
 arrow(500,670,500,520,AMB,1,10)+T2(560,540,'E (outside, normal)',AMB,32,'start')+T2(500,700,'dS',INK,32)+T2(750,830,'E = 0 here',MUT,30)]);};
F.c2f218=(s,p,k)=>{let sg='';for(let i=0;i<10;i++){const a=i/10*2*Math.PI;sg+=plus(510+390*Math.cos(a),760+215*Math.sin(a),RED,13)}
 const body=`<ellipse cx="510" cy="760" rx="380" ry="205" fill="#2B3F5E" stroke="${MUT}" stroke-width="4"/>`,cav=`<ellipse cx="510" cy="760" rx="150" ry="85" fill="#0A1220" stroke="${BLU}" stroke-width="5" stroke-dasharray="10 8"/>`;
 let ex='';[640,760,880].forEach(y=>{ex+=arrow(60,y,125,y,AMB,1,7)});
 return S2(s,k,p,[body+sg+T2(510,1030,'all charge sits on the outer surface',RED,30),cav+T2(510,775,'E = 0',BLU,44),ex+arrow(960,760,895,760,AMB,1,7)+T2(510,480,'external field ends on the outer surface',AMB,30)]);};
F.c2f219=(s,p,k)=>{let sg='';for(let i=0;i<10;i++){const a=i/10*2*Math.PI;sg+=plus(510+390*Math.cos(a),740+215*Math.sin(a),RED,13)}
 return S2(s,k,p,[`<ellipse cx="510" cy="740" rx="380" ry="205" fill="#2B3F5E" stroke="${MUT}" stroke-width="4"/>`+`<ellipse cx="510" cy="740" rx="150" ry="85" fill="#0A1220" stroke="${BLU}" stroke-width="5" stroke-dasharray="10 8"/>`+T2(510,755,'E = 0',BLU,40)+T2(240,505,'E ⟂ surface',AMB,34),
 sg+T2(510,1030,'charge only on the surface',RED,32),T2(510,860,'V = constant',AMB,38),T2(740,505,'cavity: shielded',BLU,34)]);};
// ---- V6
const mol=(x,y,r,dx,w=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${NEG}" fill-opacity=".22" stroke="${NEG}" stroke-width="${w}"/>`+cc(x+dx,y,9,RED);
const dpl=(x,y,ang,L=46)=>{const c=Math.cos(ang),s_=Math.sin(ang);return ln(x-L*c,y+L*s_,x+L*c,y-L*s_,AMB,6)+cc(x-L*c,y+L*s_,13,NEG)+cc(x+L*c,y-L*s_,13,RED)};
F.c2f220=(s,p,k)=>{const blk=(x,t)=>`<rect x="${x}" y="620" width="200" height="280" rx="14" fill="#2B3F5E" stroke="${MUT}" stroke-width="4"/>`;let a1='';[660,760,860].forEach(y=>{a1+=arrow(100,y,230,y,'#4F6D96',1,5)});
 let a2='';[660,760,860].forEach(y=>{a2+=arrow(560,y,690,y,'#4F6D96',1,5)});
 let ca='',cb='';[660,740,820,880].forEach(y=>{ca+=plus(250,y,NEG,12)+plus(410,y,RED,12)});[680,780,860].forEach(y=>{cb+=plus(710,y,NEG,9)+plus(870,y,RED,9)});
 return S2(s,k,p,[blk(240)+ca+a1+T2(340,590,'(a) conductor',BLU,34)+T2(340,950,'net field inside = 0',INK,30),blk(700)+cb+a2+T2(800,590,'(b) dielectric',AMB,34)+T2(800,950,'field reduced inside',INK,30)]);};
F.c2f221=(s,p,k)=>S2(s,k,p,[T2(290,520,'non-polar',BLU,36)+mol(290,640,70,0)+T2(290,745,'O₂',INK,32)+mol(290,860,70,0)+T2(290,965,'H₂',INK,32)+T2(290,1030,'centres coincide',MUT,28),
 T2(720,520,'polar',AMB,36)+mol(720,640,70,-30)+arrow(690,700,750,700,AMB,1,6)+T2(720,745,'HCl',INK,32)+mol(720,860,70,-30)+arrow(690,920,750,920,AMB,1,6)+T2(720,965,'H₂O',INK,32)+T2(720,1030,'permanent dipole',MUT,28)]);
F.c2f222a=(s,p,k)=>{let a='',bb='';[[180,640],[180,790],[180,940],[360,640],[360,790],[360,940]].forEach(([x,y])=>{a+=mol(x,y,60,0)});
 [[620,640],[620,790],[620,940],[800,640],[800,790],[800,940]].forEach(([x,y])=>{bb+=`<circle cx="${x-14}" cy="${y}" r="60" fill="${NEG}" fill-opacity=".22" stroke="${NEG}" stroke-width="3"/>`+cc(x+14,y,9,RED)});
 return S2(s,k,p,[a+T2(270,560,'no field: no dipole',BLU,32),arrow(540,540,950,540,AMB,1,8)+T2(745,515,'E',AMB,34)+bb,T2(745,1040,'induced dipoles along E',AMB,32)]);};
F.c2f222b=(s,p,k)=>{let a='',b='';const r=[.4,2.4,4.1,5.5,1.3,3.3,5.0,2.0,.9];let i=0;[[190,650],[330,650],[470,650],[190,820],[330,820],[470,820],[190,990],[330,990],[470,990]].forEach(([x,y])=>{a+=dpl(x,y,r[i++])});
 i=0;[[610,650],[750,650],[890,650],[610,820],[750,820],[890,820],[610,990],[750,990],[890,990]].forEach(([x,y])=>{b+=dpl(x,y,[.5,.1,-.3,.2,.7,-.1,.3,-.4,.15][i++])});
 return S2(s,k,p,[a+T2(330,560,'no field: random',BLU,32),arrow(580,545,940,545,AMB,1,8)+T2(760,520,'E',AMB,34)+b+T2(760,1085,'with field: partly aligned',AMB,30)]);};
F.c2f223=(s,p,k)=>{let d='';for(let r=0;r<3;r++)for(let c=0;c<5;c++){const x=300+c*90,y=650+r*100;d+=`<circle cx="${x}" cy="${y}" r="26" fill="${NEG}" fill-opacity=".55"/><circle cx="${x+22}" cy="${y}" r="26" fill="${RED}" fill-opacity=".55"/>`}
 let rf='',lf='';for(let r=0;r<3;r++){rf+=plus(780,650+r*100,RED,14);lf+=plus(250,650+r*100,NEG,14)}
 return S2(s,k,p,[`<rect x="200" y="560" width="620" height="340" rx="14" fill="#2B3F5E" fill-opacity=".5" stroke="${MUT}" stroke-width="4"/>`+d+arrow(110,980,330,980,'#4F6D96',1,6)+T2(220,1030,'E₀',AMB,34)+T2(510,520,'rows of tiny dipoles: inside charges cancel',INK,30),rf+T2(800,950,'+σp',RED,40),lf+T2(230,950,'−σp',NEG,40)]);};
F.c2f224=(s,p,k)=>S2(s,k,p,[pth('M160 700Q150 560 330 580Q480 600 430 760Q400 900 250 900Q140 890 160 700Z',BLU,6,'','#7CC4FF22')+pth('M600 640Q650 540 800 580Q930 640 880 800Q830 930 700 900Q560 860 600 640Z',AMB,6,'','#FFB02022')+T2(300,990,'conductor 1',BLU,32)+T2(740,990,'conductor 2',AMB,32)+tx(515,760,'insulator',{s:30,f:MUT,w:700}),
 plus(300,740,RED,22)+T2(300,820,'+Q',RED,38)+plus(740,740,NEG,22)+T2(740,820,'−Q',NEG,38),
 T2(300,540,'V₁',BLU,40)+T2(740,520,'V₂',AMB,40)]);
F.c2sym=(s,p,k)=>S2(s,k,p,[ln(200,760,420,760,INK,5)+ln(420,690,420,830,INK,8)+ln(490,690,490,830,INK,8)+ln(490,760,710,760,INK,5)+T2(455,660,'fixed capacitor',BLU,34),
 ln(200,1000,420,1000,INK,5)+ln(420,930,420,1070,INK,8)+ln(490,930,490,1070,INK,8)+ln(490,1000,710,1000,INK,5)+arrow(380,1090,540,910,AMB,1,6)+T2(850,1000,'variable',AMB,34)]);
// ---- V7
const plt=(y,col)=>`<path d="M180 ${y+60}L720 ${y+60}L820 ${y}L280 ${y}Z" fill="${col}" fill-opacity=".3" stroke="${col}" stroke-width="5"/>`;
F.c2f225=(s,p,k)=>{let fa='';[300,450,600,750].forEach(x=>{fa+=arrow(x,660,x,790,AMB,1,6)});
 return S2(s,k,p,[plt(560,RED)+T2(100,610,'+Q',RED,36)+plt(860,NEG)+T2(100,910,'−Q',NEG,36)+T2(500,605,'area A',INK,28),
 arrow(900,590,900,860,BLU,1,6)+T2(930,740,'d',BLU,40,'start'),
 fa+T2(150,500,'region I: E = 0',MUT,30,'start')+T2(510,838,'E between the plates',AMB,28)+T2(150,1040,'region II: E = 0',MUT,30,'start')]);};
F.c2fring=(s,p,k)=>{let st='';for(let i=0;i<7;i++){const x=290+i*70;st+=arrow(x,650,x,810,AMB,1,5)}
 return S2(s,k,p,[`<rect x="200" y="620" width="620" height="30" rx="6" fill="${RED}" fill-opacity=".5" stroke="${RED}" stroke-width="4"/><rect x="200" y="820" width="620" height="30" rx="6" fill="${NEG}" fill-opacity=".5" stroke="${NEG}" stroke-width="4"/>`+T2(110,640,'+Q',RED,34)+T2(110,845,'−Q',NEG,34)+st,
 pth('M215 650Q120 735 215 820',AMB,5)+pth('M205 650Q60 735 205 820',AMB,4)+pth('M805 650Q900 735 805 820',AMB,5)+pth('M815 650Q960 735 815 820',AMB,4)+T2(510,930,'fringing: lines bend outward at the edges',AMB,30)]);};
F.c2fdiel=(s,p,k)=>{let t='',m='',b='';for(let i=0;i<6;i++){const x=270+i*95;t+=plus(x,652,RED,13);b+=plus(x,888,NEG,13);m+=plus(x,715,NEG,11)+plus(x,825,RED,11)}
 return S2(s,k,p,[`<rect x="200" y="630" width="620" height="26" rx="6" fill="${RED}" fill-opacity=".45" stroke="${RED}" stroke-width="4"/><rect x="200" y="874" width="620" height="26" rx="6" fill="${NEG}" fill-opacity=".45" stroke="${NEG}" stroke-width="4"/>`+t+b+T2(120,655,'+σ',RED,34)+T2(120,905,'−σ',NEG,34),
 `<rect x="210" y="680" width="600" height="190" fill="${AMB}" fill-opacity=".12" stroke="${AMB}" stroke-width="3" stroke-dasharray="10 8"/>`+m+T2(510,985,'dielectric slab (K)',AMB,34)+T2(890,725,'−σp',NEG,32)+T2(890,835,'+σp',RED,32)]);};
// ---- V8
const bat=(x,y)=>ln(x-30,y-16,x+30,y-16,INK,8)+ln(x-16,y+16,x+16,y+16,INK,8);
const capH=(x,y)=>ln(x-70,y,x-14,y,INK,5)+ln(x-14,y-40,x-14,y+40,INK,8)+ln(x+14,y-40,x+14,y+40,INK,8)+ln(x+14,y,x+70,y,INK,5);
const capV=(x,y)=>ln(x,y-60,x,y-14,INK,5)+ln(x-40,y-14,x+40,y-14,INK,8)+ln(x-40,y+14,x+40,y+14,INK,8)+ln(x,y+14,x,y+60,INK,5);
const capW=(x,y)=>ln(x-35,y-40,x-35,y+40,INK,8)+ln(x+35,y-40,x+35,y+40,INK,8);
F.c2f226=(s,p,k)=>S2(s,k,p,[
 `<path d="M150 735V640H365M435 640H645M715 640H850V990H150V780" stroke="${INK}" stroke-width="5" fill="none"/>`+ln(120,750,180,750,INK,8)+ln(136,782,164,782,INK,8)+capW(400,640)+capW(680,640)+T2(400,520,'C₁',BLU,36)+T2(680,520,'C₂',BLU,36)+T2(520,1040,'battery on the left',MUT,28),
 T2(345,595,'+Q',RED,32)+T2(735,595,'−Q',NEG,32),
 T2(455,595,'−Q',NEG,32)+T2(625,595,'+Q',RED,32)+T2(540,790,'middle conductor: net charge 0',INK,32),
 T2(400,720,'V₁',BLU,40)+T2(680,720,'V₂',BLU,40)+T2(520,900,'V = V₁ + V₂',AMB,40)]);
F.c2f227=(s,p,k)=>S2(s,k,p,[`<path d="M130 640H270M370 640H470M570 640H640M760 640H900" stroke="${INK}" stroke-width="5" fill="none"/>`+capH(320,640)+capH(520,640)+capH(710,640).replace(/stroke="#F4F1EA"/g,'stroke="#F4F1EA"')+T2(320,570,'C₁',BLU,34)+T2(520,570,'C₂',BLU,34)+T2(710,570,'…',INK,34)+T2(840,570,'Cₙ',BLU,34)+tx(510,900,'same charge Q on every capacitor',{s:34,f:AMB,w:700}),
 T2(510,980,'V = V₁ + V₂ + … + Vₙ',INK,38)]);
F.c2f228=(s,p,k)=>{const pan=(x0,n,lab)=>{let o=`<path d="M${x0} 560H${x0+330}M${x0} 920H${x0+330}M${x0} 560V690M${x0} 790V920" stroke="${INK}" stroke-width="5" fill="none"/>`+ln(x0-30,740,x0+30,740,INK,8)+ln(x0-16,772,x0+16,772,INK,8);
 for(let i=0;i<n;i++){const x=x0+90+i*(n>2?80:120);o+=`<path d="M${x} 560V680M${x} 800V920" stroke="${INK}" stroke-width="5" fill="none"/>`+ln(x-34,680,x+34,680,INK,7)+ln(x-34,800,x+34,800,INK,7)+T2(x,860-30+60,'',MUT,1)+T2(x,500,lab[i]||'',BLU,30)}return o};
 return S2(s,k,p,[pan(130,2,['C₁','C₂'])+T2(300,1000,'(a) V same across both',AMB,28)+T2(215,650,'',INK,1)+T2(200,760,'',INK,1),pan(560,3,['C₁','C₂','Cₙ'])+T2(730,1000,'(b) n in parallel',AMB,28)]);};
F.c2f230a=(s,p,k)=>S2(s,k,p,[pth('M130 700Q120 560 300 580Q450 600 410 760Q380 900 230 900Q110 890 130 700Z',BLU,6,'','#7CC4FF22')+pth('M600 640Q650 540 800 580Q930 640 880 800Q830 930 700 900Q560 860 600 640Z',AMB,6,'','#FFB02022')+T2(270,990,'1',BLU,34)+T2(740,990,'2',AMB,34),
 plus(270,740,RED,22)+T2(270,820,"+Q′",RED,36)+plus(740,740,NEG,22)+T2(740,820,"−Q′",NEG,36),
 cc(740,540,14,RED)+arrow(720,540,330,540,AMB,1,8)+T2(530,505,"δQ′ moved from 2 to 1",AMB,32)]);
F.c2f230b=(s,p,k)=>{let fa='';[330,450,570,690].forEach(x=>{fa+=arrow(x,650,x,800,AMB,1,6)});
 return S2(s,k,p,[plt(560,RED)+plt(860,NEG)+fa+T2(150,640,'+Q',RED,34)+T2(150,940,'−Q',NEG,34)+T2(520,730,'E',AMB,38),
 `<path d="M240 620L240 920L760 920L760 620Z" fill="${AMB}" fill-opacity=".14" stroke="${AMB}" stroke-width="3" stroke-dasharray="10 8"/>`+T2(500,1040,'volume = A × d  (field fills it)',AMB,32)]);};
