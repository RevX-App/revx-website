/** Guide kinds in display order, with the heading used on /guides and in llms-full.txt. */
export const GUIDE_KINDS = [
  { kind: 'vs-shop', heading: 'Mobile mechanic vs. shops' },
  { kind: 'vs-diy', heading: 'Mobile mechanic vs. DIY' },
  { kind: 'vs-app', heading: 'RevX.website vs. other apps' },
  { kind: 'service', heading: 'Repairs and services' },
  { kind: 'area', heading: 'San Diego areas' },
] as const;

export const GUIDE_CTA = 'Get a mobile mechanic on RevX.website';
