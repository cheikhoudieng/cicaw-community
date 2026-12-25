const DEFAULT_HERO_IMAGE =
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=85';

const DEFAULT_PRODUCTS = [
  {
    id: 'p1',
    name: 'Cabas structuré en cuir',
    category: 'Maroquinerie',
    price: 38500,
    compareAt: 45000,
    badge: 'Essentiel',
    rating: 4.9,
    reviews: 42,
    stock: 14,
    variants: ['Noir', 'Cognac', 'Bordeaux'],
    description:
      'Cuir pleine fleur grainé, doublure en sergé de coton et poche intérieure zippée. Conçu pour tenir sa silhouette au quotidien.',
    image:
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'p2',
    name: 'Chemise en lin lavé',
    category: 'Vêtements',
    price: 22000,
    compareAt: 0,
    badge: 'Nouveau',
    rating: 4.8,
    reviews: 28,
    stock: 20,
    variants: ['S', 'M', 'L', 'XL'],
    description:
      'Lin européen respirant au tombé naturel, col souple et boutons en nacre. Une coupe droite pensée pour les climats chauds.',
    image:
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'p3',
    name: 'Casque audio sans fil',
    category: 'Objets',
    price: 54000,
    compareAt: 69000,
    badge: '-22%',
    rating: 4.7,
    reviews: 65,
    stock: 9,
    variants: ['Noir Mat', 'Argent'],
    description:
      'Réduction active du bruit, autonomie de 38 heures et charge USB-C. Arceau en aluminium brossé et coussinets confort longue durée.',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'p4',
    name: 'Eau de parfum Ambre & Oud',
    category: 'Parfums & Soins',
    price: 29500,
    compareAt: 35000,
    badge: '',
    rating: 5.0,
    reviews: 51,
    stock: 18,
    variants: ['50 ml', '100 ml'],
    description:
      'Notes chaudes d’ambre gris, bois d’oud et cardamome. Flacon en verre épais rechargeable, tenue prolongée.',
    image:
      'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'p5',
    name: 'Montre cadran épuré',
    category: 'Maroquinerie',
    price: 42000,
    compareAt: 0,
    badge: '',
    rating: 4.6,
    reviews: 19,
    stock: 11,
    variants: ['Argent', 'Noir', 'Sable'],
    description:
      'Boîtier fin en acier 316L étanche 5 ATM, verre minéral durci et mouvement quartz japonais silencieux.',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'p6',
    name: 'Routine soin visage',
    category: 'Parfums & Soins',
    price: 18500,
    compareAt: 24000,
    badge: '-23%',
    rating: 4.9,
    reviews: 37,
    stock: 25,
    variants: ['Peau sèche', 'Peau mixte'],
    description:
      'Formule botanique à base de karité brut, huile de baobab pressée à froid et vitamine C stabilisée.',
    image:
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'p7',
    name: 'Enceinte nomade étanche',
    category: 'Objets',
    price: 26000,
    compareAt: 32000,
    badge: 'Offre',
    rating: 4.8,
    reviews: 44,
    stock: 16,
    variants: ['Charbon', 'Ardoise'],
    description:
      'Diffusion 360°, certification IP67 contre l’eau et la poussière, 16 heures d’autonomie en continu.',
    image:
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'p8',
    name: 'Blouson en cuir souple',
    category: 'Vêtements',
    price: 48000,
    compareAt: 0,
    badge: 'Série limitée',
    rating: 4.8,
    reviews: 23,
    stock: 7,
    variants: ['S', 'M', 'L', 'XL'],
    description:
      'Coupe droite intemporelle, cuir souple sélectionné et doublure satinée ton sur ton.',
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85',
  },
];

const DEFAULT_REVIEWS = [
  {
    name: 'Aminata Diop',
    city: 'Dakar',
    rating: 5,
    text: 'Livré le lendemain matin dans un emballage très soigné. Le cuir du cabas est encore plus beau en vrai.',
  },
  {
    name: 'Moussa Kane',
    city: 'Thiès',
    rating: 5,
    text: 'Commande passée en deux minutes sur WhatsApp, paiement à la réception sans aucune complication.',
  },
  {
    name: 'Fatou Sow',
    city: 'Abidjan',
    rating: 5,
    text: 'Les coupes tombent juste et les tissus tiennent vraiment bien au lavage. Je recommande sans hésiter.',
  },
];

const DEFAULT_FAQS = [
  {
    q: 'Quels sont vos délais de livraison ?',
    a: 'Expédition sous 24h ouvrées. Livraison en 24h à 48h dans la capitale et sous 2 à 5 jours ouvrés en région et à l’international.',
  },
  {
    q: 'Quels moyens de paiement acceptez-vous ?',
    a: 'Nous acceptons Wave, Orange Money, les cartes bancaires (Visa, Mastercard) ainsi que le règlement en espèces à la livraison.',
  },
  {
    q: 'Comment effectuer un échange ou un retour ?',
    a: 'Vous disposez de 14 jours à compter de la réception pour échanger une taille ou retourner un article neuf dans son emballage d’origine.',
  },
  {
    q: 'Comment appliquer un code promotionnel ?',
    a: 'Ouvrez votre panier, saisissez le code dans le champ prévu (par exemple BIENVENUE10) puis cliquez sur Appliquer avant de valider.',
  },
];

// Minimal crisp monochrome SVG icon paths (Lucide-compatible stroke style)
const ICON_PATHS = {
  search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'm21 21-4.35-4.35'],
  bag: ['M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z', 'M3 6h18', 'M16 10a4 4 0 0 1-8 0'],
  close: ['M18 6 6 18', 'm6 6 12 12'],
  plus: ['M12 5v14', 'M5 12h14'],
  minus: ['M5 12h14'],
  truck: ['M1 3h15v13H1z', 'M16 8h4l3 3v5h-7V8z', 'M5.5 18.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', 'M18.5 18.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'],
  shield: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', 'm9 12 2 2 4-4'],
  refresh: ['M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8', 'M21 3v5h-5', 'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16', 'M3 21v-5h5'],
  message: ['M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z'],
  arrowRight: ['M5 12h14', 'm12 5 7 7-7 7'],
  check: ['M20 6 9 17l-5-5'],
};

function createIcon(name, size = 16) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.6');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  const paths = ICON_PATHS[name] || [];
  for (const d of paths) {
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', d);
    svg.appendChild(p);
  }
  return svg;
}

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
    // ignore storage restrictions
  }
}

function makeStars(rating) {
  const r = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
  return '★'.repeat(r) + '☆'.repeat(5 - r);
}

