export default {
  manifestVersion: 1,
  id: 'community/starter-ui',
  name: 'Starter UI (Vitrine)',
  description: 'Sections vitrine prêtes à l’emploi (hero, grille de services, contact) autonomes en native-esm.',
  version: '1.0.0',
  styles: `
    .cw-su-page {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      background: var(--cw-bg, #ffffff);
      color: var(--cw-text, #0f172a);
      font-family: var(--cw-font-sans, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
    }
    .cw-su-hero {
      background: var(--cw-surface, #f8fafc);
      border-bottom: 1px solid var(--cw-border, #e2e8f0);
      padding: 72px 24px;
      text-align: center;
    }
    .cw-su-hero__inner {
      max-width: 720px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }
    .cw-su-hero__title {
      margin: 0;
      font-size: clamp(30px, 5vw, 48px);
      font-weight: 800;
      letter-spacing: -0.02em;
      line-height: 1.12;
      color: var(--cw-text, #0f172a);
    }
    .cw-su-hero__subtitle {
      margin: 0;
      font-size: clamp(16px, 2.2vw, 19px);
      line-height: 1.55;
      color: #475569;
      max-width: 600px;
    }
    .cw-su-hero__cta {
      margin-top: 8px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 13px 26px;
      border-radius: var(--cw-radius, 12px);
      background: var(--cw-primary, #0f766e);
      color: var(--cw-primary-fg, #ffffff);
      font-size: 15px;
      font-weight: 600;
      text-decoration: none;
      border: 0;
      cursor: pointer;
      transition: opacity 120ms ease, transform 120ms ease;
    }
    .cw-su-hero__cta:hover {
      opacity: 0.92;
      transform: translateY(-1px);
    }
    .cw-su-services {
      max-width: 1040px;
      width: 100%;
      margin: 0 auto;
      padding: 64px 24px;
      box-sizing: border-box;
    }
    .cw-su-services__heading {
      margin: 0 0 8px;
      font-size: 28px;
      font-weight: 700;
      text-align: center;
      letter-spacing: -0.015em;
    }
    .cw-su-services__sub {
      margin: 0 0 36px;
      font-size: 15px;
      color: #64748b;
      text-align: center;
    }
    .cw-su-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 20px;
    }
    .cw-su-card {
      padding: 24px;
      border-radius: var(--cw-radius, 12px);
      border: 1px solid var(--cw-border, #e2e8f0);
      background: var(--cw-bg, #ffffff);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .cw-su-card__title {
      margin: 0;
      font-size: 17px;
      font-weight: 700;
      color: var(--cw-text, #0f172a);
    }
    .cw-su-card__desc {
      margin: 0;
      font-size: 14px;
      line-height: 1.55;
      color: #475569;
    }
    .cw-su-footer {
      margin-top: auto;
      background: #0f172a;
      color: #ffffff;
      padding: 48px 24px;
      text-align: center;
    }
    .cw-su-footer__heading {
      margin: 0 0 10px;
      font-size: 22px;
      font-weight: 700;
    }
    .cw-su-footer__links {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 16px;
      font-size: 14px;
      color: #cbd5e1;
    }
    .cw-su-footer__link {
      color: #f8fafc;
      text-decoration: underline;
      text-underline-offset: 3px;
    }
    .cw-su-slot {
      max-width: 1040px;
      width: 100%;
      margin: 0 auto;
      padding: 0 24px;
      box-sizing: border-box;
    }
  `,
  capabilities: {
    state: { read: [], write: [] },
    actions: { emit: ['navigate', 'toast'] },
    network: { allowedHosts: [] },
  },
  components: {
    StarterVitrine: {
      runtime: 'native-esm',
      label: 'Vitrine Complète',
      description: 'Page vitrine complète responsive (Hero, 3 services, Contact).',
      category: 'Marketing',
      slots: ['extra'],
      styleParts: ['hero', 'title', 'subtitle', 'cta', 'services', 'footer'],
      props: [
        { name: 'brandName', label: 'Nom de votre activité', type: 'string', default: 'Ma Boutique' },
        { name: 'tagline', label: 'Accroche', type: 'string', default: 'Des services simples, rapides et accessibles.' },
        { name: 'primaryColor', label: 'Couleur principale', type: 'color', default: '#0f766e' },
        { name: 'ctaLabel', label: 'Texte du bouton', type: 'string', default: 'Nous contacter' },
        { name: 'contactEmail', label: 'Email de contact', type: 'string', default: 'contact@example.com' },
        { name: 'whatsapp', label: 'Numéro WhatsApp', type: 'string', default: '+221770000000' },
        { name: 'servicesTitle', label: 'Titre section services', type: 'string', default: 'Nos services' },
        { name: 'service1Title', label: 'Service 1 — Titre', type: 'string', default: 'Qualité garantie' },
        { name: 'service1Desc', label: 'Service 1 — Description', type: 'string', default: 'Des prestations soigneusement sélectionnées pour répondre à vos besoins.' },
        { name: 'service2Title', label: 'Service 2 — Titre', type: 'string', default: 'Accompagnement rapide' },
        { name: 'service2Desc', label: 'Service 2 — Description', type: 'string', default: 'Une équipe disponible par email ou WhatsApp à chaque étape.' },
        { name: 'service3Title', label: 'Service 3 — Titre', type: 'string', default: 'Tarifs transparents' },
        { name: 'service3Desc', label: 'Service 3 — Description', type: 'string', default: 'Des offres claires, sans frais cachés, adaptées à vos objectifs.' },
      ],
      events: ['onCtaClick'],
      mount(rootEl, ctx) {
        const page = document.createElement('div');
        page.className = 'cw-su-page';

        const hero = document.createElement('header');
        hero.className = 'cw-su-hero';
        hero.setAttribute('data-cicaw-part', 'hero');

        const heroInner = document.createElement('div');
        heroInner.className = 'cw-su-hero__inner';

        const titleEl = document.createElement('h1');
        titleEl.className = 'cw-su-hero__title';
        titleEl.setAttribute('data-cicaw-part', 'title');

        const subEl = document.createElement('p');
        subEl.className = 'cw-su-hero__subtitle';
        subEl.setAttribute('data-cicaw-part', 'subtitle');

        const ctaEl = document.createElement('a');
        ctaEl.className = 'cw-su-hero__cta';
        ctaEl.setAttribute('data-cicaw-part', 'cta');
        ctaEl.href = '#contact';

        heroInner.append(titleEl, subEl, ctaEl);
        hero.append(heroInner);

        const services = document.createElement('section');
        services.className = 'cw-su-services';
        services.setAttribute('data-cicaw-part', 'services');

        const servicesHeading = document.createElement('h2');
        servicesHeading.className = 'cw-su-services__heading';

        const servicesSub = document.createElement('p');
        servicesSub.className = 'cw-su-services__sub';
        servicesSub.textContent = 'Tout ce dont vous avez besoin pour démarrer rapidement.';

        const grid = document.createElement('div');
        grid.className = 'cw-su-grid';

        const cards = [0, 1, 2].map(() => {
          const card = document.createElement('article');
          card.className = 'cw-su-card';
          const ct = document.createElement('h3');
          ct.className = 'cw-su-card__title';
          const cd = document.createElement('p');
          cd.className = 'cw-su-card__desc';
          card.append(ct, cd);
          grid.append(card);
          return { ct, cd };
        });

        services.append(servicesHeading, servicesSub, grid);

        const slotEl = document.createElement('div');
        slotEl.className = 'cw-su-slot';
        slotEl.setAttribute('data-cicaw-slot', 'extra');

        const footer = document.createElement('footer');
        footer.id = 'contact';
        footer.className = 'cw-su-footer';
        footer.setAttribute('data-cicaw-part', 'footer');

        const footerHeading = document.createElement('h3');
        footerHeading.className = 'cw-su-footer__heading';
        footerHeading.textContent = 'Parlons de votre projet';

        const footerLinks = document.createElement('div');
        footerLinks.className = 'cw-su-footer__links';

        const emailLink = document.createElement('a');
        emailLink.className = 'cw-su-footer__link';

        const waLink = document.createElement('a');
        waLink.className = 'cw-su-footer__link';
        waLink.target = '_blank';
        waLink.rel = 'noopener noreferrer';

        footerLinks.append(emailLink, waLink);
        footer.append(footerHeading, footerLinks);

        page.append(hero, services, slotEl, footer);
        rootEl.replaceChildren(page);

        let latestCtx = ctx;
        const onCtaClick = () => {
          latestCtx?.emit?.('onCtaClick', { section: 'hero' });
        };
        ctaEl.addEventListener('click', onCtaClick);

        const sync = (nextCtx) => {
          latestCtx = nextCtx;
          const p = nextCtx?.props || {};
          titleEl.textContent = String(p.brandName || 'Ma Boutique');
          subEl.textContent = String(p.tagline || 'Des services simples, rapides et accessibles.');
          ctaEl.textContent = String(p.ctaLabel || 'Nous contacter');
          const primary = String(p.primaryColor || '').trim();
          if (primary) ctaEl.style.background = primary;

          servicesHeading.textContent = String(p.servicesTitle || 'Nos services');
          cards[0].ct.textContent = String(p.service1Title || 'Qualité garantie');
          cards[0].cd.textContent = String(p.service1Desc || 'Des prestations soigneusement sélectionnées pour répondre à vos besoins.');
          cards[1].ct.textContent = String(p.service2Title || 'Accompagnement rapide');
          cards[1].cd.textContent = String(p.service2Desc || 'Une équipe disponible par email ou WhatsApp à chaque étape.');
          cards[2].ct.textContent = String(p.service3Title || 'Tarifs transparents');
          cards[2].cd.textContent = String(p.service3Desc || 'Des offres claires, sans frais cachés, adaptées à vos objectifs.');

          const email = String(p.contactEmail || 'contact@example.com').trim();
          emailLink.textContent = email;
          emailLink.href = `mailto:${email}`;

          const waRaw = String(p.whatsapp || '+221770000000').trim();
          const waDigits = waRaw.replace(/\D+/g, '');
          waLink.textContent = `WhatsApp : ${waRaw}`;
          waLink.href = waDigits ? `https://wa.me/${waDigits}` : '#contact';
        };

        sync(ctx);
        return {
          update(nextCtx) {
            sync(nextCtx);
          },
          destroy() {
            ctaEl.removeEventListener('click', onCtaClick);
          },
        };
      },
    },
  },
};
