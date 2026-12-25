const CART_STORAGE_KEY = 'cw_bs_cart_v1';
const CART_EVENT = 'cw-bs-cart-updated';
const CART_OPEN_EVENT = 'cw-bs-cart-open';

const FALLBACK_PRODUCTS = [
  {
    slug: 'sac-cuir-ngor',
    data: {
      title: 'Sac cabas en cuir Ngor',
      price: 38000,
      compare_at_price: 45000,
      category: 'maroquinerie',
      badge: 'Best-seller',
      in_stock: true,
      featured: true,
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
      summary: 'Cuir pleine fleur tanné artisanalement avec doublure en coton tissé et poche intérieure zippée.',
      description: 'Façonné à la main dans notre atelier dakarois, le sac cabas Ngor allie robustesse et élégance quotidienne. Sa bandoulière réglable et ses finitions en laiton brossé en font un compagnon durable du bureau au week-end.',
      variants: ['Noir ébène', 'Cognac', 'Sable'],
    },
  },
  {
    slug: 'chemise-lin-goree',
    data: {
      title: 'Chemise en lin Gorée',
      price: 24000,
      compare_at_price: 0,
      category: 'mode',
      badge: 'Nouveau',
      in_stock: true,
      featured: true,
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80',
      summary: 'Coupe fluide en lin naturel respirant, idéale pour le climat côtier et les soirées décontractées.',
      description: 'Tissée dans un lin léger de haute qualité, la chemise Gorée offre un tombé impeccable et une sensation de fraîcheur tout au long de la journée. Col mao discret et boutons en nacre naturelle.',
      variants: ['S', 'M', 'L', 'XL'],
    },
  },
  {
    slug: 'sandales-cuir-saly',
    data: {
      title: 'Sandales cuir Saly',
      price: 18500,
      compare_at_price: 22000,
      category: 'accessoires',
      badge: '-16%',
      in_stock: true,
      featured: true,
      image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=80',
      summary: 'Sandales minimalistes à semelle ergonomique en cuir souple cousu main.',
      description: 'Conçues pour le confort durable, les sandales Saly associent brides croisées ajustables et semelle rembourrée. Disponibles du 37 au 44.',
      variants: ['38', '39', '40', '41', '42'],
    },
  },
  {
    slug: 'panier-tresse-sine',
    data: {
      title: 'Panier tressé Sine',
      price: 14500,
      compare_at_price: 0,
      category: 'maison',
      badge: 'Artisanal',
      in_stock: true,
      featured: true,
      image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=900&q=80',
      summary: 'Panier décoratif et rangement tressé en fibres naturelles teintées à la main.',
      description: 'Réalisé par une coopérative de tisserandes, ce panier apporte une touche chaleureuse et authentique à votre salon ou chambre. Parfait pour les plaids, livres ou plantes.',
      variants: ['Naturel', 'Noir & Ivoire'],
    },
  },
];

const FALLBACK_TESTIMONIALS = [
  {
    slug: 'aminata-dakar',
    data: {
      author: 'Aminata Diop',
      city: 'Dakar — Mermoz',
      rating: 5,
      quote: 'Commande passée par WhatsApp le matin, livrée dans l’après-midi. Le sac en cuir est encore plus beau en vrai !',
    },
  },
  {
    slug: 'moussa-saly',
    data: {
      author: 'Moussa Ndiaye',
      city: 'Saly Portudal',
      rating: 5,
      quote: 'Très belle coupe pour la chemise en lin. Paiement Wave ultra simple et suivi client irréprochable.',
    },
  },
  {
    slug: 'fatou-saint-louis',
    data: {
      author: 'Fatou Sow',
      city: 'Saint-Louis',
      rating: 5,
      quote: 'Emballage soigné, délais respectés même hors de Dakar. Je recommande les yeux fermés.',
    },
  },
];

const CATEGORY_LABELS = {
  all: 'Tout',
  maroquinerie: 'Maroquinerie',
  mode: 'Mode',
  maison: 'Maison',
  accessoires: 'Accessoires',
};

function safeUrl(raw, fallback = '#') {
  const s = String(raw ?? '').trim();
  if (!s) return fallback;
  if (s.startsWith('/') || s.startsWith('#')) return s;
  try {
    const u = new URL(s);
    if (['https:', 'http:', 'mailto:', 'tel:'].includes(u.protocol)) return u.href;
  } catch {
    // invalid URL
  }
  return fallback;
}

function normalizePhone(raw) {
  return String(raw ?? '').replace(/[^0-9]/g, '');
}

function formatPrice(amount, currencyLabel = 'FCFA') {
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) return `0 ${currencyLabel}`;
  const formatted = Math.round(num)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
  return `${formatted} ${currencyLabel}`;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function svgIcon(paths, size = 20, strokeWidth = 2) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', String(strokeWidth));
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  for (const d of paths) {
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', d);
    svg.appendChild(p);
  }
  return svg;
}

const ICONS = {
  bag: ['M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z', 'M3 6h18', 'M16 10a4 4 0 0 1-8 0'],
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  close: ['M18 6 6 18', 'M6 6l12 12'],
  search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z', 'm21 21-4.3-4.3'],
  arrowRight: ['M5 12h14', 'm12 5 7 7-7 7'],
  truck: ['M10 17h4V5H2v12h3', 'M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5', 'M14 17h1', 'M7.5 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z', 'M17.5 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z'],
  shield: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z', 'm9 12 2 2 4-4'],
  refresh: ['M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8', 'M21 3v5h-5', 'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16', 'M8 16H3v5'],
  message: ['M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z'],
  plus: ['M5 12h14', 'M12 5v14'],
  minus: ['M5 12h14'],
  trash: ['M3 6h18', 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6', 'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2'],
  check: ['M20 6 9 17l-5-5'],
  phone: ['M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'],
  mail: ['M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z', 'm22 6-10 7L2 6'],
  mapPin: ['M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z', 'M12 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'],
};

function readCart() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeCart(items) {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage errors in private mode / sandbox
  }
  window.dispatchEvent(new CustomEvent(CART_EVENT, { detail: { items } }));
}

function addToCart(product, qty = 1, variant = '') {
  const items = readCart();
  const slug = String(product.slug || '');
  const key = `${slug}::${variant}`;
  const existing = items.find((it) => it.key === key);
  if (existing) {
    existing.qty = Math.min(99, Number(existing.qty || 1) + qty);
  } else {
    items.push({
      key,
      slug,
      title: String(product.title || 'Produit'),
      price: Number(product.price || 0),
      image: safeUrl(product.image, ''),
      variant: String(variant || ''),
      qty: Math.max(1, Math.min(99, Number(qty || 1))),
    });
  }
  writeCart(items);
  return items;
}

function updateCartQty(key, delta) {
  const items = readCart()
    .map((it) => (it.key === key ? { ...it, qty: Number(it.qty || 1) + delta } : it))
    .filter((it) => it.qty > 0);
  writeCart(items);
  return items;
}

function removeFromCart(key) {
  const items = readCart().filter((it) => it.key !== key);
  writeCart(items);
  return items;
}

function clearCart() {
  writeCart([]);
}

function cartCount(items = readCart()) {
  return items.reduce((sum, it) => sum + Number(it.qty || 0), 0);
}

function cartSubtotal(items = readCart()) {
  return items.reduce((sum, it) => sum + Number(it.price || 0) * Number(it.qty || 0), 0);
}

function openCartDrawer() {
  window.dispatchEvent(new CustomEvent(CART_OPEN_EVENT));
}

function navTo(ctx, href) {
  const safe = safeUrl(href, '/');
  if (safe.startsWith('/') && typeof ctx?.navigate === 'function') {
    ctx.navigate(safe);
    return;
  }
  if (safe.startsWith('#')) {
    const target = document.getElementById(safe.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      return;
    }
  }
  window.location.assign(safe);
}

function trackGoal(ctx, name, opts) {
  try {
    if (typeof ctx?.trackGoal === 'function') ctx.trackGoal(name, opts);
  } catch {
    // ignore analytics errors
  }
}

function toast(ctx, message) {
  try {
    ctx?.emit?.('toast', { message });
  } catch {
    // ignore
  }
  let holder = document.querySelector('.cw-bs-toast-holder');
  if (!holder) {
    holder = el('div', 'cw-bs-toast-holder');
    holder.setAttribute('aria-live', 'polite');
    document.body.appendChild(holder);
  }
  const t = el('div', 'cw-bs-toast', message);
  holder.appendChild(t);
  window.setTimeout(() => t.classList.add('is-visible'), 10);
  window.setTimeout(() => {
    t.classList.remove('is-visible');
    window.setTimeout(() => t.remove(), 220);
  }, 2600);
}

function buildWhatsAppUrl(phone, text) {
  const clean = normalizePhone(phone);
  if (!clean) return '#';
  return `https://wa.me/${clean}?text=${encodeURIComponent(text)}`;
}

async function fetchProducts(ctx, opts = {}) {
  if (typeof ctx?.collections?.list === 'function') {
    try {
      const res = await ctx.collections.list('products', {
        perPage: opts.perPage || 48,
        sort: opts.sort || 'sort_order',
        ...(opts.filters ? { filters: opts.filters } : {}),
        ...(opts.q ? { q: opts.q } : {}),
      });
      if (Array.isArray(res?.items) && res.items.length > 0) return res.items;
    } catch {
      // fallback below
    }
  }
  return FALLBACK_PRODUCTS;
}

async function fetchProductBySlug(ctx, slug) {
  if (!slug) return FALLBACK_PRODUCTS[0];
  if (typeof ctx?.collections?.get === 'function') {
    try {
      const item = await ctx.collections.get('products', slug);
      if (item && item.data) return item;
    } catch {
      // fallback below
    }
  }
  return FALLBACK_PRODUCTS.find((p) => p.slug === slug) || FALLBACK_PRODUCTS[0];
}

async function fetchTestimonials(ctx) {
  if (typeof ctx?.collections?.list === 'function') {
    try {
      const res = await ctx.collections.list('testimonials', { perPage: 12, sort: 'sort_order' });
      if (Array.isArray(res?.items) && res.items.length > 0) return res.items;
    } catch {
      // fallback below
    }
  }
  return FALLBACK_TESTIMONIALS;
}

