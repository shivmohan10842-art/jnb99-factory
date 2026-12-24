import json,glob,re,numpy as np,torch,soundfile as sf
from PIL import Image
from transformers import Wav2Vec2ForCTC
import torchaudio.functional as F
L=1.0; FPS=30
al=json.load(open('align.json')); cue=json.load(open('cues.json'))
# --- independent aligner (different model) on the FINAL mp4 audio
p=glob.glob('/root/.cache/huggingface/hub/models--Harveenchadha--vakyansh*/snapshots/*')[0]
vocab=json.load(open(p+'/vocab.json')); m=Wav2Vec2ForCTC.from_pretrained(p).eval()
pad=vocab.get('<pad>',vocab.get('[PAD]',0)); delim=vocab['|']
def toks(w):
    w=re.sub(r'[,।.]','',w);o=[];i=0
    while i<len(w):
        c=w[i]
        if i+1<len(w) and w[i+1]=='\u093c' and (c+'\u093c') in vocab:o.append(vocab[c+'\u093c']);i+=2;continue
        if c in vocab:o.append(vocab[c])
        i+=1
    return o
au,sr=sf.read('mix16.wav'); au=au.astype(np.float32)
CUES={'Q':(0,3),'q':(1,6),'R':(1,8),'P':(2,3),'path':(2,4),'FElab':(3,6),'FE':(3,8),'Fxlab':(4,3),'Fx':(4,9),'eqA':(4,7),'eqB1':(5,0),'eqB2':(5,4),'move0':(6,2),'w1':(7,6),'w2':(7,10),'main':(8,2),'box':(9,0),'boxnote':(9,5)}
second={}
for u in al:
    a0=int((u['s']+L-0.15)*sr);a1=int((u['e']+L+0.15)*sr);seg=torch.tensor(au[a0:a1]);seg=(seg-seg.mean())/(seg.std()+1e-7)
    with torch.no_grad(): lp=torch.log_softmax(m(seg[None]).logits,-1)
    seq=[];own=[]
    for k,w in enumerate(u['text'].split()):
        if k:seq.append(delim);own.append(-1)
        for x in toks(w):seq.append(x);own.append(k)
    pa,_=F.forced_align(lp,torch.tensor([seq],dtype=torch.int32),blank=pad);pa=pa[0]
    fs=(a1-a0)/sr/len(pa);ti=-1;prev=pad;first={}
    for f in range(len(pa)):
        a=int(pa[f])
        if a==pad:prev=pad;continue
        if a!=prev or prev==pad:ti+=1
        prev=a
        if ti<len(seq) and own[ti]>=0 and own[ti] not in first:first[own[ti]]=a0/sr+f*fs
    second[u['i']]=first
# --- video onset (pixel change in the element's region)
R={'Q':(220,420,380,560),'q':(1540,420,1660,560),'R':(1560,590,1650,680),'P':(860,590,940,680),'path':(880,400,1700,430),
'FElab':(1700,220,1900,300),'FE':(1630,320,1900,400),'Fxlab':(1330,220,1520,300),'Fx':(1306,320,1570,400),'eqA':(100,640,700,740),'eqB1':(1010,640,1210,740),'eqB2':(1320,640,1600,740),
'move0':(1000,420,1560,560),'w1':(100,735,740,820),'w2':(750,730,950,820),'main':(150,825,760,920),'box':(112,810,130,950),'boxnote':(820,885,1250,940)}
def frame(i):return np.asarray(Image.open(f'fr/f{i:05d}.jpg').convert('L'),dtype=np.int16)
base=frame(0);cache={}
rows=[]
for name,(u,wi) in CUES.items():
    x0,y0,x1,y1=R[name]
    t_cue=cue[name]
    # search window around cue
    onset=None
    ref=frame(max(int((t_cue-0.6)*FPS),0))[y0:y1,x0:x1]
    for i in range(max(int((t_cue-0.6)*FPS),0),min(int((t_cue+1.5)*FPS),1889)):
        d=np.abs(frame(i)[y0:y1,x0:x1]-ref)
        if (d>40).sum()>=25: onset=i/FPS;break
    w1=al[u]['words'][wi]['s']+L; w2=second[u].get(wi)
    rows.append((name,al[u]['words'][wi]['w'],w1,w2,onset))
print(f"{'cue':8s}{'word':12s}{'aligner1':>9s}{'aligner2':>9s}{'drawStart':>10s}{'draw-a1':>9s}{'draw-a2':>9s}{'a1-a2':>8s}")
d1=[];d2=[];dd=[]
for n,w,a1,a2,o in rows:
    if o is None: print(n,w,'NO ONSET');continue
    d1.append(o-a1);d2.append(o-a2);dd.append(a1-a2)
    print(f"{n:8s}{w:12s}{a1:9.2f}{a2:9.2f}{o:10.2f}{(o-a1)*1000:8.0f}ms{(o-a2)*1000:8.0f}ms{(a1-a2)*1000:7.0f}ms")
print('mean/max |draw-a1| ms',np.mean(np.abs(d1))*1000,np.max(np.abs(d1))*1000)
print('mean/max |draw-a2| ms',np.mean(np.abs(d2))*1000,np.max(np.abs(d2))*1000)
print('aligner agreement mean/max ms',np.mean(np.abs(dd))*1000,np.max(np.abs(dd))*1000)
