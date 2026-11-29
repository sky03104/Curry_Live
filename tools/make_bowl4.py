#!/usr/bin/env python3
"""許願碗「米其林狗碗二代」的兩層圖：鬥牛犬坐著抬頭、前面一個藍色玻璃罐、左邊一顆彩色布球。
  wishjar/bowl4_back.png  ＝整張原圖（禮物後面那層）
  wishjar/bowl4_front.png ＝只有罐身正面（罐口前緣以下）那一塊，畫在禮物上面；程式用半透明蓋上去，掉進罐子裡的禮物就像隔著玻璃看到
用法：python3 tools/make_bowl4.py   （原圖在 tools/bowl_src/bowl4_original.png；之後再跑 compress_pngs.py）"""
import numpy as np
from PIL import Image

SRC = 'tools/bowl_src/bowl4_original.png'
im = Image.open(SRC).convert('RGBA')
im.save('wishjar/bowl4_back.png')

a = np.array(im).astype(np.float32)
H, W = a.shape[:2]
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
CX, RX = 580.0, 218.0                                            # 罐子中心 x、半徑
u = np.clip((xx - CX) / RX, -1, 1)
arc = np.sqrt(np.maximum(0, 1 - u * u))
top = 768 + 50 * arc + 5                                         # 罐口前緣（金屬圈）的下緣：這條線以下才是罐身
bot = 1318 + 47 * arc + 3                                        # 罐底橢圓的前緣
mask = ((xx > 360) & (xx < 800) & (yy > top) & (yy < bot)).astype(np.float32)
a[..., 3] *= mask
Image.fromarray(a.astype(np.uint8), 'RGBA').save('wishjar/bowl4_front.png')
print('ok')
