---
name: cicaw-ui-craft
description: Design standards for modern, cohesive, responsive, accessible UI in Cicaw community plugins and templates (typography, spacing rhythm, --cw-* theme tokens, mobile-first layout, contrast, and motion).
---

# Cicaw UI Craft

Apply these standards to every visual component, plugin, and template in `cicaw-community`.

## 1. Visual Hierarchy & Layout Rhythm

- **Spacing scale**: stick to `4, 8, 12, 16, 20, 24, 32, 48, 64, 72px`. Give generous breathing room around heroes (`56–72px` vertical padding) and cards (`20–24px` internal padding).
- **Readable measure**: cap body paragraphs around `560–680px` (`max-width: 60ch`) and content containers around `1040–1200px`.
- **Typography**:
  - Hero title: `clamp(30px, 5vw, 48px)`, weight `700–800`, `line-height: 1.12`, `letter-spacing: -0.02em`.
  - Section title: `24–30px`, weight `700`, `letter-spacing: -0.015em`.
  - Body text: `15–16px`, `line-height: 1.55`.
  - Captions / metadata: `13–14px` (avoid unreadable tiny text `< 12px`).

## 2. Theme Tokens & Color Discipline

Always use Cicaw CSS variables with clean fallbacks so components adapt to every workspace brand:

```css
background: var(--cw-bg, #ffffff);
background: var(--cw-surface, #f8fafc);
color: var(--cw-text, #0f172a);
border: 1px solid var(--cw-border, #e2e8f0);
background: var(--cw-primary, #0f766e);
color: var(--cw-primary-fg, #ffffff);
border-radius: var(--cw-radius, 12px);
font-family: var(--cw-font-sans, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
```

- **Prefix every class** uniquely (e.g. `.cw-<slug>-hero`, `.cw-<slug>-card`) to prevent CSS leaks.
- **Avoid** overly loud neon gradients, heavy drop shadows, or more than 1 accent color per section.
- **Contrast**: ensure WCAG AA contrast (≥ 4.5:1 for normal text, ≥ 3:1 for large text/buttons).

## 3. Mobile-First Responsiveness (390px → 1440px)

- Use fluid grids: `grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));`.
- Use `flex-wrap: wrap` on toolbars, banners, and footer links.
- Set `box-sizing: border-box` and `max-width: 100%` so nothing triggers horizontal scrolling at `390px`.
- Interactive targets (buttons, accordion headers, floating icons) must be at least **`44×44px`**.

## 4. Accessibility & Semantic HTML

- Use proper landmarks: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`.
- Maintain heading order (`<h1>` once per page, then `<h2>`, `<h3>`).
- Accordions/menus: manage `aria-expanded`, `aria-controls`, and keyboard focus (`<button type="button">`).
- External links: always include `target="_blank" rel="noopener noreferrer"`.
- Decorative icons: set `aria-hidden="true"`; icon-only buttons MUST have an `aria-label`.
- Subtle transitions (`120–180ms ease`) with `@media (prefers-reduced-motion: reduce)` respect.

## 5. Quality Checklist (Reject Before Submitting If Any Fail)

- [ ] Renders cleanly with **default props** (no empty boxes, no `undefined`, no broken images).
- [ ] Zero horizontal overflow on **390px mobile**.
- [ ] Crisp spacing, aligned buttons, balanced cards on **1280px+ desktop**.
- [ ] Every CTA and interactive control actually works.
- [ ] Colors use `var(--cw-*, fallback)` and readable contrast.
- [ ] Zero `innerHTML` with untrusted data, zero hardcoded secrets.
