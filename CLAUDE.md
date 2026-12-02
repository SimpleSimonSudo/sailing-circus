# CLAUDE.md – Website „The Sailing Circus“ (sailing-circus.at)

> Diese Datei ist die Arbeitsgrundlage für die Entwicklung der Website. Sie enthält Kontext, Fakten, Texte, Designrichtung, Technik und Arbeitsregeln.
> Arbeitssprache mit dem Auftraggeber: **Deutsch**. Website-Texte: **Englisch (Hauptsprache) + Deutsch + Kroatisch + Italienisch**.
> Stand: 2. Dezember 2026.

---

## 0. TL;DR

- Ziel: Eine **außergewöhnlich hochwertige, emotionale Website**, die **Sponsoren gewinnt** (v. a. Charterfirmen für 2 Segelboote) und **Förderanträge** als seriöse Projekt-Referenz unterstützt.
- Besucher sollen in den ersten Sekunden begeistert sein und Partner werden wollen. **Professionalität steht über allem**; das Zirkushafte ist Würze, kein Gimmick.
- Stack: **Astro (statisch) → GitLAb (privat) → mirror to Github→ Cloudflare (Git-Integration, Auto-Deploy)**.
- Bilder liegen in `Sailing_Circus_Pics/` (Originale aus der Partnership-Präsentation). **Optimal nutzen, nie verändern, nie hochskalieren.**
- **Zeitdruck:** Briefe mit QR-Code an Sponsoren gehen ab Mitte/Ende Dezember 2026 raus → **MVP (Startseite + /partner + Impressum/Datenschutz) muss zuerst live sein.**
- Arbeite selbstständig, reflektiere jede Vorgabe dieser Datei kritisch, und **unterbrich bei den in Abschnitt 2 genannten Punkten aktiv und frag nach.**

---

## 1. Projekt in Kürze

**THE SAILING CIRCUS** – *A short documentary about a troupe of artists who set sail to take the circus ring out to sea.*

- Stilisierter Hybrid-Dokumentarfilm: echte Stunts + geskriptete, humorvolle Szenen + Erzähler (Narrator).
- Eine Clown-/Zirkustruppe segelt mit zwei Segelbooten los und macht die Boote zur Manege. Durchgehende Mission vom ersten Tag auf See bis zur finalen Show.
- Wie ein Skifilm lebt der Film von seinen „Athlete Parts“: Artisten hängen an den Masten, jonglieren Feuer auf dem Surfboard, performen unter Wasser. Gefilmt von nah, vom Wasser, mit Drohne und unter Wasser.
- Drehbuch wird mit einem preisgekrönten Drehbuchautor entwickelt.
- Leidenschaftsprojekt: keine Agentur, kein Kunde – Filmemacher und Artisten, großteils aus **Innsbruck**.
- Produktion: **„A Manuel Visual Production“**.
- **Dreh:** 21. Juni – 4. Juli 2027 auf See (Adria/Mittelmeer; Region noch offen – nicht festlegen).
- **Festivalrun 2028**, Hauptziel: **International Ocean Film Tour**.

---

## 2. Arbeitsweise & Autonomie (WICHTIG)

### 2.1 Grundhaltung
- Du arbeitest **weitgehend selbstständig** in den Phasen aus Abschnitt 12. Kleine und mittlere Entscheidungen (Code-Struktur, Komponenten, Abstände, Animation-Timing, Bildzuschnitte) triffst du selbst.
- Alle Vorgaben in dieser Datei sind **gut begründete Startwerte, keine Dogmen**. Wenn du beim Bauen merkst, dass etwas nicht funktioniert oder es eine klar bessere Lösung gibt: **reflektiere, entscheide begründet, dokumentiere** – oder frag, wenn es unter 2.2 fällt.
- Denk wie ein **Senior-Designer + Senior-Frontend-Entwickler + Marketing-Stratege** zugleich: Würde ein Marketingleiter einer Charterfirma nach 30 Sekunden auf dem Handy sagen „Da will ich dabei sein“?

### 2.2 Hier STOPPST du und fragst (mit kurzer Begründung + Empfehlung + Alternativen)
1. **Fakten-Widersprüche oder fehlende Fakten**, die öffentlich sichtbar würden (siehe Abschnitt 4.3 – bekannte offene Punkte).
2. **Rechtliches:** Impressum-Daten, Datenschutzerklärung, Bildrechte, Kennzeichnung von KI-Bildern, Einwilligungstexte im Formular.
3. **Gestalterische Grundsatzentscheidungen:** Schriftwahl, finale Farbpalette, Hero-Konzept, Signature-Animation → **zeige 2–3 Varianten** (z. B. als Seite `/_design` im Dev-Server oder Screenshots) bevor du alles darauf aufbaust.
4. **Neue Kosten oder Accounts** (z. B. Mail-API, Vimeo, kostenpflichtige Fonts, Cloudflare-Bezahldienste).
5. **Bilder**, deren Herkunft (echt vs. KI) oder Eignung unklar ist, oder wenn ein wichtiges Motiv fehlt.
6. **Alles, was Texte inhaltlich verändert** (neue Versprechen an Sponsoren, Zahlen, Namen, Festivals). Sprachliches Glätten ist ok, inhaltliche Änderungen nicht.
7. **Deployment-/DNS-Schritte**, die die Live-Domain oder die E-Mail-Zustellung betreffen könnten (MX-Records!).
8. Wenn du merkst, dass eine Vorgabe dieser Datei **dem Ziel schadet**.

### 2.3 Hier fragst du NICHT, sondern entscheidest
- Technische Implementierungsdetails, Dateistruktur, Komponentenschnitt, CSS-Architektur.
- Bildzuschnitte/Fokuspunkte, Reihenfolge von Bildern innerhalb einer Sektion.
- Micro-Interactions, Timing, Hover-Zustände – solange sie den Designprinzipien (Abschnitt 6) folgen.

