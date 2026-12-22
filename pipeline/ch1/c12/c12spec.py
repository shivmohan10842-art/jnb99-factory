SER=['Intro and Rutherford','Alpha Scattering','Electron Orbits','Bohr Postulates','Energy Levels','Line Spectra','de Broglie and Limits','Summary']
SHORT={}
_F=[(1,9,'Σq = 0','neutral atom','उदासीन atom'),(2,10,'F = (1/4πε₀)(2e)(Ze)/r²','Coulomb force on the alpha particle','alpha particle पर Coulomb बल'),(3,11,'E = −e²/8πε₀r','total energy of the electron','electron की कुल ऊर्जा'),(4,12,'L = nh/2π','Bohr quantisation','Bohr की क्वांटीकरण शर्त'),(5,9,'Eₙ = −13.6/n² eV','hydrogen energy levels','hydrogen के energy levels'),(6,7,'hν = Ei − Ef','photon from a transition','संक्रमण से निकला photon'),(7,11,'2πrₙ = nλ','standing wave on the orbit','कक्षा पर अप्रगामी तरंग'),(8,11,'E₁ = −13.6 eV','ground state energy','ground state की ऊर्जा')]
FUN={(n,i):(fm,'I am the '+e+' ❤') for n,i,fm,e,h in _F}
FUNH={(n,i):(fm,'मैं हूँ '+h+' ❤') for n,i,fm,e,h in _F}
import re
def _lines(v):
    c=[]
    for l in open(f'/mnt/project-files/ncert/ch12/ch12_v{v}_script_english.md',encoding='utf8').read().split('\n'):
        if l.startswith('## '):c.append(0)
        elif l.startswith('- ') and c:c[-1]+=1
    return c
_L={v:_lines(v) for v in range(1,9)}
def fg(v,s,name,n,pre=0):
    L=_L[v][s-1];o=[0]*pre;rest=n-pre
    for j in range(rest):o.append(round(j*(L-1)/max(1,rest-1)) if rest>1 else 0)
    return {'fn':[(name,{'o':o,'n':n})]}
_S=[(1,2,'c12plum',3),(2,1,'c12scat',3),(2,6,'c12imp',3),(3,4,'c12orb',3),(4,3,'c12spiral',3),(5,7,'c12lev',3),(6,2,'c12lev2',3),(7,4,'c12stand',3)]
SPEC={(a[0],a[1]):fg(a[0],a[1],a[2],a[3],a[4] if len(a)>4 else 0) for a in _S}
