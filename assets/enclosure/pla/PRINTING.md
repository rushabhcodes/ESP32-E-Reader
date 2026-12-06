# Rev. N: slim snap-fit PLA enclosure for Bambu A1

Open **ESP32-Reader-PLA-A1-project.3mf** in Bambu Studio. This is the new
**five-piece** version: bezel, screen/PCB carrier, back and two solid rocker
bars. It replaces Rev. J/K/L/M; do not mix their parts. Outside: **75 × 125 × 21.3 mm**.

[Interactive 3D assembly](assembly.html) - rotate, zoom, separate and hide layers.
[Engineering drawings (PDF)](ESP32-Reader-Engineering-Drawings.pdf) - five A3
sheets with overall dimensions, part views and interface details.

## What changed

- Width is **75 mm instead of 76 mm** (0.5 mm removed on each side). Catches
  and receivers move inward together; the carrier gains reliefs beside them.
  The lower PCB fences move above the catches to keep their retraction clear.
  Checked minimum gaps: **0.5025 mm** from a retracted catch to the carrier,
  and **0.3384 mm** to a fully pressed rocker across 23 sampled angles.
  The latter is the limiting simultaneous-motion case; further narrowing
  needs a new latch/button arrangement. R0.6 beam corners also preserve
  **0.447 mm minimum** free space behind the upper tabs near the shell corners.
  Empty prints still need a fit check.

- Overall depth is **21.3 mm instead of 23.4 mm** (2.1 mm / 9% less).
- Top-to-bottom height is **125 mm instead of 132 mm**. The carrier is
  shortened to 119.5 mm, the lower catches move upward and the hard stops move
  onto the carrier border. Display, PCB, ports and button positions stay fixed.
- Side walls and the back are **2.0 mm instead of 2.4 mm**. The glass ledge,
  carrier, rocker bars and 2.4 mm snap receiver lands retain local thickness.
- The battery center is now **X -4.2, Y +7.5, Z +7.6 mm** in the PCB frame.
  It sits 1.7 mm lower while clearing the tall battery connector to its right.
  The battery guides leave 0.5 mm nominal clearance around the pouch.
  Mesh measurements leave 0.525 mm between the right guide and BT1, and
  0.59 mm between the insulating liner and the ESP32 module.
- Four broad upright snap tabs, supported PCB feet and two rigid rocker bars
  remain. There are no flexible PLA button leaves or loose tiny keycaps.

### Online design basis

