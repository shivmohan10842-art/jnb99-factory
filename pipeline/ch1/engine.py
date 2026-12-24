import os
import sys,json,re,hashlib,pathlib,subprocess,os
import importlib.util
def load(part):
    sp=importlib.util.spec_from_file_location('p',f'parts/{part}.py');m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m);return m
def spell(s):
    # TTS must spell these acronyms letter by letter (user rule 2026-12-23): NCERT, SI
    s=re.sub(r'\bNCERT\b','N C E R T',s);s=re.sub(r'\bSI\b','S I',s);return s
def tts(P,part):
    import numpy as np,soundfile as sf
    from kokoro_onnx import Kokoro
    k=Kokoro('/tmp/k/kokoro.onnx','/tmp/k/voices.bin');sr=24000;aud=[];T=[];t=0.0
    for sc in P.SCENES:
        starts=[];t0=t
        if sc.get('silent'):aud.append(np.zeros(int(sc['silent']*sr)));t+=sc['silent']
        for s in sc['say']:
            if s.startswith('~'):
                starts.append(round(t-t0,2));gp=float(s[1:]);aud.append(np.zeros(int(gp*sr)));t+=gp;continue
            VO=getattr(P.PART,'voice',None) if False else P.PART.get('voice','af_heart');LG=P.PART.get('lang','en-us');s=spell(s);f='cache/'+hashlib.md5((s+'|'+VO+'|.97').encode()).hexdigest()+'.npy'
            if os.path.exists(f):a=np.load(f)
            else:a,_=k.create(s,voice=VO,speed=0.97,lang=LG);np.save(f,a)
            starts.append(round(t-t0,2));aud+=[a,np.zeros(int(.4*sr))];t+=(len(a)+.4*sr)/sr
        aud.append(np.zeros(int(max(0,.9+sc.get('tail',0))*sr)));t+=max(0,.9+sc.get('tail',0))
        T.append({'starts':starts,'dur':round(t-t0,2)})
    sf.write(f'out/{part}_voice.wav',np.concatenate(aud),sr);json.dump(T,open(f'out/{part}_times.json','w'));print('voice',round(t,1),'s')
def wrap(s,n=38):
    w=s.split(' ');L=[];c=''
    for x in w:
        if len(c)+len(x)+1>n and c:L.append(c);c=x
        else:c=(c+' '+x).strip()
    L.append(c);return L
def layout(sc):
    for f in (1,.9,.82,.75,.68,.62,.56,.5):
        out_bot=[1035];out=[];H2=bool(os.environ.get('HDR2','1'));cur=(520 if any(i[1]=='rec' for i in sc['items']) else 480)-(280 if H2 else 0)
        for it in sc['items']:
            at_,kind=it[0],it[1]
            if kind=='fig':out.append({'at':at_,'k':'fig','f':it[2],'p':it[3] if len(it)>3 else {}});continue
            if kind=='eq':
                h_=(sc.get('stackh',140) if sc.get('stack') else (165 if ('dfrac' in it[2] or '\\int' in it[2]) else 112))*f;out.append({'at':at_,'k':'eq','tex':'$'+it[2],'y':cur+h_/2,'sz':(48 if sc.get('stack') else 54)*f});cur+=h_
            elif kind=='box':out.append({'at':at_,'k':'box','tex':'$'+it[2],'y':cur,'sz':60*f,'bh':180*f});cur+=205*f
            elif kind=='bul':
                L=wrap(it[2]);out.append({'at':at_,'k':'bul','L':L,'y':cur,'sz':38*(1 if f>.8 else .9),'f':f});cur+=(52*len(L)+14)*f
            elif kind=='def':
                if H2 and any(j[1]=='fig' for j in sc['items']) and not (len(it)>4 and it[4]=='R'):
                    L=wrap(it[2],44);h_=108+44*len(L);yb=out_bot[0]-h_;out.append({'at':at_,'k':'def','L':L,'lab':(it[3] if len(it)>3 else 'DEFINITION'),'y':yb,'h':h_,'f':1,'x':80,'w':880});out_bot[0]=yb-14
                else:
                    L=wrap(it[2],41);h_=(108+44*len(L))*f;out.append({'at':at_,'k':'def','L':L,'lab':(it[3] if len(it)>3 else 'DEFINITION'),'y':cur,'h':h_,'f':f});cur+=h_+16*f
            elif kind=='tbox':
                L=wrap(it[2],32);bh_=(56+58*len(L))*f;out.append({'at':at_,'k':'tbox','L':L,'y':cur,'bh':bh_,'f':f});cur+=bh_+22*f
            elif kind=='trem':
                L=wrap(it[2],34);bh_=(100+52*len(L))*f;out.append({'at':at_,'k':'trem','L':L,'y':cur,'bh':bh_,'f':f});cur+=bh_+22*f
            elif kind=='rec':out.append({'at':at_,'k':'rec','t':it[2],'y':cur});cur+=125*f
            elif kind=='rem':
                bh_=(195 if sc.get('stack') else 250)*f;out.append({'at':at_,'k':'rem','tex':'$'+it[2],'y':cur,'sz':(48 if sc.get('stack') else 52)*f,'bh':bh_});cur+=bh_+25*f
            elif kind=='note':out.append({'at':at_,'k':'note','t':it[2],'y':cur});cur+=50*f
        if cur<=1030 or sc.get('wide'):break
    if cur>1030 and not sc.get('wide'):print('WARN overflow',sc['title'],cur)
    return out
