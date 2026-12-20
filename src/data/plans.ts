// The plans on /pricing. Plans differ ONLY in how many frames they export a month and the
// support around that, never in features (negacon-converter NEXT_BUILD_TODO §4). Prices show
// once SITE.stage === 'released'. Personal is final and on sale (2026-11-10: €99 incl. VAT,
// sold on the North Harbour Instruments Shopify store, licence issued by hand within one
// working day). Professional (the tier for professionals and small labs; "Small lab" until
// 2026-11-10) and Lab are undecided — `price: null` shows "Contact for pricing".
// Personal's terms are also written out in /licence-terms/ (src/pages/licence-terms.astro):
// changing them there = a NEW version of the licence terms, never an edit of the old one.
// `checkout` is the shop's product URL for that plan.

export type Plan = {
  name: string;
  for: string;
  allowance: number | null;  // exported frames per calendar month; null = unlimited
  scope: string;             // who or what one licence covers
  price: string | null;      // e.g. '€99'; null = "Contact for pricing" once released
  priceNote?: string;        // e.g. 'once, with a year of updates', '/ month'
  extras: string[];          // support and service only: every plan has every feature
  checkout: string;
};

export const PLANS: Plan[] = [
  {
    name: 'Personal',
    for: 'Photographers scanning their own film',
    allowance: 500,
    scope: 'One person, up to 2 computers',
    price: '€99',
    priceNote: 'once, incl. VAT',
    extras: ['A year of updates', 'Email support'],
    checkout: 'https://northharbourinstruments.com/products/obelisk-annual-license',
  },
  {
    name: 'Professional',
    for: 'Professionals and small labs scanning for clients',
    allowance: 2000,   // 2026-11-10: was 4,000 — a 100-roll lab (~3,600 frames) must land on Lab
    scope: 'One scanning station',
    price: null,
    extras: ['Email support'],
    checkout: '',
  },
  {
    name: 'Lab',
    for: 'Labs scanning customer film every day',
    allowance: null,
    scope: 'Per scanning station',
    price: null,
    extras: ['Onboarding call and help calibrating your rig', 'Priority support'],
    checkout: '',
  },
];

// True of every licence, whatever the tier. Shown before release too.
export const INCLUDED = [
  'Standalone macOS & Windows app (no Lightroom or Adobe subscription required)',
  'Lab auto conversion modelled on minilab printers, with no calibration needed',
  'Calibrated conversion for colour negative (C-41, ECN-2), black & white and slide',
  'Calibration tools to build profiles for your own stocks and light',
  'Scanning rigs, film stock map and automatic roll base',
  'Scan quality control and exposure contact sheets',
  'Local automatic orientation and live GPU grading with background export',
];
