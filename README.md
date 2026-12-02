# haseeb.info

Personal portfolio of Haseeb Tariq, AI Engineer. A static site built with [Astro](https://astro.build): a home page and one page per case study.

## Run it

```bash
npm install
npm run dev      # local dev server at http://localhost:4321
npm run build    # production build into dist/
npm run preview  # serve the production build
```

Node 20 or newer.

## Where things live

| Path | What it is |
| --- | --- |
| `src/data/site.ts` | All content: profile, case studies, project list, experience, stack |
| `src/pages/index.astro` | Home page |
| `src/pages/[slug].astro` | Case-study page, one per entry in `caseStudies` |
| `src/styles/industry.css` | Design tokens and base components from the design system |
| `src/styles/site.css` | Page layout |
| `src/styles/motion.css`, `src/scripts/motion.ts` | Scroll and load animation; skipped for reduced-motion users |
| `public/assets/` | Portrait, hero textures, screenshots |

To add a case study, add an entry to `caseStudies` in `src/data/site.ts`; its page and home-page card are generated from it.

Every figure on the site was checked against the project repositories. Keep it that way: do not add a number that cannot be traced to code, git history or a project document.
