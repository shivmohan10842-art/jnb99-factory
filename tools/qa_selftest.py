#!/usr/bin/env python3
"""qa_selftest.py - proves the gates CATCH defects (negative tests) and do not cry wolf (positive tests).
Builds tiny synthetic videos/pages in a temp dir. Run:  python3 tools/qa_selftest.py   (exit code 1 on any failure)"""
import json, os, subprocess, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import qa_gate as q

T = tempfile.mkdtemp(prefix='qa_selftest_')
FAILS = []


def video(name, boxes, size='1920x1080', dur=12, audio=True, fps=30):
    """boxes: list of dict(x, y, w, h, color, enable) ; x may be an expression in t (moving box)"""
    out = f'{T}/{name}.mp4'
    cmd = ['ffmpeg', '-loglevel', 'error', '-y']
    fc = f'color=c=black:s={size}:r={fps}:d={dur}[bg0]'; last = 'bg0'
    for i, b in enumerate(boxes):
        fc += f';color=c={b.get("color", "white")}:s={b["w"]}x{b["h"]}:r={fps}:d={dur}[b{i}];[{last}][b{i}]overlay=x=\'{b["x"]}\':y={b["y"]}:eval=frame' + (f':enable=\'{b["enable"]}\'' if b.get('enable') else '') + f'[bg{i + 1}]'
        last = f'bg{i + 1}'
    fc += f';[{last}]format=yuv420p[v]'
    cmd += ['-filter_complex', fc]
    if audio: cmd += ['-f', 'lavfi', '-i', f'sine=frequency=440:duration={dur}']
    cmd += ['-map', '[v]'] + (['-map', '0:a'] if False else [])
    if audio: cmd += ['-map', '0:a', '-c:a', 'aac', '-shortest']
    cmd += ['-c:v', 'libx264', '-preset', 'ultrafast', out]
    subprocess.run(cmd, check=True)
    return out


def ctx(spec, series='ncert'):
    spec = dict(spec); spec.setdefault('series', series)
    return q.Ctx(spec, f'{T}/out_{abs(hash(json.dumps(spec, sort_keys=True)))}', False)


def expect(label, got, want):
    ok = got == want
    print(('ok   ' if ok else 'FAIL ') + f'{label}: {got} (want {want})')
    if not ok: FAILS.append(label)


# --- G7 dead time: content moves only in first/last 2 s -> 8 s static  vs  always moving
mv = [dict(x='200+60*t', y=300, w=120, h=120)]
static = video('static', [dict(x=500, y=300, w=400, h=200), dict(x='100+60*t', y=100, w=60, h=60, enable='lt(t,2)+gt(t,10)')])
moving = video('moving', mv)
expect('G7 static 8 s video', q.g7(ctx({'video': static}))['status'], 'FAIL')
expect('G7 always-moving video', q.g7(ctx({'video': moving}))['status'], 'PASS')

# --- G6 bottom band: box at y=1000..1050 for 6 s (text must not live there)  vs  box only at y<900
band = video('band', mv + [dict(x=300, y=1000, w=800, h=50, enable='between(t,3,9)')])
expect('G6 content in bottom 12%', q.g6(ctx({'video': band}))['status'], 'FAIL')
expect('G6 clean video', q.g6(ctx({'video': moving}))['status'], 'PASS')
blip = video('blip', mv + [dict(x=300, y=1000, w=800, h=50, enable='between(t,5,6.2)')])
expect('G6 1.2 s transition sweep is tolerated', q.g6(ctx({'video': blip}))['status'], 'PASS')

# --- G13 file check: wrong size, no audio
expect('G13 wrong size', q.g13(ctx({'video': video('small', mv, size='1280x720')}))['status'], 'FAIL')
expect('G13 no audio', q.g13(ctx({'video': video('noaud', mv, audio=False)}))['status'], 'FAIL')
expect('G13 good file', q.g13(ctx({'video': moving}))['status'], 'PASS')
expect('G13 blink needs 9:16', q.g13(ctx({'video': moving}, 'blink'))['status'], 'FAIL')