### 2.4 Dokumentation
- `docs/DECISIONS.md`: jede relevante Entscheidung (Datum, Entscheidung, Begründung, verworfene Alternativen).
- `docs/OPEN_QUESTIONS.md`: offene Fragen an den Auftraggeber, mit Status.
- `docs/IMAGE_INVENTORY.md`: Bildinventar (siehe Abschnitt 7).
- Am Ende jeder Phase: kurze Zusammenfassung im Terminal (was gebaut, was offen, was du als Nächstes vorschlägst) + `git commit` mit sprechender Nachricht. **Pushen nach `main` nur nach Freigabe**; Arbeit auf Feature-Branches → Cloudflare-Preview-URL zum Anschauen.

### 2.5 Fragen zum Start (vor Phase 1 stellen, gebündelt) mit antworten
1. Sprachen: EN als Hauptsprache unter `/`, DE unter `/de/` – passt das? Ja passt
2. Welche Kontakt-E-Mail soll öffentlich stehen? contact@sailing-circus.at
3. Impressum: Name, ladungsfähige Anschrift, ggf. Verein/UID – wer ist Medieninhaber? Simon Schneider, PAppelweg 8, 86391 Stadtbergen. Medieninhaber ist Manuel
4. Links zu **IGNIS**, **KINDLING** und **Manus Showreel** (Vimeo/YouTube-URLs)?
https://youtu.be/fAwlCypYBWE
https://vimeo.com/1214282101?share=copy&fl=sv&fe=ci
https://vimeo.com/1190718317?share=copy&fl=sv&fe=ci

5. Gibt es schon einen Teaser/Clip oder Logo/Wortmarke? Nein noch nicht
6. Die offenen Fakten aus Abschnitt 4.3.

---

## 3. Ziele & Zielgruppen

### 3.1 Primärziel: Sponsoren gewinnen
| Zielgruppe | Was sie wissen will | Was sie tun soll |
|---|---|---|
| **Charterfirmen / Bootsbesitzer** (wichtigste!) | Wie werden meine Boote gezeigt? Ist es sicher? Was bekomme ich? Wer sind die? | Formular „Send me the full proposal“ / Kontakt aufnehmen |
| **Marken** (Outdoor, Segel-Ausrüstung, Rigging wie AUSTRIALPIN, Feuer-Props wie Firetoys, Tiroler Firmen, Banken) | Passt das zu meiner Marke? Welche Content-Rechte? Reichweite? | dito |

Viele kommen **über einen QR-Code auf einem Brief** („Eintrittskarte an Bord“) → **auf dem Handy**, mit Neugier, aber wenig Zeit.

### 3.2 Sekundärziel: Förderungen unterstützen
Förderstellen (BMWKMS – Innovativer Film, Land Tirol, Stadt Innsbruck; Antragsfrist BMWKMS 31.1.2027) sollen eine **seriöse Projekt-URL** vorfinden: Logline, Synopsis, Team, bisherige Arbeiten, Zeitplan, Pressekit. **Keine Budgetzahlen veröffentlichen.**

### 3.3 Tertiär
Festivals, Presse (Yacht, Yachtrevue, Tirol-Medien), künftige Crew/Artisten, Publikum (Premiere Innsbruck).

### 3.4 Rechtlicher Hintergrund, der das Design beeinflusst
Unaufgeforderte Werbe-Mails an Firmen sind in AT/DE heikel. Die Website ist daher der Ort, an dem Firmen **selbst aktiv anfragen** („Send me the proposal“). Das Formular dokumentiert diese Anfrage/Einwilligung. → **Das Formular ist die wichtigste Conversion der Seite.**

---

## 4. Fakten (Single Source of Truth)

Alle Fakten zentral in `src/content/site.ts` (oder JSON) ablegen, damit sie an einer Stelle geändert werden.

### 4.1 Gesichert
- Titel: **The Sailing Circus**
- Tagline: *A short documentary about a troupe of artists who set sail to take the circus ring out to sea.*
- Produktion: *A Manuel Visual Production*
- Dreh: **21 June – 4 July 2027**
- Gesucht: **zwei Segelboote**, idealerweise gleiches Modell; *a boat with some history: lived-in on the outside, solid on the inside. Charm and character matter more to us than shine.*
- Crew-Kern: **3 Skipper, 3 Artisten, 1 Regisseur, 1 Drehbuchautor**; dazu ein Netzwerk von Musikproduzenten bis Luftakrobaten.
- Team-Basis: Innsbruck, Tirol, Österreich (internationale Mitglieder).
- Kontakt (lt. PDF): Manuel Schneider · kontakt@manuel-visual.com · +49 152 33 82 97 12 → **vor Veröffentlichung bestätigen lassen (2.5 Frage 2).**
- Festivalrun 2028. Hauptziel International Ocean Film Tour.

### 4.2 Personen
- **Manuel Schneider – Head of Film.** Kommt aus der Skifilm-Produktion, arbeitete in Crews für Projekte von Red Bull und The North Face. Neben Freelance-Arbeit drei Monate auf See mit Sea Shepherd (Kamera + Drohne an Bord). Liebt Passionsprojekte, arbeitet regelmäßig mit Zirkusartisten.
- **Valeria Alegria – Head of Circus.** Internationale Performerin, Gründerin von Innsbrucks **Innsfire**, Erfahrung in Europa und Argentinien. Spezialisiert auf Feuer, Multi-Hula-Hoop, Clowning, physisches Theater; stark in Moderation, Körpersprache, Publikumsarbeit, Kostümdesign, Face Painting, Showkreation und Bewegung vor der Kamera.
- Weitere Crew-Mitglieder: **Namen/Fotos fehlen** (im PDF nur Platzhalter-Thumbnails) → Komponente so bauen, dass Crew-Karten leicht ergänzt werden können; bis dahin elegante Lösung ohne Platzhalter-Gesichter (z. B. „The crew: 3 skippers · 3 artists · director · screenwriter“ typografisch). -> im ordner sind schon ein paar mehr bilder Artists To be announced
- Rechtliche Hinweise zu Markennamen (Red Bull, The North Face, Sea Shepherd): nur als **Fließtext in der Bio**, **keine Logos**.

