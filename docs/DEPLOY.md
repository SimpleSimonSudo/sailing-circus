# Deploy – Schritt für Schritt (Cloudflare Workers + Static Assets)

Stand 2026-12-04 – **alle Schritte A–D erledigt, Seite live auf https://sailing-circus.at.**
Offen: D5 (www-Redirect), DMARC (D1), E (Analytics). Die Seite ist statisch (Astro → `dist/`); ein kleiner Worker (`worker/index.ts`)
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
   | Feld                                 | Wert                                                         |
   | ------------------------------------ | ------------------------------------------------------------ |
   | Project name                         | `sailing-circus` (muss zu `name` in `wrangler.jsonc` passen) |
   | Production branch                    | `main`                                                       |
   | Build command                        | `npm run build`                                              |
   | Deploy command                       | `npx wrangler deploy`                                        |
   | Non-production branch deploy command | `npx wrangler versions upload`                               |
   | Root directory                       | `/` (leer lassen)                                            |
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
   - **Build → Variables and secrets** → Add: `PUBLIC_TURNSTILE_SITE_KEY` = _Site Key_
     (Build-Variable, weil der Key beim Bauen in die Seite geschrieben wird)
   - **Variables and Secrets** (Runtime) → Add → Type **Secret**: `TURNSTILE_SECRET_KEY` = _Secret Key_
4. **Deployments** → neuen Build auslösen (_Retry/Redeploy_ oder einen Commit pushen).

## C. Mailversand: Resend (≈ 15 min, Free-Tier 3.000 Mails/Monat)

1. https://resend.com → Konto anlegen → **Domains** → **Add Domain** → `sailing-circus.at`,
   Region **EU (Frankfurt)**.
2. Resend zeigt DNS-Einträge: TXT `resend._domainkey` (DKIM) sowie zwei CNAMEs `send` und `rsend`
   (Stand 2026-12: CNAMEs statt des früheren MX/TXT auf `send.`). In Cloudflare → DNS anlegen,
   **DNS only**. Sie **betreffen nicht** die Mail-Zustellung an `contact@sailing-circus.at`
   (MX + SPF der Hauptdomain bleiben bei Variomedia). **Bestehende Einträge nicht ändern, nur ergänzen.**
3. Nach „Verified“: **API Keys** → Create (Permission: _Sending access_, Domain `sailing-circus.at`).
4. Worker → **Settings → Variables and Secrets** (Runtime, _nicht_ Build) → Type **Secret**
   `RESEND_API_KEY` = Key. Wirkt sofort, kein Build nötig.
   (Die Variablen `MAIL_TO`, `MAIL_FROM`, `SEND_CONFIRMATION` stehen schon in `wrangler.jsonc`.)
5. Test: Formular im Browser absenden → Mail in contact@sailing-circus.at. (Mit aktivem Turnstile
   geht das nicht mehr per `curl` – der Worker lehnt Anfragen ohne Token mit `400 turnstile` ab.)

**Fehlersuche Formular** – die Seite zeigt „Something went overboard“; der Grund steht in der
API-Antwort (Browser-Devtools → Network → `/api/proposal`) bzw. Worker → Observability → Logs:
`not_configured` = `RESEND_API_KEY` fehlt · `send_failed` = Resend lehnt ab (Domain nicht verifiziert?) ·
`turnstile` = Token fehlt/ungültig · `invalid` = Pflichtfelder · `origin` = fremde Herkunft.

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

### D1. DNS-Zone in Cloudflare (Stand 2026-12-04)

Alle Einträge **DNS only (graue Wolke)**. Die Inhalte der DKIM-Einträge 1:1 aus Variomedia kopieren.

| Typ    | Name                           | Inhalt                                  | Hinweis                                                       |
| ------ | ------------------------------ | --------------------------------------- | ------------------------------------------------------------- |
| MX     | `@`                            | `mail.variomedia.de`, Priorität 10      | Postfach bleibt bei Variomedia                                |
| TXT    | `@`                            | `v=spf1 include:spf.variomedia.de ?all` | SPF, unverändert                                              |
| TXT    | `vrmd-ed25519._domainkey`      | `v=DKIM1; k=ed25519; p=…`               | DKIM                                                          |
| TXT    | `vrmd-rsa._domainkey`          | `v=DKIM1; k=rsa; p=…`                   | DKIM (langer Schlüssel)                                       |
| CNAME  | `autoconfig`                   | `autoconfig.variomedia.de`              | Mail-Client-Setup                                             |
| SRV    | `_autodiscover._tcp`           | 10 0 443 `autodiscover.variomedia.de`   | Mail-Client-Setup                                             |
| SRV    | `_caldavs._tcp`                | 10 0 443 `dav.variomedia.de`            | Kalender                                                      |
| SRV    | `_carddavs._tcp`               | 10 0 443 `dav.variomedia.de`            | Kontakte                                                      |
| TXT    | `resend._domainkey`            | `p=MIGf…` (aus Resend)                  | Resend DKIM ✅                                                |
| CNAME  | `send`                         | `send.forge.rmta.net`                   | Resend Versand ✅                                             |
| CNAME  | `rsend`                        | `rsend-euw1.forge.rmta.net`             | Resend Versand ✅                                             |
| TXT    | `_dmarc`                       | `v=DMARC1; p=none;`                     | **noch anlegen** (nur einer!)                                 |
| A/AAAA | `@`, `www`                     | (automatisch, proxied)                  | von der Worker-Custom-Domain angelegt – nicht von Hand ändern |
| ~~A~~  | ~~`@`, `www` → 81.28.232.158~~ | **nicht übernehmen**                    | alter Variomedia-Webspace                                     |
| ~~NS~~ | ~~ns1/ns2.variomedia.de~~      | **nicht übernehmen**                    | Cloudflare setzt eigene                                       |

Vor dem Nameserver-Wechsel: **DNSSEC bei Variomedia deaktivieren** (falls aktiv), sonst ist die
Domain nach dem Wechsel nicht erreichbar. In Cloudflare kann DNSSEC danach neu aktiviert werden.

## E. Statistik: Cloudflare Web Analytics (cookielos)

Die automatische Einbindung („automatic setup“) greift bei uns **nicht** (Seiten kommen aus dem
Worker) – das Skript wird deshalb selbst eingebunden (`src/layouts/BaseLayout.astro`), sobald ein
Token gesetzt ist. Kein Cookie-Banner nötig.

1. Dashboard → **Analytics & Logs → Web Analytics** → Site `sailing-circus.at` → **Manage site**
   → JS-Snippet anzeigen → den Wert von `"token": "…"` kopieren (öffentlich, kein Geheimnis).
2. Worker → **Settings → Build → Variables**: `PUBLIC_CF_ANALYTICS_TOKEN` = Token.
3. Neuen Build auslösen (Push oder Retry). Prüfen: im Browser Devtools → Network →
   `beacon.min.js` wird geladen.

Hinweis: Die Zahlen unter „Analytics & Logs → Traffic“ der Zone sind serverseitige Statistik
(inkl. Bots) und laufen immer – das ist nicht Web Analytics.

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
