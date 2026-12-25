# Guide complet de création de plugins — Cicaw Community

Ce guide explique pas à pas comment créer, sécuriser, versionner et publier un plugin ESM pour **Cicaw SDUI**.

Une fois votre Pull Request fusionnée sur `main`, GitHub Actions publie automatiquement votre plugin sur **`https://plugins.cicaw.com/community/`** et il apparaît en 1 clic dans le Marketplace de Cicaw (badge **Communauté**).

---

## 1. Structure d'un plugin

Chaque plugin vit dans un dossier `plugins/<slug>/` en `kebab-case` :

```text
plugins/mon-plugin/
├── meta.json    # Métadonnées lues par le registre & la CI
└── plugin.js    # Module ESM exportant le manifeste (manifestVersion: 1)
```

Vous devez ensuite ajouter une entrée correspondante dans `registry.json` (`plugins[]`).

---

## 2. `meta.json`

```json
{
  "slug": "mon-plugin",
  "id": "community/mon-plugin",
  "name": "Mon Plugin",
  "description": "Description courte et claire affichée dans le Marketplace.",
  "version": "1.0.0",
  "category": "ui",
  "runtime": "native-esm",
  "entry": "plugin.js",
  "author": {
    "name": "Votre Nom",
    "github": "votre-pseudo-github"
  },
  "capabilities": {
    "state": { "read": [], "write": [] },
    "actions": { "emit": ["navigate", "toast"] },
    "network": { "allowedHosts": [] }
  }
}
```

### Règles de nommage
- `slug` : `kebab-case` unique (`^[a-z0-9]+(?:-[a-z0-9]+)*$`).
- `id` : préfixé par `community/` (ne jamais utiliser `cicaw/`, réservé aux plugins officiels).
- `version` : SemVer strict `MAJOR.MINOR.PATCH` (identique dans `registry.json`, `meta.json` et `plugin.js`).
- `category` : `ui`, `commerce`, `forms`, `analytics`, `media`, `payments` ou `utility`.

---

## 3. `plugin.js` — Exemple complet (`native-esm`)

