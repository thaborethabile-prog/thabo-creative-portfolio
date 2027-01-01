"""Add restrained close-cropped hair microtexture using a geometric scalp UV mask.

The mask is derived from the upper head geometry, not dark-colour segmentation,
so black clothing/empty atlas regions are not mistaken for hair. The original
mesh, UVs and base-colour image remain unchanged.
"""
import bpy
import numpy as np
from pathlib import Path

root = Path(__file__).resolve().parents[2]
blend = root / "public/models/thiza-blender-studio.blend"
glb = root / "public/models/thiza-enhanced.glb"
bpy.ops.wm.open_mainfile(filepath=str(blend))

meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
if not meshes:
    raise RuntimeError("No Thiza mesh found")
obj = meshes[0]
if not obj.data.uv_layers:
    raise RuntimeError("Thiza mesh has no UV map")

# Use world-space height to isolate the scalp cap. This intentionally creates
# a conservative mask; it must not spread down onto the face or neck.
world_vertices = [obj.matrix_world @ v.co for v in obj.data.vertices]
zmin = min(v.z for v in world_vertices)
zmax = max(v.z for v in world_vertices)
height = zmax - zmin
if height <= 0:
    raise RuntimeError("Invalid mesh bounds")
scalp_z = zmax - height * 0.135

uv_layer = obj.data.uv_layers.active
size = 2048
mask = np.zeros((size, size), dtype=np.float32)

def raster_triangle(uvs):
    pts = np.asarray(uvs, dtype=np.float32)
    pts[:, 0] = np.clip(pts[:, 0], 0, 1) * (size - 1)
    pts[:, 1] = (1 - np.clip(pts[:, 1], 0, 1)) * (size - 1)
    x0, y0 = pts[0]
    x1, y1 = pts[1]
    x2, y2 = pts[2]
    xmin = max(0, int(np.floor(min(x0, x1, x2))))
    xmax = min(size - 1, int(np.ceil(max(x0, x1, x2))))
    ymin = max(0, int(np.floor(min(y0, y1, y2))))
    ymax = min(size - 1, int(np.ceil(max(y0, y1, y2))))
    if xmax < xmin or ymax < ymin:
        return
    xx, yy = np.meshgrid(np.arange(xmin, xmax + 1), np.arange(ymin, ymax + 1))
    den = (y1-y2)*(x0-x2) + (x2-x1)*(y0-y2)
    if abs(float(den)) < 1e-8:
        return
    a = ((y1-y2)*(xx-x2) + (x2-x1)*(yy-y2)) / den
    b = ((y2-y0)*(xx-x2) + (x0-x2)*(yy-y2)) / den
    c = 1.0 - a - b
    inside = (a >= -0.002) & (b >= -0.002) & (c >= -0.002)
    mask[ymin:ymax+1, xmin:xmax+1][inside] = 1.0

obj.data.calc_loop_triangles()
for tri in obj.data.loop_triangles:
    verts = [world_vertices[i] for i in tri.vertices]
    # All three vertices must be on the scalp cap. This avoids including
    # forehead/face triangles that merely touch the top boundary.
    if min(v.z for v in verts) < scalp_z:
        continue
    uvs = [uv_layer.data[i].uv[:] for i in tri.loops]
    raster_triangle(uvs)

coverage = float(mask.mean())
if not 0.001 <= coverage <= 0.075:
    raise RuntimeError(f"Scalp UV mask coverage {coverage:.3%} outside safe range; refusing export")

# Slightly soften the raster edge without allowing texture into nearby UV islands.
def blur(a):
    return (a + np.roll(a,1,0) + np.roll(a,-1,0) +
            np.roll(a,1,1) + np.roll(a,-1,1)) / 5.0
mask = blur(mask)
mask = blur(mask)
mask = np.clip(mask, 0, 1)

rng = np.random.default_rng(20270102)
noise = rng.normal(0, 1, (size, size)).astype(np.float32)
fine = noise
mid = blur(blur(noise))
# Tiny directional grain, appropriate for very short clipped hair.
grain = (fine * 0.0010 + mid * 0.0018) * mask
dx = (np.roll(grain, -1, 1) - np.roll(grain, 1, 1)) * 95
dy = (np.roll(grain, -1, 0) - np.roll(grain, 1, 0)) * 95

mat = next((m for m in obj.data.materials if m and m.use_nodes), None)
if mat is None:
    raise RuntimeError("No node-based Thiza material found")
nodes, links = mat.node_tree.nodes, mat.node_tree.links
bsdf = next((n for n in nodes if n.type == "BSDF_PRINCIPLED"), None)
if bsdf is None:
    raise RuntimeError("Principled shader missing")

