# Chapter 2 builders (Electrostatic Potential and Capacitance), theory, 8 videos

Generated, not hand-written: `c2/c2gen.py` reads the English scripts (`ch02_v{n}_script_english.md`) and the Hinglish masters and writes
`parts/C2V{n}.py` (English) and `parts/C2V{n}H.py` (Hinglish). Per-scene decisions (which figure, when each item appears) live in `c2/c2spec.py`.
Figures are in `figs2.js` (loaded after `figs.js` by `engine.py`).

Not rendered. To check without TTS or render: `sh c2/check.sh N` (fake times, build, stills) then `python3 c2/sheet.py C2V<N>` for contact sheets.
Audit packets: `python3 c2/packet2.py` (writes to /mnt/project-files/ncert/audit/C2V{n}_packet.txt).
Render later with the usual `python3 -I engine.py C2V<N> full && python3 -I mix.py C2V<N>` once Ch1 is done.

engine.py change: `figs2.js` is concatenated if present, and two new item kinds `tbox` (amber text box) and `trem` (Remember box with plain text).
