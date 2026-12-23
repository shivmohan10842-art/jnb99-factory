import sys,numpy as np,wave,subprocess
sys.path.insert(0,'..')
SR=44100
def hz(m): return 440*2**((m-69)/12)
chords=[[48,55,59,64],[45,52,55,60],[41,48,52,57],[43,50,55,59]]
def track(dur):
    n=int(dur*SR); y=np.zeros(n+SR*12); bar=4.0; i=0
    while i*bar<dur:
        ch=chords[i%4]; s=int(i*bar*SR); t=np.arange(int((bar+1.5)*SR))/SR
        env=np.minimum(1,t/1.2)*np.clip((bar+1.5-t)/1.5,0,1)
        for m in ch: y[s:s+len(t)]+=0.11*env*(np.sin(2*np.pi*hz(m)*t)+0.25*np.sin(2*np.pi*hz(m)*1.003*t*2))
        for k,m in enumerate([ch[1],ch[2],ch[3],ch[2],ch[1],ch[3],ch[2],ch[3]]):
            a=s+int(k*0.5*SR); u=np.arange(int(1.2*SR))/SR
            y[a:a+len(u)]+=0.09*np.exp(-u*5)*np.minimum(1,u/0.008)*np.sin(2*np.pi*hz(m+12)*u)
        i+=1
    y=y[:n]; f=int(2*SR); y[:f]*=np.linspace(0,1,f); y[-f:]*=np.linspace(1,0,f)
    return y/np.abs(y).max()*0.22

def sfx(part,d):
    n=int(d*SR); y=np.zeros(n+SR*3)
    def add(t0,x):
        a=int(t0*SR); y[a:a+len(x)]+=x[:max(0,len(y)-a)]
    def chime(t0,m,v=.5):
        u=np.arange(int(1.6*SR))/SR
        x=sum(np.sin(2*np.pi*hz(m)*k*u)*a for k,a in((1,1),(2,.4),(3.01,.18)))*np.exp(-u*3.2)*np.minimum(1,u/.004)
        add(t0,v*x)
    def hit(t0,v=.8):
        u=np.arange(int(1.8*SR))/SR
        add(t0,v*(np.sin(2*np.pi*(46+40*np.exp(-u*9))*u)*np.exp(-u*2.6)))
    def whoosh(t0,dur,up=True,v=.3):
        # no pitch glide (sounded like a siren): short soft tick for quick ones, low swell for long ones
        if dur<.6:
            u=np.arange(int(.12*SR))/SR
            add(t0+dur-.04,v*.7*np.sin(2*np.pi*hz(96)*u)*np.exp(-u*38)*np.minimum(1,u/.002))
        else:
            u=np.arange(int(dur*SR))/SR; x_=u/dur
            env=(x_**2.5 if up else (1-x_)**2)*np.minimum(1,(dur-u)/.1)
            add(t0,v*.55*env*(np.sin(2*np.pi*hz(48)*u)+.5*np.sin(2*np.pi*hz(55)*u)+.3*np.sin(2*np.pi*hz(60)*u)))
    def sparkle(t0,v=.25):
        for k,m in enumerate([88,91,95,100,103]): chime(t0+k*.07,m,v*(1-k*.12))
    if part=='INTRO':
        S=[.9,2.05,3.11,4.23]
        whoosh(.2,.7,True,.25)
        for s,m in zip(S[:3],[72,76,79]): chime(s,m,.5); whoosh(s-.12,.14,True,.2)
        whoosh(S[3]+.1,1.3,True,.5); hit(S[3]+1.42); sparkle(S[3]+1.45)
        O=9.54; whoosh(O+.1,.5,True,.2)
        for i,m in enumerate([67,71,74]): chime(O+.1+i*.15,m,.35)
        whoosh(O+1.35,.5,True,.35); hit(O+1.85,.7); sparkle(O+1.9,.2)
    if part.startswith(('P','Q')):
        whoosh(0,2.1,True,.35)
        for t0 in (1.0,1.2,1.5,1.85): whoosh(t0,.35,True,.3)
        hit(2.2,1.0); chime(2.25,60,.12); whoosh(3.2,1.3,False,.15)
        hit(5.31+.15,.55)
        hit(d-2.0+.05,.7)
    if part=='SER':
        hit(0.15,.55)
    if part in('END','ENDV'):
        hit(0.05,.7)
    if part in('STING','STINGV'):
        whoosh(0,2.1,True,.35)
        for t0 in (1.0,1.2,1.5,1.85): whoosh(t0,.35,True,.3)
        hit(2.2,1.0); chime(2.25,60,.12); whoosh(3.2,1.3,False,.15)
        u=np.arange(int(3*SR))/SR; add(2.2,.05*np.sin(2*np.pi*hz(60)*u)*np.exp(-u*.8)+.04*np.sin(2*np.pi*hz(67)*u)*np.exp(-u*.9))
    from scipy.signal import butter,lfilter
    b,a=butter(2,6500/(SR/2));y=lfilter(b,a,y)
    return y[:n]
