"""Build a non-destructive Blender studio project and web-ready GLB portrait.\n\nProduction export profile: THIZA_WEB_GLB_V1.

Usage:
  python tools/blender/prepare_thiza.py -- public/models/thiza.gltf

The imported mesh and original colour texture are preserved. The current source
has one mesh primitive, one material and one embedded 2048px colour texture.
Consequently, subtle surface refinements affect the whole character; they do
not pretend to isolate skin, eyes, hair or clothing. The source GLTF is never
overwritten. A separate optimized GLB is exported for the website.
"""
import bpy
import sys
from pathlib import Path
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
source = Path(args[0]).expanduser().resolve() if args else Path("public/models/thiza.gltf").resolve()
if not source.exists():
    raise FileNotFoundError(f"Model not found: {source}")

# Clean scene and import the original asset.
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(source))
meshes = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
if not meshes:
    raise RuntimeError("No mesh objects were imported from the GLTF.")

# Preserve the original UVs and base-colour image. The model has one combined
# primitive/material, so keep all added effects restrained and non-metallic.
for obj in meshes:
    for polygon in obj.data.polygons:
        polygon.use_smooth = True
    if not any(mod.type == "WEIGHTED_NORMAL" for mod in obj.modifiers):
        mod = obj.modifiers.new("Gentle weighted normals", "WEIGHTED_NORMAL")
        mod.keep_sharp = True
        mod.weight = 35

    for material in obj.data.materials:
        if not material:
            continue
        material.use_nodes = True
        nodes = material.node_tree.nodes
        links = material.node_tree.links
        principled = next((n for n in nodes if n.type == "BSDF_PRINCIPLED"), None)
        if principled is None:
            continue

        principled.inputs["Metallic"].default_value = 0.0
        principled.inputs["Roughness"].default_value = 0.76
        if "IOR" in principled.inputs:
            principled.inputs["IOR"].default_value = 1.4
        if "Subsurface Weight" in principled.inputs:
            principled.inputs["Subsurface Weight"].default_value = 0.018
        elif "Subsurface" in principled.inputs:
            principled.inputs["Subsurface"].default_value = 0.018

        noise = nodes.new("ShaderNodeTexNoise")
        noise.name = "Thiza subtle micro texture"
        noise.label = "Subtle micro-surface"
        noise.inputs["Scale"].default_value = 185.0
        noise.inputs["Detail"].default_value = 2.0
        noise.inputs["Roughness"].default_value = 0.68

        bump = nodes.new("ShaderNodeBump")
        bump.name = "Thiza micro relief"
        bump.inputs["Strength"].default_value = 0.035
        bump.inputs["Distance"].default_value = 0.004
        links.new(noise.outputs["Fac"], bump.inputs["Height"])
        links.new(bump.outputs["Normal"], principled.inputs["Normal"])

        rough = nodes.new("ShaderNodeMapRange")
        rough.name = "Thiza roughness variation"
        rough.inputs["From Min"].default_value = 0.0
        rough.inputs["From Max"].default_value = 1.0
        rough.inputs["To Min"].default_value = 0.70
        rough.inputs["To Max"].default_value = 0.83
        links.new(noise.outputs["Fac"], rough.inputs["Value"])
        links.new(rough.outputs["Result"], principled.inputs["Roughness"])

# Compute model bounds for camera and studio lights.
corners = [obj.matrix_world @ Vector(corner) for obj in meshes for corner in obj.bound_box]
minimum = Vector((min(v.x for v in corners), min(v.y for v in corners), min(v.z for v in corners)))
maximum = Vector((max(v.x for v in corners), max(v.y for v in corners), max(v.z for v in corners)))
centre = (minimum + maximum) * 0.5
height = max(maximum.z - minimum.z, 1.0)
width = max(maximum.x - minimum.x, 0.5)

def aim(obj, point):
    obj.rotation_euler = (Vector(point) - obj.location).to_track_quat("-Z", "Y").to_euler()

def area_light(name, location, energy, size, color):
    data = bpy.data.lights.new(name=name, type="AREA")
    data.energy = energy
    data.shape = "DISK"
    data.size = size
    data.color = color
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.location = location
    aim(obj, centre)

# Portrait camera and cinematic three-point lighting.
bpy.ops.object.camera_add(location=(centre.x - width * 0.10, centre.y + height * 2.8, centre.z + height * 0.06))
camera = bpy.context.object
camera.name = "THIZA_Portrait_Camera"
aim(camera, centre)
camera.data.lens = 58
bpy.context.scene.camera = camera

area_light("THIZA_Warm_Key", (centre.x + width * 1.5, centre.y + height * 1.0, centre.z + height * 0.8), 170, height * 0.85, (1.0, 0.72, 0.48))
area_light("THIZA_Teal_Rim", (centre.x - width * 1.4, centre.y - height * 0.35, centre.z + height * 0.55), 210, height * 0.75, (0.35, 0.72, 0.78))
area_light("THIZA_Soft_Fill", (centre.x - width * 0.2, centre.y + height * 1.8, centre.z + height * 0.05), 48, height * 1.4, (0.72, 0.82, 1.0))

scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 64
scene.cycles.device = "CPU"
scene.cycles.use_denoising = True
scene.cycles.denoiser = "OPENIMAGEDENOISE"
scene.render.resolution_x = 1200
scene.render.resolution_y = 1200
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
scene.render.filepath = "//thiza-studio-preview.png"
scene.view_settings.view_transform = "AgX"
scene.world = bpy.data.worlds.new("THIZA_Studio_World")
scene.world.use_nodes = True
scene.world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.025, 0.03, 0.04, 1.0)
scene.render.film_transparent = False

blend_path = source.with_name("thiza-blender-studio.blend")
bpy.ops.wm.save_as_mainfile(filepath=str(blend_path))
print(f"Blender project saved: {blend_path}")

# Export a separate web asset. Blender's glTF exporter preserves the source
# colour texture and exports supported Principled material values. Procedural
# noise/bump nodes are retained in the .blend studio file but are not exported
# as glTF textures; this avoids pretending those effects are present in GLB.
glb_path = source.with_name("thiza-enhanced.glb")
bpy.ops.export_scene.gltf(
    filepath=str(glb_path),
    export_format="GLB",
    export_apply=True,
    export_materials="EXPORT",
    export_image_format="AUTO",
    export_cameras=False,
    export_lights=False,
)
if not glb_path.exists() or glb_path.stat().st_size == 0:
    raise RuntimeError("Enhanced GLB export failed.")
print(f"Website GLB exported: {glb_path} ({glb_path.stat().st_size} bytes)")
print(f"Mesh objects exported: {len(meshes)}")
print("The original GLTF was not modified.")
