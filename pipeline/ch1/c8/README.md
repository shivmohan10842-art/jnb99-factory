# Ch8 Electromagnetic Waves builders (theory, 6 videos, not rendered)
Scripts: /mnt/project-files/ncert/ch08/ch08_v1..v6_script_english.md; Hinglish: ncert/hinglish/ch08_vN_*; plan: ncert/ch08_plan.md; review: ncert/ch08/ch08_review.md.
Generate: `python3 c8/c8gen.py [n]` -> parts/C8V{n}.py, C8V{n}H.py. Layout spec: c8/c8spec.py (tblfs = table font size). Checks: `sh c8/check.sh N`, `python3 c8/sheet.py C8VN [still numbers]` (still = script scene number + 1), packets `python3 c8/packet8.py`.
Figures: figs8.js (c8cap, c8pot, c8fld, c8wave, c8spec; own drawings). engine.py change (additive): the figs loader also loads figs8.js.
