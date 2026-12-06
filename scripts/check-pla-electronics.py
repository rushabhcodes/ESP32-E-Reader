"""Check PLA solids against native tsci component meshes, in PCB millimetres.

Run after export:assembly: blender -b --python scripts/check-pla-electronics.py
The emitted assembly must still contain the supplier models, not box fallbacks.
"""
from pathlib import Path
import json
import math
import bpy
import bmesh
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/enclosure/pla'
(OUT/'electronics-check.json').unlink(missing_ok=True)
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)

def stl(name):
    bpy.ops.wm.stl_import(filepath=str(OUT / 'stl' / (name+'.stl')))
    o=bpy.context.object;o.name='PLA-'+name
    return o

def bounds(o):
    points=[o.matrix_world@Vector(v) for v in o.bound_box]
    return [(min(p[i] for p in points),max(p[i] for p in points)) for i in range(3)]

def tree(o):
    bm=bmesh.new();bm.from_mesh(o.data);bm.transform(o.matrix_world)
    bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=1e-5)
    bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
    result=BVHTree.FromBMesh(bm);bm.free();return result

trees={}
tested=0
def overlap(a,b):
    global tested
    tested+=1
    if any(min(x[1],y[1])-max(x[0],y[0])<1e-4 for x,y in zip(bounds(a),bounds(b))):return 0.
    if a not in trees:trees[a]=tree(a)
    if b not in trees:trees[b]=tree(b)
    ta,tb=trees[a],trees[b]
    if not ta.overlap(tb):
        ray=Vector((.912,.317,.257)).normalized();contained=False
        for inner,outer in ((a,tb),(b,ta)):
            for v in list(inner.data.vertices)[::max(1,len(inner.data.vertices)//12)]:
                hit,normal,*_=outer.ray_cast(inner.matrix_world@v.co,ray)
                if hit is not None and normal.dot(ray)>.01:contained=True;break
            if contained:break
        if not contained:return 0.
    test=a.copy();test.data=a.data.copy();bpy.context.collection.objects.link(test)
    bpy.context.view_layer.objects.active=test
    mod=test.modifiers.new('overlap','BOOLEAN');mod.operation='INTERSECT';mod.solver='EXACT';mod.object=b
    bpy.ops.object.modifier_apply(modifier=mod.name)
    bm=bmesh.new();bm.from_mesh(test.data);volume=abs(bm.calc_volume(signed=True));bm.free()
    if volume>1e-3:
        print('COLLISION',a.name,b.name,round(volume,6),'mm3',bounds(test),flush=True)
    bpy.data.objects.remove(test,do_unlink=True)
    return volume

failures=[]
def clear(a,b):
    v=overlap(a,b)
    if v>1e-3:failures.append({'a':a.name,'b':b.name,'overlap_mm3':round(v,6)})

spec=json.loads((OUT/'design.json').read_text())
printed=[stl(n) for n in spec['printed_parts']]
before=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=str(ROOT/'dist/index/assembly.glb'))
conversion=Matrix(((-1,0,0,0),(0,-1,0,0),(0,0,1,0),(0,0,0,1)))
native={}
for o in set(bpy.data.objects)-before:
    if o.type=='MESH':o.matrix_world=conversion@o.matrix_world;native[o.name]=o
circuit=json.loads((ROOT/'dist/index/circuit.json').read_text())
sources={o['source_component_id']:o['name'] for o in circuit if o['type']=='source_component'}
refs={sources[o['source_component_id']] for o in circuit if o['type']=='pcb_component'}
cads={sources[o['source_component_id']]:o for o in circuit if o['type']=='cad_component'}
assert not set(cads)-set(native), 'Missing native component meshes'
for name,cad in cads.items():
    if cad.get('model_obj_url') or cad.get('model_glb_url'):
        assert len(native[name].data.vertices)>8, 'Fallback box: '+name

board=next(o for o in circuit if o['type']=='pcb_board');points=board['outline'];n=len(points);h=board['thickness']/2
mesh=bpy.data.meshes.new('solid-pcb')
mesh.from_pydata([(p['x'],p['y'],z) for z in (-h,h) for p in points],[],
    [tuple(reversed(range(n))),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)])
