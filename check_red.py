import cv2
import numpy as np

img = cv2.imread("scratch/page2_rot.png")
h, w, c = img.shape
print(f"Image dimension: {w} x {h}")

# Convert to HSV to detect red ink
hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)

# Red has two ranges in HSV (wrap around 0/180)
# Range 1: 0 to 10
lower_red1 = np.array([0, 50, 50])
upper_red1 = np.array([12, 255, 255])

# Range 2: 165 to 180
lower_red2 = np.array([165, 50, 50])
upper_red2 = np.array([180, 255, 255])

mask1 = cv2.inRange(hsv, lower_red1, upper_red1)
mask2 = cv2.inRange(hsv, lower_red2, upper_red2)
red_mask = cv2.bitwise_or(mask1, mask2)

red_pixel_count = cv2.countNonZero(red_mask)
print(f"Total red pixels detected: {red_pixel_count}")

# Save red mask for inspection
cv2.imwrite("scratch/page2_red_mask.png", red_mask)

# Save an image where red mask is highlighted in green
highlight = img.copy()
highlight[red_mask > 0] = [0, 255, 0]
cv2.imwrite("scratch/page2_red_highlight.png", highlight)

print("Red mask saved to scratch/page2_red_mask.png")
