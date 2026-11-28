# Metro's website

The landing page for Metro's. Plain HTML, CSS and a little JavaScript, with no build step.
GitHub Actions publishes it to GitHub Pages on every push to `main`.

Live URL (once Pages is on): https://metro-s.github.io/metro-g/

## Files

```
site/                      ← everything that gets published
  index.html               ← ALL the copy (text) lives here, in clearly marked sections
  assets/css/styles.css    ← layout, colours (light + dark themes at the top)
  assets/js/main.js        ← theme switch, mobile menu, scroll fade-in, contact form
  assets/img/              ← favicon, share image, anana preview
  .nojekyll                ← tells GitHub not to run Jekyll
design-src/og-image.html   ← source for the share image (not published)
.github/workflows/deploy.yml
```

## Preview locally

```sh
python3 -m http.server 8000 -d site
```

Then open http://localhost:8000.

## Editing

- **Text:** edit `site/index.html`. Look for the `EDIT:` comments.
- **Add a product:** in the Products section, copy the `<article class="product-featured">` block.
  When a "coming soon" product launches, delete one of the `<article class="sealed">` cards.
- **Colours:** the variables at the top of `styles.css`. The dark theme is first, then the light one.
- **Theme:** visitors pick System, Light or Dark in the navbar. The choice is remembered in their browser.

## Placeholders to replace

| What | Where |
| --- | --- |
| Email address | `site/index.html`: `hello@example.com` (3 places: the link, its `mailto:`, and `data-fallback-email` on the form) |
| Instagram, LinkedIn, X links | `site/index.html`: the contact section and the footer |
| Formspree form ID | `site/index.html`: `YOUR_FORM_ID` in the form's `action`. Until it's set, the form opens the visitor's email app instead |
| anana screenshot | `site/assets/img/anana-preview.svg`: replace with a real screenshot (about 520 × 800). If it's a `.png`/`.webp`, update the `<img src>` |
| Logo | The logo is a text wordmark. The favicon is `site/assets/img/favicon.svg` (plus `favicon-32.png` and `apple-touch-icon.png`) |

## Custom domain (later)

1. Add a file `site/CNAME` containing just the domain, for example `www.metros.example`.
2. At your domain provider:
   - For `www`: add a `CNAME` record `www` → `metro-s.github.io`.
   - For the bare domain: add `A` records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
3. In repo Settings → Pages, enter the domain and tick "Enforce HTTPS".
4. Update the `canonical` and `og:` URLs at the top of `site/index.html`.
