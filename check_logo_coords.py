import cv2
import numpy as np

img1 = cv2.imread("scratch/page1_300dpi.png")
# Logo is in top-left: y roughly 100 to 450, x roughly 150 to 500
crop_area = img1[120:450, 160:500]
gray = cv2.cvtColor(crop_area, cv2.COLOR_BGR2GRAY)
_, thresh = cv2.threshold(gray, 200, 255, cv2.THRESH_BINARY_INV)

# Find contours in this region
contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
# The logo contour will be the largest contour in this region
logo_cnt = max(contours, key=cv2.contourArea)
lx, ly, lw, lh = cv2.boundingRect(logo_cnt)

print(f"Logo bounding box within crop: x={lx}, y={ly}, w={lw}, h={lh}")
logo_raw = crop_area[ly-10:ly+lh+10, lx-10:lx+lw+10]
cv2.imwrite("scratch/logo_raw_crop.png", logo_raw)
print("Saved scratch/logo_raw_crop.png")
