"""Prepare a non-destructive Blender studio scene for the Thiza GLTF portrait.

Run from Blender's Scripting workspace after opening this file, or use:
blender --background --python prepare_thiza.py -- /path/to/thiza.gltf

The script preserves the imported mesh and its texture. It does not pretend to
separate facial features from a single combined mesh; that requires manual
retopology/material masks or the original editable source.
"""
import bpy
import math
import sys
from pathlib import Path
from mathutils import Vector

def arg_path():
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if args:
        return Path(args[0]).expanduser().resolve()
    return Path(bpy.path.abspath("//public/models/thiza.gltf"))

source = arg_path()
if not source.exists():
    raise FileNotFoundError(f"Could not find the model: {source}")

# Start with a clean scene, then import the original model unchanged.
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
bpy.ops.import_scene.gltf(filepath=str(source))

meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
if not meshes:
    raise RuntimeError("The GLTF imported, but no mesh objects were found.")

# Keep the imported materials/textures. Only apply conservative, non-metallic
# surface defaults; no procedural bump is added to the combined skin/clothing mesh.
for obj in meshes:
    for mat in obj.data.materials:
        if not mat:
            continue
        mat.use_nodes = True
        for node in mat.node_tree.nodes:
            if node.type == "BSDF_PRINCIPLED":
                node.inputs["Metallic"].default_value = 0.0
                node.inputs["Roughness"].default_value = 0.78
                if "IOR" in node.inputs:
                    node.inputs["IOR"].default_value = 1.4

# Calculate bounds and aim a portrait camera at the model's centre.
corners = [obj.matrix_world @ Vector(corner) for obj in meshes for corner in obj.bound_box]
minimum = Vector((min(v.x for v in corners), min(v.y for v in corners), min(v.z for v in corners)))
maximum = Vector((max(v.x for v in corners), max(v.y for v in corners), max(v.z for v in corners)))
centre = (minimum + maximum) * 0.5
height = max(maximum.z - minimum.z, 1.0)
width = max(maximum.x - minimum.x, 0.5)
depth = max(maximum.y - minimum.y, 0.5)

def aim(obj, point):
    obj.rotation_euler = (Vector(point) - obj.location).to_track_quat("-Z", "Y").to_euler()

# Camera faces the model from its front (GLTF forward is commonly +Y).
bpy.ops.object.camera_add(location=(centre.x + width * 0.12, centre.y - height * 2.8, centre.z + height * 0.08))
camera = bpy.context.object
camera.name = "THIZA_Portrait_Camera"
aim(camera, centre)
camera.data.lens = 58
bpy.context.scene.camera = camera

def area_light(name, location, target, energy, size, color):
    data = bpy.data.lights.new(name=name, type="AREA")
    data.energy = energy
    data.shape = "DISK"
    data.size = size
    data.color = color
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.location = location
    aim(obj, target)
    return obj

# Soft warm key, cool rim and gentle neutral fill.
area_light("THIZA_Warm_Key", (centre.x - width * 1.5, centre.y - height * 1.0, centre.z + height * 0.8), centre, 900, height * 0.85, (1.0, 0.72, 0.48))
area_light("THIZA_Teal_Rim", (centre.x + width * 1.4, centre.y + height * 0.35, centre.z + height * 0.55), centre, 1100, height * 0.75, (0.35, 0.72, 0.78))
area_light("THIZA_Soft_Fill", (centre.x + width * 0.2, centre.y - height * 1.8, centre.z + height * 0.05), centre, 260, height * 1.4, (0.72, 0.82, 1.0))

scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 48
scene.render.resolution_x = 1200
scene.render.resolution_y = 1200
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
scene.render.filepath = str(source.with_name("thiza-studio-preview.png"))
scene.view_settings.view_transform = "AgX"
scene.world.color = (0.035, 0.035, 0.035)

# Save a working .blend beside the source model, leaving the original GLTF untouched.
blend_path = source.with_name("thiza-blender-studio.blend")
bpy.ops.wm.save_as_mainfile(filepath=str(blend_path))
print(f"Prepared Blender scene: {blend_path}")
print(f"Render preview path: {scene.render.filepath}")
print(f"Imported mesh objects: {len(meshes)}")
print("Note: the current asset has combined geometry/materials; facial/hair/clothing separation requires editable source geometry or manual mesh work.")
