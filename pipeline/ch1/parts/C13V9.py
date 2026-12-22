PART={'id':'C13V9','n':0,'pn':9,'ch':13,'name':'Nuclei','ser':['Atoms and Isotopes', 'Nucleus Composition', 'Size and Mass-Energy', 'Binding Energy', 'Nuclear Force', 'Fission', 'Fusion', 'Summary', 'Points to Ponder']}
def N(sec,lab,title,subt,say,items,**k):
    d={'type':'norm','sec':sec,'title':title,'subt':subt,'say':say,'items':items,'lab':lab};d.update(k);return d
T=lambda a,b,c:[('neet',a),('jee',b),('brd',c)]
SCENES=[
 {'lock':2.2,'say':['Jay En Bee, ninety-nine point nine.'],'silent':2.2,'tail':-0.6,'title':'sting','type':'sting'},
 {'chap':'Class 12 Physics · Chapter 13 · Nuclei','stitle':'NCERT 99.9','tag':'Complete NCERT  ·  Class 12 Physics','chips':['Every topic','Derivations','Formulae','Diagrams','Line by line NCERT'],'say':[],'silent':3.1,'title':'series','type':'series'},
 N('POINTS TO PONDER       ','','Points to ponder','Size and density',
   ['Points to ponder, one. The density of nuclear matter is independent of the size of the nucleus. The mass density of an atom does not follow this rule.', 'Two. The radius of the nucleus is measured from electron scattering and from alpha particle scattering experiments. The two methods give slightly different results. Electron scattering depends on the charge distribution of the nucleus, while alpha scattering depends on the nuclear matter distribution.'],
   [[1, 'bul', 'Nuclear density: independent of size; atomic mass density: not'], [1, 'bul', 'Electron scattering: charge distribution'], [1, 'bul', 'Alpha scattering: nuclear matter distribution']],tags=T('NEET ★★','JEE ★★','Boards: concept'),tagAt=-1),
 N('POINTS TO PONDER       ','','Points to ponder','Mass, energy and the curve',
   ['Three. After the correct mass-energy relation was understood, we no longer have separate laws of conservation of mass and of energy. There is one unified law, and the Q value of a reaction can be calculated from the masses.', 'Four. The binding energy curve shows that fusion of light nuclei and fission of heavy nuclei are both exothermic.', 'Five. Fusion requires very high temperature, because the Coulomb barrier between the nuclei must be overcome.'],
   [[1, 'bul', 'Unified law of conservation of mass-energy; Q from masses'], [2, 'bul', 'Fusion and fission: both exothermic'], [2, 'bul', 'Fusion: very high temperature because of the Coulomb barrier']],tags=T('NEET ★★','JEE ★★','Boards: concept'),tagAt=-1),
 N('POINTS TO PONDER       ','','Points to ponder','Shells, antiparticles and stability',
   ['Six. The binding energy curve has peaks at helium four, oxygen sixteen and a few other nuclei. This suggests that the nucleus has a shell structure, somewhat like atoms.', 'Seven. The electron and the positron are a particle and its antiparticle. They have the same mass and opposite charges. When they annihilate, they produce gamma ray photons.', 'Eight. The ratio of neutrons to protons is about one to one in light nuclei and about three to two in heavy nuclei. Only about ten percent of the known isotopes are stable; the others are radioactive.'],
   [[1, 'bul', 'Peaks at ⁴He, ¹⁶O: suggests shell structure'], [2, 'bul', 'Electron and positron: particle and antiparticle; annihilation gives photons'], [2, 'bul', 'n : p ≈ 1 : 1 (light), 3 : 2 (heavy); about 10% of known isotopes are stable']],tags=T('NEET ★★','JEE ★★','Boards: concept'),tagAt=-1),
 {'type': 'fun', 'say': ['Remember me?', 'I am the binding energy per nucleon curve, with a peak at A equals fifty six. Please do not forget me!', '~0.9'], 'big': 'Remember me?', 'hl': 'peak at A = 56', 'sub': 'I am the binding energy per nucleon curve ❤', 'silent': 0.3, 'tail': 0.8, 'title': 'fun94', 'lab': 'F'},
 {'say':[],'silent':1.1,'title':'end','type':'end'}]
for _s in SCENES:
    if _s.get('type')=='norm':_s['silent']=0.8;_s['tail']=1.2
