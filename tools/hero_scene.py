"""AAKANKSHA hero salon. Models the room, path-traces its light and exports light geometry for the browser.
Run: python hero_scene.py <polyhaven_dir> <out_dir> <preview|final|export> [land|port]   (needs `pip install bpy==5.3.1 pillow`)
Textures, sky and small props: Poly Haven (CC0). Room and furniture: modelled here."""
import bpy, sys, math, json, random, os
import numpy as np
from mathutils import Vector
PH, OUT, MODE = sys.argv[1:4]
SHOT = sys.argv[4] if len(sys.argv) > 4 else 'land'
random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; C = bpy.context
LAMPS = []

def mat(name, color=(.8,.8,.8), rough=.5, tex=None, scale=1., metal=0., bump=.4, tint=None, sheen=0., coat=0., emit=None, trans=0.):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    b.inputs['Sheen Weight'].default_value = sheen; b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .08
    m.diffuse_color = (*color, 1)
    if tex:
        co = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (scale,)*3
        nt.links.new(co.outputs['UV'], mp.inputs[0])
        def img(suf, cs):
            n = nt.nodes.new('ShaderNodeTexImage'); n.image = bpy.data.images.load(f'{PH}/{tex}_{suf}.jpg'); n.image.colorspace_settings.name = cs
            nt.links.new(mp.outputs[0], n.inputs[0]); return n
        d = img('d', 'sRGB')
        if tint:
            mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1
            nt.links.new(d.outputs[0], mx.inputs[6]); mx.inputs[7].default_value = (*tint, 1); nt.links.new(mx.outputs[2], b.inputs['Base Color'])
        else: nt.links.new(d.outputs[0], b.inputs['Base Color'])
        nm = nt.nodes.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = bump
        nt.links.new(img('n', 'Non-Color').outputs[0], nm.inputs['Color']); nt.links.new(nm.outputs[0], b.inputs['Normal'])
    if emit:
        b.inputs['Emission Color'].default_value = (*emit[0], 1); b.inputs['Emission Strength'].default_value = emit[1]; LAMPS.append((b, emit[1]))
    if trans:
        t = nt.nodes.new('ShaderNodeBsdfTranslucent'); t.inputs[0].default_value = (*color, 1); mx = nt.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value = trans
        nt.links.new(b.outputs[0], mx.inputs[1]); nt.links.new(t.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], nt.nodes['Material Output'].inputs[0])
    return m

def _bump(nt, b, src, strength, dist=.004):
    bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = strength; bp.inputs['Distance'].default_value = dist
    nt.links.new(src, bp.inputs['Height']); nt.links.new(bp.outputs[0], b.inputs['Normal'])
def _noise(nt, scale, detail=6, dist=0., vec=None):
    n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail; n.inputs['Distortion'].default_value = dist
    if vec: nt.links.new(vec, n.inputs['Vector'])
    return n
def _ramp(nt, src, stops):
    c = nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(src, c.inputs[0]); e = c.color_ramp.elements
    while len(e) < len(stops): e.new(.5)
    for el, (pos, col) in zip(e, stops): el.position = pos; el.color = (*col, 1)
    return c
def cloth(name, color, scale, bump, sheen=0., var=.12):
    m = mat(name, color, .95, sheen=sheen); nt = m.node_tree; b = nt.nodes['Principled BSDF']; co = nt.nodes.new('ShaderNodeTexCoord')
    n = _noise(nt, scale, 4, .6, co.outputs['Object']); lo, hi = [tuple(c*k for c in color) for k in (1-var*1.6, 1+var*.6)]
    nt.links.new(_ramp(nt, _noise(nt, scale*.35, 3, 0, co.outputs['Object']).outputs[0], [(.35, lo), (.65, hi)]).outputs[0], b.inputs['Base Color']); _bump(nt, b, n.outputs[0], bump, .012 if scale > 40 else .02); return m
