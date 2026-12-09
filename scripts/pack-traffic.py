"""Pack selected Car Kit GLBs and the Poly Pizza Montreal Bus into instanced traffic meshes.

Usage: python3 scripts/pack-traffic.py path/to/Car-Kit/Models/GLB-format bus.glb
Requires Pillow to read the included Kenney palette.
"""
import json
import math
from pathlib import Path
import struct
import sys

from PIL import Image


def read_glb(path):
    data = path.read_bytes()
    size = struct.unpack_from('<I', data, 12)[0]
    return json.loads(data[20:20 + size]), data[28 + size:]


def accessor(doc, data, index):
    entry = doc['accessors'][index]
    view = doc['bufferViews'][entry['bufferView']]
    code = {5123: 'H', 5125: 'I', 5126: 'f', 5121: 'B'}[entry['componentType']]
    count = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3}[entry['type']]
    fmt = '<' + code * count
    stride = view.get('byteStride', struct.calcsize(fmt))
    start = view.get('byteOffset', 0) + entry.get('byteOffset', 0)
    return [struct.unpack_from(fmt, data, start + i * stride) for i in range(entry['count'])]


def triangles(doc, data, primitive):
    attributes = primitive['attributes']
    points = accessor(doc, data, attributes['POSITION'])
    normals = accessor(doc, data, attributes['NORMAL'])
    texture = (accessor(doc, data, attributes['TEXCOORD_0'])
               if 'TEXCOORD_0' in attributes else [(0, 0)] * len(points))
    indices = [v[0] for v in accessor(doc, data, primitive['indices'])]
    for start in range(0, len(indices), 3):
        yield [(points[i], normals[i], texture[i]) for i in indices[start:start + 3]]


def unit(vector):
    return tuple(x / math.hypot(*vector) for x in vector)


def srgb(value):
    return value / 12.92 if value < .04045 else ((value + .055) / 1.055) ** 2.4


class Pack:
    def __init__(self):
        self.meshes = {}
        self.data = bytearray()
        self.doc = {'asset': {'version': '2.0'}, 'scenes': [{'nodes': []}], 'scene': 0,
                    'nodes': [], 'meshes': [], 'accessors': [], 'bufferViews': [], 'buffers': []}

    def add(self, name, points, normals, color=(1, 1, 1)):
        self.meshes.setdefault(name, []).extend(zip(points, normals, [color] * 3))

    def stream(self, values, fmt, component, kind, bounds=False, normalized=False):
        while len(self.data) % 4:
            self.data.append(0)
        start = len(self.data)
        for value in values:
            self.data.extend(struct.pack('<' + fmt, *value))
        views, accessors = self.doc['bufferViews'], self.doc['accessors']
        views.append({'buffer': 0, 'byteOffset': start, 'byteLength': len(self.data) - start})
        item = {'bufferView': len(views) - 1, 'componentType': component, 'count': len(values), 'type': kind}
        if bounds:
            item.update(min=[min(column) for column in zip(*values)], max=[max(column) for column in zip(*values)])
        if normalized:
            item['normalized'] = True
        accessors.append(item)
        return len(accessors) - 1

    def write(self, path):
        nodes = self.doc['nodes']
        for name, vertices in self.meshes.items():
            lookup, unique, indices = {}, [], []
            for point, normal, color in vertices:
                key = tuple(round(v, 6) for v in (*point, *normal, *color))
                if key not in lookup:
                    lookup[key] = len(unique)
                    unique.append((point, normal, color))
                indices.append((lookup[key],))
            points, normals, colors = map(list, zip(*unique))
            attributes = {'POSITION': self.stream(points, 'fff', 5126, 'VEC3', bounds=True),
                          'NORMAL': self.stream(normals, 'fff', 5126, 'VEC3')}
            if name.endswith(('-trim', '-wheel')):
                attributes['COLOR_0'] = self.stream([
                    tuple(round(max(0, min(1, channel)) * 255) for channel in color) for color in colors
                ], 'BBB', 5121, 'VEC3', normalized=True)
            index = self.stream(indices, 'H', 5123, 'SCALAR')
            nodes.append({'name': name, 'mesh': len(self.doc['meshes'])})
            self.doc['meshes'].append({'primitives': [{'attributes': attributes, 'indices': index}]})
        self.doc['scenes'][0]['nodes'] = list(range(len(nodes)))
        self.doc['buffers'].append({'byteLength': len(self.data)})
        doc = json.dumps(self.doc, separators=(',', ':')).encode()
        doc += b' ' * (-len(doc) % 4)
        self.data.extend(b'\0' * (-len(self.data) % 4))
        result = struct.pack('<4sII', b'glTF', 2, 28 + len(doc) + len(self.data))
        path.write_bytes(result + struct.pack('<I4s', len(doc), b'JSON') + doc +
                         struct.pack('<I4s', len(self.data), b'BIN\0') + self.data)


