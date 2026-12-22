# Ch6 Electromagnetic Induction builders (theory, 6 videos, not rendered)
Scripts: /mnt/project-files/ncert/ch06/ch06_v1..v6_script_english.md; Hinglish: ncert/hinglish/ch06_vN_*; plan: ncert/ch06_plan.md; review: ncert/ch06/ch06_review.md.
Generate: `C6SRC=/mnt/project-files/ncert/ch06 C6HIN=/mnt/project-files/ncert/hinglish python3 c6/c6gen.py [n]` -> parts/C6V{n}.py, C6V{n}H.py. Layout spec: c6/c6spec.py (tbly/rh override table position). Checks: `sh c6/check.sh N`, `python3 c6/sheet.py C6VN [still numbers]` (still = script scene number + 1), packets `python3 c6/packet6.py`.
Figures: figs6.js (c6* figures, own drawings). engine.py change (additive): the figs loader also loads figs6.js; merge with the render thread's engine.py.
