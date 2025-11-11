import json
import random
from faker import Faker
from datetime import date

fake = Faker('en_NZ')

def create_synthetic_patient():
    """Generates a single synthetic patient record."""
    patient = {
        'date_of_birth': fake.date_of_birth(minimum_age=0, maximum_age=100).isoformat(),
        'gender': random.choice(['Male', 'Female', 'Other']),
        'ethnicity': random.choice(['NZ European', 'Māori', 'Pacific Peoples', 'Asian', 'MELAA', 'Other']),
        'postcode': fake.postcode(),
    }
    return patient

def create_synthetic_symptoms():
    """Generates synthetic symptom data for a patient."""
    symptoms = {
        'symptom': random.choice([
            'Chest pain', 'Shortness of breath', 'Headache', 'Abdominal pain',
            'Fever', 'Cough', 'Dizziness', 'Nausea', 'Vomiting', 'Back pain'
        ]),
        'duration': f"{random.randint(1, 14)} {random.choice(['days', 'weeks', 'hours'])}",
        'severity': random.randint(1, 10),
        'comorbidities': random.choice(['None', 'Hypertension', 'Diabetes', 'Asthma', 'Heart disease']),
        'medications': random.choice(['None', 'Paracetamol', 'Ibuprofen', 'Aspirin', 'Metformin'])
    }
    return symptoms

def generate_dataset(num_cases):
    """Generates a dataset of synthetic patient cases."""
    dataset = []
    for _ in range(num_cases):
        patient_data = create_synthetic_patient()
        symptom_data = create_synthetic_symptoms()

        # Combine patient and symptom data for a complete record
        full_record = {**patient_data, **symptom_data}
        dataset.append(full_record)

    return dataset

if __name__ == '__main__':
    NUM_CASES = 100
    synthetic_data = generate_dataset(NUM_CASES)

    # Save to a JSON file
    with open('database/dummy_data.json', 'w') as f:
        json.dump(synthetic_data, f, indent=4)

    print(f"Successfully generated {NUM_CASES} synthetic cases and saved to database/dummy_data.json")
