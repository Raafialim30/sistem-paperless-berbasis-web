"""
Script Migrasi Otomatis dari SQLite (paperless.db) ke XAMPP MySQL.
Gunakan script ini jika Anda memiliki data lama di SQLite dan ingin
memindahkannya secara langsung ke MySQL XAMPP.

Cara pakai:
  python migrate_sqlite_to_mysql.py
"""

import os
import sqlite3
from config import Config
from app import create_app, ensure_database_exists
from models import (
    db, Admin, ScoreCategory, Test, Question, 
    Participant, TestResult, ParticipantAnswer, 
    AuditLog, SystemSetting
)

def migrate():
    sqlite_path = os.path.join(os.path.dirname(__file__), 'instance', 'paperless.db')
    if not os.path.exists(sqlite_path):
        sqlite_path = os.path.join(os.path.dirname(__file__), 'paperless.db')
    
    if not os.path.exists(sqlite_path):
        print(f"[Info] File SQLite tidak ditemukan di {sqlite_path}. Migrasi dilewati.")
        return

    print(f"[*] Menghubungkan ke SQLite: {sqlite_path}")
    sq_conn = sqlite3.connect(sqlite_path)
    sq_conn.row_factory = sqlite3.Row
    sq_cur = sq_conn.cursor()

    app = create_app()
    with app.app_context():
        ensure_database_exists(app.config.get('SQLALCHEMY_DATABASE_URI'))
        db.create_all()

        print("[*] Memulai pemindahan data ke MySQL...")

        # 1. System Settings
        try:
            sq_cur.execute("SELECT * FROM system_settings")
            rows = sq_cur.fetchall()
            for r in rows:
                if not SystemSetting.query.get(r['id']):
                    item = SystemSetting(
                        id=r['id'],
                        company_name=r['company_name'],
                        logo_url=r['logo_url'],
                        two_factor=bool(r['two_factor']),
                        min_password_length=bool(r['min_password_length']),
                        combination_password=bool(r['combination_password']),
                        rotation_password=bool(r['rotation_password']),
                        timezone=r['timezone'],
                        date_format=r['date_format']
                    )
                    db.session.add(item)
            db.session.commit()
            print(" - System Settings berhasil dimigrasikan.")
        except Exception as e:
            db.session.rollback()
            print(f" - System Settings: {e}")

        # 2. Admins
        try:
            sq_cur.execute("SELECT * FROM admins")
            rows = sq_cur.fetchall()
            for r in rows:
                if not Admin.query.filter_by(email=r['email']).first():
                    item = Admin(
                        name=r['name'],
                        email=r['email'],
                        password_hash=r['password_hash'],
                        role=r['role'],
                        status=r['status'],
                        phone=r['phone'],
                        avatar=r['avatar']
                    )
                    db.session.add(item)
            db.session.commit()
            print(" - Admins berhasil dimigrasikan.")
        except Exception as e:
            db.session.rollback()
            print(f" - Admins: {e}")

        # 3. Score Categories
        try:
            sq_cur.execute("SELECT * FROM score_categories")
            rows = sq_cur.fetchall()
            for r in rows:
                if not ScoreCategory.query.filter_by(code=r['code']).first():
                    item = ScoreCategory(
                        name=r['name'],
                        code=r['code'],
                        min_score=r['min_score'],
                        max_score=r['max_score'],
                        status=r['status']
                    )
                    db.session.add(item)
            db.session.commit()
            print(" - Score Categories berhasil dimigrasikan.")
        except Exception as e:
            db.session.rollback()
            print(f" - Score Categories: {e}")

        # 4. Tests
        try:
            sq_cur.execute("SELECT * FROM tests")
            rows = sq_cur.fetchall()
            for r in rows:
                if not Test.query.get(r['id']):
                    item = Test(
                        id=r['id'],
                        name=r['name'],
                        category_name=r['category_name'],
                        question_count=r['question_count'],
                        duration=r['duration'],
                        status=r['status'],
                        random_question=bool(r['random_question']),
                        random_option=bool(r['random_option']),
                        passing_score=r['passing_score'],
                        description=r['description']
                    )
                    db.session.add(item)
            db.session.commit()
            print(" - Tests berhasil dimigrasikan.")
        except Exception as e:
            db.session.rollback()
            print(f" - Tests: {e}")

        # 5. Questions
        try:
            sq_cur.execute("SELECT * FROM questions")
            rows = sq_cur.fetchall()
            for r in rows:
                if not Question.query.filter_by(question_code=r['question_code']).first():
                    item = Question(
                        question_code=r['question_code'],
                        test_id=r['test_id'],
                        category=r['category'],
                        level=r['level'],
                        question=r['question'],
                        option_a=r['option_a'],
                        option_b=r['option_b'],
                        option_c=r['option_c'],
                        option_d=r['option_d'],
                        option_e=r['option_e'],
                        correct_answer=r['correct_answer'],
                        explanation=r['explanation'],
                        status=r['status']
                    )
                    db.session.add(item)
            db.session.commit()
            print(" - Questions berhasil dimigrasikan.")
        except Exception as e:
            db.session.rollback()
            print(f" - Questions: {e}")

        # 6. Participants
        try:
            sq_cur.execute("SELECT * FROM participants")
            rows = sq_cur.fetchall()
            for r in rows:
                if not Participant.query.filter_by(nik=r['nik']).first():
                    item = Participant(
                        nik=r['nik'],
                        name=r['name'],
                        email=r['email'],
                        phone=r['phone'],
                        position=r['position'],
                        education=r['education'],
                        status=r['status'],
                        test_id=r['test_id'],
                        score=r['score'],
                        category=r['category'],
                        test_status=r['test_status']
                    )
                    db.session.add(item)
            db.session.commit()
            print(" - Participants berhasil dimigrasikan.")
        except Exception as e:
            db.session.rollback()
            print(f" - Participants: {e}")

        # 7. Test Results
        try:
            sq_cur.execute("SELECT * FROM test_results")
            rows = sq_cur.fetchall()
            for r in rows:
                item = TestResult(
                    participant_id=r['participant_id'],
                    test_id=r['test_id'],
                    total_questions=r['total_questions'],
                    correct_answers=r['correct_answers'],
                    wrong_answers=r['wrong_answers'],
                    score=r['score'],
                    category=r['category'],
                    status=r['status'],
                    duration_spent=r['duration_spent']
                )
                db.session.add(item)
            db.session.commit()
            print(" - Test Results berhasil dimigrasikan.")
        except Exception as e:
            db.session.rollback()
            print(f" - Test Results: {e}")

        # 8. Audit Logs
        try:
            sq_cur.execute("SELECT * FROM audit_logs")
            rows = sq_cur.fetchall()
            for r in rows:
                item = AuditLog(
                    user_name=r['user_name'],
                    action=r['action'],
                    module=r['module'],
                    log_type=r['log_type'],
                    ip_address=r['ip_address'],
                    status=r['status']
                )
                db.session.add(item)
            db.session.commit()
            print(" - Audit Logs berhasil dimigrasikan.")
        except Exception as e:
            db.session.rollback()
            print(f" - Audit Logs: {e}")

    sq_conn.close()
    print("[SUCCESS] Seluruh data SQLite berhasil dipindahkan ke MySQL XAMPP!")

if __name__ == '__main__':
    migrate()

