# CareGlide Website

The CareGlide marketing website: a standalone Next.js app in its own repository. It follows the
same structure, naming conventions and tooling as the CareGlide dashboards, without the parts a
public website doesn't need (sign-in, Redux, the API layer).

| Local URL             | Build output |
| --------------------- | ------------ |
| http://localhost:3003 | `.next/`     |

> **Status:** the project structure and tooling are in place. The pages are built from the Figma
> design next; the home page is a placeholder until then.

---

## 1. Set up with Claude Code (fastest)

Clone the repo, open the folder in Claude Code and send:

```
Set up this project for me and start the website.
```

Claude reads [CLAUDE.md](CLAUDE.md) and [AGENTS.md](AGENTS.md). They tell it to check your Node
version, install pnpm and the dependencies, verify the build and start the app.

## 2. Set up by hand

**You need:**

- **Node.js 20.9 or newer.** Node 24 (in `.nvmrc`) is recommended: run `nvm use` if you have nvm.
- **pnpm.** This repo uses pnpm only (no npm or yarn).

```bash
git clone <this repository's URL>
cd <the cloned folder>
git checkout dev          # day-to-day work happens on dev (see Branches)

corepack enable           # gives you the pnpm version pinned in package.json
pnpm install              # installs the dependencies
pnpm dev                  # starts the website on http://localhost:3003
```

If `corepack enable` isn't available, install pnpm with `npm install -g pnpm`.

No env setup is needed: the development values are committed (see below).

---

## 3. Environments and branches

There are three environments. Each has a long-lived branch and an env file.

| Environment | Branch    | Env file           | Built with                                   |
| ----------- | --------- | ------------------ | -------------------------------------------- |
| development | `dev`     | `.env.development` | `pnpm dev` locally, `pnpm build:development` |
| staging     | `staging` | `.env.staging`     | `pnpm build:staging`                         |
| production  | `main`    | `.env.production`  | `pnpm build` or `pnpm build:production`      |

**Branch flow:** create `feature/<name>` (or `fix/<name>`) from `dev` → open a PR into `dev` →
when ready for testing, PR `dev` into `staging` → when approved, PR `staging` into `main`.

**Env files:**

- `.env.development`, `.env.staging` and `.env.production` are **committed** and hold public values
  only. Everything starting with `NEXT_PUBLIC_` ends up in the browser, so it's never secret.
- **Never put secrets in these files.** Server-only secrets go in GitHub environment secrets
  (Settings → Environments) or in your hosting provider.
- To override a value on your machine only, create `.env.local` (git-ignored). `.env.example`
  shows the format.
- Env vars are read in one place: `config/env.ts`, which validates them and fails fast if one is missing.

| Variable               | Used for                                                     | Values                                                                               |
| ---------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the website, no trailing slash (SEO, previews) | `https://dev.careglide.ai` · `https://staging.careglide.ai` · `https://careglide.ai` |
| `NEXT_PUBLIC_APP_ENV`  | Which environment the build is for                           | `development` · `staging` · `production`                                             |

> **TODO:** the `NEXT_PUBLIC_SITE_URL` values are placeholders. Replace them with the real domains
> once the website is hosted, or link previews will point at the wrong address.

When you add a variable, add it to **every** `.env.<environment>` file and `.env.example`, to
`config/env.ts`, and to this table.

---

## 4. CI/CD (GitHub Actions)

| Workflow                               | Runs on                                        | Does                                                          |
| -------------------------------------- | ---------------------------------------------- | ------------------------------------------------------------- |
| [CI](.github/workflows/ci.yml)         | Every PR, and pushes to `dev`/`staging`/`main` | Format check, lint, typecheck and build                       |
| [Deploy](.github/workflows/deploy.yml) | Pushes to `dev`/`staging`/`main`               | Builds the app with that branch's env file, uploads the build |
| [Dependabot](.github/dependabot.yml)   | Weekly                                         | Opens dependency update PRs against `dev`                     |

- Run the same checks locally before pushing: `pnpm check`.
- **Deploy step:** the Deploy workflow builds and uploads the app (`.next/`), but the actual
  upload to a server is a placeholder. Add your hosting provider's step at the `TODO` in
  `deploy.yml`. Store its credentials as secrets on the matching GitHub environment
  (`development`, `staging`, `production`).
