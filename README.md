# Cicaw Community — Plugins & Templates

Registre communautaire public de **plugins ESM** et de **templates de sites** pour [Cicaw SDUI](https://dash.cicaw.com), publié automatiquement sur **`https://plugins.cicaw.com/community/`**.

> **Public community registry** of ESM plugins and workspace templates for Cicaw SDUI, automatically published to `https://plugins.cicaw.com/community/`.

---

## Structure du dépôt

```text
cicaw-community/
├── registry.json                    # Index source des plugins et templates approuvés
├── docs/
│   └── PLUGIN_GUIDE.md              # Guide développeur complet (manifeste, exemples, sécurité)
├── plugins/
│   └── <slug>/
│       ├── meta.json                # Métadonnées (nom, auteur, version, permissions, entrée)
│       └── plugin.js                # Module ESM conforme au format Cicaw (manifestVersion: 1)
├── templates/
│   └── <slug>/
│       ├── template.json            # Manifeste de template (sections, paramètres, thème, pages)
│       └── README.md                # Présentation et prérequis
├── scripts/
│   ├── validate.mjs                 # Validation automatique (zéro dépendance)
│   ├── build-dist.mjs               # Build immuable + empreintes sha256
│   └── publish-r2.mjs               # Publication R2 avec garde-fou anti-écrasement
└── .github/
    ├── PULL_REQUEST_TEMPLATE.md
    └── workflows/
        ├── validate.yml             # CI lancée sur chaque Pull Request
        └── publish.yml              # Publication automatique sur R2 à chaque push sur main
```

---

## Utiliser un plugin dans Cicaw

Aucune visite sur GitHub n'est nécessaire pour les utilisateurs finaux :

1. Ouvrez votre site dans **Cicaw Studio** → **Plugins** → onglet **Bibliothèque**.
2. Les plugins communautaires apparaissent automatiquement avec le badge **Communauté**.
3. Cliquez sur **Installer** — Cicaw charge et vérifie le bundle depuis `https://plugins.cicaw.com/community/plugins/<slug>/<version>/plugin.js`.

Endpoints publics :
- Registre : `https://plugins.cicaw.com/community/registry.json` (inclut `sha256` et URL versionnée)
- Plugin versionné (immuable) : `https://plugins.cicaw.com/community/plugins/<slug>/<version>/plugin.js`

---

## Contribuer

- **[Guide complet de création de plugins](./docs/PLUGIN_GUIDE.md)** — exemples copiables (`native-esm` et `sandbox-iframe`), `slots`, `styleParts`, `props`, variables `--cw-*`, sécurité et versioning.
- **[Guide de contribution](./CONTRIBUTING.md)** — règles PR, templates et checklist.
- **Pour les IA (`AGENTS.md` & `.agents/skills/`)** : lire [`AGENTS.md`](./AGENTS.md) puis la skill adaptée (`cicaw-plugin-author`, `cicaw-template-author`, `cicaw-ui-craft`).

Validation locale avant ouverture de Pull Request :

```bash
npm run validate
node scripts/build-dist.mjs
DRY_RUN=1 node scripts/publish-r2.mjs
```

---

## Licence

Ce dépôt est distribué sous licence [MIT](./LICENSE). Chaque contribution soumise via Pull Request accepte implicitement la licence MIT sauf mention explicite dans son dossier.
