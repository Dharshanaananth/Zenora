/**
 * Zenora — Product specifications catalog for detail modal
 */

const PRODUCT_CATALOG = {
  'PKG-COR-001': {
    title: 'Heavy-Duty Corrugated Boxes',
    category: 'Corrugated Boxes',
    image: 'assets/images/product-heavy-duty-corrugated.png',
    summary: 'Double-walled brown corrugated boxes built to FEFCO standards for shipping, storage, and export.',
    specs: [
      { label: 'Material', value: 'Double-wall corrugated board' },
      { label: 'Standard', value: 'FEFCO construction' },
      { label: 'Max Deckle', value: 'Up to 2500mm' },
      { label: 'Wall Type', value: '5-ply / 7-ply options' },
      { label: 'Print', value: 'Brown kraft or single-colour' },
      { label: 'MOQ', value: '500 units' },
      { label: 'Lead Time', value: '5–7 business days' },
    ],
    features: ['FEFCO-standard construction', 'Up to 2500mm deckle size', 'Export-ready durability'],
  },
  'PKG-DPX-002': {
    title: 'Premium Duplex Cartons',
    category: 'Duplex Cartons',
    image: 'assets/images/facility-exterior.png',
    summary: 'Rigid duplex board cartons with excellent printability for retail-ready product presentation.',
    specs: [
      { label: 'Material', value: 'Grey-back / white-back duplex' },
      { label: 'GSM Range', value: '250–400 GSM' },
      { label: 'Finish', value: 'Matte / gloss lamination' },
      { label: 'Structure', value: 'Tuck-end, lock-bottom' },
      { label: 'Print', value: 'Up to 6-colour offset' },
      { label: 'MOQ', value: '1,000 units' },
      { label: 'Lead Time', value: '7–10 business days' },
    ],
    features: ['High-strength duplex board', 'Retail display ready', 'Custom sizes available'],
  },
  'PKG-PRT-003': {
    title: 'Custom Printed Packaging',
    category: 'Printed Packaging',
    image: 'assets/images/digital-printing-machine.png',
    summary: 'Branded printed boxes with spectrophotometer colour matching for consistent brand presentation.',
    specs: [
      { label: 'Print Method', value: 'Flexo / offset printing' },
      { label: 'Colour Control', value: 'Spectrophotometer QC' },
      { label: 'Branding', value: 'Logo, artwork, barcodes' },
      { label: 'Coatings', value: 'UV, aqueous, lamination' },
      { label: 'Board', value: 'Corrugated or duplex' },
      { label: 'MOQ', value: '750 units' },
      { label: 'Lead Time', value: '8–12 business days' },
    ],
    features: ['Full-colour brand printing', 'Spectrophotometer colour control', 'Logo & artwork support'],
  },
  'PKG-FOD-004': {
    title: 'Food-Grade Packaging',
    category: 'Food Packaging',
    image: 'assets/images/adpack-production-unit.png',
    summary: 'Hygienic food-safe packaging with corrugation and buffers to secure bottles without leakage.',
    specs: [
      { label: 'Compliance', value: 'Food-contact safe board' },
      { label: 'Protection', value: 'Corrugation inserts & buffers' },
      { label: 'Application', value: 'Bottles, consumables, FMCG' },
      { label: 'Barrier', value: 'Grease-resistant options' },
      { label: 'Cold Chain', value: 'Compatible designs' },
      { label: 'MOQ', value: '500 units' },
      { label: 'Lead Time', value: '6–9 business days' },
    ],
    features: ['Food-safe materials', 'Leak-proof bottle buffers', 'Cold-chain compatible'],
  },
  'PKG-ECM-005': {
    title: 'E-Commerce Mailer Boxes',
    category: 'E-Commerce Packaging',
    image: 'assets/images/packaging-line-blue.png',
    summary: 'Ship-ready mailer boxes for fast packing, safe transit, and premium unboxing experiences.',
    specs: [
      { label: 'Style', value: 'Self-locking mailer / RSC' },
      { label: 'Assembly', value: 'Quick fold, no tape needed' },
      { label: 'Protection', value: 'B-flute / E-flute corrugation' },
      { label: 'Branding', value: 'Inside / outside print' },
      { label: 'Sizes', value: 'Custom or standard catalog' },
      { label: 'MOQ', value: '300 units' },
      { label: 'Lead Time', value: '4–6 business days' },
    ],
    features: ['Easy fold & assemble', 'Transit-protected design', 'Branded unboxing options'],
  },
  'PKG-CST-006': {
    title: 'Bespoke Custom Packaging',
    category: 'Custom Packaging',
    image: 'assets/images/nagpal-nataraja-machine.png',
    summary: 'Fully tailored packaging — custom sizes, buffers, and branding for exact product requirements.',
    specs: [
      { label: 'Design', value: 'End-to-end structural design' },
      { label: 'Buffers', value: 'Custom corrugation inserts' },
      { label: 'Sizing', value: 'Tailor-made dimensions' },
      { label: 'Prototyping', value: 'Sample runs available' },
      { label: 'Industries', value: 'All sectors supported' },
      { label: 'MOQ', value: 'Project-based' },
      { label: 'Lead Time', value: '10–14 business days' },
    ],
    features: ['Tailor-made dimensions', 'Custom corrugation & buffers', 'End-to-end design support'],
  },
};

function renderProductModal(product) {
  const modal = document.getElementById('product-detail-modal');
  if (!modal || !product) return;

  const titleEl = modal.querySelector('[data-modal-title]');
  const categoryEl = modal.querySelector('[data-modal-category]');
  const summaryEl = modal.querySelector('[data-modal-summary]');
  const imageEl = modal.querySelector('[data-modal-image]');
  const specsEl = modal.querySelector('[data-modal-specs]');
  const featuresEl = modal.querySelector('[data-modal-features]');

  if (titleEl) titleEl.textContent = product.title;
  if (categoryEl) categoryEl.textContent = product.category;
  if (summaryEl) summaryEl.textContent = product.summary;
  if (imageEl) {
    imageEl.src = product.image;
    imageEl.alt = product.title;
  }

  if (specsEl) {
    specsEl.innerHTML = product.specs
      .map(
        (s) =>
          `<div class="flex justify-between gap-4 py-2 border-b border-outline-variant/40 text-sm"><span class="text-on-surface-variant">${s.label}</span><span class="font-data-mono text-on-background text-right">${s.value}</span></div>`
      )
      .join('');
  }

  if (featuresEl) {
    featuresEl.innerHTML = product.features
      .map(
        (f) =>
          `<li class="flex items-start gap-2 text-sm text-on-surface-variant"><span class="material-symbols-outlined text-primary-container text-base shrink-0" aria-hidden="true">check_circle</span>${f}</li>`
      )
      .join('');
  }

  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  const modal = document.getElementById('product-detail-modal');
  if (!modal) return;
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function initProductDetailModal() {
  const modal = document.getElementById('product-detail-modal');
  if (!modal) return;

  document.querySelectorAll('.product-details-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card');
      const sku = card?.dataset.sku;
      const product = sku ? PRODUCT_CATALOG[sku] : null;
      if (product) renderProductModal(product);
    });
  });

  modal.querySelectorAll('[data-close-product-modal]').forEach((el) => {
    el.addEventListener('click', closeProductModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeProductModal();
  });
}
