"""PLA fit prototype: tapered outward snaps, guided controls and supported PCB ribs."""
from pathlib import Path
import json,math
import cadquery as cq
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'assets/enclosure/pla'
SPEC=json.loads((OUT/'design.json').read_text())
ACCESS=json.loads((OUT/'control-access.json').read_text())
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
# Carrier edge reliefs preserve clearance around the closure features.
for side in [-1,1]:
 for y in SPEC['closure']['centers_y_mm']:
  edge=SPEC['carrier_snap_relief_edge_x_mm']
  carrier=carrier.cut(rect(4,13,carrier_z-.1,1.5,side*(edge+2),y,.2))
rear=rect(W,H,SPEC['rear_seam_z'],rear_z,y=Y,r=6).cut(rect(W-2*wall,H-2*wall,SPEC['rear_seam_z']-.1,inner_z,y=Y,r=6-wall))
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
snaps={}
# Long wall tabs flex outward into open air, away from the PCB and rockers.
# The matching receiver is recessed so the tabs stay inside the 75 mm body.
for side in [-1,1]:
 for i,y in enumerate(SPEC['closure']['centers_y_mm']):
  rear=rear.cut(rect(4,7.4,SPEC['rear_seam_z']-.1,9.3,side*37.4,y))
  profile=cq.Workplane('XZ').moveTo(36.7,-7.0).lineTo(37.5,-7.0).lineTo(37.5,inner_z+.05).lineTo(35.5,inner_z+.05).threePointArc((36.12,10.1),(36.3,9.3)).close()
  beam=profile.extrude(6).val().translate((0,y+3,0))
  hook=xz([(36.7,-8.3),(37.5,-8.3),(37.5,-7.0),(35.6,-7.0),(35.6,-7.2)],y,6)
  root_block=rect(2.0,8,9.3,inner_z+.05,36.5,y)
  snap=fuse(beam,hook,root_block)
  root_edges=[e for e in snap.Edges() if abs(e.Center().x-36.3)<1e-4 and abs(e.Center().z-9.3)<1e-4 and e.Length()>5.9]
  assert len(root_edges)==1,[(e.Center().toTuple(),e.Length()) for e in root_edges]
  snap=snap.Solids()[0].fillet(.6,root_edges)
  if side<0:snap=snap.mirror('YZ')
  snaps[f'snap-{side}-{i}']=snap
  front=fuse(front,rect(2.4,9,-6.5,-.5,side*35.0,y,.2))
  pocket=[(34.5,front_z-.1),(38,front_z-.1),(38,-.4),(36.2,-.4),(36.2,-6.5),(35.3,-6.5),(34.5,-7.3)]
  front=front.cut(xz([(side*x,z) for x,z in pocket],y,7.4))
# Registration lugs enter before the hooks reach their receiver lands.
# The free side gap is 0.4 mm; taper the entry instead of forcing four tabs to align the lid.
for side in [-1,1]:
 outer=W/2-wall-SPEC['closure']['locator_clearance_mm']
 lug=xz([(outer-2,carrier_z-.05),(outer,carrier_z-.05),(outer,8),(outer-.7,9),(outer-2,9)],0,8)
 if side<0:lug=lug.mirror('YZ')
 front=fuse(front,lug)
# End registration uses clear space below the tail and outside the glass corner.
front=fuse(front,rect(8,2,-4.0,8.0,0,-53.6,.25),rect(8,1.3,7.95,9.0,0,-53.25,.2))
front=fuse(front,rect(3,2,carrier_z-.05,8.0,31,64.6,.25),rect(3,1.3,7.95,9.0,31,64.25,.2))
carrier=carrier.cut(rect(4,4,carrier_z-.1,1.5,31,65.3,.2))
# Keep the microSD access; functional USB and control paths are defined below.
opening=rect(16,19,-.6,4.3,-37,-18.5);front=front.cut(opening);rear=rear.cut(opening)
# Move the local USB wall inward by 3.65 mm. The board itself stays fixed.
u=ACCESS['usb'];face=u['recess_face_x'];local_wall=u['local_wall_mm'];uy=u['center_y']
# A rounded XY indentation makes the complete local wall shallower, above and below the port.
for name in ['front','rear']:
 part=locals()[name];part=part.cut(rect(12,22,front_z-.2,rear_z+.2,face+6,uy,2))
 jambs=rect(6,26,front_z if name=='front' else SPEC['rear_seam_z'],-.5 if name=='front' else rear_z,face-local_wall+3,uy).cut(rect(12,22,front_z-.2,rear_z+.2,face+6,uy,2))
 part=fuse(part,jambs.intersect(rect(W,H,front_z-.2,rear_z+.2,y=Y,r=6)))
 # Hollow the added wall to the same internal front/back depths as the rest of the shell.
 if name=='front':part=part.cut(rect(8,19,carrier_z,-.4,face-local_wall-4,uy,1))
 else:part=part.cut(rect(8,19,SPEC['rear_seam_z']-.1,inner_z,face-local_wall-4,uy,1))
 # Generous cable-body aperture, including clearance below the PCB.
 cut=rect(20,u['opening_mm'][0],u['center_z']-u['opening_mm'][1]/2,u['center_z']+u['opening_mm'][1]/2,39,uy,1.5)
 part=part.cut(cut)
 if name=='front':front=part
 else:rear=part
