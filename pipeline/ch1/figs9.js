// Ch9 (Ray Optics and Optical Instruments) figures. Loaded after figs8.js. Pre-shift coords: x 80..940, y 470..1000 (screen y = y-225).
const S9=S3;
const Y9=740;
const pl9=(pts,col=MUT,w=5,d)=>`<path d="M${pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}" stroke="${col}" stroke-width="${w}" fill="none" ${d?`stroke-dasharray="${d}"`:''}/>`;
const ax9=(x1,x2,y=Y9)=>ln(x1,y,x2,y,MUT,3);
const dsh9=(x1,y1,x2,y2,col=MUT,w=3)=>ln(x1,y1,x2,y2,col,w,'10 8');
// ray with a small arrow head at 58% of the segment
const ra9=(x1,y1,x2,y2,col=AMB,w=5)=>{const m=.58,d=0.05,mx=x1+(x2-x1)*m,my=y1+(y2-y1)*m;return ln(x1,y1,x2,y2,col,w)+arrow(mx-(x2-x1)*d/2,my-(y2-y1)*d/2,mx+(x2-x1)*d/2,my+(y2-y1)*d/2,col,1,w)};
// point at parameter t along the line from (x1,y1) through (x2,y2)
const al9=(x1,y1,x2,y2,t)=>[x1+(x2-x1)*t,y1+(y2-y1)*t];
// spherical mirror arc: pole (px,y), radius R, bulge +1 = surface bulges to the right (centre on the left); hx = side of the hatching
const mir9=(px,y,R,bulge,half,hole=0,hx=1,col=INK)=>{const cx=px-bulge*R;const X=h=>cx+bulge*Math.sqrt(R*R-h*h);let o='',hs='';const seg=(a,b)=>{const q=[];for(let j=0;j<=24;j++){const h=a+(b-a)*j/24;q.push([X(h),y+h])}o+=pl9(q,col,8);for(let j=0;j<=12;j++){const h=a+(b-a)*j/12;hs+=ln(X(h),y+h,X(h)+hx*16,y+h+13,MUT,3)}};
 if(hole>0){seg(-half,-hole);seg(hole,half)}else seg(-half,half);return o+hs};
const lensC9=(x,y,hh,col=BLU)=>`<path d="M${x} ${y-hh}Q${x+hh*.28} ${y} ${x} ${y+hh}Q${x-hh*.28} ${y} ${x} ${y-hh}Z" fill="rgba(110,150,230,.14)" stroke="${col}" stroke-width="6"/>`;
const lensV9=(x,y,hh,col=BLU)=>`<path d="M${x-hh*.1-6} ${y-hh}L${x+hh*.1+6} ${y-hh}Q${x+hh*.02} ${y} ${x+hh*.1+6} ${y+hh}L${x-hh*.1-6} ${y+hh}Q${x-hh*.02} ${y} ${x-hh*.1-6} ${y-hh}Z" fill="rgba(110,150,230,.14)" stroke="${col}" stroke-width="6"/>`;
const obj9=(x,y,hgt,col=AMB)=>arrow(x,y,x,y-hgt,col,1,8);
// intersection of a ray with a circle (the far point)
const hit9=(px,py,dx,dy,cx,cy,R)=>{const fx=px-cx,fy=py-cy,a=dx*dx+dy*dy,b=2*(fx*dx+fy*dy),c=fx*fx+fy*fy-R*R,D=Math.sqrt(Math.max(0,b*b-4*a*c)),t=(-b+D)/(2*a);return [px+dx*t,py+dy*t]};
// intersection of two lines (p + s d) and (q + t e)
const x9=(px,py,dx,dy,qx,qy,ex,ey)=>{const den=dx*ey-dy*ex,s=((qx-px)*ey-(qy-py)*ex)/den;return [px+dx*s,py+dy*s]};
// Snell refraction in 2D: d direction, N outward normal at the face (against d), n1 -> n2
const rf9=(d,N,n1,n2)=>{const ci=-(d[0]*N[0]+d[1]*N[1]),e=n1/n2,kk=1-e*e*(1-ci*ci);if(kk<0)return null;const q=e*ci-Math.sqrt(kk);return [e*d[0]+q*N[0],e*d[1]+q*N[1]]};
// Fig 9.1 reflection
F.c9refl=(s,p,k)=>{const x=510,y=830,i=Math.PI/4,L=250;return S9(s,k,p,[ln(190,y,830,y,INK,8)+dsh9(x,y,x,y-300,MUT,4)+lb(x+14,y-286,'normal',MUT,26,'start')+lb(300,y+50,'reflecting surface',MUT,26),
 ra9(x-L*Math.sin(i),y-L*Math.cos(i),x,y,AMB,7)+arc4(x,y,95,-Math.PI/2-i,-Math.PI/2,GRN2,6)+lb(x-80,y-112,'i',GRN2,36)+lb(x-L*Math.sin(i)-20,y-L*Math.cos(i)-14,'incident ray',AMB,26,'end'),
 ra9(x,y,x+L*Math.sin(i),y-L*Math.cos(i),BLU,7)+arc4(x,y,95,-Math.PI/2,-Math.PI/2+i,GRN2,6)+lb(x+80,y-112,"r′",GRN2,36)+lb(x+L*Math.sin(i)+20,y-L*Math.cos(i)-14,'reflected ray',BLU,26,'start')])};
// mirror terms: pole, centre of curvature, radius, principal axis
F.c9terms=(s,p,k)=>{const px=800,R=330,cx=px-R;return S9(s,k,p,[mir9(px,Y9,R,1,150)+cc(px,Y9,9,AMB)+lb(px-22,Y9+54,'P (pole)',AMB,30,'end')+lb(px+30,Y9-170,'concave mirror',MUT,26,'end'),
 cc(cx,Y9,9,GRN2)+lb(cx,Y9+54,'C (centre of curvature)',GRN2,28),
 ax9(110,900)+lb(130,Y9-26,'principal axis',MUT,26,'start')+arrow(cx,Y9-70,px,Y9-70,RED,1,6)+arrow(px,Y9-70,cx,Y9-70,RED,1,6)+lb((cx+px)/2,Y9-90,'R',RED,34)+dsh9(cx,Y9-70,cx,Y9,RED,3)+dsh9(px,Y9-70,px,Y9,RED,3)])};
