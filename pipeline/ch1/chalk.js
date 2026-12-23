// ===== CHALKBOARD MODE (2026-12-23). Appended after the classic engine JS when CHALK=1. =====
const YEL='#FFE066',SKY='#7CC8FF',GRN='#8DF0B0',WHT='#F3F1EA',DIM='#A9B7C4',PNK='#ff4d6d',LOGOA='#FFB020';
const COL={w:WHT,y:YEL,b:SKY,g:GRN,d:DIM,o:'#FF8A5B',p:PNK};
const HF="Handlee,'Segoe UI',sans-serif";
window.LINT=[];window.BUMP=[];
// ---- text: Handlee, never below 44px (bumped sizes are recorded so stills can be checked)
window.CLASSIC=false;
const subs=s=>String(s).replace(/_([A-Za-z0-9]+)/g,(m,a)=>`<tspan font-size="70%" dy="8">${a}</tspan><tspan dy="-8" font-size="1">\u200b</tspan>`);
tx=function(x,y,s,o={}){
 if(isM(s))return math(x,y,s.slice(1),o);
 let sz=o.s||44;if(sz<44){window.BUMP.push([String(s).slice(0,30),sz]);sz=44}
 if(window.CLASSIC)return `<text x="${x}" y="${y}" font-size="${sz}" fill="${o.f||INK}" text-anchor="${o.a||'middle'}" font-weight="${o.w||500}" ${o.h?'class="h"':''} style="font-family:Inter,sans-serif">${s}</text>`;
 s=subs(s);
 if(o.h&&o.h!==2)return `<text x="${x}" y="${y}" font-size="${sz}" fill="${o.f||INK}" text-anchor="${o.a||'middle'}" font-weight="700" class="h">${s}</text>`;
 return `<text x="${x}" y="${y}" font-size="${sz}" fill="${o.f||WHT}" text-anchor="${o.a||'middle'}" style="font-family:${HF}">${s}</text>`};
math=function(x,y,tex,o){const s=(o.s||44)*1.08,key=tex+'|'+s;if(!MC[key]){const e=MathJax.tex2svg(tex,{display:true}).querySelector('svg');MC[key]={vb:e.getAttribute('viewBox').split(' ').map(Number),in:e.innerHTML}}
 const m=MC[key],vb=m.vb;let k=s/1000;const max=o.max||(o.a?900:960);if(vb[2]*k>max)k=max/vb[2];
 window.LINT.push([tex.slice(0,48),Math.round(k*1000)]);
 const w=vb[2]*k,h=vb[3]*k;const left=o.a==='start'?x:o.a==='end'?x-w:x-w/2;const top=o.c?y-h/2:y+vb[1]*k;const col=o.f||WHT;
 return `<svg x="${left}" y="${top}" width="${w}" height="${h}" viewBox="${vb.join(' ')}" color="${col}" overflow="visible"><g stroke="${col}" stroke-width="0">${m.in}</g></svg>`};
// ---- figures: recolour classic palette to chalk palette
const chalkFig=svg=>svg.split('#FFB020').join(YEL).split('#1A2A44').join('#000000').split('#2B3F5E').join('#14181f').split('#2A3B57').join('#14181f').split('#0A1220').join('#000000').split('#F4F1EA').join(WHT);
F.c2pz=(s,p,k)=>{let o=g(at(s,k),tx(80,560,'🤔 Think…',{a:'start',s:110,f:YEL})+tx(84,650,'pause the video and try',{a:'start',s:46,f:DIM}));(p.cds||[p.cd]).forEach(cd=>{o+=cnt(330,880,0,p,at(s,k+cd))});return o};
// transposed, thin-line table (narrow column): attribute | col1 | col2 ...
F.c2tbl=(s,p,k)=>{const R=p.rows,x0=p.x0||1030,W=p.W||800,y0=(p.y0||440)+40,rh=92,fs=44;
 const T=R[0].map((_,j)=>R.map(r=>r[j]));
 const cv=document.createElement('canvas').getContext('2d');cv.font=fs+'px Handlee';
 const cw=T[0].map((_,j)=>Math.max(...T.map(r=>cv.measureText(r[j]).width))+36);const sum=cw.reduce((a,b)=>a+b,0);const sc_=sum>W?W/sum:1;
 let o='',yy=y0;const xs=[x0];cw.forEach(w=>xs.push(xs[xs.length-1]+w*sc_));
 T.forEach((r,i)=>{const y=y0+i*rh;let body='';
  body+=`<path d="M${x0} ${y+rh-6}L${xs[xs.length-1]} ${y+rh-6}" stroke="${WHT}" stroke-width="${i==0?3:2}" opacity="${i==0?.9:.45}" fill="none"/>`;
  r.forEach((c_,j)=>{body+=tx(xs[j]+16,y+rh*.62,c_,{a:'start',s:fs,f:j==0?SKY:(i==0?YEL:WHT),max:(xs[j+1]-xs[j])-20})});
  o+=g(at(s,k+(p.o?p.o[Math.min(i,p.o.length-1)]:Math.min(i,3))),body)});
 for(let j=1;j<xs.length-1;j++)o+=g(at(s,k),`<path d="M${xs[j]} ${y0+4}L${xs[j]} ${y0+T.length*rh-10}" stroke="${WHT}" stroke-width="2" opacity=".4" fill="none"/>`);
 return o};

