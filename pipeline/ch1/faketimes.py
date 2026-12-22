import json,sys,importlib.util
part=sys.argv[1]
sp=importlib.util.spec_from_file_location('p',f'parts/{part}.py');m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
T=[{'starts':[round(i*7.0,2) for i in range(len(sc['say']))],'dur':round(len(sc['say'])*7.0+1,2)} for sc in m.SCENES]
json.dump(T,open(f'out/{part}_times.json','w'))
