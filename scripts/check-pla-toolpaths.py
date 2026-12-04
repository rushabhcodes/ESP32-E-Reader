"""Verify thin functional features survive the actual Bambu A1 slice."""
from pathlib import Path
import json,re,zipfile
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'assets/enclosure/pla'
spec=json.loads((OUT/'design.json').read_text())
z=zipfile.ZipFile(OUT/'ESP32-Reader-PLA-A1-project.3mf');code=z.read('Metadata/plate_1.gcode').decode()
features=[]
for x in spec['keys']['centers_x']:
 features.append({'name':f'key-leaf-{x}','box':[45+x-.8,45+x+.8,44,53,2.3,2.9],'moves':0})
 features.append({'name':f'key-plunger-{x}','box':[45+x-1.3,45+x+1.3,39.2,41.8,4.7,4.94],'moves':0})
for side in [-1,1]:
 for y in [40,140]:features.append({'name':f'case-snap-{side}-{y}','box':[130+side*34.1-.34,130+side*34.1+.34,y-5,y+5,9.2,10.8],'moves':0})
mounts=json.loads((ROOT/'assets/enclosure/pcb-mounts.json').read_text())['mounts']
for i,m in enumerate(mounts):features.append({'name':f'PCB-pin-{i}','box':[212+m['x']-1.3,212+m['x']+1.3,83+m['y']-1.3,83+m['y']+1.3,2.7,3.6],'moves':0})
x=y=height=e=0.;relative=True;feature='';support_in_key_channels=0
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
 if delta>1e-7 and (abs(nx-x)+abs(ny-y))>1e-6:
  mx,my=(x+nx)/2,(y+ny)/2
  for f in features:
   x0,x1,y0,y1,z0,z1=f['box']
   if x0<=mx<=x1 and y0<=my<=y1 and z0-1e-5<=nz<=z1+1e-5:
    if 'support' not in feature:f['moves']+=1

  if 'support' in feature and 1.95<=nz<=3.35:
   if any(f['name'].startswith('key-leaf') and f['box'][0]<=mx<=f['box'][1] and f['box'][2]<=my<=f['box'][3] for f in features):
    support_in_key_channels+=1
 x,y,height=nx,ny,nz
assert all(f['moves']>0 for f in features),features
assert support_in_key_channels==0,support_in_key_channels
report={'status':'pass','features':features,'support_extrusion_in_key_leaf_zones':support_in_key_channels,'scope':'Actual model extrusion paths in the 16 functional feature zones; not a physical print test.'}
(OUT/'toolpath-check.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2))