JS=r'''
const W=1920,H=1080,RX=1010,LX=80;
const H2=__H2__;
const hdr=(lab,sec,h,sub)=>H2?(tx(LX,100,(lab=='R'||lab=='W'?'CH '+PART.ch+' · '+PART.name.toUpperCase():'CH '+PART.ch+' – '+lab)+(sec.length<=22?'  ·  '+sec:''),{a:'start',s:30,f:BLU,w:600})+tx(LX,160,h,{a:'start',s:60,h:1})+tx(LX,205,sub,{a:'start',s:38,f:AMB,w:600})):tx(LX,205,(lab=='R'||lab=='W'?'CH '+PART.ch+' · '+PART.name.toUpperCase():'CH '+PART.ch+' – '+lab)+'  ·  '+sec,{a:'start',s:38,f:BLU,w:600})+tx(LX,325,h,{a:'start',s:112,h:1})+tx(LX,400,sub,{a:'start',s:56,f:AMB,w:600});
const item0=(s,it)=>{const a=s[Math.min(it.at,s.length-1)];
 if(it.k=='fig')return F[it.f](s,it.p,it.at);
 if(it.k=='eq')return g(a,tx(RX,it.y,it.tex,{a:'start',s:it.sz||54,c:1,max:800}));
 if(it.k=='box')return g(a,`<rect x="${RX}" y="${it.y}" width="830" height="${it.bh||180}" rx="28" fill="${AMB}"/>`+tx(RX+415,it.y+(it.bh||180)*.51,it.tex,{s:it.sz||60,f:'#0F1B2D',w:700,c:1,max:740}));
 if(it.k=='rem')return g(a,`<rect x="${RX}" y="${it.y}" width="830" height="${it.bh}" rx="28" fill="rgba(255,176,32,.10)" stroke="${AMB}" stroke-width="6"/>`+tx(RX+34,it.y+52,'⭐ REMEMBER THIS',{a:'start',s:32,f:AMB,w:800})+tx(RX+415,it.y+it.bh*.64,it.tex,{s:it.sz,w:700,c:1,max:760}));
 if(it.k=='tbox')return g(a,`<rect x="${RX}" y="${it.y}" width="830" height="${it.bh}" rx="28" fill="${AMB}"/>`+it.L.map((l,i)=>tx(RX+415,it.y+(it.bh-it.L.length*58*it.f)/2+46*it.f+i*58*it.f,l,{s:44*it.f,f:'#0F1B2D',w:700})).join(''));
 if(it.k=='trem')return g(a,`<rect x="${RX}" y="${it.y}" width="830" height="${it.bh}" rx="28" fill="rgba(255,176,32,.10)" stroke="${AMB}" stroke-width="6"/>`+tx(RX+34,it.y+52*it.f,'⭐ REMEMBER THIS',{a:'start',s:32,f:AMB,w:800})+it.L.map((l,i)=>tx(RX+415,it.y+(100*it.f)+i*52*it.f,l,{s:42*it.f,f:INK,w:700})).join(''));
 if(it.k=='bul')return g(a,it.L.map((l,i)=>tx(RX,it.y+40+i*52*(it.f||1),(i?'   ':'•  ')+l,{a:'start',s:38})).join(''));
 if(it.k=='def')return g(a,`<rect x="${it.x||RX}" y="${it.y}" width="${it.w||830}" height="${it.h}" rx="24" fill="rgba(124,196,255,.09)" stroke="${BLU}" stroke-width="4"/>`+tx((it.x||RX)+28,it.y+50*(it.f||1),'📖 '+it.lab,{a:'start',s:30,f:BLU,w:800})+it.L.map((l,i)=>tx((it.x||RX)+28,it.y+(100+i*44)*(it.f||1),l,{a:'start',s:36*(it.f||1)+(it.f>.8?0:3)})).join(''));
 if(it.k=='rec')return g(a,tx(LX,it.y+55,'•  '+it.t,{a:'start',s:54}));
 if(it.k=='note')return g(a,tx(RX,it.y+36,it.t,{a:'start',s:32,f:MUT}))};
const hlw=(a,b,body)=>{const on=Math.max(0,Math.min(1,(t-a)/.25))*(1-Math.max(0,Math.min(1,(t-b)/.35)));if(on<=0)return body;const px=(14+8*Math.sin(t*5))*on;return `<g style="filter:drop-shadow(0 0 ${px.toFixed(1)}px rgba(255,176,32,${(.9*on).toFixed(2)}))">${body}</g>`};
const item=(s,it)=>{if(it.k=='fig'){const br=1+.007*Math.sin(t*1.3);return `<g transform="translate(0 ${H2?-225:0})"><g transform="translate(500 700) scale(${br.toFixed(4)}) translate(-500 -700)">${item0(s,it)}</g></g>`}
 const a=s[Math.min(it.at,s.length-1)],b=s[it.at+1]===undefined?1e9:s[it.at+1];return hlw(a,b,item0(s,it))};
const sweep=sc=>{if(!sc.items.some(i=>i.k=='fig'))return'';const per=6,ph=((t+1.5)%per)/per,x=-200+ph*1300;return `<defs><clipPath id="swc"><rect x="40" y="${H2?240:390}" width="940" height="${H2?800:640}" rx="24"/></clipPath><linearGradient id="swg"><stop offset="0" stop-color="#9FD2FF" stop-opacity="0"/><stop offset=".5" stop-color="#9FD2FF" stop-opacity=".10"/><stop offset="1" stop-color="#9FD2FF" stop-opacity="0"/></linearGradient></defs><g clip-path="url(#swc)"><rect x="${x.toFixed(0)}" y="300" width="220" height="800" fill="url(#swg)" transform="skewX(-18)"/></g>`};
const tagsSvg=sc=>{if(!sc.tags)return'';const s=sc.starts;let x=LX,o='';if(H2){x=1060-(sc.tags.reduce((a,tg)=>a+tg[1].length*19+58+16,0)-16)/2}const col={neet:'#8FE5A0',jee:BLU,brd:AMB};sc.tags.forEach((tg,i)=>{const w=tg[1].length*19+58,c=col[tg[0]];o+=g(s[sc.tagAt<0?s.length-1:Math.min(sc.tagAt||1,s.length-1)]+i*.25,`<rect x="${x}" y="${H2?62:432}" width="${w}" height="${H2?46:54}" rx="27" fill="none" stroke="${c}" stroke-width="3"/>`+tx(x+w/2,H2?94:469,tg[1],{s:H2?25:28,f:c,w:700}));x+=w+16});return o};
const stk=(sc,ix,body)=>{if(!sc.stack)return body;const it=sc.items[ix];if(it.k=='fig')return body;const s=sc.starts;const nx=sc.items.find((j,jx)=>jx>ix&&j.k!='fig'&&j.at>it.at);if(!nx)return body;const last=sc.items[sc.items.length-1];const tn=s[Math.min(nx.at,s.length-1)];let op=1-.45*E_((t-tn)/.4);const tl=s[Math.min(last.at,s.length-1)];if(t>=tl)op=Math.max(op,.55+.4*E_((t-tl)/.5));return `<g opacity="${op.toFixed(3)}">${body}</g>`};
const norm=sc=>()=>{const s=sc.starts;return hdr(sc.lab,sc.sec,sc.title,sc.subt)+tagsSvg(sc)+sc.items.map((i,ix)=>stk(sc,ix,item(s,i))).join('')+sweep(sc)};
const funSc=sc=>()=>{const P_=.95;const x=((t%P_)+P_)%P_;const bb=(c,w)=>Math.exp(-Math.pow((x-c)/w,2));const p=Math.min(1,bb(.05,.06)+.65*bb(.30,.07));const e_=E_(t/.5);
 return `<defs><radialGradient id="hg"><stop offset="0" stop-color="#FF6B5E" stop-opacity=".55"/><stop offset="1" stop-color="#FF6B5E" stop-opacity="0"/></radialGradient></defs><ellipse cx="960" cy="400" rx="${(430+60*p).toFixed(0)}" ry="${(290+40*p).toFixed(0)}" fill="url(#hg)" opacity="${(e_*(.35+.4*p)).toFixed(3)}"/>`+`<g transform="translate(80 100) scale(${(1+.16*p).toFixed(3)}) translate(-80 -100)">`+tx(80,120,'jnb<tspan fill="'+AMB+'">99.9</tspan>',{a:'start',s:52,h:1})+'</g>'+`<g opacity="${e_.toFixed(3)}"><text x="960" y="500" font-size="250" text-anchor="middle" fill="#FF6B5E" transform="translate(960 400) scale(${(1+.28*p).toFixed(3)}) translate(-960 -400)">❤</text></g>`+g(.5,tx(960,700,sc.big,{s:88,h:1,f:INK}))+g(1.0,tx(960,800,sc.hl||'',{s:64,f:AMB,w:700}))+g(1.4,tx(960,890,sc.sub||'',{s:42,f:MUT}))};
const titleSc=sc=>()=>{const s=sc.starts;return g(0,tx(960,330,sc.l1,{s:100,h:1,f:INK}))+g(.3,tx(960,470,sc.l2,{s:100,h:1,f:AMB}))+g(s[0]+.5,tx(960,560,sc.sub,{s:44,f:MUT}))+sc.heads.map((h,i)=>g(s[Math.min(1,s.length-1)]+i*.6,tx(960,650+i*58,(i+1)+'.  '+h,{s:42,f:INK,w:600}))).join('')+g(s[Math.min(1,s.length-1)]+2.2,tx(960,960,sc.hook||'',{s:34,f:AMB,w:600}))};

const PN=PART.pn||('ABCD'.indexOf(PART.id)+1);
const SERL=PART.ser||['Charge to Field','Continuous charge, Flux','Gauss’s Law, complete','Dipole, complete + Formulae'];
const ser=(cur,y)=>SERL.map((l,i)=>{const nW=SERL.length,sp=1760/nW,x=80+i*sp;const on=i+1==cur;return `<rect x="${x}" y="${y}" width="${sp-20}" height="64" rx="32" fill="${on?AMB:CARD}"/>`+tx(x+(sp-20)/2,y+42,(i+1)+' · '+l,{s:nW>4?22:25,f:on?'#0F1B2D':MUT,w:on?700:600})}).join('');
F.ser=(s,p,k)=>g(at(s,k),ser(PN,938));
const pills=(y,items,w,gap,sz,col)=>{const tot=items.length*w+(items.length-1)*gap;const x0=960-tot/2;return items.map((l,i)=>`<rect x="${x0+i*(w+gap)}" y="${y}" width="${w}" height="${sz*1.9}" rx="${sz*.95}" fill="${CARD}"/>`+tx(x0+i*(w+gap)+w/2,y+sz*1.33,l,{s:sz,f:col||AMB,w:700})).join('')};
const E_=x=>{x=Math.max(0,Math.min(1,x));return 1-Math.pow(1-x,3)};
const bgFx=(u,cy)=>{let o=`<defs><radialGradient id="gl" cx="50%" cy="${cy}%" r="60%"><stop offset="0" stop-color="#1D3358"/><stop offset="1" stop-color="#0F1B2D" stop-opacity="0"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#gl)" opacity="${(.25+.75*E_(u/1.2)).toFixed(3)}"/>`;
const cx=960,cyy=1080*cy/100;
for(let i=0;i<28;i++){const a=i*Math.PI/14+u*.05;o+=`<line x1="${cx+120*Math.cos(a)}" y1="${cyy+120*Math.sin(a)}" x2="${cx+1500*Math.cos(a)}" y2="${cyy+1500*Math.sin(a)}" stroke="#7CC4FF" stroke-width="1.5" opacity="${(.07*E_(u/1.5)).toFixed(3)}"/>`}
for(let k=0;k<3;k++){const ph=((u*.32+k/3)%1);o+=`<circle cx="${cx}" cy="${cyy}" r="${(150+ph*1000).toFixed(0)}" fill="none" stroke="#FFB020" stroke-width="2" opacity="${(.22*(1-ph)*E_(u/1.2)).toFixed(3)}"/>`}
for(let i=0;i<46;i++){const sx=(Math.sin(i*91.7)*.5+.5)*1920,sp=18+(Math.sin(i*13.3)*.5+.5)*40,y=1080-((u*sp+(Math.sin(i*57.1)*.5+.5)*1080)%1080),r=1.5+(i%3);o+=`<circle cx="${(sx+Math.sin(u+i)*14).toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${i%4?'#7CC4FF':'#FFB020'}" opacity="${(.5*Math.sin(Math.PI*y/1080)).toFixed(3)}"/>`}
return o};
const logoGlow=(u,y,sz,c)=>{const a=E_((u-c)/.8)*(.55+.2*Math.sin(u*3));return `<defs><radialGradient id="lgl"><stop offset="0" stop-color="#FFB020" stop-opacity=".30"/><stop offset="1" stop-color="#FFB020" stop-opacity="0"/></radialGradient></defs><ellipse cx="960" cy="${y-sz*.3}" rx="${sz*2.6}" ry="${sz*1.1}" fill="url(#lgl)" opacity="${a.toFixed(3)}"/>`};
const logoBig=(u,y,sz,t0)=>{const jx=960-sz*.9;const p=E_((u-t0)/.7);const q=E_((u-t0-.35)/1.3);const val=(99.9*q);const shown=q>=.999?'99.9':val.toFixed(1);const fl=Math.max(0,1-Math.abs(u-(t0+1.9))/.5);
let o=`<g opacity="${p.toFixed(3)}" transform="translate(0 ${((1-p)*50).toFixed(1)})"><text x="${960-sz*.62}" y="${y}" font-size="${sz}" fill="${INK}" text-anchor="end" font-weight="700" class="h">jnb</text></g>`;
o+=`<text x="${960-sz*.62}" y="${y}" font-size="${sz}" fill="${AMB}" text-anchor="start" font-weight="700" class="h" opacity="${E_((u-t0-.2)/.4).toFixed(3)}" style="filter:drop-shadow(0 0 ${(10+34*fl).toFixed(0)}px rgba(255,176,32,${(.35+.5*fl).toFixed(2)}))">${shown}</text>`;
const sw=E_((u-t0-2.0)/.9);if(sw>0&&sw<1){const x=960-sz*1.5+sw*sz*3;o+=`<defs><clipPath id="lgc"><text x="${960-sz*.62}" y="${y}" font-size="${sz}" text-anchor="end" font-weight="700" class="h">jnb</text><text x="${960-sz*.62}" y="${y}" font-size="${sz}" text-anchor="start" font-weight="700" class="h">99.9</text></clipPath><linearGradient id="swp"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><g clip-path="url(#lgc)"><rect x="${x-90}" y="${y-sz}" width="180" height="${sz*1.2}" fill="url(#swp)" transform="skewX(-20)" style="transform-box:fill-box"/></g>`}
return o};
const pillRow=(u,y,t0,labels,w,gap,sz)=>{const tot=labels.length*w+(labels.length-1)*gap;const x0=960-tot/2;return labels.map((l,i)=>{const p=E_((u-t0-i*.22)/.5);return `<g opacity="${p.toFixed(3)}" transform="translate(0 ${((1-p)*26).toFixed(1)})"><rect x="${x0+i*(w+gap)}" y="${y}" width="${w}" height="${sz*1.9}" rx="${sz*.95}" fill="#1A2A44" stroke="#FFB020" stroke-opacity=".55" stroke-width="2"/>`+tx(x0+i*(w+gap)+w/2,y+sz*1.33,l,{s:sz,f:AMB,w:700})+`</g>`}).join('')};
const tagLine=(u,y,t0,sz)=>{const p=E_((u-t0)/.7);return `<g opacity="${p.toFixed(3)}" transform="translate(0 ${((1-p)*22).toFixed(1)})">`+tx(960,y,'Aim for <tspan fill="'+AMB+'">99.9</tspan>. Learn it right.',{s:sz,f:INK,w:600})+`</g>`};
const TAGL='Understand it. Revise it. Aim for <tspan fill="'+AMB+'">99.9</tspan>.';
const OB=x=>{x=Math.max(0,Math.min(1,x));const c1=1.9,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const burst=(cx,cy,u,t0,n,sp)=>{const du=u-t0;if(du<0||du>1.0)return'';let o='';for(let k=0;k<n;k++){const an=k*2*Math.PI/n+k*.37,d=sp*(1-Math.exp(-3.4*du))/3.4*(.6+.4*((k*7)%5)/4);o+=`<circle cx="${(cx+d*Math.cos(an)).toFixed(1)}" cy="${(cy+d*Math.sin(an)).toFixed(1)}" r="${(2+(k%3)*1.5).toFixed(1)}" fill="${k%2?'#FFB020':'#FFE3A0'}" opacity="${(1-du).toFixed(2)}"/>`}
const w=Math.min(1,du/.8);o+=`<circle cx="${cx}" cy="${cy}" r="${(40+w*300).toFixed(0)}" fill="none" stroke="#FFB020" stroke-width="${(6*(1-w)).toFixed(1)}" opacity="${(.7*(1-w)).toFixed(2)}"/>`;return o};
const flare=(u,t0,y)=>{const du=u-t0;if(du<0||du>1.1)return'';const a=Math.max(0,1-du/1.1);return `<defs><filter id="fb"><feGaussianBlur stdDeviation="6"/></filter></defs><rect x="${960-1000*Math.min(1,du*3)}" y="${y-8}" width="${2000*Math.min(1,du*3)}" height="14" fill="#FFE9B0" opacity="${(.9*a).toFixed(2)}" filter="url(#fb)"/><rect width="1920" height="1080" fill="#FFB020" opacity="${(.10*Math.max(0,1-du/.35)).toFixed(3)}"/>`};
const lbox=u=>{const h=70*(1-E_((u-.1)/1.2)*.0);return `<rect width="1920" height="${h}" fill="#000" opacity=".55"/><rect y="${1080-h}" width="1920" height="${h}" fill="#000" opacity=".55"/>`};
const introSc=sc=>()=>{const u=t,s=sc.starts,sz=230,y=500,xe=960-sz*.62+95;const cen=[xe-1.53*sz,xe-1.01*sz,xe-.34*sz];const L=['j','n','b'],PL=['J<tspan fill="'+INK+'">EE</tspan>','N<tspan fill="'+INK+'">EET</tspan>','B<tspan fill="'+INK+'">oards</tspan>'];
let o=bgFx(u,42)+logoGlow(u,y,sz,.4);let f='';
for(let i=0;i<3;i++){const nx=i<2?s[i+1]:s[3]+.3;const on=Math.max(0,Math.min(1,(u-s[i])/.18))*(1-Math.max(0,Math.min(1,(u-nx)/.35)));
const rise=E_((u-.15-i*.18)/.7),sc_=1+.2*on*OB((u-s[i])/.5),blur=((1-rise)*14).toFixed(1);
f+=`<g opacity="${rise.toFixed(3)}" transform="translate(${cen[i]} ${(y+(1-rise)*70).toFixed(1)}) scale(${sc_.toFixed(3)}) translate(${-cen[i]} ${-y})"><text x="${cen[i]}" y="${y}" font-size="${sz}" fill="${on>.25?AMB:INK}" text-anchor="middle" font-weight="700" class="h" style="filter:blur(${blur}px) drop-shadow(0 0 ${(on*46).toFixed(0)}px rgba(255,176,32,${(on*.85).toFixed(2)}))">${L[i]}</text></g>`;
f+=burst(cen[i],y-80,u,s[i],16,300);
const pp=OB((u-s[i]-.05)/.55),pa=E_((u-s[i]-.05)/.3),W=[250,300,330][i],cx=[640,960,1310][i];
f+=`<g opacity="${pa.toFixed(3)}" transform="translate(${cx} ${(740+(1-pa)*30).toFixed(1)}) scale(${(.85+.15*pp).toFixed(3)}) translate(${-cx} -740)"><rect x="${cx-W/2}" y="692" width="${W}" height="96" rx="48" fill="#1A2A44" stroke="#FFB020" stroke-opacity="${(.4+.6*on).toFixed(2)}" stroke-width="3" style="filter:drop-shadow(0 0 ${(on*22).toFixed(0)}px rgba(255,176,32,${(on*.7).toFixed(2)}))"/>`+tx(cx,760,PL[i],{s:56,f:AMB,w:700})+`</g>`}
const q=E_((u-s[3]-.1)/1.3),val=99.9*q,shown=q>=.999?'99.9':val.toFixed(1),fl=Math.max(0,1-Math.abs(u-(s[3]+1.5))/.5);
f+=`<text x="${xe+sz*.04}" y="${y}" font-size="${sz}" fill="${AMB}" text-anchor="start" font-weight="700" class="h" opacity="${(.1+.9*E_((u-s[3])/.3)).toFixed(3)}" style="filter:blur(${((1-q)*5).toFixed(1)}px) drop-shadow(0 0 ${(10+40*fl).toFixed(0)}px rgba(255,176,32,${(.3+.6*fl).toFixed(2)}))">${u>=s[3]?shown:'99.9'}</text>`;
f+=flare(u,s[3]+1.42,y-85);
const sw=E_((u-s[3]-1.55)/.9);if(sw>0&&sw<1){const x=sz*1.2+sw*1500;f+=`<defs><linearGradient id="swp"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect x="${x-300}" y="${y-sz}" width="140" height="${sz*1.3}" fill="url(#swp)" transform="skewX(-20)" style="mix-blend-mode:overlay"/>`}
f+=g(s[3]+1.2,tx(960,930,TAGL,{s:54,f:INK,w:600}));
return o+`<g transform="translate(960 540) scale(${(1+.04*u/(sc.dur||12)).toFixed(4)}) translate(-960 -540)">${f}</g>`+lbox(u)};
const SCH=['Concepts','Results','Formulae','Tricks','Exam-style checks'];
const seriesSc=sc=>()=>{const u=t;const R=250,cx=960,cyy=400;const q=E_((u-.2)/1.8);const C=2*Math.PI*R;
let o=bgFx(u,38)+`<circle cx="${cx}" cy="${cyy}" r="${R}" fill="none" stroke="#1A2A44" stroke-width="16"/><circle cx="${cx}" cy="${cyy}" r="${R}" fill="none" stroke="${AMB}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${(C*.999*q).toFixed(1)} ${C}" transform="rotate(-90 ${cx} ${cyy})" style="filter:drop-shadow(0 0 14px rgba(255,176,32,.55))"/>`;
o+=`<text x="${cx}" y="${cyy+75}" font-size="210" fill="${AMB}" text-anchor="middle" font-weight="700" class="h" opacity="${E_((u-.1)/.5).toFixed(3)}">${(99.9*q).toFixed(1)}</text>`;
const p=E_((u-1.0)/.6);o+=`<g opacity="${p.toFixed(3)}" transform="translate(0 ${((1-p)*30).toFixed(1)})">`+tx(cx,770,(sc.stitle||'REVISION SERIES'),{s:92,h:1,f:INK})+`</g>`;
o+=g(1.7,tx(cx,835,(sc.tag||'Physics  ·  JEE  ·  NEET  ·  Boards'),{s:40,f:MUT,w:500}));
const W_=[250,240,250,210,380];const tot=W_.reduce((a,b)=>a+b,0)+4*20;let x=cx-tot/2;(sc.chips||SCH).forEach((l,i)=>{const pp=E_((u-1.3-i*.25)/.4);o+=`<g opacity="${pp.toFixed(3)}" transform="translate(0 ${((1-pp)*20).toFixed(1)})"><rect x="${x}" y="880" width="${W_[i]}" height="66" rx="33" fill="#1A2A44" stroke="#FFB020" stroke-opacity=".5" stroke-width="2"/>`+tx(x+W_[i]/2,925,l,{s:32,f:AMB,w:700})+`</g>`;x+=W_[i]+20});
o+=g(.6,tx(cx,1030,sc.chap||'',{s:32,f:MUT}));return o};
const outroSc=sc=>()=>{const u=t,sz=210,y=460,xe=960-sz*.62+85;let f='';const q=E_((u-.5)/1.3),shown=q>=.999?'99.9':(99.9*q).toFixed(1),fl=Math.max(0,1-Math.abs(u-1.9)/.5);
const cen=[xe-1.53*sz,xe-1.01*sz,xe-.34*sz],L=['j','n','b'];
for(let i=0;i<3;i++){const rise=E_((u-.1-i*.15)/.7);f+=`<g opacity="${rise.toFixed(3)}" transform="translate(0 ${((1-rise)*60).toFixed(1)})"><text x="${cen[i]}" y="${y}" font-size="${sz}" fill="${INK}" text-anchor="middle" font-weight="700" class="h" style="filter:blur(${((1-rise)*12).toFixed(1)}px)">${L[i]}</text></g>`}
f+=`<text x="${xe+sz*.04}" y="${y}" font-size="${sz}" fill="${AMB}" text-anchor="start" font-weight="700" class="h" opacity="${E_((u-.4)/.3).toFixed(3)}" style="filter:blur(${((1-q)*5).toFixed(1)}px) drop-shadow(0 0 ${(10+40*fl).toFixed(0)}px rgba(255,176,32,${(.3+.6*fl).toFixed(2)}))">${shown}</text>`+flare(u,1.85,y-80);
f+=pillRow(u,560,2.4,['JEE','NEET','Boards'],230,30,46)+g(3.0,tx(960,780,TAGL,{s:54,f:INK,w:600}))+g(3.6,tx(960,880,'@jnb99.9 on YouTube and Instagram',{s:42,f:MUT,w:600}));
return bgFx(u,42)+logoGlow(u,y,sz,.6)+`<g transform="translate(960 540) scale(${(1+.04*u/(sc.dur||6)).toFixed(4)}) translate(-960 -540)">${f}</g>`+lbox(u)};
const ctaSc=sc=>()=>{const s=sc.starts;return g(0,tx(960,290,(PART.lab||'Part ')+PN+' complete',{s:90,h:1,f:INK}))+g(.4,ser(PN,350))+g(s[Math.min(1,s.length-1)],tx(960,680,sc.nxt,{s:40,f:MUT}))+g(s[Math.min(2,s.length-1)],tx(960,800,'Like · Share · Subscribe',{s:60,f:INK,w:700})+tx(960,890,'@jnb99.9 on YouTube and Instagram',{s:44,f:AMB,w:600}))};
const stingSc=sc=>()=>{const u=t,L=sc.lock||2.5,sz=250,y=610,D=sc.dur||5.8;let o='';
const lk=E_((u-L)/.35),pre=u<L;
// 0-1: blue light rays sweeping
o+=`<defs><linearGradient id="rg" x1="0" x2="1"><stop offset="0" stop-color="#7CC4FF" stop-opacity="0"/><stop offset=".5" stop-color="#7CC4FF" stop-opacity=".30"/><stop offset="1" stop-color="#7CC4FF" stop-opacity="0"/></linearGradient><filter id="bl"><feGaussianBlur stdDeviation="14"/></filter><radialGradient id="lgl2"><stop offset="0" stop-color="#FFB020" stop-opacity=".28"/><stop offset="1" stop-color="#FFB020" stop-opacity="0"/></radialGradient><radialGradient id="sg"><stop offset="0" stop-color="#1D3358"/><stop offset="1" stop-color="#0F1B2D" stop-opacity="0"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#sg)" opacity="${(.2+.8*E_(u/1.4)).toFixed(3)}"/>`;
for(let k=0;k<4;k++){const p=((u*.55+k*.27)%1.6)-.3,x=-400+p*2700;o+=`<rect x="${x.toFixed(0)}" y="-100" width="${160+k*40}" height="1300" fill="url(#rg)" transform="rotate(18 ${x} 540)" opacity="${(.8*E_(u/.6)*(1-.6*lk)).toFixed(2)}" filter="url(#bl)"/>`}
// 1-2.4: geometric lines draw
const dl=(x1,y1,x2,y2,a,b,w)=>{const p=E_((u-a)/(b-a));if(p<=0)return'';return `<line x1="${x1}" y1="${y1}" x2="${(x1+(x2-x1)*p).toFixed(1)}" y2="${(y1+(y2-y1)*p).toFixed(1)}" stroke="#F4F1EA" stroke-width="${w||3}" stroke-linecap="round" opacity="${(1-.65*lk).toFixed(2)}"/>`};
const X0=430,X1=1490,Y0=370,Y1=640;
o+=dl(960,Y1+30,X0,Y1+30,1.0,1.9)+dl(960,Y1+30,X1,Y1+30,1.0,1.9)+dl(X0,Y1+30,X0,Y0,1.2,2.1)+dl(X1,Y1+30,X1,Y0,1.2,2.1)+dl(X0,Y0,X0+200,Y0,1.5,2.2)+dl(X1,Y0,X1-200,Y0,1.5,2.2)+dl(X0-150,Y1+90,X0-40,Y1-20,1.3,2.0,2)+dl(X1+150,Y1+90,X1+40,Y1-20,1.3,2.0,2)+dl(960,230,960,Y0,1.6,2.2,2);
// logo wipe-in snapping
const wp=E_((u-1.6)/.6),sh=u>=L&&u<L+.5?Math.sin((u-L)*90)*5*(1-(u-L)/.5):0,pop=1+.07*(1-lk)+(u>L+.3?.025*Math.sin(Math.PI*Math.min(1,(u-L-.3)/.7)):0);
const T=`<text x="960" y="${y}" font-size="${sz}" text-anchor="middle" font-weight="700" class="h" fill="${INK}">jnb<tspan fill="${AMB}">99.9</tspan></text>`;
o+=`<defs><clipPath id="wc"><rect x="0" y="0" width="${(wp*1920).toFixed(0)}" height="1080"/></clipPath><clipPath id="tc"><text x="960" y="${y}" font-size="${sz}" text-anchor="middle" font-weight="700" class="h">jnb99.9</text></clipPath><linearGradient id="sv" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#E8EEF7" stop-opacity=".95"/><stop offset=".55" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
const gl=Math.max(0,Math.min(1,(u-L)/.5)),brk=Math.max(0,1-Math.abs(u-(D-1.1))/1.1);
o+=`<g clip-path="url(#wc)" transform="translate(${sh.toFixed(1)} 0) translate(960 ${y-90}) scale(${pop.toFixed(4)}) translate(-960 ${-(y-90)})" style="filter:drop-shadow(0 0 ${(10+60*lk*(1-.5*Math.min(1,Math.max(0,u-L-.5))))}px rgba(255,176,32,${(.35*lk).toFixed(2)}))">${T}`;
const gs=E_((u-L-.1)/.8);if(gs>0&&gs<1)o+=`<g clip-path="url(#tc)"><rect x="${(300+gs*1300).toFixed(0)}" y="${y-sz}" width="220" height="${sz*1.3}" fill="url(#sv)" transform="skewX(-18)" opacity=".9"/></g>`;
o+=`</g>`;
// lock flash + pulse ring
const fl=Math.max(0,1-(u-L)/.3);if(u>=L)o+=`<rect width="1920" height="1080" fill="#fff" opacity="${(.22*fl).toFixed(3)}"/>`;
const rp=(u-L)/1.2;if(rp>0&&rp<1)o+=`<circle cx="960" cy="${y-90}" r="${(200+rp*900).toFixed(0)}" fill="none" stroke="#FFB020" stroke-width="${(5*(1-rp)).toFixed(1)}" opacity="${(.6*(1-rp)).toFixed(2)}"/>`;
o+=g(L+.7,tx(960,y+130,'JEE  ·  NEET  ·  Boards',{s:40,f:MUT,w:500}))+g(L+1.3,tx(960,y+225,TAGL,{s:50,f:INK,w:600}));
// outro glow then fade to black
const gg=E_((u-(D-1.5))/.7);o+=`<ellipse cx="960" cy="${y-90}" rx="1100" ry="520" fill="url(#lgl2)" opacity="${(.9*gg*Math.max(0,1-Math.max(0,u-(D-.6))/.6)).toFixed(3)}"/>`;
return `<g opacity="${(1-E_((u-(D-.55))/.5)).toFixed(3)}">${o}</g>`};
const stingV=sc=>()=>{const u=t,L=sc.lock||2.2,sz=240,y=930,D=sc.dur||5.3,CX=540;let o='';
const lk=E_((u-L)/.35);
o+=`<defs><linearGradient id="rg" x1="0" x2="1"><stop offset="0" stop-color="#7CC4FF" stop-opacity="0"/><stop offset=".5" stop-color="#7CC4FF" stop-opacity=".30"/><stop offset="1" stop-color="#7CC4FF" stop-opacity="0"/></linearGradient><filter id="bl"><feGaussianBlur stdDeviation="14"/></filter><radialGradient id="sg"><stop offset="0" stop-color="#1D3358"/><stop offset="1" stop-color="#0F1B2D" stop-opacity="0"/></radialGradient><radialGradient id="lgl2"><stop offset="0" stop-color="#FFB020" stop-opacity=".28"/><stop offset="1" stop-color="#FFB020" stop-opacity="0"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#sg)" opacity="${(.2+.8*E_(u/1.4)).toFixed(3)}"/>`;
for(let k=0;k<4;k++){const p=((u*.55+k*.27)%1.6)-.3,x=-300+p*1700;o+=`<rect x="${x.toFixed(0)}" y="-200" width="${130+k*30}" height="2300" fill="url(#rg)" transform="rotate(18 ${x} 960)" opacity="${(.8*E_(u/.6)*(1-.6*lk)).toFixed(2)}" filter="url(#bl)"/>`}
const dl=(x1,y1,x2,y2,a,b,w)=>{const p=E_((u-a)/(b-a));if(p<=0)return'';return `<line x1="${x1}" y1="${y1}" x2="${(x1+(x2-x1)*p).toFixed(1)}" y2="${(y1+(y2-y1)*p).toFixed(1)}" stroke="#F4F1EA" stroke-width="${w||3}" stroke-linecap="round" opacity="${(1-.65*lk).toFixed(2)}"/>`};
const X0=55,X1=1025,Y0=y-250,Y1=y+30;
o+=dl(CX,Y1,X0,Y1,1.0,1.9)+dl(CX,Y1,X1,Y1,1.0,1.9)+dl(X0,Y1,X0,Y0,1.2,2.1)+dl(X1,Y1,X1,Y0,1.2,2.1)+dl(X0,Y0,X0+170,Y0,1.5,2.2)+dl(X1,Y0,X1-170,Y0,1.5,2.2)+dl(CX,Y0-420,CX,Y0,1.3,2.2,2)+dl(CX,Y1,CX,Y1+420,1.3,2.2,2);
const wp=E_((u-1.6)/.6),sh=u>=L&&u<L+.5?Math.sin((u-L)*90)*5*(1-(u-L)/.5):0,pop=1+.07*(1-lk)+(u>L+.3?.025*Math.sin(Math.PI*Math.min(1,(u-L-.3)/.7)):0);
const T=`<text x="${CX}" y="${y}" font-size="${sz}" text-anchor="middle" font-weight="700" class="h" fill="${INK}">jnb<tspan fill="${AMB}">99.9</tspan></text>`;
o+=`<defs><clipPath id="wc"><rect x="0" y="0" width="${(wp*1080).toFixed(0)}" height="1920"/></clipPath><clipPath id="tc"><text x="${CX}" y="${y}" font-size="${sz}" text-anchor="middle" font-weight="700" class="h">jnb99.9</text></clipPath><linearGradient id="sv" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#E8EEF7" stop-opacity=".95"/><stop offset=".55" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
o+=`<g clip-path="url(#wc)" transform="translate(${sh.toFixed(1)} 0) translate(${CX} ${y-90}) scale(${pop.toFixed(4)}) translate(${-CX} ${-(y-90)})" style="filter:drop-shadow(0 0 ${(10+60*lk*(1-.5*Math.min(1,Math.max(0,u-L-.5))))}px rgba(255,176,32,${(.35*lk).toFixed(2)}))">${T}`;
const gs=E_((u-L-.1)/.8);if(gs>0&&gs<1)o+=`<g clip-path="url(#tc)"><rect x="${(40+gs*950).toFixed(0)}" y="${y-sz}" width="190" height="${sz*1.3}" fill="url(#sv)" transform="skewX(-18)" opacity=".9"/></g>`;
o+=`</g>`;
const fl=Math.max(0,1-(u-L)/.3);if(u>=L)o+=`<rect width="1080" height="1920" fill="#fff" opacity="${(.22*fl).toFixed(3)}"/>`;
const rp=(u-L)/1.2;if(rp>0&&rp<1)o+=`<circle cx="${CX}" cy="${y-90}" r="${(160+rp*800).toFixed(0)}" fill="none" stroke="#FFB020" stroke-width="${(5*(1-rp)).toFixed(1)}" opacity="${(.6*(1-rp)).toFixed(2)}"/>`;
o+=g(L+.7,tx(CX,y+120,'JEE  ·  NEET  ·  Boards',{s:38,f:MUT,w:500}))+g(L+1.3,tx(CX,y+205,TAGL,{s:40,f:INK,w:600}));
const gg=E_((u-(D-1.5))/.7);o+=`<ellipse cx="${CX}" cy="${y-90}" rx="900" ry="600" fill="url(#lgl2)" opacity="${(.9*gg*Math.max(0,1-Math.max(0,u-(D-.6))/.6)).toFixed(3)}"/>`;
return `<g opacity="${(1-E_((u-(D-.55))/.5)).toFixed(3)}">${o}</g>`};
const endSc=sc=>()=>{const u=t,D=sc.dur||2,V=!!sc.vert,CX=V?540:960,Wd=V?1080:1920,Hd=V?1920:1080,y=V?930:520,sz=V?240:250;
const a=E_(u/.35),gl=E_(u/.5),fo=1-E_((u-(D-.5))/.45);
let o=`<defs><radialGradient id="eg"><stop offset="0" stop-color="#1D3358"/><stop offset="1" stop-color="#0F1B2D" stop-opacity="0"/></radialGradient><radialGradient id="eg2"><stop offset="0" stop-color="#FFB020" stop-opacity=".30"/><stop offset="1" stop-color="#FFB020" stop-opacity="0"/></radialGradient></defs><rect width="${Wd}" height="${Hd}" fill="url(#eg)"/><ellipse cx="${CX}" cy="${y-90}" rx="${V?900:1100}" ry="${V?560:480}" fill="url(#eg2)" opacity="${(.9*gl).toFixed(3)}"/>`;
const pop=1+.05*(1-a);
o+=`<g opacity="${a.toFixed(3)}" transform="translate(${CX} ${y-90}) scale(${pop.toFixed(4)}) translate(${-CX} ${-(y-90)})" style="filter:drop-shadow(0 0 ${(30*gl).toFixed(0)}px rgba(255,176,32,.35))"><text x="${CX}" y="${y}" font-size="${sz}" text-anchor="middle" font-weight="700" class="h" fill="${INK}">jnb<tspan fill="${AMB}">99.9</tspan></text></g>`;
o+=g(.3,tx(CX,y+(V?120:125),'JEE  ·  NEET  ·  Boards',{s:V?38:42,f:INK,w:500}))+g(.55,tx(CX,y+(V?190:200),'@jnb99.9',{s:V?42:44,f:MUT,w:600}));
return `<g opacity="${fo.toFixed(3)}">${o}</g>`};
const S=SC.map(sc=>[sc.dur,sc.type=='title'?titleSc(sc):sc.type=='cta'?ctaSc(sc):sc.type=='intro'?introSc(sc):sc.type=='series'?seriesSc(sc):sc.type=='fun'?funSc(sc):sc.type=='outro'?outroSc(sc):sc.type=='sting'?stingSc(sc):sc.type=='stingv'?stingV(sc):sc.type=='end'?endSc(sc):norm(sc)]);
window.DUR=S.reduce((a,x)=>a+x[0],0);
window.SB=(()=>{let a=0;return SC.map(x=>{const r=a;a+=x.dur;return [r,a]})})();
window.render=T=>{let a=0,i=0;while(i<S.length-1&&T>=a+S[i][0]){a+=S[i][0];i++}t=T-a;
const out=i<S.length-1?c((S[i][0]-t)/.3):1;
const wm='<text x="960" y="620" text-anchor="middle" class="h" font-size="300" fill="#F4F1EA" opacity="'+(H2?0.022:0.05)+'" transform="rotate(-20 960 540)">jnb99.9</text><text x="1840" y="1050" text-anchor="end" font-size="34" font-weight="600" fill="#F4F1EA" opacity="0.55">@jnb99.9</text>';
if(SC[i].type=='end'&&SC[i].vert)return `<rect width="1080" height="1920" fill="#0F1B2D"/>${S[i][1]()}`;
if(SC[i].type=='end')return `<rect width="1920" height="1080" fill="#0F1B2D"/>${S[i][1]()}`;
if(SC[i].type=='stingv')return `<rect width="1080" height="1920" fill="#0F1B2D"/><g opacity="${out.toFixed(3)}">${S[i][1]()}</g>`;
if(SC[i].type=='sting'||SC[i].type=='intro'||SC[i].type=='outro'||SC[i].type=='series'||SC[i].type=='fun')return `<rect width="${W}" height="${H}" fill="#0F1B2D"/>`+`<g opacity="${out.toFixed(3)}">${S[i][1]()}</g>`;
if(SC[i].type=='sting'||SC[i].type=='intro'||SC[i].type=='outro'||SC[i].type=='series'||SC[i].type=='fun')return `<rect width="${W}" height="${H}" fill="#0F1B2D"/><g opacity="${out.toFixed(3)}">${S[i][1]()}</g>`;
return `<rect width="${W}" height="${H}" fill="${H2?'#0A1220':'#0F1B2D'}"/>`+(H2?tx(1840,103,'jnb<tspan fill="'+AMB+'">99.9</tspan>',{a:'end',s:52,h:1}):tx(80,120,'jnb<tspan fill="'+AMB+'">99.9</tspan>',{a:'start',s:52,h:1}))+(H2?tx(1840,150,'<tspan fill="'+AMB+'" font-weight="700">'+(PART.lab||'Part ')+PN+'</tspan>  ·  Class 12 Physics · Ch '+PART.ch+' · '+PART.name,{a:'end',s:28,f:MUT}):`<rect x="1600" y="62" width="240" height="54" rx="27" fill="${CARD}"/>`+tx(1720,101,(PART.lab||'Part ')+PN,{s:30,f:AMB,w:700})+tx(1840,160,'Class 12 Physics · Ch '+PART.ch+' · '+PART.name,{a:'end',s:28,f:MUT}))+`<g opacity="${out.toFixed(3)}">${S[i][1]()}</g>`+`<rect x="0" y="0" width="${W*T/window.DUR|0}" height="8" fill="${AMB}"/>`+wm};
window.draw=T=>{const h=window.render(T);if(h!==window.last){document.getElementById('s').innerHTML=h;window.last=h;return true}return false};
'''
CHALK=bool(os.environ.get('CHALK'))
def mj_measure(texes):
    """MathJax viewBox size (w,h) per equation, so the chalkboard layout can size rows exactly."""
    from playwright.sync_api import sync_playwright
    open('out/mj.html','w').write('<!doctype html><script>MathJax={svg:{fontCache:"none"},startup:{typeset:false}}</script><script src="../../node_modules/mathjax/es5/tex-svg.js"></script>')
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'));g=b.new_page()
        g.goto(pathlib.Path('out/mj.html').resolve().as_uri());g.wait_for_function('!!(window.MathJax && MathJax.tex2svg)')
        r=g.evaluate("t=>t.map(x=>{const e=MathJax.tex2svg(x,{display:true}).querySelector('svg');const v=e.getAttribute('viewBox').split(' ').map(Number);return [v[2],v[3]]})",texes);b.close()
    return {t:tuple(v) for t,v in zip(texes,r)}
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
def build(P,part):
    T=json.load(open(f'out/{part}_times.json'));SC=[]
    if CHALK:
        import chalk_layout as CL
        CL.MJ.update(mj_measure(sorted({it[2] for sc in P.SCENES if sc.get('type','norm')=='norm' for it in sc['items'] if it[1] in('eq','box','rem')})))
    for sc,tm in zip(P.SCENES,T):
        d={k:v for k,v in sc.items() if k not in('say','items')};d.update(starts=tm['starts'],dur=tm['dur'],items=layout(sc) if (sc.get('type','norm')=='norm' and not CHALK) else [])
        if CHALK and sc.get('type','norm')=='norm':
            import chalk_layout as CL
            its,wn=CL.layout_chalk(sc);d['items']=its;d['rightfig']=bool(sc.get('_rightfig'))
            if wn:print('WARN layout',sc['title'],sc['subt'],wn)
            lab=('CH %s · %s'%(P.PART['ch'],P.PART['name'].upper())) if sc['lab'] in('R','W') else 'CH %s · %s'%(P.PART['ch'],sc['lab'])
            d.update(tw=CL.tw(sc['title'],80),sw=CL.tw(sc['subt'],52),lw=CL.tw(lab,44),tagw=[CL.tw(tg[1],44) for tg in sc.get('tags',[])])
        SC.append(d)
    lib=open('../v2/lib.js').read().split('\n')[:16]
    js='\n'.join(lib)+'\n'+open('figs.js').read()+''.join(open(f_).read() for f_ in ('figs2.js','figs3.js','figs_bio.js','figs_heart.js') if os.path.exists(f_))+f"\nconst PART={json.dumps(P.PART)};const SC={json.dumps(SC)};\n"+JS.replace('__H2__','true' if os.environ.get('HDR2','1') else 'false')
    if CHALK:js+='\n'+open('chalk.js').read()
    if CHALK:
        cues=[];t0=0.0
        for d in SC:
            hs=[t0+d['starts'][min(it['at'],len(d['starts'])-1)]+it['heart']['o'] for it in d['items'] if it.get('heart')]
            if hs:cues.append([round(t0,3),round(min(hs),3),round(t0+d['dur']-.3,3)])   # [phase origin = scene start, first heart, end]
            t0+=d['dur']
        json.dump(cues,open(f'out/{part}_cues.json','w'))
    open(f'out/{part}.js','w').write(js)
    open(f'out/{part}.html','w').write('<!doctype html><meta charset="utf-8">'+('<style>@font-face{font-family:Handlee;src:url(../../fonts/handlee-latin-400-normal.woff2)}body{margin:0;background:#000}svg{display:block;font-family:Handlee,sans-serif}.h{font-family:Inter,sans-serif;font-weight:700}mjx-container{display:none}</style>' if CHALK else '<style>body{margin:0;background:#0F1B2D}svg{display:block;font-family:Inter,sans-serif}.h{font-family:Poppins,sans-serif;font-weight:700}mjx-container{display:none}</style>')+'<svg id="s" width="1920" height="1080" viewBox="0 0 1920 1080"></svg><script>MathJax={svg:{fontCache:"none"},startup:{typeset:false}}</script><script src="../../node_modules/mathjax/es5/tex-svg.js"></script><script src="'+part+'.js"></script>')
    if P.PART.get('vert'):
        h=open(f'out/{part}.html').read().replace('width="1920" height="1080" viewBox="0 0 1920 1080"','width="1080" height="1920" viewBox="0 0 1080 1920"');open(f'out/{part}.html','w').write(h)
    r=subprocess.run(['node','--check',f'out/{part}.js']);assert r.returncode==0
    print('built',round(sum(x['dur'] for x in SC)/60,2),'min')
