import importlib.util
GRAPH_ONLY={'graphE'}
for n in '1234':
    s=importlib.util.spec_from_file_location('p'+n,f'parts/P{n}.py');m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
    for i,sc in enumerate(m.SCENES):
        if sc.get('type','norm')!='norm':continue
        figs=[it[2] for it in sc.get('items',[]) if len(it)>2 and it[1]=='fig']
        kinds=[it[1] for it in sc.get('items',[])]
        if not figs and 'rec' not in kinds: print(f'P{n} scene {i} "{sc.get("title")}": NO FIGURE')
        elif figs and all(f in GRAPH_ONLY for f in figs): print(f'P{n} scene {i} "{sc.get("title")}": graph only, no geometry')
