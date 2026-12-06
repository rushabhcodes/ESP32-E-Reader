"""Independent topology and archive audit of the published PLA print files."""
from pathlib import Path
import collections, hashlib, itertools, json, math, struct

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/enclosure/pla'
(OUT/'mesh-check.json').unlink(missing_ok=True)
spec = json.loads((OUT / 'design.json').read_text())
report = {'revision': spec['revision'], 'parts': {},
          'scope': 'Mesh topology, nominal dimensions and file consistency; physical printed performance untested.'}
nominal = json.loads((OUT / 'geometry-check.json').read_text())['parts']
for name in spec['printed_parts']:
    raw = (OUT / 'print' / (name + '.stl')).read_bytes()
    count = struct.unpack_from('<I', raw, 80)[0]
    assert len(raw) == 84 + 50 * count
    edges, directions, faces, points = collections.Counter(), collections.Counter(), [], []
    volume = 0.0
    for i in range(count):
        data = struct.unpack_from('<12fH', raw, 84 + 50 * i)
        a, b, c = [tuple(round(q, 6) for q in data[j:j+3]) for j in (3, 6, 9)]
        points.extend((a, b, c))
        assert len({a, b, c}) == 3
        u, v = [b[j]-a[j] for j in range(3)], [c[j]-a[j] for j in range(3)]
        assert math.hypot(u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]) > 1e-10
        volume += (a[0]*(b[1]*c[2]-b[2]*c[1]) + a[1]*(b[2]*c[0]-b[0]*c[2]) + a[2]*(b[0]*c[1]-b[1]*c[0]))/6
        face_edges = []
        for start, end in ((a, b), (b, c), (c, a)):
            edge = tuple(sorted((start, end)))
            edges[edge] += 1
            directions[edge] += 1 if start < end else -1
            face_edges.append(edge)
        faces.append(face_edges)
    assert all(n == 2 for n in edges.values()), (name, 'open or nonmanifold edges')
    assert all(n == 0 for n in directions.values()), (name, 'inconsistent winding')
    parent, owners = list(range(count)), {}
    def find(i):
        while parent[i] != i:
            parent[i] = parent[parent[i]]
            i = parent[i]
        return i
    for i, face_edges in enumerate(faces):
        for edge in face_edges:
            if edge in owners:
                parent[find(i)] = find(owners[edge])
            else:
                owners[edge] = i
    components = len({find(i) for i in range(count)})
    assert components == 1 and volume > 0
    bounds = [[min(p[j] for p in points), max(p[j] for p in points)] for j in range(3)]
    assert abs(bounds[2][0]) < 1e-5
    # STL curved surfaces are tessellated; allow 0.02% volume error versus exact CAD.
    error = abs(nominal[name]['volume_mm3'] - volume) / nominal[name]['volume_mm3']
    assert error < 0.0002, (name, error)
    report['parts'][name] = {'watertight': True, 'consistent_winding': True, 'components': components,
        'degenerate_triangles': 0,
        'triangles': count, 'volume_mm3': round(volume, 4), 'cad_volume_error_percent': round(error*100, 5),
        'bounds_mm': bounds, 'sha256': hashlib.sha256(raw).hexdigest()}
plate = json.loads((OUT / 'plate-check.json').read_text())['parts']
for part in plate:
    assert all(-1e-6 <= a <= b <= 256 for a, b in zip(part['min_mm'], part['max_mm']))
    bounds = report['parts'][part['part']]['bounds_mm']
    # Plate report bounds are rounded to 0.001 mm.
    assert all(abs((b-a)-(part['max_mm'][j]-part['min_mm'][j])) < 0.001 for j, (a, b) in enumerate(bounds)), part['part']
for a, b in itertools.combinations(plate, 2):
    assert any(a['max_mm'][j] < b['min_mm'][j] or b['max_mm'][j] < a['min_mm'][j] for j in range(2))
report['plate_in_bounds_and_separated'] = True
report['status'] = 'pass'
(OUT/'mesh-check.json').write_text(json.dumps(report, indent=2)+'\n')
print(json.dumps(report, indent=2))
