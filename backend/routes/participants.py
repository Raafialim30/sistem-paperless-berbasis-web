from flask import Blueprint, request, jsonify
from models import db, Participant, Test, TestResult, AuditLog
from security import generate_jwt_token, token_required

participants_bp = Blueprint('participants', __name__)

@participants_bp.route('', methods=['GET'])
def get_participants():
    search = request.args.get('search', '').strip().lower()
    status_filter = request.args.get('status', 'Semua Status')

    query = Participant.query

    if search:
        query = query.filter(
            (Participant.name.ilike(f'%{search}%')) |
            (Participant.nik.ilike(f'%{search}%')) |
            (Participant.position.ilike(f'%{search}%')) |
            (Participant.email.ilike(f'%{search}%'))
        )

    if status_filter != 'Semua Status':
        query = query.filter(Participant.status == status_filter)

    participants = query.order_by(Participant.id.desc()).all()
    return jsonify([p.to_dict() for p in participants]), 200


@participants_bp.route('/<int:participant_id>', methods=['GET'])
def get_participant(participant_id):
    p = Participant.query.get(participant_id)
    if not p:
        return jsonify({'message': 'Peserta tidak ditemukan.'}), 404

    data = p.to_dict()
    if p.result:
        data['result'] = p.result.to_dict()
    return jsonify(data), 200


@participants_bp.route('', methods=['POST'])
def create_participant():
    data = request.get_json() or {}
    name = data.get('name', '').strip()
    nik = data.get('nik', '').strip()
    email = data.get('email', '').strip()
    phone = data.get('phone', '').strip()
    position = data.get('position', '').strip() or 'Departemen Cutting'
    education = data.get('education', '').strip() or 'SMA / SMK Sederajat'
    status = data.get('status', 'Belum Mulai')

    if not name or not nik or not email:
        return jsonify({'message': 'Nama, NIK, dan Email wajib diisi.'}), 400

    if Participant.query.filter_by(nik=nik).first():
        return jsonify({'message': f'Peserta dengan NIK {nik} sudah terdaftar.'}), 400

    # Auto assign active test
    active_test = Test.query.filter_by(status='Aktif').first()
    test_id = active_test.id if active_test else None

    participant = Participant(
        name=name,
        nik=nik,
        email=email,
        phone=phone,
        position=position,
        education=education,
        status=status,
        test_id=test_id
    )
    db.session.add(participant)
    db.session.commit()

    # Log audit
    log = AuditLog(
        user_name="Admin",
        action=f"Mendaftarkan kandidat baru: '{participant.name}' ({participant.position}).",
        module="Kelola Peserta",
        log_type="Perubahan Data",
        ip_address=request.remote_addr or '127.0.0.1',
        status="Sukses"
    )
    db.session.add(log)
    db.session.commit()

    return jsonify({
        'message': 'Peserta berhasil didaftarkan.',
        'participant': participant.to_dict()
    }), 201


@participants_bp.route('/register', methods=['POST'])
def register_participant():
    """Public endpoint for candidate registration before starting the test"""
    data = request.get_json() or {}
    name = data.get('name', '').strip()
    nik = data.get('nik', '').strip()
    email = data.get('email', '').strip()
    phone = data.get('phone', '').strip()
    position = data.get('position', '').strip() or 'Departemen Cutting'
    education = data.get('education', '').strip() or 'SMA / SMK Sederajat'

    if not name or not nik or not email or not phone:
        return jsonify({'message': 'Nama, NIK, Email, dan No. HP/WhatsApp wajib diisi.'}), 400

    password = data.get('password') or data.get('pin')
    chosen_test_id = data.get('testId') or data.get('test_id')
    if chosen_test_id:
        test_id = chosen_test_id
    else:
        active_test = Test.query.filter(Test.status.in_(['active', 'Aktif'])).first()
        test_id = active_test.id if active_test else None

    # Check if existing participant with this NIK
    participant = Participant.query.filter_by(nik=nik).first()
    if participant:
        if participant.status == 'Selesai':
            token = generate_jwt_token(participant.id, role='Participant', extra={'name': participant.name, 'nik': participant.nik})
            return jsonify({
                'message': 'Anda sudah menyelesaikan tes seleksi ini sebelumnya.',
                'participant': participant.to_dict(),
                'token': token,
                'already_completed': True
            }), 200
        # Update existing
        participant.name = name
        participant.email = email
        participant.phone = phone
        participant.position = position
        participant.education = education
        if password:
            participant.set_password(password)
        if test_id:
            participant.test_id = test_id
    else:
        participant = Participant(
            name=name,
            nik=nik,
            email=email,
            phone=phone,
            position=position,
            education=education,
            status='Sedang Proses',
            test_id=test_id
        )
        if password:
            participant.set_password(password)
        db.session.add(participant)

    db.session.commit()

    # Generate JWT Token
    token = generate_jwt_token(participant.id, role='Participant', extra={'name': participant.name, 'nik': participant.nik})

    log = AuditLog(
        user_name=participant.name,
        action=f"Kandidat '{participant.name}' memulai sesi pendaftaran tes untuk posisi {participant.position}.",
        module="Peserta",
        log_type="Sistem",
        ip_address=request.remote_addr or '127.0.0.1',
        status="Sukses"
    )
    db.session.add(log)
    db.session.commit()

    return jsonify({
        'message': 'Pendaftaran berhasil. Silakan membaca instruksi tes.',
        'participant': participant.to_dict(),
        'token': token
    }), 200


