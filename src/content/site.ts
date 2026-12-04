/**
 * Single source of truth for all facts shown on the website.
 * Change a fact HERE – every page picks it up.
 * Items marked TODO/CONFIRM are provisional (see docs/OPEN_QUESTIONS.md).
 */
export const site = {
  title: 'The Sailing Circus',
  tagline:
    'A short documentary about a troupe of artists who set sail to take the circus ring out to sea.',
  production: 'A Manuel Visual Production',
  url: 'https://sailing-circus.at',

  film: {
    // CONFIRM: presentation says 15–20 min (slide 2) and 10–15 min (slide 15).
    // Decision 2026-12-03 (docs/DECISIONS.md): "around 15 minutes" fits both.
    lengthEn: 'around 15 minutes',
    lengthDe: 'rund 15 Minuten',
    lengthShortEn: '~15 min',
    format: 'Hybrid documentary (short)',
    status: 'In pre-production',
    festivalRun: 2028,
    mainFestivalGoal: 'International Ocean Film Tour',
  },

  shoot: {
    startISO: '2027-06-21',
    endISO: '2027-07-04',
    labelEn: '21 June – 4 July 2027',
    labelDe: '21. Juni – 4. Juli 2027',
    ticketDate: '21.06.2027',
    // Intentionally neutral – the region depends on the boat partners.
    whereEn: 'at sea',
    whereDe: 'auf See',
  },

  boats: {
    count: 2,
    // CONFIRM: presentation has "???ft". Decision: 40 ft = typical charter size
    // (e.g. 40–41 ft cruising yachts) and enough deck for rigging + crew.
    minLengthFt: 40,
  },

  crew: {
    skippers: 2, // V2 deck (2026-12-04)
    artists: 3,
    directors: 1,
    screenwriters: 1,
    base: 'Innsbruck, Tyrol, Austria',
  },

  reach: {
    // Unified from "7k" / "+7k" in the presentation.
    followers: '7k+',
  },

  contact: {
    person: 'Manuel Schneider',
    role: 'Head of Film',
    email: 'contact@sailing-circus.at',
    // No phone number on the website (private mobile – decision 2026-12-03).
  },

  // Legal notice (Offenlegung § 25 MedienG / Anbieterkennzeichnung). CONFIRM before production.
  legal: {
    owner: 'Manuel Schneider',
    ownerNote: 'A Manuel Visual Production',
    careOf: 'c/o Simon Schneider',
    street: 'Pappelweg 8',
    city: '86391 Stadtbergen',
    country: 'Deutschland',
    // UID / VAT ID: only if one exists – leave empty otherwise.
    vatId: 'ATU83024914',
    purpose:
      'Informationen über das Filmprojekt „The Sailing Circus“ und Anbahnung von Partnerschaften.',
    // shows a visible "draft" banner on the legal pages until reviewed
    draft: false,
  },

  features: {
    // Curtain intro on the home page – off until a variant is approved (see /design)
    curtain: false,
    // "No boats?" line under the tickets for brands without boats
    supplierTicket: true,
  },

  // public links (footer + Manu's bio)
  links: {
    instagram: {
      label: 'Instagram',
      handle: '@manuel.visual',
      url: 'https://www.instagram.com/manuel.visual/',
    },
    portfolio: {
      label: 'Portfolio',
      handle: 'manuelvisual.myportfolio.com',
      url: 'https://manuelvisual.myportfolio.com/',
    },
  },

  videos: {
    ignis: { provider: 'youtube', id: 'fAwlCypYBWE', title: 'IGNIS' },
    kindling: { provider: 'vimeo', id: '1214282101', title: 'KINDLING' },
    showreel: { provider: 'vimeo', id: '1190718317', title: 'Showreel 2026' },
  },
} as const;

export type Site = typeof site;
