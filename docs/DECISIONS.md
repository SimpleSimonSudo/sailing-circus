# Decisions

| Datum | Entscheidung | Begründung | Verworfen |
|---|---|---|---|
| 2026-12-03 | **Astro 7, statischer Output**, TypeScript strict, eigenes CSS mit Custom Properties | Minimal, schnell, kein Framework-Ballast; Design-Tokens reichen | Tailwind (bei so individuellem Design kein Vorteil) |
| 2026-12-03 | **Hosting: Cloudflare Workers + Static Assets** (kein Astro-Adapter; später kleines Worker-Script nur für `/api/*`) | Cloudflare empfiehlt Workers für neue Projekte, Pages ist Legacy; Astro-Cloudflare-Adapter unterstützt Pages nicht mehr | Cloudflare Pages |
| 2026-12-03 | **Arbeitskopien auf max. 2560 px verkleinert**, JPEG q88 (sRGB) | Repo bleibt schlank (18 MB statt ~250 MB), 2560 px reicht für 1440@2x; nie hochskaliert | Originale 1:1 ins Repo |
| 2026-12-03 | Stills für IGNIS/KINDLING/Showreel + „fire hands“ **aus der PPTX extrahiert** | Liegen nicht im Bildordner; PPTX-Medien sind 2048 px | – |
| 2026-12-03 | **Filmlänge „around 15 minutes“** (statt 15–20 / 10–15) | Liegt in beiden Angaben; realistisch für 2 Wochen Dreh + Passionsprojekt; passt für Ocean Film Tour und Kurzfilmfestivals (meist ≤ 30 min) | 15–20 (zu lang für viele Shorts-Programme), 10–15 |
| 2026-12-03 | **Bootsgröße „40 ft or more“** | Typische Charter-Yacht (40–41 ft), genug Deck für Rigging + Crew | 36 ft (eng), 45 ft (schränkt Partner ein) |
| 2026-12-03 | Reichweite einheitlich **„7k+ followers“** | Vereinheitlichung lt. CLAUDE.md | – |
| 2026-12-03 | **Vorhang ohne Cookies/Storage**: erscheint beim *Betreten* der Seite (kein interner Referrer, kein Reload/Zurück) | `sessionStorage` wäre ein Speicherzugriff, der nicht „unbedingt erforderlich“ ist (§ 165 TKG / ePrivacy) → so ganz ohne Einwilligungsthema | sessionStorage-Flag |
| 2026-12-03 | Vorhang = reine CSS-Animation, `pointer-events: none`, ≤ 1,15 s | Blockiert nie, Hero-Bild darunter lädt sofort (LCP unverändert); Gradients sind keine LCP-Kandidaten | Video/Lottie |
| 2026-12-03 | Fonts **selbst gehostet über Fontsource-Pakete** (gebündelt im Build) | DSGVO (keine Google-CDN), OFL-Lizenzen | Google Fonts CDN |
| 2026-12-03 | Design-Vergleich unter **`/design`** statt `/_design` | Astro ignoriert Routen mit `_`-Präfix; Seite ist `noindex`, in `robots.txt` gesperrt, nicht in der Sitemap; wird vor Produktion entfernt | – |
| 2026-12-03 | i18n: `en` unter `/`, `de` unter `/de/` konfiguriert; HR/IT später ergänzbar | Lt. Freigabe; Struktur erlaubt weitere Sprachen | – |