```js
export default {
  manifestVersion: 1,
  id: 'community/mon-plugin',
  name: 'Mon Plugin',
  description: 'Bloc de démonstration responsive compatible thèmes clair/sombre.',
  version: '1.0.0',
  styles: `
    .cw-mon-plugin {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 16px 20px;
      border-radius: var(--cw-radius, 12px);
      background: var(--cw-surface, #ffffff);
      color: var(--cw-text, #0f172a);
      border: 1px solid var(--cw-border, #e2e8f0);
      font-family: var(--cw-font-sans, system-ui, -apple-system, sans-serif);
    }
    .cw-mon-plugin__btn {
      padding: 8px 14px;
      border-radius: calc(var(--cw-radius, 12px) * 0.65);
      border: 0;
      background: var(--cw-primary, #0f172a);
      color: var(--cw-primary-fg, #ffffff);
      font-weight: 600;
      cursor: pointer;
    }
  `,
  capabilities: {
    state: { read: [], write: [] },
    actions: { emit: ['navigate', 'toast'] },
    network: { allowedHosts: [] },
  },
  components: {
    MonBloc: {
      runtime: 'native-esm',
      label: 'Mon Bloc',
      description: 'Carte avec titre, bouton et slot enfant optionnel.',
      category: 'UI',
      slots: ['extra'],
      styleParts: ['title', 'button'],
      props: [
        { name: 'title', label: 'Titre', type: 'string', default: 'Bienvenue' },
        { name: 'ctaLabel', label: 'Bouton', type: 'string', default: 'Voir plus' },
        { name: 'ctaHref', label: 'Lien', type: 'string', default: '/' },
      ],
      events: ['onCtaClick'],
      mount(rootEl, ctx) {
        const wrap = document.createElement('div');
        wrap.className = 'cw-mon-plugin';

        const titleEl = document.createElement('strong');
        titleEl.setAttribute('data-cicaw-part', 'title');

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cw-mon-plugin__btn';
        btn.setAttribute('data-cicaw-part', 'button');

        const slotEl = document.createElement('div');
        slotEl.setAttribute('data-cicaw-slot', 'extra');

        let latestCtx = ctx;
        const onClick = () => {
          const href = String(latestCtx?.props?.ctaHref || '').trim();
          latestCtx?.emit?.('onCtaClick', { href });
          if (href && typeof latestCtx?.navigate === 'function') {
            latestCtx.navigate(href);
          }
        };
        btn.addEventListener('click', onClick);

        wrap.append(titleEl, btn, slotEl);
        rootEl.replaceChildren(wrap);

        const sync = (nextCtx) => {
          latestCtx = nextCtx;
          const p = nextCtx?.props || {};
          titleEl.textContent = String(p.title ?? 'Bienvenue');
          btn.textContent = String(p.ctaLabel ?? 'Voir plus');
        };

        sync(ctx);
        return {
          update(nextCtx) {
            sync(nextCtx);
          },
          destroy() {
            btn.removeEventListener('click', onClick);
          },
        };
      },
    },
  },
};
```

---

## 4. `native-esm` vs `sandbox-iframe`

| Runtime | Cas d'usage | Isolation |
|---|---|---|
| `native-esm` | Composants UI rapides, intégrés au thème `--cw-*`, avec `slots` et `styleParts` | Rendu dans le DOM du site client (prévisualisé en sandbox dans le Studio) |
| `sandbox-iframe` | Widgets tiers ou code nécessitant une isolation stricte | Exécuté dans une iframe dédiée à origine opaque |

Pour utiliser `sandbox-iframe`, déclarez simplement `runtime: 'sandbox-iframe'` dans le composant et implémentez `mount(rootEl, ctx)` en retournant `{ update(nextCtx), destroy() }`.

---

## 5. Variables de thème, `slots`, `styleParts` et `props`

- **Thème CSS** : utilisez toujours les tokens `var(--cw-*)` avec une valeur de repli :
  - `--cw-primary`, `--cw-primary-fg`
  - `--cw-surface`, `--cw-text`, `--cw-border`
  - `--cw-radius`, `--cw-font-sans`
- **Préfixes CSS** : préfixez toutes vos classes (ex. `.cw-mon-plugin__...`) pour éviter tout conflit avec le site hôte.
- **`styleParts`** : ajoutez `data-cicaw-part="<nom>"` sur les éléments personnalisables depuis le Studio.
- **`slots`** : ajoutez `data-cicaw-slot="<nom>"` pour permettre à l'utilisateur de glisser des composants Cicaw à l'intérieur.
- **Événements** : appelez `ctx.emit('monEvent', payload)` et listez le nom dans `events: [...]`.
- **Contexte** : ne codez jamais de `site_key` en dur — utilisez `ctx.site` et `ctx.props`.

---

## 6. Règles de sécurité obligatoires

La CI (`npm run validate`) bloque automatiquement :
- `eval(` et `new Function(`
- `BroadcastChannel`, `indexedDB`, `XMLHttpRequest`, `importScripts`

En plus, pendant la revue de PR :
- **Jamais** de secret, clé API ou token privé dans le code.
- **Évitez** `innerHTML` avec des données dynamiques : utilisez `document.createElement` + `textContent`.
- **Déclarez** uniquement les hôtes HTTPS strictement nécessaires dans `capabilities.network.allowedHosts`.
- Vérifiez le rendu en **mobile (390px)** et **desktop**, en thème clair et sombre.

---

## 7. Versioning immuable & `sha256`

Chaque version publiée est stockée de manière **immuable** sur R2 (`Cache-Control: public, max-age=31536000, immutable`) :

```text
https://plugins.cicaw.com/community/plugins/<slug>/<version>/plugin.js
https://plugins.cicaw.com/community/registry.json
```

Lors du build (`scripts/build-dist.mjs`), une empreinte **`sha256`** est calculée pour chaque plugin et template et écrite dans `registry.json`.

Au déploiement (`scripts/publish-r2.mjs`) :
- Si le fichier `<slug>/<version>/plugin.js` existe déjà avec le **même `sha256`** → `SKIP` (aucun ré-upload).
- Si le fichier existe déjà avec un **`sha256` différent** → **échec immédiat de la CI** pour empêcher l'écrasement d'une version en cache.

Pour publier une mise à jour, **incrémentez la version SemVer** aux 3 endroits :
1. `registry.json` (`plugins[].version`)
2. `plugins/<slug>/meta.json` (`version`)
3. `plugins/<slug>/plugin.js` (`version`)

- `PATCH` (`1.0.0` → `1.0.1`) : correction de bug sans rupture.
- `MINOR` (`1.0.0` → `1.1.0`) : nouvelle prop / fonctionnalité rétrocompatible.
- `MAJOR` (`1.0.0` → `2.0.0`) : changement cassant (prop renommée/supprimée, comportement différent).

---

## 8. Tester localement avant la PR

```bash
# 1. Valider la structure, la cohérence SemVer et les règles de sécurité
npm run validate

# 2. Construire dist/ avec les URLs versionnées et les empreintes sha256
node scripts/build-dist.mjs

# 3. Simuler le contrôle d'immuabilité sans uploader vers R2
DRY_RUN=1 node scripts/publish-r2.mjs
```
