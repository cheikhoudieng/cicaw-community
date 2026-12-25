---
name: cicaw-plugin-author
description: Build high-quality, secure, responsive native-esm and sandbox-iframe plugins for Cicaw SDUI in the cicaw-community registry (manifestVersion 1, meta.json, registry.json, private template plugins, and immutable SemVer/sha256 versioning).
---

# Cicaw Plugin Author

Use this skill whenever creating or updating a plugin under `plugins/<slug>/`.
Also read `.agents/skills/cicaw-ui-craft/SKILL.md` for visual quality standards.

## 1. Required Files

```text
plugins/<slug>/
├── meta.json    # Registry metadata + visibility + minimal capabilities
└── plugin.js    # Self-contained ESM module exporting default manifestVersion: 1
```

Plus a matching entry in `registry.json` (`plugins[]`).

### Naming & Visibility
- `slug`: unique `kebab-case` (`^[a-z0-9]+(?:-[a-z0-9]+)*$`).
- `id`: always `community/<slug>` (never `cicaw/`, reserved for official plugins).
- `version`: strict SemVer `MAJOR.MINOR.PATCH`, identical in **all 3 files**: `registry.json`, `meta.json`, `plugin.js`.
- **Reusable public plugin** → omit `visibility` (or `"visibility": "public"`).
- **Template-only / private plugin** → set BOTH in `meta.json` and `registry.json`:
  ```json
  "visibility": "private",
  "listed": false
  ```
  It stays published at `https://plugins.cicaw.com/community/plugins/<slug>/<ver>/plugin.js` for the template, while staying hidden from the public Marketplace `registry.json`.

## 2. Manifest Contract (`manifestVersion: 1`)

```js
export default {
  manifestVersion: 1,
  id: 'community/<slug>',
  name: 'Nom lisible',
  description: 'Description claire (1 phrase).',
  version: '1.0.0',
  styles: `/* CSS scopé avec préfixe unique .cw-<slug>-* et tokens var(--cw-*, fallback) */`,
  capabilities: {
    state: { read: [], write: [] },
    actions: { emit: ['navigate', 'toast'] },
    network: { allowedHosts: [] }, // HTTPS only, minimal
  },
  components: {
    ComponentName: {
      runtime: 'native-esm', // or 'sandbox-iframe'
      label: 'Nom Studio',
      description: 'À quoi sert ce bloc.',
      category: 'Marketing', // UI | Marketing | Commerce | Forms | Content
      slots: ['extra'],      // Optional drop zones -> data-cicaw-slot="extra"
      styleParts: ['title', 'cta'], // Editable parts -> data-cicaw-part="title"
      props: [
        { name: 'title', label: 'Titre', type: 'string', default: 'Titre' },
      ],
      events: ['onCtaClick'],
      mount(rootEl, ctx) {
        // 1. Build DOM safely with document.createElement + textContent
        // 2. Attach listeners with named handlers
        // 3. Implement sync(nextCtx) for reactive prop updates
        // 4. Return { update(nextCtx), destroy() }
      },
    },
  },
};
```

## 3. Lifecycle & Reactivity Rules

- **Always** render inside `rootEl.replaceChildren(...)` once in `mount`, then update existing nodes inside `sync(nextCtx)` — do NOT wipe and rebuild the whole DOM on every prop change.
- **Always** handle missing/null/empty props with sensible defaults (`String(p.title ?? 'Default')`).
- **Always** remove event listeners, timers, `IntersectionObserver`, and `ResizeObserver` in `destroy()`.
- **Never** hardcode `site_key`, workspace slugs, API tokens, or personal emails/phone numbers.
- **Events**: call `latestCtx?.emit?.('eventName', payload)` and list `'eventName'` in `events: [...]`.
- **Navigation**: prefer `latestCtx?.navigate(href)` when available; guard external URLs with `https://` and `rel="noopener noreferrer"`.
- **Collections**: if reading workspace data, use `ctx.collections` / `ctx.site` (never hardcode a `site_key`).

## 4. Security Rules (CI-Enforced + Review)

- **Forbidden APIs** (CI fails): `eval(`, `new Function(`, `BroadcastChannel`, `indexedDB`, `XMLHttpRequest`, `importScripts`.
- **Never** use `innerHTML` or `outerHTML` with props or fetched data. Build DOM nodes with `document.createElement` and assign text with `textContent`.
- **Validate URLs** before assigning `href` / `src` (allow `https://`, `mailto:`, `tel:`, `#anchor`, or relative `/path`; reject `javascript:` and `data:text/html`).
- **No external runtime imports** (keep `plugin.js` 100% self-contained ESM with zero dependencies).

## 5. Runtime Choice

- **`native-esm`**: best for UI blocks, banners, FAQs, floating widgets, hero/services sections (fast, uses `--cw-*` theme variables, supports `slots` and `styleParts`).
- **`sandbox-iframe`**: use when executing untrusted third-party embeds or anything needing strict opaque-origin isolation.

## 6. Immutable Versioning & Verification

Once a version is published on `plugins.cicaw.com/community/`, **never modify it in place**.
Always bump SemVer (`PATCH` bugfix, `MINOR` backward-compatible feature, `MAJOR` breaking change) in `registry.json`, `meta.json`, and `plugin.js`.

Run before opening a PR or pushing:

```bash
npm run validate
node scripts/build-dist.mjs
DRY_RUN=1 node scripts/publish-r2.mjs
```
