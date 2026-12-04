"""Nominal rigid/deformed geometry checks for the three-piece PLA prototype.

Cantilever deflection is an assumed small-deflection shape, not an FEA or a
material/fatigue certification. The reports distinguish it from rigid checks.
"""
from pathlib import Path
import itertools,json,math
import cadquery as cq
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'assets/enclosure/pla'
(OUT/'mechanics-check.json').unlink(missing_ok=True)
spec=json.loads((OUT/'design.json').read_text())
def read(n):return cq.importers.importStep(str(OUT/'step'/(n+'.step'))).val()
parts={n:read(n) for n in spec['printed_parts']};checks=[]
def clear(label,a,b):
 v=a.intersect(b).Volume();assert v<1e-4,f'{label}: {v:.6f} mm3 overlap';checks.append(v)
def glass(offset=0):return cq.Workplane('XY').rect(56.24,96.62).extrude(1.1).edges('|Z').fillet(1).val().translate((0,15.31,-4.65+offset))
for a,b in itertools.combinations(parts,2):clear(a+'/'+b,parts[a],parts[b])
for n,p in parts.items():
 assert p.isValid() and len(p.Solids())==1,n
 clear(n+'/glass',p,glass())
front=read('front-rigid-DO-NOT-PRINT');rear=read('rear-rigid-DO-NOT-PRINT')
keys=[read(f'key-{i}-DO-NOT-PRINT') for i in range(1,5)]
for i,key in enumerate(keys,1):
 for s in range(15):
  moved=key.translate((0,0,.35*s/14))
  for n,p in [('front',front),('carrier',parts['display-carrier']),('rear',rear)]:clear(f'key {i} travel {s}/{n}',moved,p)
# Assumed elastic leaf profile, sampled with lofted rectangular sections.
def leaf(x,width,lo,hi,anchor,tip,delta,axis):
 wires=[]
 for s in range(17):
  t=s/16;y=anchor+(tip-anchor)*t;d=delta*(3*t*t-t*t*t)/2
  dx,dz=(d,0) if axis=='X' else (0,d)
  wires.append(cq.Wire.makePolygon([cq.Vector(x-width/2+dx,y,lo+dz),cq.Vector(x+width/2+dx,y,lo+dz),cq.Vector(x+width/2+dx,y,hi+dz),cq.Vector(x-width/2+dx,y,hi+dz)],close=True))
 return cq.Solid.makeLoft(wires)
for x in spec['keys']['centers_x']:
 for d in [0,.175,.35]:
  shape=leaf(x,2,-6.1,-5.5,-27.5001,-42.5,d,'Z')
  clear(f'key leaf {x}/{d}/channel',shape,front)
  clear(f'key leaf {x}/{d}/glass',shape,glass())
for side in [-1,1]:
 for i,(head,anchor) in enumerate([(-33.,-53.),(47.,67.)]):
  snap=read(f'snap-{side}-{i}-DO-NOT-PRINT')
  clear(f'snap {side}/{i}/closed',snap,parts['front-bezel'])
  # The beam envelope shifts monotonically from zero at the root to 0.55 mm
  # at the hook. Checking the translated full envelope is conservative here:
  # its unshifted root already has 0.2 mm side clearance from the front wall.
  for s in range(17):
   moved=snap.translate((-side*.55,0,s*.5))
   clear(f'snap entry {side}/{i}/{s}/front',moved,parts['front-bezel'])
   clear(f'snap entry {side}/{i}/{s}/carrier',moved,parts['display-carrier'])
  # An unpressed hook must block opening, after its nominal 0.2 mm Z play.
  blocked=snap.translate((0,0,.5)).intersect(parts['front-bezel']).Volume()
  assert blocked>.1,(side,i,blocked)
for s in range(17):
 clear(f'rigid rear insertion {s}',rear.translate((0,0,s*.5)),parts['front-bezel'])
 clear(f'carrier insertion {s}',parts['display-carrier'].translate((0,0,s*.5)),parts['front-bezel'])
 clear(f'screen insertion {s}',glass(s*.5),front)
key_strain=1.5*.6*.35/(13**2);snap_strain=1.5*.6*.55/(20**2)
assert key_strain<.002 and snap_strain<.002
report={'revision':spec['revision'],'status':'pass','checks':len(checks),'maximum_overlap_mm3':round(max(checks),6),
 'printed_parts':3,'navigation_free_play_mm':.15,'navigation_hard_stop_mm':.35,'nominal_switch_compression_mm':.2,
 'snap_engagement_mm':.35,'snap_release_deflection_mm':.55,'snap_count':4,
 'estimated_key_leaf_surface_strain_percent':round(key_strain*100,4),'estimated_snap_leaf_surface_strain_percent':round(snap_strain*100,4),
 'strain_basis':'Simple small-deflection rectangular cantilever equation, epsilon=1.5*t*deflection/L^2. This is a sizing estimate, not FEA, yield/fatigue evidence or a guarantee for a particular PLA.',
 'scope':'Rigid CAD clearances and assumed deformation envelopes. Printed fit, button return, clip forces, pad compression and fatigue require a physical prototype.'}
(OUT/'mechanics-check.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2))
