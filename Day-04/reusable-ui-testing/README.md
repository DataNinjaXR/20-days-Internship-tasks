# Day 4 — Reusable UI & Front-End Testing

## Stack
Vite + React 18 + Vitest + React Testing Library + jest-dom

## Components
| Component | Features |
|-----------|----------|
| Button    | variants, sizes, disabled, aria-label, focus-visible |
| Input     | label association, aria-invalid, aria-describedby, role="alert" errors, help text |
| Table     | semantic table, caption, scope="col", empty state, custom cell render |
| Form      | validation (required/email/length), error clearing on type, filtering, live count |

## Testing
- 27 tests across 5 suites
- Query by role/label (accessibility-first), userEvent for interactions
- Coverage: 100% statements / 98% branches / 100% functions / 100% lines

## Accessibility (WAI)
- Semantic HTML + ARIA where needed
- Alerts for form errors
- Focus outlines on all interactive elements
- Proper label → input associations

## Scripts
- `npm run dev` — dev server
- `npm run test` — watch mode
- `npm run test:run` — single run
- `npm run test:coverage` — coverage report