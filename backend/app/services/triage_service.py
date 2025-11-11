# Rule-based triage classification
TRIAGE_RULES = {
    'Red': ['Chest pain', 'Shortness of breath'],
    'Orange': ['Abdominal pain', 'Severe headache'],
    'Yellow': ['Fever', 'Vomiting', 'Headache'],
    'Green': ['Cough', 'Back pain', 'Nausea']
}

def classify_triage_level(symptoms):
    """
    Classifies the triage level based on a set of rules.
    """
    symptom_set = set(symptoms)

    for level, keywords in TRIAGE_RULES.items():
        if any(keyword in symptom_set for keyword in keywords):
            return level, 0.85  # Placeholder confidence score

    return 'Green', 0.70 # Default to Green if no specific symptoms match
