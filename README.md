# John Reda Milad / Portfolio

The personal site of **John Reda Milad**, Information Systems student at Port Said University and
aspiring backend developer.

Live: **https://johnredap-cmd.github.io/**

Static HTML, hand-written CSS and about 3 KB of TypeScript. No framework, no UI library, no CSS
utility system, no template.

---

## Why this was rebuilt

The first version was React, Vite, TypeScript and Tailwind: a dark page with a centred hero, a
subtitle, two buttons, a filterable grid of three identical project cards and a stack of glass
panels. It was competent and completely generic. The measured reasons, taken from the live page
before the rebuild:

| What it did | Why it read as generic |
| --- | --- |
| Inter for text, Sora for display, JetBrains Mono for code | The three most common "developer portfolio" faces, in the default pairing |
| `#07090d` base with a blue and violet radial gradient, five gradients on the page | The stock dark-mode palette of every AI-generated landing page |
| 127 elements with a border radius, 2 box shadows, translucent surfaces | Cards and glass where structure would do |
| Hero: headline, subtitle, two buttons, badges, all centred | A landing page pattern, not a person |
| Projects: one card component repeated four times, filtered by tag | Templates hide the work; every project looked interchangeable |
| Decorative icons floating in the background | Motion and glow standing in for hierarchy |

Nothing on the page made a decision. Type, colour and layout were defaults, so the site said
nothing about the person it belonged to.

## Art direction

The site is set as a technical document rather than a landing page: a wide left rail carries the
section index and the metadata, the main column carries the reading, and every band is separated by
a hairline instead of a card. Sections are numbered 01 to 06 the way a report is numbered, and the
numbers hang in the margin so the text always starts on the same line. The hero is composed
asymmetrically: the name is set large and off-axis, the second line indented, with the role and a
small technical fact table set to the right in mono. Hierarchy comes from size contrast, space and
rules; colour appears only as punctuation. Nothing moves unless moving explains something, and the
only ornament is the grid itself.

## Typography

Three families, each with one job, all self-hosted as WOFF2 from `public/fonts` (no request to
Google at runtime, no layout shift from a late webfont).

| Family | Role | Why |
| --- | --- | --- |
| **Archivo** (variable, weight 100 to 900, width 62% to 125%) | Display: the name, section titles, project titles, table cells | A grotesque with real Swiss lineage, and a width axis, so display sizes can be set slightly condensed (88% to 92%) and tracked tight instead of relying on weight |
| **Newsreader** (variable, roman and italic) | Reading: the intro, prose, ledes, notes | A text serif with optical sizes. It gives the document a voice and keeps the body from looking like a dashboard |
| **IBM Plex Mono** | Metadata: labels, numbers, dates, facts, the rail, buttons | Technical annotation. It is what marks data as data and labels as labels |

Scale (fluid, `clamp`, defined once in `src/styles/tokens.css`):

| Token | Size | Used for |
| --- | --- | --- |
| `--display` | 44px to 128px | The name in the masthead |
| `--step-3` | 26px to 38px | Section titles, project 04 title |
| `--step-2` | 22px to 28px | Project titles, degree title |
| `--step-1` | 17px to 19px | Prose, section ledes |
| `--step-0` | 17px | Body and project descriptions |
| `--step--1` | 11px | Mono labels, index entries, dates |
| `--step--2` | 10px | The smallest annotations |

Measure is held to 62 characters (`--measure`) for prose and 34 characters for the standfirst, so
lines break where a reader expects. Labels are set in mono at 10 to 11px with 0.14em to 0.18em of
tracking, which is what makes them read as annotation rather than text.

## Colour

Two palettes, paper and ink, both warm. Paper is the default, because the art direction is a printed
page; ink is there for reading at night, and the choice persists.

| Token | Paper | Ink | Job |
| --- | --- | --- | --- |
| `--paper` | `#f3eee4` | `#14130f` | The page |
| `--paper-2` | `#eae3d5` | `#1c1a15` | A band tint, used sparingly |
| `--ink` | `#17150f` | `#efe9dc` | Text |
| `--ink-2` | `#423d33` | `#cfc8b8` | Secondary text |
| `--ink-3` | `#6d6555` | `#a49d8c` | Labels and annotation |
| `--rule` | `#cdc4b0` | `#3a3730` | Hairlines that carry structure |
| `--rule-2` | `#ded7c6` | `#26241e` | Hairlines that only separate |
| `--accent` | `#9c3a1b` | `#d9663a` | Section numbers, active index, focus, the hover rule |

Contrast, measured on the rendered page (computed colours, 190 text elements, both themes):

| Pair | Paper | Ink |
| --- | --- | --- |
| `--ink` on `--paper` | 15.8:1 | 15.4:1 |
| `--ink-2` on `--paper` | 9.3:1 | 11.2:1 |
| `--ink-3` on `--paper` | 5.0:1 | 6.9:1 |
| `--accent` on `--paper` | 6.0:1 | 5.2:1 |

Every pair passes WCAG AA for its size; the worst value on the page is 4.99:1. The accent is
deliberately the only saturated colour, and it is used for about 1% of the pixels: the section
numbers, the active index entry, focus rings, the hover rule on a project, and the bullet marks.
There are no gradients, no shadows and no translucent surfaces anywhere.

## Grid and spacing

