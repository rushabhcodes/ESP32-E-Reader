"""Rigid fit, rocker motion and upright snap-envelope checks for Rev. L."""
from pathlib import Path
import itertools,json,math
import cadquery as cq
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'assets/enclosure/pla';(OUT/'mechanics-check.json').unlink(missing_ok=True)
spec=json.loads((OUT/'design.json').read_text())
def read(n):return cq.importers.importStep(str(OUT/'step'/(n+'.step'))).val()
parts={n:read(n) for n in spec['printed_parts']};checks=[]
def clear(label,a,b):
 v=a.intersect(b).Volume();assert v<1e-4,f'{label}: {v:.6f} mm3 overlap';checks.append(v)
def box(w,h,t,x,y,z):return cq.Workplane('XY').rect(w,h).extrude(t).val().translate((x,y,z))
glass=cq.Workplane('XY').rect(56.24,96.62).extrude(1.1).edges('|Z').fillet(1).val().translate((0,15.31,-4.65))
battery=box(49.2,68.8,5.6,1.25,-8.5,6.5)
for a,b in itertools.combinations(parts,2):clear(a+'/'+b,parts[a],parts[b])
for n,p in parts.items():
 assert p.isValid() and len(p.Solids())==1,n
 clear(n+'/glass',p,glass);clear(n+'/battery',p,battery)
for name,mid in [('rocker-left',-22),('rocker-right',22)]:
 for s in range(23):
  angle=-5.5+11*s/22;moved=parts[name].rotate((mid,-42.5,-4.2),(mid,-41.5,-4.2),angle)
  for n in ['front-bezel','display-carrier','rear-shell']:clear(f'{name} angle {angle:.1f}/{n}',moved,parts[n])
# The rigid rear drops straight; the four hook envelopes retract inward only
# during engagement/release. Root deformation and snap forces need a prototype.
rigid=read('rear-rigid-DO-NOT-PRINT')
for s in range(17):clear(f'rigid rear insertion {s}',rigid.translate((0,0,s*.5)),parts['front-bezel'])
blocked=[]
for side in [-1,1]:
 for i in range(2):
  snap=read(f'snap-{side}-{i}-DO-NOT-PRINT')
  clear(f'snap closed {side}/{i}',snap,parts['front-bezel'])
  for s in range(17):
   moved=snap.translate((-side*.45,0,s*.5));clear(f'snap entry {side}/{i}/{s}',moved,parts['front-bezel']);clear(f'snap/carrier {side}/{i}/{s}',moved,parts['display-carrier'])
  v=snap.translate((0,0,.5)).intersect(parts['front-bezel']).Volume();assert v>.1,v;blocked.append(v)
for s in range(17):
 clear(f'screen insertion {s}',glass.translate((0,0,s*.5)),parts['front-bezel'])
 clear(f'carrier insertion {s}',parts['display-carrier'].translate((0,0,s*.5)),parts['front-bezel'])
report={'revision':spec['revision'],'status':'pass','checks':len(checks),'maximum_overlap_mm3':round(max(checks),6),'printed_parts':5,'rocker_angle_range_deg':[-5.5,5.5],'rocker_samples_each':23,'snap_minimum_thickness_mm':1.4,'snap_width_mm':12,'snap_retraction_envelope_mm':.45,'blocked_opening_overlaps_mm3':blocked,'scope':'Nominal rigid geometry and assumed snap retraction envelopes, not force, fatigue or physical fit certification.'}
(OUT/'mechanics-check.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2))
