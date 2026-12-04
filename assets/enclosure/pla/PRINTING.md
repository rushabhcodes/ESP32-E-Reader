# Rev. J: screw-free PLA enclosure for Bambu Lab A1

Use **ESP32-Reader-PLA-A1-project.3mf** in Bambu Studio. It contains thirteen
separate, oriented parts and an A1 / 0.4 mm nozzle / Generic PLA profile.
The second file, `ESP32-Reader-PLA-A1.3mf`, is a geometry-only fallback.
Print one of each part; all four navigation caps are identical.

This is a new enclosure, not a material substitution for the Rev. H PETG case.
It replaces the printed springs and snaps with rigid sliding locks, a removable
quarter-turn key and four PCB retaining shoes. There are no metal fasteners. The body is **80 × 132 × 20.2 mm**; including the controls it is
82.4 × 132 × 22.0 mm. It keeps the existing PCB holes, display and battery positions.

## Printing

The project uses a **256 × 256 mm A1 bed**, textured PEI, 0.20 mm layers,
four walls, five top/bottom layers, 20% gyroid infill, and automatic normal supports.
The whole plate uses one filament. Colors in the CAD illustrations are optional;
you can print the parts separately in different PLA colors without an AMS.
Select your actual PLA brand and plate before printing if they differ.

The bezel and keys print outside face down. The rear shell prints outside face
down; the carrier prints PCB-seat face down. The power slider stands on its
outer thumb-pad face. The quarter-turn key prints knob face down and the four
PCB shoes print on their sides. Remove supports completely from the T heads,
keyhole tracks and latch before trying them; the entry openings provide access. Retain these orientations. If small caps detach on your
plate, add a small outer brim to those caps only. Clear any first-layer lip
from the button guides and locking tracks before assembly; do not enlarge the
screen seat or sand the glass.

`ESP32-Reader-PLA-STLs.zip` contains only the thirteen bed-oriented printable STLs
and this guide. Files in `stl/` use assembly coordinates and include gauges
marked `DO-NOT-PRINT`. Use `print/` for standalone printing.
The CAD ZIP contains editable STEP solids and the parametrized generator.

## Nonprinted supplies

No screws, nuts, inserts or magnets are required. You still need cushioning
and insulation:

| Quantity | Material | Purpose |
| ---: | --- | --- |
| 10 | Smooth nonconductive front-border pads, installed thickness 0.15 mm | Glass seat |
| 10 | Soft nonconductive rear-border pads, installed thickness 0.35 mm for 1.10 mm glass | Glass retention |
| 4 | Nonconductive 0.2 mm pads, 3.8 × 3.8 mm | Under the PCB retaining shoes, at mounting holes |
| 1 set | Existing 0.2 mm battery liner and two 0.5 mm nonconductive adhesive strips | Battery installation |

The three structural parts, four buttons, power slider, four PCB shoes and
quarter-turn key make **13 printed parts**. Do not glue the closure or substitute
the former screw-based parts. The pads are cut material, not printed PLA.

## Screen mounting

The glass drops into a **56.9 × 97.3 mm** pocket from the open back of the
bezel, with nominal 0.33/0.34 mm edge clearance. A continuous front ledge
supports its inactive border. The separate carrier supports the rear border
through soft pads. There are no clips to bend over the glass and no adhesive
on the active screen. The viewing window is 52.8 × 87.2 mm.

At the modeled maximum **1.10 mm** glass thickness, the gap between rigid
support faces is 1.60 mm: 0.15 mm front padding + 1.10 mm glass + 0.35 mm
installed rear padding. Measure your panel. Required installed rear padding
is **1.45 mm minus measured glass thickness**. Use soft pads with light,
even compression, not a hard stack that wedges the glass. Do not force a
stiff pad stack into place. The carrier and rear posts must seat
without bowing the panel. The rigid T tracks have 0.15 mm nominal vertical
clearance; use soft rear padding that maintains gentle contact over that
clearance. Never force the slide to compress an oversized pad stack.

The GLB/STEP assembly shows exact pad locations. Front: six 1.4 × 10 mm side
pads and four 10 × 1.4 mm end pads. Rear: six 0.7 × 6 mm side pads and four
8 × 1 mm end pads. Keep them on the inactive border, away from the ribbon
bond and active area. Pads are purchased/cut material, not printed PLA.

## Assembly

