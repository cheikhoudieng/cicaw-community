function normalizePhone(raw) {
  return String(raw || '').replace(/[^0-9]/g, '');
}

function createWhatsAppIcon() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', '22');
  svg.setAttribute('height', '22');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  const path = document.createElementNS(ns, 'path');
  path.setAttribute(
    'd',
    'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z'
  );
  svg.appendChild(path);
  return svg;
}

export default {
  manifestVersion: 1,
  id: 'community/whatsapp-float-button',
  name: 'Bouton WhatsApp Flottant',
  description: 'Bouton d’action rapide flottant pour démarrer une discussion WhatsApp avec message pré-rempli.',
  version: '1.0.0',
  styles: `
    .cw-wa-float {
      position: fixed;
      bottom: 20px;
      z-index: 900;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
      border-radius: 999px;
      background: #16a34a;
      color: #ffffff;
      text-decoration: none;
      font-family: var(--cw-font-sans, system-ui, -apple-system, sans-serif);
      font-size: 14px;
      font-weight: 600;
      line-height: 1;
      box-shadow: 0 10px 26px rgba(22, 163, 74, 0.35);
      transition: transform 140ms ease, box-shadow 140ms ease, opacity 140ms ease;
    }
    .cw-wa-float.is-right { right: 20px; }
    .cw-wa-float.is-left { left: 20px; }
    .cw-wa-float.is-compact { padding: 14px; }
    .cw-wa-float:hover {
      transform: translateY(-2px);
      box-shadow: 0 14px 30px rgba(22, 163, 74, 0.42);
    }
    .cw-wa-float__icon {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .cw-wa-float__dot {
      position: absolute;
      top: -2px;
      right: -2px;
      width: 9px;
      height: 9px;
      border-radius: 999px;
      background: #4ade80;
      border: 2px solid #16a34a;
    }
    .cw-wa-float__label {
      white-space: nowrap;
    }
    @media (max-width: 640px) {
      .cw-wa-float { bottom: 16px; }
      .cw-wa-float.is-right { right: 16px; }
      .cw-wa-float.is-left { left: 16px; }
    }
  `,
  capabilities: {
    state: { read: [], write: [] },
    actions: { emit: ['toast'] },
    network: { allowedHosts: [] },
  },
  components: {
    WhatsAppFloatButton: {
      runtime: 'native-esm',
      label: 'Bouton WhatsApp',
      description: 'Bouton flottant WhatsApp avec numéro, message pré-rempli et position personnalisables.',
      category: 'Commerce',
      styleParts: ['label', 'icon'],
      props: [
        { name: 'phone', label: 'Numéro WhatsApp', type: 'string', default: '+221770000000' },
        { name: 'message', label: 'Message pré-rempli', type: 'string', default: 'Bonjour, je souhaite obtenir plus d’informations.' },
        { name: 'label', label: 'Texte du bouton', type: 'string', default: 'WhatsApp' },
        { name: 'position', label: 'Position', type: 'enum', options: ['right', 'left'], default: 'right' },
        { name: 'showOnlineDot', label: 'Point en ligne', type: 'boolean', default: true },
      ],
      events: ['onOpenWhatsApp'],
      mount(rootEl, ctx) {
        const link = document.createElement('a');
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'cw-wa-float is-right';

        const iconWrap = document.createElement('span');
        iconWrap.className = 'cw-wa-float__icon';
        iconWrap.setAttribute('data-cicaw-part', 'icon');
        iconWrap.appendChild(createWhatsAppIcon());

        const dot = document.createElement('span');
        dot.className = 'cw-wa-float__dot';
        dot.setAttribute('aria-hidden', 'true');
        iconWrap.appendChild(dot);

        const labelEl = document.createElement('span');
        labelEl.className = 'cw-wa-float__label';
        labelEl.setAttribute('data-cicaw-part', 'label');

        link.append(iconWrap, labelEl);

        let latestCtx = ctx;
        const onClick = () => {
          latestCtx?.emit?.('onOpenWhatsApp', { href: link.href });
        };
        link.addEventListener('click', onClick);

        rootEl.replaceChildren(link);

        const sync = (nextCtx) => {
          latestCtx = nextCtx;
          const p = nextCtx?.props || {};
          const digits = normalizePhone(p.phone || '+221770000000');
          const msg = String(p.message || '').trim();
          const base = digits ? `https://wa.me/${digits}` : 'https://wa.me/';
          link.href = msg ? `${base}?text=${encodeURIComponent(msg)}` : base;

          const labelText = String(p.label ?? 'WhatsApp').trim();
          labelEl.textContent = labelText;
          labelEl.style.display = labelText ? '' : 'none';
          link.setAttribute('aria-label', labelText || 'Contacter sur WhatsApp');

          const isLeft = p.position === 'left';
          link.classList.toggle('is-left', isLeft);
          link.classList.toggle('is-right', !isLeft);
          link.classList.toggle('is-compact', !labelText);
          dot.style.display = p.showOnlineDot === false ? 'none' : '';
        };

        sync(ctx);
        return { sync, link, onClick };
      },
      update(ctxOrEl, maybeCtx) {
        const ctx = maybeCtx || ctxOrEl;
        if (ctx?.instance?.sync) ctx.instance.sync(ctx);
      },
      unmount(rootEl, instance) {
        if (instance?.link && instance?.onClick) {
          instance.link.removeEventListener('click', instance.onClick);
        }
        rootEl.replaceChildren();
      },
    },
  },
};
