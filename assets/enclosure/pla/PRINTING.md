# Rev. O — PLA fit prototype

The printed Rev. N cover would not latch and its side access was incorrect.
Rev. O is a revised, simulation-checked prototype. Physical fit, closing feel,
layer strength and fatigue remain untested. Use all Rev. O parts together.

## Start with the small latch coupon

Open **ESP32-Reader-Snap-Coupon-project.3mf** in Bambu Studio. This contains
an exact local clip and receiver cut from the complete case, in the same print
orientations. The A1 / Generic PLA slice estimates **0.93 g / 17 min 45 sec**.
Keep 0.20 mm layers, four walls, supports off and 100% scale. After cooling,
remove the brim only if you added one, and any first-layer burrs. Bring the pair
together in their assembled orientation: the hook sits behind the receiver's
flat retaining land and flexes outward to pass it. It should close and retain
with light hand pressure, and release when the hook is gently lifted outward.
Stop if the tab whitens, cracks or needs force. A passing coupon establishes
only local fit on your printer, not the complete enclosure or hardware fit.

## Full print files

Use **ESP32-Reader-PLA-A1-project.3mf**: Bambu A1, 0.4 mm nozzle,
Generic PLA, 0.20 mm layers, four walls, five top/bottom layers, 20% gyroid,
no brim and supports disabled. Estimate: **65.98 g / 2 h 23 min 13 sec**.
These eight parts fit one plate:

1. front-bezel — exterior face down.
2. display-carrier — screen face down.
3. rear-shell — exterior back down; tabs grow upright.
4. rocker-left — saved side orientation.
5. rocker-right — saved side orientation.
6. reset-key — saved flat underside down.
7. power-key — saved flat underside down.
8. slider-cap — saved flat underside down.

The STL ZIP contains these eight oriented parts. The CAD ZIP contains editable
STEP files and generator sources. Files marked DO-NOT-PRINT are gauges.
The 3MF without `-project` is a geometry-only fallback. Do not scale the parts
or auto-orient them after loading the supplied project. Calibrate flow and
first-layer expansion for your PLA before changing dimensional allowances.

## Padding, battery and wires

These supplies are required and are not printed:

- Front screen border frame: installed thickness **0.15 mm**.
- Rear U-shaped border frame: installed thickness **0.35 mm** for 1.10 mm glass.
- Four soft PCB retaining pads: **4.4 mm OD / 2.8 mm ID**, installed **0.30 mm**.
- Existing **0.2 mm battery liner** and two **0.5 mm insulating adhesive strips**.
- Battery lead pair with **at least 120 mm free length**. CAD routes are
  101.8/105.0 mm before allowance. Check real lead length and polarity while
  disconnected; do not stretch wires or modify a live cell to make them fit.

Front padding outline: 59 × 99 mm, 52.8 × 87.2 mm window offset upward.
Rear outline: 59 × 99 mm, 54.4 × 92.3 mm window and 24.4 mm bottom notch.
Keep adhesive off the active display and ribbon bond. Measure the actual glass:
the rigid support gap is 1.60 mm; installed rear padding is **1.45 mm minus
glass thickness**. Use soft padding with light compression. Hard stops carry
closure loads around the glass; never use snaps to crush an oversized stack.
The liner is nominally 0.59 mm above the ESP32 module. Verify actual insulation
and clearances before connecting the battery.

## Assembly

1. After the coupon passes, dry-fit all eight empty prints. Lay the bezel face
   down. Place the rockers in their lower pockets, button faces toward the
   front, plungers toward the PCB. The carrier captures the center pivots.
2. Lower the carrier. Drop each side key into its open U-shaped carrier guide,
   with its broad head outside and thin tip pointing toward the PCB. Reset
   aligns to S1 at Y -31.007; power/wake aligns to S2 at Y +23.073 mm. Their
   tips share Z +1.470 mm. The carrier stops, rather than the lid, set travel.