// Cartesian sign convention
F.c9sign=(s,p,k)=>{const ox=520;return S9(s,k,p,[ax9(120,920)+ln(ox,570,ox,900,MUT,3)+cc(ox,Y9,9,INK)+lb(ox+14,Y9+44,'O',INK,32,'start'),
 ra9(130,Y9-70,420,Y9-70,AMB,7)+lb(275,Y9-96,'incident light',AMB,28),
 lb(740,Y9+96,'distances: +',GRN2,32)+arrow(640,Y9+116,840,Y9+116,GRN2,1,6)+lb(300,Y9+96,'distances: −',RED,32)+arrow(400,Y9+116,200,Y9+116,RED,1,6)+lb(ox+14,600,'heights: +',GRN2,30,'start')+lb(ox+14,890,'heights: −',RED,30,'start')])};
// Fig 9.3 parallel rays on (a) a concave and (b) a convex mirror
F.c9focus=(s,p,k)=>{const hs=[-95,-48,48,95];
 const pa=440,Ra=240,fa=Ra/2,Fa=pa-fa;let a=mir9(pa,Y9,Ra,1,125)+ax9(90,500)+lb(pa,Y9+46,'P',INK,28)+lb(265,935,'(a) concave mirror',MUT,26);let ra='';
 hs.forEach(h=>{const mx=pa-Ra+Math.sqrt(Ra*Ra-h*h),my=Y9+h,e=al9(mx,my,Fa,Y9,1.35);ra+=ra9(100,my,mx,my,BLU,4)+ln(mx,my,e[0],e[1],AMB,4)});
 const pb=830,Rb=200,fb=Rb/2,Fb=pb+fb;let b=mir9(pb,Y9,Rb,-1,110,0,1)+ax9(540,940)+lb(pb,Y9+46,'P',INK,28)+lb(735,935,'(b) convex mirror',MUT,26);let rb='';
 hs.forEach(h=>{const hh=h*.9,mx=pb+Rb-Math.sqrt(Rb*Rb-hh*hh),my=Y9+hh,d=[mx-Fb,my-Y9],e=[mx+d[0]*.8,my+d[1]*.8];rb+=ra9(560,my,mx,my,BLU,4)+ln(mx,my,e[0],e[1],AMB,4)+dsh9(mx,my,Fb,Y9,MUT,3)});
 return S9(s,k,p,[a+ra,b+rb,cc(Fa,Y9,9,GRN2)+lb(Fa,Y9+46,'F',GRN2,32)+cc(Fb,Y9,9,GRN2)+lb(Fb,Y9+46,'F',GRN2,32)])};
// Fig 9.4 geometry of f = R/2
F.c9fr=(s,p,k)=>{const R=360,cx=240,h=130,th=Math.asin(h/R),px=cx+R,Mx=cx+Math.sqrt(R*R-h*h),My=Y9-h,Fx=cx+R/(2*Math.cos(th)),Fa=cx+R/2;
 return S9(s,k,p,[mir9(px,Y9,R,1,170)+ax9(120,830)+cc(cx,Y9,8,GRN2)+lb(cx,Y9+46,'C',GRN2,32)+cc(Fx,Y9,8,AMB)+lb(Fx,Y9+46,'F',AMB,32)+lb(px+22,Y9+46,'P',INK,32,'start'),
  ra9(130,My,Mx,My,BLU,6)+dsh9(cx,Y9,Mx+36*Math.cos(th),My-36*Math.sin(th),GRN2,4)+arc4(cx,Y9,80,-th,0,GRN2,5)+lb(cx+104,Y9-16,'θ',GRN2,32)+lb(Mx+24,My-20,'M',INK,30,'start')+arc4(Mx,My,70,Math.PI-th,Math.PI,GRN2,5)+lb(Mx-104,My+22,'θ',GRN2,32),
  ln(Mx,My,Fx,Y9,AMB,6)+arc4(Fx,Y9,70,-2*th,0,RED,5)+lb(Fx+110,Y9-26,'2θ',RED,30)+dsh9(Mx,My,Mx,Y9,MUT,3)+lb(Mx-12,Y9+46,'D',INK,30,'end')])};
// Fig 9.5 real image by a concave mirror (object beyond C)
const mirImg9=(px,R,u,hgt)=>{const f=R/2,v=1/(1/f-1/u*(-1)*(-1)),cx=px-R};
F.c9ray=(s,p,k)=>{const px=850,R=300,cx=px-R,Fx=px-R/2,ox=250,oh=100,A=[ox,Y9-oh],f=-R/2,u=-(px-ox),v=1/(1/f-1/u),m=-v/u,ix=px+v,ih=m*oh,Ai=[ix,Y9-ih];
 const r1=hit9(A[0],A[1],1,0,cx,Y9,R),dC=[cx-A[0],Y9-A[1]],nC=Math.hypot(dC[0],dC[1]),r2=hit9(A[0],A[1],dC[0]/nC,dC[1]/nC,cx,Y9,R),dF=[Fx-A[0],Y9-A[1]],nF=Math.hypot(dF[0],dF[1]),r3=hit9(A[0],A[1],dF[0]/nF,dF[1]/nF,cx,Y9,R);
 return S9(s,k,p,[mir9(px,Y9,R,1,170)+ax9(110,920)+lb(px,Y9+46,'P',INK,28)+cc(Fx,Y9,7,AMB)+lb(Fx,Y9+46,'F',AMB,30)+cc(cx,Y9,7,GRN2)+lb(cx,Y9+46,'C',GRN2,30),
  obj9(ox,Y9,oh)+lb(ox-16,Y9-oh-8,'A',AMB,32,'end')+lb(ox,Y9+44,'B',AMB,30),
  ra9(A[0],A[1],r1[0],r1[1],AMB,4)+ra9(r1[0],r1[1],Ai[0],Ai[1],AMB,4)+ra9(A[0],A[1],r2[0],r2[1],BLU,4)+ln(r2[0],r2[1],Ai[0],Ai[1],BLU,4)+ra9(A[0],A[1],r3[0],r3[1],GRN2,4)+ra9(r3[0],r3[1],Ai[0],Ai[1],GRN2,4),
  arrow(ix,Y9,ix,Y9-ih,RED,1,8)+lb(ix-18,Y9-ih+34,'A′',RED,30,'end')+lb(ix-6,Y9-26,'B′',RED,28,'end')])};
