"""Rev. K: three-piece PLA case, inspired by Adafruit's screwless PLA cases.

The integrated short-travel keys and shallow occasional-use snap catches use
long, lightly deflected leaves. Force and fatigue still require a real print.
"""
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
 v=cq.Vector(*b)-cq.Vector(*a)
 return cq.Solid.makeCylinder(d/2,v.Length,cq.Vector(*a),v.normalized())
def frame(w,h,iw,ih,lo,hi,y=15.31,iy=18.22):
 return rect(w,h,lo,hi,y=y,r=1.2).cut(rect(iw,ih,lo-.1,hi+.1,y=iy,r=.8)).clean()
W,H,_=SPEC['outside_mm'];Y=7.;front_z=-8.4;carrier_z=-3.2;seat_z=-.8;rear_z=11.8;inner_z=9.8
key_x=SPEC['keys']['centers_x']
front=rect(W,H,front_z,1.2,y=Y,r=6)
front=front.cut(rect(W-4.8,H-4.8,carrier_z,1.3,y=Y,r=3.6))
front=front.cut(rect(52.8,87.2,front_z-.1,1.3,y=18.22,r=1.8))
front=front.cut(rect(56.9,97.3,-4.8,1.3,y=15.31,r=1.3))
front=front.cut(rect(24.4,24,-3.95,1.4,0,-43))
keys={};leaves={}
for i,x in enumerate(key_x,1):
 front=front.cut(rect(9.8,4.6,front_z-.1,1.4,x,-42.5,1.6))
 front=front.cut(rect(11.4,6.6,-4.92,1.4,x,-42.5,1.8))
 # Blind leaf channel: 0.4 mm below, 0.5 mm above, 0.6 mm each side.
 # Its thin roof supports the glass seat; the 15 mm leaf bridges between
 # the bed-printed key face and its root. No loose key is assembled.
 front=front.cut(rect(3.2,15,-6.5,-5.0,x,-35.0))
 stop=rect(10.8,8,-3.77,-3.2,x,-42.5,1.1).cut(rect(5.6,4.2,-3.9,-3.1,x,-42.5,.6))
 front=fuse(front,stop,rect(10.8,.7,-6.4,-3.2,x,-46.15))
 key=rect(9.2,4,front_z,-4.9,x,-42.5,1.5)
 key=fuse(key,rect(10.8,6,-4.92,-4.12,x,-42.5,1.8),circle(2.2,-4.13,-3.46,x,-42.5))
 keys[f'key-{i}']=key
 leaves[f'key-leaf-{i}']=rect(2,16,-6.1,-5.5,x,-34.5)
front_rigid=front
front=fuse(front,*keys.values(),*leaves.values())
carrier=rect(65.6,122,carrier_z,seat_z,y=Y,r=3)
carrier=carrier.cut(rect(54.3,92.1,carrier_z-.1,seat_z+.1,y=16.25,r=.7))
carrier=carrier.cut(rect(24.4,27,carrier_z-.1,seat_z+.1,0,-43))
carrier=carrier.cut(rect(37.5,6,carrier_z-.1,seat_z+.1,10.75,-49))
for m in MOUNTS:
 carrier=fuse(carrier,circle(7,carrier_z,seat_z,m['x'],m['y']),circle(2.3,seat_z-.05,.5,m['x'],m['y']))
carrier=carrier.cut(rect(1.1,1.2,carrier_z-.1,seat_z+.1,27.24,-4.025))
for x in key_x:carrier=carrier.cut(rect(5.6,4.2,carrier_z-.1,seat_z+.1,x,-42.5,.6))
rear=rect(W,H,1.4,rear_z,y=Y,r=6).cut(rect(W-4.8,H-4.8,1.3,inner_z,y=Y,r=3.6))
# Four plastic hard stops carry closure loads around the glass.
for x in [-29.7,29.7]:
 for y in [-51.,66.]:rear=fuse(rear,circle(4,seat_z,inner_z+.05,x,y))
# The PCB is laid onto the carrier pins. Rear cantilever feet retain it after
# closure, so there are no separate PCB shoes, screws or assembly inversion.
for m in MOUNTS:
 x,y=m['x'],m['y'];side=1 if x>0 else -1
 rear=fuse(rear,rect(1.0,4.2,3.1,inner_z+.05,side*32.4,y,.2),
           rect(32.9-abs(x),3,1.1,3.2,side*(32.9+abs(x))/2,y,.3),circle(4.4,1.1,3.2,x,y))
