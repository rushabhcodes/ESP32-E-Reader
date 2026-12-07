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
tested=0;allowed_actuator_contacts=[]
def overlap(a,b,allowed=None):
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
    if volume>1e-3 and allowed is not None:
        region_low,region_high=allowed;bb=bounds(test)
        if all(lo>=region_low[i]-1e-4 and hi<=region_high[i]+1e-4 for i,(lo,hi) in enumerate(bb)):
            allowed_actuator_contacts.append({'part':a.name,'target':b.name,'volume_mm3':round(volume,6)})
            volume=0.0
    if volume>1e-3:
        print('COLLISION',a.name,b.name,round(volume,6),'mm3',bounds(test),flush=True)
    bpy.data.objects.remove(test,do_unlink=True)
    return volume

failures=[]
def clear(a,b,allowed=None):
    v=overlap(a,b,allowed)
    if v>1e-3:failures.append({'a':a.name,'b':b.name,'overlap_mm3':round(v,6)})

spec=json.loads((OUT/'design.json').read_text());access=json.loads((OUT/'control-access.json').read_text())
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

# Verify functional face datums from the actual imported supplier meshes.
functional_faces={}
for name in ['S1','S2','SW7','J1']:
 o=native[name];points=[o.matrix_world@v.co for v in o.data.vertices];extreme=(min if name in ['S1','S2'] else max)(v.x for v in points);face=[v for v in points if abs(v.x-extreme)<.002]
 functional_faces[name]={'face_x':extreme,'center_y':(min(v.y for v in face)+max(v.y for v in face))/2,'center_z':(min(v.z for v in face)+max(v.z for v in face))/2}
for b in access['side_buttons']:
 actual=functional_faces[b['name']]
 for k,expected in [('face_x',b['actuator_face_x']),('center_y',b['center_y']),('center_z',b['center_z'])]:assert abs(actual[k]-expected)<.002,(b['name'],k,actual[k],expected)
for k,expected in [('face_x',access['usb']['mouth_x']),('center_y',access['usb']['center_y']),('center_z',access['usb']['center_z'])]:assert abs(functional_faces['J1'][k]-expected)<.002,('J1',k)
for k,expected in [('face_x',access['slider']['actuator_tip_x']),('center_y',access['slider']['rest_center_y']),('center_z',access['slider']['center_z'])]:assert abs(functional_faces['SW7'][k]-expected)<.002,('SW7',k)

# The supplier models are static. Permit only the datasheet actuator travel
# volume at the target, while still checking its housing and every other part.
def moving_check(original,delta,target_name,allowed):
 moving=original.copy();moving.data=original.data.copy();bpy.context.collection.objects.link(moving);moving.matrix_world=Matrix.Translation(Vector(delta))@original.matrix_world;bpy.context.view_layer.update()
 for item in electronics:
  if item.name!=target_name:clear(moving,item)
 clear(moving,native[target_name],allowed)
 trees.pop(moving,None);bpy.data.objects.remove(moving,do_unlink=True)
control_motion_checks=0
for b in access['side_buttons']:
 x,y,z=b['actuator_face_x'],b['center_y'],b['center_z'];target=((x-.001,y-.851,z-.451),(x+.851,y+.851,z+.451));key=next(o for o in printed if o.name=='PLA-'+b['key'])
 for step in range(10):
  travel=access['button']['maximum_key_travel_mm']*step/9;moving_check(key,(travel,0,0),b['name'],target);control_motion_checks+=1
 # The nominal tip starts clear, then moves exactly the rated 0.2 mm at full press.
 points=[key.matrix_world@v.co for v in key.data.vertices];tip=max(v.x for v in points);gap=x-tip;assert abs(gap-access['button']['free_play_mm'])<.002;assert abs(access['button']['maximum_key_travel_mm']-gap-access['button']['datasheet_stroke_mm'])<.002

# Check worst guide play against every native part, not only centered strokes.
for b in access['side_buttons']:
 x,y,z=b['actuator_face_x'],b['center_y'],b['center_z'];target=((x-.001,y-.851,z-.451),(x+.851,y+.851,z+.451));key=next(o for o in printed if o.name=='PLA-'+b['key'])
 for dy in [-.5,0,.5]:
  for dz in [-access['button']['guide_bottom_gap_mm'],0,.5]:
   for travel in [0,.225,.45]:moving_check(key,(travel,dy,dz),b['name'],target);control_motion_checks+=1

st=access['slider'];x,y,z=st['actuator_tip_x'],st['rest_center_y'],st['center_z'];target=((30.752,y-.651+st['travel_y_mm'][0],z-.501),(x+.001,y+.651,z+.501));key=next(o for o in printed if o.name=='PLA-slider-cap')
for axial in [0,-st['maximum_inward_float_mm']]:
 for step in range(17):
  low,high=st['cap_travel_y_mm'];moving_check(key,(axial,low+(high-low)*step/16,0),'SW7',target);control_motion_checks+=1

report={'status':'fail' if failures else 'pass','tested_pairs':tested,'containment_checks':len(supplies),'guide_lateral_clearance_mm':guide_clearances,'minimum_liner_clearance_mm':round(liner_gap,3),'liner_limiting_component':liner_component,'native_electronics':len(electronics),'functional_supplier_faces_mm':functional_faces,'control_motion_poses':control_motion_checks,'allowed_actuator_contacts':allowed_actuator_contacts,'component_bounds_mm':{o.name:bounds(o) for o in electronics+supplies},'board_dimensions_mm':[board['width'],board['height'],board['thickness']],
        'failures':failures,'scope':'Native electronic and supply geometry at nominal assembly positions; no physical prototype or force test.'}
(OUT/'electronics-check.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report,indent=2),flush=True)
assert not failures, 'PLA enclosure/component interference'
