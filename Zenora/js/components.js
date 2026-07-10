/**
 * Zenora — Reusable Component Loader
 * Injects navbar and footer HTML partials into placeholder elements.
 * Usage: Add <div id="navbar-root"></div> and <div id="footer-root"></div> to any page.
 */

async function loadComponent(url, targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to load ${url}`);
    target.innerHTML = await response.text();
  } catch (error) {
    console.error(`Component load error (${url}):`, error);
  }
}

/**
 * Highlights the active nav link based on data-active-page on <body>.
 */
function setActiveNavLink() {
  const activePage = document.body.dataset.activePage;
  if (!activePage) return;

  document.querySelectorAll('.nav-link').forEach((link) => {
    const isActive = link.dataset.page === activePage;
    link.classList.toggle('text-primary', isActive);
    link.classList.toggle('border-b-2', isActive);
    link.classList.toggle('border-primary', isActive);
    link.classList.toggle('pb-1', isActive);
    link.classList.toggle('text-on-surface-variant', !isActive);
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    const isActive = link.dataset.page === activePage;
    link.classList.toggle('text-primary', isActive);
    link.classList.toggle('border-l-4', isActive);
    link.classList.toggle('border-primary', isActive);
    link.classList.toggle('text-on-surface-variant', !isActive);
  });
}

async function initComponents() {
  await Promise.all([
    loadComponent('components/navbar.html', 'navbar-root'),
    loadComponent('components/footer.html', 'footer-root'),
  ]);
  setActiveNavLink();
  document.dispatchEvent(new CustomEvent('zenora:components-ready'));
}

document.addEventListener('DOMContentLoaded', initComponents);
