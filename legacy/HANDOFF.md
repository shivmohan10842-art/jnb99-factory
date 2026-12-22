# jnb99.9 handoff (written 2026-12-21, end of a long session)

## Who/what
Physics teacher (India). Building "jnb99.9" JEE-NEET-Boards physics revision videos (YouTube/Instagram, English + Hinglish, no camera). Series "99.9 Revision Series". Chapter 2 = Electrostatic Potential and Capacitance. Reply in short Hinglish, direct, honest pushback; raise doubts first, then work without stopping; show a sample early.

## Rules (verbatim intent)
- Permission: no spending, subscription, paid promotion, deleting content, security settings, irreversible change. Nothing published/scheduled without approval; every publish needs approval.
- Quality: never invent PYQs, formulas, answers, exam notices, references. Re-solve every numerical. PYQs only from official papers with year+shift. Exam news only NTA/CBSE. No fake success stories. User's material is primary reference. Say plainly what is not published.
- Never ask for passwords/OTP.
- Video content rules: NO numericals, NO solved examples, NO Try Yourself/Practice, drop everything from "Common Exam Traps" onward. Theory only. Teacher-planned flow (not blind PDF order), spoken heading at start of every scene, narration matches what is on screen (NEVER speak a math step that is not on screen). Recap only at end of each section. No gravity analogy. **Latest decision: derivations are NOT included, only definitions, conditions, results** (user said "sirf result").
- Brand: handle @jnb99.9; spoken "J N B ninety-nine point nine"; sting 5.3 s, series card 4 s, end card 2 s; no reverb/echo/sparkle/rising sweeps/noise whooshes in sound; no "link in bio" in YouTube parts. Header shows "Part N" only (total parts unknown).

## Source
Akjee "16 EPC OFL.pdf" (25 pp, 3-column). Trimmed content list = kept blocks in seg/cls.json (known flaw: p24 "Self energy" block wrongly dropped).

## Pipeline (code in ch1/ and v2/)
Per-scene SVG built by JS (v2/lib.js + figs.js + engine JS in ch1/engine.py), Playwright 1920x1080 frames -> ffmpeg; MathJax (npm i mathjax in the jnb dir); Kokoro TTS (af_heart, speed .97; models kokoro.onnx + voices.bin, see models_note/tts.py; may need re-download). Run from ch1: `python3 -I engine.py <PART> tts|build|full` then `python3 -I mix.py <PART>`; snapshot a frame: `python3 -I snap.py <PART> scene,sentence,offset`. Full render ~9 min per 4-min video; run in background. Scene format: N(id,SECTION,title,subtitle,[sentences],[items]) in src3.py/src4.py (items: fig/eq/box/bul/note/rec). Sentence 0 of each scene = spoken heading. Titles <= ~24 chars. Hinglish version: user records TTS audio, pause-based alignment to sentences (hin1.py, Q8 example).

## Done and delivered (in user's outputs)
- Section 1 Potential Energy: English jnb99_ch2_sec1_potential_energy.mp4 (approved), Hinglish video + voiceover txt (done).
- Part 2 (Electric potential, Q9) and Part 3 (dipole + system of charges, Q10) delivered WITH derivations (point-charge derivation, dipole derivation). These are now outdated.

## In progress / next
1. src3.py and src4.py were just edited to REMOVE derivations (Q9: point charge now one result scene; Q10: dipole now one result scene + special cases + notes + recap). Files rebuilt (tts/build) but NOT checked or rendered. Need: python3 -I src3.py; src4.py; engine tts/build for Q9 and Q10; check snaps; full render + mix; send; update the Hinglish voiceover txts (part2/part3) to drop derivation lines.
2. Next parts: Section 6 continuous distributions (rod, ring, disc - results only, with conditions), then field-from-potential, shells/sheet, equipotential surfaces, conductors, dielectrics, capacitors etc. Same workflow.
3. Known weak spots: dipole figure is small/cramped; Part 1 sec 1 video still says "Part 1 of 1" in header (engine fixed now); can't watch/listen to video, only frame snapshots.
Brand pieces (sting/series/end) audio+video are in ch1/out (STING*, SER*, END*) and brand/. The sentence TTS cache (ch1/cache, ~500 MB) was NOT packed; it regenerates with Kokoro.

## Updated decisions (13:31)
- Each video must be 10-12 minutes (not 3-5). Combine ~3 sections per video (each section keeps its own recap at its end). Brand sting/series card/end card once per video. Render takes ~25-30 min per video: build and check frame snaps scene by scene first, then one full render in background (poll with sleeps < 10 min).
- Derivations: none, results only. First step of the new session: trim the full 25-page PDF (also remove derivations), show it to the user for approval, then write scripts from the trimmed PDF.
- Hinglish: after English video approval, give voiceover txt; user records; then build the aligned Hinglish video.

## Updated decision (13:33): NO recap scenes at all, anywhere. This overrides the earlier "recap at end of each section". Videos: sting, series card, content scenes, end card.