3. Test the lid guides and catches with no electronics. Align the guides before
   pressing beside the four catches at Y -45 and +58 mm. Do not press on the
   screen opening. Release catches individually through the front windows:
   lift each hook outward with a plastic pick while gently lifting the lid.
4. Open again, fit front padding and display, then the padded carrier. Leave
   the bonded first 15 mm of ribbon flat and preserve its bottom-edge route.
5. Lay the PCB between the carrier fences, components toward the rear.
   Connect and lock the ribbon in J2. The four underside switches align with
   the rocker plungers. The thin side-key tips align with the side-facing
   S1/S2 actuators; verify both keys move freely and return on the switches.
6. Place the slider cap's open cup over the SW7 lever, with its thumb head
   outside the right wall. Its flange is retained by the rear guide when shut.
   Verify the cap reaches both switch positions without forcing the lever.
7. Fit soft retaining pads around PCB mounting holes. Fit the insulated pack
   into the rear guides with adhesive. Route leads around the upper/right pack
   edges, keeping wires and coax clear of ribs, catches and seam. The antenna
   film is centered at X 25, Y 51 mm on the back. Check lead length/polarity.
8. Close gently at the catches. The rear roof shelves capture the side keys in
   their carrier guides. Confirm all controls return, USB can fully insert,
   the PCB and glass remain flat, and the seam reaches its hard stops.
   Reopen and correct interference if closing needs force.

Side keys have 0.25 mm free play and 0.45 mm maximum travel, allowing the
Panasonic switch's nominal 0.20 mm stroke. The power slider pocket allows
1.6 ±0.2 mm lever travel plus clearance. The USB recess retains 2 mm wall
thickness; the checked cable body is 14 × 8 mm with 0.5 mm extra per side.
Larger USB overmolds require a separate check. Navigation rockers keep their
±5.5° motion, about 0.53 mm travel and 0.29 mm nominal free play. Metal switch
springs supply return force; no printed return spring is needed.

## What was simulated

Open `fit-simulation.html` to view the actual PCB and supplier geometry.
Input dimensions: PCB 62.5 × 95.08 × 1.6 mm; glass 56.24 × 96.62 × 1.1 mm;
pack 49.2 × 68.8 × 5.6 mm. These are not measurements of your hardware.
`simulation-check.json` links the mechanical/access/native-electronics checks:
1,937 mechanical checks, 10,706 native collision pairs and 108 control poses.
Side-key checks include lateral play +/-0.5 mm and vertical play -0.15 to
+0.5 mm; the upper case includes the +0.2 mm cover-stack position.
Cover position cases include X ±0.3 mm, Y ±0.2 mm and closure stack ±0.2 mm.
Maximum needed hook displacement was 1.0 mm; the elastic model covers 1.2 mm.

The 3D quadratic-tetrahedron FEM uses assumed isotropic PLA E=2060 MPa,
nu=0.35. Beam benchmark error is 3.36%; mesh reaction difference 1.78%.
The modeled 1.62 N at 1.2 mm is a lateral hook reaction, not lid closing force.
`snap-elasticity.json` records stresses, boundary conditions and assumptions.
Root-constraint stress peaks do not establish failure strength. Friction, layer
anisotropy/defects, plastic failure, drop resistance, fatigue and human grip
remain unqualified. The interactive cover follows discrete checked poses;
flexible leads are hidden while open because their bending is not simulated.

PLA fit depends on printer/filament calibration. Start with the coupon, then
empty case, then electronics. The delivered-screen-tail compatibility gate in
ORDERING.md still applies; this work does not qualify that electrical interface.

Design references: [Panasonic EVQP7C01P](https://industry.panasonic.com/ap/en/products/control/switch/light-touch/number/evqp7c01p),
[SHOU HAN slider drawing](https://datasheet.lcsc.com/datasheet/pdf/21c16deb74d468a7f4a81f736600ec0e.pdf?productCode=C431541),
[Protolabs snap fits](https://www.hubs.com/knowledge-base/how-design-snap-fit-joints-3d-printing/),
[Prusa modeling](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).
