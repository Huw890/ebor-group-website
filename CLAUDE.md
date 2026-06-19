# Ebor Group website: Claude Code project instructions

You are helping continue a **marketing website for Ebor Group**. Read this whole file before making changes.

## What this is
A clean, hand-built static site (plain HTML + CSS, no framework, no build step) that recreates the
look of the old eborcompliance.com site under a new parent brand, **Ebor Group**, with a refreshed
colour palette and two new sections. The original site was a WordPress/Elementor build by an agency
that has since closed; this is a from-scratch rebuild so it is easy to edit and host anywhere.

## The brand
Ebor Group is the parent. It has **four divisions**:
1. **Ebor Compliance**: safeguarding, vetting, whole-school compliance
2. **Ebor Recruitment**: safer recruitment, search & selection
3. **Ebor International** (Hong Kong): global education & business partnerships
4. **Ebor Education**: training, CPD, professional development  *(NEW division, added in this rebuild)*

> Naming note: the brand is **"Ebor"** (matching Ebor Compliance/Recruitment/International), NOT "EBO".
> If the owner asks for "EBO", confirm before doing a global rename.

## Colour palette (do not change without being asked)
Defined as CSS variables at the top of `styles.css`:
- **Ebor Navy** `#0A1D3D`: dark bands, headings, footer, primary buttons
- **Ebor Teal** `#00B8C9`: accents, emblems, CTA buttons, links, underlines (`--teal-dk #0098a8` for hover)
- **Ebor Grey** `#6B7280`: body / muted text

Headings use **Playfair Display** (serif); body uses **Poppins** (sans). Both from Google Fonts.

## File structure
```
ebor-group/
├── index.html            <- the entire site (one page, anchor-linked sections)
├── styles.css            <- all styles, palette as CSS variables at top
├── CLAUDE.md             <- this file
├── README.md             <- human-readable how-to
├── .claude/launch.json   <- dev-server config for Claude Code's preview tool
└── assets/img/           <- all images
    ├── hero.jpg, education.jpg                 (photography)
    ├── compliance.png, recruitment.png, international.png   (real division emblems from old site)
    ├── education-emblem.svg                    (hand-built to match the three emblems)
    └── client-*.jpg                            (client logo wall)
```
The page sections in order: top bar, header/nav, hero, **Ebor Group** umbrella band,
intro ("Trusted"), **Divisions** (4 cards), feature rows (one per division),
client logo wall, testimonials, contact form, footer.

## How to run it locally
Any static file server works. Simplest:
```bash
cd ebor-group
python3 -m http.server 4321
```
Then open http://localhost:4321/ . In Claude Code you can also just run the preview tool against the
`ebor` config in `.claude/launch.json`. There is no build step; edit a file and refresh the browser.

## Conventions / gotchas
- **Bump the CSS cache version** when you edit `styles.css`: `index.html` links it as `styles.css?v=1`.
  Increment the number (`?v=2`, etc.) so browsers don't serve a stale cached stylesheet.
- It is **fully responsive** (breakpoints at 960px and 560px in `styles.css`). Test mobile after layout changes.
- The contact form is **front-end only** (it just shows a thank-you message). To make it actually send,
  wire it to a backend or a form service (Formspree, Web3Forms, etc.); ask the owner which.
- Keep it framework-free unless the owner explicitly wants React/Next/etc. The whole point is simplicity.

## Known placeholders to replace with real content
- **Contact details**: email `hello@eborgroup.com`, phone `+44 (0)1234 567 890`, offices "UK · Hong Kong"
  (appear in the top bar, contact section, and footer). Get the real ones from the owner.
- **Ebor Group** band copy and the four **stat cards** (4 / 5+ / 100% / 20+) are placeholder, confirm real numbers.
- **Ebor Education** copy is written as on-brand placeholder; the old site had no Education content.
- **Testimonials**: three generic placeholder quotes; swap for real ones.
- **Logo**: currently a simple "EG" monogram in a teal ring. Replace with a real Ebor Group logo when available.
- Client logos are pulled from the old site; confirm they are all still valid to display.

## Likely next tasks (in case the owner asks)
- Drop in real contact details, testimonials, and Education/Group copy.
- Add inner pages per division (currently single-page with anchor links).
- Wire up the contact form to send email.
- Add a real logo and favicon.
- Deploy (Netlify, Cloudflare Pages, GitHub Pages, or Vercel all work, it is just static files).
