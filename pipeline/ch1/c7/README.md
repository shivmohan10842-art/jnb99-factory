# Ch7 Alternating Current builders (theory, 7 videos, not rendered)
Scripts: /mnt/project-files/ncert/ch07/ch07_v1..v7_script_english.md; Hinglish: ncert/hinglish/ch07_vN_*; plan: ncert/ch07_plan.md; review: ncert/ch07/ch07_review.md.
Generate: `C7SRC=/mnt/project-files/ncert/ch07 C7HIN=/mnt/project-files/ncert/hinglish python3 c7/c7gen.py [n]` -> parts/C7V{n}.py, C7V{n}H.py. Layout spec: c7/c7spec.py (tbly/rh override table position). Checks: `sh c7/check.sh N`, `python3 c7/sheet.py C7VN [still numbers]` (still = script scene number + 1), packets `python3 c7/packet7.py`.
Figures: figs7.js (c7* figures, own drawings). engine.py change (additive): the figs loader also loads figs7.js; merge with the render thread's engine.py.
