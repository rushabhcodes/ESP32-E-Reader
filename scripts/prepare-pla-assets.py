"""Package the exported PLA solids as GLBs, oriented STLs and an A1 3MF."""
from pathlib import Path
import json
import math
import struct
import zipfile
import xml.etree.ElementTree as ET
import cadquery as cq

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets/enclosure/pla"
SPEC = json.loads((OUT / "design.json").read_text())
COLORS = {"front-bezel": [.76,.72,.64,1], "display-carrier": [.16,.20,.22,1],
          "rear-shell": [.22,.28,.30,1], "rocker-left": [.65,.24,.12,1], "rocker-right": [.65,.24,.12,1], "screen-padding": [.22,.23,.24,1], "reset-key":[.65,.24,.12,1], "power-key":[.65,.24,.12,1], "slider-cap":[.65,.24,.12,1]}


def mesh(shape):
    vertices, triangles = shape.tessellate(.025, .08)
    # STEP faces have separate boundary vertices. Core 3MF requires a welded
    # triangle shell; sharing those vertices avoids disconnected face patches.
    welded, remap, lookup = [], [], {}
    for point in vertices:
        xyz = tuple(point.toTuple())
        key = tuple(round(q, 6) for q in xyz)
        if key not in lookup:
            lookup[key] = len(welded); welded.append(xyz)
        remap.append(lookup[key])
    faces = [tuple(remap[i] for i in t) for t in triangles]
    # Boolean edges occasionally emit zero-area facets below the 1 µm weld
    # tolerance. Drop collapsed facets, then require a closed shared shell.
    faces = [t for t in faces if len(set(t)) == 3]
    from collections import Counter
    edges = Counter(tuple(sorted((t[i], t[(i+1)%3]))) for t in faces for i in range(3))
    assert all(n == 2 for n in edges.values()), 'Open or nonmanifold triangle shell'
    return welded, faces


def write_stl(path, vertices, triangles):
    # Reuse the closed, welded 3MF shell. The CAD STL exporter can retain
    # collapsed edge facets that make an otherwise valid solid nonmanifold.
    with path.open("wb") as output:
        output.write(b"ESP32 Reader validated PLA mesh".ljust(80, b"\0"))
        output.write(struct.pack("<I", len(triangles)))
        for ids in triangles:
            a, b, c = [vertices[i] for i in ids]
            u, v = [b[i]-a[i] for i in range(3)], [c[i]-a[i] for i in range(3)]
            normal = [u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]]
            length = math.sqrt(sum(q*q for q in normal))
            assert length > 1e-12, "Zero-area STL triangle"
            values = [q/length for q in normal] + list(a) + list(b) + list(c)
            output.write(struct.pack("<12fH", *values, 0))


def glb(name, shapes, color):
    buffer = bytearray()
    doc = {"asset": {"version": "2.0", "generator": "ESP32 reader PLA CAD"},
           "scene": 0, "scenes": [{"nodes": []}], "nodes": [], "meshes": [],
           "materials": [{"name": name, "pbrMetallicRoughness": {"baseColorFactor": color,
                          "metallicFactor": .6 if name == "hardware" else 0,
                          "roughnessFactor": .55}}], "bufferViews": [], "accessors": []}
    for index, shape in enumerate(shapes):
        vertices, triangles = mesh(shape)
        positions, normals = [], []
        for ids in triangles:
            a, b, c = [vertices[i] for i in ids]
            u, v = [b[i] - a[i] for i in range(3)], [c[i] - a[i] for i in range(3)]
            n = [u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]]
            length = math.sqrt(sum(q*q for q in n))
            if length < 1e-12: continue
            n = [q / length for q in n]
            positions += [a, b, c]; normals += [n, n, n]
        attributes = {}
        for key, points in (("POSITION", positions), ("NORMAL", normals)):
            offset = len(buffer)
            buffer.extend(struct.pack("<" + "f" * len(points) * 3, *[c for p in points for c in p]))
            doc["bufferViews"].append({"buffer": 0, "byteOffset": offset, "byteLength": len(points)*12, "target": 34962})
            accessor = {"bufferView": len(doc["bufferViews"])-1, "componentType": 5126, "count": len(points), "type": "VEC3"}
            if key == "POSITION":
                accessor.update({"min": [min(p[i] for p in points) for i in range(3)], "max": [max(p[i] for p in points) for i in range(3)]})
            doc["accessors"].append(accessor);attributes[key] = len(doc["accessors"])-1
        doc["meshes"].append({"name": name+str(index), "primitives": [{"attributes": attributes, "material": 0}]})
        doc["nodes"].append({"name": name+str(index), "mesh": len(doc["meshes"])-1})
        doc["scenes"][0]["nodes"].append(len(doc["nodes"])-1)
    doc["buffers"] = [{"byteLength": len(buffer)}]
    raw = json.dumps(doc, separators=(",", ":")).encode();raw += b" " * (-len(raw) % 4)
    buffer += b"\0" * (-len(buffer) % 4)
    result = struct.pack("<4sII", b"glTF", 2, 12+8+len(raw)+8+len(buffer))
    result += struct.pack("<I4s", len(raw), b"JSON") + raw + struct.pack("<I4s", len(buffer), b"BIN\0") + buffer
    (OUT / (name+".glb")).write_bytes(result)


