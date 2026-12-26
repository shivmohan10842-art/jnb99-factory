#!/usr/bin/env python3
"""qa_gate.py - automatic QA gate G1-G14 for all three series (NCERT voiced, Revision, Blink).

usage:  python3 tools/qa_gate.py run SPEC.json [--out DIR] [--gates G5,G6,..] [--no-external]
        python3 tools/qa_gate.py list

Spec = small JSON (see tools/qa_specs/*.json). Output = QA_REPORT.md + qa_report.json + stills sheet.
Status per gate:  PASS | FAIL | REVIEW (a person/second agent must look; evidence saved) | NO-INPUT (input missing,
NOT a pass) | SKIP (gate not applicable to this series).  Overall: FAIL if any FAIL, INCOMPLETE if any
REVIEW/NO-INPUT, else READY.  A gate never passes silently: missing input is always NO-INPUT.

Privacy rule (owner, 2026-12-24): nothing that names the channel/brand may go to an outside service.  Every
outgoing Gemini payload goes through scrub()/guard(); frames are cleaned (logo blanked, faint watermark removed).
"""
import argparse, base64, difflib, hashlib, json, os, re, shutil, subprocess, sys, time, urllib.error, urllib.request
import numpy as np
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
PROBE_JS = os.path.join(HERE, 'qa_dom_probe.js')
GATES = {
    'G1': 'Source coverage', 'G2': 'Accuracy', 'G3': 'Paraphrase / similarity / source numbering',
    'G4': 'Spelling / pronunciation', 'G5': 'Text size', 'G6': 'Bottom 12% free', 'G7': 'Dead time',
    'G8': 'Narration vs screen', 'G9': 'Audio vs script', 'G10': 'Word sync', 'G11': 'Layout zones',
    'G12': 'Brand / leak scan', 'G13': 'File check', 'G14': 'Golden compare'}

# per-series defaults (all overridable in the spec under "limits")
SERIES = {
    'ncert':    dict(size=(1920, 1080), voiced=True,  static_limit=6.0, act_thr=0.05, logo_mask=(0.74, 0.0, 1.0, 0.16)),
    'revision': dict(size=(1920, 1080), voiced=False, static_limit=5.5, act_thr=0.05, logo_mask=(0.74, 0.0, 1.0, 0.16)),
    'blink':    dict(size=(1080, 1920), voiced=False, static_limit=8.0, act_thr=0.05, logo_mask=(0.0, 0.0, 1.0, 0.15), logo_rect=(0.30, 0.09, 0.70, 0.15)),   # top bar holds a ticking countdown: never counts as activity
}
BRAND_RE = re.compile(r'jnb\s*99|99\.9|ninety[- ]nine\s+point\s+nine|blink\s*99|revision\s*99', re.I)


# ------------------------------------------------------------------ helpers
def sh(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, **kw)


def probe(video):
    r = sh(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', video])
    return json.loads(r.stdout or '{}')


def read_gray(video, fps, w, h, ss=None, t=None):
    cmd = ['ffmpeg', '-loglevel', 'error']
    if ss is not None: cmd += ['-ss', str(ss)]
    cmd += ['-i', video]
    if t is not None: cmd += ['-t', str(t)]
    cmd += ['-an', '-vf', f'fps={fps},scale={w}:{h}:flags=area,format=gray', '-f', 'rawvideo', '-']
    raw = sh(cmd).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, h, w)


def frame_at(video, t, w=None):
    vf = f'scale={w}:-2' if w else 'null'
    r = sh(['ffmpeg', '-loglevel', 'error', '-ss', str(t), '-i', video, '-frames:v', '1', '-vf', vf, '-f', 'image2pipe', '-vcodec', 'png', '-'])
    from io import BytesIO
    if not r.stdout:
        raise ValueError(f'no frame at {t}s in {video}')
    return Image.open(BytesIO(r.stdout)).convert('RGB')


def rect_px(fr, w, h):
    return int(fr[0] * w), int(fr[1] * h), int(fr[2] * w), int(fr[3] * h)


def norm_words(s):
    return re.sub(r"[^a-z0-9' ]", ' ', s.lower()).split()


def res(gate, status, detail, **metrics):
    return dict(gate=gate, name=GATES[gate], status=status, detail=detail, metrics=metrics)


class Ctx:
    def __init__(self, spec, out, external):
        self.spec, self.out, self.external = spec, out, external
        self.series = spec.get('series', 'ncert')
        self.cfg = dict(SERIES[self.series]); self.cfg.update(spec.get('limits', {}))
        self.video = spec['video']
        self.W, self.H = self.cfg['size']
        self.info = probe(self.video)
        self.dur = float(self.info.get('format', {}).get('duration', 0))
        self._dom = None; self._sent = None; self._lock = None
        os.makedirs(out, exist_ok=True); os.makedirs(out + '/cache', exist_ok=True)

    def path(self, key):
        p = self.spec.get(key)
        return p if p and os.path.exists(p) else None

    # narration sentences [{s,e,text,sc}] ; from NCERT align.json or a plain list
    def sentences(self):
        if self._sent is not None: return self._sent
        p = self.path('narration')
        out = []
        if p:
            j = json.load(open(p))
            src = j['sents'] if isinstance(j, dict) else j
            for s in src:
                if s.get('pause') or not s.get('text'): continue
                out.append(dict(s=s['s'], e=s['e'], text=s['text'], sc=s.get('sc', 0), words=s.get('words', [])))
        self._sent = out
        return out

    def dom(self):
        """DOM probe results (cached): {samples:[{label,t,items}]} or None."""
        if self._dom is not None: return self._dom or None
        d = self.spec.get('dom')
        if not d or not os.path.exists(d.get('page', '')) or not os.path.exists(PROBE_JS):
            self._dom = False; return None
        cfg = dict(d); cfg.setdefault('w', self.W); cfg.setdefault('h', self.H)
        cp, op = self.out + '/dom_cfg.json', self.out + '/dom_items.json'
        json.dump(cfg, open(cp, 'w'))
        env = dict(os.environ)
        env.setdefault('NODE_PATH', sh(['npm', 'root', '-g']).stdout.decode().strip())
        r = subprocess.run(['node', PROBE_JS, cp, op], capture_output=True, env=env, timeout=900)
        if r.returncode != 0 or not os.path.exists(op):
            self._dom = False; self.dom_error = (r.stderr or r.stdout).decode()[-400:]; return None
        self._dom = json.load(open(op)); return self._dom


# ------------------------------------------------------------------ outside-service guard
def scrub(s):
    return BRAND_RE.sub('[brand]', s)


