---
name: react-component
description: Use when the user asks to create a new React component. Scaffolds a typed, accessible function component following the conventions in templates/Component.tsx.
---

# React Component

Create React components consistently.

## Steps

1. **Check the project first.** Look for existing components to match: file naming
   (`Button.tsx` vs `button.tsx`), styling approach (CSS modules, Tailwind,
   styled-components), and test setup. Project conventions win over this skill.
2. **Start from the template** in [templates/Component.tsx](templates/Component.tsx).
   Rename `Component` and adapt the props.
3. **Props**
   - Export a `<Name>Props` type.
   - Accept `className` and spread remaining native props onto the root element
     when the component wraps a single DOM element.
   - Prefer specific unions (`variant: "primary" | "secondary"`) over booleans
     like `isPrimary`.
4. **Accessibility**
   - Use semantic elements (`button`, `nav`, `ul`) before reaching for `div` + ARIA.
   - Every interactive element must be keyboard reachable and have an accessible name.
5. **Keep it small.** If the component goes past ~150 lines, split out subcomponents
   or hooks.
6. **Add a test** next to the component if the project has tests, covering render
   and the main interaction.
