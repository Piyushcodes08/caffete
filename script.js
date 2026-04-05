// ===================================
// CAFETEA CAFE - script.js
// Premium Café Website JavaScript
// ===================================

// ============================
// PRELOADER
// ============================
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.classList.add('hidden');
    document.body.style.overflow = 'visible';
  }, 2200);

  // Set min date for reservation to today
  const dateInput = document.getElementById('res-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }
});

// Lock scroll during preload
document.body.style.overflow = 'hidden';


// ============================
// NAVBAR SCROLL BEHAVIOR
// ============================
const navbar = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scroll-top');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Sticky navbar style
  if (scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Scroll-to-top button visibility
  if (scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }

  // Active nav link highlight
  updateActiveNavLink();
});

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  let currentSection = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}


// ============================
// SMOOTH SCROLL
// ============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // Close mobile navbar if open
      const navCollapse = document.getElementById('navbarNav');
      if (navCollapse && navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    }
  });
});


// ============================
// SCROLL TO TOP BUTTON
// ============================
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ============================
// AOS (ANIMATE ON SCROLL) INIT
// ============================
AOS.init({
  duration: 700,
  easing: 'ease-out-cubic',
  once: true,
  offset: 80,
});


// ============================
// ANIMATED COUNTERS (STATS)
// ============================
function animateCounter(el, target, suffix = '') {
  const duration = 2000;
  const start = performance.now();

  function update(timestamp) {
    const elapsed = timestamp - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out quart
    const eased = 1 - Math.pow(1 - progress, 4);
    const current = Math.floor(eased * target);
    el.textContent = current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

// Use IntersectionObserver to trigger counters when stats section is visible
const statsSection = document.getElementById('stats');
if (statsSection) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.stat-number[data-target]').forEach(el => {
          const target = parseInt(el.dataset.target);
          const suffix = el.dataset.suffix || '';
          animateCounter(el, target, suffix);
        });
        observer.unobserve(statsSection);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(statsSection);
}


// ============================
// MENU FILTER BY CATEGORY
// ============================
const menuTabBtns = document.querySelectorAll('.menu-tab-btn');
const menuCards = document.querySelectorAll('.menu-card-wrapper');

menuTabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active tab
    menuTabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    menuCards.forEach(card => {
      const category = card.dataset.category;

      if (filter === 'all' || category === filter) {
        card.style.display = '';
        card.style.animation = 'fadeIn 0.4s ease forwards';
      } else {
        card.style.display = 'none';
      }
    });
  });
});


// ============================
// GALLERY LIGHTBOX
// ============================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

document.querySelectorAll('.gallery-item[data-src]').forEach(item => {
  item.addEventListener('click', () => {
    lightboxImg.src = item.dataset.src;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
  lightboxImg.src = '';
}

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightbox) lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

// Close lightbox on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
    closeLightbox();
  }
});


// ============================
// RESERVATION FORM VALIDATION
// ============================
const reservationForm = document.getElementById('reservation-form');

