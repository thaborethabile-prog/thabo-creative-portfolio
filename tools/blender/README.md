# Thiza Blender refinement workflow

The source portrait is `public/models/thiza.gltf`. Inspection of the GLTF shows:

- one mesh object / primitive
- one material
- one embedded 2048 × 2048 JPEG base-colour texture
- position, normal and UV attributes, but no separate skin, eye, hair or clothing materials

This means the likeness and original colour texture can be preserved, while global surface and lighting refinements are possible. Feature-specific material work requires separating the combined geometry or obtaining a more editable source.

## Run Blender in GitHub Actions (no local installation)

The repository includes a cloud workflow at `.github/workflows/thiza-blender-render.yml`.

It runs automatically when the relevant model or Blender preparation files change in a pull request targeting `main`. You can also start it manually:

1. Open the repository's **Actions** tab.
2. Select **Thiza Blender Studio Render**.
3. Choose **Run workflow**, then confirm.
4. Open the completed run and download the artifact named `thiza-blender-studio-[run number]`.

The artifact contains:

- `thiza-blender-studio.blend` — editable Blender scene with the imported original, conservative micro-surface treatment, portrait camera and warm/teal studio lights.
- `thiza-studio-preview.png` — rendered preview image.

GitHub Actions installs Blender on a temporary Ubuntu runner, builds the scene, renders frame 1, and stores both outputs as an artifact for 14 days. No Blender installation or repository secret is required.

## Prepare locally (optional)

Use Blender 4.x with the glTF 2.0 importer enabled (included by default). From the repository root, run:

```bash
blender --background --python tools/blender/prepare_thiza.py -- public/models/thiza.gltf
blender --background thiza-blender-studio.blend --render-frame 1
```

The script does not overwrite `thiza.gltf` and does not automatically replace the live website model. Review the render before considering any export for production.

## Next modelling pass

Once the studio scene is reviewed, the next meaningful upgrade is manual separation of the face, eyes, hair and clothing, followed by dedicated materials. Because the current asset is a single combined primitive, this is a modelling task rather than a safe automatic material toggle.
