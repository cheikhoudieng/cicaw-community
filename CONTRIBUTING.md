# Guide de contribution — Cicaw Community

Merci de contribuer à l'écosystème communautaire Cicaw !

Pour un tutoriel complet avec exemple copiable (`plugin.js`, `slots`, `styleParts`, `props`, `--cw-*`), consultez **[`docs/PLUGIN_GUIDE.md`](./docs/PLUGIN_GUIDE.md)**.

## 1. Ajouter un plugin (`plugins/<slug>/`)

1. Créez un dossier `plugins/<slug>/` en `kebab-case` (ex. `plugins/whatsapp-float-button/`).
2. Ajoutez `plugin.js` (module ESM avec `export default { manifestVersion: 1, id, name, version, components, ... }`).
3. Ajoutez `meta.json` avec :
   - `slug`, `id` (`community/<slug>`), `name`, `description`, `version` (SemVer `x.y.z`)
   - `author` (`{ name, github }`)
   - `category` (`ui`, `commerce`, `forms`, `analytics`, `media`, `payments`, `utility`)
   - `runtime` (`native-esm` | `sandbox-iframe` | `action`)
   - `entry` (`plugin.js`)
   - `capabilities` (déclaration minimale des permissions nécessaires)
4. Ajoutez l'entrée correspondante dans `registry.json` (`plugins[]`).

### Règles de sécurité obligatoires
- **Jamais** de clé API, token ou `site_key` codé en dur (utilisez `ctx.site` et `props`).
- **Jamais** de `eval`, `new Function`, ni d'API interdites (`BroadcastChannel`, `indexedDB`, `caches`, `WebSocket`, `XMLHttpRequest`, `importScripts`).
- **Évitez** `innerHTML` avec des données dynamiques : préférez `document.createElement` + `textContent`.
- Déclarez uniquement les hôtes strictement nécessaires dans `capabilities.network.allowedHosts` (HTTPS uniquement).
- Préfixez vos classes CSS avec un identifiant unique et utilisez les variables `var(--cw-*)` avec fallback.

### Versioning immuable (SemVer + `sha256`)
Les fichiers publiés sur `https://plugins.cicaw.com/community/plugins/<slug>/<version>/plugin.js` sont mis en cache de façon **immuable** (`max-age=31536000, immutable`).
- La CI refuse automatiquement d'écraser une version déjà publiée dont le `sha256` diffère.
- Pour toute modification, incrémentez `version` dans **les 3 fichiers** : `registry.json`, `meta.json` et `plugin.js`.

### Plugins privés (non listés) dédiés à un template
Si un plugin sert uniquement à un template (et ne doit pas apparaître dans la *Bibliothèque* publique du Marketplace), ajoutez dans `meta.json` **et** `registry.json` :
```json
"visibility": "private",
"listed": false
```
Le fichier `plugin.js` reste publié sur `https://plugins.cicaw.com/community/plugins/<slug>/<version>/plugin.js` pour que le template puisse l'installer automatiquement, mais il est exclu du `registry.json` public.

## 2. Ajouter un template (`templates/<slug>/`)

1. Créez un dossier `templates/<slug>/` en `kebab-case`.
2. Ajoutez `template.json` décrivant :
   - `slug`, `name`, `description`, `category`, `version`, `author`
   - `included_sections` (`pages`, `routes`, `theme_and_branding`, `collections_schema`, `collections_data`, `plugins_and_media`, `goals`)
   - `parameters` (tableau de champs personnalisables à l'installation : `site_name`, `tagline`, `primary`, etc.)
   - `theme_tokens`, `site_settings`, `pages`, `routes`, `collections`
3. Ajoutez `README.md` présentant le template et ses personnalisations recommandées.
4. Ajoutez l'entrée correspondante dans `registry.json` (`templates[]`).

### Règles qualité templates
- Aucun secret ni donnée personnelle réelle (utilisez des emails/téléphones fictifs clairs comme `contact@example.com`).
- Textes propres et faciles à adapter par un débutant.
- Compatible mobile (`390px`) et desktop.

## 3. Vérifier avant de soumettre la PR

```bash
npm run validate
node scripts/build-dist.mjs
DRY_RUN=1 node scripts/publish-r2.mjs
```

La CI GitHub Actions exécute automatiquement :
- `validate.yml` sur chaque Pull Request.
- `publish.yml` à chaque fusion sur `main` (validation → build `dist/` avec `sha256` → garde-fou d'immuabilité → upload R2 sur `plugins.cicaw.com/community/`).
