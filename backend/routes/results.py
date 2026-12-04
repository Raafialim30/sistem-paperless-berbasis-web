import json
from datetime import datetime
from flask import Blueprint, request, jsonify
from models import db, TestResult, Participant, Test, Question, ParticipantAnswer, ScoreCategory, AuditLog

results_bp = Blueprint('results', __name__)

BIG_FIVE_META = {
    'Extraversion': {
        'code': 'EXT',
        'name': 'Extraversion (Ekstraversi)',
        'trait': 'Energi Sosial & Komunikasi',
        'desc': 'Mengukur keramahan, energi sosial, ketegasan berkomunikasi, inisiatif relasi, dan antusiasme dalam kerja tim kolaboratif.'
    },
    'Agreeableness': {
        'code': 'AGR',
        'name': 'Agreeableness (Keramahan)',
        'trait': 'Kerjasama & Empati Interpersonal',
        'desc': 'Mengukur empati, kemampuan kooperatif, kepedulian terhadap rekan kerja, toleransi, dan kepercayaan interpersonal.'
    },
    'Conscientiousness': {
        'code': 'CON',
        'name': 'Conscientiousness (Ketelitian)',
        'trait': 'Kedisiplinan & Tanggung Jawab',
        'desc': 'Mengukur kedisiplinan kerja, keteraturan, ketelitian tugas, tanggung jawab integritas, dan persistensi target.'
    },
    'Emotional Stability': {
        'code': 'EST',
        'name': 'Emotional Stability (Stabilitas Emosi)',
        'trait': 'Resiliensi & Pengendalian Diri',
        'desc': 'Mengukur ketahanan terhadap stres, ketenangan di bawah tekanan kerja, resiliensi mental, dan stabilitas suasana hati.'
    },
    'Openness to Experience': {
        'code': 'OPN',
        'name': 'Openness (Keterbukaan Ide)',
        'trait': 'Kreativitas & Adaptabilitas',
        'desc': 'Mengukur kreativitas inovatif, adaptabilitas terhadap perubahan, wawasan luas, dan rasa ingin tahu intelektual.'
    }
}

LIKERT_MAP = {
    'A': 1, 'B': 2, 'C': 3, 'D': 4, 'E': 5,
    '1': 1, '2': 2, '3': 3, '4': 4, '5': 5
}

def resolve_psi_dimension(question, question_idx=0):
    """Menentukan dimensi Big Five berdasarkan kategori atau urutan soal."""
    cat = (question.category or '').strip()
    if cat in BIG_FIVE_META:
        return cat
    
    # Fallback jika kategori masih generik 'Psikotes'
    q_code = (question.question_code or '').upper()
    if 'PSI-' in q_code:
        try:
            num = int(q_code.split('PSI-')[1])
            if num <= 10:
                return 'Extraversion'
            elif num <= 20:
                return 'Agreeableness'
            elif num <= 30:
                return 'Conscientiousness'
            elif num <= 40:
                return 'Emotional Stability'
            else:
                return 'Openness to Experience'
        except Exception:
            pass

    # Berdasarkan index
    if question_idx < 10:
        return 'Extraversion'
    elif question_idx < 20:
        return 'Agreeableness'
    elif question_idx < 30:
        return 'Conscientiousness'
    elif question_idx < 40:
        return 'Emotional Stability'
    return 'Openness to Experience'

@results_bp.route('', methods=['GET'])
def get_results():
    search = request.args.get('search', '').strip().lower()
    status_filter = request.args.get('status', 'Semua Status')
    category_filter = request.args.get('category', 'Semua Kategori')

    query = TestResult.query.join(Participant)

    if search:
        query = query.filter(
            (Participant.name.ilike(f'%{search}%')) |
            (Participant.nik.ilike(f'%{search}%'))
        )
    if status_filter != 'Semua Status':
        query = query.filter(TestResult.status == status_filter)
    if category_filter != 'Semua Kategori':
        query = query.filter(TestResult.category == category_filter)

    results = query.order_by(TestResult.completed_at.desc()).all()
    return jsonify([r.to_dict() for r in results]), 200


@results_bp.route('/<int:result_id>', methods=['GET'])
def get_result_detail(result_id):
    r = TestResult.query.get(result_id)
    if not r:
        return jsonify({'message': 'Hasil tes tidak ditemukan.'}), 404

    data = r.to_dict()
    # Include participant full profile
    if r.participant:
        data['participant'] = r.participant.to_dict()

    # Include detailed answers with question information
    answers = ParticipantAnswer.query.filter_by(participant_id=r.participant_id).all()
    ans_list = []
    for a in answers:
        item = a.to_dict()
        if a.question:
            item['questionCode'] = a.question.question_code or f"#{a.question.id}"
            item['questionText'] = a.question.question
            item['category'] = a.question.category
            item['level'] = a.question.level
            item['imageUrl'] = a.question.image_url or ''
        ans_list.append(item)
    data['answers'] = ans_list

    return jsonify(data), 200


