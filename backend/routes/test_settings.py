import random
from flask import Blueprint, request, jsonify
from models import db, Test, Question, AuditLog

tests_bp = Blueprint('tests', __name__)

@tests_bp.route('', methods=['GET'])
def get_tests():
    search = request.args.get('search', '').strip().lower()
    status_filter = request.args.get('status', 'Semua Status')

    query = Test.query

    if search:
        query = query.filter(
            (Test.name.ilike(f'%{search}%')) | (Test.id.ilike(f'%{search}%'))
        )
    if status_filter != 'Semua Status':
        if status_filter.lower() in ['active', 'aktif']:
            query = query.filter(Test.status.in_(['active', 'Aktif']))
        else:
            query = query.filter(Test.status == status_filter)

    tests = query.order_by(Test.created_at.desc()).all()
    return jsonify([t.to_dict() for t in tests]), 200


@tests_bp.route('/<string:test_id>', methods=['GET'])
def get_test(test_id):
    t = Test.query.get(test_id)
    if not t:
        return jsonify({'message': 'Tes tidak ditemukan.'}), 404
    return jsonify(t.to_dict()), 200


@tests_bp.route('/active', methods=['GET'])
def get_active_test():
    """Retrieve the currently active test for candidate participation"""
    active_test = Test.query.filter(Test.status.in_(['Aktif', 'active'])).first()
    if not active_test:
        active_test = Test.query.first()

    if not active_test:
        return jsonify({'message': 'Tidak ada tes aktif.'}), 404

    return jsonify(active_test.to_dict()), 200


@tests_bp.route('/<string:test_id>/questions', methods=['GET'])
def get_test_questions(test_id):
    """Ambil soal per test_id tanpa mengirim kolom correct_answer dan explanation"""
    t = Test.query.get(test_id)
    if not t:
        return jsonify({'message': f'Tes dengan ID {test_id} tidak ditemukan.'}), 404

    questions = Question.query.filter(
        Question.test_id == test_id,
        Question.status.in_(['Aktif', 'active'])
    ).order_by(Question.id.asc()).all()

    # Acak urutan soal jika t.random_question aktif
    if t.random_question and questions:
        questions = random.sample(questions, len(questions))

    # Batasi jumlah soal sesuai question_count jika diatur
    if t.question_count and len(questions) > t.question_count:
        questions = questions[:t.question_count]

    result = []
    for index, q in enumerate(questions):
        q_data = q.to_dict(include_answer=False)
        q_data['number'] = index + 1
        result.append(q_data)

    return jsonify({
        'test': t.to_dict(),
        'duration': t.duration,
        'questionCount': len(result),
        'questions': result
    }), 200


@tests_bp.route('/active/questions', methods=['GET'])
def get_active_questions():
    """Retrieve questions for candidate test-taking. Answers are hidden!"""
    test_id = request.args.get('test_id')
    if test_id:
        return get_test_questions(test_id)

    active_test = Test.query.filter(Test.status.in_(['Aktif', 'active'])).first()
    if not active_test:
        active_test = Test.query.first()

    if not active_test:
        return jsonify({'questions': [], 'duration': 30, 'test': None}), 200

    return get_test_questions(active_test.id)


@tests_bp.route('', methods=['POST'])
def create_test():
    data = request.get_json() or {}
    name = data.get('name', '').strip()
    question_count = int(data.get('questionCount', 50))
    duration = int(data.get('duration', 90))
    status = data.get('status', 'Aktif')
    random_question = bool(data.get('randomQuestion', True))
    random_option = bool(data.get('randomOption', True))

    if not name:
        return jsonify({'message': 'Nama tes wajib diisi.'}), 400

    # Generate test ID e.g. TS-2026-003
    count = Test.query.count() + 1
    test_id = f"TS-2026-{count:03d}"

    test = Test(
        id=test_id,
        name=name,
        question_count=question_count,
        duration=duration,
        status=status,
        random_question=random_question,
        random_option=random_option
    )
    db.session.add(test)
    db.session.commit()

    log = AuditLog(
        user_name="Admin",
        action=f"Membuat paket tes baru '{test.name}' ({test.id}).",
        module="Pengelolaan Tes",
        log_type="Perubahan Data",
        ip_address=request.remote_addr or '127.0.0.1',
        status="Sukses"
    )
    db.session.add(log)
    db.session.commit()

    return jsonify({
        'message': 'Tes berhasil dibuat.',
        'test': test.to_dict()
    }), 201


@tests_bp.route('/<string:test_id>', methods=['PUT'])
def update_test(test_id):
    t = Test.query.get(test_id)
    if not t:
        return jsonify({'message': 'Tes tidak ditemukan.'}), 404

    data = request.get_json() or {}
    if 'name' in data:
        t.name = data['name'].strip()
    if 'questionCount' in data:
        t.question_count = int(data['questionCount'])
    if 'duration' in data:
        t.duration = int(data['duration'])
    if 'status' in data:
        t.status = data['status']
    if 'randomQuestion' in data:
        t.random_question = bool(data['randomQuestion'])
    if 'randomOption' in data:
        t.random_option = bool(data['randomOption'])

    db.session.commit()

    return jsonify({
        'message': 'Data tes berhasil diperbarui.',
        'test': t.to_dict()
    }), 200


@tests_bp.route('/<string:test_id>', methods=['DELETE'])
def delete_test(test_id):
    t = Test.query.get(test_id)
    if not t:
        return jsonify({'message': 'Tes tidak ditemukan.'}), 404

    name = t.name
    db.session.delete(t)
    db.session.commit()

    log = AuditLog(
        user_name="Admin",
        action=f"Menghapus paket tes '{name}' ({test_id}).",
        module="Pengelolaan Tes",
        log_type="Perubahan Data",
        ip_address=request.remote_addr or '127.0.0.1',
        status="Sukses"
    )
    db.session.add(log)
    db.session.commit()

    return jsonify({'message': 'Tes berhasil dihapus.'}), 200
