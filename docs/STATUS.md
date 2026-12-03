# Projektstatus – Übergabe

Stand: **2026-12-04** (Ende Session 2). Beim nächsten Start zuerst diese Datei lesen.

## Wo wir stehen

| Bereich                   | Status                                                                                                                                                              |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Phase 0 – Setup & Analyse | ✅ fertig (Astro 7, Bildinventar, Doku)                                                                                                                             |
| Phase 1 – Designsystem    | ✅ freigegeben: Fonts A (Fraunces + Manrope), Hero A „Cinema“ (Start), Programmheft-Stil (`/partner`), Wortmarke + Palette                                          |
| Phase 2 – MVP (EN)        | ✅ **live auf https://sailing-circus.at**: Startseite (7 Akte), `/partner` (+ Personalisierung), Formular + Worker, Impressum/Datenschutz (Entwurf), 404, OG-Bilder |
| Deploy                    | ✅ Cloudflare Worker `sailing-circus`, Git-Integration, Auto-Deploy von `main` (Production branch = `main`)                                                         |
| Domain                    | ✅ Zone bei Cloudflare, Custom Domains `sailing-circus.at` + `www` über `wrangler.jsonc`                                                                            |
| Turnstile                 | ✅ aktiv (Site Key = Build-Variable, Secret = Runtime-Secret); Widget lädt erst beim Scrollen zum Formular                                                          |
| Mailversand (Resend)      | ✅ Domain verifiziert, `RESEND_API_KEY` als Runtime-Secret, Testmail kam an (2026-12-04)                                                                            |
| Live-Audit                | ✅ 2026-12-03/04: Mobile-Overflow, Nav, Finale-Bild, Kontraste, a11y behoben (siehe DECISIONS.md)                                                                   |
| Telefonnummer             | ✅ entfernt – keine Telefonnummer auf der Website (Auftraggeber)                                                                                                    |
| Vorhang-Intro             | ⏸ in Produktion aus (`site.features.curtain`), Auftraggeber noch nicht überzeugt                                                                                    |

DNS-Zone (Cloudflare): siehe `docs/DEPLOY.md` Abschnitt D1. **Mailpostfach contact@sailing-circus.at
bleibt bei Variomedia (Paket „Basic“ nicht kündigen).**

## Nächste Schritte (Reihenfolge)

1. **Dashboard-Kleinigkeiten** (Auftraggeber, je 2 min):
   - Redirect Rule `www` → ohne `www` (DEPLOY.md D5) – aktuell liefert `www` die Seite doppelt aus.
   - DMARC-Eintrag `_dmarc` = `v=DMARC1; p=none;` (DEPLOY.md D1).
   - Web Analytics aktivieren (DEPLOY.md E) → danach in `/datenschutz` prüfen, dass es erwähnt ist.
2. **Freigaben vom Auftraggeber einholen** (blockieren den offiziellen Launch):
   - Impressum-Daten: „Manuel Schneider, c/o Simon Schneider, Pappelweg 8, 86391 Stadtbergen“ ok?
     Kontakt nur per E-Mail (keine Telefonnummer). Danach `site.legal.draft = false` (entfernt Entwurfs-Banner).
   - Einwilligungstext im Formular (`src/content/en.ts` → `form.consent`).
   - Datenschutz-Entwurf prüfen (`/datenschutz`) – Mail-Hoster **Variomedia** ergänzen.
   - `worker/partners.json` mit echten Slugs/Firmennamen für die Briefe befüllen
     (Testeintrag `test-charter` dann entfernen).
3. **Vor dem Launch:** `/design/` aus dem Produktions-Build nehmen (noch öffentlich erreichbar, noindex).
4. **Phase 3 – Deutsch** (`/de/`, `src/content/de.ts`, Sprachumschalter, hreflang, DE-OG-Bilder).
5. Danach Phase 4 (`/press`) und Phase 5 (Feinschliff): CSS inline (`build.inlineStylesheets`, ~0,4 s),
   Font-Fallback-Metriken (CLS 0,045 auf `/partner`), Font-Preload/Subsetting, CSP, Lighthouse ≥ 95,
   neuer Vorhang-Entwurf. Hero-Bild: höher aufgelöstes Original anfragen (nur 1376 px breit → auf Handys weich).

Offene Fragen im Detail: `docs/OPEN_QUESTIONS.md`.

## Hinweise für die nächste Session

- Arbeit direkt auf `main` ist freigegeben; **Push nach `main` = Live-Deploy** → vor dem Push kurz bestätigen lassen.
- GitLab: Default-Branch ggf. noch auf `feat/phase-0-1-setup-design` → in GitLab auf `main` stellen,
  dann den Feature-Branch löschen.
- Formular-Test per Skript geht nicht mehr (Turnstile) → im echten Browser testen.
- Originalbilder liegen nur lokal (`Sailing_Circus_Pics/`, `.pptx`), Arbeitskopien sind im Repo.
- Lokal testen: `npm run dev` bzw. `npm run dev:worker` (mit Worker), Screenshots:
  `npm run shots -- http://127.0.0.1:8787 / /partner`.
