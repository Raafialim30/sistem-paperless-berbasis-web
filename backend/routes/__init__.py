from .auth import auth_bp
from .admins import admins_bp
from .participants import participants_bp
from .questions import questions_bp
from .test_settings import tests_bp
from .categories import categories_bp
from .results import results_bp
from .audit_logs import audit_bp
from .dashboard import dashboard_bp
from .settings import settings_bp
from .answers import answers_bp

def register_routes(app):
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(admins_bp, url_prefix='/api/admins')
    app.register_blueprint(participants_bp, url_prefix='/api/participants')
    app.register_blueprint(questions_bp, url_prefix='/api/questions')
    app.register_blueprint(tests_bp, url_prefix='/api/tests')
    app.register_blueprint(categories_bp, url_prefix='/api/categories')
    app.register_blueprint(results_bp, url_prefix='/api/results')
    app.register_blueprint(audit_bp, url_prefix='/api/audit-logs')
    app.register_blueprint(dashboard_bp, url_prefix='/api/dashboard')
    app.register_blueprint(settings_bp, url_prefix='/api/settings')
    app.register_blueprint(answers_bp, url_prefix='/api/answers')
