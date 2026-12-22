import sys,json,numpy as np,subprocess,soundfile as sf,importlib.util,os
sys.path.insert(0,'.')
import engine
P=engine.load('V2H');sr=24000
def load(f):
    subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-ac','1','-ar',str(sr),'/tmp/_h.wav'],check=True);a,_=sf.read('/tmp/_h.wav',dtype='float32');return a
A=[load('/mnt/user-data/uploads/Downloads/V2_hindi_chunk1.m4a'),load('/mnt/user-data/uploads/Downloads/V2_hindi_chunk2.m4a')]
SEG=[json.load(open('/root/work/hin/segs_v2h_1.json')),json.load(open('/root/work/hin/segs_v2h_2.json'))]
sent=[]
for a,sg in zip(A,SEG):
    for (s,e) in sg:
        x=a[int(max(0,s-.03)*sr):int((e+.05)*sr)].copy();f=int(.02*sr);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);sent.append(x)
ref,_=sf.read('out/V2_voice.wav');rm=np.sqrt(np.mean(ref**2));hm=np.sqrt(np.mean(np.concatenate(sent)**2));g=rm/hm;print('gain',round(float(g),2))
sent=[x*g for x in sent]
from kokoro_onnx import Kokoro
k=Kokoro('/tmp/k/kokoro.onnx','/tmp/k/voices.bin')
import hashlib
aud=[];T=[];t=0.0;idx=0
for sc in P.SCENES:
    starts=[];t0=t
    if sc.get('silent'):aud.append(np.zeros(int(sc['silent']*sr)));t+=sc['silent']
    for s in sc['say']:
        if sc.get('type')=='norm':a=sent[idx];idx+=1
        else:
            f='cache/'+hashlib.md5((s+'|af_heart|.97').encode()).hexdigest()+'.npy';a=np.load(f) if os.path.exists(f) else k.create(s,voice='af_heart',speed=.97,lang='en-us')[0]
        starts.append(round(t-t0,2));aud+=[a,np.zeros(int(.4*sr))];t+=(len(a)+.4*sr)/sr
    aud.append(np.zeros(int(max(0,.9+sc.get('tail',0))*sr)));t+=max(0,.9+sc.get('tail',0))
    T.append({'starts':starts,'dur':round(t-t0,2)})
assert idx==len(sent),(idx,len(sent))
sf.write('out/V2H_voice.wav',np.concatenate(aud),sr);json.dump(T,open('out/V2H_times.json','w'));print('voice',round(t,1),'s',idx,'sentences')
