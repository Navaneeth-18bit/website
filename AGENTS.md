# AGENTS.md

## Layout

- Official website of Thanal MEC. Two independent apps live at the repo root:
  - `web/` — public-facing site (Vite, React 18, TypeScript, Tailwind CSS). This is the app that gets hosted.
  - `studio/` — Sanity Studio v6 (React 19, TypeScript), the CMS editors use to manage site content. Not the public site.
- Run npm/Sanity commands inside the relevant app folder — the repo root has no `package.json`.
- `studio/sanity.config.ts` wires the Studio (project ID `jnfoaz0g`, dataset `thanal`, `structureTool()` + `visionTool()`); `studio/sanity.cli.ts` repeats the project ID/dataset for the CLI. Keep both in sync.
- Schemas live in `studio/schemaTypes/` (`documents/` for document types, `objects/` for reusable objects) and must be added to the `schemaTypes` array in `studio/schemaTypes/index.ts` (currently empty).
- `web/src/` currently holds the site as a single `App.tsx` plus `main.tsx` and `index.css`. Intended split as work continues: `components/` (chrome), `sections/` (page sections), `lib/` (helpers such as the Sanity client), and `data/` (static fallback content until CMS wiring lands).
- No test runner or CI. Studio deploys are manual; pushing does not deploy.

## Commands

### `web/` (public site)

- Install: `npm install` (npm; `package-lock.json` present)
- Dev: `npm run dev`
- Build: `npm run build`
- Preview build: `npm run preview`
- Typecheck: `npm run typecheck` (or `npx tsc --noEmit -p tsconfig.app.json`)
- Lint: `npm run lint` (or `npx eslint .`)

### `studio/` (Sanity CMS)

- Install: `npm install` (npm; `package-lock.json` present)
- Dev: `npm run dev`
- Build: `npm run build`
- Typecheck: `npx tsc --noEmit`
- Lint: `npx eslint .`
- Format: Prettier config is inline in `studio/package.json` (`semi: false`, `singleQuote: true`, `bracketSpacing: false`, `printWidth: 100`); use `npx prettier --check <files>` / `--write`, not on generated `.sanity/`.
- Deploy: `npm run deploy`; `npm run deploy-graphql` for the GraphQL schema.

## Gotchas

- Each app has its own `node_modules/`; `dist/` build output and the generated `.sanity/` folder are gitignored — never edit or commit them.
- There is a single root `.gitignore` covering both apps; the per-app `.gitignore` files were removed.
- The `web/` design originated from a Bolt.new export; `.bolt/` scaffolding is gone and should not be reintroduced.
- Default branch is `main`; remote is `github.com/thanal-mec/website`; root is MIT-licensed.
