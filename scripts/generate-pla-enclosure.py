"""Slim PLA case: broad snaps, solid rockers and supported PCB ribs."""
from pathlib import Path
import json,math
import cadquery as cq
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'assets/enclosure/pla'
SPEC=json.loads((OUT/'design.json').read_text())
MOUNTS=json.loads((ROOT/'assets/enclosure/pcb-mounts.json').read_text())['mounts']
for d in ['stl','step','brep']:(OUT/d).mkdir(exist_ok=True)
def rect(w,h,lo,hi,x=0,y=0,r=0):
 p=cq.Workplane('XY').center(x,y).rect(w,h).extrude(hi-lo)
 if r:p=p.edges('|Z').fillet(r)
 return p.val().translate((0,0,lo))
def circle(d,lo,hi,x,y):return cq.Workplane('XY').center(x,y).circle(d/2).extrude(hi-lo).val().translate((0,0,lo))
def fuse(a,*rest):
 for b in rest:a=a.fuse(b)
 return a.clean()
def between(a,b,d):
 v=cq.Vector(*b)-cq.Vector(*a);return cq.Solid.makeCylinder(d/2,v.Length,cq.Vector(*a),v.normalized())
def frame(w,h,iw,ih,lo,hi,y=15.31,iy=18.22):return rect(w,h,lo,hi,y=y,r=1.2).cut(rect(iw,ih,lo-.1,hi+.1,y=iy,r=.8)).clean()
def xz(profile,y,width):return cq.Workplane('XZ').polyline(profile).close().extrude(width).val().translate((0,y+width/2,0))
W,H,_=SPEC['outside_mm'];Y=SPEC['center_y'];front_z=SPEC['front_z'];carrier_z=SPEC['carrier_front_z'];seat_z=SPEC['pcb_seat_z'];rear_z=SPEC['rear_outer_z'];inner_z=SPEC['rear_inner_z'];wall=SPEC['wall_mm']
bx,by,bz=SPEC['battery_center_mm'];battery_bottom=bz-2.8
key_x=SPEC['keys']['centers_x'];rockers={}
snap_x=SPEC['closure']['center_x_mm'];snap_shift=snap_x-34.5
front=rect(W,H,front_z,-.5,y=Y,r=6).cut(rect(W-2*wall,H-2*wall,carrier_z,-.4,y=Y,r=6-wall))
front=front.cut(rect(52.8,87.2,front_z-.1,1.3,y=18.22,r=1.8)).cut(rect(56.9,97.3,-4.8,1.3,y=15.31,r=1.3))
front=front.cut(rect(24.4,24,-3.95,1.4,0,-43))
for mid,name in [(-22,'rocker-left'),(22,'rocker-right')]:
 for x in [mid-5.5,mid+5.5]:front=front.cut(rect(9.8,6.4,front_z-.1,1.4,x,-42.5,.8))
 front=front.cut(rect(22.4,7.0,-7.4,1.4,mid,-42.5,.6))
 # Broad compression fulcrum and stops grow directly from the bezel floor.
 front=fuse(front,rect(1.6,7,-7.4,-6.2,mid,-42.5),*[rect(1.2,1.0,-7.4,-7.2,mid+q,-45.7) for q in [-10.2,10.2]])
 bar=rect(21,6,-6.2,-4.2,mid,-42.5,.7).cut(rect(4.4,6.2,-6.3,-5.5,mid,-42.5))
 for x in [mid-5.5,mid+5.5]:
  cap=cq.Workplane('YZ').polyline([(-45.5,-6.2),(-43.3,-8.4),(-40.5,-8.4),(-40.5,-4.8),(-44.5,-4.8),(-44.5,-6.2)]).close().extrude(8).val().translate((x-4,0,0))
  bar=fuse(bar,cap,cq.Solid.makeCone(1.8,1.1,.6,cq.Vector(x,-42.5,-4.2)))
 bar=fuse(bar,between((mid,-45.5,-4.2),(mid,-39.5,-4.2),4))
 rockers[name]=bar
