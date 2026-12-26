// ==========================================
// 1. 18+ AGE GATE (ENABLED BY DEFAULT)
// - Blocks under-18 visitors
// - Allows 18+ visitors in
// ==========================================
const ENABLE_AGE_GATE = true;

const ageGate = document.getElementById('ageGate');
const ageGateCard = document.getElementById('ageGateCard');
const ageGateText = document.getElementById('ageGateText');
const ageActions = document.getElementById('ageActions');
const enterSiteBtn = document.getElementById('enterSiteBtn');
const under18Btn = document.getElementById('under18Btn');
const body = document.body;

function unlockSite() {
    if (ageGate) ageGate.classList.add('hidden');
    body.classList.remove('age-locked');
}

if (!ENABLE_AGE_GATE && ageGate) {
    unlockSite();
}

if (ENABLE_AGE_GATE && ageGate) {
    body.classList.add('age-locked');

    enterSiteBtn.addEventListener('click', () => {
        unlockSite();
    });

    under18Btn.addEventListener('click', () => {
        // Block under-18 visitors
        ageGateCard.classList.add('age-blocked');
        ageGateCard.innerHTML = `
            <div class="age-badge">18+</div>
            <h2>Access Blocked</h2>
            <p>
                Sorry — you must be 18 years or older to view this website.
                Please close this page and come back when you are of legal age.
            </p>
            <div class="age-actions">
                <a href="https://www.google.com" class="btn btn-outline">Leave Site</a>
            </div>
        `;
        body.classList.add('age-locked');
    });
}

// ==========================================
// 2. NAVBAR SCROLL STATE & MOBILE MENU
// ==========================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
    });
});

// ==========================================
// 3. ACTIVE NAV LINK ON SCROLL
// ==========================================
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navItems.forEach(item => {
                item.classList.toggle('active', item.getAttribute('href') === `#${id}`);
            });
        }
    });
}, { rootMargin: '-35% 0px -55% 0px' });

sections.forEach(sec => sectionObserver.observe(sec));

// ==========================================
// 4. SCROLL REVEAL ANIMATION
// ==========================================
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// ==========================================
// 5. GALLERY FILTERING
// ==========================================
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        galleryItems.forEach(item => {
            const category = item.getAttribute('data-category');
            const show = filter === 'all' || category === filter;
            item.classList.toggle('is-hidden', !show);
        });
    });
});

// ==========================================
// 6. GALLERY LIGHTBOX WITH PREV / NEXT
// ==========================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

const lightboxTriggers = Array.from(document.querySelectorAll('[data-lightbox]'));
let currentLightboxIndex = -1;

function openLightbox(index) {
    const el = lightboxTriggers[index];
    if (!el) return;

    const innerImg = el.querySelector('img');
    if (innerImg && innerImg.style.display === 'none') {
        showToast('Add an image to assets/ to preview it here 📸');
        return;
    }

    currentLightboxIndex = index;
    lightboxImg.src = el.getAttribute('data-lightbox');
    lightboxCaption.textContent = el.getAttribute('data-caption') || '';
    lightbox.classList.remove('hidden');
}

function closeLightbox() {
    lightbox.classList.add('hidden');
    currentLightboxIndex = -1;
}

function showAdjacentLightbox(direction) {
    if (currentLightboxIndex === -1) return;
    let nextIndex = currentLightboxIndex + direction;

    // Skip items whose images are missing
    let attempts = 0;
    while (attempts < lightboxTriggers.length) {
        if (nextIndex < 0) nextIndex = lightboxTriggers.length - 1;
        if (nextIndex >= lightboxTriggers.length) nextIndex = 0;

        const el = lightboxTriggers[nextIndex];
        const innerImg = el.querySelector('img');
        const missing = innerImg && innerImg.style.display === 'none';

        if (!missing) {
            openLightbox(nextIndex);
            return;
        }
        nextIndex += direction;
        attempts++;
    }
    showToast('Add images to assets/ to preview the gallery 📸');
}

lightboxTriggers.forEach((el, index) => {
    el.addEventListener('click', () => openLightbox(index));
});

lightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    showAdjacentLightbox(-1);
});

lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    showAdjacentLightbox(1);
});

document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showAdjacentLightbox(-1);
    if (e.key === 'ArrowRight') showAdjacentLightbox(1);
});

// ==========================================
// 7. COPY CONTACT TO CLIPBOARD + TOAST
// ==========================================
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

const copyBtn = document.getElementById('copyContactBtn');
if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
        const text = copyBtn.getAttribute('data-copy');
        try {
            await navigator.clipboard.writeText(text);
            showToast('Phone number copied to clipboard 📋');
        } catch {
            showToast(text);
        }
    });
}

// ==========================================
// 8. AUTO YEAR
// ==========================================
const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}
