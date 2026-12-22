# Ch10 Wave Optics builders (theory, 7 videos, not rendered)
Scripts: /mnt/project-files/ncert/ch10/ch10_v1..v7_script_english.md; Hinglish: ncert/hinglish/ch10_vN_*; plan: ncert/ch10_plan.md; review: ncert/ch10/ch10_review.md.
Generate: `python3 c10/c10gen.py [n]` -> parts/C10V{n}.py, C10V{n}H.py. Layout spec: c10/c10spec.py (tblfs, tbly/rh). Checks: `sh c10/check.sh N`, `python3 c10/sheet.py C10VN [still numbers]` (still = script scene number + 1), packets `python3 c10/packet10.py`.
Figures: figs10.js (own drawings, no figure numbers printed on screen). engine.py change (additive): figs loader also loads figs10.js.
