# AGENTS.md — Cicaw Community Registry

Instructions pour toute IA (Antigravity, Claude Code, Codex, Copilot, Cursor) créant ou modifiant des **plugins** ou **templates** dans ce dépôt.

## Règles non négociables

1. **Aucun composant UI natif par défaut dans Cicaw** : un workspace neuf n'a que 25 actions (`components: {}`).
   - Tout template DOIT embarquer ses plugins UI dans `plugins[]` et référencer ses composants via `ext:<plugin_id>#<ComponentName>`.
   - Un plugin **dédié à un template** DOIT être marqué `"visibility": "private"` et `"listed": false` dans `meta.json` **et** `registry.json` (publié sur R2, masqué du Marketplace public).
2. **Versioning immuable (SemVer + `sha256`)** : ne modifie JAMAIS un `plugin.js` ou `template.json` déjà publié sans incrémenter `version` aux 3 endroits (`registry.json`, `meta.json`, `plugin.js` ou `registry.json` + `template.json`). La CI (`scripts/publish-r2.mjs`) refuse tout écrasement.
3. **Sécurité stricte** : zéro secret/clé API/`site_key` en dur, zéro `eval`/`new Function`, zéro `BroadcastChannel`/`indexedDB`/`XMLHttpRequest`/`importScripts`, et éviter `innerHTML` avec des données dynamiques (`document.createElement` + `textContent`).
4. **Validation obligatoire avant PR/push** :
   ```bash
   npm run validate
   node scripts/build-dist.mjs
   DRY_RUN=1 node scripts/publish-r2.mjs
   ```

## Skills à lire selon la tâche

| Tâche | Skill |
|---|---|
| Créer ou modifier un plugin (`native-esm` ou `sandbox-iframe`) | [`.agents/skills/cicaw-plugin-author/SKILL.md`](./.agents/skills/cicaw-plugin-author/SKILL.md) |
| Créer ou modifier un template complet installable (`/start` & galerie) | [`.agents/skills/cicaw-template-author/SKILL.md`](./.agents/skills/cicaw-template-author/SKILL.md) |
| Concevoir une UI moderne, responsive et accessible | [`.agents/skills/cicaw-ui-craft/SKILL.md`](./.agents/skills/cicaw-ui-craft/SKILL.md) |

Documentation humaine : [`docs/PLUGIN_GUIDE.md`](./docs/PLUGIN_GUIDE.md) et [`CONTRIBUTING.md`](./CONTRIBUTING.md).
