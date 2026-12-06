"""Check the five model toolpaths, upright snaps and solid rocker features."""
from pathlib import Path
import hashlib,json,re,zipfile
import xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'assets/enclosure/pla'
(OUT/'toolpath-check.json').unlink(missing_ok=True)
project=OUT/'ESP32-Reader-PLA-A1-project.3mf'
z=zipfile.ZipFile(project);code=z.read('Metadata/plate_1.gcode').decode()
config=json.loads(z.read('Metadata/project_settings.config'))
assert config['enable_support']=='0'
objects=ET.fromstring(z.read('Metadata/model_settings.config')).findall('object')
assert len(objects)==5
for stat in ET.fromstring(z.read('Metadata/model_settings.config')).iter('mesh_stat'):
 assert all(int(v)==0 for k,v in stat.attrib.items() if k!='face_count'),stat.attrib
features=[]
spec=json.loads((OUT/'design.json').read_text());rear_delta=spec['rear_outer_z']-15.0
def zone(name,x,y,z,dx,dy,dz):features.append({'name':name,'box':[x-dx,x+dx,y-dy,y+dy,z-dz,z+dz],'moves':0})
for side in [-1,1]:
 for y in spec['closure']['centers_y_mm']:
  zone(f'snap-beam-{side}-{y}',130+side*spec['closure']['center_x_mm'],90+spec['center_y']-y,9+rear_delta,.65,5,.8)
  zone(f'snap-hook-{side}-{y}',130+side*(spec['closure']['center_x_mm']+1),90+spec['center_y']-y,17.6+rear_delta,.35,5,.3)
mounts=json.loads((ROOT/'assets/enclosure/pcb-mounts.json').read_text())['mounts']
for i,m in enumerate(mounts):zone(f'PCB-pressure-foot-{i}',130+m['x'],90+spec['center_y']-m['y'],12.8+rear_delta,2,2,.6)
for side in [-1,1]:
 for fence in spec['pcb_side_fences']:
  y=fence['center_y_mm'];zone(f'PCB-edge-fence-{side}-{y}',212+side*32.15,90-spec['carrier_center_y']+y,3.8,.65,min(2,fence['length_mm']/2-.2),.5)
for cx in [60,100]:
 zone(f'rocker-pivot-{cx}',cx,188.9,3,1.8,1.8,1)
 for dx in [-5.5,5.5]:zone(f'rocker-plunger-{cx}-{dx}',cx+dx,188.5,3,1.1,.3,.8)
plate=json.loads((OUT/'plate-check.json').read_text())['parts']
part_moves={p['part']:0 for p in plate};bed_moves=part_moves.copy()
x=y=height=e=0.;relative=True;feature='';support_moves=0
for line in code.splitlines():
 if line.startswith('; FEATURE: '):feature=line[11:].strip().lower()
 if line.startswith('M83'):relative=True
 if line.startswith('M82'):relative=False
 if line.startswith('G92 '):
  a=dict((k,float(v)) for k,v in re.findall(r'([XYZE])([-+\d.]+)',line))
  if 'E' in a:e=a['E']
 if not re.match(r'G[0123] ',line):continue
 a=dict((k,float(v)) for k,v in re.findall(r'([XYZE])([-+\d.]+)',line));nx=a.get('X',x);ny=a.get('Y',y);nz=a.get('Z',height)
 delta=a.get('E',0) if relative else a.get('E',e)-e
 if 'E' in a:e=a['E'] if not relative else e+a['E']
 if delta>1e-7 and (abs(nx-x)+abs(ny-y))>1e-6 and feature:
  mx,my=(x+nx)/2,(y+ny)/2
  if 'support' in feature:support_moves+=1
  for f in features:
   x0,x1,y0,y1,z0,z1=f['box']
   if x0<=mx<=x1 and y0<=my<=y1 and z0-1e-5<=nz<=z1+1e-5:f['moves']+=1
  for p in plate:
   low,high=p['min_mm'],p['max_mm']
   if low[0]<=mx<=high[0] and low[1]<=my<=high[1] and 0<nz<=high[2]+.01:
    part_moves[p['part']]+=1
    if nz<=.21:bed_moves[p['part']]+=1
 x,y,height=nx,ny,nz
assert all(f['moves']>0 for f in features),features
assert all(part_moves.values()) and all(bed_moves.values()),(part_moves,bed_moves)
assert support_moves==0,support_moves
slice_report=json.loads((OUT/'slicer-check.json').read_text());assert not slice_report['warning']
assert slice_report['project_sha256']==hashlib.sha256(project.read_bytes()).hexdigest()
report={'status':'pass','features':features,'model_moves':part_moves,'first_layer_moves':bed_moves,'support_extrusion_moves':support_moves,'mesh_repairs':0,'project_sha256':slice_report['project_sha256'],'scope':'Actual extrusion in 22 functional zones and all five first layers, zero support toolpaths and no slicer floating-region warnings. Physical print performance remains untested.'}
(OUT/'toolpath-check.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2))
