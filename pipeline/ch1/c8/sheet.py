import sys,glob
from PIL import Image
part=sys.argv[1];idx=[int(x) for x in sys.argv[2:]] if len(sys.argv)>2 else None
fs=sorted(glob.glob(f'out/{part}_s*.jpg'))
if idx is not None:fs=[f for f in fs if int(f[-6:-4]) in idx]
for n in range(0,len(fs),4):
    ch=fs[n:n+4];W,H=960,540;im=Image.new('RGB',(W*2,H*2))
    for i,f in enumerate(ch):im.paste(Image.open(f).resize((W,H)),((i%2)*W,(i//2)*H))
    im.save(f'/tmp/sheet_{part}_{n//4}.jpg',quality=85);print('/tmp/sheet_'+part+'_'+str(n//4)+'.jpg',[f[-6:-4] for f in ch])
