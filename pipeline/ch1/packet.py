import sys
n=int(sys.argv[1]);label=sys.argv[2]
ns={};exec(open(f'parts/N{n}.py').read(),ns)
out=[f"AUDIT PACKET: {label}\nNCERT Class 12 Physics, Chapter 1 (Electric Charges and Fields). For each scene: NARRATION (spoken) and ON-SCREEN text/formulae (LaTeX). Check against NCERT for factual, formula, sign, unit and numeric errors, and for mismatch between narration and on-screen text.\n"]
k=0
for sc in ns['SCENES']:
    if sc.get('type','norm')!='norm':continue
    k+=1
    out.append(f"\n=== SCENE {k}: NCERT {sc['lab']} {sc['sec']} | {sc['title']} | {sc['subt']}")
    out.append("NARRATION:")
    for s in sc['say']:
        if not s.startswith('~'):out.append("  - "+s)
    out.append("ON-SCREEN:")
    for it in sc['items']:
        if it[1]=='fig':out.append(f"  [diagram: {it[2]}]")
        elif it[1]=='def':out.append(f"  [{it[1]}] {it[3] if len(it)>3 else ''}: {it[2]}")
        else:out.append(f"  [{it[1]}] {it[2]}")
open(f'/mnt/project-files/ncert/audit/{label}_packet.txt','w').write('\n'.join(out)+'\n')
print(label,k,len('\n'.join(out)))
