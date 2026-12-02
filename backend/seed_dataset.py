"""
Script Seeder Dataset Sistem Paperless Berbasis Web
Mengimplementasikan:
1. ALTER TABLE questions ADD COLUMN image_url
2. Insert 3 Master Tes (TEST-PSI, TEST-PEN, TEST-BW) ke tabel tests
3. Generate 20 Gambar Pelat Titik Warna Ishihara (angka 0-9) dengan Pillow ke static/ishihara/
4. Insert 50 Soal Psikotes Big Five (TEST-PSI)
5. Insert 30 Soal Penalaran Logika, Verbal, & Numerik (TEST-PEN)
6. Insert 20 Soal Tes Buta Warna (TEST-BW) dengan opsi A-E
"""

import os
import sys
import math
import random
from datetime import datetime
from urllib.parse import urlparse
import pymysql
from PIL import Image, ImageDraw, ImageFont
from dotenv import load_dotenv

BASE_DIR = os.path.abspath(os.path.dirname(__file__))
load_dotenv(os.path.join(BASE_DIR, '.env'))

# =====================================================================
# KONFIGURASI DATABASE MYSQL (Mendukung .env DATABASE_URL / XAMPP Lokal)
# =====================================================================
_db_url = os.environ.get('DATABASE_URL', '')
if _db_url and _db_url.startswith('mysql'):
    _parsed = urlparse(_db_url.replace('mysql+pymysql://', 'mysql://'))
    DB_HOST = _parsed.hostname or os.environ.get('DB_HOST', 'localhost')
    DB_PORT = _parsed.port or int(os.environ.get('DB_PORT', 3306))
    DB_USER = _parsed.username or os.environ.get('DB_USER', 'root')
    DB_PASS = _parsed.password if _parsed.password is not None else os.environ.get('DB_PASS', '')
    DB_NAME = _parsed.path.lstrip('/').split('?')[0] or os.environ.get('DB_NAME', 'paperless_db')
else:
    DB_HOST = os.environ.get('DB_HOST', 'localhost')
    DB_PORT = int(os.environ.get('DB_PORT', 3306))
    DB_USER = os.environ.get('DB_USER', 'root')
    DB_PASS = os.environ.get('DB_PASS', '')
    DB_NAME = os.environ.get('DB_NAME', 'paperless_db')

STATIC_DIR = os.path.join(BASE_DIR, 'static')
ISHIHARA_DIR = os.path.join(STATIC_DIR, 'ishihara')
os.makedirs(ISHIHARA_DIR, exist_ok=True)

# Also ensure frontend public/static has a copy if frontend serves static files
FRONTEND_STATIC_DIR = os.path.abspath(os.path.join(BASE_DIR, '..', 'frontend', 'public', 'static', 'ishihara'))
os.makedirs(FRONTEND_STATIC_DIR, exist_ok=True)

API_BASE_URL = os.environ.get('API_BASE_URL', 'http://localhost:5000').rstrip('/')

def get_connection():
    return pymysql.connect(
        host=DB_HOST,
        port=DB_PORT,
        user=DB_USER,
        password=DB_PASS,
        database=DB_NAME,
        charset='utf8mb4',
        cursorclass=pymysql.cursors.DictCursor
    )

