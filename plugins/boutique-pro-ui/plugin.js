const DEFAULT_PRODUCTS = [
  {
    id: 'p1',
    name: 'Sac Cabas Artisanal en Cuir',
    category: 'Accessoires',
    price: 38500,
    compareAt: 45000,
    badge: 'Bestseller',
    rating: 4.9,
    reviews: 42,
    stock: 14,
    variants: ['Noir', 'Camel', 'Bordeaux'],
    description: 'Cuir pleine fleur travaillé à la main, doublure en coton épais et poche intérieure zippée. Idéal pour le quotidien ou les voyages.',
    image: '',
    tone: 'linear-gradient(135deg, #1e293b 0%, #475569 100%)',
  },
  {
    id: 'p2',
    name: 'Chemise en Lin Premium',
    category: 'Vêtements',
    price: 22000,
    compareAt: 0,
    badge: 'Nouveau',
    rating: 4.8,
    reviews: 28,
    stock: 20,
    variants: ['S', 'M', 'L', 'XL'],
    description: 'Coupe fluide et respirante en lin naturel. Finitions soignées au col et aux poignets pour un style élégant par temps chaud.',
    image: '',
    tone: 'linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)',
  },
  {
    id: 'p3',
    name: 'Casque Audio Sans Fil Studio',
    category: 'High-Tech',
    price: 54000,
    compareAt: 69000,
    badge: '-22%',
    rating: 4.7,
    reviews: 65,
    stock: 9,
    variants: ['Noir Mat', 'Argent'],
    description: 'Réduction active du bruit, autonomie de 38 heures et charge rapide USB-C. Confort longue durée avec coussinets à mémoire de forme.',
    image: '',
    tone: 'linear-gradient(135deg, #312e81 0%, #6366f1 100%)',
  },
  {
    id: 'p4',
    name: 'Parfum Ambre & Bois d’Oud',
    category: 'Beauté',
    price: 29500,
    compareAt: 35000,
    badge: 'Populaire',
    rating: 5.0,
    reviews: 51,
    stock: 18,
    variants: ['50 ml', '100 ml'],
    description: 'Eau de parfum intense aux notes chaudes d’ambre, de bois d’oud et d’épices douces. Tenue longue durée 24h.',
    image: '',
    tone: 'linear-gradient(135deg, #7c2d12 0%, #d97706 100%)',
  },
  {
    id: 'p5',
    name: 'Montre Minimaliste Acier',
    category: 'Accessoires',
    price: 42000,
    compareAt: 0,
    badge: '',
    rating: 4.6,
    reviews: 19,
    stock: 11,
    variants: ['Argent', 'Or Rose', 'Noir'],
    description: 'Boîtier ultra-fin étanche 5 ATM avec verre saphir résistant aux rayures et bracelet réglable en maille milanaise.',
    image: '',
    tone: 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
  },
  {
    id: 'p6',
    name: 'Coffret Soin Éclat Naturel',
    category: 'Beauté',
    price: 18500,
    compareAt: 24000,
    badge: '-23%',
    rating: 4.9,
    reviews: 37,
    stock: 25,
    variants: ['Peau sèche', 'Peau mixte'],
    description: 'Routine complète 3 étapes à base de beurre de karité bio, huile de baobab et vitamine C pour une peau lumineuse et hydratée.',
    image: '',
    tone: 'linear-gradient(135deg, #065f46 0%, #34d399 100%)',
  },
  {
    id: 'p7',
    name: 'Enceinte Portable Waterproof',
    category: 'High-Tech',
    price: 26000,
    compareAt: 32000,
    badge: 'Promo',
    rating: 4.8,
    reviews: 44,
    stock: 16,
    variants: ['Charbon', 'Bleu Nuit', 'Corail'],
    description: 'Son 360° puissant, certifiée IP67 contre l’eau et la poussière. Autonomie de 16 heures et couplage stéréo sans fil.',
    image: '',
    tone: 'linear-gradient(135deg, #1d4ed8 0%, #38bdf8 100%)',
  },
  {
    id: 'p8',
    name: 'Veste Saharienne Moderne',
    category: 'Vêtements',
    price: 34000,
    compareAt: 0,
    badge: 'Édition limitée',
    rating: 4.8,
    reviews: 23,
    stock: 7,
    variants: ['S', 'M', 'L', 'XL'],
    description: 'Coton gabardine structuré avec quatre poches fonctionnelles. Parfaite pour une allure chic-décontractée en toute saison.',
    image: '',
    tone: 'linear-gradient(135deg, #3f3f46 0%, #71717a 100%)',
  },
];

const DEFAULT_REVIEWS = [
  {
    name: 'Aminata D.',
    city: 'Dakar',
    rating: 5,
    text: 'Livraison express en moins de 24h et qualité irréprochable. J’ai commandé directement par WhatsApp, service client au top !',
  },
  {
    name: 'Moussa K.',
    city: 'Thiès',
    rating: 5,
    text: 'Interface super claire, paiement à la livraison accepté sans prise de tête. Les produits correspondent parfaitement aux descriptions.',
  },
  {
    name: 'Fatou S.',
    city: 'Abidjan',
    rating: 5,
    text: 'C’est ma troisième commande et je ne suis jamais déçue. L’emballage est soigné et les promos avec code fonctionnent instantanément.',
  },
];

const DEFAULT_FAQS = [
  {
    q: 'Quels sont vos délais de livraison ?',
    a: 'Nous livrons en 24h à 48h dans la capitale et sous 2 à 5 jours ouvrés pour les autres villes et à l’international.',
  },
  {
    q: 'Quels moyens de paiement acceptez-vous ?',
    a: 'Vous pouvez régler par Wave, Orange Money, carte bancaire (Visa/Mastercard) ou en espèces à la livraison.',
  },
  {
    q: 'Puis-je retourner ou échanger un article ?',
    a: 'Oui, vous disposez de 14 jours après réception pour échanger une taille ou demander un remboursement si le produit est neuf et dans son emballage d’origine.',
  },
  {
    q: 'Comment utiliser un code promo ?',
    a: 'Ajoutez vos articles au panier, ouvrez le panier puis saisissez votre code dans le champ prévu (ex. BIENVENUE10) avant de valider votre commande.',
  },
];

function safeJsonParse(raw, fallback) {
  if (Array.isArray(raw)) return raw;
  if (typeof raw !== 'string' || !raw.trim()) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function el(tag, className, attrs) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null) continue;
      if (k === 'text') {
        node.textContent = String(v);
      } else {
        node.setAttribute(k, String(v));
      }
    }
  }
  return node;
}

function formatMoney(amount, currency) {
  const num = Number(amount) || 0;
  const cur = String(currency || 'FCFA').trim();
  const formatted = num.toLocaleString('fr-FR');
  if (cur === 'EUR' || cur === '€') return `${formatted} €`;
  if (cur === 'USD' || cur === '$') return `$${formatted}`;
  return `${formatted} ${cur}`;
}

function sanitizeHref(href) {
  const s = String(href || '').trim();
  if (!s) return '#';
  if (/^(https?:|mailto:|tel:|\/|#)/i.test(s)) return s;
  return '#';
}

function loadCart(storageKey) {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart(storageKey, items) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(items));
  } catch {
    // ignore storage quota / sandbox restrictions
  }
}

function makeStars(rating) {
  const r = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
  return '★'.repeat(r) + '☆'.repeat(5 - r);
}

