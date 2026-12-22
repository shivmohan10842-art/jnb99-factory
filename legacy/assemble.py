import pprint,copy
def load(p):
    ns={};exec(open(f'parts/old/{p}.py').read(),ns);return ns['SCENES']
old={}
for p in 'ABCD':
    for s in load(p):
        if s.get('lab'):old[(p,s['lab'])]=s
def get(p,L,**ov):
    s=copy.deepcopy(old[(p,L)]);s.update(ov);return s
def N(lab,sec,title,subt,say,items,**k):
    d={'type':'norm','lab':lab,'sec':sec,'title':title,'subt':subt,'say':say,'items':items};d.update(k);return d
JN='Jay En Bee ninety-nine point nine'
def series(first):
    return {'type':'series','chap':'Chapter 1 · Electric Charges and Fields','title':'series','silent':3.1,'say':[]}
INTRO={'type':'sting','title':'sting','silent':2.2,'lock':2.2,'tail':-.6,'say':['Jay En Bee, ninety-nine point nine.']}
OUTRO={'type':'end','title':'end','silent':1.1,'say':[]}
def title(n,heads,say):return {'type':'title','l1':'ELECTRIC CHARGES','l2':'AND FIELDS','sub':f'Chapter 1 · Part {n} of 4','heads':heads,'say':say}
def hook(say,rec):return N('W','WHY WATCH','Why watch this?','Part %s of the chapter'%HN[0],say,[[0,'fig','ser']]+[[a,'rec',r] for a,r in zip([1,1,2],rec)])
def cta(nxt,say):return {'type':'cta','nxt':nxt,'say':say}
parts={}
# ---------- Part 1
a=[s for k,s in old.items() if k[0]=='A' and k[1][0] in '1234' and k[1]!='R']
a=[copy.deepcopy(s) for s in load('A') if s.get('lab') and s['lab'] not in('R','W')]
t3=get('D','12.1',lab='3.4',sec='SUPERPOSITION OF FORCES')
# rub animation in 1.1
for s in a:
    if s['lab']=='1.1':
        s['say']=["Let's start with the most basic idea. Electric charge is a property of matter, and it is the reason matter feels electric forces.",
         "Charge comes in two kinds, positive and negative.",
         "Rub a glass rod with silk, and the rod becomes positive while the silk becomes negative.",
         "Like charges repel each other, and unlike charges attract.",
         "Charge is conserved. It can move from one body to another, but the total charge of an isolated system never changes.",
         "And charge is invariant. It does not depend on speed. A charge has the same value whether it is at rest or moving very fast."]
        s['items']=[[1,'fig','ptypes',{'r':2}],[2,'fig','rub'],[0,'bul','Charge: property of matter that causes electric force'],[4,'bul','Conserved: total charge of an isolated system is constant'],[5,'bul','Invariant: same value at any speed']]
idx=[i for i,s in enumerate(a) if s['lab']=='3.2'][0]
a.insert(idx+1,t3)
P1=[INTRO,series(True),
 title(1,['Electric Charge',"Coulomb's Law",'Superposition of Forces','Electric Field'],["Chapter 1, Electric Charges and Fields. In Part 1: charge, Coulomb's law, superposition, and the electric field."]),
 N('W','WHY WATCH','Why watch this?','Chapter 1 in four parts',["Four parts cover this whole chapter, from concepts to formulae, for boards, JEE and NEET."],[[0,'fig','ser'],[1,'rec','Whole chapter, heading by heading'],[1,'rec','Concepts, derivations, standard results'],[1,'rec','Useful for Boards, JEE and NEET']])]+a
