# Argus website

The project site for the Argus chess engine, served at https://argus.aitaneuh.com.
Vue 3, Vite and Tailwind, built to static files and served by nginx.

## Develop

```sh
npm install
npm run dev          # http://localhost:5180
```

Set `VITE_DELTA_URL` to point the Play links and the live results at another Delta
(for example `VITE_DELTA_URL=http://localhost:3000 npm run dev`).

## Where the content comes from

- `src/data/releases.json`: tags, dates and download files, fetched from the GitHub
  releases by `npm run releases` (and at every `npm run build`; the saved copy is kept
  when GitHub cannot be reached, use `npm run build:offline` to skip it).
- `src/data/versions.ts`: what each version brought and its STS rating. Add an entry
  here when releasing a new version.
- Results against people: Delta's `GET /api/argus/stats`, read in the browser. Delta
  must list this site in `ARGUS_SITE_ORIGINS` (it does by default for
  https://argus.aitaneuh.com).

## Deploy

`docker compose up -d --build` from this folder, or a Portainer stack pointing at it.
The site listens on port `PORT` (default 8090); route argus.aitaneuh.com to it from the reverse proxy.
The build argument `DELTA_URL` (default https://delta.aitaneuh.com) sets where Delta is.
