import torch,json,glob,numpy as np,soundfile as sf,torchaudio,sys,re
from transformers import Wav2Vec2ForCTC
import torchaudio.functional as F
from units import UNITS
SR=24000; GAP=0.7
p=glob.glob('/root/.cache/huggingface/hub/models--theainerd--*/snapshots/*')[0]
vocab=json.load(open(p+'/vocab.json')); m=Wav2Vec2ForCTC.from_pretrained(p).eval()
pad=vocab['[PAD]']; delim=vocab['|']
def toks(word):
    out=[];i=0
    word=re.sub(r'[,।.]','',word)
    while i<len(word):
        c=word[i]
        if i+1<len(word) and word[i+1]=='\u093c' and (c+'\u093c') in vocab: out.append(vocab[c+'\u093c']);i+=2;continue
        if c in vocab and c not in '[]': out.append(vocab[c])
        elif c=='\u093c': pass
        i+=1
    return out
# assemble
t=0.0; allw=[]; units=[]; chunks=[]
for i,u in enumerate(UNITS):
    w,sr=sf.read(f"u{i}.wav"); assert sr==SR
    chunks.append(w.astype(np.float32)); chunks.append(np.zeros(int(GAP*SR),np.float32))
    wav16=torchaudio.functional.resample(torch.tensor(w,dtype=torch.float32),SR,16000)
    wav16=(wav16-wav16.mean())/(wav16.std()+1e-7)
    with torch.no_grad(): lp=torch.log_softmax(m(wav16[None]).logits,-1)
    words=u.split(); seq=[];owner=[]
    for k,wd in enumerate(words):
        tk=toks(wd)
        if k>0: seq.append(delim);owner.append(-1)
        for x in tk: seq.append(x);owner.append(k)
    al,sc=F.forced_align(lp,torch.tensor([seq],dtype=torch.int32),blank=pad)
    al=al[0]; 
    # frame->token index: walk
    fr=len(al); dur=len(w)/SR; fs=dur/fr
    ti=-1;prev=pad;spans={}
    for f in range(fr):
        a=int(al[f])
        if a==pad: prev=pad; continue
        if a!=prev or prev==pad: ti+=1
        # (repeat same token w/o blank merges)
        prev=a
        if ti<len(seq) and owner[ti]>=0:
            s=spans.setdefault(owner[ti],[f,f]); s[1]=f
    ws=[]
    for k,wd in enumerate(words):
        a,b=spans.get(k,[0,0]); ws.append({"w":wd,"s":round(t+a*fs,3),"e":round(t+(b+1)*fs,3)})
    units.append({"i":i,"text":u,"s":round(t,3),"e":round(t+dur,3),"words":ws})
    t+=dur+GAP
json.dump(units,open("align.json","w"),ensure_ascii=False,indent=1)
a=np.concatenate(chunks); sf.write("voice.wav",a,SR); print("total",len(a)/SR)
for u in units: print(u["i"],u["s"],u["e"],[ (x["w"],x["s"]) for x in u["words"]][:4])