- **Branch protection:** in GitHub → Settings → Branches, protect `main` and `staging` (require a
  PR and a passing **CI** check before merging). GitHub only allows this on public repositories or
  on a paid plan.

---

## 5. Everyday commands

| What                      | Command                                                                   |
| ------------------------- | ------------------------------------------------------------------------- |
| Run the website           | `pnpm dev`                                                                |
| Everything CI checks      | `pnpm check`                                                              |
| Format code               | `pnpm format` (check only: `pnpm format:check`)                           |
| Lint / typecheck          | `pnpm lint` · `pnpm typecheck`                                            |
| Build (production)        | `pnpm build`                                                              |
| Build for an environment  | `pnpm build:development` · `pnpm build:staging` · `pnpm build:production` |
| Add a package             | `pnpm add date-fns`                                                       |
| Add a dev package         | `pnpm add -D @types/foo`                                                  |
| Add a shadcn/ui component | `pnpm dlx shadcn@latest add button`                                       |
| Update dependencies       | `pnpm up --latest`, then `pnpm check`                                     |

Lint fails on any warning (`--max-warnings=0`).

---

## 6. How the repo is organised

```
├── app/
│   ├── layout.tsx            fonts, SEO metadata
│   ├── (site)/               the public pages; layout.tsx wraps them in the header and footer
│   ├── error.tsx  not-found.tsx
│   ├── opengraph-image.tsx  robots.ts  sitemap.ts  manifest.ts  icon.svg
│   └── globals.css           Tailwind v4 theme: colours and fonts from Figma
├── components/
│   ├── <feature>/            one folder per page or section (home/, pricing/, ...)
│   ├── shared/               pieces used across pages (Navbar, Footer, SectionHeading, ...)
│   ├── icons/                custom SVG icons as components
│   └── ui/                   shadcn/ui components only
├── layouts/                  SiteLayout (header + footer around a page)
├── config/
│   ├── env.ts                validated env vars (the only place that reads process.env)
│   └── website.config.ts     APP_NAME, APP_DESCRIPTION, NAV_ITEMS, SITEMAP_PATHS
├── constants/                content that drives sections (features, FAQs, footer links)
├── hooks/                    custom React hooks (useX.ts)
├── lib/                      utils.ts with cn(), other helpers
├── types/                    index.ts re-exports; common.types.ts, <feature>.types.ts
├── public/                   fonts/ and images/ (never code)
├── .env.development  .env.staging  .env.production  .env.example
├── .github/                  CI, deploy, Dependabot, PR template
└── pnpm-workspace.yaml       pnpm settings only (allowed build scripts); this is not a workspace
```

### SEO and link previews

Search and sharing metadata is set once, for the whole site:

| File                      | Produces                                                                    |
| ------------------------- | --------------------------------------------------------------------------- |
| `app/layout.tsx`          | Title template, description, Open Graph and Twitter tags, `robots` meta tag |
| `app/opengraph-image.tsx` | `/opengraph-image`: the 1200×630 preview image shown when a link is shared  |
| `app/robots.ts`           | `/robots.txt`                                                               |
| `app/sitemap.ts`          | `/sitemap.xml`, from `SITEMAP_PATHS`                                        |
| `app/manifest.ts`         | `/manifest.webmanifest`                                                     |
| `app/icon.svg`            | The browser tab icon                                                        |

- The name and description come from `APP_NAME` and `APP_DESCRIPTION` in
  `config/website.config.ts`; absolute URLs come from `NEXT_PUBLIC_SITE_URL`.
- **Only production is indexed.** Development and staging builds send `noindex` and a `robots.txt`
  that disallows everything.
- Every new page: give it its own `export const metadata = { title, description }` and add its
  path to `SITEMAP_PATHS`.

---

## 7. Tech stack