// ---- chalkboard versions of Ch2 V1 figures (same content/staging, labels >=44px, no collisions). Pre-shift coords (screen y = y-170).
F.c2f21=(s,p,k)=>{const ta=at(s,k),tb=ta+4,tc=at(s,k+2),pr=c((t-tb)/5),qx=830-360*(pr*pr*(3-2*pr));
 const st0=ch(210,740,1,52)+T2(210,650,'Q',RED,44)+ln(266,740,890,740,MUT,3,'10 8')+P2(830,740,'R',0,70,INK)+P2(470,740,'P',0,70,INK)+tx(600,570,'Q at the origin',{s:44,f:MUT});
 const st1=cc(qx,740,28,RED)+tx(qx,754,'q',{s:44,f:'#0F1B2D',w:800})+(pr>0?arrow(830,690,830-360*pr,690,AMB,1,7):'')+(pr>.9?T2(655,636,'q moved R → P',AMB,44):'');
 const st2=arrow(470,870,690,870,AMB,1,9)+T2(600,925,'F_E (repulsion)',AMB,44)+arrow(470,870,250,870,BLU,1,9)+T2(290,985,'F_ext = −F_E',BLU,44);
 return g(ta,st0)+g(tb,st1)+g(tc,st2)};
F.c2f21R=(s,p,k)=>`<g transform="translate(950 -100)">${F.c2f21(s,p,k)}</g>`;
F.c2f23=(s,p,k)=>S2(s,k,p,[
 ch(190,740,1,50)+T2(190,650,'Q',RED,44)+ln(244,740,900,740,MUT,3,'10 8')+tx(820,812,'to ∞',{s:44,f:MUT}),
 P2(470,740,'P',0,70,INK)+arrow(194,910,470,910,BLU,1,6)+T2(332,882,'r',BLU,44),
 arrow(860,865,500,865,AMB,1,8)+P2(660,740,"P′",0,70,INK)+arrow(660,690,780,690,AMB,1,6)+T2(722,636,"r̂′",AMB,44)]);
F.c2f24=(s,p,k)=>{const x0=160,y0=900,H0=330,X=r=>x0+60+(r-.5)*190,cv=f=>{let d='';for(let i=0;i<=40;i++){const r=.5+i*.0875;d+=(i?'L':'M')+X(r).toFixed(1)+' '+(y0-f(r)).toFixed(1)}return d};
 return S2(s,k,p,[AX(x0,y0,900,520,'r','')+T2(x0+6,488,'V , E',INK,44),
 pth(cv(r=>H0*.5/r),BLU,8)+ln(600,596,664,596,BLU,8)+T2(690,611,'V ∝ 1/r',BLU,44,'start'),
 pth(cv(r=>H0*Math.pow(.5/r,2)),AMB,8)+ln(600,676,664,676,AMB,8)+T2(690,691,'E ∝ 1/r²',AMB,44,'start')])};

