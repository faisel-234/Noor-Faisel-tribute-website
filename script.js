/**
 * NOOR FAISEL — TRIBUTE WEBSITE
 * script.js — Interactivity & Animations
 *
 * Features:
 *  1. Dark / Light theme toggle (with localStorage persistence)
 *  2. Navbar scroll effect (shadow on scroll)
 *  3. Active nav link highlighting (Intersection Observer)
 *  4. Scroll-reveal animations (Intersection Observer)
 *  5. Mobile drawer open/close
 *  6. Back-to-top button
 *  7. Smooth scroll for all anchor links
 */


/* ============================================================
   1. THEME TOGGLE
   ============================================================ */

const themeToggleBtn = document.getElementById('themeToggle');
const htmlEl = document.documentElement;

/**
 * Apply a theme to <html data-theme="...">
 * and save preference to localStorage.
 */
function applyTheme(theme) {
  htmlEl.setAttribute('data-theme', theme);
  localStorage.setItem('nf-theme', theme);
}

/**
 * Toggle between 'dark' and 'light'.
 */
function toggleTheme() {
  const current = htmlEl.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
}

// Load saved preference on page start
(function initTheme() {
  const saved = localStorage.getItem('nf-theme');
  if (saved === 'light' || saved === 'dark') {
    applyTheme(saved);
  }
  // Default is already 'dark' via the HTML attribute
})();

// Attach click listener
if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', toggleTheme);
}


/* ============================================================
   2. NAVBAR — Add 'scrolled' class when page is scrolled
   ============================================================ */

const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  if (!navbar) return;
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll(); // Run on load in case page is refreshed mid-scroll


/* ============================================================
   3. ACTIVE NAV LINK — Highlight the current section's link
   ============================================================ */

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

/**
 * Uses IntersectionObserver to track which section is in view
 * and update the active nav link accordingly.
 */
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');

        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  },
  {
    root: null,
    // Trigger when section enters the top ~50% of viewport
    rootMargin: '-40% 0px -50% 0px',
    threshold: 0,
  }
);

sections.forEach((section) => sectionObserver.observe(section));


/* ============================================================
   4. SCROLL-REVEAL ANIMATIONS
   ============================================================ */

const revealElements = document.querySelectorAll('.reveal');

/**
 * Adds 'visible' class to elements as they scroll into view.
 * CSS transitions handle the actual animation.
 */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Once revealed, stop observing (no need to hide again)
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    root: null,
    rootMargin: '0px 0px -60px 0px', // trigger slightly before bottom edge
    threshold: 0.08,
  }
);

revealElements.forEach((el) => revealObserver.observe(el));


/* ============================================================
   5. MOBILE DRAWER — Open / Close
   ============================================================ */

const hamburger      = document.getElementById('hamburger');
const mobileDrawer   = document.getElementById('mobileDrawer');
const drawerClose    = document.getElementById('drawerClose');
const drawerOverlay  = document.getElementById('drawerOverlay');

/** Open the mobile navigation drawer */
function openDrawer() {
  mobileDrawer.classList.add('open');
  drawerOverlay.classList.add('open');
  hamburger.classList.add('open');
  // Prevent body scrolling while drawer is open
  document.body.style.overflow = 'hidden';
}

/** Close the mobile navigation drawer */
function closeDrawer() {
  mobileDrawer.classList.remove('open');
  drawerOverlay.classList.remove('open');
  hamburger.classList.remove('open');
  document.body.style.overflow = '';
}

if (hamburger)     hamburger.addEventListener('click', openDrawer);
if (drawerClose)   drawerClose.addEventListener('click', closeDrawer);
if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

// Close drawer when any drawer link is clicked
const drawerLinks = document.querySelectorAll('.drawer-links a');
drawerLinks.forEach((link) => link.addEventListener('click', closeDrawer));

// Close drawer on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDrawer();
});


/* ============================================================
   6. BACK-TO-TOP BUTTON
   ============================================================ */

const backToTopBtn = document.getElementById('backToTop');

/**
 * Show the button after scrolling down 400px.
 */
function handleBackToTop() {
  if (!backToTopBtn) return;
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
}

window.addEventListener('scroll', handleBackToTop, { passive: true });

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* ============================================================
   7. SMOOTH SCROLL — Native CSS handles most of it,
      but this also offsets for the fixed navbar height.
   ============================================================ */

/**
 * Intercept anchor link clicks and apply offset scroll
 * to account for the fixed 68px navbar.
 */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);

    if (target) {
      e.preventDefault();
      const navHeight = navbar ? navbar.offsetHeight : 0;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth',
      });
    }
  });
});


/* ============================================================
   8. FIGURE NUMBER — Animate counting on reveal (optional flourish)
   ============================================================ */

/**
 * Makes the large figure numbers glow briefly when the
 * section scrolls into view. Pure CSS handles the reveal;
 * this adds a one-time class for an extra subtle accent.
 */
const figureHeaders = document.querySelectorAll('.figure-header');

const headerObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const num = entry.target.querySelector('.figure-number');
        if (num) {
          // Brief pulse animation via a temporary class
          num.classList.add('pulse');
          setTimeout(() => num.classList.remove('pulse'), 800);
        }
        headerObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

figureHeaders.forEach((h) => headerObserver.observe(h));

// CSS for pulse is injected dynamically to keep style.css clean
(function injectPulseStyle() {
  const style = document.createElement('style');
  style.textContent = `
    .figure-number.pulse {
      animation: numPulse 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    @keyframes numPulse {
      0%   { opacity: 0.08; transform: scale(1); }
      40%  { opacity: 0.22; transform: scale(1.06); }
      100% { opacity: 0.08; transform: scale(1); }
    }
  `;
  document.head.appendChild(style);
})();


/* ============================================================
   9. CURRENT YEAR — Auto-update in footer if needed
   ============================================================ */

// If you ever add a <span id="year"></span> in the footer,
// this will automatically inject the current year.
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}


/* ============================================================
   END OF script.js
   ============================================================ */