rec1=[s for s in load('A') if s.get('lab')=='R'][0]
P1+=[rec1,cta('Next: Part 2, continuous charge, field lines and flux',["In the next part, we will handle continuous charge distributions, field lines and electric flux.",f"Like, share, and follow {JN}. See you in Part 2."]),OUTRO]
# ---------- Part 2
b={s['lab']:s for s in load('B') if s.get('lab')}
inf=copy.deepcopy(b['5.4'])
inf['say']=inf['say'][:4];inf['items']=[[0,'fig','inf'],[2,'box',r'E=\dfrac{\lambda}{2\pi\varepsilon_0 r}=\dfrac{2k\lambda}{r}'],[3,'bul','E ∝ 1 / r']]
semi=N('5.4b','CONTINUOUS CHARGE','Semi-infinite rod','P opposite the end',
["Now a semi-infinite rod, a rod that starts at one point and extends to infinity in one direction.",
 "We want the field at a point P, opposite the end of the rod, at perpendicular distance r.",
 "For this point, the line to the near end is the perpendicular itself, so theta one is zero.",
 "The line to the far end runs almost along the rod, so theta two is ninety degrees.",
 "Putting these in, the perpendicular part is k lambda by r, times sine zero plus sine ninety, which is k lambda by r.",
 "And the part along the rod is k lambda by r, times cosine zero minus cosine ninety, which is also k lambda by r.",
 "Both parts are equal, so the net field is root two k lambda by r, at forty five degrees to the rod."],
 [[0,'fig','semi'],[4,'eq',r'E_\perp=\dfrac{k\lambda}{r}'],[5,'eq',r'E_\parallel=\dfrac{k\lambda}{r}'],[6,'box',r'E=\dfrac{\sqrt2\,k\lambda}{r}']])
ring=get('D','12.2',lab='5.7',sec='CONTINUOUS CHARGE')
cont=[b[l] for l in ['5.1','5.2','5.3']]+[inf,semi]+[b[l] for l in ['5.5','5.6']]+[ring]+[b[l] for l in ['6.1','6.2','6.3','7.1','7.2','7.3']]
P2=[INTRO,series(False),
 title(2,['Continuous Charge Distribution','Field Lines','Electric Flux'],["This is Part 2 of Chapter 1, Electric Charges and Fields. If you have not seen Part 1 yet, please watch it first.","In this part, we cover continuous charge distribution, field lines, and electric flux."]),
 N('W','WHY WATCH','Why watch this?','Part 2 of the chapter',["This is Part 2 of 4. Here we handle real bodies, rods, rings and discs, not just point charges.","You will get the field of a ring, a rod, a semi-infinite rod and a disc, then the rules of field lines, and electric flux.","Flux is the key idea behind Gauss's law, which is the whole of the next part."],[[0,'fig','ser'],[1,'rec','Ring, rod, arc and disc fields'],[1,'rec','Field lines and their rules'],[2,"rec","Flux, ready for Gauss's law"]])]+cont+[
 N('R','RECAP','Recap','Part 2 in one minute',["Let's quickly recap Part 2.","Continuous charge: cut a tiny dq, write dE, then integrate.","Field lines never cross and never form closed loops.","Flux is E A cos theta, and for a closed surface in a uniform field it is zero.","In Part 3, we use this to state and apply Gauss's law."],[[1,'rec','Continuous charge: dq → dE → integrate'],[1,'rec','Ring, rod, semi-infinite rod, disc'],[2,'rec','Field lines: never cross, never closed'],[3,'rec','Flux: φ = EA cos θ']]),
 cta("Next: Part 3, Gauss's law, complete",["In the next part, we state Gauss's law and use it for lines, cylinders, shells, spheres and sheets.",f"Like, share, and follow {JN}. See you in Part 3."]),OUTRO]
# ---------- Part 3
c={s['lab']:s for s in load('C') if s.get('lab')}
cube=get('D','12.3',lab='9.8',sec='GAUSS ADVANCED');non=get('D','12.4',lab='9.9',sec='GAUSS ADVANCED')
P3=[INTRO,series(False),
 title(3,["Gauss's Law",'Shell, Sphere and Sheet','Advanced Gauss Problems'],["This is Part 3 of Chapter 1, Electric Charges and Fields, and it is all about Gauss's law.","If you have not seen Part 2 yet, please watch it first, because we use flux in every step."]),
 N('W','WHY WATCH','Why watch this?','Part 3 of the chapter',["This is Part 3 of 4, and it is entirely about Gauss's law.","We state it, see why it works, and then use it for a line, a cylinder, a shell, a sphere, a sheet and concentric shells, plus a few advanced cases.","Get this one part right, and many field problems become short."],[[0,'fig','ser'],[1,'rec','Statement and derivation'],[1,'rec','Line, cylinder, shell, sphere, sheet'],[2,'rec','Advanced Gauss problems']])]+[b[l] for l in ['8.1','8.2','8.3','8.4']]+[c[l] for l in ['9.1','9.2','9.3','9.4','9.5','9.6','9.7']]+[cube,non]+[
 N('R','RECAP','Recap','Part 3 in one minute',["Let's quickly recap Part 3.","Gauss's law says net flux through a closed surface is q enclosed by epsilon naught.","Line charge gives lambda by two pi epsilon naught r, and a sheet gives sigma by two epsilon naught.","A shell has zero field inside and acts like a point charge outside. A solid sphere has a field growing linearly inside.","For any Gaussian surface, count only the charge inside."],[[1,'rec','Gauss: ∮E·dA = q / ε₀'],[2,'rec','Line: λ / 2πε₀r  ·  Sheet: σ / 2ε₀'],[3,'rec','Shell: 0 inside, kQ/r² outside'],[3,'rec','Solid sphere: kQr/R³ inside']]),
 cta('Next: Part 4, the complete electric dipole',["In the next part, we study the electric dipole completely, from its field to its torque, energy and oscillations.",f"Like, share, and follow {JN}. See you in Part 4."]),OUTRO]
