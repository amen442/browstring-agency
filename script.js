// Loading Animation
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 800);
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Scroll Progress Bar
window.addEventListener('scroll', () => {
    const scrollProgress = document.getElementById('scrollProgress');
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
});

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animate service cards
            if (entry.target.id === 'services') {
                const cards = entry.target.querySelectorAll('.service-card');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('animate');
                    }, index * 100);
                });
            }
            
            // Animate gallery items
            if (entry.target.id === 'galerie') {
                const items = entry.target.querySelectorAll('.gallery-item');
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('animate');
                    }, index * 100);
                });
            }
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Services Page Animations
const servicesPage = document.querySelector('.services-page');
if (servicesPage) {
    const servicesObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate service page cards
                const serviceCards = entry.target.querySelectorAll('.service-page-card');
                serviceCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('animate');
                    }, index * 150);
                });
                
                // Animate services description
                const description = entry.target.querySelector('.services-description');
                if (description) {
                    setTimeout(() => {
                        description.classList.add('visible');
                    }, 200);
                }
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    servicesObserver.observe(servicesPage);
}

// Text reveal animation
const textObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.reveal-text').forEach(text => {
    textObserver.observe(text);
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Header scroll effect with glassmorphism
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
    }
});

// Mouse move parallax effect on hero
document.addEventListener('mousemove', (e) => {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        heroContent.style.transform = `translate(${x}px, ${y}px)`;
    }
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${current}` || (href.includes('services.html') && window.location.pathname.includes('services.html'))) {
            link.classList.add('active');
        }
    });
    
    // Set active state for services page
    if (window.location.pathname.includes('services.html')) {
        document.querySelectorAll('.nav-link').forEach(link => {
            if (link.getAttribute('href').includes('services.html') || link.textContent.trim() === 'Services') {
                link.classList.add('active');
            }
        });
    }
    
    // Set active state for about page
    if (window.location.pathname.includes('about.html')) {
        document.querySelectorAll('.nav-link').forEach(link => {
            if (link.getAttribute('href').includes('about.html') || link.textContent.trim() === 'À propos') {
                link.classList.add('active');
            }
        });
    }
    
    // Set active state for gallery page
    if (window.location.pathname.includes('gallery.html')) {
        document.querySelectorAll('.nav-link').forEach(link => {
            if (link.getAttribute('href').includes('gallery.html') || link.textContent.trim() === 'Galerie') {
                link.classList.add('active');
            }
        });
    }
    
    // Set active state for value page
    if (window.location.pathname.includes('value.html')) {
        document.querySelectorAll('.nav-link').forEach(link => {
            if (link.getAttribute('href').includes('value.html') || link.textContent.trim() === 'Valeur') {
                link.classList.add('active');
            }
        });
    }
});

// About Page Animations
const aboutIntro = document.querySelector('.about-intro');
if (aboutIntro) {
    const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const description = entry.target.querySelector('.gallery-description') || entry.target.querySelector('.about-intro-text');
                if (description) {
                    const texts = description.querySelectorAll('.reveal-text');
                    texts.forEach((text, index) => {
                        setTimeout(() => {
                            text.classList.add('visible');
                        }, index * 200);
                    });
                }
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    aboutObserver.observe(aboutIntro);
}

const aboutMission = document.querySelector('.about-mission');
if (aboutMission) {
    const missionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const valueItems = entry.target.querySelectorAll('.value-item');
                valueItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('animate');
                    }, index * 150);
                });
                
                const texts = entry.target.querySelectorAll('.reveal-text');
                texts.forEach((text, index) => {
                    setTimeout(() => {
                        text.classList.add('visible');
                    }, index * 200);
                });
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    missionObserver.observe(aboutMission);
}

const aboutTeam = document.querySelector('.about-team');
if (aboutTeam) {
    const teamObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const teamCards = entry.target.querySelectorAll('.team-card');
                teamCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('animate');
                    }, index * 150);
                });
                
                const intro = entry.target.querySelector('.team-intro');
                if (intro) {
                    setTimeout(() => {
                        intro.classList.add('visible');
                    }, 200);
                }
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    teamObserver.observe(aboutTeam);
}
