from flask import Blueprint, request, jsonify
from models import db, Admin, AuditLog
from security import generate_jwt_token

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    email = data.get('email', '').strip()
    password = data.get('password', '')
    expected_role = data.get('role', None) # 'Super Admin' or 'Admin'

    if not email or not password:
        return jsonify({'message': 'Email dan password harus diisi.'}), 400

    admin = Admin.query.filter_by(email=email).first()

    # Auto-provisioning akun dummy Admin / Super Admin jika belum ada di database
    if not admin:
        dummy_accounts = {
            'superadmin@paperless.id': {
                'name': 'Super Admin Utama',
                'password': 'admin123',
                'role': 'Super Admin',
                'phone': '081234567890',
            },
            'admin@paperless.id': {
                'name': 'Admin HRD Seleksi',
                'password': 'admin123',
                'role': 'Admin',
                'phone': '081234567891',
            },
        }
        dummy_info = dummy_accounts.get(email.lower())
        if dummy_info and password == dummy_info['password']:
            admin = Admin(
                name=dummy_info['name'],
                email=email.lower(),
                role=dummy_info['role'],
                status='Aktif',
                phone=dummy_info['phone'],
            )
            admin.set_password(dummy_info['password'])
            db.session.add(admin)
            db.session.commit()

    if not admin or not admin.check_password(password):
        # Log failed attempt
        ip = request.remote_addr or '127.0.0.1'
        log = AuditLog(
            user_name="Percobaan Login Gagal",
            action=f"Percobaan login gagal dengan email '{email}'",
            module="Autentikasi",
            log_type="Login/Logout",
            ip_address=ip,
            status="Gagal"
        )
        db.session.add(log)
        db.session.commit()
        return jsonify({'message': 'Email atau password salah.'}), 401

    if admin.status != 'Aktif':
        return jsonify({'message': 'Akun Anda sedang dinonaktifkan. Hubungi Super Admin.'}), 403

    if expected_role and admin.role != expected_role:
        return jsonify({'message': f'Akun ini tidak memiliki hak akses sebagai {expected_role}.'}), 403

    # Success log
    ip = request.remote_addr or '127.0.0.1'
    log = AuditLog(
        user_name=admin.name,
        action=f"Pengguna '{admin.name}' berhasil login ke portal ({admin.role}).",
        module="Autentikasi",
        log_type="Login/Logout",
        ip_address=ip,
        status="Sukses"
    )
    db.session.add(log)
    db.session.commit()

    # Generate secure JWT token
    token = generate_jwt_token(
        user_id=admin.id,
        role=admin.role,
        extra={'name': admin.name, 'email': admin.email}
    )

    return jsonify({
        'message': 'Login berhasil.',
        'user': admin.to_dict(),
        'token': token
    }), 200


@auth_bp.route('/profile', methods=['GET', 'PUT'])
def profile():
    # If admin id is passed in header or query or body
    admin_id = request.headers.get('X-Admin-Id') or request.args.get('admin_id')
    admin = None
    if admin_id:
        admin = Admin.query.get(admin_id)
    if not admin:
        admin = Admin.query.filter_by(role='Super Admin').first()

    if not admin:
        return jsonify({'message': 'Pengguna tidak ditemukan.'}), 404

    if request.method == 'GET':
        return jsonify(admin.to_dict()), 200

    data = request.get_json() or {}
    name = data.get('name')
    email = data.get('email')
    phone = data.get('phone')
    password = data.get('password')

    if name:
        admin.name = name.strip()
    if email:
        admin.email = email.strip()
    if phone is not None:
        admin.phone = phone.strip()
    if password:
        admin.set_password(password)

    db.session.commit()

    log = AuditLog(
        user_name=admin.name,
        action=f"Pengguna '{admin.name}' memperbarui data profil.",
        module="Profil",
        log_type="Perubahan Data",
        ip_address=request.remote_addr or '127.0.0.1',
        status="Sukses"
    )
    db.session.add(log)
    db.session.commit()

    return jsonify({
        'message': 'Profil berhasil diperbarui.',
        'user': admin.to_dict()
    }), 200
