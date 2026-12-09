# website

The official website of Thanal MEC.

## Structure

```
website/
├── web/       # Public site — Vite + React + TypeScript + Tailwind
└── studio/    # Sanity Studio — the CMS used to manage site content
```

Both apps are independent: each has its own `package.json` and lockfile, and commands run from inside the app folder. There is no root `package.json`.

## Getting started

Public site:

```bash
cd web
npm install
npm run dev
```

Content Studio:

```bash
cd studio
npm install
npm run dev
```

Content is authored in the Studio and consumed by the site from the `thanal` dataset (project `jnfoaz0g`).

## Deployment

- `web/` builds to static assets with `npm run build` and is hosted on a static host/CDN.
- `studio/` is deployed separately with `npm run deploy` from `studio/`.
