/**
 * Zenora Products Page — Category filter, search & breadcrumbs
 */

const CATEGORY_LABELS = {
  all: null,
  corrugated: 'Corrugated Boxes',
  duplex: 'Duplex Cartons',
  printed: 'Printed Packaging',
  food: 'Food Packaging',
  ecommerce: 'E-Commerce Packaging',
  custom: 'Custom Packaging',
};

function updateBreadcrumb(category) {
  const categoryEl = document.getElementById('breadcrumb-category');
  const separatorEl = document.getElementById('breadcrumb-category-sep');
  const productsEl = document.getElementById('breadcrumb-products');
  if (!categoryEl || !separatorEl || !productsEl) return;

  const label = CATEGORY_LABELS[category];
  if (!label) {
    categoryEl.textContent = '';
    categoryEl.classList.add('hidden');
    separatorEl.classList.add('hidden');
    categoryEl.removeAttribute('aria-current');
    productsEl.innerHTML = '<span class="text-on-surface" aria-current="page">Packaging Solutions</span>';
    return;
  }

  productsEl.innerHTML = '<a href="products.html" class="hover:text-primary transition-colors">Packaging Solutions</a>';
  categoryEl.textContent = label;
  categoryEl.classList.remove('hidden');
  separatorEl.classList.remove('hidden');
  categoryEl.setAttribute('aria-current', 'page');
}

function initProductFilters() {
  const searchInput = document.getElementById('product-search');
  const filterButtons = document.querySelectorAll('.category-btn');
  const cards = document.querySelectorAll('.product-card');
  const countEl = document.getElementById('product-count');

  if (!cards.length) return;

  let activeCategory = 'all';

  const updateCount = () => {
    if (!countEl) return;
    const visible = [...cards].filter((c) => !c.classList.contains('is-hidden'));
    const total = cards.length;
    countEl.textContent =
      visible.length === total
        ? `Showing ${total} packaging solutions`
        : `Showing ${visible.length} of ${total} packaging solutions`;
  };

  const applyFilters = () => {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

    cards.forEach((card) => {
      const matchesCategory = activeCategory === 'all' || card.classList.contains(activeCategory);
      const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
      const desc = card.querySelector('p')?.textContent.toLowerCase() || '';
      const features = card.querySelector('.product-features')?.textContent.toLowerCase() || '';
      const badge = card.querySelector('.product-category-badge')?.textContent.toLowerCase() || '';
      const matchesSearch =
        !query || title.includes(query) || desc.includes(query) || features.includes(query) || badge.includes(query);

      if (matchesCategory && matchesSearch) {
        card.classList.remove('is-hidden');
        card.style.display = 'flex';
        requestAnimationFrame(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        });
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(10px)';
        setTimeout(() => {
          card.classList.add('is-hidden');
        }, 250);
      }
    });

    updateBreadcrumb(activeCategory);
    updateCount();
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active-filter'));
      btn.classList.add('active-filter');
      activeCategory = btn.dataset.category || 'all';
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 60 * index);
  });

  updateBreadcrumb(activeCategory);
  updateCount();
}

function initProductsPage() {
  initProductFilters();
  if (typeof initProductDetailModal === 'function') initProductDetailModal();
}

document.addEventListener('zenora:components-ready', initProductsPage);
