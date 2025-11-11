from flask import Flask, request, jsonify
from .services import nlp_service, triage_service

app = Flask(__name__)

@app.route('/api/intake', methods=['POST'])
def patient_intake():
    """
    Handles the patient intake form submission, performs NLP symptom extraction,
    and classifies the triage level.
    """
    data = request.get_json()
    symptoms_text = data.get('symptoms', '')

    # 1. Extract symptoms from free text
    extracted_symptoms = nlp_service.extract_symptoms(symptoms_text)

    # 2. Classify triage level
    triage_level, confidence_score = triage_service.classify_triage_level(extracted_symptoms)

    # NOTE: Database logic would be here to save patient, symptoms, and triage result.
    patient_id = 1  # Dummy patient ID

    return jsonify({
        'message': 'Patient intake and triage successful',
        'patient_id': patient_id,
        'triage_level': triage_level,
        'confidence_score': confidence_score,
        'extracted_symptoms': extracted_symptoms
    }), 201

if __name__ == '__main__':
    app.run(debug=True)
