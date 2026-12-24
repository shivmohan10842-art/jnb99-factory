PART={'id':'B11C1S1','n':0,'pn':1,'ch':1,'name':'The Living World','ser':['Diversity in the living world']}
def N(sec,lab,title,subt,say,items,**k):
    d={'type':'norm','sec':sec,'title':title,'subt':subt,'say':say,'items':items,'lab':lab};d.update(k);return d
TG=[('neet','NEET ★★★'),('brd','Boards: important')]
SCENES=[
 N('DIVERSITY IN THE LIVING WORLD','1.1','One name for all','Why naming matters',
   ['You call it aam. Someone else calls it mango. Someone far away uses yet another name.',
    'Local names change from place to place, even within one country.',
    'So how can scientists everywhere be sure they are talking about the same plant?',
    'Think. What would you do about it?','~3.5'],
   [[0,'fig','bioN1',{}],[1,'bul','Local names vary from place to place, even within a country'],[3,'def','How can scientists everywhere refer to the same plant?','QUESTION','R']]),
 N('DIVERSITY IN THE LIVING WORLD','1.1','Species and naming','Nomenclature, identification',
   ['Each different kind of organism that we see is called a species.',
    'About one point seven to one point eight million species are known and described. And new organisms are still being found.',
    'So we need to standardise names, so that an organism has the same name all over the world. This is called nomenclature.',
    'But a name can be given only when the organism is described correctly. That step is called identification.',
    'Plants are named under the I C B N. Animals are named under the I C Z N.'],
   [[0,'fig','bioN2',{}],[2,'def','standardising the naming of living organisms, so that each one is known by the same name all over the world.','NOMENCLATURE','R'],[3,'def','describing an organism correctly, so that a name can be attached to it.','IDENTIFICATION','R'],[4,'bul','Plants: International Code of Botanical Nomenclature (ICBN)'],[4,'bul','Animals: International Code of Zoological Nomenclature (ICZN)']]),
 N('DIVERSITY IN THE LIVING WORLD','1.1','Binomial nomenclature','Names with two parts',
   ['This naming system was given by Carolus Linnaeus. It is called binomial nomenclature.',
    'Every scientific name has two components. The generic name, and the specific epithet.',
    'Take the mango. Its scientific name is Mangifera indica.',
    'Mangifera is the genus. Indica is the specific epithet, a particular species.',
    'At the end, the name of the author is written in short. Linn. here shows that Linnaeus first described this species.'],
   [[0,'fig','bioN3',{}],[1,'bul','Two components: generic name + specific epithet'],[3,'trem','Scientific name = genus + specific epithet'],[4,'bul','Author name, abbreviated, at the end']],tags=TG,tagAt=-1),
 N('DIVERSITY IN THE LIVING WORLD','1.1','Writing a name','Rules to remember',
   ['Now, the rules for writing a scientific name.',
    'One. Names are generally in Latin, and are printed in italics.',
    'Two. When handwritten, the two words are underlined separately.',
    'Three. The genus starts with a capital letter. The specific epithet starts with a small letter.',
    'Think. Which one is written correctly? A, Mangifera indica. Or B, mangifera Indica.','~4.0',
    'A is correct. The genus has the capital letter, and the epithet is small.',
    'Next, we will see how organisms are grouped into categories called taxa.'],
   [[0,'fig','bioN4',{}],[1,'bul','1. Latin, printed in italics'],[2,'bul','2. Handwritten: underline each word separately'],[3,'bul','3. Genus: capital letter. Specific epithet: small letter'],[3,'trem','Genus: Capital. epithet: small.']],tags=TG,tagAt=-1),
]
for _s in SCENES:
    if _s.get('type')=='norm':_s['silent']=0.8;_s['tail']=1.2
