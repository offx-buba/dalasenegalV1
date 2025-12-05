// ============================================
// DALAL PRO - PRINCIPAL.JS
// Scripts optimisés pour toutes les pages
// ============================================

// Configuration et initialisation
document.addEventListener('DOMContentLoaded', function() {
    // Initialiser les composants communs
    initMobileMenu();
    initWelcomeOverlay();
    
    // Initialiser les composants spécifiques aux pages
    if (document.querySelector('.page-logement')) {
        initLogementsPage();
    }
    
    if (document.querySelector('.page-transport')) {
        initTransportsPage();
    }
    
    if (document.getElementById('reservationForm')) {
        initReservationPage();
    }
    
    if (document.querySelector('.services-section')) {
        initHomePage();
    }
});

// ============================================
// 1. GESTION DU MENU MOBILE (Commun à toutes les pages)
// ============================================

function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const closeMenu = document.querySelector('.close-menu');
    const mobileOverlay = document.querySelector('.mobile-overlay');
    const body = document.body;

    // Créer l'overlay s'il n'existe pas
    if (!mobileOverlay) {
        const overlay = document.createElement('div');
        overlay.className = 'mobile-overlay';
        overlay.setAttribute('aria-hidden', 'true');
        document.body.appendChild(overlay);
    }

    if (menuToggle && mobileNav) {
        // État initial
        updateMenuToggle(false);

        // Événements
        menuToggle.addEventListener('click', toggleMobileMenu);
        closeMenu?.addEventListener('click', closeMobileMenu);
        document.querySelector('.mobile-overlay')?.addEventListener('click', closeMobileMenu);
        
        // Fermer avec Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
                closeMobileMenu();
            }
        });

        // Fermer en cliquant sur les liens
        const mobileLinks = document.querySelectorAll('.mobile-nav a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
    }

    function toggleMobileMenu() {
        const isOpen = mobileNav.classList.contains('active');
        
        if (isOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    }

    function openMobileMenu() {
        mobileNav.classList.add('active');
        mobileNav.removeAttribute('hidden');
        document.querySelector('.mobile-overlay').classList.add('active');
        body.classList.add('menu-open');
        updateMenuToggle(true);
        
        // Focus management
        setTimeout(() => {
            const firstLink = mobileNav.querySelector('a');
            firstLink?.focus();
        }, 100);
    }

    function closeMobileMenu() {
        mobileNav.classList.remove('active');
        document.querySelector('.mobile-overlay').classList.remove('active');
        body.classList.remove('menu-open');
        updateMenuToggle(false);
        
        // Retourner le focus au bouton menu
        menuToggle?.focus();
    }

    function updateMenuToggle(isOpen) {
        if (menuToggle) {
            menuToggle.setAttribute('aria-expanded', isOpen);
            menuToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
            menuToggle.innerHTML = isOpen ? 
                '<i class="fas fa-times" aria-hidden="true"></i>' : 
                '<i class="fas fa-bars" aria-hidden="true"></i>';
        }
    }
}

// ============================================
// 2. OVERLAY DE BIENVENUE (Page d'accueil)
// ============================================

function initWelcomeOverlay() {
    const welcomeOverlay = document.getElementById('welcomeOverlay');
    const closeButtons = document.querySelectorAll('#closeWelcome, #closeWelcome2');
    
    if (welcomeOverlay && closeButtons.length > 0) {
        // Afficher l'overlay après un délai (simulation)
        setTimeout(() => {
            welcomeOverlay.removeAttribute('hidden');
            welcomeOverlay.classList.add('active');
            document.body.classList.add('no-scroll');
        }, 1000);
        
        // Gérer la fermeture
        closeButtons.forEach(button => {
            button.addEventListener('click', closeWelcomeOverlay);
        });
        
        // Fermer en cliquant en dehors
        welcomeOverlay.addEventListener('click', function(e) {
            if (e.target === welcomeOverlay) {
                closeWelcomeOverlay();
            }
        });
    }
    
    function closeWelcomeOverlay() {
        const welcomeOverlay = document.getElementById('welcomeOverlay');
        if (welcomeOverlay) {
            welcomeOverlay.classList.remove('active');
            document.body.classList.remove('no-scroll');
            
            setTimeout(() => {
                welcomeOverlay.setAttribute('hidden', 'true');
            }, 300);
        }
    }
}

