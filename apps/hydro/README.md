# Hydro.js entry

- `showcase.mjs` — pure `h()` components (header, main, footer).
- `build.mjs` — compiles them with `hydro-js-integrations/compiler` into
  `dist/showcase.mjs` string renderers, bundles `client.mjs` with esbuild and
  copies the shared stylesheet.
- `server.mjs` — `node:http` server on `PORT` (8105). Every request calls the
  compiled renderers with the product data and a fresh `Date.now()`.
- `client.mjs` — wires the server-rendered DOM with `reactive()`/`observe()`
  signals for the counter, theme toggle and search.

```bash
npm ci && npm run build
PORT=8105 node server.mjs
```

The entry is opt-in in the harness: `npm run benchmark -- --frameworks hydro ...`.
