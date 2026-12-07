"""Package the eight printable parts and editable exact CAD; no gauges."""
from pathlib import Path
import hashlib,json,zipfile
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'assets/enclosure/pla'
spec=json.loads((OUT/'design.json').read_text());names=spec['printed_parts']
assert len(names)==8
for n in ['mechanics-check','electronics-check','slicer-check','toolpath-check','mesh-check','access-check','simulation-check','coupon-slicer-check','coupon-toolpath-check']:
 assert json.loads((OUT/(n+'.json')).read_text())['status']=='pass',n
mesh_report=json.loads((OUT/'mesh-check.json').read_text())
for name in names:
 assert mesh_report['parts'][name]['sha256']==hashlib.sha256((OUT/'print'/(name+'.stl')).read_bytes()).hexdigest(), 'Stale mesh check: '+name
slice_report=json.loads((OUT/'slicer-check.json').read_text())
assert slice_report['project_sha256']==hashlib.sha256((OUT/'ESP32-Reader-PLA-A1-project.3mf').read_bytes()).hexdigest()
assert slice_report['geometry_plate_sha256']==hashlib.sha256((OUT/'ESP32-Reader-PLA-A1.3mf').read_bytes()).hexdigest()
def archive(path,entries):
 with zipfile.ZipFile(path,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
  for name,p in entries.items():
   info=zipfile.ZipInfo(name,date_time=(2026,12,7,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED
   z.writestr(info,p.read_bytes())
archive(OUT/'ESP32-Reader-PLA-STLs.zip',{**{n+'.stl':OUT/'print'/(n+'.stl') for n in names},'PRINTING.md':OUT/'PRINTING.md','mesh-check.json':OUT/'mesh-check.json'})
entries={**{'STEP/'+n+'.step':OUT/'step'/(n+'.step') for n in names},'STEP/enclosure-assembly.step':OUT/'enclosure-assembly.step','ESP32-Reader-Engineering-Drawings.pdf':OUT/'ESP32-Reader-Engineering-Drawings.pdf'}
for name in ['scripts/generate-pla-enclosure.py','scripts/generate-pla-harness.py','scripts/generate-engineering-drawings.py','scripts/prepare-pla-assets.py','scripts/check-pla-mechanics.py','scripts/check-pla-meshes.py','scripts/check-pla-electronics.py','scripts/check-pla-access.py','scripts/check-pla-toolpaths.py','scripts/check-pla-coupon-toolpaths.py','scripts/generate-pla-fit-coupon.py','scripts/simulate-pla-snaps.py','scripts/package-pla-simulation.py','scripts/plot-pla-simulation.py','scripts/slice-pla-enclosure.py','assets/enclosure/pla/control-access.json','assets/enclosure/pla/simulation-check.json','assets/enclosure/pla/snap-elasticity.json','assets/enclosure/pla/design.json','assets/enclosure/pla/battery-route.json','assets/enclosure/pla/PRINTING.md','assets/enclosure/display-connection.json','assets/enclosure/battery-connection.json','assets/enclosure/pcb-mounts.json']:entries[name]=ROOT/name
archive(OUT/'ESP32-Reader-PLA-CAD.zip',entries)
files=['ESP32-Reader-PLA-A1-project.3mf','ESP32-Reader-PLA-A1.3mf','ESP32-Reader-PLA-STLs.zip','ESP32-Reader-PLA-CAD.zip','PRINTING.md','design.json','battery-route.json','geometry-check.json','mechanics-check.json','electronics-check.json','display-connection-check.json','slicer-check.json','toolpath-check.json','mesh-check.json','plate-check.json','assembled.png','rear-view.png','exploded.png']
files += ['ESP32-Reader-Snap-Coupon.3mf','ESP32-Reader-Snap-Coupon-project.3mf','coupon/front-clip-coupon.stl','coupon/rear-clip-coupon.stl','coupon-check.json','coupon-slicer-check.json','coupon-toolpath-check.json','control-access.json','access-check.json','rev-n-access-failure.json','simulation-check.json','snap-elasticity.json','snap-deformation.json','snap-simulation.png','fit-simulation.html','fit-simulation.js']
files += ['ESP32-Reader-Engineering-Drawings.pdf','assembly.html','assembly-viewer.js','assembly-model.json','THIRD_PARTY_NOTICES.txt']+[p.name for p in OUT.glob('assembly-data-*.json')]
files += [p.name for p in OUT.glob('*.glb')]+['print/'+n+'.stl' for n in names]
(OUT/'downloads.json').write_text(json.dumps({'revision':spec['revision'],'files':sorted(files)},indent=2)+'\n')
print('Packaged 8 oriented STLs, latch coupon, simulation, editable STEP/CAD sources, and download catalog')
