# Matapp

A math quiz app for kids. React + TypeScript + Vite + Tailwind, Supabase (auth + DB), deployed to Hostinger via GitHub Actions (FTP).


## Local development

```bash
nvm use            # Node 22
# Needs pnpm >= 9.7 (it auto-switches to the version pinned in package.json).
# No pnpm yet? Run `corepack enable` once instead.
pnpm install
cp .env.example .env.local   # fill in Supabase values (later step)
pnpm dev
```

Package manager: **pnpm** (don't use npm/yarn here).

Scripts (`pnpm <script>`): `dev`, `build`, `preview`, `lint` (oxlint), `typecheck`.

## Deployment

Every push to `main` runs lint + build, then uploads `dist/` to Hostinger over FTPS.
Pull requests run lint + build only.

Required GitHub repository secrets:

| Secret | Example |
| --- | --- |
| `FTP_SERVER` | `ftp.yourdomain.com` or the server IP from hPanel |
| `FTP_USERNAME` | FTP account user from hPanel |
| `FTP_PASSWORD` | FTP account password |
| `FTP_SERVER_DIR` | `/domains/tzkvar.site/public_html/matapp/` (must end with `/`; FTP root is the Hostinger home folder) |
| `VITE_SUPABASE_URL` | added in the Supabase step |
| `VITE_SUPABASE_ANON_KEY` | added in the Supabase step |

The app is served from a subfolder: **https://tzkvar.site/matapp/**. The subpath is set in three places — keep them in sync if it ever changes:
`vite.config.ts` (`base`), `public/.htaccess` (`RewriteBase` + fallback rule). The router picks it up automatically via `import.meta.env.BASE_URL`.

`public/.htaccess` makes client-side routes (e.g. `/matapp/profile`) work on page refresh.