mesh.update();pcb=bpy.data.objects.new('PCB-outline',mesh);bpy.context.collection.objects.link(pcb)
bm=bmesh.new();bm.from_mesh(mesh);bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));bm.to_mesh(mesh);bm.free()
mounts=json.loads((ROOT/'assets/enclosure/pcb-mounts.json').read_text())['mounts']
for m in mounts:
    bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=1.35,depth=2.0,location=(m['x'],m['y'],0))
    cutter=bpy.context.object;bpy.context.view_layer.objects.active=pcb
    mod=pcb.modifiers.new('mounting-hole','BOOLEAN');mod.operation='DIFFERENCE';mod.solver='EXACT';mod.object=cutter
    bpy.ops.object.modifier_apply(modifier=mod.name);bpy.data.objects.remove(cutter,do_unlink=True)
electronics=[native[name] for name in sorted(refs & set(native))]+[pcb]
supplies=[native[name] for name in ('EPD1','battery_pack','battery_leads','battery_plug','battery_liner','battery_adhesive','wifi_antenna_envelope')]
envelope=[(-spec['outside_mm'][0]/2,spec['outside_mm'][0]/2),
          (spec['center_y']-spec['outside_mm'][1]/2,spec['center_y']+spec['outside_mm'][1]/2),
          (spec['front_z'],spec['rear_outer_z'])]
for item in supplies:
    if any(low<limit[0]-1e-3 or high>limit[1]+1e-3 for (low,high),limit in zip(bounds(item),envelope)):
        failures.append({'component':item.name,'reason':'Outside enclosure bounds','bounds_mm':bounds(item)})
guide_clearances={}
rear_tree=tree(printed[2])
for name in ('BT1','J1'):
    component=bounds(native[name]);x=component[0][0];y=sum(component[1])/2
    hit,_,_,_=rear_tree.ray_cast(Vector((x,y,5.0)),Vector((-1,0,0)))
    assert hit is not None and 20<hit.x<23.1, 'Battery guide not found near '+name
    gap=x-hit.x
    assert gap>=.5-1e-4, f'Battery guide / {name}: only {gap:.3f} mm lateral clearance'
    guide_clearances[name]=round(gap,3)
liner=bounds(native['battery_liner']);under_liner=[]
for item in electronics:
    b=bounds(item)
    if all(min(b[i][1],liner[i][1])-max(b[i][0],liner[i][0])>0 for i in (0,1)) and b[2][1]<=liner[2][0]:
        under_liner.append((liner[2][0]-b[2][1],item.name))
liner_gap,liner_component=min(under_liner)
assert liner_gap>=.5-1e-4, f'Battery liner / {liner_component}: only {liner_gap:.3f} mm clearance'
for part in printed:
    for item in electronics+supplies:clear(part,item)

# The relocated battery insulation and pack must also clear the populated PCB.
for name in ('battery_pack','battery_liner','battery_adhesive','wifi_antenna_envelope','battery_leads'):
    for item in electronics:clear(native[name],item)
clear(native['battery_pack'],native['wifi_antenna_envelope'])
clear(native['battery_liner'],native['wifi_antenna_envelope'])

# A 1 mm nonconductive service probe approaches each top actuator at 26.6°.
# Stop at the switch top, before compression; the last contact is intentional.
for y in (-31.007,23.073):
    a,b=Vector((-41,y,8)),Vector((-29.44,y,2.22));d=b-a
    bpy.ops.mesh.primitive_cylinder_add(vertices=32,radius=.5,depth=d.length,location=(a+b)/2)
    probe=bpy.context.object;probe.name='service-probe';probe.rotation_euler=d.to_track_quat('Z','Y').to_euler()
    bpy.context.view_layer.update()
    for item in printed[:3]+[pcb]+supplies[1:]:clear(probe,item)
    bpy.data.objects.remove(probe,do_unlink=True)

report={'status':'fail' if failures else 'pass','tested_pairs':tested,'containment_checks':len(supplies),'guide_lateral_clearance_mm':guide_clearances,'minimum_liner_clearance_mm':round(liner_gap,3),'liner_limiting_component':liner_component,'native_electronics':len(electronics),
        'failures':failures,'scope':'Native electronic and supply geometry at nominal assembly positions; no physical prototype or force test.'}
(OUT/'electronics-check.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report,indent=2),flush=True)
assert not failures, 'PLA enclosure/component interference'
