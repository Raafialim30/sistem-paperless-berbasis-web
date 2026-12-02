from datetime import datetime
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash

db = SQLAlchemy()

class Admin(db.Model):
    __tablename__ = 'admins'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    email = db.Column(db.String(150), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(50), default='Admin') # 'Super Admin' | 'Admin'
    status = db.Column(db.String(50), default='Aktif') # 'Aktif' | 'Nonaktif'
    phone = db.Column(db.String(30), nullable=True)
    avatar = db.Column(db.String(255), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

    def get_initials(self):
        parts = self.name.strip().split()
        if len(parts) >= 2:
            return (parts[0][0] + parts[1][0]).upper()
        elif parts:
            return parts[0][:2].upper()
        return "AD"

    def to_dict(self):
        return {
            'id': self.id,
            'initials': self.get_initials(),
            'name': self.name,
            'email': self.email,
            'role': self.role,
            'status': self.status,
            'phone': self.phone or '',
            'avatar': self.avatar or '',
            'createdAt': self.created_at.strftime('%d %b %Y') if self.created_at else ''
        }


class ScoreCategory(db.Model):
    __tablename__ = 'score_categories'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False) # e.g. Sangat Baik, Baik, Cukup, Kurang
    code = db.Column(db.String(20), nullable=False) # e.g. A+, B, C, D
    min_score = db.Column(db.Integer, nullable=False)
    max_score = db.Column(db.Integer, nullable=False)
    status = db.Column(db.String(50), default='Lulus') # 'Lulus', 'Lulus Bersyarat', 'Gagal'
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'code': self.code,
            'minScore': self.min_score,
            'maxScore': self.max_score,
            'status': self.status
        }