const STYLES = `
  .cw-bp-root {
    --bp-primary: var(--cw-primary, #0f766e);
    --bp-primary-fg: var(--cw-primary-fg, #ffffff);
    --bp-accent: var(--cw-accent, #f59e0b);
    --bp-bg: var(--cw-bg, #ffffff);
    --bp-surface: var(--cw-surface, #f8fafc);
    --bp-surface-2: #f1f5f9;
    --bp-text: var(--cw-text, #0f172a);
    --bp-muted: #64748b;
    --bp-border: var(--cw-border, #e2e8f0);
    --bp-radius: var(--cw-radius, 14px);
    --bp-font: var(--cw-font-sans, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
    --bp-shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.06);
    --bp-shadow-md: 0 12px 30px rgba(15, 23, 42, 0.09);
    --bp-shadow-lg: 0 24px 60px rgba(15, 23, 42, 0.18);

    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: var(--bp-bg);
    color: var(--bp-text);
    font-family: var(--bp-font);
    line-height: 1.5;
    box-sizing: border-box;
  }
  .cw-bp-root *, .cw-bp-root *::before, .cw-bp-root *::after {
    box-sizing: border-box;
  }
  .cw-bp-root[data-bp-theme="dark"] {
    --bp-bg: #0b1120;
    --bp-surface: #111827;
    --bp-surface-2: #1e293b;
    --bp-text: #f8fafc;
    --bp-muted: #94a3b8;
    --bp-border: #1e293b;
    --bp-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.4);
    --bp-shadow-md: 0 12px 30px rgba(0, 0, 0, 0.45);
  }
  .cw-bp-container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }

  /* Announcement Bar */
  .cw-bp-announcement {
    background: #0f172a;
    color: #f8fafc;
    font-size: 13px;
    font-weight: 500;
    padding: 9px 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    position: relative;
    text-align: center;
  }
  .cw-bp-announcement__badge {
    background: var(--bp-accent);
    color: #0f172a;
    font-size: 11px;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 999px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  .cw-bp-announcement__close {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    background: transparent;
    border: 0;
    color: #cbd5e1;
    cursor: pointer;
    font-size: 18px;
    line-height: 1;
    padding: 4px;
  }
  .cw-bp-announcement__close:hover { color: #ffffff; }

  /* Header */
  .cw-bp-header {
    position: sticky;
    top: 0;
    z-index: 40;
    background: color-mix(in srgb, var(--bp-bg) 90%, transparent);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--bp-border);
  }
  .cw-bp-header__inner {
    height: 68px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .cw-bp-brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    color: var(--bp-text);
    font-weight: 800;
    font-size: 19px;
    letter-spacing: -0.02em;
    white-space: nowrap;
  }
  .cw-bp-brand__dot {
    width: 30px;
    height: 30px;
    border-radius: 9px;
    background: var(--bp-primary);
    color: var(--bp-primary-fg);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 15px;
    font-weight: 900;
  }
  .cw-bp-nav {
    display: flex;
    align-items: center;
    gap: 20px;
  }
  .cw-bp-nav__link {
    text-decoration: none;
    color: var(--bp-muted);
    font-size: 14px;
    font-weight: 600;
    transition: color 120ms ease;
    white-space: nowrap;
  }
  .cw-bp-nav__link:hover { color: var(--bp-text); }
  .cw-bp-header__actions {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .cw-bp-search-inline {
    display: flex;
    align-items: center;
    background: var(--bp-surface);
    border: 1px solid var(--bp-border);
    border-radius: 999px;
    padding: 0 12px;
    height: 38px;
    width: 220px;
  }
  .cw-bp-search-inline input {
    border: 0;
    background: transparent;
    color: var(--bp-text);
    font-size: 13px;
    width: 100%;
    outline: none;
    font-family: inherit;
  }
  .cw-bp-cart-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 40px;
    padding: 0 14px;
    border-radius: 999px;
    border: 1px solid var(--bp-border);
    background: var(--bp-surface);
    color: var(--bp-text);
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
    transition: border-color 120ms ease, transform 120ms ease;
    font-family: inherit;
  }
  .cw-bp-cart-btn:hover {
    border-color: var(--bp-primary);
    transform: translateY(-1px);
  }
  .cw-bp-cart-badge {
    min-width: 20px;
    height: 20px;
    padding: 0 6px;
    border-radius: 999px;
    background: var(--bp-primary);
    color: var(--bp-primary-fg);
    font-size: 11px;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  /* Buttons */
  .cw-bp-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 12px 22px;
    border-radius: calc(var(--bp-radius) * 0.75);
    font-size: 14px;
    font-weight: 700;
    text-decoration: none;
    border: 1px solid transparent;
    cursor: pointer;
    transition: opacity 140ms ease, transform 140ms ease, border-color 140ms ease, background 140ms ease;
    font-family: inherit;
  }
  .cw-bp-btn:hover { opacity: 0.92; transform: translateY(-1px); }
  .cw-bp-btn:active { transform: translateY(0); }
  .cw-bp-btn--primary {
    background: var(--bp-primary);
    color: var(--bp-primary-fg);
  }
  .cw-bp-btn--secondary {
    background: var(--bp-surface);
    color: var(--bp-text);
    border-color: var(--bp-border);
  }
  .cw-bp-btn--whatsapp {
    background: #16a34a;
    color: #ffffff;
  }
  .cw-bp-btn--sm {
    padding: 8px 14px;
    font-size: 13px;
  }
  .cw-bp-btn--block {
    width: 100%;
  }

  /* Hero */
  .cw-bp-hero {
    padding: 56px 0 48px;
    background:
      radial-gradient(circle at 85% 20%, color-mix(in srgb, var(--bp-primary) 14%, transparent), transparent 45%),
      radial-gradient(circle at 12% 85%, color-mix(in srgb, var(--bp-accent) 12%, transparent), transparent 40%),
      var(--bp-surface);
    border-bottom: 1px solid var(--bp-border);
  }
  .cw-bp-hero__grid {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 40px;
    align-items: center;
  }
  .cw-bp-hero__eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--bp-primary);
    background: color-mix(in srgb, var(--bp-primary) 12%, transparent);
    padding: 6px 12px;
    border-radius: 999px;
    margin-bottom: 16px;
  }
  .cw-bp-hero__title {
    margin: 0 0 16px;
    font-size: clamp(32px, 4.8vw, 54px);
    font-weight: 900;
    line-height: 1.08;
    letter-spacing: -0.03em;
    color: var(--bp-text);
  }
  .cw-bp-hero__subtitle {
    margin: 0 0 26px;
    font-size: clamp(15px, 1.8vw, 18px);
    color: var(--bp-muted);
    max-width: 540px;
    line-height: 1.6;
  }
  .cw-bp-hero__ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 28px;
  }
  .cw-bp-hero__stats {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    padding-top: 20px;
    border-top: 1px solid var(--bp-border);
  }
  .cw-bp-stat__val {
    font-size: 20px;
    font-weight: 900;
    color: var(--bp-text);
  }
  .cw-bp-stat__lbl {
    font-size: 12px;
    color: var(--bp-muted);
    font-weight: 500;
  }
  .cw-bp-hero__visual {
    position: relative;
    border-radius: calc(var(--bp-radius) * 1.3);
    overflow: hidden;
    aspect-ratio: 4 / 3.4;
    background: linear-gradient(135deg, var(--bp-primary) 0%, #0f172a 100%);
    box-shadow: var(--bp-shadow-md);
    display: flex;
    align-items: flex-end;
    padding: 24px;
    color: #ffffff;
  }
  .cw-bp-hero__visual img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .cw-bp-hero__card {
    position: relative;
    z-index: 2;
    background: rgba(15, 23, 42, 0.72);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: var(--bp-radius);
    padding: 16px 18px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .cw-bp-hero__card-title { font-weight: 800; font-size: 15px; }
  .cw-bp-hero__card-sub { font-size: 12px; color: #cbd5e1; }
  .cw-bp-hero__card-pill {
    background: var(--bp-accent);
    color: #0f172a;
    font-size: 12px;
    font-weight: 900;
    padding: 6px 12px;
    border-radius: 999px;
    white-space: nowrap;
  }

  /* Trust Strip */
  .cw-bp-trust {
    padding: 28px 0;
    border-bottom: 1px solid var(--bp-border);
    background: var(--bp-bg);
  }
  .cw-bp-trust__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }
  .cw-bp-trust__item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    border-radius: var(--bp-radius);
    background: var(--bp-surface);
    border: 1px solid var(--bp-border);
  }
  .cw-bp-trust__icon {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--bp-primary) 12%, transparent);
    color: var(--bp-primary);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    flex-shrink: 0;
  }
  .cw-bp-trust__title { font-size: 13px; font-weight: 800; color: var(--bp-text); }
  .cw-bp-trust__desc { font-size: 12px; color: var(--bp-muted); }

  /* Sections */
  .cw-bp-section {
    padding: 64px 0;
  }
  .cw-bp-section--surface {
    background: var(--bp-surface);
    border-top: 1px solid var(--bp-border);
    border-bottom: 1px solid var(--bp-border);
  }
  .cw-bp-section__head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 16px;
    margin-bottom: 28px;
  }
  .cw-bp-section__title {
    margin: 0 0 6px;
    font-size: clamp(24px, 3vw, 32px);
    font-weight: 900;
    letter-spacing: -0.02em;
  }
  .cw-bp-section__sub {
    margin: 0;
    font-size: 15px;
    color: var(--bp-muted);
  }

  /* Catalog Toolbar */
  .cw-bp-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 24px;
  }
  .cw-bp-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .cw-bp-chip {
    padding: 8px 14px;
    border-radius: 999px;
    border: 1px solid var(--bp-border);
    background: var(--bp-bg);
    color: var(--bp-muted);
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
    transition: all 120ms ease;
    font-family: inherit;
  }
  .cw-bp-chip:hover { color: var(--bp-text); border-color: var(--bp-primary); }
  .cw-bp-chip[data-active="true"] {
    background: var(--bp-primary);
    color: var(--bp-primary-fg);
    border-color: var(--bp-primary);
  }
  .cw-bp-sort {
    height: 38px;
    padding: 0 12px;
    border-radius: 10px;
    border: 1px solid var(--bp-border);
    background: var(--bp-bg);
    color: var(--bp-text);
    font-size: 13px;
    font-weight: 600;
    font-family: inherit;
  }

  /* Product Grid */
  .cw-bp-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
  }
  .cw-bp-card {
    display: flex;
    flex-direction: column;
    background: var(--bp-bg);
    border: 1px solid var(--bp-border);
    border-radius: var(--bp-radius);
    overflow: hidden;
    transition: transform 160ms ease, box-shadow 160ms ease, border-color 160ms ease;
  }
  .cw-bp-card:hover {
    transform: translateY(-3px);
    box-shadow: var(--bp-shadow-md);
    border-color: color-mix(in srgb, var(--bp-primary) 45%, var(--bp-border));
  }
  .cw-bp-card__media {
    position: relative;
    aspect-ratio: 4 / 3.4;
    background: var(--bp-surface-2);
    overflow: hidden;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: rgba(255, 255, 255, 0.92);
    font-size: 42px;
    font-weight: 900;
    letter-spacing: -0.04em;
  }
  .cw-bp-card__media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .cw-bp-card__badge {
    position: absolute;
    top: 10px;
    left: 10px;
    background: #0f172a;
    color: #ffffff;
    font-size: 11px;
    font-weight: 800;
    padding: 4px 9px;
    border-radius: 999px;
    letter-spacing: 0.02em;
  }
  .cw-bp-card__quick {
    position: absolute;
    bottom: 10px;
    right: 10px;
    background: rgba(255, 255, 255, 0.92);
    color: #0f172a;
    border: 0;
    border-radius: 999px;
    padding: 6px 11px;
    font-size: 11px;
    font-weight: 800;
    cursor: pointer;
    opacity: 0.95;
    font-family: inherit;
  }
  .cw-bp-card__body {
    padding: 15px;
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 6px;
  }
  .cw-bp-card__cat {
    font-size: 11px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--bp-primary);
  }
  .cw-bp-card__title {
    margin: 0;
    font-size: 15px;
    font-weight: 800;
    color: var(--bp-text);
    cursor: pointer;
  }
  .cw-bp-card__rating {
    font-size: 12px;
    color: var(--bp-accent);
    display: flex;
    align-items: center;
    gap: 5px;
  }
  .cw-bp-card__rating span { color: var(--bp-muted); font-weight: 600; }
  .cw-bp-card__price-row {
    margin-top: auto;
    padding-top: 10px;
    display: flex;
    align-items: baseline;
    gap: 8px;
  }
  .cw-bp-price {
    font-size: 17px;
    font-weight: 900;
    color: var(--bp-text);
  }
  .cw-bp-compare {
    font-size: 13px;
    color: var(--bp-muted);
    text-decoration: line-through;
  }
  .cw-bp-card__actions {
    margin-top: 10px;
    display: flex;
    gap: 8px;
  }
  .cw-bp-empty {
    grid-column: 1 / -1;
    text-align: center;
    padding: 48px 20px;
    border: 1px dashed var(--bp-border);
    border-radius: var(--bp-radius);
    color: var(--bp-muted);
  }

  /* Promo Banner */
  .cw-bp-promo {
    border-radius: calc(var(--bp-radius) * 1.25);
    padding: 40px 36px;
    background: linear-gradient(120deg, var(--bp-primary) 0%, #0f172a 100%);
    color: #ffffff;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    box-shadow: var(--bp-shadow-md);
  }
  .cw-bp-promo__kicker {
    font-size: 12px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--bp-accent);
    margin-bottom: 8px;
  }
  .cw-bp-promo__title {
    margin: 0 0 8px;
    font-size: clamp(24px, 3vw, 34px);
    font-weight: 900;
  }
  .cw-bp-promo__desc {
    margin: 0;
    color: #e2e8f0;
    font-size: 15px;
    max-width: 560px;
  }
  .cw-bp-promo__code-box {
    background: rgba(255, 255, 255, 0.12);
    border: 1px dashed rgba(255, 255, 255, 0.45);
    border-radius: var(--bp-radius);
    padding: 14px 20px;
    text-align: center;
  }
  .cw-bp-promo__code {
    font-size: 20px;
    font-weight: 900;
    letter-spacing: 0.08em;
    margin-bottom: 4px;
  }

  /* Reviews */
  .cw-bp-reviews {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }
  .cw-bp-review {
    background: var(--bp-bg);
    border: 1px solid var(--bp-border);
    border-radius: var(--bp-radius);
    padding: 22px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .cw-bp-review__stars { color: var(--bp-accent); font-size: 15px; letter-spacing: 1px; }
  .cw-bp-review__text { margin: 0; font-size: 14px; color: var(--bp-text); line-height: 1.6; }
  .cw-bp-review__author {
    margin-top: auto;
    font-size: 13px;
    font-weight: 800;
    color: var(--bp-text);
  }
  .cw-bp-review__city { font-weight: 500; color: var(--bp-muted); }

  /* FAQ */
  .cw-bp-faq {
    max-width: 820px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .cw-bp-faq-item {
    background: var(--bp-bg);
    border: 1px solid var(--bp-border);
    border-radius: var(--bp-radius);
    overflow: hidden;
  }
  .cw-bp-faq-q {
    width: 100%;
    text-align: left;
    background: transparent;
    border: 0;
    color: var(--bp-text);
    padding: 18px 20px;
    font-size: 15px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    cursor: pointer;
    font-family: inherit;
  }
  .cw-bp-faq-a {
    padding: 0 20px 18px;
    font-size: 14px;
    color: var(--bp-muted);
    line-height: 1.6;
  }
  .cw-bp-faq-a[hidden] { display: none; }

  /* Newsletter */
  .cw-bp-newsletter {
    background: var(--bp-surface);
    border: 1px solid var(--bp-border);
    border-radius: calc(var(--bp-radius) * 1.2);
    padding: 36px 28px;
    text-align: center;
  }
  .cw-bp-newsletter__form {
    margin: 20px auto 0;
    max-width: 480px;
    display: flex;
    gap: 10px;
  }
  .cw-bp-input {
    width: 100%;
    height: 44px;
    padding: 0 14px;
    border-radius: 10px;
    border: 1px solid var(--bp-border);
    background: var(--bp-bg);
    color: var(--bp-text);
    font-size: 14px;
    font-family: inherit;
    outline: none;
  }
  .cw-bp-input:focus { border-color: var(--bp-primary); }
  .cw-bp-feedback {
    margin-top: 10px;
    font-size: 13px;
    font-weight: 700;
    color: #16a34a;
  }

  /* Footer */
  .cw-bp-footer {
    margin-top: auto;
    background: #0f172a;
    color: #f8fafc;
    padding: 56px 0 28px;
  }
  .cw-bp-footer__grid {
    display: grid;
    grid-template-columns: 1.4fr 1fr 1fr 1.1fr;
    gap: 32px;
    padding-bottom: 36px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  }
  .cw-bp-footer__heading {
    margin: 0 0 14px;
    font-size: 14px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #94a3b8;
  }
  .cw-bp-footer__text {
    margin: 10px 0 0;
    font-size: 14px;
    color: #cbd5e1;
    max-width: 300px;
    line-height: 1.6;
  }
  .cw-bp-footer__list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 9px;
  }
  .cw-bp-footer__link {
    color: #e2e8f0;
    text-decoration: none;
    font-size: 14px;
  }
  .cw-bp-footer__link:hover { color: #ffffff; text-decoration: underline; }
  .cw-bp-pay-badges {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
  }
  .cw-bp-pay-badge {
    font-size: 11px;
    font-weight: 800;
    padding: 5px 10px;
    border-radius: 7px;
    background: rgba(255, 255, 255, 0.1);
    color: #f8fafc;
    border: 1px solid rgba(255, 255, 255, 0.16);
  }
  .cw-bp-footer__bottom {
    padding-top: 22px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 12px;
    font-size: 13px;
    color: #94a3b8;
  }

  /* Drawer & Modals */
  .cw-bp-overlay {
    position: fixed;
    inset: 0;
    z-index: 90;
    background: rgba(2, 6, 23, 0.58);
    backdrop-filter: blur(4px);
    display: flex;
    justify-content: flex-end;
  }
  .cw-bp-overlay[hidden] { display: none; }
  .cw-bp-overlay--center {
    justify-content: center;
    align-items: center;
    padding: 20px;
  }
  .cw-bp-drawer {
    width: 100%;
    max-width: 440px;
    height: 100%;
    background: var(--bp-bg);
    color: var(--bp-text);
    display: flex;
    flex-direction: column;
    box-shadow: var(--bp-shadow-lg);
  }
  .cw-bp-drawer__head {
    padding: 18px 20px;
    border-bottom: 1px solid var(--bp-border);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .cw-bp-drawer__title { margin: 0; font-size: 18px; font-weight: 900; }
  .cw-bp-close {
    width: 34px;
    height: 34px;
    border-radius: 999px;
    border: 1px solid var(--bp-border);
    background: var(--bp-surface);
    color: var(--bp-text);
    cursor: pointer;
    font-size: 18px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .cw-bp-ship-bar {
    padding: 12px 20px;
    background: var(--bp-surface);
    border-bottom: 1px solid var(--bp-border);
    font-size: 13px;
  }
  .cw-bp-ship-track {
    height: 7px;
    border-radius: 999px;
    background: var(--bp-border);
    margin-top: 8px;
    overflow: hidden;
  }
  .cw-bp-ship-fill {
    height: 100%;
    background: var(--bp-primary);
    border-radius: 999px;
    transition: width 220ms ease;
  }
  .cw-bp-drawer__body {
    flex: 1;
    overflow-y: auto;
    padding: 16px 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .cw-bp-cart-item {
    display: flex;
    gap: 12px;
    padding: 12px;
    border: 1px solid var(--bp-border);
    border-radius: 12px;
    background: var(--bp-surface);
  }
  .cw-bp-cart-thumb {
    width: 64px;
    height: 64px;
    border-radius: 10px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-weight: 900;
    font-size: 20px;
    overflow: hidden;
  }
  .cw-bp-cart-thumb img { width: 100%; height: 100%; object-fit: cover; }
  .cw-bp-cart-info { flex: 1; min-width: 0; }
  .cw-bp-cart-name { font-size: 14px; font-weight: 800; margin: 0 0 2px; }
  .cw-bp-cart-meta { font-size: 12px; color: var(--bp-muted); margin-bottom: 8px; }
  .cw-bp-qty {
    display: inline-flex;
    align-items: center;
    border: 1px solid var(--bp-border);
    border-radius: 8px;
    background: var(--bp-bg);
    overflow: hidden;
  }
  .cw-bp-qty button {
    width: 28px;
    height: 28px;
    border: 0;
    background: transparent;
    color: var(--bp-text);
    cursor: pointer;
    font-weight: 800;
  }
  .cw-bp-qty span {
    min-width: 26px;
    text-align: center;
    font-size: 13px;
    font-weight: 700;
  }
  .cw-bp-drawer__foot {
    padding: 16px 20px 20px;
    border-top: 1px solid var(--bp-border);
    background: var(--bp-surface);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .cw-bp-promo-row {
    display: flex;
    gap: 8px;
  }
  .cw-bp-summary-row {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    color: var(--bp-muted);
  }
  .cw-bp-summary-row--total {
    font-size: 17px;
    font-weight: 900;
    color: var(--bp-text);
    padding-top: 8px;
    border-top: 1px solid var(--bp-border);
  }

  /* Quick View / Checkout Modal */
  .cw-bp-modal {
    width: 100%;
    max-width: 720px;
    max-height: 90vh;
    overflow-y: auto;
    background: var(--bp-bg);
    color: var(--bp-text);
    border-radius: calc(var(--bp-radius) * 1.2);
    box-shadow: var(--bp-shadow-lg);
    padding: 24px;
    position: relative;
  }
  .cw-bp-qv-grid {
    display: grid;
    grid-template-columns: 1fr 1.15fr;
    gap: 24px;
    align-items: start;
  }
  .cw-bp-qv-media {
    aspect-ratio: 1 / 1;
    border-radius: var(--bp-radius);
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 64px;
    font-weight: 900;
  }
  .cw-bp-qv-media img { width: 100%; height: 100%; object-fit: cover; }
  .cw-bp-form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-bottom: 16px;
  }
  .cw-bp-field {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .cw-bp-field--full { grid-column: 1 / -1; }
  .cw-bp-field label { font-size: 12px; font-weight: 700; color: var(--bp-muted); }

  /* Floating WhatsApp */
  .cw-bp-wa-float {
    position: fixed;
    right: 20px;
    bottom: 20px;
    z-index: 60;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
    border-radius: 999px;
    background: #16a34a;
    color: #ffffff;
    text-decoration: none;
    font-size: 13px;
    font-weight: 800;
    box-shadow: 0 10px 25px rgba(22, 163, 74, 0.35);
    transition: transform 140ms ease;
  }
  .cw-bp-wa-float:hover { transform: translateY(-2px); }

  /* Toast */
  .cw-bp-toast {
    position: fixed;
    left: 50%;
    bottom: 24px;
    transform: translateX(-50%);
    z-index: 110;
    background: #0f172a;
    color: #ffffff;
    padding: 11px 18px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 700;
    box-shadow: var(--bp-shadow-lg);
  }
  .cw-bp-toast[hidden] { display: none; }

  .cw-bp-slot {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }

  /* Responsive */
  @media (max-width: 1024px) {
    .cw-bp-grid { grid-template-columns: repeat(3, 1fr); }
    .cw-bp-trust__grid { grid-template-columns: repeat(2, 1fr); }
    .cw-bp-footer__grid { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 820px) {
    .cw-bp-hero__grid { grid-template-columns: 1fr; }
    .cw-bp-nav { display: none; }
    .cw-bp-search-inline { display: none; }
    .cw-bp-reviews { grid-template-columns: 1fr; }
    .cw-bp-qv-grid { grid-template-columns: 1fr; }
  }
  @media (max-width: 600px) {
    .cw-bp-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
    .cw-bp-trust__grid { grid-template-columns: 1fr; }
    .cw-bp-footer__grid { grid-template-columns: 1fr; }
    .cw-bp-newsletter__form { flex-direction: column; }
    .cw-bp-form-grid { grid-template-columns: 1fr; }
    .cw-bp-promo { padding: 28px 20px; }
  }
  @media (max-width: 400px) {
    .cw-bp-grid { grid-template-columns: 1fr; }
  }
`;

