# Project state

Tracks what's built, what's deliberately deferred, and what to do next. Update this file whenever a pass lands or the plan changes — it's the handoff point for the next session.

## Done

**Infra**

- PocketBase schema via migrations (`pocketbase/pb_migrations/`): `recipes` collection (title, description, durationMinutes, tags, imageUrl, servings, ingredients, steps, author, isPrivate) and `users` additions (username, favoriteRecipes, tightened `avatar` constraints to match `imageUrl`'s 5 MiB/jpeg-png-webp limits — the base auth collection already ships a built-in `avatar` file field, so the migration updates it in place by field ID rather than adding a duplicate). Rules enforce `isPrivate` visibility and `author`-owns-recipe at the database level — verified that a direct unauthenticated API query cannot see a private seed recipe.
- `pocketbase/seed.js` — creates one test user + 4 recipes (3 public, 1 private) for local dev.
- Tailwind `@theme` tokens in `src/routes/layout.css` per `STYLE.md` (dark/saturated base, warm glow accent, pill radii, glow shadows). Base/surface tokens carry enough chroma to read as forest green rather than near-black; page background has an ambient radial glow bloom (nav wordmark, cooking mode), and the `.card-glow` utility gives card surfaces (`RecipeCard`, detail ingredients/steps cards, cooking-mode step card) a top-light gradient so they read as floating rather than flat fills.
- Two-terminal dev workflow (`npm run pb:serve` + `npm run dev`), documented in `README.md`.

**Typed foundation** (`src/lib/`)

- `types.ts` — `Recipe`, `Ingredient`, `RecipeStep`, `RECIPE_TAGS`, `PbUser`. No JSON-string quirk: ingredients/steps are always real arrays.
- `pocketbase.ts` (browser singleton) / `server/pocketbase.ts` (request-scoped factory) / `hooks.server.ts` (reads `pb_auth` cookie into `locals.pb`/`locals.user`).
- `auth.svelte.ts` — runes store wrapping `pb.authStore`, exposes `getUser()`.
- `recipe-math.ts` — `scaleAmount()`, `stepIngredients()` (pure, tested).
- `image.ts` — `recipeImageUrl()`, `userAvatarUrl()`.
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

**Feature: profile page**

- `src/lib/server/profile-form.ts` — `parseUsernameForm()` (username length validation, forwards a new avatar file or clears it via PocketBase's empty-string zero-value convention when "Profilbild entfernen" is checked) and `parsePasswordForm()` (requires `oldPassword` — PocketBase's non-superuser password-change rule — and matches `password`/`passwordConfirm`).
- `/profil` — auth-gated. Two independent form actions (`updateProfile`, `updatePassword`) with separate error/success keys (`profileError`/`profileMessage` vs. `passwordError`/`passwordMessage`) so one form's result never leaks into the other's display. "Meine Rezepte" section lists the user's own-authored recipes (`recipes` filtered by `author = {:id}`, including their own private ones, since the existing `listRule` already permits that) in the same `RecipeCard` grid as favorites/homepage.
- Nav gets a "Profil" link (`+layout.svelte`) alongside Favoriten.
- **Email change is explicitly deferred** — PocketBase requires a `requestEmailChange()`/`confirmEmailChange()` flow with an SMTP-delivered verification link, and no SMTP is configured in this project yet.

**Feature: image upload polish (RecipeForm)**

- `RecipeForm.svelte` — live preview (`URL.createObjectURL`, revoked on replace/unmount) before submit, client-side size (≤5 MiB) + mime-type (`image/jpeg`/`png`/`webp`) validation with inline German error text and no server round-trip on rejection, and a "Bild entfernen" checkbox (shown only when editing a recipe that currently has an image) that restores the original preview when unchecked.
- `parseRecipeForm()` extended: when no new file is uploaded and `removeImage === 'true'`, clears `imageUrl` via the same empty-string convention used for avatars.

**Tests**

- Vitest unit: `recipe-math.test.ts`, `image.test.ts` (now covers `userAvatarUrl` too), `server/profile-form.test.ts`.
- Vitest browser-component: `TagPill.svelte.test.ts`, `RecipeCard.svelte.test.ts`.
- Playwright e2e: `e2e/recipe-flow.e2e.ts` (list → detail → cooking mode → step advance → exit) and `e2e/auth-editor-flow.e2e.ts` (register → create → edit → favorite a seeded recipe → `/favoriten` → delete) — both require `pb:serve` + `pb:seed` running, pass under both `--workers=1` and default parallelism.
- All green; `npm run check` and `npm run lint` both clean (15 pre-existing `state_referenced_locally` warnings on `recipe`/`data` props in `RecipeForm.svelte`/detail page/`profil` page — intentional, initial-value-only reads, not bugs).
- Manually verified against a real `pb:serve` + seeded data: login, username change + revert, avatar upload + removal, password change with wrong/correct `oldPassword` (+ revert), recipe image upload + "Bild entfernen" removal via the edit action — all round-tripped correctly through PocketBase.

**Deploy**

- `Dockerfile` (SvelteKit app, multi-stage: `npm ci` + `npm run build` in a builder stage, `npm ci --omit=dev` + `node build` at runtime — adapter-node externalizes `dependencies` via rollup, so the runtime image still needs `node_modules` installed) + `Dockerfile.pocketbase` (Alpine image downloading the pinned PocketBase release binary matching the locally installed version) + `docker-compose.yml` (`app` + `pocketbase` services, named volume for `pb_data`, `pocketbase/pb_migrations` bind-mounted read-only so local migration changes just need `docker compose restart pocketbase`, no rebuild). LAN-only setup, no reverse proxy/TLS. Documented in `README.md`'s "Self-hosting (Docker)" section, including the one-off `pocketbase superuser upsert` bootstrap command.
- `PUBLIC_POCKETBASE_URL` is inlined into the client bundle at build time (`$env/static/public`), so it's passed as a Docker build arg (LAN IP, not `localhost`/service name — the browser calls PocketBase directly) rather than a runtime env var.
- `pocketbase/seed.js` now reads `POCKETBASE_URL` env var (falls back to `http://127.0.0.1:8090`) so it can target a containerized instance without editing the script.

**Bugfixes**

- `RecipeForm.svelte` ingredient/step rows: the shared `inputClasses` baked in `w-full`, and rows then appended a *second*, conflicting width/flex utility (`flex-1`/`w-24`) on the same element — Tailwind v4's utility-generation order (not source order) decided which one won, collapsing the Name field to near-zero width. Added a width-less `fieldClasses` (derived from `inputClasses`) for use inside flex rows instead of combining two width directives.
- `+layout.svelte` nav: the button group had no wrap handling and silently clipped (via the header's `overflow-hidden`, there for the decorative glow blur) on narrow viewports, hiding "Profil"/"Abmelden" on mobile. Now wraps (`flex-wrap justify-end`) with tighter mobile padding; the username label hides below `sm` since it's decorative.
- CSRF "Cross-site POST form submissions are forbidden" when reached via Tailscale: `docker-compose.yml`'s hardcoded `ORIGIN` only matches one LAN IP, so SvelteKit's CSRF check rejected requests whose `Origin` header reflected a different private-network path (e.g. Tailscale's IP/MagicDNS). Added `csrf: { trustedOrigins: ['*'] }` in `vite.config.ts`'s `sveltekit({...})` call — justified since this app is explicitly LAN + personal-Tailscale-only, never public-internet-facing. Verified with a production build (`node build`) that a POST with a mismatched `Origin` 403'd before the fix and succeeds (200) after.

## Explicitly deferred (not started)

- **Email change** — needs `requestEmailChange()`/`confirmEmailChange()` plus SMTP configuration; not attempted this pass.
- **Recipe sharing/visibility beyond `isPrivate`** — no per-recipe share links or collaborator access; it's just owner-only vs. public.
- **Avatar dimension/aspect-ratio validation** — only size + mime type are checked client-side, per explicit scope decision; no pixel-dimension checks.

## Next steps, suggested order

1. Whatever real usage surfaces — the core loop (browse → create → edit → cook → favorite) plus profile management (username, avatar, password, own-recipes list) is now complete end-to-end and manually verified.
2. If email change becomes needed, set up SMTP first (PocketBase settings), then wire `requestEmailChange()`/`confirmEmailChange()` into `/profil`.

## Notes for whoever picks this up

- Follow `CLAUDE.md` conventions: German UI copy, English identifiers, run `npm run check`/`npm run lint` clean before calling anything done.
- SvelteKit 2.70's `resolve()`-from-`$app/paths` requirement means new routes should be scaffolded (even as a stub `+page.svelte`) before other pages link to them, or `resolve()` calls won't type-check.
- The PocketBase atomic relation-update syntax is easy to get backwards: the `+`/`-` modifier suffixes the **field name**, not the value — see `toggleFavorite` in `src/routes/rezepte/[id]/+page.server.ts` for the correct pattern.