const spring=(x0,x1,y,n=9,a=26)=>{let d=`M${x0} ${y}L${x0+22} ${y}`;const w=(x1-22-(x0+22))/n;for(let i=0;i<n;i++){d+=`L${(x0+22+w*(i+.5)).toFixed(1)} ${y+(i%2?a:-a)}`}return d+`L${x1-22} ${y}L${x1} ${y}`};
F.c2anim_cons=(s,p,k)=>{const s1=at(s,1),s2=at(s,2),s3=at(s,3),Y=y=>y+170,cm=E3((t-(s1+4))/4),w=2*Math.PI/3.6;
 let off=t<s2?-150*cm:-150*Math.cos(w*(t-s2)),h=t<s2?220*cm:220*(1+Math.cos(2*Math.PI/4*(t-s2)))/2;
 const xb=1450+off,by=Y(470),cy=Y(880)-42-h;
 let o=g(s1,tx(1070,Y(325),'Spring force',{a:'start',s:44,f:SKY})+`<path d="M1050 ${Y(340)}V${Y(470)}M1050 ${by}H1800" stroke="${WHT}" stroke-width="5" fill="none"/>`+pth(spring(1050,xb,Y(415)),YEL,6)+`<rect x="${xb}" y="${Y(355)}" width="120" height="115" rx="10" stroke="${SKY}" stroke-width="6" fill="none"/>`);
 o+=g(s1+.5,tx(1070,Y(610),'Gravity',{a:'start',s:44,f:SKY})+`<path d="M1100 ${Y(880)}H1500" stroke="${WHT}" stroke-width="5" fill="none"/><path d="M1300 ${Y(838)}V${Y(618)}" stroke="${DIM}" stroke-width="3" stroke-dasharray="8 10" fill="none"/>`+cc(1300,cy,42,RED));
 if(t>=s1+8&&t<s2)o+=tx(1450,Y(790),'stored PE',{s:44,f:YEL});
 return o};
F.c2anim_inf=(s,p,k)=>{const s0=at(s,0),s4=at(s,4),Y=y=>y+170,pr=c((t-s4)/6),e=pr*pr*(3-2*pr),qx=1790-390*e;
 let o=g(s0,ch(1120,Y(560),1,50)+T2(1120,Y(470),'Q',RED,44)+ln(1176,Y(560),1800,Y(560),MUT,3,'10 8')+P2(1400,Y(560),'P',0,70,INK)+tx(1790,Y(640),'∞',{s:60,f:INK}));
 if(t>=s4){o+=cc(qx,Y(560),26,RED)+tx(qx,Y(574),'q',{s:44,f:'#0F1B2D',w:800})+arrow(qx+60,Y(480),qx-20,Y(480),AMB,1,7)+T2(qx+20,Y(445),'F_ext',AMB,44)}
 return o};
let RC=0;
const E3=x=>{x=c(x);return 1-Math.pow(1-x,2)};
const wipe=(a,d,x,y,w,h,body)=>{if(t<a)return'';const p=c((t-a)/d);if(p>=1)return body;const id='cw'+(RC++);return `<clipPath id="${id}"><rect x="${x-8}" y="${y}" width="${((w+16)*p).toFixed(1)}" height="${h}"/></clipPath><g clip-path="url(#${id})">${body}</g>`};
const rr=(x,y,w,h,r)=>`M${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h-r}Q${x+w} ${y+h} ${x+w-r} ${y+h}H${x+r}Q${x} ${y+h} ${x} ${y+h-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`;
const beat=u=>{const ph=((u%0.95)+0.95)%0.95;const b=(cc_,w)=>Math.exp(-Math.pow((ph-cc_)/w,2));return 1+0.28*b(.10,.05)+0.2*b(.34,.05)};
const partDraw=(P,a)=>{const ts=a+P.o;let L='',X='';
 if(t<ts)return[L,X];
 if(P.t=='box'){const p=c((t-ts)/P.d);L=`<path d="${rr(P.x,P.y,P.w,P.h,24)}" pathLength="1" stroke="${YEL}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 1" stroke-dashoffset="${(1-E3(p)).toFixed(4)}"/>`}
 else if(P.t=='dot'){L=`<circle cx="${P.x}" cy="${P.y}" r="7" fill="${WHT}" opacity="${E3((t-ts)/.3).toFixed(3)}"/>`}
 else if(P.t=='text'){const x0=P.a=='middle'?P.x-P.w/2:P.x;X=wipe(ts,P.d,x0,P.y-P.s*.95,P.w+10,P.s*1.35,tx(P.x,P.y,P.tx,{a:P.a,s:P.s,f:COL[P.c]}))}
 else if(P.t=='math'){const x0=P.a=='middle'?P.x-P.w/2:P.x;X=wipe(ts,P.d,x0,P.y-P.h/2-10,P.w,P.h+20,tx(P.x,P.y,P.tex,{a:P.a,s:P.s,max:P.max,c:1,f:COL[P.c]}))}
 return[L,X]};
