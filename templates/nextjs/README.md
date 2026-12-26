# {{PROJECTNAME}}

A Next.js 16 app prewired for [Based CMS](https://based-cms.dev), scaffolded
with `@based-cms/get-started`.

## Run it

```bash
npm run dev      # or: pnpm dev / yarn dev
```

Until the env is configured the app shows a setup page instead of crashing.

## Environment variables

Copy `.env.example` to `.env.local` and fill in both values from the CMS
dashboard under **Project Settings**:

| Variable | Description |
| --- | --- |
| `BASED_CMS_SLUG` | Project slug |
| `BASED_CMS_KEY` | `bcms_test-...` (test content) or `bcms_live-...` (production content) |

Restart the dev server after changing them.

## How it fits together

- `lib/sections.ts` — section definitions (`defineCMSSection` + `z`). Edit
  these to describe your content; the CMS editor is generated from them.
- `instrumentation.ts` — Next.js runs `register()` once per server boot; it
  calls `cms.registerSections([...])` so the dashboard always has the latest
  definitions. Add new sections to that list.
- `lib/cms.ts` — `getCMS()` returns a lazily-created server client, or `null`
  when the env isn't set (or the key is malformed).
- `app/page.tsx` — server component: `cms.getSection(heroSection)` renders the
  hero on the server.
- `components/live-team.tsx` — client component: `useSection(teamSection)`
  subscribes to the CMS, so edits show up in the browser without a reload.
- `app/layout.tsx` — wraps the app in `CMSProvider` (needed by `useSection`)
  or renders `components/setup-required.tsx` when the env is missing.

## pnpm users

pnpm 10+ refuses to run dependency build scripts unless approved, and only
reads that approval from `pnpm-workspace.yaml` — so the template ships one
that allows `esbuild` (via convex) and `sharp` (via next). npm and yarn
ignore the file; delete it if you don't use pnpm. If a new dependency trips
`ERR_PNPM_IGNORED_BUILDS`, run `pnpm approve-builds`.

## Learn more

- `@based-cms/client` README: https://github.com/based-cms/client
- Next.js docs: https://nextjs.org/docs
