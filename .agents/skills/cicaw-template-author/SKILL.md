---
name: cicaw-template-author
description: Build complete, ready-to-install, zero-blank-page Cicaw workspace templates (WorkspaceTemplateSnapshot schema_version 1) with bundled plugins, parameters, routes, optional collections, and immutable versioning.
---

# Cicaw Template Author

Use this skill whenever creating or updating a template under `templates/<slug>/`.
Also read:
- `.agents/skills/cicaw-plugin-author/SKILL.md` (for bundling/creating template plugins)
- `.agents/skills/cicaw-ui-craft/SKILL.md` (for UI/UX quality)

## 1. Critical Cicaw Architecture Rule (No Blank Pages!)

By default, a newly created Cicaw workspace has **NO built-in UI components** (`OFFICIAL_UI_KIT_PLUGIN` only exposes 25 actions, `components: {}`).

Therefore:
1. **NEVER** rely on imaginary built-in components (`screen`, `box`, `Column`, `Card`, `Heading`, etc.) without a plugin providing them.
2. **ALWAYS** bundle every plugin used by your pages inside `template.json` → `plugins[]` with its full `manifest`, `enabled: true`, and HTTPS `url` pointing to `https://plugins.cicaw.com/community/plugins/<slug>/<ver>/plugin.js`.
3. **ALWAYS** reference plugin components in `pages[].tree` using the exact Cicaw prefix:
   ```json
   "type": "ext:<plugin_id>#<ComponentName>"
   ```
   Example: `"type": "ext:community/starter-ui#StarterVitrine"`.
4. Mark template-specific UI plugins as `"visibility": "private"` and `"listed": false` in `plugins/<slug>/meta.json` and `registry.json` so they don't clutter the public Marketplace.

## 2. Required Files

```text
templates/<slug>/
├── template.json    # Complete WorkspaceTemplateSnapshot (schema_version: 1)
└── README.md        # Short presentation, sections included, customization notes
```

Plus a matching entry in `registry.json` (`templates[]`).

## 3. `template.json` Contract (`schema_version: 1`)

Required top-level fields:
- `schema_version`: `1`
- `template_id`: `"comm_<slug>"`
- `snapshot_version`: positive integer (increment on each update)
- `exported_at`: ISO timestamp
- `slug`, `name`, `description`, `version` (SemVer `MAJOR.MINOR.PATCH`), `category`, `author` (`{ name, github }`)
- `included_sections`:
  ```json
  {
    "pages": true,
    "routes": true,
    "theme_and_branding": true,
    "collections_schema": false,
    "collections_data": false,
    "plugins_and_media": true,
    "goals": false
  }
  ```
- `parameters`: array of customizable install-time fields (`brand_name`, `tagline`, `primary`, `contact_email`, `whatsapp`, etc.) referenced as `{{param.<key>}}`.
- `theme_tokens`: `primary`, `primary_fg`, `bg`, `surface`, `text`, `radius`.
- `site_settings`: `branding` (`site_name`, `tagline`, `theme_color`) and `variables`.
- `plugins`: every plugin referenced by `pages[].tree` (`plugin_id`, `url`, `name`, `description`, `version`, `source: "marketplace"`, `enabled: true`, `manifest`, `approved_capabilities`, `settings`).
- `pages`: non-empty array of pages (`slug`, `name`, `status: "published"`, `tree`).
- `routes`: at least `/` mapped to `project_slug` with `seo_meta` (`title`, `description`).
- `collections`: optional schemas + realistic demo `sample_items` (set `included_sections.collections_schema` / `collections_data` to `true` when used).
- `assets`: `[]` (use public HTTPS URLs directly in props/items; never reference private R2 `snapshot_r2_key`).
- `goals`: optional conversion goals.

## 4. Collections (`collections[]` — Exact Contract)

When your template includes structured data (products, services, blog posts, testimonials, FAQs, leads), declare them in `collections[]` AND set `included_sections.collections_schema: true` (and `collections_data: true` when shipping demo `sample_items`).

Supported field types (18):
`string`, `text`, `richtext`, `slug`, `number`, `currency`, `boolean`, `select`, `multiselect`, `date`, `datetime`, `color`, `url`, `email`, `asset`, `array`, `object`, `relation`.

```json
"collections": [
  {
    "slug": "products",
    "name": "Produits",
    "description": "Catalogue principal de la boutique.",
    "schema": {
      "fields": [
        { "key": "title", "label": "Nom", "type": "string", "required": true },
        { "key": "price", "label": "Prix", "type": "currency", "required": true },
        { "key": "category", "label": "Catégorie", "type": "select", "options": [{ "label": "Mode", "value": "mode" }, { "label": "Tech", "value": "tech" }] },
        { "key": "image", "label": "Image (HTTPS)", "type": "url" },
        { "key": "summary", "label": "Description", "type": "text" },
        { "key": "featured", "label": "Mis en avant", "type": "boolean" }
      ]
    },
    "read_access": "public",
    "write_access": "admin",
    "max_items": 500,
    "public_guard": { "require_origin": true, "require_moderation": true },
    "sample_items": [
      {
        "slug": "sac-cuir-dakar",
        "status": "published",
        "sort_order": 0,
        "data": {
          "title": "Sac en cuir artisanal",
          "price": 35000,
          "category": "mode",
          "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
          "summary": "Fabriqué à la main avec finitions soignées.",
          "featured": true
        }
      }
    ]
  }
]
```

