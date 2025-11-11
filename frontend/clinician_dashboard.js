// Mock data for triage cases
const mockTriageCases = [
    {
        id: 1,
        patient_id: 101,
        triage_level: 'Red',
        confidence_score: 0.95,
        contributing_features: 'Chest pain, Shortness of breath, High blood pressure'
    },
    {
        id: 2,
        patient_id: 102,
        triage_level: 'Orange',
        confidence_score: 0.88,
        contributing_features: 'Abdominal pain, Fever'
    },
    {
        id: 3,
        patient_id: 103,
        triage_level: 'Yellow',
        confidence_score: 0.76,
        contributing_features: 'Headache, Dizziness'
    }
];

const triageQueue = document.getElementById('triage-queue');
const overrideModal = document.getElementById('override-modal');
const closeModal = document.querySelector('.close-button');
const overrideForm = document.getElementById('override-form');
const overrideCaseIdInput = document.getElementById('override-case-id');

function renderTriageCases() {
    triageQueue.innerHTML = ''; // Clear existing cases
    mockTriageCases.forEach(caseData => {
        const caseElement = document.createElement('div');
        caseElement.classList.add('triage-case');
        caseElement.innerHTML = `
            <h3>Case #${caseData.id} (Patient ID: ${caseData.patient_id})</h3>
            <p><strong>AI Triage Level:</strong> <span class="triage-level-${caseData.triage_level.toLowerCase()}">${caseData.triage_level}</span></p>
            <p><strong>Confidence Score:</strong> ${caseData.confidence_score}</p>
            <p><strong>Contributing Features:</strong> ${caseData.contributing_features}</p>
            <div class="actions">
                <button class="confirm-btn" data-id="${caseData.id}">Confirm</button>
                <button class="override-btn" data-id="${caseData.id}">Override</button>
            </div>
        `;
        triageQueue.appendChild(caseElement);
    });
}

// Event listeners for confirm/override buttons
triageQueue.addEventListener('click', (e) => {
    if (e.target.classList.contains('confirm-btn')) {
        const caseId = e.target.dataset.id;
        // In a real app, this would send a confirmation to the backend
        console.log(`Confirmed case ${caseId}`);
        alert(`Case ${caseId} confirmed.`);
    }

    if (e.target.classList.contains('override-btn')) {
        const caseId = e.target.dataset.id;
        overrideCaseIdInput.value = caseId;
        overrideModal.style.display = 'block';
    }
});

// Modal close functionality
closeModal.addEventListener('click', () => {
    overrideModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === overrideModal) {
        overrideModal.style.display = 'none';
    }
});

// Override form submission
overrideForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const caseId = overrideCaseIdInput.value;
    const newTriageLevel = document.getElementById('new-triage-level').value;
    const rationale = document.getElementById('rationale').value;

    // In a real app, this would send the override data to the backend
    console.log(`Override Case: ${caseId}, New Level: ${newTriageLevel}, Rationale: ${rationale}`);
    alert(`Case ${caseId} override submitted.`);

    overrideModal.style.display = 'none';
    overrideForm.reset();
});

// Initial render
renderTriageCases();
