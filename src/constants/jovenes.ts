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

export interface YouthPhoto {
  src: string;
  alt: string;
  wide?: boolean;
  tall?: boolean;
  position?: string;
}

// Gallery photos (SPEC 19). Order matters: with 4 columns the 16 cells below (2 wide, 2 tall, 8 normal)
// fill 4 rows exactly. Keep the total at 12 photos with 2 wide and 2 tall, or re-check the grid.
export const YOUTH_GALLERY: YouthPhoto[] = [
  {
    src: '/images/jovenes/gallery-1.jpg',
    alt: 'Kids, teens and adults kneeling in a school gym facing a stage set for adoration, with a musician playing guitar',
    wide: true,
    position: '50% 45%',
  },
  {
    src: '/images/jovenes/gallery-2.jpg',
    alt: 'Five young people seen from behind with their arms around each other in a prayer huddle',
    tall: true,
  },
  {
    src: '/images/jovenes/gallery-3.jpg',
    alt: 'A smiling crowd of kids, teens and adults squeezed into a group selfie beside a birthday cake',
  },
  {
    src: '/images/jovenes/gallery-4.jpg',
    alt: 'Two men smiling at an outdoor grill while cooking burgers and hot dogs at a community cookout',
    position: '50% 38%',
  },
  {
    src: '/images/jovenes/gallery-5.jpg',
    alt: 'A group of teens and adults posing together for a photo in a community room',
  },
  {
    src: '/images/jovenes/gallery-6.jpg',
    alt: 'Chosen members in red polo shirts posing on church steps at night, one holding a guitar case',
    position: '50% 24%',
  },
  {
    src: '/images/jovenes/gallery-9.jpg',
    alt: 'A speaker with a microphone talking to children sitting on the floor in front of a stage with candles and a glowing monstrance',
    tall: true,
    position: '50% 50%',
  },
  {
    src: '/images/jovenes/gallery-12.jpg',
    alt: 'A large group of teens and leaders posing together on the grass in a courtyard, in front of a brick building and a white statue',
    wide: true,
    position: '50% 85%',
  },
  {
    src: '/images/jovenes/gallery-7.jpg',
    alt: 'Kids, teens and adults reaching their hands into the center of a circle on the grass',
    position: '50% 45%',
  },
  {
    src: '/images/jovenes/gallery-8.jpg',
    alt: 'Teens praying in a circle with their arms around each other and their heads bowed',
    position: '50% 60%',
  },
  {
    src: '/images/jovenes/gallery-10.jpg',
    alt: 'Teens and adults kneeling with raised hands in a chapel in front of the Blessed Sacrament',
    position: '50% 55%',
  },
  {
    src: '/images/jovenes/gallery-11.jpg',
    alt: 'Chosen members in matching red polo shirts posing together inside a coffee shop',
    position: '50% 55%',
  },
];

export interface YouthVideo {
  src: string;
  poster: string;
  title: string;
}

// Videos (SPEC 20). Files live in public/videos/jovenes/, posters in public/images/jovenes/.
export const YOUTH_VIDEOS: YouthVideo[] = [
  {
    src: '/videos/jovenes/video-1.mp4',
    poster: '/images/jovenes/video-1-poster.jpg',
    title: 'Praise and worship',
  },
  {
    src: '/videos/jovenes/video-2.mp4',
    poster: '/images/jovenes/video-2-poster.jpg',
    title: 'Praying together',
  },
  {
    src: '/videos/jovenes/video-3.mp4',
    poster: '/images/jovenes/video-3-poster.jpg',
    title: 'Adoration',
  },
];