const STYLES = `
  .cw-bs-root, .cw-bs-root * { box-sizing: border-box; }
  .cw-bs-root {
    font-family: var(--cw-font-sans, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
    color: var(--cw-text, #0f172a);
    line-height: 1.5;
    container-type: inline-size;
  }
  .cw-bs-container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }
  .cw-bs-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 44px;
    padding: 10px 20px;
    border-radius: var(--cw-radius, 12px);
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    border: 1px solid transparent;
    transition: transform 140ms ease, background 140ms ease, border-color 140ms ease, opacity 140ms ease;
    font-family: inherit;
    line-height: 1.2;
  }
  .cw-bs-btn:active { transform: translateY(1px); }
  .cw-bs-btn:focus-visible { outline: 2px solid var(--cw-primary, #0f766e); outline-offset: 2px; }
  .cw-bs-btn--primary {
    background: var(--cw-primary, #0f766e);
    color: var(--cw-primary-fg, #ffffff);
  }
  .cw-bs-btn--primary:hover { opacity: 0.92; transform: translateY(-1px); }
  .cw-bs-btn--secondary {
    background: var(--cw-bg, #ffffff);
    color: var(--cw-text, #0f172a);
    border-color: var(--cw-border, #e2e8f0);
  }
  .cw-bs-btn--secondary:hover { background: var(--cw-surface, #f8fafc); }
  .cw-bs-btn--whatsapp {
    background: #16a34a;
    color: #ffffff;
  }
  .cw-bs-btn--whatsapp:hover { background: #15803d; transform: translateY(-1px); }
  .cw-bs-btn--ghost {
    background: transparent;
    color: var(--cw-text, #0f172a);
  }
  .cw-bs-btn--ghost:hover { background: var(--cw-surface, #f8fafc); }

  /* Header */
  .cw-bs-header {
    position: sticky;
    top: 0;
    z-index: 50;
    background: color-mix(in srgb, var(--cw-bg, #ffffff) 92%, transparent);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--cw-border, #e2e8f0);
  }
  .cw-bs-header__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    min-height: 68px;
  }
  .cw-bs-brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: var(--cw-text, #0f172a);
    text-decoration: none;
    font-weight: 800;
    font-size: 18px;
    letter-spacing: -0.02em;
    background: none;
    border: 0;
    cursor: pointer;
    padding: 0;
  }
  .cw-bs-brand__mark {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    background: var(--cw-primary, #0f766e);
    color: var(--cw-primary-fg, #ffffff);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 15px;
    font-weight: 800;
    flex-shrink: 0;
  }
  .cw-bs-nav {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .cw-bs-nav__link {
    background: transparent;
    border: 0;
    color: var(--cw-text, #0f172a);
    font-size: 14px;
    font-weight: 500;
    padding: 8px 14px;
    border-radius: 999px;
    cursor: pointer;
    text-decoration: none;
    opacity: 0.85;
    transition: opacity 140ms ease, background 140ms ease;
    font-family: inherit;
  }
  .cw-bs-nav__link:hover, .cw-bs-nav__link.is-active {
    opacity: 1;
    background: var(--cw-surface, #f8fafc);
  }
  .cw-bs-header__actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .cw-bs-cart-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 0 14px;
    border-radius: 999px;
    border: 1px solid var(--cw-border, #e2e8f0);
    background: var(--cw-bg, #ffffff);
    color: var(--cw-text, #0f172a);
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    font-family: inherit;
    transition: background 140ms ease, border-color 140ms ease;
  }
  .cw-bs-cart-btn:hover { background: var(--cw-surface, #f8fafc); }
  .cw-bs-cart-badge {
    min-width: 22px;
    height: 22px;
    padding: 0 6px;
    border-radius: 999px;
    background: var(--cw-primary, #0f766e);
    color: var(--cw-primary-fg, #ffffff);
    font-size: 12px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .cw-bs-menu-toggle {
    display: none;
    width: 44px;
    height: 44px;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    border: 1px solid var(--cw-border, #e2e8f0);
    background: var(--cw-bg, #ffffff);
    color: var(--cw-text, #0f172a);
    cursor: pointer;
  }
  .cw-bs-mobile-nav {
    display: none;
    flex-direction: column;
    gap: 4px;
    padding: 12px 20px 18px;
    border-top: 1px solid var(--cw-border, #e2e8f0);
    background: var(--cw-bg, #ffffff);
  }
  .cw-bs-mobile-nav.is-open { display: flex; }

  /* Hero */
  .cw-bs-hero {
    padding: 56px 0 64px;
    background: var(--cw-bg, #ffffff);
  }
  .cw-bs-hero__grid {
    display: grid;
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    gap: 48px;
    align-items: center;
  }
  .cw-bs-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 12px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--cw-primary, #0f766e) 12%, transparent);
    color: var(--cw-primary, #0f766e);
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 16px;
  }
  .cw-bs-hero__title {
    margin: 0 0 16px;
    font-size: clamp(32px, 4.6vw, 52px);
    font-weight: 800;
    line-height: 1.08;
    letter-spacing: -0.025em;
    color: var(--cw-text, #0f172a);
  }
  .cw-bs-hero__subtitle {
    margin: 0 0 28px;
    font-size: 16px;
    line-height: 1.6;
    color: color-mix(in srgb, var(--cw-text, #0f172a) 74%, transparent);
    max-width: 56ch;
  }
  .cw-bs-hero__ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 28px;
  }
  .cw-bs-hero__meta {
    display: flex;
    flex-wrap: wrap;
    gap: 18px;
    font-size: 13px;
    font-weight: 500;
    color: color-mix(in srgb, var(--cw-text, #0f172a) 70%, transparent);
  }
  .cw-bs-hero__meta-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .cw-bs-hero__media {
    position: relative;
    border-radius: calc(var(--cw-radius, 12px) + 6px);
    overflow: hidden;
    aspect-ratio: 4 / 4.2;
    background: var(--cw-surface, #f8fafc);
    border: 1px solid var(--cw-border, #e2e8f0);
  }
  .cw-bs-hero__img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .cw-bs-hero__card {
    position: absolute;
    left: 16px;
    right: 16px;
    bottom: 16px;
    padding: 14px 16px;
    border-radius: var(--cw-radius, 12px);
    background: rgba(15, 23, 42, 0.78);
    backdrop-filter: blur(8px);
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .cw-bs-hero__card-title { margin: 0; font-size: 14px; font-weight: 700; }
  .cw-bs-hero__card-sub { margin: 2px 0 0; font-size: 12px; opacity: 0.85; }

  /* Trust features */
  .cw-bs-section { padding: 56px 0; }
  .cw-bs-section--surface { background: var(--cw-surface, #f8fafc); }
  .cw-bs-section__head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
    margin-bottom: 28px;
  }
  .cw-bs-section__title {
    margin: 0;
    font-size: clamp(24px, 3vw, 30px);
    font-weight: 800;
    letter-spacing: -0.02em;
    color: var(--cw-text, #0f172a);
  }
  .cw-bs-section__sub {
    margin: 6px 0 0;
    font-size: 15px;
    color: color-mix(in srgb, var(--cw-text, #0f172a) 70%, transparent);
    max-width: 56ch;
  }
  .cw-bs-trust-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
    gap: 16px;
  }
  .cw-bs-trust-card {
    display: flex;
    gap: 14px;
    align-items: flex-start;
    padding: 18px;
    border-radius: var(--cw-radius, 12px);
    background: var(--cw-bg, #ffffff);
    border: 1px solid var(--cw-border, #e2e8f0);
  }
  .cw-bs-trust-icon {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--cw-primary, #0f766e) 12%, transparent);
    color: var(--cw-primary, #0f766e);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .cw-bs-trust-card h3 { margin: 0 0 4px; font-size: 15px; font-weight: 700; }
  .cw-bs-trust-card p { margin: 0; font-size: 13px; color: color-mix(in srgb, var(--cw-text, #0f172a) 72%, transparent); }

  /* Categories */
  .cw-bs-cat-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr));
    gap: 16px;
  }
  .cw-bs-cat-card {
    position: relative;
    border-radius: var(--cw-radius, 12px);
    overflow: hidden;
    aspect-ratio: 4 / 3;
    border: 1px solid var(--cw-border, #e2e8f0);
    cursor: pointer;
    padding: 0;
    background: #0f172a;
    text-align: left;
    display: block;
    width: 100%;
  }
  .cw-bs-cat-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 240ms ease;
  }
  .cw-bs-cat-card:hover img { transform: scale(1.04); }
  .cw-bs-cat-card__overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(15, 23, 42, 0.78) 0%, rgba(15, 23, 42, 0.1) 60%);
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 18px;
    color: #ffffff;
  }
  .cw-bs-cat-card__title { margin: 0; font-size: 17px; font-weight: 700; }
  .cw-bs-cat-card__count { margin: 2px 0 0; font-size: 12px; opacity: 0.85; }

  /* Filters & Products */
  .cw-bs-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 24px;
  }
  .cw-bs-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .cw-bs-pill {
    min-height: 38px;
    padding: 6px 14px;
    border-radius: 999px;
    border: 1px solid var(--cw-border, #e2e8f0);
    background: var(--cw-bg, #ffffff);
    color: var(--cw-text, #0f172a);
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    font-family: inherit;
    transition: background 140ms ease, color 140ms ease, border-color 140ms ease;
  }
  .cw-bs-pill.is-active {
    background: var(--cw-primary, #0f766e);
    color: var(--cw-primary-fg, #ffffff);
    border-color: var(--cw-primary, #0f766e);
  }
  .cw-bs-controls {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
  }
  .cw-bs-search {
    position: relative;
    display: flex;
    align-items: center;
  }
  .cw-bs-search svg {
    position: absolute;
    left: 12px;
    opacity: 0.5;
    pointer-events: none;
  }
  .cw-bs-input, .cw-bs-select, .cw-bs-textarea {
    min-height: 44px;
    padding: 10px 14px;
    border-radius: var(--cw-radius, 12px);
    border: 1px solid var(--cw-border, #e2e8f0);
    background: var(--cw-bg, #ffffff);
    color: var(--cw-text, #0f172a);
    font-size: 14px;
    font-family: inherit;
    width: 100%;
  }
  .cw-bs-search .cw-bs-input { padding-left: 38px; min-width: 220px; }
  .cw-bs-textarea { min-height: 110px; resize: vertical; }
  .cw-bs-product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(250px, 100%), 1fr));
    gap: 20px;
  }
  .cw-bs-product-card {
    display: flex;
    flex-direction: column;
    border-radius: var(--cw-radius, 12px);
    background: var(--cw-bg, #ffffff);
    border: 1px solid var(--cw-border, #e2e8f0);
    overflow: hidden;
    transition: transform 160ms ease, box-shadow 160ms ease;
  }
  .cw-bs-product-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08);
  }
  .cw-bs-product-media {
    position: relative;
    aspect-ratio: 4 / 4.2;
    background: var(--cw-surface, #f8fafc);
    overflow: hidden;
    cursor: pointer;
    border: 0;
    padding: 0;
    width: 100%;
    display: block;
  }
  .cw-bs-product-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 240ms ease;
  }
  .cw-bs-product-card:hover .cw-bs-product-media img { transform: scale(1.03); }
  .cw-bs-product-badge {
    position: absolute;
    top: 12px;
    left: 12px;
    padding: 4px 10px;
    border-radius: 999px;
    background: var(--cw-bg, #ffffff);
    color: var(--cw-text, #0f172a);
    font-size: 11px;
    font-weight: 700;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.12);
  }
  .cw-bs-product-body {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
  }
  .cw-bs-product-cat {
    font-size: 12px;
    font-weight: 600;
    color: var(--cw-primary, #0f766e);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  .cw-bs-product-title {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
    color: var(--cw-text, #0f172a);
    cursor: pointer;
    background: none;
    border: 0;
    padding: 0;
    text-align: left;
    font-family: inherit;
  }
  .cw-bs-product-title:hover { color: var(--cw-primary, #0f766e); }
  .cw-bs-product-summary {
    margin: 0;
    font-size: 13px;
    color: color-mix(in srgb, var(--cw-text, #0f172a) 70%, transparent);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .cw-bs-price-row {
    display: flex;
    align-items: baseline;
    gap: 8px;
    margin-top: auto;
    padding-top: 6px;
  }
  .cw-bs-price {
    font-size: 16px;
    font-weight: 800;
    color: var(--cw-text, #0f172a);
  }
  .cw-bs-price-compare {
    font-size: 13px;
    text-decoration: line-through;
    color: color-mix(in srgb, var(--cw-text, #0f172a) 50%, transparent);
  }
  .cw-bs-product-actions {
    display: flex;
    gap: 8px;
    margin-top: 8px;
  }
  .cw-bs-product-actions .cw-bs-btn { flex: 1; padding: 10px 12px; font-size: 13px; }
  .cw-bs-empty {
    padding: 48px 24px;
    text-align: center;
    border: 1px dashed var(--cw-border, #e2e8f0);
    border-radius: var(--cw-radius, 12px);
    background: var(--cw-surface, #f8fafc);
  }

  /* Product detail */
  .cw-bs-detail-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 40px;
    align-items: start;
  }
  .cw-bs-detail-media {
    border-radius: calc(var(--cw-radius, 12px) + 4px);
    overflow: hidden;
    background: var(--cw-surface, #f8fafc);
    border: 1px solid var(--cw-border, #e2e8f0);
    aspect-ratio: 4 / 4.2;
  }
  .cw-bs-detail-media img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .cw-bs-breadcrumb {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    margin-bottom: 24px;
    color: color-mix(in srgb, var(--cw-text, #0f172a) 68%, transparent);
  }
  .cw-bs-breadcrumb button {
    background: none;
    border: 0;
    padding: 0;
    color: inherit;
    font: inherit;
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 2px;
  }
  .cw-bs-detail-title {
    margin: 8px 0 12px;
    font-size: clamp(26px, 3.4vw, 36px);
    font-weight: 800;
    line-height: 1.15;
    letter-spacing: -0.02em;
  }
  .cw-bs-detail-price {
    font-size: 26px;
    font-weight: 800;
    color: var(--cw-text, #0f172a);
  }
  .cw-bs-stock {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 600;
    color: #15803d;
    margin: 12px 0 16px;
  }
  .cw-bs-stock.is-out { color: #b91c1c; }
  .cw-bs-variants { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0 20px; }
  .cw-bs-qty {
    display: inline-flex;
    align-items: center;
    border: 1px solid var(--cw-border, #e2e8f0);
    border-radius: var(--cw-radius, 12px);
    overflow: hidden;
    background: var(--cw-bg, #ffffff);
  }
  .cw-bs-qty button {
    width: 40px;
    height: 44px;
    border: 0;
    background: transparent;
    color: var(--cw-text, #0f172a);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .cw-bs-qty span { min-width: 34px; text-align: center; font-weight: 700; font-size: 14px; }
  .cw-bs-detail-ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 16px 0 24px;
  }
  .cw-bs-reassure {
    padding: 16px;
    border-radius: var(--cw-radius, 12px);
    background: var(--cw-surface, #f8fafc);
    border: 1px solid var(--cw-border, #e2e8f0);
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-size: 13px;
  }
  .cw-bs-reassure-row { display: flex; align-items: center; gap: 10px; }

  /* Promo Banner */
  .cw-bs-promo {
    border-radius: calc(var(--cw-radius, 12px) + 6px);
    overflow: hidden;
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    background: var(--cw-primary, #0f766e);
    color: var(--cw-primary-fg, #ffffff);
  }
  .cw-bs-promo__body {
    padding: 48px 40px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 14px;
  }
  .cw-bs-promo__badge {
    padding: 4px 12px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.2);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  .cw-bs-promo__title {
    margin: 0;
    font-size: clamp(24px, 3vw, 34px);
    font-weight: 800;
    line-height: 1.15;
  }
  .cw-bs-promo__text { margin: 0; font-size: 15px; opacity: 0.92; max-width: 48ch; }
  .cw-bs-promo__media { min-height: 260px; }
  .cw-bs-promo__media img { width: 100%; height: 100%; object-fit: cover; display: block; }

  /* Testimonials */
  .cw-bs-review-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
    gap: 20px;
  }
  .cw-bs-review-card {
    padding: 24px;
    border-radius: var(--cw-radius, 12px);
    background: var(--cw-bg, #ffffff);
    border: 1px solid var(--cw-border, #e2e8f0);
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .cw-bs-stars { color: #f59e0b; font-size: 15px; letter-spacing: 2px; }
  .cw-bs-review-quote { margin: 0; font-size: 15px; line-height: 1.55; }
  .cw-bs-review-author { margin-top: auto; }
  .cw-bs-review-author strong { display: block; font-size: 14px; }
  .cw-bs-review-author span { font-size: 12px; color: color-mix(in srgb, var(--cw-text, #0f172a) 64%, transparent); }

  /* Contact & Cart Form */
  .cw-bs-contact-grid, .cw-bs-cart-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
    gap: 32px;
    align-items: start;
  }
  .cw-bs-card {
    padding: 24px;
    border-radius: var(--cw-radius, 12px);
    background: var(--cw-bg, #ffffff);
    border: 1px solid var(--cw-border, #e2e8f0);
  }
  .cw-bs-field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
  .cw-bs-label { font-size: 13px; font-weight: 600; color: var(--cw-text, #0f172a); }
  .cw-bs-status {
    margin-top: 12px;
    padding: 10px 14px;
    border-radius: var(--cw-radius, 12px);
    font-size: 13px;
    font-weight: 500;
  }
  .cw-bs-status.is-ok { background: #dcfce7; color: #166534; }
  .cw-bs-status.is-err { background: #fee2e2; color: #991b1b; }

  /* Cart Drawer */
  .cw-bs-drawer-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.45);
    z-index: 950;
    opacity: 0;
    pointer-events: none;
    transition: opacity 180ms ease;
  }
  .cw-bs-drawer-backdrop.is-open { opacity: 1; pointer-events: auto; }
  .cw-bs-drawer {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(440px, 100vw);
    background: var(--cw-bg, #ffffff);
    color: var(--cw-text, #0f172a);
    z-index: 960;
    display: flex;
    flex-direction: column;
    transform: translateX(100%);
    transition: transform 220ms ease;
    box-shadow: -12px 0 36px rgba(15, 23, 42, 0.16);
  }
  .cw-bs-drawer.is-open { transform: translateX(0); }
  .cw-bs-drawer__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 20px;
    border-bottom: 1px solid var(--cw-border, #e2e8f0);
  }
  .cw-bs-drawer__head h2 { margin: 0; font-size: 18px; font-weight: 800; }
  .cw-bs-drawer__body { flex: 1; overflow-y: auto; padding: 18px 20px; }
  .cw-bs-drawer__foot {
    padding: 18px 20px;
    border-top: 1px solid var(--cw-border, #e2e8f0);
    background: var(--cw-surface, #f8fafc);
  }
  .cw-bs-cart-item {
    display: flex;
    gap: 12px;
    padding: 12px 0;
    border-bottom: 1px solid var(--cw-border, #e2e8f0);
  }
  .cw-bs-cart-item img {
    width: 68px;
    height: 68px;
    border-radius: 10px;
    object-fit: cover;
    background: var(--cw-surface, #f8fafc);
    flex-shrink: 0;
  }
  .cw-bs-cart-item__info { flex: 1; min-width: 0; }
  .cw-bs-cart-item__title { margin: 0; font-size: 14px; font-weight: 700; }
  .cw-bs-cart-item__var { margin: 2px 0 6px; font-size: 12px; opacity: 0.7; }
  .cw-bs-cart-item__row { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
  .cw-bs-subtotal {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 16px;
    font-weight: 800;
    margin-bottom: 12px;
  }

  /* Footer */
  .cw-bs-footer {
    background: #0f172a;
    color: #e2e8f0;
    padding: 56px 0 28px;
    margin-top: 40px;
  }
  .cw-bs-footer__grid {
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) repeat(3, minmax(0, 1fr));
    gap: 32px;
    margin-bottom: 36px;
  }
  .cw-bs-footer h3 { margin: 0 0 12px; font-size: 14px; font-weight: 700; color: #ffffff; text-transform: uppercase; letter-spacing: 0.04em; }
  .cw-bs-footer p { margin: 0; font-size: 14px; color: #cbd5e1; line-height: 1.6; max-width: 34ch; }
  .cw-bs-footer__links { display: flex; flex-direction: column; gap: 8px; }
  .cw-bs-footer__link {
    background: none;
    border: 0;
    padding: 0;
    color: #cbd5e1;
    font-size: 14px;
    text-align: left;
    cursor: pointer;
    text-decoration: none;
    font-family: inherit;
  }
  .cw-bs-footer__link:hover { color: #ffffff; }
  .cw-bs-footer__bottom {
    padding-top: 20px;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    font-size: 13px;
    color: #94a3b8;
  }
  .cw-bs-pay-badges { display: flex; flex-wrap: wrap; gap: 8px; }
  .cw-bs-pay-badge {
    padding: 4px 10px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.08);
    color: #f8fafc;
    font-size: 12px;
    font-weight: 600;
  }

  /* Toast */
  .cw-bs-toast-holder {
    position: fixed;
    left: 50%;
    bottom: 24px;
    transform: translateX(-50%);
    z-index: 1200;
    display: flex;
    flex-direction: column;
    gap: 8px;
    pointer-events: none;
  }
  .cw-bs-toast {
    padding: 12px 18px;
    border-radius: 999px;
    background: #0f172a;
    color: #ffffff;
    font-size: 13px;
    font-weight: 600;
    font-family: var(--cw-font-sans, system-ui, -apple-system, sans-serif);
    opacity: 0;
    transform: translateY(8px);
    transition: opacity 180ms ease, transform 180ms ease;
    box-shadow: 0 10px 24px rgba(15, 23, 42, 0.25);
  }
  .cw-bs-toast.is-visible { opacity: 1; transform: translateY(0); }

  @container (max-width: 768px) {
    .cw-bs-nav { display: none; }
    .cw-bs-menu-toggle { display: inline-flex; }
    .cw-bs-hero { padding: 36px 0 44px; }
    .cw-bs-hero__grid, .cw-bs-detail-grid, .cw-bs-promo, .cw-bs-contact-grid, .cw-bs-cart-layout {
      grid-template-columns: minmax(0, 1fr);
      gap: 24px;
    }
    .cw-bs-promo__body { padding: 32px 24px; }
    .cw-bs-footer__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 768px) {
    .cw-bs-nav { display: none; }
    .cw-bs-menu-toggle { display: inline-flex; }
    .cw-bs-hero { padding: 36px 0 44px; }
    .cw-bs-hero__grid, .cw-bs-detail-grid, .cw-bs-promo, .cw-bs-contact-grid, .cw-bs-cart-layout {
      grid-template-columns: minmax(0, 1fr);
      gap: 24px;
    }
    .cw-bs-promo__body { padding: 32px 24px; }
    .cw-bs-footer__grid { grid-template-columns: minmax(0, 1fr); gap: 24px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .cw-bs-root *, .cw-bs-drawer, .cw-bs-toast { transition: none !important; }
  }
`;