# ---------- Part 4
d={s['lab']:s for s in load('D') if s.get('lab')}
osc=get('D','12.5',lab='11.6',sec='DIPOLE IN A FIELD')
P4=[INTRO,series(False),
 title(4,['Electric Dipole','Dipole in a Field','Formulae and Definitions'],["This is Part 4 of Chapter 1, Electric Charges and Fields, the last part of the chapter.","If you have not seen Part 3 yet, please watch it first."]),
 N('W','WHY WATCH','Why watch this?','Part 4 of the chapter',["This is Part 4 of 4, the complete electric dipole in one place.","We find its axial and equatorial fields, then its torque, energy and equilibrium in a field, and its oscillations.","We end with every key formula of the chapter, revised."],[[0,'fig','ser'],[1,'rec','Dipole field: axial and equatorial'],[1,'rec','Torque, energy, equilibrium, oscillation'],[2,'rec','All formulae of the chapter, revised']])]+[c[l] for l in ['10.1','10.2','10.3','10.4']]+[d[l] for l in ['11.1','11.2','11.3','11.4','11.5']]+[osc]+[d[l] for l in ['13.1','13.2','13.3']]+[
 N('R','RECAP','Recap','Part 4 in one minute',["Let's quickly recap Part 4.","For a short dipole, the axial field is two k p by r cubed, and the equatorial field is k p by r cubed, opposite to p.","In a uniform field, a dipole feels torque p E sin theta, and has potential energy minus p E cos theta.","Theta zero is stable and theta one eighty is unstable. In a non-uniform field there is a net force too."],[[1,'rec','Axial 2kp/r³ · equatorial kp/r³'],[2,'rec','τ = pE sinθ · U = −pE cosθ'],[3,'rec','θ = 0 stable · θ = 180° unstable'],[3,'rec','Non-uniform field: net force too']]),
 cta('Chapter 1 complete. Next: Chapter 2, Electrostatic Potential and Capacitance',["That completes Chapter 1, Electric Charges and Fields. Next, we begin Electrostatic Potential and Capacitance.",f"Like, share, and follow {JN}. See you in the next chapter."]),OUTRO]
HOOK={0:('Four parts, concepts to formulae, for boards, JEE and NEET.','Whole chapter in 4 parts  ·  Concepts, derivations, results  ·  Boards · JEE · NEET'),
 1:('Here we handle real bodies: rods, rings and discs, then field lines and flux.','Ring · Rod · Semi-infinite rod · Disc  ·  Field lines  ·  Flux'),
 2:("This whole part is Gauss's law, from the statement to shells, spheres and sheets.","Statement · Derivation · Line · Cylinder · Shell · Sphere · Sheet"),
 3:('The complete dipole in one place, with every formula of the chapter at the end.','Axial · Equatorial · Torque · Energy · Oscillation · All formulae')}
for ix,P in enumerate([P1,P2,P3,P4]):
    P[:]=[s for s in P if s.get('lab')!='W']
    for s in P:
        if s['type']=='title':s['say']=s['say'][:1]+[HOOK[ix][0]];s['hook']=HOOK[ix][1]
for i,(n,P) in enumerate(zip('1234',[P1,P2,P3,P4])):
    src="PART={'id':%r,'n':4,'ch':1,'name':'Part %s'}\nSCENES="%('ABCD'[i],n)+pprint.pformat(P,width=200)+"\n"
    open(f'parts/P{n}.py','w').write(src)
    print(n,sum(len(s['say']) for s in P))
