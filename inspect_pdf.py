import fitz # PyMuPDF
import cv2
import numpy as np
import os

pdf_path = "CamScanner 26-11-26 09.53.pdf"
doc = fitz.open(pdf_path)

print(f"Total pages: {len(doc)}")

# Render Page 1 at 300 DPI
p1 = doc[0]
pix1 = p1.get_pixmap(dpi=300)
os.makedirs("scratch", exist_ok=True)
pix1.save("scratch/page1_300dpi.png")
print(f"Page 1 size: {pix1.width} x {pix1.height}")

# Render Page 2 at 300 DPI
p2 = doc[1]
pix2 = p2.get_pixmap(dpi=300)
pix2.save("scratch/page2_raw.png")
print(f"Page 2 raw size: {pix2.width} x {pix2.height}")

# Rotate Page 2 90 deg clockwise
img2_raw = cv2.imread("scratch/page2_raw.png")
img2_rot = cv2.rotate(img2_raw, cv2.ROTATE_90_CLOCKWISE)
cv2.imwrite("scratch/page2_rot.png", img2_rot)
print(f"Page 2 rotated size: {img2_rot.shape}")

print("Inspection completed.")
