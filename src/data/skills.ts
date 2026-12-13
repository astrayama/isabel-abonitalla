import type { Tint } from './profile';

export type SkillFolder = {
  id: string;
  label: string;
  tint: Tint;
  skills: string[];
};

export const skillFolders: SkillFolder[] = [
  {
    id: 'languages',
    label: 'languages',
    tint: 'lilac',
    skills: [
      'TypeScript',
      'Python',
      'JavaScript',
      'C#',
      'C++',
      'R',
      'Go',
    ],
  },
  {
    id: 'frontend',
    label: 'frontend',
    tint: 'pink',
    skills: [
      'React',
      'React Native',
      'Next.js',
      'Gatsby.js',
      'HTML/CSS',
    ],
  },
  {
    id: 'backend',
    label: 'backend',
    tint: 'cyan',
    skills: [
      'Node.js',
      'GraphQL',
      'Firebase',
      'Supabase',
      'SQL',
      'MySQL',
      'NoSQL',
    ],
  },
  {
    id: 'cloud',
    label: 'cloud',
    tint: 'peach',
    skills: [
      'GCP',
      'Azure',
      'AWS',
      'Vercel',
    ],
  },
  {
    id: 'tools',
    label: 'tools',
    tint: 'mint',
    skills: [
      'Git',
      'Adobe Creative Suite',
      'Office 365',
      'Lovable',
      'Claude',
      'Gemini',
      'GPT',
      'n8n',
      'Unsloth',
    ],
  },
  {
    id: 'product',
    label: 'product',
    tint: 'lemon',
    skills: [
      'Product Strategy',
      'Roadmapping',
      'User Research',
      'Wireframing & Prototyping',
      'Cross-Functional Leadership',
      'Stakeholder Management',
      'Agile & Scrum',
      'PostHog',
      'Figma',
      'Notion',
      'Atlassian',
    ],
  },
];

// Skills shown as coloured stickers; the rest stay plain white
export const highlightedSkills = new Set([
  'GCP',
  'TypeScript',
  'Python',
  'React Native',
  'Next.js',
  'Vercel',
  'Supabase',
  'Firebase',
  'Git',
  'Claude',
  'n8n',
  'Unsloth',
  'User Research',
  'Wireframing & Prototyping',
  'PostHog',
  'Atlassian',
]);
