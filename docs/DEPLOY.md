# Deploy – Schritt für Schritt (Cloudflare Workers + Static Assets)

Stand 2026-12-03. Die Seite ist statisch (Astro → `dist/`); ein kleiner Worker (`worker/index.ts`)
läuft nur für das Formular (`/api/proposal`) und die Ticket-Personalisierung (`/partner?for=…`).
Konfiguration: `wrangler.jsonc`.

Reihenfolge: **A → B → C** bringt die Seite auf eine `*.workers.dev`-Adresse (ohne Risiko).
**D** (Domain) erst, wenn A–C laufen – dort hängt die E-Mail dran.

---

## A. Worker aus dem Git-Repo anlegen (≈ 10 min)

1. https://dash.cloudflare.com → (Konto anlegen/einloggen) → links **Compute (Workers)** →
   **Workers & Pages** → **Create** → Tab **Workers** → **Import a repository**.
2. **GitLab** verbinden (Cloudflare kann GitLab direkt – ein GitHub-Mirror ist nicht nötig) →
   Repo `SimppleSimon/sailing-circus` wählen.
3. Einstellungen:
   | Feld | Wert |
   |---|---|
   | Project name | `sailing-circus` (muss zu `name` in `wrangler.jsonc` passen) |
   | Production branch | `main` |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` |
   | Non-production branch deploy command | `npx wrangler versions upload` |
   | Root directory | `/` (leer lassen) |
4. **Save and Deploy**. Erster Build dauert ~2–3 min. Danach ist die Seite unter
   `https://sailing-circus.<dein-subdomain>.workers.dev` erreichbar.
5. Prüfen: Startseite, `/partner`, `/partner?for=test-charter` (zeigt „Test Charter GmbH“), `/impressum`.
   Das Formular meldet bis Schritt C einen Fehler mit Mail-Link – das ist erwartet.

> Node-Version kommt aus `.node-version` (22). Branches ≠ `main` bekommen eigene Preview-URLs.

## B. Spam-Schutz: Turnstile (≈ 5 min, kostenlos)

1. Dashboard → **Turnstile** → **Add widget**.
   - Widget name: `sailing-circus`
   - Hostnames: `sailing-circus.at`, `www.sailing-circus.at` und die `workers.dev`-Adresse aus A
   - Widget mode: **Managed**
2. Du bekommst **Site Key** (öffentlich) und **Secret Key** (geheim).
3. Worker `sailing-circus` → **Settings**:
   - **Build → Variables and secrets** → Add: `PUBLIC_TURNSTILE_SITE_KEY` = *Site Key*
     (Build-Variable, weil der Key beim Bauen in die Seite geschrieben wird)
   - **Variables and Secrets** (Runtime) → Add → Type **Secret**: `TURNSTILE_SECRET_KEY` = *Secret Key*
4. **Deployments** → neuen Build auslösen (*Retry/Redeploy* oder einen Commit pushen).

## C. Mailversand: Resend (≈ 15 min, Free-Tier 3.000 Mails/Monat)

1. https://resend.com → Konto anlegen → **Domains** → **Add Domain** → `sailing-circus.at`,
   Region **EU (Frankfurt)**.
2. Resend zeigt DNS-Einträge (TXT für DKIM/SPF und ein MX auf der **Subdomain** `send.`).
   Diese **betreffen nicht** die Mail-Zustellung an `contact@sailing-circus.at` (die läuft weiter
   über den bisherigen Mail-Hoster; das MX von Resend liegt nur auf `send.sailing-circus.at`).
   → Einträge dort anlegen, wo die DNS-Zone gerade liegt (Variomedia → Domain → DNS-Einstellungen),
   bzw. nach Schritt D in Cloudflare. **Bestehende Einträge nicht ändern, nur ergänzen.**
   Wenn schon ein SPF-TXT (`v=spf1 …`) auf der Hauptdomain existiert: **nicht** einen zweiten
   anlegen – kurz melden, dann kombinieren wir.
3. Nach „Verified“: **API Keys** → Create (Permission: *Sending access*, Domain `sailing-circus.at`).
4. Worker → **Settings → Variables and Secrets** → Secret `RESEND_API_KEY` = Key.
   (Die Variablen `MAIL_TO`, `MAIL_FROM`, `SEND_CONFIRMATION` stehen schon in `wrangler.jsonc`.)
5. Test: Formular auf der workers.dev-Adresse absenden → Mail in contact@sailing-circus.at.

## D. Domain `sailing-circus.at` ⚠ E-Mail beachten (gemeinsam, mit Freigabe)

