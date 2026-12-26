# Changelog

## 0.4.0

- Template targets `@based-cms/client` 0.4.0 and Next.js 16; requires Node >= 20.
- Template: `blog_post` example section with `slug`, `richText` and `publishable`.
- Template: env var names use underscores (`BASED_CMS_SLUG`, `BASED_CMS_KEY`).
- Template: setup-required page renders when the env isn't configured (or the key is invalid) instead of crashing.
- Template: sections are registered once per server boot via `instrumentation.ts`.
- Template: server-rendered hero (`getCMS()` + `getSection`) plus a realtime `useSection` client component; scaffolded project README; `.env.example` comments on their own lines; `tsconfig.json` includes Next 16 generated types; `pnpm-workspace.yaml` uses the pnpm 10+/11 `allowBuilds` syntax.
- CLI: `--key` is validated (`bcms_test-…` / `bcms_live-…`); `--local` warns when the client checkout isn't built; Node < 20 exits with a clear message; a failed scaffold removes the directory it created; errors print `err.message` (stack with `DEBUG`).
- Test guards the `@based-cms/client` pin in the template against the CLI version.

## 0.2.0

- Initial public release: interactive and non-interactive scaffolding of the Next.js template.
