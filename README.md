# GreenMind Project website

Static site for **https://greenmindproject.eu** — *GreenMind: Philosophical Approaches to Sustainability*.  
Erasmus+ KA210-ADU – Small-scale Partnerships in Adult Education · Project no. `2025-1-DE02-KA210-ADU-000364296` (1 September 2025 – 31 August 2027).

Plain HTML, CSS and vanilla JavaScript. No framework and no build step.

```
index.html           live website markup and inline SVG illustrations
css/fonts.css        self-hosted Fraunces & DM Sans font faces (with TR/PT glyphs)
css/styles.css       base brand styles and design tokens
css/timeline.css     dashboard, international activities, methodology, Gantt chart & roadmap styles
js/project-data.js   centralised single source of truth (activities, outputs, milestones, Gantt, roadmap)
js/project-views.js  renderer & interactive controls for dashboard, timeline, Gantt, outputs & roadmap
js/main.js           toolkit widgets (history strip, calendar, pyramid, ethics quiz, TABU), parallax & copy
fonts/               Fraunces & DM Sans WOFF2 web fonts and SIL OFL licences
images/eu/           "Co-funded by the European Union" horizontal emblem
images/partners/     partner logos in required order (GreenYOUnion, Ramifica, Modern Gelişim)
favicon.svg          site icon
og-image.png         social preview image (1200×630)
.cpanel.yml          deployment instructions for cPanel Git Version Control
```

## Updating Dates or Verified Statuses

All project dates, verified activity statuses, educational output deadlines, milestones, Gantt rows and roadmap entries live in **`js/project-data.js`**. Updating that single file automatically propagates across the Hero countdown, Project Dashboard, International Activities Timeline, Interactive Master Gantt Chart, Educational Outputs and Milestones.

Activities and educational outputs are **never** automatically marked completed when dates pass — update their `status` field in `js/project-data.js` once formally confirmed.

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
