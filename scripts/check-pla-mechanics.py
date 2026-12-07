"""Rigid assembly, control motion, and elastic snap closure of the PLA case."""
from pathlib import Path
import itertools,json,math
import cadquery as cq
import numpy as np
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'assets/enclosure/pla';(OUT/'mechanics-check.json').unlink(missing_ok=True)
spec=json.loads((OUT/'design.json').read_text());access=json.loads((OUT/'control-access.json').read_text())
def read(n):return cq.importers.importStep(str(OUT/'step'/(n+'.step'))).val()
parts={n:read(n) for n in spec['printed_parts']};checks=[]
def clear(label,a,b):
 v=a.intersect(b).Volume();assert v<1e-4,f'{label}: {v:.6f} mm3 overlap';checks.append(v)
def box(w,h,t,x,y,z):return cq.Workplane('XY').rect(w,h).extrude(t).val().translate((x,y,z))
glass=cq.Workplane('XY').rect(56.24,96.62).extrude(1.1).edges('|Z').fillet(1).val().translate((0,15.31,-4.65))
bx,by,bz=spec['battery_center_mm'];battery=box(49.2,68.8,5.6,bx,by,bz-2.8)
for a,b in itertools.combinations(parts,2):clear(a+'/'+b,parts[a],parts[b])
for n,p in parts.items():
 assert p.isValid() and len(p.Solids())==1,n
 clear(n+'/glass',p,glass);clear(n+'/battery',p,battery)
for name,mid in [('rocker-left',-22),('rocker-right',22)]:
 for angle in np.linspace(-5.5,5.5,23):
  moved=parts[name].rotate((mid,-42.5,-4.2),(mid,-41.5,-4.2),float(angle))
  for n in ['front-bezel','display-carrier','rear-shell']:clear(f'{name} angle {angle:.1f}/{n}',moved,parts[n])
# Keys are located and travel-limited by the carrier, sharing the PCB datum.
for b in access['side_buttons']:
 for travel in np.linspace(0,access['button']['maximum_key_travel_mm'],16):
  moved=parts[b['key']].translate((float(travel),0,0))
  for n in ['front-bezel','display-carrier','rear-shell']:clear(f"{b['key']} stroke {travel:.3f}/{n}",moved,parts[n])
# The upper key float occurs with the +0.2 mm closure-stack case.
for b in access['side_buttons']:
 for dy,dz,travel in itertools.product([-.5,.5],[-access['button']['guide_bottom_gap_mm'],.5],[0,.45]):
  moved=parts[b['key']].translate((travel,dy,dz))
  for n in ['front-bezel','display-carrier','rear-shell']:
   fixed=parts[n].translate((0,0,.2)) if n=='rear-shell' and dz>.3 else parts[n]
   clear(f"{b['key']} guide play {dy}/{dz}/{travel}/{n}",moved,fixed)
for axial in [0,-access['slider']['maximum_inward_float_mm']]:
 for travel in np.linspace(*access['slider']['cap_travel_y_mm'],29):
  moved=parts['slider-cap'].translate((axial,float(travel),0))
  for n in ['front-bezel','display-carrier','rear-shell']:clear(f'slider stroke {axial},{travel:.3f}/{n}',moved,parts[n])
rigid=read('rear-rigid-DO-NOT-PRINT')
# Full rigid cover insertion, including simultaneous lateral positioning error.
for dx,dy in [(0,0),(-.3,-.2),(-.3,.2),(.3,-.2),(.3,.2)]:
 for lift in np.linspace(0,12,25):
  moved=rigid.translate((dx,dy,float(lift)))
  for name in ['front-bezel','display-carrier']:
   clear(f'cover insertion {dx},{dy},{lift}/{name}',moved,parts[name])
  for key in ['reset-key','power-key']:clear(f'cover insertion {dx},{dy},{lift}/{key}',moved,parts[key])
  for slider_y in [access['slider']['cap_travel_y_mm'][0],0,access['slider']['cap_travel_y_mm'][1]]:
   clear(f'cover insertion {dx},{dy},{lift}/slider {slider_y}',moved,parts['slider-cap'].translate((min(dx,0),slider_y,0)))
