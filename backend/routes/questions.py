from flask import Blueprint, request, jsonify
from models import db, Question, Test, AuditLog

questions_bp = Blueprint('questions', __name__)

@questions_bp.route('', methods=['GET'])
def get_questions():
    search = request.args.get('search', '').strip().lower()
    category = request.args.get('category', 'Semua Kategori')
    status = request.args.get('status', 'Semua Status')
    test_id = request.args.get('test_id')

    query = Question.query

    if search:
        query = query.filter(
            (Question.question.ilike(f'%{search}%')) |
            (Question.question_code.ilike(f'%{search}%'))
        )
    if category != 'Semua Kategori':
        query = query.filter(Question.category == category)
    if status != 'Semua Status':
        query = query.filter(Question.status == status)
    if test_id:
        query = query.filter(Question.test_id == test_id)

    questions = query.order_by(Question.id.desc()).all()
    return jsonify([q.to_dict(include_answer=True) for q in questions]), 200


@questions_bp.route('/<int:question_id>', methods=['GET'])
def get_question(question_id):
    q = Question.query.get(question_id)
    if not q:
        return jsonify({'message': 'Soal tidak ditemukan.'}), 404
    return jsonify(q.to_dict(include_answer=True)), 200


@questions_bp.route('', methods=['POST'])
def create_question():
    data = request.get_json() or {}
    question_text = data.get('question', '').strip()
    category = data.get('category', 'Logika Analitik')
    level = data.get('level', 'Sedang')
    status = data.get('status', 'Aktif')
    option_a = data.get('optionA', '').strip()
    option_b = data.get('optionB', '').strip()
    option_c = data.get('optionC', '').strip()
    option_d = data.get('optionD', '').strip()
    option_e = data.get('optionE', '').strip()
    correct_answer = data.get('correctAnswer', 'A').strip().upper()
    explanation = data.get('explanation', '').strip()
    test_id = data.get('testId')
    image_url = data.get('imageUrl') or data.get('image_url')

    if not question_text or not option_a or not option_b or not option_c or not option_d:
        return jsonify({'message': 'Pertanyaan dan pilihan A-D wajib diisi.'}), 400

    # Auto assign to active test if not provided
    if not test_id:
        active_test = Test.query.filter(Test.status.in_(['Aktif', 'active'])).first()
        if active_test:
            test_id = active_test.id

    # Generate question code
    count = Question.query.count() + 1001
    question_code = f"#{count}"

    q = Question(
        question_code=question_code,
        test_id=test_id,
        category=category,
        level=level,
        status=status,
        question=question_text,
        image_url=image_url,
        option_a=option_a,
        option_b=option_b,
        option_c=option_c,
        option_d=option_d,
        option_e=option_e,
        correct_answer=correct_answer,
        explanation=explanation
    )
    db.session.add(q)
    db.session.commit()

    log = AuditLog(
        user_name="Admin",
        action=f"Menambahkan soal baru ({q.question_code}) pada kategori '{category}'.",
        module="Bank Soal",
        log_type="Perubahan Data",
        ip_address=request.remote_addr or '127.0.0.1',
        status="Sukses"
    )
    db.session.add(log)
    db.session.commit()

    return jsonify({
        'message': 'Soal berhasil disimpan ke bank soal.',
        'question': q.to_dict(include_answer=True)
    }), 201


@questions_bp.route('/<int:question_id>', methods=['PUT'])
def update_question(question_id):
    q = Question.query.get(question_id)
    if not q:
        return jsonify({'message': 'Soal tidak ditemukan.'}), 404

    data = request.get_json() or {}
    if 'question' in data:
        q.question = data['question'].strip()
    if 'category' in data:
        q.category = data['category']
    if 'level' in data:
        q.level = data['level']
    if 'status' in data:
        q.status = data['status']
    if 'optionA' in data:
        q.option_a = data['optionA'].strip()
    if 'optionB' in data:
        q.option_b = data['optionB'].strip()
    if 'optionC' in data:
        q.option_c = data['optionC'].strip()
    if 'optionD' in data:
        q.option_d = data['optionD'].strip()
    if 'optionE' in data:
        q.option_e = data['optionE'].strip()
    if 'correctAnswer' in data:
        q.correct_answer = data['correctAnswer'].strip().upper()
    if 'explanation' in data:
        q.explanation = data['explanation'].strip()
    if 'imageUrl' in data or 'image_url' in data:
        q.image_url = data.get('imageUrl') or data.get('image_url')

    db.session.commit()

    return jsonify({
        'message': 'Soal berhasil diperbarui.',
        'question': q.to_dict(include_answer=True)
    }), 200


@questions_bp.route('/<int:question_id>', methods=['DELETE'])
def delete_question(question_id):
    q = Question.query.get(question_id)
    if not q:
        return jsonify({'message': 'Soal tidak ditemukan.'}), 404

    code = q.question_code or f"#{q.id}"
    db.session.delete(q)
    db.session.commit()

    log = AuditLog(
        user_name="Admin",
        action=f"Menghapus soal {code} dari bank soal.",
        module="Bank Soal",
        log_type="Perubahan Data",
        ip_address=request.remote_addr or '127.0.0.1',
        status="Sukses"
    )
    db.session.add(log)
    db.session.commit()

    return jsonify({'message': 'Soal berhasil dihapus.'}), 200
