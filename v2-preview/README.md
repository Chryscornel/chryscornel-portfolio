# Cornelius Chiemika Portfolio, v2

Projects listing as a Three.js depth stream and case study pages, built
from the structure, layout and motion language of the Unseen Studio
reference spec (`~/workspace/user/files/unseen-studio-projects-casestudy-spec.json`).
Structure and motion only. No Unseen text, images, logo, mascot or 3D
models are used.

## Stack

Vite + vanilla JS, Three.js, GSAP with ScrollTrigger and SplitType,
Lenis smooth scroll, and a lightweight History API router with GSAP
page transitions (Barba style, no extra dependency).

## Run it

```bash
npm install
npm run dev      # local dev server, http://localhost:5173/projects
npm run build    # static output in dist/
npm run preview  # serve the built output, http://localhost:4173
```

The dev server falls back to `index.html` for `/projects` and
`/projects/:slug`, so deep links work locally. For production the
included `vercel.json` rewrites every path to `index.html`.

## Deploy the static build to Vercel

```bash
npm run build
vercel --prod
```

Or connect the repo in the Vercel dashboard with build command
`npm run build` and output directory `dist`. The `vercel.json`
rewrite keeps `/projects/:slug` working as a static site.

## Add a project

Edit `public/projects.json` only. No code changes are needed.

```json
{
  "slug": "my-project",
  "title": "My Project",
  "descriptor": "One line about the work",
  "category": "Branding",
  "internal_or_external": 0,
  "link": null,
  "images": [{ "image": "/media/my-project-1.webp", "alt": "My Project visual" }],
  "videos": [],
  "models": false,
  "bg_color": "#f3efe5",
  "light_mode": true,
  "tags": ["Branding", "Identity"],
  "services": ["Brand Identity"],
  "client": "Client name",
  "sections": {
    "overview": "One sentence summary, about 35 words.",
    "hero_media": { "type": "image", "src": "/media/my-project-1.webp", "alt": "My Project hero" },
    "narrative": [{ "heading": "The brief", "text": "..." }],
    "delivered": ["Logo and colour system"]
  }
}
```

Categories for the filter are fixed: All, Branding, Social Media,
AI Video, Presentations. Put new media in `public/media/` and
reference it with a `/media/` path. Keep images under about 1200px
wide and videos compressed for the web.

Case study sections are all optional. The template renders, in
order: hero, overview and meta, hero media, concept exploration
slider, narrative text, media stack, angled collage, brand section,
delivered list, recognition list, next project. Leave a section out
of the JSON and it does not render.

## File structure

```text
package.json
vite.config.js
vercel.json
index.html                  SPA shell: loader gate, header, filter, menu, cursor, canvas
public/
  projects.json             all project content, 22 projects
  media/                    real project images and videos
src/
  main.js                   boot: Lenis, cursor, menu, filters, stream, router
  data.js                   loads projects.json, filters, counts, helpers
  router.js                 History API routing and GSAP page transitions
  loader.js                 loader gate with progress bar
  menu.js                   full screen menu
  cursor.js                 custom cursor states
  filters.js                filter dropdown
  projects-listing.js       listing page: stream mode and fallback list
  case-study.js             case study template renderer
  three/
    stream.js               Three.js depth stream, amber dust, aberration pass
  styles/
    tokens.css              brand tokens and motion tokens from the spec
    main.css                all layout and component styles
```

## Brand rules applied

- Deep navy `#000131` for text and dark UI, amber `#ffb703` for
  accents, active states and progress rings, off-white `#F6F4EF` base.
  Each project also carries its own soft `bg_color` and a `light_mode`
  flag, and the page background tweens to it on entry.
- Headings in Mont (licensed commercial font, stack falls back to
  Montserrat where Mont is not installed). Body in Montserrat.
  Instrument Serif Italic is used only for the serif accent word,
  for example `Projects/` in the case study hero.
- No em dashes anywhere in code, copy, titles or descriptors.
- Motion tokens from the spec: expo.out easing, 0.9 to 1.2 second
  text reveals, 0.06 to 0.1 second line staggers, 1.2 to 1.6 second
  page transitions, 0.08 to 0.1 smooth scroll lerp.

## Deliberate simplifications

- The reference uses an eyes mascot in the loader. This build uses a
  simple animated CC monogram instead.
- The reference renders its hero 3D brand mark in WebGL. This build
  uses a slowly rotating circular hero image behind the case study
  title, which reads the same way without a 3D model asset.
- The reference has an ambient audio track. There are no audio assets
  in this build, so both loader buttons simply enter.
- The reference menu lists Index, Projects, Contact and World. This
  build lists 01 Work, 02 Projects, 03 About, 04 Contact. About and
  Contact scroll to the about line and contact block in the listing
  footer, because this build only ships the two project pages.
- The click and hold progress ring cursor state from the reference is
  not implemented. The cursor covers default, hover, drag, video
  play and video pause.
- No glTF models exist in the media, so every card uses an image or
  a looping muted video texture. `models` is false for all entries.
- The depth stream uses native window scroll over a tall spacer
  rather than a fully virtual scroll, so the contact footer below
  the stream stays reachable and keyboard scroll works.

## Accessibility and performance

- Semantic HTML sits under the canvas: the listing renders real links
  with titles and descriptors, and the fallback list is a plain list
  of articles. Cards are keyboard focusable, images carry alt text,
  and the menu button exposes its expanded state.
- `prefers-reduced-motion` disables Lenis, the WebGL stream and the
  cursor, and shows the calm vertical list instead. Low-power
  devices (4 or fewer CPU cores, or 4GB or less device memory) get
  the same fallback.
- Media is lazy loaded, videos play only while in view, textures are
  capped at 1024px equivalent and device pixel ratio is capped at 2
  (1.5 on small screens).
