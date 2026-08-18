// =====================
// Uptime counter
// =====================
function formatUptime(seconds) {
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${d}d ${h}h ${m}m ${s}s`;
}

let uptimeSeconds = 7 * 24 * 3600 + 4 * 3600 + 23 * 60 + 11; // simulate 7 days uptime
const uptimeEl = document.getElementById('uptime');

if (uptimeEl) {
  uptimeEl.textContent = formatUptime(uptimeSeconds);
  setInterval(() => {
    uptimeSeconds++;
    uptimeEl.textContent = formatUptime(uptimeSeconds);
  }, 1000);
}

// =====================
// Uptime bar animation
// =====================
window.addEventListener('load', () => {
  const fill = document.querySelector('.uptime-fill');
  if (fill) {
    setTimeout(() => {
      fill.style.width = '99.98%';
    }, 400);
  }
});

// =====================
// Smooth scroll active nav link
// =====================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  },
  { threshold: 0.5 }
);

sections.forEach((sec) => observer.observe(sec));

// =====================
// Fade-in on scroll
// =====================
const fadeEls = document.querySelectorAll(
  '.feature-card, .spec-item, .status-card'
);

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

fadeEls.forEach((el) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  fadeObserver.observe(el);
});