def guard(parts):
    for p in parts:
        if 'text' in p and BRAND_RE.search(p['text']):
            raise RuntimeError('brand text in outgoing payload')


def clean_frame(img, logo_rect=None):
    """prepare a frame for an outside service: blank logo, drop faint watermark (anything darker than luma 40)."""
    a = np.asarray(img).copy()
    if logo_rect:
        x0, y0, x1, y1 = logo_rect; a[y0:y1, x0:x1] = 0
    lum = a.max(axis=2)
    a[lum < 40] = 0
    return Image.fromarray(a)


def gemini(ctx, parts, models=('gemini-3.5-flash', 'gemini-3.5-flash-lite'), tries=5, wait=20):
    guard(parts)
    body = json.dumps({"contents": [{"parts": parts}]}).encode()
    key = hashlib.sha1(body).hexdigest()
    cp = f'{ctx.out}/cache/{key}.json'
    if os.path.exists(cp):
        return json.load(open(cp))['text']
    last = ''
    for m in models:
        for a in range(tries):
            try:
                rq = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent',
                                            body, {'x-goog-api-key': 'dummy', 'Content-Type': 'application/json'})
                o = json.load(urllib.request.urlopen(rq, timeout=240))
                t = o['candidates'][0]['content']['parts'][0]['text']
                json.dump({'text': t, 'model': m}, open(cp, 'w'))
                return t
            except urllib.error.HTTPError as e:
                last = f'{m} HTTP {e.code}'
                if e.code in (429, 500, 502, 503, 504): time.sleep(wait * (a + 1))
                else: break
            except Exception as e:
                last = f'{m} {str(e)[:60]}'; time.sleep(wait)
    raise RuntimeError(last)


def inl(b, mime):
    return {"inline_data": {"mime_type": mime, "data": base64.b64encode(b).decode()}}


# ------------------------------------------------------------------ G13 file check
def g13(c):
    p = c.info; v = next((s for s in p.get('streams', []) if s['codec_type'] == 'video'), None)
    a = next((s for s in p.get('streams', []) if s['codec_type'] == 'audio'), None)
    bad = []; m = {}
    if not v: return res('G13', 'FAIL', 'no video stream')
    w, h = int(v['width']), int(v['height']); m['size'] = f'{w}x{h}'
    if (w, h) != (c.W, c.H): bad.append(f'size {w}x{h} != {c.W}x{c.H}')
    n, d = (v['r_frame_rate'].split('/') + ['1'])[:2]; fps = float(n) / float(d or 1); m['fps'] = round(fps, 2)
    if abs(fps - 30) > 0.05: bad.append(f'fps {fps}')
    if v.get('pix_fmt') != 'yuv420p': bad.append(f'pix_fmt {v.get("pix_fmt")}')
    if not a: bad.append('no audio stream')
    else:
        ad = float(a.get('duration', c.dur)); m['audio_s'] = round(ad, 2)
        if abs(ad - c.dur) > 0.6: bad.append(f'audio {ad:.1f}s vs video {c.dur:.1f}s')
        r = sh(['ffmpeg', '-i', c.video, '-vn', '-af', 'volumedetect', '-f', 'null', '-'])
        mm = re.search(r'mean_volume: (-?[\d.]+) dB', r.stderr.decode())
        if mm:
            m['mean_db'] = float(mm.group(1))
            if m['mean_db'] < -50: bad.append(f'audio silent ({m["mean_db"]} dB)')
    exp = c.spec.get('expected_duration')
    sents = c.sentences()
    if exp is None and sents and c.cfg['voiced']: exp = None
    m['duration_s'] = round(c.dur, 2)
    if exp is not None and abs(c.dur - exp) > c.cfg.get('dur_tol', 3.0): bad.append(f'duration {c.dur:.1f}s vs expected {exp}s')
    if sents and c.cfg['voiced']:
        end = sents[-1]['e']
        if c.dur < end - 0.3: bad.append(f'video ({c.dur:.1f}s) ends before last narrated sentence ({end:.1f}s)')
        elif c.dur - end > 25: bad.append(f'{c.dur - end:.0f}s after last sentence')
    return res('G13', 'FAIL' if bad else 'PASS', '; '.join(bad) or f'{w}x{h} {m["fps"]}fps yuv420p, audio ok, {c.dur:.1f}s', **m)


# ------------------------------------------------------------------ G7 dead time
def frame_stream(video, fps, w, h):
    """yield gray frames one by one (keeps memory flat for long videos)"""
    cmd = ['ffmpeg', '-loglevel', 'error', '-i', video, '-an', '-vf', f'fps={fps},scale={w}:{h}:flags=area,format=gray', '-f', 'rawvideo', '-']
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE); n = w * h
    while True:
        b = p.stdout.read(n)
        if len(b) < n: break
        yield np.frombuffer(b, np.uint8)
    p.wait()


def g7(c):
    w, h = (480, 270) if c.W > c.H else (270, 480)
    mask = np.ones((h, w), bool)
    x0, y0, x1, y1 = rect_px(c.cfg['logo_mask'], w, h); mask[y0:y1, x0:x1] = False   # logo + orbiting dot never counts
    for r in c.spec.get('static_ignore', []):
        a, b, e, g = rect_px(r, w, h); mask[b:g, a:e] = False
    mask = mask.reshape(-1); dthr = c.cfg.get('diff_thr', 14); counts = []; prev = None
    for f in frame_stream(c.video, 10, w, h):
        f = f.astype(np.int16)
        if prev is not None: counts.append(int(((np.abs(f - prev) > dthr) & mask).sum()))
        prev = f
    counts = np.array(counts); minpx = c.cfg.get('act_px', 4); act = counts >= minpx
    runs = []; i = 0
    while i < len(act):
        if not act[i]:
            j = i
            while j < len(act) and not act[j]: j += 1
            runs.append(((j - i) / 10.0, i / 10.0)); i = j
        else: i += 1
    runs = [r for r in runs if r[1] < c.dur - 1.0]
    runs.sort(reverse=True)
    lim = c.cfg['static_limit']; worst = runs[0] if runs else (0, 0)
    top = [f'{a:.1f}s @ {b:.1f}s' for a, b in runs[:5]]
    over = [r for r in runs if r[0] > lim]
    return res('G7', 'FAIL' if over else 'PASS',
               f'longest static {worst[0]:.1f}s @ {worst[1]:.1f}s (limit {lim}s; activity = >= {minpx} px changed by > {dthr} levels at {w}x{h}, logo masked); {len(over)} stretch(es) over limit. top: ' + ', '.join(top),
               longest_s=worst[0], limit_s=lim, over=[dict(len=a, at=b) for a, b in over][:30])


