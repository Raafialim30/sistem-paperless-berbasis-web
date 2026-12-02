import os
import sys

# Test using FastAPI TestClient
from fastapi.testclient import TestClient

# Add backend to path
sys.path.insert(0, os.path.abspath("backend"))
from main import app

client = TestClient(app)

print("=== PENGUJIAN ENDPOINT API FASTAPI ===")

# 1. Test Root
res = client.get("/")
assert res.status_code == 200
print("[OK] GET / ->", res.json())

# 2. Test Submit Tes 1 (Jawaban Sempurna = 100 Poin)
payload_tes1 = {
    "tanggal": "27/11/2026",
    "nama": "Ahmad Pratama",
    "pabrik": "Stella Cutting",
    "jawaban_bagian1": {
        "soal1": "25",
        "soal2": "12",
        "soal3": "3",
        "soal4_a": "4",
        "soal4_b": "5"
    },
    "jawaban_bagian2": {
        "mobil": "car",
        "apel": "apple",
        "pisang": "banana",
        "buku": "book",
        "ayah": "father",
        "ibu": "mother"
    },
    "jawaban_bagian3": {
        "soal1": "17",
        "soal2": "13",
        "soal3": "6",
        "soal4": "4",
        "soal5": "24"
    }
}

res1 = client.post("/api/submit-tes1", json=payload_tes1)
assert res1.status_code == 200, res1.text
data1 = res1.json()
print(f"[OK] POST /api/submit-tes1 -> Peserta ID: {data1['peserta_id']}, Skor Tes 1: {data1['skor_tes1']}/100")
assert data1["skor_tes1"] == 100.0, f"Expected 100.0, got {data1['skor_tes1']}"
peserta_id = data1["peserta_id"]

# 3. Test Submit Tes 2 (36 Soal: 32 benar x 2.5 = 80, 4 benar x 5 = 20 -> Total 100 Poin => LULUS)
from main import kunci_tes2
jawaban_tes2_perfect = {str(k): v for k, v in kunci_tes2.items()}

payload_tes2 = {
    "peserta_id": peserta_id,
    "nama": "Ahmad Pratama",
    "tanggal": "27/11/2026",
    "pabrik": "Stella Cutting",
    "jawaban": jawaban_tes2_perfect
}

res2 = client.post("/api/submit-tes2", json=payload_tes2)
assert res2.status_code == 200, res2.text
data2 = res2.json()
print(f"[OK] POST /api/submit-tes2 -> Skor Tes 2: {data2['skor_tes2']}, Status: {data2['status_tes2']}")
assert data2["skor_tes2"] == 100.0, f"Expected 100.0, got {data2['skor_tes2']}"
assert data2["status_tes2"] == "LULUS"

# 4. Test Submit Tes 2 Peserta Gagal (Semua Salah -> Skor Negatif -> TIDAK LULUS)
payload_tes2_fail = {
    "nama": "Budi Santoso",
    "tanggal": "27/11/2026",
    "pabrik": "Stella Cutting",
    "jawaban": {"1": "Z", "2": "Z", "3": "Z"}
}
res2_fail = client.post("/api/submit-tes2", json=payload_tes2_fail)
data2_fail = res2_fail.json()
print(f"[OK] POST /api/submit-tes2 (Gagal) -> Skor: {data2_fail['skor_tes2']}, Status: {data2_fail['status_tes2']}")
assert data2_fail["status_tes2"] == "TIDAK LULUS"

# 5. Test GET /api/peserta
res_peserta = client.get("/api/peserta")
assert res_peserta.status_code == 200
list_peserta = res_peserta.json()
print(f"[OK] GET /api/peserta -> Total {len(list_peserta)} rekap peserta ditemukan.")

# 6. Test GET /api/export-excel
res_excel = client.get("/api/export-excel")
assert res_excel.status_code == 200
excel_bytes = len(res_excel.content)
print(f"[OK] GET /api/export-excel -> Ukuran file Excel: {excel_bytes} bytes")
assert excel_bytes > 1000

print("=== SELURUH PENGUJIAN API BERHASIL 100% ===")