carrier=rect(65.6,SPEC['carrier_height_mm'],carrier_z,seat_z,y=SPEC['carrier_center_y'],r=3)
carrier=carrier.cut(rect(54.3,92.1,carrier_z-.1,seat_z+.1,y=16.25,r=.7)).cut(rect(24.4,27,carrier_z-.1,seat_z+.1,0,-43)).cut(rect(37.5,6,carrier_z-.1,seat_z+.1,10.75,-49))
for m in MOUNTS:carrier=fuse(carrier,circle(7,carrier_z,seat_z,m['x'],m['y']))
carrier=carrier.cut(rect(1.1,1.2,carrier_z-.1,seat_z+.1,27.24,-4.025))
for x in key_x:carrier=carrier.cut(rect(5.6,4.2,carrier_z-.1,seat_z+.1,x,-42.5,.6))
for mid in [-22,22]:
 carrier=carrier.cut(rect(22.4,7,-3.3,-2.8,mid,-42.5,.3))
 carrier=carrier.cut(between((mid,-45.8,-4.2),(mid,-39.2,-4.2),4.4))
# Broad corner fences replace the four easily chipped locating pins.
for side in [-1,1]:
 for fence in SPEC['pcb_side_fences']:
  carrier=fuse(carrier,rect(1.3,fence['length_mm'],-.85,1.4,side*32.15,fence['center_y_mm'],.2))
 carrier=fuse(carrier,rect(4.3,2,-.85,1.4,side*30.65,49.3,.2))
carrier=fuse(carrier,rect(6,2,-.85,1.4,-23,-48.3,.2))
# Reliefs preserve the full inward latch travel after narrowing the shell.
for side in [-1,1]:
 for y in SPEC['closure']['centers_y_mm']:
  edge=SPEC['carrier_snap_relief_edge_x_mm']
  carrier=carrier.cut(rect(4,13,carrier_z-.1,1.5,side*(edge+2),y,.2))
rear=rect(W,H,-.3,rear_z,y=Y,r=6).cut(rect(W-2*wall,H-2*wall,-.4,inner_z,y=Y,r=6-wall))
# Thick, straight hard-stop columns are all continuous with the rear floor.
for x in SPEC['hard_stop_centers_x_mm']:
 for y,depth in zip(SPEC['hard_stop_centers_y_mm'],SPEC['hard_stop_depths_mm']):rear=fuse(rear,rect(6,depth,seat_z,inner_z+.05,x,y,.8))
# Supported outboard ribs and short chamfered pressure feet. No hanging arms.
for m in MOUNTS:
 x,y=m['x'],m['y'];side=1 if x>0 else -1
 rib_end=W/2-wall+.05
 rib=rect(rib_end-abs(x),3.2,3.2,inner_z+.05,side*(rib_end+abs(x))/2,y,.4)
 neck=circle(3.2,3.2,inner_z+.05,x,y)
 transition=cq.Solid.makeCone(2.2,1.6,.8,cq.Vector(x,y,3.2))
 rear=fuse(rear,rib,neck,transition,circle(4.4,1.1,3.21,x,y))
guide_gap=SPEC['battery_guide_clearance_mm']
for x in [bx-(24.6+guide_gap+.8),bx+(24.6+guide_gap+.8)]:rear=fuse(rear,rect(1.6,70.2,battery_bottom-.4,inner_z+.05,x,by,.3))
rear=fuse(rear,rect(50.2,1.6,battery_bottom-.4,inner_z+.05,bx,by-(34.4+guide_gap+.8),.3))
# The right-side wire return now clears the battery guide without a cutout.
snaps={};snap_hooks={}
for side in [-1,1]:
 for i,y in enumerate(SPEC['closure']['centers_y_mm']):
  # The receiver, bay and hook move together, retaining the original bite.
  receiver=rect(2.4,15,carrier_z,-.5,side*(W/2-1.2),y,.2)
  front=fuse(front,receiver.intersect(rect(W,H,carrier_z,-.5,y=Y,r=6)))
  # Vertical tabs start on the rear floor; the hook grows outward at <45°.
  beam=rect(1.4,12,-3.2,inner_z-1.95,side*snap_x,y,SPEC['closure']['beam_plan_corner_radius_mm'])
  wa=cq.Workplane('XY').center(side*snap_x,y).rect(1.4,12).wire().val().translate((0,0,inner_z-2.0))
  wb=cq.Workplane('XY').center(side*snap_x,y).rect(2.2,14).wire().val().translate((0,0,inner_z+.05))
  root=cq.Solid.makeLoft([wa,wb])
  hook=xz([(side*(x+snap_shift),z) for x,z in [(33.8,-3.8),(35.1,-3.8),(35.85,-2.8),(35.85,-2.4),(35.1,-1.6),(33.8,-1.6)]],y,12)
  snaps[f'snap-{side}-{i}']=fuse(beam,root,hook)
  # Clearance bay and sloping receiver give 0.15 mm nominal closure play.
  bay=rect(2.5,13,-4.25,1.4,side*(34.3+snap_shift),y,.3)
  pocket=xz([(side*(x+snap_shift),z) for x,z in [(35.45,-4.25),(38.2,-4.25),(38.2,-2.25),(35.85,-2.25),(35.45,-1.8233)]],y,13)
  front=front.cut(bay).cut(pocket)