def stone(name, base, vein, rough, scale, bands=False):
    m = mat(name, base, rough); nt = m.node_tree; b = nt.nodes['Principled BSDF']; co = nt.nodes.new('ShaderNodeTexCoord'); src = co.outputs['UV']
    mix = lambda a, c, t: tuple(x*(1-t)+y*t for x, y in zip(a, c))
    if bands:
        mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (.5, 7, 1); nt.links.new(src, mp.inputs[0]); n = _noise(nt, scale*2, 8, .4, mp.outputs[0])
        nt.links.new(_ramp(nt, n.outputs[0], [(.32, vein), (.5, mix(base, vein, .25)), (.7, base)]).outputs[0], b.inputs['Base Color'])
    else:
        n = _noise(nt, scale, 9, 1.6, src); a = nt.nodes.new('ShaderNodeMath'); a.operation = 'SUBTRACT'; a.inputs[1].default_value = .5; nt.links.new(n.outputs[0], a.inputs[0])
        ab = nt.nodes.new('ShaderNodeMath'); ab.operation = 'ABSOLUTE'; nt.links.new(a.outputs[0], ab.inputs[0])
        v = _ramp(nt, ab.outputs[0], [(0., mix(base, vein, .85)), (.012, mix(base, vein, .35)), (.075, base)])
        cl = _ramp(nt, _noise(nt, scale*1.7, 5, .5, src).outputs[0], [(.3, tuple(c*.86 for c in base)), (.7, tuple(min(1, c*1.06) for c in base))])
        mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'DARKEN'; mx.inputs[0].default_value = 1
        nt.links.new(v.outputs[0], mx.inputs[6]); nt.links.new(cl.outputs[0], mx.inputs[7]); nt.links.new(mx.outputs[2], b.inputs['Base Color'])
    return m

M = dict(
 marble=stone('marble', (.80,.745,.67), (.50,.42,.34), .10, .55),
 walnut=mat('walnut', (.16,.085,.045), .42, 'black_walnut_veneer_01', .7, bump=.25, tint=(.62,.50,.42)),
 plaster=cloth('plaster', (.80,.735,.645), 9, .10, var=.05),
 ceil=mat('ceiling', (.74,.68,.60), .9),
 boucle=cloth('boucle', (.76,.70,.60), 95, .55, sheen=.3),
 velvet=cloth('umber', (.23,.115,.06), 130, .3, sheen=.6),
 traver=stone('travertine', (.66,.55,.42), (.50,.39,.28), .42, 1.6, bands=True),
 dark=stone('darkstone', (.03,.026,.023), (.16,.13,.10), .14, 1.2),
 brass=mat('brass', (.62,.43,.20), .26, metal=1.),
 bronze=mat('bronze', (.05,.04,.033), .42, metal=.6),
 rug=cloth('rug', (.60,.53,.44), 60, .8, var=.10),
 linen=mat('linen', (.86,.80,.70), .9, trans=.55),
 opal=mat('opal', (.95,.88,.76), .3, emit=((1.,.70,.42), 14.)),
 shade=mat('shade', (.95,.86,.72), .8, emit=((1.,.66,.38), 8.)),
 cove=mat('cove', (1,1,1), .8, emit=((1.,.66,.38), 15.)),
 book=mat('book', (.42,.34,.26), .7), book2=mat('book2', (.10,.075,.06), .6),
)

def add(o, m=None, smooth=False, bevel=0, seg=3, sub=0, uv=True):
    if o.name not in S.collection.objects: S.collection.objects.link(o)
    if m: o.data.materials.clear(); o.data.materials.append(M[m])
    if bevel: b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = .6
    if sub: s = o.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = sub
    C.view_layer.objects.active = o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True)
    if o.type == 'CURVE' or o.modifiers: bpy.ops.object.convert(target='MESH'); o = C.object
    if smooth: bpy.ops.object.shade_smooth_by_angle(angle=.7)
    if uv: box_uv(o)
    return o