import runpy
generated = runpy.run_path(str(ROOT / "scripts/generate-pla-enclosure.py"))
parts = generated["parts"]
# Remove superseded loose parts so the downloadable directory contains only
# this revision and its explicitly labeled inspection gauges.
allowed_glb = set(parts) | {'screen-padding','navigation-rockers','battery-leads','side-controls'}
for path in OUT.glob('*.glb'):
    if path.stem not in allowed_glb:path.unlink()
for path in (OUT/'print').glob('*.stl'):
    if path.stem not in parts:path.unlink()
allowed_stl = set(parts) | {n+'-DO-NOT-PRINT' for n in generated['gauges']} | {'screen-padding-DO-NOT-PRINT'}
for path in (OUT/'stl').glob('*.stl'):
    if path.stem not in allowed_stl:path.unlink()

for name, shape in parts.items():
    glb(name, [shape], COLORS[name])
glb("screen-padding", list(generated["pads"].values()), COLORS["screen-padding"])
glb("navigation-rockers", [parts["rocker-left"], parts["rocker-right"]], COLORS["rocker-left"])
glb("side-controls", [parts[n] for n in ["reset-key","power-key","slider-cap"]], COLORS["reset-key"])

NS = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02"
ET.register_namespace("", NS)
def tag(name):return "{"+NS+"}"+name
model = ET.Element(tag("model"), unit="millimeter", **{"xml:lang": "en-US"})
ET.SubElement(model, tag("metadata"), name="Title").text = "ESP32 Reader " + SPEC['revision'] + " — snap-fit PLA enclosure"
ET.SubElement(model, tag("metadata"), name="Description").text = "Eight parts, oriented for a 256 mm Bambu A1 plate. PLA / 0.4 mm nozzle / 0.2 mm layers. See PRINTING.md for hardware and assembly."
resources, build = ET.SubElement(model, tag("resources")), ET.SubElement(model, tag("build"))
positions = {"front-bezel": (45,90), "rear-shell": (130,90), "display-carrier": (212,90), "rocker-left": (60,190), "rocker-right": (100,190), "reset-key":(140,190), "power-key":(165,190), "slider-cap":(195,190)}
(OUT / "print").mkdir(exist_ok=True)
plate_report = []
for object_id, (name, shape) in enumerate(parts.items(), 1):
    if name.startswith("rocker-"):shape = shape.rotate((0,0,0),(1,0,0),90)
    if name in ["rear-shell"]:shape = shape.rotate((0,0,0),(1,0,0),180)
    points, _ = mesh(shape)
    low = [min(p[i] for p in points) for i in range(3)]
    high = [max(p[i] for p in points) for i in range(3)]
    shape = shape.translate((-(low[0]+high[0])/2, -(low[1]+high[1])/2, -low[2]))
    vertices, triangles = mesh(shape)
    write_stl(OUT / "print" / (name+".stl"), vertices, triangles)
    obj = ET.SubElement(resources, tag("object"), id=str(object_id), type="model", name=name)
    data = ET.SubElement(obj, tag("mesh"));vs, ts = ET.SubElement(data,tag("vertices")), ET.SubElement(data,tag("triangles"))
    for v in vertices:ET.SubElement(vs,tag("vertex"),**{axis:f"{v[i]:.6f}" for i,axis in enumerate("xyz")})
    for a,b,c in triangles:ET.SubElement(ts,tag("triangle"),v1=str(a),v2=str(b),v3=str(c))
    x,y = positions[name]
    ET.SubElement(build,tag("item"),objectid=str(object_id),transform=f"1 0 0 0 1 0 0 0 1 {x} {y} 0")
    low=[min(p[i] for p in vertices)+[x,y,0][i] for i in range(3)]
    high=[max(p[i] for p in vertices)+[x,y,0][i] for i in range(3)]
    assert min(low) >= -1e-6 and max(high) <= 256, name
    rotation=[[1,0,0],[0,1,0],[0,0,1]]
    if name=='rear-shell':rotation=[[1,0,0],[0,-1,0],[0,0,-1]]
    elif name.startswith('rocker-'):rotation=[[1,0,0],[0,0,-1],[0,1,0]]
    # Record the actual CAD-to-bed transform; the carrier is no longer symmetric.
    source_bounds=generated['parts'][name].BoundingBox()
    corners=[(a,b,c) for a in [source_bounds.xmin,source_bounds.xmax] for b in [source_bounds.ymin,source_bounds.ymax] for c in [source_bounds.zmin,source_bounds.zmax]]
    rotated=[[sum(rotation[i][j]*v[j] for j in range(3)) for i in range(3)] for v in corners]
    mins=[min(v[i] for v in rotated) for i in range(3)];maxs=[max(v[i] for v in rotated) for i in range(3)]
    transform={'rotation':rotation,'translation_mm':[x-(mins[0]+maxs[0])/2,y-(mins[1]+maxs[1])/2,-mins[2]]}
    plate_report.append({"part":name,"cad_to_plate":transform,"min_mm":[round(q,3) for q in low],"max_mm":[round(q,3) for q in high],"volume_mm3":round(shape.Volume(),3)})
with zipfile.ZipFile(OUT / "ESP32-Reader-PLA-A1.3mf", "w", zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
    archive.writestr("[Content_Types].xml", '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>')
    archive.writestr("_rels/.rels", '<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>')
    archive.writestr("3D/3dmodel.model", ET.tostring(model,encoding="utf-8",xml_declaration=True))
(OUT / "plate-check.json").write_text(json.dumps({"printer":"Bambu Lab A1","bed_mm":[256,256,256],"parts":plate_report},indent=2)+"\n")
print("Prepared eight oriented PLA parts, GLBs and an A1-sized 3MF plate")
