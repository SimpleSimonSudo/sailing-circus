# The Sailing Circus – Website

Website für **sailing-circus.at**: Astro (statisch) → Cloudflare Workers (Static Assets).
Projektbriefing: [`CLAUDE.md`](CLAUDE.md) · Deploy: [`docs/DEPLOY.md`](docs/DEPLOY.md)

## Lokal starten

```bash
npm install
npm run dev        # http://localhost:4321  ·  Design-Vergleich: /design
npm run build      # Typecheck + Build nach dist/
npm run preview    # Build lokal ansehen
```

Node ≥ 22.

## Texte & Fakten ändern

- **Alle Fakten** (Daten, Länge, Kontakt, Video-Links …): `src/content/site.ts` – eine Stelle,
  alle Seiten übernehmen es.
- Seitentexte EN/DE: `src/content/en/…`, `src/content/de/…` (ab Phase 2/3).

## Bilder

- Originale liegen lokal in `Sailing_Circus_Pics/` (+ Partnership-`.pptx`) und sind **nicht** im Git.
- `npm run images` erzeugt verkleinerte Arbeitskopien in `src/assets/images/` (nie hochskaliert).
  Neue Bilder: Zuordnung in `scripts/prepare-images.mjs` ergänzen.
- Inventar & Echt/KI-Status: `docs/IMAGE_INVENTORY.md`. KI-Bilder bekommen immer das Label
  „AI concept“.

## Screenshots zur Selbstkontrolle

```bash
npm run preview            # in einem Terminal
npm run shots -- http://localhost:4321 / /design   # → screenshots/
```

## Doku

**Aktueller Stand & nächste Schritte: [`docs/STATUS.md`](docs/STATUS.md)**

`docs/DECISIONS.md` · `docs/OPEN_QUESTIONS.md` · `docs/IMAGE_INVENTORY.md` · `docs/DEPLOY.md`