def box_uv(o):
    me = o.data; u = me.uv_layers.active or me.uv_layers.new(); off = random.random()*7
    for p in me.polygons:
        n = p.normal; a = max(range(3), key=lambda i: abs(n[i]))
        for li in p.loop_indices:
            v = me.vertices[me.loops[li].vertex_index].co
            u.data[li].uv = [(v.y, v.z), (v.x, v.z), (v.x, v.y)][a] if a < 2 else (v.x+off, v.y)
def mesh(name, vs, fs):
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.update(); return bpy.data.objects.new(name, me)
def box(name, c, s, m, bevel=.006, **k):
    x,y,z = c; a,b,d = (i/2 for i in s)
    vs = [(x+i*a, y+j*b, z+l*d) for i in (-1,1) for j in (-1,1) for l in (-1,1)]
    return add(mesh(name, vs, [(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]), m, bevel=bevel, **k)
def poly(name, pts, z0, z1, m, holes=(), **k):
    """Flat outline with holes, extruded from z0 to z1."""
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
    for ring in (pts, *holes):
        sp = cu.splines.new('POLY'); sp.points.add(len(ring)-1); sp.use_cyclic_u = True
        for p, q in zip(sp.points, ring): p.co = (*q, 0, 1)
    cu.extrude = (z1-z0)/2; o = bpy.data.objects.new(name, cu); o.location.z = (z0+z1)/2; S.collection.objects.link(o)
    C.view_layer.objects.active = o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True)
    bpy.ops.object.convert(target='MESH'); bpy.ops.object.transform_apply(); return C.object if not m else add(C.object, m, **k)
def sector(cx, cy, r0, r1, a0, a1, n=28, round_=.0):
    A = [a0+(a1-a0)*i/n for i in range(n+1)]
    return [(cx+r1*math.cos(a), cy+r1*math.sin(a)) for a in A] + [(cx+r0*math.cos(a), cy+r0*math.sin(a)) for a in reversed(A)]
def circ(cx, cy, r, n=48): return [(cx+r*math.cos(2*math.pi*i/n), cy+r*math.sin(2*math.pi*i/n)) for i in range(n)]
def arch(c, w, h, base=0., n=20):
    r = w/2; return [(c-r, base), (c+r, base)] + [(c+r*math.cos(math.pi*i/n), h-r+r*math.sin(math.pi*i/n)) for i in range(n+1)]
def cyl(name, x, y, z0, z1, r, m, n=48, bevel=.01, **k): return poly(name, circ(x,y,r,n), z0, z1, m, bevel=bevel, smooth=True, **k)
def ball(name, c, r, m):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=24, radius=r, location=c); bpy.ops.object.transform_apply(); return add(C.object, m, smooth=True)

X0, X1, Y0, Y1, H = -3.6, 4.6, -5.5, 8.6, 4.5
# Floor: 1.8 m honed slabs with fine open joints over a dark bed
box('bed', (0, 1.5, -.06), (20, 26, .08), 'dark', 0)
t = 1.8
for i in range(-3, 4):
    for j in range(-4, 8):
        o = box('slab', (i*t+.4, j*t, -.01), (t-.005, t-.005, .02), 'marble', 0)
        a = random.choice([0, 1, 2, 3])*math.pi/2; dx, dy = random.random()*9, random.random()*9
        for l in o.data.uv_layers.active.data: x, y = l.uv; l.uv = (x*math.cos(a)-y*math.sin(a)+dx, x*math.sin(a)+y*math.cos(a)+dy)
# Left wall: fluted walnut
rv, rf, r, st = [], [], .055, .125; k = 0; y = Y0
while y < Y1:
    b = len(rv); n = 7
    for i in range(n+1):
        a = math.pi*i/n
        rv += [(X0+r*math.sin(a), y+st/2-r*math.cos(a), .12), (X0+r*math.sin(a), y+st/2-r*math.cos(a), H)]
    for i in range(n): rf.append((b+2*i, b+2*i+2, b+2*i+3, b+2*i+1))
    y += st
