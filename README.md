# Harish — Portfolio

A single-page, white-theme portfolio: editorial split hero, Apple-inspired sections, a typographic
project index with case sheets, and an exploded-stack skills section.
No build step: plain HTML, CSS and JavaScript. GSAP + ScrollTrigger load from a CDN.

## Run locally

```bash
python3 -m http.server 5173
```

Then open http://localhost:5173

## Files

- `index.html` — page content: hero, about and stats, approach, skills, experience and education, contact.
- `data.js` — hero image path, projects (title, story, stack, visual), skill layers and certifications. Edit content here.
- `styles.css` — design tokens live in `:root` at the top.
- `script.js` — intro reveal, scroll effects, project index and case sheet, exploded skill stack.
- `assets/portrait.jpg` — About-section portrait (1200px web copy).
- Hero photos: `assets/hero.jpg` (wide, desktop) and `assets/hero-mobile.jpg` (square, phones), set via
  `HERO_IMAGE` at the top of `data.js`.
- `assets/og.jpg`, `assets/favicon.svg`, `assets/apple-touch-icon.png` — social preview card and icons.
- `_originals/` — untouched source photos, excluded from git via `.gitignore`.

## Before deploying

If you deploy anywhere other than `https://harish2b3.github.io/`, update the `og:url`, `og:image` and
`twitter:image` tags in `index.html` so shared links show the preview card.

## Deploy

Static site: drop the folder on GitHub Pages, Netlify, Vercel or any static host.
