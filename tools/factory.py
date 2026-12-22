#!/usr/bin/env python3
"""jnb99 factory state tool. usage: factory.py status | next | set <chapter> <video> <stage> [note]"""
import json, sys, glob, os, time
STAGES = ["script_draft","script_reviewed","hinglish_text","parts_built","stills_ok","render_en","qa_en",
          "hinglish_audio","render_hi","qa_hi","packaged","uploaded_private","user_final"]
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "state")
def load():
    return {os.path.basename(f)[:-5]: json.load(open(f)) for f in sorted(glob.glob(D+"/ch*.json"))}
def save(name, data):
    json.dump(data, open(f"{D}/{name}.json","w"), indent=1, ensure_ascii=False)
def status():
    for ch, d in load().items():
        print(f"== {ch}: {d.get('title','')}")
        for v, e in d["videos"].items():
            print(f"  {v:4} {e['stage']:18} {e.get('note','')}")
def nxt():
    for ch, d in load().items():
        for v, e in d["videos"].items():
            i = STAGES.index(e["stage"]) if e["stage"] in STAGES else -1
            if i < len(STAGES)-1:
                print(f"{ch} {v}: at '{e['stage']}' -> do '{STAGES[i+1]}'  {e.get('note','')}")
                return
    print("nothing pending")
def setst(ch, v, st, note=""):
    assert st in STAGES, STAGES
    d = load()[ch]; d["videos"][v] = {"stage": st, "note": note, "updated": time.strftime("%F %T")}
    save(ch, d)
if __name__ == "__main__":
    a = sys.argv[1:]
    {"status": status, "next": nxt}.get(a[0], lambda: setst(*a[1:]))() if a else status()