add(mesh('flutes', rv, rf), 'walnut', smooth=True)
box('left wall', (X0-.1, 1.5, H/2), (.2, 15, H), 'walnut', 0); box('plinth', (X0+.02, 1.5, .06), (.12, 14.4, .12), 'brass', .004)
# Back wall with a great arch into a second, light-filled room
def wall_xz(o, y): # polygon drawn in x/z, stood upright at y
    for v in o.data.vertices: v.co = (v.co.x, y+v.co.z, v.co.y)
    o.data.update(); return o
def wall_yz(o, x):
    for v in o.data.vertices: v.co = (x+v.co.z, v.co.x, v.co.y)
    o.data.update(); return o
rect = [(X0-1, -.05), (X1+1, -.05), (X1+1, H+.5), (X0-1, H+.5)]
w = wall_xz(poly('back wall', rect, 0, .5, None, holes=[arch(.55, 2.7, 3.55, 0.0, 32)]), Y1); add(w, 'plaster')
ring_o, ring_i = arch(.55, 2.94, 3.67, 0, 40), arch(.55, 2.7, 3.55, 0, 40)
add(wall_xz(poly('arch reveal', ring_o, 0, .03, None, holes=[ring_i]), Y1-.03), 'traver')
box('far wall', (0.5, 14.2, 2.4), (9, .2, 5), 'plaster', 0); box('far left', (-3.2, 11.5, 2.4), (.2, 6, 5), 'plaster', 0); box('far ceil', (.5, 11.6, 4.6), (9, 6, .1), 'ceil', 0)
# Curved stair beyond the arch
for i in range(13):
    a = math.pi*1.02-.105*i; poly('step', sector(2.7, 13.1, 1.25, 2.75, a-.13, a, 6), .17*i, .17*(i+1), 'traver', bevel=.012)
# Right wall: four tall arched windows
cs = [-3.6, -.4, 2.8, 6.0]; ww, wh = 2.0, 3.95
w = wall_yz(poly('window wall', [(Y0-1,-.05),(Y1+.5,-.05),(Y1+.5,H+.5),(Y0-1,H+.5)], 0, .5, None, holes=[arch(c, ww, wh, .04, 28) for c in cs]), X1); add(w, 'plaster')
for c in cs:
    add(wall_yz(poly('frame', arch(c, ww, wh, .04, 28), 0, .06, None, holes=[arch(c, ww-.12, wh-.06, .1, 28)]), X1+.28), 'bronze')
    for dy in (-.32, .32): box('mullion', (X1+.31, c+dy, 1.95), (.045, .035, 3.75), 'bronze', 0)
    for z in (.95, 2.85): box('bar', (X1+.31, c, z), (.045, 1.9, .035), 'bronze', 0)
# Linen panels between the windows
for c0, w in ((-2.0,.95), (1.2,.95), (4.4,.95), (7.75,.8)):
    n, vs, fs = 90, [], []
    for i in range(n+1):
        u = i/n; yy = c0+(u-.5)*w; xx = X1-.2+.055*math.sin(u*w*44)+.02*math.sin(u*31+c0)
        vs += [(xx, yy, .02), (xx+.012*math.sin(u*17), yy, 2.2), (xx, yy, H-.18)]
    for i in range(n): b = 3*i; fs += [(b, b+3, b+4, b+1), (b+1, b+4, b+5, b+2)]
    add(mesh('linen', vs, fs), 'linen', smooth=True)