for x,y,width,low,high in [(37,36.3,16,-1.6,5.6),(-37,-18.5,19,-.6,4.3),(37,14.105,10,-1,3.5)]:
 opening=rect(16,width,min(low,-.5),high,x,y)
 front=front.cut(opening);rear=rear.cut(opening)
scallop=cq.Solid.makeSphere(5.2,cq.Vector(W/2,14.105,1.1));front=front.cut(scallop);rear=rear.cut(scallop)
for y in [-31.007,23.073]:rear=rear.cut(between((-41,y,8),(-29.44,y,2.22),2))
hull=rect(W,H,-4.3,rear_z+.1,y=Y,r=6);rear_rigid=rear.intersect(hull);rear=fuse(rear,*snaps.values()).intersect(hull)
parts={'front-bezel':front.clean(),'display-carrier':carrier.clean(),'rear-shell':rear.clean(),**rockers}
pads={'front-screen-frame':frame(59,99,52.8,87.2,-4.8,-4.65),'rear-screen-frame':frame(59,99,54.4,92.3,-3.55,-3.2,iy=16.25).cut(rect(24.4,8,-3.65,-3.1,0,-33.5))}
for i,m in enumerate(MOUNTS):pads[f'PCB-pressure-pad-{i}']=circle(4.4,.8,1.1,m['x'],m['y']).cut(circle(2.8,.7,1.2,m['x'],m['y']))
report={'revision':SPEC['revision'],'parts':{},'scope':'Valid nominal CAD solids; physical fit, force and fatigue remain untested.'}
for name,shape in parts.items():
 assert shape.isValid() and len(shape.Solids())==1,(name,len(shape.Solids()))
 b=shape.BoundingBox();report['parts'][name]={'solids':1,'volume_mm3':round(shape.Volume(),3),'bounds_mm':[[round(b.xmin,4),round(b.xmax,4)],[round(b.ymin,4),round(b.ymax,4)],[round(b.zmin,4),round(b.zmax,4)]]}
 for kind in ['step','brep']:cq.exporters.export(shape,str(OUT/kind/(name+'.'+kind)))
 cq.exporters.export(shape,str(OUT/'stl'/(name+'.stl')),tolerance=.025,angularTolerance=.08)
gauges={'rear-rigid':rear_rigid,**snaps}
for name,shape in gauges.items():
 cq.exporters.export(shape,str(OUT/'step'/(name+'-DO-NOT-PRINT.step')))
 cq.exporters.export(shape,str(OUT/'stl'/(name+'-DO-NOT-PRINT.stl')),tolerance=.025,angularTolerance=.08)
cq.exporters.export(cq.Compound.makeCompound(list(pads.values())),str(OUT/'stl/screen-padding-DO-NOT-PRINT.stl'),tolerance=.025,angularTolerance=.08)
assembly=cq.Assembly(name='ESP32-Reader-'+SPEC['revision'])
for n,s in {**parts,**pads}.items():assembly.add(s,name=n)
assembly.save(str(OUT/'enclosure-assembly.step'));(OUT/'geometry-check.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2))
