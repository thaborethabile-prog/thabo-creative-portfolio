"""Generate subtle UV-masked skin normal/roughness maps for Thiza."""
import bpy
import numpy as np
from pathlib import Path

root=Path(__file__).resolve().parents[2]
blend=root/"public/models/thiza-blender-studio.blend"
glb=root/"public/models/thiza-enhanced.glb"
bpy.ops.wm.open_mainfile(filepath=str(blend))

def ramp(a,b,x):
    t=np.clip((x-a)/(b-a),0,1)
    return t*t*(3-2*t)

count=0
for mat in bpy.data.materials:
    if not mat or not mat.use_nodes: continue
    nodes,links=mat.node_tree.nodes,mat.node_tree.links
    bsdf=next((n for n in nodes if n.type=="BSDF_PRINCIPLED"),None)
    base_socket=bsdf.inputs.get("Base Color")
    linked=[link.from_node for link in links if link.to_socket==base_socket and link.from_node.type=="TEX_IMAGE"]
    base=next((n for n in linked if n.image and n.image.channels>=3),None)
    if base is None:
        base=next((n for n in nodes if n.type=="TEX_IMAGE" and n.image and n.image.channels>=3),None)
    if bsdf is None or base is None: continue
    src=base.image; w,h=src.size[:]
    px=np.asarray(src.pixels[:],dtype=np.float32).reshape((h,w,4))
    r,g,b=[np.clip(px[:,:,i],0,1) for i in range(3)]
    warm=r-g; yellow=g-b; lum=.2126*r+.7152*g+.0722*b
    mask=(ramp(.018,.075,warm)*ramp(.004,.035,yellow)*
          (1-ramp(.48,.72,warm))*ramp(.018,.075,lum)*
          (1-ramp(.82,.96,lum))).astype(np.float32)
    coverage=float(mask.mean())
    if coverage<.002:
        raise RuntimeError(f"Skin mask too small ({coverage:.3%}); stopping safely")
    rng=np.random.default_rng(20270101)
    noise=rng.normal(0,1,(h,w)).astype(np.float32)
    def blur(a):
        return (a+np.roll(a,1,0)+np.roll(a,-1,0)+np.roll(a,1,1)+np.roll(a,-1,1)+
                np.roll(np.roll(a,1,0),1,1)+np.roll(np.roll(a,1,0),-1,1)+
                np.roll(np.roll(a,-1,0),1,1)+np.roll(np.roll(a,-1,0),-1,1))/9
    broad=blur(blur(blur(noise)))
    relief=(noise*.0018+broad*.0012)*mask
    dx=(np.roll(relief,-1,1)-np.roll(relief,1,1))*110
    dy=(np.roll(relief,-1,0)-np.roll(relief,1,0))*110
    nx,ny,nz=-dx,-dy,np.ones_like(dx)
    norm=np.sqrt(nx*nx+ny*ny+nz*nz)
    normal=np.stack((.5+.5*nx/norm,.5+.5*ny/norm,.5+.5*nz/norm,np.ones_like(nx)),axis=-1).astype(np.float32)
    rough_skin=np.clip(.80+blur(noise)*.018,.76,.84)
    rough=.82*(1-mask)+rough_skin*mask
    rough_rgba=np.stack((rough,rough,rough,np.ones_like(rough)),axis=-1).astype(np.float32)
    for name in ("THIZA_Skin_Normal_Texture","THIZA_Skin_Roughness_Texture","THIZA_Skin_Normal_Map"):
        old=nodes.get(name)
        if old: nodes.remove(old)
    ni=bpy.data.images.new("THIZA_Skin_MicroNormal",w,h,alpha=True)
    ni.pixels.foreach_set(normal.ravel()); ni.pack()
    ri=bpy.data.images.new("THIZA_Skin_Roughness",w,h,alpha=True)
    ri.pixels.foreach_set(rough_rgba.ravel()); ri.pack()
    nt=nodes.new("ShaderNodeTexImage"); nt.name="THIZA_Skin_Normal_Texture"
    nt.label="Skin micro-normal · masked UV"; nt.image=ni
    nt.image.colorspace_settings.name="Non-Color"
    nm=nodes.new("ShaderNodeNormalMap"); nm.name="THIZA_Skin_Normal_Map"
    nm.inputs["Strength"].default_value=.28
    links.new(nt.outputs["Color"],nm.inputs["Color"]); links.new(nm.outputs["Normal"],bsdf.inputs["Normal"])
    rt=nodes.new("ShaderNodeTexImage"); rt.name="THIZA_Skin_Roughness_Texture"
    rt.label="Skin roughness · masked UV"; rt.image=ri
    rt.image.colorspace_settings.name="Non-Color"
    links.new(rt.outputs["Color"],bsdf.inputs["Roughness"])
    count+=1
    print(f"{mat.name}: warm-skin mask covers {coverage:.2%} of atlas")
if not count: raise RuntimeError("No base-colour Principled material found")
bpy.ops.wm.save_as_mainfile(filepath=str(blend))
bpy.ops.export_scene.gltf(filepath=str(glb),export_format="GLB",export_apply=True,
    export_materials="EXPORT",export_image_format="AUTO",export_cameras=False,export_lights=False)
if not glb.exists() or glb.stat().st_size<10000: raise RuntimeError("GLB export failed")
print(f"Skin-detail GLB exported: {glb.stat().st_size} bytes")
