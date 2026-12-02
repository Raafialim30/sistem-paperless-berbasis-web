import cv2
import numpy as np

img = cv2.imread("scratch/page2_raw.png")
x, y, w, h = 306, 316, 351, 242
q1 = img[y:y+h, x:x+w].copy()

c9_x = int(w * 2 / 3)
c9_y = int(h * 2 / 3)

# Inside cell 9:
q1_clean = q1.copy()
# Clear inside cell 9 leaving border intact
q1_clean[c9_y + 8 : h - 8, c9_x + 8 : w - 8] = 255
# Also ensure outer right and bottom border are drawn cleanly
cv2.rectangle(q1_clean, (0, 0), (w-1, h-1), (0, 0, 0), 4)
cv2.line(q1_clean, (c9_x, 0), (c9_x, h), (0, 0, 0), 4)
cv2.line(q1_clean, (0, c9_y), (w, c9_y), (0, 0, 0), 4)

cv2.imwrite("scratch/test_crop/soal_1_clean_bordered.png", q1_clean)
print("Saved soal_1_clean_bordered.png")
