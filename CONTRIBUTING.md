# Guide de contribution — Cicaw Community

Merci de contribuer à l'écosystème communautaire Cicaw !

## 1. Ajouter un plugin (`plugins/<slug>/`)

1. Créez un dossier `plugins/<slug>/` en `kebab-case` (ex. `plugins/whatsapp-float-button/`).
2. Ajoutez `plugin.js` (module ESM avec `export default { manifestVersion: 1, id, name, version, components, ... }`).
3. Ajoutez `meta.json` avec :
   - `slug`, `id`, `name`, `description`, `version` (semver `x.y.z`)
   - `author` (`{ name, github }`)
   - `category` (`ui`, `commerce`, `forms`, `analytics`, `media`, `payments`, `utility`)
   - `runtime` (`native-esm` | `sandbox-iframe` | `action`)
   - `entry` (`plugin.js`)
   - `capabilities` (déclaration minimale des permissions nécessaires)
4. Ajoutez l'entrée correspondante dans `registry.json` (`plugins[]`).

### Règles de sécurité obligatoires
- **Jamais** de clé API, token ou `site_key` codé en dur (utilisez `ctx.site` et `settingsSchema`).
- **Jamais** de `eval`, `new Function`, ni d'API interdites (`BroadcastChannel`, `indexedDB`, `caches`, `WebSocket`, `XMLHttpRequest`, `importScripts`).
- **Évitez** `innerHTML` avec des données dynamiques : préférez `document.createElement` + `textContent`.
- Déclarez uniquement les hôtes strictement nécessaires dans `capabilities.network.allowedHosts` (HTTPS uniquement).
- Préfixez vos classes CSS avec un identifiant unique et utilisez les variables `var(--cw-*)` avec fallback.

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
node scripts/validate.mjs
```

La CI GitHub Actions exécute automatiquement cette validation sur chaque Pull Request.