// Fig 9.6 virtual images: (a) concave, object between P and F, (b) convex
F.c9virt=(s,p,k)=>{
 const pa=400,Ra=160,ca=pa-Ra,Fa=pa-Ra/2,ua=-40,oa=ca+(pa-ca)+ua,oh=40,fa=-Ra/2,va=1/(1/fa-1/ua),ia=pa+va,ih=-va/ua*oh*(-1)*(-1);
 const ox=pa+ua,Aa=[ox,Y9-oh],M1=hit9(Aa[0],Aa[1],1,0,ca,Y9,Ra),dd=[Aa[0]-ca,Aa[1]-Y9],nd=Math.hypot(dd[0],dd[1]),M2=hit9(Aa[0],Aa[1],dd[0]/nd,dd[1]/nd,ca,Y9,Ra),Ai=[ia,Y9-(va/ua)*oh];
 const ea=al9(Fa,Y9,M1[0],M1[1],-0.9);
 const A1=mir9(pa,Y9,Ra,1,95)+ax9(110,560)+lb(pa,Y9+44,'P',INK,26)+cc(Fa,Y9,7,AMB)+lb(Fa,Y9+44,'F',AMB,28)+lb(ca,Y9+44,'C',GRN2,28)+obj9(ox,Y9,oh)+ra9(Aa[0],Aa[1],M1[0],M1[1],AMB,4)+ln(M1[0],M1[1],ea[0],ea[1],AMB,4)+dsh9(M1[0],M1[1],Ai[0],Ai[1],AMB,3)+ra9(Aa[0],Aa[1],M2[0],M2[1],BLU,4)+ln(M2[0],M2[1],Aa[0],Aa[1]+0,BLU,0)+dsh9(M2[0],M2[1],Ai[0],Ai[1],BLU,3)+arrow(Ai[0],Y9,Ai[0],Ai[1],RED,1,7)+lb(260,935,'(a) concave, object between P and F',MUT,24);
 const pb=700,Rb=160,cb=pb+Rb,Fb=pb+Rb/2,ub=-120,obx=pb+ub,oh2=50,fb=Rb/2,vb=1/(1/fb-1/ub),ib=pb+vb,Ab=[obx,Y9-oh2],Mb=[cb-Math.sqrt(Rb*Rb-oh2*oh2),Y9-oh2],dc=[cb-Ab[0],Y9-Ab[1]],nc=Math.hypot(dc[0],dc[1]),Mc=[cb-Rb*dc[0]/nc,Y9-Rb*(-dc[1])/nc*(-1)*(-1)],Ib=[ib,Y9-(vb/ub)*oh2];
 const eb=[Mb[0]+(Mb[0]-Fb)*1.2,Mb[1]+(Mb[1]-Y9)*1.2];
 const B1=mir9(pb,Y9,Rb,-1,95,0,1)+ax9(540,940)+lb(pb,Y9+44,'P',INK,26)+cc(Fb,Y9,7,AMB)+lb(Fb,Y9+44,'F',AMB,28)+obj9(obx,Y9,oh2)+ra9(Ab[0],Ab[1],Mb[0],Mb[1],AMB,4)+ln(Mb[0],Mb[1],eb[0],eb[1],AMB,4)+dsh9(Mb[0],Mb[1],Ib[0],Ib[1],AMB,3)+ra9(Ab[0],Ab[1],Mc[0],Mc[1],BLU,4)+dsh9(Mc[0],Mc[1],Ib[0],Ib[1],BLU,3)+arrow(Ib[0],Y9,Ib[0],Ib[1],RED,1,7)+lb(735,935,'(b) convex mirror',MUT,24);
 return S9(s,k,p,[A1,B1])};
// Fig 9.8 Snell
F.c9snell=(s,p,k)=>{const x=520,y=740,i=50*Math.PI/180,r=Math.asin(Math.sin(i)/1.4),L=250,Lr=200;
 return S9(s,k,p,[ln(160,y,880,y,INK,6)+dsh9(x,y-250,x,y+210,MUT,4)+lb(840,y-26,'medium 1',MUT,28,'end')+lb(840,y+54,'medium 2',MUT,28,'end'),
  ra9(x-L*Math.sin(i),y-L*Math.cos(i),x,y,AMB,6)+arc4(x,y,90,-Math.PI/2-i,-Math.PI/2,GRN2,5)+lb(x-84,y-104,'i',GRN2,34),
  ra9(x,y,x+L*Math.sin(i),y-L*Math.cos(i),BLU,5)+arc4(x,y,90,-Math.PI/2,-Math.PI/2+i,GRN2,5)+lb(x+84,y-104,'i',GRN2,34),
  ra9(x,y,x+Lr*Math.sin(r),y+Lr*Math.cos(r),GRN2,6)+arc4(x,y,90,Math.PI/2-r,Math.PI/2,GRN2,5)+lb(x+60,y+130,'r',GRN2,34)])};
