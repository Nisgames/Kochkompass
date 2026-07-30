# Kochkompass

A recipe app with a distraction-free cooking mode: create recipes, then step through them full-screen, one step at a time, with only the current step and its ingredients visible.

SvelteKit (TypeScript, Svelte 5) + Tailwind CSS v4 on the frontend, [PocketBase](https://pocketbase.io/) as the backend.

## Setup

Install dependencies:

```sh
npm install
```

Install PocketBase (native binary, e.g. via Homebrew):

```sh
brew install pocketbase
```

Copy the env file:

```sh
cp .env.example .env
```

## Developing

Run PocketBase and the SvelteKit dev server in two terminals:

```sh
npm run pb:serve   # PocketBase on http://127.0.0.1:8090, applies pocketbase/pb_migrations
npm run dev         # Vite dev server on http://localhost:5173
```

On first run, seed some test data (a user + a few recipes) once PocketBase is up:

```sh
npm run pb:seed
```

The PocketBase admin UI is at `http://127.0.0.1:8090/_/` (create an admin account on first visit). Its data directory (`pocketbase/pb_data/`) is gitignored — migrations in `pocketbase/pb_migrations/` are the schema source of truth.

## Checks

Run before considering any change done:

```sh
npm run check   # svelte-check
npm run lint    # prettier + eslint
```

## Testing

```sh
npm run test:unit   # Vitest — unit + component tests
npm run test:e2e    # Playwright — requires pb:serve + pb:seed running first
npm test             # both, in sequence
```

## Building

```sh
npm run build
npm run preview   # preview the production build locally
```
