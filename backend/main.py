import os
import io
from datetime import datetime
from typing import Dict, Any, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from pydantic import BaseModel
import pandas as pd
from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session

# ==========================================
# 1. DATABASE SETUP (SQLite)
# ==========================================
DB_FILE = os.path.join(os.path.dirname(__file__), "ujian_seleksi.db")
DATABASE_URL = f"sqlite:///{DB_FILE}"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class Peserta(Base):
    __tablename__ = "peserta"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    tanggal = Column(String(50), nullable=True)
    nama = Column(String(100), nullable=False)
    pabrik = Column(String(100), nullable=True)
    skor_tes1 = Column(Float, default=0.0)
    skor_tes2 = Column(Float, default=0.0)
    status_tes2 = Column(String(50), default="BELUM TES")
    created_at = Column(DateTime, default=datetime.now)

Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ==========================================
# 2. FASTAPI APP INITIALIZATION
# ==========================================
app = FastAPI(title="Sistem Paperless Rekrutmen Karyawan (Departemen Cutting)")

_raw_cors = os.getenv("CORS_ORIGINS", "*").strip()
if _raw_cors == "*":
    _cors_origins = ["*"]
    _allow_credentials = False
else:
    _cors_origins = [o.strip() for o in _raw_cors.split(",") if o.strip()]
    _allow_credentials = True

