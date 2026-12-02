import os
import cv2
import numpy as np
import fitz # PyMuPDF

def extract_all():
    pdf_path = "CamScanner 26-11-26 09.53.pdf"
    doc = fitz.open(pdf_path)

    os.makedirs("frontend/public/assets/penalaran", exist_ok=True)
    os.makedirs("referensi_kunci", exist_ok=True)
    os.makedirs("scratch", exist_ok=True)

    print("=== FASE 1: EKSTRAKSI & PEMROSESAN ASET ===")

    # 1. Ekstrak Halaman 1 & Crop Logo
    print("1. Mengekstrak Halaman 1 & Memproses Logo Stella...")
    p1 = doc[0]
    pix1 = p1.get_pixmap(dpi=300)
    img1_path = "scratch/page1_300dpi.png"
    pix1.save(img1_path)
    img1 = cv2.imread(img1_path)

    # Lokasi logo Stella: y 155-315, x 215-325 pada page 1
    logo_crop = img1[155:315, 215:325]
    logo_gray = cv2.cvtColor(logo_crop, cv2.COLOR_BGR2GRAY)
    
    h_l, w_l = logo_gray.shape
    logo_rgba = np.zeros((h_l, w_l, 4), dtype=np.uint8)
    
    mid_x = w_l // 2
    for r in range(h_l):
        for c in range(w_l):
            val = logo_gray[r, c]
            if val < 200: # Pixel tinta (logo)
                alpha = int((255 - val) / 255.0 * 255)
                # Atas/kiri: Biru (#1E40AF), Bawah/kanan: Kuning (#EAB308)
                if c < mid_x or r < int(h_l * 0.4):
                    logo_rgba[r, c] = [175, 64, 30, max(200, alpha)]
                else:
                    logo_rgba[r, c] = [8, 179, 234, max(200, alpha)]
            else:
                logo_rgba[r, c] = [0, 0, 0, 0] # Transparan

    # Hapus garis bawah jika ada
    logo_rgba = logo_rgba[:90, :]
    non_zero = (logo_rgba[:, :, 3] > 0)
    y_indices, x_indices = non_zero.nonzero()
    cropped_logo = logo_rgba[y_indices.min():y_indices.max()+1, x_indices.min():x_indices.max()+1]

    logo_out_path = "frontend/public/assets/logo_stella.png"
    cv2.imwrite(logo_out_path, cropped_logo)
    print(f"-> Logo Stella disimpan di: {logo_out_path} ({cropped_logo.shape[1]}x{cropped_logo.shape[0]} RGBA)")

    # 2. Ekstrak Halaman 2 (300 DPI)
    print("2. Mengekstrak Halaman 2...")
    p2 = doc[1]
    pix2 = p2.get_pixmap(dpi=300)
    img2_path = "scratch/page2_raw.png"
    pix2.save(img2_path)
    img2 = cv2.imread(img2_path)
    h2, w2, _ = img2.shape
    print(f"-> Halaman 2 resolusi 300 DPI: {w2} x {h2} (orientasi normal)")

    # 3. Deteksi Garis & Kotak 36 Soal
    print("3. Mendeteksi 36 kotak soal matriks...")
    gray2 = cv2.cvtColor(img2, cv2.COLOR_BGR2GRAY)
    _, thresh = cv2.threshold(gray2, 220, 255, cv2.THRESH_BINARY_INV)

    v_kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (1, 30))
    v_lines = cv2.morphologyEx(thresh, cv2.MORPH_OPEN, v_kernel)
    h_kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (30, 1))
    h_lines = cv2.morphologyEx(thresh, cv2.MORPH_OPEN, h_kernel)
    table_structure = cv2.add(v_lines, h_lines)

    contours, _ = cv2.findContours(table_structure, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)
    all_boxes = []
    for c in contours:
        bx, by, bw, bh = cv2.boundingRect(c)
        if 320 <= bw <= 430 and 220 <= bh <= 300:
            all_boxes.append((bx, by, bw, bh))

    if len(all_boxes) != 36:
        raise ValueError(f"Diharapkan 36 kotak, namun terdeteksi {len(all_boxes)} kotak!")

    left_boxes = [b for b in all_boxes if b[0] < 1600]
    right_boxes = [b for b in all_boxes if b[0] >= 1600]

    def sort_grid_boxes(boxes):
        sorted_by_y = sorted(boxes, key=lambda b: b[1])
        rows = []
        for i in range(0, len(sorted_by_y), 3):
            row = sorted(sorted_by_y[i:i+3], key=lambda b: b[0])
            rows.extend(row)
        return rows

    ordered_left = sort_grid_boxes(left_boxes)   # Soal 1 s/d 18
    ordered_right = sort_grid_boxes(right_boxes) # Soal 19 s/d 36
    ordered_all = ordered_left + ordered_right

    # Daftar soal yang berformat 2 baris x 3 kolom (sisanya 3 baris x 3 kolom)
    two_row_questions = {11, 14, 15, 18, 19, 25, 26, 28, 29, 31, 32}

    print("4. Menyimpan referensi kunci & membersihkan sel jawaban (pojok kanan bawah)...")
    for idx, (bx, by, bw, bh) in enumerate(ordered_all):
        soal_num = idx + 1
        q_crop = img2[by:by+bh, bx:bx+bw].copy()

        # Tentukan posisi sel terakhir (jawaban)
        c_last_x = int(bw * 2 / 3)
        if soal_num in two_row_questions:
            c_last_y = int(bh / 2)
        else:
            c_last_y = int(bh * 2 / 3)

        # Potong sel jawaban asli untuk referensi kunci
        cell_key = q_crop[c_last_y:bh, c_last_x:bw].copy()
        kunci_path = f"referensi_kunci/kunci_soal_{soal_num}.png"
        cv2.imwrite(kunci_path, cell_key)

        # Bersihkan bagian dalam sel jawaban menjadi putih (#FFFFFF)
        q_clean = q_crop.copy()
        q_clean[c_last_y + 8 : bh - 6, c_last_x + 8 : bw - 6] = 255
        # Bersihkan goresan centang yang meluber keluar batas kanan/bawah
        q_clean[c_last_y + 10 : bh - 6, bw - 5 : bw] = 255

        soal_path = f"frontend/public/assets/penalaran/soal_{soal_num}.png"
        cv2.imwrite(soal_path, q_clean)

    print("-> 36 file referensi kunci tersimpan di 'referensi_kunci/'")
    print("-> 36 file gambar soal bersih tersimpan di 'frontend/public/assets/penalaran/'")
    print("=== SELESAI FASE 1 DENGAN SUKSES ===")

if __name__ == "__main__":
    extract_all()
