// CBC Scholar — App JS (sidebar, shared functions)

document.addEventListener('DOMContentLoaded', function () {

  // ---- SIDEBAR TOGGLE (mobile) ----
  const toggle = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');
  if (toggle && sidebar) {
    toggle.addEventListener('click', function () {
      sidebar.classList.toggle('open');
    });
    document.addEventListener('click', function (e) {
      if (!sidebar.contains(e.target) && !toggle.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    });
  }

  // ---- SCROLL ANIMATIONS ----
  const els = document.querySelectorAll('.stat-card,.section-card,.subject-app-card,.quiz-pick-card,.project-card,.progress-card,.prog-stat-big');
  const obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  els.forEach(function (el, i) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.4s ease ' + (i * 0.04) + 's, transform 0.4s ease ' + (i * 0.04) + 's';
    obs.observe(el);
  });

});

// ---- TOKEN COUNTER ----
function addTokens(amount) {
  const el = document.getElementById('tokenCount');
  if (!el) return;
  let current = parseInt(el.textContent) || 0;
  const target = current + amount;
  const step = Math.ceil(amount / 30);
  const timer = setInterval(function () {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = current;
  }, 25);
}