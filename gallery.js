// Gallery Page JavaScript - Events List

// Events Grid Animations
document.addEventListener('DOMContentLoaded', () => {
    const eventsGrid = document.querySelector('.events-grid');
    if (eventsGrid) {
        const eventCards = document.querySelectorAll('.event-card');
        
        // Animate cards on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('animate');
                    }, index * 100);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        eventCards.forEach(card => {
            observer.observe(card);
        });
    }

    // Add hover effects
    const eventCards = document.querySelectorAll('.event-card');
    eventCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
});
