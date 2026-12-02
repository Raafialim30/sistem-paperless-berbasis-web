"""
Modul Keamanan & Token JWT Sistem Paperless Berbasis Web
Mengimplementasikan standard RFC 7519 HMAC-SHA256 (HS256) JWT
tanpa dependensi eksternal tambahan.
"""

import base64
import hashlib
import hmac
import json
import time
from functools import wraps
from flask import request, jsonify, current_app

DEFAULT_SECRET_KEY = "paperless-jwt-secure-secret-2026-rekrutmen-paperless"

def get_secret_key():
    try:
        return current_app.config.get('SECRET_KEY') or DEFAULT_SECRET_KEY
    except Exception:
        return DEFAULT_SECRET_KEY

def b64_encode(data_bytes):
    return base64.urlsafe_b64encode(data_bytes).decode('utf-8').rstrip('=')

def b64_decode(data_str):
    pad = len(data_str) % 4
    if pad:
        data_str += '=' * (4 - pad)
    return base64.urlsafe_b64decode(data_str.encode('utf-8'))

def generate_jwt_token(user_id, role="Participant", extra=None, expires_in=86400):
    """
    Menghasilkan token JWT HS256 yang valid selama expires_in detik (default 24 jam).
    """
    secret = get_secret_key()
    header = {"alg": "HS256", "typ": "JWT"}
    now = int(time.time())
    payload = {
        "sub": user_id,
        "role": role,
        "iat": now,
        "exp": now + expires_in
    }
    if extra and isinstance(extra, dict):
        payload.update(extra)

    header_b64 = b64_encode(json.dumps(header, separators=(',', ':')).encode('utf-8'))
    payload_b64 = b64_encode(json.dumps(payload, separators=(',', ':')).encode('utf-8'))

    signing_input = f"{header_b64}.{payload_b64}".encode('utf-8')
    signature = hmac.new(secret.encode('utf-8'), signing_input, hashlib.sha256).digest()
    sig_b64 = b64_encode(signature)

    return f"{header_b64}.{payload_b64}.{sig_b64}"

def verify_jwt_token(token):
    """
    Memverifikasi validitas tanda tangan dan masa berlaku token JWT.
    Mengembalikan payload dict jika valid, atau None jika tidak valid/kedaluwarsa.
    """
    if not token or not isinstance(token, str):
        return None

    token = token.strip()
    if token.startswith('Bearer '):
        token = token[7:].strip()

    parts = token.split('.')
    if len(parts) != 3:
        return None

    header_b64, payload_b64, sig_b64 = parts
    secret = get_secret_key()

    try:
        signing_input = f"{header_b64}.{payload_b64}".encode('utf-8')
        expected_sig = hmac.new(secret.encode('utf-8'), signing_input, hashlib.sha256).digest()
        actual_sig = b64_decode(sig_b64)

        if not hmac.compare_digest(expected_sig, actual_sig):
            return None

        payload_json = b64_decode(payload_b64).decode('utf-8')
        payload = json.loads(payload_json)

        # Cek expiration
        now = int(time.time())
        if payload.get('exp', 0) < now:
            return None

        return payload
    except Exception:
        return None

def token_required(allowed_roles=None):
    """
    Decorator untuk mengamankan route endpoint API dengan JWT Bearer token.
    Mendukung backwards-compatibility untuk header legacy X-Admin-Id jika diperlukan.
    """
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            auth_header = request.headers.get('Authorization', '')
            legacy_id = request.headers.get('X-Admin-Id')

            # Jika menggunakan Bearer token
            if auth_header.startswith('Bearer '):
                token = auth_header[7:].strip()
                payload = verify_jwt_token(token)
                if not payload:
                    return jsonify({'message': 'Token sesi tidak valid atau telah kedaluwarsa. Silakan login kembali.'}), 401
                
                # Cek role jika dispesifikasikan
                if allowed_roles and payload.get('role') not in allowed_roles:
                    return jsonify({'message': 'Hak akses Anda tidak mencukupi untuk modul ini.'}), 403

                request.user_id = payload.get('sub')
                request.user_role = payload.get('role')
                return fn(*args, **kwargs)

            # Fallback legacy header (tetap dibolehkan untuk dev lokal bila token belum dikirim)
            if legacy_id:
                request.user_id = legacy_id
                request.user_role = 'Admin'
                return fn(*args, **kwargs)

            return jsonify({'message': 'Akses ditolak. Token otorisasi JWT tidak ditemukan.'}), 401
        return wrapper
    return decorator
