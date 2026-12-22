"""Cuts assets/tey/welcome.webp into the layers TeyLive moves: head (its face wiped clean), two arms, body.
Run from mobile/: python scripts/cut-tey.py"""
from PIL import Image, ImageDraw, ImageFilter
import numpy as np, cv2

SRC, OUT = 'assets/tey/welcome.webp', 'assets/tey/live'
im = Image.open(SRC).convert('RGBA')
W, H = im.size
HEAD = [(136, 0), (W, 0), (W, 276), (440, 276), (430, 286), (420, 300), (402, 312), (378, 320), (352, 322), (330, 320.5), (300, 316.5), (258, 309.5), (235, 304), (205, 294), (185, 281), (170, 263), (163, 250), (158, 236), (137, 236)]
LEFT = [(0, 190), (134, 190), (134, 238), (155, 238), (160, 258), (168, 300), (166, 314), (202.5, 331), (203.5, 345), (198, 366), (189, 380), (181, 385), (0, 385)]
RIGHT = [(376, 334), (W, 334), (W, 500), (424, 500), (398, 405), (392, 401), (390, 385), (384.5, 360)]

def mask(poly):
    k = 4
    m = Image.new('L', (W * k, H * k), 0)
    ImageDraw.Draw(m).polygon([(x * k, y * k) for x, y in poly], fill=255)
    return m.resize((W, H), Image.LANCZOS)

def cut(m):
    a = np.array(im).astype(float)
    a[..., 3] *= np.array(m) / 255
    return Image.fromarray(a.astype('uint8'))

head, left, right = cut(mask(HEAD)), cut(mask(LEFT)), cut(mask(RIGHT))
# A little more than the head goes from what's under it, so no edge of it is left behind when it tilts.
wider = np.array(mask(HEAD).filter(ImageFilter.MaxFilter(5)))
below = np.array(left).astype(float)
below[..., 3] *= 1 - wider / 255
left = Image.fromarray(below.astype('uint8'))
rest = 255 - np.maximum.reduce([wider, *(np.array(mask(p)) for p in (LEFT, RIGHT))])
body = cut(Image.fromarray(rest.astype('uint8')))
# Under each shoulder, so a lifted arm never shows a gap.
under = Image.new('RGBA', (W, H), (0, 0, 0, 0))
d = ImageDraw.Draw(under)
for x, y, r in ((201, 354, 17), (391, 366, 17)):
    d.ellipse([x - r, y - r, x + r, y + r], fill=(196, 206, 236, 255))
under = under.filter(ImageFilter.GaussianBlur(1))
under.alpha_composite(body)
# The face goes: his eyes and mouth are drawn live.
a = np.array(head)
m = np.zeros((H, W), 'uint8')
for c, ax, t in (((254, 197), (45, 38), 8), ((351, 208), (45, 36), 8), ((300, 241), (42, 26), 4)):
    cv2.ellipse(m, c, ax, t, 0, 360, 255, -1)
rgb = cv2.inpaint(a[..., :3].copy(), m, 5, cv2.INPAINT_TELEA)
soft = cv2.GaussianBlur(rgb, (0, 0), 7)
f = cv2.GaussianBlur(m, (0, 0), 4)[..., None] / 255
a[..., :3] = (rgb * (1 - f) + soft * f).astype('uint8')
for name, pic in (('head', Image.fromarray(a)), ('arm-left', left), ('arm-right', right), ('body', under)):
    pic.save(f'{OUT}/{name}.webp', quality=88, method=6)
