SER=['Huygens Principle','Refraction','Reflection','Coherent Addition',"Young's Experiment",'Diffraction','Polarisation']
SHORT={}
_F=[(1,12,'r = v t','radius of a secondary wavelet','secondary wavelet की radius'),(2,10,'n1 sin i = n2 sin r',"Snell's law from Huygens",'Huygens से निकला Snell का law'),(3,11,'r = i','law of reflection','law of reflection'),(4,9,'I = 4 I0 cos²(φ/2)','intensity formula','intensity formula'),(5,9,'x_n = nλD/d','bright fringe formula','bright fringe का formula'),(6,12,'θ ≈ nλ/a','single slit minima','single slit के minima'),(7,13,'I = I0 cos²θ',"Malus' law",'Malus का law')]
FUN={(n,i):(fm,'I am the '+e+' ❤') for n,i,fm,e,h in _F}
FUNH={(n,i):(fm,'मैं हूँ '+h+' ❤') for n,i,fm,e,h in _F}
import re
def _lines(v):
    c=[]
    for l in open(f'/mnt/project-files/ncert/ch10/ch10_v{v}_script_english.md',encoding='utf8').read().split('\n'):
        if l.startswith('## '):c.append(0)
        elif l.startswith('- ') and c:c[-1]+=1
    return c
_L={v:_lines(v) for v in range(1,8)}
def fg(v,s,name,n,pre=0):
    L=_L[v][s-1];o=[0]*pre;rest=n-pre
    for j in range(rest):o.append(round(j*(L-1)/max(1,rest-1)) if rest>1 else 0)
    return {'fn':[(name,{'o':o,'n':n})]}
_S=[(1,6,'c10stone',3),(1,7,'c10sphpl',2),(1,8,'c10huy',3),(1,9,'c10back',3),(1,10,'c10plane',4),
 (2,1,'c10wr',2),(2,2,'c10wr',4,2),(2,3,'c10wr',4,4),(2,7,'c10wrr',4),
 (3,1,'c10wfl',2),(3,2,'c10wfl',4,2),(3,3,'c10wfl',4,4),(3,4,'c10wprism',3),(3,5,'c10wlens',3),(3,6,'c10wmir',3),(3,7,'c10eqt',3),
 (4,1,'c10two',3),(4,2,'c10twoP',4,3),(4,3,'c10twoQ',4,3),(4,4,'c10twoR',4,3),(4,6,'c10cos2',3),(4,7,'c10cosav',3),
 (5,1,'c10lamps',3),(5,2,'c10young',4),(5,4,'c10ygeo',4),(5,7,'c10fringe',3),
 (6,1,'c10shadow',3),(6,4,'c10sdiff',3),(6,5,'c10slit',3),(6,7,'c10sdiff2',3),
 (7,1,'c10string',3),(7,5,'c10pol',3),(7,6,'c10pol',3,2)]
SPEC={(a[0],a[1]):fg(a[0],a[1],a[2],a[3],a[4] if len(a)>4 else 0) for a in _S}

SPEC[(4,7)].update({'tbly':850,'rh':80,'tblfs':26})
SPEC[(6,7)].update({'tbly':760,'rh':80,'tblfs':26})
SPEC[(7,9)]={'tblfs':32};SPEC[(7,10)]={'tblfs':32}