const stkOp=(sc,ix)=>{if(!sc.stack)return 1;const it=sc.items[ix];if(it.k=='fig')return 1;const s=sc.starts;const nx=sc.items.find((j,jx)=>jx>ix&&j.k!='fig'&&j.at>it.at);if(!nx)return 1;const last=sc.items[sc.items.length-1];const tn=s[Math.min(nx.at,s.length-1)];let op=1-.45*E_((t-tn)/.4);const tl=s[Math.min(last.at,s.length-1)];if(t>=tl)op=Math.max(op,.55+.4*E_((t-tl)/.5));return op};
const chalkHdr=sc=>{const s=sc.starts;let L='',X='';
 const lab=(sc.lab=='R'||sc.lab=='W')?'CH '+PART.ch+' · '+PART.name.toUpperCase():'CH '+PART.ch+' · '+sc.lab;
 X+=wipe(0,.5,80,34,sc.lw+10,60,tx(80,74,lab,{a:'start',s:44,f:SKY}));
 X+=wipe(.15,.9,80,90,sc.tw+10,86,tx(80,160,sc.title,{a:'start',s:80,f:WHT}));
 const p=c((t-.8)/.5);if(p>0)L+=`<path d="M82 184C400 192 ${80+sc.tw*.6} 178 ${80+sc.tw+6} 186" pathLength="1" stroke="${YEL}" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="1 1" stroke-dashoffset="${(1-E3(p)).toFixed(4)}"/>`;
 X+=wipe(1.0,.8,80,190,sc.sw+10,64,tx(80,238,sc.subt,{a:'start',s:52,f:YEL}));
 if(sc.tags){let x=Math.max(440,80+sc.lw+60);const ta=s[sc.tagAt<0?s.length-1:Math.min(sc.tagAt||1,s.length-1)];const cv=document.createElement('canvas').getContext('2d');cv.font='44px Handlee,sans-serif';sc.tags.forEach((tg,i)=>{const w=cv.measureText(tg[1]).width;X+=wipe(ta+i*.3,.6,x,28,w+10,66,tx(x,74,tg[1],{a:'start',s:44,f:GRN}));x+=w+46})}
 return[L,X]};
const chalkNorm=sc=>()=>{const s=sc.starts;RC=0;let L='',X='',FG='';
 const [hl,hx]=chalkHdr(sc);L+=hl;X+=hx;
 const hasFig=sc.items.some(i=>i.k=='fig'),hasR=sc.items.some(i=>i.k!='fig'&&i.parts.some(p=>p.x>=1000));
 if(hasFig&&(hasR||sc.rightfig)){const p=c((t-.4)/.8);L+=`<path d="M990 285C985 450 995 700 990 945" pathLength="1" stroke="${WHT}" stroke-width="3" opacity=".55" fill="none" stroke-dasharray="1 1" stroke-dashoffset="${(1-E3(p)).toFixed(4)}"/>`}
 sc.items.forEach((it,ix)=>{
  if(it.k=='fig'){FG+=chalkFig(F[it.f](s,it.p,it.at));return}
  const a=s[Math.min(it.at,s.length-1)],op=stkOp(sc,ix);let l='',x='';
  it.parts.forEach(P=>{const[pl,px]=partDraw(P,a);l+=pl;x+=px});
  if(it.heart&&t>=a+it.heart.o){const u=t,fi=E3((t-(a+it.heart.o))/.4),h_=it.heart;x+=`<text x="${h_.x}" y="${h_.y}" font-size="62" fill="${PNK}" text-anchor="middle" opacity="${fi.toFixed(3)}" transform="translate(${h_.x} ${h_.y-20}) scale(${beat(u).toFixed(3)}) translate(${-h_.x} ${-(h_.y-20)})" style="font-family:${HF}">♥</text>`}
  L+=`<g opacity="${op.toFixed(3)}">${l}</g>`;X+=`<g opacity="${op.toFixed(3)}">${x}</g>`});
 return `<defs><filter id="rough" filterUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><feTurbulence type="turbulence" baseFrequency=".04" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5"/></filter></defs><g filter="url(#rough)">${L}<g transform="translate(0 -170)">${FG}</g></g>${X}`};
