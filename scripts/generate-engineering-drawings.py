"""Generate six A3 dimensioned sheets directly from Rev. O STEP solids.

All dimensions are nominal millimetres. Visible/hidden contours use OpenCASCADE
hidden-line removal, not a render or a traced image. No fit tolerance is certified.
"""
from pathlib import Path
import json,math
import cadquery as cq
from OCP.HLRBRep import HLRBRep_Algo,HLRBRep_HLRToShape
from OCP.HLRAlgo import HLRAlgo_Projector
from OCP.gp import gp_Ax2,gp_Pnt,gp_Dir
from OCP.BRepLib import BRepLib
from reportlab.pdfgen import canvas
from reportlab.lib.units import mm
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'assets/enclosure/pla'
spec=json.loads((OUT/'design.json').read_text());mounts=json.loads((ROOT/'assets/enclosure/pcb-mounts.json').read_text())['mounts']
parts={n:cq.importers.importStep(str(OUT/'step'/(n+'.step'))).val() for n in spec['printed_parts']}
PDF=OUT/'ESP32-Reader-Engineering-Drawings.pdf';c=canvas.Canvas(str(PDF),pagesize=(420*mm,297*mm),pageCompression=1)
c.setTitle('ESP32 Reader Rev. O - Enclosure Engineering Drawings');c.setAuthor('ESP32 E-Reader project')
INK=(.12,.18,.17);GREY=(.48,.52,.50)
def text(x,y,s,size=3,bold=False,color=INK):
 c.setFillColorRGB(*color);c.setFont('Helvetica-Bold' if bold else 'Helvetica',size);c.drawString(x,y,str(s))
def line(x1,y1,x2,y2,width=.18,color=INK):
 c.setStrokeColorRGB(*color);c.setLineWidth(width);c.line(x1,y1,x2,y2)
def arrow(x,y,angle):
 a=math.radians(angle);d=2.;w=.65;p=c.beginPath();p.moveTo(x,y)
 p.lineTo(x+d*math.cos(a)+w*math.sin(a),y+d*math.sin(a)-w*math.cos(a));p.lineTo(x+d*math.cos(a)-w*math.sin(a),y+d*math.sin(a)+w*math.cos(a));p.close();c.setFillColorRGB(*INK);c.drawPath(p,stroke=0,fill=1)
def dh(x1,x2,y,ref,label):
 for x in [x1,x2]:line(x,ref,x,y+2,.1,GREY)
 line(x1,y,x2,y,.13);arrow(x1,y,0);arrow(x2,y,180)
 c.setFillColorRGB(1,1,1);c.rect((x1+x2)/2-11,y-.7,22,4.6,stroke=0,fill=1);text((x1+x2)/2-9,y+.4,label,2.8)
def dv(y1,y2,x,ref,label):
 for y in [y1,y2]:line(ref,y,x-2,y,.1,GREY)
 line(x,y1,x,y2,.13);arrow(x,y1,90);arrow(x,y2,270)
 c.saveState();c.translate(x-1,(y1+y2)/2);c.rotate(90);text(-8,0,label,2.8);c.restoreState()
def notes(x,y,rows):
 for row in rows:
  text(x,y,row,3);y-=5.3
 return y
def title(name,num):
 c.saveState();c.scale(mm,mm);c.setFillColorRGB(1,1,1);c.rect(0,0,420,297,fill=1,stroke=0)
 line(10,10,410,10);line(10,10,10,287);line(410,10,410,287);line(10,287,410,287)
 text(17,276,'ESP32 E-READER / ENCLOSURE ENGINEERING',3.5,True);text(17,266,name,6,True)
 line(10,33,410,33);line(260,10,260,33);line(345,10,345,33)
 text(16,25,'REV. O - PLA FDM PROTOTYPE',3.5,True);text(16,18,'Nominal design dimensions. Test empty prints before fitting glass.',2.8)
 text(16,13,'Do not scale the PDF. View directions refer to the PCB coordinate frame.',2.6)
 text(266,25,f'DRAWING ER-O-00{num}     REV O',3.2,True);text(266,18,'UNITS mm   SCALE 1:1 unless noted',2.8);text(266,13,'DATE 2026-12-07',2.8)
 text(351,25,f'SHEET {num} OF 6',3.5,True);text(351,18,'MATERIAL PLA',2.8);text(351,13,'A3 / 420 x 297',2.8)
