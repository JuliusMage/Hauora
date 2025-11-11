import re

# A simple keyword-based symptom extraction
SYMPTOM_KEYWORDS = [
    'chest pain', 'shortness of breath', 'headache', 'abdominal pain',
    'fever', 'cough', 'dizziness', 'nausea', 'vomiting', 'back pain'
]

def extract_symptoms(text):
    """
    Extracts symptoms from free text using a keyword-based approach.
    """
    extracted_symptoms = []
    text_lower = text.lower()

    for symptom in SYMPTOM_KEYWORDS:
        if re.search(r'\b' + symptom + r'\b', text_lower):
            extracted_symptoms.append(symptom.capitalize())

    return extracted_symptoms if extracted_symptoms else ['Unspecified symptoms']
