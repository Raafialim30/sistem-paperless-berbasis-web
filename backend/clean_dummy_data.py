"""
Script Pembersih Data Dummy Sistem Paperless Berbasis Web.
Membersihkan seluruh data dummy soal, tes, peserta, hasil tes, dan log
sehingga database siap digunakan dengan data riil dari instansi/perusahaan.
Akun Admin & Super Admin serta Kategori Nilai tetap dipertahankan.
"""

from app import create_app
from models import db, ParticipantAnswer, TestResult, Participant, Question, Test, AuditLog

def clean_data():
    app = create_app()
    with app.app_context():
        print("[*] Memulai pembersihan data dummy...")

        # 1. Hapus Jawaban Peserta
        deleted_answers = ParticipantAnswer.query.delete()
        print(f" - Jawaban Peserta dihapus: {deleted_answers}")

        # 2. Hapus Hasil Tes
        deleted_results = TestResult.query.delete()
        print(f" - Hasil Tes dihapus: {deleted_results}")

        # 3. Hapus Peserta / Pelamar
        deleted_participants = Participant.query.delete()
        print(f" - Data Pelamar dihapus: {deleted_participants}")

        # 4. Hapus Soal
        deleted_questions = Question.query.delete()
        print(f" - Bank Soal dihapus: {deleted_questions}")

        # 5. Hapus Paket Tes
        deleted_tests = Test.query.delete()
        print(f" - Paket Tes dihapus: {deleted_tests}")

        # 6. Hapus Audit Log dummy
        deleted_logs = AuditLog.query.delete()
        print(f" - Audit Log dihapus: {deleted_logs}")

        # Tambahkan log sistem baru yang bersih
        clean_log = AuditLog(
            user_name="Super Admin",
            action="Data dummy telah dibersihkan. Sistem siap menerima paket soal dan tes riil dari PT.",
            module="Sistem",
            log_type="Sistem",
            ip_address="127.0.0.1",
            status="Sukses"
        )
        db.session.add(clean_log)
        db.session.commit()

        print("[SUCCESS] Seluruh data dummy telah berhasil dibersihkan dari database!")

if __name__ == "__main__":
    clean_data()

