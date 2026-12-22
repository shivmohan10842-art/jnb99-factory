import fitz,re,json
from seg import SRC,cluster
from PIL import Image,ImageDraw,ImageFont
d=fitz.open(SRC)
DROP=re.compile(r'^\s*(Ex\s*\d+|Try Yourself|Practice\s*\d*|No\.\s*Question|Q\d+\s|Ans\.)',re.I)
res={};pages=[];MODE=[False];TRAP=[False]
DARK={0x263238,0x455a64,0x000000,0x37474f}
def first_span(p,r):
    dd=p.get_text('dict',clip=r)
    for b in dd['blocks']:
        if b['type']==0:
            for l in b['lines']:
                for sp in l['spans']:
                    if sp['text'].strip():return sp
    return None

f=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",20)
k=100/72
for pn in range(1,len(d)+1):
    p=d[pn-1];cl=cluster(p);pix=p.get_pixmap(dpi=100);im=Image.frombytes("RGB",(pix.width,pix.height),pix.samples).convert('RGBA')
    ov=Image.new('RGBA',im.size,(0,0,0,0));dr=ImageDraw.Draw(ov);items=[]
    for i,(ci,r) in enumerate(cl,1):
        txt=p.get_text("text",clip=r).strip()
        sp=first_span(p,r)
        isdrop=bool(DROP.match(txt)) or ('Key step' in txt and 'Answer' in txt)
        ishead=(sp is not None and (sp['flags']&16) and sp['color'] not in DARK and not isdrop)
        if 'Common Exam Traps' in txt:TRAP[0]=True
        if isdrop:MODE[0]=True
        elif ishead:MODE[0]=False
        drop=MODE[0] or TRAP[0]
        items.append({'i':i,'col':ci,'rect':[round(v,1) for v in r],'drop':drop,'txt':txt[:80].replace('\n',' ')})
        dr.rectangle([r.x1*k-30,r.y0*k,r.x1*k,r.y0*k+20],fill=(0,110,50,255) if not drop else (60,60,60,255));dr.text((r.x1*k-28,r.y0*k),str(i),fill='white',font=f)
        if drop:dr.rectangle([r.x0*k,r.y0*k,r.x1*k,r.y1*k],fill=(120,120,120,200))
        else:dr.rectangle([r.x0*k,r.y0*k,r.x1*k,r.y1*k],outline=(0,150,60,255),width=2)
    res[pn]=items;pages.append(Image.alpha_composite(im,ov).convert('RGB'))
json.dump(res,open('cls.json','w'),indent=1)
pages[0].save('/mnt/user-data/outputs/ch2_OFL_trim_preview.pdf',save_all=True,append_images=pages[1:],resolution=100)
kept=sum(1 for v in res.values() for x in v if not x['drop']);tot=sum(len(v) for v in res.values())
print(kept,tot)
for pn in (1,2):print(pn,[(x['i'],x['drop'],x['txt'][:30]) for x in res[pn]])
