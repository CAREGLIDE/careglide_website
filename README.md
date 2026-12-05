# CareGlide Website

The CareGlide marketing website: a standalone Next.js app in its own repository. It follows the
same structure, naming conventions and tooling as the CareGlide dashboards, without the parts a
public website doesn't need (sign-in, Redux, the API layer).

| Local URL             | Build output |
| --------------------- | ------------ |
| http://localhost:3003 | `.next/`     |

Pages: Home (`/`), About (`/about`), Platform (`/platform`), Careers (`/careers`) and Contact
(`/contact`), built from the Figma file "CareGlide-app" (website "Design 5"), each with its desktop
(1440) and mobile (393) design.

Terms and privacy (`/legal/privacy`, `/legal/terms`) is one page with a switcher: each document
has its own address so it can be shared, and `/legal`, `/privacy` and `/terms` redirect to it
(the mobile app links to `/privacy` and `/terms`). It has no Figma frame; it follows the site's
type, colours and motion.

> **Before launch:** add the social links in `config/website.config.ts` (`SOCIAL_LINKS`; until
> then they show as plain text), have the terms and privacy text in `constants/legal.ts` approved,
> connect the contact form (`lib/contact.ts`; for now it opens the visitor's email app addressed
> to `CONTACT.email`), and review the copy marked `TODO` in `constants/`.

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
- **Deploy step:** the Deploy workflow builds and uploads the app (`.next/`) as a check; the
  site itself is hosted on Vercel (see [Hosting](#hosting-vercel) below), which deploys on its
  own when a branch is pushed.
- **Branch protection:** in GitHub → Settings → Branches, protect `main` and `staging` (require a
  PR and a passing **CI** check before merging). GitHub only allows this on public repositories or
  on a paid plan.

### Hosting (Vercel)

The site is set up for [Vercel](https://vercel.com): `vercel.json` tells it to install and build
with pnpm, and Vercel recognises Next.js on its own. Every page is prerendered, so there is no
server to size or keep awake.

**First deploy**

1. On vercel.com: **Add New → Project**, import `CAREGLIDE/careglide_website`. Leave the
   framework (Next.js), root directory and build settings as detected.
2. **Environment variables** (Settings → Environment Variables). None are required for the
   first deploy. Set these once the address is known:

   | Variable               | Production                                    | Preview                              |
   | ---------------------- | --------------------------------------------- | ------------------------------------ |
   | `NEXT_PUBLIC_SITE_URL` | the live address, e.g. `https://careglide.ai` | don't add it                         |
   | `NEXT_PUBLIC_APP_ENV`  | `production` (the default)                    | `staging`, so previews say `noindex` |
   - A variable set on Vercel **overrides** the committed `.env.production`, even when its value
     is blank. Don't add `NEXT_PUBLIC_SITE_URL` with an empty value: remove it instead.
   - When `NEXT_PUBLIC_SITE_URL` is missing or blank, the build uses the project's Vercel
     address (`next.config.ts`).
   - `NEXT_PUBLIC_*` values are read at build time: redeploy after changing one.

3. **Deploy.** `main` becomes the production site; every other branch and pull request gets its
   own preview address.
4. **Domain** (Settings → Domains): add the real domain, then set `NEXT_PUBLIC_SITE_URL` to it
   and redeploy, so link previews and the sitemap use the right address.

**If the install step fails on the pnpm version**, add the environment variable
`ENABLE_EXPERIMENTAL_COREPACK=1`: it makes Vercel use the pnpm version pinned in `package.json`.

`pnpm start` still works for any Node host: it listens on `$PORT` (3003 if unset) on all
interfaces.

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

### Sizing: Figma pixels everywhere

Class names use the numbers from Figma, and the page scales like the design:

- Spacing utilities are in design pixels: `px-60` is 60px, `w-416` is 416px, `gap-14` is 14px.
- `fs-48` sets a 48px font size and `r-20` a 20px radius (custom utilities in `app/globals.css`).
- Letter spacing is written in `em`: Figma's tracking divided by the font size
  (`-2.4px` on 48px text is `tracking-[-0.05em]`).
- These are all `rem` underneath, and the root font size follows the viewport: below 393px the
  mobile design scales down, and from 1024px to 1440px the desktop design scales down. Above
  1440px the content stays 1440px wide and centred.
- Write the mobile value first and the desktop value with `lg:` (`fs-32 lg:fs-48`).

### Motion

| Piece                                 | Use it for                                                                   |
| ------------------------------------- | ---------------------------------------------------------------------------- |
| `components/shared/ScrollEffects.tsx` | Mounted once in `SiteLayout`: Lenis smooth scrolling and the reveal observer |
| `data-reveal` attribute               | Any block that should rise in when scrolled to. Stagger with `revealDelay()` |
| `components/shared/RevealText.tsx`    | Headings and paragraphs that rise in line by line (GSAP SplitText)           |
| `components/shared/Photo.tsx`         | Every photo: wipe-open reveal and scroll parallax                            |
| `components/shared/Parallax.tsx`      | Anything else that should drift while scrolling                              |
| `animate-rise-in`, `animate-fade-up`  | Entrances that play on page load (heroes). Delay with `enterDelay()`         |

Reveals are plain CSS (`app/globals.css`), GSAP drives the scroll-linked parts, and everything is
switched off for visitors who ask their system for reduced motion. Pages stay server components:
only the small pieces above run in the browser.

### Photos and video

Photos live in `public/images/photos` and are listed once in `constants/photos.ts`. They are stock
photos from [Unsplash](https://unsplash.com/license) standing in for the grey placeholders in the
design. Replace them with CareGlide's own photography when it exists, and confirm each licence
before launch:

| File                         | Unsplash photo | Photographer        |
| ---------------------------- | -------------- | ------------------- |
| `nurse-portrait.jpg`         | `Z0MkM1a4wfg`  | Tuto Patiño Alvarez |
| `patient-at-home.jpg`        | `K8yXdp7kAco`  | Tim Myrzakhan       |
| `nurse-with-patient.jpg`     | `3zClMxRfvKg`  | Rodrigo Rodrigues   |
| `care-team.jpg`              | `eQ_1zrZx8S0`  | Andrew Rivera       |
| `home-visit.jpg`             | `qW3DLnehg9w`  | Age Cymru           |
| `reading-at-table.jpg`       | `J0benOYAPbw`  | Mufid Majnun        |
| `clinicians-tablet.jpg`      | `DbCfSrTnflA`  | Nappy               |
| `team-collaborating.jpg`     | `NK2PfIZOQkA`  | Vitaly Gariev       |
| `team-at-table.jpg`          | `g1Kr4Ozfoac`  | Brooke Cagle        |
| `video-call.jpg`             | `DHrmBvaey5g`  | Vitaly Gariev       |
| `blood-pressure-monitor.jpg` | `i1iqQRLULlg`  | Mockup Graphics     |
| `doctor-writing.jpg`         | `8WYkI3cEZm8`  | Vitaly Gariev       |
| `team-clinical.jpg`          | `AZq99Wqunjs`  | Eros Reyes Cabrera  |
| `team-product.jpg`           | `Of_m3hMsoAA`  | Jud Mackrill        |
| `team-care.jpg`              | `2obyM4zYt3Y`  | Age Cymru           |

The home hero is a video (`public/videos`, listed in `constants/videos.ts`), made from the clip
the team supplied, kept as `media-source/doctor_video.mp4` (the source only: it is not served).
It is encoded without sound for desktop (1204×720, black side bars cropped off, 2.4 MB) and
phones (540×958, cropped to the doctor on the left as in the mobile design, 1.1 MB). The scroll
moves it frame by frame, so it has a keyframe every 4 frames (`-g 4`): without that, seeking
stutters. To re-encode a new clip:

```bash
ffmpeg -i media-source/doctor_video.mp4 -an -vf "crop=1204:720:38:0,fps=24" -c:v libx264 \
  -preset slow -crf 24 -g 4 -keyint_min 4 -sc_threshold 0 -bf 0 -pix_fmt yuv420p \
  -movflags +faststart public/videos/hero-home.mp4
# phone: -vf "crop=406:720:330:0,scale=540:958,fps=24" -crf 25 → hero-home-mobile.mp4
# posters: ffmpeg -i public/videos/hero-home.mp4 -frames:v 1 -q:v 3 hero-home-poster.jpg
```

The app previews inside the platform cards are drawn in code (`DashboardMock`, `PhoneMock`) from
the sample data in `constants/platform.ts`.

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
| Motion     | Lenis (smooth scrolling), GSAP (ScrollTrigger, SplitText), CSS transitions                         |
| Hosting    | Vercel                                                                                             |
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