def end():c.restoreState();c.showPage()
cache={};drawing_shapes=[]
def view(shape,origin,normal=(0,0,1),u=(1,0,0),scale=1,hidden=True):
 drawing_shapes.append(shape) # Retain objects so temporary transformed parts cannot reuse a cache id.
 key=(id(shape),normal,u)
 if key not in cache:
  hlr=HLRBRep_Algo();hlr.Add(shape.wrapped);hlr.Projector(HLRAlgo_Projector(gp_Ax2(gp_Pnt(),gp_Dir(*normal),gp_Dir(*u))));hlr.Update();hlr.Hide();h=HLRBRep_HLRToShape(hlr);groups=[]
  for is_hidden,methods in [(True,['HCompound','OutLineHCompound']),(False,['VCompound','Rg1LineVCompound','OutLineVCompound'])]:
   paths=[]
   for method in methods:
    wrapped=getattr(h,method)()
    if wrapped.IsNull():continue
    BRepLib.BuildCurves3d_s(wrapped,1e-6)
    for edge in cq.Shape.cast(wrapped).Edges():
     try:points,_=edge.sample(.08);paths.append([(p.x,p.y) for p in points])
     except Exception:continue
   groups.append((is_hidden,paths))
  cache[key]=groups
 ox,oy=origin
 for is_hidden,paths in cache[key]:
  if is_hidden and not hidden:continue
  c.setStrokeColorRGB(*(GREY if is_hidden else INK));c.setLineWidth(.1 if is_hidden else .2);c.setDash(1.2,1 if is_hidden else 0) if is_hidden else c.setDash()
  for points in paths:
   if len(points)<2:continue
   p=c.beginPath();p.moveTo(ox+points[0][0]*scale,oy+points[0][1]*scale)
   for x,y in points[1:]:p.lineTo(ox+x*scale,oy+y*scale)
   c.drawPath(p)
 c.setDash()
def table(x,y,headers,rows,widths):
 total=sum(widths);line(x,y,x+total,y,.25)
 for rowidx,row in enumerate([headers]+rows):
  yy=y-5-rowidx*7;xx=x
  for value,w in zip(row,widths):text(xx+2,yy,value,2.8,rowidx==0);xx+=w
  line(x,yy-2,x+total,yy-2,.1,GREY)
