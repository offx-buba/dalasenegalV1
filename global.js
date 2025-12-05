/* =============================================
   DALAL PRO - GLOBAL SCRIPT (VERSION UNIFIÉE)
   =============================================
   Objectifs appliqués :
   - Éviter les doublons et les conflits (un seul gestionnaire d'événements pour le header/menu)
   - Après login, le bouton `.mobile-login` disparaît complètement
   - Conserver les autres fonctionnalités : menu burger, création menu mobile si manquant,
     ajustement des cartes services, Cloudinary helper, fonctions utilitaires et API locales.
*/

/* ======================================================
   UTILITAIRES GLOBAUX
   ====================================================== */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const safeJsonParse = (s, fallback = null) => {
    try { return JSON.parse(s); } catch (e) { return fallback; }
};

/* ======================================================
   GESTIONNAIRE D'ÉTAT UTILISATEUR
   - Le bouton `.mobile-login` disparaît complètement après login
   ====================================================== */
class UserManager {
    constructor(storageKey = 'dalalpro_user') {
        this.storageKey = storageKey;
        this.currentUser = null;
        this._boundOnStorage = this._onStorageEvent.bind(this);
        this.init();
    }

    init() {
        this.loadUserFromStorage();
        this.updateMobileLogin(); // appliqué au chargement
        window.addEventListener('storage', this._boundOnStorage);
    }

    _onStorageEvent(e) {
        if (e.key === this.storageKey) {
            this.loadUserFromStorage();
            this.updateMobileLogin();
        }
    }

    loadUserFromStorage() {
        const raw = localStorage.getItem(this.storageKey);
        this.currentUser = raw ? safeJsonParse(raw, null) : null;
    }

    login(userData = {}) {
        try {
            this.currentUser = userData;
            localStorage.setItem(this.storageKey, JSON.stringify(userData));
            this.updateMobileLogin();
            this.showLoginFeedback(userData);
        } catch (err) {
            console.error('UserManager.login error', err);
        }
    }

    logout() {
        try {
            this.currentUser = null;
            localStorage.removeItem(this.storageKey);
            this.updateMobileLogin();
            this.showLogoutFeedback();
        } catch (err) {
            console.error('UserManager.logout error', err);
        }
    }

    isLoggedIn() {
        return this.currentUser !== null;
    }

    getFirstName() {
        if (!this.currentUser) return '';
        return this.currentUser.prenom || this.currentUser.firstName || this.currentUser.name || '';
    }

    /* --------------------------------------------------
       ✅ PARTIE CRITIQUE - SEUL `.mobile-login` EST MODIFIÉ
       - Le bouton disparaît complètement après login
       -------------------------------------------------- */
    updateMobileLogin() {
        const mobileLogin = document.querySelector('.mobile-login');
        if (!mobileLogin) return;

        if (this.isLoggedIn()) {
            // Supprime complètement le bouton et son icône
            mobileLogin.remove();
        } else {
            // Rétablir l'état "invite"
            mobileLogin.innerHTML = `<i class="fas fa-circle-user" aria-hidden="true"></i>`;
            mobileLogin.setAttribute('data-logged', 'false');
            mobileLogin.removeAttribute('title');
            mobileLogin.classList.remove('logged-in');
            if (!mobileLogin.getAttribute('href')) {
                mobileLogin.setAttribute('href', 'identification.html');
            }
        }
    }

    showLoginFeedback(userData) {
        console.log(`Utilisateur connecté: ${this.getFirstName() || userData.email || ''}`);
    }

    showLogoutFeedback() {
        console.log('Utilisateur déconnecté');
    }
}

/* Instanciation globale (accessible par les autres scripts) */
if (!window.dalalProAuth) {
    window.dalalProAuth = new UserManager();
}

/* ======================================================
   MENU BURGER & NAVIGATION MOBILE
   ====================================================== */
function createMobileNavIfMissing() {
    if (document.querySelector('.mobile-nav')) return;
    const mobileNavHTML = `
        <nav class="mobile-nav" aria-hidden="true">
            <button class="close-menu" aria-label="Fermer le menu"><i class="fas fa-times"></i></button>
            <ul>
                <li><a href="logement.html">Logement</a></li>
                <li><a href="transport.html">Transport</a></li>
                <li><a href="decouverte.html">Découverte</a></li>
                <li><a href="plus.html">Plus</a></li>
                <li class="mobile-auth-section">
                    <a href="identification.html">Connexion</a>
                    <a href="identification.html">S'inscrire</a>
                </li>
            </ul>
        </nav>
    `;
    document.body.insertAdjacentHTML('beforeend', mobileNavHTML);
}

function ensureMobileOverlay() {
    if (!document.querySelector('.mobile-nav-overlay')) {
        const overlay = document.createElement('div');
        overlay.className = 'mobile-nav-overlay';
        overlay.setAttribute('aria-hidden', 'true');
        document.body.appendChild(overlay);
    }
}