box('rail', (X1-.2, 1.5, H-.2), (.05, 14, .05), 'bronze', 0)
# Ceiling: shallow tray with concealed light
box('ceiling', (.5, 1.5, H+.22), (9.4, 15, .1), 'ceil', 0)
poly('tray', [(X0-.2,Y0),(X1+.3,Y0),(X1+.3,Y1+.1),(X0-.2,Y1+.1)], H-.06, H+.04, 'ceil', holes=[[(X0+1.5,Y0+1.2),(X1-1.4,Y0+1.2),(X1-1.4,Y1-1.5),(X0+1.5,Y1-1.5)]])
for a, b in (((X0+1.38, 1.4), (.05, 11.2)), ((X1-1.28, 1.4), (.05, 11.2))): box('cove', (a[0], a[1], H+.08), (b[0], b[1], .02), 'cove', 0)
box('behind', (.5, Y0-.1, 2.2), (9.4, .2, 5), 'plaster', 0)
# Rug, sofa, chairs, tables
poly('rug', sector(1.15, 4.0, 0, 2.55, 0, 2*math.pi*.9999, 80)[:81], .0, .028, 'rug', bevel=.012)
sx, sy = 1.0, 3.45
def seat(name, cx, cy, r0, r1, a0, a1, z0, z1, m, bv, n=26):
    return poly(name, sector(cx, cy, r0, r1, a0, a1, n), z0, z1, m, bevel=bv, seg=6, smooth=True)
A0, A1 = math.radians(18), math.radians(150)
seat('sofa base', sx, sy, 1.62, 2.62, A0, A1, .07, .30, 'boucle', .05)
for i in range(3):
    d = (A1-A0)/3; seat('sofa cushion', sx, sy, 1.56, 2.42, A0+d*i+.006, A0+d*(i+1)-.006, .30, .49, 'boucle', .075, 12)
seat('sofa back', sx, sy, 2.36, 2.68, A0-.02, A1+.02, .10, .86, 'boucle', .13)
for a, cm in ((.62,'velvet'), (2.25,'velvet'), (1.98,'boucle')):
    bpy.ops.mesh.primitive_cube_add(size=1); o = C.object; o.scale = (.50,.17,.42); bpy.ops.object.transform_apply()
    for v in o.data.vertices: pass
    s = o.modifiers.new('s','SUBSURF'); s.subdivision_type='CATMULL_CLARK'; s.levels=s.render_levels=3; bpy.ops.object.convert(target='MESH')
    for v in o.data.vertices: v.co.x += .10*math.copysign(abs(v.co.x*4)**2, v.co.x)*abs(v.co.z*4)*.6; v.co.z += .08*math.copysign(abs(v.co.z*4)**2, v.co.z)*abs(v.co.x*3)*.6
    o.rotation_euler = (-.30, .06, a-math.pi/2); o.location = (sx+2.2*math.cos(a), sy+2.2*math.sin(a), .70); bpy.ops.object.transform_apply(); add(o, cm, smooth=True)
def chair(cx, cy, ang, m):
    cyl('chair foot', cx, cy, .0, .05, .30, 'bronze'); poly('chair seat', circ(cx, cy, .43), .05, .44, m, bevel=.09, seg=6, smooth=True)
    seat('chair back', cx, cy, .37, .53, ang-1.6, ang+1.6, .12, .70, m, .075, 26)
chair(-1.02, 3.55, math.radians(172), 'velvet'); chair(-.35, 2.15, math.radians(222), 'velvet')
cyl('table base', .95, 3.55, .028, .30, .34, 'traver', bevel=.02); cyl('table top', .95, 3.55, .30, .40, .74, 'traver', 72, .035, seg=5)
cyl('low table', 1.75, 3.0, .028, .27, .36, 'dark', 64, .02)
box('book a', (1.18, 3.32, .42), (.36, .27, .04), 'book', .004); box('book b', (1.17, 3.33, .455), (.30, .23, .03), 'book2', .004)
cyl('bowl', 1.75, 3.0, .27, .33, .13, 'brass', 48, .02)
# Floor lamp by the flutes, opal pendants
cyl('lamp foot', 2.95, 7.35, 0, .035, .19, 'brass'); cyl('lamp stem', 2.95, 7.35, .03, 1.62, .013, 'brass', 16, 0)
bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=.30, radius2=.17, depth=.34, end_fill_type='NOTHING', location=(2.95,7.35,1.62)); bpy.ops.object.transform_apply(); C.object.name='lamp shade'; add(C.object,'shade',smooth=True)
for px, py, z, rr in ((.55,3.7,2.72,.21), (1.12,4.05,3.05,.15), (.98,3.35,2.38,.12)):
    ball('opal globe', (px,py,z), rr, 'opal'); cyl('cord', px, py, z+rr-.01, H+.17, .006, 'brass', 8, 0); cyl('cap', px, py, z+rr-.015, z+rr+.03, .035, 'brass', 24, .004)