def kenney(pack, folder, name, scale, palette):
    doc, data = read_glb(folder / (name + '.glb'))
    wheel = name.startswith('wheel')
    for node in doc['nodes']:
        if not wheel and node['name'] not in ('body', 'door'):
            continue
        origin = node.get('translation', [0, 0, 0])
        for primitive in doc['meshes'][node['mesh']]['primitives']:
            for face in triangles(doc, data, primitive):
                raw, normals, uvs = zip(*face)
                u, v = (sum(channel) / 3 for channel in zip(*uvs))
                r, g, b = palette.getpixel((min(palette.width - 1, int(u * palette.width)),
                                             min(palette.height - 1, int(v * palette.height))))
                y = sum(p[1] for p in raw) / 3
                z = sum(p[2] for p in raw) / 3 + origin[2]
                # Kenney's windows use an icy blue swatch, while lights use warmer swatches.
                if wheel:
                    slot = 'wheel'
                elif r > 177 and b > g and g > r + 1 and y > .64 and node['name'] == 'body':
                    slot = 'glass'
                elif z < -.75 and r > 175 and g < 128 and r - b > 95 and y < .63 and g < 80:
                    slot = 'brake'
                elif (name == 'sedan' and r > 175 and r > 1.6 * g or
                      name in ('suv', 'delivery') and g > 1.27 * b and g > 1.6 * r):
                    slot = 'paint'
                else:
                    slot = 'trim'
                pack.add(name + '-' + slot,
                         [tuple((p[i] + origin[i]) * scale[i] for i in range(3)) for p in raw],
                         [unit(tuple(n[i] / scale[i] for i in range(3))) for n in normals],
                         tuple(srgb(c / 255) for c in (r, g, b)))


def bus(pack, path):
    doc, data = read_glb(path)
    angle = math.pi / 4
    def rotate(v):
        x, y, z = v
        return ((x + z) * math.cos(angle), y, (z - x) * math.cos(angle))
    scale = (2.40, 2.90, 2.30)
    for i, mesh in enumerate(doc['meshes']):
        if 46 <= i <= 49:  # the four wheel-and-hub objects are replaced with animated wheels
            continue
        for primitive in mesh['primitives']:
            material = primitive['material']
            color = doc['materials'][material]['pbrMetallicRoughness']['baseColorFactor']
            for face in triangles(doc, data, primitive):
                raw, normals, _ = zip(*face)
                transformed = [rotate(v) for v in raw]
                x, y, z = (sum(axis) / 3 for axis in zip(*transformed))
                if material in (0, 1) and y > -.04 and (abs(x) > .34 or z > 1.88 or z < -1.87):
                    slot = 'glass'
                elif material in (7, 8) and z < -1.82 and y < .09:
                    slot = 'brake'
                elif material == 6 and abs(x) > .39:
                    slot = 'paint'
                else:
                    slot = 'trim'
                pack.add('bus-' + slot,
                         [((a - .015) * scale[0], (b + .63) * scale[1], (c - .07) * scale[2])
                          for a, b, c in transformed],
                         [unit(tuple(v / factor for v, factor in zip(rotate(n), scale))) for n in normals],
                         tuple(color[:3]))


if __name__ == '__main__':
    folder, bus_path = map(Path, sys.argv[1:3])
    palette = Image.open(folder / 'Textures/colormap.png').convert('RGB')
    pack = Pack()
    for name, scale in [('sedan', (1.27, 1.19, 1.76)), ('suv', (1.30, 1.33, 1.78)),
                        ('taxi', (1.27, 1.19, 1.63)), ('delivery', (1.60, 1.92, 2.23)),
                        ('wheel-default', (1, 1, 1)), ('wheel-truck', (1, 1, 1))]:
        kenney(pack, folder, name, scale, palette)
    bus(pack, bus_path)
    pack.write(Path('dist/assets/drive/traffic.glb'))
