import cv2
import numpy as np
import os

img = cv2.imread("scratch/page2_raw.png")
os.makedirs("scratch/test_crop", exist_ok=True)

# Question 1 box: (306, 316, 351, 242)
x, y, w, h = 306, 316, 351, 242
q1 = img[y:y+h, x:x+w].copy()

# Cell 9 is bottom right 1/3
c9_x = int(w * 2 / 3)
c9_y = int(h * 2 / 3)
c9 = q1[c9_y:h, c9_x:w].copy()
cv2.imwrite("scratch/test_crop/kunci_1.png", c9)

# Clean interior of cell 9 (leave border of 4px)
pad = 4
q1_clean = q1.copy()
q1_clean[c9_y + pad : h - pad, c9_x + pad : w - pad] = 255
cv2.imwrite("scratch/test_crop/soal_1_clean.png", q1_clean)
cv2.imwrite("scratch/test_crop/soal_1_orig.png", q1)

print("Test crops generated.")
