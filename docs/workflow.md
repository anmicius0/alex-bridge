# Workflow: build, verify, assets

Package manager is `bun`. Common scripts (`package.json`): `dev`, `build`
(`astro build`), `test:content`, `preview`, `format`, `lint`.

## After every change

1. `bun run build` must pass.
2. The affected route must return 200 from the dev server.

## Dev server

- Runs on port 4321 and listens on IPv6 localhost — verify with
  `http://localhost:4321`, not `127.0.0.1` (that address refuses connections).
- No headless-browser tooling here: verify with `curl`
  (`curl -s -o /dev/null -w '%{http_code}\n' http://localhost:4321/<route>`)
  and by grepping the served HTML for expected strings.

## Images / assets

- Component images live in `src/assets/`; content images in
  `public/images/<collection>/<slug>/` (`.webp` preferred, `.jpg` accepted).
- Convert with `cwebp -q 82` (binaries at `/opt/homebrew/bin/`, with `ffmpeg`
  alongside for video/animated sources).