[Protolabs Network's enclosure guide](https://www.hubs.com/knowledge-base/enclosure-design-3d-printing-step-step-guide/)
recommends starting with 2 mm walls, component clearance and reinforcing ribs.
[Prusa's modeling guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135)
places four 0.4 mm nozzle perimeters around 1.8 mm, depending on slicer settings,
and suggests at least 0.3 mm as an initial clearance for movable parts.
We chose 2.0 mm shell walls and kept extra material at the catches and glass.

[Protolabs' snap-fit guidance](https://www.hubs.com/knowledge-base/how-design-snap-fit-joints-3d-printing/)
cautions that PLA and vertically printed clips have lower suitability for
repeated flexing. Our wide tabs retain flared roots and are intended for
occasional opening. The material guidance and successful slice establish a
reasonable prototype, not tested snap life or drop strength. An empty printed
fit check is still required. [Adafruit's Feather DVI case](https://learn.adafruit.com/case-for-feather-rp2040-dvi?view=all)
is a published example of a PLA enclosure printed without support material;
its tested result does not certify our different enclosure.

The [Adafruit Feather DVI case](https://learn.adafruit.com/case-for-feather-rp2040-dvi?view=all)
and [Soldered Inkplate PLA case](https://soldered.com/products/enclosure-for-inkplate-7spectra-black)
are screwless/e-paper packaging references. This revision uses custom CAD,
solid rockers and upright catches; it does not reuse their enclosure files.
No screws, nuts or magnets are needed.

## Print

The saved project has **five oriented objects on one A1 plate**:

- A1, 0.4 mm nozzle, Generic PLA, textured PEI plate.
- 0.20 mm layers, four walls, five top/bottom layers, 20% gyroid.
- **Supports disabled; no brim.** Keep the saved orientations: bezel and back
  outside-face down, carrier screen-face down, rocker bars on their sides.

The official Bambu Studio slice has zero support extrusion, no floating-region
warnings and no mesh repairs. It includes short bridges and sloping overhangs;
this is still a print prototype. Estimated material **67.01 g**, total time
**2 h 16 min**; actual PLA and printer settings affect these estimates.
Choose your actual filament and bed in Bambu Studio, then reslice.
Do not send the bundled G-code directly to a different printer.

The five bed-oriented STLs are also independently checked for one closed
shell each, consistent winding and no collapsed triangles. The
STL exporter uses the same welded shell as the A1 3MF.
See `mesh-check.json` for file hashes.

Clear strings and first-layer lips from the catches and button openings.
Keep the broad tabs intact; press them inward to release instead of pulling
on their tips. PLA catches are for occasional opening and remain the parts
that flex. No claim of unbreakable parts or tested fatigue life is made.

`ESP32-Reader-PLA-STLs.zip` has five bed-oriented STLs, this guide and the mesh report.
The CAD ZIP includes editable STEP solids, assembly and generators. Files
marked `DO-NOT-PRINT` are inspection gauges. The 3MF without `-project` is a
geometry-only fallback.

## Padding, battery and wires

These supplies are required and are not printed:

- Front screen border frame: installed thickness **0.15 mm**.
- Rear U-shaped border frame: installed thickness **0.35 mm** for 1.10 mm glass.
- Four soft PCB retaining pads: **4.4 mm OD / 2.8 mm ID**, installed **0.30 mm**.
- Existing **0.2 mm battery liner** and two **0.5 mm insulating adhesive strips**.
- Battery lead pair with **at least 120 mm free length** for the revised route.
  The CAD routes are 101.8/105.0 mm before allowance. Check your actual leads,
  connector polarity and battery size before installation. Do not stretch wires
  or modify a live cell to make them fit.

Front padding outline: 59 × 99 mm, 52.8 × 87.2 mm window offset upward.
Rear outline: 59 × 99 mm, 54.4 × 92.3 mm window and 24.4 mm bottom notch.
Keep adhesive off the active display and ribbon bond. Measure the actual glass:
the rigid support gap is 1.60 mm; required installed rear padding is
**1.45 mm minus glass thickness**. Use soft padding with light compression.
Hard stops carry closure loads around the glass; never use the snaps to crush
an oversized pad stack. The liner sits 0.59 mm above the ESP32 module; the pack is beside BT1
rather than above it. Verify insulation and real clearances before connecting
the battery.

## Assembly

1. **Dry-fit all five empty prints.** Lay the bezel face down. Place a rocker in
   each lower pocket with its two button faces toward the front and its two
   plungers toward the PCB. The center cylindrical pivot rests on the bezel's
   central support. The carrier captures both rockers without clips or glue.
2. Check the carrier drops in and both rockers tilt freely. Close the back by
   pressing beside the four catches. Release through the side windows with a
   plastic pick; press each tab inward while gently lifting that corner.
3. Open again, fit the front padding and display, then lower the padded carrier.
   Leave the bonded first 15 mm of the display tail flat and preserve the
   existing bottom-edge ribbon route through the central corridor.
4. Lay the PCB between the carrier's edge fences, components toward the back.
   Connect and lock the display ribbon in J2. The four underside switches
   align with the two rocker bars.
5. Put the four soft retaining pads around the PCB mounting holes. Rear feet
   hold these borders against the carrier; no loose board fasteners are used.
6. Fit the insulated battery to the rear guides with adhesive. Route the lead
   pair around the upper and right pack edges using the modeled clearances.
   Keep wires and antenna coax out of catches, ribs and the seam. The antenna
   film is centered at X 25, Y 51 mm against the back, above the upper PCB edge. Check actual
   lead length and plug polarity while disconnected.
7. Connect the battery and close gently at the catch positions. Verify each
   rocker end returns and registers, the screen/PCB remain flat and the seam
   seats on its hard stops. Reopen and adjust if closing needs force.

Power is reached through the recessed side opening. Reset/wake use the two
angled left-side holes and a 1 mm nonconductive probe. Nominal rocker travel
is ±5.5°, about 0.53 mm at a switch, with 0.29 mm free play and about 0.24 mm
switch compression. Metal tactile switches provide return force.

## Validation limits

Reports check single valid solids, nominal glass/battery/electronics clearance,
rocker motion, carrier insertion, assumed snap retraction envelopes, and the
actual A1 extrusion paths through all 22 critical feature zones. Snap force,
layer adhesion, drop resistance, button feel and fatigue require a physical
print. Start with the empty enclosure before installing glass. PLA remains
heat-sensitive. The repository's delivered-screen-tail compatibility gate
still applies; no physical panel sample has been validated.
