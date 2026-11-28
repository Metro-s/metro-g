# Metro's website

The landing page for Metro's, live at **https://metro-s.github.io**. Built with [Astro](https://astro.build) as a fully static site and deployed to GitHub Pages.

## Edit the words
All the text is in **`src/content/site.ts`**, in page order. Change it there; you don't need to touch the layout in `src/pages/index.astro`.

## Preview on your computer
```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # writes the finished site to dist/
npm run preview    # serves dist/ to check the build
```

## Deploy
Push to `main`. `.github/workflows/deploy.yml` builds the site and publishes `dist/` (Settings → Pages → Source: GitHub Actions).

## Still to supply
| What | Where |
|---|---|
| Your real email address | `CONTACT_EMAIL` in `src/content/site.ts` (now `hello@metros.example`, a stand-in) |
| Formspree form (optional) | `FORM_ENDPOINT` in `src/content/site.ts`, e.g. `https://formspree.io/f/abcd1234`; until then the form opens the visitor's email app |
| Social accounts | the empty `<div class="socials">` in the footer of `src/pages/index.astro` |
| Logo | the "M" mark in the nav and footer, and `public/favicon.svg` |
| Share picture | `public/share.jpg` (1200×630), used when the link is shared |

## Structure
```
src/content/site.ts    all the copy
src/pages/index.astro  the page
public/site.css        page styles (theme switch, the anana mock-ups)
public/theme.js        System / Light / Dark switch, saved on the device
public/assets/         the design system (styles, motion, UI pieces, icons)
```
