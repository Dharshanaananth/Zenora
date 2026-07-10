/**
 * Zenora Home Page — Interactions
 * Scroll effects, animated counters, and mobile navigation.
 */

/* ── Header scroll shadow ── */
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('shadow-md', window.scrollY > 50);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── Mobile menu ── */
function initMobileMenu() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const overlay = document.getElementById('mobile-nav');
  if (!toggle || !overlay) return;

  const openMenu = () => {
    overlay.classList.add('is-open');
    toggle.classList.add('is-active');
    toggle.setAttribute('aria-expanded', 'true');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    overlay.classList.remove('is-open');
    toggle.classList.remove('is-active');
    toggle.setAttribute('aria-expanded', 'false');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', () => {
    overlay.classList.contains('is-open') ? closeMenu() : openMenu();
  });

  overlay.querySelectorAll('[data-close-menu]').forEach((el) => {
    el.addEventListener('click', closeMenu);
  });

  overlay.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

/* ── Scroll reveal ── */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ── Animated stat counters ── */
function animateCounter(element, target, suffix = '', duration = 2000) {
  const isNumeric = typeof target === 'number';
  if (!isNumeric) {
    element.textContent = target;
    element.classList.add('counted');
    return;
  }

  const startTime = performance.now();

  const step = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);

    element.textContent = current.toLocaleString() + suffix;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      element.textContent = target.toLocaleString() + suffix;
      element.classList.add('counted');
    }
  };

  requestAnimationFrame(step);
}

function initStatCounters() {
  const statCards = document.querySelectorAll('[data-stat], [data-stat-target]');
  if (!statCards.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const card = entry.target;
        const valueEl = card.querySelector('.stat-value');
        if (!valueEl || valueEl.dataset.animated === 'true') return;

        valueEl.dataset.animated = 'true';

        const target = card.dataset.statTarget;
        const suffix = card.dataset.statSuffix || '';
        const text = card.dataset.statText;
        const type = card.dataset.stat;

        if (text) {
          valueEl.textContent = text;
          valueEl.classList.add('counted');
        } else if (target !== undefined) {
          animateCounter(valueEl, parseInt(target, 10), suffix);
        } else if (type === 'capacity') animateCounter(valueEl, 18250, '');
        else if (type === 'iso') {
          valueEl.textContent = 'ISO';
          valueEl.classList.add('counted');
        } else if (type === 'countries') animateCounter(valueEl, 42, '+');
        else if (type === 'ontime') {
          valueEl.textContent = '98.9%';
          valueEl.classList.add('counted');
        } else if (type === 'failure') animateCounter(valueEl, 0, '%');

        observer.unobserve(card);
      });
    },
    { threshold: 0.4 }
  );

  statCards.forEach((card) => observer.observe(card));
}