// Fig 9.9 rectangular slab
F.c9slab=(s,p,k)=>{const x0=330,x1=700,y0=600,y1=800,i=45*Math.PI/180,r=Math.asin(Math.sin(i)/1.5),Q=[440,y0],R=[Q[0]+(y1-y0)*Math.tan(r),y1],t=130;
 return S9(s,k,p,[`<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" fill="rgba(110,150,230,.16)" stroke="${BLU}" stroke-width="6"/>`+lb(x1-14,y0+34,'glass',BLU,28,'end')+lb(x0-16,y0-8,'air',MUT,26,'end')+dsh9(Q[0],y0-110,Q[0],y0+110,MUT,3)+dsh9(R[0],y1-110,R[0],y1+110,MUT,3),
  ra9(Q[0]-t*Math.sin(i)*1.15,y0-t*Math.cos(i)*1.15,Q[0],Q[1],AMB,6)+arc4(Q[0],y0,70,-Math.PI/2-i,-Math.PI/2,GRN2,5)+lb(Q[0]-62,y0-84,'i₁',GRN2,30),
  ra9(Q[0],Q[1],R[0],R[1],AMB,6)+arc4(Q[0],y0,70,Math.PI/2-r,Math.PI/2,GRN2,5)+lb(Q[0]+20,y0+100,'r₁',GRN2,30),
  ra9(R[0],R[1],R[0]+t*Math.sin(i),R[1]+t*Math.cos(i),AMB,6)+arc4(R[0],y1,70,Math.PI/2-i,Math.PI/2,GRN2,5)+lb(R[0]+90,y1+84,'r₂',GRN2,30),
  dsh9(Q[0],Q[1],Q[0]+(y1-y0)*Math.tan(i)+60,y1+60,RED,3)+arrow(R[0]+70,R[1]+70,R[0]+70+46,R[1]+70-46,RED,1,6)+arrow(R[0]+70+46,R[1]+70-46,R[0]+70,R[1]+70,RED,1,6)+lb(R[0]+140,R[1]+16,'lateral shift',RED,26,'start')])};
// Fig 9.10 apparent depth
F.c9appd=(s,p,k)=>{const x0=200,x1=740,ys=690,yb=900,cx=480,cy=878,h2=cy-ys,h1=h2/1.33,Ap=[cx,ys+h1],sx=55,S1=[cx+sx,ys],S2=[cx-sx,ys],dir=(S)=>[S[0]-Ap[0],S[1]-Ap[1]],d1=dir(S1),d2=dir(S2);
 return S9(s,k,p,[`<rect x="${x0}" y="${ys}" width="${x1-x0}" height="${yb-ys}" fill="rgba(70,130,220,.22)" stroke="${BLU}" stroke-width="5"/>`+lb(x0+14,ys+34,'water',BLU,28,'start')+lb(x0+14,ys-14,'air',MUT,26,'start'),
  cc(cx,cy,16,AMB)+lb(cx,cy+46,'coin',AMB,26),
  ra9(cx,cy,S1[0],S1[1],AMB,5)+ra9(S1[0],S1[1],S1[0]+d1[0]*.75,S1[1]+d1[1]*.75,AMB,5)+ra9(cx,cy,S2[0],S2[1],GRN2,5)+ra9(S2[0],S2[1],S2[0]+d2[0]*.75,S2[1]+d2[1]*.75,GRN2,5)+ell(S1[0]+d1[0]*.75+14,S1[1]+d1[1]*.75-20,34,22,INK,4)+lb(S1[0]+d1[0]*.75+14,S1[1]+d1[1]*.75-52,'eye',INK,26),
  dsh9(S1[0],S1[1],Ap[0],Ap[1],RED,3)+dsh9(S2[0],S2[1],Ap[0],Ap[1],RED,3)+cc(Ap[0],Ap[1],10,RED)+lb(Ap[0]-24,Ap[1]+8,'apparent position',RED,24,'end')+arrow(x1+30,ys,x1+30,Ap[1],RED,1,5)+lb(x1+44,(ys+Ap[1])/2+8,'h₁',RED,30,'start')+arrow(x1+110,ys,x1+110,cy,AMB,1,5)+lb(x1+124,(ys+cy)/2+8,'h₂',AMB,30,'start')])};
// Fig 9.11 total internal reflection
F.c9tir=(s,p,k)=>{const ys=700,A=[400,900],th=[20,35,48.75,65].map(d=>d*Math.PI/180),O=th.map(t=>[A[0]+(A[1]-ys)*Math.tan(t),ys]);
 const ray=(j,col)=>ra9(A[0],A[1],O[j][0],ys,col,4);
 const refr=(j,col)=>{const sr=Math.min(1,1.33*Math.sin(th[j])),r=Math.asin(sr),L=150;return ra9(O[j][0],ys,O[j][0]+L*Math.sin(r),ys-L*Math.cos(r),col,4)};
 const refl=(j,L,col,w)=>ln(O[j][0],ys,O[j][0]+L*Math.sin(th[j]),ys+L*Math.cos(th[j]),col,w);
 return S9(s,k,p,[ln(120,ys,900,ys,INK,6)+lb(130,ys-24,'air (rarer)',MUT,28,'start')+lb(130,ys+44,'water (denser)',MUT,28,'start')+cc(A[0],A[1],10,AMB)+lb(A[0]-18,A[1]+10,'A',AMB,32,'end')+O.map((q,j)=>lb(q[0]-14,ys-14,'O'+(j+1),MUT,24,'end')).join(''),
  ray(0,BLU)+refr(0,BLU)+refl(0,110,BLU,2)+ray(1,GRN2)+refr(1,GRN2)+refl(1,150,GRN2,3),
  ray(2,AMB)+ln(O[2][0],ys,O[2][0]+190,ys,AMB,5)+dsh9(O[2][0],ys-130,O[2][0],ys+110,MUT,3)+arc4(O[2][0],ys,70,Math.PI/2,Math.atan2(A[1]-ys,A[0]-O[2][0]),AMB,5)+lb(O[2][0]-70,ys+112,'i_c',AMB,32),
  ray(3,RED)+ra9(O[3][0],ys,O[3][0]+170*Math.sin(th[3]),ys+170*Math.cos(th[3]),RED,5)+lb(O[3][0]+80,ys+200,'total internal reflection',RED,26,'start')])};
