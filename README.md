# Gabriel Benarkuu · Portfolio

Personal portfolio of **Gabriel Benarkuu** (Benarkuu Gabriel Gbiel Junior), Computer Science student at KNUST, frontend & backend developer and UI/UX designer.

Plain HTML, CSS and JavaScript. No framework, no build step, no tracking.

## What's inside

| Feature | Details |
|---|---|
| Dark / light theme | Dark by default, remembers the visitor's choice |
| Animated hero | Network canvas, typed roles, floating credential chips |
| Impact counters | Repo count updates live from the GitHub API |
| Project gallery | 11 projects with filters, "show more", and a case-study modal for each |
| Live GitHub feed | Latest public repos via the GitHub API, with an offline fallback list |
| Experience timeline | NOLAP, BeTechified, NASA Space Apps (technical team volunteer), CCOD, CODEQUEST, MIHOSO, Mortoti bootcamp, freelance design |
| Certificates | Lightbox viewer, PDF download, verify links and copy-ID buttons |
| Hackathons & events | CODEQUEST, NASA Space Apps, Lexsi, National Juniors Challenge |
| Contact form | Validates, then opens the visitor's email app (nothing stored) |
| Command palette | `Ctrl/Cmd + K` to jump anywhere |
| Terminal easter egg | Press the backtick key and type `help` |
| Bug Hunt mini-game | 20-second clicker, best score saved locally |
| Printable resume | `resume.html` with Print / Save as PDF; the same page generates the CV PDF |
| Accessibility | Skip link, focus traps in dialogs, keyboard navigation, alt text, reduced-motion support |
| SEO | Open Graph preview image, JSON-LD Person schema, 404 page |

## Files

```
index.html        main page
style.css         all styles (theme tokens at the top)
script.js         all behaviour, in numbered sections
data.js           projects + GitHub fallback list  <- edit this to add projects
resume.html       printable resume
404.html          not-found page
assets/
  Gabriel_Benarkuu_CV.pdf   downloadable CV (generated from resume.html)
  certs/                    certificate PDFs and images
  img/                      profile, project covers, og-image.jpg (link preview)
  fonts/                    self-hosted fonts + licence
  favicon.svg
```

## Common edits

**Add a project:** copy one object in `data.js` → `PROJECTS`, give it a new `id`, and fill in `title`, `tagline`, `cats` (`"backend"`, `"fullstack"` (shown as "Web apps"), `"frontend"`, `"mobile"`, `"systems"`), `stack`, `highlights`, `repo` and optionally `live`. Set `featured: true` to show it first. Use either `image` (a file in `assets/img/`) or `icon` + `gradient`.

**Change colours:** edit the CSS variables at the top of `style.css` (`--accent`, `--accent-2`, `--bg`, …).

**Update the CV PDF:** edit `resume.html`, open it in Chrome, click *Print / Save as PDF*, choose *Save as PDF*, turn on *Background graphics*, and save over `assets/Gabriel_Benarkuu_CV.pdf`.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

**GitHub Pages:** push to `main` → repo *Settings* → *Pages* → *Deploy from a branch* → `main` / root.
**Vercel:** import the repo, framework preset *Other*, no build command.

After deploying, open `index.html` and:
1. change `og:image` and `twitter:image` to the full URL (e.g. `https://YOUR-SITE/assets/img/og-image.jpg`);
2. add `<meta property="og:url" content="https://YOUR-SITE/">` and `<link rel="canonical" href="https://YOUR-SITE/">`;
3. add the live link to your GitHub profile, LinkedIn and CV.

## Privacy & compliance notes

- No cookies, analytics or trackers, so no cookie banner is needed. `localStorage` holds only the theme choice and the game's best score.
- The only third-party request is the public GitHub API (disclosed in the site's Privacy dialog).
- No accounts, payments, emails or stored personal data, so terms of service, age checks, account deletion, refunds, unsubscribe links and a breach plan don't apply. Revisit this if you add a backend, newsletter or analytics.
- No API keys or secrets in the code.
- The resume lists three referees with their phone numbers and emails, at Gabriel's request. Make sure each referee is happy to be listed publicly, and remove anyone who asks.
- Stats and claims are limited to what the certificates and repos show. Keep it that way when editing.

## Credits & licences

- Fonts: [Space Grotesk](https://github.com/floriankarsten/space-grotesk), [Inter](https://github.com/rsms/inter) and [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), all under the SIL Open Font License 1.1 (see `assets/fonts/OFL-LICENSE.txt`).
- Icons: inline SVGs in the Feather / Lucide style (MIT / ISC) plus GitHub, LinkedIn and X brand marks used only to link to Gabriel's profiles (see `assets/ICONS-LICENSE.txt`).
- Photos, certificates and project images belong to Gabriel Benarkuu.
- Built with AI assistance (Claude). All content should be checked by Gabriel before publishing.

© 2026 Gabriel Benarkuu