// ============================================
// 3. PAGE DE RÉSERVATION (reserver.html)
// ============================================

function initReservationPage() {
    // Données des logements (identique à l'original)
    const logements = [
        {
            id: 1,
            titre: "Appartement moderne à Dakar Plateau",
            type: "appartement",
            image: "/image/DECOUVERTE/STUDIO1.jpeg",
            location: "Dakar Plateau, Dakar",
            description: "Bel appartement lumineux avec vue sur la mer. Proche de tous les services et commodités.",
            prix: 18000,
            periode: "mois",
            badge: "Populaire",
            chambres: 2,
            salleBain: 1,
            surface: "75 m²"
        },
        {
            id: 2,
            titre: "Villa avec piscine à Almadies",
            type: "villa",
            image: "/image/DECOUVERTE/LOGE1.jpg",
            location: "Almadies, Dakar",
            description: "Magnifique villa avec piscine privée et jardin. Idéale pour famille ou professionnels.",
            prix: 45000,
            periode: "mois",
            badge: "Luxe",
            chambres: 4,
            salleBain: 3,
            surface: "200 m²"
        },
        {
            id: 3,
            titre: "Studio meublé à Ouakam",
            type: "studio",
            image: "/image/DECOUVERTE/STUDIO2.jpEg",
            location: "Ouakam, Dakar",
            description: "Studio entièrement meublé et équipé. Idéal pour étudiant ou jeune professionnel.",
            prix: 60000,
            periode: "mois",
            badge: "Économique",
            chambres: 1,
            salleBain: 1,
            surface: "35 m²"
        },
        {
            id: 4,
            titre: "Maison familiale à Mermoz",
            type: "maison",
            image: "/image/DECOUVERTE/LOGE4.jpg",
            location: "Mermoz, Dakar",
            description: "Belle maison familiale avec cour et garage. Quartier calme et résidentiel.",
            prix: 20000,
            periode: "mois",
            badge: "Famille",
            chambres: 3,
            salleBain: 2,
            surface: "120 m²"
        },
        {
            id: 5,
            titre: "Appartement standing à Sacré-Cœur",
            type: "appartement",
            image: "/image/DECOUVERTE/LOGE5.jpg",
            location: "Sacré-Cœur, Dakar",
            description: "Appartement haut standing avec balcon et vue panoramique. Résidence sécurisée.",
            prix: 18000,
            periode: "mois",
            badge: "Standing",
            chambres: 2,
            salleBain: 2,
            surface: "85 m²"
        },
        {
            id: 6,
            titre: "Villa moderne à Ngor",
            type: "villa",
            image: "/image/DECOUVERTE/LOGE6.jpg",
            location: "Ngor, Dakar",
            description: "Villa moderne avec terrasse et jardin. À proximité de la plage et des restaurants.",
            prix: 35000,
            periode: "mois",
            badge: "Vue mer",
            chambres: 3,
            salleBain: 2,
            surface: "150 m²"
        }
    ];

    // Récupérer l'ID du logement depuis l'URL
    const urlParams = new URLSearchParams(window.location.search);
    const logementId = urlParams.get('id');

    // Afficher les détails du logement
    function afficherDetailsLogement() {
        const container = document.getElementById('reservation-details');
        
        if (!container) return;
        
        if (logementId) {
            const logement = logements.find(l => l.id == logementId);
            
            if (logement) {
                container.innerHTML = `
                    <article class="logement-card">
                        <div class="logement-image-container">
                            <img src="${logement.image}" alt="${logement.titre}" class="logement-image" width="400" height="300">
                            ${logement.badge ? `<div class="logement-badge">${logement.badge}</div>` : ''}
                        </div>
                        <div class="logement-content">
                            <h3 class="logement-title">${logement.titre}</h3>
                            <div class="logement-location">
                                <i class="fas fa-map-marker-alt" aria-hidden="true"></i>
                                <span>${logement.location}</span>
                            </div>
                            <p class="logement-description">${logement.description}</p>
                            <div class="logement-features">
                                <div class="logement-feature">
                                    <i class="fas fa-bed" aria-hidden="true"></i>
                                    <span>${logement.chambres} chambre${logement.chambres > 1 ? 's' : ''}</span>
                                </div>
                                <div class="logement-feature">
                                    <i class="fas fa-bath" aria-hidden="true"></i>
                                    <span>${logement.salleBain} salle${logement.salleBain > 1 ? 's' : ''} de bain</span>
                                </div>
                                <div class="logement-feature">
                                    <i class="fas fa-ruler-combined" aria-hidden="true"></i>
                                    <span>${logement.surface}</span>
                                </div>
                            </div>
                            <div class="logement-price">
                                ${logement.prix.toLocaleString()} FCFA
                                <span class="price-period">/ ${logement.periode}</span>
                            </div>
                        </div>
                    </article>
                `;
            } else {
                container.innerHTML = '<p class="error-message">Logement non trouvé.</p>';
            }
        } else {
            container.innerHTML = '<p class="error-message">Aucun logement sélectionné.</p>';
        }
    }

    // Gestion du formulaire de réservation
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validation des dates
            const dateArrivee = document.getElementById('date-arrivee').value;
            const dateDepart = document.getElementById('date-depart').value;
            
            if (new Date(dateDepart) <= new Date(dateArrivee)) {
                alert('La date de départ doit être postérieure à la date d\'arrivée.');
                return;
            }
            
            // Récupérer les données du formulaire
            const formData = {
                nom: document.getElementById('nom').value,
                email: document.getElementById('email').value,
                telephone: document.getElementById('telephone').value,
                dateArrivee: dateArrivee,
                dateDepart: dateDepart,
                message: document.getElementById('message').value,
                logementId: logementId,
                timestamp: new Date().toISOString()
            };
            
            // Simulation d'envoi
            console.log('Données de réservation:', formData);
            
            // Afficher un message de succès
            const submitBtn = reservationForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Traitement...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('Réservation envoyée avec succès ! Nous vous contacterons rapidement pour confirmation.');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Redirection après 2 secondes
                setTimeout(() => {
                    window.location.href = 'logement.html';
                }, 2000);
            }, 1500);
        });
    }
    
    // Initialiser l'affichage
    if (logementId) {
        afficherDetailsLogement();
    }
}

