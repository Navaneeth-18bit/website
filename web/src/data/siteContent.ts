export type HeroSlide = {
  id: string;
  image: string;
  alt: string;
  description: string;
  video?: string;
};

export type ImpactIconName = 'sprout' | 'coins' | 'hands';

export type ImpactStat = {
  id: string;
  icon: ImpactIconName;
  line1: string;
  line2: string;
};

export type CareMessageCategory = 'School Partner' | 'Palliative Care';

export type CareMessage = {
  id: string;
  category: CareMessageCategory;
  quote: string;
  senderRole: string;
  organization: string;
  year: string;
};

export type InitiativeAccent = 'amber' | 'sage' | 'forest';

export type Initiative = {
  number: string;
  title: string;
  description: string;
  image: string;
  accent: InitiativeAccent;
  /** External website URL once the dedicated initiative site is live. */
  externalUrl?: string;
};

export type AnnualReport = {
  year: string;
  title: string;
  summary: string;
  highlight: string;
  category: string;
};

export const photos = {
  volunteers: '/volunteers.jpeg',
  hands:
    'https://images.pexels.com/photos/6646816/pexels-photo-6646816.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  meals:
    'https://images.pexels.com/photos/6995298/pexels-photo-6995298.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  sorting:
    'https://images.pexels.com/photos/7156168/pexels-photo-7156168.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
} as const;

export const heroSlides: HeroSlide[] = [
  {
    id: 'community-health',
    image: photos.volunteers,
    alt: 'Volunteers, healthcare workers and community members gathered at a health event',
    description: 'Students showing up for their community, one act of care at a time.',
  },
  {
    id: 'support-hands',
    image: photos.hands,
    video: '/hands.mp4',
    alt: 'A volunteer offering support and care',
    description: 'Standing beside people and families through difficult moments.',
  },
  {
    id: 'shared-meals',
    image: photos.meals,
    alt: 'Volunteers preparing and sharing meals',
    description: 'Turning shared meals into moments of dignity and connection.',
  },
  {
    id: 'sorted-supplies',
    image: photos.sorting,
    alt: 'Volunteers sorting donated supplies',
    description: 'Small contributions coming together to make a lasting difference.',
  },
];

export const impactStats: ImpactStat[] = [
  {
    id: 'years',
    icon: 'sprout',
    line1: '15+ Years of',
    line2: 'Student-Led Action',
  },
  {
    id: 'rupee',
    icon: 'coins',
    line1: '1₹ Is All It Takes',
    line2: 'to Spark Change',
  },
  {
    id: 'ways',
    icon: 'hands',
    line1: '∞ Ways to Show',
    line2: 'You Care',
  },
];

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

export const careMessages: CareMessage[] = [
  {
    id: 'palliative-ernakulam',
    category: 'Palliative Care',
    quote:
      'For families navigating weekly dialysis, knowing that Thanal students consistently stand beside them eases more than medical costs — it reminds them they are not alone.',
    senderRole: 'Care Coordinator',
    organization: 'Community Palliative Care Unit, Ernakulam',
    year: '2024–25',
  },
  {
    id: 'school-thrikkakara',
    category: 'School Partner',
    quote:
      'Every time the MEC team visits our campus with learning kits and shared activities, our children light up. Their care feels genuine, steady, and deeply respectful.',
    senderRole: 'Head Teacher',
    organization: 'Partner Government School, Thrikkakara',
    year: '2024–25',
  },
  {
    id: 'palliative-kochi',
    category: 'Palliative Care',
    quote:
      'The food packets and home-care support organised by Thanal arrive with quiet dignity. Young people showing up with such consistency gives our whole centre strength.',
    senderRole: 'Palliative Nurse',
    organization: 'Pain & Palliative Care Centre, Kochi',
    year: '2023–24',
  },
];

export const initiatives: Initiative[] = [
  {
    number: '01',
    title: 'One Day One Rupee',
    description:
      'Small, everyday giving that grows into a dependable safety net for someone who needs it.',
    image: photos.sorting,
    accent: 'amber',
  },
  {
    number: '02',
    title: 'Food Packet Distribution',
    description:
      'Turning shared meals into moments of dignity, warmth and human connection.',
    image: photos.meals,
    accent: 'sage',
  },
  {
    number: '03',
    title: 'Pratheeksha',
    description:
      'Standing with dialysis patients and their families through difficult, ongoing treatment.',
    image: photos.hands,
    accent: 'forest',
  },
];

export const reports: AnnualReport[] = [
  {
    year: '2024–25',
    title: 'Growing together',
    summary: 'A year of small contributions, shared meals and steady hope.',
    highlight: '12 initiatives',
    category: 'Annual report',
  },
  {
    year: '2023–24',
    title: 'The year we showed up',
    summary: 'Stories of student action, community care and collective courage.',
    highlight: '1,200+ volunteers',
    category: 'Impact report',
  },
  {
    year: '2022–23',
    title: 'A shade for many',
    summary: 'Looking back on the people and moments that shaped our journey.',
    highlight: 'Since 2011',
    category: 'Impact report',
  },
];

export const donationPresets = ['100', '500', '1000', '2500'] as const;

export const siteInfo = {
  name: 'thanal',
  subname: 'MEC · KOCHI',
  tagline: 'To Humans, A Noble Acme Life.',
  foundedYear: '2011',
  email: 'thanal@mec.ac.in',
  addressLine1: 'Government Model Engineering College',
  addressLine2: 'Thrikkakara, Kochi',
} as const;
