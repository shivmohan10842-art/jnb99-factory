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
if part in('SER','INTRO','STING','STINGV','END','ENDV','SER'): mus=mus*(1.15 if part=='SER' else .7)+sfx(part,d)*0.55*1
w.writeframes((np.clip(mus,-1,1)*32767).astype(np.int16).tobytes());w.close()
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'out/{part}_silent.mp4','-i',f'out/{part}_voice.wav','-i',f'out/{part}_music.wav','-filter_complex','[2:a]volume=%s[m0]'%('1.0' if part in('INTRO','STING','STINGV','END','ENDV','SER') else '0.3')+';[1:a]volume=1.9,apad,asplit[v][sc];[m0][sc]sidechaincompress=threshold=0.03:ratio=3:attack=15:release=400[m];[m][v]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.89:level=disabled,atrim=0:%.2f[a]'%d,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','160k',f'out/jnb99_ch1_part{part}.mp4'],check=True)
print('mixed',d)