### 4.3 Bekannte Unstimmigkeiten – (antworten für jetzt)
| Thema | Problem | Vorgehen |
|---|---|---|
| Filmlänge | PDF sagt einmal **15–20 min**, einmal **10–15 min** | Fragen. Bis zur Antwort Platzhalter in `site.ts` + TODO | (überlege selbst was realistisch ist)
| Bootsgröße | „Two sailboats of **???ft** or more“ | Fragen. Bis dahin Satz ohne Fußangabe | (neme hier eine standart länge für segelboote)
| Reichweite | „7k followers“ vs. „+7k followers“ | Vereinheitlichen auf „7k+“ – Formulierung bestätigen lassen |
| „Award-winning screenwriter“ | Name nicht bekannt | So lassen, nicht ausschmücken; fragen, ob Name genannt werden darf | (gerade nicht bekannt)
| Drehgebiet | Nicht festgelegt (Kroatien wahrscheinlich, aber offen) | Neutral „the Mediterranean“ / „at sea“ – fragen | (genau das hängt von den sponsoren ab)

---

## 5. Inhalte (Originaltexte, Englisch)

Texte stammen aus der Partnership-Präsentation. Du darfst sie **sprachlich für das Web verdichten** (kürzere Sätze, scanbar), aber **inhaltlich nichts hinzuerfinden**. Schreibfehler im Original korrigieren. Deutsche Übersetzungen erstellst du selbst (natürliches, hochwertiges Deutsch, österreichische Leser mitdenken, „Jänner“ statt „Januar“ nur in AT-spezifischen Kontexten – im Zweifel neutral).

### 5.1 The movie / For your brand / Our passion
- **The movie:** A 15–20 minute *(→ 4.3!)* stylized documentary about our troupe of circus artists sailing out to sea and turning their boats into a circus ring. Scripted scenes and a narrator add the humor and the look.
- **For your brand:** Your brand sails with the troupe and becomes part of the adventure. On top, you receive a sponsor cut, social clips and photos made for your own channels.
- **Our passion:** This project is driven purely by our love for making films, creating together and performing. No agency and no client behind it, just a team of filmmakers and artists who are all fired up by the same idea.

### 5.2 Behind the curtain
The Sailing Circus is a hybrid documentary. Real stunts meet scripted scenes with a narrator. One overarching story ties it all together: a clown troupe on its voyage to bring the circus ring out to sea.

### 5.3 The stunts
Like a ski movie, the film lives from its athlete parts. Our performers hang from the masts, juggle fire on a surfboard, and perform under water. Every stunt is real and developed together with the artists. We film them up close, from the water, from above with drones and below the surface, capturing the moment as it unfolds.

### 5.4 Narrated scenes
At its heart, the film follows one clear goal: a mission the troupe works towards from the first day at sea to the final show while encountering obstacles and funny moments on the way. We are developing this storyline with an award-winning screenwriter. Scripted scenes bring the humor along the way, from a hippie sailboat full of clowns arriving in a harbor of luxury yachts to a clown fishing another clown instead of a fish. Fixed scenes give the story structure, while leaving room for the spontaneous moments that only happen with a bunch of crazy circus people.

### 5.5 Who we are
Our team brings together filmmakers and circus artists from around the world, most of us based in Innsbruck. Some work in their craft full-time, others part-time. Together we combine experience in film, acrobatics, fire flow and aerial arts to create something unique at sea.
- **The crew:** The core crew is on board: three skippers, three artists, a director and a screenwriter, all fully committed and already at work. A wide network of collaborators, from music producers to aerial artists, completes the team.

### 5.6 Our work
We've worked together before. Here's a glimpse of what we've already created.
- **IGNIS** – A mystical short film following Enja on her quest to reunite scattered artifacts and vanquish the darkness.
- **KINDLING** – A quiet, sensual short film in which one fire dancer awakens another through paint, flame, and movement.
- **Beyond the circus: Manu's showreel** (Showreel 2026)
→ Links fehlen (2.5 Frage 4).

### 5.7 The partnership
- **Your boats as the stage:** In “The Sailing Circus”, the boats are the troupe's home, rehearsal space and circus ring. Your fleet appears in every chapter of the film: sailing side by side, rigged for the trapeze, in the background of a fire show on the beach.
- **What we're looking for:** Two sailboats of ???ft *(→ 4.3)* or more, ideally the same model · 21 June – 4 July 2027 · A boat with some history: lived-in on the outside, solid on the inside. Charm and character matter more to us than shine.

**What you get**

| Option 1: **Main partner** – *Boats provided in full* | Option 2: **Partner** – *Boats at a reduced rate* |
|---|---|
| Dedicated footage of your fleet: drone, sailing, details and interior | Selected footage and photos of your fleet, captured during the shoot |
| 20–30 photos for website, catalogue and booking platforms | 1–2 social clips |
| 2–3 social clips | Name in the end titles |
| Sponsor cut of the film | Exposure through the crew's and artists' social channels (7k+ followers) |
| Own title card in the credits | Exposure at our own screenings of the film |
| Exposure through the crew's and artists' social channels (7k+ followers) | Bonus: festival exposure if selected |
| Exposure at our own screenings of the film | |
| Bonus: festival exposure if selected | |

**Hinweis/Reflexion:** Die Optionen sind auf **Boote** zugeschnitten. Marken ohne Boote (Ausrüster, Props, Banken) brauchen einen dritten Weg. Schlage eine dezente dritte Variante vor, z. B. **„Crew partner / Supplier – gear, props or support. Let's talk.“**, aber **frag vor der Veröffentlichung** (inhaltliche Änderung, 2.2 Punkt 6).