// ============================================
// 4. PAGE LOGEMENTS (logement.html)
// ============================================

function initLogementsPage() {
    // Vérifier si Firebase est disponible
    if (typeof firebase === 'undefined') {
        console.error('Firebase n\'est pas chargé');
        return;
    }
    
    // Configuration Firebase
    const firebaseConfig = {
        apiKey: "AIzaSyBcjjuX3qK1yN-Z-kp7uWmC5sUsetoMTFo",
        authDomain: "studio-6360464294-56d02.firebaseapp.com",
        projectId: "studio-6360464294-56d02",
        storageBucket: "studio-6360464294-56d02.appspot.com",
        messagingSenderId: "528522157907",
        appId: "1:528522157907:web:320c884bbf85e3bf09cba6"
    };

    // Initialiser Firebase
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
    
    const db = firebase.firestore();
    const container = document.getElementById('logements-container');
    const noResults = document.getElementById('no-results');

    // Charger les logements
    async function chargerLogements() {
        if (!container) return;
        
        try {
            const snapshot = await db.collection("immobiliers").get();
            const logements = [];
            
            snapshot.forEach(doc => {
                logements.push({ 
                    id: doc.id, 
                    ...doc.data(),
                    // Normaliser les données
                    prix: Number(doc.data().prix) || 0,
                    titre: doc.data().titre || "Sans titre",
                    description: doc.data().description || "",
                    adresse: doc.data().adresse || doc.data().region || "Sénégal"
                });
            });
            
            afficherLogements(logements);
            
            // Initialiser les filtres si disponibles
            initFiltres(logements);
            
        } catch (error) {
            console.error('Erreur lors du chargement:', error);
            container.innerHTML = `
                <div class="error-state">
                    <i class="fas fa-exclamation-triangle" aria-hidden="true"></i>
                    <p>Erreur lors du chargement des logements. Veuillez réessayer.</p>
                </div>
            `;
            
            if (noResults) {
                noResults.removeAttribute('hidden');
            }
        }
    }

    // Afficher les logements
    function afficherLogements(logements) {
        if (!container) return;
        
        container.innerHTML = '';
        
        if (logements.length === 0) {
            container.innerHTML = '<p class="no-data">Aucun logement disponible pour le moment.</p>';
            
            if (noResults) {
                noResults.removeAttribute('hidden');
            }
            return;
        }
        
        if (noResults) {
            noResults.setAttribute('hidden', 'true');
        }
        
        logements.forEach(logement => {
            const card = document.createElement('article');
            card.className = 'logement-card';
            card.setAttribute('data-type', logement.typeBien || 'autre');
            
            const imageUrl = Array.isArray(logement.photos) && logement.photos.length > 0 
                ? logement.photos[0] 
                : '/image/default.jpg';
            
            card.innerHTML = `
                <div class="logement-image-container">
                    <img src="${imageUrl}" 
                         alt="${logement.titre}" 
                         class="logement-image" 
                         loading="lazy"
                         width="400"
                         height="250">
                    ${logement.typeBien ? `<div class="logement-type">${logement.typeBien}</div>` : ''}
                </div>
                <div class="logement-content">
                    <h3 class="logement-title">${logement.titre}</h3>
                    <div class="logement-location">
                        <i class="fas fa-map-marker-alt" aria-hidden="true"></i>
                        <span>${logement.adresse}</span>
                    </div>
                    <p class="logement-description">${logement.description.substring(0, 100)}...</p>
                    <div class="logement-info">
                        <div class="logement-price">
                            ${logement.prix.toLocaleString()} FCFA 
                            <span class="price-period">/ jour</span>
                        </div>
                        <a href="description.html?id=${logement.id}" 
                           class="btn btn-reserve"
                           aria-label="Réserver ${logement.titre}">
                            <i class="fas fa-calendar-check" aria-hidden="true"></i> 
                            Réserver
                        </a>
                    </div>
                </div>
            `;
            
            container.appendChild(card);
        });
    }

    // Initialiser les filtres
    function initFiltres(logements) {
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        if (filterButtons.length === 0) return;
        
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                // Mettre à jour l'état actif
                filterButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // Filtrer les logements
                const filter = this.getAttribute('data-filter');
                const logementsFiltres = filter === 'all' 
                    ? logements 
                    : logements.filter(l => l.typeBien === filter);
                
                afficherLogements(logementsFiltres);
            });
        });
    }

    // Démarrer le chargement
    chargerLogements();
}

