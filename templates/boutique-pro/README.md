# Boutique Pro — E-commerce Éditorial (`boutique-pro`)

Modèle e-commerce complet, éditorial et autonome pour **Cicaw SDUI**, conforme aux standards `cicaw-template-author`, `cicaw-plugin-author` et `cicaw-ui-craft`. Livré avec son plugin UI privé (`community/boutique-pro-ui`) qui ne nécessite aucun composant natif.

## Fonctionnalités incluses

- **Collections intégrées** (`included_sections.collections_schema` + `collections_data`) :
  - `products` (public) — catalogue avec 8 pièces démo, prix, prix barré, variantes, photo HTTPS
  - `reviews` (public) — 3 avis clients vérifiés
  - `faqs` (public) — 4 questions fréquentes
  - `orders` (`public_append` + `public_guard`) — enregistrement direct des commandes
  - `newsletter` (`public_append` + `public_guard`) — enregistrement des inscriptions
- **Objectifs de conversion** (`goals[]`) : `add_to_cart`, `checkout_submit`, `whatsapp_click`, `newsletter_signup`
- **Design éditorial sans clichés** : palette chaude (`#FAF9F6`, `#F2F0EB`, `#141413`, `#8C5A3C`), typographie serif + sans-serif, photographies réelles, icônes SVG vectorielles uniformes, mode sombre obsidienne
- **Responsive Studio + Mobile** : `@container` + `@media` et respect de `prefers-reduced-motion`
- **Accessibilité** : landmarks `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `aria-expanded`, `aria-label`
- **Couverture 16:10** : `preview_image_url` (`1280×800`) prête pour `/start` et la galerie
- **Pages & routes** : `/` (`home`), `/catalogue` (`catalogue`), `/faq` (`faq`)
- **Panier latéral persistant** (`localStorage`) : progression livraison gratuite, code promo configurable (`BIENVENUE10`), formulaire de commande (`CMD-XXXXXX`), commande directe via WhatsApp

## Paramètres personnalisables

`brand_name`, `tagline`, `theme_mode` (`light` / `dark`), `primary`, `accent`, `currency`, `announcement_text`, `hero_title`, `hero_subtitle`, `promo_code`, `promo_percent`, `shipping_fee`, `free_shipping_threshold`, `contact_email`, `whatsapp`, `city`.
