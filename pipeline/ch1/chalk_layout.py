# Chalkboard layout (2026-12-23). Python measures text with the real Handlee font so wrapping is exact.
import os
from PIL import ImageFont
_F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','fonts','Handlee-Regular.ttf')
_ft=ImageFont.truetype(_F,100)
def tw(s,sz):
    return _ft.getlength(s)*sz/100.0
def wrapw(s,sz,maxw):
    L=[];c=''
    for w in s.split(' '):
        n=(c+' '+w).strip()
        if tw(n,sz)>maxw and c:L.append(c);c=w
        else:c=n
    L.append(c);return L
MJ={}   # tex -> (vbw, vbh) in MathJax viewBox units (1000 per em); filled by engine via mj_measure
def mjdim(tex,s,maxw):
    """(w,h,eff) of a rendered equation of nominal size s (px) squeezed to maxw."""
    vw,vh=MJ.get(tex,(len(tex)*420,2400));em=s*1.08;k=em/1000.0
    if vw*k>maxw:k=maxw/vw
    return vw*k,vh*k,k*1000
def _tall(tex):
    return any(k in tex for k in ('dfrac','\\int','\\frac','sqrt','oint'))
def _dur(chars):
    return max(.6,min(2.6,chars/22.0))
def nb(s):
    return s.replace('= \u2212 ','=\u00a0\u2212\u00a0').replace(' \u2212 ','\u00a0\u2212\u00a0')
def _widow(L,sz,w):
    return len(L)>1 and tw(L[-1],sz)<0.22*w
def emit(it,x,w,y,sc,SZ=46):
    LH=int(SZ*1.35);TXT=SZ
    at_,kind=it[0],it[1];st=bool(sc.get('stack'));P=[];h=0;heart=None;wd=w
    if kind in('box','rem') and not (sc.get('_fig') or sc.get('_two')):wd=min(w,950)
    if kind=='eq':
        tex=it[2];s_=48 if st else 54;mw,mh,eff=mjdim('$'+tex if False else tex,s_,w);hh=max(72,mh+(20 if st else 40))
        P.append({'t':'math','tex':'$'+tex,'x':x,'y':y+hh/2,'s':s_,'max':w,'a':'start','c':'w','w':mw+10,'h':mh,'wt':len(tex)*.6,'eff':round(eff)});h=hh
    elif kind=='box':
        tex=it[2];mw,mh,eff=mjdim(tex,58,wd-90);hh=max(130,mh+60)
        P.append({'t':'box','x':x,'y':y,'w':wd,'h':hh,'wt':.1})
        P.append({'t':'math','tex':'$'+tex,'x':x+wd/2,'y':y+hh/2,'s':58,'max':wd-90,'a':'middle','c':'w','w':mw+10,'h':mh,'wt':len(tex)*.6,'eff':round(eff)});h=hh+24
    elif kind=='rem':
        tex=it[2];mw,mh,eff=mjdim(tex,52,wd-90);bh=max(118,mh+(44 if st else 60))
        P.append({'t':'box','x':x,'y':y,'w':wd,'h':bh,'wt':.1})
        P.append({'t':'math','tex':'$'+tex,'x':x+wd/2,'y':y+bh/2,'s':52,'max':wd-90,'a':'middle','c':'w','w':mw+10,'h':mh,'wt':len(tex)*.6,'eff':round(eff)})
        ly=y+bh+54;P.append({'t':'text','tx':'Remember this','x':x+10,'y':ly,'s':46,'c':'g','a':'start','w':tw('Remember this',46),'h':60,'wt':13})
        heart={'x':x+10+tw('Remember this',46)+48,'y':ly-4};h=bh+80
    elif kind in('tbox','trem'):
        L=wrapw(nb(it[2]),TXT,wd-90);bh=len(L)*LH+50
        P.append({'t':'box','x':x,'y':y,'w':wd,'h':bh,'wt':.1})
        for i,l in enumerate(L):P.append({'t':'text','tx':l,'x':x+wd/2,'y':y+25+LH*i+int(SZ*1.0),'s':TXT,'c':'w','a':'middle','w':tw(l,TXT),'h':LH,'wt':len(l)})
        h=bh+24
        if kind=='trem':
            ly=y+bh+54;P.append({'t':'text','tx':'Remember this','x':x+10,'y':ly,'s':46,'c':'g','a':'start','w':tw('Remember this',46),'h':60,'wt':13})
            heart={'x':x+10+tw('Remember this',46)+48,'y':ly-4};h=bh+80
    elif kind=='bul':
        L=wrapw(nb(it[2]),TXT,w-44)
        if _widow(L,TXT,w-44):sc['_widow']=True
        for i,l in enumerate(L):
            if i==0:P.append({'t':'dot','x':x+10,'y':y+LH*i+int(SZ*.65),'wt':.1})
            P.append({'t':'text','tx':l,'x':x+44,'y':y+LH*i+int(SZ*1.0),'s':TXT,'c':'w','a':'start','w':tw(l,TXT),'h':LH,'wt':len(l)})
        h=len(L)*LH+int(SZ*.5)
    elif kind=='def':
        lab=it[3] if len(it)>3 else 'DEFINITION';y=y+16
        P.append({'t':'text','tx':lab,'x':x,'y':y+46,'s':44,'c':'b','a':'start','w':tw(lab,44),'h':58,'wt':len(lab)})
        L=wrapw(nb(it[2]),TXT,w)
        if _widow(L,TXT,w):sc['_widow']=True
        for i,l in enumerate(L):P.append({'t':'text','tx':l,'x':x,'y':y+58+LH*i+int(SZ*1.0),'s':TXT,'c':'w','a':'start','w':tw(l,TXT),'h':LH,'wt':len(l)})
        h=16+58+len(L)*LH+26
    elif kind=='rec':
        P.append({'t':'text','tx':it[2],'x':x,'y':y+50,'s':54,'c':'w','a':'start','w':tw(it[2],54),'h':70,'wt':len(it[2])});h=90
    elif kind=='note':
        P.append({'t':'text','tx':it[2],'x':x,'y':y+44,'s':44,'c':'d','a':'start','w':tw(it[2],44),'h':58,'wt':len(it[2])});h=64
    else:raise Exception('kind '+kind)
    nonbox=[p for p in P if p['t']!='box'];tot=_dur(sum(p['wt'] for p in nonbox));wsum=sum(p['wt'] for p in nonbox) or 1;o=0.0
    for p in P:
        if p['t']=='box':p['o']=0.0;p['d']=.7;o=.35
        else:
            d=max(.15,tot*p['wt']/wsum);p['o']=round(o,3);p['d']=round(d,3);o+=d
    out={'at':at_,'k':kind,'parts':P}
    if heart:heart['o']=round(o+.1,3);out['heart']=heart
    return out,h