for x in [-31.2,19.2]:rear=fuse(rear,rect(.8,70.4,3.3,inner_z+.05,x,-8.5))
rear=fuse(rear,rect(50.2,.8,3.3,inner_z+.05,-6,-43.5))
rear=rear.cut(rect(1.2,14,3.2,inner_z+.1,19.2,-6.4))
snaps={};snap_roots={}
for side in [-1,1]:
 for j,(head,anchor) in enumerate([(-33.,-53.),(47.,67.)]):
  lo,hi=sorted([head,anchor]);middle=(lo+hi)/2
  free_lo=lo+1 if anchor==lo else lo-3
  free_hi=hi+3 if anchor==lo else hi-1
  rear=rear.cut(rect(3.8,free_hi-free_lo,-1.9,3.8,side*35.3,(free_lo+free_hi)/2))
  root=rect(3.4,2,1.4,4.2,side*35.3,anchor)
  ledge=rect(3.4,22,3.8,4.4,side*35.3,middle)
  rear=fuse(rear,root,ledge)
  beam=rect(.6,20,-1.8,2.9,side*34.1,middle)
  profile=[(side*x,z) for x,z in [(33.8,-1.8),(34.1,-1.8),(34.95,-.6),(34.95,.2),(33.8,.2)]]
  hook=cq.Workplane('XZ').polyline(profile).close().extrude(4.5).val().translate((0,head+2.25,0))
  snaps[f'snap-{side}-{j}']=fuse(beam,hook)
  snap_roots[f'snap-{side}-{j}']={'side':side,'head_y':head,'anchor_y':anchor}
  front=front.cut(rect(4,6,-2,.4,side*35.2,head,.4))
  front_rigid=front_rigid.cut(rect(4,6,-2,.4,side*35.2,head,.4))
# Parts of the side guides are interrupted at the actual connector locations.
for x,y,width,low,high in [(36,36.3,16,-1.6,5.6),(-36,-18.5,19,-.2,4.3),(36,14.105,10,-1,3.5)]:
 front=front.cut(rect(14,width,low,4,x,y));front_rigid=front_rigid.cut(rect(14,width,low,4,x,y))
 rear=rear.cut(rect(14,width,low,high,x,y))
# A finger scallop exposes the existing power actuator; no extension is printed.
scallop=cq.Solid.makeSphere(4.8,cq.Vector(37,14.105,1.1))
front=front.cut(scallop);front_rigid=front_rigid.cut(scallop);rear=rear.cut(scallop)
for y in [-31.007,23.073]:rear=rear.cut(between((-41,y,8),(-29.44,y,2.22),2))
hull=rect(W,H,-2,rear_z+.1,y=Y,r=6)
rear_rigid=rear.intersect(hull)
rear=fuse(rear,*snaps.values()).intersect(hull)
parts={'front-bezel':front.clean(),'display-carrier':carrier.clean(),'rear-shell':rear.clean()}
pads={
 'front-screen-frame':frame(59,99,52.8,87.2,-4.8,-4.65),
 'rear-screen-frame':frame(59,99,54.4,92.3,-3.55,-3.2,iy=16.25).cut(rect(24.4,8,-3.65,-3.1,0,-33.5)),
}
for i,m in enumerate(MOUNTS):pads[f'PCB-pressure-pad-{i}']=circle(4.4,.8,1.1,m['x'],m['y']).cut(circle(2.8,.7,1.2,m['x'],m['y']))
report={'revision':SPEC['revision'],'parts':{},'scope':'Valid nominal CAD solids; physical fit, force and fatigue are untested.'}
for name,shape in parts.items():
 assert shape.isValid() and len(shape.Solids())==1,(name,len(shape.Solids()))
 b=shape.BoundingBox();report['parts'][name]={'solids':1,'volume_mm3':round(shape.Volume(),3),'bounds_mm':[[round(b.xmin,4),round(b.xmax,4)],[round(b.ymin,4),round(b.ymax,4)],[round(b.zmin,4),round(b.zmax,4)]]}
 for kind in ['step','brep']:cq.exporters.export(shape,str(OUT/kind/(name+'.'+kind)))
 cq.exporters.export(shape,str(OUT/'stl'/(name+'.stl')),tolerance=.025,angularTolerance=.08)
gauges={'front-rigid':front_rigid,'rear-rigid':rear_rigid,**keys,**leaves,**snaps}
for name,shape in gauges.items():
 cq.exporters.export(shape,str(OUT/'step'/(name+'-DO-NOT-PRINT.step')))
 cq.exporters.export(shape,str(OUT/'stl'/(name+'-DO-NOT-PRINT.stl')),tolerance=.025,angularTolerance=.08)
cq.exporters.export(cq.Compound.makeCompound(list(pads.values())),str(OUT/'stl/screen-padding-DO-NOT-PRINT.stl'),tolerance=.025,angularTolerance=.08)
assembly=cq.Assembly(name='ESP32-Reader-Rev-K-PLA')
for n,s in {**parts,**pads}.items():assembly.add(s,name=n)
assembly.save(str(OUT/'enclosure-assembly.step'))
(OUT/'geometry-check.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2))
