"""Extract a small, exact clip/receiver pair from the complete case."""
from pathlib import Path
import json,hashlib,zipfile,xml.etree.ElementTree as ET
import cadquery as cq
import trimesh
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'assets/enclosure/pla';DEST=OUT/'coupon';DEST.mkdir(exist_ok=True)
def read(name):return cq.importers.importStep(str(OUT/'step'/(name+'.step'))).val()
def box(w,h,t,x,y,z):return cq.Workplane('XY').rect(w,h).extrude(t).val().translate((x,y,z))
front=read('front-bezel').intersect(box(6,14,25,35.5,-45,-9));rear=read('rear-shell').intersect(box(4.3,14,25,36.35,-45,-9));assert len(front.Solids())==len(rear.Solids())==1;assert front.intersect(rear).Volume()<1e-4;assert rear.translate((0,0,.9)).intersect(front).Volume()>.1
NS='http://schemas.microsoft.com/3dmanufacturing/core/2015/02';ET.register_namespace('',NS);tag=lambda s:'{'+NS+'}'+s
model=ET.Element(tag('model'),unit='millimeter');ET.SubElement(model,tag('metadata'),name='Title').text='Rev O exact snap fit coupon';resources=ET.SubElement(model,tag('resources'));build=ET.SubElement(model,tag('build'));report={}
for i,(name,shape,x) in enumerate([('front-clip-coupon',front,90),('rear-clip-coupon',rear,120)],1):
 if name.startswith('rear'):shape=shape.rotate((0,0,0),(1,0,0),180)
 b=shape.BoundingBox();shape=shape.translate((-(b.xmin+b.xmax)/2,-(b.ymin+b.ymax)/2,-b.zmin));verts,triangles=shape.tessellate(.025,.08);mesh=trimesh.Trimesh([v.toTuple() for v in verts],triangles,process=True);mesh.update_faces(mesh.nondegenerate_faces());mesh.remove_unreferenced_vertices();assert mesh.is_watertight and mesh.is_winding_consistent and len(mesh.split())==1;assert abs(mesh.volume-shape.Volume())/shape.Volume()<.0003
 raw=mesh.export(file_type='stl');(DEST/(name+'.stl')).write_bytes(raw);report[name]={'volume_mm3':shape.Volume(),'watertight':True,'sha256':hashlib.sha256(raw).hexdigest()}
 obj=ET.SubElement(resources,tag('object'),id=str(i),type='model',name=name);data=ET.SubElement(obj,tag('mesh'));vs=ET.SubElement(data,tag('vertices'));ts=ET.SubElement(data,tag('triangles'))
 for v in mesh.vertices:ET.SubElement(vs,tag('vertex'),**{axis:f'{v[k]:.6f}' for k,axis in enumerate('xyz')})
 for a,b,c in mesh.faces:ET.SubElement(ts,tag('triangle'),v1=str(a),v2=str(b),v3=str(c))
 ET.SubElement(build,tag('item'),objectid=str(i),transform=f'1 0 0 0 1 0 0 0 1 {x} 100 0')
with zipfile.ZipFile(OUT/'ESP32-Reader-PLA-A1.3mf') as source,zipfile.ZipFile(OUT/'ESP32-Reader-Snap-Coupon.3mf','w',zipfile.ZIP_DEFLATED) as target:
 for name in ['[Content_Types].xml','_rels/.rels']:target.writestr(name,source.read(name))
 target.writestr('3D/3dmodel.model',ET.tostring(model,encoding='utf-8',xml_declaration=True))
report['scope']='Exact local cutouts from Rev O full STEP solids, printed in the same orientations. Confirms local latch fit, not the entire assembly.';(OUT/'coupon-check.json').write_text(json.dumps(report,indent=2)+'\n');print('Generated the exact two-part latch coupon')
