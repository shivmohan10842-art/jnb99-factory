import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
sc=[(5,"Electric potential. Work done per unit charge."),
(12,"Potential is the work done by an external agent in bringing a unit positive charge from infinity, slowly. It is a scalar, measured in volts."),
(11,"For a point charge, V equals k q by r. Put the sign of q. Positive charge, positive potential. Negative charge, negative. At infinity, zero.")]
sr=24000;out=[]
for d,t in sc:
    a,_=k.create(t,voice='af_heart',speed=1.02,lang='en-us')
    n=d*sr-int(0.5*sr)
    print(d,len(a)/sr)
    a=a[:n]; out.append(np.pad(a,(int(0.3*sr),d*sr-len(a)-int(0.3*sr))))
sf.write('voice.wav',np.concatenate(out),sr)