### 5.8 Safe hands on board
- **Rigging:** an experienced rigger installs the trapeze, approved with you in advance. No permanent changes to the boat.
- **Fire:** no fire spinning on or near the boats. Torches and fire breathing follow a safety plan with a dedicated safety person, agreed with you in advance.
- **Insurance:** production and accident insurance covering all stunts, plus the standard deposit.
- **Crew:** three experienced skippers on board at all times.

→ Für Charterfirmen der **wichtigste Vertrauensblock**. Prominent, ruhig, klar gestalten (keine verspielte Typo hier).

### 5.9 From script to screen – Timetable
| Phase | Item | Zeitraum (lt. PDF-Gantt) |
|---|---|---|
| **Pre-production** | Script, story, style development | Dec 2026 – Mar 2027 |
| | Public funding applications & decisions | Dec 2026 – Jan 2027, Mar – Apr 2027 |
| | Sponsor partnerships | Dec 2026 – Apr 2027 |
| | Crew finalized | Dec 2026 – Mar 2027 |
| | Costumes & props | Feb – May 2027 |
| | Stunt planning & rehearsals | Mar – Jun 2027 |
| **Shoot** | Shoot at sea | 21 Jun – 4 Jul 2027 |
| **Post-production** | Sponsor photos | Jul 2027 |
| | Rough cut | Jul – Sep 2027 |
| | Teaser | Sep 2027 |
| | Picture lock, grading, sound & music | Sep – Oct 2027 |
| | Sponsor cut & social clips delivered | Nov – Dec 2027 |
| **Festivals & release** | Festival submissions | Oct – Nov 2027 |
| | Premiere in Innsbruck | Dec 2027 |
| | Festival run | Dec 2027 – 2028 |
| | Sponsor cut public & online release | 2028 |

Darstellung: eleganter, responsiver Zeitstrahl (auf Mobile vertikal). Optional „You are here“-Marker anhand des aktuellen Datums (Build-Zeit reicht).

