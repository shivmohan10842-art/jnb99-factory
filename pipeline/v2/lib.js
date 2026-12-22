const M=String.raw;const INK='#F4F1EA',AMB='#FFB020',BLU='#7CC4FF',MUT='#A9B6C8',CARD='#1A2A44',RED='#FF6B5E',NEG='#5AA9FF';
const c=x=>Math.max(0,Math.min(1,x)), ease=x=>{x=c(x);return x*x*(3-2*x)};
let t=0; // local scene time
const A=(at,d=.5)=>ease((t-at)/d);
const g=(at,body)=>`<g opacity="${A(at).toFixed(3)}" transform="translate(0 ${((1-A(at))*18).toFixed(1)})">${body}</g>`;
const MC={};
function math(x,y,tex,o){const s=(o.s||44)*1.08,key=tex+'|'+s;if(!MC[key]){const e=MathJax.tex2svg(tex,{display:true}).querySelector('svg');MC[key]={vb:e.getAttribute('viewBox').split(' ').map(Number),in:e.innerHTML}}
const m=MC[key],vb=m.vb;let k=s/1000;const max=o.max||(o.a?900:960);if(vb[2]*k>max)k=max/vb[2];const w=vb[2]*k,h=vb[3]*k;const left=o.a==='start'?x:o.a==='end'?x-w:x-w/2;const top=o.c?y-h/2:y+vb[1]*k;const col=o.f||INK;
return `<svg x="${left}" y="${top}" width="${w}" height="${h}" viewBox="${vb.join(' ')}" color="${col}" overflow="visible"><g stroke="${col}" stroke-width="${(o.w||500)>=700?22:0}">${m.in}</g></svg>`}
const isM=s=>typeof s==='string'&&s[0]==='$';
function tx(x,y,s,o={}){if(isM(s))return math(x,y,s.slice(1),o);return `<text x="${x}" y="${y}" font-size="${o.s||44}" fill="${o.f||INK}" text-anchor="${o.a||'middle'}" font-weight="${o.w||500}" ${o.h?'class="h"':''}>${s}</text>`}
const sub=x=>`<tspan font-size="65%" dy="10">${x}</tspan><tspan dy="-10" font-size="1">\u200b</tspan>`;
const sup=x=>`<tspan font-size="65%" dy="-18">${x}</tspan><tspan dy="18" font-size="1">\u200b</tspan>`;
function arrow(x1,y1,x2,y2,col,k=1,w=9){if(k<=0.02)return'';const ex=x1+(x2-x1)*k,ey=y1+(y2-y1)*k,a=Math.atan2(ey-y1,ex-x1),L=Math.min(30,Math.hypot(ex-x1,ey-y1));
return `<path d="M${x1} ${y1}L${ex-Math.cos(a)*L*.7} ${ey-Math.sin(a)*L*.7}" stroke="${col}" stroke-width="${w}" fill="none"/><path d="M${ex} ${ey}L${ex-L*Math.cos(a-.45)} ${ey-L*Math.sin(a-.45)}L${ex-L*Math.cos(a+.45)} ${ey-L*Math.sin(a+.45)}Z" fill="${col}"/>`}
const q=(x,y,pos,r=40)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${pos?RED:NEG}"/>`+tx(x,y+17,pos?'+q':'−q',{s:40,f:'#0F1B2D',w:700});
const line=(x1,y1,x2,y2,col=MUT,dash='12 12',w=4)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${col}" stroke-width="${w}" stroke-dasharray="${dash}" fill="none"/>`;
const box=(y,h,body,col=CARD)=>`<rect x="70" y="${y}" width="940" height="${h}" rx="28" fill="${col}"/>`+body;
const tall=s=>isM(s)&&/frac|sqrt|int|oint/.test(s);
const result=(at,y,f,note)=>{const t_=tall(f),H=note?(t_?250:210):(t_?190:150);return g(at,`<rect x="70" y="${y}" width="940" height="${H}" rx="28" fill="${AMB}"/>`+(isM(f)?math(540,y+(note?(t_?92:68):H/2),f.slice(1),{s:t_?54:58,f:'#0F1B2D',w:700,c:1}):tx(540,y+96,f,{s:62,f:'#0F1B2D',w:700}))+(note?tx(540,y+H-38,note,{s:36,f:'#0F1B2D'}):''))};
const title=(n,s)=>tx(70,290,n,{a:'start',s:36,f:BLU,w:600})+tx(70,375,s,{a:'start',s:70,h:1});
const pair=(cx,y,half)=>q(cx-half,y,0)+q(cx+half,y,1);

