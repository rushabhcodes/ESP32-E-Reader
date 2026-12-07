"""Slice the PLA plate with official Bambu Studio presets and record results."""
from pathlib import Path
import argparse,hashlib,json,os,re,subprocess,zipfile
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'assets/enclosure/pla'
p=argparse.ArgumentParser(__doc__);p.add_argument('--bambu',required=True,help='Bambu Studio CLI executable');p.add_argument('--profiles',required=True,help='Bambu Studio resources/profiles/BBL directory');p.add_argument('--geometry',type=Path);p.add_argument('--project',type=Path);p.add_argument('--report',type=Path);p.add_argument('--parts',help='Comma-separated expected part names');args=p.parse_args()
geometry=(args.geometry or OUT/'ESP32-Reader-PLA-A1.3mf').resolve();work=ROOT/'checks/pla/slice'/geometry.stem;work.mkdir(parents=True,exist_ok=True)
files={f.stem:f for f in Path(args.profiles).rglob('*.json')}
def resolve(name,chain=()):
 assert name not in chain
 d=json.loads(files[name].read_text());r={}
 if d.get('inherits'):r.update(resolve(d['inherits'],chain+(name,)))
 for inc in d.get('include',[]):r.update(resolve(inc,chain+(name,)))
 r.update(d)
 for k in ['inherits','include']:r.pop(k,None)
 return r
for kind,name in [('machine','Bambu Lab A1 0.4 nozzle'),('process','0.20mm Standard @BBL A1'),('filament','Generic PLA @BBL A1')]:
 d=resolve(name)
 if kind=='machine':d['curr_bed_type']='Textured PEI Plate'
 if kind=='process':d.update({'wall_loops':'4','top_shell_layers':'5','bottom_shell_layers':'5','sparse_infill_density':'20%','sparse_infill_pattern':'gyroid','enable_support':'0','bridge_no_support':'1','support_type':'normal(auto)','support_on_build_plate_only':'0','brim_type':'no_brim','print_sequence':'by layer'})
 (work/(kind+'.json')).write_text(json.dumps(d,indent=2)+'\n')
project=(args.project or OUT/'ESP32-Reader-PLA-A1-project.3mf').resolve()
cmd=[args.bambu,'--debug','2','--load-settings',str(work/'machine.json')+';'+str(work/'process.json'),'--load-filaments',str(work/'filament.json'),'--arrange','0','--orient','0','--ensure-on-bed','--slice','0','--export-3mf',str(project),str(geometry)]
with (work/'slicer.log').open('w') as log:subprocess.run(cmd,cwd=work,stdout=log,stderr=subprocess.STDOUT,check=True)
result=json.loads((work/'result.json').read_text());assert result['return_code']==0,result
with zipfile.ZipFile(project) as z:
 config=json.loads(z.read('Metadata/project_settings.config'));gcode=z.read('Metadata/plate_1.gcode').decode()
 version=re.search(r'^; (BambuStudio [^\n]+)$',gcode,re.M).group(1)
 assert config['printer_model']=='Bambu Lab A1' and config['filament_type']==['PLA']
 assert config['nozzle_diameter']==['0.4'] and config['wall_loops']=='4'
 assert config['enable_support']=='0','Support setting changed'
 import xml.etree.ElementTree as ET
 expected=args.parts.split(',') if args.parts else json.loads((OUT/'design.json').read_text())['printed_parts']
 objects=ET.fromstring(z.read('Metadata/model_settings.config')).findall('object')
 assert len(objects)==len(expected), len(objects)
 names=[next(e.attrib['value'] for e in o.findall('metadata') if e.attrib['key']=='name') for o in objects]
 assert set(names)==set(expected),names
 assert len(re.findall(r'^G[123] .*E(?:[0-9]|\.[0-9])',gcode,re.M))>1000,'No extrusion paths'
 lines=[l for l in gcode.splitlines() if any(w in l for w in ['total estimated time','total filament weight','total layer number'])]
 plate=result['sliced_plates'][0]
 assert not plate.get('warning_message'),plate.get('warning_message')
 report={'status':'pass','slicer':version,'printer':config['printer_model'],'nozzle_mm':.4,'filament':'Generic PLA','bed':config['curr_bed_type'],
 'layer_mm':float(config['layer_height']),'walls':4,'top_bottom_layers':[5,5],'infill':'20% gyroid','supports':'disabled',
 'parts':names,'plate_count':1,'return_code':result['return_code'],'warning':plate.get('warning_message',''),
 'filament_g':round(plate['filaments'][0]['total_used_g'],2),'estimated_seconds':round(plate['total_predication']),
 'gcode_summary':lines,'project_sha256':hashlib.sha256(project.read_bytes()).hexdigest(),
 'geometry_plate_sha256':hashlib.sha256(geometry.read_bytes()).hexdigest(),
 'scope':'Actual A1 PLA slice and object/toolpath checks. No print has been physically tested; verify lock and screen fit before installing electronics.'}
 (args.report or OUT/'slicer-check.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2))
