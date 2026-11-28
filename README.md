# Harish — Portfolio

**Live:** https://harish2b3.github.io/Portfolio/

My personal portfolio. I'm a full-stack developer and AI engineer from Hyderabad with a
cyber security background, and this site is where I keep my projects, skills and ways to reach me.

## Highlights

- **Editorial hero** — a full-bleed portrait with a staged reveal on load.
- **Project index** — projects as a typographic list; each opens a case sheet with the story,
  stack and previous/next navigation.
- **Exploded skill stack** — an isometric stack of plates (Security, Interface, AI & LLMs,
  Backend, Automation, Data, Cloud) that pulls apart as you scroll, with each layer's skills
  alongside.
- **Scroll-driven motion** — word-by-word highlighting, counters, a pinned "how I work"
  sequence and a drawn timeline, all tuned to stay subtle.
- **Responsive** — phone layout with a floating menu button; hover effects are disabled on
  touch; respects `prefers-reduced-motion`.

## Built with

Plain HTML, CSS and JavaScript — no framework, no build step.
[GSAP](https://gsap.com) with ScrollTrigger handles the motion. Fonts fall back to the
system UI stack with Inter as a web font.

## Project structure

```
index.html     page markup
styles.css     design tokens and all styling
script.js      intro, scroll effects, project sheet, skill stack, mobile menu
data.js        content: hero images, projects, skill layers, certifications
assets/        photos, social preview card, icons
```

Content lives in `data.js`, so adding a project or a skill is a data change, not a markup change.

## Running locally

Any static server works. For example:

```bash
python3 -m http.server 5173
```

Then open http://localhost:5173.

## Deployment

Hosted on GitHub Pages from the `main` branch. The `og:url`, `og:image` and `twitter:image`
tags in `index.html` carry the live address and need updating if the site moves.

## Contact

- Email: bhogarajuharish@gmail.com
- LinkedIn: https://www.linkedin.com/in/harishgandhi06
- GitHub: https://github.com/Harish2B3