const STYLES = `
  .cw-bp-root {
    --bp-primary: var(--cw-primary, #141413);
    --bp-primary-fg: var(--cw-primary-fg, #FAF9F6);
    --bp-accent: var(--cw-accent, #8C5A3C);
    --bp-bg: var(--cw-bg, #FAF9F6);
    --bp-surface: var(--cw-surface, #F2F0EB);
    --bp-surface-strong: #EAE6DE;
    --bp-text: var(--cw-text, #141413);
    --bp-muted: #6A6862;
    --bp-border: var(--cw-border, #E2DFD9);
    --bp-radius: var(--cw-radius, 2px);
    --bp-font: var(--cw-font-sans, "Inter", "Helvetica Neue", Arial, system-ui, sans-serif);
    --bp-serif: "Iowan Old Style", "Palatino Linotype", "Book Antiqua", Georgia, "Times New Roman", serif;

    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: var(--bp-bg);
    color: var(--bp-text);
    font-family: var(--bp-font);
    font-size: 15px;
    line-height: 1.55;
    -webkit-font-smoothing: antialiased;
    container-type: inline-size;
    overflow-x: clip;
  }
  .cw-bp-root *, .cw-bp-root *::before, .cw-bp-root *::after {
    box-sizing: border-box;
  }
  .cw-bp-root[data-bp-theme="dark"] {
    --bp-bg: #111110;
    --bp-surface: #1A1A18;
    --bp-surface-strong: #242421;
    --bp-text: #F4F2ED;
    --bp-muted: #A2A099;
    --bp-border: #2B2A26;
    --bp-primary: #F4F2ED;
    --bp-primary-fg: #111110;
  }
  .cw-bp-container {
    width: 100%;
    max-width: 1320px;
    margin: 0 auto;
    padding: 0 32px;
  }

  /* Announcement Bar */
  .cw-bp-announcement {
    background: #141413;
    color: #F4F2ED;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 9px 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    position: relative;
    text-align: center;
  }
  .cw-bp-announcement__sep {
    opacity: 0.45;
  }
  .cw-bp-announcement__close {
    position: absolute;
    right: 14px;
    top: 50%;
    transform: translateY(-50%);
    background: transparent;
    border: 0;
    color: #A2A099;
    cursor: pointer;
    padding: 4px;
    display: inline-flex;
  }
  .cw-bp-announcement__close:hover { color: #FFFFFF; }

  /* Header */
  .cw-bp-header {
    position: sticky;
    top: 0;
    z-index: 40;
    background: color-mix(in srgb, var(--bp-bg) 94%, transparent);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--bp-border);
  }
  .cw-bp-header__inner {
    height: 72px;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 20px;
  }
  .cw-bp-nav {
    display: flex;
    align-items: center;
    gap: 24px;
  }
  .cw-bp-nav__link {
    text-decoration: none;
    color: var(--bp-text);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    opacity: 0.78;
    transition: opacity 150ms ease;
    white-space: nowrap;
  }
  .cw-bp-nav__link:hover { opacity: 1; }
  .cw-bp-brand {
    text-decoration: none;
    color: var(--bp-text);
    font-family: var(--bp-serif);
    font-size: 24px;
    font-weight: 500;
    letter-spacing: -0.01em;
    text-align: center;
    white-space: nowrap;
  }
  .cw-bp-header__actions {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 18px;
  }
  .cw-bp-search-inline {
    display: flex;
    align-items: center;
    gap: 8px;
    border-bottom: 1px solid var(--bp-border);
    padding-bottom: 4px;
    width: 175px;
    transition: border-color 150ms ease;
  }
  .cw-bp-search-inline:focus-within {
    border-color: var(--bp-text);
  }
  .cw-bp-search-inline svg { color: var(--bp-muted); flex-shrink: 0; }
  .cw-bp-search-inline input {
    border: 0;
    background: transparent;
    color: var(--bp-text);
    font-size: 13px;
    width: 100%;
    outline: none;
    font-family: inherit;
  }
  .cw-bp-search-inline input::placeholder { color: var(--bp-muted); }
  .cw-bp-cart-btn {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    background: transparent;
    border: 0;
    color: var(--bp-text);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    cursor: pointer;
    padding: 6px 2px;
    font-family: inherit;
  }
  .cw-bp-cart-btn:hover { opacity: 0.7; }
  .cw-bp-cart-count {
    font-variant-numeric: tabular-nums;
    font-size: 12px;
    color: var(--bp-muted);
  }

  /* Buttons */
  .cw-bp-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    height: 46px;
    padding: 0 26px;
    border-radius: var(--bp-radius);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    text-decoration: none;
    border: 1px solid transparent;
    cursor: pointer;
    transition: background 180ms ease, color 180ms ease, border-color 180ms ease, opacity 180ms ease;
    font-family: inherit;
  }
  .cw-bp-btn--primary {
    background: var(--bp-primary);
    color: var(--bp-primary-fg);
    border-color: var(--bp-primary);
  }
  .cw-bp-btn--primary:hover { opacity: 0.88; }
  .cw-bp-btn--outline {
    background: transparent;
    color: var(--bp-text);
    border-color: var(--bp-text);
  }
  .cw-bp-btn--outline:hover {
    background: var(--bp-text);
    color: var(--bp-bg);
  }
  .cw-bp-btn--text {
    background: transparent;
    color: var(--bp-text);
    padding: 0;
    height: auto;
    border: 0;
    border-bottom: 1px solid currentColor;
    border-radius: 0;
    padding-bottom: 4px;
  }
  .cw-bp-btn--text:hover { opacity: 0.65; }
  .cw-bp-btn--whatsapp {
    background: #1B4D3E;
    color: #F4F2ED;
    border-color: #1B4D3E;
  }
  .cw-bp-btn--whatsapp:hover { opacity: 0.9; }
  .cw-bp-btn--sm {
    height: 38px;
    padding: 0 18px;
    font-size: 11px;
  }
  .cw-bp-btn--block { width: 100%; }
  .cw-bp-btn:disabled { opacity: 0.4; cursor: not-allowed; }

  /* Hero */
  .cw-bp-hero {
    border-bottom: 1px solid var(--bp-border);
  }
  .cw-bp-hero__grid {
    display: grid;
    grid-template-columns: 1fr 1.08fr;
    min-height: 620px;
  }
  .cw-bp-hero__copy {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 64px 56px 64px max(32px, calc((100vw - 1320px) / 2 + 32px));
    max-width: 680px;
  }
  .cw-bp-hero__eyebrow {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--bp-muted);
    margin-bottom: 20px;
  }
  .cw-bp-hero__title {
    margin: 0 0 22px;
    font-family: var(--bp-serif);
    font-size: clamp(38px, 4.6vw, 62px);
    font-weight: 400;
    line-height: 1.06;
    letter-spacing: -0.02em;
    color: var(--bp-text);
    text-wrap: balance;
  }
  .cw-bp-hero__subtitle {
    margin: 0 0 36px;
    font-size: 15px;
    color: var(--bp-muted);
    max-width: 440px;
    line-height: 1.7;
  }
  .cw-bp-hero__ctas {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 24px;
  }
  .cw-bp-hero__media {
    position: relative;
    background: var(--bp-surface);
    overflow: hidden;
    min-height: 460px;
  }
  .cw-bp-hero__media img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  /* Trust Strip */
  .cw-bp-trust {
    border-bottom: 1px solid var(--bp-border);
    padding: 26px 0;
  }
  .cw-bp-trust__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
  }
  .cw-bp-trust__item {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .cw-bp-trust__icon {
    color: var(--bp-text);
    opacity: 0.78;
    flex-shrink: 0;
    display: inline-flex;
  }
  .cw-bp-trust__title {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--bp-text);
  }
  .cw-bp-trust__desc {
    font-size: 12px;
    color: var(--bp-muted);
  }

  /* Sections */
  .cw-bp-section {
    padding: 80px 0;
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
    margin-bottom: 36px;
  }
  .cw-bp-kicker {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--bp-muted);
    margin-bottom: 10px;
  }
  .cw-bp-section__title {
    margin: 0;
    font-family: var(--bp-serif);
    font-size: clamp(28px, 3.2vw, 40px);
    font-weight: 400;
    letter-spacing: -0.015em;
    line-height: 1.15;
  }
  .cw-bp-section__sub {
    margin: 8px 0 0;
    font-size: 14px;
    color: var(--bp-muted);
    max-width: 520px;
  }

  /* Toolbar / Underline Tabs */
  .cw-bp-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    border-bottom: 1px solid var(--bp-border);
    padding-bottom: 14px;
    margin-bottom: 36px;
  }
  .cw-bp-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
  }
  .cw-bp-tab {
    background: transparent;
    border: 0;
    padding: 0 0 8px;
    margin-bottom: -15px;
    color: var(--bp-muted);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    border-bottom: 2px solid transparent;
    transition: color 150ms ease, border-color 150ms ease;
    font-family: inherit;
  }
  .cw-bp-tab:hover { color: var(--bp-text); }
  .cw-bp-tab[data-active="true"] {
    color: var(--bp-text);
    border-bottom-color: var(--bp-text);
  }
  .cw-bp-sort-wrap {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .cw-bp-count {
    font-size: 12px;
    color: var(--bp-muted);
    font-variant-numeric: tabular-nums;
  }
  .cw-bp-sort {
    border: 0;
    background: transparent;
    color: var(--bp-text);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.04em;
    cursor: pointer;
    outline: none;
    font-family: inherit;
  }

  /* Product Grid (Frameless Editorial) */
  .cw-bp-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 36px 24px;
  }
  .cw-bp-card {
    display: flex;
    flex-direction: column;
  }
  .cw-bp-card__media {
    position: relative;
    aspect-ratio: 4 / 5;
    background: var(--bp-surface);
    overflow: hidden;
    cursor: pointer;
    margin-bottom: 14px;
  }
  .cw-bp-card__media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 480ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .cw-bp-card:hover .cw-bp-card__media img {
    transform: scale(1.035);
  }
  .cw-bp-card__badge {
    position: absolute;
    top: 12px;
    left: 12px;
    background: var(--bp-bg);
    color: var(--bp-text);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 4px 8px;
  }
  .cw-bp-card__quickbar {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    background: color-mix(in srgb, var(--bp-bg) 94%, transparent);
    border-top: 1px solid var(--bp-border);
    padding: 11px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--bp-text);
    transform: translateY(100%);
    transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .cw-bp-card:hover .cw-bp-card__quickbar,
  .cw-bp-card:focus-within .cw-bp-card__quickbar {
    transform: translateY(0);
  }
  .cw-bp-card__quickadd {
    background: transparent;
    border: 0;
    color: var(--bp-text);
    font: inherit;
    cursor: pointer;
    padding: 0;
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .cw-bp-card__quickadd:hover { opacity: 0.65; }
  .cw-bp-card__meta {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
  }
  .cw-bp-card__title {
    margin: 0;
    font-size: 14px;
    font-weight: 500;
    color: var(--bp-text);
    cursor: pointer;
  }
  .cw-bp-card__title:hover { text-decoration: underline; text-underline-offset: 3px; }
  .cw-bp-card__cat {
    font-size: 12px;
    color: var(--bp-muted);
    margin-top: 2px;
  }
  .cw-bp-prices {
    display: flex;
    align-items: baseline;
    gap: 7px;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
  .cw-bp-price {
    font-size: 14px;
    font-weight: 500;
    color: var(--bp-text);
  }
  .cw-bp-compare {
    font-size: 12px;
    color: var(--bp-muted);
    text-decoration: line-through;
  }
  .cw-bp-empty {
    grid-column: 1 / -1;
    text-align: center;
    padding: 64px 20px;
    color: var(--bp-muted);
    border-top: 1px solid var(--bp-border);
    border-bottom: 1px solid var(--bp-border);
  }

  /* Editorial Promo Band */
  .cw-bp-promo {
    display: grid;
    grid-template-columns: 1.25fr 0.75fr;
    border: 1px solid var(--bp-border);
    background: var(--bp-surface);
  }
  .cw-bp-promo__main {
    padding: 52px 48px;
  }
  .cw-bp-promo__title {
    margin: 0 0 12px;
    font-family: var(--bp-serif);
    font-size: clamp(28px, 3vw, 38px);
    font-weight: 400;
    line-height: 1.15;
  }
  .cw-bp-promo__desc {
    margin: 0;
    font-size: 14px;
    color: var(--bp-muted);
    max-width: 480px;
    line-height: 1.7;
  }
  .cw-bp-promo__side {
    border-left: 1px solid var(--bp-border);
    padding: 40px 36px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    gap: 14px;
    background: var(--bp-bg);
  }
  .cw-bp-promo__label {
    font-size: 11px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--bp-muted);
  }
  .cw-bp-promo__code {
    font-family: var(--bp-serif);
    font-size: 26px;
    letter-spacing: 0.08em;
    color: var(--bp-text);
  }

  /* Reviews */
  .cw-bp-reviews {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 40px;
  }
  .cw-bp-review {
    border-top: 1px solid var(--bp-text);
    padding-top: 22px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .cw-bp-review__stars {
    color: var(--bp-accent);
    font-size: 12px;
    letter-spacing: 2px;
  }
  .cw-bp-review__text {
    margin: 0;
    font-family: var(--bp-serif);
    font-size: 17px;
    line-height: 1.55;
    color: var(--bp-text);
  }
  .cw-bp-review__author {
    margin-top: auto;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--bp-text);
  }
  .cw-bp-review__city {
    font-weight: 400;
    color: var(--bp-muted);
  }

  /* FAQ */
  .cw-bp-faq-layout {
    display: grid;
    grid-template-columns: 0.85fr 1.15fr;
    gap: 56px;
    align-items: start;
  }
  .cw-bp-faq {
    border-top: 1px solid var(--bp-border);
  }
  .cw-bp-faq-item {
    border-bottom: 1px solid var(--bp-border);
  }
  .cw-bp-faq-q {
    width: 100%;
    text-align: left;
    background: transparent;
    border: 0;
    color: var(--bp-text);
    padding: 20px 0;
    font-size: 15px;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    cursor: pointer;
    font-family: inherit;
  }
  .cw-bp-faq-q:hover { opacity: 0.72; }
  .cw-bp-faq-a {
    padding: 0 0 22px;
    font-size: 14px;
    color: var(--bp-muted);
    line-height: 1.7;
    max-width: 60ch;
  }
  .cw-bp-faq-a[hidden] { display: none; }

  /* Newsletter */
  .cw-bp-newsletter {
    max-width: 560px;
    margin: 0 auto;
    text-align: center;
  }
  .cw-bp-newsletter__form {
    margin-top: 26px;
    display: flex;
    border-bottom: 1px solid var(--bp-text);
    padding-bottom: 6px;
    gap: 12px;
  }
  .cw-bp-newsletter__form input {
    flex: 1;
    border: 0;
    background: transparent;
    color: var(--bp-text);
    font-size: 14px;
    outline: none;
    font-family: inherit;
    padding: 8px 0;
  }
  .cw-bp-newsletter__form button {
    border: 0;
    background: transparent;
    color: var(--bp-text);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    font-family: inherit;
    padding: 0 4px;
  }
  .cw-bp-feedback {
    margin-top: 14px;
    font-size: 13px;
    color: var(--bp-accent);
  }

  /* Footer */
  .cw-bp-footer {
    margin-top: auto;
    border-top: 1px solid var(--bp-border);
    background: #141413;
    color: #F4F2ED;
    padding: 72px 0 32px;
  }
  .cw-bp-footer__grid {
    display: grid;
    grid-template-columns: 1.5fr 1fr 1fr 1.1fr;
    gap: 40px;
    padding-bottom: 48px;
    border-bottom: 1px solid rgba(244, 242, 237, 0.14);
  }
  .cw-bp-footer__brand {
    font-family: var(--bp-serif);
    font-size: 26px;
    font-weight: 400;
    margin-bottom: 12px;
  }
  .cw-bp-footer__text {
    margin: 0;
    font-size: 13px;
    color: #A2A099;
    max-width: 280px;
    line-height: 1.7;
  }
  .cw-bp-footer__heading {
    margin: 0 0 16px;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: #A2A099;
  }
  .cw-bp-footer__list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .cw-bp-footer__link {
    color: #E5E2DC;
    text-decoration: none;
    font-size: 13px;
  }
  .cw-bp-footer__link:hover { text-decoration: underline; text-underline-offset: 3px; }
  .cw-bp-footer__bottom {
    padding-top: 24px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    font-size: 12px;
    color: #A2A099;
  }
  .cw-bp-pay-list {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    font-size: 11px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #C7C4BC;
  }

  /* Overlay / Drawer / Modals */
  .cw-bp-overlay {
    position: fixed;
    inset: 0;
    z-index: 90;
    background: rgba(20, 20, 19, 0.48);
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
    border-left: 1px solid var(--bp-border);
  }
  .cw-bp-drawer__head {
    padding: 22px 26px;
    border-bottom: 1px solid var(--bp-border);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .cw-bp-drawer__title {
    margin: 0;
    font-family: var(--bp-serif);
    font-size: 22px;
    font-weight: 400;
  }
  .cw-bp-close {
    width: 34px;
    height: 34px;
    border: 0;
    background: transparent;
    color: var(--bp-text);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .cw-bp-close:hover { opacity: 0.6; }
  .cw-bp-ship-bar {
    padding: 14px 26px;
    border-bottom: 1px solid var(--bp-border);
    background: var(--bp-surface);
    font-size: 12px;
    color: var(--bp-muted);
  }
  .cw-bp-ship-track {
    height: 2px;
    background: var(--bp-border);
    margin-top: 9px;
    overflow: hidden;
  }
  .cw-bp-ship-fill {
    height: 100%;
    background: var(--bp-text);
    transition: width 240ms ease;
  }
  .cw-bp-drawer__body {
    flex: 1;
    overflow-y: auto;
    padding: 8px 26px;
  }
  .cw-bp-cart-item {
    display: flex;
    gap: 16px;
    padding: 18px 0;
    border-bottom: 1px solid var(--bp-border);
  }
  .cw-bp-cart-thumb {
    width: 72px;
    height: 90px;
    background: var(--bp-surface);
    flex-shrink: 0;
    overflow: hidden;
  }
  .cw-bp-cart-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .cw-bp-cart-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .cw-bp-cart-name { font-size: 14px; font-weight: 500; margin: 0 0 2px; }
  .cw-bp-cart-meta { font-size: 12px; color: var(--bp-muted); margin-bottom: auto; }
  .cw-bp-cart-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 10px;
  }
  .cw-bp-qty {
    display: inline-flex;
    align-items: center;
    border: 1px solid var(--bp-border);
  }
  .cw-bp-qty button {
    width: 30px;
    height: 30px;
    border: 0;
    background: transparent;
    color: var(--bp-text);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .cw-bp-qty span {
    min-width: 28px;
    text-align: center;
    font-size: 12px;
    font-variant-numeric: tabular-nums;
  }
  .cw-bp-drawer__foot {
    padding: 20px 26px 26px;
    border-top: 1px solid var(--bp-border);
    background: var(--bp-surface);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .cw-bp-promo-row {
    display: flex;
    gap: 8px;
    margin-bottom: 6px;
  }
  .cw-bp-input {
    width: 100%;
    height: 42px;
    padding: 0 12px;
    border-radius: var(--bp-radius);
    border: 1px solid var(--bp-border);
    background: var(--bp-bg);
    color: var(--bp-text);
    font-size: 13px;
    font-family: inherit;
    outline: none;
  }
  .cw-bp-input:focus { border-color: var(--bp-text); }
  .cw-bp-summary-row {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    color: var(--bp-muted);
    font-variant-numeric: tabular-nums;
  }
  .cw-bp-summary-row--total {
    font-size: 16px;
    font-weight: 600;
    color: var(--bp-text);
    padding-top: 10px;
    margin-top: 4px;
    border-top: 1px solid var(--bp-border);
  }

  /* Modals */
  .cw-bp-modal {
    width: 100%;
    max-width: 820px;
    max-height: 90vh;
    overflow-y: auto;
    background: var(--bp-bg);
    color: var(--bp-text);
    border: 1px solid var(--bp-border);
    padding: 32px;
    position: relative;
  }
  .cw-bp-qv-grid {
    display: grid;
    grid-template-columns: 0.95fr 1.05fr;
    gap: 32px;
    align-items: start;
  }
  .cw-bp-qv-media {
    aspect-ratio: 4 / 5;
    background: var(--bp-surface);
    overflow: hidden;
  }
  .cw-bp-qv-media img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .cw-bp-variant-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 22px;
  }
  .cw-bp-variant-btn {
    min-width: 48px;
    height: 36px;
    padding: 0 12px;
    border: 1px solid var(--bp-border);
    background: transparent;
    color: var(--bp-text);
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    font-family: inherit;
  }
  .cw-bp-variant-btn[data-active="true"] {
    border-color: var(--bp-text);
    background: var(--bp-text);
    color: var(--bp-bg);
  }
  .cw-bp-form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin-bottom: 18px;
  }
  .cw-bp-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .cw-bp-field--full { grid-column: 1 / -1; }
  .cw-bp-field label {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--bp-muted);
  }

  /* Minimal Floating WhatsApp */
  .cw-bp-wa-float {
    position: fixed;
    right: 24px;
    bottom: 24px;
    z-index: 60;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: #1B4D3E;
    color: #F4F2ED;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    border: 1px solid rgba(255,255,255,0.12);
    transition: opacity 150ms ease;
  }
  .cw-bp-wa-float:hover { opacity: 0.88; }

  /* Toast */
  .cw-bp-toast {
    position: fixed;
    left: 50%;
    bottom: 26px;
    transform: translateX(-50%);
    z-index: 110;
    background: #141413;
    color: #F4F2ED;
    padding: 11px 22px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }
  .cw-bp-toast[hidden] { display: none; }

  .cw-bp-slot {
    width: 100%;
    max-width: 1320px;
    margin: 0 auto;
    padding: 0 32px;
  }

  /* Responsive */
  @media (max-width: 1080px) {
    .cw-bp-grid { grid-template-columns: repeat(3, 1fr); }
    .cw-bp-hero__copy { padding: 48px 32px; }
    .cw-bp-trust__grid { grid-template-columns: repeat(2, 1fr); }
    .cw-bp-footer__grid { grid-template-columns: 1fr 1fr; }
    .cw-bp-faq-layout { grid-template-columns: 1fr; gap: 28px; }
  }
  @media (max-width: 820px) {
    .cw-bp-container { padding: 0 20px; }
    .cw-bp-header__inner { grid-template-columns: auto 1fr auto; }
    .cw-bp-nav { display: none; }
    .cw-bp-search-inline { display: none; }
    .cw-bp-brand { text-align: left; font-size: 21px; }
    .cw-bp-hero__grid { grid-template-columns: 1fr; min-height: auto; }
    .cw-bp-hero__copy { padding: 44px 20px; }
    .cw-bp-hero__media { min-height: 360px; }
    .cw-bp-promo { grid-template-columns: 1fr; }
    .cw-bp-promo__main { padding: 36px 24px; }
    .cw-bp-promo__side { border-left: 0; border-top: 1px solid var(--bp-border); padding: 28px 24px; }
    .cw-bp-reviews { grid-template-columns: 1fr; gap: 28px; }
    .cw-bp-qv-grid { grid-template-columns: 1fr; }
  }
  @media (max-width: 600px) {
    .cw-bp-grid { grid-template-columns: repeat(2, 1fr); gap: 24px 14px; }
    .cw-bp-card__quickbar { display: none; }
    .cw-bp-card__meta { flex-direction: column; gap: 2px; }
    .cw-bp-trust__grid { grid-template-columns: 1fr; gap: 16px; }
    .cw-bp-footer__grid { grid-template-columns: 1fr; }
    .cw-bp-form-grid { grid-template-columns: 1fr; }
    .cw-bp-modal { padding: 22px 18px; }
  }
  /* Container queries so Cicaw Studio mobile preview adapts accurately */
  @container (max-width: 1080px) {
    .cw-bp-grid { grid-template-columns: repeat(3, 1fr); }
    .cw-bp-hero__copy { padding: 48px 32px; }
    .cw-bp-trust__grid { grid-template-columns: repeat(2, 1fr); }
    .cw-bp-footer__grid { grid-template-columns: 1fr 1fr; }
    .cw-bp-faq-layout { grid-template-columns: 1fr; gap: 28px; }
  }
  @container (max-width: 820px) {
    .cw-bp-container { padding: 0 20px; }
    .cw-bp-header__inner { grid-template-columns: auto 1fr auto; }
    .cw-bp-nav { display: none; }
    .cw-bp-search-inline { display: none; }
    .cw-bp-brand { text-align: left; font-size: 21px; }
    .cw-bp-hero__grid { grid-template-columns: 1fr; min-height: auto; }
    .cw-bp-hero__copy { padding: 44px 20px; }
    .cw-bp-hero__media { min-height: 360px; }
    .cw-bp-promo { grid-template-columns: 1fr; }
    .cw-bp-promo__main { padding: 36px 24px; }
    .cw-bp-promo__side { border-left: 0; border-top: 1px solid var(--bp-border); padding: 28px 24px; }
    .cw-bp-reviews { grid-template-columns: 1fr; gap: 28px; }
    .cw-bp-qv-grid { grid-template-columns: 1fr; }
  }
  @container (max-width: 600px) {
    .cw-bp-grid { grid-template-columns: repeat(2, 1fr); gap: 24px 14px; }
    .cw-bp-card__quickbar { display: none; }
    .cw-bp-card__meta { flex-direction: column; gap: 2px; }
    .cw-bp-trust__grid { grid-template-columns: 1fr; gap: 16px; }
    .cw-bp-footer__grid { grid-template-columns: 1fr; }
    .cw-bp-form-grid { grid-template-columns: 1fr; }
    .cw-bp-modal { padding: 22px 18px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .cw-bp-root *, .cw-bp-root *::before, .cw-bp-root *::after {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
    }
  }
`;

