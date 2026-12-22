#!/usr/bin/env python3
"""Generate parts/C11V{n}.py (English) and parts/C11V{n}H.py (Hinglish say) from the Ch11 English scripts.
usage: python3 c11/c11gen.py [n ...]   (run from pipeline/ch1). Source of truth = ncert/ch11/ch11_vN_script_english.md
Spec (figure names, timing overrides) in c11/c11spec.py."""
import re,sys,os
sys.path.insert(0,os.path.dirname(__file__))
import c11spec as S
SRC=os.environ.get('C11SRC','/mnt/project-files/ncert/ch11')
HIN=os.environ.get('C11HIN','/mnt/project-files/ncert/hinglish')
def istext(t):
    return '\\' not in t and re.search(r'[A-Za-z]{3,} [A-Za-z]{2,}',t) is not None
def clean(tex):
    tex=re.sub(r'\s*\[4\.64\([ab]\)\]','',tex)
    tex=re.sub(r'(\\ |\s)*\(5\.\d+(, ?5\.\d+)*\)','',tex).strip()
    tex=re.sub(r'\s+\(([A-Za-z][A-Za-z ,=0-9]*)\)\s*$',lambda m:r'\ \text{('+m.group(1)+')}',tex)
    return tex
def parse(n):
    sc=[];cur=None
    for l in open(f'{SRC}/ch11_v{n}_script_english.md',encoding='utf8').read().split('\n'):
        if l.startswith('## '):
            cur={'head':l[3:],'b':[],'n':[]};sc.append(cur)
        elif cur is not None and l.startswith('- '):cur['b'].append(l[2:])
        elif cur is not None and l.startswith('> '):cur['n'].append(l[2:])
    return sc
def head(h):
    tags=None
    m=re.search(r'\s{2}tags: (.*)$',h)
    if m:
        tags=[x.strip() for x in m.group(1).split(', ')];h=h[:m.start()]
    h=re.sub(r'^\[0\] ','',h);a,_,b=h.partition(' / ')
    m=re.match(r'^(\d+(?:\.\d+)*)\s+(.*)$',a)
    lab,name=(m.group(1),m.group(2)) if m else ('',a)
    return lab,name,b.strip(),tags
def tbl(txt,fs=None,right=False):
    ch=[c.strip() for c in txt.split(' ; ')]
    hd=ch[0].replace('header:','').strip();rows=[[c.strip() for c in hd.split('|')]]
    for r in ch[1:]:
        r=r.replace('rows:','',1).strip();rows.append([c.strip() for c in r.split('|')])
    nc=max(len(r) for r in rows)
    for r in rows:
        while len(r)<nc:r.append('')
    ln=[max(len(r[j]) for r in rows) for j in range(nc)];ln=[max(l+3,10) for l in ln]
    if nc<=3:ln[0]=int(ln[0]*1.4)
    tot=sum(ln);cw=[round(l/tot,3) for l in ln]
    nr=len(rows);p={'rows':rows,'cw':cw,'rh':110 if nr<=5 else (84 if nr<=7 else (66 if nr<=11 else 55))}
    if nc>=5:p['fs']=32
    if right:p.update({'x0':1010,'W':830,'y0':440,'fs':30 if nc>2 else 34})
    return p