export default {
  manifestVersion: 1,
  id: 'community/boutique-senegal-ui',
  name: 'Boutique Moderne UI',
  description: 'Suite complète de composants e-commerce responsive (catalogue, fiche produit, panier & commande WhatsApp).',
  version: '1.0.0',
  styles: STYLES,
  capabilities: {
    state: { read: [], write: [] },
    actions: { emit: ['navigate', 'toast', 'track_goal'] },
    network: { allowedHosts: [] },
  },
  components: {
    PageShell: {
      runtime: 'native-esm',
      label: 'Conteneur de page',
      description: 'Conteneur racine pleine largeur avec slot content pour empiler les sections de la boutique.',
      category: 'UI',
      slots: ['content'],
      props: [
        { name: 'maxWidth', label: 'Largeur max', type: 'string', default: '100%' },
      ],
      mount(rootEl) {
        const wrap = el('div', 'cw-bs-root');
        wrap.style.minHeight = '100vh';
        wrap.style.display = 'flex';
        wrap.style.flexDirection = 'column';
        wrap.style.background = 'var(--cw-bg, #ffffff)';
        wrap.style.color = 'var(--cw-text, #0f172a)';
        const slotEl = el('div');
        slotEl.setAttribute('data-cicaw-slot', 'content');
        slotEl.style.flex = '1';
        slotEl.style.display = 'flex';
        slotEl.style.flexDirection = 'column';
        wrap.appendChild(slotEl);
        rootEl.replaceChildren(wrap);
        return { update() {}, destroy() {} };
      },
    },

    ShopHeader: {
      runtime: 'native-esm',
      label: 'En-tête Boutique',
      description: 'Barre de navigation responsive avec logo, liens multi-pages et bouton panier synchronisé.',
      category: 'Commerce',
      styleParts: ['brand', 'cartButton'],
      props: [
        { name: 'brandName', label: 'Nom de la boutique', type: 'string', default: 'Keur Artisan' },
        { name: 'cartLabel', label: 'Libellé panier', type: 'string', default: 'Panier' },
      ],
      events: ['navigate', 'toast'],
      mount(rootEl, ctx) {
        let latestCtx = ctx;
        const wrap = el('div', 'cw-bs-root');
        const header = el('header', 'cw-bs-header');
        const inner = el('div', 'cw-bs-container cw-bs-header__inner');

        const brandBtn = el('button', 'cw-bs-brand');
        brandBtn.type = 'button';
        brandBtn.setAttribute('data-cicaw-part', 'brand');
        const mark = el('span', 'cw-bs-brand__mark', 'K');
        const brandText = el('span', '', '');
        brandBtn.append(mark, brandText);
        const onBrand = () => navTo(latestCtx, '/');
        brandBtn.addEventListener('click', onBrand);

        const links = [
          { label: 'Accueil', href: '/' },
          { label: 'Catalogue', href: '/catalogue' },
          { label: 'À propos', href: '/a-propos' },
          { label: 'Contact', href: '/contact' },
        ];
        const nav = el('nav', 'cw-bs-nav');
        nav.setAttribute('aria-label', 'Navigation principale');
        const mobileNav = el('nav', 'cw-bs-mobile-nav');
        mobileNav.setAttribute('aria-label', 'Navigation mobile');
        const desktopBtns = [];
        const mobileBtns = [];
        const onLink = (href) => {
          mobileNav.classList.remove('is-open');
          menuToggle.setAttribute('aria-expanded', 'false');
          navTo(latestCtx, href);
        };
        for (const l of links) {
          const b = el('button', 'cw-bs-nav__link', l.label);
          b.type = 'button';
          b.addEventListener('click', () => onLink(l.href));
          nav.appendChild(b);
          desktopBtns.push({ btn: b, href: l.href });

          const mb = el('button', 'cw-bs-nav__link', l.label);
          mb.type = 'button';
          mb.addEventListener('click', () => onLink(l.href));
          mobileNav.appendChild(mb);
          mobileBtns.push({ btn: mb, href: l.href });
        }

        const actions = el('div', 'cw-bs-header__actions');
        const cartBtn = el('button', 'cw-bs-cart-btn');
        cartBtn.type = 'button';
        cartBtn.setAttribute('data-cicaw-part', 'cartButton');
        const cartText = el('span', '', 'Panier');
        const badge = el('span', 'cw-bs-cart-badge', '0');
        cartBtn.append(svgIcon(ICONS.bag, 18), cartText, badge);
        const onCart = () => openCartDrawer();
        cartBtn.addEventListener('click', onCart);

        const menuToggle = el('button', 'cw-bs-menu-toggle');
        menuToggle.type = 'button';
        menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.appendChild(svgIcon(ICONS.menu, 20));
        const onToggle = () => {
          const open = mobileNav.classList.toggle('is-open');
          menuToggle.setAttribute('aria-expanded', String(open));
        };
        menuToggle.addEventListener('click', onToggle);

        actions.append(cartBtn, menuToggle);
        inner.append(brandBtn, nav, actions);
        header.append(inner, mobileNav);
        wrap.appendChild(header);
        rootEl.replaceChildren(wrap);

        const updateBadge = () => {
          const count = cartCount();
          badge.textContent = String(count);
          cartBtn.setAttribute('aria-label', `Ouvrir le panier (${count} article${count > 1 ? 's' : ''})`);
        };
        window.addEventListener(CART_EVENT, updateBadge);
        window.addEventListener('storage', updateBadge);

        const sync = (nextCtx) => {
          latestCtx = nextCtx;
          const p = nextCtx?.props || {};
          const brand = String(p.brandName || 'Keur Artisan');
          brandText.textContent = brand;
          mark.textContent = brand.trim().charAt(0).toUpperCase() || 'K';
          cartText.textContent = String(p.cartLabel || 'Panier');
          const pathname = String(nextCtx?.location?.pathname || '/');
          for (const item of [...desktopBtns, ...mobileBtns]) {
            const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            item.btn.classList.toggle('is-active', active);
          }
          updateBadge();
        };
        sync(ctx);

        return {
          update: sync,
          destroy() {
            brandBtn.removeEventListener('click', onBrand);
            cartBtn.removeEventListener('click', onCart);
            menuToggle.removeEventListener('click', onToggle);
            window.removeEventListener(CART_EVENT, updateBadge);
            window.removeEventListener('storage', updateBadge);
          },
        };
      },
    },

    HeroBanner: {
      runtime: 'native-esm',
      label: 'Hero Boutique',
      description: 'Bannière principale avec titre impactant, boutons d’action, visuel produit et indicateurs de confiance.',
      category: 'Marketing',
      slots: ['extra'],
      styleParts: ['title', 'cta'],
      props: [
        { name: 'eyebrow', label: 'Badge supérieur', type: 'string', default: 'Nouvelle collection • Dakar' },
        { name: 'title', label: 'Titre principal', type: 'string', default: 'Des créations pensées pour durer.' },
        { name: 'subtitle', label: 'Sous-titre', type: 'string', default: 'Mode, maroquinerie et objets maison sélectionnés avec soin. Livraison rapide à Dakar et dans tout le Sénégal.' },
        { name: 'primaryLabel', label: 'CTA principal', type: 'string', default: 'Découvrir le catalogue' },
        { name: 'primaryHref', label: 'Lien CTA principal', type: 'string', default: '/catalogue' },
        { name: 'secondaryLabel', label: 'CTA secondaire', type: 'string', default: 'Voir les best-sellers' },
        { name: 'secondaryHref', label: 'Lien CTA secondaire', type: 'string', default: '#featured' },
        { name: 'imageUrl', label: 'Image Hero (HTTPS)', type: 'string', default: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1100&q=80' },
        { name: 'cardTitle', label: 'Titre carte image', type: 'string', default: 'Livraison express 24h' },
        { name: 'cardSub', label: 'Sous-titre carte image', type: 'string', default: 'Wave • Orange Money • Paiement à la livraison' },
      ],
      events: ['navigate'],
      mount(rootEl, ctx) {
        let latestCtx = ctx;
        const wrap = el('div', 'cw-bs-root');
        const section = el('section', 'cw-bs-hero');
        const container = el('div', 'cw-bs-container');
        const grid = el('div', 'cw-bs-hero__grid');

        const left = el('div');
        const eyebrow = el('span', 'cw-bs-eyebrow');
        const h1 = el('h1', 'cw-bs-hero__title');
        h1.setAttribute('data-cicaw-part', 'title');
        const sub = el('p', 'cw-bs-hero__subtitle');
        const ctas = el('div', 'cw-bs-hero__ctas');
        const btnPrimary = el('button', 'cw-bs-btn cw-bs-btn--primary');
        btnPrimary.type = 'button';
        btnPrimary.setAttribute('data-cicaw-part', 'cta');
        const btnPrimaryText = el('span');
        btnPrimary.append(btnPrimaryText, svgIcon(ICONS.arrowRight, 16));
        const btnSecondary = el('button', 'cw-bs-btn cw-bs-btn--secondary');
        btnSecondary.type = 'button';

        const onPrimary = () => navTo(latestCtx, latestCtx?.props?.primaryHref || '/catalogue');
        const onSecondary = () => navTo(latestCtx, latestCtx?.props?.secondaryHref || '#featured');
        btnPrimary.addEventListener('click', onPrimary);
        btnSecondary.addEventListener('click', onSecondary);

        ctas.append(btnPrimary, btnSecondary);

        const meta = el('div', 'cw-bs-hero__meta');
        for (const txt of ['Paiement Wave & OM', 'Retours sous 7 jours', 'Support WhatsApp 7j/7']) {
          const item = el('span', 'cw-bs-hero__meta-item');
          item.append(svgIcon(ICONS.check, 15), document.createTextNode(txt));
          meta.appendChild(item);
        }

        const slotEl = el('div');
        slotEl.setAttribute('data-cicaw-slot', 'extra');
        left.append(eyebrow, h1, sub, ctas, meta, slotEl);

        const media = el('div', 'cw-bs-hero__media');
        const img = el('img', 'cw-bs-hero__img');
        img.loading = 'eager';
        const overlayCard = el('div', 'cw-bs-hero__card');
        const cardTextWrap = el('div');
        const cardTitle = el('p', 'cw-bs-hero__card-title');
        const cardSub = el('p', 'cw-bs-hero__card-sub');
        cardTextWrap.append(cardTitle, cardSub);
        overlayCard.append(cardTextWrap, svgIcon(ICONS.truck, 22));
        media.append(img, overlayCard);

        grid.append(left, media);
        container.appendChild(grid);
        section.appendChild(container);
        wrap.appendChild(section);
        rootEl.replaceChildren(wrap);

        const sync = (nextCtx) => {
          latestCtx = nextCtx;
          const p = nextCtx?.props || {};
          eyebrow.textContent = String(p.eyebrow || 'Nouvelle collection • Dakar');
          h1.textContent = String(p.title || 'Des créations pensées pour durer.');
          sub.textContent = String(p.subtitle || '');
          btnPrimaryText.textContent = String(p.primaryLabel || 'Découvrir le catalogue');
          btnSecondary.textContent = String(p.secondaryLabel || 'Voir les best-sellers');
          img.src = safeUrl(p.imageUrl, 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1100&q=80');
          img.alt = String(p.title || 'Collection boutique');
          cardTitle.textContent = String(p.cardTitle || 'Livraison express 24h');
          cardSub.textContent = String(p.cardSub || 'Wave • Orange Money • Paiement à la livraison');
        };
        sync(ctx);

        return {
          update: sync,
          destroy() {
            btnPrimary.removeEventListener('click', onPrimary);
            btnSecondary.removeEventListener('click', onSecondary);
          },
        };
      },
    },

    TrustFeatures: {
      runtime: 'native-esm',
      label: 'Points de Réassurance',
      description: 'Bandeau de 4 avantages clés (livraison, paiement mobile, qualité, support WhatsApp).',
      category: 'Marketing',
      props: [],
      mount(rootEl) {
        const wrap = el('div', 'cw-bs-root');
        const section = el('section', 'cw-bs-section cw-bs-section--surface');
        section.style.padding = '32px 0';
        const container = el('div', 'cw-bs-container');
        const grid = el('div', 'cw-bs-trust-grid');
        const items = [
          { icon: ICONS.truck, title: 'Livraison 24h', desc: 'Express à Dakar et 48–72h en régions.' },
          { icon: ICONS.shield, title: 'Paiement flexible', desc: 'Wave, Orange Money ou à la livraison.' },
          { icon: ICONS.refresh, title: 'Échange facile', desc: 'Retour ou échange gratuit sous 7 jours.' },
          { icon: ICONS.message, title: 'Support WhatsApp', desc: 'Conseils et suivi rapide avec notre équipe.' },
        ];
        for (const it of items) {
          const card = el('article', 'cw-bs-trust-card');
          const iconBox = el('div', 'cw-bs-trust-icon');
          iconBox.appendChild(svgIcon(it.icon, 20));
          const body = el('div');
          body.append(el('h3', '', it.title), el('p', '', it.desc));
          card.append(iconBox, body);
          grid.appendChild(card);
        }
        container.appendChild(grid);
        section.appendChild(container);
        wrap.appendChild(section);
        rootEl.replaceChildren(wrap);
        return { update() {}, destroy() {} };
      },
    },

    CategoryStrip: {
      runtime: 'native-esm',
      label: 'Grille Catégories',
      description: 'Cartes visuelles permettant de filtrer le catalogue par catégorie.',
      category: 'Commerce',
      props: [
        { name: 'title', label: 'Titre section', type: 'string', default: 'Explorez par univers' },
      ],
      events: ['navigate'],
      mount(rootEl, ctx) {
        let latestCtx = ctx;
        const wrap = el('div', 'cw-bs-root');
        const section = el('section', 'cw-bs-section');
        const container = el('div', 'cw-bs-container');
        const head = el('div', 'cw-bs-section__head');
        const title = el('h2', 'cw-bs-section__title');
        const moreBtn = el('button', 'cw-bs-btn cw-bs-btn--ghost', 'Tout voir →');
        moreBtn.type = 'button';
        const onMore = () => navTo(latestCtx, '/catalogue');
        moreBtn.addEventListener('click', onMore);
        head.append(title, moreBtn);

        const grid = el('div', 'cw-bs-cat-grid');
        const cats = [
          { slug: 'maroquinerie', label: 'Maroquinerie', sub: 'Sacs & portefeuilles', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=80' },
          { slug: 'mode', label: 'Mode', sub: 'Lin, coton & coupes fluides', img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80' },
          { slug: 'accessoires', label: 'Accessoires', sub: 'Sandales, lunettes & bijoux', img: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=700&q=80' },
          { slug: 'maison', label: 'Maison', sub: 'Décoration & vannerie', img: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=700&q=80' },
        ];
        for (const c of cats) {
          const card = el('button', 'cw-bs-cat-card');
          card.type = 'button';
          const img = el('img');
          img.src = c.img;
          img.alt = c.label;
          img.loading = 'lazy';
          const ov = el('div', 'cw-bs-cat-card__overlay');
          ov.append(el('p', 'cw-bs-cat-card__title', c.label), el('p', 'cw-bs-cat-card__count', c.sub));
          card.append(img, ov);
          card.addEventListener('click', () => navTo(latestCtx, `/catalogue?category=${c.slug}`));
          grid.appendChild(card);
        }

        container.append(head, grid);
        section.appendChild(container);
        wrap.appendChild(section);
        rootEl.replaceChildren(wrap);

        const sync = (nextCtx) => {
          latestCtx = nextCtx;
          title.textContent = String(nextCtx?.props?.title || 'Explorez par univers');
        };
        sync(ctx);
        return {
          update: sync,
          destroy() {
            moreBtn.removeEventListener('click', onMore);
          },
        };
      },
    },

    ProductGrid: {
      runtime: 'native-esm',
      label: 'Catalogue Produits',
      description: 'Grille dynamique connectée à la collection products avec recherche, filtres par catégorie, tri et ajout au panier.',
      category: 'Commerce',
      props: [
        { name: 'title', label: 'Titre', type: 'string', default: 'Nos coups de cœur' },
        { name: 'subtitle', label: 'Sous-titre', type: 'string', default: 'Pièces en stock, prêtes à être expédiées.' },
        { name: 'featuredOnly', label: 'Afficher seulement les produits mis en avant', type: 'boolean', default: false },
        { name: 'showFilters', label: 'Afficher recherche & filtres', type: 'boolean', default: true },
        { name: 'currencyLabel', label: 'Devise', type: 'string', default: 'FCFA' },
        { name: 'sectionId', label: 'Ancre HTML (id)', type: 'string', default: 'featured' },
      ],
      events: ['navigate', 'toast', 'track_goal'],
      mount(rootEl, ctx) {
        let latestCtx = ctx;
        let allProducts = [];
        let activeCat = 'all';
        let query = '';
        let sortMode = 'featured';
        let destroyed = false;

        const wrap = el('div', 'cw-bs-root');
        const section = el('section', 'cw-bs-section');
        const container = el('div', 'cw-bs-container');

        const head = el('div', 'cw-bs-section__head');
        const headText = el('div');
        const titleEl = el('h2', 'cw-bs-section__title');
        const subEl = el('p', 'cw-bs-section__sub');
        headText.append(titleEl, subEl);
        const viewAllBtn = el('button', 'cw-bs-btn cw-bs-btn--secondary', 'Voir tout le catalogue');
        viewAllBtn.type = 'button';
        const onViewAll = () => navTo(latestCtx, '/catalogue');
        viewAllBtn.addEventListener('click', onViewAll);
        head.append(headText, viewAllBtn);

        const toolbar = el('div', 'cw-bs-toolbar');
        const pillsWrap = el('div', 'cw-bs-pills');
        const controls = el('div', 'cw-bs-controls');
        const searchBox = el('div', 'cw-bs-search');
        const searchInput = el('input', 'cw-bs-input');
        searchInput.type = 'search';
        searchInput.placeholder = 'Rechercher un produit...';
        searchInput.setAttribute('aria-label', 'Rechercher un produit');
        searchBox.append(svgIcon(ICONS.search, 16), searchInput);

        const sortSelect = el('select', 'cw-bs-select');
        sortSelect.style.width = 'auto';
        sortSelect.setAttribute('aria-label', 'Trier les produits');
        for (const opt of [
          { v: 'featured', l: 'Mis en avant' },
          { v: 'price_asc', l: 'Prix croissant' },
          { v: 'price_desc', l: 'Prix décroissant' },
        ]) {
          const o = el('option', '', opt.l);
          o.value = opt.v;
          sortSelect.appendChild(o);
        }
        controls.append(searchBox, sortSelect);
        toolbar.append(pillsWrap, controls);

        const grid = el('div', 'cw-bs-product-grid');

        container.append(head, toolbar, grid);
        section.appendChild(container);
        wrap.appendChild(section);
        rootEl.replaceChildren(wrap);

        const renderPills = () => {
          const cats = new Set(['all']);
          for (const item of allProducts) {
            const c = String(item?.data?.category || '').trim().toLowerCase();
            if (c) cats.add(c);
          }
          pillsWrap.replaceChildren();
          for (const cat of cats) {
            const b = el('button', 'cw-bs-pill', CATEGORY_LABELS[cat] || cat.charAt(0).toUpperCase() + cat.slice(1));
            b.type = 'button';
            b.classList.toggle('is-active', activeCat === cat);
            b.addEventListener('click', () => {
              activeCat = cat;
              renderPills();
              renderGrid();
            });
            pillsWrap.appendChild(b);
          }
        };

        const renderGrid = () => {
          const p = latestCtx?.props || {};
          const curr = String(p.currencyLabel || 'FCFA');
          const featuredOnly = Boolean(p.featuredOnly);
          let list = allProducts.slice();
          if (featuredOnly) {
            const f = list.filter((it) => it?.data?.featured);
            if (f.length > 0) list = f;
          }
          if (activeCat !== 'all') {
            list = list.filter((it) => String(it?.data?.category || '').toLowerCase() === activeCat);
          }
          const q = query.trim().toLowerCase();
          if (q) {
            list = list.filter((it) => {
              const d = it?.data || {};
              return `${d.title || ''} ${d.summary || ''} ${d.category || ''}`.toLowerCase().includes(q);
            });
          }
          if (sortMode === 'price_asc') list.sort((a, b) => Number(a?.data?.price || 0) - Number(b?.data?.price || 0));
          if (sortMode === 'price_desc') list.sort((a, b) => Number(b?.data?.price || 0) - Number(a?.data?.price || 0));

          grid.replaceChildren();
          if (list.length === 0) {
            const empty = el('div', 'cw-bs-empty');
            empty.style.gridColumn = '1 / -1';
            empty.append(el('h3', '', 'Aucun produit trouvé'), el('p', '', 'Essayez un autre mot-clé ou une autre catégorie.'));
            const resetBtn = el('button', 'cw-bs-btn cw-bs-btn--secondary', 'Réinitialiser les filtres');
            resetBtn.type = 'button';
            resetBtn.addEventListener('click', () => {
              activeCat = 'all';
              query = '';
              searchInput.value = '';
              renderPills();
              renderGrid();
            });
            empty.appendChild(resetBtn);
            grid.appendChild(empty);
            return;
          }

          for (const item of list) {
            const d = item?.data || {};
            const slug = String(item?.slug || '');
            const card = el('article', 'cw-bs-product-card');

            const mediaBtn = el('button', 'cw-bs-product-media');
            mediaBtn.type = 'button';
            const img = el('img');
            img.src = safeUrl(d.image, FALLBACK_PRODUCTS[0].data.image);
            img.alt = String(d.title || 'Produit');
            img.loading = 'lazy';
            mediaBtn.appendChild(img);
            if (d.badge) mediaBtn.appendChild(el('span', 'cw-bs-product-badge', String(d.badge)));
            mediaBtn.addEventListener('click', () => navTo(latestCtx, `/produit/${slug}`));

            const body = el('div', 'cw-bs-product-body');
            const cat = el('span', 'cw-bs-product-cat', CATEGORY_LABELS[String(d.category || '').toLowerCase()] || String(d.category || 'Boutique'));
            const titleBtn = el('button', 'cw-bs-product-title', String(d.title || 'Produit'));
            titleBtn.type = 'button';
            titleBtn.addEventListener('click', () => navTo(latestCtx, `/produit/${slug}`));
            const summary = el('p', 'cw-bs-product-summary', String(d.summary || ''));

            const priceRow = el('div', 'cw-bs-price-row');
            priceRow.appendChild(el('span', 'cw-bs-price', formatPrice(d.price, curr)));
            if (Number(d.compare_at_price || 0) > Number(d.price || 0)) {
              priceRow.appendChild(el('span', 'cw-bs-price-compare', formatPrice(d.compare_at_price, curr)));
            }

            const btns = el('div', 'cw-bs-product-actions');
            const addBtn = el('button', 'cw-bs-btn cw-bs-btn--primary', 'Ajouter');
            addBtn.type = 'button';
            addBtn.addEventListener('click', () => {
              const firstVar = Array.isArray(d.variants) && d.variants.length > 0 ? String(d.variants[0]) : '';
              addToCart({ slug, title: d.title, price: d.price, image: d.image }, 1, firstVar);
              trackGoal(latestCtx, 'add_to_cart', { value: Number(d.price || 0) });
              toast(latestCtx, `${d.title || 'Produit'} ajouté au panier`);
            });
            const seeBtn = el('button', 'cw-bs-btn cw-bs-btn--secondary', 'Détails');
            seeBtn.type = 'button';
            seeBtn.addEventListener('click', () => navTo(latestCtx, `/produit/${slug}`));
            btns.append(addBtn, seeBtn);

            body.append(cat, titleBtn, summary, priceRow, btns);
            card.append(mediaBtn, body);
            grid.appendChild(card);
          }
        };

        const onSearch = () => {
          query = searchInput.value;
          renderGrid();
        };
        const onSort = () => {
          sortMode = sortSelect.value;
          renderGrid();
        };
        searchInput.addEventListener('input', onSearch);
        sortSelect.addEventListener('change', onSort);

        const load = async () => {
          const items = await fetchProducts(latestCtx);
          if (destroyed) return;
          allProducts = items;
          renderPills();
          renderGrid();
        };

        const sync = (nextCtx) => {
          latestCtx = nextCtx;
          const p = nextCtx?.props || {};
          section.id = String(p.sectionId || 'featured');
          titleEl.textContent = String(p.title || 'Nos coups de cœur');
          subEl.textContent = String(p.subtitle || '');
          const showFilters = p.showFilters !== false;
          toolbar.style.display = showFilters ? 'flex' : 'none';
          viewAllBtn.style.display = p.featuredOnly ? 'inline-flex' : 'none';
          const urlCat = String(nextCtx?.params?.category || '').trim().toLowerCase();
          if (urlCat && urlCat !== activeCat) {
            activeCat = urlCat;
          }
          if (allProducts.length > 0) {
            renderPills();
            renderGrid();
          }
        };
        sync(ctx);
        load();

        return {
          update: sync,
          destroy() {
            destroyed = true;
            viewAllBtn.removeEventListener('click', onViewAll);
            searchInput.removeEventListener('input', onSearch);
            sortSelect.removeEventListener('change', onSort);
          },
        };
      },
    },

    ProductDetail: {
      runtime: 'native-esm',
      label: 'Fiche Produit',
      description: 'Page détaillée du produit (:slug) avec choix de variante, quantité, ajout au panier et commande WhatsApp.',
      category: 'Commerce',
      props: [
        { name: 'whatsapp', label: 'Numéro WhatsApp', type: 'string', default: '221770000000' },
        { name: 'currencyLabel', label: 'Devise', type: 'string', default: 'FCFA' },
      ],
      events: ['navigate', 'toast', 'track_goal'],
      mount(rootEl, ctx) {
        let latestCtx = ctx;
        let currentProduct = null;
        let selectedVariant = '';
        let qty = 1;
        let destroyed = false;

        const wrap = el('div', 'cw-bs-root');
        const section = el('section', 'cw-bs-section');
        const container = el('div', 'cw-bs-container');
        const host = el('div');
        container.appendChild(host);
        section.appendChild(container);
        wrap.appendChild(section);
        rootEl.replaceChildren(wrap);

        const render = () => {
          if (!currentProduct) return;
          const d = currentProduct.data || {};
          const slug = String(currentProduct.slug || '');
          const curr = String(latestCtx?.props?.currencyLabel || 'FCFA');
          const waPhone = String(latestCtx?.props?.whatsapp || '221770000000');

          host.replaceChildren();
          const crumb = el('div', 'cw-bs-breadcrumb');
          const homeB = el('button', '', 'Accueil');
          homeB.type = 'button';
          homeB.addEventListener('click', () => navTo(latestCtx, '/'));
          const catB = el('button', '', 'Catalogue');
          catB.type = 'button';
          catB.addEventListener('click', () => navTo(latestCtx, '/catalogue'));
          crumb.append(homeB, el('span', '', '/'), catB, el('span', '', '/'), el('span', '', String(d.title || 'Produit')));

          const grid = el('div', 'cw-bs-detail-grid');
          const media = el('div', 'cw-bs-detail-media');
          const img = el('img');
          img.src = safeUrl(d.image, FALLBACK_PRODUCTS[0].data.image);
          img.alt = String(d.title || 'Produit');
          media.appendChild(img);

          const info = el('div');
          info.appendChild(el('span', 'cw-bs-product-cat', CATEGORY_LABELS[String(d.category || '').toLowerCase()] || String(d.category || 'Boutique')));
          info.appendChild(el('h1', 'cw-bs-detail-title', String(d.title || 'Produit')));

          const priceRow = el('div', 'cw-bs-price-row');
          priceRow.appendChild(el('span', 'cw-bs-detail-price', formatPrice(d.price, curr)));
          if (Number(d.compare_at_price || 0) > Number(d.price || 0)) {
            priceRow.appendChild(el('span', 'cw-bs-price-compare', formatPrice(d.compare_at_price, curr)));
          }
          info.appendChild(priceRow);

          const inStock = d.in_stock !== false;
          const stock = el('div', `cw-bs-stock${inStock ? '' : ' is-out'}`);
          stock.append(svgIcon(ICONS.check, 15), el('span', '', inStock ? 'En stock — prêt à être livré' : 'Momentanément épuisé'));
          info.appendChild(stock);

          info.appendChild(el('p', '', String(d.description || d.summary || '')));

          const variants = Array.isArray(d.variants) ? d.variants.map(String).filter(Boolean) : [];
          if (variants.length > 0) {
            if (!selectedVariant || !variants.includes(selectedVariant)) selectedVariant = variants[0];
            info.appendChild(el('span', 'cw-bs-label', 'Option / Taille'));
            const vWrap = el('div', 'cw-bs-variants');
            for (const v of variants) {
              const vb = el('button', 'cw-bs-pill', v);
              vb.type = 'button';
              vb.classList.toggle('is-active', selectedVariant === v);
              vb.addEventListener('click', () => {
                selectedVariant = v;
                render();
              });
              vWrap.appendChild(vb);
            }
            info.appendChild(vWrap);
          }

          const qtyRow = el('div');
          qtyRow.style.display = 'flex';
          qtyRow.style.alignItems = 'center';
          qtyRow.style.gap = '12px';
          qtyRow.appendChild(el('span', 'cw-bs-label', 'Quantité'));
          const stepper = el('div', 'cw-bs-qty');
          const minusB = el('button', '', '');
          minusB.type = 'button';
          minusB.setAttribute('aria-label', 'Diminuer la quantité');
          minusB.appendChild(svgIcon(ICONS.minus, 16));
          minusB.addEventListener('click', () => {
            qty = Math.max(1, qty - 1);
            qtyVal.textContent = String(qty);
          });
          const qtyVal = el('span', '', String(qty));
          const plusB = el('button', '', '');
          plusB.type = 'button';
          plusB.setAttribute('aria-label', 'Augmenter la quantité');
          plusB.appendChild(svgIcon(ICONS.plus, 16));
          plusB.addEventListener('click', () => {
            qty = Math.min(20, qty + 1);
            qtyVal.textContent = String(qty);
          });
          stepper.append(minusB, qtyVal, plusB);
          qtyRow.appendChild(stepper);
          info.appendChild(qtyRow);

          const ctas = el('div', 'cw-bs-detail-ctas');
          const addBtn = el('button', 'cw-bs-btn cw-bs-btn--primary', 'Ajouter au panier');
          addBtn.type = 'button';
          addBtn.disabled = !inStock;
          addBtn.addEventListener('click', () => {
            addToCart({ slug, title: d.title, price: d.price, image: d.image }, qty, selectedVariant);
            trackGoal(latestCtx, 'add_to_cart', { value: Number(d.price || 0) * qty });
            toast(latestCtx, `${qty} × ${d.title || 'Produit'} ajouté au panier`);
            openCartDrawer();
          });

          const waText = `Bonjour, je souhaite commander : ${d.title}${selectedVariant ? ` (${selectedVariant})` : ''} × ${qty} — Total : ${formatPrice(Number(d.price || 0) * qty, curr)}.`;
          const waBtn = el('a', 'cw-bs-btn cw-bs-btn--whatsapp');
          waBtn.href = buildWhatsAppUrl(waPhone, waText);
          waBtn.target = '_blank';
          waBtn.rel = 'noopener noreferrer';
          waBtn.append(svgIcon(ICONS.message, 18), document.createTextNode('Commander sur WhatsApp'));
          waBtn.addEventListener('click', () => trackGoal(latestCtx, 'whatsapp_click', { value: Number(d.price || 0) * qty }));
          ctas.append(addBtn, waBtn);
          info.appendChild(ctas);

          const reassure = el('div', 'cw-bs-reassure');
          for (const row of [
            { icon: ICONS.truck, text: 'Livraison 24h à Dakar, 48–72h en régions' },
            { icon: ICONS.shield, text: 'Paiement Wave, Orange Money ou à la livraison' },
            { icon: ICONS.refresh, text: 'Échange gratuit sous 7 jours' },
          ]) {
            const r = el('div', 'cw-bs-reassure-row');
            r.append(svgIcon(row.icon, 16), el('span', '', row.text));
            reassure.appendChild(r);
          }
          info.appendChild(reassure);

          grid.append(media, info);
          host.append(crumb, grid);
        };

        let lastSlug = '';
        const load = async (slug) => {
          const item = await fetchProductBySlug(latestCtx, slug);
          if (destroyed) return;
          currentProduct = item;
          selectedVariant = '';
          qty = 1;
          render();
        };

        const sync = (nextCtx) => {
          latestCtx = nextCtx;
          const slug = String(nextCtx?.params?.slug || '').trim();
          if (slug !== lastSlug || !currentProduct) {
            lastSlug = slug;
            load(slug);
          } else {
            render();
          }
        };
        sync(ctx);

        return {
          update: sync,
          destroy() {
            destroyed = true;
          },
        };
      },
    },

    CartDrawer: {
      runtime: 'native-esm',
      label: 'Tiroir Panier & Commande',
      description: 'Panier latéral synchronisé avec calcul du sous-total, enregistrement dans la collection orders et commande WhatsApp.',
      category: 'Commerce',
      props: [
        { name: 'whatsapp', label: 'Numéro WhatsApp', type: 'string', default: '221770000000' },
        { name: 'currencyLabel', label: 'Devise', type: 'string', default: 'FCFA' },
        { name: 'inlineMode', label: 'Afficher en page complète (/panier)', type: 'boolean', default: false },
      ],
      events: ['navigate', 'toast', 'track_goal'],
      mount(rootEl, ctx) {
        let latestCtx = ctx;
        let isOpen = false;
        const wrap = el('div', 'cw-bs-root');

        const backdrop = el('div', 'cw-bs-drawer-backdrop');
        const panel = el('aside', 'cw-bs-drawer');
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-label', 'Votre panier');

        const head = el('div', 'cw-bs-drawer__head');
        const heading = el('h2', '', 'Votre panier');
        const closeBtn = el('button', 'cw-bs-menu-toggle');
        closeBtn.style.display = 'inline-flex';
        closeBtn.type = 'button';
        closeBtn.setAttribute('aria-label', 'Fermer le panier');
        closeBtn.appendChild(svgIcon(ICONS.close, 18));
        head.append(heading, closeBtn);

        const body = el('div', 'cw-bs-drawer__body');
        const foot = el('div', 'cw-bs-drawer__foot');

        const nameInput = el('input', 'cw-bs-input');
        nameInput.placeholder = 'Nom complet';
        const phoneInput = el('input', 'cw-bs-input');
        phoneInput.type = 'tel';
        phoneInput.placeholder = 'Téléphone (ex: 77 000 00 00)';
        const cityInput = el('input', 'cw-bs-input');
        cityInput.placeholder = 'Ville / Quartier de livraison';
        const paySelect = el('select', 'cw-bs-select');
        for (const p of ['Wave', 'Orange Money', 'Paiement à la livraison']) {
          const o = el('option', '', p);
          o.value = p;
          paySelect.appendChild(o);
        }
        const statusEl = el('div');

        const buildCheckoutForm = (items, total, curr, waPhone) => {
          const form = el('form');
          const f1 = el('div', 'cw-bs-field');
          f1.append(el('label', 'cw-bs-label', 'Nom complet'), nameInput);
          const f2 = el('div', 'cw-bs-field');
          f2.append(el('label', 'cw-bs-label', 'Téléphone'), phoneInput);
          const f3 = el('div', 'cw-bs-field');
          f3.append(el('label', 'cw-bs-label', 'Adresse / Quartier'), cityInput);
          const f4 = el('div', 'cw-bs-field');
          f4.append(el('label', 'cw-bs-label', 'Mode de paiement'), paySelect);

          const submitBtn = el('button', 'cw-bs-btn cw-bs-btn--primary', 'Valider la commande');
          submitBtn.type = 'submit';
          submitBtn.style.width = '100%';
          submitBtn.style.marginBottom = '8px';

          const waLines = items.map((it) => `• ${it.title}${it.variant ? ` (${it.variant})` : ''} × ${it.qty} = ${formatPrice(it.price * it.qty, curr)}`);
          const waBtn = el('a', 'cw-bs-btn cw-bs-btn--whatsapp');
          waBtn.style.width = '100%';
          waBtn.target = '_blank';
          waBtn.rel = 'noopener noreferrer';
          waBtn.href = buildWhatsAppUrl(
            waPhone,
            `Bonjour, voici ma commande :\n${waLines.join('\n')}\nTotal : ${formatPrice(total, curr)}`
          );
          waBtn.append(svgIcon(ICONS.message, 18), document.createTextNode('Commander sur WhatsApp'));
          waBtn.addEventListener('click', () => trackGoal(latestCtx, 'whatsapp_click', { value: total }));

          form.addEventListener('submit', async (ev) => {
            ev.preventDefault();
            const customer_name = nameInput.value.trim();
            const customer_phone = phoneInput.value.trim();
            const delivery_address = cityInput.value.trim();
            if (!customer_name || !customer_phone) {
              statusEl.className = 'cw-bs-status is-err';
              statusEl.textContent = 'Merci de renseigner votre nom et numéro de téléphone.';
              return;
            }
            submitBtn.disabled = true;
            statusEl.className = '';
            statusEl.textContent = '';
            try {
              if (typeof latestCtx?.collections?.append === 'function') {
                await latestCtx.collections.append('orders', {
                  customer_name,
                  customer_phone,
                  delivery_address,
                  payment_method: paySelect.value,
                  total,
                  currency: curr,
                  items_summary: items.map((it) => `${it.title}${it.variant ? ` (${it.variant})` : ''} x${it.qty}`).join(', '),
                });
              }
              trackGoal(latestCtx, 'order_submit', { value: total });
              clearCart();
              nameInput.value = '';
              phoneInput.value = '';
              cityInput.value = '';
              statusEl.className = 'cw-bs-status is-ok';
              statusEl.textContent = 'Commande enregistrée ! Notre équipe vous contacte très vite.';
              toast(latestCtx, 'Commande enregistrée avec succès');
            } catch (err) {
              statusEl.className = 'cw-bs-status is-err';
              statusEl.textContent = err?.message || 'Impossible d’enregistrer la commande pour le moment.';
            } finally {
              submitBtn.disabled = false;
            }
          });

          form.append(f1, f2, f3, f4, submitBtn, waBtn, statusEl);
          return form;
        };

        const renderItems = (targetBody, targetFoot) => {
          const items = readCart();
          const curr = String(latestCtx?.props?.currencyLabel || 'FCFA');
          const waPhone = String(latestCtx?.props?.whatsapp || '221770000000');
          const total = cartSubtotal(items);
          targetBody.replaceChildren();
          targetFoot.replaceChildren();

          if (items.length === 0) {
            const empty = el('div', 'cw-bs-empty');
            empty.append(el('p', '', 'Votre panier est vide pour le moment.'));
            const goBtn = el('button', 'cw-bs-btn cw-bs-btn--primary', 'Explorer le catalogue');
            goBtn.type = 'button';
            goBtn.addEventListener('click', () => {
              setOpen(false);
              navTo(latestCtx, '/catalogue');
            });
            empty.appendChild(goBtn);
            targetBody.appendChild(empty);
            if (statusEl.textContent) targetBody.appendChild(statusEl);
            return;
          }

          for (const it of items) {
            const row = el('div', 'cw-bs-cart-item');
            const img = el('img');
            img.src = safeUrl(it.image, FALLBACK_PRODUCTS[0].data.image);
            img.alt = String(it.title || 'Produit');
            const info = el('div', 'cw-bs-cart-item__info');
            info.appendChild(el('p', 'cw-bs-cart-item__title', it.title));
            if (it.variant) info.appendChild(el('p', 'cw-bs-cart-item__var', it.variant));
            const ctrl = el('div', 'cw-bs-cart-item__row');
            const qtyBox = el('div', 'cw-bs-qty');
            const m = el('button', '', '');
            m.type = 'button';
            m.setAttribute('aria-label', 'Retirer un article');
            m.appendChild(svgIcon(ICONS.minus, 14));
            m.addEventListener('click', () => updateCartQty(it.key, -1));
            const q = el('span', '', String(it.qty));
            const pBtn = el('button', '', '');
            pBtn.type = 'button';
            pBtn.setAttribute('aria-label', 'Ajouter un article');
            pBtn.appendChild(svgIcon(ICONS.plus, 14));
            pBtn.addEventListener('click', () => updateCartQty(it.key, 1));
            qtyBox.append(m, q, pBtn);

            const right = el('div');
            right.style.display = 'flex';
            right.style.alignItems = 'center';
            right.style.gap = '8px';
            right.appendChild(el('strong', '', formatPrice(it.price * it.qty, curr)));
            const del = el('button', 'cw-bs-btn cw-bs-btn--ghost');
            del.type = 'button';
            del.style.minHeight = '36px';
            del.style.padding = '6px';
            del.setAttribute('aria-label', 'Supprimer');
            del.appendChild(svgIcon(ICONS.trash, 15));
            del.addEventListener('click', () => removeFromCart(it.key));
            right.appendChild(del);

            ctrl.append(qtyBox, right);
            info.appendChild(ctrl);
            row.append(img, info);
            targetBody.appendChild(row);
          }

          const subRow = el('div', 'cw-bs-subtotal');
          subRow.append(el('span', '', 'Total'), el('span', '', formatPrice(total, curr)));
          targetFoot.append(subRow, buildCheckoutForm(items, total, curr, waPhone));
        };

        const setOpen = (next) => {
          isOpen = Boolean(next);
          backdrop.classList.toggle('is-open', isOpen);
          panel.classList.toggle('is-open', isOpen);
          if (isOpen) renderItems(body, foot);
        };

        const inlineSection = el('section', 'cw-bs-section');
        const inlineContainer = el('div', 'cw-bs-container');
        const inlineTitle = el('h1', 'cw-bs-section__title', 'Votre panier');
        inlineTitle.style.marginBottom = '24px';
        const inlineLayout = el('div', 'cw-bs-cart-layout');
        const inlineItemsCard = el('div', 'cw-bs-card');
        const inlineFormCard = el('div', 'cw-bs-card');
        inlineLayout.append(inlineItemsCard, inlineFormCard);
        inlineContainer.append(inlineTitle, inlineLayout);
        inlineSection.appendChild(inlineContainer);

        const refresh = () => {
          if (latestCtx?.props?.inlineMode) {
            renderItems(inlineItemsCard, inlineFormCard);
          } else {
            renderItems(body, foot);
          }
        };

        const onOpen = () => {
          if (!latestCtx?.props?.inlineMode) setOpen(true);
        };
        const onClose = () => setOpen(false);
        const onKey = (ev) => {
          if (ev.key === 'Escape' && isOpen) setOpen(false);
        };

        backdrop.addEventListener('click', onClose);
        closeBtn.addEventListener('click', onClose);
        window.addEventListener(CART_OPEN_EVENT, onOpen);
        window.addEventListener(CART_EVENT, refresh);
        window.addEventListener('keydown', onKey);

        const sync = (nextCtx) => {
          latestCtx = nextCtx;
          wrap.replaceChildren();
          if (nextCtx?.props?.inlineMode) {
            wrap.appendChild(inlineSection);
          } else {
            panel.replaceChildren(head, body, foot);
            wrap.append(backdrop, panel);
          }
          refresh();
        };
        rootEl.replaceChildren(wrap);
        sync(ctx);

        return {
          update: sync,
          destroy() {
            backdrop.removeEventListener('click', onClose);
            closeBtn.removeEventListener('click', onClose);
            window.removeEventListener(CART_OPEN_EVENT, onOpen);
            window.removeEventListener(CART_EVENT, refresh);
            window.removeEventListener('keydown', onKey);
          },
        };
      },
    },

    PromoBanner: {
      runtime: 'native-esm',
      label: 'Bannière Promotionnelle',
      description: 'Section mise en avant split (texte + image) idéale pour une offre spéciale ou un manifeste de marque.',
      category: 'Marketing',
      props: [
        { name: 'badge', label: 'Badge', type: 'string', default: 'Édition limitée' },
        { name: 'title', label: 'Titre', type: 'string', default: 'Livraison offerte à Dakar dès 35 000 FCFA' },
        { name: 'text', label: 'Texte', type: 'string', default: 'Composez votre sélection de pièces artisanales et profitez de la livraison express gratuite.' },
        { name: 'ctaLabel', label: 'Texte bouton', type: 'string', default: 'Profiter de l’offre' },
        { name: 'ctaHref', label: 'Lien bouton', type: 'string', default: '/catalogue' },
        { name: 'imageUrl', label: 'Image (HTTPS)', type: 'string', default: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80' },
      ],
      events: ['navigate'],
      mount(rootEl, ctx) {
        let latestCtx = ctx;
        const wrap = el('div', 'cw-bs-root');
        const section = el('section', 'cw-bs-section');
        const container = el('div', 'cw-bs-container');
        const banner = el('div', 'cw-bs-promo');
        const body = el('div', 'cw-bs-promo__body');
        const badge = el('span', 'cw-bs-promo__badge');
        const title = el('h2', 'cw-bs-promo__title');
        const text = el('p', 'cw-bs-promo__text');
        const btn = el('button', 'cw-bs-btn cw-bs-btn--secondary');
        btn.type = 'button';
        const onBtn = () => navTo(latestCtx, latestCtx?.props?.ctaHref || '/catalogue');
        btn.addEventListener('click', onBtn);
        body.append(badge, title, text, btn);

        const media = el('div', 'cw-bs-promo__media');
        const img = el('img');
        img.loading = 'lazy';
        media.appendChild(img);

        banner.append(body, media);
        container.appendChild(banner);
        section.appendChild(container);
        wrap.appendChild(section);
        rootEl.replaceChildren(wrap);

        const sync = (nextCtx) => {
          latestCtx = nextCtx;
          const p = nextCtx?.props || {};
          badge.textContent = String(p.badge || 'Offre');
          title.textContent = String(p.title || '');
          text.textContent = String(p.text || '');
          btn.textContent = String(p.ctaLabel || 'Découvrir');
          img.src = safeUrl(p.imageUrl, 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80');
          img.alt = String(p.title || 'Promotion');
        };
        sync(ctx);
        return {
          update: sync,
          destroy() {
            btn.removeEventListener('click', onBtn);
          },
        };
      },
    },

    TestimonialsSection: {
      runtime: 'native-esm',
      label: 'Avis Clients',
      description: 'Grille de témoignages clients lue dynamiquement depuis la collection testimonials.',
      category: 'Content',
      props: [
        { name: 'title', label: 'Titre', type: 'string', default: 'Ce que disent nos clients' },
      ],
      mount(rootEl, ctx) {
        let destroyed = false;
        const wrap = el('div', 'cw-bs-root');
        const section = el('section', 'cw-bs-section cw-bs-section--surface');
        const container = el('div', 'cw-bs-container');
        const head = el('div', 'cw-bs-section__head');
        const title = el('h2', 'cw-bs-section__title');
        head.appendChild(title);
        const grid = el('div', 'cw-bs-review-grid');
        container.append(head, grid);
        section.appendChild(container);
        wrap.appendChild(section);
        rootEl.replaceChildren(wrap);

        const renderReviews = (items) => {
          grid.replaceChildren();
          for (const it of items) {
            const d = it?.data || {};
            const card = el('article', 'cw-bs-review-card');
            const stars = Math.max(1, Math.min(5, Number(d.rating || 5)));
            card.appendChild(el('div', 'cw-bs-stars', '★'.repeat(stars) + '☆'.repeat(5 - stars)));
            card.appendChild(el('p', 'cw-bs-review-quote', `« ${String(d.quote || '')} »`));
            const author = el('div', 'cw-bs-review-author');
            author.append(el('strong', '', String(d.author || 'Client')), el('span', '', String(d.city || '')));
            card.appendChild(author);
            grid.appendChild(card);
          }
        };

        fetchTestimonials(ctx).then((items) => {
          if (!destroyed) renderReviews(items);
        });

        const sync = (nextCtx) => {
          title.textContent = String(nextCtx?.props?.title || 'Ce que disent nos clients');
        };
        sync(ctx);
        return {
          update: sync,
          destroy() {
            destroyed = true;
          },
        };
      },
    },

    ContactSection: {
      runtime: 'native-esm',
      label: 'Contact & Formulaire Lead',
      description: 'Coordonnées boutique + formulaire de contact enregistré dans la collection leads.',
      category: 'Forms',
      props: [
        { name: 'title', label: 'Titre', type: 'string', default: 'Parlons de votre commande' },
        { name: 'subtitle', label: 'Sous-titre', type: 'string', default: 'Une question sur une taille, une livraison ou un achat en gros ? Écrivez-nous.' },
        { name: 'email', label: 'Email de contact', type: 'string', default: 'contact@example.com' },
        { name: 'whatsapp', label: 'WhatsApp', type: 'string', default: '221770000000' },
        { name: 'address', label: 'Adresse', type: 'string', default: 'Almadies, Route des Mamelles, Dakar' },
      ],
      events: ['toast', 'track_goal'],
      mount(rootEl, ctx) {
        let latestCtx = ctx;
        const wrap = el('div', 'cw-bs-root');
        const section = el('section', 'cw-bs-section');
        const container = el('div', 'cw-bs-container');
        const grid = el('div', 'cw-bs-contact-grid');

        const left = el('div', 'cw-bs-card');
        const titleEl = el('h1', 'cw-bs-section__title');
        const subEl = el('p', 'cw-bs-section__sub');
        subEl.style.marginBottom = '24px';
        const infoList = el('div');
        infoList.style.display = 'flex';
        infoList.style.flexDirection = 'column';
        infoList.style.gap = '14px';

        const makeRow = (icon, label, value) => {
          const r = el('div', 'cw-bs-reassure-row');
          const b = el('div');
          b.append(el('strong', '', `${label} : `), el('span', '', value));
          r.append(svgIcon(icon, 18), b);
          return r;
        };
        const waBtn = el('a', 'cw-bs-btn cw-bs-btn--whatsapp');
        waBtn.style.marginTop = '20px';
        waBtn.target = '_blank';
        waBtn.rel = 'noopener noreferrer';
        waBtn.append(svgIcon(ICONS.message, 18), document.createTextNode('Discuter sur WhatsApp'));
        waBtn.addEventListener('click', () => trackGoal(latestCtx, 'whatsapp_click', { value: 0 }));
        left.append(titleEl, subEl, infoList, waBtn);

        const right = el('div', 'cw-bs-card');
        const form = el('form');
        const nameI = el('input', 'cw-bs-input');
        nameI.placeholder = 'Ex : Awa Fall';
        const emailI = el('input', 'cw-bs-input');
        emailI.type = 'email';
        emailI.placeholder = 'nom@example.com';
        const msgI = el('textarea', 'cw-bs-textarea');
        msgI.placeholder = 'Comment pouvons-nous vous aider ?';

        const f1 = el('div', 'cw-bs-field');
        f1.append(el('label', 'cw-bs-label', 'Votre nom'), nameI);
        const f2 = el('div', 'cw-bs-field');
        f2.append(el('label', 'cw-bs-label', 'Votre email'), emailI);
        const f3 = el('div', 'cw-bs-field');
        f3.append(el('label', 'cw-bs-label', 'Message'), msgI);

        const submitBtn = el('button', 'cw-bs-btn cw-bs-btn--primary', 'Envoyer le message');
        submitBtn.type = 'submit';
        const statusEl = el('div');

        form.addEventListener('submit', async (ev) => {
          ev.preventDefault();
          const name = nameI.value.trim();
          const email = emailI.value.trim();
          const message = msgI.value.trim();
          if (!name || !email || !message) {
            statusEl.className = 'cw-bs-status is-err';
            statusEl.textContent = 'Merci de remplir tous les champs.';
            return;
          }
          submitBtn.disabled = true;
          try {
            if (typeof latestCtx?.collections?.append === 'function') {
              await latestCtx.collections.append('leads', { name, email, message });
            }
            trackGoal(latestCtx, 'lead_submit', { value: 0 });
            nameI.value = '';
            emailI.value = '';
            msgI.value = '';
            statusEl.className = 'cw-bs-status is-ok';
            statusEl.textContent = 'Merci ! Votre message a bien été envoyé.';
            toast(latestCtx, 'Message envoyé avec succès');
          } catch (err) {
            statusEl.className = 'cw-bs-status is-err';
            statusEl.textContent = err?.message || 'Erreur lors de l’envoi du message.';
          } finally {
            submitBtn.disabled = false;
          }
        });

        form.append(f1, f2, f3, submitBtn, statusEl);
        right.appendChild(form);

        grid.append(left, right);
        container.appendChild(grid);
        section.appendChild(container);
        wrap.appendChild(section);
        rootEl.replaceChildren(wrap);

        const sync = (nextCtx) => {
          latestCtx = nextCtx;
          const p = nextCtx?.props || {};
          titleEl.textContent = String(p.title || 'Parlons de votre commande');
          subEl.textContent = String(p.subtitle || '');
          infoList.replaceChildren(
            makeRow(ICONS.mapPin, 'Boutique', String(p.address || 'Almadies, Dakar')),
            makeRow(ICONS.phone, 'WhatsApp', `+${normalizePhone(p.whatsapp || '221770000000')}`),
            makeRow(ICONS.mail, 'Email', String(p.email || 'contact@example.com'))
          );
          waBtn.href = buildWhatsAppUrl(p.whatsapp || '221770000000', 'Bonjour, j’ai une question concernant votre boutique.');
        };
        sync(ctx);
        return { update: sync, destroy() {} };
      },
    },

    ShopFooter: {
      runtime: 'native-esm',
      label: 'Pied de page Boutique',
      description: 'Footer multi-colonnes avec liens de navigation, moyens de paiement locaux et copyright.',
      category: 'Commerce',
      props: [
        { name: 'brandName', label: 'Nom de la marque', type: 'string', default: 'Keur Artisan' },
        { name: 'tagline', label: 'Description courte', type: 'string', default: 'Mode, maroquinerie & créations contemporaines livrées partout au Sénégal.' },
        { name: 'email', label: 'Email', type: 'string', default: 'contact@example.com' },
        { name: 'whatsapp', label: 'WhatsApp', type: 'string', default: '221770000000' },
      ],
      events: ['navigate'],
      mount(rootEl, ctx) {
        let latestCtx = ctx;
        const wrap = el('div', 'cw-bs-root');
        const footer = el('footer', 'cw-bs-footer');
        const container = el('div', 'cw-bs-container');
        const grid = el('div', 'cw-bs-footer__grid');

        const col1 = el('div');
        const brandTitle = el('h3');
        const brandDesc = el('p');
        col1.append(brandTitle, brandDesc);

        const col2 = el('div');
        col2.appendChild(el('h3', '', 'Boutique'));
        const navLinks = el('div', 'cw-bs-footer__links');
        for (const l of [
          { label: 'Accueil', href: '/' },
          { label: 'Catalogue', href: '/catalogue' },
          { label: 'Panier', href: '/panier' },
          { label: 'À propos', href: '/a-propos' },
        ]) {
          const b = el('button', 'cw-bs-footer__link', l.label);
          b.type = 'button';
          b.addEventListener('click', () => navTo(latestCtx, l.href));
          navLinks.appendChild(b);
        }
        col2.appendChild(navLinks);

        const col3 = el('div');
        col3.appendChild(el('h3', '', 'Catégories'));
        const catLinks = el('div', 'cw-bs-footer__links');
        for (const c of ['maroquinerie', 'mode', 'accessoires', 'maison']) {
          const b = el('button', 'cw-bs-footer__link', CATEGORY_LABELS[c]);
          b.type = 'button';
          b.addEventListener('click', () => navTo(latestCtx, `/catalogue?category=${c}`));
          catLinks.appendChild(b);
        }
        col3.appendChild(catLinks);

        const col4 = el('div');
        col4.appendChild(el('h3', '', 'Contact'));
        const cList = el('div', 'cw-bs-footer__links');
        const emailLink = el('a', 'cw-bs-footer__link');
        const waLink = el('a', 'cw-bs-footer__link', 'WhatsApp');
        waLink.target = '_blank';
        waLink.rel = 'noopener noreferrer';
        const contactBtn = el('button', 'cw-bs-footer__link', 'Formulaire de contact');
        contactBtn.type = 'button';
        contactBtn.addEventListener('click', () => navTo(latestCtx, '/contact'));
        cList.append(emailLink, waLink, contactBtn);
        col4.appendChild(cList);

        grid.append(col1, col2, col3, col4);

        const bottom = el('div', 'cw-bs-footer__bottom');
        const copy = el('span');
        const badges = el('div', 'cw-bs-pay-badges');
        for (const p of ['Wave', 'Orange Money', 'Espèces']) {
          badges.appendChild(el('span', 'cw-bs-pay-badge', p));
        }
        bottom.append(copy, badges);

        container.append(grid, bottom);
        footer.appendChild(container);
        wrap.appendChild(footer);
        rootEl.replaceChildren(wrap);

        const sync = (nextCtx) => {
          latestCtx = nextCtx;
          const p = nextCtx?.props || {};
          const brand = String(p.brandName || 'Keur Artisan');
          brandTitle.textContent = brand;
          brandDesc.textContent = String(p.tagline || '');
          const em = String(p.email || 'contact@example.com');
          emailLink.href = `mailto:${em}`;
          emailLink.textContent = em;
          waLink.href = buildWhatsAppUrl(p.whatsapp || '221770000000', 'Bonjour !');
          copy.textContent = `© ${new Date().getFullYear()} ${brand}. Tous droits réservés.`;
        };
        sync(ctx);
        return { update: sync, destroy() {} };
      },
    },
  },
};
