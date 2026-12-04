/**
 * Deutsche Website-Texte (v2). Gleiche Struktur wie en.ts (TypeScript prüft das).
 * Anrede: Sie. Fakten kommen aus site.ts. Festival- und Markennamen bleiben im Original.
 */
import { site } from './site';
import type { Dict } from './en';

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

  meta: {
    tagline:
      'Ein kurzer Dokumentarfilm über eine Truppe von Artistinnen und Artisten, die in See sticht, um die Manege aufs Meer zu bringen.',
    description:
      'Eine Zirkustruppe sticht im Sommer 2027 in See und macht zwei Segelboote zur Manege. Ein kurzer Dokumentarfilm und eine Kampagne für Ihre Marke.',
  },

  hero: {
    shooting: `Dreh ${site.shoot.whereDe}`,
    dates: site.shoot.labelDe,
    cta: 'Partner werden',
  },

  film: {
    kicker: 'Der Film',
    title: 'Echte Stunts. Mitten auf dem Meer.',
    text: `Ein kurzer Dokumentarfilm, ${site.film.lengthDe} lang. Unsere Artisten hängen an den Masten, jonglieren mit Feuer auf dem Surfboard und performen unter Wasser.`,
    claim: 'Jeder Stunt ist echt.',
    storyTitle: 'Und eine Geschichte dazu.',
    storyText:
      'Inszenierte Szenen und ein Erzähler bringen den Humor. Die Geschichte schreiben wir mit einem preisgekrönten Drehbuchautor.',
    scenes: [
      'Ein Hippie-Boot voller Clowns in einem Hafen voller Luxusyachten.',
      'Ein Hafen bei Nacht und ein Plan, auf den nur Clowns kommen.',
      'Unter Wasser geht die Show weiter.',
    ],
  },

  stage: {
    kicker: 'Die Partnerschaft',
    title: 'Ihre Boote sind die Bühne.',
    text: 'Die Boote sind Zuhause, Probenraum und Manege der Truppe. Ihre Flotte ist in jedem Kapitel des Films zu sehen.',
  },

  campaign: {
    kicker: 'Was Sie davon haben',
    title: 'Eine Kampagne nur für Ihre Flotte.',
    text: 'Während wir den Film drehen, drehen wir Ihre Kampagne. Ihre Boote werden zur schwimmenden Manege. Solche Bilder bekommt kein gewöhnliches Boots-Shooting.',
    items: [
      {
        title: 'Brand-Film',
        text: '60 bis 90 Sekunden aus der Reise geschnitten, Ihre Marke im Mittelpunkt.',
      },
      { title: 'Social Content', text: 'Reels und Clips im Hochformat, fertig zum Posten.' },
      {
        title: 'Fotografie',
        text: 'Hochwertige Bilder für Website, Katalog und Buchungsplattformen.',
      },
      {
        title: 'Gemeinsam entwickelt',
        text: 'Die Idee entwickeln wir mit Ihnen, bevor wir ablegen.',
      },
    ],
  },

  reach: {
    kicker: 'Ihre Boote auf der Leinwand',
    title: 'Sichtbar weit über den Hafen hinaus.',
    items: [
      {
        big: '300+',
        label: 'Städte',
        text: 'Die International Ocean Film Tour ist unser Hauptziel für 2028: 7 Länder, Kinos in ganz Europa.',
      },
      {
        big: '7k+',
        label: 'Follower',
        text: 'Auf den Kanälen der Crew, und dabei ist erst die Hälfte der Crew an Bord.',
      },
      {
        big: 'TV',
        label: '& Streaming',
        text: 'Nach den Festivals bieten wir den Film Sendern an, zuerst Red Bull TV und ServusTV.',
      },
    ],
    festivals:
      'Außerdem auf unserer Liste: CINEMARE Kiel, Ocean Film Festival San Francisco, VIENNA SHORTS, Odense, Diagonale und Circus & Film Köln.',
    socialTitle: 'Ihre Marke, die ganze Reise lang verlinkt.',
    social: [
      { when: 'Juni – Juli 2027', title: 'Tägliche Stories von Bord, bereit zum Teilen.' },
      { when: 'Herbst 2027', title: 'Fotos und Reels von der Reise.' },
      { when: '2028', title: 'Teaser, Trailer und Behind the Scenes rund um die Premiere.' },
    ],
  },

  tickets: {
    title: 'Zwei Wege an Bord.',
    looking: [
      `Zwei Segelboote ab ${site.boats.minLengthFt} ft, idealerweise baugleich`,
      site.shoot.labelDe,
      'Außen gelebt, innen solide. Charakter schlägt Hochglanz.',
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
          'Ihr eigener Brand-Film',
          'Eigene Aufnahmen Ihrer Flotte: Drohne, unter Segeln, Details, Innenräume',
          '20–30 Fotos für Website, Katalog und Buchungsplattformen',
          '2–3 Social Clips',
          'Eigene Titelkarte im Abspann',
          `Erwähnung auf unseren Social-Media-Kanälen (${site.reach.followers} Follower)`,
          'Ihr Name bei all unseren Vorführungen',
          'Bonus: Sichtbarkeit auf Festivals, falls ausgewählt',
        ],
      },
      {
        no: '0002',
        name: 'Partner',
        sub: 'Boote zum reduzierten Preis',
        perks: [
          'Aufnahmen und Fotos Ihrer Flotte vom Dreh',
          '1–2 Social Clips',
          'Nennung im Abspann',
          `Erwähnung auf unseren Social-Media-Kanälen (${site.reach.followers} Follower)`,
          'Ihr Name bei all unseren Vorführungen',
          'Bonus: Sichtbarkeit auf Festivals, falls ausgewählt',
        ],
      },
    ],
    supplier: {
      name: 'Keine Boote?',
      text: 'Ausrüstung, Requisiten oder andere Unterstützung sind genauso willkommen. Wir schnüren ein Paket rund um Ihren Beitrag.',
      cta: 'Sprechen wir darüber',
    },
  },

  safe: {
    title: 'In sicheren Händen.',
    lead: 'Ihre Boote kommen so zurück, wie sie losgefahren sind.',
    items: [
      {
        icon: 'rigging',
        title: 'Rigging',
        text: 'Ein Profi-Rigger baut das Trapez ein, mit Ihnen abgestimmt. Keine dauerhaften Veränderungen.',
      },
      {
        icon: 'fire',
        title: 'Feuer',
        text: 'Kein Feuer-Spinning auf oder neben den Booten. Sicherheitsplan und eigene Sicherheitsperson.',
      },
      {
        icon: 'insurance',
        title: 'Versicherung',
        text: 'Produktions- und Unfallversicherung, dazu die übliche Kaution.',
      },
      { icon: 'crew', title: 'Skipper', text: 'Zwei erfahrene Skipper sind jederzeit an Bord.' },
    ],
  },

  team: {
    title: 'Wer wir sind.',
    text: 'Filmemacher und Zirkusartisten, die meisten von uns aus Innsbruck.',
    people: [
      {
        name: 'Manuel Schneider',
        role: 'Head of Film',
        bio: 'Skifilme in Crews für Red Bull und The North Face. Drei Monate auf See mit Sea Shepherd, an Bord für Kamera und Drohne zuständig.',
      },
      {
        name: 'Valeria Alegria',
        role: 'Head of Circus',
        bio: 'Feuer, Multi-Hoop, Clownerie und physisches Theater. Gründerin von Innsfire, auf Bühnen in Europa und Argentinien.',
      },
    ],
    crew: [
      `${site.crew.skippers} Skipper`,
      `${site.crew.artists} Artisten`,
      'ein Regisseur',
      'ein Drehbuchautor',
    ],
    crewNote: 'Die Kerncrew ist an Bord und schon an der Arbeit.',
    workTitle: 'Was wir schon gemacht haben',
    works: [
      { key: 'ignis', title: 'IGNIS', text: 'Kurzfilm' },
      { key: 'kindling', title: 'KINDLING', text: 'Kurzfilm' },
      { key: 'showreel', title: 'Showreel 2026', text: 'Manuel Schneider' },
    ],
    play: 'Abspielen',
    videoConsent: (provider: string) =>
      `Beim Abspielen wird das Video von ${provider} geladen. ${provider} kann dabei Daten wie Ihre IP-Adresse verarbeiten.`,
  },

  voyage: {
    title: 'Die Reise.',
    steps: [
      {
        when: 'Jetzt – Juni 2027',
        title: 'Drehbuch, Crew, Stunts',
        text: 'Story, Partner, Kostüme und Proben.',
      },
      {
        when: '21. Juni – 4. Juli 2027',
        title: 'Dreh auf See',
        text: 'Zwei Wochen, zwei Boote, ein Zirkus.',
      },
      {
        when: 'Juli – Dez. 2027',
        title: 'Ihre Kampagne',
        text: 'Fotos im Juli, Brand-Film und Clips bis Dezember.',
      },
      {
        when: 'Dez. 2027 – 2028',
        title: 'Premiere & Festivals',
        text: 'Premiere in Innsbruck, danach die Festivals.',
      },
    ],
    now: 'Sie sind hier',
  },

  finale: {
    line: 'Kommen Sie an Bord und helfen Sie uns, ein bisschen Freude in die Welt zu bringen.',
    formTitle: 'Das ganze Proposal anfordern.',
    formLead:
      'Sagen Sie uns, wer Sie sind. Wir schicken Ihnen alles, meist innerhalb weniger Tage.',
    direct: 'Oder schreiben Sie an',
    mailSubject: 'Partnerschafts-Proposal – The Sailing Circus',
  },

  form: {
    name: 'Name',
    company: 'Firma',
    email: 'E-Mail',
    message: 'Möchten Sie uns noch etwas sagen?',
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
      'Eine Feuerartistin von oben, sie lässt nachts einen brennenden Reifen kreisen.',
      'Zwei Akrobaten balancieren auf einem Stand-up-Paddleboard vor einem ankernden Segelboot.',
      'Ein Akrobat steht zwischen weißen Sonnensegeln auf den Schultern seines Partners, die Arme erhoben.',
      'Ein Mann auf einem Paddleboard hält in der Dämmerung eine brennende Fackel, gezogen von einem Segelboot.',
    ],
    scenes: [
      'Clowns auf einem verwitterten Segelboot, das zwischen großen weißen Luxusyachten festgemacht hat.',
      'Zwei Clowns stehen sich nachts im Fackelschein in einem Hafen gegenüber.',
      'Ein Clown jongliert unter Wasser zwischen Fischen mit Keulen und Ringen.',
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
      'Mit „KI-Konzept“ gekennzeichnete Bilder sind KI-generierte Visualisierungen, die den geplanten Look des Films zeigen.',
    legal: 'Impressum',
    privacy: 'Datenschutz',
  },
};
