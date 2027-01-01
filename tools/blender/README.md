# Thiza Blender refinement workflow

The source portrait is `public/models/thiza.gltf`. Inspection of the GLTF shows:

- one mesh object / primitive
- one material
- one embedded 2048 × 2048 JPEG base-colour texture
- position, normal and UV attributes, but no separate skin, eye, hair or clothing materials

This means the likeness and original colour texture can be preserved, while global surface and lighting refinements are possible. Feature-specific material work requires separating the combined geometry or obtaining a more editable source.

## Prepare the Blender studio project

Use Blender 4.x with the glTF 2.0 importer enabled (included by default).

From the repository root, run:

```bash
blender --background --python tools/blender/prepare_thiza.py -- public/models/thiza.gltf
```

The script creates these files beside the model:

- `thiza-blender-studio.blend` — editable Blender scene with the imported original, conservative micro-surface treatment, portrait camera and warm/teal studio lights.
- `thiza-studio-preview.png` — output path configured for the render. Open the saved project and press F12 to render.

The script does not overwrite `thiza.gltf` and does not automatically replace the live website model. Review the render before considering any export for production.

## Next modelling pass

Once the studio scene is reviewed, the next meaningful upgrade is manual separation of the face, eyes, hair and clothing, followed by dedicated materials. Because the current asset is a single combined primitive, this is a modelling task rather than a safe automatic material toggle.
