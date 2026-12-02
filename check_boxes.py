import cv2
import numpy as np

table = cv2.imread("scratch/table_structure.png", cv2.IMREAD_GRAYSCALE)
img = cv2.imread("scratch/page2_raw.png")

contours, hierarchy = cv2.findContours(table, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)

candidates = []
for cnt in contours:
    x, y, w, h = cv2.boundingRect(cnt)
    # Question boxes are roughly 260-360 px wide and 260-360 px high
    if 240 <= w <= 420 and 240 <= h <= 420:
        aspect = w / float(h)
        if 0.8 <= aspect <= 1.25:
            candidates.append((x, y, w, h))

print(f"Total candidate boxes found: {len(candidates)}")

# Remove duplicate / nested boxes
boxes = []
for c in candidates:
    x, y, w, h = c
    is_nested = False
    for other in candidates:
        if c != other:
            ox, oy, ow, oh = other
            # If c is inside other
            if x >= ox and y >= oy and (x + w) <= (ox + ow) and (y + h) <= (oy + oh) and (ow * oh > w * h):
                is_nested = True
                break
            # If overlap > 80%
            dx = min(x + w, ox + ow) - max(x, ox)
            dy = min(y + h, oy + oh) - max(y, oy)
            if dx > 0 and dy > 0:
                overlap = (dx * dy) / float(w * h)
                if overlap > 0.6 and (ow * oh > w * h):
                    is_nested = True
                    break
    if not is_nested:
        boxes.append(c)

print(f"Non-nested boxes: {len(boxes)}")

# Sort boxes into Left Block (x < 1700) and Right Block (x >= 1700)
left_block = [b for b in boxes if b[0] < 1700]
right_block = [b for b in boxes if b[0] >= 1700]
print(f"Left block boxes: {len(left_block)}, Right block boxes: {len(right_block)}")

# Draw candidates on preview
vis = img.copy()
for i, (x, y, w, h) in enumerate(boxes):
    cv2.rectangle(vis, (x, y), (x + w, y + h), (0, 255, 0), 2)
    cv2.putText(vis, str(i), (x + 10, y + 30), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 0, 255), 2)

cv2.imwrite("scratch/boxes_vis.png", cv2.resize(vis, (1240, 876)))