// Fig 9.13 totally reflecting prisms
F.c9prismtir=(s,p,k)=>{const q=Math.SQRT1_2;
 const a=`<path d="M140 740L280 600L420 740Z" fill="rgba(110,150,230,.16)" stroke="${BLU}" stroke-width="6"/>`+ra9(210-90*q,670-90*q,210,670,AMB,6)+ln(210,670,280,740,AMB,6)+ra9(280,740,350,670,AMB,6)+ra9(350,670,350+90*q,670-90*q,AMB,6)+lb(280,800,'(a) bent by 90°',MUT,28);
 const b=`<path d="M560 600L840 600L700 740Z" fill="rgba(110,150,230,.16)" stroke="${BLU}" stroke-width="6"/>`+ra9(630,520,630,600,GRN2,6)+ln(630,600,630,670,GRN2,6)+ra9(630,670,770,670,GRN2,6)+ra9(770,670,770,600,GRN2,6)+ra9(770,600,770,520,GRN2,6)+lb(700,800,'(b) bent by 180°',MUT,28);
 return S9(s,k,p,[a,b])};
// Fig 9.14 optical fibre
F.c9fibre=(s,p,k)=>{const x0=130,x1=900,yc=740;return S9(s,k,p,[`<rect x="${x0}" y="${yc-90}" width="${x1-x0}" height="180" rx="14" fill="rgba(110,150,230,.16)" stroke="${BLU}" stroke-width="5"/>`+`<rect x="${x0}" y="${yc-35}" width="${x1-x0}" height="70" fill="rgba(150,200,255,.30)" stroke="${GRN2}" stroke-width="4"/>`,
  lb(520,yc-120,'cladding (lower refractive index)',BLU,28)+lb(520,yc+150,'core (higher refractive index)',GRN2,28),
  pl9([[x0,yc-20],[225,yc+35],[335,yc-35],[445,yc+35],[555,yc-35],[665,yc+35],[775,yc-35],[x1,yc+6]],AMB,6)+arrow(780,yc-34,860,yc-8,AMB,1,6)])};
// Fig 9.15 refraction at a spherical surface
F.c9sph=(s,p,k)=>{const O=[100,Y9],P=395,R=70,cx=P+R,h=25,N=[cx-Math.sqrt(R*R-h*h),Y9-h],I=[795,Y9],Mx=N[0];
 const sd=(N[0]-cx)/R,sy=(N[1]-Y9)/R;
 const arcp=[];for(let j=-12;j<=12;j++){const t=j/12*0.85;arcp.push([cx-R*Math.cos(t),Y9+R*Math.sin(t)])}
 const aO=Math.atan2(O[1]-N[1],O[0]-N[0]),aN=Math.atan2(sy,sd),aI=Math.atan2(I[1]-N[1],I[0]-N[0]),aC=Math.atan2(Y9-N[1],cx-N[0]);
 return S9(s,k,p,[pl9(arcp,INK,8)+ax9(90,920)+cc(O[0],Y9,8,AMB)+lb(O[0],Y9+44,'O',AMB,30)+cc(cx,Y9,8,GRN2)+lb(cx,Y9+44,'C',GRN2,30)+cc(I[0],Y9,8,RED)+lb(I[0],Y9+44,'I',RED,30)+lb(240,600,'medium n₁',MUT,28)+lb(690,600,'medium n₂',MUT,28),
  ra9(O[0],O[1],N[0],N[1],AMB,5)+lb(N[0]-6,N[1]-36,'N',INK,28)+dsh9(cx,Y9,N[0]+sd*60,N[1]+sy*60,GRN2,3)+arc4(N[0],N[1],54,aO,aN+2*Math.PI*0+(aN<aO?2*Math.PI:0),GRN2,4)+lb(N[0]-86,N[1]-10,'i',GRN2,30),
  ra9(N[0],N[1],I[0],I[1],BLU,5)+arc4(N[0],N[1],60,aI,aC,GRN2,4)+lb(N[0]+74,N[1]+36,'r',GRN2,30)+dsh9(N[0],N[1],Mx,Y9,MUT,3)+lb(Mx-4,Y9+44,'M',INK,26)])};
// Fig 9.16 refraction by a lens: two surfaces
F.c9lens2=(s,p,k)=>{const R1=200,R2=200,B=450,D=550,C1=B+R1,C2=D-R2,hh=132,O=[130,Y9],I=[760,Y9],I1=[880,Y9],y1=Y9-60;
 const N1=[C1-Math.sqrt(R1*R1-60*60),y1];const sl=(I1[1]-N1[1])/(I1[0]-N1[0]);let N2=[540,y1+sl*(540-N1[0])];for(let q=0;q<6;q++){const yy=N2[1]-Y9;N2=[C2+Math.sqrt(R2*R2-yy*yy),N1[1]+sl*(C2+Math.sqrt(R2*R2-yy*yy)-N1[0])]}
 const left=[],right=[];for(let j=-12;j<=12;j++){const y=j/12*hh;left.push([C1-Math.sqrt(R1*R1-y*y),Y9+y]);right.push([C2+Math.sqrt(R2*R2-y*y),Y9+y])}
 return S9(s,k,p,[`<path d="M${left.map(q=>q.join(' ')).join('L')}L${right.slice().reverse().map(q=>q.join(' ')).join('L')}Z" fill="rgba(110,150,230,.16)" stroke="${BLU}" stroke-width="6"/>`+ax9(90,920)+cc(O[0],Y9,8,AMB)+lb(O[0],Y9+44,'O',AMB,30)+cc(C1,Y9,6,GRN2)+lb(C1,Y9+44,'C₁',GRN2,26)+cc(C2,Y9,6,GRN2)+lb(C2,Y9+44,'C₂',GRN2,26)+lb(B-30,Y9+44,'B',INK,24)+lb(D+30,Y9+44,'D',INK,24),
  ra9(O[0],O[1],N1[0],N1[1],AMB,5)+ln(N1[0],N1[1],N2[0],N2[1],AMB,5)+dsh9(N2[0],N2[1],I1[0],I1[1],MUT,3)+cc(I1[0],Y9,8,MUT)+lb(I1[0],Y9+44,'I₁',MUT,28),
  ra9(N2[0],N2[1],I[0],I[1],GRN2,5)+cc(I[0],Y9,8,RED)+lb(I[0],Y9+44,'I',RED,30)])};