# ------------------------------------------------------------------ G6 bottom band
def g6(c):
    w, h = (960, 540) if c.W > c.H else (540, 960)
    f = read_gray(c.video, 1, w, h)
    y0 = int(np.ceil(h * 0.88)) + 1; band = f[:, y0:, :]
    thr = c.cfg.get('band_luma', 45); minpx = c.cfg.get('band_minpx', 6)
    cnt = (band > thr).sum(axis=(1, 2))
    hit = [bool(n >= minpx) for n in cnt]; need = c.cfg.get('band_persist', 3)   # slide transitions sweep through the band for ~1.2 s: only stays of >= 3 sampled seconds count
    bad = []; trans = []; i = 0
    while i < len(hit):
        if hit[i]:
            j = i
            while j < len(hit) and hit[j]: j += 1
            (bad if j - i >= need else trans).extend((k, int(cnt[k])) for k in range(i, j)); i = j
        else: i += 1
    detail = f'{len(bad)} of {len(f)} sampled seconds have >= {minpx} bright px (at {w}x{h}, luma > {thr}) in the bottom 12% for >= {need} s in a row; {len(trans)} transient second(s) ignored (slide/scene transitions)'
    # DOM text that extends into the band
    dom = c.dom(); dom_bad = []
    if dom:
        for s in dom['samples']:
            for it in s['items']:
                if it['b'][3] > c.H * 0.88 + 2: dom_bad.append((s['label'], it['t'], it['b'][3]))
    if dom_bad: detail += f'; DOM text below {int(c.H * .88)}px: ' + '; '.join(f'{a} "{b}" bottom {z}' for a, b, z in dom_bad[:6])
    if bad: detail += '. worst: ' + ', '.join(f't={i}s:{n}px' for i, n in sorted(bad, key=lambda x: -x[1])[:6])
    return res('G6', 'FAIL' if (bad or dom_bad) else 'PASS', detail, bad_seconds=[b[0] for b in bad][:80], dom=len(dom_bad))


# ------------------------------------------------------------------ DOM based: G5, G11 (+ G3b texts)
def g5(c):
    dom = c.dom()
    if not dom: return res('G5', 'NO-INPUT', 'no DOM page in spec / probe failed ' + getattr(c, 'dom_error', ''))
    full = c.cfg.get('min_font', 44) - 0.5
    subm = c.cfg.get('min_font_sub', round(c.cfg.get('min_font', 44) * 0.8)) - 0.5   # sub/sup glyphs are smaller by design: 80% of the limit
    bad = {}; allfs = []
    for s in dom['samples']:
        for it in s['items']:
            allfs.append(it['fs'])
            if it['fs'] < (subm if it.get('sub') else full): bad.setdefault((it['t'], it['fs'], 'sub/sup' if it.get('sub') else 'text'), []).append(s['label'])
    if not allfs: return res('G5', 'NO-INPUT', 'DOM probe returned no text')
    detail = f'{len(allfs)} text items in {len(dom["samples"])} samples, smallest {min(allfs):.1f}px (limit {full + .5:.0f}px, sub/sup {subm + .5:.0f}px)'
    if bad: detail += '; under limit: ' + '; '.join(f'"{t}" {fs}px {k} @{",".join(l[:2])}' for (t, fs, k), l in list(bad.items())[:8])
    return res('G5', 'FAIL' if bad else 'PASS', detail, min_px=min(allfs), n_items=len(allfs), under=len(bad), items=[dict(t=t, fs=fs, kind=k, at=l[:3]) for (t, fs, k), l in bad.items()][:60])


def inter(a, b):
    w = min(a[2], b[2]) - max(a[0], b[0]); h = min(a[3], b[3]) - max(a[1], b[1])
    return max(w, 0) * max(h, 0)


def g11(c):
    dom = c.dom()
    if not dom: return res('G11', 'NO-INPUT', 'no DOM page in spec / probe failed ' + getattr(c, 'dom_error', ''))
    bad = []
    for s in dom['samples']:
        its = s['items']
        for i, a in enumerate(its):
            if a['b'][0] < -2 or a['b'][2] > c.W + 2 or a['b'][1] < -2 or a['b'][3] > c.H + 2:
                bad.append(f'{s["label"]}: "{a["t"]}" outside canvas {a["b"]}')
            for b in its[i + 1:]:
                ov = inter(a['b'], b['b']); sm = min((a['b'][2] - a['b'][0]) * (a['b'][3] - a['b'][1]), (b['b'][2] - b['b'][0]) * (b['b'][3] - b['b'][1]))
                if ov > 300 and sm > 0 and ov / sm > 0.25:
                    bad.append(f'{s["label"]}: "{a["t"]}" overlaps "{b["t"]}" ({ov / sm:.0%})')
    errs = dom.get('pageerrors') or []
    detail = f'{len(dom["samples"])} samples checked for text-text overlap and out-of-canvas; {len(bad)} problem(s)'
    if bad: detail += ': ' + ' | '.join(bad[:6])
    if errs: detail += f'; page JS errors: {errs[:2]}'
    detail += ' (zone containment is checked through G6 bottom band + overlap; named zones not yet modelled)'
    return res('G11', 'FAIL' if bad or errs else 'PASS', detail, problems=len(bad), items=bad[:40])


def onscreen_texts(c):
    dom = c.dom(); seen = []; S = set()
    if dom:
        for s in dom['samples']:
            for it in s['items']:
                if it['t'] not in S: S.add(it['t']); seen.append(it['t'])
    return seen


# ------------------------------------------------------------------ G3 paraphrase / similarity
def load_text(p):
    if not p: return ''
    if p.lower().endswith('.pdf'):
        return sh(['pdftotext', p, '-']).stdout.decode('utf8', 'ignore')
    return open(p, errors='ignore').read()


