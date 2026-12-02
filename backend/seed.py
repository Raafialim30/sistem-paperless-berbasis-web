from datetime import datetime
from models import db, Admin, ScoreCategory, SystemSetting, AuditLog, Participant, Test

def seed_database():
    """
    Inisialisasi data awal dasar (Pengaturan Sistem, Akun Admin, Kategori Nilai, dan Akun Pelamar Dummy).
    """
    # 1. System Settings
    if not SystemSetting.query.first():
        setting = SystemSetting(
            id=1,
            company_name="Sistem Seleksi Paperless Pelamar",
            logo_url="",
            two_factor=False,
            min_password_length=True,
            combination_password=True,
            rotation_password=False,
            timezone="Asia/Jakarta (WIB)",
            date_format="DD/MM/YYYY"
        )
        db.session.add(setting)

    # 2. Admins (Dummy Super Admin & Admin - selalu dipastikan tersedia di backend/DB)
    dummy_admins = [
        {
            "name": "Super Admin Utama",
            "email": "superadmin@paperless.id",
            "password": "admin123",
            "role": "Super Admin",
            "phone": "081234567890",
        },
        {
            "name": "Admin HRD Seleksi",
            "email": "admin@paperless.id",
            "password": "admin123",
            "role": "Admin",
            "phone": "081234567891",
        },
    ]

    for adm_data in dummy_admins:
        existing_adm = Admin.query.filter_by(email=adm_data["email"]).first()
        if not existing_adm:
            new_adm = Admin(
                name=adm_data["name"],
                email=adm_data["email"],
                role=adm_data["role"],
                status="Aktif",
                phone=adm_data["phone"],
            )
            new_adm.set_password(adm_data["password"])
            db.session.add(new_adm)
            print(f"[Database Seed] Akun dummy {adm_data['role']} '{adm_data['email']}' berhasil dibuat.")

    # 3. Score Categories Standar (A+, B, C, D)
    if not ScoreCategory.query.first():
        categories = [
            ScoreCategory(name="Sangat Baik", code="A+", min_score=90, max_score=100, status="Lulus"),
            ScoreCategory(name="Baik", code="B", min_score=75, max_score=89, status="Lulus"),
            ScoreCategory(name="Cukup", code="C", min_score=60, max_score=74, status="Lulus Bersyarat"),
            ScoreCategory(name="Kurang", code="D", min_score=0, max_score=59, status="Gagal"),
        ]
        db.session.add_all(categories)

    # 4. Akun Pelamar Dummy (Departemen Cutting)
    dummy_nik = "3201123456780001"
    existing_dummy = Participant.query.filter_by(nik=dummy_nik).first()
    if not existing_dummy:
        active_test = Test.query.filter(Test.status.in_(['active', 'Aktif'])).first() or Test.query.first()
        dummy_participant = Participant(
            nik=dummy_nik,
            name="Ahmad Pratama",
            email="pelamar@paperless.id",
            phone="081298765432",
            position="Departemen Cutting",
            education="SMA / SMK Sederajat",
            status="Belum Mulai",
            test_id=active_test.id if active_test else "TEST-PEN"
        )
        # Tidak diset password agar pelamar dummy bisa langsung masuk dengan NIK
        db.session.add(dummy_participant)
        print(f"[Database Seed] Akun pelamar dummy '{dummy_participant.name}' (NIK: {dummy_nik}) berhasil dibuat.")

    db.session.commit()

if __name__ == "__main__":
    from app import create_app
    app = create_app()
    with app.app_context():
        db.create_all()
        seed_database()
