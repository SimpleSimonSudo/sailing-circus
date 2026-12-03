# Open questions

Status: 🔴 blockiert MVP · 🟡 wichtig, nicht blockierend · 🟢 beantwortet

| # | Frage | Empfehlung | Status |
|---|---|---|---|
| 1 | **Design-Freigabe**: Schriftpaarung (A/B/C), Hero-Konzept (Cinema / Programmheft) + Bild, Wortmarke, Palette | A · Fraunces + Manrope; Hero A „Cinema“ mit Boote+Ring auf der Startseite, B „Programmheft“ für `/partner` | 🟢 A / Hero A (+B für /partner) / Palette ok; Vorhang überarbeiten |
| 2 | **Impressum**: Medieninhaber ist Manuel – aber die Anschrift ist von Simon Schneider in **Stadtbergen (DE)**. Laut § 25 MedienG/§ 5 ECG braucht es Name + Anschrift des **Medieninhabers**. Wessen Name + Anschrift genau? Gibt es eine UID / Gewerbe (Manuel Visual)? | Medieninhaber = Manuel Schneider mit **seiner** ladungsfähigen Anschrift (oder eine Anschrift, unter der er erreichbar ist) | 🔴 |
| 3 | ⏳ (Zone in Cloudflare angelegt, Nameserver-Wechsel bei Variomedia beantragt) **DNS**: Wo liegt `sailing-circus.at` (All-Inkl?). Workers-Custom-Domains brauchen die Zone bei Cloudflare → Nameserver-Umzug, dabei **MX/SPF/DKIM von All-Inkl 1:1 übernehmen**. Ok? | Zone zu Cloudflare (kostenlos), Records vorher exportieren, ich prüfe die Liste mit dir | 🔴 |
| 4 | **Formular-Versand**: Resend (Free 3.000 Mails/Monat, API-Key, DNS-Records für Absender) vs. Cloudflare Email Routing (kollidiert mit All-Inkl-MX) | **Resend** (oder Postmark), Mails an contact@sailing-circus.at | 🔴 |
| 5 | Telefonnummer öffentlich auf der Website? | **Nein** (Auftraggeber, 2026-12-03): private Handynummer, komplett entfernt – auch aus Impressum und `site.ts` | ✅ |
| 6 | (später) Crew-Fotos: **Johy, Laura, Simon, Selfie-Person** – Namen, Rollen (Skipper/Artist?), Freigabe zur Veröffentlichung? | Karten mit Name + Rolle; bis dahin „Artists to be announced“ | 🟡 |
| 7 | `FireOnSurfboat.png` – KI oder echt? | KI → Label | 🟢 KI |
| 8 | Dritte Partner-Option für Marken ohne Boote: **„Crew partner / Supplier – gear, props or support. Let's talk.“** ok? | Ja, dezent als drittes, kleineres Ticket | 🟡 |
| 9 | Proposal-PDF öffentlich downloadbar auf /partner? | Ja, aber erst nach Formular (Mail-Link) – erhöht Leads | 🟡 |
| 10 | Bestätigungsmail an Absender mit Proposal-Link? | Ja | 🟡 |
| 11 | Instagram-/Social-Links für den Footer? | – | 🟡 |
| 12 | Kroatisch/Italienisch: im Header von CLAUDE.md erwähnt, im Phasenplan nicht. Wann? | Nach DE (Phase 3b), v. a. /partner für HR/IT-Charterfirmen | 🟡 |
| 13 | Filmlänge „around 15 minutes“ und Bootsgröße „40 ft or more“ – ok? | siehe DECISIONS.md | 🟡 |
| 14 | „7k+ followers“ – Formulierung ok? | – | 🟡 |
| 15 | Darf der Name des Drehbuchautors genannt werden? | Aktuell unbekannt → bleibt „award-winning screenwriter“ | 🟢 (vorerst) |
| 16 | Sprachen EN `/` + DE `/de/` | – | 🟢 |
| 17 | Öffentliche Mail: contact@sailing-circus.at | – | 🟢 |
| 18 | Video-Links IGNIS / KINDLING / Showreel | verifiziert | 🟢 |
| 19 | Logo/Teaser vorhanden? → nein, typografische Wortmarke | Vorschlag auf /design | 🟢 |
| 20 | **Impressum-Daten bestätigen**: Medieninhaber Manuel Schneider, c/o Simon Schneider, Pappelweg 8, 86391 Stadtbergen – passt das so? (Entwurfs-Banner bis dahin sichtbar, `site.legal.draft`) | siehe Antwort im Chat | 🔴 |
| 21 | **Einwilligungstext** im Formular freigeben: „I'd like to receive the partnership proposal and be contacted about The Sailing Circus by email. I can withdraw this at any time.“ | – | 🔴 |
| 22 | Datenschutzerklärung (Entwurf) prüfen – v. a. Mail-Hoster ergänzen | – | 🔴 |
| 23 | Vorhang: Was überzeugt nicht (Tempo, Optik, Idee an sich)? | Neue Varianten in Phase 5 | 🟡 |
| 24 | `worker/partners.json` befüllen: Slug → Firmenname für die Briefe (QR-Codes `sailing-circus.at/partner?for=<slug>`) | – | 🟡 |
