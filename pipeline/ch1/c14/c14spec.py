SER=['Intro and Classification','Energy Bands','Intrinsic Semiconductor','Extrinsic Semiconductor','p-n Junction','Diode and V-I','Rectifiers','Summary']
SHORT={}
_F=[(1,9,'ρ = 1/σ','resistivity','प्रतिरोधकता'),(2,8,'Eg = Ec − Ev','energy gap','energy gap'),(3,9,'nₑ = nₕ = nᵢ','intrinsic carrier relation','intrinsic वाहक संबंध'),(4,11,'nₑ nₕ = nᵢ²','product of carriers','वाहकों का गुणनफल'),(5,10,'I(diff) = I(drift)','p-n junction equilibrium','p-n junction का साम्य'),(6,11,'r_d = ΔV/ΔI','dynamic resistance','गतिक प्रतिरोध'),(7,9,'τ = C R_L','time constant of the filter','फ़िल्टर का काल-नियतांक'),(8,6,'p-n junction','key to all semiconductor devices','सभी semiconductor युक्तियों की कुंजी')]
FUN={(n,i):(fm,'I am the '+e+' ❤') for n,i,fm,e,h in _F}
FUNH={(n,i):(fm,'मैं हूँ '+h+' ❤') for n,i,fm,e,h in _F}
import re
def _lines(v):
    c=[]
    for l in open(f'/mnt/project-files/ncert/ch14/ch14_v{v}_script_english.md',encoding='utf8').read().split('\n'):
        if l.startswith('## '):c.append(0)
        elif l.startswith('- ') and c:c[-1]+=1
    return c
_L={v:_lines(v) for v in range(1,9)}
def fg(v,s,name,n,pre=0):
    L=_L[v][s-1];o=[0]*pre;rest=n-pre
    for j in range(rest):o.append(round(j*(L-1)/max(1,rest-1)) if rest>1 else 0)
    return {'fn':[(name,{'o':o,'n':n})]}
_S=[(2,5,'c14gap',3),(2,6,'c14band',3),(3,2,'c14lat',2),(3,6,'c14intr',2),(4,7,'c14ext',2),(5,6,'c14pn',3),(6,1,'c14sym',1),(6,7,'c14vi',3),(7,2,'c14hwc',1),(7,3,'c14hw',2),(7,4,'c14fwc',1),(7,5,'c14fw',2),(7,6,'c14flt',1)]
SPEC={(a[0],a[1]):fg(a[0],a[1],a[2],a[3],a[4] if len(a)>4 else 0) for a in _S}
