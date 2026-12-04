/**
 * Deutsche Website-Texte (v2.2): orientiert sich an den Folien (Partnership Proposal V2).
 * Gleiche Struktur wie en.ts (TypeScript prüft das). Anrede: Sie. Fakten kommen aus site.ts.
 */
import { site } from './site';
import type { Dict } from './en';

const tagline =
  'Ein kurzer Dokumentarfilm über eine Truppe von Artistinnen und Artisten, die in See sticht, um die Manege aufs Meer zu bringen.';

export const de: Dict = {
  lang: 'de',
  base: '/de',
  ui: {
    home: 'The Sailing Circus – Startseite',
    aiLabel: 'KI-Konzept',
    langSwitch: 'EN',
    langSwitchLabel: 'English version',
    option: 'Option',
  },
  nav: { cta: 'Partner werden' },

  meta: { tagline, description: tagline },

  hero: {
    shooting: `Dreh ${site.shoot.whereDe}`,
    dates: site.shoot.labelDe,
    cta: 'Partner werden',
  },

  film: {
    kicker: 'Der Film',
    text: `Ein stilisierter Dokumentarfilm von ${site.film.lengthDe} über unsere Truppe aus Zirkusartisten, die aufs Meer hinaussegelt und ihre Boote zur Manege macht.`,
  },

  stunts: {
    title: 'Die Stunts',
    text: 'Unsere Artisten hängen an den Masten, jonglieren mit Feuer auf dem Surfboard und performen unter Wasser.',
  },

  scenes: {
    title: 'Erzählte Szenen',
    text: 'Inszenierte Szenen bringen Humor und Struktur. Die Geschichte entwickeln wir mit einem preisgekrönten Drehbuchautor.',
    captions: ['', '', ''],
  },

  stage: {
    kicker: 'Die Partnerschaft',
    title: 'Ihre Boote als Bühne',
    text: 'Die Boote sind Zuhause, Probenraum und Manege der Truppe. Ihre Flotte ist in jedem Kapitel des Films zu sehen: Seite an Seite unter Segeln, mit Trapez aufgeriggt oder im Hintergrund einer Feuershow.',
  },

  campaign: {
    title: 'Ihre eigene Kampagne',
    text: 'Während wir den Film drehen, entsteht eine Kampagne nur für Ihre Flotte. Ihre Boote werden zur schwimmenden Manege, festgehalten auf eine Art, die kein gewöhnliches Boots-Shooting bieten kann.',
    items: [
      {
        title: 'Brand-Film',
        text: 'Ihr eigener kurzer Film, 60 bis 90 Sekunden, aus der Reise geschnitten.',
      },
      { title: 'Social Content', text: 'Reels und Clips im Hochformat, fertig zum Posten.' },
      {
        title: 'Fotografie',
        text: 'Hochwertige Bilder von Bord für Web, Print und Kampagnen.',
      },
      {
        title: 'Gemeinsam entwickelt',
        text: 'Die Idee entwickeln wir vor dem Dreh gemeinsam mit Ihnen.',
      },
    ],
  },

  social: {
    title: 'Social Media',
    text: 'Artisten, Filmemacher, Freunde und Segler verfolgen unsere Arbeit und teilen sie.',
    steps: [
      {
        when: 'Juni – Juli 2027',
        title: 'Während des Drehs',
        text: 'Tägliche Stories von Bord, Ihre Marke verlinkt.',
      },
      {
        when: 'Herbst 2027',
        title: 'Nach dem Dreh',
        text: 'Fotos und Reels von der Reise.',
      },
      {
        when: '2028',
        title: 'Zur Veröffentlichung',
        text: 'Teaser, Trailer und Behind-the-Scenes-Clips rund um die Premiere.',
      },
    ],
    reachLabel: 'Unsere Reichweite heute',
    reach: site.reach.followers,
    reachText: 'Follower, und dabei ist erst die Hälfte unserer Crew an Bord.',
  },

  festivals: {
    title: 'Filmfestivals',
    text: 'Wir machen den Film für eine Festivalauswertung 2028. Hauptziel ist die International Ocean Film Tour mit Vorführungen in über 300 Städten in 7 Ländern.',
    note: 'Das sind unsere Ziele. Eine Festivalauswahl kann man nicht versprechen.',
    groups: [
      {
        title: 'Meeresfilmfestivals',
        items: [
          ['CINEMARE Kiel', 'Europas größtes jährliches Meeresfilmfestival'],
          [
            'International Ocean Film Festival San Francisco',
            'Partnerfestival von CINEMARE in den USA',
          ],
        ],
      },
      {
        title: 'Kurzfilmfestivals',
        items: [
          ['VIENNA SHORTS', 'Qualifizierend für Oscar, BAFTA und EFA'],
          ['Odense International Film Festival', 'Dänemarks ältestes Filmfestival'],
          ['Diagonale', 'Das Festival des österreichischen Films'],
        ],
      },
      { title: 'Zirkus', items: [['Circus & Film network', 'Köln']] },
    ],
    beyondTitle: 'Nach den Festivals',
    beyondText:
      'Nach der Festivalauswertung bieten wir den Film Sendern und Streaming-Plattformen an, zuerst Red Bull TV und ServusTV.',
  },

  tickets: {
    title: 'Was Sie bekommen',
    lookingTitle: 'Was wir suchen',
    looking: [
      `Zwei Segelboote ab ${site.boats.minLengthFt} ft, idealerweise baugleich`,
      site.shoot.labelDe,
      'Ein Boot mit Geschichte: außen gelebt, innen solide. Charme und Charakter sind uns wichtiger als Hochglanz.',
    ],
    admit: 'Admit one',
    you: 'für Sie',
    departure: 'Abfahrt',
    options: [
      {
        no: '0001',
        name: 'Hauptpartner',
        sub: 'Boote vollständig gestellt',
        perks: [
          'Brand-Film',
          '20–30 Fotos für Website, Katalog und Buchungsplattformen',
          '2–3 Social Clips',
          'Eigene Aufnahmen Ihrer Flotte: Drohne, unter Segeln, Details und Innenräume',
          'Eigene Titelkarte im Abspann',
          `Sichtbarkeit auf den Social-Media-Kanälen von Crew und Artisten (${site.reach.followers} Follower)`,
          'Sichtbarkeit bei unseren eigenen Vorführungen des Films',
          'Bonus: Sichtbarkeit auf Festivals, falls der Film ausgewählt wird',
        ],
      },
      {
        no: '0002',
        name: 'Partner',
        sub: 'Boote zum reduzierten Preis',
        perks: [
          'Ausgewählte Aufnahmen und Fotos Ihrer Flotte, entstanden während des Drehs',
          '1–2 Social Clips',
          'Nennung im Abspann',
          `Sichtbarkeit auf den Social-Media-Kanälen von Crew und Artisten (${site.reach.followers} Follower)`,
          'Sichtbarkeit bei unseren eigenen Vorführungen des Films',
          'Bonus: Sichtbarkeit auf Festivals, falls der Film ausgewählt wird',
        ],
      },
    ],
    supplier: {
      name: 'Crew-Partner',
      text: 'Keine Boote, aber Ausrüstung, Requisiten oder andere Unterstützung? Auch willkommen an Bord.',
      cta: 'Sprechen wir darüber',
    },
  },

  safe: {
    title: 'In sicheren Händen',
    lead: '',
    items: [
      {
        icon: 'rigging',
        title: 'Rigging',
        text: 'Ein erfahrener Rigger baut das Trapez ein, vorab mit Ihnen abgestimmt. Keine dauerhaften Veränderungen.',
      },
      {
        icon: 'fire',
        title: 'Feuer',
        text: 'Kein Feuer-Spinning auf oder neben den Booten. Fackeln folgen einem Sicherheitsplan mit Sicherheitsperson.',
      },
      {
        icon: 'insurance',
        title: 'Versicherung',
        text: 'Produktions- und Unfallversicherung für alle Stunts, dazu die übliche Kaution.',
      },
      { icon: 'crew', title: 'Crew', text: 'Zwei erfahrene Skipper sind jederzeit an Bord.' },
    ],
  },

  team: {
    title: 'Wer wir sind',
    text: 'In unserem Team kommen Filmemacher und Zirkusartisten aus aller Welt zusammen, die meisten von uns leben in Innsbruck.',
    helmTitle: 'Am Steuer',
    people: [
      {
        name: 'Manuel Schneider',
        role: 'Head of Film',
        bio: 'Skifilm-Produktion in Crews für Red Bull und The North Face, drei Monate mit Sea Shepherd auf See, an Bord für Kamera und Drohne zuständig.',
      },
      {
        name: 'Valeria Alegria',
        role: 'Head of Circus',
        bio: 'Internationale Performerin und Gründerin von Innsfire. Feuer, Multi-Hula-Hoop, Clownerie und physisches Theater.',
      },
    ],
    crewTitle: 'Die Crew',
    crewText:
      'Die Kerncrew ist an Bord: zwei Skipper, drei Artisten, ein Regisseur und ein Drehbuchautor.',
    workTitle: 'Unsere Arbeiten',
    workText:
      'Wir haben schon zusammen gearbeitet. Ein kleiner Einblick in das, was bereits entstanden ist.',
    works: [
      {
        key: 'ignis',
        title: 'IGNIS',
        text: 'Kurzfilm',
      },
      {
        key: 'kindling',
        title: 'KINDLING',
        text: 'Kurzfilm',
      },
      { key: 'showreel', title: 'Showreel 2026', text: 'Manuel Schneider' },
    ],
    play: 'Abspielen',
    videoConsent: (provider: string) => `Lädt den Player von ${provider} erst beim Klick.`,
  },

  voyage: {
    title: 'Vom Drehbuch auf die Leinwand',
    steps: [
      {
        when: 'Dez. 2026 – Juni 2027',
        title: 'Vorproduktion',
        text: 'Drehbuch, Förderungen, Partner, Crew, Proben.',
      },
      { when: '21. Juni – 4. Juli 2027', title: 'Dreh', text: 'Dreh auf See.' },
      {
        when: 'Juli – Dez. 2027',
        title: 'Postproduktion',
        text: 'Fotos im Juli, Brand-Film und Clips bis Dezember.',
      },
      {
        when: 'Okt. 2027 – 2028',
        title: 'Festivals & Release',
        text: 'Premiere in Innsbruck, Festivals, Online-Release.',
      },
    ],
    now: 'Sie sind hier',
  },

  finale: {
    line: 'Kommen Sie an Bord und helfen Sie uns, ein bisschen Freude in die Welt zu bringen.',
    formTitle: 'Senden Sie mir das Proposal',
    formLead:
      'Hinterlassen Sie Ihre Daten, und wir schicken Ihnen das vollständige Partnerschafts-Proposal per E-Mail.',
    direct: 'Kontakt: Manuel Schneider,',
    mailSubject: 'Partnerschafts-Proposal – The Sailing Circus',
  },

  form: {
    name: 'Name',
    company: 'Firma',
    email: 'E-Mail',
    message: 'Nachricht',
    optional: 'optional',
    consent:
      'Ich möchte das Partnerschafts-Proposal erhalten und per E-Mail zu The Sailing Circus kontaktiert werden. Mir ist bewusst, dass ich meine Einwilligung jederzeit widerrufen kann.',
    privacyHint: 'Details in unserer',
    privacyLink: 'Datenschutzerklärung',
    submit: 'Proposal anfordern',
    sending: 'Wird gesendet …',
    required: 'Bitte füllen Sie dieses Feld aus.',
    invalidEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
    consentRequired: 'Bitte bestätigen Sie, damit wir Ihnen das Proposal senden dürfen.',
    successTitle: 'Ihr Ticket ist gebucht.',
    successText: 'Wir melden uns in den nächsten Tagen. Bis dahin: Mast- und Schotbruch!',
    errorText:
      'Da ist etwas über Bord gegangen. Bitte versuchen Sie es noch einmal oder schreiben Sie uns:',
  },
  pages: {
    thanksKicker: 'Admit one',
    backOnBoard: 'Zurück an Bord',
    errorTitle: 'Da ist etwas über Bord gegangen.',
    tryAgain: 'Noch einmal versuchen',
    lostTitle: 'Dieser Clown ist über Bord gegangen.',
    lostText: 'Die gesuchte Seite ist abgetrieben. Wir holen Sie zurück an Deck.',
  },
  alt: {
    hero: 'Zwei Segelboote liegen im goldenen Abendlicht nebeneinander auf ruhigem Wasser; zwischen ihren Masten hängt eine Luftartistin in einem Ring über dem Meer.',
    stunts: [
      'Von oben gesehen: Eine Luftartistin im Paillettenkostüm mit schwarzen Federflügeln hängt in einem Ring über dem offenen Meer, zwischen zwei Segelbooten.',
      'Ein Mann auf einem Paddleboard hält in der Dämmerung eine brennende Fackel, gezogen von einem Segelboot.',
      'Eine Clownin im gestreiften Kostüm schwimmt unter Wasser zwischen Fischen.',
    ],
    scenes: [
      'Clowns auf einem verwitterten Segelboot, das zwischen großen weißen Luxusyachten festgemacht hat.',
      'Zwei Clowns stehen sich nachts im Fackelschein in einem Hafen gegenüber.',
      'Die Zirkustruppe landet dicht gedrängt in einem Schlauchboot an einem Strand: ein Zirkusdirektor mit Zylinder, ein Kraftmensch, Clowns und Akrobatinnen; dahinter ankert ihr Segelboot in der Bucht.',
    ],
    handshake:
      'Auf einem Steg verbeugt sich eine Clownin im gestreiften Kostüm und schüttelt einem lächelnden Bootsbesitzer die Hand; die Crew trägt Gepäck auf ein Segelboot.',
    brandSail:
      'Eine Akrobatin macht einen Handstand auf der Bugreling einer Segelyacht; am Rumpf steht „Your Brand Name“.',
    phone:
      'Eine Hand filmt mit dem Handy eine jonglierende Clownin an Deck; auf dem Display ist eine Instagram-Story zu sehen.',
    cinema:
      'Ein voller Kinosaal schaut auf eine Leinwand mit zwei Segelbooten, zwischen denen ein Ring aufgeriggt ist.',
    fireHands: 'Hände über einer Flamme dicht über ruhigem Wasser, gespiegelt in der Oberfläche.',
    manu: 'Schwarz-Weiß-Porträt von Manuel Schneider.',
    valeria:
      'Schwarz-Weiß-Bühnenfoto von Valeria Alegria mit roter Clownsnase, lachend, eine Hand erhoben.',
    ignisPoster: 'Standbild aus IGNIS: zwei brennende Fackeln in einem dunklen Wald.',
    kindlingPoster:
      'Standbild aus KINDLING: zwei kleine Feuer spiegeln sich nachts in einem Bergsee.',
    showreelPoster: 'Titelkarte von Manuel Schneiders Showreel 2026 über Schnee.',
    jugglers:
      'Zwei Jongleure in gestreiften Kostümen stehen auf den Bugspitzen zweier Segelboote und werfen sich vor der untergehenden Sonne Keulen zu.',
  },

  footer: {
    contact: 'Kontakt',
    info: 'Info',
    aiNote:
      'Mit „KI-Konzept“ gekennzeichnete Bilder sind KI-generierte Konzeptbilder, die den geplanten Look des Films zeigen.',
    legal: 'Impressum',
    privacy: 'Datenschutz',
  },
};