const funChalk=sc=>()=>{const P_=.95;const x=((t%P_)+P_)%P_;const bb=(cc_,w)=>Math.exp(-Math.pow((x-cc_)/w,2));const p=Math.min(1,bb(.05,.06)+.65*bb(.30,.07));const e_=E_(t/.5);
 return `<defs><radialGradient id="hg"><stop offset="0" stop-color="${PNK}" stop-opacity=".45"/><stop offset="1" stop-color="${PNK}" stop-opacity="0"/></radialGradient></defs><ellipse cx="960" cy="400" rx="${(430+60*p).toFixed(0)}" ry="${(290+40*p).toFixed(0)}" fill="url(#hg)" opacity="${(e_*(.35+.4*p)).toFixed(3)}"/>`
 +`<g transform="translate(80 100) scale(${(1+.16*p).toFixed(3)}) translate(-80 -100)">`+tx(80,120,'jnb<tspan fill="'+LOGOA+'">99.9</tspan>',{a:'start',s:52,h:1,f:WHT})+'</g>'
 +`<g opacity="${e_.toFixed(3)}"><text x="960" y="500" font-size="250" text-anchor="middle" fill="${PNK}" transform="translate(960 400) scale(${(1+.28*p).toFixed(3)}) translate(-960 -400)">♥</text></g>`
 +g(.5,tx(960,700,sc.big,{s:96,f:WHT}))+g(1.0,tx(960,800,sc.hl||'',{s:72,f:YEL}))+g(1.4,tx(960,890,(sc.sub||'').split('❤').join('<tspan fill="'+PNK+'">❤</tspan>'),{s:46,f:DIM}))};
const seriesChalk=sc=>()=>{const u=t;RC=0;let L='',X='';
 const chips=sc.chips||[];const cv=document.createElement('canvas').getContext('2d');cv.font='46px Handlee';const cw=chips.map(c_=>cv.measureText(c_).width+56);const tot=cw.reduce((a,b)=>a+b,0)+(chips.length-1)*26;let x=960-tot/2;
 X+=wipe(.15,.8,300,210,1320,200,tx(960,350,sc.stitle||'NCERT 99.9',{s:170,f:WHT}));
 const p=c((u-.8)/.5);if(p>0)L+=`<path d="M420 390C800 402 1200 382 1500 394" pathLength="1" stroke="${YEL}" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="1 1" stroke-dashoffset="${(1-E3(p)).toFixed(4)}"/>`;
 X+=wipe(.9,.7,200,450,1520,80,tx(960,515,sc.tag||'',{s:64,f:SKY}));
 X+=wipe(1.3,.8,100,590,1720,70,tx(960,640,sc.chap||'',{s:46,f:DIM}));
 chips.forEach((c_,i)=>{const ts=1.5+i*.15,w=cw[i];const pp=c((u-ts)/.4);if(pp>0)L+=`<path d="${rr(x,790,w,92,26)}" pathLength="1" stroke="${YEL}" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="1 1" stroke-dashoffset="${(1-E3(pp)).toFixed(4)}"/>`;X+=g(ts+.2,tx(x+w/2,853,c_,{s:46,f:WHT}));x+=w+26});
 return `<defs><filter id="rough" filterUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><feTurbulence type="turbulence" baseFrequency=".04" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5"/></filter></defs><g filter="url(#rough)">${L}</g>${X}`};
