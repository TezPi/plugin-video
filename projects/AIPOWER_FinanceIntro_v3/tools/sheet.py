# contact sheet of PNG stills: python3 tools/sheet.py out/stills out/sheet.jpg [cols]
import sys, glob, os
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]
cols = int(sys.argv[3]) if len(sys.argv) > 3 else 3
fs = sorted(glob.glob(os.path.join(d, '*.png')))
ims = [Image.open(f).convert('RGB') for f in fs]
w, h = 640, 360
rows = (len(ims) + cols - 1) // cols
sheet = Image.new('RGB', (w * cols, h * rows), 'black')
dr = ImageDraw.Draw(sheet)
for i, (f, im) in enumerate(zip(fs, ims)):
    x, y = (i % cols) * w, (i // cols) * h
    sheet.paste(im.resize((w, h)), (x, y))
    dr.rectangle([x, y, x + 70, y + 18], fill='black'); dr.text((x + 4, y + 3), os.path.basename(f)[1:-4], fill='yellow')
sheet.save(out, quality=85)
