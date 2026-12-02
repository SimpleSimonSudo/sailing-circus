# Deploy – Cloudflare Workers (Static Assets)

Stand 2026-12-03. Cloudflare empfiehlt für neue Projekte **Workers + Static Assets** (Pages ist
Legacy). Unsere Seite ist statisch (Astro → `dist/`); später kommt ein kleines Worker-Script nur für
den Formular-Endpoint `/api/proposal` dazu. Konfiguration: `wrangler.jsonc`.

> Alle Schritte im Cloudflare-Dashboard machst du selbst – ich leite an. **Nichts an DNS/MX ändern,
> bevor wir Punkt 4 gemeinsam durchgegangen sind.**

## 1. Repository
Der Plan war GitLab → Mirror nach GitHub → Cloudflare. Cloudflare Workers Builds kann **GitLab
direkt** verbinden – der GitHub-Mirror ist also optional. Beides funktioniert gleich.

- `main` → Produktion (`sailing-circus.at`)
- jeder andere Branch → Preview-URL (`<branch>-sailing-circus.<account>.workers.dev`)

## 2. Worker anlegen (Dashboard)
1. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Import a repository**.
2. GitLab (oder GitHub) verbinden, Repo `sailing-circus` wählen.
3. Build-Einstellungen:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Non-production branch deploy command:** `npx wrangler versions upload` (erzeugt Preview-URLs)
   - Root directory: `/`
   - Environment variable: `NODE_VERSION = 22`
4. Speichern → erster Build läuft. Preview-URL prüfen.

## 3. Secrets (erst Phase 2, Formular)
Dashboard → Worker → **Settings → Variables and Secrets**:
- `RESEND_API_KEY` (Secret) – o. ä., je nach gewähltem Versanddienst
- `TURNSTILE_SECRET_KEY` (Secret), `TURNSTILE_SITE_KEY` (Variable)
- `MAIL_TO = contact@sailing-circus.at`

Lokal: `.dev.vars` (ist in `.gitignore`), Vorlage `.dev.vars.example`.

## 4. Domain `sailing-circus.at` ⚠ E-Mail!
Custom Domains für Workers setzen voraus, dass die **DNS-Zone bei Cloudflare** liegt.
Aktuell liegt die Domain vermutlich bei **All-Inkl**, ebenso die Projekt-Mails.

Sicherer Ablauf (gemeinsam, mit Freigabe):
1. Bei All-Inkl **alle DNS-Records exportieren/abfotografieren** (A, AAAA, CNAME, **MX**, **TXT/SPF**,
   **DKIM**, DMARC, Autodiscover …).
2. Cloudflare → **Add a domain** → `sailing-circus.at` (Free-Plan). Cloudflare scannt die Records →
   **mit der Liste aus 1. abgleichen**, fehlende ergänzen. MX/Mail-Records auf **DNS only** (graue
   Wolke).
3. Erst dann bei der Domain-Registrierung (All-Inkl / nic.at) die **Nameserver** auf Cloudflare umstellen.
4. Testmail senden/empfangen.
5. Worker → **Settings → Domains & Routes → Add → Custom Domain**: `sailing-circus.at` und
   `www.sailing-circus.at` (www → Redirect auf apex per Redirect Rule).

## 5. Analytics
Dashboard → **Web Analytics** → Site hinzufügen (cookielos). Bei Zone auf Cloudflare reicht
„Enable“; sonst Snippet – ich baue es dann ein.

## Lokal
```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # dist/
npx wrangler dev     # später: Worker + Assets lokal (Formular)
```
