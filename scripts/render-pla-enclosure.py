"""Render the reader using the current native assembly and opaque PLA source GLBs.

Run after `bun run export:assembly`. Renders the exact nominal CAD geometry; color is illustrative.
"""
from pathlib import Path
from math import pi
import subprocess
import json
import sys
import bpy
from mathutils import Matrix, Vector
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'assets/enclosure'
DISPLAY_SPEC=json.loads((ROOT/'assets/enclosure/display-connection.json').read_text())
DISPLAY_ANCHOR=tuple(DISPLAY_SPEC['connector'][key] for key in ('centerX','centerY','boardSurfaceZ'))
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)

def local(name,offset=(0,0,0),rotation_z=0):
    before=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=str(OUT/name))
    objects=[o for o in set(bpy.data.objects)-before if o.type=='MESH']
    for o in objects:o.matrix_world=Matrix.Translation(Vector(offset))@Matrix.Rotation(rotation_z*pi/180,4,'Z')@Matrix.Rotation(-pi/2,4,'X')@o.matrix_world
    return objects

design=json.loads((OUT/'pla/design.json').read_text());pack_offset=tuple(design['battery_offset_mm'])
front=local('pla/front-bezel.glb');rear=local('pla/rear-shell.glb')
side_controls=local('pla/side-controls.glb')
carrier=local('pla/display-carrier.glb');keys=local('pla/navigation-rockers.glb');slider=[]
cell=local('battery-pack.glb',pack_offset);leads=local('pla/battery-leads.glb');plug=local('battery-plug.glb')
liner=local('battery-liner-DO-NOT-PRINT.glb',pack_offset);adhesive=local('battery-adhesive-DO-NOT-PRINT.glb',pack_offset)
antenna=local('antenna-envelope-DO-NOT-PRINT.glb',tuple(design['antenna_offset_mm']))
display=local('display-panel.glb',DISPLAY_ANCHOR,DISPLAY_SPEC['connector']['screenCadRotationZ'])
pads=local('pla/screen-padding.glb');hardware=[]
# Reuse the actual exported board/components; omit all assembly-level meshes.
before=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=str(ROOT/'dist/index/assembly.glb'))
conversion=Matrix(((-1,0,0,0),(0,-1,0,0),(0,0,1,0),(0,0,0,1)))
circuit=json.loads((ROOT/'dist/index/circuit.json').read_text())
sources={o['source_component_id']:o['name'] for o in circuit if o['type']=='source_component'}
refs={sources[o['source_component_id']] for o in circuit if o['type']=='pcb_component'}|{'Box0','MeshWithTextures0'}
board=[]
for o in set(bpy.data.objects)-before:
    if o.type!='MESH':continue
    if o.name.split('.')[0] not in refs:bpy.data.objects.remove(o,do_unlink=True);continue
    o.matrix_world=conversion@o.matrix_world;board.append(o)
# Work in metre-sized Blender coordinates, keeping millimetre source files.
for o in bpy.data.objects:
    if o.type=='MESH':o.matrix_world=Matrix.Scale(.01,4)@o.matrix_world
objects=[o for o in bpy.data.objects if o.type=='MESH'];original={o:o.matrix_world.copy() for o in objects}
scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=64
if '--battery-update' in sys.argv:scene.cycles.samples=12
scene.cycles.use_denoising=False;scene.render.resolution_x=1100;scene.render.resolution_y=1000
scene.render.resolution_percentage=100;scene.render.image_settings.file_format='PNG'
scene.world.use_nodes=True;scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.82,.87,.91,1)
scene.world.node_tree.nodes['Background'].inputs[1].default_value=.6
scene.view_settings.view_transform='AgX';scene.view_settings.exposure=-1.2
for pos,power,size in [((1.3,-1.6,2.6),500,2),((-1.8,1,1.6),350,2),((1.2,1.8,-2),450,2)]:
    bpy.ops.object.light_add(type='AREA',location=pos);o=bpy.context.object;o.data.energy=power;o.data.shape='DISK';o.data.size=size
    o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()

def hide(group):
    for o in group:o.hide_render=True

def reset():
    for o,m in original.items():o.hide_render=False;o.matrix_world=m

def shift(group,z):
    for o in group:o.matrix_world=Matrix.Translation(Vector((0,0,z*.01)))@o.matrix_world

def render(name,pos,scale=145,target=(0,5,3)):
    requested=next((arg.split('=',1)[1] for arg in sys.argv if arg.startswith('--view=')),None)
    if requested and name!=requested:return
    if '--battery-only' in sys.argv and name!='battery-wired-connection.png':return
    if '--battery-update' in sys.argv and name not in {'printable-front.png','printable-side.png','printable-exploded.png'}:return
    bpy.ops.object.camera_add(location=Vector(pos)*.01);cam=bpy.context.object
    cam.rotation_euler=(Vector(target)*.01-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.type='ORTHO';cam.data.ortho_scale=scale*.01;cam.data.clip_start=.001
    scene.camera=cam;scene.render.filepath=str(OUT/name);bpy.ops.render.render(write_still=True)
    bpy.data.objects.remove(cam,do_unlink=True);print('Rendered',name,flush=True)

render('pla/assembled.png',(85,115,-170),160,(0,7,0))
render('pla/rear-view.png',(110,-100,170),160,(0,7,0))
shift(front+keys,-18);shift(display+pads,-8);shift(board+carrier+slider+hardware,20)
shift(cell+leads+plug+liner+adhesive,46);shift(rear+antenna+side_controls,70)
render('pla/exploded.png',(150,-160,-110),230,(0,6,28))
