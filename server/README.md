# Condolences API

## Deploy (about four steps)
1. In the Neon SQL editor, run `schema.sql`.
2. In Vercel, add a second project from this repo with Root Directory `server`. Set `DATABASE_URL` (pooled), `ALLOWED_ORIGINS` and `IP_HASH_SECRET`. Put it in the same region as the database.
3. In the site project, set `NEXT_PUBLIC_API_URL` to the API's URL (no trailing slash), then redeploy. Do this after the API is live.
4. Post a test message, then load page 1 twice and look for `x-vercel-cache: HIT`.

## Local
`cp .env.example .env`, fill it in, `pnpm install`, `pnpm dev`. Set `NEXT_PUBLIC_API_URL=http://localhost:4000` in the site's `.env.local`.

## Moderation
    update condolences set hidden = true where id = 123;
It drops from the page in under a minute.
