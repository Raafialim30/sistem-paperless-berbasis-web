import cv2
import numpy as np

img = cv2.imread("scratch/page2_raw.png")
h, w, _ = img.shape
print(f"Page 2 dimensions: {w}x{h}")

# Let's inspect the layout of the 6 columns and 6 rows
# Left group: 3 columns
# Right group: 3 columns
# Let's find vertical lines and horizontal lines using morphological operations

gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
_, thresh = cv2.threshold(gray, 220, 255, cv2.THRESH_BINARY_INV)

# Vertical kernel
v_kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (1, 30))
v_lines = cv2.morphologyEx(thresh, cv2.MORPH_OPEN, v_kernel)

# Horizontal kernel
h_kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (30, 1))
h_lines = cv2.morphologyEx(thresh, cv2.MORPH_OPEN, h_kernel)

table_structure = cv2.add(v_lines, h_lines)
cv2.imwrite("scratch/table_structure.png", table_structure)
print("Table structure saved.")
