# ShopSpin 3D

A demo 3D e-commerce site for shoes and outfits, built for an HCI & Computer
Graphics course project. Shoppers rotate products in a real-time WebGL2
viewer, switch colors and materials live, and compare that against a flat
photo view and a cart/checkout flow. A built-in System Usability Scale (SUS)
survey lets you run a usability study comparing the two view modes.

## Why this project

It pairs **Computer Graphics** (your own matrix math, camera, and GLSL
shaders — no Three.js) with **HCI** (personas, Fitts's/Hick's law, Nielsen
heuristics, accessibility, and a measured usability study), covering both
halves of the course in one shippable product.

## Features

- **Catalog** with filtering and search (4 demo products: sneakers, boots,
  two outfits)
- **3D viewer**: drag or arrow-key rotation, scroll/+/− zoom, auto-spin
- **Live customization**: 8 named colors x 5 materials (leather, suede,
  cotton, denim, rubber), applied per body part
- **Scene controls**: 3 lighting rigs, perspective/orthographic projection,
  FOV slider, an anti-aliasing (supersampling) toggle
- **Showcase tour**: an animated camera fly-around driven by a quadratic
  Bézier curve over yaw/pitch/distance
- **Texture filtering demo**: the denim material uses a real mip-mapped
  bitmap texture with a Nearest / Bilinear / Trilinear+MIPmap selector, so
  you can show aliasing vs. filtered zoom live
- **Compare page**: two products side by side in independent WebGL
  contexts, sharing one synchronized orbit
- **View modes**: 3D interactive, flat Photo (the "control group" for your
  study), and a Depth-buffer debug view
- **Cart and demo checkout**, persisted in `localStorage`
- **SUS survey** (10 standard questions) that scores itself and tracks
  per-version averages, persisted in `localStorage`
- **Accessibility**: adjustable text size, high-contrast mode, reduced-motion
  toggle, full keyboard control, 44px touch targets, live-region
  announcements
- **Urdu / RTL toggle**: switches key headings and nav labels to Urdu and
  flips the page direction (partial localization — see Limitations)

## Graphics implementation notes

- `app.js` contains a small hand-written column-major **matrix library**
  (translate, scale, rotate X/Y/Z, perspective/orthographic projection,
  look-at) — no math library is used.
- Three procedural **meshes** (sphere, cube, cylinder) are built once from
  scratch and instanced per body part.
- The **GLSL fragment shader** implements Phong-style lighting (ambient +
  diffuse + specular) with per-material parameters, plus a flat-shaded
  "photo" mode and a depth-visualization mode, all in one shader selected by
  a uniform.
- Four materials (leather, suede, cotton, rubber) use procedural noise for
  their surface variation; **denim uses a real `gl.generateMipmap` texture**
  (a small canvas-drawn weave pattern) so the Nearest/Bilinear/Trilinear
  selector demonstrates genuine texture filtering and MIPmapping, not a
  simulation.
- The **renderer is a factory function** (`initRenderer(canvas)`), so the
  main viewer and the two Compare-page canvases each get their own WebGL2
  context, program, and mesh buffers.
- The **showcase tour** interpolates camera yaw, pitch, and distance along a
  hand-written quadratic Bézier curve (`bez()` in `app.js`).

## Running it

No build step or server is required for local use — just open `index.html`
in a modern desktop or mobile browser with WebGL2 support.

For development with hot reload, any static file server works, e.g.:

```bash
npx serve .
# or
python3 -m http.server 8000
```

Then visit the printed local URL.

## File structure

```
shopspin3d/
├── index.html     # Markup and page structure
├── style.css      # Theming (incl. dark mode), layout, accessibility styles
├── app.js         # Matrix library, WebGL2/GLSL renderer, app logic, routing
├── README.md
└── .gitignore
```

## Known limitations (be upfront about these in the viva)

- Product models are simple primitives built in code, not scanned real
  shoes/clothing — the project's contribution is the renderer, interface,
  and study design, not asset realism.
- Survey and cart data are stored only in the current browser
  (`localStorage`); there is no backend/database. For a real multi-participant
  study, export or wire this to a service such as Supabase.
- Urdu localization currently covers the main nav labels and section
  headings, not the full UI (product names, material names, survey
  questions). Treat it as a demonstration of RTL/internationalization
  support rather than a finished translation.
- The anti-aliasing toggle works by rendering at a higher internal
  resolution and letting the browser downsample it (supersampling), rather
  than multisampling (MSAA) at the GL level.

## Suggested usability study

Recruit 12–20 participants, split into two groups:

- **Group A** uses the 3D view to complete a set of tasks (e.g. "find black
  sneakers, change to brown suede, add to cart").
- **Group B** uses Photo mode for the same tasks.

Record task time, success/error rate, and have each participant complete the
in-app SUS survey (select the matching "Version tested" option first).
Compare the two groups' average SUS scores and task metrics, and report the
limitations of your sample honestly.

## License

Course project / educational use.
