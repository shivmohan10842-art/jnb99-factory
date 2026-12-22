import sys,json,pathlib,os
from playwright.sync_api import sync_playwright
part,pairs=sys.argv[1],sys.argv[2:]
T=json.load(open(f'out/{part}_times.json'))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'));g=b.new_page(viewport={'width':1920,'height':1080})
    g.goto(pathlib.Path(f'out/{part}.html').resolve().as_uri());g.wait_for_function('!!(window.draw && MathJax.tex2svg)')
    SB=g.evaluate('SB')
    for pr in pairs:
        sc,se,off=pr.split(',');sc=int(sc);se=int(se);t=SB[sc][0]+(T[sc]['starts'][se] if se>=0 else 0)+float(off)
        g.evaluate(f'draw({t})');g.screenshot(path=f'out/snap_{part}_{sc}_{se}.jpg')
