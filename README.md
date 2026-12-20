# John Reda Milad - Portfolio

Personal developer portfolio for **John Reda Milad**, Information Systems student and backend developer.

Live site: **https://johnredap-cmd.github.io/**

A single-page site built with React, Vite, TypeScript and Tailwind CSS: dark theme by default with a persisted light theme, scroll-linked navigation, project filtering, and a CV that downloads straight from the hero.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 + TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS 4 (CSS-first config, design tokens in `src/index.css`) |
| Icons | Lucide React (brand marks drawn inline in `src/components/BrandIcons.tsx`) |
| Motion | Framer Motion, reduced-motion aware |
| Hosting | GitHub Pages (user site, served from the domain root, so Vite `base` is `/`) |

No UI framework, no CSS reset library, no analytics, no runtime dependencies beyond the four above.

## Sections

Home (hero), About, Skills, Projects, Experience, Education, Contact - each with a sticky nav entry, an active-section indicator and smooth scrolling.

- **Skills** are split honestly: what has been built with, what is being learned now, tools, and concepts that are familiar without a depth claim. No ratings, no percentages.
- **Projects** show a real stack and a real description. No repository is public yet, so every card says *Repository coming soon*, and none claims a live demo.
- **Experience** lists title, organisation and month only.
- **Certifications** are completed programs only.
- **Contact** has no backend: submitting opens a prefilled `mailto:` to `johnredap@gmail.com` and says so plainly. The copy-email button works without the form.

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build      # type-checks with tsc -b, then builds to dist/
npm run preview    # serves the production build on http://localhost:4173
```

The build must be clean: `tsc -b` fails the build on any type error, and the site has no console errors.

## Deploy

The site is published from the `gh-pages` branch, which holds the built output only. `main` holds the source.

```bash
npm run build
git subtree push --prefix dist origin gh-pages
```

If `git subtree` is unavailable, the equivalent two-step is:

```bash
npm run build
git push origin "$(git subtree split --prefix dist main)":gh-pages --force
```

GitHub Pages is configured to serve the `gh-pages` branch root. `public/.nojekyll` is included so the build output is served as-is.

## Project structure

```
├── index.html               # document head: SEO, Open Graph, JSON-LD, theme bootstrap
├── public/
│   ├── John_Reda_Milad_CV.pdf
│   ├── favicon.svg
│   ├── og-image.png         # 1200x630 social card
│   └── robots.txt
└── src/
    ├── App.tsx              # section composition, skip link, motion config
    ├── index.css            # design tokens (dark + light), base styles, component classes
    ├── data/content.ts      # every word and date on the page lives here
    ├── hooks/
    │   ├── useTheme.ts      # theme state, persisted in localStorage
    │   └── useActiveSection.ts
    └── components/
        ├── Nav.tsx, Hero.tsx, About.tsx, Skills.tsx, Projects.tsx
        ├── Experience.tsx, Education.tsx, Contact.tsx, Footer.tsx
        └── ScrollProgress.tsx, BackToTop.tsx, Reveal.tsx, SectionHeading.tsx, BrandIcons.tsx
```

To change copy, dates, skills or projects, edit `src/data/content.ts` - the components read from it.

## Accessibility and motion

- Semantic landmarks, a skip link, labelled form fields, visible focus rings.
- `aria-current` marks the active nav item; the mobile menu traps Escape and closes on navigation.
- `prefers-reduced-motion` disables scroll reveals, layout animation and smooth scrolling.
- The theme toggle persists in `localStorage` and is applied before first paint, so there is no flash.

## Screenshots

Desktop (dark theme):

![Desktop view of the portfolio](docs/screenshots/desktop.png)

Mobile, 390px wide:

![Mobile view of the portfolio](docs/screenshots/mobile.png)

## Contact

- Email: johnredap@gmail.com
- GitHub: [github.com/johnredap-cmd](https://github.com/johnredap-cmd)
- LinkedIn: [linkedin.com/in/johnreda13](https://www.linkedin.com/in/johnreda13/)
