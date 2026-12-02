import cv2
import numpy as np

# Load the boxes from extract_assets
from extract_assets import extract_all
# Let's inspect each box
img2 = cv2.imread("scratch/page2_raw.png")
table_structure = cv2.imread("scratch/table_structure.png", cv2.IMREAD_GRAYSCALE)

contours, _ = cv2.findContours(table_structure, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)
all_boxes = []
for c in contours:
    bx, by, bw, bh = cv2.boundingRect(c)
    if 320 <= bw <= 430 and 220 <= bh <= 300:
        all_boxes.append((bx, by, bw, bh))

left_boxes = [b for b in all_boxes if b[0] < 1600]
right_boxes = [b for b in all_boxes if b[0] >= 1600]

def sort_grid_boxes(boxes):
    sorted_by_y = sorted(boxes, key=lambda b: b[1])
    rows = []
    for i in range(0, len(sorted_by_y), 3):
        row = sorted(sorted_by_y[i:i+3], key=lambda b: b[0])
        rows.extend(row)
    return rows

ordered_all = sort_grid_boxes(left_boxes) + sort_grid_boxes(right_boxes)

for idx, (bx, by, bw, bh) in enumerate(ordered_all):
    q_crop = img2[by:by+bh, bx:bx+bw]
    # Check internal horizontal lines in middle region
    # Look at projection profile of horizontal lines
    gray = cv2.cvtColor(q_crop, cv2.COLOR_BGR2GRAY)
    _, th = cv2.threshold(gray, 200, 255, cv2.THRESH_BINARY_INV)
    # Horizontal projection
    h_proj = np.sum(th[:, int(bw*0.2):int(bw*0.8)], axis=1)
    # Find peaks in h_proj (divider lines) excluding top/bottom outer border
    peaks = []
    for y in range(15, bh - 15):
        if h_proj[y] > bw * 0.4 * 255 and h_proj[y] >= h_proj[y-1] and h_proj[y] >= h_proj[y+1]:
            peaks.append(y)
    
    # Filter nearby peaks
    merged_peaks = []
    for p in peaks:
        if not merged_peaks or p - merged_peaks[-1] > 20:
            merged_peaks.append(p)
            
    num_rows = len(merged_peaks) + 1
    print(f"Soal {idx+1}: {bw}x{bh}, internal h-lines at {merged_peaks} -> {num_rows} rows")
