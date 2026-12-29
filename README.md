# Thomas Jutinico — Portfolio

A recruiter-agent-styled portfolio built with [Astro](https://astro.build): the page renders as an AI agent's tool-call trace walking through Thomas's profile, projects, experience, achievements and skills, in English and Spanish.

## Project structure

```text
/
├── public/                  # favicons, static assets
├── src/
│   ├── assets/               # optimized images (processed by Astro)
│   ├── components/
│   │   └── agent-trace/      # the trace step components
│   ├── i18n/                 # all site content (content.ts) and language switching
│   ├── layouts/              # BaseLayout.astro (SEO, fonts, global styles)
│   ├── pages/                # index.astro
│   └── styles/                # global.css (design tokens)
└── astro.config.mjs
```

## Commands

| Command             | Action                                      |
| :------------------- | :------------------------------------------- |
| `npm install`         | Install dependencies                         |
| `npm run dev`          | Start local dev server at `localhost:4321`   |
| `npm run build`        | Build the production site to `./dist/`       |
| `npm run preview`      | Preview the production build locally         |
| `npm run astro check`  | Type-check `.astro` files                    |

## Deploying

`site` in `astro.config.mjs` is the public URL. It powers the canonical link and Open Graph tags in `src/layouts/BaseLayout.astro`.

## Adding the CV

Put the PDF in `public/` and set `site.cv` in `src/i18n/content.ts` (for example `'/cv.pdf'`). The CV button appears on its own.