def film_chunk(part,k,N):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'));g=b.new_page(viewport={'width':1920,'height':1080});errs=[];g.on('pageerror',lambda e:errs.append(str(e)))
        g.goto(pathlib.Path(f'out/{part}.html').resolve().as_uri());g.wait_for_function('!!(window.draw && MathJax.tex2svg)');g.evaluate("document.fonts.load('44px Handlee')");g.evaluate('document.fonts.ready')
        D=g.evaluate('DUR');n=int(D*30);a=n*k//N;z=n*(k+1)//N
        ff=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p',f'out/{part}_chunk{k}.mp4'],stdin=subprocess.PIPE)
        img=None
        for i in range(a,z):
            if g.evaluate(f'draw({i/30})') or img is None:img=g.screenshot(type='jpeg',quality=92)
            ff.stdin.write(img)
            if (i-a)%900==0:print('chunk',k,'frame',i-a,'of',z-a,flush=True)
        ff.stdin.close();assert ff.wait()==0 and not errs
def film_par(part,N):
    ps=[subprocess.Popen([sys.executable,'-I',sys.argv[0],part,'chunk',str(k),str(N)]) for k in range(N)]
    assert all(p.wait()==0 for p in ps)
    open(f'out/{part}_chunks.txt','w').write(''.join(f"file '{part}_chunk{k}.mp4'\n" for k in range(N)))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i',f'out/{part}_chunks.txt','-c','copy',f'out/{part}_silent.mp4'],check=True)