class Test(db.Model):
    __tablename__ = 'tests'

    id = db.Column(db.String(50), primary_key=True) # e.g. TS-2026-001
    name = db.Column(db.String(200), nullable=False)
    category_name = db.Column(db.String(100), default='Tes Penalaran')
    question_count = db.Column(db.Integer, default=50)
    duration = db.Column(db.Integer, default=90) # in minutes
    status = db.Column(db.String(50), default='Draft') # 'Aktif', 'Draft', 'Arsip'
    random_question = db.Column(db.Boolean, default=True)
    random_option = db.Column(db.Boolean, default=True)
    passing_score = db.Column(db.Integer, default=65)
    description = db.Column(db.Text, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    questions = db.relationship('Question', backref='test', lazy=True)

    def to_dict(self):
        actual_count = len(self.questions) if self.questions else 0
        return {
            'id': self.id,
            'name': self.name,
            'categoryName': self.category_name,
            'questionCount': actual_count if actual_count > 0 else self.question_count,
            'duration': self.duration,
            'status': self.status,
            'randomQuestion': bool(self.random_question),
            'randomOption': bool(self.random_option),
            'passingScore': self.passing_score,
            'description': self.description or '',
            'createdAt': self.created_at.strftime('%d %b %Y') if self.created_at else ''
        }


class Question(db.Model):
    __tablename__ = 'questions'

    id = db.Column(db.Integer, primary_key=True)
    question_code = db.Column(db.String(50), nullable=True) # e.g. #1024
    test_id = db.Column(db.String(50), db.ForeignKey('tests.id', ondelete='SET NULL'), nullable=True)
    category = db.Column(db.String(100), nullable=False, default='Logika Analitik')
    level = db.Column(db.String(50), default='Sedang') # 'Mudah', 'Sedang', 'Sulit'
    question = db.Column(db.Text, nullable=False)
    image_url = db.Column(db.String(255), nullable=True)
    option_a = db.Column(db.Text, nullable=False)
    option_b = db.Column(db.Text, nullable=False)
    option_c = db.Column(db.Text, nullable=False)
    option_d = db.Column(db.Text, nullable=False)
    option_e = db.Column(db.Text, nullable=True)
    correct_answer = db.Column(db.String(10), nullable=False) # 'A', 'B', 'C', 'D', 'E'
    explanation = db.Column(db.Text, nullable=True)
    status = db.Column(db.String(50), default='Aktif') # 'Aktif', 'Non-aktif'
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def to_dict(self, include_answer=True):
        data = {
            'id': self.question_code or f"#{self.id}",
            'db_id': self.id,
            'testId': self.test_id,
            'category': self.category,
            'level': self.level,
            'question': self.question,
            'imageUrl': self.image_url or '',
            'image_url': self.image_url or '',
            'optionA': self.option_a,
            'optionB': self.option_b,
            'optionC': self.option_c,
            'optionD': self.option_d,
            'optionE': self.option_e or '',
            'options': [
                {'key': 'A', 'text': self.option_a},
                {'key': 'B', 'text': self.option_b},
                {'key': 'C', 'text': self.option_c},
                {'key': 'D', 'text': self.option_d},
            ],
            'status': self.status,
            'createdAt': self.created_at.strftime('%d %b %Y') if self.created_at else ''
        }
        if self.option_e:
            data['options'].append({'key': 'E', 'text': self.option_e})

        if include_answer:
            data['correctAnswer'] = self.correct_answer
            data['explanation'] = self.explanation or ''
        return data


class Participant(db.Model):
    __tablename__ = 'participants'

    id = db.Column(db.Integer, primary_key=True)
    nik = db.Column(db.String(30), unique=True, nullable=False)
    name = db.Column(db.String(150), nullable=False)
    email = db.Column(db.String(150), nullable=False)
    password_hash = db.Column(db.String(255), nullable=True) # Password / PIN Akun Pelamar
    phone = db.Column(db.String(30), nullable=False)
    position = db.Column(db.String(100), nullable=False)
    education = db.Column(db.String(100), nullable=False)
    status = db.Column(db.String(50), default='Belum Mulai') # 'Belum Mulai', 'Sedang Proses', 'Selesai'
    test_id = db.Column(db.String(50), db.ForeignKey('tests.id', ondelete='SET NULL'), nullable=True)
    score = db.Column(db.Integer, nullable=True)
    category = db.Column(db.String(50), nullable=True)
    test_status = db.Column(db.String(50), nullable=True) # 'Lulus', 'Gagal'
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    answers = db.relationship('ParticipantAnswer', backref='participant', lazy=True, cascade='all, delete-orphan')
    result = db.relationship('TestResult', backref='participant', uselist=False, lazy=True, cascade='all, delete-orphan')

    def set_password(self, password):
        if password and str(password).strip():
            self.password_hash = generate_password_hash(str(password).strip())

    def check_password(self, password):
        if not self.password_hash:
            return True # Backwards-compatible untuk kandidat lama tanpa password
        if not password:
            return False
        return check_password_hash(self.password_hash, str(password).strip())

    def get_initials(self):
        parts = self.name.strip().split()
        if len(parts) >= 2:
            return (parts[0][0] + parts[1][0]).upper()
        elif parts:
            return parts[0][:2].upper()
        return "PS"

    def to_dict(self):
        return {
            'id': self.id,
            'initials': self.get_initials(),
            'nik': self.nik,
            'name': self.name,
            'email': self.email,
            'hasPassword': bool(self.password_hash),
            'phone': self.phone,
            'position': self.position,
            'education': self.education,
            'status': self.status,
            'score': self.score,
            'category': self.category,
            'testStatus': self.test_status,
            'testId': self.test_id,
            'createdAt': self.created_at.strftime('%d %b %Y') if self.created_at else ''
        }


class TestResult(db.Model):
    __tablename__ = 'test_results'

    id = db.Column(db.Integer, primary_key=True)
    participant_id = db.Column(db.Integer, db.ForeignKey('participants.id', ondelete='CASCADE'), nullable=False)
    test_id = db.Column(db.String(50), db.ForeignKey('tests.id', ondelete='SET NULL'), nullable=True)
    total_questions = db.Column(db.Integer, default=0)
    correct_answers = db.Column(db.Integer, default=0)
    wrong_answers = db.Column(db.Integer, default=0)
    score = db.Column(db.Integer, default=0)
    category = db.Column(db.String(50), nullable=False) # e.g. Sangat Baik, Baik, etc.
    status = db.Column(db.String(50), default='Gagal') # 'Lulus', 'Gagal'
    duration_spent = db.Column(db.String(50), default='00:00')
    dimension_scores = db.Column(db.Text, nullable=True) # JSON rincian dimensi skor psikotes (Big Five)
    started_at = db.Column(db.DateTime, nullable=True)
    completed_at = db.Column(db.DateTime, default=datetime.utcnow)

    test = db.relationship('Test', backref='results', lazy=True)

    def to_dict(self):
        import json
        participant_name = self.participant.name if self.participant else 'Peserta'
        participant_nik = self.participant.nik if self.participant else '-'
        test_title = self.test.name if self.test else 'Tes Penalaran'
        
        parsed_dimensions = None
        if self.dimension_scores:
            try:
                parsed_dimensions = json.loads(self.dimension_scores)
            except Exception:
                parsed_dimensions = None

        return {
            'id': self.id,
            'participantId': self.participant_id,
            'name': participant_name,
            'nik': participant_nik,
            'test': test_title,
            'testId': self.test_id,
            'score': self.score,
            'category': self.category,
            'status': self.status,
            'duration': self.duration_spent,
            'totalQuestions': self.total_questions,
            'correctAnswers': self.correct_answers,
            'wrongAnswers': self.wrong_answers,
            'dimensionScores': parsed_dimensions,
            'date': self.completed_at.strftime('%d %b %Y') if self.completed_at else ''
        }


class ParticipantAnswer(db.Model):
    __tablename__ = 'participant_answers'

    id = db.Column(db.Integer, primary_key=True)
    participant_id = db.Column(db.Integer, db.ForeignKey('participants.id', ondelete='CASCADE'), nullable=False)
    question_id = db.Column(db.Integer, db.ForeignKey('questions.id', ondelete='CASCADE'), nullable=False)
    selected_option = db.Column(db.String(10), nullable=True)
    is_correct = db.Column(db.Boolean, default=False)
    answered_at = db.Column(db.DateTime, default=datetime.utcnow)

    question = db.relationship('Question', lazy=True)

    def to_dict(self):
        return {
            'id': self.id,
            'participantId': self.participant_id,
            'questionId': self.question_id,
            'selectedOption': self.selected_option,
            'isCorrect': bool(self.is_correct),
            'answeredAt': self.answered_at.isoformat() if self.answered_at else ''
        }


class AuditLog(db.Model):
    __tablename__ = 'audit_logs'

    id = db.Column(db.Integer, primary_key=True)
    user_name = db.Column(db.String(150), nullable=False)
    action = db.Column(db.Text, nullable=False)
    module = db.Column(db.String(100), nullable=False)
    log_type = db.Column(db.String(100), default='Perubahan Data') # 'Perubahan Data', 'Login/Logout', 'Sistem'
    ip_address = db.Column(db.String(100), default='127.0.0.1')
    status = db.Column(db.String(50), default='Sukses') # 'Sukses', 'Gagal'
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        # Format day relative or date
        now = datetime.utcnow()
        if self.created_at and self.created_at.date() == now.date():
            day_str = "Hari Ini"
        else:
            day_str = self.created_at.strftime('%d %b %Y') if self.created_at else "Hari Ini"

        time_str = self.created_at.strftime('%H:%M:%S WIB') if self.created_at else ''
        return {
            'id': self.id,
            'day': day_str,
            'time': time_str,
            'user': self.user_name,
            'action': self.action,
            'module': self.module,
            'type': self.log_type,
            'ip': self.ip_address,
            'status': self.status,
            'createdAt': self.created_at.isoformat() if self.created_at else ''
        }


class SystemSetting(db.Model):
    __tablename__ = 'system_settings'

    id = db.Column(db.Integer, primary_key=True, default=1)
    company_name = db.Column(db.String(200), default='Sistem Seleksi Paperless Pelamar')
    logo_url = db.Column(db.String(255), nullable=True)
    two_factor = db.Column(db.Boolean, default=False)
    min_password_length = db.Column(db.Boolean, default=True)
    combination_password = db.Column(db.Boolean, default=True)
    rotation_password = db.Column(db.Boolean, default=False)
    timezone = db.Column(db.String(100), default='Asia/Jakarta (WIB)')
    date_format = db.Column(db.String(50), default='DD/MM/YYYY')
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'companyName': self.company_name,
            'logoUrl': self.logo_url or '',
            'twoFactor': bool(self.two_factor),
            'passwordPolicy': {
                'minLength': bool(self.min_password_length),
                'combination': bool(self.combination_password),
                'rotation': bool(self.rotation_password),
            },
            'timezone': self.timezone,
            'dateFormat': self.date_format
        }
