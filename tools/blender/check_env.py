"""Fail early, with a named cause, if the Blender environment is incomplete."""
import platform
import sys

problems = []
print(f"Python {platform.python_version()} on {platform.machine()}")

try:
    import numpy
    print(f"NumPy {numpy.__version__}")
except ImportError as error:
    problems.append(f"NumPy (needed by the glTF importer): {error}")

try:
    import bpy
except ImportError as error:
    problems.append(f"bpy (Blender): {error}")
else:
    print(f"Blender {bpy.app.version_string}")
    bpy.ops.wm.read_factory_settings(use_empty=True)
    try:
        bpy.ops.import_scene.gltf.get_rna_type()
        print("glTF importer: available")
    except (AttributeError, KeyError) as error:
        problems.append(f"glTF importer: {error}")
    # A tiny denoised render catches builds without OpenImageDenoise before the
    # real render does.
    try:
        scene = bpy.context.scene
        camera = bpy.data.objects.new("check", bpy.data.cameras.new("check"))
        scene.collection.objects.link(camera)
        scene.camera = camera
        scene.render.engine = "CYCLES"
        scene.render.resolution_x = scene.render.resolution_y = 32
        scene.cycles.samples = 1
        scene.cycles.use_denoising = True
        scene.cycles.denoiser = "OPENIMAGEDENOISE"
        bpy.ops.render.render()
        print("Cycles with OpenImageDenoise: available")
    except (RuntimeError, TypeError) as error:
        problems.append(f"Cycles with OpenImageDenoise: {error}")

for problem in problems:
    print(f"::error title=Blender environment::{problem}")
sys.exit(1 if problems else 0)
