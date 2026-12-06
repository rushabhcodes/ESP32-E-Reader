"""Build the relocated pack's installed two-wire JST-PH lead route.

Run with Blender. Published pack dimensions and JST PH drawings define the
envelopes. Cable routing is our installation design, not a supplier drawing.
"""
import json
import math
from pathlib import Path
import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/enclosure'
SPEC = json.loads((OUT / 'battery-connection.json').read_text())


def material(name, color, metallic=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    m.diffuse_color = (*color, 1)
    p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = m.diffuse_color
    p.inputs['Metallic'].default_value = metallic
    p.inputs['Roughness'].default_value = .38
    return m

foil = material('aluminium-polymer-pouch', (.68,.70,.73), .65)
tape = material('amber-protection-tape', (.75,.43,.035))
ink = material('battery-label-ink', (.025,.03,.035))
white = material('JST-PHR-2-natural-nylon', (.88,.86,.79))
red = material('positive-red-insulation', (.65,.014,.018))
black = material('negative-black-insulation', (.018,.022,.026))

def export(objects, name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objects:o.select_set(True)
    bpy.context.view_layer.objects.active=objects[0]
    bpy.ops.export_scene.gltf(filepath=str(OUT/name),export_format='GLB',export_yup=False,use_selection=True)

def rounded_path(points, radius):
    points=[Vector(p) for p in points]; result=[points[0]]
    for i in range(1,len(points)-1):
        p=points[i];u=(points[i-1]-p).normalized();v=(points[i+1]-p).normalized()
        angle=math.acos(max(-1,min(1,u.dot(v))))
        tangent=radius/math.tan(angle/2)
        # Endpoint segments have one bend; interior segments share two bends.
        tangent=min(tangent,(points[i-1]-p).length*(.9 if i==1 else .45),
                    (points[i+1]-p).length*(.9 if i==len(points)-2 else .45))
        actual_radius=tangent*math.tan(angle/2)
        assert actual_radius>=radius-1e-5,'Waypoints force a smaller cable bend'
        center=p+(u+v).normalized()*actual_radius/math.sin(angle/2)
        a=p+u*tangent;b=p+v*tangent
        va=(a-center).normalized();vb=(b-center).normalized()
        sweep=math.acos(max(-1,min(1,va.dot(vb))))
        axis=va.cross(vb).normalized()
        from mathutils import Quaternion
        for j in range(33):result.append(center+Quaternion(axis,sweep*j/32)@va*actual_radius)
    result.append(points[-1]);return result

def wire(name, points, mat):
    curve=bpy.data.curves.new(name,'CURVE');curve.dimensions='3D'
    curve.bevel_depth=SPEC['leads']['insulationDiameterMm']/2
    curve.bevel_resolution=4;curve.use_fill_caps=True
    spline=curve.splines.new('POLY');spline.points.add(len(points)-1)
    for p,q in zip(spline.points,points):p.co=(*q,1)
    o=bpy.data.objects.new(name,curve);bpy.context.collection.objects.link(o)
    o.data.materials.append(mat);bpy.context.view_layer.objects.active=o
    o.select_set(True);bpy.ops.object.convert(target='MESH');o.select_set(False)
    return o


OUT=ROOT/'assets/enclosure/pla'
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
design=json.loads((OUT/'design.json').read_text());bx,by,bz=design['battery_center_mm'];inner=design['rear_inner_z']
# Route inside the upper right PCB foot and outside the battery guide, with
# separate heights for the insulated wires. BT1 and the plug stay fixed.
SPEC['leads']['positiveWaypoints']=[[bx-.8,by+34.1,bz],[bx-.8,by+38.5,inner-1.7],[24.1,by+38.5,inner-1.7],[24.1,-17,inner-1.7],[25.025,-17,4.1625],[25.025,-13.625,4.1625]]
SPEC['leads']['negativeWaypoints']=[[bx+.8,by+34.1,bz],[bx+.8,by+37.3,inner-3.3],[24.1,by+37.3,inner-3.3],[24.1,-21,inner-3.3],[27.025,-21,4.1625],[27.025,-13.625,4.1625]]
lengths={};paths={};objects=[]
for key,mat in [('positive',red),('negative',black)]:
    points=rounded_path(SPEC['leads'][key+'Waypoints'],2.)
    lengths[key]=sum((b-a).length for a,b in zip(points,points[1:]));paths[key]=[list(p) for p in points]
    objects.append(wire('raised-pack-'+key,points,mat))
export(objects,'battery-leads.glb')
report={'waypoints':SPEC['leads'],'wire_centerline_length_mm':lengths,'required_free_lead_length_mm':2*math.ceil((max(lengths.values())+8)/2),'scope':'Nominal installation route for the repositioned pack; actual pack cable and polarity must be checked.'}
(OUT/'battery-route.json').write_text(json.dumps(report,indent=2)+'\n');print({k:v for k,v in report.items() if k!='waypoints'})
