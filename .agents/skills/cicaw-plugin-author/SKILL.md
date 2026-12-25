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

## 4. Runtime Context (`ctx`), Collections & Multi-Page

| Property / Method | Behavior |
|---|---|
| `ctx.props` | Merged node properties (`data.*` + defaults from `manifest.components.<Name>.props`). |
| `ctx.state` / `ctx.setState(patch)` | Screen-local reactive `$local` store, filtered by `capabilities.state.read` / `write`. |
| `ctx.settings` | Workspace-level plugin settings matching `settingsSchema`. |
| `ctx.params` | Frozen route + query params for the active screen (e.g. `/produit/:slug` → `ctx.params.slug`, `?tab=specs` → `ctx.params.tab`). |
| `ctx.location` | Frozen reactive URL snapshot: `{ pathname, search }`. Updates on SPA navigation and triggers `update(ctx)`. |
| `ctx.site` | Read-only site metadata: `{ siteKey, apiBaseUrl, workspaceSlug }`. **NEVER hardcode a `site_key`.** |
| `ctx.collections` | Built-in Collections client (no hardcoded `site_key` needed): see below. |
| `ctx.emit(eventName, payload?)` | Fires the SDUI action bound to `data.<eventName>` on the node. |
| `ctx.navigate(route, opts?)` | SPA route navigation inside the workspace (requires `'navigate'` in `capabilities.actions.emit`). |
| `ctx.trackGoal(goalKey, opts?)` | Tracks a workspace conversion goal `{ value?, eventId? }` via `POST /_cicaw/events` (requires `'track_goal'` in `capabilities.actions.emit`). |

### Using `ctx.collections`
- **List items**:
  ```js
  const res = await ctx.collections.list('products', {
    page: 1,
    perPage: 12,
    q: '',
    filters: { featured: true }, // supports __eq, __ne, __gt, __gte, __lt, __lte, __contains, __in, __has
    sort: 'sort_order',          // or '-created_at', 'data.price', '-data.price'
    fields: ['title', 'price', 'image'],
  });
  // Exact response: { collection, total, page, per_page, items: [{ id, slug, status, sort_order, data, created_at, updated_at }] }
  // User fields always live inside item.data (e.g. item.data.title)
  ```
- **Get single item**: `const item = await ctx.collections.get('products', ctx.params.slug);`
- **Public append** (requires `write_access === 'public_append'` on the collection):
  ```js
  try {
    await ctx.collections.append('leads', { name, email, message }, { turnstileToken });
  } catch (err) {
    // Always display err?.message — it carries the exact validation error
    statusEl.textContent = err?.message || 'Erreur lors de l’envoi.';
  }
  ```

### Responsive CSS Tip (Studio Preview + Live Site)
Pair `@container (max-width: 768px)` with `@media (max-width: 768px)` so components adapt accurately in both Cicaw Studio's Mobile preview frame and real mobile browsers.

## 5. Security Rules (CI-Enforced + Review)

- **Forbidden APIs** (CI fails): `eval(`, `new Function(`, `BroadcastChannel`, `indexedDB`, `XMLHttpRequest`, `importScripts`.
- **Never** use `innerHTML` or `outerHTML` with props or fetched data. Build DOM nodes with `document.createElement` and assign text with `textContent`.
- **Validate URLs** before assigning `href` / `src` (allow `https://`, `mailto:`, `tel:`, `#anchor`, or relative `/path`; reject `javascript:` and `data:text/html`).
- **No external runtime imports** (keep `plugin.js` 100% self-contained ESM with zero dependencies).

## 6. Runtime Choice

- **`native-esm`**: best for UI blocks, banners, FAQs, floating widgets, hero/services sections (fast, uses `--cw-*` theme variables, supports `slots` and `styleParts`).
- **`sandbox-iframe`**: use when executing untrusted third-party embeds or anything needing strict opaque-origin isolation.

## 7. Immutable Versioning & Verification

Once a version is published on `plugins.cicaw.com/community/`, **never modify it in place**.
Always bump SemVer (`PATCH` bugfix, `MINOR` backward-compatible feature, `MAJOR` breaking change) in `registry.json`, `meta.json`, and `plugin.js`.

Run before opening a PR or pushing:

```bash
npm run validate
node scripts/build-dist.mjs
DRY_RUN=1 node scripts/publish-r2.mjs
```
