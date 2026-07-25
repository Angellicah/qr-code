// CBC Scholar — Main JavaScript

document.addEventListener('DOMContentLoaded', function () {

  // ---- NAVBAR SCROLL ----
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ---- HAMBURGER MENU ----
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      if (navLinks.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });
    // Close nav when a link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      });
    });
  }

  // ---- SMOOTH SCROLL FOR ANCHOR LINKS ----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  // ---- SCROLL REVEAL ANIMATION ----
  const revealElements = document.querySelectorAll(
    '.feature-card, .grade-band, .subj-card, .step-card, .price-card, .testi-card, .schools-inner > *'
  );

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(function (el, index) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = 'opacity 0.5s ease ' + (index * 0.05) + 's, transform 0.5s ease ' + (index * 0.05) + 's';
    observer.observe(el);
  });

  // ---- GRADE SELECT BUTTONS (signup page) ----
  const gradeButtons = document.querySelectorAll('.grade-select-btn');
  const gradeInput = document.getElementById('gradeInput');
  gradeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      gradeButtons.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      if (gradeInput) gradeInput.value = this.dataset.grade;
    });
  });

  // ---- SIGNUP FORM ----
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = signupForm.querySelector('.btn-auth');
      btn.textContent = 'Creating your account...';
      btn.disabled = true;
      setTimeout(function () {
        btn.textContent = '🎉 Account created! Redirecting...';
        setTimeout(function () {
          window.location.href = 'index.html';
        }, 1500);
      }, 1200);
    });
  }

  // ---- LOGIN FORM ----
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = loginForm.querySelector('.btn-auth');
      btn.textContent = 'Signing in...';
      btn.disabled = true;
      setTimeout(function () {
        btn.textContent = '✅ Welcome back! Redirecting...';
        setTimeout(function () {
          window.location.href = 'index.html';
        }, 1500);
      }, 1000);
    });
  }

  // ---- SUBJECT CARD HOVER RIPPLE ----
  document.querySelectorAll('.subj-card').forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      this.style.background = '#F5F3FF';
    });
    card.addEventListener('mouseleave', function () {
      this.style.background = '';
    });
  });

  // ---- COUNTER ANIMATION (hero stats) ----
  function animateCounter(el, target, suffix) {
    let current = 0;
    const increment = target / 40;
    const timer = setInterval(function () {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + (suffix || '');
    }, 30);
  }

  const heroStats = document.querySelectorAll('.stat strong');
  let statsAnimated = false;
  const statsObserver = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting && !statsAnimated) {
      statsAnimated = true;
      const values = [12, 20];
      heroStats.forEach(function (el, i) {
        if (i < 2) animateCounter(el, values[i], i === 1 ? '+' : '');
      });
    }
  }, { threshold: 0.5 });

  if (heroStats.length > 0) statsObserver.observe(heroStats[0].closest('.hero-stats') || heroStats[0]);

});