if (reservationForm) {
  reservationForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let isValid = true;

    // Clear previous feedback
    document.querySelectorAll('.form-feedback').forEach(el => {
      el.className = 'form-feedback';
      el.textContent = '';
    });
    document.querySelectorAll('.form-control, .form-select').forEach(el => {
      el.style.borderColor = '';
    });

    // Validation rules
    const validations = [
      {
        id: 'res-name',
        feedback: 'res-name-feedback',
        check: v => v.trim().length >= 2,
        msg: 'Please enter your full name (at least 2 characters).'
      },
      {
        id: 'res-email',
        feedback: 'res-email-feedback',
        check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
        msg: 'Please enter a valid email address.'
      },
      {
        id: 'res-phone',
        feedback: 'res-phone-feedback',
        check: v => /^[\d\s\-\+\(\)]{7,15}$/.test(v.trim()),
        msg: 'Please enter a valid phone number.'
      },
      {
        id: 'res-guests',
        feedback: 'res-guests-feedback',
        check: v => v !== '',
        msg: 'Please select the number of guests.'
      },
      {
        id: 'res-date',
        feedback: 'res-date-feedback',
        check: v => {
          if (!v) return false;
          const selected = new Date(v);
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          return selected >= today;
        },
        msg: 'Please select a valid future date.'
      },
      {
        id: 'res-time',
        feedback: 'res-time-feedback',
        check: v => v !== '',
        msg: 'Please select a preferred time.'
      },
    ];

    validations.forEach(({ id, feedback, check, msg }) => {
      const input = document.getElementById(id);
      const feedbackEl = document.getElementById(feedback);
      if (!input || !feedbackEl) return;

      if (!check(input.value)) {
        input.style.borderColor = '#E74C3C';
        feedbackEl.textContent = msg;
        feedbackEl.className = 'form-feedback error';
        isValid = false;
      } else {
        input.style.borderColor = '#27AE60';
      }
    });

    if (isValid) {
      showToast('🎉 Table booked successfully! We\'ll confirm via email soon.');
      reservationForm.reset();
      document.querySelectorAll('.form-control, .form-select').forEach(el => {
        el.style.borderColor = '';
      });
    }
  });
}


// ============================
// NEWSLETTER FORM
// ============================
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', e => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletter-email');
    if (emailInput && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
      showToast('☕ Thank you for subscribing! Stay tuned for delicious updates.');
      emailInput.value = '';
    } else {
      showToast('⚠️ Please enter a valid email address.', true);
    }
  });
}


// ============================
// TOAST NOTIFICATION
// ============================
function showToast(message, isError = false) {
  let toast = document.getElementById('toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notification';
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.style.borderColor = isError ? 'rgba(231, 76, 60, 0.4)' : 'rgba(197, 160, 89, 0.3)';
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}


// ============================
// HERO TYPING TEXT EFFECT
// ============================
const typingEl = document.getElementById('hero-typing');
if (typingEl) {
  const phrases = ['Where Every Sip Tells a Story', 'Crafted with Love & Passion', 'Your Cozy Corner of Bliss', 'Premium Brews, Warm Moments'];
  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 70;

  function type() {
    const current = phrases[phraseIdx];
    if (isDeleting) {
      typingEl.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 40;
    } else {
      typingEl.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 70;
    }

    if (!isDeleting && charIdx === current.length) {
      isDeleting = true;
      typingSpeed = 1800; // Pause at end
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typingSpeed = 400;
    }

    setTimeout(type, typingSpeed);
  }

  setTimeout(type, 3000); // Start after preloader
}


// ============================
// ADD TO CART BUTTON FEEDBACK
// ============================
document.querySelectorAll('.btn-add-cart').forEach(btn => {
  btn.addEventListener('click', function () {
    const originalText = this.innerHTML;
    this.innerHTML = '✓';
    this.style.background = 'linear-gradient(135deg, #27AE60, #2ECC71)';
    showToast('✅ Item added! Visit us to enjoy your order.');

    setTimeout(() => {
      this.innerHTML = originalText;
      this.style.background = '';
    }, 1500);
  });
});


// ============================
// PARALLAX EFFECT ON SCROLL
// ============================
// Only on desktop — mobile uses scroll background-attachment for better perf
window.addEventListener('scroll', () => {
  if (window.innerWidth <= 767) return; // skip on mobile
  const heroOverlay = document.querySelector('.hero-overlay');
  const heroContent = document.querySelector('.hero-content');
  if (heroOverlay && window.scrollY < window.innerHeight) {
    const scrolled = window.scrollY;
    heroOverlay.style.transform = `translateY(${scrolled * 0.15}px)`;
    if (heroContent) {
      heroContent.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
  } else if (heroOverlay) {
    heroOverlay.style.transform = '';
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) heroContent.style.transform = '';
  }
});
