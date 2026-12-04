from datetime import datetime
import json
import os
from models import db, Admin, ScoreCategory, SystemSetting, AuditLog, Participant, Test, Question, TestResult, ParticipantAnswer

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

    # 5. Sinkronisasi Master Tes: Hanya TEST-BW (Tes Buta Warna) & TEST-PEN (36 soal gambar asli)
    extra_tests = Test.query.filter(~Test.id.in_(['TEST-PEN', 'TEST-BW'])).all()
    for et in extra_tests:
        q_ids = [q.id for q in Question.query.filter_by(test_id=et.id).all()]
        if q_ids:
            ParticipantAnswer.query.filter(ParticipantAnswer.question_id.in_(q_ids)).delete(synchronize_session=False)
        Question.query.filter_by(test_id=et.id).delete(synchronize_session=False)
        TestResult.query.filter_by(test_id=et.id).delete(synchronize_session=False)
        db.session.delete(et)

    # Pastikan TEST-PEN tersedia dengan 36 soal gambar asli dari penalaran_manifest.json
    pen_test = Test.query.get('TEST-PEN')
    if not pen_test:
        pen_test = Test(
            id='TEST-PEN',
            name='Tes Penalaran',
            category_name='Penalaran',
            question_count=36,
            duration=45,
            status='active',
            random_question=False,
            random_option=False,
            passing_score=80,
            description='Tes Penalaran Pola Gambar Asli (36 soal; nilai kelulusan 80 poin).'
        )
        db.session.add(pen_test)
    else:
        pen_test.name = 'Tes Penalaran'
        pen_test.category_name = 'Penalaran'
        pen_test.question_count = 36
        pen_test.passing_score = 80
        pen_test.random_question = False
        pen_test.random_option = False

    manifest_path = os.path.join(os.path.dirname(__file__), 'penalaran_manifest.json')
    if os.path.exists(manifest_path):
        existing_pen_qs = Question.query.filter_by(test_id='TEST-PEN').all()
        needs_pen_seed = (
            len(existing_pen_qs) != 36 or
            any('/static/penalaran/' not in (q.image_url or '') for q in existing_pen_qs)
        )
        if needs_pen_seed:
            old_q_ids = [q.id for q in existing_pen_qs]
            if old_q_ids:
                ParticipantAnswer.query.filter(ParticipantAnswer.question_id.in_(old_q_ids)).delete(synchronize_session=False)
            Question.query.filter_by(test_id='TEST-PEN').delete(synchronize_session=False)
            with open(manifest_path, 'r', encoding='utf-8') as mf:
                items = json.load(mf)
            for item in items:
                num = item['soal_num']
                poin_note = '5 poin' if num >= 33 else '2.5 poin'
                db.session.add(Question(
                    question_code=item['code'],
                    test_id='TEST-PEN',
                    category='Penalaran Pola',
                    level='Sulit' if num >= 33 else 'Sedang',
                    question=f"Soal No. {num} ({poin_note}): Perhatikan pola gambar pada kotak di atas. Manakah gambar yang paling tepat untuk melengkapi bagian yang kosong?",
                    image_url=item['image_url'],
                    option_a=item['option_a'],
                    option_b=item['option_b'],
                    option_c=item['option_c'],
                    option_d=item['option_d'],
                    option_e='',
                    correct_answer=item['correct_answer'],
                    explanation=f"Kunci jawaban soal nomor {num} adalah pilihan {item['correct_answer']}.",
                    status='Aktif'
                ))
            print("[Database Seed] 36 soal gambar asli TEST-PEN berhasil disinkronkan.")

    db.session.commit()

if __name__ == "__main__":
    from app import create_app
    app = create_app()
    with app.app_context():
        db.create_all()
        seed_database()
