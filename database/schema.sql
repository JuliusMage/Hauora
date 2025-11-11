CREATE TABLE patients (
    id SERIAL PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    date_of_birth DATE,
    gender VARCHAR(255),
    ethnicity VARCHAR(255),
    postcode VARCHAR(255)
);

CREATE TABLE symptoms (
    id SERIAL PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    patient_id INTEGER REFERENCES patients(id),
    symptom TEXT,
    duration VARCHAR(255),
    severity INTEGER,
    comorbidities TEXT,
    medications TEXT
);

CREATE TABLE triage_results (
    id SERIAL PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    patient_id INTEGER REFERENCES patients(id),
    triage_level VARCHAR(255) NOT NULL,
    confidence_score REAL,
    contributing_features TEXT
);

CREATE TABLE override_logs (
    id SERIAL PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    triage_result_id INTEGER REFERENCES triage_results(id),
    clinician_id INTEGER,
    previous_triage_level VARCHAR(255),
    new_triage_level VARCHAR(255),
    rationale TEXT
);
