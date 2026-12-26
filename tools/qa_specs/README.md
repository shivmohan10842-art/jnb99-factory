# QA gate specs
One JSON per video. Run: `NODE_PATH=$(npm root -g) python3 tools/qa_gate.py run tools/qa_specs/<spec>.json --out <dir>`
(`--no-external` skips every call to Gemini: G2, G8, G9 become NO-INPUT.)  Pages for DOM gates: `bash tools/qa_setup_pages.sh`.
Self-test of the tool itself: `python3 tools/qa_selftest.py` (must say ALL OK before the tool is trusted after any change).

Spec keys: `video`, `series` (ncert|revision|blink), `narration` (align.json or [{s,e,text,sc}] - voiced series), `source_text` (txt/pdf of the source chapter, G3),
`coverage` (markdown table source item -> scene, G1), `check_py` (numeric check script, G2), `dom` (page + how to seek it, G5/G6/G11), `intro_ref` (G12),
`golden_video` / `is_golden` (G14), `tts_map` (spelling map the voice uses, G4/G9), `limits` (override any threshold), `accepted` (flags a person hand-checked and rejected: `{gate, match, reason}`; the reason is printed in the report).
Status meanings: PASS | FAIL | REVIEW (evidence saved, a person looks) | NO-INPUT (could not measure - never a pass) | SKIP (not applicable).
Overall READY only if every gate is PASS/SKIP.
