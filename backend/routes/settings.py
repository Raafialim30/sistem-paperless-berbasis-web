from flask import Blueprint, request, jsonify
from models import db, SystemSetting, AuditLog

settings_bp = Blueprint('settings', __name__)

@settings_bp.route('', methods=['GET'])
def get_settings():
    setting = SystemSetting.query.first()
    if not setting:
        setting = SystemSetting(id=1)
        db.session.add(setting)
        db.session.commit()
    return jsonify(setting.to_dict()), 200


@settings_bp.route('', methods=['PUT'])
def update_settings():
    setting = SystemSetting.query.first()
    if not setting:
        setting = SystemSetting(id=1)
        db.session.add(setting)

    data = request.get_json() or {}
    if 'companyName' in data:
        setting.company_name = data['companyName'].strip()
    if 'logoUrl' in data:
        setting.logo_url = data['logoUrl']
    if 'twoFactor' in data:
        setting.two_factor = bool(data['twoFactor'])
    if 'passwordPolicy' in data:
        policy = data['passwordPolicy']
        setting.min_password_length = bool(policy.get('minLength', True))
        setting.combination_password = bool(policy.get('combination', True))
        setting.rotation_password = bool(policy.get('rotation', False))
    if 'timezone' in data:
        setting.timezone = data['timezone']
    if 'dateFormat' in data:
        setting.date_format = data['dateFormat']

    db.session.commit()

    log = AuditLog(
        user_name="Super Admin",
        action="Memperbarui konfigurasi pengaturan sistem portal.",
        module="Pengaturan Sistem",
        log_type="Perubahan Data",
        ip_address=request.remote_addr or '127.0.0.1',
        status="Sukses"
    )
    db.session.add(log)
    db.session.commit()

    return jsonify({
        'message': 'Pengaturan sistem berhasil disimpan.',
        'settings': setting.to_dict()
    }), 200
