"""Check eight model toolpaths, tapered snaps and solid control features."""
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
assert len(objects)==len(json.loads((OUT/'design.json').read_text())['printed_parts'])
for stat in ET.fromstring(z.read('Metadata/model_settings.config')).iter('mesh_stat'):
 assert all(int(v)==0 for k,v in stat.attrib.items() if k!='face_count'),stat.attrib
features=[]
spec=json.loads((OUT/'design.json').read_text());access=json.loads((OUT/'control-access.json').read_text());plate=json.loads((OUT/'plate-check.json').read_text())['parts'];transforms={p['part']:p['cad_to_plate'] for p in plate}
def zone(name,part,point,half):
 t=transforms[part];r=t['rotation'];p=[sum(r[i][j]*point[j] for j in range(3))+t['translation_mm'][i] for i in range(3)];d=[sum(abs(r[i][j])*half[j] for j in range(3)) for i in range(3)];features.append({'name':name,'box':[p[0]-d[0],p[0]+d[0],p[1]-d[1],p[1]+d[1],p[2]-d[2],p[2]+d[2]],'moves':0})
for side in [-1,1]:
 for y in spec['closure']['centers_y_mm']:
  zone(f'snap-beam-{side}-{y}','rear-shell',(side*37.0,y,3),(.32,2,.7))
  zone(f'snap-retention-land-{side}-{y}','rear-shell',(side*35.95,y,-7.12),(.25,2,.18))
 zone(f'front-locator-{side}','front-bezel',(side*34.1,0,5),(.6,2,.6))
 for fence in spec['pcb_side_fences']:
  y=fence['center_y_mm']
  if side>0 and y>0:continue # the recessed USB wall locates this board edge
  zone(f'PCB-edge-fence-{side}-{y}','display-carrier',(side*32.15,y,.7),(.5,1.5,.4))
mounts=json.loads((ROOT/'assets/enclosure/pcb-mounts.json').read_text())['mounts']
for i,m in enumerate(mounts):zone(f'PCB-pressure-foot-{i}','rear-shell',(m['x'],m['y'],2.2),(1.7,1.7,.4))
for mid,name in [(-22,'rocker-left'),(22,'rocker-right')]:
 zone(f'{name}-pivot',name,(mid,-42.5,-4.2),(1.8,1,1.5))
 for dx in [-5.5,5.5]:zone(f'{name}-plunger-{dx}',name,(mid+dx,-42.5,-3.9),(.8,.8,.2))
for b in access['side_buttons']:
 zone(b['key']+'-tip',b['key'],(b['actuator_face_x']-access['button']['free_play_mm']-.1,b['center_y'],b['center_z']),(.15,.4,.2))
 zone(b['key']+'-guide','display-carrier',(-33.875,b['center_y']+2.4,1.5),(.6,.4,.6))
st=access['slider'];zone('slider-cup-side','slider-cap',(32.2,st['rest_center_y']+1.55,1.7),(.3,.25,.4));zone('slider-stem','slider-cap',(35.2,st['rest_center_y'],1.5),(.8,.7,.5))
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
report={'status':'pass','features':features,'model_moves':part_moves,'first_layer_moves':bed_moves,'support_extrusion_moves':support_moves,'mesh_repairs':0,'project_sha256':slice_report['project_sha256'],'scope':'Actual extrusion in the reported functional zones and all eight first layers, zero support toolpaths and no slicer floating-region warnings. Physical print performance remains untested.'}
(OUT/'toolpath-check.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2))
