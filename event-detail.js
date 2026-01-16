// Event Detail Page JavaScript

// Event Data
const eventsData = {
    'conference-entreprise': {
        title: 'Conférence d\'entreprise',
        category: 'Événement corporatif',
        heroImage: './files/image/1745873314708.jpeg',
        stats: {
            participants: 600,
            speakers: 15,
            duration: '1 jour',
            satisfaction: 95
        },
        photos: [
            './files/image/1745873314708.jpeg',
            './files/image/fintech/494401084_1203924868191133_379908267508637582_n.jpg',
            './files/image/fintech/494533154_1203924951524458_4046836371796704848_n.jpg'
        ],
        aftermovie: './files/vd/fintech/✨Avant les lumières, il y a les efforts. Des heures de réunion, d’organisation, de coordination .mp4' // Replace with actual video URL
    },
    'ecommerce-influencers': {
        title: 'Événement E-commerce d\'influencers',
        category: 'Événement marketing',
        heroImage: './files/image/1746388826251.jpeg',
        stats: {
            participants: 7000,
            speakers: 11,
            duration: '2 jours',
            satisfaction: 100
        },
        photos: [
            './files/image/1746388826251.jpeg',
            './files/image/webexpo/1746439221189.jpeg',
            './files/image/webexpo/WhatsApp Image 2025-05-03 à 18.57.31_c43f52a0.jpg',
        ],
    },
    'conference-durable': {
        title: 'Conférence développement durable',
        category: 'Événement corporatif',
        heroImage: './files/image/1761073653468.jpg',
        stats: {
            participants: 420,
            speakers: 15,
            duration: '2 jours',
            satisfaction: 94
        },
        photos: [
            './files/image/1761073653468.jpg',
            './files/image/salon/565358103_122177183624463679_5769560691548755997_n.jpg',
            './files/image/salon/567650419_122177254868463679_418133478301906105_n.jpg'
        ],
        aftermovie: './files/vd/salon/🌿 Retour sur la participation de l’ESEN au Salon du Développement Durable 2025 🌿L’École Supéri.mp4'
    },
    'job-fair': {
        title: 'Événement Job Fair',
        category: 'Salon professionnel',
        heroImage: './files/image/482316242_675744261641760_7479909984851954998_n.jpg',
        stats: {
            participants: 850,
            speakers: 15,
            duration: '1 jour',
            satisfaction: 96
        },
        photos: [
            './files/image/482316242_675744261641760_7479909984851954998_n.jpg',
            './files/image/job_fair/ATP01596.jpg',
            './files/image/job_fair/ATP01452.jpg'
        ],
        aftermovie: './files/vd/job/AQPT_4UgHO2JdUtuy6HZONuVrpfkKB3gXkKWilmCsVIXO21jqMtv4kYB1eSYRH5teV017Hco76cKYkV0rRUCa2k_Jjy1CgZttVM_vXxasi20RA.MP4'
    },
    'hackathon': {
        title: 'Hackathon',
        category: 'Événement technologique',
        heroImage: './files/image/504209846_1229687272281559_4858180012146466278_n.jpg',
        stats: {
            participants: 50,
            speakers: 6,
            duration: '48 heures',
            satisfaction: 98
        },
        photos: [
            './files/image/504209846_1229687272281559_4858180012146466278_n.jpg',
            './files/image/504209846_1229687272281559_4858180012146466278_n.jpg',
            './files/image/504209846_1229687272281559_4858180012146466278_n.jpg'
        ],
        aftermovie: ''
    },
    'ceremonie-graduation': {
        title: 'Cérémonie graduation',
        category: 'Cérémonie académique',
        heroImage: './files/image/524462541_1268080155108937_9164732796864222637_n.jpg',
        stats: {
            participants: 500,
            speakers: 10,
            duration: '3 heures',
            satisfaction: 97
        },
        photos: [
            './files/image/524462541_1268080155108937_9164732796864222637_n.jpg',
            './files/image/ceremonie/images.jpg',
            './files/image/ceremonie/images (1).jpg'
        ],
        aftermovie: './files/vd/ceremonie/🎓 ✨Revivez les moments forts de notre cérémonie de graduation 2025. ✨✨Une soirée hors du temps,.mp4'
    }
};

// Get event ID from URL
function getEventId() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id') || 'conference-entreprise';
}

// Load event data
function loadEventData() {
    const eventId = getEventId();
    const eventData = eventsData[eventId];

    if (!eventData) {
        // Redirect to gallery if event not found
        window.location.href = 'gallery.html';
        return;
    }

    // Update hero section
    document.getElementById('eventTitle').textContent = eventData.title;
    document.getElementById('eventCategory').textContent = eventData.category;
    const heroSection = document.getElementById('eventHero');
    heroSection.style.backgroundImage = `url(${eventData.heroImage})`;

    // Load statistics
    loadStatistics(eventData.stats);

    // Load photos
    loadPhotos(eventData.photos);

    // Load aftermovie
    loadAftermovie(eventData.aftermovie);
}

// Load statistics
function loadStatistics(stats) {
    const statsGrid = document.getElementById('eventStats');
    statsGrid.innerHTML = `
        <div class="stat-card">
            <div class="stat-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
            </div>
            <div class="stat-value">${stats.participants}</div>
            <div class="stat-label">Participants</div>
        </div>
        <div class="stat-card">
            <div class="stat-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                </svg>
            </div>
            <div class="stat-value">${stats.speakers}</div>
            <div class="stat-label">Intervenants</div>
        </div>
        <div class="stat-card">
            <div class="stat-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
            </div>
            <div class="stat-value">${stats.duration}</div>
            <div class="stat-label">Durée</div>
        </div>
        <div class="stat-card">
            <div class="stat-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
            </div>
            <div class="stat-value">${stats.satisfaction}%</div>
            <div class="stat-label">Satisfaction</div>
        </div>
    `;
}

// Load photos
function loadPhotos(photos) {
    const photosGrid = document.getElementById('eventPhotos');
    photosGrid.innerHTML = photos.map(photo => `
        <div class="event-photo-item">
            <img src="${photo}" alt="Photo de l'événement" loading="lazy">
            <div class="photo-overlay">
                <button class="photo-view-btn" onclick="openPhotoModal('${photo}')">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="M21 21l-4.35-4.35"></path>
                    </svg>
                </button>
            </div>
        </div>
    `).join('');
}

// Load aftermovie
function loadAftermovie(videoUrl) {
    const container = document.getElementById('aftermovieContainer');
    container.innerHTML = `
        <div class="aftermovie-video-wrapper">
            <iframe 
                src="${videoUrl}" 
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen
                class="aftermovie-video">
            </iframe>
        </div>
    `;
}

// Open photo modal (simple implementation)
function openPhotoModal(photoSrc) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'photo-modal';
    modal.innerHTML = `
        <div class="photo-modal-overlay" onclick="closePhotoModal()"></div>
        <div class="photo-modal-content">
            <button class="photo-modal-close" onclick="closePhotoModal()">×</button>
            <img src="${photoSrc}" alt="Photo agrandie">
        </div>
    `;
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
}

// Close photo modal
function closePhotoModal() {
    const modal = document.querySelector('.photo-modal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadEventData();
});
