/**
 * Zenora Manufacturing Page — Dashboard, gallery carousel & progress bars
 */

function animateDashboardValue(el, target, suffix, decimals) {
  const duration = 1500;
  const start = performance.now();
  const dec = decimals || 0;

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    const current = target * eased;

    if (dec > 0) {
      el.textContent = current.toFixed(dec) + suffix;
    } else if (target >= 1000) {
      el.textContent = Math.round(current).toLocaleString() + suffix;
    } else {
      el.textContent = Math.round(current) + suffix;
    }

    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

function initSmartDashboard() {
  const metrics = document.querySelectorAll('.dashboard-metric');
  if (!metrics.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const card = entry.target;
        const valueEl = card.querySelector('.dashboard-value');
        if (!valueEl || valueEl.dataset.animated === 'true') return;

        valueEl.dataset.animated = 'true';
        const target = parseFloat(card.dataset.dashboardValue);
        const suffix = card.dataset.dashboardSuffix || '';
        const decimals = parseInt(card.dataset.dashboardDecimals || '0', 10);
        animateDashboardValue(valueEl, target, suffix, decimals);
        observer.unobserve(card);
      });
    },
    { threshold: 0.3 }
  );

  metrics.forEach((m) => observer.observe(m));
}

function initMachineGallery() {
  const gallery = document.querySelector('.machine-gallery');
  const track = document.querySelector('.machine-gallery-track');
  const prevBtn = document.querySelector('.gallery-prev');
  const nextBtn = document.querySelector('.gallery-next');
  if (!gallery || !track || !prevBtn || !nextBtn) return;

  const slides = track.querySelectorAll('.gallery-slide');
  let index = 0;

  const getSlideWidth = () => {
    const slide = slides[0];
    if (!slide) return 0;
    const gap = parseFloat(getComputedStyle(track).gap) || 16;
    return slide.offsetWidth + gap;
  };

  const update = () => {
    const slideWidth = getSlideWidth();
    const visible = Math.max(1, Math.floor(gallery.offsetWidth / slideWidth));
    const maxIndex = Math.max(0, slides.length - visible);
    index = Math.max(0, Math.min(index, maxIndex));
    track.style.transform = `translateX(-${index * slideWidth}px)`;
  };

  prevBtn.addEventListener('click', () => {
    index -= 1;
    update();
  });

  nextBtn.addEventListener('click', () => {
    index += 1;
    update();
  });

  window.addEventListener('resize', update);
  update();
}

function initManufacturingProgress() {
  const bars = document.querySelectorAll('.progress-bar-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-animated');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  bars.forEach((bar) => observer.observe(bar));
}

function initMfgSectionNav() {
  const nav = document.querySelector('.mfg-section-nav');
  if (!nav) return;

  const links = nav.querySelectorAll('.mfg-nav-link');
  const sections = [...links]
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

function initManufacturing() {
  initSmartDashboard();
  initMachineGallery();
  initManufacturingProgress();
  initMfgSectionNav();
}

document.addEventListener('zenora:components-ready', initManufacturing);