const thanksChalk=sc=>()=>{const s=sc.starts;RC=0;let L='',X='';
 X+=wipe(s[0],1.2,300,170,1320,170,tx(960,300,'Thanks for watching!',{s:120,f:WHT}));
 const ic=[['Like',SKY,560,'M-40 10H-75V80H-40ZM-40 15C-20 -10 0 -40 5 -75C30 -75 35 -45 25 -15H75C95 -15 95 15 85 25C95 40 90 60 78 65C80 85 65 90 50 88H-40Z'],
  ['Share',GRN,960,'M-50 0L40 -55M-50 0L40 55M-50 0m-22 0a22 22 0 1 0 44 0a22 22 0 1 0 -44 0M40 -55m-22 0a22 22 0 1 0 44 0a22 22 0 1 0 -44 0M40 55m-22 0a22 22 0 1 0 44 0a22 22 0 1 0 -44 0'],
  ['Subscribe',YEL,1360,'M0 -75C-45 -75 -55 -20 -55 20L-78 58H78L55 20C55 -20 45 -75 0 -75ZM-14 78a14 14 0 0 0 28 0Z']];
 ic.forEach((q,i)=>{const ts=s[1]+1.0+.8*i,p=c((t-ts)/.8);if(p>0){const sc_=1+.12*Math.sin(Math.PI*c((t-ts-.5)/.6));L+=`<g transform="translate(${q[2]} 560) scale(${(1.5*sc_).toFixed(3)})"><path d="${q[3]}" pathLength="1" stroke="${q[1]}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 1" stroke-dashoffset="${(1-E3(p)).toFixed(4)}"/></g>`;X+=g(ts+.4,tx(q[2],790,q[0],{s:64,f:q[1]}))}});
 return `<defs><filter id="rough" filterUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><feTurbulence type="turbulence" baseFrequency=".04" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5"/></filter></defs><g filter="url(#rough)">${L}</g>${X}`};
const wmk='<text x="960" y="640" text-anchor="middle" font-family="Inter" font-weight="800" font-size="340" fill="#fff" opacity="0.035" letter-spacing="-8" transform="rotate(-18 960 540)">jnb99.9</text>';
const logoTop=()=>tx(1840,103,'jnb<tspan fill="'+LOGOA+'">99.9</tspan>',{a:'end',s:52,h:1,f:WHT})+tx(1840,158,(PART.lab||'Part ')+PN+' · Ch '+PART.ch,{a:'end',s:44,f:DIM});
const dotTop=T=>{const a=T/8*2*Math.PI;return `<circle cx="${(1740+Math.cos(a)*108).toFixed(1)}" cy="${(82+Math.sin(a)*48).toFixed(1)}" r="4.5" fill="${LOGOA}" opacity=".5"/>`};
const SC2=SC.map((sc,i)=>sc.type=='norm'?chalkNorm(sc):sc.type=='fun'?funChalk(sc):sc.type=='series'?seriesChalk(sc):sc.type=='thanks'?thanksChalk(sc):S[i][1]);
window.render=T=>{let a=0,i=0;while(i<S.length-1&&T>=a+S[i][0]){a+=S[i][0];i++}t=T-a;
 const out=i<S.length-1?c((S[i][0]-t)/.3):1,ty=SC[i].type;window.CLASSIC=(ty=='end'||ty=='stingv'||ty=='sting'||ty=='intro'||ty=='outro');
 if(ty=='end'||ty=='stingv')return `<rect width="1920" height="1080" fill="#000"/>${SC2[i]()}`;
 if(ty=='sting'||ty=='intro'||ty=='outro')return `<rect width="1920" height="1080" fill="#000"/><g opacity="${out.toFixed(3)}">${SC2[i]()}</g>`;
 if(ty=='fun'||ty=='series'||ty=='thanks')return `<rect width="1920" height="1080" fill="#000"/>${wmk}<g opacity="${out.toFixed(3)}">${SC2[i]()}</g>`;
 return `<rect width="1920" height="1080" fill="#000"/>${wmk}${logoTop()}${dotTop(T)}<g opacity="${out.toFixed(3)}">${SC2[i]()}</g>`};