# Reconstruct the exposed flexible portion from the solid-FEM centreline.
# The root remains on the rigid cover. No whole-tab translation is used.
elastic=json.loads((OUT/'snap-elasticity.json').read_text());fine=next(c for c in elastic['cases'] if c['case']=='revised-snap' and c['mesh_size_mm']==.45);line=fine['centerline'];z=np.array(line['z_mm']);ux=np.array(line['displacement_x_mm']);uz=np.array(line['displacement_z_mm']);slope=np.gradient(ux,z)
nominal_hook=read('snap-1-0-DO-NOT-PRINT').intersect(box(10,10,1.3,36,-45,-8.3))
def bent(delta):
 scale=delta/fine['prescribed_x_mm'];wires=[]
 for zz in np.linspace(-7,2,19):
  inner=36.7+(36.3-36.7)*(zz+7)/16.3;cx=(inner+37.5)/2;t=37.5-inner;shift=float(np.interp(zz,z,ux))*scale;dz=float(np.interp(zz,z,uz))*scale;angle=math.atan(float(np.interp(zz,z,slope))*scale);c,s=math.cos(angle),math.sin(angle)
  points=[cq.Vector(cx+shift+a*c,b,zz+dz-a*s) for a,b in [(-t/2,-3),(t/2,-3),(t/2,3),(-t/2,3),(-t/2,-3)]];wires.append(cq.Wire.makePolygon(points))
 beam=cq.Solid.makeLoft(wires)
 angle=math.degrees(math.atan(slope[0]*scale));hook=nominal_hook.translate((0,45,0)).rotate(((36.7+37.5)/2,0,-7),((36.7+37.5)/2,1,-7),angle).translate((float(ux[0])*scale,0,float(uz[0])*scale))
 return beam.fuse(hook).clean()
# Cache deflection states, then find a collision-free engagement path at each height.
deflections=np.linspace(0,spec['closure']['maximum_deflection_mm'],25);bent_shapes=[bent(float(d)) for d in deflections];poses=[];maximum_required=0.;blocked=[]
for side in [-1,1]:
 for cy in spec['closure']['centers_y_mm']:
  shapes=[s if side>0 else s.mirror('YZ') for s in bent_shapes]
  for dx,dy in [(0,0),(-.3,-.2),(.3,.2)]:
   print(f'Checking elastic closing path: side={side}, Y={cy}, offset={dx},{dy}',flush=True)
   for lift in np.linspace(0,9,37):
    feasible=None
    for d,shape in zip(deflections,shapes):
     moved=shape.translate((dx,cy+dy,float(lift)))
     volume=moved.intersect(parts['front-bezel']).Volume()
     if volume<1e-4 and (d==0 or moved.distance(parts['front-bezel'])>=.08):feasible=float(d);checks.append(volume);break
    assert feasible is not None,f'Snap cannot close: side {side}, Y {cy}, offset {dx},{dy}, lift {lift}'
    maximum_required=max(maximum_required,feasible)
    if side==1 and cy==spec['closure']['centers_y_mm'][0] and dx==dy==0:poses.append({'lift_mm':float(lift),'deflection_mm':feasible})
   # Closure-stack errors must still leave a relaxed, engaged hook.
   for stack in [-.2,0,.2]:
    relaxed=shapes[0].translate((dx,cy+dy,stack));clear(f'relaxed catch {side},{cy},{dx},{dy},{stack}',relaxed,parts['front-bezel'])
    v=relaxed.translate((0,0,.9)).intersect(parts['front-bezel']).Volume();assert v>.01,f'No retention at {side},{cy},{dx},{dy},{stack}';blocked.append(v)
for lift in np.linspace(0,10,21):
 clear(f'screen insertion {lift}',glass.translate((0,0,float(lift))),parts['front-bezel'])
 clear(f'carrier insertion {lift}',parts['display-carrier'].translate((0,0,float(lift))),parts['front-bezel'])
contact=[]
for x in spec['hard_stop_centers_x_mm']:
 for y,depth in zip(spec['hard_stop_centers_y_mm'],spec['hard_stop_depths_mm']):
  probe=cq.Workplane('XY').rect(6,depth).extrude(.1).edges('|Z').fillet(.8).val().translate((x,y,spec['pcb_seat_z']-.05));area=probe.intersect(parts['display-carrier']).Volume()/.05;assert area>=12,(x,y,area);contact.append(round(area,3))
report={'revision':spec['revision'],'status':'pass','checks':len(checks)+len(contact)+len(blocked),'maximum_overlap_mm3':round(max(checks),6),'printed_parts':len(parts),'hard_stop_contact_mm2':contact,'snap_motion':'Cross-sections rotated and displaced from the 3D quadratic-solid FEM centreline; hook follows its end section','closure_path_poses':poses,'maximum_required_snap_deflection_mm':maximum_required,'maximum_analyzed_deflection_mm':fine['prescribed_x_mm'],'lateral_cover_offsets_mm':{'X':[-.3,.3],'Y':[-.2,.2]},'closure_stack_offsets_mm':[-.2,0,.2],'nominal_retaining_play_mm':.5,'blocked_opening_min_overlap_mm3':min(blocked),'scope':'Nominal supplier-sized assembly and stated cover positioning/stack offsets; elastic material assumptions apply. Not physical fit or strength certification.'}
(OUT/'mechanics-check.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2))