# Remove the carrier's former cable-body obstruction and shorten its upper right fence.
carrier=carrier.cut(rect(8,29,carrier_z-.1,1.5,35.4,uy,1))
# Flat printed side keys drop into open guide slots before the cover closes.
# Their inner shoulders prevent pull-out; the existing metal switches supply the return force.
controls={}
for b in ACCESS['side_buttons']:
 y=b['center_y'];z=b['center_z'];key=b['key'];tip=b['actuator_face_x']-ACCESS['button']['free_play_mm'];lo=z-1.6;hi=z+1.6
 # Both axial stops and the guide belong to the carrier, beside the PCB.
 bridge=rect(3.7,7,carrier_z,seat_z,-33.25,y,.3)
 boss=rect(2.45,6.2,seat_z-.05,hi+.4,-33.875,y,.3)
 carrier=fuse(carrier,bridge,boss)
 carrier=carrier.cut(rect(4.0,3.4,lo-ACCESS['button']['guide_bottom_gap_mm'],6,-34.375,y,.2))
 opening=rect(8,7.2,lo-.6,hi+.6,-39,y,.3)
 rear=rear.cut(opening);front=front.cut(opening)
 # A narrow tongue closes the U guide without depending on cover X position.
 shelf=rect(3.25,6.5,hi+.9,hi+2.1,-33.925,y,.3)
 tongue=rect(2.65,2.8,hi+.3,hi+1.4,-33.875,y,.2)
 rear=fuse(rear,shelf,tongue)
 cap=fuse(rect(1.2,6,lo,hi,-38.5,y,.5),rect(5.9,2.4,lo,hi,-34.95,y,.3),rect(.65,5,lo,hi,-32.325,y,.25),rect(.6,4.8,lo,hi,-35.85,y,.2))
 nose=xz([(-32.7,lo),(-31.85,z-.25),(tip,z-.25),(tip,z+.3),(-31.85,z+.3),(-32.7,hi)],y,1.2)
 cap=fuse(cap,nose);controls[key]=cap
# A cup at the end of the slider extension encloses only the real switch lever.
# The cap slides along Y; its flange is captured behind the wall.
st=ACCESS['slider'];sy=st['rest_center_y'];sz=st['center_z'];bottom=.1;top=2.9
cup=rect(2.4,3.9,bottom,top,32.6,sy,.25)
cup=cup.cut(rect(2.0,2.3,.6,2.4,32.0,sy,.1))
slider=fuse(cup,rect(4.9,2.4,bottom,top,35.25,sy,.25),rect(.8,7.5,bottom,3.5,35.1,sy,.3),rect(1.3,5,bottom,3.5,38.35,sy,.4))
# Bevel the fork underside so its permitted inward float stays above the PCB.
slider=slider.cut(xz([(30.5,-.2),(32.5,-.2),(32.5,0),(31.4,1.1),(30.5,1.1)],sy,5))
controls['slider-cap']=slider
guide_y=st['body_center_y']-.1
rear=rear.cut(rect(10,6.6,-.5,3.2,37.5,guide_y,.25))
# The outer counterbore clears the thumb head even with cover misalignment.
rear=rear.cut(rect(8,9.0,-.5,4.0,40.8,guide_y,.4))
# Close the open-bottom slider guide with a short land on the front bezel.
front=fuse(front,rect(2,5.6,-.55,-.2,36.5,guide_y,.2))
hull=rect(W,H,front_z-.1,rear_z+.1,y=Y,r=6);rear_rigid=rear.intersect(hull);rear=fuse(rear,*snaps.values()).intersect(hull)
parts={'front-bezel':front.clean(),'display-carrier':carrier.clean(),'rear-shell':rear.clean(),**rockers,**controls}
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