# --- DOM gates on a tiny page: small font, overlap, below band
page = f'{T}/page.html'
open(page, 'w').write('''<!doctype html><body style="margin:0;background:#000;color:#fff;width:1920px;height:1080px;position:relative">
<div style="position:absolute;left:100px;top:100px;font-size:60px">Big enough text</div>
<div style="position:absolute;left:100px;top:300px;font-size:30px">tiny text</div>
<div style="position:absolute;left:100px;top:500px;font-size:60px">Overlap one</div>
<div style="position:absolute;left:140px;top:510px;font-size:60px">Overlap two</div>
<div style="position:absolute;left:100px;top:990px;font-size:60px">low text</div></body>''')
dom = {'page': page, 'mode': 'times', 'times_js': '[1]', 'seek': '0'}
bad = ctx({'video': moving, 'dom': dom})
expect('G5 tiny font', q.g5(bad)['status'], 'FAIL')
expect('G11 overlapping text', q.g11(bad)['status'], 'FAIL')
expect('G6 DOM text in bottom band', q.g6(bad)['status'], 'FAIL')
open(page, 'w').write('<!doctype html><body style="margin:0;background:#000;color:#fff;width:1920px;height:1080px;position:relative"><div style="position:absolute;left:100px;top:100px;font-size:60px">Big enough text</div><div style="position:absolute;left:100px;top:300px;font-size:50px">second line</div></body>')
good = ctx({'video': moving, 'dom': dom, 'out': T + '/o2'})
good.out = T + '/o_good'; os.makedirs(good.out, exist_ok=True)
expect('G5 good page', q.g5(good)['status'], 'PASS')
expect('G11 good page', q.g11(good)['status'], 'PASS')

# --- G3 paraphrase: 9 identical words copied from the source; header section number; spoken section number
src = f'{T}/src.txt'; open(src, 'w').write('The focal length of a spherical mirror is half of its radius of curvature measured from the pole')
nar = f'{T}/nar.json'
json.dump([{'s': 0, 'e': 3, 'text': 'The focal length of a spherical mirror is half of its radius of curvature', 'sc': 0}], open(nar, 'w'))
expect('G3 copied sentence', q.g3(ctx({'video': moving, 'narration': nar, 'source_text': src}))['status'], 'FAIL')
json.dump([{'s': 0, 'e': 3, 'text': 'A mirror focuses parallel rays at a point halfway to its centre', 'sc': 0}], open(nar, 'w'))
expect('G3 own words', q.g3(ctx({'video': moving, 'narration': nar, 'source_text': src}))['status'], 'PASS')
json.dump([{'s': 0, 'e': 3, 'text': 'Nine point two point one. A mirror focuses parallel rays at a point', 'sc': 0}], open(nar, 'w'))
expect('G3 spoken section number', q.g3(ctx({'video': moving, 'narration': nar, 'source_text': src}))['status'], 'FAIL')

# --- G4 spelling: bare SI / NCERT in speech
for txt, want in (('The SI unit of charge is the coulomb', 'FAIL'), ('The S I unit of charge is the coulomb', 'PASS')):
    json.dump([{'s': 0, 'e': 3, 'text': txt, 'sc': 0}], open(nar, 'w'))
    expect(f'G4 "{txt[:20]}"', q.g4(ctx({'video': moving, 'narration': nar, 'tts_map': []}))['status'], want)

# --- G1 coverage: one unmapped row
cov = f'{T}/cov.md'; open(cov, 'w').write('| source item | scene |\n|---|---|\n| definition of pole | s3 |\n| sign convention | |\n')
expect('G1 unmapped source item', q.g1(ctx({'video': moving, 'coverage': cov}))['status'], 'FAIL')
open(cov, 'w').write('| source item | scene |\n|---|---|\n| definition of pole | s3 |\n| sign convention | s5 |\n')
expect('G1 fully mapped', q.g1(ctx({'video': moving, 'coverage': cov}))['status'], 'PASS')

# --- privacy guard: brand text must never reach an outside service
try: q.guard([{'text': 'this is jnb99.9 video'}]); expect('guard blocks brand text', 'passed', 'blocked')
except RuntimeError: expect('guard blocks brand text', 'blocked', 'blocked')

print('\nSELFTEST', 'FAILED: ' + ', '.join(FAILS) if FAILS else 'ALL OK')
sys.exit(1 if FAILS else 0)
