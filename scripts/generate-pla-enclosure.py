"""Generate the Rev. J screw-free PLA enclosure with CadQuery, in PCB millimetres.

Rigid sliding locks, a quarter-turn key and independent controls replace all
PETG screen clips, lid snaps and printed button springs. Run with Python 3 and
CadQuery 2.7; export/render/print packaging is handled by prepare-pla-assets.py.
"""
from pathlib import Path
import json
import math
import cadquery as cq

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets/enclosure/pla"
SPEC = json.loads((OUT / "design.json").read_text())
DISPLAY = json.loads((ROOT / "assets/enclosure/display-connection.json").read_text())
MOUNTS = json.loads((ROOT / "assets/enclosure/pcb-mounts.json").read_text())["mounts"]
for directory in (OUT / "stl", OUT / "step", OUT / "brep"):
    directory.mkdir(parents=True, exist_ok=True)


def rect(w, h, low, high, x=0, y=0, radius=0):
    value = cq.Workplane("XY").center(x, y).rect(w, h).extrude(high - low)
    if radius:
        value = value.edges("|Z").fillet(radius)
    return value.val().translate((0, 0, low))


def circle(diameter, low, high, x, y):
    return cq.Workplane("XY").center(x, y).circle(diameter / 2).extrude(high - low).val().translate((0, 0, low))


def hexagon(af, low, high, x, y):
    return cq.Workplane("XY").polygon(6, af / math.cos(math.pi / 6)).extrude(high - low).val().rotate((0, 0, 0), (0, 0, 1), 30).translate((x, y, low))


def fuse(first, *others):
    for other in others:
        first = first.fuse(other)
    return first.clean()


def ring(w, h, r, iw, ih, ir, low, high, y=7):
    return rect(w, h, low, high, y=y, radius=r).cut(rect(iw, ih, low - .1, high + .1, y=y, radius=ir)).clean()


def cylinder_between(a, b, diameter):
    direction = cq.Vector(*b) - cq.Vector(*a)
    return cq.Solid.makeCylinder(diameter / 2, direction.Length, cq.Vector(*a), direction.normalized())


W, H, _ = SPEC["outside_mm"]
Y = SPEC["center_y"]
front_z, ledge_z = SPEC["front_z"], SPEC["screen_ledge_z"]
carrier_z, seat_z = SPEC["carrier_front_z"], SPEC["pcb_seat_z"]
inner_z, rear_z = SPEC["rear_inner_z"], SPEC["rear_outer_z"]
centers = SPEC["case_locks"]["centers"]
keys = SPEC["keys"]

# A thick front bezel supports the glass on a padded, continuous border.
front = rect(W, H, front_z, 1.2, y=Y, radius=6)
front = front.cut(rect(75.2, 127.2, carrier_z, 1.3, y=Y, radius=3.6))
front = front.cut(rect(52.8, 87.2, front_z - .1, 1.3, y=18.22, radius=1.8))
front = front.cut(rect(56.9, 97.3, ledge_z, 1.3, y=15.31, radius=1.3))
# Four rigid T heads drop through keyholes, then translate 6 mm into
# undercut tracks. No beam bends during installation or closure.
for x, y in centers:
    # Broad swept post clearance behind the carrier seat.
    front = front.cut(rect(9.6, 15.6, carrier_z, 1.4, x, y-3, 4.7))
    front = front.cut(rect(6.4, 10.4, -6.1, -4.4, x, y-3, .25))
    front = front.cut(rect(6.4, 4.4, -6.1, 1.4, x, y-6, .25))
    front = front.cut(rect(3.8, 10.4, -4.5, 1.4, x, y-3, .4))
for x in keys["centers_x"]:
    front = front.cut(rect(9.8, 4.6, front_z - .1, 1.4, x, -42.5, 1.6))
    front = front.cut(rect(11.4, 6.6, -4.92, 1.4, x, -42.5, 1.8))
# The bonded display tail remains in the original, unobstructed central route.
front = front.cut(rect(24.4, 24.0, -3.95, 1.4, 0, -43.0))

# The carrier has no moving leaves. Its rigid perimeter sets pad depth;
# locating pins and removable shoes retain the board at the existing holes.
carrier = rect(67.6, 122, carrier_z, seat_z, y=Y, radius=3)
carrier = carrier.cut(rect(54.3, 92.1, carrier_z - .1, seat_z + .1, y=16.25, radius=.7))
carrier = carrier.cut(rect(24.4, 27, carrier_z - .1, seat_z + .1, 0, -43.0))
carrier = carrier.cut(rect(37.5, 6.0, carrier_z - .1, seat_z + .1, 10.75, -49.0))
for x, y in centers:
    carrier = fuse(carrier, circle(8.8, carrier_z, seat_z, x, y))
