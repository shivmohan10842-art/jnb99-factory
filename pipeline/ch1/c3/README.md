# Ch3 Current Electricity builders (theory, 6 videos, not rendered)
Scripts: /mnt/project-files/ncert/ch03/ch03_v1..v6_script_english.md; Hinglish: ncert/hinglish/ch03_vN_*; plan: ncert/ch03_plan.md; review: ncert/ch03/ch03_review.md.
Generate: `C3SRC=/mnt/project-files/ncert/ch03 C3HIN=/mnt/project-files/ncert/hinglish python3 c3/c3gen.py [n]` -> parts/C3V{n}.py, C3V{n}H.py. Layout spec: c3/c3spec.py. Checks: `sh c3/check.sh N` (fake times + stills, no TTS), `python3 c3/sheet.py C3VN`, audit packets `python3 c3/packet3.py`.
Figures: figs3.js (c3* figures). engine.py change (additive): the figs2 loader now concatenates figs2.js and figs3.js if present; merge with the render thread's engine.py.
