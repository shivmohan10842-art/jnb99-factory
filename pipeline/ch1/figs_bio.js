// Biology figures (own drawings, no NCERT art). Loaded after figs3.js. Pre-shift coords like figs2: x 80..940, y 470..960 (screen y = y-170).
const LEAF='#8DF0B0',CELLC='#7CC8FF';
const lerp=(a,b,u)=>a+(b-a)*u;
const itx=(x,y,str,col,sz=64,a='middle',ul=false)=>{const w=str.length*sz*.42;const x0=a=='middle'?x-w/2:x;return `<text x="${x}" y="${y}" font-size="${sz}" fill="${col}" text-anchor="${a}" font-style="italic" style="font-family:Handlee,sans-serif">${str}</text>`+(ul?`<path d="M${x0} ${y+12}H${x0+w}" stroke="${col}" stroke-width="4" fill="none"/>`:'')};
// ---- N1: one plant, many local names
F.bioN1=(s,p,k)=>{const t0=at(s,k),t2=at(s,k+2);const cx=480,cy=830;
 let o=g(t0,`<circle cx="${cx}" cy="${cy}" r="105" fill="rgba(255,176,32,.25)" stroke="${YEL}" stroke-width="6"/><path d="M${cx} ${cy-105}Q${cx+10} ${cy-150} ${cx+30} ${cy-165}" stroke="${LEAF}" stroke-width="8" fill="none"/><path d="M${cx+30} ${cy-150}Q${cx+95} ${cy-200} ${cx+130} ${cy-140}Q${cx+80} ${cy-110} ${cx+30} ${cy-150}Z" fill="rgba(141,240,176,.3)" stroke="${LEAF}" stroke-width="5"/>`);
 const bub=(x,y,txt,col,tt)=>g(tt,`<rect x="${x-170}" y="${y-48}" width="340" height="80" rx="40" fill="none" stroke="${col}" stroke-width="5"/>`+tx(x,y+8,txt,{s:44,f:col}));
 o+=bub(220,610,'aam',SKY,t0+1.0)+bub(740,610,'mango',GRN,t0+2.6)+bub(480,500,'another name…',PNK,t0+4.2);
 o+=g(t2,tx(cx,cy+190,'same plant, different names',{s:44,f:YEL}));
 return o};
// ---- N2: species count
F.bioN2=(s,p,k)=>{const t1=at(s,k+1);const u=c((t-t1)/3);const n=(1.7*u).toFixed(1);
 let o=g(at(s,k),tx(500,610,'Each different kind = one species',{s:44,f:WHT}));
 if(t>=t1){const cols=[LEAF,SKY,YEL,PNK,'#FF8A5B'];let d='';const N=Math.round(120*u);for(let i=0;i<N;i++){const x=150+(i%24)*30,y=720+Math.floor(i/24)*34;d+=cc(x,y,9,cols[(i*7)%5])}
  o+=d+tx(500,930,n+'–1.8 million species known',{s:44,f:YEL});if(t>=t1+3.2)o+=g(t1+3.2,tx(500,1000,'(new ones are still being found)',{s:44,f:DIM}))}
 return o};
// ---- N3: the binomial name
F.bioN3=(s,p,k)=>{const t0=at(s,k),t1=at(s,k+1),t2=at(s,k+2),t3=at(s,k+3),t4=at(s,k+4);
 let o='';
 if(t<t2)o+=g(t0,tx(480,600,'Carolus Linnaeus',{s:44,f:YEL})+tx(480,680,'Binomial nomenclature',{s:44,f:SKY}));
 if(t<t2)o+=g(t1,`<rect x="110" y="760" width="340" height="100" rx="20" fill="none" stroke="${GRN}" stroke-width="5"/>`+tx(280,825,'generic name',{s:44,f:GRN})+tx(500,825,'+',{s:60,f:WHT})+`<rect x="550" y="760" width="380" height="100" rx="20" fill="none" stroke="${SKY}" stroke-width="5"/>`+tx(740,825,'specific epithet',{s:44,f:SKY}));
 o+=g(t2,itx(100,640,'Mangifera indica',YEL,76,'start'));
 o+=g(t3,`<path d="M105 690Q105 730 125 730H355Q375 730 375 690" stroke="${GRN}" stroke-width="5" fill="none"/>`+tx(250,800,'genus',{s:44,f:GRN})+`<path d="M395 690Q395 730 415 730H575Q595 730 595 690" stroke="${SKY}" stroke-width="5" fill="none"/>`+tx(495,860,'specific epithet',{s:44,f:SKY}));
 o+=g(t4,itx(690,640,'Linn.',PNK,64,'start')+arrow(750,930,750,680,PNK,1,6)+tx(750,990,'author, in short',{s:44,f:PNK,a:'middle'}));
 return o};
// ---- N4: writing rules, correct vs wrong
F.bioN4=(s,p,k)=>{const t1=at(s,k+1),t2=at(s,k+2),t4=at(s,k+4),t5=at(s,k+5);
 let o=g(t1,tx(140,560,'printed:',{s:44,a:'start',f:DIM})+itx(420,560,'Mangifera indica',WHT,64,'start'));
 o+=g(t2,tx(140,690,'handwritten:',{s:44,a:'start',f:DIM})+`<text x="420" y="690" font-size="64" fill="${WHT}" style="font-family:Handlee,sans-serif">Mangifera</text><path d="M420 705H700" stroke="${YEL}" stroke-width="5"/><text x="730" y="690" font-size="64" fill="${WHT}" style="font-family:Handlee,sans-serif">indica</text><path d="M730 705H900" stroke="${YEL}" stroke-width="5"/>`);
 o+=g(t4,tx(140,830,'A',{s:44,a:'start',f:SKY})+itx(220,830,'Mangifera indica',WHT,64,'start')+tx(140,930,'B',{s:44,a:'start',f:SKY})+itx(220,930,'mangifera Indica',WHT,64,'start'));
 o+=g(t5,tx(800,830,'✓',{s:84,f:GRN})+tx(800,930,'✗',{s:84,f:PNK}));
 return o};
