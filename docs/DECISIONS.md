# Decisions

| Datum      | Entscheidung                                                                                                                                              | Begründung                                                                                                                                 | Verworfen                                                                        |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| 2026-12-03 | **Astro 7, statischer Output**, TypeScript strict, eigenes CSS mit Custom Properties                                                                      | Minimal, schnell, kein Framework-Ballast; Design-Tokens reichen                                                                            | Tailwind (bei so individuellem Design kein Vorteil)                              |
| 2026-12-03 | **Hosting: Cloudflare Workers + Static Assets** (kein Astro-Adapter; später kleines Worker-Script nur für `/api/*`)                                       | Cloudflare empfiehlt Workers für neue Projekte, Pages ist Legacy; Astro-Cloudflare-Adapter unterstützt Pages nicht mehr                    | Cloudflare Pages                                                                 |
| 2026-12-03 | **Arbeitskopien auf max. 2560 px verkleinert**, JPEG q88 (sRGB)                                                                                           | Repo bleibt schlank (18 MB statt ~250 MB), 2560 px reicht für 1440@2x; nie hochskaliert                                                    | Originale 1:1 ins Repo                                                           |
| 2026-12-03 | Stills für IGNIS/KINDLING/Showreel + „fire hands“ **aus der PPTX extrahiert**                                                                             | Liegen nicht im Bildordner; PPTX-Medien sind 2048 px                                                                                       | –                                                                                |
| 2026-12-03 | **Filmlänge „around 15 minutes“** (statt 15–20 / 10–15)                                                                                                   | Liegt in beiden Angaben; realistisch für 2 Wochen Dreh + Passionsprojekt; passt für Ocean Film Tour und Kurzfilmfestivals (meist ≤ 30 min) | 15–20 (zu lang für viele Shorts-Programme), 10–15                                |
| 2026-12-03 | **Bootsgröße „40 ft or more“**                                                                                                                            | Typische Charter-Yacht (40–41 ft), genug Deck für Rigging + Crew                                                                           | 36 ft (eng), 45 ft (schränkt Partner ein)                                        |
| 2026-12-03 | Reichweite einheitlich **„7k+ followers“**                                                                                                                | Vereinheitlichung lt. CLAUDE.md                                                                                                            | –                                                                                |
| 2026-12-03 | **Vorhang ohne Cookies/Storage**: erscheint beim _Betreten_ der Seite (kein interner Referrer, kein Reload/Zurück)                                        | `sessionStorage` wäre ein Speicherzugriff, der nicht „unbedingt erforderlich“ ist (§ 165 TKG / ePrivacy) → so ganz ohne Einwilligungsthema | sessionStorage-Flag                                                              |
| 2026-12-03 | Vorhang = reine CSS-Animation, `pointer-events: none`, ≤ 1,15 s                                                                                           | Blockiert nie, Hero-Bild darunter lädt sofort (LCP unverändert); Gradients sind keine LCP-Kandidaten                                       | Video/Lottie                                                                     |
| 2026-12-03 | Fonts **selbst gehostet über Fontsource-Pakete** (gebündelt im Build)                                                                                     | DSGVO (keine Google-CDN), OFL-Lizenzen                                                                                                     | Google Fonts CDN                                                                 |
| 2026-12-03 | Design-Vergleich unter **`/design`** statt `/_design`                                                                                                     | Astro ignoriert Routen mit `_`-Präfix; Seite ist `noindex`, in `robots.txt` gesperrt, nicht in der Sitemap; wird vor Produktion entfernt   | –                                                                                |
| 2026-12-03 | i18n: `en` unter `/`, `de` unter `/de/` konfiguriert; HR/IT später ergänzbar                                                                              | Lt. Freigabe; Struktur erlaubt weitere Sprachen                                                                                            | –                                                                                |
| 2026-12-03 | **Freigabe Phase 1**: Fonts A (Fraunces + Manrope), Hero A „Cinema“ (Startseite), Programmheft-Stil für `/partner`, Wortmarke + Palette wie vorgeschlagen | Auftraggeber                                                                                                                               | B, C                                                                             |
| 2026-12-03 | **Vorhang in Produktion aus** (`site.features.curtain = false`), Varianten bleiben auf `/design`                                                          | Auftraggeber noch nicht überzeugt – lieber kein Signature-Element als ein mittelmäßiges                                                    | –                                                                                |
| 2026-12-03 | Arbeitskopien jetzt **max. 3200 px, JPEG q90**; ausgeliefert als **WebP (q82–84)** in bis zu 8 Breiten                                                    | Höhere Qualität auf großen/Retina-Screens; AVIF verworfen: Encoding ~10× langsamer → Cloudflare-Build würde > 15 min dauern                | AVIF                                                                             |
| 2026-12-03 | **Personalisierung `/partner?for=` im Worker** (HTMLRewriter, Whitelist `worker/partners.json`)                                                           | Partnerliste (Firmennamen der Akquise) landet nie im Browser/Quelltext; Name wird als escaped Text gesetzt; `noindex` per Header + Meta    | Client-JS mit eingebetteter Liste (würde alle angeschriebenen Firmen offenlegen) |
| 2026-12-03 | Worker läuft **nur** für `/api/*` und `/partner` (`run_worker_first`), Rest rein statisch                                                                 | Minimale Kosten/Latenz, Free-Tier reicht weit                                                                                              | Worker vor allen Requests                                                        |
| 2026-12-03 | Formular: Versand per **Resend** vorbereitet; ohne API-Key antwortet der Endpoint 503 und die Seite zeigt Mail-Fallback                                   | Seite kann vor Mail-Setup live gehen                                                                                                       | –                                                                                |
| 2026-12-03 | Inhalte in `src/content/en.ts` (typisiert), DE folgt als `de.ts` gleicher Form                                                                            | Ein Ort für Texte, Typprüfung verhindert fehlende Übersetzungen                                                                            | Markdown-Collections (für kurze UI-Texte unhandlich)                             |
| 2026-12-03 | Szenen-Bildunterschriften (z. B. „Down below, the show goes on.“) als Mikrotexte                                                                          | Humor in Mikrotexten lt. 6.1; beschreiben nur die Konzeptbilder, keine Fakten                                                              | –                                                                                |
| 2026-12-03 | OG-Bilder 1200×630 per Playwright aus `/design/og/*` gerendert (`scripts/og.mjs`)                                                                         | Exakt gleiche Typo wie die Website                                                                                                         | sharp+SVG (Fonts unzuverlässig)                                                  |

