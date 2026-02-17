// ========== Navigation Helpers ==========
function closeNavMenu() {
    const hb = document.querySelector('.hamburger');
    const nm = document.querySelector('.nav-menu');
    if (hb) hb.classList.remove('active');
    if (nm) nm.classList.remove('active');
    document.body.style.overflow = '';
}

// Reset on back/forward cache
window.addEventListener('pageshow', () => closeNavMenu());

// ========== Toast Notification System ==========
const toastContainer = document.querySelector('.toast-container');

function showToast(message, type = 'success', duration = 4000) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    const icons = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle', warning: 'fa-exclamation-circle' };
    toast.innerHTML = `
        <i class="fas ${icons[type] || icons.success}"></i>
        <span>${message}</span>
        <button class="toast-close" aria-label="Close"><i class="fas fa-times"></i></button>
        <div class="toast-progress"></div>
    `;
    toastContainer.appendChild(toast);
    requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('toast-show')));
    const progress = toast.querySelector('.toast-progress');
    progress.style.animationDuration = `${duration}ms`;
    progress.classList.add('toast-progress-run');
    toast.querySelector('.toast-close').addEventListener('click', () => dismissToast(toast));
    const timer = setTimeout(() => dismissToast(toast), duration);
    toast._timer = timer;
    return toast;
}

function dismissToast(toast) {
    clearTimeout(toast._timer);
    toast.classList.remove('toast-show');
    toast.classList.add('toast-hide');
    setTimeout(() => toast.remove(), 400);
}

// ========== Navbar Scroll Effect ==========
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ========== Hamburger Menu ==========
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = navMenu.classList.toggle('active');
        hamburger.classList.toggle('active', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close when nav link clicked (page transition handles the actual navigation)
    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => closeNavMenu());
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('active') &&
            !hamburger.contains(e.target) &&
            !navMenu.contains(e.target)) {
            closeNavMenu();
        }
    });

    // Safety net: always clear overflow on page show (back/forward cache)
    window.addEventListener('pageshow', () => closeNavMenu());
}

// ========== Menu Filter ==========
const filterBtns = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');
const menuCategories = document.querySelectorAll('.menu-category');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        const filterLabel = btn.textContent.trim();
        if (filter === 'all') {
            menuCategories.forEach(cat => cat.style.display = 'block');
            menuItems.forEach(item => item.classList.remove('hidden'));
        } else {
            menuCategories.forEach(cat => {
                const hasItems = [...cat.querySelectorAll('.menu-item')].some(item => item.getAttribute('data-category') === filter);
                cat.style.display = hasItems ? 'block' : 'none';
            });
            menuItems.forEach(item => {
                item.classList.toggle('hidden', item.getAttribute('data-category') !== filter);
            });
            showToast(`Showing ${filterLabel}`, 'info', 2000);
        }
    });
});

// ========== Reservation Form ==========
const reservationForm = document.getElementById('reservationForm');
const successMessage = document.getElementById('successMessage');

const dateInput = document.getElementById('date');
if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
    dateInput.addEventListener('input', function () {
        const selectedDate = new Date(this.value + 'T00:00:00');
        if (selectedDate.getDay() === 1) {
            showToast('We are closed on Mondays. Please choose another date.', 'warning', 4000);
            this.value = '';
        }
    });
}

if (reservationForm) {
    reservationForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const submitBtn = this.querySelector('.btn-gold');
        submitBtn.textContent = 'Processing...';
        submitBtn.disabled = true;
        showToast('Processing your reservation...', 'info', 2000);
        setTimeout(() => {
            reservationForm.style.display = 'none';
            successMessage.classList.add('show');
            showToast("Reservation received! We'll confirm within 24 hours.", 'success', 6000);
        }, 1800);
    });
}

// ========== Contact Form ==========
const contactForm = document.getElementById('contactForm');
const contactSuccess = document.getElementById('contactSuccess');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const submitBtn = this.querySelector('.btn-gold');
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        showToast('Sending your message...', 'info', 2000);
        setTimeout(() => {
            contactForm.style.display = 'none';
            contactSuccess.classList.add('show');
            showToast("Message sent! We'll get back to you shortly.", 'success', 6000);
        }, 1800);
    });
}

// ========== Scroll Reveal Animations ==========
const observerOptions = { threshold: 0.08, rootMargin: '0px 0px -40px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.dish-card, .exp-card, .menu-item, .info-card-res, .contact-detail-item, .about-content, .about-image').forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `all 0.6s ease ${index * 0.08}s`;
    observer.observe(el);
});


// ========== Dark / Light Mode Toggle ==========
const themeToggle = document.querySelector('.theme-toggle');
const THEME_KEY = 'kapis-theme';

function applyTheme(theme) {
    if (theme === 'light') {
        document.body.classList.add('light-mode');
    } else {
        document.body.classList.remove('light-mode');
    }
}