part=sys.argv[1]
if part.startswith(('P','Q')):
    import soundfile as sf
    v,sr_=sf.read(f'out/{part}_voice.wav');s,ss=sf.read('out/STING_voice.wav')
    if v.ndim>1:v=v[:,0]
    v[:len(s)]=s[:len(v)];sf.write(f'out/{part}_voice.wav',v.astype('float32'),sr_)
d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'out/{part}_silent.mp4']))
w=wave.open(f'out/{part}_music.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);mus=track(d)
if part.startswith(('P','Q')): mus=mus+sfx(part,d)*0.55/0.3
import re as _re
if _re.match(r'^(N|C\d+V)',part):
    import json as _j
    _g={};exec(open(f'parts/{part}.py').read(),_g);_T=_j.load(open(f'out/{part}_times.json'));_y=np.zeros(len(mus)+SR*3);_c=0.0
    def _th(t0,f,amp):
        n=int(SR*0.22);u=np.arange(n)/SR;s=np.sin(2*np.pi*f*u)*np.exp(-u*22)*amp;i=int(t0*SR)
        if i<len(_y):_y[i:i+n]+=s[:max(0,len(_y)-i)]
    def _ch(t0,m,v=.25):
        u=np.arange(int(1.2*SR))/SR;x=sum(np.sin(2*np.pi*hz(m)*k*u)*a for k,a in((1,1),(2,.4),(3.01,.18)))*np.exp(-u*4)*np.minimum(1,u/.004);i=int(t0*SR)
        if i<len(_y):_y[i:i+len(x)]+=v*x[:max(0,len(_y)-i)]
    for _sc,_tm in zip(_g['SCENES'],_T):
        if _sc.get('type')=='fun':
            _k=0
            while _k*0.95<_tm['dur']-0.2:
                _th(_c+_k*0.95,58,0.9);_th(_c+_k*0.95+0.27,46,0.6);_k+=1
        for _it in _sc.get('items',[]):
            if _it[1] in('rem','trem') and _it[0]<len(_tm['starts']):_ch(_c+_tm['starts'][_it[0]]+0.05,88,.22)
        _c+=_tm['dur']
    import os as _os
    if _os.path.exists(f'out/{part}_cues.json'):
        for _o,_s0,_s1 in _j.load(open(f'out/{part}_cues.json')):   # soft lub-dub next to Remember formulas; same phase as the pink heart (scene-local clock)
            _k=int(max(0,np.ceil((_s0-_o-0.10)/0.95)))
            while _o+_k*0.95+0.34<_s1:
                _th(_o+_k*0.95+0.10,58,0.20);_th(_o+_k*0.95+0.34,46,0.14);_k+=1
    mus=mus+np.tanh(_y[:len(mus)]*1.3)*0.85*(0.5/0.3)
if part in('SER','INTRO','STING','STINGV','END','ENDV','SER'): mus=mus*(1.15 if part=='SER' else .7)+sfx(part,d)*0.55*1
w.writeframes((np.clip(mus,-1,1)*32767).astype(np.int16).tobytes());w.close()
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'out/{part}_silent.mp4','-i',f'out/{part}_voice.wav','-i',f'out/{part}_music.wav','-filter_complex','[2:a]volume=%s[m0]'%('1.0' if part in('INTRO','STING','STINGV','END','ENDV','SER') else '0.3')+';[1:a]volume=1.9,apad,asplit[v][sc];[m0][sc]sidechaincompress=threshold=0.03:ratio=3:attack=15:release=400[m];[m][v]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.89:level=disabled,atrim=0:%.2f[a]'%d,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','160k',f'out/jnb99_ch1_part{part}.mp4'],check=True)
print('mixed',d)
