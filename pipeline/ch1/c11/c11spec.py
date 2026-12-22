SER=['Electron Emission','Photoelectric Effect','Intensity and Potential','Frequency Effect','Einstein Equation','Photon and Examples','de Broglie Waves','Summary']
SHORT={}
_F=[(1,10,'1 eV = 1.602×10⁻¹⁹ J','electron volt','electron volt'),(2,9,'ν > ν₀','condition for emission','emission की शर्त'),(3,8,'K_max = eV₀','maximum kinetic energy','अधिकतम kinetic energy'),(4,8,'Δt ≲ 10⁻⁹ s','emission time lag','emission का time lag'),(5,10,'K_max = hν − φ₀','Einstein photoelectric equation','Einstein का photoelectric equation'),(6,10,'E = hν','photon energy','photon की energy'),(7,8,'λ = h/p','de Broglie wavelength','de Broglie wavelength'),(8,9,'ν₀ = φ₀/h','threshold frequency','threshold frequency')]
FUN={(n,i):(fm,'I am the '+e+' ❤') for n,i,fm,e,h in _F}
FUNH={(n,i):(fm,'मैं हूँ '+h+' ❤') for n,i,fm,e,h in _F}
import re
def _lines(v):
    c=[]
    for l in open(f'/mnt/project-files/ncert/ch11/ch11_v{v}_script_english.md',encoding='utf8').read().split('\n'):
        if l.startswith('## '):c.append(0)
        elif l.startswith('- ') and c:c[-1]+=1
    return c
_L={v:_lines(v) for v in range(1,9)}
def fg(v,s,name,n,pre=0):
    L=_L[v][s-1];o=[0]*pre;rest=n-pre
    for j in range(rest):o.append(round(j*(L-1)/max(1,rest-1)) if rest>1 else 0)
    return {'fn':[(name,{'o':o,'n':n})]}
_S=[(1,2,'c11tube',3),(1,3,'c11tubeEB',3),
 (2,2,'c11app',2),(2,6,'c11app',3),
 (3,1,'c11iint',2),(3,2,'c11iv',3),(3,3,'c11iv',4,3),(3,5,'c11i3',3),
 (4,1,'c11vnu3',3),(4,2,'c11v0nu',3),
 (5,7,'c11v0nu2',3)]
SPEC={(a[0],a[1]):fg(a[0],a[1],a[2],a[3],a[4] if len(a)>4 else 0) for a in _S}
