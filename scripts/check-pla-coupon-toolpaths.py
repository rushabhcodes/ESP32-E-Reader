"""Check that both small latch cutouts and their retaining features are extruded."""
from pathlib import Path
import json,re,zipfile,hashlib,xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'assets/enclosure/pla'
p=OUT/'ESP32-Reader-Snap-Coupon-project.3mf';r=json.loads((OUT/'coupon-slicer-check.json').read_text());assert r['status']=='pass';assert r['project_sha256']==hashlib.sha256(p.read_bytes()).hexdigest()
with zipfile.ZipFile(p) as z:
 code=z.read('Metadata/plate_1.gcode').decode();config=ET.fromstring(z.read('Metadata/model_settings.config'))
 for stat in config.iter('mesh_stat'):assert all(int(v)==0 for k,v in stat.attrib.items() if k!='face_count'),stat.attrib
# The supplied plate places exact cropped pairs at X 90 / 120, Y 100.
zones={'front first layer':(85,95,92,108,0,.21),'rear first layer':(115,125,92,108,0,.21),'front retaining land':(85,95,92,108,1.7,2.1),'rear tapered beam':(115,125,92,108,9.2,10.6),'rear retaining hook':(115,125,92,108,19.9,20.2)};counts=dict.fromkeys(zones,0);support=0;x=y=height=e=0.;relative=True;feature=''
for line in code.splitlines():
 if line.startswith('; FEATURE: '):feature=line[11:].strip().lower()
 if line.startswith('M83'):relative=True
 if line.startswith('M82'):relative=False
 if line.startswith('G92 '):
  a=dict((k,float(v)) for k,v in re.findall(r'([XYZE])([-+\d.]+)',line));e=a.get('E',e)
 if not re.match(r'G[0123] ',line):continue
 a=dict((k,float(v)) for k,v in re.findall(r'([XYZE])([-+\d.]+)',line));nx=a.get('X',x);ny=a.get('Y',y);nz=a.get('Z',height);delta=a.get('E',0) if relative else a.get('E',e)-e
 if 'E' in a:e=e+a['E'] if relative else a['E']
 if delta>1e-7 and abs(nx-x)+abs(ny-y)>1e-6 and feature:
  mx,my=(x+nx)/2,(y+ny)/2
  if 'support' in feature:support+=1
  for name,(x0,x1,y0,y1,z0,z1) in zones.items():
   if x0<=mx<=x1 and y0<=my<=y1 and z0<nz<=z1:counts[name]+=1
 x,y,height=nx,ny,nz
assert all(counts.values()),counts;assert support==0,support
report={'status':'pass','feature_extrusion_moves':counts,'support_moves':support,'mesh_repairs':0,'project_sha256':r['project_sha256'],'scope':'Sliced extrusion of both first layers, receiver, tapered beam and retaining hook in the exact local cutouts; physical latch fit untested.'};(OUT/'coupon-toolpath-check.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2))
