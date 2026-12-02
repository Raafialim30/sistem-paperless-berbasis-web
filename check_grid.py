import cv2
import numpy as np

img = cv2.imread("scratch/page2_rot.png")
h, w, _ = img.shape
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

# Let's save a downscaled version with a coordinate grid overlaid to clearly see where the 36 questions are!
down = cv2.resize(img, (1240, int(h * 1240 / w)))
dh, dw, _ = down.shape

for y in range(0, dh, 100):
    cv2.line(down, (0, y), (dw, y), (200, 200, 200), 1)
    cv2.putText(down, str(int(y * (h / dh))), (10, y - 5), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (0, 0, 255), 1)

for x in range(0, dw, 100):
    cv2.line(down, (x, 0), (x, dh), (200, 200, 200), 1)
    cv2.putText(down, str(int(x * (w / dw))), (x + 2, 20), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (255, 0, 0), 1)

cv2.imwrite("scratch/page2_grid_coords.png", down)
print(f"Downscaled grid saved to scratch/page2_grid_coords.png (orig w={w}, h={h})")
