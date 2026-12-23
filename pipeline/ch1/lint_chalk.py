# Chalkboard lint: min font size, text/math overlaps, bottom-12% zone, out-of-canvas. usage: CHALK=1 python3 -I lint_chalk.py C2V1
import sys,os,json,pathlib
from playwright.sync_api import sync_playwright
part=sys.argv[1]
JS="""()=>{const out=[];const els=[...document.querySelectorAll('#s text, #s > svg, #s g > svg')].filter(e=>{const o=parseFloat(e.getAttribute('opacity')||'1');return !(e.tagName=='text'&&e.getAttribute('fill')=='#fff'&&o<.1)});
const R=els.map(e=>{const b=e.getBoundingClientRect();return {e,b,tag:e.tagName,txt:(e.textContent||'').slice(0,28),fs:e.tagName=='text'?parseFloat(e.getAttribute('font-size')):null}}).filter(r=>r.b.width>2&&r.b.height>2);
for(const r of R){if(r.fs!==null&&r.fs<44)out.push(['SMALL',r.txt,r.fs]);if(r.b.right>1925||r.b.left<-5||r.b.bottom>1085)out.push(['OFFCANVAS',r.txt,Math.round(r.b.left),Math.round(r.b.right),Math.round(r.b.bottom)])}
for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){const a=R[i].b,b=R[j].b;if(R[i].e.contains(R[j].e)||R[j].e.contains(R[i].e))continue;const ox=Math.min(a.right,b.right)-Math.max(a.left,b.left),oy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(ox>6&&oy>10)out.push(['OVERLAP',R[i].txt,R[j].txt,Math.round(ox),Math.round(oy)])}
return out}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'));g=b.new_page(viewport={'width':1920,'height':1080})
    g.goto(pathlib.Path(f'out/{part}.html').resolve().as_uri());g.wait_for_function('!!(window.draw && MathJax.tex2svg)');g.evaluate("document.fonts.load('44px Handlee')");g.evaluate('document.fonts.ready')
    SB=g.evaluate('SB');SC=g.evaluate('SC.map(s=>[s.type,s.title,s.subt,s.starts])');bad=0
    for i,(a,e) in enumerate(SB):
        ty,ti,su,st=SC[i]
        if ty in('sting','end','stingv'):continue
        g.evaluate('window.LINT=[];window.BUMP=[]')
        for tt in (e-1.2,):
            g.evaluate(f'draw({tt})')
            res=g.evaluate(JS);lint=g.evaluate('window.LINT');bump=g.evaluate('window.BUMP')
        # math effective size (nominal em px) <44
        sm=[l for l in lint if l[1]<44]
        msgs=[r for r in res]+[['MATH<44',l[0],l[1]] for l in sm]+[['BUMPED',x[0],x[1]] for x in bump]
        print(f'[{i:02d}] {ty} {ti} | {su}: {"OK" if not [m for m in msgs if m[0]!="BUMPED"] else ""}')
        for m in msgs:print('     ',m)
        bad+=len([m for m in msgs if m[0]!='BUMPED'])
    print('problems',bad)