### 5.10 Festivals
We are making the film for a festival run in 2028, with the International Ocean Film Tour as our main goal. Alongside it, we target festivals in three worlds: the ocean, short film and the circus.
- **Main target – International Ocean Film Tour:** ocean documentaries on tour through cinemas across Europe. 300+ cities in 7 countries.
- **Ocean film festivals:** CINEMARE Kiel (Europe's biggest annual ocean film festival) · International Ocean Film Festival San Francisco (CINEMARE's partner festival in the US)
- **Short film festivals:** VIENNA SHORTS (Oscar-, BAFTA- and EFA-qualifying) · Odense International Film Festival (Denmark's oldest film festival) · Diagonale (the festival of Austrian film)
- **Circus:** Circus & Film network (Cologne)

**Wichtig:** Formuliere klar als **Ziele** („we're aiming for“), nie als Auswahl/Zusage. **Keine Festival-Logos** (Markenrechte, und es wäre irreführend).

### 5.11 Closing line
**Come aboard and help us bring a little joy to the world.**

---

## 6. Design

### 6.1 Konzept: „Das Programmheft“
Die Website ist wie das **Programmheft einer Zirkusvorstellung, gestaltet von einem Filmstudio**: hochwertig, cineastisch, mit warmem Humor. Referenzgefühl: Festival-Film-Website × Wes-Anderson-Wärme × hochwertiges Outdoor-Filmmarketing. **Nicht:** Kinderzirkus, Comic, Clip-Art, Konfetti.

**Prinzipien**
1. **Bilder tragen.** Große, randlose Bilder; Typografie gibt Haltung. Wenig UI-Schnickschnack.
2. **Ein Signature-Moment, nicht zehn.** Das Besondere sitzt an wenigen Stellen (siehe 6.4).
3. **Ruhe bei Vertrauensthemen.** Safe hands, Partner-Optionen, Formular: klar, sachlich, großzügig.
4. **Mobile first.** Der QR-Scan passiert am Handy. Jede Sektion muss dort perfekt sein.
5. **Humor in Mikrotexten** (z. B. Formular-Erfolgsmeldung, 404-Seite „This clown fell overboard“), nicht in der Struktur.

### 6.2 Farben (Startwerte – aus Präsentation abgeleitet, finale Palette vorschlagen und bestätigen lassen)
Der Gantt-Zeitplan im PDF hat bereits eine stimmige Palette; ergänzt durch die Bildwelt:

| Rolle | Ton | Startwert (anpassen nach Bildanalyse) |
|---|---|---|
| Papier / Hintergrund | warmes Creme/Off-White (Programmheft) | ~`#F6F1E7` |
| Text / Tinte | tiefes Navy, fast schwarz | ~`#1C2B36` |
| Akzent 1 – Zirkusrot | Rost-/Ziegelrot der Kostümstreifen | ~`#B5452F` |
| Akzent 2 – Meer | gedecktes Petrol/Teal | ~`#2F6F73` |
| Akzent 3 – Gold/Senf | Abendlicht, Manegengold | ~`#C99A3A` |
| Dunkle Sektionen | Nacht/Feuer-Bilder: fast schwarz, warm | ~`#0F0D0B` |

- Kontraste **WCAG AA** einhalten (Text auf Creme, Text auf Bildern mit Verlauf/Scrim).
- Rot sparsam: Akzente, Linien, Ticket-Details, Hover. Kein großflächiges Rot.
- Streifenmuster (Rot/Creme) als **wiederkehrendes Motiv** in Details (Vorhang, Ticket-Rand, Trennlinien) – dezent.

### 6.3 Typografie
- **Display:** charaktervolle Serife mit Präsenz (das PDF nutzt eine kräftige Serifen-Versalie für den Titel). Kandidaten zum Vergleichen, z. B. *Fraunces*, *Playfair Display*, *DM Serif Display*, *Instrument Serif*, *Gloock* – oder eine Zirkus-/Plakat-anmutende Serife mit Kontrast. Versalien mit Laufweite für Titel/Kapitelmarken.
- **Text:** klare, gut lesbare Sans (PDF nutzt Montserrat). Prüfe, ob etwas Feineres besser wirkt (z. B. *Inter*, *Manrope*, *General Sans*, *Satoshi* – Lizenz prüfen!).
- **Kapitelmarken** („ACT I — THE IDEA“) klein, gesperrt, Versalien – wie Programmheft/Filmabspann.
- **Fonts selbst hosten** (keine Google-Fonts-CDN-Einbindung – DSGVO). Nur benötigte Schnitte, `font-display: swap`, Subsetting, Preload der Display-Schrift.
- → **2–3 Schriftpaarungen als Vergleich zeigen und Freigabe holen** (2.2 Punkt 3).

### 6.4 Signature-Elemente
1. **Vorhang-Intro im Hero:** Beim ersten Laden öffnet sich ein rot-cremefarben gestreifter Manegenvorhang (CSS/SVG, kein Video) und gibt das Hero-Bild frei. ≤ 1,2 s, nicht blockierend (Inhalt ist dahinter schon geladen), nur beim ersten Besuch pro Session, `prefers-reduced-motion` → kein Vorhang. **Darf LCP nicht verschlechtern** (Hero-Bild ist LCP-Element und muss sofort laden).
2. **Hero-Bewegung:** Bis es einen Teaser gibt (lt. Plan Sep 2027), Hero als Bild mit subtiler Bewegung (langsamer Ken-Burns/Parallax; optional dezentes Schwingen des Trapez-Rings nur wenn es wirklich hochwertig aussieht – sonst weglassen). Vorbereitung für späteren Video-Loop einbauen (Komponente akzeptiert optional `video`).
3. **Partner-Optionen als Eintrittskarten (Tickets):** zwei (ggf. drei) Ticket-Karten mit Abriss-Perforation, Seriennummer-Optik, „ADMIT ONE“, „Departure 21.06.2027“. Muss als Karte trotzdem sachlich lesbar bleiben (Liste der Leistungen klar). Gleiches Motiv wie die gedruckte Karte im Sponsorenbrief → Wiedererkennung.
4. **Kapitel als „Acts“** in Navigation und Sektion-Köpfen.

Alles andere: zurückhaltend. Scroll-Reveals nur sanft (Opacity/kleiner Translate), keine Scroll-Hijacking, kein Parallax-Exzess.

### 6.5 Logo / Wortmarke
Kein Logo bekannt → frag (2.5 Frage 5). Falls keins: **typografische Wortmarke** „THE SAILING CIRCUS“ in der Display-Schrift, optional kleines Zeichen (z. B. Trapez-Ring oder Wimpel) als SVG. Als Favicon/OG-Basis nutzbar. Vorschlag zeigen.

---

## 7. Bilder (`Sailing_Circus_Pics/`)

### 7.1 Vorgehen
1. **Inventar erstellen** (`docs/IMAGE_INVENTORY.md`): Dateiname, Auflösung, Seitenverhältnis, Motiv (kurz), **echt oder KI**, Stimmung (hell/Tag vs. dunkel/Feuer), Eignung (Hero / Vollbild / Raster / Portrait / Thumbnail), vorgesehener Einsatzort. Bilder dazu selbst anschauen.
2. **Originale nie verändern oder löschen.** Arbeitskopien mit sprechenden Namen nach `src/assets/images/...` (z. B. `hero-two-boats-trapeze.jpg`). Astro `<Image>`/`<Picture>` erzeugt AVIF/WebP + responsive `srcset`.
3. **Nie hochskalieren.** Wenn ein Bild für den geplanten Einsatz zu klein ist → kleiner einsetzen oder anders verwenden und notieren.
4. **Fokuspunkte** pro Bild definieren (`object-position`), damit Zuschnitte auf Mobile (Hochformat!) funktionieren. Jedes Hero-/Vollbild auf 375 px Breite prüfen.
5. **Alt-Texte** für alle Bilder schreiben (EN + DE), beschreibend, nicht werblich.
6. Fehlende Motive in `OPEN_QUESTIONS.md` notieren.

### 7.2 KI-Bilder kennzeichnen (Pflicht)
Die Präsentation markiert KI-generierte Konzeptbilder mit „AI“. Auf der Website:
- Dezentes Label **„AI concept“** auf jedem KI-Bild (kleine Versalien, Ecke, halbtransparent) + einmaliger Hinweis (z. B. im Footer/Hero: „Images marked AI concept are generated visuals showing the intended look of the film.“).
- Grund: Glaubwürdigkeit bei Förderstellen, Festivals und Sponsoren; Transparenz.
- Ist unklar, ob ein Bild echt oder KI ist → **fragen**.

### 7.3 Bekannte Motive aus der Präsentation (Zuordnung anhand der Dateien verifizieren)
| Motiv | Echt/KI (lt. PDF) | Vorschlag Einsatz |
|---|---|---|
| Zwei Segelboote, dazwischen Luftring/Trapez mit Artistin, Abendlicht, Küste | KI | **Hero** (stärkstes Bild) und/oder „Your boats as the stage“ |
| Clownin mit roter Nase unter Wasser, gestreiftes Kostüm, Fische | KI | Act I / The Idea |
| Clownin mit Faust in Kamera (Fisheye), Deck, Crew im Hintergrund | KI | „Behind the curtain“ – großes Vollbild, sehr stark, humorvoll |
| Feuer-Hula-Hoop-Artistin, dunkel | echt (vermutlich) | Stunts-Raster |
| Acro-Balance auf SUP vor Segelboot | KI (Label im PDF) | Stunts-Raster |
| Handstand/Akrobatik zwischen Segeln an Bord | echt (vermutlich) | Stunts-Raster |
| Zwei Clowns mit Fackel bei Nacht, Hafen | KI | Narrated scenes |
| Clowns auf Hippie-Segelboot zwischen Luxusyachten | KI | Narrated scenes (die Pointe!) |
| Clown jongliert unter Wasser mit Keulen und Ringen | KI | Narrated scenes |
| Feuerartisten im Rauch, Nacht | echt | „Who we are“ – dunkles Vollbild |
| Porträt Manuel Schneider (s/w) | echt | Team |
| Porträt Valeria Alegria (s/w, Bühne) | echt | Team |
| Crew-Thumbnails (wiederholt, Platzhalter) | echt, aber Platzhalter | **nicht als Crew darstellen** – fragen |
| IGNIS-Stills (4), KINDLING-Stills (5), Showreel-Thumbnail | echt | „Our work“ – filmische Still-Strips im 2.39:1-/16:9-Look |
| Clownin begrüßt Hafenmeister/Yachtbesitzer per Handschlag am Steg | KI | **Partnership-Opener** – perfekt für Charterfirmen |
| Feuerhände über Wasser, Spiegelung | echt (vermutlich) | „Safe hands on board“ (Bildwitz!) |
| Feuerkreis, Artistin in der Mitte, Kamera | echt | „From script to screen“ |
| Kinosaal, Leinwand zeigt die zwei Boote mit Trapez | KI (vermutlich) | Festivals |
| Zwei Jongleure auf zwei Bugspitzen, Keulen fliegen, Sonnenuntergang | KI | **Finale / Kontakt** |

Dunkle Feuerbilder und helle Meeresbilder bewusst **rhythmisch abwechseln** (Tag-Sektionen auf Creme, Nacht-Sektionen auf Dunkel) – gibt der Seite Dramaturgie wie ein Film.

### 7.4 OG-/Social-Bilder
Eigene Open-Graph-Bilder (1200×630) für Start, /partner, /press – aus Hero-Bild + Wortmarke. Gut lesbar in WhatsApp/LinkedIn-Vorschau.

---

## 8. Informationsarchitektur

### 8.1 Startseite `/` (eine durchgehende Scroll-Seite)
| # | Sektion | Inhalt | Ziel |
|---|---|---|---|
| 0 | **Hero** | Vorhang-Intro, Hero-Bild, Wortmarke, Tagline, „A Manuel Visual Production“, Meta-Zeile „Shooting at sea · 21 June – 4 July 2027“, CTA **„Become a partner“** + sekundär „Discover the film“ | Sofortige Begeisterung |
| I | **The Idea** | The movie / For your brand / Our passion (3 kurze Blöcke) | In 20 s verstanden |
| II | **The Stunts** | Großes Bildraster, Text 5.3, Kernsatz „Every stunt is real.“ hervorheben | Wow / Athlete Parts |
| III | **The Story** | Behind the curtain + Narrated scenes, die 3 Szenenbilder mit Bildunterschriften (z. B. „A hippie sailboat in a harbor of luxury yachts“) | Humor + Drehbuchqualität |
| IV | **The Troupe** | Who we are, Manu + Valeria, Crew-Zusammensetzung, Our work (IGNIS, KINDLING, Showreel) | Vertrauen in Können |
| V | **Come Aboard** | Partnership-Opener-Bild, Your boats as the stage, What we're looking for, **Tickets** (Optionen), **Safe hands on board** | Kern-Conversion |
| VI | **The Voyage** | Timetable + Festivals | Professionalität, Reichweite |
| VII | **Finale** | Jongleur-Bild, „Come aboard and help us bring a little joy to the world.“, **Formular**, direkter Kontakt (Person, Mail, Telefon) | Conversion |
| – | Footer | Wortmarke, Kontakt, Instagram-Links (falls vorhanden – fragen), Impressum, Datenschutz, Press, Sprachumschalter, AI-Hinweis | |

Navigation: schlank, sticky nach Scroll, Acts als Sprungmarken, rechts immer sichtbarer CTA „Become a partner“. Mobile: Burger/Overlay im Programmheft-Stil.

Optional später: **„Partners on board“**-Logoleiste – **erst anzeigen, wenn es echte Partner gibt** (leere Platzhalter wirken schwach). Ebenso Förderlogos („Supported by“) **nur nach Zusage**.

### 8.2 `/partner` – QR-Landing (MVP-kritisch)
- Für Besucher aus dem Brief. Kompakt: Hero (kleiner), „You've got a ticket.“-Moment, Kurzpitch (3 Sätze), Tickets, Safe hands, Formular, Download **Partnership Proposal (PDF)** (Datei vom Auftraggeber – fragen, ob die PDF öffentlich downloadbar sein soll), Link zur vollen Startseite.
- **Personalisierung:** `/partner?for=<slug>` zeigt „ADMIT ONE — <Firmenname>“ auf dem Ticket.
  - **Nur über Whitelist** `src/content/partners.json` (`slug → Anzeigename`), **niemals Freitext aus der URL rendern** (Missbrauch/XSS/Rufschaden). Unbekannter Slug → generisches „ADMIT ONE — You“.
  - Slugs nicht erratbar zu machen ist nicht nötig, aber keine sensiblen Infos in partners.json.
  - Personalisierung clientseitig (statische Seite) oder per Build-Variante – deine Wahl, dokumentieren.
  - Slug wird als verstecktes Feld im Formular mitgeschickt (Zuordnung der Anfrage zum Brief).
- `noindex` für personalisierte Varianten.

### 8.3 `/press` (unterstützt Förderungen)
Logline, kurze + lange Synopsis (aus 5.1–5.4 ableiten, **zur Freigabe vorlegen**), Director's Statement (**Platzhalter + fragen**), Team-Bios, Eckdaten (Format, Länge, Dreh, Status, Sprache), Stills als ZIP/Einzeldownload (nur echte oder klar als AI gekennzeichnete), Kontakt, Proposal-PDF.

### 8.4 Pflichtseiten
- `/impressum` (AT: Offenlegung nach § 25 MedienG, Angaben nach § 5 ECG) – Daten vom Auftraggeber (2.5 Frage 3). **Nichts erfinden.**
- `/datenschutz` – Entwurf auf Basis der tatsächlich eingesetzten Dienste (Cloudflare Hosting + Web Analytics, Formular-Versanddienst, Turnstile, eingebettete Videos), als Entwurf markieren und **Prüfung durch den Auftraggeber verlangen**.
- `404` mit Humor.
- Alle auch auf Deutsch (`/de/...`).

---

## 9. Formular „Send me the full proposal“

- Felder: Name*, Firma*, E-Mail*, Rolle (optional), Interesse (Boote / Ausrüstung & Props / Sonstiges), Nachricht (optional), **Checkbox Einwilligung*** (z. B. „I'd like to receive the partnership proposal and be contacted about The Sailing Circus by email.“ – DE analog; Text zur Freigabe vorlegen), verstecktes Feld `for`-Slug + Sprache.
- Spam-Schutz: **Cloudflare Turnstile** (cookielos) + Honeypot.
- Backend: Cloudflare (Pages Function bzw. Worker), validiert serverseitig, verschickt Mail an das Projekt-Postfach.
  - Versandweg ist eine **Entscheidung mit Abhängigkeiten → fragen**: z. B. Resend/Postmark (API-Key, Free-Tier) vs. Cloudflare Email Routing (setzt MX bei Cloudflare voraus und **kollidiert ggf. mit dem bestehenden Mail-Hoster**). DNS/MX nie ohne Freigabe ändern.
  - Bestätigungsmail an den Absender (optional, mit Proposal-Link) – fragen.
- Einwilligung nachvollziehbar: Mail enthält Zeitstempel, Einwilligungstext-Version, Sprache, Slug. (Keine eigene Datenbank nötig, sofern nicht gewünscht.)
- UX: Inline-Validierung, klare Fehlermeldungen, Erfolgszustand mit Charme (z. B. „Your ticket is booked. We'll be in touch within a few days.“), funktioniert auch ohne JS (Progressive Enhancement, Fallback mit `mailto:`).
- Secrets nur als Cloudflare-Environment-Variablen/Secrets, **nie im Repo**. `.dev.vars` in `.gitignore`.

---

## 10. Technik

### 10.1 Stack
- **Astro** (aktuelle stabile Version, statischer Output). TypeScript. Minimale Abhängigkeiten.
- Styling: eigenes CSS mit Custom Properties (Design Tokens) – oder Tailwind, wenn du es begründet für besser hältst (dokumentieren). Kein schweres UI-Framework.
- Interaktivität: Vanilla JS / Astro Islands nur wo nötig. Keine großen Animations-Libraries, sofern CSS/Web Animations API reichen.
- i18n: Astro-i18n-Routing, EN unter `/`, DE unter `/de/`, `hreflang`, Sprachumschalter behält die aktuelle Seite. Texte in Content-Dateien (`src/content/{en,de}/...`), damit Nicht-Entwickler sie ändern können.
- Hosting: **Cloudflare** mit GitHub-Integration (Auto-Deploy `main` → Produktion, andere Branches → Preview-URLs). **Prüfe die aktuelle Cloudflare-Doku**, ob Pages oder Workers (Static Assets) aktuell der empfohlene Weg für Astro + Functions ist, und entscheide begründet.
- Analytics: **Cloudflare Web Analytics** (cookielos → kein Cookie-Banner). Keine Google Analytics, kein Meta-Pixel.
- Videos (IGNIS/KINDLING/Showreel, später Teaser): **Click-to-load-Embed** (Vorschaubild, erst bei Klick Vimeo/YouTube laden, YouTube nur `youtube-nocookie`) → datenschutzfreundlich und schnell.

### 10.2 Vorgeschlagene Struktur
```
/
├─ CLAUDE.md
├─ Sailing_Circus_Pics/        # Originale – nicht anfassen
├─ docs/ DECISIONS.md · OPEN_QUESTIONS.md · IMAGE_INVENTORY.md · DEPLOY.md
├─ public/                     # favicon, robots.txt, proposal.pdf, og-images
├─ src/
│  ├─ assets/images/           # Arbeitskopien, sprechend benannt
│  ├─ assets/fonts/
│  ├─ components/              # Hero, Curtain, Act, Ticket, Timeline, Gallery, CrewCard, VideoEmbed, Form …
│  ├─ content/                 # site.ts (Fakten), partners.json, en/, de/
│  ├─ layouts/
│  ├─ pages/                   # index, partner, press, impressum, datenschutz, 404 + de/
│  └─ styles/                  # tokens.css, global.css
└─ functions/ (oder worker/)   # Formular-Endpoint
```

### 10.3 Qualitätsziele (Definition of Done)
- **Lighthouse (Mobile): Performance ≥ 95, Accessibility 100, Best Practices 100, SEO 100.**
- LCP < 2,0 s (4G, Mittelklasse-Handy), CLS < 0,05, kein Layout-Shift durch Fonts/Bilder.
- Startseite initial < ~1,5 MB übertragen (Bilder lazy, Hero mit `fetchpriority="high"`).
- Tastatur-bedienbar, sichtbare Fokuszustände, Alt-Texte, semantische Überschriften, Kontraste AA, `prefers-reduced-motion` überall respektiert.
- Getestet: iPhone Safari (375 px), Android Chrome, Desktop Chrome/Firefox/Safari, 1440 px und 1920 px+.
- SEO: Title/Description pro Seite und Sprache, `hreflang`, Sitemap, `robots.txt`, strukturierte Daten (`Movie`/`CreativeWork` + `Organization`), kanonische URLs auf `https://sailing-circus.at`.
- Security-Header (CSP, HSTS, Referrer-Policy, Permissions-Policy) über `_headers` bzw. Cloudflare-Konfiguration.
- Keine Cookies, keine externen Requests vor Nutzerinteraktion (außer Turnstile im Formularbereich – erst beim Scrollen dorthin laden, wenn möglich).
- Nutze Playwright o. Ä. für Screenshots wichtiger Viewports zur Selbstkontrolle; schau dir die Ergebnisse **selbst kritisch an** (Typo-Umbrüche, Bildzuschnitte, Abstände), bevor du eine Phase als fertig meldest.

---

## 11. Ton & Text

- Englisch: warm, selbstbewusst, verspielt in Mikrotexten, präzise bei Leistungen und Sicherheit. Kurze Sätze. Keine Marketing-Floskeln („revolutionary“, „unique opportunity“).
- Deutsch: gleiche Haltung, Sie-Form auf /partner und /press (Firmen, Förderstellen), auf der Startseite ebenfalls Sie – im Zweifel fragen.
- Headlines dürfen Zirkus-Sprache nutzen: *Behind the curtain*, *Come aboard*, *Admit one*, *The troupe*, *Finale*.
- Ehrlich: Das Projekt ist in Vorproduktion. Nichts als fertig/ausgewählt/gefördert darstellen, was es nicht ist.

---

## 12. Phasenplan

> Jede Phase endet mit: Selbstreview (Screenshots Mobile + Desktop), Update der docs, Commit, kurze Zusammenfassung + Fragen an den Auftraggeber. Zeitkritisch ist die Reihenfolge MVP → Rest.

**Phase 0 – Setup & Analyse**
- Repo-Struktur, Astro-Projekt, Linting/Formatierung, `.gitignore`, README (wie man lokal startet, wie man Texte ändert).
- Bildinventar `docs/IMAGE_INVENTORY.md` erstellen.
- Fragen aus 2.5 gebündelt stellen.
- Cloudflare-Deploy-Weg recherchieren, `docs/DEPLOY.md` mit Schritt-für-Schritt-Anleitung für den Auftraggeber (GitHub-Repo verbinden, Domain zuweisen, Env-Variablen) schreiben. Schritte im Cloudflare-Dashboard macht der Auftraggeber selbst – du leitest an.

**Phase 1 – Designsystem & Hero (Checkpoint!)**
- Tokens (Farben, Typo-Skala, Abstände, Radien, Schatten), 2–3 Schriftpaarungen, Wortmarken-Vorschlag, Hero mit Vorhang in 2 Varianten auf `/_design` (nicht deployt/`noindex`).
- **Stopp: Freigabe einholen.**

**Phase 2 – MVP (Ziel: so schnell wie möglich live, Briefe gehen bald raus)**
- Startseite mit allen Acts (zunächst EN), `/partner` inkl. Personalisierung, Tickets, Safe hands, Formular (mit gewähltem Versanddienst), `/impressum`, `/datenschutz` (Entwurf), 404.
- Deploy auf Preview → Freigabe → Produktion auf `sailing-circus.at`.

**Phase 3 – Deutsch**
- Vollständige DE-Version, `hreflang`, Sprachumschalter, DE-OG-Bilder.

**Phase 4 – Press & Förder-Support**
- `/press`, Downloads, strukturierte Daten, Synopsen zur Freigabe.

**Phase 5 – Feinschliff**
- Performance-/A11y-Audit, Micro-Interactions, Cross-Browser-Test, Security-Header, finale Screenshots.

**Später (vorbereiten, nicht bauen)**
- Teaser-Video im Hero (Sep 2027), Partner-Logoleiste, „Supported by“-Förderlogos, Behind-the-scenes/News während des Drehs, Screening-Termine/Premiere Innsbruck.

---

## 13. Don'ts (Stellungnahme)

- Keine erfundenen Fakten, Zahlen, Zitate, Partner, Festival-Auswahlen, Auszeichnungen. (naja so streng sehe ich das nicht, solange es ehrlich ist)
- Keine Budgetzahlen veröffentlichen.
- Keine fremden Logos (Festivals, Red Bull, The North Face, Sea Shepherd …).
- Keine Stock-Fotos, keine neuen KI-Bilder ohne Rückfrage. (Wenn du es besser kannst als die existierenden go for it, aber ich glaube das ist besser in einem eigenen kontext dafür)
- Keine Cookies/Tracker, keine Google-Fonts-CDN, keine Drittanbieter-Embeds ohne Click-to-load.
- Keine Änderungen an DNS/MX, keine Pushes nach `main`, keine neuen kostenpflichtigen Dienste ohne Freigabe.
- Keine Secrets im Repo.
- Originalbilder in `Sailing_Circus_Pics/` nie verändern.
- Kein Zirkus-Kitsch: keine Comic-Fonts, kein Konfetti-Regen, keine Clip-Art.

---

## 14. Kontext außerhalb der Website (zur Orientierung)

- **Sponsoren-Akquise:** ~117 potenzielle Partner (Charterfirmen in AT/HR/GR/ES, Segel-Ausrüster, Rigging/Kletterhardware, Feuer-/Jonglier-Props, Kamera-Marken, Tiroler Firmen/Banken, Ozean-NGOs). Kontakt über Kontaktformulare, Messen (boot Düsseldorf 23.–31.1.2027, Boot Tulln 25.–28.2.2027), persönliche Kontakte und **Briefe mit „Eintrittskarte an Bord“ + QR-Code zu `/partner`**.
- **Förderungen:** BMWKMS Innovativer Film (Frist 31.1.2027), Land Tirol Filmkultur, Stadt Innsbruck (Premiere), BMWKMS Zeitgenössischer Zirkus. Förderstellen wollen sehen: seriöses Team, klares Konzept, weitere Finanzierungsquellen (Sponsoren!), Verwertung (Festivals).
- Charterfirmen planen gerade die Saison 2027 → frühe Sichtbarkeit zählt.
- Projekt-E-Mail läuft über eigene Domain bei einem separaten Mail-Hoster (vermutlich All-Inkl) → DNS-Änderungen mit Bedacht.
