SER=['Atoms and Isotopes','Nucleus Composition','Size and Mass-Energy','Binding Energy','Nuclear Force','Fission','Fusion','Summary','Points to Ponder']
SHORT={}
_F=[(1,8,'1 u = 1.66×10⁻²⁷ kg','atomic mass unit','atomic mass unit'),(2,9,'A = Z + N','mass number','द्रव्यमान संख्या'),(3,9,'R = R₀A^(1/3)','nuclear radius','nucleus की त्रिज्या'),(4,10,'E_b = ΔMc²','binding energy','बंधन ऊर्जा'),(5,7,'F(pp) ≈ F(pn) ≈ F(nn)','nuclear force','nuclear बल'),(6,8,'Q ≈ 200 MeV','energy per fission','प्रति fission ऊर्जा'),(7,9,'(3/2)kT = 400 keV','thermonuclear fusion','thermonuclear संलयन'),(8,7,'Q = (Σmᵢ − Σm_f)c²','Q value','Q मान'),(9,4,'peak at A = 56','binding energy per nucleon curve','प्रति nucleon बंधन ऊर्जा का वक्र')]
FUN={(n,i):(fm,'I am the '+e+' ❤') for n,i,fm,e,h in _F}
FUNH={(n,i):(fm,'मैं हूँ '+h+' ❤') for n,i,fm,e,h in _F}
import re
def _lines(v):
    c=[]
    for l in open(f'/mnt/project-files/ncert/ch13/ch13_v{v}_script_english.md',encoding='utf8').read().split('\n'):
        if l.startswith('## '):c.append(0)
        elif l.startswith('- ') and c:c[-1]+=1
    return c
_L={v:_lines(v) for v in range(1,10)}
def fg(v,s,name,n,pre=0):
    L=_L[v][s-1];o=[0]*pre;rest=n-pre
    for j in range(rest):o.append(round(j*(L-1)/max(1,rest-1)) if rest>1 else 0)
    return {'fn':[(name,{'o':o,'n':n})]}
_S=[(4,6,'c13bea',3),(5,3,'c13pot',3)]
SPEC={(a[0],a[1]):fg(a[0],a[1],a[2],a[3],a[4] if len(a)>4 else 0) for a in _S}
