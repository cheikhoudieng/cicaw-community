# Boutique Moderne — E-commerce & WhatsApp (`boutique-senegal`)

Template e-commerce multi-pages complet en français pour **Cicaw**, prêt à installer sans page blanche.

## Contenu inclus

- **6 pages & routes dynamiques** :
  - `/` (`home`) : barre d’annonce, navigation responsive, hero, points de réassurance, catégories, produits coups de cœur, bannière promotionnelle, avis clients, FAQ accordéon, pied de page et bouton WhatsApp flottant.
  - `/catalogue` (`catalogue`) : grille dynamique filtrable par catégorie, recherche instantanée et tri par prix.
  - `/produit/:slug` (`product-detail`) : fiche détaillée avec variantes (tailles/couleurs), sélecteur de quantité, ajout au panier et commande rapide via WhatsApp.
  - `/panier` (`cart`) : récapitulatif et validation de commande (Wave, Orange Money, paiement à la livraison).
  - `/a-propos` (`about`) : histoire de marque, engagements qualité, avis clients et FAQ.
  - `/contact` (`contact`) : coordonnées boutique, lien WhatsApp et formulaire de contact enregistré dans la collection `leads`.
- **4 collections prêtes à l’emploi** :
  - `products` (8 produits de démonstration en FCFA)
  - `testimonials` (3 avis clients)
  - `orders` (`read_access: "private"`, `write_access: "public_append"`)
  - `leads` (`read_access: "private"`, `write_access: "public_append"`)
- **4 objectifs de conversion (`goals[]`)** : `add_to_cart`, `whatsapp_click`, `order_submit`, `lead_submit`.
- **Plugins embarqués** :
  - `community/boutique-senegal-ui` (plugin UI privé, masqué du Marketplace public)
  - `community/announcement-bar`
  - `community/faq-accordion`
  - `community/whatsapp-float-button`

## Personnalisation à l’installation

Paramètres configurables (`parameters[]`) :
- `brand_name` — Nom de la boutique (défaut : `Keur Artisan`)
- `tagline` — Slogan / description courte
- `primary` — Couleur principale (défaut : `#0f766e`)
- `whatsapp` — Numéro WhatsApp avec indicatif (ex. `221770000000`)
- `contact_email` — Email de contact
- `store_address` — Adresse de la boutique
- `currency_label` — Devise affichée (défaut : `FCFA`)