/* ── Page load progress bar ── */
function initPageProgress() {
  const bar = document.querySelector('.page-progress__bar');
  if (!bar) return;

  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${progress}%`;
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ── Back to top ── */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  const toggle = () => {
    if (window.scrollY > 400) {
      btn.hidden = false;
    } else {
      btn.hidden = true;
    }
  };

  window.addEventListener('scroll', toggle, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  toggle();
}

/* ── Hero parallax ── */
function initHeroParallax() {
  const hero = document.querySelector('[data-hero-parallax]');
  if (!hero) return;

  window.addEventListener('scroll', () => {
    const offset = window.scrollY * 0.25;
    hero.style.transform = `translateY(${offset}px)`;
  }, { passive: true });
}

/* ── Nav link click animation ── */
function initNavLinkAnimation() {
  document.querySelectorAll('.nav-link-animated').forEach((link) => {
    link.addEventListener('click', (e) => {
      link.classList.add('nav-link-clicked');
      setTimeout(() => link.classList.remove('nav-link-clicked'), 450);

      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:')) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = link.getAttribute('target');
      if (target && target !== '_self') return;

      e.preventDefault();
      document.body.classList.add('page-navigating');
      setTimeout(() => {
        window.location.href = href;
      }, 280);
    });
  });
}

/* ── Partners marquee scroll reveal ── */
function initPartnersMarquee() {
  const marquee = document.querySelector('.partners-marquee');
  if (!marquee) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        marquee.classList.toggle('is-marquee-active', entry.isIntersecting);
      });
    },
    { threshold: 0.2 }
  );

  observer.observe(marquee);
}

/* ── Hero trust stat counters ── */
function initHeroStats() {
  const stats = document.querySelectorAll('.hero-stat');
  if (!stats.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.dataset.animated === 'true') return;
        el.dataset.animated = 'true';
        const target = parseInt(el.dataset.heroStat, 10);
        const suffix = el.dataset.heroSuffix || '';
        animateCounter(el, target, suffix, 1800);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  stats.forEach((s) => observer.observe(s));
}

/* ── Manufacturing expertise year counter ── */
function initExpertiseYear() {
  const yearEls = document.querySelectorAll('#expertise-year, .expertise-year-inline');
  if (!yearEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.dataset.animated === 'true') return;
        el.dataset.animated = 'true';

        const start = parseInt(el.dataset.yearStart || '2025', 10);
        const end = parseInt(el.dataset.yearEnd || String(new Date().getFullYear()), 10);
        const duration = 2000;
        const startTime = performance.now();

        const step = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - (1 - progress) ** 3;
          el.textContent = Math.floor(start + (end - start) * eased);
          if (progress < 1) requestAnimationFrame(step);
          else el.textContent = end;
        };

        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );

  yearEls.forEach((el) => observer.observe(el));
}

/* ── Dual-mode factory reel (embed + fullscreen) ── */
const REEL_VIDEO_SRC = '/videos/reel.mp4';

let videoModalLastFocus = null;
let videoModalKeyHandler = null;

function getFocusableElements(container) {
  return Array.from(
    container.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => !el.hasAttribute('hidden') && el.getAttribute('aria-hidden') !== 'true');
}

function trapVideoModalFocus(e) {
  const modal = document.getElementById('video-modal');
  if (!modal || modal.hidden || e.key !== 'Tab') return;

  const focusable = getFocusableElements(modal);
  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function pauseEmbedReel() {
  const embed = document.getElementById('reel-embed-video');
  if (embed) embed.pause();
}

function resumeEmbedReel() {
  const embed = document.getElementById('reel-embed-video');
  if (!embed) return;
  embed.muted = true;
  const playPromise = embed.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {});
  }
}

function openVideoModal() {
  const modal = document.getElementById('video-modal');
  const video = document.getElementById('video-modal-player');
  if (!modal || !video) return;

  videoModalLastFocus = document.activeElement;
  pauseEmbedReel();

  if (video.getAttribute('src') !== REEL_VIDEO_SRC) {
    video.setAttribute('src', REEL_VIDEO_SRC);
    video.load();
  }

  video.muted = false;
  video.defaultMuted = false;
  video.volume = 1;
  try {
    video.currentTime = 0;
  } catch (_) {}

  modal.hidden = false;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  const closeBtn = modal.querySelector('.video-modal-close');
  if (closeBtn) closeBtn.focus();

  const startPlayback = () => {
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  };

  if (video.readyState >= 3) {
    startPlayback();
  } else {
    video.addEventListener('canplay', startPlayback, { once: true });
  }

  videoModalKeyHandler = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeVideoModal();
      return;
    }
    trapVideoModalFocus(e);
  };
  document.addEventListener('keydown', videoModalKeyHandler);
}

function closeVideoModal() {
  const modal = document.getElementById('video-modal');
  const video = document.getElementById('video-modal-player');
  if (!modal || !video) return;

  video.pause();
  try {
    video.currentTime = 0;
  } catch (_) {}
  video.removeAttribute('src');
  video.load();

  modal.hidden = true;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  if (videoModalKeyHandler) {
    document.removeEventListener('keydown', videoModalKeyHandler);
    videoModalKeyHandler = null;
  }

  resumeEmbedReel();

  if (videoModalLastFocus && typeof videoModalLastFocus.focus === 'function') {
    videoModalLastFocus.focus();
  }
  videoModalLastFocus = null;
}

function initEmbedReel() {
  const embed = document.getElementById('reel-embed-video');
  if (!embed) return;

  embed.muted = true;
  embed.defaultMuted = true;
  embed.playsInline = true;

  const tryPlay = () => {
    const playPromise = embed.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  };

  if (embed.readyState >= 2) tryPlay();
  else embed.addEventListener('loadeddata', tryPlay, { once: true });
}

function initVideoModal() {
  const btn = document.getElementById('watch-reel-btn');
  const trigger = document.getElementById('watch-reel-trigger');
  const modal = document.getElementById('video-modal');
  if (!modal) return;

  [btn, trigger].forEach((el) => {
    if (el) el.addEventListener('click', openVideoModal);
  });

  document.querySelectorAll('.js-watch-reel').forEach((el) => {
    el.addEventListener('click', openVideoModal);
  });

  modal.querySelectorAll('[data-close-video]').forEach((el) => {
    el.addEventListener('click', closeVideoModal);
  });

  initEmbedReel();
}

/* ── Bootstrap after components load ── */
function initPageInteractions() {
  initHeaderScroll();
  initMobileMenu();
  initNavLinkAnimation();
  initScrollReveal();
  initStatCounters();
  initHeroStats();
  initExpertiseYear();
  initVideoModal();
  initPageProgress();
  initBackToTop();
  initHeroParallax();
  initPartnersMarquee();
}

document.addEventListener('zenora:components-ready', initPageInteractions);
