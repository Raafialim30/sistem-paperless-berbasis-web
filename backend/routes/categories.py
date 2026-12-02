from flask import Blueprint, request, jsonify
from models import db, ScoreCategory, AuditLog

categories_bp = Blueprint('categories', __name__)

@categories_bp.route('', methods=['GET'])
def get_categories():
    categories = ScoreCategory.query.order_by(ScoreCategory.min_score.desc()).all()
    return jsonify([c.to_dict() for c in categories]), 200


@categories_bp.route('', methods=['POST'])
def create_category():
    data = request.get_json() or {}
    name = data.get('name', '').strip()
    code = data.get('code', '').strip().upper()
    min_score = data.get('minScore')
    max_score = data.get('maxScore')
    status = data.get('status', 'Lulus')

    if not name or not code or min_score is None or max_score is None:
        return jsonify({'message': 'Semua kolom kategori wajib diisi.'}), 400

    category = ScoreCategory(
        name=name,
        code=code,
        min_score=int(min_score),
        max_score=int(max_score),
        status=status
    )
    db.session.add(category)
    db.session.commit()

    log = AuditLog(
        user_name="Super Admin",
        action=f"Membuat kategori nilai baru: '{category.name}' ({category.code}).",
        module="Kategori Nilai",
        log_type="Perubahan Data",
        ip_address=request.remote_addr or '127.0.0.1',
        status="Sukses"
    )
    db.session.add(log)
    db.session.commit()

    return jsonify({
        'message': 'Kategori nilai berhasil ditambahkan.',
        'category': category.to_dict()
    }), 201


@categories_bp.route('/<int:cat_id>', methods=['PUT'])
def update_category(cat_id):
    category = ScoreCategory.query.get(cat_id)
    if not category:
        return jsonify({'message': 'Kategori tidak ditemukan.'}), 404

    data = request.get_json() or {}
    if 'name' in data:
        category.name = data['name'].strip()
    if 'code' in data:
        category.code = data['code'].strip().upper()
    if 'minScore' in data:
        category.min_score = int(data['minScore'])
    if 'maxScore' in data:
        category.max_score = int(data['maxScore'])
    if 'status' in data:
        category.status = data['status']

    db.session.commit()
    return jsonify({
        'message': 'Kategori nilai berhasil diperbarui.',
        'category': category.to_dict()
    }), 200


@categories_bp.route('/<int:cat_id>', methods=['DELETE'])
def delete_category(cat_id):
    category = ScoreCategory.query.get(cat_id)
    if not category:
        return jsonify({'message': 'Kategori tidak ditemukan.'}), 404

    name = category.name
    db.session.delete(category)
    db.session.commit()

    log = AuditLog(
        user_name="Super Admin",
        action=f"Menghapus kategori nilai: '{name}'.",
        module="Kategori Nilai",
        log_type="Perubahan Data",
        ip_address=request.remote_addr or '127.0.0.1',
        status="Sukses"
    )
    db.session.add(log)
    db.session.commit()

    return jsonify({'message': 'Kategori berhasil dihapus.'}), 200