# General arrangement. Structural shell + glass outline; supplier electronics omitted.
glass=cq.Workplane('XY').rect(56.24,96.62).extrude(1.1).edges('|Z').fillet(1).val().translate((0,15.31,-4.65))
assembly=cq.Compound.makeCompound(list(parts.values())+[glass])
title('General arrangement & interface stack',1)
view(assembly,(75,150),(0,0,-1),(-1,0,0),hidden=False);text(37,237,'FRONT (-Z) / 1:1',3.3,True)
dh(37.5,112.5,230,218,'75.00');dv(93,218,26,37.5,'125.00')
view(assembly,(213,158),(1,0,0),(0,1,0),hidden=False);text(151,181,'RIGHT SIDE (+X) / 1:1',3.3,True)
dv(149.6,170.9,285,281,'21.30')
view(assembly,(75,62),(0,-1,0),(1,0,0),hidden=False);text(37,82,'BOTTOM (-Y) / 1:1',3.3,True)
dh(37.5,112.5,45,53.6,'75.00')
notes(305,239,['BODY: 75 x 125 x 21.3','Outer corner radius: R6','Shell walls: 2.0 / receiver lands: 2.4','Closure: 4 tapered outward-flexing tabs','Width including controls: 78.10'])
table(151,133,['Interface','PCB Z'],[['Front face','-8.40'],['Screen ledge','-4.80'],['Glass front / back','-4.65 / -3.55'],['Carrier front / PCB seat','-3.20 / -0.80'],['PCB front / rear','-0.80 / +0.80'],['Battery liner / pack bottom','+4.60 / +4.80'],['Pack top / rear inner','+10.40 / +10.90'],['Rear outside face','+12.90']],[82,52])
notes(305,190,['SCREEN INTERFACE','Glass: 56.24 x 96.62 x 1.10 max','Pocket: 56.90 x 97.30','Nominal edge gap: 0.33 / 0.34','Front pad installed: 0.15','Rear pad installed: 0.35','Rigid support gap: 1.60','Adjust rear pad for actual glass.'])
end()
# Front bezel.
f=parts['front-bezel'];title('Front bezel / part ER-O-101 / quantity 1',2)
view(f,(75,150));text(37,239,'REAR / INTERNAL (+Z)',3.3,True);dh(37.5,112.5,230,218,'75.00');dv(93,218,26,37.5,'125.00')
view(f,(205,185),(0,-1,0),(1,0,0));text(166,202,'BOTTOM PROFILE (-Y)',3.3,True);dv(176.6,194.0,253,243,'17.40')
notes(155,153,['SCREEN WINDOW / POCKET','Through window: 52.80 x 87.20, R1.8','Window center: X 0, Y +18.22','Rear glass pocket: 56.90 x 97.30, R1.3','Pocket center: X 0, Y +15.31','Screen ledge: Z -4.80','4 key openings: 9.80 x 6.40, R0.8','Key centers: X -27.5, -16.5, +16.5, +27.5','Key center Y: -42.50','Rocker pockets: 22.40 x 7.00','Pivot supports centered at X +/-22.00'])
notes(295,239,['PRINT / ASSEMBLY','Outside face on the build plate.','0.4 nozzle / 0.20 layers / 4 walls.','Supports disabled.','Fit front border pad before glass.','Carrier and rear stops carry closure loads.','Do not clamp the screen with rigid shims.'])
notes(295,189,['SNAP RECEIVERS / LID GUIDES','4 retaining pads: X +/-33.80 to +/-36.20','Catch centers Y -45.00 and +58.00','Retaining underside: Z -6.50','Nominal bite: 0.60 / axial play: 0.50','Side guides: top Z +9.00','Release hook outward through front window.'])
end()
# Carrier.
p=parts['display-carrier'];title('Screen / PCB carrier / part ER-O-102 / quantity 1',3)
view(p,(75,150));text(42,237,'PCB SIDE (+Z)',3.3,True);dh(39.9,107.8,230,215,'67.90');dv(95.5,215,27,42.2,'119.50')
view(p,(205,202),(0,-1,0),(1,0,0));text(170,219,'BOTTOM PROFILE (-Y)',3.3,True);dv(198.8,205.47,255,237.8,'6.67')
notes(156,179,['CARRIER INTERFACES','Base thickness: 2.40 (Z -3.20 to -0.80)','Overall including key guides: 6.67','PCB support pads: dia 7.00 at table positions','Support pads are solid; no printed locating pins.','Rear hard stops contact carrier at Z -0.80.','Side fences: 1.30 wide / lengths 4.00, 6.00','Fences: 2 left / lower right; USB wall locates upper right','USB relief: X >=31.40, Y 36.26 +/-14.50','Fence top: Z +1.40 / key-guide top: +3.47','Glass pad: 0.35 installed, U-shaped at tail.'])
table(155,110,['PCB mount ref','X','Y'],[[m['name'],f"{m['x']:.2f}",f"{m['y']:.2f}"] for m in mounts],[57,30,30])
notes(295,238,['PCB DATUM','Coordinates use the circuit PCB frame.','PCB outline: 62.50 x 95.08 x 1.60','PCB mounting holes: dia 2.70 (reference)','No change to the existing board outline.','Soft retaining pads: 4.4 OD / 2.8 ID','Installed retaining-pad thickness: 0.30'])
notes(295,184,['DISPLAY TAIL / BUTTONS','Central corridor: 24.40 wide','Keep bonded first 15 mm of tail flat.','Carrier captures the two rocker pivots.','Nominal pivot bore: dia 4.40','Rocker pivot diameter: 4.00','Keep padding off the ribbon bond.','Print screen face down; supports off.'])
end()
# Rear with enlarged exact section.
p=parts['rear-shell'];title('Rear shell & snap detail / part ER-O-103 / quantity 1',4)
view(p,(75,150),(0,0,-1),(-1,0,0));text(37,238,'INTERNAL (-Z)',3.3,True);dh(37.5,112.5,230,218,'75.00');dv(93,218,26,37.5,'125.00')
view(p,(205,218),(0,-1,0),(1,0,0));text(166,242,'BOTTOM PROFILE (-Y)',3.3,True);dv(209.7,230.9,255,243,'21.20')
# CAD section at the upper catches, then inspect its X/Z plane.
# The solid slab below preserves the exact X/Z section profile.
# Only the right hand 13 mm near the catch, enlarged 4:1.
clip=cq.Workplane('XY').box(13,4,30).val().translate((33.5,58,5))
# Section edges cannot use solid intersection reliably; clip the parent solid first.
local=p.intersect(clip)
view(local,(53,140),(0,-1,0),(1,0,0),scale=4,hidden=False);text(158,201,'UPPER SNAP / 4:1',3.3,True)
notes(155,104,['SNAP DIMENSIONS / SEE SIMULATION SHEET','4 tabs: 6.00 wide / free length: 16.30','Taper: 0.80 tip to 1.20 root / root fillet: R0.60','Beam start/end Z: -7.00 to +9.30','Hook front tip: Z -8.30 / retaining face: -7.00','Beam outer X: +/-37.50 / Y -45, +58','Outward analyzed hook displacement: 1.20','Nominal bite: 0.60 / axial play: 0.50'])
notes(295,239,['REAR STRUCTURE','Nominal back wall: 2.00','Body seam: Z -0.10 (0.40 body gap)','Body top: Z +12.90','PCB feet: dia 4.40, tip at Z +1.10','Feet supported by full-depth ribs.','Battery guides: 1.60 thick','Pack: 49.20 x 68.80 x 5.60','Pack center: X -4.20, Y +7.50, Z +7.60','Guide / BT1 lateral gap: 0.525','Liner / ESP32 vertical gap: 0.59'])
notes(295,176,['ASSEMBLY / PRINT','Print exterior face down; supports off.','Tabs grow upright with sloping hooks.','Press beside catches to close.','Lift hooks outward through front windows.','For occasional opening; fatigue untested.','Keep wires out of the seam and catches.','Battery leads: 120 mm free length minimum.'])
end()
# Rocker detail + assembly BOM.
p=parts['rocker-left'].translate((22,42.5,4.2));title('Rocker bars, exploded assembly & parts list',5)
view(p,(69,208),scale=2);text(45,227,'ROCKER / PCB SIDE (+Z) / 2:1',3.3,True)
# Redraw at 2:1 after removing the small 1:1 caption region? The actual view below is 2:1.
view(p,(69,174),(0,-1,0),(1,0,0),scale=2);text(44,191,'ROCKER SIDE (-Y) / 2:1',3.3,True)
dh(48,90,157,165.6,'21.00');dh(58,80,198,204,'11.00')
notes(20,141,['PART ER-O-104 / QUANTITY 2','Left / right bars have identical geometry.','Overall: 21.00 x 6.00 x 6.20','Bar thickness: 2.00','Pivot: dia 4.00 along Y','Plunger tips: dia 2.20','Plunger center spacing: 11.00','Button flat faces: 8.00 x 2.80','Print on the saved side orientation.','Switches supply the return force.','Motion envelope: +/-5.5 degrees','Nominal free play: 0.29','Nominal switch compression: about 0.24'])
image=OUT/'exploded.png';c.drawImage(str(image),140,93,width=143,height=130,mask='auto',preserveAspectRatio=True,anchor='c');text(154,232,'EXPLODED ASSEMBLY / NOT TO SCALE',3.3,True)
table(294,240,['Item','Qty','Description'],[['101','1','Front bezel'],['102','1','Screen / PCB carrier'],['103','1','Rear shell'],['104','2','Solid rocker bar'],['105/106','1 ea','Reset / power side key'],['107','1','Power slider cap'],['201','1','Front screen pad, 0.15'],['202','1','Rear screen pad, 0.35'],['203','4','PCB foam pad, 0.30'],['204','1','Battery liner, 0.20'],['205','2','Battery tape, 0.50']],[17,14,78])
notes(294,143,['ASSEMBLY ORDER','Bezel + rockers, screen pads and glass,','carrier, PCB, side keys, slider cap, pads, rear','with insulated battery and antenna.','Connect ribbon while the case is open.','No screws, nuts or magnets required.'])
notes(145,76,['Pads / glass / battery dimensions are installed nominal values, not measured supplies.','No general dimensional tolerance is certified for a printed part. Verify your PLA fit.','Exact geometry, sloping profiles and print orientations are in the STEP / 3MF files.'])
end()
# Actual side-control STEP views, datums and elastic model evidence.
title('Side controls, cable access & simulation inputs',6)
for n,origin,scale in [('reset-key',(90,210),4),('power-key',(90,163),4),('slider-cap',(230,207),4)]:
 shape=parts[n];b=shape.BoundingBox();center=((b.xmin+b.xmax)/2,(b.ymin+b.ymax)/2,(b.zmin+b.zmax)/2);shape=shape.translate(tuple(-v for v in center))
 view(shape,origin,(0,0,1),(1,0,0),scale=scale);text(origin[0]-22,origin[1]+20,n.upper()+' / +Z / 4:1',3.1,True)
