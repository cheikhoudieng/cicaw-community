function safeStorageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key, val) {
  try {
    window.localStorage.setItem(key, val);
  } catch {
    // ignore storage errors in private mode / sandboxes
  }
}

export default {
  manifestVersion: 1,
  id: 'community/announcement-bar',
  name: 'Barre d’Annonce',
  description: 'Bandeau d’information ou promotion fermable, idéal en haut de page.',
  version: '1.0.0',
  styles: `
    .cw-ann-bar {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
      padding: 10px 44px 10px 16px;
      position: relative;
      background: var(--cw-primary, #0f172a);
      color: var(--cw-primary-fg, #ffffff);
      font-family: var(--cw-font-sans, system-ui, -apple-system, sans-serif);
      font-size: 13px;
      line-height: 1.4;
      text-align: center;
    }
    .cw-ann-bar__badge {
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.2);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    .cw-ann-bar__text {
      margin: 0;
      font-weight: 500;
    }
    .cw-ann-bar__cta {
      color: inherit;
      font-weight: 700;
      text-decoration: underline;
      text-underline-offset: 2px;
      cursor: pointer;
      background: transparent;
      border: 0;
      padding: 0;
      font-size: 13px;
    }
    .cw-ann-bar__close {
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      width: 26px;
      height: 26px;
      border: 0;
      border-radius: 999px;
      background: transparent;
      color: inherit;
      opacity: 0.8;
      font-size: 18px;
      line-height: 1;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .cw-ann-bar__close:hover {
      opacity: 1;
      background: rgba(255, 255, 255, 0.14);
    }
  `,
  capabilities: {
    state: { read: [], write: [] },
    actions: { emit: ['navigate'] },
    network: { allowedHosts: [] },
  },
  components: {
    AnnouncementBar: {
      runtime: 'native-esm',
      label: 'Barre d’Annonce',
      description: 'Bandeau promo fermable avec mémorisation du choix visiteur.',
      category: 'Marketing',
      styleParts: ['badge', 'text', 'cta'],
      props: [
        { name: 'idKey', label: 'ID mémorisation', type: 'string', default: 'promo-v1' },
        { name: 'badge', label: 'Badge', type: 'string', default: 'Nouveau' },
        { name: 'text', label: 'Message', type: 'string', default: 'Livraison express en 24h à Dakar et environs.' },
        { name: 'ctaLabel', label: 'Texte du lien', type: 'string', default: 'En profiter' },
        { name: 'ctaHref', label: 'Lien', type: 'string', default: '/catalogue' },
        { name: 'dismissible', label: 'Fermable', type: 'boolean', default: true },
        { name: 'backgroundColor', label: 'Couleur de fond', type: 'string', default: '' },
        { name: 'textColor', label: 'Couleur du texte', type: 'string', default: '' },
      ],
      events: ['onCtaClick', 'onDismiss'],
      mount(rootEl, ctx) {
        const bar = document.createElement('div');
        bar.className = 'cw-ann-bar';
        bar.setAttribute('role', 'region');
        bar.setAttribute('aria-label', 'Annonce');

        const badgeEl = document.createElement('span');
        badgeEl.className = 'cw-ann-bar__badge';
        badgeEl.setAttribute('data-cicaw-part', 'badge');

        const textEl = document.createElement('p');
        textEl.className = 'cw-ann-bar__text';
        textEl.setAttribute('data-cicaw-part', 'text');

        const ctaBtn = document.createElement('button');
        ctaBtn.type = 'button';
        ctaBtn.className = 'cw-ann-bar__cta';
        ctaBtn.setAttribute('data-cicaw-part', 'cta');

        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'cw-ann-bar__close';
        closeBtn.setAttribute('aria-label', 'Fermer l’annonce');
        closeBtn.textContent = '×';

        let latestCtx = ctx;
        const getStorageKey = () => `cw_ann_dismissed_${String(latestCtx?.props?.idKey || 'default')}`;

        const onCta = () => {
          const href = String(latestCtx?.props?.ctaHref || '').trim();
          latestCtx?.emit?.('onCtaClick', { href });
          if (href && typeof latestCtx?.navigate === 'function') {
            latestCtx.navigate(href);
          }
        };

        const onClose = () => {
          safeStorageSet(getStorageKey(), '1');
          bar.style.display = 'none';
          latestCtx?.emit?.('onDismiss', { idKey: String(latestCtx?.props?.idKey || 'default') });
        };

        ctaBtn.addEventListener('click', onCta);
        closeBtn.addEventListener('click', onClose);
        bar.append(badgeEl, textEl, ctaBtn, closeBtn);
        rootEl.replaceChildren(bar);

        const sync = (nextCtx) => {
          latestCtx = nextCtx;
          const p = nextCtx?.props || {};
          const dismissed = p.dismissible !== false && safeStorageGet(getStorageKey()) === '1';
          bar.style.display = dismissed ? 'none' : 'flex';

          const badge = String(p.badge ?? '').trim();
          badgeEl.textContent = badge;
          badgeEl.style.display = badge ? '' : 'none';

          textEl.textContent = String(p.text ?? '');

          const cta = String(p.ctaLabel ?? '').trim();
          ctaBtn.textContent = cta;
          ctaBtn.style.display = cta ? '' : 'none';

          closeBtn.style.display = p.dismissible === false ? 'none' : '';
          bar.style.background = p.backgroundColor ? String(p.backgroundColor) : '';
          bar.style.color = p.textColor ? String(p.textColor) : '';
        };

        sync(ctx);
        return { sync, ctaBtn, closeBtn, onCta, onClose };
      },
      update(ctxOrEl, maybeCtx) {
        const ctx = maybeCtx || ctxOrEl;
        if (ctx?.instance?.sync) ctx.instance.sync(ctx);
      },
      unmount(rootEl, instance) {
        if (instance?.ctaBtn && instance?.onCta) instance.ctaBtn.removeEventListener('click', instance.onCta);
        if (instance?.closeBtn && instance?.onClose) instance.closeBtn.removeEventListener('click', instance.onClose);
        rootEl.replaceChildren();
      },
    },
  },
};
