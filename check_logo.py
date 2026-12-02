import cv2
import numpy as np

img1 = cv2.imread("scratch/page1_300dpi.png")
# Top region of Page 1 (e.g. y from 0 to 600, x from 0 to 800)
top_left = img1[100:600, 100:600]
cv2.imwrite("scratch/page1_top_left.png", top_left)

# Let's also check color distribution in top left to locate the logo
# The prompt says: "potong (crop) logo perusahaan berwarna biru-kuning di pojok kiri atas, ubah background putihnya menjadi transparan (RGBA), dan simpan ke frontend/public/assets/logo_stella.png."
print("Page 1 top left cropped to scratch/page1_top_left.png")
