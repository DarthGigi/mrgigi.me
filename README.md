# mrgigi.me

Personal site and Raindrop bookmarks browser. SvelteKit on Cloudflare Workers.

```sh
pnpm install
cp .env.example .env # RAINDROP_ACCESS_TOKEN, only needed for /bookmarks
pnpm dev
```

`pnpm check` and `pnpm lint` check the code. `pnpm build && pnpm preview` runs the production build locally. `pnpm cf deploy` deploys it.

`static/og-image.png` is the social preview picture. Export it again when the name, tagline or avatar changes.
