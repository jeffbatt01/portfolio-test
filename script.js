// Scroll-triggered fade-in animations
function initFadeAnimations() {
  const targets = document.querySelectorAll(
    '.about-grid, .project-card, .contact-text, .section-title'
  );

  targets.forEach(function (el) {
    el.classList.add('fade-in');
  });

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach(function (el) {
    observer.observe(el);
  });
}

// Navbar background opacity on scroll
function initNavbarScroll() {
  var navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(15, 23, 42, 0.95)';
    } else {
      navbar.style.background = 'rgba(15, 23, 42, 0.85)';
    }
  });
}

// Smooth scroll for nav links
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// Stagger animation for project cards
function initCardStagger() {
  var cards = document.querySelectorAll('.project-card');
  cards.forEach(function (card, index) {
    card.style.transitionDelay = index * 0.1 + 's';
  });
}

// Initialize everything on DOM ready
document.addEventListener('DOMContentLoaded', function () {
  initFadeAnimations();
  initNavbarScroll();
  initSmoothScroll();
  initCardStagger();
});
