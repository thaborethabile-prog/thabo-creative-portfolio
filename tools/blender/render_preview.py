"""Render the preview from the saved studio file and check the result.

Usage:
  python tools/blender/render_preview.py -- <studio.blend> <preview.png>
"""
import struct
import sys
from pathlib import Path

import bpy

args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
if len(args) != 2:
    raise SystemExit("Expected: -- <studio.blend> <preview.png>")
blend, output = (Path(a).resolve() for a in args)

bpy.ops.wm.open_mainfile(filepath=str(blend))
scene = bpy.context.scene
if scene.camera is None:
    raise RuntimeError(f"No camera in {blend}")
unpacked = [i.name for i in bpy.data.images if i.source == "FILE" and not i.packed_file]
if unpacked:
    raise RuntimeError(f"Textures are not packed into the .blend: {unpacked}")

# write_still saves to exactly this path. The command-line --render-frame option
# appends a frame number instead.
output.unlink(missing_ok=True)
scene.render.filepath = str(output)
bpy.ops.render.render(write_still=True)

header = output.read_bytes()[:24]
if header[:8] != b"\x89PNG\r\n\x1a\n":
    raise RuntimeError(f"Not a PNG file: {output}")
width, height = struct.unpack(">II", header[16:24])
print(f"Rendered {output.name}: {width}x{height}, {output.stat().st_size} bytes")