@participants_bp.route('/login', methods=['POST'])
def login_participant():
    """Login pelamar menggunakan NIK dan/atau Email beserta verifikasi PIN/Password"""
    data = request.get_json() or {}
    nik = data.get('nik', '').strip()
    email = data.get('email', '').strip().lower()
    password = data.get('password') or data.get('pin')

    if not nik:
        return jsonify({'message': 'NIK wajib diisi.'}), 400

    participant = Participant.query.filter_by(nik=nik).first()
    if not participant:
        # Auto-provisioning akun uji coba jika login dengan NIK dummy resmi
        if nik == "3201123456780001":
            active_test = Test.query.filter(Test.status.in_(['active', 'Aktif'])).first() or Test.query.first()
            participant = Participant(
                nik=nik,
                name="Ahmad Pratama",
                email="pelamar@paperless.id",
                phone="081298765432",
                position="Departemen Cutting",
                education="SMA / SMK Sederajat",
                status="Belum Mulai",
                test_id=active_test.id if active_test else "TEST-PEN"
            )
            db.session.add(participant)
            db.session.commit()
        else:
            return jsonify({'message': f'Peserta dengan NIK {nik} belum terdaftar. Silakan lakukan registrasi terlebih dahulu.'}), 404

    if email and participant.email and participant.email.lower() != email:
        return jsonify({'message': 'Alamat email tidak sesuai dengan data NIK terdaftar.'}), 400

    # Cek verifikasi password jika akun memiliki password_hash (dikecualikan untuk akun uji coba / dummy)
    is_dummy_account = (nik == "3201123456780001")
    if not is_dummy_account:
        if participant.password_hash and password:
            if not participant.check_password(password):
                return jsonify({'message': 'Password / PIN yang dimasukkan salah.'}), 401
        elif participant.password_hash and not password:
            return jsonify({'message': 'Akun ini dilindungi Password / PIN. Mohon masukkan PIN / Password Anda.'}), 401

    p_data = participant.to_dict()
    if participant.result:
        p_data['result'] = participant.result.to_dict()

    # Generate JWT Token
    token = generate_jwt_token(participant.id, role='Participant', extra={'name': participant.name, 'nik': participant.nik})

    return jsonify({
        'message': 'Login pelamar berhasil.',
        'participant': p_data,
        'token': token
    }), 200


@participants_bp.route('/<int:participant_id>/summary', methods=['GET'])
def get_participant_summary(participant_id):
    """Ringkasan status pelamar, modul assessment yang tersedia, dan hasil tes"""
    p = Participant.query.get(participant_id)
    if not p:
        return jsonify({'message': 'Peserta tidak ditemukan.'}), 404

    # Ambil seluruh tes aktif
    active_tests = Test.query.filter(Test.status.in_(['active', 'Aktif'])).all()
    test_list = []
    for t in active_tests:
        t_dict = t.to_dict()
        is_assigned = (p.test_id == t.id)
        is_completed = (p.status == 'Selesai' and is_assigned)
        t_dict['userStatus'] = 'Selesai' if is_completed else ('Sedang Proses' if is_assigned else 'Tersedia')
        test_list.append(t_dict)

    result_dict = p.result.to_dict() if p.result else None

    return jsonify({
        'participant': p.to_dict(),
        'tests': test_list,
        'result': result_dict,
        'stats': {
            'totalTests': len(active_tests),
            'completedTests': 1 if (p.status == 'Selesai') else 0,
            'score': p.score if p.score is not None else (result_dict['score'] if result_dict else None),
            'status': p.status,
            'testStatus': p.test_status or (result_dict['status'] if result_dict else None)
        }
    }), 200


@participants_bp.route('/<int:participant_id>', methods=['PUT'])
def update_participant(participant_id):
    p = Participant.query.get(participant_id)
    if not p:
        return jsonify({'message': 'Peserta tidak ditemukan.'}), 404

    data = request.get_json() or {}
    if 'name' in data:
        p.name = data['name'].strip()
    if 'nik' in data:
        nik = data['nik'].strip()
        existing = Participant.query.filter(Participant.nik == nik, Participant.id != participant_id).first()
        if existing:
            return jsonify({'message': 'NIK sudah digunakan peserta lain.'}), 400
        p.nik = nik
    if 'email' in data:
        p.email = data['email'].strip()
    if 'phone' in data:
        p.phone = data['phone'].strip()
    if 'position' in data:
        p.position = data['position'].strip()
    if 'education' in data:
        p.education = data['education'].strip()
    if 'status' in data:
        p.status = data['status']

    db.session.commit()
    return jsonify({
        'message': 'Data peserta berhasil diperbarui.',
        'participant': p.to_dict()
    }), 200


@participants_bp.route('/<int:participant_id>', methods=['DELETE'])
def delete_participant(participant_id):
    p = Participant.query.get(participant_id)
    if not p:
        return jsonify({'message': 'Peserta tidak ditemukan.'}), 404

    name = p.name
    db.session.delete(p)
    db.session.commit()

    log = AuditLog(
        user_name="Admin",
        action=f"Menghapus data peserta '{name}'.",
        module="Kelola Peserta",
        log_type="Perubahan Data",
        ip_address=request.remote_addr or '127.0.0.1',
        status="Sukses"
    )
    db.session.add(log)
    db.session.commit()

    return jsonify({'message': 'Peserta berhasil dihapus.'}), 200
