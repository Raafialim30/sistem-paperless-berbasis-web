"""
WSGI Entrypoint untuk Server Production (Gunicorn / Waitress / cPanel Passenger).
Contoh perintah di Linux Hosting (Render / Railway / VPS):
    gunicorn wsgi:app --bind 0.0.0.0:$PORT --workers 2
"""
from app import create_app

app = create_app()
application = app  # Kompatibilitas cPanel Python Passenger (passenger_wsgi)

if __name__ == "__main__":
    app.run()