// Fig 9.17 rays through a lens: (a) convex, (b) concave
F.c9lensray=(s,p,k)=>{
 const lx=290,f=90,u=-170,oh=60,v=1/(1/f+1/u),ix=lx+v,ih=-(v/u)*oh*(-1)*(-1),A=[lx+u,Y9-oh],Ai=[ix,Y9+(v/(-u))*oh];
 const a=lensC9(lx,Y9,130)+ax9(90,520)+cc(lx-f,Y9,7,AMB)+lb(lx-f,Y9+46,'F',AMB,28)+cc(lx+f,Y9,7,AMB)+lb(lx+f,Y9+46,"F′",AMB,28)+obj9(A[0],Y9,oh)+
  ra9(A[0],A[1],lx,A[1],AMB,4)+ln(lx,A[1],Ai[0],Ai[1],AMB,4)+ra9(A[0],A[1],lx,Y9,BLU,4)+ln(lx,Y9,Ai[0],Ai[1],BLU,4)+ra9(A[0],A[1],lx,Ai[1],GRN2,4)+ln(lx,Ai[1],Ai[0],Ai[1],GRN2,4)+arrow(Ai[0],Y9,Ai[0],Ai[1],RED,1,7)+lb(290,935,'(a) convex lens: real, inverted image',MUT,24);
 const mx=730,fb=-90,ub=-150,vb=1/(1/fb+1/ub),Bt=[mx+ub,Y9-oh],Bi=[mx+vb,Y9-(vb/ub)*oh],Fb=[mx+fb,Y9];
 const d1=[mx-Fb[0],Bt[1]-Y9],e1=[mx+130,Bt[1]+130*d1[1]/d1[0]];
 const b=lensV9(mx,Y9,130)+ax9(530,940)+cc(Fb[0],Y9,7,AMB)+lb(Fb[0],Y9+46,'F',AMB,28)+cc(mx-fb,Y9,7,AMB)+lb(mx-fb,Y9+46,"F′",AMB,28)+obj9(Bt[0],Y9,oh)+
  ra9(Bt[0],Bt[1],mx,Bt[1],AMB,4)+ln(mx,Bt[1],e1[0],e1[1],AMB,4)+dsh9(mx,Bt[1],Fb[0],Fb[1],AMB,3)+ra9(Bt[0],Bt[1],mx,Y9,BLU,4)+ln(mx,Y9,mx+130,Y9+130*(Y9-Bt[1])/(mx-Bt[0])*(-1)*(-1)*(-1)*(-1),BLU,4)+arrow(Bi[0],Y9,Bi[0],Bi[1],RED,1,7)+lb(735,935,'(b) concave lens: virtual, erect image',MUT,24);
 return S9(s,k,p,[a,b])};
// Fig 9.18 power of a lens
F.c9power=(s,p,k)=>{const lx=360,h=100,f=330,Fx=lx+f;return S9(s,k,p,[lensC9(lx,Y9,160)+ax9(100,900)+cc(Fx,Y9,8,AMB)+lb(Fx,Y9+46,"F′",AMB,30),
  ra9(110,Y9-h,lx,Y9-h,BLU,6)+arrow(lx-60,Y9-h+4,lx-60,Y9-4,GRN2,1,4)+arrow(lx-60,Y9-4,lx-60,Y9-h+4,GRN2,1,4)+lb(lx-90,Y9-h/2+10,'h',GRN2,32,'end'),
  ra9(lx,Y9-h,Fx,Y9,AMB,6)+dsh9(lx,Y9-h,Fx+60,Y9-h,MUT,3)+arc4(lx,Y9-h,110,0,Math.atan2(h,f),RED,5)+lb(lx+150,Y9-h+38,'δ',RED,34)+arrow(lx,Y9+70,Fx,Y9+70,GRN2,1,5)+arrow(Fx,Y9+70,lx,Y9+70,GRN2,1,5)+lb((lx+Fx)/2,Y9+110,'f',GRN2,34)])};
// Fig 9.19 two thin lenses in contact
F.c9comb=(s,p,k)=>{const xa=480,xb=525,O=[150,Y9],I1=[780,Y9],I=[680,Y9],y1=Y9-70,B=[xb,y1+(I1[1]-y1)*(xb-xa)/(I1[0]-xa)];return S9(s,k,p,[lensC9(xa,Y9,150)+lensC9(xb,Y9,150,GRN2)+ax9(100,900)+cc(O[0],Y9,8,AMB)+lb(O[0],Y9+44,'O',AMB,30)+lb(xa-34,Y9-170,'A',BLU,30)+lb(xb+34,Y9-170,'B',GRN2,30)+lb((xa+xb)/2,Y9+44,'P',INK,28),
  ra9(O[0],O[1],xa,y1,AMB,5)+ln(xa,y1,B[0],B[1],AMB,5)+dsh9(B[0],B[1],I1[0],I1[1],MUT,3)+cc(I1[0],Y9,8,MUT)+lb(I1[0],Y9+44,'I₁',MUT,28),
  ra9(B[0],B[1],I[0],I[1],GRN2,5)+cc(I[0],Y9,8,RED)+lb(I[0],Y9+44,'I',RED,30)])};
