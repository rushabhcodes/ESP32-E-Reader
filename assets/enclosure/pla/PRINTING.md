# Rev. K: three-piece PLA enclosure for Bambu A1

Open **ESP32-Reader-PLA-A1-project.3mf** in Bambu Studio. Print one bezel,
one carrier and one back. This revision replaces the earlier 13-piece design;
do not mix their parts. The body is **74 × 132 × 20.2 mm**.

## Why this design

The main reference is the Ruiz Brothers' [Adafruit Feather DVI case](https://learn.adafruit.com/case-for-feather-rp2040-dvi?view=all): a screwless PLA enclosure with button pressers integrated into the lid. [Soldered's two-piece PLA Inkplate case](https://soldered.com/products/enclosure-for-inkplate-7spectra-black) provides an e-paper packaging reference. These are references, not drop-in files for this PCB; no third-party enclosure CAD is redistributed here.

There are three printed pieces:

1. **Front bezel:** includes all four navigation keys and their lightly loaded return leaves.
2. **Screen/PCB carrier:** supports the glass border through padding and locates the PCB on four pins.
3. **Rear shell:** includes battery guides, four shallow snap catches, carrier hard stops and PCB retaining feet.

There are no screws, nuts, magnets, loose keycaps, PCB shoes or quarter-turn latch. The power switch is operated directly through its recessed side access; no separate slider is needed. Reset and wake use the two angled left-side service holes with a 1 mm nonconductive probe.

## Print settings

The project contains three oriented objects on one **256 × 256 mm A1 plate**:
0.4 mm nozzle, Generic PLA, textured PEI, 0.20 mm layers, four walls, five
top/bottom layers, 20% gyroid, normal automatic supports. Bridge support is
disabled so the enclosed key-leaf channels remain empty. Keep the saved orientations:
bezel outside face down, carrier screen face down, rear outside face down.
Choose your actual PLA brand and bed if they differ. The illustrated colors
are optional; this is a single-filament project.

Remove supports from the rear catches and retaining feet. Clear strings from
the four key channels and check that each key moves freely. The keys are flush
with the front so the complete bezel prints on the bed. First-layer lips can
cause catches to bind; clean these gently before fitting electronics. Do not
force a snap or use a powered tool on the glass.

`ESP32-Reader-PLA-STLs.zip` contains exactly three bed-oriented STLs and this
guide. The editable STEP and generator are in the CAD ZIP. Files marked
`DO-NOT-PRINT` are inspection gauges, not assembly parts. The other 3MF without
`-project` in its name is the geometry-only fallback.

## Padding and insulation

You still need nonconductive padding and battery adhesive. These are not PLA:

- One **front border frame**, installed thickness **0.15 mm**.
- One **rear U-shaped border frame**, installed thickness **0.35 mm** for the modeled **1.10 mm** glass. Its center-bottom notch leaves the bonded tail untouched.
- Four **PCB retaining pads**, about **4.4 mm outside / 2.8 mm inside diameter**, installed thickness **0.30 mm**. Soft 0.5 mm foam compressed lightly to 0.3 mm provides tolerance allowance.
- The existing **0.2 mm battery liner** and two **0.5 mm nonconductive battery adhesive strips**.

The padding GLB/STEP shows exact outlines and positions. Front frame: 59 × 99 mm,
with a 52.8 × 87.2 mm window offset toward the screen's top. Rear frame: 59 ×
99 mm, 54.4 × 92.3 mm inner window and a 24.4 mm center-bottom notch.
The frames extend past the glass edge to make them easier to handle; contact
remains on its inactive border. Avoid glue on the active screen or ribbon bond.

Measure the actual panel thickness. The rigid support-face gap is 1.60 mm;
required installed rear padding is **1.45 mm minus measured glass thickness**.
Use soft padding with light compression. The case hard stops carry closure
loads around the glass. Do not use the catches to crush a thick pad stack.
Check fit without the glass first. Do not substitute rigid PLA spacers for foam.

## Assembly

1. **Dry-fit the three empty prints.** Confirm that the carrier drops into the
   bezel, each key moves independently, and the back closes by hand. Release
   the four catches through the side windows with a fingernail or plastic pick.
2. Place the bezel face down. Fit the front padding frame and lay in the display.
3. Fit the rear padding U-frame to the carrier, then lower the carrier onto the
   screen. Its central channel stays open for the ribbon. The first **15 mm**
   bonded/driver section remains flat; preserve the existing bottom-edge fold.
4. Lay the PCB onto the carrier's four locating pins, with components/battery
   side facing the open rear. Connect and lock the ribbon in J2 while open.
   The four bottom-side navigation switches align with the integral keys.
5. Put the four soft retaining pads on the PCB mounting-hole borders. The back's
   four feet will hold the board against the carrier; no separate board fastener
   or upside-down subassembly handling is required.
6. Fit the insulated battery to the rear guides with adhesive. Verify actual
   dimensions, lead length and plug polarity; route wires and antenna coax
   through the existing clearances, away from catches and retaining feet.
7. Connect the battery, align the back and press the four catch positions closed.
   Confirm all keys return and register, the power switch is accessible, and
   neither the PCB nor screen is bowed. The back should seat gently on its hard
   stops. Reopen and adjust padding if closing takes force.

The screen pocket has nominal 0.33/0.34 mm edge clearance. Keys have 0.15 mm
rest play and a 0.35 mm stop, for 0.20 mm nominal switch compression. The
metal tactile switches supply most of the return force. Their long 0.6 mm PLA
leaves guide and retain the keys. Case catches deflect only during assembly
and opening, and relax into receiving pockets when closed. Open occasionally;
this is not a hinge or a latch intended for continual cycling.

## What has been checked

Reports cover valid single solids, welded 3MF shells, nominal component and
ribbon clearances, key travel, latch entry/release envelopes, carrier insertion,
and the actual A1 slice. Small-deflection beam sizing estimates are below
0.2% strain for keys and catches. Those estimates are **not FEA or fatigue
validation** and depend on the assumed deformation. Printed PLA varies.

This remains a **CAD- and slicer-checked prototype**. Test the empty print and
button/catch return before installing glass, then check actual padding and
cable fit. PLA remains heat-sensitive. The repository's delivered-screen-tail
mating/ordering gate remains in force; no physical sample has been validated.