# Pedestal and sculpture in the arch, branches on the table
def prop(n, loc, s, rot=0., m=None):
    pre = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f'{PH}/{n}/{n}.gltf'); new = [o for o in bpy.data.objects if o not in pre and o.type=='MESH']
    bpy.ops.object.select_all(action='DESELECT')
    for o in new: o.select_set(True)
    C.view_layer.objects.active = new[0]
    if len(new) > 1: bpy.ops.object.join()
    o = C.object; o.parent = None; bpy.ops.object.transform_apply(); mn = min(v.co.z for v in o.data.vertices)
    cx = sum(v.co.x for v in o.data.vertices)/len(o.data.vertices); cy = sum(v.co.y for v in o.data.vertices)/len(o.data.vertices)
    for v in o.data.vertices: v.co = ((v.co.x-cx)*s, (v.co.y-cy)*s, (v.co.z-mn)*s)
    o.rotation_mode='XYZ'; o.rotation_euler=(0,0,rot); o.location = loc; bpy.ops.object.transform_apply(); o.name = 'prop '+n
    if m: o.data.materials.clear(); o.data.materials.append(M[m])
    print('prop', n, [round(d,2) for d in o.dimensions], len(o.data.vertices)); return o
cyl('pedestal', -.1, 9.7, 0, 1.0, .24, 'traver', 64, .01); prop('marble_bust_01', (-.1,9.7,1.0), 1.5, math.radians(20))
cyl('vase', .72, 3.72, .40, .70, .085, 'dark', 48, .03)
plant = prop('potted_plant_01', (-2.75, 7.7, 0), 1.75)
print('plant mats', [m.name for m in plant.data.materials])
for i, m_ in enumerate(plant.data.materials):
    if not any(w in m_.name.lower() for w in ('leaf', 'leaves', 'plant', 'stem', 'soil', 'dirt')) or 'pot' in m_.name.lower().replace('potted', ''): plant.data.materials[i] = M['dark']
# Terrace and planting outside the windows; the browser gets one flat backdrop there instead
box('garden terrace', (X1+4.4, 3, -.1), (7.6, 26, .1), 'traver', 0); box('garden wall', (X1+8, 3, .9), (.3, 30, 1.9), 'plaster', 0)
for i in range(13):
    g = plant.copy(); g.name = f'garden plant {i}'; S.collection.objects.link(g); k_ = random.uniform(1.0, 1.75); g.scale = (k_*1.25, k_*1.25, k_); g.location = (X1+random.uniform(5.2, 7.2)+2.75*k_*1.25, -4+i*1.35-7.7*k_*1.25+random.uniform(-.3,.3), -.55*k_)
bd = box('backdrop', (X1+2.2, 3, 2.4), (.02, 30, 9), 'plaster', 0); bd.hide_render = True
# olive-like branch arrangement, grown procedurally
def twig(p, d, L, r, depth, out):
    q = p; pts = [(p, r)]
    for i in range(5): d = (d+Vector((random.uniform(-.22,.22), random.uniform(-.22,.22), random.uniform(-.05,.16)))).normalized(); q = q+d*L/5; pts.append((q, r*(1-.16*(i+1))))
    out.append(pts)
    if depth:
        for i in (2,3,4,5): twig(pts[i][0], (d+Vector((random.uniform(-1,1),random.uniform(-1,1),random.uniform(0,.7)))).normalized(), L*.45, r*.5, depth-1, out)