Workers-Custom-Domains brauchen die **DNS-Zone bei Cloudflare**. Die Domain bleibt registriert, wo
sie ist – nur die Nameserver zeigen dann auf Cloudflare.

1. Bei Variomedia (Domain-Registrar) **alle DNS-Einträge sichern** (Screenshot/Export): A, AAAA, CNAME, **MX**,
   **TXT (SPF, DKIM, DMARC)**, Autodiscover/SRV. → Schick mir die Liste, ich prüfe sie.
2. Cloudflare → **Add a domain** → `sailing-circus.at` → Plan **Free**. Cloudflare importiert die
   Einträge → **mit der Liste aus 1. abgleichen**. Mail-Einträge (MX, `mail.`, `autodiscover`) auf
   **DNS only** (graue Wolke).
3. Cloudflare zeigt 2 Nameserver. Bei Variomedia → Domain → Nameserver auf „eigene/externe Nameserver“ umstellen.
   Umstellung dauert Minuten bis Stunden. Danach: Testmail an contact@ senden/empfangen.
4. Custom Domains stehen in `wrangler.jsonc` (`routes`, `custom_domain: true`) für
   `sailing-circus.at` und `www.sailing-circus.at`. Der nächste Deploy von `main` legt die
   DNS-Einträge (proxied) und das Zertifikat automatisch an – nichts im Dashboard nötig.
   Kontrolle: Worker → **Settings → Domains & Routes** zeigt beide Domains.
5. www → ohne www: **Rules → Redirect Rules → Create** → Vorlage „Redirect from WWW to root“
   (301, Query-String beibehalten).

### D1. Soll-Zustand der DNS-Zone in Cloudflare (Stand Variomedia, 2026-12-03)
Alle Einträge **DNS only (graue Wolke)**. Die Inhalte der DKIM-Einträge 1:1 aus Variomedia kopieren.

| Typ | Name | Inhalt | Hinweis |
|---|---|---|---|
| MX | `@` | `mail.variomedia.de`, Priorität 10 | Postfach bleibt bei Variomedia |
| TXT | `@` | `v=spf1 include:spf.variomedia.de ?all` | SPF, unverändert |
| TXT | `vrmd-ed25519._domainkey` | `v=DKIM1; k=ed25519; p=…` | DKIM |
| TXT | `vrmd-rsa._domainkey` | `v=DKIM1; k=rsa; p=…` | DKIM (langer Schlüssel) |
| CNAME | `autoconfig` | `autoconfig.variomedia.de` | Mail-Client-Setup |
| SRV | `_autodiscover._tcp` | 10 0 443 `autodiscover.variomedia.de` | Mail-Client-Setup |
| SRV | `_caldavs._tcp` | 10 0 443 `dav.variomedia.de` | Kalender |
| SRV | `_carddavs._tcp` | 10 0 443 `dav.variomedia.de` | Kontakte |
| ~~A~~ | ~~`@`, `www` → 81.28.232.158~~ | **nicht übernehmen** | werden durch die Worker-Custom-Domain ersetzt |
| ~~NS~~ | ~~ns1/ns2.variomedia.de~~ | **nicht übernehmen** | Cloudflare setzt eigene |

Vor dem Nameserver-Wechsel: **DNSSEC bei Variomedia deaktivieren** (falls aktiv), sonst ist die
Domain nach dem Wechsel nicht erreichbar. In Cloudflare kann DNSSEC danach neu aktiviert werden.

## E. Statistik: Cloudflare Web Analytics (cookielos)

Dashboard → **Analytics & Logs → Web Analytics** → **Add a site** → `sailing-circus.at` →
bei Zone auf Cloudflare: **Enable automatic setup**. Kein Code nötig, kein Cookie-Banner.

## F. Partner-Links für die Briefe

`worker/partners.json` → je Firma ein Eintrag `"slug": "Anzeigename"`, z. B.
`"adria-yachting": "Adria Yachting"`. QR-Code-Ziel: `https://sailing-circus.at/partner?for=adria-yachting`.
Nur öffentliche Firmennamen. Nach Commit + Push auf `main` ist der Link live. Der Slug kommt
mit jeder Formularanfrage mit („Letter: …“).

---

## Lokal
```bash
npm install
npm run dev            # http://localhost:4321 (ohne Worker)
npm run dev:worker     # Build + wrangler dev (Worker + Assets) – .dev.vars aus .dev.vars.example
node scripts/og.mjs http://127.0.0.1:8787   # OG-Bilder neu rendern
```