def g3(c):
    src_files = c.spec.get('source_text'); src_files = [src_files] if isinstance(src_files, str) else (src_files or [])
    src_files = [p for p in src_files if os.path.exists(p)]
    sents = c.sentences(); texts = [s['text'] for s in sents] + onscreen_texts(c)
    for p in c.spec.get('script_text', []):
        if os.path.exists(p): texts.append(open(p, errors='ignore').read())
    notes = []; status = 'PASS'; m = {}
    # --- 3b: source numbering / card codes on screen (needs DOM)
    dom = c.dom(); numbad = []
    if dom:
        for s in dom['samples']:
            for it in s['items']:
                t = it['t']
                if re.search(r'\(\s*\d{1,2}\.\d{1,2}\s*\)', t): numbad.append(f'equation number "{t}"')
                if it['b'][1] < 160 and re.search(r'\b[Cc]h\.?\s*\d+\s*[·.\-–]\s*\d{1,2}\.\d{1,2}\b', t): numbad.append(f'section number in header "{t}"')
                if re.search(r'\b(Section|Sec\.|Card)\s+[A-Z]\b|\b[A-Z]\d{1,2}\b(?=\s*[:\-–])', t): numbad.append(f'card/section code "{t}"')
        numbad = sorted(set(numbad))
        if numbad: status = 'FAIL'; notes.append('source numbering on screen: ' + '; '.join(numbad[:6]))
    else: notes.append('on-screen numbering check skipped (no DOM)')
    m['numbering_hits'] = numbad
    numw = r'(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen)'
    spoken = sorted(set(m.group(0) for s in sents for m in re.finditer(r'\b' + numw + r' point ' + numw + r' point ' + numw + r'\b', s['text'], re.I)))
    if spoken: status = 'FAIL'; notes.append('section number spoken in narration: ' + '; '.join(f'"{x}"' for x in spoken[:5]))
    m['spoken_numbers'] = spoken
    # --- 3a: n-gram overlap vs source
    if not src_files:
        notes.append('no source_text in spec: overlap not measured')
        return res('G3', 'FAIL' if status == 'FAIL' else 'NO-INPUT', '; '.join(notes), **m)
    if not texts:
        notes.append('no narration/on-screen text available'); return res('G3', 'NO-INPUT', '; '.join(notes), **m)
    src = norm_words(' '.join(load_text(p) for p in src_files)); mine = norm_words(' '.join(texts))
    N = c.cfg.get('run_words', 8)
    idx = {}
    for i in range(len(src) - N + 1): idx.setdefault(tuple(src[i:i + N]), []).append(i)
    runs = []; i = 0
    while i <= len(mine) - N:
        hit = idx.get(tuple(mine[i:i + N]))
        if hit:
            j = hit[0]; n = N
            while i + n < len(mine) and j + n < len(src) and mine[i + n] == src[j + n]: n += 1
            runs.append((n, ' '.join(mine[i:i + n]))); i += n
        else: i += 1
    g5 = set(tuple(src[k:k + 5]) for k in range(len(src) - 4)); mg = [tuple(mine[k:k + 5]) for k in range(len(mine) - 4)]
    ratio = sum(1 for x in mg if x in g5) / max(len(mg), 1)
    m.update(longest_run=max([r[0] for r in runs] or [0]), overlap5=round(ratio, 3), runs=[r[1] for r in runs[:10]])
    lim = c.cfg.get('overlap_fail', 0.25)
    if runs: status = 'FAIL'; notes.append(f'{len(runs)} run(s) of >= {N} identical words, e.g. "{runs[0][1][:120]}"')
    if ratio > lim: status = 'FAIL'; notes.append(f'5-gram overlap {ratio:.0%} > {lim:.0%}')
    else: notes.append(f'5-gram overlap {ratio:.1%} (limit {lim:.0%}, provisional), longest identical run {m["longest_run"]} words')
    return res('G3', status, '; '.join(notes), **m)


# ------------------------------------------------------------------ G4 spelling / pronunciation
DEF_SPELL = [r'\bNCERT\b', r'\bSI\b', r'\bJEE\b', r'\bNEET\b', r'\bemf\b', r'\bEMF\b', r'\brms\b', r'\bRMS\b', r'\bJNB\b']


def apply_spell_map(t, maps):
    for pat, rep in maps: t = re.sub(pat, rep, t)
    return t


def g4(c):
    sents = c.sentences(); spoken = [s['text'] for s in sents]
    for p in c.spec.get('tts_text', []):
        if os.path.exists(p): spoken += open(p, errors='ignore').read().splitlines()
    if not spoken: return res('G4', 'SKIP' if not c.cfg['voiced'] else 'NO-INPUT', 'voiceless series: nothing spoken' if not c.cfg['voiced'] else 'no narration in spec')
    maps = [(a, b) for a, b in c.spec.get('tts_map', [[r'\bNCERT\b', 'N C E R T'], [r'\bSI\b', 'S I'], [r'\bJEE\b', 'J E E'], [r'\bJNB\b', 'J N B']])]
    bad = []
    for t in spoken:
        tt = apply_spell_map(t, maps)
        for pat in DEF_SPELL:
            if re.search(pat, tt): bad.append(f'"{re.search(pat, tt).group(0)}" left as a word in: {t[:90]}')
    on = onscreen_texts(c); wrong = []
    for t in on:
        if re.search(r'\bN C E R T\b|\bS I\b(?! unit)|\bJ E E\b|\be m f\b|\br m s\b', t): wrong.append(f'on-screen spelled-out form: {t[:70]}')
        if re.search(r'\bncert\b|\bEmf\b|\bRms\b|\bjee\b|\bneet\b', t): wrong.append(f'on-screen wrong case: {t[:70]}')
    allb = bad + wrong
    return res('G4', 'FAIL' if allb else 'PASS', f'{len(spoken)} spoken lines, {len(on)} on-screen strings scanned with the voice spelling map; ' + (f'{len(allb)} problem(s): ' + ' | '.join(allb[:5]) if allb else 'none'), problems=allb[:40])


# ------------------------------------------------------------------ G9 audio vs script (ASR via Gemini)
def extract_audio(c, a, b, f):
    sh(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(max(a, 0)), '-t', str(b - a), '-i', c.video, '-vn', '-ac', '1', '-b:a', '48k', f])
    return open(f, 'rb').read()


def asr(c, a, b, tag):
    f = f'{c.out}/cache/{tag}.mp3'; data = extract_audio(c, a, b, f)
    return gemini(c, [inl(data, 'audio/mp3'), {"text": "Transcribe this audio exactly, word for word. Write abbreviations as separate spoken letters (e.g. 'N C E R T'). Write numbers as words. Output only the transcript."}], models=('gemini-3.5-flash-lite', 'gemini-3.5-flash'), wait=30)


_ON = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
_TN = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split()


