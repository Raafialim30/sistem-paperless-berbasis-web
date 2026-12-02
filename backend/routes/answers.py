from flask import Blueprint, request, jsonify
from models import db, ParticipantAnswer, Question

answers_bp = Blueprint('answers', __name__)

@answers_bp.route('/participant/<int:participant_id>', methods=['GET'])
def get_participant_answers(participant_id):
    answers = ParticipantAnswer.query.filter_by(participant_id=participant_id).all()
    result = []
    for a in answers:
        d = a.to_dict()
        if a.question:
            d['questionCode'] = a.question.question_code or f"#{a.question.id}"
            d['questionText'] = a.question.question
            d['category'] = a.question.category
            d['level'] = a.question.level
            d['imageUrl'] = a.question.image_url or ''
        result.append(d)
    return jsonify(result), 200