tw = []; [twig(Vector((.72,3.72,.66)), Vector((math.cos(a)*.42, math.sin(a)*.42, 1)).normalized(), .75, .006, 1, tw) for a in (.4,1.9,3.1,4.6,5.5)]
cu = bpy.data.curves.new('branches','CURVE'); cu.dimensions='3D'; cu.bevel_depth=1; cu.bevel_resolution=0
for pts in tw:
    sp = cu.splines.new('POLY'); sp.points.add(len(pts)-1)
    for p,(q,r_) in zip(sp.points, pts): p.co=(*q,1); p.radius=r_
add(bpy.data.objects.new('branches', cu), 'bronze')
lv, lf = [], []
for pts in tw[1:]:
    for q, _ in pts[2:]:
        for _k in range(2):
            d = Vector((random.uniform(-1,1), random.uniform(-1,1), random.uniform(-.3,.9))).normalized(); s = d.cross(Vector((0,0,1))).normalized()*.011; L = random.uniform(.045,.075); b = len(lv)
            lv += [tuple(q), tuple(q+d*L*.5+s), tuple(q+d*L), tuple(q+d*L*.5-s)]; lf.append((b,b+1,b+2,b+3))
M['leaf'] = mat('leaf', (.20,.19,.11), .6, trans=.3); add(mesh('leaves', lv, lf), 'leaf')

# Camera (kept level so verticals stay true)
SH = dict(land=((-1.55,-3.3,1.42), (.18,6,1.62), 20.5, (2048,1152)), port=((-.55,-3.4,1.42), (.42,6,1.50), 23., (1080,1920)))
loc, tgt, lens, res = SH[SHOT]
cam = bpy.data.cameras.new('cam'); co = bpy.data.objects.new('cam', cam); S.collection.objects.link(co); S.camera = co
co.location = loc; d = Vector(tgt)-Vector(loc); d.z = 0; co.rotation_euler = d.to_track_quat('-Z','Y').to_euler(); cam.lens = lens; cam.sensor_fit = 'HORIZONTAL' if SHOT=='land' else 'VERTICAL'
cam.shift_y = -.11 if SHOT=='port' else 0.0
yup = lambda v: [round(v[0],5), round(v[2],5), round(-v[1],5)]
if SHOT == 'land':
    vf = 2*math.atan(18/lens*res[1]/res[0]); json.dump(dict(pos=yup(loc), target=yup((tgt[0],tgt[1],loc[2])), fov=math.degrees(vf), aspect=res[0]/res[1]), open(f'{OUT}/camera.json','w'))

if MODE == 'export':
    bpy.data.objects.remove(co)
    groups = {}
    drop = {'bed','behind','far ceil'}; [bpy.data.objects.remove(o) for o in list(S.objects) if o.name.startswith('garden')]
    for o in [o for o in S.objects if o.type=='MESH']:
        base = o.name.split('.')[0]
        if base in drop: bpy.data.objects.remove(o); continue
        nv = len(o.data.polygons)
        if base.startswith('prop') or base in ('sofa cushion','sofa base','sofa back','chair seat','chair back') or nv > 2500:
            dm = o.modifiers.new('d','DECIMATE'); dm.ratio = min(1, max(.06, (2600 if base.startswith('prop') else 1500)/max(nv*2,1)))
        g = 'lampgeo' if base in ('lamp foot','lamp stem') else 'globes' if base=='opal globe' else 'pendant' if base in ('cord','cap') else o.data.materials[0].name
        groups.setdefault(g, []).append(o)
    for g, os_ in groups.items():
        for o in os_:
            C.view_layer.objects.active = o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.ops.object.convert(target='MESH')
        bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in os_]; C.view_layer.objects.active = os_[0]
        if len(os_)>1: bpy.ops.object.join()
        o = C.object; o.name = g; key = 'opal' if g=='globes' else 'brass' if g in ('lampgeo','pendant') else g
        m2 = bpy.data.materials.new('w '+g); src = next((m for m in M.values() if m.name==key), None)
        m2.use_nodes = True; b = m2.node_tree.nodes['Principled BSDF']
        if src: s = src.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = s.inputs['Base Color'].default_value; b.inputs['Roughness'].default_value = s.inputs['Roughness'].default_value; b.inputs['Metallic'].default_value = s.inputs['Metallic'].default_value
        else: b.inputs['Base Color'].default_value = (.35,.30,.24,1)
        b.inputs['Emission Strength'].default_value = 0
        m2.use_backface_culling = False; o.data.materials.clear(); o.data.materials.append(m2)
        while o.data.uv_layers: o.data.uv_layers.remove(o.data.uv_layers[0])
    print('tris', sum(sum(len(p.vertices)-2 for p in o.data.polygons) for o in S.objects if o.type=='MESH'), 'meshes', len(S.objects))
    bpy.ops.export_scene.gltf(filepath=f'{OUT}/salon.glb', export_format='GLB', export_yup=True, export_texcoords=False, export_animations=False)
    sys.exit(0)