// Load saved theme
const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
applyTheme(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isLight = document.body.classList.toggle('light-mode');
        const newTheme = isLight ? 'light' : 'dark';
        localStorage.setItem(THEME_KEY, newTheme);
        showToast(isLight ? 'Light mode on' : 'Dark mode on', 'info', 1800);
    });
}

// ========== Floating Reserve Button ==========
const floatReserve = document.querySelector('.float-reserve');

if (floatReserve) {
    const heroSection = document.querySelector('.hero, .page-hero');
    const scrollThreshold = heroSection ? heroSection.offsetHeight * 0.6 : 400;

    window.addEventListener('scroll', () => {
        if (window.scrollY > scrollThreshold) {
            floatReserve.classList.add('visible');
        } else {
            floatReserve.classList.remove('visible');
        }
    }, { passive: true });
}

// ========== Counter Animations ==========
function animateCounter(el, target, suffix = '', duration = 1800) {
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        el.textContent = current + suffix;
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target + suffix;
    }
    requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const raw = el.getAttribute('data-count');
            const suffix = el.getAttribute('data-suffix') || '';
            if (raw) {
                el.classList.add('counting');
                animateCounter(el, parseInt(raw), suffix);
                setTimeout(() => el.classList.remove('counting'), 2000);
            }
            statsObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => statsObserver.observe(el));

// ========== Form Validation ==========
function addFieldValidation(form) {
    if (!form) return;

    const fields = form.querySelectorAll('input[required], select[required], textarea[required], input[type="email"], input[type="tel"]');

    fields.forEach(field => {
        // Add icon elements
        const group = field.closest('.form-group');
        if (!group) return;

        if (group.querySelector('label')) group.classList.add('has-label');

        // Add feedback message el
        if (!group.querySelector('.field-msg')) {
            const msg = document.createElement('span');
            msg.className = 'field-msg';
            field.after(msg);
        }

        // Add icons
        if (!group.querySelector('.field-icon')) {
            const iconValid = document.createElement('i');
            iconValid.className = 'fas fa-check field-icon icon-valid';
            const iconError = document.createElement('i');
            iconError.className = 'fas fa-times field-icon icon-error';
            field.after(iconValid);
            field.after(iconError);
        }

        // Validate on blur
        field.addEventListener('blur', () => validateField(field));
        // Clear error on focus
        field.addEventListener('focus', () => {
            field.classList.remove('error');
            const msg = field.closest('.form-group').querySelector('.field-msg');
            if (msg) { msg.className = 'field-msg'; msg.textContent = ''; }
        });
        // Validate email/tel on input after first blur
        if (field.type === 'email' || field.type === 'tel') {
            let touched = false;
            field.addEventListener('blur', () => touched = true);
            field.addEventListener('input', () => { if (touched) validateField(field); });
        }
    });
}

function validateField(field) {
    const group = field.closest('.form-group');
    const msg = group ? group.querySelector('.field-msg') : null;

    let errorMsg = '';
    const val = field.value.trim();

    if (field.required && !val) {
        errorMsg = 'This field is required';
    } else if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        errorMsg = 'Please enter a valid email address';
    } else if (field.type === 'tel' && val && !/^[\+\d\s\-\(\)]{7,}$/.test(val)) {
        errorMsg = 'Please enter a valid phone number';
    } else if (field.tagName === 'SELECT' && field.required && !val) {
        errorMsg = 'Please select an option';
    }

    if (msg) {
        if (errorMsg) {
            field.classList.add('error');
            field.classList.remove('valid');
            msg.textContent = errorMsg;
            msg.className = 'field-msg msg-error visible';
        } else if (val) {
            field.classList.remove('error');
            field.classList.add('valid');
            msg.textContent = '';
            msg.className = 'field-msg';
        }
    }

    return !errorMsg;
}

function validateForm(form) {
    const fields = form.querySelectorAll('input[required], select[required], textarea[required]');
    let allValid = true;
    fields.forEach(field => {
        if (!validateField(field)) allValid = false;
    });
    return allValid;
}

// Init validation on forms
const resForm = document.getElementById('reservationForm');
const conForm = document.getElementById('contactForm');
addFieldValidation(resForm);
addFieldValidation(conForm);

// Override reservation submit to use validation
if (resForm) {
    resForm.addEventListener('submit', function(e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (!validateForm(this)) {
            showToast('Please fill in all required fields correctly.', 'error', 3500);
            // Focus first error field
            const firstError = this.querySelector('.error');
            if (firstError) firstError.focus();
            return;
        }
        const submitBtn = this.querySelector('.btn-gold');
        submitBtn.textContent = 'Processing...';
        submitBtn.disabled = true;
        showToast('Processing your reservation...', 'info', 2000);
        setTimeout(() => {
            resForm.style.display = 'none';
            document.getElementById('successMessage').classList.add('show');
            showToast("Reservation received! We'll confirm within 24 hours.", 'success', 6000);
        }, 1800);
    }, true);
}

