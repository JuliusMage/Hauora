let currentLanguage = 'en';

async function setLanguage(lang) {
    currentLanguage = lang;
    const response = await fetch(`locales/${lang}.json`);
    const translations = await response.json();

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        element.textContent = translations[key];
    });
}

document.getElementById('lang-en').addEventListener('click', () => setLanguage('en'));
document.getElementById('lang-mi').addEventListener('click', () => setLanguage('mi'));

document.getElementById('intake-form').addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

    try {
        const response = await fetch('/api/intake', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (response.ok) {
            const result = await response.json();
            console.log('Success:', result);
            alert('Intake form submitted successfully!');
        } else {
            console.error('Error:', response.statusText);
            alert('Error submitting intake form.');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error submitting intake form.');
    }
});

// Set default language on page load
setLanguage(currentLanguage);
