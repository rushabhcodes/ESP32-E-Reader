# ESP32 E-Reader — Rev. O PLA enclosure

A four-layer, battery-powered e-reader PCB built around the ESP32-C3 and a
high-resolution four-color e-paper display. This repository contains the
[tscircuit](https://tscircuit.com/) implementation of the **Rev. B PCB and Rev. O enclosure**,
including the schematic, PCB layout, component data, printable case, and
fabrication export workflow.

## At a glance

| Specification | Current design |
| --- | --- |
| Enclosure outside | **75 × 125 × 21.3 mm**, Rev. O snap-fit PLA prototype |
| PCB | 62.5 × 95.08 × 1.6 mm; four copper layers |
| Display | Waveshare 3.97inch e-Paper (G), raw display only; 480 × 800, four colors, no frontlight |
| Processor | ESP32-C3-WROOM-02U-N4; 4 MB flash, Wi-Fi, Bluetooth LE, external antenna |
| Storage | MicroSD over SPI |
| Battery | Protected 1-cell LiPo, 3.7 V nominal; modeled around 2000 mAh SparkFun PRT-13855 |
| Battery model | 49.2 × 68.8 × 5.6 mm nominal pouch, with red/black leads and a keyed JST-PH plug |
| USB | USB-C for charging and native ESP32-C3 USB data |
| Input | Four rocker-operated navigation keys, two side keys and an external power slider |

This repository is the **hardware and printable enclosure prototype**. It
does not contain e-reader firmware. Battery runtime, display cable fit, and
final printed fit have not been measured on an assembled device.

[**View the enclosure on tscircuit.com**](https://tscircuit.com/rushabhcodes/ESP32-E-Reader#3d) ·
[**Open the exploded assembly viewer**](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/assembly.html) -
rotate, zoom, separate layers and toggle the bezel, rockers, screen, carrier,
PCB, battery and rear shell. [Engineering drawings (six A3 sheets, PDF)](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/ESP32-Reader-Engineering-Drawings.pdf)
include overall dimensions, printed-part views, snap details and mounting interfaces.

Built with **tscircuit 0.0.3313** and CLI **0.1.2497**, pinned in the lockfile.

![Front of the dimensioned e-reader print prototype](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/assembled.png)

![Exploded view of the screen, PCB, battery and rear cover](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/exploded.png)

## Display

The selected screen is the **Waveshare 3.97inch e-Paper (G)**: black, white,
red and yellow, 800 × 480 landscape / 480 × 800 portrait, with an SSD2677.
The [manufacturer manual](https://www.waveshare.com/wiki/3.97inch_e-Paper_HAT%2B_%28G%29_Manual)
and [Rev. 1.0 raw-panel datasheet](https://files.waveshare.com/wiki/3.97inch_e-Paper_HAT%2B_G/3.97inch_e-Paper_G.pdf)
are the design basis. Buy the exact **(G)** model from
[Robu India, SKU R254505](https://robu.in/product/waveshare-3-97inch-e-paper-display/).
The retail kit includes a driver HAT; this PCB connects directly to the raw
panel's ribbon and supplies its boost circuit, so the HAT is not installed.
Confirm the kit's panel label before assembly.

**The PCB order is still gated by the delivered screen tail.** Rev. H corrects
the early fold and replaces the FH12 socket with a short-contact candidate,
[Hirose FH34SRJ-24S-0.5SH(50), C324726](https://www.lcsc.com/product-detail/C324726.html).
It has 24 contacts at 0.5 mm pitch and accepts either contact face. The exact
supplier footprint and local OBJ/STEP are bundled. Its recommended tail has a
shorter exposed area than FH12, but the panel's full tolerances are not contained
in Hirose's recommended drawing. Nominal matching dimensions alone cannot
establish acceptance. See [the ordering gate](https://github.com/rushabhcodes/ESP32-E-Reader/blob/main/ORDERING.md) and
[interface report](https://rushabhcodes--esp32-e-reader-v1-0-94.tscircuit.app/assets/enclosure/stl/display-interface-check.json).

The [display import](https://github.com/rushabhcodes/ESP32-E-Reader/blob/main/imports/Waveshare_3_97inch_ePaper_G.tsx) and
[shared dimensions](https://rushabhcodes--esp32-e-reader-v1-0-94.tscircuit.app/assets/enclosure/display-connection.json) position the
56.24 × 96.62 mm glass at Y +15.31 and model its maximum 1.10 mm thickness.
Its 51.84 × 86.40 mm active area is at Y +18.22. The offset L-shaped tail has a
12.50 mm tip at X +21.87, a 33.66 mm longitudinal projection, 3.00 ± 0.30 mm
stiffener and 1.70 ± 0.30 mm exposed contacts.

The first **15.00 mm stays flat**, through the bonded/driver region, before
bending at the OEM positioning line (17.40 − 2.40 mm). The tail wraps around
the bottom PCB edge at Y −48.60; the old PCB slot is removed. It returns above
the PCB at Z +1.70 before settling into J2, centered at
**X +21.87, Y −35.08101 mm**, with PCB and supplier rotation 0°.
Socket pin 1 is +X in the canonical footprint. The panel mechanical drawing
does not establish its pin-1 direction; CAD finger numbering is only socket
numbering. Verify panel numbering independently before ordering/powering.
The two main 0.6 mm bends remain installation assumptions, not an OEM rating.
The [ribbon preview](https://rushabhcodes--esp32-e-reader-v1-0-94.tscircuit.app/assets/enclosure/display-ribbon-connection.png) shows
this nominal route.

The current Rev. O enclosure is a rigid PLA sandwich with a front bezel,
removable screen/PCB carrier and rear shell. It keeps the panel, PCB and J2
positions. The battery is repositioned left and upward in plan and lowered
1.7 mm relative to Rev. L, clearing the supported retaining ribs and BT1. The four navigation faces sit beside the protected central
ribbon corridor at X ±16.5 and ±27.5 mm. The lower mounts remain at
(−25.5, −36.5) and (+28, −29) mm. The panel is mounted explicitly at the
shared J2 CAD origin: connector-edge inference would shift this authored
panel/flex model by 2.15 mm in the current tscircuit version.

The [Waveshare reference schematic](https://files.waveshare.com/wiki/3.97inch_e-Paper_HAT%2B_G/3.97inch_e-Paper_HAT%2B.pdf)
specifies a **10 µH** display boost inductor. L1 now uses the exact supplier
footprint and local CAD for [SMMS0420-100M, C133195](https://www.lcsc.com/product-detail/C133195.html),
a 2 mm-high shielded part with a 1.6 A current rating and 2 A saturation current. J2 pins **1, 4, 6, 7 and 19
are left open**; pin 8 is tied to GND for four-wire SPI. VDDIO and VCI remain
at 3.3 V. All other SPI, control and charge-pump pins follow the raw-panel table.
BUSY is active low. Firmware must use the Waveshare SSD2677 four-color driver
and initialization sequence; this repository does not yet include reader firmware.

J2's dual contacts permit the installed exposed face toward the PCB. Confirm
full insertion and locking, the actual reinforced tip thickness, contact width,
contact exposure and stiffener length, and screen pin numbering on a sample.
Do not force or crease the ribbon. The PCB order gate remains closed until
that evidence is recorded; no physical sample has been tested.

## Hardware overview

| Function | Implementation |
| --- | --- |
| MCU | ESP32-C3-WROOM-02U-N4, 4 MB flash, Wi-Fi and Bluetooth LE |
| Display | Waveshare 3.97inch e-Paper (G) raw 480 × 800 four-color panel |
| Storage | MicroSD card over shared SPI |
| USB | USB-C power, native USB data, CC resistors, and USB ESD protection |
| Battery | Single-cell LiPo through a 2-pin JST-PH connector |
| Charging | BQ24073 power-path LiPo charger, 500 mA USB input limit |
| Battery protection | DW01A with FS8205A dual MOSFET |
| Logic supply | TPS63021 fixed 3.3 V buck-boost converter |
| Controls | Back, Confirm, Left, Right, Wake, Reset/Enable, and main power switch |
| Board | 62.5 × 95.08 mm, 1.6 mm thick, four copper layers |

### Parts and supplies for one prototype

| Item | Selection / requirement |
| --- | --- |
| U4 microcontroller | ESP32-C3-WROOM-02U-N4 with external U.FL antenna |
| Display | Waveshare 3.97inch e-Paper (G); use the raw panel from the retail kit |
| External antenna | Taoglas FXP75.07.0045B, 45 mm cable; rear-cover adhesive mount |
| J2 display connector | Hirose FH34SRJ-24S-0.5SH(50), 24 positions at 0.5 mm pitch |
| J4 MicroSD socket | Hirose DM3AT-SF-PEJM5 |
| J1 USB-C receptacle | HRO TYPE-C-31-M-12 (JLCPCB C165948) |
| BT1 battery header | JST S2B-PH-K-S(LF)(SN), 2-pin, 2.0 mm pitch, side entry |
| Battery | Protected 3.7 V nominal single-cell pack; modeled PRT-13855, 2000 mAh, 49.2 × 68.8 × 5.6 mm |
| Navigation switches | 4 × Alps Alpine SKRPACE010, bottom-side assembly |
| Other controls | 2 × Panasonic EVQP7C01P (S1/S2); 1 × SHOU HAN MSK12C02-HB / C431541 (SW7) |
| Printed parts | Eight: bezel, carrier, rear, two rockers, two side keys and slider cap |
| Assembly supplies | No screws or nuts; screen/PCB pads, battery liner and adhesive; see the PLA guide |

The [source component list and LCSC/JLCPCB mappings](https://github.com/rushabhcodes/ESP32-E-Reader/blob/main/design-data.ts) and the
[generated BOM](#fabrication-files) cover the remaining passives, charger,
protection devices, ESD device, and e-paper bias circuit. The USB-C body is
checked against the printable case using the local GCT manufacturer OBJ;
the antenna cable remains unmodeled. The battery now has a dimensioned pouch,
two insulated leads and a mating JST-PH housing; the lead route is an installation
design rather than measured supplier geometry. The display fold is nominal CAD. Confirm the delivered display tail, battery plug polarity,
antenna cable path, and latch fit before assembly.

The four navigation buttons share one ESP32 ADC input through a resistor
ladder. The e-paper display and MicroSD card share the SPI clock and MOSI lines
while using independent chip-select signals. USB D+ and D− connect directly to
the ESP32-C3's native USB pins.

The four front navigation controls use the same **Alps Alpine SKRPACE010**
bottom-side tactile switch listed in the [original reader's
BOM](https://github.com/IS7V4N/ESP32_E-Reader). Each switch is 4.2 × 3.2 ×
2.5 mm, with 0.2 mm travel and 2.55 N operating force according to the
[manufacturer](https://tech.alpsalpine.com/e/products/category/tact-switch/sub/02/series/skrp/).
Their X centers are −27.5, −16.5, +16.5 and +27.5 mm within the 62.5 mm board width. The Waveshare glass
leaves about 6 mm between its lower edge and the navigation key openings.
Two solid rocker bars use the switches' metal return springs. Nominal free
play is 0.29 mm, travel about 0.53 mm, and switch compression about 0.24 mm.
This requires bottom-side switch assembly. Printed fit and switch forces
still require a physical prototype.

## PLA enclosure: Rev. O fit prototype

**The printed Rev. N cover did not latch, and its control openings were wrong.**
Rev. O corrects those features. It is a simulation-checked prototype; its physical
fit and PLA durability have not yet been established. Do not mix enclosure revisions.
The PCB, display, battery position and ribbon route are unchanged.

The body remains **75 × 125 × 21.3 mm**, with 2 mm walls. Including protruding
controls the nominal width is 78.1 mm. Eight printed parts replace the five-piece
case: bezel, carrier, rear, two rockers, two side keys and a power-slider cap.

- S1/S2 are **side-push** Panasonic EVQP7C01P switches. Their actuator faces,
  rather than component bounding-box centers, set the key positions. Guides and
  travel stops share the carrier's PCB datum. The keys allow 0.25 mm free play
  and 0.20 mm switch stroke; they do not use PLA return springs.
- The USB wall is recessed **3.65 mm** locally while retaining 2 mm thickness.
  The opening is centered on the actual connector mouth at Z +2.44999 mm.
  A declared 14 × 8 mm cable overmold plus 0.5 mm clearance per side fits the
  insertion path; larger cable bodies need their own check.
- A captive external slider cap reaches the MSK12C02-HB lever. Its pocket
  accommodates the manufacturer's 1.6 ±0.2 mm travel and assembly clearance.
- Four narrower, tapered tabs flex **outward**, away from the PCB. Rounded roots,
  early-engaging lid guides, 0.5 mm axial play and separate retention lands
  replace the short, stiff Rev. N catches. Release by lifting the hook outward
  through its front access window while gently lifting the cover.

### Simulation and a small first print

[**Open the fit simulation**](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/fit-simulation.html)
to close the cover, move the side keys and slider, and show the USB clearance
volume around the actual project PCB and supplier models. The input sizes are
62.5 × 95.08 × 1.6 mm PCB, 56.24 × 96.62 × 1.1 mm glass and
49.2 × 68.8 × 5.6 mm battery. These are project/supplier dimensions, not
measurements of the user's assembled board.

The run passed **1,937 mechanical checks** and **10,706 native electronics
collision pairs**, including 108 control-motion poses. Checked cover positioning
includes X ±0.3 mm, Y ±0.2 mm and closure-stack offsets ±0.2 mm. Side-key checks include Y +/-0.5 mm and Z -0.15 to +0.5 mm play. The maximum
required tab displacement was 1.0 mm; the elastic analysis covers 1.2 mm.

The quadratic solid finite-element model uses an **assumed isotropic PLA
modulus of 2060 MPa and Poisson ratio 0.35**. Its beam benchmark differs from
Euler-Bernoulli theory by 3.36%; reaction changes 1.78% between meshes. At
1.2 mm prescribed lateral hook displacement the modeled reaction is 1.62 N.
This is a lateral reaction, not the cover closing force. Friction, layer defects,
plastic failure, fatigue and drop resistance are not qualified. Full assumptions,
stress results and limits are in [snap-elasticity.json](assets/enclosure/pla/snap-elasticity.json).

![Finite-element snap deformation comparison](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/snap-simulation.png)

**Print the exact two-part latch coupon first:**
[A1 PLA project](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/ESP32-Reader-Snap-Coupon-project.3mf).
It uses approximately **0.93 g / 18 minutes** and preserves the full case's
local latch shape and print orientation. Check that it closes, retains and
releases without damage before printing the full enclosure. It checks local
latch fit, not board or whole-case fit.

The full eight-part [A1 PLA project](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/ESP32-Reader-PLA-A1-project.3mf)
is sliced at **0.20 mm layers, four walls, 20% gyroid, supports off**:
**65.98 g / 2 h 23 min** including the slicer's startup estimate. All eight parts
have first-layer extrusion, all checked functional features have toolpaths,
and the slicer reports no floating regions or mesh repairs.

[Eight-STL ZIP](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/ESP32-Reader-PLA-STLs.zip) ·
[Editable STEP/source ZIP](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/ESP32-Reader-PLA-CAD.zip) ·
[Assembly and padding guide](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/PRINTING.md)

The [Panasonic switch page](https://industry.panasonic.com/ap/en/products/control/switch/light-touch/number/evqp7c01p)
and [SHOU HAN slider drawing](https://datasheet.lcsc.com/datasheet/pdf/21c16deb74d468a7f4a81f736600ec0e.pdf?productCode=C431541)
establish actuation directions and strokes.
[Protolabs' snap-fit guidance](https://www.hubs.com/knowledge-base/how-design-snap-fit-joints-3d-printing/)
and [Prusa's modeling guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135)
support tapered beams, root radii, clearance and test prints; neither guarantees
fit or fatigue life for this PLA design. Earlier enclosure files remain archives.

## Board construction

The layer arrangement is:

```text
Top      — components and signals
Inner 1  — GND plane
Inner 2  — 3.3 V plane
Bottom   — components and signals
```

Ground fills are also present on the top and bottom layers. U4 is the
external-antenna ESP32-C3-WROOM-02U variant. Its antenna cable leads to the
Taoglas FXP75 film modeled at X = 25, Y = 51 mm under the plastic rear cover.
The old PCB-antenna copper keepout has been removed.
The design requests 0.2 mm ordinary signal traces, 0.5 mm battery/USB/3.3 V
routes, and 0.4–0.6 mm e-paper charge-pump routes. Fine-pitch escapes may be narrowed by the autorouter; inspect the routed
artifact rather than assuming every segment uses the requested net width. Vias request 0.30/0.60 mm drill/pad diameters, with a 0.15 mm radial
annulus. Routing requires 0.20 mm hole-to-trace and via-hole-to-via-hole
clearance, 0.45 mm plated-hole-to-hole clearance, and 0.30 mm board-edge
clearance. Via-in-pad routing is disabled.

![PCB layout](https://raw.githubusercontent.com/rushabhcodes/ESP32-E-Reader/main/__snapshots__/index.circuit-pcb.snap.svg)

### JLCPCB fabrication settings

Use four-layer FR-4, 1.6 mm thickness, standard copper (1 oz outer / 0.5 oz
inner), green solder mask and standard routing tolerances. The board fits
inside 100 × 100 mm. Choose ordinary through vias and tenting, with no
blind/buried vias or filled/capped via-in-pad service. Check the live quote;
these settings target standard fabrication, not a guaranteed price.

[JLCPCB's manufacturing capabilities](https://jlcpcb.com/capabilities/pcb-capabilities/)
(accessed 6 October 2026) state that 0.20/0.25 mm holes with pads below
0.45 mm incur extra charges. The former 0.20/0.42 mm vias met that condition;
the new 0.30/0.60 mm target avoids it. The 2.7 mm mounting holes and 2 mm
mounting holes exceed the 0.5 mm NPTH minimum; the ribbon wraps outside the PCB.
Select 0.30 mm as the order's minimum via drill only after checking the
exported drill file.

For assembly, compare lead-free HASL with ENIG in the quote and assembly
preview; J2's 0.5 mm pitch and the QFN parts benefit from ENIG's flat surface.
Double-sided assembly, extended parts and surface finish can affect cost
separately from via drilling. Retain the four layers for the present routing
and planes; a two-layer cost reduction would require a separate redesign.

## Repository layout

```text
.
├── index.circuit.tsx       # Display, battery, enclosure, and PCB assembly
├── reader-board.tsx        # Board outline, planes, keepouts, and net routing
├── circuit-sections.tsx    # Functional schematic sections and components
├── design-data.ts          # Parts, placement, sourcing, nets, and trace widths
├── schematic-layout.ts     # Explicit positions for all 94 parts on five sheets
├── imports/                # Imported component footprints and models
├── __snapshots__/          # PCB, schematic, and 3D reference renders
├── assets/enclosure/       # Printable STLs, assembly GLBs, guide, and renders
├── scripts/                # Enclosure generation and clearance checks
├── tscircuit.config.json   # tscircuit project configuration
└── package.json            # Build, validation, and export commands
```

Placement, board geometry, and electrical intent are transcribed from the Rev. B KiCad
design; PCB routing is generated from the netlist by tscircuit's local
autorouter.

The schematic groups parts by function, with dedicated power, display,
storage, and control sections. `functional-schematic-symbols.tsx` arranges
chip pins for readable signal flow while retaining physical pin identities.
The controls sheet shows the navigation buttons on one ADC bus with their
resistors below and names beside each key. The SKRPACE010 symbol explicitly
maps its active contacts to physical pins 1 and 4. After building, run
`bun scripts/check-controls-schematic.mjs` to verify the visible bus and
resistor connections, including terminals missed by ordinary style checks.
The Waveshare connector, edge-wrap route, battery socket and boost inductor require
fresh routing. `verified-pcb-routes.json` stores the validated routing baseline;
its guard compares all physical geometry, connectivity, keepouts, widths and
rules. Any physical change invokes routing again. Check the guard with
`bun scripts/check-routing-cache.mjs`.

`bun run check:electrical-pads` verifies that every electrical pad belongs to a
source port before accepting the built board. This catches visible footprints
that the router otherwise omits, including the USBLC6 protection array. The
switch and protection-array footprints are imported with
`tsci import <C-number> --jlcpcb --use-exact-footprint`; their supplier copper
geometry and local CAD models are retained.

The connector-access checker currently recommends the nearest board edge for
every side-entry connector. BT1 intentionally mates toward the battery lead
slot (-Y), and J2 receives the display ribbon from the bottom (-Y). Both are
internal connections with modeled cable paths, so the right-edge recommendation
is an advisory limitation of that heuristic. These two warnings remain visible;
no DRC category is disabled.

## Getting started

Install [Bun](https://bun.sh/) and then install the project dependencies:

```sh
bun install
```

Open the interactive tscircuit development view:

```sh
bun run dev
```

Type-check and build the design:

```sh
bun run typecheck
bun run build:pcb
```

`build:pcb` also generates a PCB preview image. For a longer release build with
an increased autorouter timeout, use:

```sh
bun run build:release
```

Cloud builds use a 40-minute worker limit from `tscircuit.config.json`. The
default 10-minute limit stopped release 1.0.51 during PCB routing, before the
schematic, PCB, and 3D artifacts could be generated.

The cloud prebuild also copies local GLB, OBJ, and STEP models into `dist` at
the paths referenced by circuit JSON, so the hosted 3D view can load them.

## Validation

Run the checks in this order so connectivity errors are caught before layout
and routing issues:

```sh
bunx tsci check netlist index.circuit.tsx
bunx tsci check schematic-placement index.circuit.tsx
bunx tsci check placement index.circuit.tsx
bunx tsci check trace-length index.circuit.tsx
bunx tsci check routing-difficulty index.circuit.tsx
bun run build:release
bunx tsci check shorts dist/index/circuit.json --layer all
```

Update the checked-in schematic, PCB, and 3D snapshots with:

```sh
bun run snapshot:update
```

The current PCB candidate builds locally with **228 routed traces and 161
ordinary through vias**, with zero build errors and no Gerber-derived shorts
on top, bottom, inner1 or inner2. Netlist, PCB placement (zero errors), TypeScript, mounting-hole copper clearance
and the 87-row assembly export pass. The existing C16/D2/D3 schematic spacing
recommendation and internal BT1/J2 connector-access warnings remain; this
enclosure revision leaves all 1,956 PCB records unchanged.
The offset ribbon and screen clear the PCB, component meshes, battery and case
in the nominal CAD checks. Sampled enclosure assembly/release paths pass.
The export guard verifies the offset J2 location and requires pins 1, 4, 6, 7
and 19 to remain open. It rejects build errors, missing supplier IDs and
nonstandard drills. Connector pitch follows the Waveshare raw-panel datasheet.
J2 intentionally accepts the internal ribbon from the −Y side with the case
open. The canonical C324726 footprint places socket pin 1 on +X, with 0°
PCB/CAD and supplier placement rotation. The edge-access heuristic warns
because +X is the nearest outer edge; the actual internal tail enters from −Y
with the case open, and is checked separately in CAD.
The current PLA checks are recorded in
[geometry](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/geometry-check.json),
[mechanics](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/mechanics-check.json),
[electronics](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/electronics-check.json),
[display mating](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/display-connection-check.json), and
[slicing](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/slicer-check.json) reports. These cover nominal
geometry and sliced toolpaths, not physical forces or durability. Older Rev. H
PETG reports remain archived alongside the older files.

## Printable enclosure

Use the [A1 PLA project](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/ESP32-Reader-PLA-A1-project.3mf)
and [PLA guide](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/PRINTING.md). It has eight independently
oriented objects and uses one PLA filament; the illustrated colors are optional.
The project includes printer settings and a checked slice. Review your actual
filament and build plate in Bambu Studio before printing.

All eight printable STLs pass an independent [mesh check](https://rushabhcodes--esp32-e-reader-v1-0-106.tscircuit.app/assets/enclosure/pla/mesh-check.json):
one watertight shell per part, consistent winding, no collapsed triangles and
separate objects inside the A1 bed. The STL exporter
uses the same clean welded shell as the 3MF. Print and dry-fit the empty enclosure before installing glass.

To reproduce the geometry and simulation, use Python 3.12 with CadQuery 2.8,
NumPy, trimesh and reportlab; Blender is used for native supplier-mesh checks.
The elasticity solver additionally needs gmsh 4.15.2, scikit-fem 12.0.2,
SciPy and meshio. Start with the geometry and supplier export:

```sh
python3 scripts/prepare-pla-assets.py
blender -b --python-exit-code 1 --python scripts/generate-pla-harness.py
python3 scripts/package-build-assets.py
bun run build:release
bun run export:assembly
python3 scripts/simulate-pla-snaps.py
python3 scripts/check-pla-mechanics.py
python3 scripts/check-pla-access.py --report assets/enclosure/pla/access-check.json
blender -b --python-exit-code 1 --python scripts/check-pla-electronics.py
blender -b --python-exit-code 1 --python scripts/check-display-connection.py -- dist/index/assembly.glb --pla
blender -b --python-exit-code 1 --python scripts/render-pla-enclosure.py
python3 scripts/generate-pla-fit-coupon.py
```

For the old/new elastic comparison, add `--baseline-root PATH` to the solver,
where PATH is a checkout of Rev. N commit `e21c473` with its exact STEP files
regenerated. The checked-in reports retain the comparison from this run.
The old access checker deliberately fails against that baseline; it reproduces
the printed design's obstruction rather than treating that as a passing test.

Slice both plates with `scripts/slice-pla-enclosure.py`; its `--help` lists the
Bambu Studio executable, preset directory and alternate coupon inputs/outputs.
Use `--parts front-clip-coupon,rear-clip-coupon` for the coupon. Then complete
packaging in this order:

```sh
python3 scripts/check-pla-toolpaths.py
python3 scripts/check-pla-coupon-toolpaths.py
python3 scripts/check-pla-meshes.py
python3 scripts/package-pla-simulation.py
bun run build:assembly-viewer
bun run drawings
python3 scripts/package-pla-enclosure.py
python3 scripts/package-build-assets.py
bun run build:preview-assets
bun run check:cad-assets
```

The solver writes its exact input snapshots and meshes under ignored
`checks/fit-feedback/fea`. The simulation packager verifies that the analyzed
snap STEP geometry still matches the current part. Re-run the solver, motion
checks and slicing after changing geometry; reports are not physical validation.

CAD model URLs use an immutable Git commit so the enclosure and component
models load in tscircuit.com's embedded 3D tab as well as the standalone site.
The publisher pins `cad-asset-source.json` to the commit being published;
`export:assembly` serves the corresponding local files for offline export.

Prebuild restores checksum-verified binary assets from compressed JSON sources
when Git imports omit them. The source publisher uploads the complete committed
snapshot, verifies every file and hash, then queues the build. Commit all changes
before `bun run push:release`; authenticate with `tsci login` first.
The release sequencing tests run with `node --test scripts/publish-release.test.mjs`.

## Fabrication files

Generate the manufacturing archive with:

```sh
bun run build:release
bun run export:gerbers
```

`export:gerbers` first runs the display-interface ordering gate and exits
without creating an archive while supplier/sample qualification is missing.
Once qualified, it uses the just-built `dist/index/circuit.json`, so it does not
routinely rerun the autorouter. The output is written to
`dist/esp32-e-reader-gerbers.zip` and includes the
four copper layers, solder mask, paste, silkscreen, fabrication and edge-cut
Gerbers, plated/non-plated drill files, BOM, and pick-and-place CSV files.
All BOM rows have JLCPCB part numbers, including the four SKRPACE010
navigation switches (C139797). U1, U2, U3, U4, U5, L1, L2, SW2, SW3, SW4, and
SW6 use imported supplier footprints for assembly placement. `export:gerbers`
checks the BOM, critical placement rows, absence of build errors, Waveshare J2 position,
through-via geometry, and the actual minimum plated drill before accepting
the archive.

SW7 uses the exact C431541 supplier footprint and model: three switch contacts,
four grounded metal-case solder feet, and two locator holes. The schematic
labels its terminals ON (1), COM (2), OFF (3), and CASE (4). Pin 2 remains the
common contact driving U5 EN; pin 1 selects `SYS_OUT`, and pin 3 selects the
100 kΩ off-state pull-down. Its top-side 90° rotation places contact 1 below
contacts 2 and 3 and points the actuator into the existing side opening. The
export check validates the contacts, case ground, footprint, and placement
against the [supplier drawing](https://datasheet.lcsc.com/datasheet/pdf/21c16deb74d468a7f4a81f736600ec0e.pdf?productCode=C431541).
Confirm the SW7 orientation in the assembler's placement preview.

> [!CAUTION]
> This is a prototype hardware design, not a certified consumer product. Review the
> schematic, battery polarity, component voltage ratings, PCB clearances, BOM,
> and fabrication outputs before ordering or powering a board. E-paper bias
> rails generate voltages well above the 3.3 V logic rail.

### Release checks requiring physical parts

The ribbon document check still requires connector-tail tolerance acceptance,
physical panel pin numbering and installed bend-radius confirmation. **Do not release a full assembly order yet.** Resolve those
findings, then mate a sample selected panel with the validated connector and
confirm pin 1, contact side, full insertion, fold and latch closure. Fit the exact protected battery and its keyed
plug in a printed case, then inspect the USB-C body, antenna cable, and lid
closure. On a prototype PCB, measure charge termination while reading,
3.3 V ripple and transient response at low battery, and Wi-Fi performance
with the lid and battery installed. The antenna choice may also require
regional RF compliance testing because its published 2.5 dBi peak gain
exceeds the module datasheet's certified-antenna gain limits. Programming,
screen refresh, SD I/O, and low-battery shutdown still need firmware bring-up.

## Stock replacements (12 October 2026)

J1 uses [HRO TYPE-C-31-M-12, C165948](https://jlcpcb.com/partdetail/C165948)
with its exact 12-contact supplier footprint, four plated shell slots and two
0.60 mm locator holes. The paired VBUS/GND pads differ from USB4105; the PCB
contact mapping and routing are revised accordingly. U1 uses
[TI BQ24073RGTR, C15220](https://jlcpcb.com/partdetail/C15220).
Recent published JLCPCB inventory showed 275,527 and 24,987 respectively;
these are cached figures, not confirmed live assembly stock. Recheck both
parts in the signed-in JLCPCB assembly order before submitting.

## Power, charging, and bring-up

- U1 is a [BQ24073 power-path charger](https://www.ti.com/lit/ds/symlink/bq24073.pdf).
  JLCPCB C15220 replaces C54313. Pin 15 is TD and is tied to GND to enable
  termination; it must not be left open as with the former ITERM pin.
  Its BAT pins charge the cell while its separate 4.4 V OUT pins feed the reader.
  Use a regulated 5 V USB supply; this passive USB-C input does not negotiate PD.
  The BQ24073 has a 6.6 V input overvoltage cutoff.
  EN1 = high and EN2 = low select the 500 mA USB input-current limit.
  R9 = 2.5 kΩ sets about **356 mA** nominal fast-charge current
  (890 AΩ / 2500 Ω). Dynamic power management reduces charging when the
  system uses more of the USB budget. R31 = 10 kΩ holds TS in its valid
  no-thermistor range; the two-wire pack provides no cell temperature signal.
  Charge only within the pack's specified temperature range, and verify the
  pack's allowed rate. Confirm actual current, termination, and thermal
  behavior with and without system load on a prototype. Battery-free operation
  also needs a load test: the 500 mA USB input budget may not cover simultaneous
  Wi-Fi, SD-card, and display peaks.
- SW7 drives U5's EN pin from `SYS_OUT`; it does not carry load current.
  This lets the regulator turn on from either a connected battery or USB.
  S2 remains a firmware-controlled wake button.
- U5 is the [TPS63021 fixed 3.3 V buck-boost
  converter](https://www.ti.com/lit/ds/symlink/tps63021.pdf). L2 is a
  shielded 1.5 µH inductor rated 5 A, with two 10 µF input capacitors and
  three nominal 22 µF/25 V output capacitors close to U5. The converter
  operates from the charger OUT node whether USB is present or not. Check
  the effective ceramic capacitance under DC bias, the switching loop, rail
  ripple, and transient response at the actual Wi-Fi, SD, and display loads.
- R30 pulls ESP32-C3 GPIO8 high on the MCU side of the 20 Ω SPI-clock series
  resistor R27. Closing JP1 pulls GPIO9 low for ROM download mode; GPIO8 must
  remain high through reset. Test programming with the display and SD card
  connected, then open JP1 and confirm normal boot. See the
  [ESP32-C3 boot-mode table](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32c3/schematic-checklist.html).
- Measure battery voltage at TP1 and 3.3 V at TP2 during low-state-of-charge
  Wi-Fi transmit, SD writes, and display refresh. Set a firmware low-battery
  shutdown threshold with margin above the battery protection cutoff. This
  repository does not implement that firmware.