for mount in MOUNTS:
    carrier = fuse(carrier, circle(7.0, carrier_z, seat_z, mount["x"], mount["y"]))
for x in keys["centers_x"]:
    carrier = fuse(carrier, rect(10.8, 6.0, keys["stop_z"], carrier_z + .05, x, -42.5, 1.5))
    carrier = carrier.cut(rect(5.6, 4.2, keys["stop_z"] - .1, seat_z + .1, x, -42.5, .6))
for x, y in centers:
    carrier = carrier.cut(rect(3.8, 10.4, carrier_z-.1, seat_z+.1, x, y-3, .4))
    carrier = carrier.cut(rect(6.4, 4.4, carrier_z-.1, seat_z+.1, x, y-6, .25))
# Four rigid shoes slide in from the sides, with their lower tongues on
# shallow ledges. Rear pressure posts trap them after closure.
for mount in MOUNTS:
    x, y = mount['x'], mount['y']; side=1 if x>0 else -1
    end=abs(x)+2.1; outer=36.0
    carrier=carrier.cut(rect(outer-end,4.8,-2.2,seat_z+.1,side*(outer+end)/2,y))
    carrier=fuse(carrier,circle(2.3,seat_z-.05,.5,x,y))
# The battery header has a small locating feature below the PCB plane.
carrier = carrier.cut(rect(1.1, 1.2, carrier_z - .1, seat_z + .1, 27.24, -4.025))

rear = rect(W, H, 1.4, rear_z, y=Y, radius=6)
rear = rear.cut(rect(75.2, 127.2, 1.3, inner_z, y=Y, radius=3.6))
for x, y in centers:
    rear = fuse(rear, circle(9.0, seat_z, inner_z+.05, x, y),
                circle(3.4,-4.6,seat_z+.05,x,y),
                rect(6.0,4.0,-5.95,-4.55,x,y,.2))
for mount in MOUNTS:
    side=1 if mount['x']>0 else -1
    rear=fuse(rear,rect(2.4,4.4,2.4,inner_z+.05,side*35.4,mount['y'],.3))
# The existing nominal battery and harness stay in their original positions.
for x in (-31.2, 19.2):
    rear = fuse(rear, rect(.8, 70.4, 3.3, inner_z + .05, x, -8.5))
rear = fuse(rear, rect(50.2, .8, 3.3, inner_z + .05, -6, -43.5))
rear = rear.cut(rect(1.2, 14, 3.2, inner_z + .1, 19.2, -6.4))

# Ports remain aligned to the supplier CAD. Open-ended cuts in both mating
# halves avoid a horizontal printed roof across the USB/SD access openings.
ports = [(36.0, 36.3, 16.0, -1.6, 5.6), (-36.0, -18.5, 19.0, -.2, 4.3), (36.0, 14.105, 6.3, -.1, 3.1)]
for x, y, width, low, high in ports:
    opening = rect(14, width, low, high, x, y)
    front = front.cut(rect(14,width,low,4.0,x,y))
    rear = rear.cut(rect(14,width+6.0,low,high,x,y+3.0))
# The power extension drops into the split seam before closure. A larger
# internal flange and external thumb pad capture it without an elastic snap.
power_flange_space = rect(1.2, 10.2, -1.0, 4.0, 37.2, 14.105)
front = front.cut(power_flange_space)
rear = rear.cut(rect(1.2,16.2,-1.0,4.0,37.2,17.105))

# Reset and wake remain service controls, with explicit nonconductive-probe
# channels to the real top-actuated S1/S2 parts (the battery blocks rear access).
for y in (-31.007, 23.073):
    channel = cylinder_between((-41, y, 8.0), (-29.44, y, 2.22), 2.0)
    rear = rear.cut(channel)

# T-key insertion slot and turning chamber. Its offset location clears
# the full display-tail sweep, including insertion of the unlocked key.
lx,ly=SPEC['case_locks']['latch_center']
entry=fuse(rect(3.6,10.6,-7.4,14,lx,ly,.2),circle(5.6,-7.4,14,lx,ly))
front=front.cut(entry).cut(circle(11.0,-7.4,-4.4,lx,ly))
carrier=carrier.cut(entry)
rear=rear.cut(entry).cut(rect(12.6,6.6,10.6,12.0,lx,ly,.6))

parts = {"front-bezel": front.clean(), "display-carrier": carrier.clean(), "rear-shell": rear.clean()}
for number, x in enumerate(keys["centers_x"], 1):
    key = rect(9.2, 4.0, keys["front_z"], -4.9, x, -42.5, 1.5)
    key = fuse(key, rect(10.8, 6.0, -4.92, -4.12, x, -42.5, 1.8), circle(2.2, -4.13, keys["tip_z"], x, -42.5))
    parts[f"navigation-key-{number}"] = key