def layout_chalk(sc):
    items=sc['items'];hasfig=any(i[1]=='fig' for i in items);Y0=285;YB=955;warn=[]
    figs=[{'at':it[0],'k':'fig','f':it[2],'p':it[3] if len(it)>3 else {}} for it in items if it[1]=='fig']
    rest=[i for i in items if i[1]!='fig']
    sc['_fig']=hasfig
    def fit_fig(SZ):
        out=list(figs)
        bl=[i for i in rest if i[1]=='def' and not (len(i)>4 and i[4]=='R')];rc=[i for i in rest if i not in bl];ybot=YB
        for it in bl:
            d,h=emit(it,80,880,0,sc,SZ);y=ybot-h;d,h=emit(it,80,880,y,sc,SZ);out.append(d);ybot=y-14
        cur=Y0
        for it in rc:
            d,h=emit(it,1030,800,cur,sc,SZ);out.append(d);cur+=h
        return out,cur<=YB+1,cur
    if hasfig and any(i[1]=='fig' and len(i)>3 and i[3].get('R') for i in items):
        sc['_rightfig']=True
        for SZ in (50,46):
            res=[];cur=Y0;ry=sc.get('rem_y')
            for it in rest:
                if ry and it[1]=='rem':
                    d,h=emit(it,1030,800,ry,sc,SZ);res.append(d);continue
                d,h=emit(it,80,880,cur,sc,SZ);res.append(d);cur+=h
            if cur<=YB+1:return figs+res,warn
        warn.append(('overflow left',cur));return figs+res,warn
    if hasfig:
        for SZ in (50,46):
            out,ok,cur=fit_fig(SZ)
            if ok:return out,warn
        warn.append(('overflow right',cur));return out,warn
    def flow(cols,SZ):
        res=[];ci=0;cur=Y0;ok=True;tot=0
        for it in rest:
            x,w=cols[ci];d,h=emit(it,x,w,cur,sc,SZ)
            if cur+h>YB+1:
                if ci+1<len(cols):
                    ci+=1;cur=Y0;x,w=cols[ci];d,h=emit(it,x,w,cur,sc,SZ)
                    if cur+h>YB+1:ok=False
                else:ok=False
            res.append(d);cur+=h
        return res,ok,cur
    sc['_two']=False
    for SZ in (68,60,54,50,46):
        sc['_widow']=False
        res,ok,cur=flow([(120,1500)],SZ)
        if ok and (SZ==46 or (cur-Y0<=600 and not sc['_widow'])):return res,warn
    sc['_two']=True
    for SZ in (50,46):
        res,ok,cur=flow([(80,880),(1010,830)],SZ)
        if ok:return res,warn
    warn.append(('overflow',cur));return res,warn
