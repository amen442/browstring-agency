// Value Page JavaScript

// Animated Counter Function
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const isDecimal = typeof target === 'number' && target % 1 !== 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = formatNumber(target);
            clearInterval(timer);
        } else {
            if (isDecimal) {
                element.textContent = formatNumber(parseFloat(current.toFixed(2)));
            } else {
                element.textContent = formatNumber(Math.floor(current));
            }
        }
    }, 16);
}

// Format number with thousand separators
function formatNumber(num) {
    if (num % 1 !== 0) {
        // Handle decimal numbers
        const parts = num.toFixed(1).split('.');
        if (parseInt(parts[0]) >= 1000) {
            return parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ") + '.' + parts[1];
        }
        return num.toFixed(1);
    }
    if (num >= 1000) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    }
    return num.toString();
}

// Initialize counters when elements are visible
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const targetValue = entry.target.getAttribute('data-target');
            const target = parseFloat(targetValue);
            animateCounter(entry.target, target);
        }
    });
}, { threshold: 0.5 });

// Observe all counter elements
document.addEventListener('DOMContentLoaded', () => {
    // KPI counters
    document.querySelectorAll('.kpi-value').forEach(counter => {
        counterObserver.observe(counter);
    });

    // Stat counters
    document.querySelectorAll('.stat-number').forEach(counter => {
        counterObserver.observe(counter);
    });

    // Initialize charts
    initCharts();
});

// Initialize Charts
function initCharts() {
    // Event Type Distribution Chart (Pie Chart)
    const eventTypeCtx = document.getElementById('eventTypeChart');
    if (eventTypeCtx) {
        new Chart(eventTypeCtx, {
            type: 'doughnut',
            data: {
                labels: ['Événements Corporatifs', 'Salons Professionnels', 'Événements Technologiques', 'Cérémonies Académiques', 'Événements Marketing'],
                datasets: [{
                    data: [2, 1, 1, 1, 1],
                    backgroundColor: [
                        'rgba(59, 130, 246, 0.8)',
                        'rgba(96, 165, 250, 0.8)',
                        'rgba(15, 23, 42, 0.8)',
                        'rgba(102, 126, 234, 0.8)',
                        'rgba(59, 130, 246, 0.5)'
                    ],
                    borderColor: [
                        'rgba(59, 130, 246, 1)',
                        'rgba(96, 165, 250, 1)',
                        'rgba(15, 23, 42, 1)',
                        'rgba(102, 126, 234, 1)',
                        'rgba(59, 130, 246, 0.8)'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            font: {
                                family: 'Poppins',
                                size: 14
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.parsed || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return label + ': ' + value + ' événements (' + percentage + '%)';
                            }
                        }
                    }
                }
            }
        });
    }

    // Yearly Evolution Chart (Bar Chart)
    const yearlyCtx = document.getElementById('yearlyChart');
    if (yearlyCtx) {
        new Chart(yearlyCtx, {
            type: 'bar',
            data: {
                labels: ['2024', '2025'],
                datasets: [{
                    label: 'Nombre d\'événements',
                    data: [2, 4],
                    backgroundColor: 'rgba(59, 130, 246, 0.8)',
                    borderColor: 'rgba(59, 130, 246, 1)',
                    borderWidth: 2,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.parsed.y + ' événements';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            font: {
                                family: 'Poppins'
                            },
                            stepSize: 1
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    x: {
                        ticks: {
                            font: {
                                family: 'Poppins'
                            }
                        },
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }
}

// Value Page Animations
const valueIntro = document.querySelector('.value-intro');
if (valueIntro) {
    const introObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const texts = entry.target.querySelectorAll('.reveal-text');
                texts.forEach((text, index) => {
                    setTimeout(() => {
                        text.classList.add('visible');
                    }, index * 200);
                });
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    introObserver.observe(valueIntro);
}

const kpisDashboard = document.querySelector('.kpis-dashboard');
if (kpisDashboard) {
    const kpisObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const cards = entry.target.querySelectorAll('.kpi-card');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('animate');
                    }, index * 150);
                });
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    kpisObserver.observe(kpisDashboard);
}

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const items = entry.target.querySelectorAll('.stat-item');
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('animate');
                    }, index * 100);
                });
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    statsObserver.observe(statsSection);
}