## 2026-12-03 – Live-Audit nach Domain-Umzug

- **Keine Telefonnummer auf der Website** (Auftraggeber): Manuels Handynummer aus Startseite, /partner,
  Impressum und `site.ts` entfernt. Impressum nennt E-Mail als direkten Kontakt (ECG § 5: rasche,
  unmittelbare Kontaktaufnahme – E-Mail + Formular).
- Mobile Fixes: Crew-Zeile umbrach nicht (horizontales Scrollen, mobiles Herauszoomen → schlechtes LCP);
  „Datenschutzerklärung“ als H1 zu breit (Silbentrennung DE); Sticky-Nav < 480 px zeigt nur das Ring-Zeichen,
  CTA bleibt sichtbar; Finale-Bild auf Handys gestapelt als Quadrat (beide Jongleure sichtbar).
- Hero-„AI concept“-Label über den Scrim gelegt (war kaum lesbar); dichterer Scrim hinter „Who we are“ auf Handys.
- Scroll-Spy entfernt die Markierung beim Verlassen eines Akts; Wortmarke mit echten Leerzeichen (a11y/SEO).
- `interest-cohort` aus Permissions-Policy entfernt (veraltet, Konsolenwarnung).

## 2026-12-04 – Session 3: Freigaben + Phase 3 (Deutsch)

- **Impressum final** (Entwurfs-Banner weg): Medieninhaber Manuel Schneider c/o Simon Schneider, UID ATU83024914.
  **Steuernummer bewusst nicht veröffentlicht**: verlangt weder § 5 ECG noch § 25 MedienG (UID reicht), unnötige Angabe.
