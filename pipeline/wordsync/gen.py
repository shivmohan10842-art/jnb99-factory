import torch,numpy as np,soundfile as sf,json,re
from TTS.api import TTS
from units import UNITS
tts=TTS("tts_models/multilingual/multi-dataset/xtts_v2",progress_bar=False)
ref="/mnt/project-files/ncert/local_tts_test/leda_ref_10s.wav"
SR=24000; TARGET=9.2
out=[]
for i,u in enumerate(UNITS):
    nch=len(re.sub(r'[\s,।.]','',u))
    best=None
    for k in range(3):
        torch.manual_seed(100*i+k)
        w=np.array(tts.tts(text=u,speaker_wav=ref,language="hi",temperature=0.5,top_k=20,speed=1.0),dtype=np.float32)
        # trim silence
        idx=np.where(np.abs(w)>0.01)[0]
        if len(idx)==0: continue
        w=w[max(idx[0]-int(.04*SR),0):idx[-1]+int(.04*SR)]
        rate=nch/(len(w)/SR)
        sc=abs(rate-TARGET)
        print(i,k,round(len(w)/SR,2),round(rate,2),flush=True)
        if best is None or sc<best[0]: best=(sc,w,k)
    out.append(best[1]); sf.write(f"u{i}.wav",best[1],SR)
print("done")
