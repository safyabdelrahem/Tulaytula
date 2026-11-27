/* ========================================
   TULAYTULA - Script.js
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initFAQ();
  initSmoothScroll();
  initDropdowns();
});

/* ===== Mobile Menu ===== */
function initMobileMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
    const isOpen = menu.classList.contains('active');
    toggle.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu when clicking a link
  document.querySelectorAll('.nav-menu a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ===== FAQ Accordion ===== */
function initFAQ() {
  document.querySelectorAll('.faq-header-row button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      // Close all items in the same accordion (only one open at a time)
      const card = btn.closest('.site-faq-card') || document;
      card.querySelectorAll('.faq-item').forEach((el) => {
        el.classList.remove('open');
        const control = el.querySelector('.faq-header-row button');
        if (control) control.setAttribute('aria-expanded', 'false');
      });

      // Toggle current item
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ===== Smooth Scroll for anchor links ===== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ===== Dropdown accessibility (keyboard) ===== */
function initDropdowns() {
  document.querySelectorAll('.dropdown').forEach((dropdown) => {
    const link = dropdown.querySelector('a');
    if (!link) return;

    link.addEventListener('keydown', (e) => {
      if (e.key === 'Tab' && !e.shiftKey) {
        e.preventDefault();
        const menu = dropdown.querySelector('.dropdown-menu');
        const firstItem = menu.querySelector('a');
        if (firstItem) firstItem.focus();
      }
    });
  });
}