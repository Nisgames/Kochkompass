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
- `/rezepte/[id]` — detail page: hero image, tags, servings-scaled ingredients, steps, atomic favorite toggle (`favoriteRecipes+`/`favoriteRecipes-` via a form action), owner-gated Bearbeiten/Löschen buttons (server-computed `isOwner`, no client flash), route-scoped 404 error boundary.
- `/rezepte/[id]/kochen` — cooking mode: one step at a time, always-visible per-step ingredient strip (from explicit `ingredientIndices`, no text-matching), swipe + button navigation, Screen Wake Lock (re-acquired on `visibilitychange`), View Transitions API for step changes (feature-detected).
- App shell: root `+layout.svelte` (nav bar, wordmark; branches logged-in/out), root `+error.svelte`.

**Feature: auth**

- `/login`, `/registrieren` — form actions calling `authWithPassword`/`users.create`, German validation-error messages, `redirectTo` query param round-trip for gated-route bounces.
- `/logout` — plain `+server.ts` `POST` endpoint, clears `authStore` and redirects.
- `src/hooks.server.ts` exposes `event.locals.user` as a live getter over `pb.authStore.record` (not a snapshot) so it reflects auth-store mutations that happen mid-request (e.g. a form action that updates the current user, like `toggleFavorite`) — a snapshot assigned before `resolve(event)` runs would otherwise stay stale for that response's re-rendered `load` data. Session cookie's `Secure` attribute is derived from `event.url.protocol === 'https:'`, not from the dev/build distinction — the previous `secure: !dev` skipped the cookie over plain-HTTP `preview`/production-without-TLS, silently dropping the session in the browser.
- `src/routes/+layout.svelte` syncs the browser-side `pb` singleton's `authStore` from the SSR'd layout data (`token`/`user`) via `$effect`, so `getUser()` is correct immediately post-redirect.

**Feature: recipe editor**

- `src/lib/server/recipe-form.ts` — shared `parseRecipeForm()` used by both create and update actions; validates and re-serializes `ingredients`/`steps` JSON, forwards the image file only if present.
- `src/lib/components/RecipeForm.svelte` — shared create/edit UI: dynamic ingredient rows, dynamic step rows with a per-step ingredient-membership checkbox list (explicit `ingredientIndices`, no text-matching), tag picker reusing `TagPill`. `removeIngredient()` reindexes every step's `ingredientIndices` so the link never dangles when a mid-list ingredient is deleted — verified manually that this reindexing is correct (removing index 0 from a two-ingredient recipe correctly remaps a step's `[0,1]` to `[0]`).
- `/rezepte/neu`, `/rezepte/[id]/bearbeiten` — thin route wrappers around `RecipeForm`, auth/ownership-gated server-side.

**Feature: favorites**

- `/favoriten` — auth-gated, lists the current user's `favoriteRecipes` via `users.getOne(..., { expand: 'favoriteRecipes' })`, same `RecipeCard` grid as the homepage.

**Tests**

- Vitest unit: `recipe-math.test.ts`, `image.test.ts`.
- Vitest browser-component: `TagPill.svelte.test.ts`, `RecipeCard.svelte.test.ts`.
- Playwright e2e: `e2e/recipe-flow.e2e.ts` (list → detail → cooking mode → step advance → exit) and `e2e/auth-editor-flow.e2e.ts` (register → create → edit → favorite a seeded recipe → `/favoriten` → delete) — both require `pb:serve` + `pb:seed` running, pass under both `--workers=1` and default parallelism.
- All green; `npm run check` and `npm run lint` both clean (12 pre-existing `state_referenced_locally` warnings on `recipe` props in `RecipeForm.svelte`/detail page — intentional, initial-value-only reads, not bugs).

## Explicitly deferred (not started)

- **Profile page** — no dedicated `/profil` or account-settings route; username/email are fixed at registration.
- **Image upload polish** — the editor's file input works (verified via multipart form actions) but has no client-side preview, size/dimension validation beyond PocketBase's own `mimeTypes` rule, or a way to remove an existing image without replacing it.
- **Recipe sharing/visibility beyond `isPrivate`** — no per-recipe share links or collaborator access; it's just owner-only vs. public.

## Next steps, suggested order

1. **Profile page** — view/change username, maybe a "my recipes" list distinct from favorites.
2. **Image upload polish** — preview before submit, remove-without-replace option on edit.
3. Whatever real usage surfaces — the core loop (browse → create → edit → cook → favorite) is now complete end-to-end and manually verified.

## Notes for whoever picks this up

- Follow `CLAUDE.md` conventions: German UI copy, English identifiers, run `npm run check`/`npm run lint` clean before calling anything done.
- SvelteKit 2.70's `resolve()`-from-`$app/paths` requirement means new routes should be scaffolded (even as a stub `+page.svelte`) before other pages link to them, or `resolve()` calls won't type-check.
- The PocketBase atomic relation-update syntax is easy to get backwards: the `+`/`-` modifier suffixes the **field name**, not the value — see `toggleFavorite` in `src/routes/rezepte/[id]/+page.server.ts` for the correct pattern.
