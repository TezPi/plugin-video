"""Cuts the 14 client logos out of the customer slide (script request 22/12) onto transparency.
Usage: python3 tools/cut_clients.py <slide.png>  ->  assets/clients/<id>.png (trimmed, 2x Lanczos)"""
import sys
import numpy as np
from PIL import Image

BG = np.array([246, 250, 255], float)
# id: search window on the 1611x891 slide; the logo is trimmed to its own ink inside it
BOX = {
    'luxsmile': (80, 235, 445, 345), 'plum': (460, 255, 820, 340), 'saigon': (40, 400, 480, 510), 'orion': (495, 405, 825, 510),
    'binhan': (170, 530, 335, 712), 'anphuoc': (420, 585, 810, 695), 'ducvuong': (165, 728, 345, 891), 'elite': (530, 762, 805, 880),
    'nori': (930, 232, 1205, 330), 'tcdata': (1260, 235, 1600, 325), 'nano': (912, 400, 1216, 495), 'ivy': (1325, 350, 1540, 535),
    'aipower': (920, 578, 1235, 712), 'linkrad': (1310, 575, 1555, 700),
}
im = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float)
for k, (x0, y0, x1, y1) in BOX.items():
    c = im[y0:y1, x0:x1]
    # un-composite from the flat slide colour: smallest alpha that keeps every channel in range
    d = c - BG
    a = np.max(np.where(d < 0, -d / BG, d / np.maximum(1, 255 - BG + 1e-6) * 0), axis=2)
    a = np.clip(a, 0, 1)
    a[a < 0.02] = 0
    rgb = np.where(a[..., None] > 0, (c - BG * (1 - a[..., None])) / np.maximum(a[..., None], 1e-3), 255)
    ys, xs = np.where(a > 0.08)
    t, b, l, r = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    out = np.dstack([np.clip(rgb, 0, 255), a * 255])[t:b, l:r].astype(np.uint8)
    o = Image.fromarray(out, 'RGBA')
    o = o.resize((o.width * 2, o.height * 2), Image.LANCZOS)
    o.save(f'assets/clients/{k}.png', optimize=True)
    edge = [n for n, hit in (('L', l == 0), ('T', t == 0), ('R', r == x1 - x0), ('B', b == y1 - y0)) if hit]
    print(f'{k:9s} {r - l}x{b - t}', 'TOUCHES ' + ''.join(edge) if edge else '')