Notes:
- Allowed values: `read_access` = `'public' | 'authenticated' | 'private'` (never `'workspace'`); `write_access` = `'admin' | 'public_append'` (never `'workspace'`).
- For public contact/lead/order forms, set `"read_access": "private"`, `"write_access": "public_append"`, and keep `"public_guard": { "require_origin": true, "require_moderation": true }`.
- Plugins read these collections at runtime with `ctx.collections.list('products')` / `ctx.collections.get('products', slug)` / `ctx.collections.append('leads', data)` (never hardcode a `site_key`). See `cicaw-plugin-author`.
- Relation fields store raw `slug` or `id` values (`string` or `string[]`) with no automatic joins.

## 5. Banners & Template Cover Image (`preview_image_url` / `cover`)

### 5.1 Template Card Cover (`/start` & gallery)
Give every template a crisp **`16:10`** cover banner (e.g. `1280×800`, `.webp`, `.png`, or `.jpg`):
- **Option A — Local file published to R2 automatically**: save `templates/<slug>/cover.webp` (or `.png` / `.jpg` / `.jpeg`) and add `"cover": "templates/<slug>/cover.webp"` in `registry.json` (`templates[]`). `scripts/build-dist.mjs` publishes it immutably to `https://plugins.cicaw.com/community/templates/<slug>/<ver>/cover.webp` and populates `preview_image_url` automatically.
- **Option B — External HTTPS URL**: set `"preview_image_url": "https://..."` directly in `registry.json` and `template.json`.

### 5.2 In-Page Banners & Modular Composition
- Compose rich pages by splitting sections into modular components inside your private template plugin (e.g. `AnnouncementBar`, `HeroBanner`, `PromoBanner`, `ServicesGrid`, `ProductGrid`, `FooterContact`) OR exposing `slots` (`data-cicaw-slot="extra"`) so Studio users can drop extra blocks (like `community/whatsapp-float-button` or `community/faq-accordion`) directly inside.
- For hero/promo banners: combine `--cw-primary` or a subtle dark gradient scrim over a public HTTPS photo so headline text always keeps WCAG AA contrast (`≥ 4.5:1`).

## 6. Multi-Page Routing & Conversion Goals (`goals[]`)

### 6.1 Multi-Page `pages[]` + `routes[]`
Add multiple entries to `pages[]` and map static or dynamic URLs in `routes[]`:

```json
"routes": [
  { "pattern": "/", "project_slug": "home", "branch_name": "main", "priority": 100, "query_match": {}, "seo_meta": { "title": "{{param.brand_name}}", "description": "{{param.tagline}}" }, "enabled": true },
  { "pattern": "/catalogue", "project_slug": "catalogue", "branch_name": "main", "priority": 90, "query_match": {}, "seo_meta": { "title": "Catalogue — {{param.brand_name}}", "description": "Découvrez tous nos produits." }, "enabled": true },
  { "pattern": "/produit/:slug", "project_slug": "product-detail", "branch_name": "main", "priority": 80, "query_match": {}, "seo_meta": { "title": "Produit — {{param.brand_name}}", "description": "Fiche détaillée." }, "enabled": true }
]
```

Inside your plugin, navigate with `ctx.navigate('/catalogue')` (requires `'navigate'` in `capabilities.actions.emit`) and read `:slug` from `ctx.params.slug`.

### 6.2 Optional Conversion Goals (`goals[]`)
Set `included_sections.goals: true` and declare preconfigured analytics goals:

```json
"goals": [
  {
    "key": "whatsapp_click",
    "name": "Clic WhatsApp",
    "description": "Visiteur ayant cliqué sur le bouton WhatsApp.",
    "goal_type": "event",
    "match_config": { "event_name": "whatsapp_click" },
    "dedupe_mode": "per_session",
    "ingest_mode": "client",
    "default_value": 0,
    "currency": "XOF",
    "color": "#16a34a",
    "enabled": true
  }
]
```

Supported `goal_type` values: `'event' | 'pageview' | 'form_submit'`. Trigger event goals inside plugins with `ctx.trackGoal('whatsapp_click', { value: 0 })` (requires `'track_goal'` in `capabilities.actions.emit`).

## 7. Functional & Content Quality Rules

- **Real, coherent copy**: write natural French or English copy adapted to the template's industry (no "Lorem ipsum", no broken placeholders).
- **Zero real personal data**: use clearly fake demo contacts (`contact@example.com`, `+221770000000`).
- **Working interactions**: every CTA button must do something useful (anchor `#contact`, `mailto:`, `https://wa.me/...`, route navigation, or accordion toggle).
- **Parameter consistency**: every `{{param.<key>}}` used in `site_settings`, `pages`, or `routes` MUST be declared in `parameters[]`.
- **No duplicates on sync**: Cicaw materializes each community template into a single demo workspace (`community-tpl-<slug>`) keyed by `slug` + `sha256`.

## 8. Immutable Versioning & Verification

Bump **both** `version` (SemVer in `registry.json` + `template.json`) and `snapshot_version` (`+1`) on every change.

```bash
npm run validate
node scripts/build-dist.mjs
DRY_RUN=1 node scripts/publish-r2.mjs
```
