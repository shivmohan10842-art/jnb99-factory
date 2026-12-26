// qa_dom_probe.js <cfg.json> <out.json>
// Steps a lesson page (any series) to chosen times/cards and records every VISIBLE text item:
// text, effective font size in px (KaTeX roots and SVG text scaled to screen), bbox, opacity.
// Used by qa_gate.py for G5 (text size), G11 (layout), G6 (text in bottom band) and to collect on-screen text.
const { chromium } = require('playwright');
const fs = require('fs');

const PROBE = (ignore) => {
  const out = [];
  const ign = ignore.length ? Array.from(document.querySelectorAll(ignore.join(','))) : [];
  const isIgn = (e) => ign.some((x) => x === e || x.contains(e));
  const effOp = (e) => {
    let o = 1;
    for (let n = e; n && n.nodeType === 1; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.display === 'none' || cs.visibility === 'hidden') return 0;
      o *= parseFloat(cs.opacity);
    }
    return o;
  };
  const seen = new Set();
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (tw.nextNode()) {
    const n = tw.currentNode;
    const txt = n.textContent.replace(/\s+/g, ' ').trim();
    if (!txt) continue;
    const el = n.parentElement;
    if (!el || el.closest('script,style,defs,title')) continue;
    if (isIgn(el)) continue;
    let target = el, text = txt, fs, rect;
    const kx = el.closest('.katex');
    const st = el.closest('text');
    if (kx) {
      if (seen.has(kx)) continue;
      seen.add(kx);
      target = kx;
      const kh = kx.querySelector('.katex-html');
      text = (kh || kx).textContent.replace(/\s+/g, ' ').trim();
      fs = parseFloat(getComputedStyle(kx).fontSize);
      rect = (kh || kx).getBoundingClientRect();
    } else if (st) {
      if (seen.has(st)) continue;
      seen.add(st);
      target = st;
      text = st.textContent.replace(/\s+/g, ' ').trim();
      const m = st.getScreenCTM();
      fs = parseFloat(getComputedStyle(st).fontSize) * (m ? Math.hypot(m.a, m.b) : 1);
      rect = st.getBoundingClientRect();
    } else {
      fs = parseFloat(getComputedStyle(el).fontSize);
      const r = document.createRange();
      r.selectNodeContents(n);
      rect = r.getBoundingClientRect();
      rect = { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom, width: rect.width, height: rect.height, __lines: r.getClientRects() };
    }
    const op = effOp(target);
    if (op < 0.25) continue;
    const rects = (!kx && !st) ? Array.from(rect.__lines || []) : [];
    const list = rects.length ? rects : [rect];
    for (const q of list) {
      if (q.width < 1 || q.height < 1) continue;
      out.push({ t: text.slice(0, 80), fs: +fs.toFixed(1), b: [q.left, q.top, q.right, q.bottom].map(Math.round), op: +op.toFixed(2), sub: !!el.closest('sub,sup') });
    }
  }
  return out;
};

(async () => {
  const cfg = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const br = await chromium.launch({ args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const pg = await br.newPage({ viewport: { width: cfg.w, height: cfg.h } });
  const errs = [];
  pg.on('pageerror', (e) => errs.push(e.message));
  await pg.goto('file://' + cfg.page + (cfg.query || ''));
  if (cfg.ready) await pg.waitForFunction(cfg.ready, null, { timeout: 60000 });
  await pg.waitForTimeout(cfg.wait || 600);
  const samples = [];
  if (cfg.mode === 'scenes') {
    const scs = await pg.evaluate(cfg.scenes_js);
    for (const sc of scs) for (const f of cfg.fracs || [0.35, 0.6, 0.85]) {
      const t = sc.s + (sc.e - sc.s) * f;
      samples.push({ label: `${sc.id}@${t.toFixed(1)}`, t, seek: cfg.seek.replace('{t}', t) });
    }
  } else if (cfg.mode === 'cards') {
    const n = await pg.evaluate(cfg.count_js);
    for (let i = 0; i < n; i++) samples.push({ label: 'card' + i, t: i, seek: cfg.seek.replace(/\{i\}/g, i) });
  } else if (cfg.mode === 'times') {
    const ts = await pg.evaluate(cfg.times_js);
    for (const t of ts) samples.push({ label: 't' + t.toFixed(1), t, seek: cfg.seek.replace('{t}', t) });
  }
  const res = [];
  for (const s of samples) {
    await pg.evaluate(s.seek);
    await pg.waitForTimeout(cfg.settle || 40);
    const items = await pg.evaluate(PROBE, cfg.ignore || []);
    res.push({ label: s.label, t: s.t, items });
  }
  fs.writeFileSync(process.argv[3], JSON.stringify({ samples: res, pageerrors: errs }));
  await br.close();
})().catch((e) => { console.error('PROBE_ERR', e.message); process.exit(2); });
