export type InitiativeAccent = 'amber' | 'sage' | 'forest';

export type Initiative = {
  number: string;
  title: string;
  description: string;
  accent: InitiativeAccent;
  /** External website URL once the dedicated initiative site is live. */
  externalUrl?: string;
};

export const storyContent = {
  eyebrow: 'Rooted at MEC · Since 2011',
  titlePrefix: 'What Thanal',
  titleAccent: 'Means',
  caption: 'Humanity is our common ground.',
  lead: 'In Malayalam, Thanal means shade — a quiet shelter from harsh sun and uncertain days. Born at Government Model Engineering College, Kochi, it began with students choosing to notice and stand beside people navigating hardship.',
  body: 'What started as a campus promise has grown into an everyday habit of shared care — turning a single rupee saved daily, warm meals packed between classes, and steady support for dialysis patients into real relief.',
  pillars: [
    {
      label: 'Campus-led',
      detail: 'Run entirely by MEC students stepping up beyond the classroom.',
    },
    {
      label: 'Everyday giving',
      detail: 'Small, steady contributions built for consistent community care.',
    },
    {
      label: 'Direct support',
      detail: 'Reaching patients, families, and neighbours when it matters most.',
    },
  ],
} as const;

export const initiatives: Initiative[] = [
  {
    number: '01',
    title: 'One Day One Rupee',
    description:
      'Small, everyday giving that grows into a dependable safety net for someone who needs it.',
    accent: 'amber',
  },
  {
    number: '02',
    title: 'Food Packet Distribution',
    description:
      'Turning shared meals into moments of dignity, warmth and human connection.',
    accent: 'sage',
  },
  {
    number: '03',
    title: 'Pratheeksha',
    description:
      'Standing with dialysis patients and their families through difficult, ongoing treatment.',
    accent: 'forest',
  },
];

export const siteInfo = {
  name: 'thanal',
  subname: 'MEC · KOCHI',
  addressLine1: 'Government Model Engineering College',
  addressLine2: 'Thrikkakara, Kochi',
} as const;
