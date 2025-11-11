// Mock analytics data
const mockAnalytics = {
    avg_wait_time: 15,
    queue_length: 25,
    override_rate: 8.5,
    triage_distribution: {
        Red: 10,
        Orange: 25,
        Yellow: 40,
        Green: 25,
    }
};

// Update metric cards
document.getElementById('avg-wait-time').textContent = `${mockAnalytics.avg_wait_time} minutes`;
document.getElementById('queue-length').textContent = `${mockAnalytics.queue_length} patients`;
document.getElementById('override-rate').textContent = `${mockAnalytics.override_rate}%`;

// Render triage distribution chart
const ctx = document.getElementById('triage-distribution-chart').getContext('2d');
const triageDistributionChart = new Chart(ctx, {
    type: 'pie',
    data: {
        labels: Object.keys(mockAnalytics.triage_distribution),
        datasets: [{
            label: 'Triage Level Distribution',
            data: Object.values(mockAnalytics.triage_distribution),
            backgroundColor: [
                'rgba(217, 83, 79, 0.7)',  // Red
                'rgba(240, 173, 78, 0.7)', // Orange
                'rgba(255, 215, 0, 0.7)',  // Yellow
                'rgba(92, 184, 92, 0.7)'   // Green
            ],
            borderColor: [
                'rgba(217, 83, 79, 1)',
                'rgba(240, 173, 78, 1)',
                'rgba(255, 215, 0, 1)',
                'rgba(92, 184, 92, 1)'
            ],
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
    }
});