def build(n,hin=False):
    sc=parse(n);out=[]
    hl=[x.strip() for x in open(f'{HIN}/ch11_v{n}_hinglish_TTS_chunk1.txt',encoding='utf8')] if False else None
    hs=None
    if hin:
        import glob
        files=sorted(glob.glob(f'{HIN}/ch11_v{n}_hinglish_TTS*.txt'))
        txt='\n\n'.join(open(f,encoding='utf8').read().strip('\n') for f in files)
        hs=[[x for x in b.split('\n') if x.strip()] for b in txt.split('\n\n')]
        assert len(hs)==len(sc),(n,len(hs),len(sc))
    P=f"PART={{'id':'C11V{n}{'H' if hin else ''}','n':0,'pn':{n},'ch':11,'name':'Dual Nature of Radiation and Matter','ser':{S.SER!r}"+(",'lang':'hi'" if hin else '')+"}\n"
    P+="def N(sec,lab,title,subt,say,items,**k):\n    d={'type':'norm','sec':sec,'title':title,'subt':subt,'say':say,'items':items,'lab':lab};d.update(k);return d\n"
    P+="T=lambda a,b,c:[('neet',a),('jee',b),('brd',c)]\n"
    P+="SCENES=[\n {'lock':2.2,'say':['Jay En Bee, ninety-nine point nine.'],'silent':2.2,'tail':-0.6,'title':'sting','type':'sting'},\n"
    P+=" {'chap':'Class 12 Physics · Chapter 11 · Dual Nature of Radiation and Matter','stitle':'NCERT 99.9','tag':'Complete NCERT  ·  Class 12 Physics','chips':['Every topic','Derivations','Formulae','Diagrams','Line by line NCERT'],'say':[],'silent':3.1,'title':'series','type':'series'},\n"
    body=[]
    for i,s in enumerate(sc,1):
        lab,name,sub,tags=head(s['head']);b=s['b'];nb=len(b)
        if not lab and 'Summary' in name:lab='Summary'
        say=list(hs[i-1]) if hin else list(b)
        if s['head'].startswith('[0] F fun'):
            hl,subt=S.FUN[(n,i)] if not hin else S.FUNH[(n,i)]
            d={'type':'fun','say':say+['~0.9'],'big':say[0].rstrip('.'),'hl':hl,'sub':subt,'silent':0.3,'tail':0.8,'title':f'fun{n}{i}','lab':'F'}
            body.append(' '+repr(d)+',');continue
        spec=S.SPEC.get((n,i),{})
        # bullet->say index map (pause markers)
        qs=sorted(spec.get('qs',[0] if any(x.startswith('pause') for x in s['n']) else []))
        idx=[];off=0
        for j in range(nb):
            idx.append(j+off)
            if j in qs:off+=1
        if qs:
            for j in reversed(qs):say.insert(idx[j]+1,'~5.0')
        M=lambda j:idx[min(max(j,0),nb-1)]
        remb=[j for j,t in enumerate(b) if 'Remember this' in t] or ([nb-1] if nb else [])
        notes=[x for x in s['n'] if not re.match(r'(pause|heart|emoji|note \(builder\))',x)]
        items=[];fn=list(spec.get('fn',[]));ats=spec.get('ats');stk=[x for x in notes if x.startswith('stack')]
        nst=len(stk);ist=0;ibul=0;irem=0;ik=0;emo=''
        for x in s['n']:
            if x.startswith('emoji:'):emo=' '+x.split(':',1)[1].strip().split(' ')[0]
        for x in notes:
            kind,_,txt=x.partition(': ');kind=kind.strip()
            at=None
            if ats is not None and ik<len(ats):at=ats[ik]
            ik+=1
            if kind=='fig':
                nm=fn.pop(0) if fn else 'MISSING';par={}
                if isinstance(nm,tuple):nm,par=nm
                items.append([M(1 if at is None else at),'fig',nm,par])
            elif kind=='tbl':
                right=any(y.startswith('fig:') for y in s['n']) and not spec.get('tblfull')
                tp=tbl(txt,right=right)
                if spec.get('tblfs'):tp['fs']=spec['tblfs']
                if spec.get('tbly'):
                    tp['y0']=spec['tbly']
                    if spec.get('rh'):tp['rh']=spec['rh']
                elif not right and not spec.get('tblleft'):
                    # push the table below the top-right bullets (about 66 px per bullet + 52 per wrapped line) and below a Remember box
                    buls=[re.sub(r'^bul: ','',x) for x in s['n'] if x.startswith('bul:')]
                    need=420+sum(66+(52 if len(b_)>40 else 0) for b_ in buls)+20 if buls else 0
                    if any(x.startswith('rem:') for x in s['n']):need=max(need,830)
                    y0_=max(tp.get('y0',500),need)
                    if y0_>tp.get('y0',500):
                        tp['y0']=y0_;nr_=len(tp['rows'])
                        lim=(1000 if any(x.startswith('def:') for x in s['n']) else 1180)
                        tp['rh']=min(tp['rh'],(lim-y0_)//nr_)
                if spec.get('tblleft'):tp.update({'x0':80,'W':860,'y0':520,'fs':34})
                items.append([M(1 if at is None else at),'fig','c2tbl',tp])
            elif kind.startswith('stack'):
                t=clean(txt);m=re.match(r'^(\d)\s{2}(.*)$',t)
                if m:t=r'\textbf{'+m.group(1)+r'.}\ \ '+m.group(2)
                if at is None:at=1+ist
                ist+=1;items.append([M(at),'eq',t])
            elif kind=='rem':
                if at is None:at=remb[min(irem,len(remb)-1)]
                irem+=1;items.append([M(at),'trem' if istext(txt) else 'rem',txt.strip() if istext(txt) else clean(txt)])
            elif kind=='box':
                if at is None:at=nb-1
                for part in ([txt] if istext(txt) else (re.split(r',\\quad|,\\ \\ ',txt) if len(txt)>48 else [txt])):
                    items.append([M(at),'tbox' if istext(part) else 'box',part.strip() if istext(part) else clean(part)])
            elif kind=='bul':
                if at is None:at=1+ibul
                ibul+=1;items.append([M(at),'bul',txt.strip()])
            elif kind=='def':
                lb,_,tt=txt.partition(': ')
                if at is None:at=remb[0] if any('Remember this' in t for t in b) else 2
                items.append([M(at),'def',tt.strip(),lb.strip()])
            elif kind in('mnem','note'):
                items.append([M(1 if at is None else at),'tbox',txt.strip()])
            else:raise SystemExit(f'unknown note {kind} in V{n} scene {i}')
        if any(y.startswith('pause') for y in s['n']):
            for it in items:
                if it[1]=='box':it[0]=M(nb-1)
            items.insert(0,[0,'fig','c2pz',{'cds':[idx[q]+1 for q in qs]}])
        for xf in spec.get('xfig',[]):
            nm,par,a_=xf;items.insert(0,[M(a_),'fig',nm,par])
        hasfig=any(it[1]=='fig' for it in items)
        short=S.SHORT.get(name,name)
        kw=[]
        if tags:kw.append("tags=T(%r,%r,%r),tagAt=-1"%tuple(tags))
        if nst>=2:kw.append('stack=True')
        for k_,v_ in spec.get('kw',{}).items():kw.append(f'{k_}={v_!r}')
        secn=name.upper();secn=secn.ljust(23) if (tags and len(secn)>12) else secn
        d=f" N({secn!r},{lab!r},{short!r},{(sub+emo)!r},\n   {say!r},\n   {items!r}"+(','+','.join(kw) if kw else '')+')'
        body.append(d+',')
    P+='\n'.join(body)+"\n {'say':[],'silent':1.1,'title':'end','type':'end'}]\nfor _s in SCENES:\n    if _s.get('type')=='norm':_s['silent']=0.8;_s['tail']=1.2\n"
    return P
if __name__=='__main__':
    ns=[int(a) for a in sys.argv[1:]] or range(1,9)
    for n in ns:
        for h in (False,True):
            open(f'parts/C11V{n}{"H" if h else ""}.py','w',encoding='utf8').write(build(n,h))
        print('wrote C11V',n)
