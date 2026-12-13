# Cloudflare Pages — crm-ncc

Frontend SPA + Pages Functions in `functions/api/`, che riusano senza
modifiche gli handler Vercel in `api/` tramite
`functions/_lib/vercel-adapter.js`. Vercel resta attivo in parallelo:
gli stessi handler girano su entrambe le piattaforme.

Route migrate: `/api/health`, `/api/google/auth-url`,
`/api/google/callback`, `/api/google/status`, `/api/google/create-event`,
`/api/invoicing/create-invoice`. Tutte fetch-based (Supabase, Google
OAuth/Calendar, Fatture in Cloud); `node:crypto`/`Buffer` coperti da
`nodejs_compat` in `wrangler.toml`.

## Variabili da impostare su Cloudflare Pages (Production e Preview)

Frontend (build-time, prefisso VITE_):
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Server (secret):
- `SUPABASE_SERVICE_ROLE_KEY`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GOOGLE_REDIRECT_URI` — per Cloudflare deve essere
  `https://crm-ncc.pages.dev/api/google/callback` e va registrato anche
  nella console Google Cloud (redirect URI autorizzati); su Vercel resta
  il valore attuale.
- `GOOGLE_OAUTH_STATE_SECRET`
- `FATTURE_IN_CLOUD_TOKEN`
- `FATTURE_IN_CLOUD_COMPANY_ID`

Opzionali (hanno default o fallback nel codice):
- `SUPABASE_URL`, `SUPABASE_ANON_KEY` (fallback: le due `VITE_*` sopra)
- `GOOGLE_CALENDAR_ID` (default `primary`)
- `FATTURE_IN_CLOUD_VAT_ID`
- `INVOICING_PROVIDER` (default `fatture-in-cloud`)
- `APP_ORIGIN` / `VITE_APP_ORIGIN` (origine extra ammessa per il ritorno OAuth)

`VERCEL_URL` è automatica solo su Vercel e non serve su Cloudflare.
