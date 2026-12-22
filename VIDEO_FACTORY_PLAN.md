# NCERT 99.9 Video Factory — plan (2026-12-22)

Problem we are fixing: pipeline code lived only in cloud ~/handoff (now GONE, verified), turns ended mid-chain, state lived in chat memory. Fix = durable repo + one state file per chapter + self-resuming jobs + hard QA gates.

## 1. Durable storage (3 layers)
| Layer | What | Why |
|---|---|---|
| Private GitHub repo `jnb99-factory` | all code (engine.py, mix.py, figs.js, parts/*.py, scripts, hinglish txt, state/*.json, setup.sh, STATUS.md) | survives container loss; every session clones it |
| /mnt/project-files/ncert/ | rendered mp4, audio, thumbnails, audit packets (big files) | shared by all sessions |
| Mac ~/Desktop/YouTube | final mp4/SRT/thumbnails for upload; Pipeline_backup zip refreshed weekly | user's own copy; upload source |
Rule: nothing exists until it is committed (code) or copied to project-files (media). Commit after every scene-file edit, push at end of each stage.
`setup.sh` (in repo): installs node+MathJax, playwright/chromium, ffmpeg, kokoro models, fonts; restores in <10 min on a fresh container.

## 2. State file per chapter: state/ch01.json
One entry per video (V1..V7, P1..P6): `stage`, `updated`, `blockers`, `files`.
Stages in order: `script_draft -> script_reviewed -> hinglish_text -> parts_built -> stills_ok -> render_en -> qa_en -> hinglish_audio (user TTS) -> render_hi -> qa_hi -> packaged -> uploaded_private -> user_final`.
`tools/factory.py status|next|set` prints the table and the single next action. Any session starts with `git pull && python3 tools/factory.py next`. STATUS.md is the human view (auto-generated).

## 3. Stages and parallelism
- Parallel (no machine contention, can be separate threads/subagents): script writing, Hinglish text, practice-video scripts, parts/*.py building, stills checks, Gemini audit packets.
- Single machine, one at a time: renders (engine.py full + mix.py). Queue file `state/render_queue.txt`; one worker.
- User-only: Hinglish TTS in Clipchamp (Giuseppe), thumbnails, AI disclosure, Public, file chooser.
- Pipelining: while video N renders, scripts/Hinglish/parts for N+1..N+3 are prepared. Per chapter order: all theory scripts -> reviews -> renders -> practice.

## 4. Automation that does not stall
- Render chain = shell script run with nohup that reads render_queue, renders one, writes state/*.json (`render_en`->`qa_en`), copies mp4 to project-files, then takes next. Each step idempotent (skips if output exists + ffprobe ok) so a restart just re-runs the chain.
- Scheduled routine (create_trigger, every ~2h while work is open): pull repo, run `factory.py next`, if render worker dead restart it, if a stage is finishable do it, update STATUS.md, post only on result/blocker. Stops itself when chapter state is all `user_final` or waiting on user.
- Rule for me: never end a turn with work remaining and no scheduled wake/trigger behind it. Turn ends only when (a) waiting on user, or (b) a trigger/send_later is set.
- Threads: one coordinator-style "factory" thread (this one) owns state + queue; worker threads per task (script batch, Hinglish batch, render babysit). Existing mid-render thread is untouched until it finishes.
- Cowork/Mac: used only for things needing the Mac (Studio upload, folder copy) — not for rendering.

## 5. QA gates (each must be ticked in state before next stage)
1. Script: student review + professor review (written in ch*_review.md).
2. Figure coverage: NCERT figure list (Fig 1.1..) mapped to scenes; missing = fail.
3. Narration == on-screen text (no narrated-but-not-shown); every law/definition has statement strip.
4. Stills check: auto-extract 1 frame/scene (+ end frames), check overlaps/clipping/labels vs symbols; I view them.
5. Gemini audit packet (V-packets) for physics; accept/reject by physics judgement, logged.
6. ffprobe checks: duration, audio present, no silence >2s, size <25MB copy for Mac push (or compress crf 32).
7. Hinglish: line count == English say index, sync check, chunk <5700 chars.
8. Final: title/description/timestamps/SRT generated from scene times.

## 6. YouTube rules
- Before anything: confirm signed-in channel is jnb99.9 (UC2vDIQo-PM84OCb9Cnsg11Q), NOT @rysirphysics. Screenshot proof in thread.
- Private only. Parts stay separate videos, uploaded together once chapter (theory + practice) complete. One playlist per chapter per language, set Private, manual sort.
- Title "Topic — NCERT Class 12 Physics Ch N (Part X/7) | English|Hinglish"; description: chapter, topics, timestamps, AI disclosure line; language/not-for-kids set.
- User does: thumbnails, AI disclosure toggle, Public, native file chooser.
- Channel check + upload is done by me through browser in batches, with a checklist per video logged in state (`uploaded_private`).

## 7. Permissions / settings needed from user
1. Allow me to create a PRIVATE GitHub repo `jnb99-factory` on your account (github.com/shivmohan10842-art) and push (GitHub app access for that repo).
2. Keep Mac folder ~/Desktop/YouTube approved (read/write); also the Akjee/NCERT source PDFs folder (leph1dd.zip, leph2dd.zip, Ch2+) — read-only is enough.
3. Okay for me to create a recurring scheduled trigger (every 2h while a chapter is in progress) that can run commands in the cloud container.
4. Browser: Claude browser/Chrome stays signed in to jnb99.9 Studio and Gemini.
5. One rule confirmation: render "go" — after fixes done, may I render all queued videos without asking again each time? (renders are reversible, only cost time).
6. Mac must stay on + Claude desktop open during upload batches.

## 8. Scale: Class 9-12, Physics + Chemistry + Biology + Maths (added 2026-12-22)
- Repo layout: `subjects/<subject>/class<N>/ch<NN>/` (scripts, parts, hinglish, state.json). One engine, subject-specific figure libraries (physics figs.js, chem structures/reactions via RDKit/SVG, bio diagrams, maths graphs/MathJax). Style guide shared; subject extras added per subject.
- Master tracker `state/MASTER.json`: every chapter x subject x class with status (not_started / planned / in_progress / done) and estimated video count. STATUS.md shows % done per subject.
- Order proposal: finish Class 12 Physics Ch1 completely (pilot of the factory) -> Ch2-3 to prove repeatability -> then add one new subject at a time (Class 12 Maths/Chem/Bio) -> classes 11, 10, 9. Parallel subject pipelines only after the Physics chain runs unattended without mistakes.
- Rough load: 4 subjects x 4 classes x ~13 chapters x ~8 videos x 2 languages = thousands of renders. Therefore: render machine is the bottleneck. Options: (a) cloud container (single, ~hours per video), (b) Mac render worker via Cowork, (c) several cloud sessions each with own container rendering different chapters (git state avoids clashes). Plan: measure render time per video first, then choose; likely 2-3 parallel cloud workers.
- Source PDFs: one folder per class/subject in Mac Sources + copy in project-files `sources/` (user supplies; NCERT TLS fails from cloud).
- Reuse: templates for scene kinds, auto-generated Hinglish text from approved English via script + review, auto SRT/timestamps/titles/descriptions, so per-video human effort is only the approval gates.
- Cost/limits warning: volume is huge; weekly usage limits will pace this, so queue + state file are essential (work resumes after limit resets).

## 9. Per-subject style differences (shared base: header, tags, Remember box, statement strip, Think…, filmy moment)
| Subject | Visual engine | Specials |
|---|---|---|
| Physics | figs.js SVG, 3D-look diagrams, MathJax derivation stack | numericals: question card stays on screen |
| Maths | MathJax step stack (same as derivation stack), function graphs (plot -> SVG), geometry constructions drawn stroke by stroke | theorem/proof cards, worked-example flow = Practice flow (question, hint, pause, solution) |
| Chemistry | reaction schemes + molecule structures (RDKit SVG), orbital/periodic table graphics, balanced-equation builder | mechanism arrows animated, colour-change/precipitate tags, mnemonic tables (periodic trends) |
| Biology | labelled diagrams (own redrawn SVG, not NCERT scans), process flows (cycles, pathways), comparison tables | diagram-label pause ("name part X"), keyword highlight, NEET fact tags |
| Class 9-10 | same engine, simpler narration, larger text, fewer derivations, more everyday examples | Boards tag instead of NEET/JEE stars |
| Class 11-12 | as now | NEET/JEE/Boards chips |
Each subject gets a 1-video pilot + style demo approved by user BEFORE bulk (same as Physics heart/tags demo). Subject style guide saved as own memory/repo file.

## 10. Throughput targets and what runs in parallel
- Measure first: render minutes per video minute (to be logged in state/metrics.json).
- Target steady state per chapter (~8 videos x 2 languages): scripts+reviews for whole chapter prepared in 1 day by parallel threads; renders queued overnight; user touch-points batched: 1 approval of chapter script pack, 1 Hinglish TTS session (chunks), 1 upload-day (thumbnails, AI disclosure).
- Parallel: different subjects/chapters in different threads (own repo folders, no clashes); script/Hinglish/parts per video inside a chapter; QA stills/audit. Serial: renders per worker (worker count = number of containers/Mac); YouTube Studio uploads (single browser, one at a time, channel-verified).
- User bottlenecks to minimise: Hinglish TTS recording (largest manual step: explore automating via script TTS later if user approves another voice route), thumbnails (template-generated, user only approves), Public switching.
- Weekly limits pace work: factory.py `next` always yields a queue so I resume right after a limit resets; low-token tasks (state, packaging, ffprobe) are scripts, not model work.
