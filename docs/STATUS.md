# Projektstatus – Übergabe

Stand: **2026-12-03** (Ende Session 1). Beim nächsten Start zuerst diese Datei lesen.

## Wo wir stehen

| Bereich | Status |
|---|---|
| Phase 0 – Setup & Analyse | ✅ fertig (Astro 7, Bildinventar, Doku) |
| Phase 1 – Designsystem | ✅ freigegeben: Fonts A (Fraunces + Manrope), Hero A „Cinema“ (Start), Programmheft-Stil (`/partner`), Wortmarke + Palette |
| Phase 2 – MVP (EN) | ✅ gebaut & auf `main`: Startseite (7 Akte), `/partner` (+ Personalisierung), Formular + Worker, Impressum/Datenschutz (Entwurf), 404, OG-Bilder |
| Deploy Cloudflare Worker | ✅ läuft auf der `*.workers.dev`-Adresse (Git-Integration mit GitLab, Auto-Deploy von `main`) |
| Turnstile (Spam-Schutz) | ⏳ noch nicht eingerichtet → DEPLOY.md Schritt B |
| Domain → Cloudflare | ✅ Nameserver zeigen auf Cloudflare (geprüft 2026-12-03), Mail-Einträge (MX, SPF, DKIM, SRV, autoconfig) vorhanden |
| Domain → Worker | ⏳ Custom Domains in `wrangler.jsonc` eingetragen (apex + www), werden beim Deploy von `main` angelegt; danach Redirect Rule www → apex (DEPLOY.md D5). Hinweis: Cloudflare baute anfangs noch vom alten Feature-Branch → Production branch in den Build-Einstellungen muss `main` sein |
| Mailversand (Resend) | ⏳ nach Domain-Umzug → DEPLOY.md Schritt C. Bis dahin zeigt das Formular einen Mail-Fallback |
| Vorhang-Intro | ⏸ in Produktion aus (`site.features.curtain`), Auftraggeber noch nicht überzeugt |

DNS-Soll-Zustand in Cloudflare (8 Einträge, alle „DNS only“, keine A-Einträge): siehe
`docs/DEPLOY.md` Abschnitt D1. **Mailpostfach contact@sailing-circus.at bleibt bei Variomedia
(Paket „Basic“ nicht kündigen).**

## Nächste Schritte (Reihenfolge)

1. **Domain aktiv?** Cloudflare meldet „Active“, sobald Variomedia umgestellt hat.
   → Testmail an und von contact@sailing-circus.at.
2. **Worker auf die Domain:** Worker → Settings → Domains & Routes → Custom domain
   `sailing-circus.at` + `www.sailing-circus.at`; Redirect Rule www → apex (DEPLOY.md D4/D5).
3. **Turnstile** einrichten (DEPLOY.md B) – geht auch schon vorher.
4. **Resend** einrichten (DEPLOY.md C): Domain verifizieren (Einträge auf `send.` in Cloudflare),
   API-Key als Secret `RESEND_API_KEY` → Formular-Test.
5. **Freigaben vom Auftraggeber einholen** (blockieren den offiziellen Launch):
   - Impressum-Daten: „Manuel Schneider, c/o Simon Schneider, Pappelweg 8, 86391 Stadtbergen“ ok?
     Danach `site.legal.draft = false` (entfernt Entwurfs-Banner).
   - Einwilligungstext im Formular (`src/content/en.ts` → `form.consent`).
   - Datenschutz-Entwurf prüfen (`/datenschutz`) – Mail-Hoster ist **Variomedia** → ergänzen.
   - Telefonnummer öffentlich ja/nein.
   - `worker/partners.json` mit echten Slugs/Firmennamen für die Briefe befüllen
     (Testeintrag `test-charter` dann entfernen).
6. **Analytics** (DEPLOY.md E), dann **Launch** + Mitteilung an den Auftraggeber.
7. **Phase 3 – Deutsch** (`/de/`, `src/content/de.ts`, Sprachumschalter, hreflang, DE-OG-Bilder).
8. Danach Phase 4 (`/press`) und Phase 5 (Feinschliff: Font-Preload/Subsetting, CSP,
   Lighthouse, neuer Vorhang-Entwurf, `/design` vor Produktion entfernen).

Offene Fragen im Detail: `docs/OPEN_QUESTIONS.md`.

## Hinweise für die nächste Session
- Arbeit direkt auf `main` ist freigegeben (Auftraggeber, 2026-12-03); regelmäßig committen + pushen.
- GitLab: Default-Branch ggf. noch auf `feat/phase-0-1-setup-design` → in GitLab auf `main` stellen,
  dann den Feature-Branch löschen.
- Originalbilder liegen nur lokal (`Sailing_Circus_Pics/`, `.pptx`), Arbeitskopien sind im Repo.
- Lokal testen: `npm run dev` bzw. `npm run dev:worker` (mit Worker), Screenshots:
  `npm run shots -- http://127.0.0.1:8787 / /partner`.
