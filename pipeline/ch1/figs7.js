// Ch7 (Alternating Current) figures. Loaded after figs6.js. Pre-shift coords: x 80..940, y 470..1000 (screen y = y-225).
const S7=S3;
const wire7=(pts,col=MUT,w=4)=>`<path d="M${pts.map(p=>p.join(' ')).join('L')}" stroke="${col}" stroke-width="${w}" fill="none"/>`;
const sine7=(x0,y0,w,a,t0,t1,col,sw=6,ph=0)=>{const p=[];for(let j=0;j<=80;j++){const t=t0+(t1-t0)*j/80;p.push(`${(x0+w*(t-t0)/(t1-t0)).toFixed(1)} ${(y0-a*Math.sin(t+ph)).toFixed(1)}`)}return `<path d="M${p.join('L')}" stroke="${col}" stroke-width="${sw}" fill="none"/>`};
const src7=(x,y,r)=>circ4(x,y,r,INK,5)+sine7(x-r*.6,y,r*1.2,r*.35,0,2*Math.PI,INK,4);
const res7=(x,y,w)=>{const n=6,d=w/n;let p=`${x} ${y}`;for(let i=0;i<n;i++)p+=`L${x+d*(i+.5)} ${y+(i%2?-22:22)}`;p+=`L${x+w} ${y}`;return `<path d="M${p}" stroke="${AMB}" stroke-width="6" fill="none"/>`};
const ind7=(x,y,w)=>{let o='';const n=4,d=w/n;for(let i=0;i<n;i++)o+=arc4(x+d*(i+.5),y,d/2,Math.PI,2*Math.PI,GRN2,6);return o};
const cap7=(x,y)=>ln(x-12,y-34,x-12,y+34,BLU,7)+ln(x+12,y-34,x+12,y+34,BLU,7);
// generic series loop: source on the left, elements on the top wire (kinds: 'R','L','C')
const loop7=(kinds,label)=>{const x1=200,x2=820,y1=680,y2=900,ym=790;let b='',e='',xs=[];const n=kinds.length;const gap=n===1?[450,570]:[300,720];
 b+=wire7([[x1,ym-42],[x1,y2],[x2,y2],[x2,y1],[x1,y1],[x1,ym+42]].slice(0,0))+wire7([[x1,ym+42],[x1,y2],[x2,y2],[x2,y1]])+wire7([[x1,ym-42],[x1,y1],[gap[0],y1]])+wire7([[gap[1],y1],[x2,y1]])+src7(x1,ym,42);
 const wd=(gap[1]-gap[0])/n;kinds.forEach((k,i)=>{const a=gap[0]+wd*i,bx=a+wd;const m=(a+bx)/2;
  if(i>0)e+='';
  if(k==='R')e+=wire7([[a,y1],[m-45,y1]],MUT,4)+res7(m-45,y1,90)+wire7([[m+45,y1],[bx,y1]],MUT,4)+lb(m,y1-45,'R',AMB,34);
  if(k==='L')e+=wire7([[a,y1],[m-48,y1]],MUT,4)+ind7(m-48,y1,96)+wire7([[m+48,y1],[bx,y1]],MUT,4)+lb(m,y1-45,'L',GRN2,34);
  if(k==='C')e+=wire7([[a,y1],[m-12,y1]],MUT,4)+cap7(m,y1)+wire7([[m+12,y1],[bx,y1]],MUT,4)+lb(m,y1-52,'C',BLU,34)});
  return [b,e,arrow(400,y2-30,640,y2-30,RED,1,6)+lb(520,y2-48,'i',RED,34)+lb(520,ym+10,'v = v_m sin ωt',INK,30,'middle')]};
F.c7ckt=(s,p,k)=>S7(s,k,p,loop7(p.k||['R'],p.l||''));
// voltage and current waves, current shifted by ph (radians)
const wave7=(x0,y0,w,t0,t1,ph,av,ai)=>ln(x0-20,y0,x0+w+20,y0,MUT,4)+ln(x0,y0-av-30,x0,y0+av+30,MUT,4);
F.c7wave=(s,p,k)=>{const ph=p.ph||0,x0=130,w=740,y0=760,av=130,ai=85;return S7(s,k,p,[wave7(x0,y0,w,0,4*Math.PI,ph,av,av)+lb(x0+w+22,y0-10,'ωt',MUT,28,'start'),
 sine7(x0,y0,w,av,0,4*Math.PI,BLU,7)+lb(x0+w/8+34,y0-av-14,'v',BLU,38),
 sine7(x0,y0,w,ai,0,4*Math.PI,AMB,7,ph)+lb(x0+3*w/8,y0+ai+40,'i',AMB,38),
 lb(500,y0+185,p.cap||'v and i in phase',GRN2,32)])};
