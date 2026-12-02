import os
from dotenv import load_dotenv

# Load .env file from backend directory if present
basedir = os.path.abspath(os.path.dirname(__file__))
load_dotenv(os.path.join(basedir, '.env'))

def _normalize_db_url(url):
    if url and url.startswith('postgres://'):
        return url.replace('postgres://', 'postgresql://', 1)
    return url

class Config:
    SECRET_KEY = os.getenv('SECRET_KEY', 'paperless-secret-key-2026-secure')

    # Koneksi default ke XAMPP MySQL (user: root, password: kosong, database: paperless_db)
    # Di production, set DATABASE_URL ke MySQL Cloud / PostgreSQL / SQLite
    SQLALCHEMY_DATABASE_URI = _normalize_db_url(
        os.getenv(
            'DATABASE_URL',
            'mysql+pymysql://root:@localhost:3306/paperless_db?charset=utf8mb4'
        )
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # Daftar domain Frontend yang diizinkan CORS (pisahkan dengan koma, atau '*' untuk semua)
    CORS_ORIGINS = os.getenv('CORS_ORIGINS', '*')

    # Konfigurasi koneksi DB agar stabil dan tidak drop saat idle
    SQLALCHEMY_ENGINE_OPTIONS = {
        'pool_recycle': 280,
        'pool_pre_ping': True,
    }

    # Uploads directory
    UPLOAD_FOLDER = os.path.join(os.path.dirname(basedir), 'uploads')
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB max upload
