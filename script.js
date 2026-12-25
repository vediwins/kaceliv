// ==========================================
// 1. OPTIONAL 18+ AGE GATE TOGGLE
// Set to true to show age gate on load, false to disable
// ==========================================
const ENABLE_AGE_GATE = false;

const ageGate = document.getElementById('ageGate');
const enterSiteBtn = document.getElementById('enterSiteBtn');

if (ENABLE_AGE_GATE && ageGate) {
    ageGate.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    enterSiteBtn.addEventListener('click', () => {
        ageGate.classList.add('hidden');
        document.body.style.overflow = '';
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

// Close mobile menu when a link is clicked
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
// 5. GALLERY LIGHTBOX
// ==========================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('[data-lightbox]').forEach(el => {
    el.addEventListener('click', () => {
        const src = el.getAttribute('data-lightbox');
        const caption = el.getAttribute('data-caption') || '';

        // If the image file doesn't exist yet, show a friendly note instead of broken preview
        const innerImg = el.querySelector('img');
        if (innerImg && innerImg.style.display === 'none') {
            showToast('Add an image to assets/ to preview it here 📸');
            return;
        }

        lightboxImg.src = src;
        lightboxCaption.textContent = caption;
        lightbox.classList.remove('hidden');
    });
});

lightboxClose.addEventListener('click', () => lightbox.classList.add('hidden'));
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.add('hidden');
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') lightbox.classList.add('hidden');
});

// ==========================================
// 6. COPY CONTACT TO CLIPBOARD + TOAST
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
// 7. AUTO YEAR
// ==========================================
document.getElementById('year').textContent = new Date().getFullYear();