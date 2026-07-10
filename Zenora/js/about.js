/**
 * About page — animated milestone timeline
 */

function initAboutTimeline() {
  const track = document.getElementById('about-timeline');
  if (!track) return;

  const steps = track.querySelectorAll('[data-milestone]');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) track.classList.add('is-track-active');
      });
    },
    { threshold: 0.15 }
  );
  sectionObserver.observe(track);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const step = entry.target;
        if (step.dataset.animated === 'true') return;
        step.dataset.animated = 'true';
        step.classList.add('is-active');

        const yearEl = step.querySelector('.milestone-year');
        const targetYear = parseInt(step.dataset.milestone, 10);
        if (!yearEl || Number.isNaN(targetYear)) return;

        const start = performance.now();
        const duration = 1200;

        const animate = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(1980 + eased * (targetYear - 1980));
          yearEl.textContent = String(Math.min(current, targetYear));
          if (progress < 1) requestAnimationFrame(animate);
          else yearEl.textContent = String(targetYear);
        };

        requestAnimationFrame(animate);
        observer.unobserve(step);
      });
    },
    { threshold: 0.35 }
  );

  steps.forEach((step) => observer.observe(step));
}

document.addEventListener('zenora:components-ready', initAboutTimeline);
