# Alexander Bridge

## Edit website content

Content is agent-managed Markdown in `src/content/` — see `CONTENT.md` for the
full format guide (collections, frontmatter, images, workflow).

```sh
bun run dev
```

Edit or add `.md` files (plus images under `public/images/`), then verify with
`bun run build` and check the affected route at `http://localhost:3000`.

## Checks

```sh
bun run test:content
bun run build
bun run lint
```
