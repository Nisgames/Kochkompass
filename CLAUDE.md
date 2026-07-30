# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## Project

"Kochkompass" — a ground-up rewrite of an old Angular/PocketBase recipe app (prior art at `../K-chenkompass`, kept read-only as reference, not a dependency). Core feature: create recipes, then enter a **cooking mode** that shows only the current step and its relevant ingredients, full-screen, distraction-free.

This rewrite's mandate: same feature set, dramatically better feel — instant navigation, smooth transitions, clean visual design — while staying cheap to host and near-zero-cost while idle (no active users).

See `STATE.md` for what's currently built, what's deferred, and the suggested next steps — read it before starting new work and update it when a pass lands.

## Stack

SvelteKit (TypeScript, Svelte 5) + Tailwind CSS v4 + PocketBase backend. Scaffolded via `sv create` with add-ons: prettier, eslint, vitest (unit + component), tailwindcss (forms plugin), sveltekit-adapter (node), playwright, mcp (claude-code). Package manager: npm.

## Commands

- `npm run dev` — Vite dev server.
- `npm run build` / `npm run preview` — production build / preview it locally.
- `npm run check` — sync SvelteKit types and run `svelte-check`; run this after any `.svelte`/`.ts` change before considering work done.
- `npm run lint` / `npm run format` — prettier + eslint check / auto-fix.
- `npm run test:unit` — Vitest (unit + component tests via `vitest-browser-svelte`).
- `npm run test:e2e` — Playwright (runs `playwright install` first).
- `npm test` — unit tests once, then e2e.

No PocketBase instance is wired up yet — that's the next step before any data-backed feature lands.

## Design reference

`STYLE.md` (this repo) is the extracted visual style guide from `reference/*.jpeg` — read it before writing any UI code. It calls for a dark/saturated base palette + one warm glow accent, oversized confident typography, pill-shaped buttons/tags, and glowing rounded cards. Implement it with Tailwind CSS design tokens (colors, radius, shadow) rather than ad-hoc inline styles, so the look stays consistent as pages are added.

## Stack decisions

- **SvelteKit**, not Angular. Compiles away the framework at build time — no virtual DOM, minimal client JS, near-instant navigation and interactions. This is the single biggest lever for the "clicks open in an instant" requirement.
- **PocketBase** as the backend, same as the old project. Single Go binary, embedded SQLite, built-in auth/file storage/realtime — no separate API server to write or run. Idle resource cost is a few MB of RAM and effectively zero CPU, which fits the "cheap while inactive" requirement far better than a Postgres+API-server stack would.
- **Tailwind CSS v4** for styling, themed from `STYLE.md`'s tokens (base color, glow accent, radius scale, shadow recipes) via `@theme` in CSS — avoids hand-rolled SCSS drifting from the style guide over time.
- Use the **View Transitions API** (native browser support, SvelteKit has first-class hooks for it) for page/step transitions instead of a JS animation library — keeps bundle size down and transitions feel native.
- Prefer SvelteKit's SSR/prerendering for the recipe list/detail (fast first paint, good for sharing links) and client-side navigation for everything after (instant subsequent clicks). Cooking mode is a pure client-side, no-reload experience once entered.

## Data model — fixing the old project's quirk

The old project (`../K-chenkompass/src/app/models/recipe.model.ts`, `services/recipe.ts`) stored `ingredients`/`steps` inconsistently — sometimes real arrays, sometimes JSON-stringified strings — forcing defensive `typeof === 'string'` parsing everywhere it touched that data (`mapRecordToRecipe`, `RecipeEditor.parseIngredientString`). Do not carry this forward.

For the new schema:

- `ingredients`: a PocketBase JSON field storing a real array of `{ name: string, amount: number | null, unit: string }` objects — write and read it as structured data, never as a string the app has to parse with regex.
- `steps`: a PocketBase JSON field storing an ordered array of `{ instruction: string }` (leave room to add per-step fields like a timer duration later without a migration).
- No client-side "guess which ingredients apply to this step" text-matching hack (the old cooking mode did substring-matching by stripping units via regex). If step-to-ingredient linking is wanted in the new version, model it explicitly (e.g. an `ingredientIndices` field per step) rather than inferring it at render time.

## Conventions

- Code identifiers, comments, and file/route names: English.
- User-facing UI copy: German, matching the product name and the old project's audience — unless told otherwise.
- Comments only where the _why_ is non-obvious (see root Claude Code guidelines) — the old project's dense German comments explaining _what_ the code does should not be replicated.
- Run `npm run check` and `npm run lint` before considering any change done; keep both clean rather than accumulating suppressions.
- Next foundational steps, in order: land the `STYLE.md` theme tokens in Tailwind's `@theme` (replace the scaffolded default styling), then wire up a local PocketBase instance and its collections/migrations, before building recipe list/detail/editor/cooking-mode features on top.

## Prior art — what to port vs. leave behind

Reference `../K-chenkompass` for feature scope, not implementation:

- **Port the concept of**: distraction-free cooking mode with only current step + ingredients visible, swipe/tap step navigation, Screen Wake Lock while cooking mode is active (re-acquire on tab visibility change — browsers release it when hidden), recipe list/detail/editor, auth-gated create/edit/profile routes, favorites.
- **Leave behind**: Angular ceremony, Hammer.js (native pointer/touch events or a tiny gesture helper are enough), the ingredients/steps JSON-string quirk above, and the FormData-based editor payload pattern if a cleaner upload approach fits SvelteKit's form actions better.