// Fig 9.21 prism
F.c9prism=(s,p,k)=>{const A=[520,540],Bv=[330,870],Cv=[710,870],n=1.5,i=50*Math.PI/180;
 const N1=[-0.8666,-0.4993],N2=[0.8666,-0.4993];const ang=Math.atan2(-N1[1],-N1[0])-i;const d=[Math.cos(ang),Math.sin(ang)];
 const Q=[A[0]+.55*(Bv[0]-A[0]),A[1]+.55*(Bv[1]-A[1])];const t1=rf9(d,N1,1,n);const R=x9(Q[0],Q[1],t1[0],t1[1],A[0],A[1],Cv[0]-A[0],Cv[1]-A[1]);const t2=rf9(t1,[-N2[0],-N2[1]],n,1);
 const S0=[Q[0]-d[0]*200,Q[1]-d[1]*200],E=[R[0]+t2[0]*230,R[1]+t2[1]*230];const Dv=x9(Q[0],Q[1],d[0],d[1],R[0],R[1],t2[0],t2[1]);
 const Nn=x9(Q[0],Q[1],-N1[0],-N1[1],R[0],R[1],-N2[0],-N2[1]);
 return S9(s,k,p,[`<path d="M${A.join(' ')}L${Bv.join(' ')}L${Cv.join(' ')}Z" fill="rgba(110,150,230,.16)" stroke="${BLU}" stroke-width="6"/>`+lb(A[0],A[1]-14,'A',INK,32)+lb(Bv[0]-22,Bv[1]+30,'B',INK,32)+lb(Cv[0]+22,Cv[1]+30,'C',INK,32)+lb(Q[0]-34,Q[1]-4,'Q',INK,28,'end')+lb(R[0]+34,R[1]-4,'R',INK,28,'start'),
  ra9(S0[0],S0[1],Q[0],Q[1],AMB,6)+ln(Q[0],Q[1],R[0],R[1],AMB,6)+dsh9(Q[0]+N1[0]*80,Q[1]+N1[1]*80,Nn[0],Nn[1],MUT,3)+lb(S0[0]-6,S0[1]-12,'P',AMB,30,'end')+lb(Q[0]-40,Q[1]+60,'i',GRN2,28)+lb(Q[0]+52,Q[1]+4,'r₁',GRN2,28),
  ra9(R[0],R[1],E[0],E[1],AMB,6)+dsh9(R[0]+N2[0]*80,R[1]+N2[1]*80,Nn[0],Nn[1],MUT,3)+lb(R[0]-48,R[1]+4,'r₂',GRN2,28)+lb(R[0]+64,R[1]+54,'e',GRN2,28)+lb(E[0],E[1]+30,'S',AMB,30),
  dsh9(Q[0],Q[1],Dv[0],Dv[1],RED,3)+dsh9(R[0],R[1],Dv[0],Dv[1],RED,3)+lb(Dv[0]+16,Dv[1]+4,'δ',RED,34,'start')])};
// Fig 9.22 deviation against incidence
F.c9dev=(s,p,k)=>{const x0=160,y0=880,mx=500,my=800,c=0.0022,Y=x=>my-c*(x-mx)*(x-mx);const q=[];for(let x=260;x<=740;x+=10)q.push([x,Y(x)]);
 const dx=Math.sqrt(90/c),yh=my-90;return S9(s,k,p,[ln(x0-10,y0,900,y0,MUT,4)+ln(x0,y0+10,x0,540,MUT,4)+lb(900,y0+46,'i',INK,34,'end')+lb(x0+14,556,'δ',INK,36,'start'),
  pl9(q,AMB,7),
  dsh9(mx,my,mx,y0,GRN2,3)+dsh9(x0,my,mx,my,GRN2,3)+cc(mx,my,9,GRN2)+lb(x0-10,my+10,'D_m',GRN2,32,'end')+lb(mx,y0+46,'i = e',GRN2,30)+dsh9(x0,yh,mx+dx+20,yh,MUT,3)+cc(mx-dx,yh,8,RED)+cc(mx+dx,yh,8,RED)+dsh9(mx-dx,yh,mx-dx,y0,RED,2)+dsh9(mx+dx,yh,mx+dx,y0,RED,2)+lb(mx-dx,y0+46,'i',RED,28)+lb(mx+dx,y0+46,'e',RED,28)])};
// Fig 9.23 simple microscope: image formed at the near point side (virtual)
F.c9simple=(s,p,k)=>{const lx=400,f=120,u=-70,oh=50,v=1/(1/f+1/u),A=[lx+u,Y9-oh],Ai=[lx+v,Y9+(v/(-u))*oh*(-1)*(-1)*(-1)];const Aimg=[lx+v,Y9-(v/u)*oh];
 const e1=[lx+200,A[1]+200*(Y9-A[1])/f],e2=[lx+200,Y9+200*(Y9-A[1])/(lx-A[0])*(-1)*(-1)*(-1)*(-1)];
 return S9(s,k,p,[lensC9(lx,Y9,140)+ax9(100,820)+cc(lx-f,Y9,7,AMB)+lb(lx-f,Y9+46,'F',AMB,28)+cc(lx+f,Y9,7,AMB)+lb(lx+f,Y9+46,"F′",AMB,28)+obj9(A[0],Y9,oh)+lb(A[0]+14,Y9+84,'object',AMB,24),
  ra9(A[0],A[1],lx,A[1],AMB,4)+ln(lx,A[1],lx+210,A[1]+210*(Y9-A[1])/f,AMB,4)+ra9(A[0],A[1],lx,Y9,BLU,4)+ln(lx,Y9,lx+210,Y9+210*(Y9-A[1])/(lx-A[0]),BLU,4)+ell(740,860,34,22,INK,4)+lb(740,910,'eye',INK,26),
  dsh9(lx,A[1],Aimg[0],Aimg[1],MUT,3)+dsh9(lx,Y9,Aimg[0],Aimg[1],MUT,3)+arrow(Aimg[0],Y9,Aimg[0],Aimg[1],RED,1,7)+lb(Aimg[0]-12,Aimg[1]-12,'virtual image',RED,26,'end')])};
