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

## 4. Functional & Content Quality Rules

- **Real, coherent copy**: write natural French or English copy adapted to the template's industry (no "Lorem ipsum", no broken placeholders).
- **Zero real personal data**: use clearly fake demo contacts (`contact@example.com`, `+221770000000`).
- **Working interactions**: every CTA button must do something useful (anchor `#contact`, `mailto:`, `https://wa.me/...`, route navigation, or accordion toggle).
- **Parameter consistency**: every `{{param.<key>}}` used in `site_settings`, `pages`, or `routes` MUST be declared in `parameters[]`.
- **No duplicates on sync**: Cicaw materializes each community template into a single demo workspace (`community-tpl-<slug>`) keyed by `slug` + `sha256`.

## 5. Immutable Versioning & Verification

Bump **both** `version` (SemVer in `registry.json` + `template.json`) and `snapshot_version` (`+1`) on every change.

```bash
npm run validate
node scripts/build-dist.mjs
DRY_RUN=1 node scripts/publish-r2.mjs
```
