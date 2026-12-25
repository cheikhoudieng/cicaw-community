# Cicaw Community — Plugins & Templates

Registre communautaire public de **plugins ESM** et de **templates de sites** pour [Cicaw SDUI](https://dash.cicaw.com).

> **Public community registry** of ESM plugins and workspace templates for Cicaw SDUI.

---

## Structure du dépôt

```text
cicaw-community/
├── registry.json                    # Index JSON des plugins et templates approuvés
├── plugins/
│   └── <slug>/
│       ├── meta.json                # Métadonnées (nom, auteur, version, permissions, entrée)
│       └── plugin.js                # Module ESM conforme au format Cicaw (manifestVersion: 1)
├── templates/
│   └── <slug>/
│       ├── template.json            # Manifeste de template (sections, paramètres, thème, pages)
│       └── README.md                # Présentation et prérequis
├── scripts/
│   └── validate.mjs                 # Validation automatique (zéro dépendance)
└── .github/
    ├── PULL_REQUEST_TEMPLATE.md
    └── workflows/validate.yml       # CI lancée sur chaque Pull Request
```

---

## Utiliser un plugin dans Cicaw

1. Ouvrez votre site dans **Cicaw Studio** → **Plugins & Marketplace**.
2. Ajoutez l'URL HTTPS publique du module `plugin.js` (par ex. via GitHub Pages ou un CDN JSDelivr :
   `https://cdn.jsdelivr.net/gh/cheikhoudieng/cicaw-community@main/plugins/example-promo-banner/plugin.js`).
3. Cicaw inspecte automatiquement le manifeste (`manifestVersion: 1`), ses composants, `props`, `events`, `styleParts`, `slots` et permissions (`capabilities`).

---

## Contribuer

Les contributions sont les bienvenues ! Consultez [CONTRIBUTING.md](./CONTRIBUTING.md) pour :
- Les règles de structure et de nommage (`kebab-case`)
- Les règles de sécurité obligatoires (zéro secret, zéro `eval`/`new Function`, zéro `innerHTML` avec données non fiables)
- La validation locale avant ouverture de Pull Request :

```bash
npm run validate
```

---

## Licence

Ce dépôt est distribué sous licence [MIT](./LICENSE). Chaque contribution soumise via Pull Request accepte implicitement la licence MIT sauf mention explicite dans son dossier.
