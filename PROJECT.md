# Soul by Sachi — Project & Template Reference

Reference guide documenting the creative constraints, design tokens, core components, data schemas, and extension workflows for the **Soul by Sachi** fine-art digital gallery template.

---

## 1. Core Creative Principles (Preserve in Future Edits)

- **Positioning**: An independent, quiet-luxury digital photography exhibition—never a commercial storefront or studio booking site.
- **What to exclude**: No booking forms, pricing tables, packages, sales copy, promotional banners, or extra top-level navigation links.
- **Navigation discipline**: Top navigation (`src/components/Header.tsx`) is strictly limited to the **Soul by Sachi** wordmark, **Home** (`/`), and **Contact** (`/contact`). Story navigation stays discreet inside story pages (`Back to gallery`, `Previous story`, `Next story`).
- **Landing hierarchy**: `HomePage` opens immediately with the wordmark, minimal signature/tagline, and the curated story cover photographs above the fold; longer editorial prose (*Stories Without Words* and *Behind the Soul*) sits quietly below the catalogue.
- **Image treatment**: Borderless photographs (`border-radius: 0`), no heavy shadows or decorative frames, slow restrained transitions (`850ms cubic-bezier(0.22, 1, 0.36, 1)`), and full `@media (prefers-reduced-motion: reduce)` support.

---

## 2. Tech Stack & Project Structure

- **Runtime / Bundler**: React 19 + TypeScript + Vite 6 + React Router DOM 7
- **Fonts**: `Cormorant Garamond` (headings, wordmark, poetic lines) and `Inter` (navigation, UI labels, body prose), loaded in `index.html`.

```text
d:\Soul by Sachi
├── index.html                        # Font imports, dark color-scheme, document metadata
├── package.json                      # Dependencies & scripts (dev, build, preview)
├── tsconfig.json                     # Strict TypeScript configuration
├── vite.config.ts                    # Vite React plugin config
├── public/
│   └── photos/                       # Curated JPEG photography assets + README.md
└── src/
    ├── main.tsx                      # React root mount & global.css entry
    ├── App.tsx                       # Router, ScrollToTop, atmosphere/veil/grain layers
    ├── styles/
    │   ├── tokens.css                # Palette, typography, spacing, motion CSS variables
    │   └── global.css                # Reset, prose measure, .gallery-veil, .page-enter
    ├── data/
    │   ├── siteConfig.ts             # Brand copy, editorial essays, contact channels, footer
    │   └── stories.ts                # Story metadata, cover specs, sequenced exhibition plates
    ├── components/
    │   ├── Header.tsx / .css         # Wordmark + strict Home / Contact nav
    │   ├── Footer.tsx / .css         # Closing line, brand mark, copyright
    │   ├── ExhibitionPlate.tsx / .css# Borderless photo / tonal placeholder renderer
    │   ├── Lightbox.tsx / .css       # Portal-mounted full-viewport exhibition viewer
    │   ├── SignatureLogo.tsx / .css  # Calligraphic letter-by-letter signature animation
    │   └── SignatureSplash.tsx / .css# Session-once warm-white opening splash overlay
    └── pages/
        ├── HomePage.tsx / .css       # Minimal story catalogue + below-fold editorial notes
        ├── StoryPage.tsx / .css      # Self-contained story exhibition + diptych rhythm
        └── ContactPage.tsx / .css    # Quiet direct contact page (Email · Instagram)
```

---

## 3. Design System & Warm Monochromatic Atmosphere

### Colour Tokens (`src/styles/tokens.css`)
Mostly monochromatic interface built from warm white, off-white, soft grey, and near-black, letting photographs retain natural skin tones or appear in black and white:

| Token | Value | Role |
| :--- | :--- | :--- |
| `--color-canvas` | `#faf8f5` | Warm white primary gallery canvas |
| `--color-surface` | `#f2ede6` | Off-white tonal plate surface |
| `--color-surface-alt` | `#eae3da` | Soft warm stone surface |
| `--color-surface-mist` | `#e5e1dc` | Soft grey neutral surface |
| `--color-ink` | `#181715` | Near-black primary text |
| `--color-ink-secondary` | `#66625c` | Soft grey supporting prose & link values |
| `--color-ink-muted` | `#9a948c` | Muted grey eyebrows, plate indices, dividers |
| `--color-rule` | `rgba(24, 23, 21, 0.11)` | Hairline section dividers |
| `--color-edge` | `rgba(24, 23, 21, 0.06)` | `1px` optical edge on exhibition plates |
| `--color-lightbox-backdrop` | `rgba(250, 248, 245, 0.96)` | Warm white overlay behind open Lightbox |

