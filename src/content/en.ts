/**
 * English website copy. Source: partnership presentation (condensed for the web,
 * no new facts). Facts (dates, numbers, contact) come from site.ts.
 * The German version (de.ts) will follow the same shape.
 */
import { site } from './site';

export const en = {
  lang: 'en' as 'en' | 'de',
  /** path prefix of this language ('' for English, '/de' for German) */
  base: '',
  ui: {
    act: 'Act',
    home: 'The Sailing Circus – home',
    actsLabel: 'Acts',
    aiLabel: 'AI concept',
    yourTicket: 'Your ticket',
    langSwitch: 'DE',
    langSwitchLabel: 'Deutsche Version',
  },
  nav: {
    acts: [
      { id: 'the-idea', num: 'I', label: 'The Idea' },
      { id: 'the-stunts', num: 'II', label: 'The Stunts' },
      { id: 'the-story', num: 'III', label: 'The Story' },
      { id: 'the-troupe', num: 'IV', label: 'The Troupe' },
      { id: 'come-aboard', num: 'V', label: 'Come Aboard' },
      { id: 'the-voyage', num: 'VI', label: 'The Voyage' },
      { id: 'finale', num: 'VII', label: 'Finale' },
    ],
    cta: 'Become a partner',
    menu: 'Menu',
    close: 'Close',
    programme: 'Programme',
  },

  hero: {
    shooting: `Shooting ${site.shoot.whereEn}`,
    dates: site.shoot.labelEn as string,
    ctaPrimary: 'Become a partner',
    ctaSecondary: 'Discover the film',
  },

  idea: {
    title: 'A circus ring, out at sea.',
    blocks: [
      {
        title: 'The movie',
        text: `A stylized documentary of ${site.film.lengthEn} about our troupe of circus artists sailing out to sea and turning their boats into a circus ring. Scripted scenes and a narrator add the humor and the look.`,
      },
      {
        title: 'For your brand',
        text: 'Your brand sails with the troupe and becomes part of the adventure. On top, you receive a sponsor cut, social clips and photos made for your own channels.',
      },
      {
        title: 'Our passion',
        text: 'Driven purely by our love for making films, creating together and performing. No agency and no client behind it – just filmmakers and artists, all fired up by the same idea.',
      },
    ],
  },

  stunts: {
    title: 'The stunts',
    lead: 'Like a ski movie, the film lives from its athlete parts.',
    text: 'Our performers hang from the masts, juggle fire on a surfboard and perform under water. Each stunt is developed together with the artists. We film them up close, from the water, from above with drones and below the surface – capturing the moment as it unfolds.',
    claim: 'Every stunt is real.',
  },

  story: {
    curtainTitle: 'Behind the curtain',
    curtainText:
      'The Sailing Circus is a hybrid documentary. Real stunts meet scripted scenes with a narrator. One overarching story ties it all together: a clown troupe on its voyage to bring the circus ring out to sea.',
    scenesTitle: 'Narrated scenes',
    scenesText: [
      'At its heart, the film follows one clear goal: a mission the troupe works towards from the first day at sea to the final show – with obstacles and funny moments on the way. We are developing this storyline with an award-winning screenwriter.',
      'Fixed scenes give the story structure, while leaving room for the spontaneous moments that only happen with a bunch of crazy circus people.',
    ],
    scenes: [
      'A hippie sailboat full of clowns arrives in a harbor of luxury yachts.',
      'A torch, a harbor at night, and a plan only clowns could come up with.',
      'Down below, the show goes on.',
    ],
    sceneNote:
      'Scripted scenes bring the humor – like a clown fishing another clown instead of a fish.',
  },

  troupe: {
    title: 'Who we are',
    text: 'Our team brings together filmmakers and circus artists from around the world, most of us based in Innsbruck. Some work in their craft full-time, others part-time. Together we combine experience in film, acrobatics, fire flow and aerial arts to create something unique at sea.',
    helmTitle: 'At the helm',
    people: [
      {
        name: 'Manuel Schneider',
        role: 'Head of Film',
        bio: 'Manu comes from ski film production, where he worked on crews for Red Bull and The North Face projects. Alongside freelance work, he spent three months at sea with Sea Shepherd, filming and flying drone on board. Beyond commercial work, he loves passion projects and regularly teams up with circus artists.',
      },
      {
        name: 'Valeria Alegria',
        role: 'Head of Circus',
        bio: "Valeria is an international performing artist and founder of Innsbruck's Innsfire, with experience across Europe and Argentina. Specializing in fire, multi hula hoop, clowning and physical theater, she excels in hosting, body language, audience engagement, costume design, face painting, show creation and on-screen movement for film.",
      },
    ],
    crewTitle: 'The crew',
    crewText:
      'The core crew is on board, fully committed and already at work. A wide network of collaborators – from music producers to aerial artists – completes the team.',
    crewCount: [
      { n: site.crew.skippers, label: 'skippers' },
      { n: site.crew.artists, label: 'artists' },
      { n: site.crew.directors, label: 'director' },
      { n: site.crew.screenwriters, label: 'screenwriter' },
    ],
    crewSoon: 'Artists to be announced',
    workTitle: 'Our work',
    workText: "We've worked together before. Here's a glimpse of what we've already created.",
    works: [
      {
        key: 'ignis',
        title: 'IGNIS',
        text: 'A mystical short film following Enja on her quest to reunite scattered artifacts and vanquish the darkness.',
      },
      {
        key: 'kindling',
        title: 'KINDLING',
        text: 'A quiet, sensual short film in which one fire dancer awakens another through paint, flame and movement.',
      },
      {
        key: 'showreel',
        title: "Beyond the circus: Manu's showreel",
        text: 'Showreel 2026.',
      },
    ],
    play: 'Play',
    videoConsent: (provider: string) =>
      `Playing loads the video from ${provider}. ${provider} may then process data (e.g. your IP address).`,
  },

  aboard: {
    title: 'The partnership',
    lead: 'Your boats as the stage.',
    stageText:
      "In “The Sailing Circus”, the boats are the troupe's home, rehearsal space and circus ring. Your fleet appears in every chapter of the film: sailing side by side, rigged for the trapeze, in the background of a fire show on the beach.",
    lookingTitle: "What we're looking for",
    looking: [
      `Two sailboats of ${site.boats.minLengthFt} ft or more, ideally the same model`,
      site.shoot.labelEn,
      'A boat with some history: lived-in on the outside, solid on the inside. Charm and character matter more to us than shine.',
    ],
    ticketsTitle: 'What you get',
    admit: 'Admit one',
    you: 'You',
    departure: 'Departure',
    tickets: [
      {
        no: '0001',
        name: 'Main partner',
        sub: 'Boats provided in full',
        perks: [
          'Dedicated footage of your fleet: drone, sailing, details and interior',
          '20–30 photos for website, catalogue and booking platforms',
          '2–3 social clips',
          'Sponsor cut of the film',
          'Own title card in the credits',
          `Exposure through the crew's and artists' social channels (${site.reach.followers} followers)`,
          'Exposure at our own screenings of the film',
          'Bonus: festival exposure if selected',
        ],
      },
      {
        no: '0002',
        name: 'Partner',
        sub: 'Boats at a reduced rate',
        perks: [
          'Selected footage and photos of your fleet, captured during the shoot',
          '1–2 social clips',
          'Name in the end titles',
          `Exposure through the crew's and artists' social channels (${site.reach.followers} followers)`,
          'Exposure at our own screenings of the film',
          'Bonus: festival exposure if selected',
        ],
      },
    ],
    // third, smaller ticket for brands without boats (site.features.supplierTicket)
    supplier: {
      no: '0003',
      kicker: 'For brands without boats',
      name: 'Crew partner',
      sub: 'Gear, props or support',
      text: 'Rigging and sailing gear, fire and juggling props, camera equipment – or support of another kind. Come on board with what you do best, and we will put together a package that fits your contribution.',
      perks: [
        'Your gear in real use on board – in photos and footage from the shoot',
        'Name in the end titles',
        `Exposure through the crew's and artists' social channels (${site.reach.followers} followers)`,
        'Exposure at our own screenings of the film',
      ],
      cta: "Let's talk",
    },
    ticketCta: 'Request the proposal',
    safeTitle: 'Safe hands on board',
    safeLead: 'Your boats come back the way they left.',
    safe: [
      {
        icon: 'rigging',
        title: 'Rigging',
        text: 'An experienced rigger installs the trapeze, approved with you in advance. No permanent changes to the boat.',
      },
      {
        icon: 'fire',
        title: 'Fire',
        text: 'No fire spinning on or near the boats. Torches and fire breathing follow a safety plan with a dedicated safety person, agreed with you in advance.',
      },
      {
        icon: 'insurance',
        title: 'Insurance',
        text: 'Production and accident insurance covering all stunts, plus the standard deposit.',
      },
      { icon: 'crew', title: 'Crew', text: 'Three experienced skippers on board at all times.' },
    ],
  },

  voyage: {
    title: 'From script to screen',
    timetable: 'Timetable',
    item: 'Item',
    youAreHere: 'You are here',
    festivalsTitle: 'Festivals',
    festivalsText: `We are making the film for a festival run in ${site.film.festivalRun}, with the International Ocean Film Tour as our main goal. Alongside it, we're aiming for festivals in three worlds: the ocean, short film and the circus.`,
    mainTarget: 'Main target',
    mainName: 'International Ocean Film Tour',
    mainText:
      'Ocean documentaries on tour through cinemas across Europe. 300+ cities in 7 countries.',
    groups: [
      {
        title: 'Ocean film festivals',
        items: [
          ['CINEMARE Kiel', "Europe's biggest annual ocean film festival"],
          [
            'International Ocean Film Festival San Francisco',
            "CINEMARE's partner festival in the US",
          ],
        ],
      },
      {
        title: 'Short film festivals',
        items: [
          ['VIENNA SHORTS', 'Oscar-, BAFTA- and EFA-qualifying'],
          ['Odense International Film Festival', "Denmark's oldest film festival"],
          ['Diagonale', 'The festival of Austrian film'],
        ],
      },
      { title: 'Circus', items: [['Circus & Film network', 'Cologne']] },
    ],
    targetsNote: 'These are our targets – submissions follow in autumn 2027.',
  },

  finale: {
    line: 'Come aboard and help us bring a little joy to the world.',
    formTitle: 'Send me the full proposal',
    formLead: "Tell us who you are and we'll send you the complete partnership proposal.",
    mailSubject: 'Partnership proposal – The Sailing Circus',
    directTitle: 'Or talk to us directly',
  },

  form: {
    name: 'Name',
    company: 'Company',
    email: 'Email',
    role: 'Your role',
    optional: 'optional',
    interest: "I'm interested in",
    interests: [
      { value: 'boats', label: 'Providing boats' },
      { value: 'gear', label: 'Gear & props' },
      { value: 'other', label: 'Something else' },
    ],
    message: 'Message',
    consent:
      "I'd like to receive the partnership proposal and be contacted about The Sailing Circus by email. I understand that I can withdraw my consent at any time.",
    privacyHint: 'Details in our',
    privacyLink: 'privacy policy',
    submit: 'Send me the proposal',
    sending: 'Sending…',
    required: 'Please fill in this field.',
    invalidEmail: 'Please enter a valid email address.',
    consentRequired: 'Please confirm so we may send you the proposal.',
    successTitle: 'Your ticket is booked.',
    successText: "We'll be in touch within a few days. Fair winds until then!",
    errorText: 'Something went overboard. Please try again or write to us directly:',
  },

  meta: {
    tagline: site.tagline as string,
  },

  partner: {
    metaTitle: 'For partners',
    metaDescription:
      'Two sailboats, one circus ring, a film for the International Ocean Film Tour. Partnership options for charter companies and brands.',
    kicker: 'Partnership proposal',
    title: "You've got a ticket.",
    pitch: [
      'We are a troupe of circus artists and filmmakers, most of us from Innsbruck. In summer 2027 we set sail to turn two sailboats into a circus ring – for a short documentary aimed at the International Ocean Film Tour.',
      `We're looking for two sailboats of ${site.boats.minLengthFt} ft or more, ${site.shoot.labelEn}. Your fleet becomes the stage in every chapter of the film – and you get footage, photos and clips for your own channels.`,
    ],
    cta: 'Request the full proposal',
    more: 'Discover the whole film',
    backHome: 'The full programme',
    moreText: 'The stunts, the story, the troupe and the festival plan – all on one page.',
  },

  pages: {
    thanksKicker: 'Admit one',
    backOnBoard: 'Back on board',
    errorTitle: 'Something went overboard.',
    tryAgain: 'Try again',
    lostTitle: 'This clown fell overboard.',
    lostText: "The page you were looking for has drifted off. Let's get you back on deck.",
  },

  alt: {
    hero: 'Two sailboats side by side on calm water at golden hour; between their masts an aerial artist hangs in a ring above the sea.',
    clownPointing:
      'A clown with a red nose and ruffled collar stands on a sailboat and points ahead, sails and sea behind her.',
    stunts: [
      'A fire artist seen from above, spinning a burning hoop at night.',
      'A performer swings a fire hoop in a bright arc against the night.',
      'Two acrobats balance on a stand-up paddle board in front of an anchored sailboat.',
      'A man on a paddle board holds a burning torch at dusk, towed by a sailboat.',
      'An acrobat stands on a partner’s shoulders between white sun sails, arms raised.',
      'Juggling balls fly against a bright sky above a performer.',
    ],
    fisheye:
      'A clown with a red nose and ruffled collar punches towards the camera on the deck of a sailboat; the crew works on the rigging behind her.',
    scenes: [
      'Clowns on a weathered sailboat moored between large white luxury yachts.',
      'Two clowns face each other by torchlight in a harbor at night.',
      'A clown juggles clubs and rings under water among fish.',
    ],
    smoke: 'Fire artists in thick smoke at night, flames glowing orange through the haze.',
    manu: 'Black-and-white portrait of Manuel Schneider.',
    valeria:
      'Black-and-white stage photo of Valeria Alegria with a red clown nose, laughing, one hand raised.',
    ignisPoster: 'Still from IGNIS: two torches burning in a dark forest.',
    ignisStills: [
      'Still from IGNIS: fire reflected in a mirror.',
      'Still from IGNIS: a face in darkness.',
      'Still from IGNIS: a figure above a sea of clouds.',
    ],
    kindlingPoster: 'Still from KINDLING: two small fires reflected on a mountain lake at night.',
    kindlingStills: [
      'Still from KINDLING: a dancer lying in a forest clearing.',
      'Still from KINDLING: hair lit in red light.',
      'Still from KINDLING: a brush painting on skin.',
      'Still from KINDLING: fire in the dark.',
    ],
    showreelPoster: 'Title card of Manuel Schneider’s Showreel 2026 over snow.',
    handshake:
      'On a jetty, a clown in a striped costume bows and shakes hands with a smiling boat owner; crew carry luggage onto a sailboat.',
    boatsWide:
      'Wide view: two sailboats sail side by side into the evening sun, a ring rigged between their masts.',
    cinema:
      'A full cinema audience watches a screen showing two sailboats with a ring rigged between them.',
    jugglers:
      'Two jugglers in striped costumes stand on the bows of two sailboats and throw clubs to each other against the setting sun.',
    fireHands: 'Hands held over a flame close to calm water, mirrored in the surface.',
  },

  footer: {
    contact: 'Contact',
    info: 'Info',
    aiNote:
      'Images marked “AI concept” are generated visuals showing the intended look of the film.',
    legal: 'Legal notice',
    privacy: 'Privacy',
    partner: 'For partners',
    top: 'Back to top',
  },
};

export type Dict = typeof en;
