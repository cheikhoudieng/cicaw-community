# Boutique Pro — E-commerce Complet (`boutique-pro`)

Modèle e-commerce autonome et hautement personnalisable pour **Cicaw SDUI**, livré avec son plugin UI privé (`community/boutique-pro-ui`) qui ne nécessite aucun composant natif.

## Fonctionnalités incluses

- **Barre d'annonce promotionnelle** fermable avec badge personnalisable
- **Header sticky** avec navigation, recherche en direct et bouton panier avec compteur
- **Hero bannière** personnalisable (badge, titre, sous-titre, double CTA, image optionnelle, indicateurs de confiance)
- **Bloc de réassurance** (livraison, paiement Wave / Orange Money / CB / espèces, retours 14j, support WhatsApp)
- **Catalogue interactif** : filtres par catégorie, recherche instantanée, tri (populaires, prix croissant/décroissant, mieux notés)
- **Fiche produit en aperçu rapide** avec sélection de variante (taille/couleur) et quantité
- **Panier latéral persistant** (`localStorage`) :
  - barre de progression vers la **livraison gratuite**
  - gestion des quantités et suppression
  - **code promo** configurable (ex. `BIENVENUE10`)
  - **formulaire de commande** avec référence générée (`CMD-XXXXXX`)
  - **commande directe via WhatsApp** avec récapitulatif complet pré-rempli
- **Bannière promotionnelle** avec bouton d'application directe du code promo au panier
- **Avis clients** vérifiés
- **FAQ accordéon** accessible (`aria-expanded`)
- **Inscription newsletter** avec confirmation instantanée
- **Footer complet** avec badges de paiement, liens et contact
- **Bouton WhatsApp flottant** désactivable
- **Thème clair / sombre** et personnalisation complète des couleurs `--cw-*`

## Pages & routes incluses

- `/` (`home`) — Boutique complète
- `/catalogue` (`catalogue`) — Vue centrée catalogue & filtres
- `/faq` (`faq`) — Vue aide & questions fréquentes

## Paramètres personnalisables à l'installation

- `brand_name`, `tagline`, `city`
- `theme_mode` (`light` ou `dark`), `primary`, `accent`
- `currency` (`FCFA`, `EUR`, `USD`, etc.)
- `announcement_text`, `hero_title`, `hero_subtitle`
- `promo_code`, `promo_percent`
- `shipping_fee`, `free_shipping_threshold`
- `contact_email`, `whatsapp`

## Personnalisation avancée via Studio

Chaque section expose un `data-cicaw-part` (`announcement`, `header`, `hero`, `trust`, `catalog`, `promo`, `reviews`, `faq`, `newsletter`, `footer`) ainsi qu'un slot `extra` (`data-cicaw-slot="extra"`).

Vous pouvez aussi remplacer le catalogue, les avis et la FAQ directement depuis les props JSON du composant :
- `productsJson` : tableau JSON de produits (`{ id, name, category, price, compareAt, badge, rating, reviews, variants, description, image, tone }`)
- `reviewsJson` : tableau JSON d'avis (`{ name, city, rating, text }`)
- `faqsJson` : tableau JSON de FAQ (`{ q, a }`)
