"""Exercise user access paths against exact enclosure solids and supplier datums."""
from pathlib import Path
import argparse,json
import cadquery as cq
ROOT=Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser(__doc__);p.add_argument('--model-root',type=Path,default=ROOT);p.add_argument('--report',type=Path);args=p.parse_args()
OUT=args.model_root/'assets/enclosure/pla';spec=json.loads((OUT/'design.json').read_text());access=json.loads((ROOT/'assets/enclosure/pla/control-access.json').read_text())
parts={n:cq.importers.importStep(str(OUT/'step'/(n+'.step'))).val() for n in ['front-bezel','rear-shell','display-carrier']}
checks=[]
def check(label,shape):
 for name,part in parts.items():
  overlap=shape.intersect(part).Volume();checks.append({'path':label,'part':name,'overlap_mm3':round(overlap,5),'pass':overlap<1e-4})
for b in access['side_buttons']:
 start=(-42,b['center_y'],b['center_z']);end=(b['actuator_face_x']-.05,b['center_y'],b['center_z'])
 probe=cq.Solid.makeCylinder(.5,end[0]-start[0],cq.Vector(*start),cq.Vector(1,0,0));check(b['name']+' true side-push path',probe)
u=access['usb'];w,h=u['overmold_mm'];gap=u['clearance_mm'];start=u['mouth_x']+u['body_start_past_mouth_mm']
plug=cq.Workplane('YZ').center(u['center_y'],u['center_z']).rect(w+2*gap,h+2*gap).extrude(52-start).edges('|X').fillet(1).val().translate((start,0,0));check('USB cable overmold insertion',plug)
s=access['slider'];face=s['thumb_face_x'] if 'slider-cap' in spec['printed_parts'] else s['actuator_tip_x'];thumb=cq.Solid.makeSphere(s['thumb_radius_mm'],cq.Vector(face+s['thumb_radius_mm'],s['rest_center_y'],s['center_z']));check('slider finger access',thumb)
report={'revision':spec['revision'],'status':'pass' if all(c['pass'] for c in checks) else 'fail','checks':checks,'datums':access,'scope':'Nominal side-actuation, stated USB cable envelope and spherical finger access; electrical contacts and human grip are not simulated.'}
if args.report:args.report.write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report,indent=2));assert report['status']=='pass','Functional access paths blocked'