F.c7rms=(s,p,k)=>{const x0=130,w=740,y0=730,a=120,r=a*0.7071;return S7(s,k,p,[wave7(x0,y0,w,0,4*Math.PI,0,a,a)+sine7(x0,y0,w,a,0,4*Math.PI,AMB,7)+lb(x0+w+22,y0-10,'ωt',MUT,28,'start')+lb(x0+w/8+30,y0-a-14,'i',AMB,36),
 ln(x0,y0-a,x0+w,y0-a,MUT,3,'8 8')+ln(x0,y0+a,x0+w,y0+a,MUT,3,'8 8')+lb(x0+w,y0-a-12,'i_m',INK,30,'end')+lb(x0+w,y0+a+36,'−i_m',INK,30,'end'),
 ln(x0,y0-r,x0+w,y0-r,GRN2,5,'14 8')+ln(x0,y0+r,x0+w,y0+r,GRN2,5,'14 8')+lb(x0+w,y0-r+34,'I = i_m/√2',GRN2,30,'end')+lb(x0+w,y0+r-12,'−I',GRN2,30,'end')])};
// phasor diagram (left) and graph (right); ph = angle of I relative to V (radians, + = I ahead)
F.c7pg=(s,p,k)=>{const ph=p.ph||0,ox=215,oy=790,t1=0.9,LV=190,LI=135;const ang=t=>-t;const pt=(L,t)=>[ox+L*Math.cos(t),oy-L*Math.sin(t)];
 const [vx,vy]=pt(LV,t1),[ix,iy]=pt(LI,t1+ph);
 const gx=520,gw=400,gy=790;
 return S7(s,k,p,[ln(ox-30,oy,ox+210,oy,MUT,4)+ln(ox,oy-210,ox,oy+80,MUT,4)+arrow(ox,oy,vx,vy,BLU,1,8)+lb(vx+10,vy-18,'V',BLU,40)+ln(vx,vy,vx,oy,BLU,3,'6 6')
   +ln(gx-10,gy,gx+gw+10,gy,MUT,4)+ln(gx,gy-190,gx,gy+190,MUT,4)+sine7(gx,gy,gw,150,0,2*Math.PI,BLU,6)+lb(gx+gw,gy+40,'ωt',MUT,26,'end')+cc(gx+gw*t1/(2*Math.PI),gy-150*Math.sin(t1),9,BLU),
  arrow(ox,oy,ix,iy,AMB,1,8)+lb(ix+(Math.abs(ph)<0.05?26:10),iy+(Math.abs(ph)<0.05?34:-18),'I',AMB,40)+ln(ix,iy,ix,oy,AMB,3,'6 6')+sine7(gx,gy,gw,95,0,2*Math.PI,AMB,6,ph)+cc(gx+gw*t1/(2*Math.PI),gy-95*Math.sin(t1+ph),9,AMB),
  (ph?arc4(ox,oy,70,-t1,-(t1+ph),GRN2,6):'')+lb(500,gy-235,p.cap||'',GRN2,30)])};
// Fig 7.11(a): I, V_R, V_L, V_C
F.c7ph11=(s,p,k)=>{const ox=250,oy=800;return S7(s,k,p,[ln(ox-30,oy,ox+420,oy,MUT,3)+arrow(ox,oy+10,ox+330,oy+10,AMB,1,9)+lb(ox+345,oy+50,'I, V_R',AMB,36,'start'),
  arrow(ox,oy,ox,oy-250,GRN2,1,9)+lb(ox+14,oy-262,'V_L (π/2 ahead of I)',GRN2,32,'start'),
  arrow(ox,oy,ox,oy+170,BLU,1,9)+lb(ox+14,oy+205,'V_C (π/2 behind I)',BLU,32,'start')])};
