"""Turns the traced light passes into web files: light maps for the 3D view and graded stills for phones and fallback.
Run: python hero_grade.py <render_dir> <public/hero dir>. The weights mirror src/scenes/shared/lightMaterial.ts."""
import sys, numpy as np
from PIL import Image
src, out = sys.argv[1:3]; RANGE, DAY, LAMPDAY = 8., .8, .35; DUSK = np.array([.35,.55,1.])*.035
def film(x): x = np.maximum(x, 0); return np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0, 1)**(1/2.2)
def save(a, name, widths, q):
    im = Image.fromarray((a*255+.5).astype('uint8'))
    for w in widths: im.resize((w, round(im.height*w/im.width)), Image.LANCZOS).save(f'{out}/{name}-{w}.webp', quality=q, method=6)
for shape, widths in (('land', (1200, 2000)), ('port', (540, 1080))):
    z = np.load(f'{src}/{shape}.npz'); sun, lamp = z['sun'].astype('f'), z['lamp'].astype('f')
    for name, a in dict(dusk=sun*DUSK+lamp, day=sun*DAY+lamp*LAMPDAY, duskoff=sun*DUSK, dayoff=sun*DAY).items(): save(film(a), f'{shape}-{name}', widths, 80)
    if shape == 'land':
        for name, a in (('sun', sun), ('lamp', lamp)):
            Image.fromarray((np.sqrt(np.clip(a/RANGE, 0, 1))*255+.5).astype('uint8')).save(f'{out}/light-{name}.webp', quality=98, method=6)