notes(24,130,['SIDE KEYS / SWITCHES SUPPLY RETURN','Carrier guides share the PCB locating datum.','S1 center: Y -31.007 / Z +1.470','S2 center: Y +23.073 / Z +1.470','Actuator faces X: -31.211 / -31.161','Key free play: 0.25 / travel stop: 0.45','Panasonic side-push rated stroke: 0.20','U guide: 3.40 wide / stem: 2.40 wide','Key / guide-floor nominal gap: 0.15','Checked key play Y +/-0.50 / Z -0.15 to +0.50'])
notes(155,156,['USB-C J1 / ACTUAL MOUTH DATUM','Mouth X +31.335 / Y +36.260 / Z +2.44999','Recess outer X +33.85 / inner +31.85','Local wall: 2.00 / recess depth: 3.65','Aperture: 17.00 Y x 10.00 Z','Cable overmold: 14.00 Y x 8.00 Z','Extra clearance: 0.50 per side','Envelope starts 0.50 past connector mouth'])
notes(295,240,['POWER SLIDER','SW7 lever rest: Y +14.905 / Z +1.500','Lever tip X +32.20292','Manufacturer travel: 1.60 +/-0.20','Socket width Y: 2.30 / height Z: 1.80','Cap translation Y: -2.30 to +0.50','Maximum inward cap float: 0.30','External thumb face X +39.00'])
notes(295,178,['CHECKED MODEL / NOT PHYSICAL QUALIFICATION','PCB: 62.50 x 95.08 x 1.60','Glass: 56.24 x 96.62 x 1.10','Battery: 49.20 x 68.80 x 5.60','Native electronics: 88 / control poses: 108','Cover offsets X +/-0.30 / Y +/-0.20','Closure-stack offsets: +/-0.20','Max needed tab displacement: 1.00'])
notes(155,100,['ELASTIC SIMULATION / QUADRATIC SOLID FEM','Assumed isotropic PLA: E 2060 MPa / nu 0.35','Prescribed hook displacement: 1.20 outward','Lateral reaction: 1.62 N (not lid closing force)','Beam benchmark error: 3.36% / mesh reaction change: 1.78%','Friction, layer defects, strength and fatigue unqualified.','Rev N printed fit failed. Print the local latch coupon first.'])
end();c.save();print('Wrote',PDF)
