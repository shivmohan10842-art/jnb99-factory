import json,sys,numpy as np,soundfile as sf,subprocess
part,sc_i=sys.argv[1],int(sys.argv[2])
T=json.load(open(f'out/{part}_times.json'));SR=44100
a=sum(s['dur'] for s in T[:sc_i]);t0=a+T[sc_i]['starts'][0];end=a+T[sc_i]['dur']-1.0
tot=sum(s['dur'] for s in T);y=np.zeros(int((tot+2)*SR),dtype='float32')
def th(t,f,amp):
    n=int(SR*.22);u=np.arange(n)/SR;s=np.sin(2*np.pi*f*u)*np.exp(-u*22)*amp;i=int(t*SR);y[i:i+n]+=s[:max(0,len(y)-i)].astype('float32')
k=0
while t0+k*2.4+.66*2.4<end:
    th(t0+k*2.4+.47*2.4,58,.9);th(t0+k*2.4+.66*2.4,46,.6);k+=1
sf.write(f'out/{part}_lubdub.wav',y,SR);print('beats',k)
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'out/jnb99_ch1_part{part}.mp4','-i',f'out/{part}_lubdub.wav','-filter_complex','[1:a]volume=0.5[l];[0:a][l]amix=inputs=2:duration=first:normalize=0[a]','-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k',f'out/{part}_final.mp4'],check=True)
print('ok')
