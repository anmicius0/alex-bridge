# Workflow: build, verify, assets

Package manager is `bun`. Common scripts (`package.json`): `dev`, `build`
(`next build`), `test:content`, `start`, `format`, `lint`.

## After every change

1. `bun run build` must pass.
2. The affected route must return 200 from the dev server.

## Dev server

- Runs on port 3000 — verify with `http://localhost:3000`.
- No headless-browser tooling here: verify with `curl`
  (`curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000/<route>`)
  and by grepping the served HTML for expected strings.

## Images / assets

- Component images live in `src/assets/`; content images in
  `public/images/<collection>/<slug>/` (`.webp` preferred, `.jpg` accepted).
- Convert with `cwebp -q 82` (binaries at `/opt/homebrew/bin/`, with `ffmpeg`
  alongside for video/animated sources).

## Accounts (Supabase)

- Env: copy `.env.example` to `.env.local` (`NEXT_PUBLIC_SUPABASE_URL`,
  `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`). Session refresh runs in
  `src/proxy.ts`; use `getUser()` / `getClaims()` on the server, never
  `getSession()`.
- Auth emails must link to
  `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=<type>&next=<path>`
  (confirm signup: `type=email`, recovery: `type=recovery`); set the
  templates and Site URL / redirect URLs in the Supabase dashboard.
- Downloads in `public/downloads/` are public. A private bucket `downloads`
  exists in Supabase for a later login-protected download feature (unused).
