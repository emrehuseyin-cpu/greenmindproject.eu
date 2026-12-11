# GreenMind Project website

Static site for **https://greenmindproject.eu** — *GreenMind: Philosophical Approaches to Sustainability*.  
Erasmus+ KA210-ADU Small-scale Partnership in Adult Education · Project no. `2025-1-DE02-KA210-ADU-000364296` (Germany, Portugal, Türkiye).

Plain HTML, CSS and vanilla JavaScript. No framework and no build step.

```
index.html        live website markup and inline SVG illustrations
css/fonts.css     self-hosted Fraunces & DM Sans font faces (with TR/PT glyphs)
css/styles.css    all styles and design tokens
js/main.js        interactions (toolkit, countdown, animations)
fonts/            Fraunces & DM Sans WOFF2 web fonts and SIL OFL licences
images/eu/        "Co-funded by the European Union" horizontal emblem
images/partners/  partner logos in required order (GreenYOUnion, Ramifica, Modern Gelişim)
favicon.svg       site icon
og-image.png      social preview image (1200×630)
.cpanel.yml       deployment instructions for cPanel Git Version Control
```

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish an update

1. Push the change to GitHub:
   ```bash
   git add -A
   git commit -m "Describe the change"
   git push
   ```
2. In HostGator **cPanel → Git™ Version Control → Manage → Pull or Deploy**, click **Update from Remote** (and **Deploy HEAD Commit** if cloned outside `public_html`).
