from flask import Blueprint, request, jsonify
from models import db, Admin, AuditLog

admins_bp = Blueprint('admins', __name__)

@admins_bp.route('', methods=['GET'])
def get_admins():
    search = request.args.get('search', '').strip().lower()
    status_filter = request.args.get('status', 'Semua Status')
    role_filter = request.args.get('role', 'Semua Role')

    query = Admin.query

    if search:
        query = query.filter(
            (Admin.name.ilike(f'%{search}%')) | (Admin.email.ilike(f'%{search}%'))
        )
    if status_filter != 'Semua Status':
        query = query.filter(Admin.status == status_filter)
    if role_filter != 'Semua Role':
        query = query.filter(Admin.role == role_filter)

    admins = query.order_by(Admin.id.asc()).all()
    return jsonify([a.to_dict() for a in admins]), 200


@admins_bp.route('', methods=['POST'])
def create_admin():
    data = request.get_json() or {}
    name = data.get('name', '').strip()
    email = data.get('email', '').strip()
    password = data.get('password', '')
    role = data.get('role', 'Admin')
    status = data.get('status', 'Aktif')
    phone = data.get('phone', '')

    if not name or not email or not password:
        return jsonify({'message': 'Nama, email, dan password wajib diisi.'}), 400

    if Admin.query.filter_by(email=email).first():
        return jsonify({'message': 'Email sudah terdaftar.'}), 400

    admin = Admin(
        name=name,
        email=email,
        role=role,
        status=status,
        phone=phone
    )
    admin.set_password(password)
    db.session.add(admin)
    db.session.commit()

    # Log audit
    log = AuditLog(
        user_name="Super Admin",
        action=f"Menambahkan admin baru: '{admin.name}' ({admin.role}).",
        module="Kelola Admin",
        log_type="Perubahan Data",
        ip_address=request.remote_addr or '127.0.0.1',
        status="Sukses"
    )
    db.session.add(log)
    db.session.commit()

    return jsonify({
        'message': 'Admin berhasil ditambahkan.',
        'admin': admin.to_dict()
    }), 201


@admins_bp.route('/<int:admin_id>', methods=['PUT'])
def update_admin(admin_id):
    admin = Admin.query.get(admin_id)
    if not admin:
        return jsonify({'message': 'Admin tidak ditemukan.'}), 404

    data = request.get_json() or {}
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    role = data.get('role')
    status = data.get('status')
    phone = data.get('phone')

    if name:
        admin.name = name.strip()
    if email:
        existing = Admin.query.filter(Admin.email == email.strip(), Admin.id != admin_id).first()
        if existing:
            return jsonify({'message': 'Email sudah digunakan oleh akun lain.'}), 400
        admin.email = email.strip()
    if password:
        admin.set_password(password)
    if role:
        admin.role = role
    if status:
        admin.status = status
    if phone is not None:
        admin.phone = phone.strip()

    db.session.commit()

    log = AuditLog(
        user_name="Super Admin",
        action=f"Memperbarui data admin: '{admin.name}'.",
        module="Kelola Admin",
        log_type="Perubahan Data",
        ip_address=request.remote_addr or '127.0.0.1',
        status="Sukses"
    )
    db.session.add(log)
    db.session.commit()

    return jsonify({
        'message': 'Admin berhasil diperbarui.',
        'admin': admin.to_dict()
    }), 200


@admins_bp.route('/<int:admin_id>/status', methods=['PATCH'])
def toggle_status(admin_id):
    admin = Admin.query.get(admin_id)
    if not admin:
        return jsonify({'message': 'Admin tidak ditemukan.'}), 404

    admin.status = 'Nonaktif' if admin.status == 'Aktif' else 'Aktif'
    db.session.commit()

    return jsonify({
        'message': f"Status admin berhasil diubah menjadi {admin.status}.",
        'admin': admin.to_dict()
    }), 200


@admins_bp.route('/<int:admin_id>', methods=['DELETE'])
def delete_admin(admin_id):
    admin = Admin.query.get(admin_id)
    if not admin:
        return jsonify({'message': 'Admin tidak ditemukan.'}), 404

    name = admin.name
    db.session.delete(admin)
    db.session.commit()

    log = AuditLog(
        user_name="Super Admin",
        action=f"Menghapus admin: '{name}'.",
        module="Kelola Admin",
        log_type="Perubahan Data",
        ip_address=request.remote_addr or '127.0.0.1',
        status="Sukses"
    )
    db.session.add(log)
    db.session.commit()

    return jsonify({'message': 'Admin berhasil dihapus.'}), 200
