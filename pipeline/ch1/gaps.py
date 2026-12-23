# flags norm scenes where nothing new appears on screen for > LIM seconds (past header)
import json,sys,importlib.util
part=sys.argv[1];LIM=float(sys.argv[2]) if len(sys.argv)>2 else 9
T=json.load(open(f'out/{part}_times.json'))
s=importlib.util.spec_from_file_location('p',f'parts/{part}.py');m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
A=0;bad=0
for i,(sc,t) in enumerate(zip(m.SCENES,T)):
    if sc.get('type','norm')=='norm':
        ev=sorted(t['starts'][min(it[0],len(t['starts'])-1)] for it in sc.get('items',[]))+[t['dur']]
        prev=0
        for e in ev:
            if e-prev>LIM:print(f'scene {i} ({sc.get("title")}) at {int((A+prev)//60)}:{(A+prev)%60:04.1f} nothing new for {e-prev:.1f}s');bad+=1
            prev=e
    A+=t['dur']
print('gaps',bad)
