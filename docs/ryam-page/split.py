#!/usr/bin/env python3
"""Split a photographed drawing into transparent PNG layers.
usage: python3 split.py PHOTO regions.json OUTDIR
Needs: opencv-python-headless numpy"""
import sys, json, os
import cv2, numpy as np

src, cfg_path, out = sys.argv[1:4]
cfg = json.load(open(cfg_path))
img = cv2.imread(src)
if img is None: sys.exit(f"cannot read {src}")
h, w = img.shape[:2]
if [w, h] != cfg["source_size"]:
    sys.exit(f"regions were drawn for {cfg['source_size']}, photo is {[w, h]}")

# 1. even out the lighting so the paper becomes pure white
small = cv2.resize(img, (w//4, h//4), interpolation=cv2.INTER_AREA)
bg = cv2.morphologyEx(small, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15)))
bg = cv2.GaussianBlur(cv2.medianBlur(bg, 21), (0, 0), 6)
bg = cv2.resize(bg, (w, h)).astype(np.float32)
flat = np.clip(img / bg * 255, 0, 255).astype(np.float32)

# 2. paper -> transparency (distance from white), then recover the ink colour
ink = (255 - flat.min(axis=2)) / 255
lo, gain = cfg.get("noise_floor", 0.035), cfg.get("strength", 1.5)
alpha = np.clip((ink - lo) / (1 - lo) * gain, 0, 1)
color = np.clip(255 - (255 - flat) / np.maximum(alpha, 1e-3)[..., None], 0, 255)

def poly_mask(polys):
    m = np.zeros((h, w), np.uint8)
    for p in polys:
        cv2.fillPoly(m, [np.array(p, np.int32)], 1)
    return m.astype(bool)

# colour classes (OpenCV hue 0..179)
hsv = cv2.cvtColor(cv2.GaussianBlur(flat, (3, 3), 0).astype(np.uint8), cv2.COLOR_BGR2HSV)
H, S, V = cv2.split(hsv)
sat = S > 18
classes = {
    "green":  sat & (H >= 45) & (H <= 92),
    "blue":   (S > 12) & (H > 80) & (H <= 135),
    "warm":   sat & ((H < 30) | (H > 140)),
    "dark":   V < 120,
}

paper = poly_mask([cfg["paper"]])
taken = ~paper
os.makedirs(os.path.join(out, "layers"), exist_ok=True)
layers = []
# 3. layers claim pixels in list order, so no pixel appears twice
for L in cfg["layers"]:
    m = np.zeros((h, w), bool)
    for part in L["parts"]:
        pm = poly_mask(part["polygons"]) if "polygons" in part else np.ones((h, w), bool)
        if "colors" in part:
            c = np.logical_or.reduce([classes[n] for n in part["colors"]])
            pm &= cv2.dilate(c.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool)
        m |= pm
    m &= ~taken
    taken |= m
    a = np.where(m, alpha, 0)
    ys, xs = np.nonzero(a > 0.06)
    if len(xs) == 0:
        print("empty layer:", L["name"]); continue
    x0, x1, y0, y1 = xs.min(), xs.max()+1, ys.min(), ys.max()+1
    rgba = np.dstack([color, a*255]).round().astype(np.uint8)[y0:y1, x0:x1]
    rgba[rgba[..., 3] == 0] = 0
    f = f"layers/{L['name']}.png"
    cv2.imwrite(os.path.join(out, f), rgba)
    layers.append({"name": L["name"], "file": f, "x": int(x0), "y": int(y0),
                   "width": int(x1-x0), "height": int(y1-y0), "z": L["z"]})

json.dump({"canvas": {"width": w, "height": h}, "layers": layers},
          open(os.path.join(out, "manifest.json"), "w"), indent=2)

# 4. demo page: every layer at its original position
tags = "\n".join(
    f'<img src="{l["file"]}" alt="{l["name"]}" style="left:{l["x"]/w:.4%};top:{l["y"]/h:.4%};'
    f'width:{l["width"]/w:.4%};z-index:{l["z"]}">' for l in layers)
open(os.path.join(out, "index.html"), "w").write(f"""<!doctype html>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Layered drawing</title>
<style>body{{margin:0;background:#f4f2ef}}.art{{position:relative;max-width:900px;margin:auto;aspect-ratio:{w}/{h}}}
.art img{{position:absolute;height:auto}}</style>
<div class="art">
{tags}
</div>
""")
print(len(layers), "layers written")
