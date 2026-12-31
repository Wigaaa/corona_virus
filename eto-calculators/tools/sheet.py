#!/usr/bin/env python3
"""Puts many pictures into one, to look at them together: python3 tools/sheet.py out.png COLUMNS WIDTH picture…"""
import sys
from PIL import Image
out, cols, w, files = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4:]
im = [Image.open(f).convert('RGB') for f in files]
im = [i.resize((w, round(i.height * w / i.width))) for i in im]
rows = [im[i:i + cols] for i in range(0, len(im), cols)]
sheet, y = Image.new('RGB', (w * cols, sum(max(i.height for i in r) for r in rows)), 'white'), 0
for r in rows:
    for k, i in enumerate(r): sheet.paste(i, (k * w, y))
    y += max(i.height for i in r)
sheet.save(out)
