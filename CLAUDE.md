# Matapp – project notes for Claude

Math quiz app for kids. Users sign up / log in, have a profile, take multiple-choice
math quizzes (4 options per question), earn points, and choose a difficulty.
Owner: Tamás (experienced developer). Claude writes the code; Tamás reviews and handles
account/dashboard steps. Guide step by step, explain what he needs to click/paste.

## Stack
- React 19 + TypeScript + Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`, theme in `src/index.css` via `@theme`)
- React Router (`react-router`, `BrowserRouter`), routes in `src/App.tsx`, shared layout in `src/components/Layout.tsx`
- Lint: **oxlint** (`.oxlintrc.json`), not ESLint
- Package manager: **pnpm** (version pinned via `packageManager` in package.json). Never use npm/yarn; never commit `package-lock.json`.
- Node 22 (`.nvmrc`)
- Planned: Supabase (auth + Postgres DB). Env vars: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (see `.env.example`; local values go in `.env.local`, gitignored).

## Commands
- `pnpm dev` → http://localhost:5173/matapp/ (note the subpath)
- `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm preview`
- Before considering work done: `pnpm lint && pnpm build` must pass.

## Hosting: served from a SUBFOLDER
Production URL: **https://tzkvar.site/matapp/** (Hostinger Single Web Hosting, Apache).
The domain root hosts a different app – don't touch it.
The `/matapp/` base path is set in:
- `vite.config.ts` → `base: '/matapp/'`
- `public/.htaccess` → `RewriteBase /matapp/` + SPA fallback to `/matapp/index.html`
- Router uses `basename={import.meta.env.BASE_URL}` (automatic)
Use `import.meta.env.BASE_URL` for any absolute app URL (e.g. Supabase auth redirect URLs must include `/matapp/`).

## CI/CD (`.github/workflows/ci-deploy.yml`)
- PRs to main: install, lint, build.
- Push to main: same, then deploy `dist/` via FTPS (SamKirkland/FTP-Deploy-Action) to Hostinger.
- Hostinger FTPS sometimes resets the connection (ECONNRESET) → the workflow has an automatic retry step and 120s timeout. Fallback if it keeps failing: `protocol: ftp`.
- Repo secrets: `FTP_SERVER` (FTP IP), `FTP_USERNAME`, `FTP_PASSWORD`,
  `FTP_SERVER_DIR` = `/domains/tzkvar.site/public_html/matapp/` (FTP root is the Hostinger home dir, not public_html),
  later `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (already wired into the build step).

## Git / GitHub
- Repo: `git@github.com:viskytamas/matapp.git` (personal account `viskytamas`), branch `main`.
- This Mac also has a WORK GitHub account. Personal identity is applied only under `~/Sajat/` via
  `includeIf "gitdir:~/Sajat/"` in `~/.gitconfig` → `~/.gitconfig-personal`, which sets the personal
  name/email and `core.sshCommand = ssh -F /dev/null -i ~/.ssh/id_ed25519_personal -o IdentitiesOnly=yes`.
- Never change global git config, `~/.ssh/config`, or the work key (`~/.ssh/id_ed25519`).
- `gh` CLI is intentionally not used (its active account is global and would affect work).
- Commit messages: short imperative summary line.

## Current status
Done: scaffold, Tailwind, router + layout + Home/404 pages, pnpm, subfolder deploy, CI/CD green, site live,
Supabase project + profiles migration + username auth UI.

## Supabase
- Project `matapp`, ref `vwokfvhlujzcyfztfphp`, region eu-central-1 (Frankfurt), org "Visky Tamas Org".
  The org also has `TzTravel` (another app) – never touch it.
- Supabase MCP server configured in `.mcp.json` (project scope).
- Migrations live in `supabase/migrations/`; apply via MCP `apply_migration`, then regenerate `src/lib/database.types.ts`.
- Auth = **username + password**. Auth email is synthetic `<username>@matapp.tzkvar.site` (`src/lib/username.ts`);
  "Confirm email" must be OFF in Supabase Auth settings. Username is immutable.
- `profiles`: username, display_name, avatar (emoji), recovery_email (optional parent email), total_points.
  RLS: own row only; clients may update only display_name/avatar/recovery_email (column grants). Points are server-only.
- Auth code: `src/auth/` (AuthProvider + useAuth), `RequireAuth` route guard, Login/Signup/Profile pages.
- TODO: password reset via recovery_email (needs custom SMTP + Edge Function – Supabase's built-in mailer
  only sends to team members and can't target the synthetic address).

## Later features (planned)
- Quizzes: 4-option multiple choice; difficulty selection (proposed: operation type + level easy/medium/hard).
- Questions likely generated in code for arithmetic (maybe a DB bank later).
- Points: score server-side (Supabase RPC / Postgres function + RLS) so the client can't fake points.
- Kid-friendly UI (Nunito font, brand blue + sun yellow already in theme).