@results_bp.route('/submit', methods=['POST'])
def submit_test():
    """
    Candidate submits answers:
    Payload:
    {
      "participantId": 1,
      "testId": "TEST-PEN", // or "TEST-PSI", "TEST-BW"
      "answers": {
         "question_db_id": "A",
         ...
      },
      "durationSpent": "24m 10s"
    }
    """
    data = request.get_json() or {}
    participant_id = data.get('participantId')
    test_id = data.get('testId')
    submitted_answers = data.get('answers', {})
    duration_spent = data.get('durationSpent', '15m 00s')

    participant = Participant.query.get(participant_id)
    if not participant:
        return jsonify({'message': 'Peserta tidak ditemukan.'}), 404

    # Resolve test
    if not test_id and participant.test_id:
        test_id = participant.test_id

    test_obj = Test.query.get(test_id) if test_id else None

    # Hapus jawaban sebelumnya jika melakukan retake / submit ulang
    ParticipantAnswer.query.filter_by(participant_id=participant.id).delete()

    is_psikotes = (
        (test_id and test_id.upper() == 'TEST-PSI') or
        (test_obj and 'psikotes' in test_obj.name.lower()) or
        (test_obj and 'psikotes' in (test_obj.category_name or '').lower())
    )

    if is_psikotes:
        # =====================================================================
        # 1. LOGIKA SKORING TEST-PSI (PSIKOTES SKALA LIKERT & BIG FIVE)
        # =====================================================================
        # Inisialisasi akumulator 5 dimensi
        dimension_accum = {
            dim_key: {'total': 0, 'count': 0}
            for dim_key in BIG_FIVE_META.keys()
        }

        total_questions = len(submitted_answers) if submitted_answers else (test_obj.question_count if test_obj else 50)
        overall_total_points = 0
        overall_count = 0

        # Iterasi jawaban
        for idx, (q_id_str, selected_choice) in enumerate(submitted_answers.items()):
            try:
                q_id = int(q_id_str)
            except ValueError:
                continue

            q = Question.query.get(q_id)
            if not q:
                continue

            # Konversi skala Likert: A=1, B=2, C=3, D=4, E=5
            choice_clean = str(selected_choice).strip().upper()
            likert_val = LIKERT_MAP.get(choice_clean, 3) # default netral jika tidak valid

            dim_key = resolve_psi_dimension(q, idx)
            dimension_accum[dim_key]['total'] += likert_val
            dimension_accum[dim_key]['count'] += 1

            overall_total_points += likert_val
            overall_count += 1

            # Simpan jawaban ke participant_answers
            pa = ParticipantAnswer(
                participant_id=participant.id,
                question_id=q.id,
                selected_option=choice_clean,
                is_correct=True, # Pada psikotes setiap respon valid adalah data kepribadian
                answered_at=datetime.utcnow()
            )
            db.session.add(pa)

        # Hitung rata-rata dan interpretasi per dimensi
        dimension_scores_dict = {}
        dominant_dimension = None
        highest_avg = -1.0

        for dim_key, meta in BIG_FIVE_META.items():
            tot = dimension_accum[dim_key]['total']
            cnt = dimension_accum[dim_key]['count']
            avg = round(tot / cnt, 2) if cnt > 0 else 0.0
            pct = round((avg / 5.0) * 100)

            # Tingkat dimensi
            if avg >= 4.2:
                level = 'Sangat Tinggi'
            elif avg >= 3.4:
                level = 'Tinggi'
            elif avg >= 2.6:
                level = 'Sedang'
            elif avg >= 1.8:
                level = 'Rendah'
            else:
                level = 'Sangat Rendah'

            dimension_scores_dict[dim_key] = {
                'code': meta['code'],
                'name': meta['name'],
                'trait': meta['trait'],
                'total': tot,
                'count': cnt,
                'average': avg,
                'percentage': pct,
                'level': level,
                'description': meta['desc']
            }

            if avg > highest_avg:
                highest_avg = avg
                dominant_dimension = meta['name']

        # Skor agregat keseluruhan psikotes (skala 0 - 100)
        overall_avg = round(overall_total_points / overall_count, 2) if overall_count > 0 else 0.0
        score = round((overall_avg / 5.0) * 100)
        correct_count = overall_count
        wrong_count = 0

        # Status kelulusan dan kategori untuk psikotes
        assigned_status = "Lulus" # Psikotes merupakan pemetaan profil karakter pelamar
        assigned_category = f"Dominan: {dominant_dimension}" if dominant_dimension else "Profil Terpetakan"
        dimension_scores_json = json.dumps(dimension_scores_dict, ensure_ascii=False)

    else:
        # =====================================================================
        # 2. LOGIKA SKORING TEST-PEN & TEST-BW (TES PENALARAN & BUTA WARNA)
        # =====================================================================
        # Ambil seluruh soal untuk test ini
        test_questions = Question.query.filter_by(test_id=test_id).all()
        if test_questions:
            total_questions = len(test_questions)
        elif test_obj and test_obj.question_count:
            total_questions = test_obj.question_count
        else:
            total_questions = len(submitted_answers) or 1

        correct_count = 0
        weighted_score = 0.0

        for q_id_str, selected_choice in submitted_answers.items():
            try:
                q_id = int(q_id_str)
            except ValueError:
                continue

            q = Question.query.get(q_id)
            if not q:
                continue

            choice_clean = str(selected_choice).strip().upper()
            is_correct = (q.correct_answer.strip().upper() == choice_clean)
            if is_correct:
                correct_count += 1
                # Bobot khusus lembar asli Tes Penalaran: soal 1-32 @ 2.5 poin, soal 33-36 @ 5 poin (total 100)
                if test_id and test_id.upper() == 'TEST-PEN' and total_questions == 36:
                    try:
                        q_num = int(str(q.question_code or '').split('-')[-1])
                    except ValueError:
                        q_num = 1
                    weighted_score += 5.0 if q_num >= 33 else 2.5

            pa = ParticipantAnswer(
                participant_id=participant.id,
                question_id=q.id,
                selected_option=choice_clean,
                is_correct=is_correct,
                answered_at=datetime.utcnow()
            )
            db.session.add(pa)

        # Hitung skor persentase atau skor berbobot lembar asli TEST-PEN
        if test_id and test_id.upper() == 'TEST-PEN' and total_questions == 36:
            score = round(weighted_score)
        else:
            score = round((correct_count / total_questions) * 100) if total_questions > 0 else 0
        wrong_count = max(0, total_questions - correct_count)

        # Tentukan status Lulus / Tidak Lulus berdasarkan passing_score
        passing_score = test_obj.passing_score if (test_obj and test_obj.passing_score is not None) else 70
        assigned_status = "Lulus" if score >= passing_score else "Tidak Lulus"

        # Tentukan Kategori Nilai dari score_categories
        categories = ScoreCategory.query.order_by(ScoreCategory.min_score.desc()).all()
        assigned_category = None
        for cat in categories:
            if cat.min_score <= score <= cat.max_score:
                assigned_category = cat.name
                break

        if not assigned_category:
            if score >= 85:
                assigned_category = "Sangat Baik"
            elif score >= 70:
                assigned_category = "Baik"
            elif score >= 55:
                assigned_category = "Cukup"
            else:
                assigned_category = "Kurang"

        dimension_scores_json = None

    # =====================================================================
    # 3. SIMPAN KE TABEL PARTICIPANTS & TEST_RESULTS
    # =====================================================================
    participant.status = "Selesai"
    participant.score = score
    participant.category = assigned_category
    participant.test_status = assigned_status
    if test_id:
        participant.test_id = test_id

    result = TestResult.query.filter_by(participant_id=participant.id).first()
    if not result:
        result = TestResult(
            participant_id=participant.id,
            test_id=test_id,
            total_questions=total_questions,
            correct_answers=correct_count,
            wrong_answers=wrong_count,
            score=score,
            category=assigned_category,
            status=assigned_status,
            duration_spent=duration_spent,
            dimension_scores=dimension_scores_json,
            completed_at=datetime.utcnow()
        )
        db.session.add(result)
    else:
        result.test_id = test_id
        result.total_questions = total_questions
        result.correct_answers = correct_count
        result.wrong_answers = wrong_count
        result.score = score
        result.category = assigned_category
        result.status = assigned_status
        result.duration_spent = duration_spent
        result.dimension_scores = dimension_scores_json
        result.completed_at = datetime.utcnow()

    db.session.commit()

    # Log audit
    log = AuditLog(
        user_name=participant.name,
        action=f"Kandidat '{participant.name}' menyelesaikan tes '{test_obj.name if test_obj else test_id}' dengan skor {score} ({assigned_category} - {assigned_status}).",
        module="Hasil Tes",
        log_type="Perubahan Data",
        ip_address=request.remote_addr or '127.0.0.1',
        status="Sukses"
    )
    db.session.add(log)
    db.session.commit()

    return jsonify({
        'message': 'Tes berhasil dikumpulkan dan dinilai.',
        'result': result.to_dict(),
        'participant': participant.to_dict()
    }), 200