- **Einwilligungstext** in der Fassung des Auftraggebers („… I understand that I can withdraw my consent at any time.“),
  Version `2026-12-04`; DE analog.
- **Datenschutz**: Variomedia ergänzt. Grund: Dort liegen alle Formularanfragen und Mails, also echte Verarbeitung personenbezogener Daten.
  Analytics-Abschnitt nennt jetzt das von Cloudflare geladene Skript + IP-Verarbeitung; Einleitung sagt
  „keine Nutzerprofile“ statt „keine Tracking-Tools“ (sonst Widerspruch zur Analytics).
- **Drittes Ticket „Crew partner“** (Nº 0003) für Marken ohne Boote: volle Breite, ohne Streifen, CTA
  „Let's talk“ wählt im Formular „Gear & props“ vor. Leistungen bewusst nur eine Teilmenge der Partner-Option
  (Einsatz der Ausrüstung in Fotos/Footage, Abspann, Social, Screenings) + „Paket nach Beitrag“: keine neuen Versprechen.
- **Kein öffentliches Proposal-PDF**, keine Bestätigungsmail (Code vorhanden, aus: `SEND_CONFIRMATION`).
- **Briefe/QR-Personalisierung zurückgestellt** (erst Mails): Funktion bleibt, Testeintrag bleibt harmlos.
- **i18n-Architektur**: Seiten als Views (`src/views/Home.astro`, `Partner.astro`, `Thanks.astro`), die ein
  Wörterbuch `t` bekommen; `src/pages/*` und `src/pages/de/*` sind dünne Wrapper. `de.ts` ist als `Dict` typisiert,
  also bricht der Build, wenn eine Übersetzung fehlt. Alt-Texte stehen jetzt im Wörterbuch (`t.alt`).
- **Rechtstexte nur auf Deutsch** (`/impressum`, `/datenschutz`), keine `/de/`-Kopien, Sprachumschalter dort ausgeblendet.
- **404 zweisprachig** in einer Datei (statisches Hosting liefert genau eine 404.html).
- Act-Namen DE: Die Idee · Die Stunts · Die Geschichte · Die Truppe · An Bord · Die Reise · Finale.
  „Admit one“ bleibt Englisch (Ticket-Motiv, wie gedruckte Karte); „AI concept“ → „KI-Konzept“.
- Worker: `/de/partner` personalisiert ebenfalls; No-JS-Redirect nach Sprache (`/de/thank-you/`).
- **`/design/` nicht mehr im Produktions-Build** (`scripts/strip-design.mjs`); OG-Bilder jetzt mit `npm run dev` rendern.
- Instagram + Portfolio von Manu im Footer und an seiner Bio-Karte.

## 2026-12-04 – v2 nach Feedback von Manu („zu viel, kürzer, mehr Sponsor-Benefit, GAIL“)

- **Eine einzige Scroll-Seite** (EN `/`, DE `/de/`): Hero (1 Button) → Film → Ihre Boote als Bühne →
  **Ihre Kampagne** (Brand-Film 60–90 s, Social, Fotos, gemeinsam entwickelt) → **Reichweite** (300+ Städte,
  7k+, TV/Streaming, Social-Zeitstrahl) → 2 Tickets → Safe hands → Team + Arbeiten → Reise (4 Schritte) → Finale + Formular.
- Inhalte aus **Partnership Proposal V2** (`slide_decs/`): Brand-Film ersetzt Sponsor-Cut in Option 1;
  neu: Kampagnen-Block, Social-Media-Phasen, „Beyond festivals“ (Red Bull TV, ServusTV).
  Zwei neue KI-Bilder: `brand-sail-handstand.jpg`, `phone-filming-juggler.jpg`.
- **2 Skipper** (Auftraggeber; Folie „Safe hands“ sagte noch drei).
- Navigation nur Wortmarke + Sprache + CTA (keine 7 Akte, kein Burger). Tickets ohne Buttons,
  „No boats?“ als eine Zeile statt drittem Ticket. Formular ohne Rolle und Interesse.
