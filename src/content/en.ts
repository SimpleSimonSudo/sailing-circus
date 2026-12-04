/**
 * English website copy (v2, Dec 2026): short, headline-led, sponsor benefit first.
 * Source: Partnership Proposal V2 (slide_decs/). Facts come from site.ts.
 * de.ts has the same shape (typed as Dict, so a missing translation breaks the build).
 */
import { site } from './site';

export const en = {
  lang: 'en' as 'en' | 'de',
  /** path prefix of this language ('' for English, '/de' for German) */
  base: '',
  ui: {
    home: 'The Sailing Circus – home',
    aiLabel: 'AI concept',
    langSwitch: 'DE',
    langSwitchLabel: 'Deutsche Version',
    option: 'Option',
  },
  nav: { cta: 'Become a partner' },

  meta: {
    tagline: site.tagline as string,
    description:
      'A circus troupe sets sail in summer 2027 and turns two sailboats into a circus ring. A short documentary, and a campaign for your brand.',
  },

  hero: {
    shooting: `Shooting ${site.shoot.whereEn}`,
    dates: site.shoot.labelEn as string,
    cta: 'Become a partner',
  },

  film: {
    kicker: 'The film',
    title: 'Real stunts. Out at sea.',
    text: `A short documentary, ${site.film.lengthEn} long. Our artists hang from the masts, juggle fire on a surfboard and perform under water.`,
    claim: 'Every stunt is real.',
    storyTitle: 'And a story to tell.',
    storyText:
      'Scripted scenes and a narrator bring the humor. We are writing the story with an award-winning screenwriter.',
    scenes: [
      'A hippie boat full of clowns in a harbor of luxury yachts.',
      'A harbor at night and a plan only clowns could come up with.',
      'Down below, the show goes on.',
    ],
  },

  stage: {
    kicker: 'The partnership',
    title: 'Your boats are the stage.',
    text: "The boats are the troupe's home, rehearsal space and circus ring. Your fleet is in every chapter of the film.",
  },

  campaign: {
    kicker: "What's in it for you",
    title: 'A campaign made only for your fleet.',
    text: 'While we shoot the film, we shoot your campaign. Your boats become a floating circus stage. Pictures no regular boat shoot can get.',
    items: [
      {
        title: 'Brand film',
        text: '60 to 90 seconds, cut from the voyage, your brand at its heart.',
      },
      { title: 'Social content', text: 'Reels and clips in vertical format, ready to post.' },
      {
        title: 'Photography',
        text: 'High-end stills for your website, catalogue and booking platforms.',
      },
      { title: 'Shaped with you', text: 'We develop the idea together before we set sail.' },
    ],
  },

  reach: {
    kicker: 'Your boats on screen',
    title: 'Seen far beyond the harbor.',
    items: [
      {
        big: '300+',
        label: 'cities',
        text: 'The International Ocean Film Tour is our main goal for 2028: 7 countries, cinemas across Europe.',
      },
      {
        big: '7k+',
        label: 'followers',
        text: "Across the crew's channels today, with only half of the crew on board so far.",
      },
      {
        big: 'TV',
        label: '& streaming',
        text: 'After the festivals we pitch the film to broadcasters, starting with Red Bull TV and ServusTV.',
      },
    ],
    festivals:
      'Also on our list: CINEMARE Kiel, Ocean Film Festival San Francisco, VIENNA SHORTS, Odense, Diagonale and Circus & Film Cologne.',
    socialTitle: 'Your brand, tagged all the way.',
    social: [
      { when: 'June – July 2027', title: 'Daily stories from on board, ready to repost.' },
      { when: 'Autumn 2027', title: 'Photos and reels from the voyage.' },
      { when: '2028', title: 'Teasers, trailer and behind the scenes around the premiere.' },
    ],
  },

  tickets: {
    title: 'Two ways on board.',
    looking: [
      `Two sailboats, ${site.boats.minLengthFt} ft or more, ideally the same model`,
      site.shoot.labelEn,
      'Lived-in on the outside, solid on the inside. Character beats shine.',
    ],
    admit: 'Admit one',
    you: 'You',
    departure: 'Departure',
    options: [
      {
        no: '0001',
        name: 'Main partner',
        sub: 'Boats provided in full',
        perks: [
          'Your own brand film',
          'Dedicated footage of your fleet: drone, sailing, details, interior',
          '20–30 photos for website, catalogue and booking platforms',
          '2–3 social clips',
          'Your own title card in the credits',
          `Shout-outs on our social channels (${site.reach.followers} followers)`,
          'Your name at all our screenings',
          'Bonus: festival exposure if selected',
        ],
      },
      {
        no: '0002',
        name: 'Partner',
        sub: 'Boats at a reduced rate',
        perks: [
          'Footage and photos of your fleet from the shoot',
          '1–2 social clips',
          'Name in the end titles',
          `Shout-outs on our social channels (${site.reach.followers} followers)`,
          'Your name at all our screenings',
          'Bonus: festival exposure if selected',
        ],
      },
    ],
    supplier: {
      name: 'No boats?',
      text: 'Gear, props or other support are just as welcome. We build a package around what you bring.',
      cta: "Let's talk",
    },
  },

  safe: {
    title: 'Safe hands on board.',
    lead: 'Your boats come back the way they left.',
    items: [
      {
        icon: 'rigging',
        title: 'Rigging',
        text: 'A pro rigger installs the trapeze, agreed with you. No permanent changes.',
      },
      {
        icon: 'fire',
        title: 'Fire',
        text: 'No fire spinning on or near the boats. Safety plan and safety person.',
      },
      {
        icon: 'insurance',
        title: 'Insurance',
        text: 'Production and accident insurance, plus the standard deposit.',
      },
      { icon: 'crew', title: 'Skippers', text: 'Two experienced skippers on board at all times.' },
    ],
  },

  team: {
    title: 'Who we are.',
    text: 'Filmmakers and circus artists, most of us based in Innsbruck.',
    people: [
      {
        name: 'Manuel Schneider',
        role: 'Head of Film',
        bio: 'Ski films with crews for Red Bull and The North Face. Three months at sea with Sea Shepherd as camera and drone operator.',
      },
      {
        name: 'Valeria Alegria',
        role: 'Head of Circus',
        bio: 'Fire, multi-hoop, clowning and physical theater. Founder of Innsfire, on stage across Europe and Argentina.',
      },
    ],
    crew: [
      `${site.crew.skippers} skippers`,
      `${site.crew.artists} artists`,
      'a director',
      'a screenwriter',
    ],
    crewNote: 'The core crew is on board and already at work.',
    workTitle: 'What we made before',
    works: [
      { key: 'ignis', title: 'IGNIS', text: 'Short film' },
      { key: 'kindling', title: 'KINDLING', text: 'Short film' },
      { key: 'showreel', title: 'Showreel 2026', text: 'Manuel Schneider' },
    ],
    play: 'Play',
    videoConsent: (provider: string) =>
      `Playing loads the video from ${provider}, which may process data such as your IP address.`,
  },

  voyage: {
    title: 'The voyage.',
    steps: [
      {
        when: 'Now – June 2027',
        title: 'Script, crew, stunts',
        text: 'Story, partners, costumes and rehearsals.',
      },
      {
        when: '21 June – 4 July 2027',
        title: 'Shoot at sea',
        text: 'Two weeks, two boats, one circus.',
      },
      {
        when: 'July – Dec 2027',
        title: 'Your campaign',
        text: 'Photos in July, brand film and clips by December.',
      },
      {
        when: 'Dec 2027 – 2028',
        title: 'Premiere & festivals',
        text: 'Premiere in Innsbruck, then the festival run.',
      },
    ],
    now: 'You are here',
  },

  finale: {
    line: 'Come aboard and help us bring a little joy to the world.',
    formTitle: 'Get the full proposal.',
    formLead: "Tell us who you are. We'll send you everything, usually within a few days.",
    direct: 'Or write to',
    mailSubject: 'Partnership proposal – The Sailing Circus',
  },

  form: {
    name: 'Name',
    company: 'Company',
    email: 'Email',
    message: 'Anything we should know?',
    optional: 'optional',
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
    errorText: 'Something went overboard. Please try again or write to us:',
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
    stunts: [
      'A fire artist seen from above, spinning a burning hoop at night.',
      'Two acrobats balance on a stand-up paddle board in front of an anchored sailboat.',
      'An acrobat stands on a partner’s shoulders between white sun sails, arms raised.',
      'A man on a paddle board holds a burning torch at dusk, towed by a sailboat.',
    ],
    scenes: [
      'Clowns on a weathered sailboat moored between large white luxury yachts.',
      'Two clowns face each other by torchlight in a harbor at night.',
      'A clown juggles clubs and rings under water among fish.',
    ],
    handshake:
      'On a jetty, a clown in a striped costume bows and shakes hands with a smiling boat owner; crew carry luggage onto a sailboat.',
    brandSail:
      'An acrobat does a handstand on the bow rail of a sailing yacht; “Your Brand Name” is painted on the hull.',
    phone:
      'A hand films a juggling clown on deck with a phone; the screen shows an Instagram story.',
    cinema:
      'A full cinema audience watches a screen showing two sailboats with a ring rigged between them.',
    fireHands: 'Hands held over a flame close to calm water, mirrored in the surface.',
    manu: 'Black-and-white portrait of Manuel Schneider.',
    valeria:
      'Black-and-white stage photo of Valeria Alegria with a red clown nose, laughing, one hand raised.',
    ignisPoster: 'Still from IGNIS: two torches burning in a dark forest.',
    kindlingPoster: 'Still from KINDLING: two small fires reflected on a mountain lake at night.',
    showreelPoster: 'Title card of Manuel Schneider’s Showreel 2026 over snow.',
    jugglers:
      'Two jugglers in striped costumes stand on the bows of two sailboats and throw clubs to each other against the setting sun.',
  },

  footer: {
    contact: 'Contact',
    info: 'Info',
    aiNote:
      'Images marked “AI concept” are generated visuals showing the intended look of the film.',
    legal: 'Legal notice',
    privacy: 'Privacy',
  },
};

export type Dict = typeof en;