- A two-column document: a sticky `13rem` rail and a fluid main column, inside a `96rem` shell with
  `clamp(1.125rem, 4vw, 4.5rem)` of page padding. The rail's right edge is a hairline.
- Inside the main column, a 12-column grid (`--gut`, 16px to 28px) places the name, the fact table,
  the project specs and the contact columns.
- Section bodies are inset by the width of the number column plus the gutter, so the prose aligns
  under the title while the numbers hang to the left.
- Every section opens with a 1px ink rule; rows inside a section use the paler `--rule-2`. The
  difference between those two hairlines is the whole hierarchy.
- Vertical rhythm is `clamp()` throughout, so spacing grows with the viewport but never doubles.

## Section by section

- **Masthead.** Three metadata items across the top, then the name at display size with the second
  line indented, the role set right against an ink rule, then the standfirst and a five-row fact
  table (based, studying, expected, focus, learning). No buttons, no badges, no centred block.
- **01 Profile.** Three paragraphs at 62 characters: the degree and its dates, what the projects
  below have in common, and what is being learned now, set as an italic note against an accent rule.
- **02 Practice.** A real table with a row per group (worked with, learning now, tools, familiar)
  and an italic note under each key. No bars, no percentages, no ratings.
- **03 Projects.** An index, not a grid. Four projects, four different arrangements: number and text
  with the spec column at the right; text offset to the right with the spec as a line under it; the
  spec in the left margin behind a hairline; and a wide band with the title and description side by
  side over a three-part spec row. Each carries stack, form and repository status as data, and a
  disclosure that opens the detail list. Since nothing is public, each one says "Coming soon" and
  nothing links out or pretends to have a screenshot.
- **04 Experience.** Six rows: role, employer, kind, month. Titles and months only, as given.
- **05 Education.** The degree with period and GPA as data, then the three completed certifications.
- **06 Contact.** A form that builds a `mailto:` and says plainly that nothing is sent from the
  page, a copy-address control, and direct links to the CV, GitHub and LinkedIn.
- **Colophon.** What the page is set in and what it is built with.

## Interaction

- A 1px scroll-progress hairline in the accent colour, driven by one `requestAnimationFrame`.
- The rail index marks the current section with `aria-current="true"`, an accent number and an
  accent hairline; on narrow screens the same index scrolls sideways and keeps the current entry in
  view.
- Hovering or focusing a project redraws that row's top rule in the accent colour, over 320ms.
- Project detail is a native `<details>` element, so it works with no JavaScript and is announced
  correctly; the `+` mark rotates 45 degrees when open.
- The theme toggle writes to `localStorage` and an inline script applies it before first paint, so
  there is no flash of the wrong theme.
- `prefers-reduced-motion` turns off smooth scrolling, the transitions and the hover rule growth.

## Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `section` with `aria-labelledby`), one `h1`, ordered
  headings, a skip link, a labelled form, and `aria-live` on the form status.
- Focus is designed, not defaulted: a 2px accent outline at 3px offset on links and controls, and
  the field underline plus its label turn accent on focus.
- Contrast is checked as above. The layout is verified at 390, 834 and 1440 with no horizontal
  overflow, and the type scale never drops below 10px.
- Print styles drop the rail, the form and the progress line, switch to black on white, and avoid
  breaking inside a project or a row.

## Testing

Run against the production build (`npm run build` then `npm run preview`) and against the live site:

| Check | Result |
| --- | --- |
| Console errors and warnings, 1440 / 834 / 390 | none |
| Failed network requests, 1440 / 834 / 390 | none |
| `documentElement.scrollWidth` vs viewport width | equal at all three (no horizontal overflow) |
| Contrast, 190 text elements, paper and ink | no failures, worst 4.99:1 |
| Keyboard focus | visible ring on the skip link, index, links, disclosure, fields and button |
| Print to A4 | 5 pages, no row or project split across pages, navigation hidden |
| Bundle | 26 KB CSS, 3 KB JS, 5 WOFF2 files (self-hosted) |

## Build and deploy

Requires Node 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks with tsc, then builds to dist/
npm run preview    # serves the production build on http://localhost:4173
```

The site is a GitHub Pages user site served from the domain root, so Vite's `base` is `/`. `main`
holds the source; `gh-pages` holds the built output only.

```bash
npm run build
# copy dist/ over a checkout of gh-pages and push, or:
git subtree push --prefix dist origin gh-pages
```

`public/.nojekyll` is published so Pages serves the build as-is.

## Structure

```
├── index.html                # every word on the page, as semantic HTML
├── src/
│   ├── main.ts               # theme, progress, active section, copy, mailto
│   ├── main.css              # imports the three sheets below
│   └── styles/
│       ├── tokens.css        # @font-face, colour, type scale, spacing, motion
│       ├── base.css          # reset, elements, focus, progress, print helpers
│       └── site.css          # rail, masthead, sections, projects, contact, responsive
├── public/
│   ├── fonts/                # Archivo, Newsreader, IBM Plex Mono (WOFF2, latin)
│   ├── John_Reda_Milad_CV.pdf
│   ├── favicon.svg
│   ├── og-image.png          # 1200x630, set in the same type as the page
│   └── robots.txt
├── vite.config.ts
└── tsconfig.json
```

## Credits

Archivo, Newsreader and IBM Plex Mono are licensed under the SIL Open Font License and served from
this repository.

Contact: johnredap@gmail.com