- Zeitplan: 4 Schritte statt Gantt mit 16 Zeilen; Festivals als eine Zeile unter den Kennzahlen.
- **`/partner` → 301 auf `/#partner`** (bzw. `/de/#partner`), alte Links und QR-Codes funktionieren weiter.
  Personalisierung entfällt damit; `partners.json` bleibt nur für das versteckte Formularfeld.
- Texte: Headlines tragen, max. 1–2 Sätze, keine Floskeln. Filmlänge bleibt „around 15 minutes“
  (V2-Folie sagt noch 15–20).
- **2026-12-04 (v2.1) Stunts:** Statt vier beschnittener Kacheln jetzt **drei echte Fotos**, jedes groß und
  unbeschnitten (Feuer-Hoop von oben randlos 3:2, Schulterstand randlos als Panorama, Feuer-Hoop hoch neben
  „Every stunt is real.“), WebP-Qualität 90. Raus: Acro-SUP (Auftraggeber) und Fackel-SUP (KI, nur 1376 px,
  zu weich für Vollbreite). Nebeneffekt: Unter „Every stunt is real.“ stehen jetzt nur echte Bilder.
- **2026-12-04 (v2.2) Texte nach Folien:** Formulierungen jetzt eng an „Partnership Proposal V2“ (Überschriften
  wie auf den Folien: The movie, The stunts, Narrated scenes, Your own unique campaign, Social media, Film festivals,
  Beyond festivals, What you get, Safe hands on board, Who we are, Our work, From script to screen), nur gekürzt.
  Gesamttext nicht länger als v2 (EN 932 / DE 873 Wörter im Hauptteil).
  **Social Media und Filmfestivals getrennt**; Festivals ausdrücklich als Ziel („A festival selection cannot be promised.“).
  „Every stunt is real.“ entfernt. „For your brand“ nennt Brand-Film statt Sponsor-Cut (wie Option 1 auf Folie 9).
- **Stunt-Bilder wieder KI**, passend zum Folientext: Ring zwischen den Masten, Fackel auf dem SUP, Clownin unter Wasser.
  Nur 1376 px → unbeschnitten nebeneinander (Desktop) bzw. untereinander (Handy), damit sie scharf bleiben.
- **2026-12-04 (v2.3) 4k-Bilder:** Hero (`boats-aerial-ring`) aus `HeroBild_Close_4k.png` neu erzeugt (3200 px statt
  1376 px, gleiches Motiv/gleicher Ausschnitt → Fokuspunkte bleiben). Erstes Stunts-Bild: statt der weiten
  Boots-Ring-Totale (doppelte das Hero-Motiv) jetzt die **Luftartistin im Ring von oben** zwischen zwei Booten
  (`aerial-hoop-above-boats`, 2560 px, KI). Die Totale ist ebenfalls in 4k neu erzeugt und bleibt als Reserve.
- **2026-12-04 (v2.4) Narrated scenes:** Unterwasser-Jongleur durch **Truppe im Schlauchboot am Strand**
  (`clowns-dinghy-beach`) ersetzt – sonst zwei tauchende Clowns übereinander (Stunts + Scenes). Auftraggeber.
- **2026-12-04 (v2.5) Hero-Titel frei vom Motiv:** Ring-Icon über dem Titel im Hero entfernt (Nav/Footer behalten es),
  Titelgröße zusätzlich an die Viewport-Höhe gekoppelt (`min(…vw, 9svh)`), oberer Abstand leicht reduziert.
  Gemessen mit `npm run shots:hero` (Titelunterkante vs. Oberkante Ring inkl. Ken-Burns-Zoom): vorher bei
  1280×720 **37 px Überlappung**, bei 1440×900 nur 21 px Luft; jetzt ≥ 88 px auf allen Viewports (360 px – 2560 px).
  Auftraggeber: „Titel genau über dem zentralen Motiv“.