export default {
  manifestVersion: 1,
  id: 'community/boutique-pro-ui',
  name: 'Boutique Pro UI (E-commerce)',
  description:
    'Suite e-commerce complète native-esm : barre d’annonce, catalogue filtrable, fiche produit rapide, panier persistant, code promo, commande WhatsApp, avis, FAQ et newsletter.',
  version: '1.0.0',
  styles: STYLES,
  capabilities: {
    state: { read: [], write: [] },
    actions: { emit: ['navigate', 'toast'] },
    network: { allowedHosts: [] },
  },
  components: {
    BoutiqueProStore: {
      runtime: 'native-esm',
      label: 'Boutique Pro (Complète)',
      description:
        'Boutique e-commerce complète hautement personnalisable (catalogue, recherche, filtres, fiche rapide, panier persistant, code promo, checkout WhatsApp, avis, FAQ, newsletter).',
      category: 'Commerce',
      slots: ['extra'],
      styleParts: ['announcement', 'header', 'hero', 'trust', 'catalog', 'promo', 'reviews', 'faq', 'newsletter', 'footer'],
      props: [
        { name: 'view', label: 'Vue de page', type: 'string', default: 'home' },
        { name: 'themeMode', label: 'Thème (light / dark)', type: 'string', default: 'light' },
        { name: 'brandName', label: 'Nom de la boutique', type: 'string', default: 'Ma Boutique Pro' },
        { name: 'tagline', label: 'Accroche courte', type: 'string', default: 'Des essentiels de qualité livrés chez vous en 24h.' },
        { name: 'primaryColor', label: 'Couleur principale', type: 'color', default: '#0f766e' },
        { name: 'accentColor', label: 'Couleur d’accent', type: 'color', default: '#f59e0b' },
        { name: 'currency', label: 'Devise', type: 'string', default: 'FCFA' },
        { name: 'announcementText', label: 'Barre d’annonce', type: 'string', default: 'Livraison offerte dès 50 000 FCFA — Code BIENVENUE10 (-10%)' },
        { name: 'announcementBadge', label: 'Badge d’annonce', type: 'string', default: 'PROMO' },
        { name: 'heroEyebrow', label: 'Badge hero', type: 'string', default: 'Nouvelle Collection 2026' },
        { name: 'heroTitle', label: 'Titre principal (Hero)', type: 'string', default: 'L’élégance et la qualité, livrées à votre porte.' },
        { name: 'heroSubtitle', label: 'Sous-titre (Hero)', type: 'string', default: 'Découvrez une sélection curatée de pièces durables, accessoires et indispensables du quotidien. Paiement sécurisé ou à la livraison.' },
        { name: 'heroImage', label: 'URL image hero (optionnel)', type: 'string', default: '' },
        { name: 'heroCtaLabel', label: 'Bouton principal Hero', type: 'string', default: 'Découvrir la boutique' },
        { name: 'heroSecondaryLabel', label: 'Bouton secondaire Hero', type: 'string', default: 'Voir les offres' },
        { name: 'catalogTitle', label: 'Titre catalogue', type: 'string', default: 'Nos produits populaires' },
        { name: 'catalogSubtitle', label: 'Sous-titre catalogue', type: 'string', default: 'Filtrez par catégorie, recherchez et ajoutez au panier en un clic.' },
        { name: 'promoKicker', label: 'Surtitre bannière promo', type: 'string', default: 'Offre de bienvenue' },
        { name: 'promoTitle', label: '-10% sur votre première commande', type: 'string', default: '-10% sur votre première commande' },
        { name: 'promoDesc', label: 'Description bannière promo', type: 'string', default: 'Utilisez le code promo dans votre panier pour profiter d’une remise immédiate sur tout le catalogue.' },
        { name: 'promoCode', label: 'Code promo actif', type: 'string', default: 'BIENVENUE10' },
        { name: 'promoPercent', label: 'Pourcentage remise code promo', type: 'number', default: 10 },
        { name: 'shippingFee', label: 'Frais de livraison standard', type: 'number', default: 2000 },
        { name: 'freeShippingThreshold', label: 'Seuil livraison gratuite', type: 'number', default: 50000 },
        { name: 'contactEmail', label: 'Email de contact', type: 'string', default: 'contact@maboutique.com' },
        { name: 'whatsapp', label: 'Numéro WhatsApp', type: 'string', default: '+221770000000' },
        { name: 'city', label: 'Ville / Adresse', type: 'string', default: 'Dakar, Sénégal' },
        { name: 'showAnnouncement', label: 'Afficher barre d’annonce', type: 'boolean', default: true },
        { name: 'showTrust', label: 'Afficher bloc réassurance', type: 'boolean', default: true },
        { name: 'showPromoBanner', label: 'Afficher bannière promo', type: 'boolean', default: true },
        { name: 'showReviews', label: 'Afficher avis clients', type: 'boolean', default: true },
        { name: 'showFaq', label: 'Afficher FAQ', type: 'boolean', default: true },
        { name: 'showNewsletter', label: 'Afficher newsletter', type: 'boolean', default: true },
        { name: 'showWhatsappFloat', label: 'Afficher bouton WhatsApp flottant', type: 'boolean', default: true },
        { name: 'productsJson', label: 'Produits (JSON array)', type: 'string', default: '' },
        { name: 'reviewsJson', label: 'Avis clients (JSON array)', type: 'string', default: '' },
        { name: 'faqsJson', label: 'FAQ (JSON array)', type: 'string', default: '' },
      ],
      events: ['onAddToCart', 'onCheckout', 'onNewsletterSubmit'],
      mount(rootEl, ctx) {
        let latestCtx = ctx;
        const storageKey = 'cw_bp_cart_v1';
        let state = {
          category: 'Tous',
          search: '',
          sort: 'featured',
          promoApplied: false,
          announcementDismissed: false,
          cart: loadCart(storageKey),
          quickViewProduct: null,
          quickViewVariant: '',
          quickViewQty: 1,
          openFaqIndex: 0,
        };
        let toastTimer = null;

        const root = el('div', 'cw-bp-root');

        // Toast
        const toastEl = el('div', 'cw-bp-toast', { hidden: '', role: 'status', 'aria-live': 'polite' });
        const showToast = (msg) => {
          toastEl.textContent = String(msg);
          toastEl.hidden = false;
          if (toastTimer) clearTimeout(toastTimer);
          toastTimer = setTimeout(() => {
            toastEl.hidden = true;
          }, 2600);
          latestCtx?.emit?.('toast', { message: String(msg) });
        };

        // Helpers
        const getProps = () => latestCtx?.props || {};
        const getProducts = () => {
          const parsed = safeJsonParse(getProps().productsJson, null);
          return parsed && parsed.length ? parsed : DEFAULT_PRODUCTS;
        };
        const getReviews = () => {
          const parsed = safeJsonParse(getProps().reviewsJson, null);
          return parsed && parsed.length ? parsed : DEFAULT_REVIEWS;
        };
        const getFaqs = () => {
          const parsed = safeJsonParse(getProps().faqsJson, null);
          return parsed && parsed.length ? parsed : DEFAULT_FAQS;
        };
        const getCurrency = () => String(getProps().currency || 'FCFA');

        const getTotals = () => {
          const p = getProps();
          const subtotal = state.cart.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 1), 0);
          const pct = Math.max(0, Math.min(90, Number(p.promoPercent) || 10));
          const discount = state.promoApplied ? Math.round((subtotal * pct) / 100) : 0;
          const freeAt = Math.max(0, Number(p.freeShippingThreshold) || 0);
          const fee = Math.max(0, Number(p.shippingFee) || 0);
          const afterDiscount = Math.max(0, subtotal - discount);
          const shipping = subtotal === 0 ? 0 : freeAt > 0 && afterDiscount >= freeAt ? 0 : fee;
          const total = afterDiscount + shipping;
          const count = state.cart.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
          return { subtotal, discount, shipping, total, count, freeAt, afterDiscount, pct };
        };

        const addToCart = (product, variant, qty = 1) => {
          const v = String(variant || (Array.isArray(product.variants) && product.variants[0]) || 'Standard');
          const key = `${product.id}__${v}`;
          const existing = state.cart.find((c) => c.key === key);
          if (existing) {
            existing.qty += qty;
          } else {
            state.cart.push({
              key,
              id: product.id,
              name: product.name,
              price: Number(product.price) || 0,
              variant: v,
              qty,
              image: product.image || '',
              tone: product.tone || 'linear-gradient(135deg, #0f766e, #0f172a)',
            });
          }
          saveCart(storageKey, state.cart);
          renderCart();
          updateCartBadge();
          showToast(`Ajouté au panier : ${product.name}`);
          latestCtx?.emit?.('onAddToCart', { id: product.id, name: product.name, variant: v, qty });
        };

        // --- Build DOM skeleton ---
        // Announcement
        const announcement = el('div', 'cw-bp-announcement', { 'data-cicaw-part': 'announcement' });
        const annBadge = el('span', 'cw-bp-announcement__badge');
        const annText = el('span');
        const annClose = el('button', 'cw-bp-announcement__close', { type: 'button', 'aria-label': 'Fermer', text: '×' });
        annClose.addEventListener('click', () => {
          state.announcementDismissed = true;
          announcement.hidden = true;
        });
        announcement.append(annBadge, annText, annClose);

        // Header
        const header = el('header', 'cw-bp-header', { 'data-cicaw-part': 'header' });
        const headerInner = el('div', 'cw-bp-container cw-bp-header__inner');
        const brandLink = el('a', 'cw-bp-brand', { href: '#top' });
        const brandDot = el('span', 'cw-bp-brand__dot');
        const brandLabel = el('span');
        brandLink.append(brandDot, brandLabel);

        const nav = el('nav', 'cw-bp-nav', { 'aria-label': 'Navigation principale' });
        const navLinks = [
          ['Catalogue', '#catalogue'],
          ['Avantages', '#avantages'],
          ['Avis', '#avis'],
          ['FAQ', '#faq'],
          ['Contact', '#contact'],
        ].map(([label, href]) => el('a', 'cw-bp-nav__link', { href, text: label }));
        nav.append(...navLinks);

        const headerActions = el('div', 'cw-bp-header__actions');
        const searchBox = el('div', 'cw-bp-search-inline');
        const searchInput = el('input', '', { type: 'search', placeholder: 'Rechercher un produit…', 'aria-label': 'Rechercher' });
        searchBox.append(searchInput);

        const cartBtn = el('button', 'cw-bp-cart-btn', { type: 'button', 'aria-label': 'Ouvrir le panier' });
        const cartBtnLabel = el('span', '', { text: 'Panier' });
        const cartBadge = el('span', 'cw-bp-cart-badge', { text: '0' });
        cartBtn.append(cartBtnLabel, cartBadge);
        headerActions.append(searchBox, cartBtn);
        headerInner.append(brandLink, nav, headerActions);
        header.append(headerInner);

        // Hero
        const hero = el('section', 'cw-bp-hero', { id: 'top', 'data-cicaw-part': 'hero' });
        const heroContainer = el('div', 'cw-bp-container cw-bp-hero__grid');
        const heroLeft = el('div');
        const heroEyebrow = el('div', 'cw-bp-hero__eyebrow');
        const heroTitle = el('h1', 'cw-bp-hero__title');
        const heroSub = el('p', 'cw-bp-hero__subtitle');
        const heroCtas = el('div', 'cw-bp-hero__ctas');
        const heroCta1 = el('a', 'cw-bp-btn cw-bp-btn--primary', { href: '#catalogue' });
        const heroCta2 = el('a', 'cw-bp-btn cw-bp-btn--secondary', { href: '#promo' });
        heroCtas.append(heroCta1, heroCta2);

        const heroStats = el('div', 'cw-bp-hero__stats');
        [
          ['4.9/5', 'Satisfaction client'],
          ['24h', 'Livraison express'],
          ['100%', 'Paiement sécurisé'],
        ].forEach(([val, lbl]) => {
          const item = el('div');
          item.append(el('div', 'cw-bp-stat__val', { text: val }), el('div', 'cw-bp-stat__lbl', { text: lbl }));
          heroStats.append(item);
        });
        heroLeft.append(heroEyebrow, heroTitle, heroSub, heroCtas, heroStats);

        const heroVisual = el('div', 'cw-bp-hero__visual');
        const heroImg = el('img', '', { alt: 'Collection mise en avant', hidden: '' });
        const heroCard = el('div', 'cw-bp-hero__card');
        const heroCardInfo = el('div');
        const heroCardTitle = el('div', 'cw-bp-hero__card-title', { text: 'Sélection du moment' });
        const heroCardSub = el('div', 'cw-bp-hero__card-sub', { text: 'Expédition le jour même' });
        heroCardInfo.append(heroCardTitle, heroCardSub);
        const heroCardPill = el('div', 'cw-bp-hero__card-pill', { text: '-10% BIENVENUE' });
        heroCard.append(heroCardInfo, heroCardPill);
        heroVisual.append(heroImg, heroCard);
        heroContainer.append(heroLeft, heroVisual);
        hero.append(heroContainer);

        // Trust Strip
        const trust = el('section', 'cw-bp-trust', { id: 'avantages', 'data-cicaw-part': 'trust' });
        const trustContainer = el('div', 'cw-bp-container cw-bp-trust__grid');
        [
          ['🚚', 'Livraison rapide', '24h–48h chez vous ou en point relais'],
          ['💳', 'Paiement flexible', 'Wave, Orange Money, CB ou espèces'],
          ['↩️', 'Retours faciles', '14 jours pour changer d’avis'],
          ['💬', 'Support dédié', 'Réponse rapide sur WhatsApp'],
        ].forEach(([icon, t, d]) => {
          const item = el('div', 'cw-bp-trust__item');
          const ic = el('div', 'cw-bp-trust__icon', { text: icon, 'aria-hidden': 'true' });
          const txt = el('div');
          txt.append(el('div', 'cw-bp-trust__title', { text: t }), el('div', 'cw-bp-trust__desc', { text: d }));
          item.append(ic, txt);
          trustContainer.append(item);
        });
        trust.append(trustContainer);

        // Catalog Section
        const catalog = el('section', 'cw-bp-section', { id: 'catalogue', 'data-cicaw-part': 'catalog' });
        const catalogContainer = el('div', 'cw-bp-container');
        const catalogHead = el('div', 'cw-bp-section__head');
        const catalogHeadText = el('div');
        const catalogTitle = el('h2', 'cw-bp-section__title');
        const catalogSub = el('p', 'cw-bp-section__sub');
        catalogHeadText.append(catalogTitle, catalogSub);
        const catalogCount = el('span', '', { style: 'font-size:13px;font-weight:700;color:var(--bp-muted);' });
        catalogHead.append(catalogHeadText, catalogCount);

        const toolbar = el('div', 'cw-bp-toolbar');
        const chipsWrap = el('div', 'cw-bp-chips');
        const sortSelect = el('select', 'cw-bp-sort', { 'aria-label': 'Trier les produits' });
        [
          ['featured', 'Trier : Populaires'],
          ['price-asc', 'Prix : croissant'],
          ['price-desc', 'Prix : décroissant'],
          ['rating', 'Mieux notés'],
        ].forEach(([val, lbl]) => {
          const opt = el('option', '', { value: val, text: lbl });
          sortSelect.append(opt);
        });
        toolbar.append(chipsWrap, sortSelect);

        const productGrid = el('div', 'cw-bp-grid');
        catalogContainer.append(catalogHead, toolbar, productGrid);
        catalog.append(catalogContainer);

        // Promo Section
        const promoSection = el('section', 'cw-bp-section', { id: 'promo', 'data-cicaw-part': 'promo' });
        const promoContainer = el('div', 'cw-bp-container');
        const promoBox = el('div', 'cw-bp-promo');
        const promoLeft = el('div');
        const promoKicker = el('div', 'cw-bp-promo__kicker');
        const promoTitle = el('h2', 'cw-bp-promo__title');
        const promoDesc = el('p', 'cw-bp-promo__desc');
        promoLeft.append(promoKicker, promoTitle, promoDesc);

        const promoRight = el('div', 'cw-bp-promo__code-box');
        const promoCodeEl = el('div', 'cw-bp-promo__code');
        const promoCopyBtn = el('button', 'cw-bp-btn cw-bp-btn--secondary cw-bp-btn--sm', { type: 'button', text: 'Appliquer au panier' });
        promoCopyBtn.addEventListener('click', () => {
          state.promoApplied = true;
          renderCart();
          showToast(`Code ${String(getProps().promoCode || 'BIENVENUE10')} appliqué !`);
        });
        promoRight.append(promoCodeEl, promoCopyBtn);
        promoBox.append(promoLeft, promoRight);
        promoContainer.append(promoBox);
        promoSection.append(promoContainer);

        // Reviews Section
        const reviewsSection = el('section', 'cw-bp-section cw-bp-section--surface', { id: 'avis', 'data-cicaw-part': 'reviews' });
        const reviewsContainer = el('div', 'cw-bp-container');
        const reviewsHead = el('div', 'cw-bp-section__head');
        const rText = el('div');
        rText.append(
          el('h2', 'cw-bp-section__title', { text: 'Ils nous font confiance' }),
          el('p', 'cw-bp-section__sub', { text: 'Avis vérifiés de nos clients.' })
        );
        reviewsHead.append(rText);
        const reviewsGrid = el('div', 'cw-bp-reviews');
        reviewsContainer.append(reviewsHead, reviewsGrid);
        reviewsSection.append(reviewsContainer);

        // FAQ Section
        const faqSection = el('section', 'cw-bp-section', { id: 'faq', 'data-cicaw-part': 'faq' });
        const faqContainer = el('div', 'cw-bp-container');
        const faqHead = el('div', 'cw-bp-section__head');
        faqHead.style.justifyContent = 'center';
        faqHead.style.textAlign = 'center';
        const faqText = el('div');
        faqText.append(
          el('h2', 'cw-bp-section__title', { text: 'Questions fréquentes' }),
          el('p', 'cw-bp-section__sub', { text: 'Tout savoir sur la livraison, les paiements et les retours.' })
        );
        faqHead.append(faqText);
        const faqList = el('div', 'cw-bp-faq');
        faqContainer.append(faqHead, faqList);
        faqSection.append(faqContainer);

        // Newsletter
        const newsletterSection = el('section', 'cw-bp-section', { 'data-cicaw-part': 'newsletter' });
        const nlContainer = el('div', 'cw-bp-container');
        const nlBox = el('div', 'cw-bp-newsletter');
        nlBox.append(
          el('h2', 'cw-bp-section__title', { text: 'Recevez nos offres privées' }),
          el('p', 'cw-bp-section__sub', { text: 'Inscrivez-vous pour obtenir en avant-première nos nouveautés et codes promo.' })
        );
        const nlForm = el('form', 'cw-bp-newsletter__form');
        const nlInput = el('input', 'cw-bp-input', { type: 'email', placeholder: 'votre@email.com', required: '', 'aria-label': 'Email newsletter' });
        const nlBtn = el('button', 'cw-bp-btn cw-bp-btn--primary', { type: 'submit', text: 'S’inscrire' });
        nlForm.append(nlInput, nlBtn);
        const nlFeedback = el('div', 'cw-bp-feedback', { hidden: '' });
        nlForm.addEventListener('submit', (ev) => {
          ev.preventDefault();
          const email = nlInput.value.trim();
          if (!email) return;
          nlFeedback.textContent = `Merci ! ${email} est bien inscrit à la newsletter.`;
          nlFeedback.hidden = false;
          nlInput.value = '';
          latestCtx?.emit?.('onNewsletterSubmit', { email });
        });
        nlBox.append(nlForm, nlFeedback);
        nlContainer.append(nlBox);
        newsletterSection.append(nlContainer);

        // Extra Studio slot
        const slotEl = el('div', 'cw-bp-slot', { 'data-cicaw-slot': 'extra' });

        // Footer
        const footer = el('footer', 'cw-bp-footer', { id: 'contact', 'data-cicaw-part': 'footer' });
        const footerContainer = el('div', 'cw-bp-container');
        const footerGrid = el('div', 'cw-bp-footer__grid');

        const fCol1 = el('div');
        const fBrand = el('div', '', { style: 'font-size:20px;font-weight:900;' });
        const fTagline = el('p', 'cw-bp-footer__text');
        const payBadges = el('div', 'cw-bp-pay-badges');
        ['Wave', 'Orange Money', 'Visa / Mastercard', 'À la livraison'].forEach((m) => {
          payBadges.append(el('span', 'cw-bp-pay-badge', { text: m }));
        });
        fCol1.append(fBrand, fTagline, payBadges);

        const fCol2 = el('div');
        fCol2.append(el('h3', 'cw-bp-footer__heading', { text: 'Boutique' }));
        const fList2 = el('ul', 'cw-bp-footer__list');
        [
          ['Accueil', '#top'],
          ['Catalogue', '#catalogue'],
          ['Offres spéciales', '#promo'],
          ['Avis clients', '#avis'],
        ].forEach(([l, h]) => {
          const li = el('li');
          li.append(el('a', 'cw-bp-footer__link', { href: h, text: l }));
          fList2.append(li);
        });
        fCol2.append(fList2);

        const fCol3 = el('div');
        fCol3.append(el('h3', 'cw-bp-footer__heading', { text: 'Aide' }));
        const fList3 = el('ul', 'cw-bp-footer__list');
        [
          ['Livraison & délais', '#faq'],
          ['Retours & échanges', '#faq'],
          ['Paiements sécurisés', '#faq'],
          ['Questions fréquentes', '#faq'],
        ].forEach(([l, h]) => {
          const li = el('li');
          li.append(el('a', 'cw-bp-footer__link', { href: h, text: l }));
          fList3.append(li);
        });
        fCol3.append(fList3);

        const fCol4 = el('div');
        fCol4.append(el('h3', 'cw-bp-footer__heading', { text: 'Contact' }));
        const fList4 = el('ul', 'cw-bp-footer__list');
        const fEmailLink = el('a', 'cw-bp-footer__link');
        const fWaLink = el('a', 'cw-bp-footer__link', { target: '_blank', rel: 'noopener noreferrer' });
        const fCityEl = el('span', 'cw-bp-footer__link', { style: 'color:#94a3b8;' });
        [fEmailLink, fWaLink, fCityEl].forEach((node) => {
          const li = el('li');
          li.append(node);
          fList4.append(li);
        });
        fCol4.append(fList4);

        footerGrid.append(fCol1, fCol2, fCol3, fCol4);
        const footerBottom = el('div', 'cw-bp-footer__bottom');
        const fCopyright = el('span');
        const fPowered = el('span', '', { text: 'Propulsé par Cicaw SDUI' });
        footerBottom.append(fCopyright, fPowered);
        footerContainer.append(footerGrid, footerBottom);
        footer.append(footerContainer);

        // Floating WhatsApp
        const waFloat = el('a', 'cw-bp-wa-float', { target: '_blank', rel: 'noopener noreferrer', text: '💬 WhatsApp' });

        // --- Cart Drawer ---
        const cartOverlay = el('div', 'cw-bp-overlay', { hidden: '' });
        const drawer = el('aside', 'cw-bp-drawer', { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Panier' });
        const drawerHead = el('div', 'cw-bp-drawer__head');
        const drawerTitle = el('h3', 'cw-bp-drawer__title', { text: 'Votre panier' });
        const drawerClose = el('button', 'cw-bp-close', { type: 'button', 'aria-label': 'Fermer le panier', text: '×' });
        drawerHead.append(drawerTitle, drawerClose);

        const shipBar = el('div', 'cw-bp-ship-bar');
        const shipText = el('div');
        const shipTrack = el('div', 'cw-bp-ship-track');
        const shipFill = el('div', 'cw-bp-ship-fill');
        shipTrack.append(shipFill);
        shipBar.append(shipText, shipTrack);

        const drawerBody = el('div', 'cw-bp-drawer__body');

        const drawerFoot = el('div', 'cw-bp-drawer__foot');
        const promoRow = el('div', 'cw-bp-promo-row');
        const promoInput = el('input', 'cw-bp-input', { type: 'text', placeholder: 'Code promo (ex. BIENVENUE10)', style: 'height:38px;' });
        const promoApply = el('button', 'cw-bp-btn cw-bp-btn--secondary cw-bp-btn--sm', { type: 'button', text: 'Appliquer' });
        promoRow.append(promoInput, promoApply);

        const sumSubtotal = el('div', 'cw-bp-summary-row');
        const sumDiscount = el('div', 'cw-bp-summary-row');
        const sumShipping = el('div', 'cw-bp-summary-row');
        const sumTotal = el('div', 'cw-bp-summary-row cw-bp-summary-row--total');

        const checkoutBtn = el('button', 'cw-bp-btn cw-bp-btn--primary cw-bp-btn--block', { type: 'button', text: 'Finaliser la commande' });
        const waOrderBtn = el('button', 'cw-bp-btn cw-bp-btn--whatsapp cw-bp-btn--block', { type: 'button', text: 'Commander via WhatsApp' });
        drawerFoot.append(promoRow, sumSubtotal, sumDiscount, sumShipping, sumTotal, checkoutBtn, waOrderBtn);

        drawer.append(drawerHead, shipBar, drawerBody, drawerFoot);
        cartOverlay.append(drawer);

        // --- Quick View Modal ---
        const qvOverlay = el('div', 'cw-bp-overlay cw-bp-overlay--center', { hidden: '' });
        const qvModal = el('div', 'cw-bp-modal', { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Détails produit' });
        const qvClose = el('button', 'cw-bp-close', {
          type: 'button',
          'aria-label': 'Fermer',
          text: '×',
          style: 'position:absolute;top:14px;right:14px;z-index:2;',
        });
        const qvContent = el('div', 'cw-bp-qv-grid');
        qvModal.append(qvClose, qvContent);
        qvOverlay.append(qvModal);

        // --- Checkout Modal ---
        const coOverlay = el('div', 'cw-bp-overlay cw-bp-overlay--center', { hidden: '' });
        const coModal = el('div', 'cw-bp-modal', { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Commande' });
        const coClose = el('button', 'cw-bp-close', {
          type: 'button',
          'aria-label': 'Fermer',
          text: '×',
          style: 'position:absolute;top:14px;right:14px;',
        });
        const coTitle = el('h3', '', { style: 'margin:0 0 6px;font-size:22px;font-weight:900;', text: 'Finaliser votre commande' });
        const coSub = el('p', '', { style: 'margin:0 0 20px;font-size:14px;color:var(--bp-muted);', text: 'Renseignez vos coordonnées de livraison.' });
        const coForm = el('form');
        const coGrid = el('div', 'cw-bp-form-grid');

        const mkField = (labelText, inputAttrs, full) => {
          const wrap = el('div', full ? 'cw-bp-field cw-bp-field--full' : 'cw-bp-field');
          wrap.append(el('label', '', { text: labelText }));
          const inp = el('input', 'cw-bp-input', inputAttrs);
          wrap.append(inp);
          return { wrap, inp };
        };
        const fName = mkField('Nom complet *', { type: 'text', required: '', placeholder: 'Ex. Aminata Diop' });
        const fPhone = mkField('Téléphone / WhatsApp *', { type: 'tel', required: '', placeholder: '+221 77 000 00 00' });
        const fCity = mkField('Ville *', { type: 'text', required: '', placeholder: 'Dakar' });
        const fPayWrap = el('div', 'cw-bp-field');
        fPayWrap.append(el('label', '', { text: 'Mode de paiement' }));
        const fPay = el('select', 'cw-bp-input');
        ['Wave', 'Orange Money', 'Paiement à la livraison (Espèces)', 'Carte bancaire'].forEach((m) => {
          fPay.append(el('option', '', { value: m, text: m }));
        });
        fPayWrap.append(fPay);
        const fAddress = mkField('Adresse de livraison *', { type: 'text', required: '', placeholder: 'Quartier, rue, repère…' }, true);
        coGrid.append(fName.wrap, fPhone.wrap, fCity.wrap, fPayWrap, fAddress.wrap);

        const coTotalBox = el('div', '', {
          style: 'padding:12px 14px;border-radius:10px;background:var(--bp-surface);border:1px solid var(--bp-border);margin-bottom:14px;font-weight:800;display:flex;justify-content:space-between;',
        });
        const coConfirm = el('button', 'cw-bp-btn cw-bp-btn--primary cw-bp-btn--block', { type: 'submit', text: 'Confirmer la commande' });
        const coDone = el('div', '', { hidden: '', style: 'text-align:center;padding:18px 8px;' });
        coForm.append(coGrid, coTotalBox, coConfirm);
        coModal.append(coClose, coTitle, coSub, coForm, coDone);
        coOverlay.append(coModal);

        // Assemble root
        root.append(
          announcement,
          header,
          hero,
          trust,
          catalog,
          promoSection,
          reviewsSection,
          faqSection,
          newsletterSection,
          slotEl,
          footer,
          waFloat,
          cartOverlay,
          qvOverlay,
          coOverlay,
          toastEl
        );
        rootEl.replaceChildren(root);

        // --- Render Functions ---
        const updateCartBadge = () => {
          const { count } = getTotals();
          cartBadge.textContent = String(count);
        };

        const openCart = () => {
          renderCart();
          cartOverlay.hidden = false;
        };
        const closeCart = () => {
          cartOverlay.hidden = true;
        };

        const openQuickView = (product) => {
          state.quickViewProduct = product;
          state.quickViewVariant = Array.isArray(product.variants) && product.variants[0] ? product.variants[0] : 'Standard';
          state.quickViewQty = 1;
          renderQuickView();
          qvOverlay.hidden = false;
        };
        const closeQuickView = () => {
          qvOverlay.hidden = true;
        };

        const buildWhatsappOrderUrl = (customerInfo) => {
          const p = getProps();
          const cur = getCurrency();
          const totals = getTotals();
          const waDigits = String(p.whatsapp || '+221770000000').replace(/\D+/g, '');
          const lines = [`Bonjour ${String(p.brandName || 'Ma Boutique')}, je souhaite passer commande :`, ''];
          state.cart.forEach((item) => {
            lines.push(`• ${item.qty}x ${item.name} (${item.variant}) — ${formatMoney(item.price * item.qty, cur)}`);
          });
          lines.push('');
          if (totals.discount > 0) lines.push(`Remise : -${formatMoney(totals.discount, cur)}`);
          lines.push(`Livraison : ${totals.shipping === 0 ? 'Offerte' : formatMoney(totals.shipping, cur)}`);
          lines.push(`Total : ${formatMoney(totals.total, cur)}`);
          if (customerInfo) {
            lines.push('');
            lines.push(`Client : ${customerInfo.name}`);
            lines.push(`Tél : ${customerInfo.phone}`);
            lines.push(`Livraison : ${customerInfo.address}, ${customerInfo.city}`);
            lines.push(`Paiement : ${customerInfo.payment}`);
          }
          const msg = encodeURIComponent(lines.join('\n'));
          return waDigits ? `https://wa.me/${waDigits}?text=${msg}` : '#contact';
        };

        const renderQuickView = () => {
          const prod = state.quickViewProduct;
          if (!prod) return;
          const cur = getCurrency();
          const media = el('div', 'cw-bp-qv-media');
          if (prod.image) {
            media.append(el('img', '', { src: prod.image, alt: prod.name }));
          } else {
            media.style.background = prod.tone || 'linear-gradient(135deg, #0f766e, #0f172a)';
            media.textContent = String(prod.name || 'P').slice(0, 1).toUpperCase();
          }

          const right = el('div');
          right.append(
            el('div', 'cw-bp-card__cat', { text: prod.category || 'Catalogue' }),
            el('h3', '', { style: 'margin:6px 0 8px;font-size:24px;font-weight:900;line-height:1.2;', text: prod.name }),
            el('div', 'cw-bp-card__rating', { text: `${makeStars(prod.rating)} `, style: 'margin-bottom:12px;' })
          );
          right.lastChild.append(el('span', '', { text: `${prod.rating || 5} (${prod.reviews || 0} avis)` }));

          const priceRow = el('div', 'cw-bp-card__price-row', { style: 'padding-top:0;margin-bottom:14px;' });
          priceRow.append(el('span', 'cw-bp-price', { style: 'font-size:22px;', text: formatMoney(prod.price, cur) }));
          if (prod.compareAt && prod.compareAt > prod.price) {
            priceRow.append(el('span', 'cw-bp-compare', { text: formatMoney(prod.compareAt, cur) }));
          }
          right.append(priceRow);
          right.append(el('p', '', { style: 'margin:0 0 16px;font-size:14px;color:var(--bp-muted);line-height:1.6;', text: prod.description || '' }));

          if (Array.isArray(prod.variants) && prod.variants.length) {
            const vLabel = el('div', '', { style: 'font-size:12px;font-weight:800;margin-bottom:8px;', text: 'Variante / Taille' });
            const vRow = el('div', 'cw-bp-chips', { style: 'margin-bottom:18px;' });
            prod.variants.forEach((v) => {
              const chip = el('button', 'cw-bp-chip', { type: 'button', text: v, 'data-active': String(state.quickViewVariant === v) });
              chip.addEventListener('click', () => {
                state.quickViewVariant = v;
                renderQuickView();
              });
              vRow.append(chip);
            });
            right.append(vLabel, vRow);
          }

          const addRow = el('div', '', { style: 'display:flex;gap:12px;align-items:center;' });
          const qtyWrap = el('div', 'cw-bp-qty', { style: 'height:44px;' });
          const qMinus = el('button', '', { type: 'button', text: '−', style: 'width:36px;height:44px;' });
          const qVal = el('span', '', { text: String(state.quickViewQty) });
          const qPlus = el('button', '', { type: 'button', text: '+', style: 'width:36px;height:44px;' });
          qMinus.addEventListener('click', () => {
            state.quickViewQty = Math.max(1, state.quickViewQty - 1);
            qVal.textContent = String(state.quickViewQty);
          });
          qPlus.addEventListener('click', () => {
            state.quickViewQty += 1;
            qVal.textContent = String(state.quickViewQty);
          });
          qtyWrap.append(qMinus, qVal, qPlus);

          const addBtn = el('button', 'cw-bp-btn cw-bp-btn--primary', {
            type: 'button',
            style: 'flex:1;',
            text: `Ajouter — ${formatMoney(prod.price * state.quickViewQty, cur)}`,
          });
          qMinus.addEventListener('click', () => {
            addBtn.textContent = `Ajouter — ${formatMoney(prod.price * state.quickViewQty, cur)}`;
          });
          qPlus.addEventListener('click', () => {
            addBtn.textContent = `Ajouter — ${formatMoney(prod.price * state.quickViewQty, cur)}`;
          });
          addBtn.addEventListener('click', () => {
            addToCart(prod, state.quickViewVariant, state.quickViewQty);
            closeQuickView();
            openCart();
          });
          addRow.append(qtyWrap, addBtn);
          right.append(addRow);

          qvContent.replaceChildren(media, right);
        };

        const renderCart = () => {
          const p = getProps();
          const cur = getCurrency();
          const totals = getTotals();

          if (totals.freeAt > 0) {
            shipBar.hidden = false;
            const remaining = Math.max(0, totals.freeAt - totals.afterDiscount);
            shipText.textContent =
              remaining === 0 && totals.subtotal > 0
                ? '🎉 Félicitations ! Vous bénéficiez de la livraison gratuite.'
                : `Plus que ${formatMoney(remaining, cur)} pour profiter de la livraison gratuite.`;
            const pct = totals.freeAt > 0 ? Math.min(100, Math.round((totals.afterDiscount / totals.freeAt) * 100)) : 0;
            shipFill.style.width = `${pct}%`;
          } else {
            shipBar.hidden = true;
          }

          if (!state.cart.length) {
            drawerBody.replaceChildren(
              el('div', 'cw-bp-empty', {
                text: 'Votre panier est vide. Découvrez nos produits et ajoutez vos coups de cœur !',
              })
            );
            checkoutBtn.disabled = true;
            waOrderBtn.disabled = true;
          } else {
            checkoutBtn.disabled = false;
            waOrderBtn.disabled = false;
            const nodes = state.cart.map((item) => {
              const row = el('div', 'cw-bp-cart-item');
              const thumb = el('div', 'cw-bp-cart-thumb');
              if (item.image) {
                thumb.append(el('img', '', { src: item.image, alt: item.name }));
              } else {
                thumb.style.background = item.tone || 'linear-gradient(135deg, #0f766e, #0f172a)';
                thumb.textContent = String(item.name || 'P').slice(0, 1).toUpperCase();
              }

              const info = el('div', 'cw-bp-cart-info');
              info.append(
                el('div', 'cw-bp-cart-name', { text: item.name }),
                el('div', 'cw-bp-cart-meta', { text: `${item.variant} • ${formatMoney(item.price, cur)}` })
              );
              const controls = el('div', '', { style: 'display:flex;align-items:center;justify-content:space-between;' });
              const qtyWrap = el('div', 'cw-bp-qty');
              const minus = el('button', '', { type: 'button', text: '−' });
              const qSpan = el('span', '', { text: String(item.qty) });
              const plus = el('button', '', { type: 'button', text: '+' });
              minus.addEventListener('click', () => {
                if (item.qty <= 1) {
                  state.cart = state.cart.filter((c) => c.key !== item.key);
                } else {
                  item.qty -= 1;
                }
                saveCart(storageKey, state.cart);
                updateCartBadge();
                renderCart();
              });
              plus.addEventListener('click', () => {
                item.qty += 1;
                saveCart(storageKey, state.cart);
                updateCartBadge();
                renderCart();
              });
              qtyWrap.append(minus, qSpan, plus);

              const del = el('button', '', {
                type: 'button',
                text: 'Supprimer',
                style: 'background:transparent;border:0;color:#dc2626;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit;',
              });
              del.addEventListener('click', () => {
                state.cart = state.cart.filter((c) => c.key !== item.key);
                saveCart(storageKey, state.cart);
                updateCartBadge();
                renderCart();
              });
              controls.append(qtyWrap, del);
              info.append(controls);
              row.append(thumb, info);
              return row;
            });
            drawerBody.replaceChildren(...nodes);
          }

          sumSubtotal.replaceChildren(el('span', '', { text: 'Sous-total' }), el('span', '', { text: formatMoney(totals.subtotal, cur) }));
          sumDiscount.hidden = totals.discount <= 0;
          sumDiscount.replaceChildren(
            el('span', '', { text: `Remise (${String(p.promoCode || 'PROMO')} -${totals.pct}%)` }),
            el('span', '', { style: 'color:#16a34a;font-weight:700;', text: `-${formatMoney(totals.discount, cur)}` })
          );
          sumShipping.replaceChildren(
            el('span', '', { text: 'Livraison' }),
            el('span', '', { text: totals.shipping === 0 && totals.subtotal > 0 ? 'Offerte' : formatMoney(totals.shipping, cur) })
          );
          sumTotal.replaceChildren(el('span', '', { text: 'Total' }), el('span', '', { text: formatMoney(totals.total, cur) }));
          updateCartBadge();
        };

        const renderCatalog = () => {
          const products = getProducts();
          const cur = getCurrency();
          const cats = ['Tous', ...Array.from(new Set(products.map((p) => String(p.category || 'Autres'))))];

          chipsWrap.replaceChildren(
            ...cats.map((c) => {
              const chip = el('button', 'cw-bp-chip', { type: 'button', text: c, 'data-active': String(state.category === c) });
              chip.addEventListener('click', () => {
                state.category = c;
                renderCatalog();
              });
              return chip;
            })
          );

          const q = state.search.trim().toLowerCase();
          let list = products.filter((prod) => {
            const matchCat = state.category === 'Tous' || String(prod.category || 'Autres') === state.category;
            const matchSearch =
              !q ||
              String(prod.name || '').toLowerCase().includes(q) ||
              String(prod.category || '').toLowerCase().includes(q) ||
              String(prod.description || '').toLowerCase().includes(q);
            return matchCat && matchSearch;
          });

          if (state.sort === 'price-asc') list = [...list].sort((a, b) => (a.price || 0) - (b.price || 0));
          else if (state.sort === 'price-desc') list = [...list].sort((a, b) => (b.price || 0) - (a.price || 0));
          else if (state.sort === 'rating') list = [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));

          catalogCount.textContent = `${list.length} produit${list.length > 1 ? 's' : ''}`;

          if (!list.length) {
            productGrid.replaceChildren(
              el('div', 'cw-bp-empty', { text: 'Aucun produit ne correspond à votre recherche.' })
            );
            return;
          }

          const cards = list.map((prod) => {
            const card = el('article', 'cw-bp-card');
            const media = el('div', 'cw-bp-card__media');
            if (prod.image) {
              media.append(el('img', '', { src: prod.image, alt: prod.name }));
            } else {
              media.style.background = prod.tone || 'linear-gradient(135deg, #0f766e, #0f172a)';
              media.textContent = String(prod.name || 'P').slice(0, 1).toUpperCase();
            }
            if (prod.badge) {
              media.append(el('span', 'cw-bp-card__badge', { text: prod.badge }));
            }
            const quickBtn = el('button', 'cw-bp-card__quick', { type: 'button', text: 'Aperçu rapide' });
            quickBtn.addEventListener('click', (ev) => {
              ev.stopPropagation();
              openQuickView(prod);
            });
            media.append(quickBtn);
            media.addEventListener('click', () => openQuickView(prod));

            const body = el('div', 'cw-bp-card__body');
            body.append(el('div', 'cw-bp-card__cat', { text: prod.category || 'Boutique' }));
            const title = el('h3', 'cw-bp-card__title', { text: prod.name });
            title.addEventListener('click', () => openQuickView(prod));
            body.append(title);

            const rating = el('div', 'cw-bp-card__rating', { text: `${makeStars(prod.rating)} ` });
            rating.append(el('span', '', { text: `(${prod.reviews || 0})` }));
            body.append(rating);

            const priceRow = el('div', 'cw-bp-card__price-row');
            priceRow.append(el('span', 'cw-bp-price', { text: formatMoney(prod.price, cur) }));
            if (prod.compareAt && prod.compareAt > prod.price) {
              priceRow.append(el('span', 'cw-bp-compare', { text: formatMoney(prod.compareAt, cur) }));
            }
            body.append(priceRow);

            const actions = el('div', 'cw-bp-card__actions');
            const addBtn = el('button', 'cw-bp-btn cw-bp-btn--primary cw-bp-btn--sm cw-bp-btn--block', {
              type: 'button',
              text: 'Ajouter au panier',
            });
            addBtn.addEventListener('click', () => addToCart(prod, null, 1));
            actions.append(addBtn);
            body.append(actions);

            card.append(media, body);
            return card;
          });
          productGrid.replaceChildren(...cards);
        };

        const renderReviews = () => {
          const items = getReviews();
          reviewsGrid.replaceChildren(
            ...items.map((r) => {
              const card = el('article', 'cw-bp-review');
              card.append(
                el('div', 'cw-bp-review__stars', { text: makeStars(r.rating || 5) }),
                el('p', 'cw-bp-review__text', { text: `« ${r.text || ''} »` })
              );
              const author = el('div', 'cw-bp-review__author', { text: `${r.name || 'Client'} ` });
              if (r.city) author.append(el('span', 'cw-bp-review__city', { text: `— ${r.city}` }));
              card.append(author);
              return card;
            })
          );
        };

        const renderFaq = () => {
          const items = getFaqs();
          faqList.replaceChildren(
            ...items.map((item, idx) => {
              const wrap = el('div', 'cw-bp-faq-item');
              const isOpen = state.openFaqIndex === idx;
              const qBtn = el('button', 'cw-bp-faq-q', { type: 'button', 'aria-expanded': String(isOpen) });
              qBtn.append(el('span', '', { text: item.q || '' }), el('span', '', { text: isOpen ? '−' : '+' }));
              const ans = el('div', 'cw-bp-faq-a', { text: item.a || '' });
              ans.hidden = !isOpen;
              qBtn.addEventListener('click', () => {
                state.openFaqIndex = state.openFaqIndex === idx ? -1 : idx;
                renderFaq();
              });
              wrap.append(qBtn, ans);
              return wrap;
            })
          );
        };

        // --- Events ---
        const onSearch = () => {
          state.search = searchInput.value;
          renderCatalog();
        };
        const onSort = () => {
          state.sort = sortSelect.value;
          renderCatalog();
        };
        const onPromoApply = () => {
          const expected = String(getProps().promoCode || 'BIENVENUE10').trim().toUpperCase();
          const entered = promoInput.value.trim().toUpperCase();
          if (entered && entered === expected) {
            state.promoApplied = true;
            renderCart();
            showToast(`Code promo ${expected} appliqué !`);
          } else {
            showToast('Code promo invalide.');
          }
        };
        const onCheckoutOpen = () => {
          if (!state.cart.length) return;
          closeCart();
          coForm.hidden = false;
          coDone.hidden = true;
          const totals = getTotals();
          coTotalBox.replaceChildren(
            el('span', '', { text: 'Total à payer' }),
            el('span', '', { text: formatMoney(totals.total, getCurrency()) })
          );
          coOverlay.hidden = false;
        };
        const onWaOrder = () => {
          if (!state.cart.length) return;
          const url = buildWhatsappOrderUrl(null);
          if (url !== '#contact') window.open(url, '_blank', 'noopener,noreferrer');
          latestCtx?.emit?.('onCheckout', { method: 'whatsapp', items: state.cart });
        };
        const onCheckoutSubmit = (ev) => {
          ev.preventDefault();
          const info = {
            name: fName.inp.value.trim(),
            phone: fPhone.inp.value.trim(),
            city: fCity.inp.value.trim(),
            address: fAddress.inp.value.trim(),
            payment: fPay.value,
          };
          const waUrl = buildWhatsappOrderUrl(info);
          const orderRef = `CMD-${Date.now().toString().slice(-6)}`;
          coForm.hidden = true;
          coDone.hidden = false;
          const waConfirmLink = el('a', 'cw-bp-btn cw-bp-btn--whatsapp', {
            href: sanitizeHref(waUrl),
            target: '_blank',
            rel: 'noopener noreferrer',
            text: 'Envoyer le récapitulatif sur WhatsApp',
          });
          coDone.replaceChildren(
            el('div', '', { style: 'font-size:44px;margin-bottom:8px;', text: '✅' }),
            el('h4', '', { style: 'margin:0 0 8px;font-size:20px;font-weight:900;', text: `Commande ${orderRef} enregistrée !` }),
            el('p', '', {
              style: 'margin:0 0 18px;font-size:14px;color:var(--bp-muted);',
              text: `Merci ${info.name}. Notre équipe vous contactera au ${info.phone} pour confirmer la livraison à ${info.city}.`,
            }),
            waConfirmLink
          );
          latestCtx?.emit?.('onCheckout', { orderRef, customer: info, items: state.cart });
          state.cart = [];
          state.promoApplied = false;
          saveCart(storageKey, state.cart);
          renderCart();
        };
        const onKeyDown = (ev) => {
          if (ev.key === 'Escape') {
            closeCart();
            closeQuickView();
            coOverlay.hidden = true;
          }
        };

        searchInput.addEventListener('input', onSearch);
        sortSelect.addEventListener('change', onSort);
        cartBtn.addEventListener('click', openCart);
        drawerClose.addEventListener('click', closeCart);
        cartOverlay.addEventListener('click', (ev) => {
          if (ev.target === cartOverlay) closeCart();
        });
        qvClose.addEventListener('click', closeQuickView);
        qvOverlay.addEventListener('click', (ev) => {
          if (ev.target === qvOverlay) closeQuickView();
        });
        coClose.addEventListener('click', () => {
          coOverlay.hidden = true;
        });
        coOverlay.addEventListener('click', (ev) => {
          if (ev.target === coOverlay) coOverlay.hidden = true;
        });
        promoApply.addEventListener('click', onPromoApply);
        checkoutBtn.addEventListener('click', onCheckoutOpen);
        waOrderBtn.addEventListener('click', onWaOrder);
        coForm.addEventListener('submit', onCheckoutSubmit);
        window.addEventListener('keydown', onKeyDown);

        // --- Sync props ---
        const sync = (nextCtx) => {
          latestCtx = nextCtx;
          const p = nextCtx?.props || {};
          const view = String(p.view || 'home');

          root.setAttribute('data-bp-theme', p.themeMode === 'dark' ? 'dark' : 'light');
          if (p.primaryColor) root.style.setProperty('--bp-primary', String(p.primaryColor));
          if (p.accentColor) root.style.setProperty('--bp-accent', String(p.accentColor));

          const brandName = String(p.brandName || 'Ma Boutique Pro');
          brandDot.textContent = brandName.slice(0, 1).toUpperCase();
          brandLabel.textContent = brandName;
          fBrand.textContent = brandName;
          fTagline.textContent = String(p.tagline || 'Des essentiels de qualité livrés chez vous en 24h.');
          fCopyright.textContent = `© ${new Date().getFullYear()} ${brandName}. Tous droits réservés.`;

          announcement.hidden = state.announcementDismissed || p.showAnnouncement === false;
          annBadge.textContent = String(p.announcementBadge || 'PROMO');
          annText.textContent = String(p.announcementText || 'Livraison offerte dès 50 000 FCFA — Code BIENVENUE10 (-10%)');

          heroEyebrow.textContent = String(p.heroEyebrow || 'Nouvelle Collection 2026');
          heroTitle.textContent = String(p.heroTitle || 'L’élégance et la qualité, livrées à votre porte.');
          heroSub.textContent = String(p.heroSubtitle || 'Découvrez une sélection curatée de pièces durables, accessoires et indispensables du quotidien.');
          heroCta1.textContent = String(p.heroCtaLabel || 'Découvrir la boutique');
          heroCta2.textContent = String(p.heroSecondaryLabel || 'Voir les offres');

          if (p.heroImage) {
            heroImg.src = String(p.heroImage);
            heroImg.hidden = false;
          } else {
            heroImg.hidden = true;
          }

          catalogTitle.textContent = String(p.catalogTitle || 'Nos produits populaires');
          catalogSub.textContent = String(p.catalogSubtitle || 'Filtrez par catégorie, recherchez et ajoutez au panier en un clic.');

          const code = String(p.promoCode || 'BIENVENUE10');
          promoKicker.textContent = String(p.promoKicker || 'Offre de bienvenue');
          promoTitle.textContent = String(p.promoTitle || `-${Number(p.promoPercent) || 10}% sur votre première commande`);
          promoDesc.textContent = String(p.promoDesc || 'Utilisez le code promo dans votre panier pour profiter d’une remise immédiate.');
          promoCodeEl.textContent = code;
          heroCardPill.textContent = `-${Number(p.promoPercent) || 10}% ${code}`;

          const email = String(p.contactEmail || 'contact@maboutique.com').trim();
          fEmailLink.textContent = email;
          fEmailLink.href = `mailto:${email}`;

          const waRaw = String(p.whatsapp || '+221770000000').trim();
          const waDigits = waRaw.replace(/\D+/g, '');
          const waHref = waDigits ? `https://wa.me/${waDigits}` : '#contact';
          fWaLink.textContent = `WhatsApp : ${waRaw}`;
          fWaLink.href = waHref;
          waFloat.href = waHref;
          waFloat.hidden = p.showWhatsappFloat === false;

          fCityEl.textContent = String(p.city || 'Dakar, Sénégal');

          // View mode visibility
          hero.hidden = view === 'catalogue' || view === 'faq';
          trust.hidden = p.showTrust === false || view === 'faq';
          catalog.hidden = view === 'faq';
          promoSection.hidden = p.showPromoBanner === false || view === 'faq';
          reviewsSection.hidden = p.showReviews === false || view === 'catalogue' || view === 'faq';
          faqSection.hidden = p.showFaq === false || view === 'catalogue';
          newsletterSection.hidden = p.showNewsletter === false || view === 'faq';

          renderCatalog();
          renderReviews();
          renderFaq();
          renderCart();
        };

        sync(ctx);

        return {
          update(nextCtx) {
            sync(nextCtx);
          },
          destroy() {
            if (toastTimer) clearTimeout(toastTimer);
            searchInput.removeEventListener('input', onSearch);
            sortSelect.removeEventListener('change', onSort);
            cartBtn.removeEventListener('click', openCart);
            drawerClose.removeEventListener('click', closeCart);
            qvClose.removeEventListener('click', closeQuickView);
            promoApply.removeEventListener('click', onPromoApply);
            checkoutBtn.removeEventListener('click', onCheckoutOpen);
            waOrderBtn.removeEventListener('click', onWaOrder);
            coForm.removeEventListener('submit', onCheckoutSubmit);
            window.removeEventListener('keydown', onKeyDown);
          },
        };
      },
    },
  },
};
