# Beyond the Laboratory — Dewa Bayu Asmanda

A responsive, cinematic personal portfolio for an environmental laboratory specialist. Built with plain HTML, CSS, and JavaScript so it runs without a build step or WebGL dependency.

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server. The site uses Google Fonts and the GitHub profile avatar as the initial portrait, so those two assets need an internet connection.

## Portrait and lab/PPE transformation

The current hero uses the GitHub account avatar as a temporary portrait. The lab-coat and PPE hover treatment is an original, lightweight SVG overlay; it is an illustrative compositing effect, **not an AI-generated photorealistic second portrait**. To use the supplied portrait locally, add it as `images/original.png` and update the `src` on `#scientist` in `index.html`.

For the most convincing identity-preserving transformation, add a matching photo wearing the lab coat and PPE as `images/lab-coat.png`, then layer it over the original portrait and crossfade the two images. No image-generation service is available in this repository workflow, so no synthetic portrait is claimed as generated.

## Personalization checklist

- Replace the temporary avatar with the uploaded portrait file.
- Replace `hello@dewabayu.id` with an active email address.
- Add actual project titles, methods, results, and images where the illustrative case studies currently appear.
- Update the academic institution and employment details if you want them shown.

## Interactions

- Hover, focus, click, or keyboard activation on the portrait reveals the illustrative lab/PPE layer.
- Cursor parallax, project-card tilt, magnetic buttons, and scroll reveal are implemented in vanilla JavaScript.
- Responsive navigation and reduced-motion preferences are supported.
- No WebGL is required; the CSS/SVG experience is the fallback as well as the primary mode.
