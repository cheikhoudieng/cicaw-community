export default {
  manifestVersion: 1,
  id: 'community/example-promo-banner',
  name: 'Bannière Promo',
  description: 'Bannière promotionnelle responsive avec bouton d’action et slot optionnel.',
  version: '1.0.0',
  styles: `
    .cw-comm-banner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      padding: 16px 20px;
      border-radius: var(--cw-radius, 12px);
      background: var(--cw-primary, #0f172a);
      color: var(--cw-primary-fg, #ffffff);
      font-family: var(--cw-font-sans, system-ui, -apple-system, sans-serif);
    }
    .cw-comm-banner__copy {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }
    .cw-comm-banner__title {
      margin: 0;
      font-size: 16px;
      font-weight: 700;
      line-height: 1.3;
    }
    .cw-comm-banner__subtitle {
      margin: 0;
      font-size: 13px;
      opacity: 0.88;
      line-height: 1.4;
    }
    .cw-comm-banner__btn {
      padding: 9px 16px;
      border-radius: calc(var(--cw-radius, 12px) * 0.65);
      border: 0;
      background: #ffffff;
      color: #0f172a;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: opacity 120ms ease;
    }
    .cw-comm-banner__btn:hover {
      opacity: 0.92;
    }
  `,
  capabilities: {
    state: { read: [], write: [] },
    actions: { emit: ['navigate', 'toast'] },
    network: { allowedHosts: [] },
  },
  components: {
    PromoBanner: {
      runtime: 'native-esm',
      label: 'Bannière Promo',
      description: 'Bannière d’annonce avec titre, sous-titre, bouton et zone de contenu optionnelle.',
      category: 'Marketing',
      slots: ['footer'],
      styleParts: ['title', 'subtitle', 'button'],
      props: [
        { name: 'title', label: 'Titre', type: 'string', default: 'Livraison offerte dès 35 000 FCFA' },
        { name: 'subtitle', label: 'Sous-titre', type: 'string', default: 'Valable sur toute la boutique cette semaine.' },
        { name: 'ctaLabel', label: 'Bouton', type: 'string', default: 'Découvrir' },
        { name: 'ctaHref', label: 'Lien du bouton', type: 'string', default: '/catalogue' },
      ],
      events: ['onCtaClick'],
      mount(rootEl, ctx) {
        const wrap = document.createElement('div');
        wrap.className = 'cw-comm-banner';

        const copy = document.createElement('div');
        copy.className = 'cw-comm-banner__copy';

        const titleEl = document.createElement('p');
        titleEl.className = 'cw-comm-banner__title';
        titleEl.setAttribute('data-cicaw-part', 'title');

        const subtitleEl = document.createElement('p');
        subtitleEl.className = 'cw-comm-banner__subtitle';
        subtitleEl.setAttribute('data-cicaw-part', 'subtitle');

        copy.append(titleEl, subtitleEl);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cw-comm-banner__btn';
        btn.setAttribute('data-cicaw-part', 'button');

        const slotEl = document.createElement('div');
        slotEl.setAttribute('data-cicaw-slot', 'footer');

        let latestCtx = ctx;
        const onClick = () => {
          const href = String(latestCtx?.props?.ctaHref || '').trim();
          latestCtx?.emit?.('onCtaClick', { href });
          if (href && typeof latestCtx?.navigate === 'function') {
            latestCtx.navigate(href);
          }
        };
        btn.addEventListener('click', onClick);

        wrap.append(copy, btn, slotEl);
        rootEl.replaceChildren(wrap);

        const sync = (nextCtx) => {
          latestCtx = nextCtx;
          const p = nextCtx?.props || {};
          titleEl.textContent = String(p.title ?? 'Livraison offerte dès 35 000 FCFA');
          const sub = String(p.subtitle ?? '');
          subtitleEl.textContent = sub;
          subtitleEl.style.display = sub ? '' : 'none';
          const label = String(p.ctaLabel ?? 'Découvrir');
          btn.textContent = label;
          btn.style.display = label ? '' : 'none';
        };

        sync(ctx);
        return { sync, btn, onClick };
      },
      update(ctxOrEl, maybeCtx) {
        const ctx = maybeCtx || ctxOrEl;
        if (ctx?.instance?.sync) ctx.instance.sync(ctx);
      },
      unmount(rootEl, instance) {
        if (instance?.btn && instance?.onClick) {
          instance.btn.removeEventListener('click', instance.onClick);
        }
        rootEl.replaceChildren();
      },
    },
  },
};