### Background Layer Stack (`src/App.tsx` + `src/styles/global.css`)
Three fixed, non-interactive (`pointer-events: none; z-index: 0`) layers sit behind `.gallery-shell` (`position: relative; z-index: 1`):
1. `.gallery-atmosphere`: Diffused warm daylight washes (`--glow-alabaster`, `--glow-linen`, `--glow-shadow`).
2. `.gallery-veil`: Fixed background photograph (`/photos/P1500816-2.jpg`) at `opacity: 0.085` (`0.06` on mobile `<= 760px`), grayscale, softly dissolved with a four-stop `radial-gradient` `mask-image`.
   - *Important CSS note*: Avoid adding `mix-blend-mode` on `.gallery-veil` inside an isolated stacking context or it can clip against transparent wrappers.
3. `.gallery-grain`: Subtle repeating inline-SVG `feTurbulence` cotton-rag paper texture (`opacity: 0.025`).

### Animation & Fixed Positioning Guardrail
- `.page-enter` uses `animation: galleryFadeIn var(--duration-slow) var(--ease-gallery) backwards` with `transform: none` at `to` so no persistent `transform` creates a containing block that traps `position: fixed` elements.

---

## 4. Core Components Reference

### `ExhibitionPlate` (`src/components/ExhibitionPlate.tsx`)
Reusable frame for every cover and exhibition photograph.
- **Props**:
  - `src?: string` — Image path (e.g. `/photos/P1680108.jpg`). When omitted or if loading fails (`onError`), renders an intentional warm tonal mat placeholder (`.exhibition-plate__placeholder`) displaying optional `label`.
  - `alt: string`
  - `aspectRatio: '4/5' | '3/4' | '4/3' | '3/2' | '16/10' | '1/1'` — Always match the natural orientation of the image (`3/4` portrait, `4/3` landscape) to avoid cropping faces or hands.
  - `tone: 'alabaster' | 'linen' | 'stone' | 'mist'` — Selects the warm off-white tonal placeholder gradient while images load or when `src` is omitted.
  - `label?: string` — Muted placard text shown in placeholder mode (`01 · Cover`, `Plate I`).
  - `priority?: boolean` — Sets `loading="eager"` for above-the-fold plates (`loading="lazy"` otherwise).
  - `onClick?: () => void` — Wraps the plate in a semantic `<button>` with `zoom-in` cursor for opening the Lightbox.
- **Optical Edge & Fade-in**: `.exhibition-plate::after` applies an inset `1px` `--color-edge` so high-key white studio portraits stay cleanly defined against `#faf8f5`, and `.exhibition-plate__image` fades in via `.is-loaded` (checking `imgRef.current?.complete` on mount for cached assets).

### `Lightbox` (`src/components/Lightbox.tsx`)
Full-viewport, distraction-free exhibition viewer for `StoryPage`.
- **Portal Mounting**: Uses `createPortal(..., document.body)` so it always fills `100vw × 100dvh` regardless of ancestor layout or animation styles.
- **Responsive Aspect Containment**: Computes `--plate-ratio` from `currentPlate.aspectRatio` (`w / h`) and sizes `.lightbox__plate-wrap` with `width: min(860px, 100%, calc((100dvh - 12rem) * var(--plate-ratio, 1)))` so both portrait and landscape plates fit cleanly between the top bar (`Close`) and bottom bar (`Previous`, counter, `Next`).
- **Keyboard & Accessibility**: `role="dialog"`, `aria-modal="true"`, locks body scroll while open, supports `Escape`, `ArrowLeft`, and `ArrowRight`.

### `Header` & `Footer` (`src/components/Header.tsx`, `src/components/Footer.tsx`)
- `Header`: Signature logo (`/signature.png`) linking to `/` + `NavLink` items for `Home` (`/`, `end`) and `Contact` (`/contact`) with animated underline on `.is-active`.
- `Footer`: Top hairline border, closing italic serif line, signature logo (`/signature.png`), and copyright from `siteConfig`.

### `SignatureLogo` & `SignatureSplash` (`src/components/SignatureLogo.tsx`, `src/components/SignatureSplash.tsx`)
- `SignatureLogo`: Animates Sachi's custom transparent signature (`public/signature.png`) using a 12-path SVG `<mask>` (`pathLength={100}`) tracing every individual letter sequentially (`S` → `o` → `u` → `l` → `b` → `y` → `S` → `a` → `c` → `h` → `i` → `i`-dot) followed by a full-alpha settle frame.
- `SignatureSplash`: Full-viewport pure white (`#ffffff`) splash overlay played once per browser session (`sessionStorage` key `soulbysachi_intro_seen`), automatically bypassed under `prefers-reduced-motion: reduce`, with a discreet `Skip` button and `Escape` key handler.

---

## 5. Pages & Sequencing Logic