# Supplier C431541 actuator: X 30.70..32.20, Y 14.255..15.555,
# Z 1.0..2.0 in the supplied high position. The nominal slide travel is 1.6 mm.
power_y = 14.905
power = rect(8.8, 4.0, .2, 2.8, (31.55 + 40.35) / 2, power_y, .2)
power = fuse(power, rect(.6, 8, -.8, 3.8, 37.3, power_y, .15), rect(2.1, 8, -.4, 3.4, 41.35, power_y, .4))
power = power.cut(rect(2.8, 1.8, .7, 2.3, 31.2, power_y))
parts["power-slider"] = power.clean()

pads = {}
front_pads = [(side * 27.1, y, 1.4, 10) for side in (-1, 1) for y in (-22, 8, 32)]
front_pads += [(x, y, 10, 1.4) for x in (-16, 16) for y in (-29.59, 62.65)]
for i, (x, y, w, h) in enumerate(front_pads):
    pads[f"front-screen-pad-{i}"] = rect(w, h, -4.8, -4.65, x, y)
for side in (-1, 1):
    for y in (-22, 3, 27):
        pads[f"rear-screen-pad-{side}-{y}"] = rect(.7, 6, -3.55, -3.2, side * 27.6, y)
for x in (-18, 18):
    for y in (-31.3, 62.65):
        pads[f"end-screen-pad-{x}-{y}"] = rect(8, 1.0, -3.55, -3.2, x, y)

# No screws: four U-shaped shoes retain the PCB via 0.2 mm insulating
# pads. Locating pins register the holes; the rear traps each outer spine.
for i,mount in enumerate(MOUNTS,1):
    x,y=mount['x'],mount['y'];side=1 if x>0 else -1
    inner=abs(x)+2.1; outer=35.4; tip=abs(x)-1.9
    lower=rect(outer-inner,4.2,-2.2,-1.0,side*(outer+inner)/2,y,.2)
    spine=rect(3.0,4.2,-2.2,2.4,side*33.9,y,.2)
    jaw=rect(outer-tip,4.2,1.0,2.4,side*(outer+tip)/2,y,.2)
    parts[f'pcb-shoe-{i}']=fuse(lower,spine,jaw)
    pads[f'pcb-shoe-pad-{i}']=rect(3.8,3.8,.8,1.0,x,y)
key=fuse(circle(5.0,-6.05,10.65,lx,ly),rect(10.0,3.0,-7.2,-6.0,lx,ly,.3),
         rect(12.0,6.0,10.6,13.0,lx,ly,.7))
# A recessed line indicates the locked transverse orientation.
key=key.cut(rect(7.0,.7,12.5,13.1,lx,ly,.2))
parts['quarter-turn-key']=key.clean()
hardware={}

report = {"revision": SPEC["revision"], "parts": {}, "scope": "CAD validity and nominal dimensions; not a physical fit or force test."}
for name, shape in parts.items():
    assert shape.isValid(), f"Invalid solid: {name}"
    assert len(shape.Solids()) == 1, f"Disconnected printed part: {name} ({len(shape.Solids())} solids)"
    bounds = shape.BoundingBox()
    report["parts"][name] = {"solids": 1, "volume_mm3": round(shape.Volume(), 3), "bounds_mm": [[round(bounds.xmin, 4), round(bounds.xmax, 4)], [round(bounds.ymin, 4), round(bounds.ymax, 4)], [round(bounds.zmin, 4), round(bounds.zmax, 4)]]}
    cq.exporters.export(shape, str(OUT / "step" / (name + ".step")))
    cq.exporters.export(shape, str(OUT / "stl" / (name + ".stl")), tolerance=.025, angularTolerance=.08)
    cq.exporters.export(shape, str(OUT / "brep" / (name + ".brep")))
for group_name, objects in (("screen-padding", pads),):
    cq.exporters.export(cq.Compound.makeCompound(list(objects.values())), str(OUT / "stl" / (group_name + "-DO-NOT-PRINT.stl")), tolerance=.025, angularTolerance=.08)
assembly = cq.Assembly(name="ESP32-Reader-Rev-J-PLA")
for name, shape in {**parts, **pads, **hardware}.items():
    assembly.add(shape, name=name)
assembly.save(str(OUT / "enclosure-assembly.step"))
(OUT / "geometry-check.json").write_text(json.dumps(report, indent=2) + "\n")
print(json.dumps(report, indent=2))
