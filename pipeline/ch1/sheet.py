import sys
from PIL import Image
tag,idx=sys.argv[1],[int(x) for x in sys.argv[2:]]
im=Image.new('RGB',(1920,540*((len(idx)+1)//2)))
for n,i in enumerate(idx):
    im.paste(Image.open(f'/tmp/snaps/{tag}_{i:02d}.jpg').resize((960,540)),((n%2)*960,(n//2)*540))
im.save(f'/tmp/snaps/sheet_{tag}.jpg')
