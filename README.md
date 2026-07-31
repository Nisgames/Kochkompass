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

## Self-hosting (Docker)

`docker-compose.yml` runs two containers: `app` (the SvelteKit server, built via the root `Dockerfile`) and `pocketbase` (built via `Dockerfile.pocketbase`, pinned to the PocketBase version used locally). This is set up for **LAN-only** access — no reverse proxy or TLS. Don't expose these ports directly to the internet without adding one.

1. Edit `docker-compose.yml` and replace `192.168.1.10` (both occurrences) with your homeserver's actual LAN IP or hostname. This has to be an address reachable from other devices on your network, not `localhost` and not the `pocketbase` service name — the browser calls PocketBase directly, and the URL is baked into the app's JS bundle at build time (`PUBLIC_POCKETBASE_URL` is inlined by SvelteKit, not runtime-configurable). The `app` container's server-side requests use the separate `POCKETBASE_URL` env var (`http://pocketbase:8090`, the internal Docker network) instead, since routing a container's own LAN-IP request back to itself depends on the host/router supporting NAT hairpinning, which isn't guaranteed.

2. Build and start:

   ```sh
   docker compose up -d --build
   ```

3. Create a PocketBase superuser (one-off, first run only):

   ```sh
   docker compose exec pocketbase pocketbase superuser upsert you@example.com "a-strong-password" --dir=/pb_data
   ```

4. Open `http://<lan-ip>:8090/_/` (PocketBase admin) and `http://<lan-ip>:3000` (the app) from any device on your LAN.

Optionally seed test data against the running container:

```sh
POCKETBASE_URL=http://<lan-ip>:8090 node pocketbase/seed.js
```

**Data persistence**: `pocketbase/pb_data` lives in the named `pb_data` Docker volume, so `docker compose down` / `up` and container restarts keep your data. `docker compose down -v` deletes it.

**Applying new migrations**: `pocketbase/pb_migrations/` is bind-mounted read-only into the `pocketbase` container, so schema changes made locally via `npm run pb:serve` just need `docker compose restart pocketbase` to take effect — no image rebuild required. Rebuilding the `app` image is only needed for application code changes.
