# Ch11 audit packets: python3 c11/packet11.py [n...]  (run from pipeline/ch1; needs parts/C11V<n>.py built by c11gen.py)
import sys,os,re
sys.path.insert(0,os.path.join(os.path.dirname(__file__)))
import c11gen
OUT=os.environ.get('C11AUDIT','/mnt/project-files/ncert/audit')
def run(n):
    ns={};exec(open(f'parts/C11V{n}.py',encoding='utf8').read(),ns)
    md=[s for s in c11gen.parse(n)]
    out=[f"AUDIT PACKET: C11V{n} (NCERT Class 12 Physics, Chapter 11: Dual Nature of Radiation and Matter, Part {n}/8, English)\nFor each scene: NARRATION (spoken), ON-SCREEN text/formulae (LaTeX or plain text), diagram names with the drawing notes. Check against NCERT for factual, formula, sign, unit and numeric errors, and for any mismatch between narration and on-screen text. Items marked 'beyond NCERT' in the builder notes are deliberate extras."]
    k=0
    for sc in ns['SCENES']:
        if sc.get('type')=='fun':
            k+=1;out.append(f"\n=== SCENE {k}: FUN SCENE (heart, lub-dub, logo zoom) | {sc['hl']} | {sc['sub']}\nNARRATION:\n"+'\n'.join('  - '+s for s in sc['say'] if not s.startswith('~')));continue
        if sc.get('type','norm')!='norm':continue
        k+=1
        out.append(f"\n=== SCENE {k}: NCERT {sc['lab']} {sc['sec']} | {sc['title']} | {sc['subt']}")
        if sc.get('tags'):out.append("TAGS: "+', '.join(f"{a}={b}" for a,b in sc['tags']))
        out.append("NARRATION:")
        for s in sc['say']:
            if not s.startswith('~'):out.append("  - "+s)
        out.append("ON-SCREEN:")
        for it in sc['items']:
            if it[1]=='fig':
                if it[2]=='c2tbl':
                    out.append("  [table]")
                    for r in it[3]['rows']:out.append("    | "+' | '.join(r))
                elif it[2]=='c2pz':out.append("  [Think... card + 5 s countdown]")
                else:out.append(f"  [diagram: {it[2]}]")
            elif it[1]=='def':out.append(f"  [def] {it[3]}: {it[2]}")
            else:out.append(f"  [{it[1]}] {it[2]}")
        if k-1<len(md):
            for x in md[k-1]['n']:
                if x.startswith(('fig','note (builder)')):out.append("  NOTE: "+x)
    os.makedirs(OUT,exist_ok=True)
    open(f'{OUT}/C11V{n}_packet.txt','w',encoding='utf8').write('\n'.join(out)+'\n')
    print('C11V',n,k,'scenes',len('\n'.join(out)),'chars')
if __name__=='__main__':
    for n in ([int(a) for a in sys.argv[1:]] or range(1,9)):run(n)