// Fig 9.24 compound microscope
F.c9comp=(s,p,k)=>{const lo=250,fo=60,le=700,fe=150,oh=20,A=[175,Y9-oh],Ii=[lo+300,Y9+80],Fo2=lo+fo,Fe1=le-fe;
 const sl1=(Fo2-lo)?(Y9-A[1])/(Fo2-lo):0;const y1x=x=>A[1]+sl1*(x-lo);const chief=[(Y9-Ii[1])/(le-Ii[0])];const cs=(Y9-Ii[1])/(le-Ii[0]);
 const e=x=>[x,Y9+cs*(x-le)];
 return S9(s,k,p,[lensC9(lo,Y9,160)+lensC9(le,Y9,150)+ax9(100,930)+lb(lo,Y9-176,'objective',BLU,26)+lb(le,Y9-166,'eyepiece',BLU,26)+cc(Fo2,Y9,7,AMB)+lb(Fo2,Y9-24,"F′o",AMB,24)+cc(Fe1,Y9,7,AMB)+lb(Fe1,Y9-24,'Fe',AMB,24)+obj9(A[0],Y9,oh)+lb(A[0],Y9+44,'object',AMB,24),
  ra9(A[0],A[1],lo,A[1],AMB,4)+ln(lo,A[1],Ii[0],Ii[1],AMB,4)+ra9(A[0],A[1],lo,Y9,BLU,4)+ln(lo,Y9,Ii[0],Ii[1],BLU,4)+arrow(Ii[0],Y9,Ii[0],Ii[1],RED,1,7)+lb(Ii[0]-12,Ii[1]+8,'first image',RED,24,'end'),
  ra9(Ii[0],Ii[1],le,Y9,BLU,4)+ln(le,Y9,900,Y9+cs*(900-le),BLU,4)+ln(Ii[0],Ii[1],le,y1x(le)+(Ii[1]-y1x(Ii[0])),AMB,4)+ln(le,Ii[1]+(le-Ii[0])*sl1,900,Ii[1]+(le-Ii[0])*sl1+cs*(900-le),AMB,4)+arrow(Fo2,905,Fe1,905,GRN2,1,5)+arrow(Fe1,905,Fo2,905,GRN2,1,5)+lb((Fo2+Fe1)/2,945,'L (tube length)',GRN2,28)])};
// Fig 9.25 refracting telescope
F.c9tele=(s,p,k)=>{const lo=200,fo=330,fe=90,le=lo+fo+fe,al=7*Math.PI/180,ta=Math.tan(al),Fi=lo+fo;const Ii=[Fi,Y9+fo*ta];const cs=(Y9-Ii[1])/(le-Ii[0]);
 const x0=90;const up=120;const rc=[x0,Y9-(lo-x0)*ta],ru=[x0,Y9-up-(lo-x0)*ta];
 const sl=(Ii[1]-(Y9-up))/(Fi-lo),yE=Ii[1]+(le-Fi)*sl,yC=Ii[1]+(le-Fi)*ta;
 return S9(s,k,p,[lensC9(lo,Y9,220)+lensC9(le,Y9,90)+ax9(90,920)+lb(lo,Y9-236,'objective',BLU,26)+lb(le,Y9-106,'eyepiece',BLU,26)+cc(Fi,Y9,7,AMB)+lb(Fi+14,Y9+176,'F′o = Fe',AMB,24,'start')+lb(540,Y9-140,'real image',RED,24)+dsh9(Fi,Y9-90,Fi,Y9+130,RED,3),
  ra9(rc[0],rc[1],lo,Y9,BLU,4)+ln(lo,Y9,Ii[0],Ii[1],BLU,4)+ra9(ru[0],ru[1],lo,Y9-up,AMB,4)+ln(lo,Y9-up,Ii[0],Ii[1],AMB,4)+arc4(lo,Y9,80,0,al,GRN2,4)+lb(lo+110,Y9+30,'α',GRN2,30)+lb(172,Y9+112,'object at ∞',MUT,22,'end'),
  ln(Ii[0],Ii[1],le,Y9,BLU,4)+ln(le,Y9,900,Y9+cs*(900-le),BLU,4)+ln(Ii[0],Ii[1],le,yE,AMB,4)+ln(le,yE,900,yE+cs*(900-le),AMB,4)+ln(Ii[0],Ii[1],le,yC,BLU,0)+arc4(le,Y9,70,Math.atan(cs),0,GRN2,4)+lb(le+110,Y9-26,'β',GRN2,30)+arrow(lo,Y9+250,le,Y9+250,GRN2,1,5)+arrow(le,Y9+250,lo,Y9+250,GRN2,1,5)+lb((lo+le)/2,Y9+292,'tube length = f_o + f_e',GRN2,28)])};
// Fig 9.26 Cassegrain telescope
F.c9cass=(s,p,k)=>{const pp=780,R=600,cx=pp-R,F=[870,Y9],xs=560,hs=130;
 const hit=h=>[cx+Math.sqrt(R*R-h*h),Y9+h];const Fp=cx+R/2;const hh=[-130,130];
 const sec=(h)=>{const M=hit(h),sl=(Y9-M[1])/(Fp-M[0]);return [xs,M[1]+sl*(xs-M[0])]};
 return S9(s,k,p,[mir9(pp,Y9,R,1,175,32,1)+mir9(xs+6,Y9,120,1,70,0,-1)+ax9(90,930)+lb(pp+60,Y9-206,'primary (concave)',MUT,26,'end')+lb(xs-70,Y9-206,'secondary (convex)',MUT,26,'end')+ln(xs-70,Y9-194,xs-4,Y9-74,MUT,2)+lb(pp+16,Y9-48,'hole',MUT,22,'start'),
  hh.map(h=>{const M=hit(h);return ra9(110,Y9+h,M[0],M[1],BLU,4)}).join(''),
  hh.map(h=>{const M=hit(h),S=sec(h);return ln(M[0],M[1],S[0],S[1],AMB,4)+ra9(S[0],S[1],F[0],F[1],GRN2,4)}).join('')+cc(F[0],F[1],8,RED)+lb(F[0]+8,F[1]+46,'focus',RED,26)])};