export default {
  manifestVersion: 1,
  id: 'community/boutique-pro-ui',
  name: 'Boutique Pro UI (E-commerce)',
  description:
    'Boutique e-commerce éditoriale native-esm compatible Collections, Goals, SPA navigate, @container responsive, photographie produit, icônes SVG, panier persistant, code promo et commande WhatsApp.',
  version: '1.2.0',
  styles: STYLES,
  capabilities: {
    state: { read: [], write: [] },
    actions: { emit: ['navigate', 'toast', 'track_goal'] },
    network: { allowedHosts: [] },
  },
  components: {
    BoutiqueProStore: {
      runtime: 'native-esm',
      label: 'Boutique Pro (Complète)',
      description:
        'Boutique e-commerce éditoriale hautement personnalisable (Collections products/reviews/faqs/orders/newsletter, Goals, catalogue filtrable, aperçu rapide, panier persistant, code promo, WhatsApp).',
      category: 'Commerce',
      slots: ['extra'],
      styleParts: ['announcement', 'header', 'hero', 'trust', 'catalog', 'promo', 'reviews', 'faq', 'newsletter', 'footer'],
      props: [
        { name: 'view', label: 'Vue de page', type: 'string', default: 'home' },
        { name: 'themeMode', label: 'Thème (light / dark)', type: 'string', default: 'light' },
        { name: 'brandName', label: 'Nom de la boutique', type: 'string', default: 'Maison Teranga' },
        { name: 'tagline', label: 'Accroche courte', type: 'string', default: 'Pièces durables et essentiels choisis avec soin.' },
        { name: 'primaryColor', label: 'Couleur principale', type: 'color', default: '#141413' },
        { name: 'accentColor', label: 'Couleur d’accent', type: 'color', default: '#8C5A3C' },
        { name: 'currency', label: 'Devise', type: 'string', default: 'FCFA' },
        { name: 'announcementText', label: 'Barre d’annonce', type: 'string', default: 'Livraison offerte dès 50 000 FCFA — Code BIENVENUE10' },
        { name: 'announcementBadge', label: 'Étiquette annonce', type: 'string', default: 'Livraison' },
        { name: 'heroEyebrow', label: 'Surtitre hero', type: 'string', default: 'Collection permanente' },
        { name: 'heroTitle', label: 'Titre principal (Hero)', type: 'string', default: 'Des objets et des coupes pensés pour durer.' },
        { name: 'heroSubtitle', label: 'Sous-titre (Hero)', type: 'string', default: 'Maroquinerie en cuir plein grain, lin lavé et soins botaniques. Expédiés chaque jour depuis notre atelier.' },
        { name: 'heroImage', label: 'URL image hero', type: 'string', default: DEFAULT_HERO_IMAGE },
        { name: 'heroCtaLabel', label: 'Bouton principal Hero', type: 'string', default: 'Voir la sélection' },
        { name: 'heroSecondaryLabel', label: 'Lien secondaire Hero', type: 'string', default: 'Découvrir l’offre' },
        { name: 'catalogTitle', label: 'Titre catalogue', type: 'string', default: 'Sélection du moment' },
        { name: 'catalogSubtitle', label: 'Sous-titre catalogue', type: 'string', default: 'Pièces disponibles immédiatement en boutique et en livraison.' },
        { name: 'promoKicker', label: 'Surtitre bannière promo', type: 'string', default: 'Première commande' },
        { name: 'promoTitle', label: 'Titre bannière promo', type: 'string', default: '10 % offerts sur votre première commande' },
        { name: 'promoDesc', label: 'Description bannière promo', type: 'string', default: 'Renseignez le code dans votre panier avant de confirmer la livraison. Valable sur l’ensemble de la collection.' },
        { name: 'promoCode', label: 'Code promo actif', type: 'string', default: 'BIENVENUE10' },
        { name: 'promoPercent', label: 'Pourcentage remise code promo', type: 'number', default: 10 },
        { name: 'shippingFee', label: 'Frais de livraison standard', type: 'number', default: 2000 },
        { name: 'freeShippingThreshold', label: 'Seuil livraison gratuite', type: 'number', default: 50000 },
        { name: 'contactEmail', label: 'Email de contact', type: 'string', default: 'contact@example.com' },
        { name: 'whatsapp', label: 'Numéro WhatsApp', type: 'string', default: '+221770000000' },
        { name: 'city', label: 'Ville / Adresse', type: 'string', default: 'Almadies, Dakar' },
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
        let destroyed = false;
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
          colProducts: null,
          colReviews: null,
          colFaqs: null,
        };
        let toastTimer = null;

        const root = el('div', 'cw-bp-root');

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

        const getProps = () => latestCtx?.props || {};
        const getProducts = () => {
          if (state.colProducts && state.colProducts.length) return state.colProducts;
          const parsed = safeJsonParse(getProps().productsJson, null);
          return parsed && parsed.length ? parsed : DEFAULT_PRODUCTS;
        };
        const getReviews = () => {
          if (state.colReviews && state.colReviews.length) return state.colReviews;
          const parsed = safeJsonParse(getProps().reviewsJson, null);
          return parsed && parsed.length ? parsed : DEFAULT_REVIEWS;
        };
        const getFaqs = () => {
          if (state.colFaqs && state.colFaqs.length) return state.colFaqs;
          const parsed = safeJsonParse(getProps().faqsJson, null);
          return parsed && parsed.length ? parsed : DEFAULT_FAQS;
        };
        const getCurrency = () => String(getProps().currency || 'FCFA');

        const loadCollections = async () => {
          const client = latestCtx?.collections;
          if (!client || typeof client.list !== 'function') return;
          try {
            const [pRes, rRes, fRes] = await Promise.all([
              client.list('products', { page: 1, perPage: 48, sort: 'sort_order' }).catch(() => null),
              client.list('reviews', { page: 1, perPage: 12, sort: 'sort_order' }).catch(() => null),
              client.list('faqs', { page: 1, perPage: 20, sort: 'sort_order' }).catch(() => null),
            ]);
            if (destroyed) return;
            if (pRes && Array.isArray(pRes.items) && pRes.items.length) {
              state.colProducts = pRes.items.map((item) => {
                const d = item.data || {};
                const rawVariants = d.variants;
                const variants = Array.isArray(rawVariants)
                  ? rawVariants
                  : typeof rawVariants === 'string' && rawVariants.trim()
                    ? rawVariants.split(',').map((v) => v.trim()).filter(Boolean)
                    : [];
                return {
                  id: item.slug || item.id,
                  name: d.title || d.name || item.slug,
                  category: d.category || 'Collection',
                  price: Number(d.price) || 0,
                  compareAt: Number(d.compare_at || d.compareAt) || 0,
                  badge: d.badge || '',
                  rating: Number(d.rating) || 4.8,
                  reviews: Number(d.reviews) || 0,
                  variants,
                  description: d.summary || d.description || '',
                  image: d.image || '',
                };
              });
            }
            if (rRes && Array.isArray(rRes.items) && rRes.items.length) {
              state.colReviews = rRes.items.map((item) => ({
                name: item.data?.name || 'Client',
                city: item.data?.city || '',
                rating: Number(item.data?.rating) || 5,
                text: item.data?.text || '',
              }));
            }
            if (fRes && Array.isArray(fRes.items) && fRes.items.length) {
              state.colFaqs = fRes.items.map((item) => ({
                q: item.data?.question || item.data?.q || '',
                a: item.data?.answer || item.data?.a || '',
              }));
            }
            renderCatalog();
            renderReviews();
            renderFaq();
          } catch {
            // keep graceful prop / default fallbacks
          }
        };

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
            });
          }
          saveCart(storageKey, state.cart);
          renderCart();
          updateCartBadge();
          showToast(`Ajouté — ${product.name}`);
          latestCtx?.emit?.('onAddToCart', { id: product.id, name: product.name, variant: v, qty });
          latestCtx?.trackGoal?.('add_to_cart', { value: (Number(product.price) || 0) * qty });
        };

        // --- Announcement ---
        const announcement = el('div', 'cw-bp-announcement', { 'data-cicaw-part': 'announcement' });
        const annText = el('span');
        const annClose = el('button', 'cw-bp-announcement__close', { type: 'button', 'aria-label': 'Fermer' });
        annClose.append(createIcon('close', 14));
        annClose.addEventListener('click', () => {
          state.announcementDismissed = true;
          announcement.hidden = true;
        });
        announcement.append(annText, annClose);

        // --- Header (3-col editorial: nav left | serif brand center | search + bag right) ---
        const header = el('header', 'cw-bp-header', { 'data-cicaw-part': 'header' });
        const headerInner = el('div', 'cw-bp-container cw-bp-header__inner');

        const nav = el('nav', 'cw-bp-nav', { 'aria-label': 'Navigation principale' });
        [
          ['Boutique', '#catalogue'],
          ['Avis', '#avis'],
          ['FAQ', '#faq'],
          ['Contact', '#contact'],
        ].forEach(([label, href]) => {
          nav.append(el('a', 'cw-bp-nav__link', { href, text: label }));
        });

        const brandLink = el('a', 'cw-bp-brand', { href: '#top' });

        const headerActions = el('div', 'cw-bp-header__actions');
        const searchBox = el('div', 'cw-bp-search-inline');
        searchBox.append(createIcon('search', 14));
        const searchInput = el('input', '', { type: 'search', placeholder: 'Rechercher', 'aria-label': 'Rechercher' });
        searchBox.append(searchInput);

        const cartBtn = el('button', 'cw-bp-cart-btn', { type: 'button', 'aria-label': 'Ouvrir le panier' });
        cartBtn.append(createIcon('bag', 16), el('span', '', { text: 'Panier' }));
        const cartBadge = el('span', 'cw-bp-cart-count', { text: '(0)' });
        cartBtn.append(cartBadge);

        headerActions.append(searchBox, cartBtn);
        headerInner.append(nav, brandLink, headerActions);
        header.append(headerInner);

        // --- Hero (split editorial, clean typography + full-bleed photography) ---
        const hero = el('section', 'cw-bp-hero', { id: 'top', 'data-cicaw-part': 'hero' });
        const heroGrid = el('div', 'cw-bp-hero__grid');

        const heroCopy = el('div', 'cw-bp-hero__copy');
        const heroEyebrow = el('div', 'cw-bp-hero__eyebrow');
        const heroTitle = el('h1', 'cw-bp-hero__title');
        const heroSub = el('p', 'cw-bp-hero__subtitle');
        const heroCtas = el('div', 'cw-bp-hero__ctas');
        const heroCta1 = el('a', 'cw-bp-btn cw-bp-btn--primary', { href: '#catalogue' });
        const heroCta2 = el('a', 'cw-bp-btn cw-bp-btn--text', { href: '#promo' });
        heroCtas.append(heroCta1, heroCta2);
        heroCopy.append(heroEyebrow, heroTitle, heroSub, heroCtas);

        const heroMedia = el('div', 'cw-bp-hero__media');
        const heroImg = el('img', '', { alt: 'Collection boutique', loading: 'eager' });
        heroMedia.append(heroImg);

        heroGrid.append(heroCopy, heroMedia);
        hero.append(heroGrid);

        // --- Trust Strip (quiet hairline layout with crisp SVGs) ---
        const trust = el('section', 'cw-bp-trust', { id: 'avantages', 'data-cicaw-part': 'trust' });
        const trustContainer = el('div', 'cw-bp-container cw-bp-trust__grid');
        [
          ['truck', 'Livraison 24h–48h', 'Dakar et expédition nationale'],
          ['shield', 'Paiement sécurisé', 'Wave, Orange Money, CB ou espèces'],
          ['refresh', 'Échanges sous 14 jours', 'Retour simple et rapide'],
          ['message', 'Service client direct', 'Disponible sur WhatsApp'],
        ].forEach(([icon, t, d]) => {
          const item = el('div', 'cw-bp-trust__item');
          const ic = el('div', 'cw-bp-trust__icon');
          ic.append(createIcon(icon, 19));
          const txt = el('div');
          txt.append(el('div', 'cw-bp-trust__title', { text: t }), el('div', 'cw-bp-trust__desc', { text: d }));
          item.append(ic, txt);
          trustContainer.append(item);
        });
        trust.append(trustContainer);

        // --- Catalog ---
        const catalog = el('section', 'cw-bp-section', { id: 'catalogue', 'data-cicaw-part': 'catalog' });
        const catalogContainer = el('div', 'cw-bp-container');
        const catalogHead = el('div', 'cw-bp-section__head');
        const catalogHeadText = el('div');
        catalogHeadText.append(el('div', 'cw-bp-kicker', { text: 'Catalogue' }));
        const catalogTitle = el('h2', 'cw-bp-section__title');
        const catalogSub = el('p', 'cw-bp-section__sub');
        catalogHeadText.append(catalogTitle, catalogSub);
        catalogHead.append(catalogHeadText);

        const toolbar = el('div', 'cw-bp-toolbar');
        const tabsWrap = el('div', 'cw-bp-tabs');
        const sortWrap = el('div', 'cw-bp-sort-wrap');
        const catalogCount = el('span', 'cw-bp-count');
        const sortSelect = el('select', 'cw-bp-sort', { 'aria-label': 'Trier les produits' });
        [
          ['featured', 'Tri : Sélection'],
          ['price-asc', 'Prix croissant'],
          ['price-desc', 'Prix décroissant'],
          ['rating', 'Mieux notés'],
        ].forEach(([val, lbl]) => {
          sortSelect.append(el('option', '', { value: val, text: lbl }));
        });
        sortWrap.append(catalogCount, sortSelect);
        toolbar.append(tabsWrap, sortWrap);

        const productGrid = el('div', 'cw-bp-grid');
        catalogContainer.append(catalogHead, toolbar, productGrid);
        catalog.append(catalogContainer);

        // --- Editorial Promo Band ---
        const promoSection = el('section', 'cw-bp-section', { id: 'promo', 'data-cicaw-part': 'promo' });
        promoSection.style.paddingTop = '0';
        const promoContainer = el('div', 'cw-bp-container');
        const promoBox = el('div', 'cw-bp-promo');
        const promoMain = el('div', 'cw-bp-promo__main');
        const promoKicker = el('div', 'cw-bp-kicker');
        const promoTitle = el('h2', 'cw-bp-promo__title');
        const promoDesc = el('p', 'cw-bp-promo__desc');
        promoMain.append(promoKicker, promoTitle, promoDesc);

        const promoSide = el('div', 'cw-bp-promo__side');
        promoSide.append(el('div', 'cw-bp-promo__label', { text: 'Code privilège' }));
        const promoCodeEl = el('div', 'cw-bp-promo__code');
        const promoCopyBtn = el('button', 'cw-bp-btn cw-bp-btn--outline cw-bp-btn--sm', {
          type: 'button',
          text: 'Appliquer au panier',
        });
        promoCopyBtn.addEventListener('click', () => {
          state.promoApplied = true;
          renderCart();
          showToast(`Code ${String(getProps().promoCode || 'BIENVENUE10')} appliqué`);
        });
        promoSide.append(promoCodeEl, promoCopyBtn);
        promoBox.append(promoMain, promoSide);
        promoContainer.append(promoBox);
        promoSection.append(promoContainer);

        // --- Reviews ---
        const reviewsSection = el('section', 'cw-bp-section cw-bp-section--surface', { id: 'avis', 'data-cicaw-part': 'reviews' });
        const reviewsContainer = el('div', 'cw-bp-container');
        const reviewsHead = el('div', 'cw-bp-section__head');
        const rText = el('div');
        rText.append(
          el('div', 'cw-bp-kicker', { text: 'Retours clients' }),
          el('h2', 'cw-bp-section__title', { text: 'Ce qu’en disent nos clients' })
        );
        reviewsHead.append(rText);
        const reviewsGrid = el('div', 'cw-bp-reviews');
        reviewsContainer.append(reviewsHead, reviewsGrid);
        reviewsSection.append(reviewsContainer);

        // --- FAQ (editorial 2-column split) ---
        const faqSection = el('section', 'cw-bp-section', { id: 'faq', 'data-cicaw-part': 'faq' });
        const faqContainer = el('div', 'cw-bp-container cw-bp-faq-layout');
        const faqIntro = el('div');
        faqIntro.append(
          el('div', 'cw-bp-kicker', { text: 'Informations pratiques' }),
          el('h2', 'cw-bp-section__title', { text: 'Questions fréquentes' }),
          el('p', 'cw-bp-section__sub', { text: 'Livraison, paiements, échanges et suivi de commande. Besoin d’un renseignement précis ? Écrivez-nous sur WhatsApp.' })
        );
        const faqList = el('div', 'cw-bp-faq');
        faqContainer.append(faqIntro, faqList);
        faqSection.append(faqContainer);

        // --- Newsletter ---
        const newsletterSection = el('section', 'cw-bp-section cw-bp-section--surface', { 'data-cicaw-part': 'newsletter' });
        const nlContainer = el('div', 'cw-bp-container');
        const nlBox = el('div', 'cw-bp-newsletter');
        nlBox.append(
          el('div', 'cw-bp-kicker', { text: 'Lettre d’information' }),
          el('h2', 'cw-bp-section__title', { text: 'Nouvelles pièces & ventes privées' }),
          el('p', 'cw-bp-section__sub', { text: 'Un email par mois maximum, pour découvrir nos réassorts et éditions limitées.' })
        );
        nlBox.lastChild.style.margin = '10px auto 0';
        const nlForm = el('form', 'cw-bp-newsletter__form');
        const nlInput = el('input', '', { type: 'email', placeholder: 'Adresse email', required: '', 'aria-label': 'Email newsletter' });
        const nlBtn = el('button', '', { type: 'submit', text: 'S’inscrire' });
        nlForm.append(nlInput, nlBtn);
        const nlFeedback = el('div', 'cw-bp-feedback', { hidden: '' });
        nlForm.addEventListener('submit', async (ev) => {
          ev.preventDefault();
          const email = nlInput.value.trim();
          if (!email) return;
          nlBtn.disabled = true;
          try {
            if (typeof latestCtx?.collections?.append === 'function') {
              await latestCtx.collections.append('newsletter', { email });
            }
            nlFeedback.style.color = 'var(--bp-accent)';
            nlFeedback.textContent = `Merci, ${email} est bien enregistré.`;
            nlFeedback.hidden = false;
            nlInput.value = '';
            latestCtx?.emit?.('onNewsletterSubmit', { email });
            latestCtx?.trackGoal?.('newsletter_signup', { value: 0 });
          } catch (err) {
            nlFeedback.style.color = '#b91c1c';
            nlFeedback.textContent = err?.message || 'Erreur lors de l’inscription.';
            nlFeedback.hidden = false;
          } finally {
            nlBtn.disabled = false;
          }
        });
        nlBox.append(nlForm, nlFeedback);
        nlContainer.append(nlBox);
        newsletterSection.append(nlContainer);

        const slotEl = el('div', 'cw-bp-slot', { 'data-cicaw-slot': 'extra' });

        // --- Footer ---
        const footer = el('footer', 'cw-bp-footer', { id: 'contact', 'data-cicaw-part': 'footer' });
        const footerContainer = el('div', 'cw-bp-container');
        const footerGrid = el('div', 'cw-bp-footer__grid');

        const fCol1 = el('div');
        const fBrand = el('div', 'cw-bp-footer__brand');
        const fTagline = el('p', 'cw-bp-footer__text');
        fCol1.append(fBrand, fTagline);

        const fCol2 = el('div');
        fCol2.append(el('h3', 'cw-bp-footer__heading', { text: 'Navigation' }));
        const fList2 = el('ul', 'cw-bp-footer__list');
        [
          ['Accueil', '#top'],
          ['Boutique', '#catalogue'],
          ['Offre de bienvenue', '#promo'],
          ['Avis clients', '#avis'],
        ].forEach(([l, h]) => {
          const li = el('li');
          li.append(el('a', 'cw-bp-footer__link', { href: h, text: l }));
          fList2.append(li);
        });
        fCol2.append(fList2);

        const fCol3 = el('div');
        fCol3.append(el('h3', 'cw-bp-footer__heading', { text: 'Informations' }));
        const fList3 = el('ul', 'cw-bp-footer__list');
        [
          ['Livraison', '#faq'],
          ['Retours & échanges', '#faq'],
          ['Paiements', '#faq'],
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
        const fCityEl = el('span', 'cw-bp-footer__link', { style: 'color:#A2A099;' });
        [fEmailLink, fWaLink, fCityEl].forEach((node) => {
          const li = el('li');
          li.append(node);
          fList4.append(li);
        });
        fCol4.append(fList4);

        footerGrid.append(fCol1, fCol2, fCol3, fCol4);
        const footerBottom = el('div', 'cw-bp-footer__bottom');
        const fCopyright = el('span');
        const payList = el('div', 'cw-bp-pay-list');
        ['Wave', 'Orange Money', 'Visa', 'Mastercard', 'À la livraison'].forEach((m) => {
          payList.append(el('span', '', { text: m }));
        });
        footerBottom.append(fCopyright, payList);
        footerContainer.append(footerGrid, footerBottom);
        footer.append(footerContainer);

        // --- Floating WhatsApp ---
        const waFloat = el('a', 'cw-bp-wa-float', {
          target: '_blank',
          rel: 'noopener noreferrer',
          'aria-label': 'Nous écrire sur WhatsApp',
        });
        waFloat.append(createIcon('message', 20));

        // --- Cart Drawer ---
        const cartOverlay = el('div', 'cw-bp-overlay', { hidden: '' });
        const drawer = el('aside', 'cw-bp-drawer', { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Panier' });
        const drawerHead = el('div', 'cw-bp-drawer__head');
        drawerHead.append(el('h3', 'cw-bp-drawer__title', { text: 'Panier' }));
        const drawerClose = el('button', 'cw-bp-close', { type: 'button', 'aria-label': 'Fermer le panier' });
        drawerClose.append(createIcon('close', 18));
        drawerHead.append(drawerClose);

        const shipBar = el('div', 'cw-bp-ship-bar');
        const shipText = el('div');
        const shipTrack = el('div', 'cw-bp-ship-track');
        const shipFill = el('div', 'cw-bp-ship-fill');
        shipTrack.append(shipFill);
        shipBar.append(shipText, shipTrack);

        const drawerBody = el('div', 'cw-bp-drawer__body');

        const drawerFoot = el('div', 'cw-bp-drawer__foot');
        const promoRow = el('div', 'cw-bp-promo-row');
        const promoInput = el('input', 'cw-bp-input', { type: 'text', placeholder: 'Code promo', style: 'height:38px;' });
        const promoApply = el('button', 'cw-bp-btn cw-bp-btn--outline cw-bp-btn--sm', { type: 'button', text: 'Appliquer' });
        promoRow.append(promoInput, promoApply);

        const sumSubtotal = el('div', 'cw-bp-summary-row');
        const sumDiscount = el('div', 'cw-bp-summary-row');
        const sumShipping = el('div', 'cw-bp-summary-row');
        const sumTotal = el('div', 'cw-bp-summary-row cw-bp-summary-row--total');

        const checkoutBtn = el('button', 'cw-bp-btn cw-bp-btn--primary cw-bp-btn--block', { type: 'button', text: 'Passer commande' });
        const waOrderBtn = el('button', 'cw-bp-btn cw-bp-btn--whatsapp cw-bp-btn--block', { type: 'button' });
        waOrderBtn.append(createIcon('message', 15), el('span', '', { text: 'Commander via WhatsApp' }));
        drawerFoot.append(promoRow, sumSubtotal, sumDiscount, sumShipping, sumTotal, checkoutBtn, waOrderBtn);

        drawer.append(drawerHead, shipBar, drawerBody, drawerFoot);
        cartOverlay.append(drawer);

        // --- Quick View Modal ---
        const qvOverlay = el('div', 'cw-bp-overlay cw-bp-overlay--center', { hidden: '' });
        const qvModal = el('div', 'cw-bp-modal', { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Détails produit' });
        const qvClose = el('button', 'cw-bp-close', {
          type: 'button',
          'aria-label': 'Fermer',
          style: 'position:absolute;top:16px;right:16px;',
        });
        qvClose.append(createIcon('close', 18));
        const qvContent = el('div', 'cw-bp-qv-grid');
        qvModal.append(qvClose, qvContent);
        qvOverlay.append(qvModal);

        // --- Checkout Modal ---
        const coOverlay = el('div', 'cw-bp-overlay cw-bp-overlay--center', { hidden: '' });
        const coModal = el('div', 'cw-bp-modal', { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Commande', style: 'max-width:560px;' });
        const coClose = el('button', 'cw-bp-close', {
          type: 'button',
          'aria-label': 'Fermer',
          style: 'position:absolute;top:16px;right:16px;',
        });
        coClose.append(createIcon('close', 18));
        const coTitle = el('h3', '', { style: 'margin:0 0 6px;font-family:var(--bp-serif);font-size:26px;font-weight:400;', text: 'Finaliser la commande' });
        const coSub = el('p', '', { style: 'margin:0 0 22px;font-size:13px;color:var(--bp-muted);', text: 'Indiquez vos coordonnées pour organiser la livraison.' });
        const coForm = el('form');
        const coGrid = el('div', 'cw-bp-form-grid');

        const mkField = (labelText, inputAttrs, full) => {
          const wrap = el('div', full ? 'cw-bp-field cw-bp-field--full' : 'cw-bp-field');
          wrap.append(el('label', '', { text: labelText }));
          const inp = el('input', 'cw-bp-input', inputAttrs);
          wrap.append(inp);
          return { wrap, inp };
        };
        const fName = mkField('Nom complet', { type: 'text', required: '', placeholder: 'Aminata Diop' });
        const fPhone = mkField('Téléphone', { type: 'tel', required: '', placeholder: '+221 77 000 00 00' });
        const fCity = mkField('Ville', { type: 'text', required: '', placeholder: 'Dakar' });
        const fPayWrap = el('div', 'cw-bp-field');
        fPayWrap.append(el('label', '', { text: 'Paiement' }));
        const fPay = el('select', 'cw-bp-input');
        ['Wave', 'Orange Money', 'Espèces à la livraison', 'Carte bancaire'].forEach((m) => {
          fPay.append(el('option', '', { value: m, text: m }));
        });
        fPayWrap.append(fPay);
        const fAddress = mkField('Adresse de livraison', { type: 'text', required: '', placeholder: 'Quartier, rue, repère' }, true);
        coGrid.append(fName.wrap, fPhone.wrap, fCity.wrap, fPayWrap, fAddress.wrap);

        const coTotalBox = el('div', '', {
          style: 'padding:14px 0;border-top:1px solid var(--bp-border);border-bottom:1px solid var(--bp-border);margin-bottom:18px;font-weight:600;display:flex;justify-content:space-between;font-variant-numeric:tabular-nums;',
        });
        const coConfirm = el('button', 'cw-bp-btn cw-bp-btn--primary cw-bp-btn--block', { type: 'submit', text: 'Confirmer' });
        const coDone = el('div', '', { hidden: '', style: 'text-align:center;padding:24px 8px;' });
        coForm.append(coGrid, coTotalBox, coConfirm);
        coModal.append(coClose, coTitle, coSub, coForm, coDone);
        coOverlay.append(coModal);

        const mainEl = el('main', 'cw-bp-main');
        mainEl.append(
          hero,
          trust,
          catalog,
          promoSection,
          reviewsSection,
          faqSection,
          newsletterSection,
          slotEl
        );

        root.append(
          announcement,
          header,
          mainEl,
          footer,
          waFloat,
          cartOverlay,
          qvOverlay,
          coOverlay,
          toastEl
        );
        rootEl.replaceChildren(root);

        // --- Render ---
        const updateCartBadge = () => {
          const { count } = getTotals();
          cartBadge.textContent = `(${count})`;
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
          const lines = [`Bonjour ${String(p.brandName || 'Maison Teranga')}, je souhaite commander :`, ''];
          state.cart.forEach((item) => {
            lines.push(`- ${item.qty} × ${item.name} (${item.variant}) : ${formatMoney(item.price * item.qty, cur)}`);
          });
          lines.push('');
          if (totals.discount > 0) lines.push(`Remise : -${formatMoney(totals.discount, cur)}`);
          lines.push(`Livraison : ${totals.shipping === 0 ? 'Offerte' : formatMoney(totals.shipping, cur)}`);
          lines.push(`Total : ${formatMoney(totals.total, cur)}`);
          if (customerInfo) {
            lines.push('');
            lines.push(`Client : ${customerInfo.name}`);
            lines.push(`Tél : ${customerInfo.phone}`);
            lines.push(`Adresse : ${customerInfo.address}, ${customerInfo.city}`);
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
          }

          const right = el('div');
          right.append(
            el('div', 'cw-bp-kicker', { text: prod.category || 'Collection' }),
            el('h3', '', {
              style: 'margin:0 0 10px;font-family:var(--bp-serif);font-size:28px;font-weight:400;line-height:1.15;',
              text: prod.name,
            })
          );

          const priceRow = el('div', 'cw-bp-prices', { style: 'margin-bottom:18px;' });
          priceRow.append(el('span', 'cw-bp-price', { style: 'font-size:18px;', text: formatMoney(prod.price, cur) }));
          if (prod.compareAt && prod.compareAt > prod.price) {
            priceRow.append(el('span', 'cw-bp-compare', { text: formatMoney(prod.compareAt, cur) }));
          }
          right.append(priceRow);

          right.append(
            el('p', '', {
              style: 'margin:0 0 24px;font-size:14px;color:var(--bp-muted);line-height:1.7;',
              text: prod.description || '',
            })
          );

          if (Array.isArray(prod.variants) && prod.variants.length) {
            right.append(el('div', 'cw-bp-kicker', { text: 'Variante', style: 'margin-bottom:10px;' }));
            const vRow = el('div', 'cw-bp-variant-row');
            prod.variants.forEach((v) => {
              const b = el('button', 'cw-bp-variant-btn', { type: 'button', text: v, 'data-active': String(state.quickViewVariant === v) });
              b.addEventListener('click', () => {
                state.quickViewVariant = v;
                renderQuickView();
              });
              vRow.append(b);
            });
            right.append(vRow);
          }

          const addRow = el('div', '', { style: 'display:flex;gap:12px;align-items:center;' });
          const qtyWrap = el('div', 'cw-bp-qty');
          const qMinus = el('button', '', { type: 'button', 'aria-label': 'Diminuer', style: 'height:44px;width:36px;' });
          qMinus.append(createIcon('minus', 14));
          const qVal = el('span', '', { text: String(state.quickViewQty) });
          const qPlus = el('button', '', { type: 'button', 'aria-label': 'Augmenter', style: 'height:44px;width:36px;' });
          qPlus.append(createIcon('plus', 14));
          const addBtn = el('button', 'cw-bp-btn cw-bp-btn--primary', {
            type: 'button',
            style: 'flex:1;',
            text: `Ajouter — ${formatMoney(prod.price * state.quickViewQty, cur)}`,
          });
          qMinus.addEventListener('click', () => {
            state.quickViewQty = Math.max(1, state.quickViewQty - 1);
            qVal.textContent = String(state.quickViewQty);
            addBtn.textContent = `Ajouter — ${formatMoney(prod.price * state.quickViewQty, cur)}`;
          });
          qPlus.addEventListener('click', () => {
            state.quickViewQty += 1;
            qVal.textContent = String(state.quickViewQty);
            addBtn.textContent = `Ajouter — ${formatMoney(prod.price * state.quickViewQty, cur)}`;
          });
          addBtn.addEventListener('click', () => {
            addToCart(prod, state.quickViewVariant, state.quickViewQty);
            closeQuickView();
            openCart();
          });
          qtyWrap.append(qMinus, qVal, qPlus);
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
                ? 'Livraison offerte appliquée à votre commande.'
                : `Plus que ${formatMoney(remaining, cur)} pour bénéficier de la livraison offerte.`;
            const pct = totals.freeAt > 0 ? Math.min(100, Math.round((totals.afterDiscount / totals.freeAt) * 100)) : 0;
            shipFill.style.width = `${pct}%`;
          } else {
            shipBar.hidden = true;
          }

          if (!state.cart.length) {
            drawerBody.replaceChildren(
              el('div', '', {
                style: 'text-align:center;padding:64px 12px;color:var(--bp-muted);font-size:14px;',
                text: 'Votre panier est actuellement vide.',
              })
            );
            checkoutBtn.disabled = true;
            waOrderBtn.disabled = true;
          } else {
            checkoutBtn.disabled = false;
            waOrderBtn.disabled = false;
            drawerBody.replaceChildren(
              ...state.cart.map((item) => {
                const row = el('div', 'cw-bp-cart-item');
                const thumb = el('div', 'cw-bp-cart-thumb');
                if (item.image) thumb.append(el('img', '', { src: item.image, alt: item.name }));

                const info = el('div', 'cw-bp-cart-info');
                info.append(
                  el('div', 'cw-bp-cart-name', { text: item.name }),
                  el('div', 'cw-bp-cart-meta', { text: `${item.variant} — ${formatMoney(item.price, cur)}` })
                );
                const bottom = el('div', 'cw-bp-cart-bottom');
                const qtyWrap = el('div', 'cw-bp-qty');
                const minus = el('button', '', { type: 'button', 'aria-label': 'Retirer' });
                minus.append(createIcon('minus', 12));
                const qSpan = el('span', '', { text: String(item.qty) });
                const plus = el('button', '', { type: 'button', 'aria-label': 'Ajouter' });
                plus.append(createIcon('plus', 12));
                minus.addEventListener('click', () => {
                  if (item.qty <= 1) state.cart = state.cart.filter((c) => c.key !== item.key);
                  else item.qty -= 1;
                  saveCart(storageKey, state.cart);
                  renderCart();
                });
                plus.addEventListener('click', () => {
                  item.qty += 1;
                  saveCart(storageKey, state.cart);
                  renderCart();
                });
                qtyWrap.append(minus, qSpan, plus);

                const del = el('button', '', {
                  type: 'button',
                  text: 'Retirer',
                  style: 'background:transparent;border:0;color:var(--bp-muted);font-size:11px;letter-spacing:0.06em;text-transform:uppercase;cursor:pointer;text-decoration:underline;font-family:inherit;',
                });
                del.addEventListener('click', () => {
                  state.cart = state.cart.filter((c) => c.key !== item.key);
                  saveCart(storageKey, state.cart);
                  renderCart();
                });
                bottom.append(qtyWrap, del);
                info.append(bottom);
                row.append(thumb, info);
                return row;
              })
            );
          }

          sumSubtotal.replaceChildren(el('span', '', { text: 'Sous-total' }), el('span', '', { text: formatMoney(totals.subtotal, cur) }));
          sumDiscount.hidden = totals.discount <= 0;
          sumDiscount.replaceChildren(
            el('span', '', { text: `Remise (${String(p.promoCode || 'PROMO')} -${totals.pct}%)` }),
            el('span', '', { text: `-${formatMoney(totals.discount, cur)}` })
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

          tabsWrap.replaceChildren(
            ...cats.map((c) => {
              const tab = el('button', 'cw-bp-tab', { type: 'button', text: c, 'data-active': String(state.category === c) });
              tab.addEventListener('click', () => {
                state.category = c;
                renderCatalog();
              });
              return tab;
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

          catalogCount.textContent = `${list.length} pièce${list.length > 1 ? 's' : ''}`;

          if (!list.length) {
            productGrid.replaceChildren(el('div', 'cw-bp-empty', { text: 'Aucun article ne correspond à cette recherche.' }));
            return;
          }

          productGrid.replaceChildren(
            ...list.map((prod) => {
              const card = el('article', 'cw-bp-card');
              const media = el('div', 'cw-bp-card__media');
              if (prod.image) {
                media.append(el('img', '', { src: prod.image, alt: prod.name, loading: 'lazy' }));
              }
              if (prod.badge) {
                media.append(el('span', 'cw-bp-card__badge', { text: prod.badge }));
              }

              const quickbar = el('div', 'cw-bp-card__quickbar');
              const quickViewBtn = el('button', 'cw-bp-card__quickadd', { type: 'button', text: 'Aperçu' });
              quickViewBtn.addEventListener('click', (ev) => {
                ev.stopPropagation();
                openQuickView(prod);
              });
              const quickAddBtn = el('button', 'cw-bp-card__quickadd', { type: 'button' });
              quickAddBtn.append(createIcon('plus', 13), el('span', '', { text: 'Ajouter' }));
              quickAddBtn.addEventListener('click', (ev) => {
                ev.stopPropagation();
                addToCart(prod, null, 1);
              });
              quickbar.append(quickViewBtn, quickAddBtn);
              media.append(quickbar);
              media.addEventListener('click', () => openQuickView(prod));

              const meta = el('div', 'cw-bp-card__meta');
              const left = el('div');
              const title = el('h3', 'cw-bp-card__title', { text: prod.name });
              title.addEventListener('click', () => openQuickView(prod));
              left.append(title, el('div', 'cw-bp-card__cat', { text: prod.category || '' }));

              const prices = el('div', 'cw-bp-prices');
              prices.append(el('span', 'cw-bp-price', { text: formatMoney(prod.price, cur) }));
              if (prod.compareAt && prod.compareAt > prod.price) {
                prices.append(el('span', 'cw-bp-compare', { text: formatMoney(prod.compareAt, cur) }));
              }

              meta.append(left, prices);
              card.append(media, meta);
              return card;
            })
          );
        };

        const renderReviews = () => {
          reviewsGrid.replaceChildren(
            ...getReviews().map((r) => {
              const card = el('article', 'cw-bp-review');
              card.append(
                el('div', 'cw-bp-review__stars', { text: makeStars(r.rating || 5) }),
                el('p', 'cw-bp-review__text', { text: `« ${r.text || ''} »` })
              );
              const author = el('div', 'cw-bp-review__author', { text: r.name || 'Client' });
              if (r.city) author.append(el('span', 'cw-bp-review__city', { text: ` · ${r.city}` }));
              card.append(author);
              return card;
            })
          );
        };

        const renderFaq = () => {
          faqList.replaceChildren(
            ...getFaqs().map((item, idx) => {
              const wrap = el('div', 'cw-bp-faq-item');
              const isOpen = state.openFaqIndex === idx;
              const qBtn = el('button', 'cw-bp-faq-q', { type: 'button', 'aria-expanded': String(isOpen) });
              qBtn.append(el('span', '', { text: item.q || '' }), createIcon(isOpen ? 'minus' : 'plus', 15));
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
            showToast(`Code ${expected} appliqué`);
          } else {
            showToast('Code promo invalide');
          }
        };
        const onCheckoutOpen = () => {
          if (!state.cart.length) return;
          closeCart();
          coForm.hidden = false;
          coDone.hidden = true;
          coTotalBox.replaceChildren(
            el('span', '', { text: 'Total' }),
            el('span', '', { text: formatMoney(getTotals().total, getCurrency()) })
          );
          coOverlay.hidden = false;
        };
        const onWaOrder = () => {
          if (!state.cart.length) return;
          const url = buildWhatsappOrderUrl(null);
          if (url !== '#contact') window.open(url, '_blank', 'noopener,noreferrer');
          latestCtx?.emit?.('onCheckout', { method: 'whatsapp', items: state.cart });
          latestCtx?.trackGoal?.('whatsapp_click', { value: getTotals().total });
        };
        const onCheckoutSubmit = async (ev) => {
          ev.preventDefault();
          const info = {
            name: fName.inp.value.trim(),
            phone: fPhone.inp.value.trim(),
            city: fCity.inp.value.trim(),
            address: fAddress.inp.value.trim(),
            payment: fPay.value,
          };
          const totals = getTotals();
          const waUrl = buildWhatsappOrderUrl(info);
          const orderRef = `CMD-${Date.now().toString().slice(-6)}`;
          coConfirm.disabled = true;
          try {
            if (typeof latestCtx?.collections?.append === 'function') {
              await latestCtx.collections.append('orders', {
                order_ref: orderRef,
                customer_name: info.name,
                phone: info.phone,
                city: info.city,
                address: info.address,
                payment_method: info.payment,
                total: totals.total,
                currency: getCurrency(),
                items_summary: state.cart.map((it) => `${it.qty}x ${it.name} (${it.variant})`).join(', '),
              });
            }
          } catch (err) {
            coConfirm.disabled = false;
            showToast(err?.message || 'Erreur lors de l’enregistrement de la commande');
            return;
          } finally {
            coConfirm.disabled = false;
          }
          coForm.hidden = true;
          coDone.hidden = false;
          const checkWrap = el('div', '', {
            style: 'width:48px;height:48px;border:1px solid var(--bp-text);border-radius:50%;display:inline-flex;align-items:center;justify-content:center;margin-bottom:16px;',
          });
          checkWrap.append(createIcon('check', 22));
          const waConfirmLink = el('a', 'cw-bp-btn cw-bp-btn--whatsapp', {
            href: sanitizeHref(waUrl),
            target: '_blank',
            rel: 'noopener noreferrer',
          });
          waConfirmLink.append(createIcon('message', 15), el('span', '', { text: 'Confirmer sur WhatsApp' }));
          coDone.replaceChildren(
            checkWrap,
            el('h4', '', {
              style: 'margin:0 0 8px;font-family:var(--bp-serif);font-size:24px;font-weight:400;',
              text: `Commande ${orderRef} enregistrée`,
            }),
            el('p', '', {
              style: 'margin:0 0 22px;font-size:14px;color:var(--bp-muted);',
              text: `Merci ${info.name}. Nous vous contacterons au ${info.phone} pour la livraison à ${info.city}.`,
            }),
            waConfirmLink
          );
          latestCtx?.emit?.('onCheckout', { orderRef, customer: info, items: state.cart, total: totals.total });
          latestCtx?.trackGoal?.('checkout_submit', { value: totals.total, eventId: orderRef });
          state.cart = [];
          state.promoApplied = false;
          saveCart(storageKey, state.cart);
          renderCart();
        };
        const onWaFloatClick = () => {
          latestCtx?.trackGoal?.('whatsapp_click', { value: 0 });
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
        waFloat.addEventListener('click', onWaFloatClick);
        coForm.addEventListener('submit', onCheckoutSubmit);
        window.addEventListener('keydown', onKeyDown);

        const sync = (nextCtx) => {
          latestCtx = nextCtx;
          const p = nextCtx?.props || {};
          const view = String(p.view || 'home');

          root.setAttribute('data-bp-theme', p.themeMode === 'dark' ? 'dark' : 'light');
          if (p.primaryColor && p.themeMode !== 'dark') root.style.setProperty('--bp-primary', String(p.primaryColor));
          if (p.accentColor) root.style.setProperty('--bp-accent', String(p.accentColor));

          const brandName = String(p.brandName || 'Maison Teranga');
          brandLink.textContent = brandName;
          fBrand.textContent = brandName;
          fTagline.textContent = String(p.tagline || 'Pièces durables et essentiels choisis avec soin.');
          fCopyright.textContent = `© ${new Date().getFullYear()} ${brandName}`;

          announcement.hidden = state.announcementDismissed || p.showAnnouncement === false;
          annText.textContent = String(p.announcementText || 'Livraison offerte dès 50 000 FCFA — Code BIENVENUE10');

          heroEyebrow.textContent = String(p.heroEyebrow || 'Collection permanente');
          heroTitle.textContent = String(p.heroTitle || 'Des objets et des coupes pensés pour durer.');
          heroSub.textContent = String(p.heroSubtitle || 'Maroquinerie en cuir plein grain, lin lavé et soins botaniques.');
          heroCta1.textContent = String(p.heroCtaLabel || 'Voir la sélection');
          heroCta2.textContent = String(p.heroSecondaryLabel || 'Découvrir l’offre');
          heroImg.src = String(p.heroImage || DEFAULT_HERO_IMAGE);

          catalogTitle.textContent = String(p.catalogTitle || 'Sélection du moment');
          catalogSub.textContent = String(p.catalogSubtitle || 'Pièces disponibles immédiatement en boutique et en livraison.');

          const code = String(p.promoCode || 'BIENVENUE10');
          promoKicker.textContent = String(p.promoKicker || 'Première commande');
          promoTitle.textContent = String(p.promoTitle || `${Number(p.promoPercent) || 10} % offerts sur votre première commande`);
          promoDesc.textContent = String(p.promoDesc || 'Renseignez le code dans votre panier avant de confirmer la livraison.');
          promoCodeEl.textContent = code;

          const email = String(p.contactEmail || 'contact@example.com').trim();
          fEmailLink.textContent = email;
          fEmailLink.href = `mailto:${email}`;

          const waRaw = String(p.whatsapp || '+221770000000').trim();
          const waDigits = waRaw.replace(/\D+/g, '');
          const waHref = waDigits ? `https://wa.me/${waDigits}` : '#contact';
          fWaLink.textContent = waRaw;
          fWaLink.href = waHref;
          waFloat.href = waHref;
          waFloat.hidden = p.showWhatsappFloat === false;

          fCityEl.textContent = String(p.city || 'Almadies, Dakar');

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
        loadCollections();

        return {
          update(nextCtx) {
            sync(nextCtx);
          },
          destroy() {
            destroyed = true;
            if (toastTimer) clearTimeout(toastTimer);
            searchInput.removeEventListener('input', onSearch);
            sortSelect.removeEventListener('change', onSort);
            cartBtn.removeEventListener('click', openCart);
            drawerClose.removeEventListener('click', closeCart);
            qvClose.removeEventListener('click', closeQuickView);
            promoApply.removeEventListener('click', onPromoApply);
            checkoutBtn.removeEventListener('click', onCheckoutOpen);
            waOrderBtn.removeEventListener('click', onWaOrder);
            waFloat.removeEventListener('click', onWaFloatClick);
            coForm.removeEventListener('submit', onCheckoutSubmit);
            window.removeEventListener('keydown', onKeyDown);
          },
        };
      },
    },
  },
};
