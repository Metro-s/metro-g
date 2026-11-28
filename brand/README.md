# Metro's logo

The logo is the name **Metro's** set inside a rounded tile, like an app icon. Two details make it Metro's
own: the **o** is a rounded square, and the **apostrophe** is a small lime tile. The letters are Outfit
SemiBold (the website's font, SIL Open Font License, free for logos), drawn as shapes so they never
depend on the font being installed.

See it in use: open `final/presentation.html` in a browser (or the pictures in `final/slides/`).

## Which file to use

| Where | File |
|---|---|
| Most places: website header, documents, social banners | `final/metros-logo-wide.svg` (green tile) |
| On light photos or where green clashes | `final/metros-logo-wide-dark.svg` (near-black tile) |
| Profile pictures, app icons, square spaces | `final/metros-logo-square.svg` (or `-dark`) |
| Printing in one ink (stamps, engraving, fax, one-colour print) | `final/metros-logo-wide-onecolour-black.svg`, `-white`, `-mono-3e6a0c` (the letters are cut out, so the paper shows through) |
| Very small: browser tab, under 48 px | `final/metros-mark-small.svg` (the **o'** cut) |
| Name without the tile (rare: long text, partner logos) | `final/metros-wordmark.svg` on light, `final/metros-wordmark-reversed.svg` on dark |

PNG copies are in `final/png/`. Website icons (favicon, phone home-screen icons) are in `final/web/`.

## Colours

| Name | HEX | RGB | Use |
|---|---|---|---|
| Leaf green | `#3e6a0c` | 62, 106, 12 | the main tile |
| Near-black | `#0f0f0f` | 15, 15, 15 | the dark tile, text |
| Lime | `#dafa9c` | 218, 250, 156 | the apostrophe only |
| White / off-white | `#ffffff` / `#f4f4ef` | | the letters on a tile |

For print, ask the printer to match the HEX values; they will choose the closest CMYK or Pantone.

## Rules

- **Clear space:** keep empty space around the tile at least as wide as the **o** (about a quarter of the
  tile's height) on every side.
- **Smallest size:** the wide logo no smaller than **96 px wide** on screens (25 mm in print). The square
  logo with the name no smaller than **48 px**; below that use the **o'** mark.
- **Keep the lime apostrophe.** It is the logo's one accent; in one-colour versions it becomes the same
  colour as the rest.

Do not:
- stretch, squash, tilt or outline the logo
- change the font or retype the name
- recolour the tile in other colours (no violet, no gradients, no shadows)
- put the green tile on a busy photo without enough contrast; use the near-black tile there
- move the lime colour to any letter other than the apostrophe

## How the files were made

`work/wm.py` builds the lettering, `work/final.py` the final files (it needs `fonttools` and
`skia-pathops`), and `work/Outfit.ttf` is the font. Trademark: check that no similar logo is registered
in your field before you register this one.
