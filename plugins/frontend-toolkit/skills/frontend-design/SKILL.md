---
name: frontend-design
description: Use when building or restyling a web UI (page, landing, dashboard, component) and visual quality matters. Guides aesthetic direction, typography, color, spacing and layout so the result looks intentional rather than like a generic template.
---

# Frontend Design

Before writing markup, decide on a direction. Generic UIs come from skipping this step.

## 1. Pick an aesthetic direction

Choose one and state it in a sentence before coding, e.g.:

- **Editorial** – large serif headlines, generous whitespace, narrow text column
- **Utilitarian** – dense, monospace accents, hairline borders, muted palette
- **Playful** – rounded shapes, saturated accent color, bouncy micro-interactions
- **Premium/minimal** – near-monochrome, one accent, large type, slow transitions

If the project already has a design system, follow it instead.

## 2. Typography

- Use at most two families (one display, one body).
- Define a type scale (e.g. 12 / 14 / 16 / 20 / 28 / 40 / 56) and only use those sizes.
- Body text: 16px+, line-height 1.5–1.7, max width ~65ch.
- Headlines: tighter line-height (1.1–1.2) and slight negative letter-spacing.

## 3. Color

- Start from neutrals (background, surface, border, text, muted text).
- Add **one** accent color for primary actions and focus states.
- Check text contrast meets WCAG AA (4.5:1 for body text).
- Define colors as CSS variables so light/dark themes are a swap, not a rewrite.

## 4. Spacing and layout

- Use a spacing scale based on 4px or 8px; don't invent one-off values.
- Group related things tightly, separate unrelated things generously.
- Align to a grid; ragged left edges read as sloppy.

## 5. Details that make it feel finished

- Hover, focus-visible and active states on every interactive element
- Empty, loading and error states for anything data-driven
- Subtle transitions (150–250ms, ease-out) — never on layout-shifting properties
- Consistent border radius across the whole UI

## Checklist before finishing

- [ ] Aesthetic direction stated and followed consistently
- [ ] Only scale values used for type and spacing
- [ ] Contrast passes AA
- [ ] Keyboard focus is visible
- [ ] Looks right at 375px and 1440px widths
