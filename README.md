# Portfolio

Landing page and resume of Nontaphat Noijai. Static site: React, TypeScript, Rsbuild and Tailwind CSS.

## Run

```sh
yarn install
yarn dev
```

## Change the text

- `src/content/en.ts`: English text
- `src/content/resume.ts`: resume summary and points. Names, dates and skills come from `en.ts`
- `src/content/th.ts`: Thai text. It has the same shape as `en.ts`, so `yarn typecheck` fails when something is missing
- `src/content/contact.ts`: email and GitHub

## Build

```sh
SITE_URL=https://your-site.example yarn build
yarn resume:pdf
```

The site is in `dist/`. `SITE_URL` is the public address. Without it the build still works, but there is no canonical link, sitemap or preview image.

`yarn resume:pdf` needs Google Chrome. It writes `public/resume.pdf` and copies it to `dist/`. Run it again after you change `en.ts` or `resume.ts`.

To also make a PDF with your phone and LINE, copy `.env.example` to `.env.local` and fill it in. The file goes to `private/resume-full.pdf`. Git ignores both, and they are never part of the site.

## Publish

Upload `dist/` to any static host. `robots.txt` only works at the root of a domain, so with a sub path (such as GitHub Pages projects) send `sitemap.xml` to Google Search Console yourself.