// ============================================
// 5. PAGE TRANSPORTS (transport.html)
// ============================================

function initTransportsPage() {
    // Vérifier si Firebase est disponible
    if (typeof firebase === 'undefined') {
        console.error('Firebase n\'est pas chargé');
        return;
    }
    
    // Configuration Firebase (même que pour les logements)
    const firebaseConfig = {
        apiKey: "AIzaSyBcjjuX3qK1yN-Z-kp7uWmC5sUsetoMTFo",
        authDomain: "studio-6360464294-56d02.firebaseapp.com",
        projectId: "studio-6360464294-56d02",
        storageBucket: "studio-6360464294-56d02.appspot.com",
        messagingSenderId: "528522157907",
        appId: "1:528522157907:web:320c884bbf85e3bf09cba6"
    };

    // Initialiser Firebase
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
    
    const db = firebase.firestore();
    const container = document.getElementById('transports-container');
    const noResults = document.getElementById('no-results');

    // Charger les transports
    async function chargerTransports() {
        if (!container) return;
        
        try {
            const snapshot = await db.collection("vehicules").get();
            const transports = [];
            
            snapshot.forEach(doc => {
                const data = doc.data();
                transports.push({ 
                    id: doc.id, 
                    ...data,
                    // Normaliser les données
                    prix: Number(data.prix) || 0,
                    titre: data.titre || "Sans titre",
                    description: data.description || "",
                    region: data.region || "Sénégal",
                    badge: data.badge || null
                });
            });
            
            afficherTransports(transports);
            
            // Initialiser les filtres si disponibles
            initFiltresTransports(transports);
            
        } catch (error) {
            console.error('Erreur lors du chargement:', error);
            container.innerHTML = `
                <div class="error-state">
                    <i class="fas fa-exclamation-triangle" aria-hidden="true"></i>
                    <p>Erreur lors du chargement des véhicules. Veuillez réessayer.</p>
                </div>
            `;
            
            if (noResults) {
                noResults.removeAttribute('hidden');
            }
        }
    }

    // Afficher les transports
    function afficherTransports(transports) {
        if (!container) return;
        
        container.innerHTML = '';
        
        if (transports.length === 0) {
            container.innerHTML = '<p class="no-data">Aucun véhicule disponible pour le moment.</p>';
            
            if (noResults) {
                noResults.removeAttribute('hidden');
            }
            return;
        }
        
        if (noResults) {
            noResults.setAttribute('hidden', 'true');
        }
        
        transports.forEach(transport => {
            const card = document.createElement('article');
            card.className = 'transport-card';
            card.setAttribute('data-categorie', transport.categorie || 'autre');
            
            const imageUrl = Array.isArray(transport.photos) && transport.photos.length > 0 
                ? transport.photos[0] 
                : '/image/default.jpg';
            
            card.innerHTML = `
                <div class="transport-image-container">
                    <img src="${imageUrl}" 
                         alt="${transport.titre}" 
                         class="transport-image" 
                         loading="lazy"
                         width="400"
                         height="250">
                    ${transport.badge ? `<div class="transport-badge">${transport.badge}</div>` : ''}
                </div>
                <div class="transport-content">
                    <h3 class="transport-title">${transport.titre}</h3>
                    <div class="transport-location">
                        <i class="fas fa-map-marker-alt" aria-hidden="true"></i>
                        <span>${transport.region}</span>
                    </div>
                    <p class="transport-description">${transport.description.substring(0, 100)}...</p>
                    <div class="transport-info">
                        <div class="transport-price">
                            ${transport.prix.toLocaleString()} FCFA 
                            <span class="price-period">/ jour</span>
                        </div>
                        <a href="description.html?id=${transport.id}" 
                           class="btn btn-reserve"
                           aria-label="Réserver ${transport.titre}">
                            <i class="fas fa-calendar-check" aria-hidden="true"></i> 
                            Réserver
                        </a>
                    </div>
                </div>
            `;
            
            container.appendChild(card);
        });
    }

    // Initialiser les filtres pour transports
    function initFiltresTransports(transports) {
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        if (filterButtons.length === 0) return;
        
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                // Mettre à jour l'état actif
                filterButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // Filtrer les transports
                const filter = this.getAttribute('data-filter');
                const transportsFiltres = filter === 'all' 
                    ? transports 
                    : transports.filter(t => t.categorie === filter);
                
                afficherTransports(transportsFiltres);
            });
        });
    }

    // Démarrer le chargement
    chargerTransports();
}