if (conForm) {
    conForm.addEventListener('submit', function(e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (!validateForm(this)) {
            showToast('Please fill in all required fields correctly.', 'error', 3500);
            const firstError = this.querySelector('.error');
            if (firstError) firstError.focus();
            return;
        }
        const submitBtn = this.querySelector('.btn-gold');
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        showToast('Sending your message...', 'info', 2000);
        setTimeout(() => {
            conForm.style.display = 'none';
            document.getElementById('contactSuccess').classList.add('show');
            showToast("Message sent! We'll get back to you shortly.", 'success', 6000);
        }, 1800);
    }, true);
}

// ========== Gallery + Lightbox ==========
(function() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    if (!galleryItems.length || !lightbox) return;

    const lightboxIcon = document.getElementById('lightboxIcon');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDesc = document.getElementById('lightboxDesc');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxImgWrapper = document.getElementById('lightboxImgWrapper');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const backdrop = lightbox.querySelector('.lightbox-backdrop');

    let currentIndex = 0;
    let visibleItems = [];

    function getVisibleItems() {
        return [...galleryItems].filter(item => !item.classList.contains('gallery-hidden'));
    }

    function openLightbox(index) {
        visibleItems = getVisibleItems();
        currentIndex = index;
        document.body.style.overflow = 'hidden';
        lightbox.classList.add('lightbox-open');
        updateLightbox();
    }

    function closeLightbox() {
        lightbox.classList.remove('lightbox-open');
        document.body.style.overflow = '';
    }

    function updateLightbox() {
        const item = visibleItems[currentIndex];
        if (!item) return;

        lightboxImgWrapper.classList.add('transitioning');

        setTimeout(() => {
            // Use real image if available, else fall back to icon
            const realImg = item.querySelector('.gallery-real-img');
            const icon = item.querySelector('.gallery-placeholder i');
            const placeholder = document.getElementById('lightboxPlaceholder');

            if (realImg) {
                // Remove existing lightbox img if any
                const existing = lightboxImgWrapper.querySelector('.lightbox-real-img');
                if (existing) existing.remove();
                if (placeholder) placeholder.style.display = 'none';
                const img = document.createElement('img');
                img.src = realImg.src.replace(/&w=\d+/, '&w=1200');
                img.alt = realImg.alt;
                img.className = 'lightbox-real-img';
                lightboxImgWrapper.appendChild(img);
            } else {
                const existing = lightboxImgWrapper.querySelector('.lightbox-real-img');
                if (existing) existing.remove();
                if (placeholder) placeholder.style.display = '';
                if (icon && lightboxIcon) lightboxIcon.className = icon.className;
            }

            lightboxTitle.textContent = item.getAttribute('data-title') || '';
            lightboxDesc.textContent = item.getAttribute('data-desc') || '';
            lightboxCounter.textContent = `${currentIndex + 1} / ${visibleItems.length}`;
            lightboxPrev.disabled = currentIndex === 0;
            lightboxNext.disabled = currentIndex === visibleItems.length - 1;
            lightboxImgWrapper.classList.remove('transitioning');
            lightboxImgWrapper.style.opacity = '1';
            lightboxImgWrapper.style.transition = 'opacity 0.2s ease';
        }, 200);
    }

    function goNext() {
        if (currentIndex < visibleItems.length - 1) { currentIndex++; updateLightbox(); }
    }

    function goPrev() {
        if (currentIndex > 0) { currentIndex--; updateLightbox(); }
    }

    // Click to open
    galleryItems.forEach((item, i) => {
        item.addEventListener('click', () => {
            visibleItems = getVisibleItems();
            const visibleIndex = visibleItems.indexOf(item);
            if (visibleIndex >= 0) openLightbox(visibleIndex);
        });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    backdrop.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', goNext);
    lightboxPrev.addEventListener('click', goPrev);

    // Keyboard nav
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('lightbox-open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') goNext();
        if (e.key === 'ArrowLeft') goPrev();
    });

    // Touch swipe
    let touchStartX = 0;
    lightbox.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    lightbox.addEventListener('touchend', e => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) { diff > 0 ? goNext() : goPrev(); }
    });

    // Gallery filter
    const galleryFilterBtns = document.querySelectorAll('.gallery-filter .filter-btn');
    galleryFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            galleryFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            galleryItems.forEach(item => {
                const cat = item.getAttribute('data-category');
                item.classList.toggle('gallery-hidden', filter !== 'all' && cat !== filter);
            });
        });
    });
})();

// ========== Scroll Progress Bar ==========
(function() {
    const bar = document.querySelector('.scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        bar.style.width = pct + '%';
    }, { passive: true });
})();

