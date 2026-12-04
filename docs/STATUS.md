# Projektstatus – Übergabe

Stand: **2026-12-04** (Ende Session 4). Beim nächsten Start zuerst diese Datei lesen.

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

## Session 3 (2026-12-04) – erledigt

- Impressum final (UID ATU83024914, kein Entwurfs-Banner), Einwilligungstext v2026-12-04, Datenschutz ergänzt
  (Variomedia, Analytics-Skript). **To-do Auftraggeber:** AVV mit Variomedia im Kundenbereich abschließen.
- Drittes Ticket „Crew partner“ live.
- **Phase 3 (Deutsch) gebaut:** `/de/`, `/de/partner/`, `/de/thank-you/`, Sprachumschalter (Nav, Menü, Footer),
  hreflang + x-default, DE-OG-Bilder, Sitemap mit DE, Worker für `/de/partner` + DE-Redirects.
- `/design/` aus dem Produktions-Build entfernt. Instagram/Portfolio im Footer.

## v2 (2026-12-04, nach Manus Feedback)

Startseite komplett neu: eine Seite, kurz, Sponsor-Benefit im Zentrum. `/partner` leitet auf `/#partner` um.
Details: DECISIONS.md „v2 nach Feedback von Manu“. Inhalte aus `slide_decs/…_V2.pptx`.

## v2.3–v2.5 (2026-12-04, Abend)

- Hero-Bild jetzt aus `HeroBild_Close_4k.png` (3200 px, scharf auch auf großen Screens).
- Stunts: erstes Bild = Luftartistin im Ring von oben (`aerial-hoop-above-boats`).
- Narrated scenes: Unterwasser-Jongleur → Truppe im Schlauchboot am Strand (`clowns-dinghy-beach`).
- Hero: Ring-Icon über dem Titel entfernt, Titel höhenabhängig skaliert → Artistin im Ring überall frei
  (Messung: `npm run shots:hero`, Details DECISIONS.md v2.5).
- Ungenutzt in STILLS: `magnific_put-the-girl-in-the-hoop-into-the-foreground_…png` (Ring-Variante, näher) und
  `HeroBild_4k.png` (weite Totale, als `boats-aerial-ring-wide` Reserve).

## Nächste Schritte (Reihenfolge)

1. Manu + Auftraggeber schauen v2 am Handy an; Texte gegenlesen (`src/content/en.ts`, `de.ts`).
2. **Phase 3b – HR + IT:** komplette Seite `/hr/` und `/it/` (v2 ist kurz genug). Dafür `hr.ts`/`it.ts`
   als `Dict`, Locales in `astro.config.mjs`, Worker-Routen + `run_worker_first`, Rechtstexte bleiben DE.
   Die Übersetzungen sollte idealerweise eine Muttersprachlerin oder ein Muttersprachler gegenlesen.
3. Phase 4 (`/press`), Phase 5 (Feinschliff): CSS inline, Font-Fallback-Metriken, CSP, Lighthouse ≥ 95,
   neuer Vorhang-Entwurf.
4. Offen beim Auftraggeber: Crew-Fotos/Namen, Crew-Zahlen (Skipper/Artists), Vorhang-Feedback.

Offene Fragen im Detail: `docs/OPEN_QUESTIONS.md`.

## Hinweise für die nächste Session

- Arbeit direkt auf `main` ist freigegeben; **Push nach `main` = Live-Deploy** → vor dem Push kurz bestätigen lassen.
- GitLab: Default-Branch ggf. noch auf `feat/phase-0-1-setup-design` → in GitLab auf `main` stellen,
  dann den Feature-Branch löschen.
- Formular-Test per Skript geht nicht mehr (Turnstile) → im echten Browser testen.
- Originalbilder liegen nur lokal (`Sailing_Circus_Pics/`, `.pptx`), Arbeitskopien sind im Repo.
- Lokal testen: `npm run dev` bzw. `npm run dev:worker` (mit Worker), Screenshots:
  `npm run shots -- http://127.0.0.1:8787 / /partner`.