app.add_middleware(
    CORSMiddleware,
    allow_origins=_cors_origins,
    allow_credentials=_allow_credentials,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Kunci Jawaban Resmi 36 Soal Tes Penalaran (Matriks Pola)
# Soal 1-32 bobot +2.5, Soal 33-36 bobot +5.0
kunci_tes2: Dict[int, str] = {
    1: "C",  2: "A",  3: "B",  4: "D",  5: "B",  6: "C",
    7: "A",  8: "D",  9: "C", 10: "B", 11: "A", 12: "C",
    13: "D", 14: "A", 15: "B", 16: "C", 17: "D", 18: "B",
    19: "A", 20: "C", 21: "D", 22: "B", 23: "C", 24: "A",
    25: "D", 26: "B", 27: "A", 28: "C", 29: "D", 30: "B",
    31: "A", 32: "C", 33: "D", 34: "B", 35: "C", 36: "A"
}

# ==========================================
# 3. PYDANTIC SCHEMAS
# ==========================================
class SubmitTes1Request(BaseModel):
    tanggal: Optional[str] = ""
    nama: str
    pabrik: Optional[str] = ""
    jawaban_bagian1: Dict[str, Any]
    jawaban_bagian2: Dict[str, str]
    jawaban_bagian3: Dict[str, Any]

class SubmitTes2Request(BaseModel):
    peserta_id: Optional[int] = None
    nama: Optional[str] = ""
    tanggal: Optional[str] = ""
    pabrik: Optional[str] = ""
    jawaban: Dict[str, str] # { "1": "A", "2": "C", ... }

# ==========================================
# 4. API ENDPOINTS
# ==========================================

@app.get("/")
def root():
    return {
        "status": "online",
        "app": "Sistem Paperless Rekrutmen Karyawan (Departemen Cutting) API",
        "version": "1.0.0"
    }

@app.post("/api/submit-tes1")
def submit_tes1(payload: SubmitTes1Request):
    """
    Menilai Lembar 1 (total 100 poin):
    - Bagian I (4 soal @ 5 poin = 20 poin): 15+10=25, 20-8=12, 9÷3=3, dan (a)*(b)=20
    - Bagian II Terjemahan Mandarin-Inggris (6 soal @ 5 poin = 30 poin)
    - Bagian III Soal cerita hitungan (5 soal @ 10 poin = 50 poin): 17, 13, 6, 4, 24
    """
    skor_b1 = 0.0
    skor_b2 = 0.0
    skor_b3 = 0.0

    detail_eval = {
        "bagian1": {},
        "bagian2": {},
        "bagian3": {}
    }

    # --- Bagian I (Hitungan Dasar) ---
    b1 = payload.jawaban_bagian1 or {}
    
    # 1. 15+10 = 25
    try:
        ans1 = int(str(b1.get("soal1", "")).strip())
        is_ok = (ans1 == 25)
    except:
        is_ok = False
    detail_eval["bagian1"]["15+10"] = is_ok
    if is_ok: skor_b1 += 5.0

    # 2. 20-8 = 12
    try:
        ans2 = int(str(b1.get("soal2", "")).strip())
        is_ok = (ans2 == 12)
    except:
        is_ok = False
    detail_eval["bagian1"]["20-8"] = is_ok
    if is_ok: skor_b1 += 5.0

    # 3. 9÷3 = 3
    try:
        ans3 = int(str(b1.get("soal3", "")).strip())
        is_ok = (ans3 == 3)
    except:
        is_ok = False
    detail_eval["bagian1"]["9/3"] = is_ok
    if is_ok: skor_b1 += 5.0

    # 4. (a) * (b) = 20 (valid jika hasil kali bernilai 20)
    try:
        a = float(str(b1.get("soal4_a", "")).strip())
        b = float(str(b1.get("soal4_b", "")).strip())
        is_ok = (abs(a * b - 20.0) < 1e-4)
    except:
        is_ok = False
    detail_eval["bagian1"]["a*b=20"] = is_ok
    if is_ok: skor_b1 += 5.0

    # --- Bagian II (Terjemahan Mandarin -> Inggris) ---
    b2 = payload.jawaban_bagian2 or {}
    
    # 1. 汽车 Mobil -> car
    c_car = str(b2.get("mobil", "")).strip().lower() == "car"
    detail_eval["bagian2"]["mobil"] = c_car
    if c_car: skor_b2 += 5.0

    # 2. 苹果 Apel -> apple
    c_apple = str(b2.get("apel", "")).strip().lower() == "apple"
    detail_eval["bagian2"]["apel"] = c_apple
    if c_apple: skor_b2 += 5.0

    # 3. 香蕉 Pisang -> banana
    c_banana = str(b2.get("pisang", "")).strip().lower() == "banana"
    detail_eval["bagian2"]["pisang"] = c_banana
    if c_banana: skor_b2 += 5.0

    # 4. 书本 Buku -> book / books
    c_book = str(b2.get("buku", "")).strip().lower() in ["book", "books"]
    detail_eval["bagian2"]["buku"] = c_book
    if c_book: skor_b2 += 5.0

    # 5. 爸爸 Ayah -> father / dad
    c_dad = str(b2.get("ayah", "")).strip().lower() in ["father", "dad"]
    detail_eval["bagian2"]["ayah"] = c_dad
    if c_dad: skor_b2 += 5.0

    # 6. 妈妈 Ibu -> mother / mom
    c_mom = str(b2.get("ibu", "")).strip().lower() in ["mother", "mom"]
    detail_eval["bagian2"]["ibu"] = c_mom
    if c_mom: skor_b2 += 5.0

    # --- Bagian III (Soal Cerita Hitungan) ---
    b3 = payload.jawaban_bagian3 or {}
    kunci_b3 = {
        "soal1": 17, # 20 - 3 = 17
        "soal2": 13, # 8 + 5 = 13
        "soal3": 6,  # 18 / 3 = 6
        "soal4": 4,  # 12 / 3 = 4
        "soal5": 24  # 8 * 3 = 24
    }

    for sk, kv in kunci_b3.items():
        try:
            val = float(str(b3.get(sk, "")).strip())
            is_ok = (abs(val - float(kv)) < 1e-4)
        except:
            is_ok = False
        detail_eval["bagian3"][sk] = is_ok
        if is_ok: skor_b3 += 10.0

    total_skor_tes1 = skor_b1 + skor_b2 + skor_b3

    # Simpan ke SQLite
    db: Session = SessionLocal()
    try:
        peserta = Peserta(
            tanggal=payload.tanggal or datetime.now().strftime("%d/%m/%Y"),
            nama=payload.nama.strip(),
            pabrik=payload.pabrik.strip() or "Stella Cutting",
            skor_tes1=total_skor_tes1,
            skor_tes2=0.0,
            status_tes2="BELUM SELESAI"
        )
        db.add(peserta)
        db.commit()
        db.refresh(peserta)
        peserta_id = peserta.id
    finally:
        db.close()

    return {
        "message": "Tes Dasar berhasil dinilai dan disimpan.",
        "peserta_id": peserta_id,
        "nama": payload.nama,
        "skor_tes1": total_skor_tes1,
        "rincian": {
            "skor_bagian1": skor_b1,
            "skor_bagian2": skor_b2,
            "skor_bagian3": skor_b3,
            "detail": detail_eval
        }
    }


@app.post("/api/submit-tes2")
def submit_tes2(payload: SubmitTes2Request):
    """
    Menilai 36 soal Tes Penalaran dengan dictionary kunci_tes2 (1 s/d 36):
    - Benar no 1–32: +2.5 poin
    - Benar no 33–36: +5.0 poin
    - Salah: -2.5 poin
    - Kosong: 0 poin
    - Status "LULUS" jika skor >= 80, selain itu "TIDAK LULUS"
    """
    jawaban_user = payload.jawaban or {}
    total_skor = 0.0
    benar_count = 0
    salah_count = 0
    kosong_count = 0

    detail_soal = {}

    for q_num in range(1, 37):
        kunci = kunci_tes2.get(q_num, "").upper()
        user_ans = str(jawaban_user.get(str(q_num), "")).strip().upper()
        bobot_benar = 5.0 if q_num >= 33 else 2.5

        if not user_ans:
            kosong_count += 1
            poin = 0.0
            status_jawaban = "KOSONG"
        elif user_ans == kunci:
            benar_count += 1
            poin = bobot_benar
            status_jawaban = "BENAR"
        else:
            salah_count += 1
            poin = -2.5
            status_jawaban = "SALAH"

        total_skor += poin
        detail_soal[q_num] = {
            "jawaban_user": user_ans or "-",
            "kunci": kunci,
            "status": status_jawaban,
            "poin": poin
        }

    status_kelulusan = "LULUS" if total_skor >= 80.0 else "TIDAK LULUS"

    db: Session = SessionLocal()
    try:
        peserta = None
        if payload.peserta_id:
            peserta = db.query(Peserta).filter(Peserta.id == payload.peserta_id).first()

        if not peserta:
            # Jika peserta_id belum ada, buat baru
            peserta = Peserta(
                tanggal=payload.tanggal or datetime.now().strftime("%d/%m/%Y"),
                nama=(payload.nama or "Peserta Ujian").strip(),
                pabrik=(payload.pabrik or "Stella Cutting").strip(),
                skor_tes1=0.0,
                skor_tes2=total_skor,
                status_tes2=status_kelulusan
            )
            db.add(peserta)
        else:
            peserta.skor_tes2 = total_skor
            peserta.status_tes2 = status_kelulusan
            if payload.nama: peserta.nama = payload.nama.strip()
            if payload.pabrik: peserta.pabrik = payload.pabrik.strip()
            if payload.tanggal: peserta.tanggal = payload.tanggal.strip()

        db.commit()
        db.refresh(peserta)
        saved_id = peserta.id
        saved_nama = peserta.nama
        saved_skor1 = peserta.skor_tes1
    finally:
        db.close()

    return {
        "message": "Tes Penalaran berhasil dinilai.",
        "peserta_id": saved_id,
        "nama": saved_nama,
        "skor_tes1": saved_skor1,
        "skor_tes2": total_skor,
        "status_tes2": status_kelulusan,
        "ringkasan": {
            "total_soal": 36,
            "benar": benar_count,
            "salah": salah_count,
            "kosong": kosong_count,
            "passing_grade": 80.0
        },
        "detail_soal": detail_soal
    }


@app.get("/api/peserta")
def get_peserta():
    """Mengambil seluruh data rekap peserta terbaru"""
    db: Session = SessionLocal()
    try:
        records = db.query(Peserta).order_by(Peserta.id.desc()).all()
        return [
            {
                "id": p.id,
                "tanggal": p.tanggal or "-",
                "nama": p.nama,
                "pabrik": p.pabrik or "-",
                "skor_tes1": p.skor_tes1,
                "skor_tes2": p.skor_tes2,
                "status_tes2": p.status_tes2,
                "waktu": p.created_at.strftime("%d/%m/%Y %H:%M") if p.created_at else "-"
            }
            for p in records
        ]
    finally:
        db.close()


@app.get("/api/export-excel")
def export_excel():
    """Menghasilkan dan mengunduh file Rekap_Seleksi_Karyawan.xlsx"""
    db: Session = SessionLocal()
    try:
        records = db.query(Peserta).order_by(Peserta.id.asc()).all()
        data = []
        for idx, p in enumerate(records, start=1):
            data.append({
                "No": idx,
                "Tanggal": p.tanggal or "-",
                "Nama Pelamar": p.nama,
                "Pabrik / Departemen": p.pabrik or "-",
                "Skor Tes 1 (Dasar)": p.skor_tes1,
                "Skor Tes 2 (Penalaran)": p.skor_tes2,
                "Status Kelulusan Tes 2": p.status_tes2,
                "Waktu Submit": p.created_at.strftime("%d/%m/%Y %H:%M") if p.created_at else "-"
            })

        df = pd.DataFrame(data)
        if df.empty:
            df = pd.DataFrame(columns=[
                "No", "Tanggal", "Nama Pelamar", "Pabrik / Departemen",
                "Skor Tes 1 (Dasar)", "Skor Tes 2 (Penalaran)",
                "Status Kelulusan Tes 2", "Waktu Submit"
            ])

        output = io.BytesIO()
        with pd.ExcelWriter(output, engine="openpyxl") as writer:
            df.to_excel(writer, index=False, sheet_name="Rekap Seleksi")
            # Styling autofit kolom
            workbook = writer.book
            worksheet = writer.sheets["Rekap Seleksi"]
            for col in worksheet.columns:
                max_len = max(len(str(cell.value or '')) for cell in col)
                col_letter = col[0].column_letter
                worksheet.column_dimensions[col_letter].width = max(max_len + 4, 12)

        output.seek(0)
        headers = {
            "Content-Disposition": "attachment; filename=Rekap_Seleksi_Karyawan.xlsx"
        }
        return Response(
            content=output.getvalue(),
            media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            headers=headers
        )
    finally:
        db.close()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