| Area       | Library                                                                                            |
| ---------- | -------------------------------------------------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack), React 19                                                       |
| Language   | TypeScript 6.0 (held at 6.0: the lint tooling doesn't support TS 7 yet)                            |
| Styling    | Tailwind CSS v4 (no `tailwind.config`; theme lives in `app/globals.css` under `@theme`)            |
| Components | shadcn/ui (`class-variance-authority`, `clsx`, `tailwind-merge`, `tw-animate-css`), `lucide-react` |
| Quality    | ESLint 9 + `eslint-config-next` (held at 9 for the same reason), Prettier + Tailwind class sorting |
| Tooling    | pnpm, GitHub Actions, Dependabot                                                                   |

**Next.js 16 note:** this is newer than most tutorials and AI training data, and some APIs and
file conventions changed. When in doubt, check the docs bundled in `node_modules/next/dist/docs/`.

---

## 8. Conventions

### Routes: `app/`

- Public pages live in the `app/(site)/` route group, which has its own `layout.tsx`.
- Route folders are **kebab-case**: `about-us/`, `for-agencies/`, `privacy-policy/`.
- Keep `page.tsx` thin: it sets `metadata` and composes sections. The UI lives in
  `components/<feature>/`.

### Components: `components/`

- **PascalCase `.tsx`**, one component per file: `HeroSection.tsx`, `FeatureCard.tsx`.
- One folder per page or section, named after its route: `home/`, `pricing/`, `contact/`.
- Site-wide pieces (`Navbar`, `Footer`, `SectionHeading`, `CtaButton`) go in `components/shared/`.
- `components/ui/` holds **shadcn/ui components only**, lowercase kebab-case (`button.tsx`).
  Don't put custom components there.
- Custom SVG icons go in `components/icons/`. **Never put code in `public/`.**
- Name by role, using a suffix:

  | Suffix     | Examples                         |
  | ---------- | -------------------------------- |
  | `…Section` | `HeroSection`, `FeaturesSection` |
  | `…Card`    | `FeatureCard`, `TestimonialCard` |
  | `…Form`    | `ContactForm`, `WaitlistForm`    |
  | `…Modal`   | `VideoModal`                     |
  | `…Badge`   | `StatusBadge`                    |

### Everything else

| Folder       | Convention                                                                                  |
| ------------ | ------------------------------------------------------------------------------------------- |
| `layouts/`   | `SiteLayout.tsx` (PascalCase, ending in `Layout`)                                           |
| `config/`    | `env.ts`, `website.config.ts`. Read env vars only in `env.ts`.                              |
| `lib/`       | `utils.ts`, then `<topic>.ts` helpers (camelCase functions)                                 |
| `hooks/`     | `useScrollPosition.ts` (camelCase, starting with `use`)                                     |
| `types/`     | `index.ts` re-exports; `common.types.ts`, then `<feature>.types.ts`. PascalCase type names. |
| `constants/` | `index.ts`, then `<feature>.ts`; `UPPER_SNAKE_CASE` names (`HOME_FEATURES`, `FOOTER_LINKS`) |

Empty folders contain a `.gitkeep` so git keeps them. Delete it once the folder has real files.

### Avoid

- Typos and odd names in file names. Check spelling.
- `.tsx` for files with no JSX.
- `console.log` left in code.
- A `tailwind.config.ts` or `tailwindcss-animate`. Tailwind v4 doesn't use them.
- React components in `public/`.
- Hard-coded colours or font sizes that Figma defines as a style: add a token to `globals.css`.

---

## 9. Troubleshooting

| Problem                                   | Fix                                                                                                    |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `Missing env var NEXT_PUBLIC_SITE_URL`    | The `.env.development` / `.env.<env>` file is missing. Restore it from git.                            |
| `Ignored build scripts: …` during install | Add the package under `allowBuilds:` in `pnpm-workspace.yaml`, then `pnpm install`.                    |
| CI fails on **Format**                    | Run `pnpm format` and commit the result.                                                               |
| CI fails on **Lint** with only warnings   | Lint allows no warnings. Fix them, or prefix intentionally unused variables with `_`.                  |
| `typescript-eslint does not support TS 7` | Keep `typescript` at `~6.0.x` and `eslint` at `^9` until `eslint-config-next` supports newer versions. |
| Port already in use                       | Something else is on port 3003. Stop it, or change `-p` in `package.json`.                             |
