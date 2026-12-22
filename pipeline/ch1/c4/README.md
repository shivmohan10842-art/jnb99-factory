# Ch4 Moving Charges and Magnetism builders (theory, 8 videos, not rendered)
Scripts: /mnt/project-files/ncert/ch04/ch04_v1..v8_script_english.md; Hinglish: ncert/hinglish/ch04_vN_*; plan: ncert/ch04_plan.md; review: ncert/ch04/ch04_review.md.
Generate: `C4SRC=/mnt/project-files/ncert/ch04 C4HIN=/mnt/project-files/ncert/hinglish python3 c4/c4gen.py [n]` -> parts/C4V{n}.py, C4V{n}H.py. Layout spec: c4/c4spec.py. Checks: `sh c4/check.sh N` (fake times + stills, no TTS), `python3 c4/sheet.py C4VN [still numbers]`, audit packets `python3 c4/packet4.py`.
Figures: figs4.js (c4* figures, 21). engine.py change (additive): the figs loader concatenates figs2.js, figs3.js and figs4.js if present; merge with the render thread's engine.py.
Table layout: c4gen pushes a full-width table below top-right bullets / a Remember box automatically.
Figures are own drawings of the NCERT figure list (flat, not 3D, where noted in the scripts); V7 Fig 4.18/4.19 are drawn flat (m into the page), not as NCERT's oblique view.
