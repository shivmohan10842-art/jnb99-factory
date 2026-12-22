# Ch5 Magnetism and Matter builders (theory, 4 videos, not rendered)
Scripts: /mnt/project-files/ncert/ch05/ch05_v1..v4_script_english.md; Hinglish: ncert/hinglish/ch05_vN_*; plan: ncert/ch05_plan.md; review: ncert/ch05/ch05_review.md.
Generate: `C5SRC=/mnt/project-files/ncert/ch05 C5HIN=/mnt/project-files/ncert/hinglish python3 c5/c5gen.py [n]` -> parts/C5V{n}.py, C5V{n}H.py. Layout spec: c5/c5spec.py. Checks: `sh c5/check.sh N`, `python3 c5/sheet.py C5VN [still numbers]` (still = script scene number + 1), audit packets `python3 c5/packet5.py`.
Figures: figs5.js (c5* figures, own drawings). engine.py change (additive): figs loader also loads figs5.js; merge with the render thread's engine.py.
