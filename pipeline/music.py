import numpy as np, wave, subprocess, os
SR=44100
def hz(m): return 440*2**((m-69)/12)
chords=[[48,55,59,64],[45,52,55,60],[41,48,52,57],[43,50,55,59]]
def track(dur):
    n=int(dur*SR); y=np.zeros(n+SR*5)
    bar=4.0; i=0
    while i*bar<dur:
        ch=chords[i%4]; s=int(i*bar*SR)
        t=np.arange(int((bar+1.5)*SR))/SR
        env=np.minimum(1,t/1.2)*np.clip((bar+1.5-t)/1.5,0,1)
        for m in ch: y[s:s+len(t)]+=0.11*env*(np.sin(2*np.pi*hz(m)*t)+0.25*np.sin(2*np.pi*hz(m)*1.003*t*2))
        for k,m in enumerate([ch[1],ch[2],ch[3],ch[2],ch[1],ch[3],ch[2],ch[3]]):
            a=s+int(k*0.5*SR); u=np.arange(int(1.2*SR))/SR
            y[a:a+len(u)]+=0.09*np.exp(-u*5)*np.minimum(1,u/0.008)*np.sin(2*np.pi*hz(m+12)*u)
        i+=1
    y=y[:n]; f=int(2*SR); y[:f]*=np.linspace(0,1,f); y[-f:]*=np.linspace(1,0,f)
    return y/np.abs(y).max()*0.22
for name in ['charge','coulomb','field','lines','dipole','gauss','cont','derive','traps','pot','equi','pe','cond','cap','diel','comb','energy','traps2']:
    v=f'/mnt/user-data/outputs/jnb99_{name}_reel.mp4'
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',v]))
    w=wave.open('m.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((track(d)*32767).astype(np.int16).tobytes()); w.close()
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',v,'-i','m.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','128k','-shortest','t.mp4'],check=True)
    os.system(f'mv t.mp4 {v}')
    print(name,d,subprocess.run(f"ffmpeg -i {v} -vn -af volumedetect -f null - 2>&1 | grep -o 'mean_volume.*\\|max_volume.*'",shell=True,capture_output=True,text=True).stdout.replace('\n',' '))
