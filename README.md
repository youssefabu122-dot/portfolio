# Youssef Abubakr – Portfolio

A single-page portfolio built with React, TypeScript, Vite and Tailwind CSS.

**Live site:** https://youssefabu122-dot.github.io/portfolio/

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build in /dist
npm run preview  # preview the production build
npm run lint
```

## Edit your details

Open `src/data/site.ts`. Anything set to `null` shows as "coming soon" on the page.

| Field | What to enter |
| --- | --- |
| `links.email` | Your public email address |
| `links.linkedin` | Your full LinkedIn profile URL |
| `links.freelance` | Optional. Hidden until it is set |
| `cv` | Put the PDF in `/public` and enter its file name. Use a version without your phone number |
| `url` | The published address. Turns on the canonical link and social preview image |

## Add a project

1. Save a 16:10 screenshot (at least 1280 px wide) as `screenshots/my-project.png`.
2. Run `npm run images`.
3. Add an entry to `src/data/projects.ts` with `image: "my-project"`.

`tier` decides where it appears: `large`, `standard`, or `more` (behind "View All Projects").
Set `demo` or `source` to `null` until the link exists.

## Other content

- Skills: `src/data/skills.ts`
- Experience and education: `src/data/experience.ts`
- Biography: `src/components/About.tsx`
- Colours and font: `src/index.css`

## Publish

```bash
npm run deploy
```

This builds the site and publishes it to GitHub Pages through the `gh-pages` branch.
