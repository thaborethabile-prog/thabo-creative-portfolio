# Thiza Blender refinement workflow

The source portrait is `public/models/thiza.gltf`. Inspection of the GLTF shows:

- one mesh object / primitive
- one material
- one embedded 2048 × 2048 JPEG base-colour texture
- position, normal and UV attributes, but no separate skin, eye, hair or clothing materials

This means the likeness and original colour texture can be preserved, while global surface and lighting refinements are possible. Feature-specific material work requires separating the combined geometry or obtaining a more editable source.

## Run Blender in GitHub Actions (no local installation)

The repository includes a cloud workflow at `.github/workflows/thiza-blender-render.yml`.

It runs automatically when the model, the Blender scripts or the workflow change in a pull request targeting `main`. Once the workflow file is on `main`, you can also start it manually:

1. Open the repository's **Actions** tab.
2. Select **Thiza Blender Studio Render**.
3. Choose **Run workflow**, pick the branch, then confirm.

Open the completed run and download the artifact named `thiza-enhanced-model-[run number]`.

The artifact contains:

- `thiza-blender-studio.blend` — editable Blender scene with the imported original, conservative micro-surface treatment, portrait camera and warm/teal studio lights.
- `thiza-studio-preview.png` — rendered preview image.\n- `thiza-enhanced.glb` — web-ready model with the original colour texture and supported Principled material refinements; the website's interactive portrait loads this file.

GitHub Actions installs Blender 4.5 LTS from the pinned, hash-checked `bpy` package in `requirements.txt`, builds the scene, exports the separate website GLB, renders the preview, commits the generated GLB into `public/models/`, and keeps the Blender project and preview as an artifact for 14 days. No repository secret is required.

Do not switch to Ubuntu's `blender` apt package: it is built without OpenImageDenoise, so the render fails.

## Prepare locally (optional)

You need Python 3.11. The requirements file is locked to Linux x86_64; on Windows or macOS, install the same version with `pip install bpy==4.5.18` where a wheel is available. From the repository root:

```bash
python -m pip install --require-hashes -r tools/blender/requirements.txt
python tools/blender/check_env.py
python tools/blender/prepare_thiza.py -- public/models/thiza.gltf
python tools/blender/render_preview.py -- public/models/thiza-blender-studio.blend public/models/thiza-studio-preview.png
```

The scripts do not overwrite `thiza.gltf`. The workflow exports a separate `thiza-enhanced.glb` for the interactive website model.

## Next modelling pass

Once the studio scene is reviewed, the next meaningful upgrade is manual separation of the face, eyes, hair and clothing, followed by dedicated materials. Because the current asset is a single combined primitive, this is a modelling task rather than a safe automatic material toggle.