# Light
sun = bpy.data.lights.new('sun','SUN'); sun.energy = 11; sun.angle = .012; sun.color = (1.,.80,.58); so = bpy.data.objects.new('sun', sun); S.collection.objects.link(so)
so.rotation_euler = Vector((-1., .34, -.62)).to_track_quat('-Z','Y').to_euler()
fs_ = bpy.data.lights.new('far','AREA'); fs_.energy = 260; fs_.size = 2.4; fs_.color=(1.,.86,.68); fo = bpy.data.objects.new('far', fs_); S.collection.objects.link(fo); fo.location=(4.2,11.6,3.2); fo.rotation_euler=(Vector((-1,-.05,-.5))).to_track_quat('-Z','Y').to_euler()
W = bpy.data.worlds.new('w'); S.world = W; W.use_nodes = True; nt = W.node_tree; bg = nt.nodes['Background']; e = nt.nodes.new('ShaderNodeTexEnvironment'); e.image = bpy.data.images.load(f'{PH}/sky.hdr'); hs = nt.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value = .38; nt.links.new(e.outputs[0], hs.inputs['Color']); nt.links.new(hs.outputs[0], bg.inputs[0])
tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); nt.links.new(tc.outputs['Generated'], mp.inputs[0]); nt.links.new(mp.outputs[0], e.inputs[0]); mp.inputs['Rotation'].default_value = (0,0,2.4)
R = S.render; R.engine = 'CYCLES'; cy = S.cycles
try:
    pr = C.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.get_devices(); [setattr(dv,'use',True) for dv in pr.devices]; cy.device='GPU'
except Exception as ex: print('cpu', ex)
f = .3 if MODE=='preview' else 1
R.resolution_x, R.resolution_y = int(res[0]*f), int(res[1]*f)
cy.use_denoising = True; cy.denoiser='OPENIMAGEDENOISE'; cy.max_bounces = 8; cy.diffuse_bounces = 5; cy.sample_clamp_indirect = 6; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.03 if MODE!='preview' else .1
cy.samples = 64 if MODE=='preview' else 120
R.image_settings.file_format='OPEN_EXR'; R.image_settings.color_depth='16'
layers = {}
for name in ('sun','lamp'):
    on = name=='sun'; so.hide_render = fo.hide_render = not on; bg.inputs[1].default_value = 2.6 if on else 0
    for b, v in LAMPS: b.inputs['Emission Strength'].default_value = 0 if on else v
    R.filepath = f'{OUT}/{SHOT}-{name}.exr'; bpy.ops.render.render(write_still=True)
    im = bpy.data.images.load(R.filepath); a = np.empty(len(im.pixels), dtype=np.float32); im.pixels.foreach_get(a); layers[name] = a.reshape(im.size[1], im.size[0], 4)[::-1,:,:3]
np.savez_compressed(f'{OUT}/{SHOT}.npz', **{k: v.astype(np.float16) for k,v in layers.items()})
print('done', {k: [round(float(np.percentile(v,p)),3) for p in (50,95,99.5)] for k,v in layers.items()})