def film(part,mode):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'));VV='viewBox="0 0 1080 1920"' in open(f'out/{part}.html').read();g=b.new_page(viewport={'width':1080,'height':1920} if VV else {'width':1920,'height':1080});errs=[];g.on('pageerror',lambda e:errs.append(str(e)))
        g.goto(pathlib.Path(f'out/{part}.html').resolve().as_uri());g.wait_for_function('!!(window.draw && MathJax.tex2svg)');g.evaluate("document.fonts.load('44px Handlee')");g.evaluate('document.fonts.ready')
        D=g.evaluate('DUR');SB=g.evaluate('SB');print('dur',D)
        if mode=='stills':
            for i,(a,e) in enumerate(SB):
                g.evaluate(f'draw({e-1.2})');g.screenshot(path=f'out/{part}_s{i:02d}.jpg')
            print(errs[:3],g.evaluate("document.body.innerHTML.includes('data-mjx-error')"))
        else:
            ff=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p',f'out/{part}_silent.mp4'],stdin=subprocess.PIPE)
            img=None
            for n in range(int(D*30)):
                if g.evaluate(f'draw({n/30})') or img is None:img=g.screenshot(type='jpeg',quality=92)
                ff.stdin.write(img)
                if n%900==0:print('frame',n,flush=True)
            ff.stdin.close();assert ff.wait()==0 and not errs
if __name__=='__main__':
    part,mode=sys.argv[1],sys.argv[2];os.makedirs('out',exist_ok=True)
    P=load(part)
    def _sig(P):
        return hashlib.md5(json.dumps([[sc.get('say'),sc.get('silent'),sc.get('tail')] for sc in P.SCENES]+[P.PART.get('voice','af_heart'),P.PART.get('lang','en-us'),'spell1'],sort_keys=True,default=str).encode()).hexdigest()
    sg=_sig(P);sf_=f'out/{part}_voice.sig'
    if mode=='tts':tts(P,part);open(sf_,'w').write(sg)
    elif mode=='build':build(P,part)
    else:
        if mode!='stills' and (not os.path.exists(f'out/{part}_voice.wav') or not os.path.exists(sf_) or open(sf_).read()!=sg):
            print('narration changed or voice stale: regenerating TTS');tts(P,part);open(sf_,'w').write(sg)
        if mode=='chunk':film_chunk(part,int(sys.argv[3]),int(sys.argv[4]))
        elif mode=='fullp':film_par(part,int(os.environ.get('NPROC','3')))
        else:film(part,mode)
