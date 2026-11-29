#!/usr/bin/env python3
"""「米其林狗碗二代」動畫版：從原圖（tools/bowl_src/bowl4_original.png）只取出「罐子＋布球」，存成 wishjar/bowl4_bowl.png（狗改用逐格動畫 dogstrip_bowl4.png，畫在它後面）。
布球用顏色飽和度挑出來（狗毛是淡淡的米色、球是鮮豔的），再用橢圓＋幾個小標籤框住，擋掉狗毛與罐底；罐子用橢圓＋矩形。
用法：python3 tools/make_bowl4_only.py（之後跑 compress_pngs.py）  需要：pillow numpy scipy"""
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

im = Image.open('tools/bowl_src/bowl4_original.png').convert('RGBA'); a = np.array(im); H, W = a.shape[:2]
rgb = a[..., :3].astype(float) / 255; mx = rgb.max(-1); mn = rgb.min(-1)
sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
yy, xx = np.mgrid[0:H, 0:W].astype(float)

# 布球
ell = ((xx - 262) / 205) ** 2 + ((yy - 1232) / 182) ** 2 <= 1
boxes = np.zeros((H, W), bool)
for x0, y0, x1, y1 in [(195, 1005, 275, 1085), (0, 1175, 105, 1250), (425, 1180, 510, 1270), (25, 1315, 135, 1400), (290, 1380, 370, 1442)]:
    boxes[y0:y1, x0:x1] = True
allowed = ell | boxes
m = (sat > 0.30) & (a[..., 3] > 40) & allowed
m = ndimage.binary_closing(m, structure=np.ones((3, 3)), iterations=2)
m = ndimage.binary_fill_holes(m)
lab, n = ndimage.label(m); sizes = ndimage.sum(m, lab, range(1, n + 1))
keep = np.zeros_like(m)
for i, s in enumerate(sizes):
    if s > 2500: keep |= lab == (i + 1)
ball = ndimage.binary_dilation(keep, iterations=4) & (a[..., 3] > 40) & allowed

# 罐子（含罐口內側、罐身、罐底）
can_img = Image.new('L', (W, H), 0); d = ImageDraw.Draw(can_img)
d.ellipse([580 - 217, 768 - 54, 580 + 217, 768 + 54], fill=255)
d.rectangle([580 - 217, 768, 580 + 217, 1318], fill=255)
d.ellipse([580 - 217, 1318 - 50, 580 + 217, 1318 + 50], fill=255)
can = ndimage.binary_dilation(np.array(can_img) > 0, iterations=1) & (a[..., 3] > 40)

out = a.copy(); out[..., 3] = np.where(ball | can, a[..., 3], 0)
Image.fromarray(out, 'RGBA').save('wishjar/bowl4_bowl.png')
print('ok')
