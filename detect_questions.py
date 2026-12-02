import cv2
import numpy as np

img = cv2.imread("scratch/page2_rot.png")
h, w, c = img.shape
print(f"Image size: {w}x{h}")

gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

# Threshold to get black lines
_, thresh = cv2.threshold(gray, 200, 255, cv2.THRESH_BINARY_INV)

# Find contours
contours, hierarchy = cv2.findContours(thresh, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)

boxes = []
for cnt in contours:
    x, y, bw, bh = cv2.boundingRect(cnt)
    # Check aspect ratio and size suitable for a 3x3 question box
    # On 2480x3509 image, each question box is around 250-400px wide and 250-400px high
    aspect = bw / float(bh)
    area = bw * bh
    if 0.7 < aspect < 1.4 and 200 < bw < 500 and 200 < bh < 500:
        boxes.append((x, y, bw, bh))

print(f"Initial detected candidate boxes: {len(boxes)}")

# Filter overlapping boxes (keep the outer box)
filtered_boxes = []
for b in boxes:
    x, y, bw, bh = b
    # Check if this box is inside another box
    is_inside = False
    for other in boxes:
        ox, oy, obw, obh = other
        if b != other:
            if x >= ox and y >= oy and (x + bw) <= (ox + obw) and (y + bh) <= (oy + obh):
                is_inside = True
                break
    if not is_inside:
        filtered_boxes.append(b)

print(f"Filtered outer boxes: {len(filtered_boxes)}")

# Draw on an image to see what was found
dbg = img.copy()
for i, (x, y, bw, bh) in enumerate(filtered_boxes):
    cv2.rectangle(dbg, (x, y), (x + bw, y + bh), (0, 0, 255), 3)

cv2.imwrite("scratch/detected_boxes.png", dbg)
print("Saved scratch/detected_boxes.png")