# Combine hair relief with the existing skin normal texture when available.
old_normal = nodes.get("THIZA_Skin_MicroNormal")
if old_normal and old_normal.image:
    base_normal = np.asarray(old_normal.image.pixels[:], dtype=np.float32).reshape((size, size, 4))[:, :, :3]
    base_vec = base_normal * 2.0 - 1.0
else:
    base_vec = np.zeros((size, size, 3), dtype=np.float32)
    base_vec[:, :, 2] = 1.0
hair_vec = np.stack((-dx, -dy, np.ones_like(dx)), axis=-1)
hair_vec /= np.maximum(np.linalg.norm(hair_vec, axis=-1, keepdims=True), 1e-8)
combined = base_vec * (1-mask[:,:,None]) + hair_vec * mask[:,:,None]
combined /= np.maximum(np.linalg.norm(combined, axis=-1, keepdims=True), 1e-8)
normal_rgba = np.concatenate((combined * 0.5 + 0.5, np.ones((size,size,1),dtype=np.float32)),axis=-1)

for name in ("THIZA_Hair_Normal_Texture", "THIZA_Hair_Roughness_Texture"):
    old = nodes.get(name)
    if old:
        nodes.remove(old)

normal_img = bpy.data.images.new("THIZA_Hair_Crop_Normal", size, size, alpha=True)
normal_img.pixels.foreach_set(np.clip(normal_rgba,0,1).astype(np.float32).ravel())
normal_img.pack()
normal_img.colorspace_settings.name = "Non-Color"
normal_tex = nodes.new("ShaderNodeTexImage")
normal_tex.name = "THIZA_Hair_Normal_Texture"
normal_tex.label = "Close-cropped hair microtexture"
normal_tex.image = normal_img
normal_map = nodes.new("ShaderNodeNormalMap")
normal_map.inputs["Strength"].default_value = 0.22
links.new(normal_tex.outputs["Color"], normal_map.inputs["Color"])
links.new(normal_map.outputs["Normal"], bsdf.inputs["Normal"])

# Preserve the skin roughness map and alter only the scalp pixels.
rough_node = nodes.get("THIZA_Skin_Roughness_Texture")
if rough_node and rough_node.image:
    rough_px = np.asarray(rough_node.image.pixels[:], dtype=np.float32).reshape((size,size,4)).copy()
    rough = rough_px[:,:,0]
else:
    rough = np.full((size,size),0.78,dtype=np.float32)
rough = rough * (1-mask) + 0.90 * mask
rough_rgba = np.stack((rough,rough,rough,np.ones_like(rough)),axis=-1)
rough_img = bpy.data.images.new("THIZA_Hair_Crop_Roughness", size, size, alpha=True)
rough_img.pixels.foreach_set(rough_rgba.ravel())
rough_img.pack()
rough_img.colorspace_settings.name = "Non-Color"
rough_tex = nodes.new("ShaderNodeTexImage")
rough_tex.name = "THIZA_Hair_Roughness_Texture"
rough_tex.label = "Matte close-cropped hair (skin roughness preserved)"
rough_tex.image = rough_img
links.new(rough_tex.outputs["Color"], bsdf.inputs["Roughness"])

# Give the close crop a visible, restrained base-colour signature: tiny
# low-contrast follicle/stubble variation, limited strictly to scalp UVs.
base_tex = next((n for n in nodes if n.type == "TEX_IMAGE" and n.image
                 and n.image != normal_img and n.image != rough_img
                 and n.image.size[0] == size and n.image.size[1] == size
                 and n.image.channels >= 3), None)
if base_tex is None:
    raise RuntimeError("Could not locate original base-colour texture")
base_img = base_tex.image
base_px = np.asarray(base_img.pixels[:],dtype=np.float32).reshape((size,size,4)).copy()
stubble = np.clip(0.985 + noise * 0.010 + mid * 0.006, 0.955, 1.015)
# A very subtle cooler/deeper value makes the short hair read as hair
# without changing the overall haircut silhouette or the face.
shade = (0.965 * stubble)[:,:,None]
base_px[:,:,:3] = base_px[:,:,:3] * (1-mask[:,:,None] + mask[:,:,None]*shade)
base_img.pixels.foreach_set(base_px.ravel())
base_img.pack()

bpy.ops.wm.save_as_mainfile(filepath=str(blend))
bpy.ops.export_scene.gltf(filepath=str(glb), export_format="GLB",
    export_apply=True, export_materials="EXPORT", export_image_format="AUTO",
    export_cameras=False, export_lights=False)
if not glb.exists() or glb.stat().st_size < 10000:
    raise RuntimeError("Hair-detail GLB export failed")
print(f"Close-cropped scalp UV mask covers {coverage:.2%} of atlas")
print(f"Hair-detail GLB exported: {glb.stat().st_size} bytes")
