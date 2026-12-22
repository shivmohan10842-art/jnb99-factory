import sys,json,pathlib
from playwright.sync_api import sync_playwright
part=sys.argv[1];tag=sys.argv[2]
T=json.load(open(f'out/{part}_times.json'))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1920,'height':1080})
    g.goto(pathlib.Path(f'out/{part}.html').resolve().as_uri());g.wait_for_function('!!(window.draw && MathJax.tex2svg)')
    SB=g.evaluate('SB')
    for i,s in enumerate(SB):
        st=T[i]['starts'];d=T[i]['dur']
        for nm,tt in (('mid',st[5]+1.2 if len(st)>6 else st[4]+1.2),('end',d-1.0)):
            g.evaluate(f'draw({s[0]+tt})');g.screenshot(path=f'/tmp/snaps/{tag}_{i}_{nm}.jpg',type='jpeg',quality=82)
