---
name: check-access
description: Use when the user runs /check-access or asks for an accessibility (a11y) review of the UI being built. Audits the changed or specified UI code against WCAG 2.2 AA — semantics, keyboard, focus, contrast, forms, ARIA, motion — with extra attention to finance-specific patterns like amounts, tables, charts and transaction flows. Reports findings; does not change code unless asked.
argument-hint: "[path or component to review]"
---

# Accessibility Review (`/check-access`)

Review the UI currently being built for accessibility problems and report them.
Target **WCAG 2.2 Level AA**. Report findings; only edit code if the user asks.

## 1. Find the UI to review

In order of preference:

1. If the user passed a path, component or route (`$ARGUMENTS`), review that.
2. Otherwise review UI files changed on the current branch:
   `git diff --name-only main...HEAD` plus `git status --porcelain` for uncommitted work.
   Keep files like `*.tsx`, `*.jsx`, `*.vue`, `*.svelte`, `*.html`, `*.css`, `*.scss`,
   and style/theme tokens.
3. If nothing has changed, ask the user which screen or component to review.

Read each file fully, plus the shared components and design tokens it relies on
(buttons, inputs, modals, color variables) — many problems live there.

## 2. Run automated checks if available

Don't install anything without asking. If the project already has them, use:

- `eslint-plugin-jsx-a11y` / `vue-a11y` lint rules (`npx eslint <files>`)
- `axe-core`, `jest-axe`, `@axe-core/playwright`, or `pa11y` tests
- Storybook a11y addon

Automated tools catch roughly a third of issues — always do the manual review below too.

## 3. Manual review checklist

### Semantics & structure
- Native elements used for their purpose: `<button>` for actions, `<a href>` for navigation. No clickable `<div>`/`<span>`.
- One `<h1>` per page; headings don't skip levels.
- Landmarks present: `<header>`, `<nav>`, `<main>`, `<footer>`.
- Lists use `<ul>/<ol>`; tabular data uses `<table>` with `<th scope>` and a `<caption>` or accessible name.
- `<html lang>` set; page `<title>` is unique and descriptive.

### Keyboard & focus
- Every interactive element is reachable and operable with keyboard alone (Tab, Shift+Tab, Enter, Space, Esc, arrows for composite widgets).
- No positive `tabindex`; DOM order matches visual order.
- Focus indicator is visible (never `outline: none` without a replacement) and meets 3:1 contrast.
- Modals/dialogs trap focus, close on Esc, and return focus to the trigger.
- Focused elements are not hidden behind sticky headers/footers (WCAG 2.4.11).
- Skip link to main content on pages with repeated navigation.

### Color & contrast
- Text contrast ≥ 4.5:1 (≥ 3:1 for text ≥ 24px or ≥ 18.66px bold).
- UI component boundaries, icons and focus rings ≥ 3:1 against adjacent colors.
- Color is never the only signal — check both light and dark themes.

### Images, icons & media
- Meaningful images have descriptive `alt`; decorative ones have `alt=""` or `aria-hidden="true"`.
- Icon-only buttons have an accessible name (`aria-label` or visually hidden text).
- Video has captions; no audio autoplays.

### Forms
- Every input has a programmatically associated `<label>` (placeholder is not a label).
- Required fields indicated in text, not just color or `*`; use `required`/`aria-required`.
- Errors are described in text, linked with `aria-describedby`, announced (`aria-live` or focus moved to an error summary), and say how to fix the problem.
- Correct `type` and `autocomplete` attributes (`email`, `tel`, `cc-number`, `postal-code`…).
- Related controls grouped with `<fieldset>` + `<legend>`.
- No re-entering information already provided in the same flow (WCAG 3.3.7).

### ARIA & dynamic content
- Prefer native HTML; ARIA only where needed, and roles/states are valid (`aria-expanded`, `aria-selected`, `aria-current`).
- Custom widgets (tabs, combobox, menu, disclosure) follow the WAI-ARIA Authoring Practices patterns.
- Async updates (toasts, loading, results) are announced via `role="status"` / `aria-live="polite"`; urgent ones via `role="alert"`.
- No `aria-hidden="true"` on focusable elements.

### Layout, motion & timing
- Usable at 320px wide and at 200% zoom / 400% reflow without horizontal scrolling or clipped content.
- Text spacing can be increased without breaking layout.
- Touch/click targets ≥ 24×24px (WCAG 2.5.8); prefer 44×44px on mobile.
- Animations respect `prefers-reduced-motion`; nothing flashes more than 3 times per second.
- Drag interactions have a single-pointer alternative (WCAG 2.5.7).

## 4. Finance-specific checks

Finance UIs have patterns that commonly fail accessibility — check these carefully:

- **Amounts & currency**: Screen readers should hear the full value. Don't rely on symbols alone (`-$1,200` vs `($1,200)`); make sign/direction explicit in text (e.g. "Debit", "−$1,200.00", or visually hidden "minus"). Currency code available when ambiguous (`$` could be USD, CAD, AUD…).
- **Gains/losses**: Red/green must be paired with text or icons (▲/▼, "+"/"−", "up"/"down") — never color alone.
- **Abbreviations**: `1.2M`, `bps`, `YTD`, `APR`, ticker symbols — expand with `<abbr title>` or visually hidden text where meaning isn't obvious.
- **Data tables** (transactions, holdings, statements): proper `<th>` headers with `scope`, sortable columns expose `aria-sort`, numeric columns right-aligned, row actions have names that include the row context ("Download statement for March 2026", not just "Download").
- **Charts**: Provide a text summary and/or accessible data table alternative; series distinguishable without color (patterns, labels); tooltips reachable by keyboard.
- **Live prices/balances**: Frequently updating values should not spam screen readers — use `aria-live="polite"` sparingly, or offer an on-demand refresh. Users must be able to pause auto-updating content (WCAG 2.2.2).
- **Session timeouts**: Warn before expiry and allow extension (WCAG 2.2.1); don't lose form data.
- **Authentication**: No cognitive tests without an alternative; allow paste and password managers in password/OTP fields (WCAG 3.3.8). OTP inputs use `autocomplete="one-time-code"`.
- **Transactions & transfers**: Irreversible actions (payments, trades, transfers) must be reviewable, confirmable, or reversible (WCAG 3.3.4). Confirmation screens state amount, recipient and date in text.
- **Inputs for money**: Use `inputmode="decimal"`, label includes the currency, and formatting/masking doesn't break screen readers or cursor position.
- **Documents**: Statements/reports offered as PDF should also be available as accessible HTML or tagged PDF.

## 5. Report

Group findings by severity and reference exact locations:

```
## Accessibility review — <scope reviewed>

### 🔴 Blockers (prevent some users from completing a task)
- `src/components/TransferForm.tsx:42` — Amount input has no label; screen reader
  announces "edit text". **WCAG 1.3.1, 4.1.2.** Fix: add `<label htmlFor="amount">Amount (USD)</label>`.

### 🟠 Serious (significant difficulty)
...

### 🟡 Moderate / minor
...

### ✅ Done well
- Short list of good practices worth keeping.

### Not verified
- Things that need a browser or assistive tech to confirm (e.g. actual rendered
  contrast, screen reader announcement order) — suggest how to test them.
```

Rules for the report:

- Every finding cites `file:line`, the WCAG success criterion, the user impact, and a concrete fix.
- Don't report a problem you haven't confirmed in the code; put uncertain items under **Not verified**.
- If there are no blockers, say so plainly.
- End by offering to apply the fixes.
