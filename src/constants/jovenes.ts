export interface YouthGroup {
  id: 'young-flock' | 'chosen';
  age: string;
  ageNote: string;
  name: string;
  subtitle: string;
  description: string;
  tags: string[];
  footnote: string;
  logo: string;
  logoAlt: string;
}

export interface YouthSocial {
  label: string;
  href: string;
}

export const YOUTH_GROUPS: YouthGroup[] = [
  {
    id: 'young-flock',
    age: '14–17',
    ageNote: 'years old',
    name: 'Young Flock',
    subtitle: 'Rebaño Joven, for teens',
    description:
      "A place to belong, ask honest questions, and grow in your relationship with Christ. Every gathering mixes fun with substance, and you'll figure out how faith speaks to real life: school, family, identity, and the choices ahead of you.",
    tags: ['Games', 'Trivia', 'Guided reflection', 'Open conversation'],
    footnote: 'New in 2026',
    logo: '/images/jovenes/young-flock.webp',
    logoAlt: 'Young Flock logo',
  },
  {
    id: 'chosen',
    age: '18+',
    ageNote: 'and up',
    name: 'Chosen',
    subtitle: 'Los Elegidos, for young adults',
    description:
      'College, career, relationships, figuring out your purpose. Chosen walks with you through early independence and helps you root those decisions in a mature, lived-out faith, with genuine friendship and support along the way.',
    tags: ['Prayer', 'Formation', 'Community'],
    footnote: 'Since October 31, 2010',
    logo: '/images/jovenes/chosen.webp',
    logoAlt: 'Chosen logo',
  },
];

export const YOUTH_SOCIALS: YouthSocial[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/cscvbkynya' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@cscvbkynya' },
  { label: 'Facebook', href: 'https://www.facebook.com/cscvbkynya' },
];