// ========== Animated Hero Text ==========
(function() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;

    // Wrap each top-level text node / element in .word > .word-inner
    const children = [...heroTitle.childNodes];
    heroTitle.innerHTML = '';

    children.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) return;
        if (node.nodeType === Node.ELEMENT_NODE) {
            const word = document.createElement('span');
            word.className = 'word';
            const inner = document.createElement('span');
            inner.className = 'word-inner';
            inner.innerHTML = node.outerHTML;
            word.appendChild(inner);
            heroTitle.appendChild(word);
        }
    });

    // Animate tag and desc too
    const tag = document.querySelector('.hero-tag');
    const desc = document.querySelector('.hero-desc');
    const btns = document.querySelector('.hero-buttons');
    const scroll = document.querySelector('.hero-scroll');

    if (tag) tag.classList.add('hero-tag-animated');
    if (desc) desc.classList.add('hero-desc-animated');
    if (btns) btns.classList.add('hero-buttons-animated');
    if (scroll) scroll.classList.add('hero-scroll-animated');
})();

// ========== Skeleton Loaders ==========
(function() {
    const menuItems = document.querySelectorAll('.menu-item');
    const galleryItems = document.querySelectorAll('.gallery-item');

    function addSkeletonMarkup(item) {
        const info = item.querySelector('.menu-item-info');
        if (!info || item.querySelector('.menu-skeleton-wrapper')) return;
        const skel = document.createElement('div');
        skel.className = 'menu-skeleton-wrapper';
        skel.innerHTML = `
            <div style="display:flex;justify-content:space-between;gap:1rem;margin-bottom:0.5rem;">
                <div class="skeleton skeleton-line skeleton-title"></div>
                <div class="skeleton skeleton-line skeleton-price"></div>
            </div>
            <div class="skeleton skeleton-line skeleton-text"></div>
            <div class="skeleton skeleton-line skeleton-text-short"></div>
            <div class="skeleton skeleton-line skeleton-tag" style="margin-top:0.3rem;"></div>
        `;
        info.after(skel);
    }

    // Show skeletons briefly, then reveal content
    menuItems.forEach(item => {
        addSkeletonMarkup(item);
        item.classList.add('is-loading');
    });

    galleryItems.forEach(item => {
        item.classList.add('is-loading');
    });

    // Stagger reveal
    const revealDelay = 300;
    const stagger = 80;

    menuItems.forEach((item, i) => {
        setTimeout(() => {
            item.classList.remove('is-loading');
        }, revealDelay + i * stagger);
    });

    galleryItems.forEach((item, i) => {
        setTimeout(() => {
            item.classList.remove('is-loading');
        }, revealDelay + i * stagger);
    });
})();

// ========== Tasting Menu – Timeline Scroll Reveal ==========
(function() {
    const courses = document.querySelectorAll('.course-item');
    const timelineFill = document.getElementById('timelineFill');
    const track = document.querySelector('.timeline-track');
    if (!courses.length) return;

    const courseObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('course-visible');
            }
        });
    }, { threshold: 0.2, rootMargin: '0px 0px -60px 0px' });

    courses.forEach(c => courseObserver.observe(c));

    // Timeline fill on scroll
    if (timelineFill && track) {
        window.addEventListener('scroll', () => {
            const trackRect = track.getBoundingClientRect();
            const trackTop = trackRect.top + window.scrollY;
            const trackHeight = track.offsetHeight;
            const scrolled = window.scrollY + window.innerHeight * 0.6 - trackTop;
            const pct = Math.max(0, Math.min(100, (scrolled / trackHeight) * 100));
            timelineFill.style.height = pct + '%';
        }, { passive: true });
    }
})();

// ========== URL Deep Linking for Menu ==========
(function() {
    const validHashes = ['starters', 'mains', 'desserts'];
    const hash = window.location.hash.replace('#', '');

    if (validHashes.includes(hash)) {
        // Trigger the filter button
        const btn = document.querySelector(`.filter-btn[data-filter="${hash}"]`);
        if (btn) {
            setTimeout(() => {
                btn.click();
                const target = document.querySelector(`.menu-category[id="${hash}"]`);
                if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 400);
        }
    }

    // Add IDs to menu categories
    document.querySelectorAll('.menu-category').forEach(cat => {
        const items = cat.querySelectorAll('.menu-item');
        if (items.length) {
            const firstCat = items[0].getAttribute('data-category');
            if (firstCat && !cat.id) cat.id = firstCat;
        }
    });

    // Update URL hash when filter is clicked (non-navigating)
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            if (filter && filter !== 'all') {
                history.replaceState(null, '', `#${filter}`);
            } else {
                history.replaceState(null, '', window.location.pathname);
            }
        });
    });
})();