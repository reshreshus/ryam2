# Turning a drawing into a layered web page

Goal: cut a photo of a hand-drawn picture into transparent PNGs and place them on a web page
exactly where they were on paper. The artist's lines are the artwork.

## Rules
- Never redraw, generate, repaint or "improve" any part of the drawing.
- Keep all text in the drawing exactly as drawn.
- Each pixel belongs to one layer only, so the stacked layers rebuild the drawing.
- Don't edit files in `layers/` by hand. Change `regions.json` and re-run the script.

## Files
| file | what it is |
|---|---|
| `source/drawing.jpg` | original photo (1928x2560) |
| `regions.json` | paper outline, layer outlines, colour filters |
| `split.py` | makes `layers/`, `manifest.json`, `index.html` |
| `manifest.json` | canvas size; `x`, `y`, `width`, `height`, `z` of each layer |

## Rebuild this picture
    pip install opencv-python-headless numpy
    python3 split.py source/drawing.jpg regions.json .
This overwrites `index.html`. Put your own site code in other files.

## Add a new picture
1. Photograph it flat, straight on, in even daylight, without shadows. A 300-600 dpi scan is better.
2. Make a folder `pictures/<name>/` and write a new `regions.json` for it.
3. Draw a pixel grid over the photo (a line every 100 px) and look at it. Read coordinates in
   the photo's own pixels. If your viewer shows the image scaled down, multiply by
   original width / shown width. This is the easiest mistake to make.
4. `source_size`: `[width, height]` of the photo.
5. `paper`: polygon just inside the sheet's edge, so the wall or table is dropped.
6. `layers`: one entry per object a visitor might see move or click. Name them by content.
   - A pixel goes to the **first** layer in the list that claims it: small front objects first,
     large shapes later, and a catch-all `{"name":"background-sketch","z":5,"parts":[{}]}` last.
   - `z` is only the stacking order on the page.
   - A layer is a union of `parts`. A part has `polygons` and optionally `colors`
     (`green`, `blue`, `warm`, `dark`) to pick, say, green lines that cross other things.
7. Tuning: `strength` (higher = darker lines, default 1.5, here 2.2) and `noise_floor`
   (higher = less paper grain, default 0.035, here 0.03).
8. Run the script into that folder.

## Check before finishing
- View every layer over a checkerboard: no missing parts, no pieces of a neighbour.
- Open `index.html` and compare with the photo: nothing clipped, especially near the edges.
- No grey haze from paper shadows. If there is, tighten `paper` or raise `noise_floor`.
- Fix outlines and re-run until all three pass. Report anything you could not separate.

## Using the layers on the site
- Keep a container with the canvas aspect ratio and position layers in percent (see `index.html`).
- Animate with `transform` and `opacity`. Keep movements small: where objects overlapped,
  the lower layer has a gap, which shows when the upper one moves far.
- Pencil is pale, so use a light background. On dark themes put a paper-coloured panel behind it.
- Transparent areas still catch clicks. For clickable objects use an SVG overlay with
  polygons from `regions.json` (viewBox = canvas size).
- Add `alt` text, and respect `prefers-reduced-motion`.
- For faster loading convert to WebP with alpha; keep the PNGs as masters.

## Smoothed version
`python3 smooth.py` makes `layers-smooth/` and `index-smooth.html` from `layers/`. It removes
paper shadow and grain, smooths strokes and enriches colour. Sizes and positions are the same,
so `manifest.json` works for both. Use `layers-smooth/` on the site and keep `layers/` as the
faithful version. Check that fine dots and faint pencil you care about are still there.
