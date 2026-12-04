/**
 * Deutsche Website-Texte. Gleiche Struktur wie en.ts (TypeScript prüft das).
 * Anrede: Sie (Firmen, Förderstellen). Fakten kommen aus site.ts.
 * Festival-, Film- und Markennamen bleiben im Original.
 */
import { site } from './site';
import type { Dict } from './en';

const tagline =
  'Ein kurzer Dokumentarfilm über eine Truppe von Artistinnen und Artisten, die in See sticht, um die Manege aufs Meer zu bringen.';

export const de: Dict = {
  lang: 'de',
  base: '/de',
  ui: {
    act: 'Akt',
    home: 'The Sailing Circus – Startseite',
    actsLabel: 'Akte',
    aiLabel: 'KI-Konzept',
    yourTicket: 'Ihr Ticket',
    langSwitch: 'EN',
    langSwitchLabel: 'English version',
  },
  nav: {
    acts: [
      { id: 'the-idea', num: 'I', label: 'Die Idee' },
      { id: 'the-stunts', num: 'II', label: 'Die Stunts' },
      { id: 'the-story', num: 'III', label: 'Die Geschichte' },
      { id: 'the-troupe', num: 'IV', label: 'Die Truppe' },
      { id: 'come-aboard', num: 'V', label: 'An Bord' },
      { id: 'the-voyage', num: 'VI', label: 'Die Reise' },
      { id: 'finale', num: 'VII', label: 'Finale' },
    ],
    cta: 'Partner werden',
    menu: 'Menü',
    close: 'Schließen',
    programme: 'Programm',
  },

  hero: {
    shooting: `Dreh ${site.shoot.whereDe}`,
    dates: site.shoot.labelDe,
    ctaPrimary: 'Partner werden',
    ctaSecondary: 'Den Film entdecken',
  },

  idea: {
    title: 'Eine Manege, mitten auf dem Meer.',
    blocks: [
      {
        title: 'Der Film',
        text: `Ein stilisierter Dokumentarfilm von ${site.film.lengthDe}: Unsere Truppe aus Zirkusartistinnen und -artisten segelt hinaus aufs Meer und macht die Boote zur Manege. Inszenierte Szenen und ein Erzähler sorgen für Humor und Look.`,
      },
      {
        title: 'Für Ihre Marke',
        text: 'Ihre Marke segelt mit der Truppe und wird Teil des Abenteuers. Dazu erhalten Sie einen Sponsor-Cut, Social Clips und Fotos für Ihre eigenen Kanäle.',
      },
      {
        title: 'Unsere Leidenschaft',
        text: 'Uns treibt allein die Liebe zum Filmemachen, zum gemeinsamen Gestalten und zur Bühne. Keine Agentur, kein Auftraggeber – nur Filmemacher und Artisten, die für dieselbe Idee brennen.',
      },
    ],
  },

  stunts: {
    title: 'Die Stunts',
    lead: 'Wie ein Skifilm lebt dieser Film von seinen Athlete Parts.',
    text: 'Unsere Artisten hängen an den Masten, jonglieren mit Feuer auf dem Surfboard und performen unter Wasser. Jeder Stunt wird gemeinsam mit den Artisten entwickelt. Wir filmen ganz nah, vom Wasser aus, von oben mit Drohnen und unter der Oberfläche – und halten den Moment fest, wie er passiert.',
    claim: 'Jeder Stunt ist echt.',
  },

  story: {
    curtainTitle: 'Hinter dem Vorhang',
    curtainText:
      'The Sailing Circus ist ein hybrider Dokumentarfilm. Echte Stunts treffen auf inszenierte Szenen mit Erzähler. Eine durchgehende Geschichte hält alles zusammen: eine Clownstruppe auf ihrer Reise, die Manege aufs Meer zu bringen.',
    scenesTitle: 'Erzählte Szenen',
    scenesText: [
      'Im Kern verfolgt der Film ein klares Ziel: eine Mission, auf die die Truppe vom ersten Tag auf See bis zur finalen Show hinarbeitet – mit Hindernissen und komischen Momenten unterwegs. Diese Geschichte entwickeln wir mit einem preisgekrönten Drehbuchautor.',
      'Feste Szenen geben der Geschichte Struktur und lassen trotzdem Raum für die spontanen Momente, die nur mit einem Haufen verrückter Zirkusleute entstehen.',
    ],
    scenes: [
      'Ein Hippie-Segelboot voller Clowns läuft in einen Hafen voller Luxusyachten ein.',
      'Eine Fackel, ein Hafen bei Nacht und ein Plan, auf den nur Clowns kommen.',
      'Unter Wasser geht die Show weiter.',
    ],
    sceneNote:
      'Inszenierte Szenen bringen den Humor – etwa ein Clown, der statt eines Fisches einen anderen Clown angelt.',
  },

  troupe: {
    title: 'Wer wir sind',
    text: 'In unserem Team kommen Filmemacher und Zirkusartisten aus aller Welt zusammen, die meisten von uns leben in Innsbruck. Manche arbeiten hauptberuflich in ihrem Fach, andere nebenbei. Gemeinsam bringen wir Erfahrung aus Film, Akrobatik, Feuerartistik und Luftakrobatik mit, um auf See etwas Einzigartiges zu schaffen.',
    helmTitle: 'Am Steuer',
    people: [
      {
        name: 'Manuel Schneider',
        role: 'Head of Film',
        bio: 'Manu kommt aus der Skifilm-Produktion und war Teil von Crews für Projekte von Red Bull und The North Face. Neben seiner Arbeit als Freelancer verbrachte er drei Monate mit Sea Shepherd auf See, an Bord zuständig für Kamera und Drohne. Abseits kommerzieller Aufträge liebt er Herzensprojekte und arbeitet regelmäßig mit Zirkusartisten.',
      },
      {
        name: 'Valeria Alegria',
        role: 'Head of Circus',
        bio: 'Valeria ist international tätige Performerin und Gründerin von Innsfire in Innsbruck, mit Bühnenerfahrung in Europa und Argentinien. Ihre Schwerpunkte sind Feuer, Multi-Hula-Hoop, Clownerie und physisches Theater. Dazu kommen Moderation, Körpersprache, Arbeit mit dem Publikum, Kostümdesign, Face Painting, Showkonzeption und Bewegung vor der Kamera.',
      },
    ],
    crewTitle: 'Die Crew',
    crewText:
      'Die Kerncrew ist an Bord, voll dabei und schon an der Arbeit. Ein großes Netzwerk von Mitwirkenden – von Musikproduzenten bis zu Luftakrobaten – ergänzt das Team.',
    crewCount: [
      { n: site.crew.skippers, label: 'Skipper' },
      { n: site.crew.artists, label: 'Artisten' },
      { n: site.crew.directors, label: 'Regisseur' },
      { n: site.crew.screenwriters, label: 'Drehbuchautor' },
    ],
    crewSoon: 'Weitere Artisten werden bald vorgestellt',
    workTitle: 'Unsere Arbeiten',
    workText:
      'Wir haben schon zusammen gearbeitet. Ein kleiner Einblick in das, was bereits entstanden ist.',
    works: [
      {
        key: 'ignis',
        title: 'IGNIS',
        text: 'Ein mystischer Kurzfilm über Enja und ihre Suche nach verstreuten Artefakten, um die Dunkelheit zu besiegen.',
      },
      {
        key: 'kindling',
        title: 'KINDLING',
        text: 'Ein stiller, sinnlicher Kurzfilm, in dem eine Feuertänzerin eine andere durch Farbe, Flamme und Bewegung erweckt.',
      },
      {
        key: 'showreel',
        title: 'Jenseits des Zirkus: Manus Showreel',
        text: 'Showreel 2026.',
      },
    ],
    play: 'Abspielen',
    videoConsent: (provider: string) =>
      `Beim Abspielen wird das Video von ${provider} geladen. ${provider} kann dabei Daten verarbeiten (z. B. Ihre IP-Adresse).`,
  },

  aboard: {
    title: 'Die Partnerschaft',
    lead: 'Ihre Boote als Bühne.',
    stageText:
      'In „The Sailing Circus“ sind die Boote Zuhause, Probenraum und Manege der Truppe zugleich. Ihre Flotte ist in jedem Kapitel des Films zu sehen: Seite an Seite unter Segeln, mit Trapez aufgeriggt, im Hintergrund einer Feuershow am Strand.',
    lookingTitle: 'Was wir suchen',
    looking: [
      `Zwei Segelboote ab ${site.boats.minLengthFt} ft, idealerweise baugleich`,
      site.shoot.labelDe,
      'Ein Boot mit Geschichte: außen gelebt, innen solide. Charme und Charakter sind uns wichtiger als Hochglanz.',
    ],
    ticketsTitle: 'Was Sie bekommen',
    admit: 'Admit one',
    you: 'für Sie',
    departure: 'Abfahrt',
    tickets: [
      {
        no: '0001',
        name: 'Hauptpartner',
        sub: 'Boote vollständig gestellt',
        perks: [
          'Eigene Aufnahmen Ihrer Flotte: Drohne, unter Segeln, Details und Innenräume',
          '20–30 Fotos für Website, Katalog und Buchungsplattformen',
          '2–3 Social Clips',
          'Sponsor-Cut des Films',
          'Eigene Titelkarte im Abspann',
          `Sichtbarkeit über die Social-Media-Kanäle von Crew und Artisten (${site.reach.followers} Follower)`,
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
          `Sichtbarkeit über die Social-Media-Kanäle von Crew und Artisten (${site.reach.followers} Follower)`,
          'Sichtbarkeit bei unseren eigenen Vorführungen des Films',
          'Bonus: Sichtbarkeit auf Festivals, falls der Film ausgewählt wird',
        ],
      },
    ],
    supplier: {
      no: '0003',
      kicker: 'Für Marken ohne Boote',
      name: 'Crew-Partner',
      sub: 'Ausrüstung, Requisiten oder Unterstützung',
      text: 'Rigging- und Segelausrüstung, Feuer- und Jonglier-Requisiten, Kameratechnik – oder Unterstützung anderer Art. Kommen Sie mit dem an Bord, was Sie am besten können, und wir schnüren ein Paket, das zu Ihrem Beitrag passt.',
      perks: [
        'Ihre Ausrüstung im echten Einsatz an Bord – auf Fotos und in Aufnahmen vom Dreh',
        'Nennung im Abspann',
        `Sichtbarkeit über die Social-Media-Kanäle von Crew und Artisten (${site.reach.followers} Follower)`,
        'Sichtbarkeit bei unseren eigenen Vorführungen des Films',
      ],
      cta: 'Sprechen wir darüber',
    },
    ticketCta: 'Proposal anfordern',
    safeTitle: 'In sicheren Händen',
    safeLead: 'Ihre Boote kommen so zurück, wie sie losgefahren sind.',
    safe: [
      {
        icon: 'rigging',
        title: 'Rigging',
        text: 'Ein erfahrener Rigger baut das Trapez ein, vorab mit Ihnen abgestimmt. Keine dauerhaften Veränderungen am Boot.',
      },
      {
        icon: 'fire',
        title: 'Feuer',
        text: 'Kein Feuer-Spinning auf oder neben den Booten. Fackeln und Feuerspucken folgen einem Sicherheitsplan mit eigener Sicherheitsperson, vorab mit Ihnen abgestimmt.',
      },
      {
        icon: 'insurance',
        title: 'Versicherung',
        text: 'Produktions- und Unfallversicherung für alle Stunts, dazu die übliche Kaution.',
      },
      { icon: 'crew', title: 'Crew', text: 'Drei erfahrene Skipper sind jederzeit an Bord.' },
    ],
  },

  voyage: {
    title: 'Vom Drehbuch auf die Leinwand',
    timetable: 'Zeitplan',
    item: 'Schritt',
    youAreHere: 'Sie sind hier',
    festivalsTitle: 'Festivals',
    festivalsText: `Wir machen den Film für eine Festivalauswertung ${site.film.festivalRun}, Hauptziel ist die International Ocean Film Tour. Daneben peilen wir Festivals aus drei Welten an: Meer, Kurzfilm und Zirkus.`,
    mainTarget: 'Hauptziel',
    mainName: 'International Ocean Film Tour',
    mainText:
      'Meeres-Dokumentarfilme auf Tour durch Kinos in ganz Europa. Über 300 Städte in 7 Ländern.',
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
    targetsNote: 'Das sind unsere Ziele – eingereicht wird im Herbst 2027.',
  },

  finale: {
    line: 'Kommen Sie an Bord und helfen Sie uns, ein bisschen Freude in die Welt zu bringen.',
    formTitle: 'Senden Sie mir das Proposal',
    formLead:
      'Sagen Sie uns, wer Sie sind, und wir schicken Ihnen das vollständige Partnerschafts-Proposal.',
    mailSubject: 'Partnerschafts-Proposal – The Sailing Circus',
    directTitle: 'Oder schreiben Sie uns direkt',
  },

  form: {
    name: 'Name',
    company: 'Firma',
    email: 'E-Mail',
    role: 'Ihre Funktion',
    optional: 'optional',
    interest: 'Ich interessiere mich für',
    interests: [
      { value: 'boats', label: 'Boote bereitstellen' },
      { value: 'gear', label: 'Ausrüstung & Requisiten' },
      { value: 'other', label: 'Etwas anderes' },
    ],
    message: 'Nachricht',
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
      'Da ist etwas über Bord gegangen. Bitte versuchen Sie es noch einmal oder schreiben Sie uns direkt:',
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
    clownPointing:
      'Eine Clownin mit roter Nase und Halskrause steht auf einem Segelboot und zeigt nach vorn, hinter ihr Segel und Meer.',
    stunts: [
      'Eine Feuerartistin von oben, sie lässt nachts einen brennenden Reifen kreisen.',
      'Eine Artistin schwingt einen Feuerreifen in einem hellen Bogen durch die Nacht.',
      'Zwei Akrobaten balancieren auf einem Stand-up-Paddleboard vor einem ankernden Segelboot.',
      'Ein Mann auf einem Paddleboard hält in der Dämmerung eine brennende Fackel, gezogen von einem Segelboot.',
      'Ein Akrobat steht zwischen weißen Sonnensegeln auf den Schultern seines Partners, die Arme erhoben.',
      'Jonglierbälle fliegen vor hellem Himmel über einem Artisten.',
    ],
    fisheye:
      'Eine Clownin mit roter Nase und Halskrause boxt an Deck eines Segelboots in Richtung Kamera; hinter ihr arbeitet die Crew am Rigg.',
    scenes: [
      'Clowns auf einem verwitterten Segelboot, das zwischen großen weißen Luxusyachten festgemacht hat.',
      'Zwei Clowns stehen sich nachts im Fackelschein in einem Hafen gegenüber.',
      'Ein Clown jongliert unter Wasser zwischen Fischen mit Keulen und Ringen.',
    ],
    smoke: 'Feuerartisten nachts in dichtem Rauch, die Flammen leuchten orange durch den Dunst.',
    manu: 'Schwarz-Weiß-Porträt von Manuel Schneider.',
    valeria:
      'Schwarz-Weiß-Bühnenfoto von Valeria Alegria mit roter Clownsnase, lachend, eine Hand erhoben.',
    ignisPoster: 'Standbild aus IGNIS: zwei brennende Fackeln in einem dunklen Wald.',
    ignisStills: [
      'Standbild aus IGNIS: Feuer, gespiegelt in einem Spiegel.',
      'Standbild aus IGNIS: ein Gesicht in der Dunkelheit.',
      'Standbild aus IGNIS: eine Gestalt über einem Wolkenmeer.',
    ],
    kindlingPoster:
      'Standbild aus KINDLING: zwei kleine Feuer spiegeln sich nachts in einem Bergsee.',
    kindlingStills: [
      'Standbild aus KINDLING: eine Tänzerin liegt auf einer Waldlichtung.',
      'Standbild aus KINDLING: Haare in rotem Licht.',
      'Standbild aus KINDLING: ein Pinsel malt auf Haut.',
      'Standbild aus KINDLING: Feuer im Dunkeln.',
    ],
    showreelPoster: 'Titelkarte von Manuel Schneiders Showreel 2026 über Schnee.',
    handshake:
      'Auf einem Steg verbeugt sich eine Clownin im gestreiften Kostüm und schüttelt einem lächelnden Bootsbesitzer die Hand; die Crew trägt Gepäck auf ein Segelboot.',
    boatsWide:
      'Weitwinkel: Zwei Segelboote segeln Seite an Seite in die Abendsonne, zwischen ihren Masten ist ein Ring aufgeriggt.',
    cinema:
      'Ein voller Kinosaal schaut auf eine Leinwand mit zwei Segelbooten, zwischen denen ein Ring aufgeriggt ist.',
    jugglers:
      'Zwei Jongleure in gestreiften Kostümen stehen auf den Bugspitzen zweier Segelboote und werfen sich vor der untergehenden Sonne Keulen zu.',
    fireHands: 'Hände über einer Flamme dicht über ruhigem Wasser, gespiegelt in der Oberfläche.',
  },

  footer: {
    contact: 'Kontakt',
    info: 'Info',
    aiNote:
      'Mit „KI-Konzept“ gekennzeichnete Bilder sind KI-generierte Visualisierungen, die den geplanten Look des Films zeigen.',
    legal: 'Impressum',
    privacy: 'Datenschutz',
    partner: 'Für Partner',
    top: 'Nach oben',
  },

  meta: {
    tagline,
  },

  partner: {
    metaTitle: 'Für Partner',
    metaDescription:
      'Zwei Segelboote, eine Manege, ein Film für die International Ocean Film Tour. Partnerschaftsoptionen für Charterfirmen und Marken.',
    kicker: 'Partnerschafts-Proposal',
    title: 'Sie haben ein Ticket.',
    pitch: [
      'Wir sind eine Truppe aus Zirkusartisten und Filmemachern, die meisten von uns aus Innsbruck. Im Sommer 2027 stechen wir in See und machen zwei Segelboote zur Manege – für einen kurzen Dokumentarfilm mit Ziel International Ocean Film Tour.',
      `Wir suchen zwei Segelboote ab ${site.boats.minLengthFt} ft, ${site.shoot.labelDe}. Ihre Flotte wird in jedem Kapitel des Films zur Bühne – und Sie erhalten Aufnahmen, Fotos und Clips für Ihre eigenen Kanäle.`,
    ],
    cta: 'Das vollständige Proposal anfordern',
    more: 'Den ganzen Film entdecken',
    backHome: 'Das ganze Programm',
    moreText:
      'Die Stunts, die Geschichte, die Truppe und der Festivalplan – alles auf einer Seite.',
  },
};
