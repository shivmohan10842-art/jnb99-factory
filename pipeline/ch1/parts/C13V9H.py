PART={'id':'C13V9H','n':0,'pn':9,'ch':13,'name':'Nuclei','ser':['Atoms and Isotopes', 'Nucleus Composition', 'Size and Mass-Energy', 'Binding Energy', 'Nuclear Force', 'Fission', 'Fusion', 'Summary', 'Points to Ponder'],'lang':'hi'}
def N(sec,lab,title,subt,say,items,**k):
    d={'type':'norm','sec':sec,'title':title,'subt':subt,'say':say,'items':items,'lab':lab};d.update(k);return d
T=lambda a,b,c:[('neet',a),('jee',b),('brd',c)]
SCENES=[
 {'lock':2.2,'say':['Jay En Bee, ninety-nine point nine.'],'silent':2.2,'tail':-0.6,'title':'sting','type':'sting'},
 {'chap':'Class 12 Physics · Chapter 13 · Nuclei','stitle':'NCERT 99.9','tag':'Complete NCERT  ·  Class 12 Physics','chips':['Every topic','Derivations','Formulae','Diagrams','Line by line NCERT'],'say':[],'silent':3.1,'title':'series','type':'series'},
 N('POINTS TO PONDER       ','','Points to ponder','Size and density',
   ['Points to ponder, एक। Nuclear पदार्थ का घनत्व nucleus के आकार से स्वतंत्र है। Atom का द्रव्यमान घनत्व इस नियम का पालन नहीं करता।', 'दो। Nucleus की त्रिज्या electron scattering और alpha कण scattering के experiments से नापी जाती है। दोनों विधियाँ थोड़े अलग परिणाम देती हैं। Electron scattering nucleus के आवेश वितरण पर निर्भर करता है, जबकि alpha scattering nuclear पदार्थ के वितरण पर।'],
   [[1, 'bul', 'Nuclear density: independent of size; atomic mass density: not'], [1, 'bul', 'Electron scattering: charge distribution'], [1, 'bul', 'Alpha scattering: nuclear matter distribution']],tags=T('NEET ★★','JEE ★★','Boards: concept'),tagAt=-1),
 N('POINTS TO PONDER       ','','Points to ponder','Mass, energy and the curve',
   ['तीन। द्रव्यमान-ऊर्जा संबंध ठीक से समझ लेने के बाद, अब द्रव्यमान संरक्षण और ऊर्जा संरक्षण के अलग नियम नहीं हैं। एक एकीकृत नियम है, और अभिक्रिया का Q मान द्रव्यमानों से निकाला जा सकता है।', 'चार। बंधन ऊर्जा वक्र दिखाता है कि हल्के nuclei का संलयन और भारी nuclei का fission दोनों ऊष्माक्षेपी हैं।', 'पाँच। संलयन के लिए बहुत उच्च ताप चाहिए, क्योंकि nuclei के बीच की Coulomb रोधिका को पार करना होता है।'],
   [[1, 'bul', 'Unified law of conservation of mass-energy; Q from masses'], [2, 'bul', 'Fusion and fission: both exothermic'], [2, 'bul', 'Fusion: very high temperature because of the Coulomb barrier']],tags=T('NEET ★★','JEE ★★','Boards: concept'),tagAt=-1),
 N('POINTS TO PONDER       ','','Points to ponder','Shells, antiparticles and stability',
   ['छह। बंधन ऊर्जा वक्र में helium चार, oxygen सोलह और कुछ अन्य nuclei पर चोटियाँ हैं। इससे संकेत मिलता है कि nucleus की shell संरचना है, कुछ-कुछ atoms जैसी।', 'सात। Electron और positron एक कण और उसका प्रतिकण हैं। उनका द्रव्यमान समान और आवेश विपरीत होते हैं। जब वे विलीन होते हैं, तो gamma किरण photons बनाते हैं।', 'आठ। Neutrons और protons का अनुपात हल्के nuclei में लगभग एक अनुपात एक और भारी nuclei में लगभग तीन अनुपात दो है। ज्ञात isotopes में से सिर्फ़ लगभग दस प्रतिशत स्थायी हैं; बाकी radioactive हैं।'],
   [[1, 'bul', 'Peaks at ⁴He, ¹⁶O: suggests shell structure'], [2, 'bul', 'Electron and positron: particle and antiparticle; annihilation gives photons'], [2, 'bul', 'n : p ≈ 1 : 1 (light), 3 : 2 (heavy); about 10% of known isotopes are stable']],tags=T('NEET ★★','JEE ★★','Boards: concept'),tagAt=-1),
 {'type': 'fun', 'say': ['मुझे भूल तो नहीं जाओगे?', 'मैं हूँ प्रति nucleon बंधन ऊर्जा का वक्र, जिसकी चोटी A बराबर छप्पन पर है। मुझे भूलना मत!', '~0.9'], 'big': 'मुझे भूल तो नहीं जाओगे?', 'hl': 'peak at A = 56', 'sub': 'मैं हूँ प्रति nucleon बंधन ऊर्जा का वक्र ❤', 'silent': 0.3, 'tail': 0.8, 'title': 'fun94', 'lab': 'F'},
 {'say':[],'silent':1.1,'title':'end','type':'end'}]
for _s in SCENES:
    if _s.get('type')=='norm':_s['silent']=0.8;_s['tail']=1.2
