"""Check screw-free PLA solids, rigid capture and sampled installation paths."""
from pathlib import Path
import itertools,json,math
import cadquery as cq
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'assets/enclosure/pla'
(OUT/'mechanics-check.json').unlink(missing_ok=True)
spec=json.loads((OUT/'design.json').read_text())
parts={n:cq.importers.importStep(str(OUT/'step'/(n+'.step'))).val() for n in spec['printed_parts']}
checks=[]
def clear(label,a,b):
 v=a.intersect(b).Volume();assert v<1e-4,f'{label}: {v:.6f} mm3 overlap';checks.append(v)
def glass(offset=0):
 return cq.Workplane('XY').rect(56.24,96.62).extrude(1.1).edges('|Z').fillet(1).val().translate((0,15.31,-4.65+offset))
for a,b in itertools.combinations(parts,2):clear(a+'/'+b,parts[a],parts[b])
for name,p in parts.items():
 assert p.isValid() and len(p.Solids())==1,name
 clear(name+'/glass',p,glass())
structure=['front-bezel','display-carrier','rear-shell']
for number in range(1,5):
 for step in range(15):
  key=parts[f'navigation-key-{number}'].translate((0,0,.35*step/14))
  for n in structure:clear(f'key {number} travel {step}/{n}',key,parts[n])
for step in range(17):
 travel=-1.6*step/16;slider=parts['power-slider'].translate((0,travel,0))
 for n in structure:clear(f'power {step}/{n}',slider,parts[n])
 actuator=cq.Workplane('XY').rect(1.5,1.3).extrude(1).val().translate((31.4529,14.905+travel,1))
 clear(f'power actuator {step}',slider,actuator)
# The rear drops at -6 mm, then slides along the four rigid capture tracks.
closed_obstacles={n:p for n,p in parts.items() if n not in ['rear-shell','quarter-turn-key']}
for step in range(17):
 dy=-6+6*step/16
 for n,p in closed_obstacles.items():clear(f'rear slide {step}/{n}',parts['rear-shell'].translate((0,dy,0)),p)
 for n,p in closed_obstacles.items():clear(f'rear drop {step}/{n}',parts['rear-shell'].translate((0,-6,step*.5)),p)
# Unlocked T key enters along Z, then turns with the head lifted out of its
# keyed recess. The head recess blocks unintended rotation once seated.
lx,ly=spec['case_locks']['latch_center'];pin=parts['quarter-turn-key'];raised=1.4
for step in range(19):
 angle=90*step/18
 moved=pin.translate((0,0,raised)).rotate((lx,ly,0),(lx,ly,1),angle)
 for n,p in closed_obstacles.items():clear(f'key turn {step}/{n}',moved,p)
 clear(f'key turn {step}/rear',moved,parts['rear-shell'])
for step in range(25):
 moved=pin.rotate((lx,ly,0),(lx,ly,1),90).translate((0,0,raised+step*.8))
 for n,p in closed_obstacles.items():clear(f'key insertion {step}/{n}',moved,p)
 clear(f'key insertion {step}/rear',moved,parts['rear-shell'])
for step in range(17):
 clear(f'screen insertion {step}',glass(step*.5),parts['front-bezel'])
 for name in ['display-carrier']+[f'pcb-shoe-{i}' for i in range(1,5)]:
  moved=parts[name].translate((0,0,step*.5))
  clear(f'carrier insertion {step}/{name}',moved,parts['front-bezel'])
  clear(f'carrier glass {step}/{name}',moved,glass())
# Each PCB shoe enters radially while the carrier is outside the case.
mounts=json.loads((ROOT/'assets/enclosure/pcb-mounts.json').read_text())['mounts']
for i,m in enumerate(mounts,1):
 side=1 if m['x']>0 else -1
 for step in range(13):clear(f'pcb shoe {i} insertion {step}',parts[f'pcb-shoe-{i}'].translate((side*step*.5,0,0)),parts['display-carrier'])
blocked={
 'rear_lift_with_T_heads':parts['rear-shell'].translate((0,0,.5)).intersect(parts['front-bezel']).Volume(),
 'reverse_slide_with_key':parts['rear-shell'].translate((0,-1.0,0)).intersect(pin).Volume(),
 'key_rotation_in_recess':pin.rotate((lx,ly,0),(lx,ly,1),15).intersect(parts['rear-shell']).Volume(),
 'key_withdrawal_without_turn':pin.translate((0,0,3.0)).intersect(parts['front-bezel']).Volume(),
}
assert all(v>.1 for v in blocked.values()),blocked
report={'revision':spec['revision'],'status':'pass','checks':len(checks),'maximum_overlap_mm3':round(max(checks),6),
 'blocked_release_paths_overlap_mm3':{k:round(v,5) for k,v in blocked.items()},
 'rear_slide_mm':6,'rear_slide_samples':17,'rear_drop_samples':17,'latch_turn_samples':19,'latch_insertion_samples':25,
 'case_capture_z_clearance_mm':.15,'glass_edge_clearance_mm':[.33,.34],'navigation_free_play_mm':.15,
 'navigation_hard_stop_mm':.35,'nominal_switch_compression_mm':.2,'pcb_locating_pin_radial_clearance_mm':.2,
 'scope':'Rigid nominal geometry and sampled assembly paths. Printed fit, latch retention, wear, switch forces and pad compression require a physical prototype.'}
(OUT/'mechanics-check.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2))
