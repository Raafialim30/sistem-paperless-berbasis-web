from flask import Blueprint, request, jsonify
from models import db, AuditLog

audit_bp = Blueprint('audit_logs', __name__)

@audit_bp.route('', methods=['GET'])
def get_logs():
    search = request.args.get('search', '').strip().lower()
    module_filter = request.args.get('module', 'Semua Modul')
    type_filter = request.args.get('type', 'Semua Tipe')

    query = AuditLog.query

    if search:
        query = query.filter(
            (AuditLog.user_name.ilike(f'%{search}%')) |
            (AuditLog.action.ilike(f'%{search}%')) |
            (AuditLog.ip_address.ilike(f'%{search}%'))
        )
    if module_filter != 'Semua Modul':
        query = query.filter(AuditLog.module == module_filter)
    if type_filter != 'Semua Tipe':
        query = query.filter(AuditLog.log_type == type_filter)

    logs = query.order_by(AuditLog.created_at.desc()).limit(100).all()
    return jsonify([l.to_dict() for l in logs]), 200
