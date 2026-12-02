from datetime import datetime, timedelta
from flask import Blueprint, jsonify
from models import db, Admin, Participant, Question, Test, TestResult, AuditLog

dashboard_bp = Blueprint('dashboard', __name__)

@dashboard_bp.route('/superadmin', methods=['GET'])
def get_superadmin_stats():
    admin_count = Admin.query.count()
    candidate_count = Participant.query.count()
    question_count = Question.query.count()
    active_tests = Test.query.filter_by(status='Aktif').count()

    completed_count = Participant.query.filter_by(status='Selesai').count()
    passed_count = Participant.query.filter(Participant.test_status.in_(['Lulus', 'Lulus Bersyarat'])).count()
    failed_count = Participant.query.filter(Participant.test_status.in_(['Gagal', 'Tidak Lulus'])).count()

    # Recent activities from audit logs
    recent_logs = AuditLog.query.order_by(AuditLog.created_at.desc()).limit(5).all()
    activities = []
    for log in recent_logs:
        act_type = "info"
        if log.status == "Gagal":
            act_type = "warning"
        elif "berhasil" in log.action.lower() or "menyelesaikan" in log.action.lower():
            act_type = "success"

        activities.append({
            'type': act_type,
            'title': log.action,
            'time': f"{log.to_dict()['day']}, {log.to_dict()['time']}"
        })

    statistics = [
        {
            'title': 'Jumlah Admin',
            'value': str(admin_count),
            'badge': 'Total',
            'icon': 'admin',
        },
        {
            'title': 'Jumlah Kandidat',
            'value': f"{candidate_count:,}",
            'badge': 'Terdaftar',
            'icon': 'users',
        },
        {
            'title': 'Bank Soal',
            'value': f"{question_count:,}",
            'badge': 'Tersedia',
            'icon': 'question',
        },
        {
            'title': 'Tes Aktif',
            'value': str(active_tests),
            'badge': 'Aktif',
            'icon': 'test',
        },
    ]

    secondary = {
        'totalCompleted': completed_count,
        'passed': passed_count,
        'failed': failed_count
    }

    # Hitung tren bulanan nyata dari data tabel test_results
    now = datetime.utcnow()
    monthly_trend = []
    for i in range(5, -1, -1):
        m_date = now - timedelta(days=i*30)
        y, m, m_name = m_date.year, m_date.month, m_date.strftime('%b')
        total_m = TestResult.query.filter(
            db.extract('year', TestResult.completed_at) == y,
            db.extract('month', TestResult.completed_at) == m
        ).count()
        passed_m = TestResult.query.filter(
            db.extract('year', TestResult.completed_at) == y,
            db.extract('month', TestResult.completed_at) == m,
            TestResult.status == 'Lulus'
        ).count()
        monthly_trend.append({
            'month': m_name,
            'total': total_m,
            'passed': passed_m
        })

    has_trend_data = completed_count > 0 and any(m['total'] > 0 for m in monthly_trend)

    return jsonify({
        'statistics': statistics,
        'secondary': secondary,
        'activities': activities,
        'monthlyTrend': monthly_trend,
        'hasTrendData': has_trend_data
    }), 200


@dashboard_bp.route('/admin', methods=['GET'])
def get_admin_stats():
    total_participants = Participant.query.count()
    total_tests = Test.query.count()
    completed_tests = Participant.query.filter_by(status='Selesai').count()
    in_progress = Participant.query.filter_by(status='Sedang Proses').count()

    recent_tests_query = Test.query.order_by(Test.created_at.desc()).limit(3).all()
    recent_tests = []
    for t in recent_tests_query:
        p_count = Participant.query.filter_by(test_id=t.id).count()
        recent_tests.append({
            'name': t.name,
            'participants': p_count,
            'duration': f"{t.duration} menit",
            'status': t.status,
            'statusType': 'active' if t.status == 'Aktif' else ('draft' if t.status == 'Draft' else 'archived')
        })

    recent_logs = AuditLog.query.order_by(AuditLog.created_at.desc()).limit(4).all()
    recent_activities = []
    for log in recent_logs:
        recent_activities.append({
            'title': log.module,
            'description': log.action,
            'time': log.to_dict()['time'],
            'type': 'success' if log.status == 'Sukses' else 'warning'
        })

    statistics = [
        {
            'icon': '▣',
            'label': 'Total Peserta',
            'value': str(total_participants),
            'description': 'Peserta terdaftar di database',
            'trend': 'Terdaftar',
            'trendType': 'up',
        },
        {
            'icon': '▤',
            'label': 'Total Tes',
            'value': str(total_tests),
            'description': 'Paket tes tersedia',
            'trend': 'Tersedia',
            'trendType': 'up',
        },
        {
            'icon': '✓',
            'label': 'Tes Selesai',
            'value': str(completed_tests),
            'description': 'Peserta telah menyelesaikan tes',
            'trend': 'Selesai',
            'trendType': 'up',
        },
        {
            'icon': '◉',
            'label': 'Dalam Proses',
            'value': str(in_progress),
            'description': 'Peserta sedang mengerjakan tes',
            'trend': 'Aktif',
            'trendType': 'warning',
        },
    ]

    return jsonify({
        'statistics': statistics,
        'recentTests': recent_tests,
        'recentActivities': recent_activities
    }), 200