// ============================================
// 6. PAGE D'ACCUEIL (index.html)
// ============================================

function initHomePage() {
    // Animation des badges au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observer les cartes de service
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => observer.observe(card));
    
    // Animation des badges
    const badges = document.querySelectorAll('.hero-badges .badge');
    if (badges.length > 0) {
        badges.forEach((badge, index) => {
            badge.style.animationDelay = `${index * 0.2}s`;
        });
    }
}

// ============================================
// 7. FONCTIONS UTILITAIRES
// ============================================

// Formater les prix
function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR').format(price);
}

// Vérifier si un élément est dans le viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Debounce function pour les événements de scroll/resize
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ============================================
// 8. GESTION DES ERREURS GLOBALES
// ============================================

window.addEventListener('error', function(e) {
    console.error('Erreur JavaScript:', e.error);
    
    // Afficher un message d'erreur convivial si nécessaire
    if (document.querySelector('.error-boundary')) {
        document.querySelector('.error-boundary').innerHTML = `
            <div class="error-message">
                <h3>Une erreur est survenue</h3>
                <p>Veuillez rafraîchir la page ou réessayer plus tard.</p>
            </div>
        `;
    }
});

// ============================================
// EXPORT POUR USAGE MODERNE (si module)
// ============================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initMobileMenu,
        initReservationPage,
        initLogementsPage,
        initTransportsPage,
        formatPrice
    };
}