import cv2

img = cv2.imread("scratch/page2_raw.png")
x, y, w, h = 306, 316, 351, 242
q1 = img[y:y+h, x:x+w].copy()

c9_x = int(w * 2 / 3)
c9_y = int(h * 2 / 3)

# Clear only the content inside cell 9
q1_clean = q1.copy()
q1_clean[c9_y + 8 : h - 6, c9_x + 8 : w - 6] = 255
# Remove any small tick extending outside the right border of cell 9
q1_clean[c9_y + 10 : h - 6, w - 5 : w] = 255

cv2.imwrite("scratch/test_crop/soal_1_clean_natural.png", q1_clean)
print("Saved soal_1_clean_natural.png")