# =====================================================================
# 1. GENERATOR GAMBAR PELAT ISHIHARA DENGAN PILLOW
# =====================================================================
def generate_ishihara_plate(digit, filename, palette_mode=0):
    """
    Menghasilkan pelat warna titik-titik Ishihara realistis untuk suatu angka.
    """
    width, height = 500, 500
    cx, cy = 250, 250
    radius = 210

    # 1. Buat mask hitam-putih untuk angka
    mask = Image.new('L', (width, height), 0)
    draw_mask = ImageDraw.Draw(mask)
    
    # Pilih font tebal yang tersedia di Windows
    font_path = 'C:/Windows/Fonts/arialbd.ttf'
    if not os.path.exists(font_path):
        font_path = 'C:/Windows/Fonts/arial.ttf'
    
    try:
        font = ImageFont.truetype(font_path, 250)
    except Exception:
        font = ImageFont.load_default()

    text = str(digit)
    bbox = font.getbbox(text)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    tx = cx - tw // 2 - bbox[0]
    ty = cy - th // 2 - bbox[1]
    draw_mask.text((tx, ty), text, fill=255, font=font)

    # 2. Palet warna Ishihara realistis
    # Mode 0: Angka Hijau/Zaitun pada Latar Jingga/Salmon
    # Mode 1: Angka Jingga/Merah pada Latar Hijau/Toska
    # Mode 2: Angka Biru-Kehijauan pada Latar Mawar/Koral
    # Mode 3: Angka Kuning-Emas pada Latar Lembayung/Ungu
    palettes = [
        {
            'digit': [
                (60, 130, 65), (75, 145, 78), (90, 160, 85), (50, 118, 55),
                (105, 175, 95), (68, 138, 72), (82, 152, 80)
            ],
            'bg': [
                (228, 112, 78), (242, 132, 96), (212, 96, 68), (236, 145, 110),
                (198, 82, 58), (220, 120, 85), (205, 90, 65), (185, 95, 72)
            ]
        },
        {
            'digit': [
                (232, 105, 72), (245, 122, 86), (216, 88, 62), (238, 136, 98),
                (205, 80, 56), (225, 115, 80)
            ],
            'bg': [
                (68, 138, 108), (82, 152, 122), (58, 122, 96), (96, 166, 132),
                (72, 142, 112), (62, 128, 102), (88, 158, 126)
            ]
        },
        {
            'digit': [
                (48, 132, 152), (62, 146, 166), (36, 118, 136), (76, 162, 182),
                (55, 138, 158), (42, 125, 145)
            ],
            'bg': [
                (236, 122, 122), (222, 106, 106), (246, 142, 142), (208, 92, 96),
                (230, 115, 115), (215, 100, 102)
            ]
        },
        {
            'digit': [
                (196, 162, 46), (182, 148, 36), (212, 178, 62), (168, 132, 28),
                (202, 168, 52), (175, 140, 32)
            ],
            'bg': [
                (152, 86, 132), (138, 72, 118), (166, 102, 146), (122, 62, 102),
                (145, 80, 125), (158, 92, 138)
            ]
        }
    ]
    current_pal = palettes[palette_mode % len(palettes)]

    # 3. Canvas utama
    img = Image.new('RGB', (width, height), (248, 250, 252))
    draw = ImageDraw.Draw(img)

    # 4. Algoritma Dot Packing
    dots = []
    spatial_grid = {}
    cell_size = 22

    def grid_key(gx, gy):
        return (int(gx // cell_size), int(gy // cell_size))

    # Kumpulkan titik acak padat
    for _ in range(11000):
        angle = random.uniform(0, 2 * math.pi)
        dist = math.sqrt(random.uniform(0, 1)) * (radius - 6)
        x = cx + dist * math.cos(angle)
        y = cy + dist * math.sin(angle)
        r = random.uniform(3.8, 9.8)

        gk = grid_key(x, y)
        collision = False
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                cell = spatial_grid.get((gk[0] + dx, gk[1] + dy))
                if cell:
                    for ox, oy, orad in cell:
                        if (x - ox)**2 + (y - oy)**2 < (r + orad + 1.2)**2:
                            collision = True
                            break
                if collision:
                    break
            if collision:
                break

        if not collision:
            dots.append((x, y, r))
            spatial_grid.setdefault(gk, []).append((x, y, r))

    # 5. Gambar titik-titik berdasarkan mask
    for x, y, r in dots:
        # Cek apakah titik berada di area angka pada mask
        px = max(0, min(width - 1, int(x)))
        py = max(0, min(height - 1, int(y)))
        mask_val = mask.getpixel((px, py))

        if mask_val > 100:
            color = random.choice(current_pal['digit'])
        else:
            color = random.choice(current_pal['bg'])

        draw.ellipse([x - r, y - r, x + r, y + r], fill=color)

    # Simpan ke folder backend static/ishihara
    backend_save_path = os.path.join(ISHIHARA_DIR, filename)
    img.save(backend_save_path, 'PNG', optimize=True)

    # Simpan juga ke folder frontend public/static/ishihara jika ada
    frontend_save_path = os.path.join(FRONTEND_STATIC_DIR, filename)
    try:
        img.save(frontend_save_path, 'PNG', optimize=True)
    except Exception:
        pass

    return f"{API_BASE_URL}/static/ishihara/{filename}"


# =====================================================================
# DATASET SOAL PSIKOTES (BIG FIVE - 50 PERNYATAAN)
# =====================================================================
BIG_FIVE_STATEMENTS = [
    # Extraversion (1-10)
    "Saya merasa nyaman dan energik saat berada di tengah kerumunan banyak orang.",
    "Saya mudah memulai percakapan hangat dengan rekan kerja baru yang belum saya kenal.",
    "Saya lebih suka bekerja sama dalam kelompok daripada bekerja sendirian sepanjang hari.",
    "Saya sering menjadi orang yang menghidupkan suasana dalam pertemuan atau rapat tim.",
    "Saya merasa bersemangat ketika memimpin diskusi dan mempresentasikan ide di depan umum.",
    "Saya senang menghadiri berbagai acara sosial dan aktif memperluas jejaring profesional.",
    "Saya mudah mengekspresikan antusiasme dan perasaan positif kepada orang-orang di sekitar saya.",
    "Saya memiliki inisiatif tinggi untuk menyapa dan berkenalan terlebih dahulu dalam lingkungan baru.",
    "Saya merasa bersemangat menghadapi tantangan tugas yang melibatkan koordinasi antar divisi.",
    "Saya mampu menggerakkan dan memotivasi rekan kerja saat menghadapi situasi sulit.",

    # Agreeableness (11-20)
    "Saya selalu berusaha membantu rekan kerja yang sedang mengalami kendala atau kesulitan.",
    "Saya percaya bahwa pada dasarnya setiap orang memiliki itikad baik dan kejujuran.",
    "Saya mudah memaafkan kekeliruan orang lain dan tidak menyimpan rasa dendam.",
    "Saya peka terhadap perasaan, kebutuhan, dan kenyamanan orang lain di tempat kerja.",
    "Saya lebih mengutamakan musyawarah dan keharmonisan tim daripada memaksakan kehendak.",
    "Saya bersedia meluangkan waktu untuk mendengarkan sudut pandang atau masukan dari orang lain.",
    "Saya menghargai perbedaan latar belakang dan memperlakukan setiap orang secara adil.",
    "Saya merasa puas ketika dapat berkontribusi positif bagi keberhasilan dan kebahagiaan rekan kerja.",
    "Saya menghindari penggunaan kata-kata kasar yang berpotensi melukai perasaan orang lain.",
    "Saya selalu mencari jalan tengah yang saling menguntungkan (win-win solution) ketika terjadi silang pendapat.",

    # Conscientiousness (21-30)
    "Saya selalu menyelesaikan seluruh kewajiban tugas tepat waktu sesuai dengan tenggat waktu.",
    "Saya merencanakan dan menyusun jadwal aktivitas harian dengan teratur dan terstruktur.",
    "Saya sangat teliti serta memeriksa ulang pekerjaan sebelum menyerahkannya kepada atasan.",
    "Saya memiliki disiplin diri yang tinggi untuk tetap fokus menyelesaikan target jangka panjang.",
    "Saya menjaga kerapian tempat kerja dan mengelola dokumen kerja secara rapi agar mudah diakses.",
    "Saya mematuhi standar operasional prosedur (SOP) dan peraturan instansi secara konsisten.",
    "Saya tidak mudah teralihkan oleh hal-hal sepele saat mengerjakan tugas yang membutuhkan konsentrasi.",
    "Saya selalu menepati janji serta bertanggung jawab penuh atas komitmen yang telah saya buat.",
    "Saya terus berjuang dengan tekun untuk menyelesaikan pekerjaan sulit sampai benar-benar tuntas.",
    "Saya mempertimbangkan dampak jangka panjang dan risiko secara matang sebelum mengambil keputusan.",

    # Emotional Stability (31-40)
    "Saya mampu tetap tenang dan berpikir jernih ketika menghadapi situasi kritis atau tekanan tinggi.",
    "Saya tidak mudah merasa panik atau cemas saat terjadi perubahan mendadak di lingkungan kerja.",
    "Saya dapat mengendalikan emosi dengan bijak ketika menerima kritik tajam atau masukan negatif.",
    "Saya jarang merasa terbebani oleh rasa khawatir berlebihan mengenai hal-hal yang belum terjadi.",
    "Saya cepat bangkit dan segera mencari solusi konkret saat rencana kerja menemui hambatan.",
    "Suasana hati saya relatif stabil dan tidak mudah terpengaruh oleh hal-hal kecil yang menjengkelkan.",
    "Saya merasa percaya diri dengan kompetensi dan keahlian yang saya miliki dalam bekerja.",
    "Saya dapat beristirahat dengan tenang tanpa terus-menerus memikirkan tekanan pekerjaan.",
    "Saya tidak mudah tersinggung oleh sikap atau perkataan orang lain yang kurang berkenan.",
    "Saya memandang masalah dan hambatan kerja sebagai proses pembelajaran berharga.",

    # Openness to Experience (41-50)
    "Saya sangat antusias untuk mempelajari hal-hal baru dan menguasai teknologi mutakhir.",
    "Saya senang mencari dan menciptakan metode alternatif baru yang lebih efisien dalam bekerja.",
    "Saya menghargai ide-ide kreatif dan inovasi meskipun berbeda dari kebiasaan konvensional.",
    "Saya menikmati diskusi mengenai konsep strategis, ide-ide visioner, dan gagasan masa depan.",
    "Saya cepat beradaptasi dengan budaya baru, lingkungan asing, dan dinamika kerja yang berubah.",
    "Saya memiliki imajinasi yang luas serta kerap memikirkan perbaikan sistem yang out-of-the-box.",
    "Saya gemar membaca referensi berkualitas untuk memperluas wawasan dan sudut pandang saya.",
    "Saya terbuka untuk mengadopsi cara kerja baru jika terbukti memberikan hasil yang lebih unggul.",
    "Saya senang mengeksplorasi tempat-tempat baru dan mendapatkan pengalaman baru.",
    "Saya memiliki rasa ingin tahu intelektual yang tinggi terhadap perkembangan dunia luar."
]

# =====================================================================
# DATASET SOAL PENALARAN (LOGIKA, VERBAL, NUMERIK - 30 SOAL)
# =====================================================================
REASONING_QUESTIONS = [
    # 10 SOAL PENALARAN LOGIKA
    {
        "code": "PEN-001",
        "category": "Penalaran Logika",
        "level": "Sedang",
        "question": "Semua karyawan PT Maju Jaya wajib mengenakan tanda pengenal. Sebagian karyawan PT Maju Jaya hadir dalam rapat evaluasi direksi. Kesimpulan yang paling tepat adalah...",
        "option_a": "Sebagian orang yang hadir dalam rapat evaluasi direksi mengenakan tanda pengenal.",
        "option_b": "Semua yang hadir dalam rapat evaluasi direksi bukan karyawan PT Maju Jaya.",
        "option_c": "Semua karyawan yang mengenakan tanda pengenal pasti hadir dalam rapat direksi.",
        "option_d": "Karyawan yang tidak hadir rapat evaluasi direksi tidak wajib mengenakan tanda pengenal.",
        "option_e": "Hanya karyawan yang hadir rapat evaluasi direksi yang mengenakan tanda pengenal.",
        "correct_answer": "A",
        "explanation": "Karena semua karyawan mengenakan tanda pengenal dan sebagian hadir rapat, maka sebagian orang yang hadir di rapat tersebut adalah karyawan bertanda pengenal."
    },
    {
        "code": "PEN-002",
        "category": "Penalaran Logika",
        "level": "Mudah",
        "question": "Jika cuaca hujan deras, maka jalan protokol tergenang air. Saat ini jalan protokol tidak tergenang air. Kesimpulan yang mutlak benar adalah...",
        "option_a": "Cuaca hujan deras namun cepat surut.",
        "option_b": "Cuaca tidak hujan deras.",
        "option_c": "Hujan deras hanya terjadi di pinggiran kota.",
        "option_d": "Jalan protokol ditutup untuk umum.",
        "option_e": "Saluran pembuangan air sedang dibersihkan.",
        "correct_answer": "B",
        "explanation": "Berdasarkan prinsip Modus Tollens: Jika P maka Q. Bukan Q, maka Bukan P (cuaca tidak hujan deras)."
    },
    {
        "code": "PEN-003",
        "category": "Penalaran Logika",
        "level": "Mudah",
        "question": "Semua kandidat yang lulus tes kognitif berhak mengikuti tes wawancara. Toni tidak berhak mengikuti tes wawancara. Kesimpulan yang tepat adalah...",
        "option_a": "Toni mengikuti tes wawancara gelombang kedua.",
        "option_b": "Toni lulus tes kognitif dengan nilai pas-pasan.",
        "option_c": "Toni tidak lulus tes kognitif.",
        "option_d": "Toni menolak mengikuti tes wawancara.",
        "option_e": "Toni dinyatakan langsung diterima bekerja tanpa wawancara.",
        "correct_answer": "C",
        "explanation": "Modus Tollens: Jika lulus kognitif maka wawancara. Tidak wawancara, maka tidak lulus tes kognitif."
    },
    {
        "code": "PEN-004",
        "category": "Penalaran Logika",
        "level": "Sedang",
        "question": "Tidak ada koruptor yang berintegritas tinggi. Sebagian pejabat publik adalah koruptor. Kesimpulan yang tepat adalah...",
        "option_a": "Semua pejabat publik tidak berintegritas tinggi.",
        "option_b": "Sebagian pejabat publik tidak berintegritas tinggi.",
        "option_c": "Semua orang yang berintegritas tinggi adalah pejabat publik.",
        "option_d": "Pejabat publik yang koruptor tetap memiliki integritas di bidang lain.",
        "option_e": "Semua pejabat publik terbebas dari jeratan korupsi.",
        "correct_answer": "B",
        "explanation": "Karena sebagian pejabat publik adalah koruptor dan koruptor tidak berintegritas, maka sebagian pejabat publik tersebut tidak berintegritas tinggi."
    },
    {
        "code": "PEN-005",
        "category": "Penalaran Logika",
        "level": "Sulit",
        "question": "Lima orang staf (Andi, Budi, Cici, Dodi, Eka) duduk melingkar mengelilingi meja bundar. Andi duduk tepat di sebelah kiri Budi. Cici duduk berhadapan langsung dengan Andi. Dodi duduk di antara Cici dan Budi. Siapakah yang duduk di antara Andi dan Cici?",
        "option_a": "Budi",
        "option_b": "Dodi",
        "option_c": "Eka",
        "option_d": "Tidak ada staf lain",
        "option_e": "Budi dan Dodi",
        "correct_answer": "C",
        "explanation": "Dalam susunan 5 orang melingkar, posisi yang tersisa di sisi berlawanan dari Dodi adalah Eka."
    },
    {
        "code": "PEN-006",
        "category": "Penalaran Logika",
        "level": "Sedang",
        "question": "Semua laptop dinas kantor menggunakan SSD. Sebagian komputer yang menggunakan SSD memiliki kecepatan booting di bawah 10 detik. Kesimpulan yang sah adalah...",
        "option_a": "Semua komputer yang booting di bawah 10 detik adalah laptop dinas kantor.",
        "option_b": "Sebagian laptop dinas kantor memiliki kecepatan booting di bawah 10 detik.",
        "option_c": "Laptop kantor yang tidak menggunakan SSD tetap dapat menyala cepat.",
        "option_d": "Tidak ada laptop kantor yang mampu booting di bawah 10 detik.",
        "option_e": "Semua laptop kantor membutuhkan waktu booting lebih dari 15 detik.",
        "correct_answer": "B",
        "explanation": "Irisan logis: Sebagian laptop dinas kantor yang ber-SSD memiliki kecepatan booting di bawah 10 detik."
    },
    {
        "code": "PEN-007",
        "category": "Penalaran Logika",
        "level": "Sedang",
        "question": "Jika target penjualan tercapai, maka bonus tahunan diberikan. Jika bonus tahunan diberikan, maka motivasi kerja karyawan meningkat. Target penjualan divisi pemasaran tahun ini tercapai. Kesimpulan yang tepat adalah...",
        "option_a": "Target penjualan belum tentu menghasilkan bonus tahunan.",
        "option_b": "Bonus tahunan diberikan dan motivasi kerja karyawan meningkat.",
        "option_c": "Karyawan merasa motivasi kerjanya menurun drastis.",
        "option_d": "Manajemen membatalkan kebijakan bonus akhir tahun.",
        "option_e": "Divisi lain menuntut bonus yang lebih besar.",
        "correct_answer": "B",
        "explanation": "Silogisme berantai: Target tercapai -> Bonus diberikan -> Motivasi kerja meningkat."
    },
    {
        "code": "PEN-008",
        "category": "Penalaran Logika",
        "level": "Sedang",
        "question": "Lima pelamar (P, Q, R, S, T) bersaing dalam tes. Nilai R lebih tinggi daripada Q namun lebih rendah daripada P. Nilai S lebih tinggi daripada P. Nilai T adalah yang paling rendah dari semua pelamar. Pelamar yang menempati peringkat kedua tertinggi adalah...",
        "option_a": "S",
        "option_b": "P",
        "option_c": "R",
        "option_d": "Q",
        "option_e": "T",
        "correct_answer": "B",
        "explanation": "Urutan peringkat dari tertinggi ke terendah: S > P > R > Q > T. Peringkat kedua adalah P."
    },
    {
        "code": "PEN-009",
        "category": "Penalaran Logika",
        "level": "Mudah",
        "question": "Semua pemrogram memahami konsep struktur data. Bayu adalah seorang akuntan yang juga pemrogram aplikasi web. Kesimpulan yang tepat adalah...",
        "option_a": "Bayu tidak memahami struktur data karena berlatar belakang akuntan.",
        "option_b": "Bayu memahami konsep struktur data.",
        "option_c": "Tidak ada akuntan yang memahami bahasa pemrograman.",
        "option_d": "Bayu harus memilih salah satu profesi saja.",
        "option_e": "Semua akuntan memahami struktur data.",
        "correct_answer": "B",
        "explanation": "Karena Bayu adalah pemrogram, dan semua pemrogram memahami struktur data, maka Bayu memahami konsep struktur data."
    },
    {
        "code": "PEN-010",
        "category": "Penalaran Logika",
        "level": "Mudah",
        "question": "Setiap anggota tim yang berprestasi mendapatkan piagam apresiasi. Rian adalah anggota tim, tetapi ia tidak mendapatkan piagam apresiasi. Kesimpulan yang tepat adalah...",
        "option_a": "Rian bukan anggota tim yang berprestasi.",
        "option_b": "Rian lupa mengambil piagam apresiasi miliknya.",
        "option_c": "Piagam apresiasi Rian sedang dalam proses percetakan.",
        "option_d": "Semua anggota tim tidak berprestasi sama sekali.",
        "option_e": "Rian dikeluarkan dari keanggotaan tim kerja.",
        "correct_answer": "A",
        "explanation": "Modus Tollens: Jika berprestasi maka dapat piagam. Tidak dapat piagam, maka bukan anggota tim yang berprestasi."
    },

    # 10 SOAL PENALARAN VERBAL
    {
        "code": "PEN-011",
        "category": "Penalaran Verbal",
        "level": "Mudah",
        "question": "KORNEA : MATA = ... : ...",
        "option_a": "Ginjal : Hati",
        "option_b": "Katup : Jantung",
        "option_c": "Lambung : Paru-paru",
        "option_d": "Tulang : Darah",
        "option_e": "Otak : Rambut",
        "correct_answer": "B",
        "explanation": "Kornea adalah bagian integral dari mata, sebagaimana katup adalah bagian integral dari jantung."
    },
    {
        "code": "PEN-012",
        "category": "Penalaran Verbal",
        "level": "Mudah",
        "question": "PADI : PETANI = PUISI : ...",
        "option_a": "Pembaca",
        "option_b": "Penerbit",
        "option_c": "Penyair",
        "option_d": "Buku",
        "option_e": "Percetakan",
        "correct_answer": "C",
        "explanation": "Padi dihasilkan/ditanam oleh petani, sebagaimana puisi diciptakan oleh penyair."
    },
    {
        "code": "PEN-013",
        "category": "Penalaran Verbal",
        "level": "Mudah",
        "question": "KOMPUTER : LISTRIK = MOBIL : ...",
        "option_a": "Roda",
        "option_b": "Bahan Bakar",
        "option_c": "Jalan Raya",
        "option_d": "Garasi",
        "option_e": "Pengemudi",
        "correct_answer": "B",
        "explanation": "Komputer membutuhkan sumber energi listrik untuk beroperasi, sebagaimana mobil membutuhkan bahan bakar."
    },
    {
        "code": "PEN-014",
        "category": "Penalaran Verbal",
        "level": "Mudah",
        "question": "HAUS : MINUM = LAPAR : ...",
        "option_a": "Kenyang",
        "option_b": "Makan",
        "option_c": "Masak",
        "option_d": "Makanan",
        "option_e": "Piring",
        "correct_answer": "B",
        "explanation": "Rasa haus diatasi dengan minum, sebagaimana rasa lapar diatasi dengan tindakan makan."
    },
    {
        "code": "PEN-015",
        "category": "Penalaran Verbal",
        "level": "Sedang",
        "question": "Sinonim yang paling tepat untuk kata 'KONSISTEN' adalah...",
        "option_a": "Ambigu",
        "option_b": "Fluktuatif",
        "option_c": "Taat asas",
        "option_d": "Berkala",
        "option_e": "Fleksibel",
        "correct_answer": "C",
        "explanation": "Konsisten berarti tetap tidak berubah, selaras, atau taat asas."
    },
    {
        "code": "PEN-016",
        "category": "Penalaran Verbal",
        "level": "Sedang",
        "question": "Antonim (lawan kata) yang paling tepat untuk kata 'INSENTIF' adalah...",
        "option_a": "Bonus",
        "option_b": "Denda",
        "option_c": "Gaji",
        "option_d": "Tunjangan",
        "option_e": "Penghargaan",
        "correct_answer": "B",
        "explanation": "Insentif adalah perangsang/hadiah penambah semangat, sedangkan denda/hukuman adalah sanksi pengurang."
    },
    {
        "code": "PEN-017",
        "category": "Penalaran Verbal",
        "level": "Mudah",
        "question": "GURU : SEKOLAH = DOKTER : ...",
        "option_a": "Obat",
        "option_b": "Pasien",
        "option_c": "Rumah Sakit",
        "option_d": "Stetoskop",
        "option_e": "Apotek",
        "correct_answer": "C",
        "explanation": "Tempat kerja utama seorang guru adalah sekolah, sebagaimana tempat kerja dokter adalah rumah sakit."
    },
    {
        "code": "PEN-018",
        "category": "Penalaran Verbal",
        "level": "Mudah",
        "question": "KANCING : BAJU = TALI : ...",
        "option_a": "Celana",
        "option_b": "Sepatu",
        "option_c": "Topi",
        "option_d": "Dasi",
        "option_e": "Jaket",
        "correct_answer": "B",
        "explanation": "Kancing digunakan untuk mengencangkan baju, sebagaimana tali digunakan untuk mengencangkan sepatu."
    },
    {
        "code": "PEN-019",
        "category": "Penalaran Verbal",
        "level": "Sedang",
        "question": "Sinonim yang paling tepat untuk kata 'AKREDITASI' adalah...",
        "option_a": "Pengakuan resmi",
        "option_b": "Pembatalan izin",
        "option_c": "Penundaan status",
        "option_d": "Pemeriksaan mandiri",
        "option_e": "Pengawasan ketat",
        "correct_answer": "A",
        "explanation": "Akreditasi adalah pengakuan resmi terhadap kelayakan institusi/program oleh badan yang berwenang."
    },
    {
        "code": "PEN-020",
        "category": "Penalaran Verbal",
        "level": "Sedang",
        "question": "Antonim (lawan kata) yang paling tepat untuk kata 'SPORADIS' adalah...",
        "option_a": "Jarang",
        "option_b": "Acak",
        "option_c": "Teratur",
        "option_d": "Menyebar",
        "option_e": "Langka",
        "correct_answer": "C",
        "explanation": "Sporadis berarti tidak tentu, kadang kala, atau tidak beraturan. Lawan katanya adalah teratur/kontinu."
    },

    # 10 SOAL PENALARAN NUMERIK
    {
        "code": "PEN-021",
        "category": "Penalaran Numerik",
        "level": "Mudah",
        "question": "Berapakah bilangan selanjutnya dari barisan deret berikut: 3, 6, 12, 24, 48, ...?",
        "option_a": "72",
        "option_b": "84",
        "option_c": "96",
        "option_d": "108",
        "option_e": "120",
        "correct_answer": "C",
        "explanation": "Pola barisan adalah dikali 2 (geometri): 48 * 2 = 96."
    },
    {
        "code": "PEN-022",
        "category": "Penalaran Numerik",
        "level": "Sedang",
        "question": "Tentukan angka selanjutnya dari barisan berikut: 2, 5, 10, 17, 26, ...?",
        "option_a": "35",
        "option_b": "37",
        "option_c": "38",
        "option_d": "40",
        "option_e": "42",
        "correct_answer": "B",
        "explanation": "Pola penambahan bilangan ganjil: +3, +5, +7, +9, +11. 26 + 11 = 37 (atau n² + 1)."
    },
    {
        "code": "PEN-023",
        "category": "Penalaran Numerik",
        "level": "Sedang",
        "question": "Suatu renovasi ruangan dapat diselesaikan oleh 12 orang pekerja dalam 10 hari. Berapa hari yang dibutuhkan jika pekerjaan tersebut dikerjakan oleh 15 orang pekerja?",
        "option_a": "6 hari",
        "option_b": "7 hari",
        "option_c": "8 hari",
        "option_d": "9 hari",
        "option_e": "10 hari",
        "correct_answer": "C",
        "explanation": "Perbandingan berbalik nilai: (12 * 10) / 15 = 120 / 15 = 8 hari."
    },
    {
        "code": "PEN-024",
        "category": "Penalaran Numerik",
        "level": "Mudah",
        "question": "Sebuah barang dibeli dengan modal Rp200.000 kemudian dijual kembali dengan keuntungan 25%. Berapakah harga jual barang tersebut?",
        "option_a": "Rp225.000",
        "option_b": "Rp240.000",
        "option_c": "Rp250.000",
        "option_d": "Rp260.000",
        "option_e": "Rp275.000",
        "correct_answer": "C",
        "explanation": "Untung = 25% * 200.000 = Rp50.000. Harga jual = 200.000 + 50.000 = Rp250.000."
    },
    {
        "code": "PEN-025",
        "category": "Penalaran Numerik",
        "level": "Mudah",
        "question": "Berapakah nilai dari: 15% dari 400 ditambah 25% dari 160?",
        "option_a": "80",
        "option_b": "90",
        "option_c": "100",
        "option_d": "110",
        "option_e": "120",
        "correct_answer": "C",
        "explanation": "(15% * 400) + (25% * 160) = 60 + 40 = 100."
    },
    {
        "code": "PEN-026",
        "category": "Penalaran Numerik",
        "level": "Sedang",
        "question": "Jika diketahui nilai x = 3 dan y = 5, berapakah nilai dari operasi aljabar 2x² + 3xy - y²?",
        "option_a": "32",
        "option_b": "35",
        "option_c": "38",
        "option_d": "40",
        "option_e": "45",
        "correct_answer": "C",
        "explanation": "2(3)² + 3(3)(5) - (5)² = 2(9) + 45 - 25 = 18 + 20 = 38."
    },
    {
        "code": "PEN-027",
        "category": "Penalaran Numerik",
        "level": "Sedang",
        "question": "Tentukan kelanjutan dari deret bilangan berselang-seling berikut: 4, 18, 8, 15, 12, 12, 16, ...?",
        "option_a": "9",
        "option_b": "10",
        "option_c": "11",
        "option_d": "14",
        "option_e": "20",
        "correct_answer": "A",
        "explanation": "Larik 1: 4, 8, 12, 16 (+4). Larik 2: 18, 15, 12, 9 (-3). Angka berikutnya adalah 9."
    },
    {
        "code": "PEN-028",
        "category": "Penalaran Numerik",
        "level": "Sedang",
        "question": "Nilai rata-rata ulangan 4 orang staf adalah 75. Jika nilai seorang staf baru dimasukkan, rata-ratanya meningkat menjadi 78. Berapakah nilai staf baru tersebut?",
        "option_a": "85",
        "option_b": "88",
        "option_c": "90",
        "option_d": "92",
        "option_e": "95",
        "correct_answer": "C",
        "explanation": "Total 5 orang = 5 * 78 = 390. Total 4 orang = 4 * 75 = 300. Nilai baru = 390 - 300 = 90."
    },
    {
        "code": "PEN-029",
        "category": "Penalaran Numerik",
        "level": "Sedang",
        "question": "Sebuah kendaraan operasional menempuh jarak 180 km dengan menghabiskan 15 liter bensin. Berapa kilometer jarak yang dapat ditempuh jika tangki diisi 22 liter bensin?",
        "option_a": "240 km",
        "option_b": "254 km",
        "option_c": "264 km",
        "option_d": "270 km",
        "option_e": "280 km",
        "correct_answer": "C",
        "explanation": "Efisiensi = 180 / 15 = 12 km/liter. Jarak tempuh = 22 * 12 = 264 km."
    },
    {
        "code": "PEN-030",
        "category": "Penalaran Numerik",
        "level": "Sedang",
        "question": "Sebuah toko elektronik memberikan diskon bertingkat 20% kemudian tambahan 10% untuk sebuah perangkat seharga Rp500.000. Berapakah harga akhir yang harus dibayar?",
        "option_a": "Rp350.000",
        "option_b": "Rp360.000",
        "option_c": "Rp370.000",
        "option_d": "Rp380.000",
        "option_e": "Rp400.000",
        "correct_answer": "B",
        "explanation": "Setelah diskon 20%: 500.000 * 0.8 = Rp400.000. Setelah diskon 10%: 400.000 * 0.9 = Rp360.000."
    }
]

# =====================================================================
# DATASET SOAL BUTA WARNA (20 PELAT ISHIHARA ANGKA 0-9)
# =====================================================================
# Target angka untuk 20 pelat
ISHIHARA_TARGETS = [8, 5, 2, 6, 3, 7, 9, 4, 1, 0, 6, 8, 5, 3, 7, 2, 9, 4, 1, 0]


def run_seeder():
    print("[1/5] Menghubungkan ke MySQL XAMPP...")
    conn = get_connection()
    cursor = conn.cursor()

    try:
        # 1. Pastikan kolom image_url ada di tabel questions & dimension_scores di test_results
        print("[2/5] Memeriksa & Menjalankan ALTER TABLE kolom baru...")
        cursor.execute("""
            SELECT COUNT(*) AS cnt 
            FROM information_schema.COLUMNS 
            WHERE TABLE_SCHEMA = %s AND TABLE_NAME = 'questions' AND COLUMN_NAME = 'image_url'
        """, (DB_NAME,))
        col_exists = cursor.fetchone()['cnt'] > 0

        if not col_exists:
            cursor.execute("ALTER TABLE questions ADD COLUMN image_url VARCHAR(255) NULL AFTER question;")
            print("  -> Kolom image_url berhasil ditambahkan ke tabel questions.")
        else:
            print("  -> Kolom image_url sudah ada.")

        cursor.execute("""
            SELECT COUNT(*) AS cnt 
            FROM information_schema.COLUMNS 
            WHERE TABLE_SCHEMA = %s AND TABLE_NAME = 'test_results' AND COLUMN_NAME = 'dimension_scores'
        """, (DB_NAME,))
        dim_exists = cursor.fetchone()['cnt'] > 0

        if not dim_exists:
            cursor.execute("ALTER TABLE test_results ADD COLUMN dimension_scores TEXT NULL AFTER status;")
            print("  -> Kolom dimension_scores berhasil ditambahkan ke tabel test_results.")
        else:
            print("  -> Kolom dimension_scores sudah ada.")

        now = datetime.utcnow()

        # 2. Insert 3 Master Tes ke tabel tests
        print("[3/5] Memperbarui 3 Master Tes di tabel tests...")
        master_tests = [
            {
                "id": "TEST-PSI",
                "name": "Tes Psikotes",
                "category_name": "Psikotes",
                "question_count": 50,
                "duration": 30,
                "status": "active",
                "random_question": 1,
                "random_option": 0,
                "passing_score": 0,
                "description": "Tes Psikotes kepribadian Big Five (50 pernyataan skala Likert)."
            },
            {
                "id": "TEST-PEN",
                "name": "Tes Penalaran",
                "category_name": "Penalaran",
                "question_count": 30,
                "duration": 45,
                "status": "active",
                "random_question": 1,
                "random_option": 1,
                "passing_score": 70,
                "description": "Tes Penalaran Logika, Verbal, dan Numerik (30 soal pilihan ganda)."
            },
            {
                "id": "TEST-BW",
                "name": "Tes Buta Warna",
                "category_name": "Kesehatan",
                "question_count": 14,
                "duration": 15,
                "status": "active",
                "random_question": 1,
                "random_option": 1,
                "passing_score": 80,
                "description": "Tes Buta Warna Pelat Ishihara (angka 0-9 resolusi tinggi)."
            }
        ]

        for t in master_tests:
            cursor.execute("""
                INSERT INTO tests (id, name, category_name, question_count, duration, status, random_question, random_option, passing_score, description, created_at, updated_at)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                ON DUPLICATE KEY UPDATE
                    name = VALUES(name),
                    category_name = VALUES(category_name),
                    question_count = VALUES(question_count),
                    duration = VALUES(duration),
                    status = VALUES(status),
                    random_question = VALUES(random_question),
                    random_option = VALUES(random_option),
                    passing_score = VALUES(passing_score),
                    description = VALUES(description),
                    updated_at = VALUES(updated_at)
            """, (
                t["id"], t["name"], t["category_name"], t["question_count"], t["duration"],
                t["status"], t["random_question"], t["random_option"], t["passing_score"],
                t["description"], now, now
            ))
        print("  -> 3 Master Tes berhasil disimpan.")

        # Hapus soal lama untuk ketiga test tersebut agar tidak terjadi duplikasi
        cursor.execute("DELETE FROM questions WHERE test_id IN ('TEST-PSI', 'TEST-PEN', 'TEST-BW')")

        # 3. Insert Soal TEST-PSI (50 Soal Big Five)
        print("[4/5] Memasukkan 50 Soal Psikotes Big Five (TEST-PSI)...")
        for i, statement in enumerate(BIG_FIVE_STATEMENTS):
            code = f"PSI-{(i + 1):03d}"
            if i < 10:
                psi_category = "Extraversion"
            elif i < 20:
                psi_category = "Agreeableness"
            elif i < 30:
                psi_category = "Conscientiousness"
            elif i < 40:
                psi_category = "Emotional Stability"
            else:
                psi_category = "Openness to Experience"

            cursor.execute("""
                INSERT INTO questions (
                    question_code, test_id, category, level, question, image_url,
                    option_a, option_b, option_c, option_d, option_e,
                    correct_answer, explanation, status, created_at, updated_at
                ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """, (
                code,
                "TEST-PSI",
                psi_category,
                "Sedang",
                statement,
                None,
                "Sangat Tidak Setuju",
                "Tidak Setuju",
                "Netral / Ragu-ragu",
                "Setuju",
                "Sangat Setuju",
                "E",
                f"Skala penilaian kepribadian Big Five - Dimensi {psi_category}.",
                "Aktif",
                now,
                now
            ))
        print("  -> 50 Soal Psikotes berhasil dimasukkan.")

        # 4. Insert Soal TEST-PEN (30 Soal Penalaran)
        print("[5/5] Memasukkan 30 Soal Penalaran (TEST-PEN)...")
        for q in REASONING_QUESTIONS:
            cursor.execute("""
                INSERT INTO questions (
                    question_code, test_id, category, level, question, image_url,
                    option_a, option_b, option_c, option_d, option_e,
                    correct_answer, explanation, status, created_at, updated_at
                ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """, (
                q["code"],
                "TEST-PEN",
                q["category"],
                q["level"],
                q["question"],
                None,
                q["option_a"],
                q["option_b"],
                q["option_c"],
                q["option_d"],
                q["option_e"],
                q["correct_answer"],
                q["explanation"],
                "Aktif",
                now,
                now
            ))
        print("  -> 30 Soal Penalaran berhasil dimasukkan.")

        # 5. Generate Gambar & Insert Soal TEST-BW (20 Soal Buta Warna)
        print("[*] Menghasilkan 20 Pelat Gambar Ishihara dan Memasukkan ke Database...")
        for i, target_num in enumerate(ISHIHARA_TARGETS):
            filename = f"ishihara_plate_{i + 1}.png"
            image_url = generate_ishihara_plate(target_num, filename, palette_mode=i % 4)

            # Opsi: 1 angka benar + 3 angka salah acak
            distractors = [d for d in range(10) if d != target_num]
            random.shuffle(distractors)
            wrong_choices = distractors[:3]

            choices = [str(target_num)] + [str(w) for w in wrong_choices]
            random.shuffle(choices)

            # Cari letak jawaban benar di pilihan A-D
            correct_idx = choices.index(str(target_num))
            correct_letter = chr(ord('A') + correct_idx)

            code = f"BW-{(i + 1):03d}"
            cursor.execute("""
                INSERT INTO questions (
                    question_code, test_id, category, level, question, image_url,
                    option_a, option_b, option_c, option_d, option_e,
                    correct_answer, explanation, status, created_at, updated_at
                ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """, (
                code,
                "TEST-BW",
                "Kesehatan",
                "Sedang",
                "Perhatikan pelat warna lingkaran Ishihara di atas. Angka berapakah yang dapat Anda lihat dengan jelas?",
                image_url,
                choices[0],
                choices[1],
                choices[2],
                choices[3],
                "Tidak terlihat angka",
                correct_letter,
                f"Angka yang tertera pada pelat Ishihara nomor {i + 1} adalah {target_num}.",
                "Aktif",
                now,
                now
            ))

        print("  -> 20 Soal Buta Warna & Gambar Ishihara berhasil dihasilkan.")

        conn.commit()
        print("\n[SUKSES] Seluruh dataset berhasil di-setup ke database MySQL XAMPP!")

    except Exception as e:
        conn.rollback()
        print(f"[ERROR] Terjadi kesalahan saat seeder berjalan: {e}")
        raise e
    finally:
        cursor.close()
        conn.close()

if __name__ == '__main__':
    run_seeder()