// Fig 7.11(b) and 7.12: right triangles
const tri7=(la,lb2,lc,ll,sub)=>{const ox=220,oy=880,a=330,b=230;return [wire7([[ox,oy],[ox+a,oy]],AMB,8)+lb(ox+a/2,oy+48,la,AMB,34),
  wire7([[ox+a,oy],[ox+a,oy-b]],GRN2,8)+lb(ox+a+16,oy-b/2,lb2,GRN2,32,'start'),
  arrow(ox,oy,ox+a,oy-b,BLU,1,9)+lb(ox+a/2-40,oy-b/2-24,lc,BLU,38)+arc4(ox,oy,80,-Math.atan2(b,a),0,RED,6)+lb(ox+112,oy-22,'φ',RED,38)]};
F.c7tri=(s,p,k)=>S7(s,k,p,tri7('V_R','V_C + V_L','V'));
F.c7imp=(s,p,k)=>S7(s,k,p,tri7('R','X_C − X_L','Z'));
// resonance curves
F.c7res=(s,p,k)=>{const x0=130,x1=920,yb=930,H=300;const X=u=>x0+(x1-x0)*(u-0.6)/0.8;const cur=(R,col)=>{const q=[];for(let j=0;j<=120;j++){const u=0.6+0.8*j/120;const i=100/Math.sqrt(R*R+Math.pow(1000*(u-1/u),2));q.push(`${X(u).toFixed(1)} ${(yb-H*i).toFixed(1)}`)}return `<path d="M${q.join('L')}" stroke="${col}" stroke-width="7" fill="none"/>`};
 return S7(s,k,p,[ln(x0-10,yb,x1+10,yb,MUT,4)+ln(x0,yb+10,x0,yb-H-60,MUT,4)+lb(x0+8,yb-H-66,'i_m',INK,32,'start')+lb(x1,yb+46,'ω',INK,32,'end')+ln(X(1),yb,X(1),yb-H-20,MUT,3,'8 8')+lb(X(1),yb+46,'ω₀',GRN2,34),
  cur(100,BLU)+ln(640,640,700,640,BLU,7)+lb(715,652,'R = 100 Ω',BLU,30,'start'),
  cur(200,AMB)+ln(640,700,700,700,AMB,7)+lb(715,712,'R = 200 Ω',AMB,30,'start')])};
// Fig 7.15: power-factor phasors
F.c7pf=(s,p,k)=>{const ox=190,oy=700,LV=520,ph=0.62,LI=380;const ix=ox+LI*Math.cos(ph),iy=oy+LI*Math.sin(ph),px=ox+LI*Math.cos(ph);
 return S7(s,k,p,[ln(ox-20,oy,ox+LV+60,oy,MUT,3)+arrow(ox,oy,ox+LV,oy,BLU,1,9)+lb(ox+LV+10,oy-18,'V',BLU,38,'start')+arrow(ox,oy,ix,iy,AMB,1,9)+lb(ix+18,iy+30,'I',AMB,38,'start')+arc4(ox,oy,90,0,ph,RED,6)+lb(ox+118,oy+44,'φ',RED,36),
  ln(ox,oy,px,oy,GRN2,10)+lb((ox+px)/2,oy-24,'I_p (power component)',GRN2,28)+ln(px,oy,ix,iy,RED,8)+lb(px+16,(oy+iy)/2+10,'I_q (wattless)',RED,28,'start'),
  arrow(px,oy,px,oy-(iy-oy),NEG,1,8)+lb(px+16,oy-(iy-oy)/2,"I'_q (capacitor, leading)",NEG,28,'start')])};
// Fig 7.16: transformer
const coilv7=(x,y0,n,rx,col)=>{let o='';for(let i=0;i<n;i++)o+=ell(x,y0+i*22,rx,11,col,5);return o};
const core7=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="rgba(150,165,190,.55)" stroke-width="30"/>`;
F.c7xfmr=(s,p,k)=>S7(s,k,p,[core7(120,600,300,220)+core7(570,600,300,220)+lb(270,880,'(a) coils one over the other',MUT,26)+lb(720,880,'(b) coils on separate limbs',MUT,26),
  coilv7(420,640,8,42,AMB)+coilv7(570,640,8,42,AMB)+lb(300,730,'N_p',AMB,32)+lb(690,730,'N_p',AMB,32),
  coilv7(420,640,8,58,GRN2)+coilv7(870,640,8,42,GRN2)+lb(420,572,'N_s',GRN2,32)+lb(790,730,'N_s',GRN2,32)]);
