const DEFAULT_ITEMS = [
  {
    q: 'Quels sont vos délais de livraison ?',
    a: 'Nous livrons sous 24 heures à Dakar et sous 48 à 72 heures dans les autres régions.',
  },
  {
    q: 'Quels moyens de paiement acceptez-vous ?',
    a: 'Vous pouvez régler par Wave, Orange Money, carte bancaire ou à la livraison.',
  },
  {
    q: 'Puis-je échanger ou retourner un article ?',
    a: 'Oui, vous disposez de 7 jours après réception pour demander un échange simple et rapide.',
  },
];

function parseFaqItems(raw) {
  if (Array.isArray(raw) && raw.length > 0) return raw;
  if (typeof raw === 'string' && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch {
      // fallback to default items
    }
  }
  return DEFAULT_ITEMS;
}

export default {
  manifestVersion: 1,
  id: 'community/faq-accordion',
  name: 'FAQ Accordéon',
  description: 'Section Questions fréquentes accessible et personnalisable avec ouverture fluide.',
  version: '1.0.0',
  styles: `
    .cw-faq {
      width: 100%;
      max-width: 780px;
      margin: 0 auto;
      font-family: var(--cw-font-sans, system-ui, -apple-system, sans-serif);
      color: var(--cw-text, #0f172a);
    }
    .cw-faq__heading {
      margin: 0 0 16px;
      font-family: var(--cw-font-heading, var(--cw-font-sans, system-ui, sans-serif));
      font-size: 24px;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    .cw-faq__list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .cw-faq__item {
      border: 1px solid var(--cw-border, #e2e8f0);
      border-radius: var(--cw-radius, 12px);
      background: var(--cw-surface, #ffffff);
      overflow: hidden;
      transition: border-color 140ms ease;
    }
    .cw-faq__item.is-open {
      border-color: var(--cw-primary, #0f172a);
    }
    .cw-faq__trigger {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 16px 18px;
      border: 0;
      background: transparent;
      color: inherit;
      font-size: 15px;
      font-weight: 600;
      text-align: left;
      cursor: pointer;
    }
    .cw-faq__icon {
      flex-shrink: 0;
      font-size: 18px;
      line-height: 1;
      opacity: 0.7;
      transition: transform 160ms ease;
    }
    .cw-faq__item.is-open .cw-faq__icon {
      transform: rotate(45deg);
      opacity: 1;
    }
    .cw-faq__panel {
      display: none;
      padding: 0 18px 16px;
      font-size: 14px;
      line-height: 1.6;
      color: var(--cw-text-muted, #475569);
    }
    .cw-faq__item.is-open .cw-faq__panel {
      display: block;
    }
  `,
  capabilities: {
    state: { read: [], write: [] },
    actions: { emit: [] },
    network: { allowedHosts: [] },
  },
  components: {
    FaqAccordion: {
      runtime: 'native-esm',
      label: 'FAQ Accordéon',
      description: 'Liste de questions/réponses dépliables avec support clavier et ARIA.',
      category: 'Contenu',
      styleParts: ['heading', 'question', 'answer'],
      props: [
        { name: 'heading', label: 'Titre de section', type: 'string', default: 'Questions fréquentes' },
        { name: 'singleOpen', label: 'Une seule ouverte à la fois', type: 'boolean', default: true },
        { name: 'openFirst', label: 'Ouvrir la 1re question', type: 'boolean', default: true },
        { name: 'items', label: 'Questions (tableau JSON [{q, a}])', type: 'json', default: DEFAULT_ITEMS },
      ],
      events: ['onToggle'],
      mount(rootEl, ctx) {
        const container = document.createElement('section');
        container.className = 'cw-faq';

        const headingEl = document.createElement('h2');
        headingEl.className = 'cw-faq__heading';
        headingEl.setAttribute('data-cicaw-part', 'heading');

        const listEl = document.createElement('div');
        listEl.className = 'cw-faq__list';
        container.append(headingEl, listEl);
        rootEl.replaceChildren(container);

        let latestCtx = ctx;
        const openSet = new Set();
        let lastItemsKey = '';

        const renderItems = (items, singleOpen) => {
          listEl.replaceChildren();
          items.forEach((raw, idx) => {
            const qText = String(raw?.q ?? raw?.question ?? '').trim();
            const aText = String(raw?.a ?? raw?.answer ?? '').trim();
            if (!qText) return;

            const itemEl = document.createElement('div');
            const isOpen = openSet.has(idx);
            itemEl.className = isOpen ? 'cw-faq__item is-open' : 'cw-faq__item';

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'cw-faq__trigger';
            btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            btn.setAttribute('data-cicaw-part', 'question');

            const labelSpan = document.createElement('span');
            labelSpan.textContent = qText;
            const iconSpan = document.createElement('span');
            iconSpan.className = 'cw-faq__icon';
            iconSpan.setAttribute('aria-hidden', 'true');
            iconSpan.textContent = '+';
            btn.append(labelSpan, iconSpan);

            const panel = document.createElement('div');
            panel.className = 'cw-faq__panel';
            panel.setAttribute('role', 'region');
            panel.setAttribute('data-cicaw-part', 'answer');
            panel.textContent = aText;

            btn.addEventListener('click', () => {
              const willOpen = !openSet.has(idx);
              if (singleOpen) openSet.clear();
              if (willOpen) openSet.add(idx);
              else openSet.delete(idx);
              latestCtx?.emit?.('onToggle', { index: idx, open: willOpen, question: qText });
              renderItems(items, singleOpen);
            });

            itemEl.append(btn, panel);
            listEl.appendChild(itemEl);
          });
        };

        const sync = (nextCtx) => {
          latestCtx = nextCtx;
          const p = nextCtx?.props || {};
          const heading = String(p.heading ?? '').trim();
          headingEl.textContent = heading;
          headingEl.style.display = heading ? '' : 'none';

          const items = parseFaqItems(p.items);
          const key = JSON.stringify(items);
          if (key !== lastItemsKey) {
            lastItemsKey = key;
            openSet.clear();
            if (p.openFirst !== false && items.length > 0) {
              openSet.add(0);
            }
          }
          renderItems(items, p.singleOpen !== false);
        };

        sync(ctx);
        return { sync };
      },
      update(ctxOrEl, maybeCtx) {
        const ctx = maybeCtx || ctxOrEl;
        if (ctx?.instance?.sync) ctx.instance.sync(ctx);
      },
      unmount(rootEl) {
        rootEl.replaceChildren();
      },
    },
  },
};