const L=(at,y,s,o={})=>g(at,tx(540,y,s,o));
function card(at,y,name,col,lines){const hs=lines.map(l=>tall(l)?100:60),H=105+hs.reduce((a,b)=>a+b,0)+12;let yy=y+105,body='';lines.forEach((l,i)=>{body+=isM(l)?math(120,yy+hs[i]/2,l.slice(1),{s:37,a:'start',c:1}):tx(120,yy+hs[i]/2+13,l,{a:'start',s:37});yy+=hs[i]});
return [g(at,box(y,H,`<rect x="70" y="${y}" width="14" height="${H}" fill="${col}"/>`+tx(120,y+72,name,{a:'start',s:48,f:col,w:700})+body)),H]}
const remarks=(B,N,J)=>{let y=345,out=tx(540,285,'Exam remarks',{s:68,h:1});[[.4,'BOARDS',AMB,B],[4,'NEET',BLU,N],[8,'JEE','#FF8FB1',J]].forEach(([a,n,col,l])=>{const [s,H]=card(a,y,n,col,l);out+=s;y+=H+24});window.maxY=Math.max(window.maxY||0,y);return out};
const table=(head,R)=>{const hs=R.map(r=>tall(r[1])?138:104);let y=345,out=tx(540,285,head,{s:62,h:1});R.forEach((r,i)=>{const h=hs[i];out+=g(.2+i*.15,box(y,h-12,tx(105,y+(h-12)/2+13,r[0],{a:'start',s:34,f:BLU,w:600})+(isM(r[1])?math(975,y+(h-12)/2,r[1].slice(1),{s:38,a:'end',c:1,max:560}):tx(975,y+(h-12)/2+14,r[1],{a:'end',s:38,w:600}))));y+=h});window.maxY=Math.max(window.maxY||0,y+90);return out+g(2,tx(540,y+70,'Screenshot and save',{s:46,f:AMB,w:700}))};
const rows=(R,y0,step)=>R.map(([at,h,s],i)=>g(at,box(y0+i*step,step-24,tx(110,y0+62+i*step,h,{a:'start',s:44,f:AMB,w:700})+(isM(s)?math(110,y0+(step-24+78)/2+i*step,s.slice(1),{s:40,a:'start',c:1}):tx(110,y0+126+i*step,s,{a:'start',s:37}))))).join('');
const title1=(a,b,c,dd)=>tx(540,760,a,{s:dd||120,h:1})+tx(540,920,b,{s:dd?dd+20:160,h:1,f:AMB})+g(1,tx(540,1050,c,{s:46,f:MUT}));
const e=(x,y,r=16)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${NEG}"/><path d="M${x-r*.5} ${y}H${x+r*.5}" stroke="#0F1B2D" stroke-width="4"/>`;
const ball=(x,y,label,r=90)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${CARD}" stroke="${MUT}" stroke-width="5"/>`+(label?tx(x,y+18,label,{s:50,w:700}):'');
const sign=(x,y,s)=>tx(x,y+18,s,{s:56,w:700,f:s=='+'?RED:NEG});
function radial(cx,cy,pos,k,n=8,r0=60,r1=230){let s='';for(let i=0;i<n;i++){const a=i*2*Math.PI/n,p=[cx+r0*Math.cos(a),cy+r0*Math.sin(a)],e=[cx+r1*Math.cos(a),cy+r1*Math.sin(a)];s+=pos?arrow(...p,...e,AMB,k,6):arrow(...e,...p,AMB,k,6)}return s+q(cx,cy,pos,45)}
function trace(cs,x,y,dir){let pts=[[x,y]];for(let i=0;i<900;i++){let ex=0,ey=0;for(const[cx,cy,Q]of cs){const dx=x-cx,dy=y-cy,r=Math.hypot(dx,dy);if(r<34&&i>8)return pts;ex+=Q*dx/(r*r*r);ey+=Q*dy/(r*r*r)}const m=Math.hypot(ex,ey);if(m<1e-9)break;x+=dir*ex/m*5;y+=dir*ey/m*5;if(x<80||x>1000||y<440||y>1140)break;pts.push([x,y])}return pts}
const memo={};
function lines(key,cs,n,k){if(!memo[key]){const out=[];const pos=cs.filter(c=>c[2]>0);for(const[cx,cy]of pos)for(let i=0;i<n;i++){const a=(i+.5)*2*Math.PI/n;out.push(trace(cs,cx+46*Math.cos(a),cy+46*Math.sin(a),1))}
for(const[cx,cy]of cs.filter(c=>c[2]<0))for(let i=0;i<n;i++){const a=(i+.5)*2*Math.PI/n;const p=trace(cs,cx+46*Math.cos(a),cy+46*Math.sin(a),-1),e=p[p.length-1];if(!pos.some(([px,py])=>Math.hypot(e[0]-px,e[1]-py)<50))out.push(p.reverse())}memo[key]=out}
let s='';for(const p of memo[key]){if(p.length<8)continue;const m=Math.max(2,Math.floor(p.length*k));s+=`<path d="M${p.slice(0,m).map(v=>v[0].toFixed(1)+' '+v[1].toFixed(1)).join('L')}" stroke="${AMB}" stroke-width="5" fill="none"/>`;if(k>.9){const j=Math.min(p.length-6,Math.floor(p.length*.45));s+=arrow(p[j][0],p[j][1],p[j+5][0],p[j+5][1],AMB,1,5)}}
return s+cs.map(([x,y,Q])=>q(x,y,Q>0,40)).join('')}
const surf=(th,y0)=>{const a=th*Math.PI/180,cx=540,cy=y0,h=170;let s='';for(const y of[-150,-50,50,150])s+=arrow(150,cy+y,930,cy+y,'#3C5478',1,5);const dx=Math.sin(a)*h,dy=Math.cos(a)*h;s+=line(cx-dx,cy+dy,cx+dx,cy-dy,BLU,'',16)+arrow(cx,cy,cx+Math.cos(a)*190,cy+Math.sin(a)*190,AMB,1,9);return s};
const graph=(kind,x0,y0)=>{let s=arrow(x0,y0,x0+360,y0,MUT,1,5)+arrow(x0,y0,x0,y0-300,MUT,1,5)+tx(x0-30,y0-260,'E',{s:40})+tx(x0+370,y0+50,'r',{s:40})+line(x0+120,y0,x0+120,y0-240)+tx(x0+120,y0+50,'R',{s:40});let p=kind?`M${x0} ${y0}L${x0+120} ${y0-230}`:`M${x0} ${y0}H${x0+120}V${y0-230}`;if(kind)p+='';else p=`M${x0} ${y0}H${x0+120}M${x0+120} ${y0-230}`;for(let i=0;i<=30;i++){const r=1+i/17;p+='L'+(x0+r*120)+' '+(y0-230/(r*r))}return s+`<path d="${p}" stroke="${AMB}" stroke-width="7" fill="none"/>`};
window.DUR=S.reduce((a,x)=>a+x[0],0);
window.render=T=>{let a=0,i=0;while(i<S.length-1&&T>=a+S[i][0]){a+=S[i][0];i++}t=T-a;
const out=i<S.length-1?c((S[i][0]-t)/.3):1;
const html=`<rect width="1080" height="1920" fill="#0F1B2D"/>`+tx(70,190,'jnb<tspan fill="'+AMB+'">99</tspan>',{a:'start',s:50,h:1})+tx(1010,190,'Class 12 Physics',{a:'end',s:34,f:MUT})+`<g opacity="${out.toFixed(3)}">${S[i][1]()}</g>`+`<rect x="0" y="0" width="${1080*T/window.DUR|0}" height="10" fill="${AMB}"/>`;
/*WM-mark*/const wm='<text x="540" y="1000" text-anchor="middle" class="h" font-size="230" fill="#F4F1EA" opacity="0.06" transform="rotate(-30 540 960)">jnb99</text><text x="540" y="1600" text-anchor="middle" font-size="40" font-weight="600" fill="#F4F1EA" opacity="0.55">@jnb99</text>';
return html+wm};
window.draw=T=>{const h=window.render(T);if(h!==window.last){document.getElementById('s').innerHTML=h;window.last=h;return true}return false};
