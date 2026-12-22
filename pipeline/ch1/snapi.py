import sys,json,pathlib
from playwright.sync_api import sync_playwright
part=sys.argv[1];tag=sys.argv[2];idx=[int(x) for x in sys.argv[3:]]
T=json.load(open(f'out/{part}_times.json'))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1920,'height':1080})
    g.goto(pathlib.Path(f'out/{part}.html').resolve().as_uri());g.wait_for_function('!!(window.draw && MathJax.tex2svg)')
    SB=g.evaluate('SB')
    for i in idx:
        g.evaluate(f'draw({SB[i][0]+max(0.5,T[i]["dur"]-1.3)})');g.screenshot(path=f'/tmp/snaps/{tag}_{part}_{i:02d}.jpg',type='jpeg',quality=80)
