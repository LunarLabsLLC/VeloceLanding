# VeloceLanding — Veloce marketing site

Public marketing/landing site for Veloce (a self-hostable Vercel/Railway alternative): home, features, pricing, careers, contact, legal, changelog, brand. Next.js **Pages Router**. This is the only public repo of the three.

**Sibling repos** (one of three, under `Veloce/`): `sprout` (Go API) and `VeloceDash` (logged-in dashboard, App Router). This site does **not** call `sprout` — it's a standalone marketing app whose only backend integration is Better Stack (status) and a careers form.

## Stack

Next 15 (**Pages Router**, `--turbo`) · React 18 · HeroUI v2 (**individual `@heroui/*` packages**, not the meta package) · `@headlessui/react` · Tailwind 3 · framer-motion · next-themes · `better-auth` + `nodemailer` (deps present) · **bun** as the package manager.

## Layout

- `pages/` — routes (Pages Router, not `app/`). `index`, `about`, `careers`, `contact`, `pricing`, `changelog`, `brand`, `privacy`, `terms`, `features/{index,databases,networking}`, and `403/404/500` error pages.
- `pages/api/` — `status.ts` + `hello.ts` (health), `submit-application.ts` (careers form handler).
- `pages/_app.tsx`, `pages/_document.tsx` — app shell / document.
- `layouts/default.tsx` — page wrapper; `layouts/head.tsx` — SEO/meta.
- `lib/betterstack.ts` + `hooks/useStatus.ts` — Better Stack status feed (rendered in the footer).
- `components/ui/*` — decorative visuals (particle network, background-paths, floating-icons, feature-card). `animated-logo`, `navbar`, `footer`, `icons`.
- `config/site.ts` — nav + links; `config/fonts.ts` — typography.

## Commands

Uses **bun**, not npm:

```bash
bun install
bun run dev     # next dev --turbo
bun run build   # next build
bun run lint    # eslint --fix over .ts/.tsx
```

## Conventions

- **Pages Router** — new pages are files under `pages/`, data fetching via `getStaticProps`/`getServerSideProps`, no `app/` server components. Do not port App-Router patterns from `VeloceDash` here.
- **Import alias `@/*` maps to the repo root** (see `tsconfig.json`), e.g. `@/components/navbar`, `@/config/site`.
- HeroUI is imported from **per-component packages** (`@heroui/button`, `@heroui/navbar`, …). Add the specific package rather than reaching for `@heroui/react`.
- Env goes in `.env.local` (per README): `BETTER_STACK_API_KEY`, `BETTER_STACK_STATUS_PAGE_ID`.

## Gotchas

- **README is stale on versions:** it says "Next.js 14" but `package.json` pins Next **15**; it documents a pnpm hoist workaround but the actual workflow is **bun**.
- **`better-auth` and `nodemailer` are dependencies** but this is a marketing site — confirm what actually uses them before assuming a full auth flow lives here (`submit-application.ts` is the likely `nodemailer` consumer). App user auth lives in `sprout` + `VeloceDash`, not here.
- Status UI depends on Better Stack env keys; without them the footer status will fail to load — that's config, not a bug.
- `tsconfig.json` `include` still lists `pages/changelog.tsx-old` — a leftover; ignore it.
