/**
 * English website copy (v2.2): wording follows the Partnership Proposal V2 slides
 * (slide_decs/), only lightly shortened. Facts come from site.ts.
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
    description: site.tagline as string,
  },

  hero: {
    shooting: `Shooting ${site.shoot.whereEn}`,
    dates: site.shoot.labelEn as string,
    cta: 'Become a partner',
  },

  film: {
    kicker: 'The movie',
    text: `A stylized documentary of ${site.film.lengthEn} about our troupe of circus artists sailing out to sea and turning their boats into a circus ring.`,
  },

  stunts: {
    title: 'The stunts',
    text: 'Our performers hang from the masts, juggle fire on a surfboard and perform under water.',
  },

  scenes: {
    title: 'Narrated scenes',
    text: 'Scripted scenes bring humor and structure. We are developing the storyline with an award-winning screenwriter.',
    captions: ['', '', ''],
  },

  stage: {
    kicker: 'The partnership',
    title: 'Your boats as the stage',
    text: "The boats are the troupe's home, rehearsal space and circus ring. Your fleet appears in every chapter of the film: sailing side by side, rigged for the trapeze or in the background of a fire show.",
  },

  campaign: {
    title: 'Your own unique campaign',
    text: 'While we shoot the film, we create a campaign made only for your fleet. Your boats become a floating circus stage, captured in a way no regular boat shoot can offer.',
    items: [
      {
        title: 'Brand film',
        text: 'Your own short film, 60 to 90 seconds, cut from the voyage.',
      },
      {
        title: 'Social content',
        text: 'Reels and clips in vertical format, ready to post.',
      },
      {
        title: 'Photography',
        text: 'High-end stills from on board for web, print and campaigns.',
      },
      {
        title: 'Shaped with you',
        text: 'We develop the idea together with you before the shoot.',
      },
    ],
  },

  social: {
    title: 'Social media',
    text: 'Artists, filmmakers, friends and sailors follow our work and share it.',
    steps: [
      {
        when: 'June – July 2027',
        title: 'During the shoot',
        text: 'Daily stories from on board, your brand tagged.',
      },
      {
        when: 'Autumn 2027',
        title: 'After the shoot',
        text: 'Photos and reels from the voyage.',
      },
      {
        when: '2028',
        title: 'At release',
        text: 'Teasers, trailers and behind the scenes around the premiere.',
      },
    ],
    reachLabel: 'Our reach today',
    reach: site.reach.followers as string,
    reachText: 'Followers, with only half of our crew on board so far.',
  },

  festivals: {
    title: 'Film festivals',
    text: 'We are making the film for a festival run in 2028. Our main goal is the International Ocean Film Tour, with screenings in 300+ cities in 7 countries.',
    note: 'These are our goals. A festival selection cannot be promised.',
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
    beyondTitle: 'Beyond festivals',
    beyondText:
      'After the festival run, we will pitch the film to broadcasters and streaming platforms, starting with Red Bull TV and ServusTV.',
  },

  tickets: {
    title: 'What you get',
    lookingTitle: "What we're looking for",
    looking: [
      `Two sailboats of ${site.boats.minLengthFt} ft or more, ideally the same model`,
      site.shoot.labelEn,
      'A boat with some history: lived-in on the outside, solid on the inside. Charm and character matter more to us than shine.',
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
          'Brand film',
          '20–30 photos for website, catalogue and booking platforms',
          '2–3 social clips',
          'Dedicated footage of your fleet: drone, sailing, details and interior',
          'Own title card in the credits',
          `Exposure on the crew's and artists' social channels (${site.reach.followers} followers)`,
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
          `Exposure on the crew's and artists' social channels (${site.reach.followers} followers)`,
          'Exposure at our own screenings of the film',
          'Bonus: festival exposure if selected',
        ],
      },
    ],
    supplier: {
      name: 'Crew partner',
      text: 'No boats, but gear, props or other support? Welcome on board too.',
      cta: "Let's talk",
    },
  },

  safe: {
    title: 'Safe hands on board',
    lead: '',
    items: [
      {
        icon: 'rigging',
        title: 'Rigging',
        text: 'An experienced rigger installs the trapeze, approved with you in advance. No permanent changes.',
      },
      {
        icon: 'fire',
        title: 'Fire',
        text: 'No fire spinning on or near the boats. Torches follow a safety plan with a safety person.',
      },
      {
        icon: 'insurance',
        title: 'Insurance',
        text: 'Production and accident insurance covering all stunts, plus the standard deposit.',
      },
      {
        icon: 'crew',
        title: 'Crew',
        text: `${site.crew.skippers === 2 ? 'Two' : String(site.crew.skippers)} experienced skippers on board at all times.`,
      },
    ],
  },

  team: {
    title: 'Who we are',
    text: 'Our team brings together filmmakers and circus artists from around the world, most of us based in Innsbruck.',
    helmTitle: 'At the helm',
    people: [
      {
        name: 'Manuel Schneider',
        role: 'Head of Film',
        bio: 'Ski film production with crews for Red Bull and The North Face, three months at sea with Sea Shepherd as camera and drone operator.',
      },
      {
        name: 'Valeria Alegria',
        role: 'Head of Circus',
        bio: 'International performing artist and founder of Innsfire. Fire, multi-hula hoop, clowning and physical theater.',
      },
    ],
    crewTitle: 'The crew',
    crewText:
      'The core crew is on board: two skippers, three artists, a director and a screenwriter.',
    workTitle: 'Our work',
    workText: "We've worked together before. Here's a glimpse of what we've already created.",
    works: [
      {
        key: 'ignis',
        title: 'IGNIS',
        text: 'Short film',
      },
      {
        key: 'kindling',
        title: 'KINDLING',
        text: 'Short film',
      },
      { key: 'showreel', title: 'Showreel 2026', text: 'Manuel Schneider' },
    ],
    play: 'Play',
    videoConsent: (provider: string) => `Loads the player from ${provider} on click.`,
  },

  voyage: {
    title: 'From script to screen',
    steps: [
      {
        when: 'Dec 2026 – Jun 2027',
        title: 'Pre-production',
        text: 'Script, story, funding, partners, crew, rehearsals.',
      },
      { when: '21 Jun – 4 Jul 2027', title: 'Shoot', text: 'Shoot at sea.' },
      {
        when: 'Jul – Dec 2027',
        title: 'Post-production',
        text: 'Sponsor photos in July, brand film and clips by December.',
      },
      {
        when: 'Oct 2027 – 2028',
        title: 'Festivals & release',
        text: 'Premiere in Innsbruck, festival run, online release.',
      },
    ],
    now: 'You are here',
  },

  finale: {
    line: 'Come aboard and help us bring a little joy to the world.',
    formTitle: 'Send me the full proposal',
    formLead: "Leave your details and we'll send you the full partnership proposal by email.",
    direct: 'Contact: Manuel Schneider,',
    mailSubject: 'Partnership proposal – The Sailing Circus',
  },

  form: {
    name: 'Name',
    company: 'Company',
    email: 'Email',
    message: 'Message',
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
      'Seen from above: an aerial artist in a sequinned costume with black feather wings hangs in a hoop above the open sea, between two sailboats.',
      'A man on a paddle board holds a burning torch at dusk, towed by a sailboat.',
      'A clown in a striped costume swims under water among fish.',
    ],
    scenes: [
      'Clowns on a weathered sailboat moored between large white luxury yachts.',
      'Two clowns face each other by torchlight in a harbor at night.',
      'The circus troupe lands on a beach in a crowded inflatable dinghy: a ringmaster in a top hat, a strongman, clowns and acrobats; their sailboat lies anchored in the bay behind them.',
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
      'Images marked “AI concept” are AI-generated concept images showing the intended look of the film.',
    legal: 'Legal notice',
    privacy: 'Privacy',
  },
};

export type Dict = typeof en;
