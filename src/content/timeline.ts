/**
 * Timetable from the partnership presentation (Gantt).
 * Month index: 0 = Dec 2026 … 12 = Dec 2027, 13 = 2028.
 * `spans` = [startIndex, endIndexInclusive][]
 */
export const MONTHS = [
  'Dec',
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
  '2028',
] as const;
export const YEAR_OF = (i: number) => (i === 0 ? 2026 : i <= 12 ? 2027 : 2028);

export type Phase = 'pre' | 'shoot' | 'post' | 'release';
export interface Row {
  label: string;
  when: string;
  spans: [number, number][];
}
export const timeline: { phase: Phase; title: string; rows: Row[] }[] = [
  {
    phase: 'pre',
    title: 'Pre-production',
    rows: [
      { label: 'Script, story & style development', when: 'Dec 2026 – Mar 2027', spans: [[0, 3]] },
      {
        label: 'Public funding applications & decisions',
        when: 'Dec – Jan, Mar – Apr 2027',
        spans: [
          [0, 1],
          [3, 4],
        ],
      },
      { label: 'Sponsor partnerships', when: 'Dec 2026 – Apr 2027', spans: [[0, 4]] },
      { label: 'Crew finalized', when: 'Dec 2026 – Mar 2027', spans: [[0, 3]] },
      { label: 'Costumes & props', when: 'Feb – May 2027', spans: [[2, 5]] },
      { label: 'Stunt planning & rehearsals', when: 'Mar – Jun 2027', spans: [[3, 6]] },
    ],
  },
  {
    phase: 'shoot',
    title: 'Shoot',
    rows: [{ label: 'Shoot at sea', when: '21 Jun – 4 Jul 2027', spans: [[6, 7]] }],
  },
  {
    phase: 'post',
    title: 'Post-production',
    rows: [
      { label: 'Sponsor photos', when: 'Jul 2027', spans: [[7, 7]] },
      { label: 'Rough cut', when: 'Jul – Sep 2027', spans: [[7, 9]] },
      { label: 'Teaser', when: 'Sep 2027', spans: [[9, 9]] },
      { label: 'Picture lock, grading, sound & music', when: 'Sep – Oct 2027', spans: [[9, 10]] },
      { label: 'Sponsor cut & social clips delivered', when: 'Nov – Dec 2027', spans: [[11, 12]] },
    ],
  },
  {
    phase: 'release',
    title: 'Festivals & release',
    rows: [
      { label: 'Festival submissions', when: 'Oct – Nov 2027', spans: [[10, 11]] },
      { label: 'Premiere in Innsbruck', when: 'Dec 2027', spans: [[12, 12]] },
      { label: 'Festival run', when: 'Dec 2027 – 2028', spans: [[12, 13]] },
      { label: 'Sponsor cut public & online release', when: '2028', spans: [[13, 13]] },
    ],
  },
];

/** Month index of a date (build time) for the "You are here" marker; null if outside. */
export function monthIndex(d = new Date()): number | null {
  const i = (d.getFullYear() - 2026) * 12 + d.getMonth() - 11;
  if (i < 0) return null;
  return Math.min(i, 13);
}
