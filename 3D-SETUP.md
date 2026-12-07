# Editing the interactive 3D scene

The portfolio's hero scene is a lightweight procedural Three.js composition. It creates glass beakers, Erlenmeyer flasks, a sample vial, ripple rings, and floating particles in code, so there are no binary 3D assets to manage.

## Where to customize

Open `lab-scene.js`. The `CONFIG` object at the top controls scene colors, particle count, motion strength, and rendering quality. The `addBeaker()` and `addFlask()` functions define the editable vessel shapes. The `vessels` array controls their positions and sizes. Three.js is loaded from jsDelivr; if the CDN or WebGL is unavailable, the existing CSS artwork remains visible.

The 3D scene is layered behind the portrait and UI. Your current portrait and the lab/PPE overlay can still be replaced independently in `index.html`.

## Run and deploy on Vercel

This is a static HTML/CSS/JavaScript site; no build command is needed. In Vercel, choose **Add New → Project**, import `Dewabayu7/Portofolio`, and set the production branch to `copilot/immersive-environmental-portfolio` (or merge that branch into `main` first). Leave the framework preset as **Other**, the build command empty, and the output directory as `.`. Then deploy.

For local preview, open `index.html` or serve the project folder with a static development server. An internet connection is needed for Google Fonts and the Three.js CDN.