def _int_words(n):
    if n < 20: return _ON[n]
    if n < 100: return _TN[n // 10] + ('' if n % 10 == 0 else ' ' + _ON[n % 10])
    if n < 1000: return _ON[n // 100] + ' hundred' + ('' if n % 100 == 0 else ' and ' + _int_words(n % 100))
    if n < 1000000: return _int_words(n // 1000) + ' thousand' + ('' if n % 1000 == 0 else ' ' + _int_words(n % 1000))
    return ' '.join(_ON[int(d)] for d in str(n))


def num_words(s):
    """'9.2.1' -> 'nine point two point one', '30' -> 'thirty' (ASR writes digits, scripts write words)"""
    def f(m):
        parts = m.group(0).replace(',', '').split('.')
        out = [_int_words(int(parts[0]))] + [' '.join(_ON[int(d)] for d in p) for p in parts[1:]]
        return ' ' + ' point '.join(out) + ' '
    return re.sub(r'\d[\d,]*(?:\.\d+)*', f, s)


UK = {'center': 'centre', 'centers': 'centres', 'centimeter': 'centimetre', 'centimeters': 'centimetres', 'meter': 'metre', 'meters': 'metres', 'millimeter': 'millimetre', 'nanometer': 'nanometre', 'nanometers': 'nanometres', 'kilometer': 'kilometre', 'colour': 'color'}


def compact(s):
    s = num_words(s).lower()
    s = ' '.join(UK.get(w, w) for w in re.sub(r"[^a-z' ]", ' ', s).split())
    return re.sub(r'[^a-z]', '', s)


def g9(c):
    if not c.cfg['voiced']: return res('G9', 'SKIP', 'voiceless series')
    sents = c.sentences()
    if not sents: return res('G9', 'NO-INPUT', 'no narration (sentences with times) in spec')
    if not c.external: return res('G9', 'NO-INPUT', '--no-external: ASR not run')
    maps = [(a, b) for a, b in c.spec.get('tts_map', [[r'\bNCERT\b', 'N C E R T'], [r'\bSI\b', 'S I'], [r'\bJEE\b', 'J E E']])]
    keep = [s for s in sents if not BRAND_RE.search(s['text'])]
    skipped = len(sents) - len(keep)
    parts = []; cur = []
    for s in keep:
        if cur and (s['e'] - cur[0]['s'] > 22 or s['s'] - cur[-1]['e'] > 3): parts.append(cur); cur = []
        cur.append(s)
    if cur: parts.append(cur)
    rows = []
    for i, p in enumerate(parts):
        ref = apply_spell_map(' '.join(s['text'] for s in p), maps)
        try: hyp = asr(c, p[0]['s'] - .2, p[-1]['e'] + .2, f'p{i}')
        except Exception as e: rows.append((i, None, ref, 'ERR ' + str(e))); continue
        r = difflib.SequenceMatcher(None, compact(ref), compact(hyp), autojunk=False).ratio()
        if r < 0.97 and len(p) > 1:        # long clips get truncated by the ASR: re-check sentence by sentence
            rs = []; hs = []
            for k, s in enumerate(p):
                try: h = asr(c, s['s'] - .15, s['e'] + .15, f'p{i}s{k}')
                except Exception as e: h = ''
                rs.append(difflib.SequenceMatcher(None, compact(apply_spell_map(s['text'], maps)), compact(h), autojunk=False).ratio() * len(compact(s['text'])))
                hs.append(h)
            tot = sum(len(compact(apply_spell_map(s['text'], maps))) for s in p)
            r = max(r, sum(rs) / max(tot, 1)); hyp = ' / '.join(hs)
        rows.append((i, round(r, 4), ref, hyp))
    ok = [r for r in rows if r[1] is not None]
    if not ok: return res('G9', 'NO-INPUT', 'ASR unavailable: ' + (rows[0][3] if rows else ''))
    mean = sum(r[1] for r in ok) / len(ok); worst = sorted(ok, key=lambda r: r[1])[:3]
    low = [r for r in ok if r[1] < 0.95]
    json.dump(rows, open(c.out + '/asr_rows.json', 'w'), indent=1)
    st = 'PASS' if mean >= 0.98 and not low and len(ok) == len(rows) else 'FAIL'
    detail = f'{len(ok)}/{len(rows)} parts transcribed, mean match {mean:.1%} (limit 98%), lowest ' + ', '.join(f'part{r[0]} {r[1]:.1%}' for r in worst) + (f'; {skipped} brand sentence(s) not sent to outside service' if skipped else '')
    if len(ok) < len(rows): detail += f'; {len(rows) - len(ok)} part(s) could not be transcribed'
    return res('G9', st, detail, mean=round(mean, 4), parts=[(r[0], r[1]) for r in rows])


# ------------------------------------------------------------------ G10 word sync (two wav2vec2 aligners on the final audio)
def g10(c):
    if not c.cfg['voiced']: return res('G10', 'SKIP', 'voiceless series')
    sents = c.sentences()
    if not sents: return res('G10', 'NO-INPUT', 'no narration sentences with times')
    try:
        import torch, torchaudio, torchaudio.functional as F
        from transformers import Wav2Vec2ForCTC, Wav2Vec2Processor
    except Exception as e: return res('G10', 'NO-INPUT', 'torch/transformers missing: ' + str(e)[:80])
    wav = c.out + '/audio16k.wav'
    sh(['ffmpeg', '-y', '-loglevel', 'error', '-i', c.video, '-vn', '-ac', '1', '-ar', '16000', wav])
    import soundfile as sf
    x, sr = sf.read(wav, dtype='float32'); x = torch.tensor(x)
    maps = [(a, b) for a, b in c.spec.get('tts_map', [[r'\bNCERT\b', 'N C E R T'], [r'\bSI\b', 'S I'], [r'\bJEE\b', 'J E E'], [r'\bJNB\b', 'J N B']])]
    use = [s for s in sents if not BRAND_RE.search(s['text'])][:int(c.cfg.get('g10_max_sents', 400))]
    outs = {}
    for name in ('facebook/wav2vec2-base-960h', 'facebook/wav2vec2-large-960h-lv60-self'):
        proc = Wav2Vec2Processor.from_pretrained(name); mdl = Wav2Vec2ForCTC.from_pretrained(name).eval()
        voc = proc.tokenizer.get_vocab(); pad, delim = voc['<pad>'], voc['|']; rowsx = []
        for s in use:
            a = max(int((s['s'] - 0.25) * sr), 0); b = int((s['e'] + 0.25) * sr)
            seg = x[a:b]; seg = (seg - seg.mean()) / (seg.std() + 1e-7)
            words = [re.sub(r"[^A-Za-z']", '', w).upper() for w in apply_spell_map(s['text'], maps).split()]
            words = [w for w in words if w]; seq = []; own = []
            for k, w in enumerate(words):
                if k: seq.append(delim); own.append(-1)
                for ch in w: seq.append(voc[ch]); own.append(k)
            try:
                with torch.no_grad(): lp = torch.log_softmax(mdl(seg[None]).logits, -1)
                al, sc = F.forced_align(lp, torch.tensor([seq], dtype=torch.int32), blank=pad)
                spans = F.merge_tokens(al[0], sc[0].exp()); fs = (len(seg) / lp.shape[1]) / sr; ws = [None] * len(words)
                for sp, o in zip(spans, own):
                    if o >= 0 and ws[o] is None: ws[o] = a / sr + sp.start * fs
                rowsx.append(ws)
            except Exception: rowsx.append([None] * len(words))
        outs[name] = rowsx; del mdl
    d = []
    A, B = list(outs.values())
    for ra, rb in zip(A, B):
        for u, v in zip(ra, rb):
            if u is not None and v is not None: d.append(abs(u - v) * 1000)
    if not d: return res('G10', 'NO-INPUT', 'alignment produced no words')
    d = np.array(d); mean = float(d.mean())
    return res('G10', 'PASS' if mean <= 100 else 'FAIL', f'two aligners (wav2vec2 base vs large) on the final audio: {len(d)} words, mean disagreement {mean:.0f} ms (limit 100), max {d.max():.0f} ms, >150 ms: {(d > 150).sum()}', mean_ms=mean, max_ms=float(d.max()), n=len(d))


def split_accepted(c, gate, items):
    """items: list of flag strings. Spec 'accepted': [{gate, match, reason}] = flags a person hand-checked and rejected (reason logged).
    returns (still_open, rejected_with_reason)"""
    acc = [a for a in c.spec.get('accepted', []) if a.get('gate') == gate]
    openl, rej = [], []
    for it in items:
        a = next((a for a in acc if a['match'].lower() in it.lower()), None)
        (rej if a else openl).append((it, a['reason']) if a else it)
    return openl, rej


# ------------------------------------------------------------------ G8 narration vs screen (Gemini on frames)
def g8(c):
    if not c.cfg['voiced']: return res('G8', 'SKIP', 'voiceless series (no narration)')
    sents = c.sentences()
    if not sents: return res('G8', 'NO-INPUT', 'no narration sentences with times')
    if not c.external: return res('G8', 'NO-INPUT', '--no-external')
    logo = rect_px(c.cfg['logo_mask'], c.W, c.H); flags = []; n_sc = 0
    os.makedirs(c.out + '/flags', exist_ok=True)
    by = {}
    for s in sents: by.setdefault(s['sc'], []).append(s)
    for sc, ss in sorted(by.items()):
        ss = [s for s in ss if not BRAND_RE.search(s['text'])]
        if not ss: continue
        n_sc += 1; parts = []
        idx = list(range(len(ss))) if len(ss) <= 8 else sorted(set(round(i * (len(ss) - 1) / 7) for i in range(8)))
        t0 = ss[0]['s']; txt = ("You check a teaching video. Below are the narrated sentences of ONE scene with the time (seconds into the scene) each begins, and video frames at given times. "
               "For EACH sentence decide whether the narration refers to something (an equation, arrow, label, figure, 'this', 'right side', a named quantity) that is NOT visible on screen by the time it is spoken. "
               "Reply with 'MISMATCH: <sentence> -> <what is missing>' lines only for real problems, or exactly 'OK' if there are none.\n")
        for s in ss: txt += f'[{s["s"] - t0:.1f}s] {scrub(s["text"])}\n'
        tfr = []
        for k in idx:
            t = min((ss[k]['s'] + ss[k]['e']) / 2 + .5, c.dur - .1); tfr.append(t)
            img = clean_frame(frame_at(c.video, t, 960), tuple(int(v * 0.5) for v in logo))
            from io import BytesIO
            bb = BytesIO(); img.save(bb, 'JPEG', quality=85)
            parts += [inl(bb.getvalue(), 'image/jpeg'), {"text": f"Frame at {t - t0:.1f}s into the scene."}]
            img.save(f'{c.out}/flags/sc{sc}_{t:.0f}.jpg')
        parts.append({"text": txt})
        try: r = gemini(c, parts, models=('gemini-3.5-flash-lite', 'gemini-3.5-flash'), wait=25).strip()
        except Exception as e: flags.append((sc, 'ERR ' + str(e))); continue
        if not r.upper().startswith('OK'): flags.append((sc, r[:600]))
    if any(f[1].startswith('ERR') for f in flags): return res('G8', 'NO-INPUT', f'Gemini unavailable for {sum(1 for f in flags if f[1].startswith("ERR"))} scene(s)')
    openf = []; rej = []
    for a, b in flags:
        o, r_ = split_accepted(c, 'G8', [b]); openf += [(a, x) for x in o]; rej += [(a, x, y) for x, y in r_]
    if openf: return res('G8', 'REVIEW', f'{len(openf)} of {n_sc} scenes flagged by Gemini (frames in flags/): hand-look at each; ' + ' || '.join(f'scene {a}: {b[:160]}' for a, b in openf[:4]), flags=flags)
    note = f'; {len(rej)} flag(s) hand-checked and rejected: ' + ' | '.join(f'scene {a}: {y}' for a, x, y in rej) if rej else ''
    return res('G8', 'PASS', f'{n_sc} scenes checked on frames+sentences, Gemini found 0 open mismatches (sampled frames, not every frame){note}', rejected=rej)


# ------------------------------------------------------------------ G2 accuracy
def g2(c):
    sents = c.sentences(); texts = [s['text'] for s in sents]
    on = onscreen_texts(c)
    for p in c.spec.get('script_text', []):
        if os.path.exists(p): texts.append(open(p, errors='ignore').read())
    notes = []; st = 'PASS'
    chk = c.spec.get('check_py')
    if chk:
        if os.path.exists(chk):
            r = subprocess.run([sys.executable, chk], capture_output=True, cwd=os.path.dirname(chk), timeout=300)
            tail = (r.stdout + r.stderr).decode()[-200:].strip().replace('\n', ' | ')
            if r.returncode: st = 'FAIL'; notes.append('check.py FAILED: ' + tail)
            else: notes.append('check.py ok: ' + tail[-100:])
        else: notes.append('check.py missing')
    else: notes.append('no check.py in spec (numeric check not run)')
    body = '\n'.join(texts) + '\n--- ON-SCREEN TEXT ---\n' + '\n'.join(on)
    if len(body) < 80: return res('G2', 'FAIL' if st == 'FAIL' else 'NO-INPUT', '; '.join(notes) + '; no text collected for the content audit')
    if not c.external: return res('G2', 'NO-INPUT', '; '.join(notes) + '; --no-external: content audit not run')
    subj = c.spec.get('subject', 'Class 11-12 physics')
    prompt = (f"You are a strict {subj} reviewer. Below are the narration and the on-screen text of a teaching video. Check for factual or physics errors, wrong signs, wrong numbers or units, wrong derivation steps, misleading statements, "
              "and statements a student could misunderstand. The on-screen text was extracted from the page, so fractions appear as numerator then denominator (and may be reordered or lose parts): do NOT flag extraction artefacts, only flag when the physics itself is wrong. List ONLY real problems, one per line starting with 'ERROR:' then the exact text, why it is wrong, and the fix. If there are no real problems reply with exactly: NO ERRORS\n\n" + scrub(body))
    try: r = gemini(c, [{"text": prompt}], models=('gemini-3.5-flash', 'gemini-3.5-flash-lite'), wait=30).strip()
    except Exception as e: return res('G2', 'NO-INPUT', '; '.join(notes) + '; Gemini unavailable: ' + str(e)[:60])
    open(c.out + '/gemini_content_audit.txt', 'w').write(r)
    errs = [l for l in r.splitlines() if l.strip().upper().startswith('ERROR')]
    errs, rej = split_accepted(c, 'G2', errs)
    if errs: st = 'REVIEW' if st == 'PASS' else st; notes.append(f'Gemini flagged {len(errs)} open point(s) (gemini_content_audit.txt): ' + ' || '.join(e[:200] for e in errs[:3]))
    else: notes.append('Gemini content audit: no open errors')
    if rej: notes.append(f'{len(rej)} flag(s) hand-checked and rejected: ' + ' | '.join(y for x, y in rej))
    if st == 'PASS': notes.append('(single-model sample; a second independent check is still required before "done")')
    return res('G2', st, '; '.join(notes), flagged=len(errs))


# ------------------------------------------------------------------ G1 coverage
def g1(c):
    p = c.path('coverage')
    if not p: return res('G1', 'NO-INPUT', 'no coverage matrix (source item -> scene) in spec')
    rows = []; head = None
    for line in open(p, errors='ignore'):
        if not line.strip().startswith('|'): continue
        cells = [x.strip() for x in line.strip().strip('|').split('|')]
        if all(re.fullmatch(r':?-{2,}:?', x) for x in cells if x): continue
        if head is None: head = cells; continue
        rows.append(cells)
    if not rows: return res('G1', 'NO-INPUT', 'coverage file has no table rows')
    unm = []
    for r in rows:
        tail = [x for x in r[1:] if x and x not in ('-', '—', '–')]
        if not tail: unm.append(r[0])
    return res('G1', 'FAIL' if unm else 'PASS', f'{len(rows)} source items, {len(unm)} unmapped' + (': ' + '; '.join(unm[:6]) if unm else ''), unmapped=unm)


# ------------------------------------------------------------------ G12 brand / leak scan
def g12(c):
    bad = []; notes = []
    tags = c.info.get('format', {}).get('tags', {}); blob = json.dumps(tags) + ' ' + os.path.basename(c.video)
    for w in c.spec.get('forbidden', []):
        if re.search(re.escape(w), blob, re.I): bad.append(f'forbidden word "{w}" in file name/metadata')
    texts = []
    for p in c.spec.get('text_files', []):
        if os.path.exists(p): texts.append((p, open(p, errors='ignore').read()))
    for p, t in texts:
        for w in c.spec.get('forbidden', []):
            if re.search(r'\b' + re.escape(w) + r'\b', t, re.I): bad.append(f'forbidden word "{w}" in {os.path.basename(p)}')
        if re.search(r'[\w.+-]+@[\w-]+\.[\w.]+', t): bad.append(f'e-mail address in {os.path.basename(p)}')
    for p in c.spec.get('title_files', []):
        if os.path.exists(p) and re.search(r'\bNCERT\b', open(p, errors='ignore').read().split('\n')[0]): bad.append('"NCERT" in a title line (owner rule: titles without NCERT)')
    # logo / watermark / intro by pixels
    ts = np.linspace(max(c.cfg.get('intro_s', 12), 12), max(c.dur - 12, 13), 24)
    w, h = (480, 270) if c.W > c.H else (270, 480)
    lx0, ly0, lx1, ly1 = rect_px(c.cfg.get('logo_rect', c.cfg['logo_mask']), c.W, c.H); yl = 0; frames = []
    for t in ts:
        im = frame_at(c.video, float(t), w); frames.append(np.asarray(im.convert('L')))
        a = np.asarray(im).astype(int); sx0, sy0, sx1, sy1 = [int(v * w / c.W) for v in (lx0, ly0, lx1, ly1)]
        r_, g_, b_ = a[sy0:sy1, sx0:sx1, 0], a[sy0:sy1, sx0:sx1, 1], a[sy0:sy1, sx0:sx1, 2]
        if ((r_ > 180) & (g_ > 120) & (b_ < 90)).sum() >= 8: yl += 1        # brand-yellow logo pixels
    frac = yl / len(ts); notes.append(f'logo yellow found in {yl}/{len(ts)} sampled frames')
    if frac < 0.9: bad.append(f'logo (top) missing in {len(ts) - yl} of {len(ts)} sampled frames')
    med = np.median(np.stack(frames), axis=0)
    cx0, cx1 = int(w * .15), int(w * .85); cy0, cy1 = int(h * .30), int(h * .70)
    cen = med[cy0:cy1, cx0:cx1]; share = float(((cen >= 5) & (cen <= 40)).mean())
    notes.append(f'centre watermark (median of 24 frames): {share:.1%} of centre pixels in faint-watermark range')
    if share < c.cfg.get('wm_min', 0.01): bad.append('centre watermark not detected')
    ref = c.path('intro_ref')
    if ref:
        d = []
        for t in (0.4, 1.2, 2.0, 2.7):     # same shapes at the same time = same intro (IoU of bright pixels)
            a = np.asarray(frame_at(c.video, t, 320).convert('L')) > 70; b = np.asarray(frame_at(ref, t, 320).convert('L')) > 70
            u = (a | b).sum(); d.append(1.0 if u == 0 else (a & b).sum() / u)
        notes.append(f'intro vs reference intro: bright-pixel overlap (IoU) {np.mean(d):.2f} at 0.4/1.2/2.0/2.7 s')
        if np.mean(d) < c.cfg.get('intro_iou', 0.6): bad.append(f'intro missing or different from the reference intro (IoU {np.mean(d):.2f}, need >= {c.cfg.get("intro_iou", 0.6)})')
    elif c.spec.get('intro_check') == 'bigLogo':
        best = 0
        for t in np.linspace(1, 11, 11):
            a = np.asarray(frame_at(c.video, float(t), 480).convert('L')); band = a[int(a.shape[0] * .30):int(a.shape[0] * .70)]
            best = max(best, float((band > 200).mean()))
        notes.append(f'intro: big centre logo coverage up to {best:.1%}')
        if best < 0.015: bad.append('no big logo intro found in first 12 s')
    else: bad.append('intro_ref not given in spec: intro presence cannot be checked')
    return res('G12', 'FAIL' if bad else 'PASS', '; '.join(bad + notes), problems=bad)


# ------------------------------------------------------------------ G14 golden compare (+ stills sheet for everyone)
COL = {'yellow': ((235, 255), (190, 245), (0, 120)), 'blue': ((90, 175), (170, 230), (220, 255)), 'green': ((100, 175), (215, 255), (120, 175)),
       'white': ((225, 255), (225, 255), (210, 255)), 'orange': ((240, 255), (120, 160), (70, 120)), 'pink': ((240, 255), (90, 150), (150, 190))}


def palette(video, dur, W, H, n=30):
    w, h = (320, 180) if W > H else (180, 320); tot = {k: 0 for k in COL}; lum = []
    for t in np.linspace(5, max(dur - 5, 6), n):
        a = np.asarray(frame_at(video, float(t), w)).astype(int); lum.append(np.percentile(a.max(axis=2), 5))
        for k, (r, g, b) in COL.items():
            tot[k] += int(((a[..., 0] >= r[0]) & (a[..., 0] <= r[1]) & (a[..., 1] >= g[0]) & (a[..., 1] <= g[1]) & (a[..., 2] >= b[0]) & (a[..., 2] <= b[1])).sum())
    s = sum(tot.values()) or 1
    return {k: v / s for k, v in tot.items()}, float(np.mean(lum))


def sheet(c, n=12):
    w, h = (480, 270) if c.W > c.H else (216, 384); cols = 4 if c.W > c.H else 6
    ts = np.linspace(2, c.dur - 2, n); rows = (n + cols - 1) // cols
    S = Image.new('RGB', (cols * w, rows * h), (30, 30, 30)); d = ImageDraw.Draw(S)
    for i, t in enumerate(ts):
        im = frame_at(c.video, float(t), w).resize((w, h)); S.paste(im, ((i % cols) * w, (i // cols) * h)); d.text(((i % cols) * w + 4, (i // cols) * h + 4), f'{t:.0f}s', fill=(255, 255, 0))
    p = c.out + '/stills_sheet.jpg'; S.save(p, quality=85); return p


def g14(c):
    p = sheet(c)
    pal, lum = palette(c.video, c.dur, c.W, c.H)
    detail = f'stills sheet: {p}; dark background (5th percentile luma {lum:.0f}); palette ' + ', '.join(f'{k} {v:.0%}' for k, v in pal.items())
    if lum > 14: return res('G14', 'FAIL', 'background is not pure black. ' + detail)
    gold = c.path('golden_video')
    if c.spec.get('is_golden'): return res('G14', 'PASS', 'this IS the golden reference (stills sheet saved for later comparison). ' + detail, palette=pal)
    if not gold: return res('G14', 'NO-INPUT', 'no golden_video in spec. ' + detail, palette=pal)
    gd = float(probe(gold)['format']['duration']); gpal, _ = palette(gold, gd, c.W, c.H)
    l1 = sum(abs(pal[k] - gpal[k]) for k in pal)
    st = 'FAIL' if l1 > c.cfg.get('palette_l1', 0.9) else 'REVIEW'
    return res('G14', st, f'palette distance to golden {l1:.2f} (limit 0.9); stills sheet needs a visual side-by-side by the checking agent. ' + detail, l1=l1)


# ------------------------------------------------------------------ run
ORDER = ['G13', 'G1', 'G2', 'G3', 'G4', 'G5', 'G6', 'G7', 'G8', 'G9', 'G10', 'G11', 'G12', 'G14']
FUNCS = dict(G1=g1, G2=g2, G3=g3, G4=g4, G5=g5, G6=g6, G7=g7, G8=g8, G9=g9, G10=g10, G11=g11, G12=g12, G13=g13, G14=g14)


def overall(rs):
    st = [r['status'] for r in rs]
    return 'FAIL' if 'FAIL' in st else ('INCOMPLETE' if any(s in ('REVIEW', 'NO-INPUT') for s in st) else 'READY')


def report(c, rs):
    ov = overall(rs); L = [f'# QA report: {c.spec.get("id", os.path.basename(c.video))}', '',
        f'Video: `{c.video}`  ({c.dur:.1f}s, series {c.series})  run {time.strftime("%F %T")}', f'**Overall: {ov}**  (READY only if every gate is PASS or SKIP)', '',
        '| Gate | Name | Status | Detail |', '|---|---|---|---|']
    for r in rs: L.append(f'| {r["gate"]} | {r["name"]} | **{r["status"]}** | {r["detail"].replace("|", "/")[:700]} |')
    L += ['', 'PASS = measured and within limit. REVIEW = evidence saved, a person/second agent must look. NO-INPUT = could not be measured (not a pass). SKIP = not applicable.']
    open(c.out + '/QA_REPORT.md', 'w').write('\n'.join(L) + '\n')
    json.dump(dict(video=c.video, overall=ov, gates=rs), open(c.out + '/qa_report.json', 'w'), indent=1, default=str)
    return ov


def main():
    ap = argparse.ArgumentParser(); sub = ap.add_subparsers(dest='cmd')
    r = sub.add_parser('run'); r.add_argument('spec'); r.add_argument('--out'); r.add_argument('--gates'); r.add_argument('--no-external', action='store_true')
    sub.add_parser('list')
    a = ap.parse_args()
    if a.cmd == 'list':
        for g in ORDER + []: print(g, GATES[g])
        return
    if a.cmd != 'run': ap.print_help(); return
    spec = json.load(open(a.spec)); out = a.out or spec.get('out') or os.path.join('qa_out', spec.get('id', 'video'))
    c = Ctx(spec, out, not a.no_external)
    want = a.gates.split(',') if a.gates else ORDER; rs = []
    for g in ORDER:
        if g not in want: continue
        t = time.time()
        try: x = FUNCS[g](c)
        except Exception as e: x = res(g, 'FAIL', f'gate crashed (tool bug): {type(e).__name__}: {e}')
        x['secs'] = round(time.time() - t, 1); rs.append(x); print(f'{g} {x["status"]:9} ({x["secs"]}s) {x["detail"][:200]}', flush=True)
    print('OVERALL', report(c, rs))


if __name__ == '__main__':
    main()
