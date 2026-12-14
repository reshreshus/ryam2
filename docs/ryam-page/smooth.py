#!/usr/bin/env python3
"""Clean up the cut layers without redrawing: layers/ -> layers-smooth/
usage: python3 smooth.py   (run after split.py, in the same folder)"""
import os, glob
import cv2, numpy as np
os.makedirs("layers-smooth", exist_ok=True)
for f in sorted(glob.glob("layers/*.png")):
    im = cv2.imread(f, cv2.IMREAD_UNCHANGED).astype(np.float32) / 255
    bgr, a = im[..., :3], im[..., 3]
    # 1. remove broad grey shadows (wider than a pencil line), keep solid ink
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (25, 25))
    haze = cv2.GaussianBlur(cv2.morphologyEx(a, cv2.MORPH_OPEN, k), (0, 0), 5)
    a = np.clip(a - np.where(haze < .45, haze, 0), 0, 1)
    # 2. even out grain along the strokes (colour premultiplied, so no white fringes)
    pm = cv2.bilateralFilter((bgr * a[..., None]).astype(np.float32), 7, .12, 4)
    a2 = cv2.bilateralFilter(a.astype(np.float32), 7, .12, 4)
    pm, a2 = cv2.GaussianBlur(pm, (0, 0), .7), cv2.GaussianBlur(a2, (0, 0), .7)
    col = np.clip(pm / np.maximum(a2, 1e-3)[..., None], 0, 1).astype(np.float32)
    # 3. soft curve: faint noise fades out, real lines become firmer
    t = np.clip((a2 - .04) / .76, 0, 1)
    a3 = .5 * t + .5 * t * t * (3 - 2 * t)
    a3 = np.clip(a3 * 1.15, 0, 1)
    # 4. drop isolated specks
    n, lab, st, _ = cv2.connectedComponentsWithStats((a3 > .08).astype(np.uint8), 8)
    small = np.isin(lab, np.nonzero(st[:, cv2.CC_STAT_AREA] < 14)[0]) & (lab > 0)
    a3[small] = 0
    # 5. a little richer colour
    hsv = cv2.cvtColor(col, cv2.COLOR_BGR2HSV)
    hsv[..., 1] = np.clip(hsv[..., 1] * 1.25, 0, 1)
    hsv[..., 2] *= .95
    col = cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)
    out = (np.dstack([col, a3]) * 255).round().astype(np.uint8)
    out[out[..., 3] == 0] = 0
    cv2.imwrite(f.replace("layers", "layers-smooth", 1), out)
html = open("index.html").read()
open("index-smooth.html", "w").write(html.replace('src="layers/', 'src="layers-smooth/'))
