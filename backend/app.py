import os
from urllib.parse import urlparse
from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
from config import Config
from models import db
from routes import register_routes
from seed import seed_database

def ensure_database_exists(db_uri):
    """
    Membuat database MySQL di server XAMPP secara otomatis jika belum ada.
    """
    if db_uri and (db_uri.startswith('mysql+') or db_uri.startswith('mysql://')):
        try:
            import pymysql

            clean_uri = db_uri.replace('mysql+pymysql://', 'mysql://')
            parsed = urlparse(clean_uri)
            db_name = parsed.path.lstrip('/')
            if '?' in db_name:
                db_name = db_name.split('?')[0]

            host = parsed.hostname or 'localhost'
            port = parsed.port or 3306
            user = parsed.username or 'root'
            password = parsed.password or ''

            conn = pymysql.connect(
                host=host,
                port=port,
                user=user,
                password=password,
                charset='utf8mb4'
            )
            with conn.cursor() as cursor:
                cursor.execute(f"CREATE DATABASE IF NOT EXISTS `{db_name}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;")
            conn.commit()
            conn.close()
            print(f"[XAMPP MySQL] Database '{db_name}' berhasil dipastikan tersedia.")
        except Exception as e:
            print(f"[XAMPP MySQL Info] Catatan koneksi database: {e}")

def create_app(config_class=Config):
    basedir = os.path.abspath(os.path.dirname(__file__))
    static_folder = os.path.join(basedir, 'static')
    os.makedirs(os.path.join(static_folder, 'ishihara'), exist_ok=True)
    os.makedirs(os.path.join(static_folder, 'penalaran'), exist_ok=True)

    app = Flask(__name__, static_folder=static_folder, static_url_path='/static')
    app.config.from_object(config_class)

    # Enable CORS for React frontend (development & production domains via CORS_ORIGINS)
    raw_origins = app.config.get('CORS_ORIGINS', '*')
    if raw_origins == '*':
        allowed_origins = '*'
    else:
        allowed_origins = [o.strip() for o in raw_origins.split(',') if o.strip()]

    CORS(app, resources={
        r"/*": {
            "origins": allowed_origins,
            "methods": ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
            "allow_headers": ["Content-Type", "Authorization", "X-Admin-Id"]
        }
    })

    # Pastikan database ada di MySQL XAMPP
    ensure_database_exists(app.config.get('SQLALCHEMY_DATABASE_URI'))

    # Initialize Database
    db.init_app(app)

    # Register API Blueprints
    register_routes(app)

    @app.route('/static/ishihara/<path:filename>', methods=['GET'])
    def serve_ishihara(filename):
        """Buka akses publik langsung ke folder static/ishihara"""
        ishihara_dir = os.path.join(app.static_folder, 'ishihara')
        return send_from_directory(ishihara_dir, filename)

    @app.route('/static/penalaran/<path:filename>', methods=['GET'])
    def serve_penalaran(filename):
        """Buka akses publik langsung ke folder static/penalaran"""
        penalaran_dir = os.path.join(app.static_folder, 'penalaran')
        return send_from_directory(penalaran_dir, filename)

    @app.route('/api/health', methods=['GET'])
    def health_check():
        return jsonify({
            'status': 'healthy',
            'message': 'API Sistem Paperless Seleksi Pelamar Berjalan Baik'
        }), 200

    # Initialize tables and seed default data
    with app.app_context():
        # Ensure uploads folder exists
        os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
        try:
            db.create_all()
            seed_database()

            # Pastikan kolom dimension_scores & password_hash ada (khusus MySQL legacy schema)
            try:
                if db.engine.dialect.name == 'mysql':
                    from sqlalchemy import text
                    with db.engine.connect() as conn:
                        col_check = conn.execute(text(
                            "SELECT COUNT(*) FROM information_schema.COLUMNS "
                            "WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'test_results' AND COLUMN_NAME = 'dimension_scores'"
                        )).scalar()
                        if not col_check:
                            conn.execute(text("ALTER TABLE test_results ADD COLUMN dimension_scores TEXT NULL AFTER status;"))
                            conn.commit()
                            print("[Database] Kolom dimension_scores berhasil ditambahkan ke test_results.")

                        # Pastikan kolom password_hash ada di tabel participants
                        pwd_check = conn.execute(text(
                            "SELECT COUNT(*) FROM information_schema.COLUMNS "
                            "WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'participants' AND COLUMN_NAME = 'password_hash'"
                        )).scalar()
                        if not pwd_check:
                            conn.execute(text("ALTER TABLE participants ADD COLUMN password_hash VARCHAR(255) NULL AFTER education;"))
                            conn.commit()
                            print("[Database] Kolom password_hash berhasil ditambahkan ke participants.")
            except Exception as e_col:
                print(f"[Database Migration Warning] Schema check: {e_col}")

            # Sinkronisasi pemetaan 5 dimensi Big Five untuk soal TEST-PSI di tabel questions
            try:
                from models import Question, Participant
                psi_questions = Question.query.filter_by(test_id='TEST-PSI').order_by(Question.id.asc()).all()
                if psi_questions:
                    changed = False
                    for idx, q in enumerate(psi_questions):
                        # 1-10: Extraversion, 11-20: Agreeableness, 21-30: Conscientiousness,
                        # 31-40: Emotional Stability, 41-50: Openness to Experience
                        if idx < 10:
                            dim = 'Extraversion'
                        elif idx < 20:
                            dim = 'Agreeableness'
                        elif idx < 30:
                            dim = 'Conscientiousness'
                        elif idx < 40:
                            dim = 'Emotional Stability'
                        else:
                            dim = 'Openness to Experience'
                        if q.category != dim:
                            q.category = dim
                            changed = True
                    if changed:
                        db.session.commit()
                        print("[Database] Kategori 50 soal TEST-PSI Big Five berhasil disinkronkan ke 5 dimensi.")
            except Exception as e_psi:
                print(f"[Database Sync Warning] Kategori TEST-PSI: {e_psi}")

        except Exception as e:
            print(f"[Database Error] Gagal membuat tabel atau seeding: {e}")
            print("Pastikan modul MySQL di XAMPP Control Panel sudah di-Start.")

    return app

if __name__ == '__main__':
    app = create_app()
    port = int(os.environ.get('PORT', 5000))
    debug_mode = os.environ.get('FLASK_DEBUG', '0') == '1'
    print(f"Server Backend Flask berjalan di http://localhost:{port} (debug={debug_mode})")
    app.run(host='0.0.0.0', port=port, debug=debug_mode)
