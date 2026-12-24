"""Assemble engine voice/times for a Hinglish part from the local Leda TTS output (or from an estimate).
usage: python3 -I bio_assemble.py PART TXT [--audio final.wav --timeline timeline.json]   (no audio => estimate, silent wav)"""
import sys,os,re,json,hashlib,numpy as np,soundfile as sf
sys.path.insert(0,os.getcwd())
import importlib.util
part,txtf=sys.argv[1],sys.argv[2]
args=sys.argv[3:]
aud=args[args.index('--audio')+1] if '--audio' in args else None
tl=args[args.index('--timeline')+1] if '--timeline' in args else None
sp=importlib.util.spec_from_file_location('p',f'parts/{part}.py');P=importlib.util.module_from_spec(sp);sp.loader.exec_module(P)
SR=24000
lines=open(txtf,encoding='utf-8').read().split('\n')
# map each (scene, say idx) to a source line, in order
li=[i for i,l in enumerate(lines) if l.strip()]
k=0;line_of={}
for si,sc in enumerate(P.SCENES):
    for qi,s in enumerate(sc['say']):
        if s.startswith('~'):continue
        assert lines[li[k]].strip()==s.strip(),(si,qi,lines[li[k]][:40],s[:40])
        line_of[(si,qi)]=li[k];k+=1
assert k==len(li),(k,len(li))
if tl:
    units=json.load(open(tl));units=units['units'] if isinstance(units,dict) and 'units' in units else units
    wav,sr=sf.read(aud);assert sr==SR;wav=wav.astype('float32');wav=wav[:,0] if wav.ndim>1 else wav
else:
    # estimate
    units=[];t=0.0
    for i in li:
        txt=lines[i].strip();ln=len(txt.replace(' ',''));d=ln/9.2
        units.append(dict(line_index=i,start_s=t,end_s=t+d));t+=d+0.8
    wav=np.zeros(int(t*SR)+SR,dtype='float32')
first={};last={}
for u in units:
    first.setdefault(u['line_index'],u['start_s']);last[u['line_index']]=u['end_s']
out=[];T=[]
LEAD,TAIL=0.8,1.6
for si,sc in enumerate(P.SCENES):
    lns=[line_of[(si,qi)] for qi,s in enumerate(sc['say']) if not s.startswith('~')]
    a0=first[lns[0]];cur=LEAD;seg=[np.zeros(int(LEAD*SR),dtype='float32')];starts=[];prev_end=None
    src=a0  # audio pointer (seconds in source)
    for qi,s in enumerate(sc['say']):
        if s.startswith('~'):
            x=float(s[1:]);starts.append(round(cur,2));seg.append(np.zeros(int(x*SR),dtype='float32'));cur+=x;continue
        L=line_of[(si,qi)];st=first[L];en=last[L]
        # copy source audio from src to en (includes natural pause before this line)
        if st>src:
            seg.append(wav[int(src*SR):int(st*SR)]);cur+=st-src;src=st
        starts.append(round(cur,2))
        seg.append(wav[int(src*SR):int(en*SR)]);cur+=en-src;src=en
    seg.append(np.zeros(int(TAIL*SR),dtype='float32'));cur+=TAIL
    out+=seg;T.append({'starts':starts,'dur':round(cur,2)})
    # sc['silent'/'tail'] must not add time: engine reads our times.json only, sig below
y=np.concatenate(out)
os.makedirs('out',exist_ok=True)
sf.write(f'out/{part}_voice.wav',y,SR)
json.dump(T,open(f'out/{part}_times.json','w'))
sg=hashlib.md5(json.dumps([[sc.get('say'),sc.get('silent'),sc.get('tail')] for sc in P.SCENES]+[P.PART.get('voice','af_heart'),P.PART.get('lang','en-us'),'spell1'],sort_keys=True,default=str).encode()).hexdigest()
open(f'out/{part}_voice.sig','w').write(sg)
print('assembled',round(len(y)/SR,1),'s',len(T),'scenes', 'estimate' if not tl else 'real')