1. **Dry-fit the empty enclosure first.** Drop the rear shell over the bezel
   with its bottom edge 6 mm below the bezel's, then slide it upward 6 mm.
   Four rigid T heads enter the wide parts of the tracks and slide under the
   retaining roofs. No clip should bend. Clear support residue or first-layer
   lips if a track binds; do not force it.
2. With the back fully slid home, insert the quarter-turn key with its knob
   pointing along the length of the reader. Hold it approximately 1.4 mm
   above its seated height, turn it 90° so the knob points across the reader,
   then lower it into the matching rear recess. The recess blocks rotation;
   the key shaft prevents the back from sliding. To open: lift, turn, withdraw,
   slide the back down 6 mm, then lift it off.
3. Lay the PCB on the carrier's four locating pins. Slide each of the four
   rigid U-shaped shoes radially inward over its corresponding carrier ledge
   and PCB mounting-hole border. Put a 0.2 mm nonconductive pad between each
   upper jaw and the PCB. The closed rear's posts trap the shoe spines. Shoes 1/2 go at the upper left/right holes; shoe 3 goes lower left
   (−25.5, −36.5), shoe 4 lower right (+28, −29), in PCB coordinates. Keep
   the subassembly horizontal until it is inside the bezel.
4. Insert the four navigation caps into the bezel from behind. Support the
   bezel on its rim so the protruding caps can move freely. Apply the front
   border pads and lower the screen into its pocket, face down.
5. Add the soft rear-border pads, then lower the carrier/PCB/shoe unit over
   the glass. The same 15 mm bonded/driver tail section stays flat; the ribbon
   passes through the central corridor and around the bottom PCB edge.
   Plug and lock it into J2 while the enclosure is open. Verify actual mating,
   contact direction and bend allowance before powering it.
6. Fit the power slider's fork over SW7's actuator and its flange into the
   side guide. Check both detents and switch continuity.
7. Fit the battery and liner in the rear guides with nonconductive adhesive.
   Verify actual pack size, lead length and plug polarity. Connect with the
   rear offset by 6 mm, leaving enough wire/coax slack for the short closing
   slide. Keep cables out of the tracks and posts. The modeled harness route
   is nominal; actual wire motion must be inspected while closing.
8. Close the rear as in steps 1–2. It must slide and lock by hand, with the
   PCB shoes seated, buttons returning freely, and no pressure bowing the
   screen. Remove the rear and adjust pad thickness or clean the fit if not.

The four reading buttons use the metal tactile switches for return. The
nominal rest gap is 0.15 mm and the printed stop allows 0.35 mm travel,
giving 0.20 mm nominal switch compression. Slight free play is intentional.
Each cap must return freely and each switch must register before final closure.
The power switch supplies its own detents; the rigid slider has 1.6 mm nominal
travel. Reset and wake are **service controls**, accessible through the two
angled left-side channels using a 1 mm nonconductive probe. They are not
finger buttons. Do not push a metal tool into the electronics.

## Validation and limits

The checked-in reports cover valid single solids, welded closed 3MF meshes,
bed bounds, sampled key/slider and assembly paths, rigid latch capture, native
PCB/component clearances, and panel/ribbon alignment. `slicer-check.json`
records the Bambu Studio version, settings and actual slice estimates.
The live viewer uses the same CAD meshes as the print files. The locked key
blocks the full 6 mm opening slide; the head must be lifted before turning.
Latch strength, wear, shock retention and accidental release are untested.

This is a **CAD- and slicer-checked prototype**, not a physically tested print.
First confirm empty-case fit, switch travel, actual panel/padding and harness
fit. PLA remains heat-sensitive: keep the reader out of a hot parked car and
direct heat. This redesign removes sustained printed spring loads, but it
does not make PLA heat-resistant. The existing PCB/display sample-ordering
gate remains in force.

## Design references

- [Kapy CAD: enclosure lids and closures](https://kapycad.com/en/academy/joints/enclosure-lids-and-closures): separate locating and retaining features, sliding lids and quarter-turn retention.
- [Protolabs Network: enclosure design](https://www.hubs.com/knowledge-base/enclosure-design-3d-printing-step-step-guide/): wall thickness, assembly clearances and serviceable closures.
- [Adafruit Qualia display cases](https://learn.adafruit.com/qualia-3d-printed-cases/assemble-the-square-case): separate display-frame assembly as a reference; this design uses rigid sliding retention.

No third-party enclosure CAD was copied.