### `HomePage` (`src/pages/HomePage.tsx`)
1. **Story Catalogue (`.home-catalogue`)**: Compact header (`signatureLine`, `tagline`) followed immediately by `.story-grid` (2 columns on desktop with staggered odd-indexed cards via `.story-card--staggered`, collapsing to 1 column below `760px`).
2. **Exhibition Note (`.home-notes`)**: 2-column editorial layout combining `homepage.paragraphs`, `galleryIntro.paragraphs` (*Stories Without Words*), and `homepage.closingLine`.
3. **Artist's Statement (`.home-statement`)**: 2-column layout for *Behind the Soul* and `— Sachi`.

### `StoryPage` (`src/pages/StoryPage.tsx`)
- Looks up the story by `:slug` via `getStoryBySlug(slug)` (redirects unknown slugs to `/`).
- Renders top `← Back to gallery`, `Story {index}`, serif `h1`, italic poetry stanza, `heroPlate` (automatically constrained via `.story-page__hero--portrait` to `max-width: min(680px, 100%)` when `aspectRatio` is `3/4` or `4/5`), sequenced plates, and bottom `Back to gallery` + `Previous story` / `Next story` (`getAdjacentStories`).
- **Sequencing Engine (`buildSequenceRows`)**: Processes `story.plates.slice(1)`. Any plate with `pairWithNext: true` groups with the following plate into a 2-column `.story-sequence__diptych`; single plates render with `placement` (`centered`, `offset-left`, `offset-right`, `wide`).

### `ContactPage` (`src/pages/ContactPage.tsx`)
- Renders *Beyond the Frame*, editorial paragraphs, `— Sachi`, and direct links for `Email` (`mailto:${email}`) and `Instagram` (`instagramUrl`, `instagramHandle`).

---

## 6. Common Customization Workflows

### Updating Copy or Contact Channels
Edit `src/data/siteConfig.ts`:
- Brand taglines: `siteConfig.brand`
- Editorial sections: `siteConfig.homepage`, `siteConfig.galleryIntro`, `siteConfig.artistStatement`, `siteConfig.contactPage`, `siteConfig.footer`
- Contact endpoints: `siteConfig.contactPage.channels` (`email`, `instagramHandle`, `instagramUrl`)

### Adding, Reordering, or Temporarily Hiding Photographs
1. Place JPEG/WebP exports in `public/photos/` (e.g., `public/photos/<story-slug>/01.jpg`).
2. Update `src/data/stories.ts`:
   - Set `src` on `cover` and each item in `plates`.
   - Set `aspectRatio` to match the photo's natural orientation (`'3/4'` or `'4/3'`, etc.).
   - Use `placement` (`'centered' | 'offset-left' | 'offset-right' | 'wide'`) and `pairWithNext: true` to pace the exhibition.
   - To temporarily preview with tonal placeholders instead of photos, comment out `src` lines (`// src: '...'`)—`ExhibitionPlate` switches to placeholder mode automatically without changing layout geometry.

### Changing the Background Veil Image
Update the `<img src="/photos/..." />` inside `.gallery-veil` in `src/App.tsx`, and tune opacity or radial mask stops in `src/styles/global.css`.

---

## 7. SEO & Security Architecture

- **Dynamic Per-Route Metadata** (`src/hooks/usePageMeta.ts`): Updates `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph (`og:*`), and Twitter Card tags across `/`, `/story/:slug`, and `/contact` using `siteConfig.siteUrl` (`https://soul-by-sachi.amplify.app`).
- **Crawlability & Structured Data**:
  - `index.html`: Static Open Graph, Twitter Card, `robots`, `author`, `referrer`, signature monogram favicon (`public/favicon.png`), and `schema.org/ImageGallery` JSON-LD.
  - `public/robots.txt` & `public/sitemap.xml`: Allow indexing and list all 6 public routes.
- **AWS Amplify Edge Security Headers** (`customHttp.yml`): Configures `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy` (including `frame-ancestors 'none'` and `upgrade-insecure-requests`), and asset cache rules.
- **Production Bundle Hardening** (`vite.config.ts`): Disables public production source maps (`sourcemap: false`) and injects a strict `<meta http-equiv="Content-Security-Policy">` during `vite build`.
- **Link & Asset Hardening**: External links use `rel="noopener noreferrer"`, and gallery images disable drag selection (`draggable={false}`, `user-select: none`).

---

## 8. Development, Build & Git Notes

```bash
npm install      # Install dependencies
npm run dev      # Start Vite dev server (http://localhost:5173/)
npm run build    # Type-check (tsc -b) and build production bundle to dist/
npm run preview  # Preview the production build locally
```

- **Git SSL on Windows**: `.git/config` has `http.sslbackend = openssl` configured for this repository to avoid Windows `schannel` root-certificate errors when pushing to GitHub (`origin`: `https://github.com/kebinbjacob/soul-by-sachi-.git`).