function initMenuBurger() {
    if (initMenuBurger._initialized) return;
    initMenuBurger._initialized = true;
    createMobileNavIfMissing();
    ensureMobileOverlay();

    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const closeMenuBtn = document.querySelector('.mobile-nav .close-menu');
    const overlay = document.querySelector('.mobile-nav-overlay');

    function openMenu() {
        mobileNav.classList.add('active');
        overlay.classList.add('active');
        document.body.classList.add('menu-open');
        if (menuToggle) {
            menuToggle.classList.add('active');
            menuToggle.setAttribute('aria-label', 'Fermer le menu');
            menuToggle.innerHTML = '<i class="fas fa-times"></i>';
        }
    }

    function closeMenu() {
        mobileNav.classList.remove('active');
        overlay.classList.remove('active');
        document.body.classList.remove('menu-open');
        if (menuToggle) {
            menuToggle.classList.remove('active');
            menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    }

    if (menuToggle && !menuToggle._hasToggleHandler) {
        menuToggle.addEventListener('click', (e) => {
            e.preventDefault();
            if (mobileNav.classList.contains('active')) closeMenu(); else openMenu();
        });
        menuToggle._hasToggleHandler = true;
    }

    if (closeMenuBtn && !closeMenuBtn._hasCloseHandler) {
        closeMenuBtn.addEventListener('click', (e) => {
            e.preventDefault();
            closeMenu();
        });
        closeMenuBtn._hasCloseHandler = true;
    }

    if (overlay && !overlay._hasHandler) {
        overlay.addEventListener('click', () => closeMenu());
        overlay._hasHandler = true;
    }

    const mobileLinks = $$('.mobile-nav a');
    mobileLinks.forEach(link => {
        if (link._hasClickHandler) return;
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href') || '';
            if (href.startsWith('#')) {
                e.preventDefault();
                closeMenu();
                const target = document.querySelector(href);
                if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                closeMenu();
            }
        });
        link._hasClickHandler = true;
    });

    if (!initMenuBurger._escHandler) {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const mob = document.querySelector('.mobile-nav');
                if (mob && mob.classList.contains('active')) closeMenu();
            }
        });
        initMenuBurger._escHandler = true;
    }

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) closeMenu();
    });

    console.log('✅ initMenuBurger initialisé');
}

/* ======================================================
   AJUSTEMENT AFFICHAGE DES CARDS (services)
   ====================================================== */
function adjustServiceCards() {
    const sections = $$('.services');
    const screenWidth = window.innerWidth;

    sections.forEach(section => {
        const cards = Array.from(section.querySelectorAll('.service-card'));
        cards.forEach(card => { card.style.display = ''; });

        if (screenWidth < 768) {
            for (let i = 1; i < cards.length; i++) cards[i].style.display = 'none';
        } else if (screenWidth >= 768 && screenWidth < 1024) {
            for (let i = 2; i < cards.length; i++) cards[i].style.display = 'none';
        }
    });
}

/* ======================================================
   CLOUDINARY HELPER
   ====================================================== */
function initCloudinaryHelpers() {
    if (window.cloudinary && typeof window.cloudinary.Cloudinary === 'function') {
        try {
            const cld = new cloudinary.Cloudinary({ cloud: { cloudName: "dzntegtwi" } });
            window.createOptimizedImage = (publicID, elementId, width = 1200) => {
                const img = cld.image(publicID);
                img.format("auto").quality("auto").resize("fill", { width });
                const url = img.toURL();
                const el = document.getElementById(elementId);
                if (el) el.src = url;
            };
        } catch (e) { console.warn('Cloudinary init warning', e); }
    } else {
        window.createOptimizedImage = function () { console.warn('createOptimizedImage: Cloudinary non chargé'); };
    }
}

/* ======================================================
   INITIALISATION GLOBALE
   ====================================================== */
function initGlobalScripts() {
    initMenuBurger();
    adjustServiceCards();
    window.addEventListener('resize', debounce(adjustServiceCards, 150));
    initCloudinaryHelpers();

    if (window.dalalProAuth && typeof window.dalalProAuth.updateMobileLogin === 'function') {
        window.dalalProAuth.updateMobileLogin();
    }

    document.addEventListener('click', (e) => {
        const openDropdowns = $$('.user-dropdown.show');
        openDropdowns.forEach(dd => {
            if (!e.target.closest('.user-menu') && !e.target.closest('.user-dropdown')) dd.classList.remove('show');
        });
    });

    console.log('🚀 Scripts globaux Dalal Pro chargés');
}

/* ======================================================
   DÉBOUNCE
   ====================================================== */
function debounce(fn, wait = 100) {
    let t;
    return function (...args) {
        clearTimeout(t);
        t = setTimeout(() => fn.apply(this, args), wait);
    };
}

/* ======================================================
   MISE EN PLACE AU CHARGEMENT
   ====================================================== */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGlobalScripts);
} else {
    initGlobalScripts();
}

/* ======================================================
   FIN DU FICHIER
   ====================================================== */
