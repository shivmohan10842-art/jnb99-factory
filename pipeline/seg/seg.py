import fitz,sys,json
from PIL import Image,ImageDraw,ImageFont
SRC="/mnt/user-data/uploads/Akjee/16_Electrostatic Potential and Capacitance/16 EPC OFL.pdf"
COLS=[(20,288),(290,558),(560,826)]
def blocks(page):
    rs=[]
    for b in page.get_text("blocks"):
        r=fitz.Rect(b[:4]);rs.append(r)
    for d in page.get_drawings():
        r=d['rect']
        if r.width<3 and r.height<3: continue
        rs.append(fitz.Rect(r))
    for im in page.get_image_info():rs.append(fitz.Rect(im['bbox']))
    return [r for r in rs if 28<r.y0 and r.y1<566 and r.width<300]
def cluster(page,gap=7):
    out=[]
    rs=blocks(page)
    for ci,(x0,x1) in enumerate(COLS):
        col=sorted([r for r in rs if x0<=(r.x0+r.x1)/2<x1],key=lambda r:r.y0)
        cl=[]
        for r in col:
            if cl and r.y0<=cl[-1].y1+gap:cl[-1]|=r
            else:cl.append(fitz.Rect(r))
        out+= [(ci,c) for c in cl if c.height>6]
    return out
if __name__=="__main__":
    d=fitz.open(SRC)
    for pn in map(int,sys.argv[1:]):
        p=d[pn-1];cl=cluster(p);pix=p.get_pixmap(dpi=110);im=Image.frombytes("RGB",(pix.width,pix.height),pix.samples);dr=ImageDraw.Draw(im);k=110/72
        f=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",22)
        for i,(ci,r) in enumerate(cl,1):
            dr.rectangle([r.x0*k,r.y0*k,r.x1*k,r.y1*k],outline=(230,0,0),width=2);dr.rectangle([r.x1*k-34,r.y0*k-2,r.x1*k,r.y0*k+24],fill=(230,0,0));dr.text((r.x1*k-31,r.y0*k-1),str(i),fill='white',font=f)
        im.save(f"/tmp/seg/p{pn}.png");print(pn,len(cl))
