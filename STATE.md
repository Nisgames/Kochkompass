# Project state

Tracks what's built, what's deliberately deferred, and what to do next. Update this file whenever a pass lands or the plan changes — it's the handoff point for the next session.

## Done

**Infra**

- PocketBase schema via migrations (`pocketbase/pb_migrations/`): `recipes` collection (title, description, durationMinutes, tags, imageUrl, servings, ingredients, steps, author, isPrivate) and `users` additions (username, favoriteRecipes). Rules enforce `isPrivate` visibility and `author`-owns-recipe at the database level — verified that a direct unauthenticated API query cannot see a private seed recipe.
- `pocketbase/seed.js` — creates one test user + 4 recipes (3 public, 1 private) for local dev.
- Tailwind `@theme` tokens in `src/routes/layout.css` per `STYLE.md` (dark/saturated base, warm glow accent, pill radii, glow shadows). Base/surface tokens carry enough chroma to read as forest green rather than near-black; page background has an ambient radial glow bloom (nav wordmark, cooking mode), and the `.card-glow` utility gives card surfaces (`RecipeCard`, detail ingredients/steps cards, cooking-mode step card) a top-light gradient so they read as floating rather than flat fills.
- Two-terminal dev workflow (`npm run pb:serve` + `npm run dev`), documented in `README.md`.

**Typed foundation** (`src/lib/`)

- `types.ts` — `Recipe`, `Ingredient`, `RecipeStep`, `RECIPE_TAGS`, `PbUser`. No JSON-string quirk: ingredients/steps are always real arrays.
- `pocketbase.ts` (browser singleton) / `server/pocketbase.ts` (request-scoped factory) / `hooks.server.ts` (reads `pb_auth` cookie into `locals.pb`/`locals.user`).
- `auth.svelte.ts` — runes store wrapping `pb.authStore`, exposes `getUser()`.
- `recipe-math.ts` — `scaleAmount()`, `stepIngredients()` (pure, tested).
- `image.ts` — `recipeImageUrl()`.
- Components: `Button.svelte`, `TagPill.svelte`, `RecipeCard.svelte`, `RecipeCardSkeleton.svelte`.

**Feature: recipe read path**

- `/` — recipe list, search (`?q=`) + tag filter (`?tags=`) via URL params (shareable, no client-only state), grid of `RecipeCard`.
- `/rezepte/[id]` — detail page: hero image, tags, servings-scaled ingredients, steps, atomic favorite toggle (`favoriteRecipes+`/`favoriteRecipes-` via a form action), route-scoped 404 error boundary.
- `/rezepte/[id]/kochen` — cooking mode: one step at a time, always-visible per-step ingredient strip (from explicit `ingredientIndices`, no text-matching), swipe + button navigation, Screen Wake Lock (re-acquired on `visibilitychange`), View Transitions API for step changes (feature-detected).
- App shell: root `+layout.svelte` (nav bar, wordmark), root `+error.svelte`.

**Tests**

- Vitest unit: `recipe-math.test.ts`, `image.test.ts`.
- Vitest browser-component: `TagPill.svelte.test.ts`, `RecipeCard.svelte.test.ts`.
- Playwright e2e: `e2e/recipe-flow.e2e.ts` — list → detail → cooking mode → step advance → exit (requires `pb:serve` + `pb:seed` running).
- All green; `npm run check` and `npm run lint` both clean.

## Explicitly deferred (not started)

- **Recipe editor** — no create/edit UI yet. Needs: form for title/description/duration/servings/tags/image upload, and structured editors for `ingredients` (array of `{name, amount, unit}`) and `steps` (array of `{instruction, ingredientIndices}` — picking which ingredients belong to a step needs a real UI controls, not text matching).
- **Auth pages** — no login/register/profile UI. `locals.user`/`getUser()` plumbing exists and is read in the detail page (favorite button, gated on `getUser()`), but nothing currently sets a session — there's no way to actually log in through the app yet. `pb.collection('users').authWithPassword(...)` from a form action is the natural next step.
- **Owner-gated UI** on the detail page (edit/delete buttons) — intentionally rendered absent, not disabled, until the editor exists.
- **Favorites list/view** — the toggle action persists correctly, but there's no page to browse a user's favorited recipes.

## Next steps, suggested order

1. **Auth pages** (login/register/logout) — unblocks manually testing the favorite toggle and is a prerequisite for the editor (`createRule` requires `@request.auth.id = author`).
2. **Recipe editor** — create + edit, reusing the detail page's rendering where possible. Decide on the ingredient-picker UI for `ingredientIndices` (e.g. checkboxes/multi-select per step against the current ingredients list) — this is the one place explicit modeling replaces the old app's regex hack, so the UI needs to make that mapping easy to author.
3. **Owner-gated UI** on the detail page once the editor exists.
4. **Favorites page** (`/favoriten` or similar) once there's a reason to visit it (i.e. once you can log in and favorite things through the UI).

## Notes for whoever picks this up

- Follow `CLAUDE.md` conventions: German UI copy, English identifiers, run `npm run check`/`npm run lint` clean before calling anything done.
- SvelteKit 2.70's `resolve()`-from-`$app/paths` requirement means new routes should be scaffolded (even as a stub `+page.svelte`) before other pages link to them, or `resolve()` calls won't type-check.
- The PocketBase atomic relation-update syntax is easy to get backwards: the `+`/`-` modifier suffixes the **field name**, not the value — see `toggleFavorite` in `src/routes/rezepte/[id]/+page.server.ts` for the correct pattern.
