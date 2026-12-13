export type Tint = 'pink' | 'cyan' | 'lemon' | 'lilac' | 'mint' | 'peach';

export const EMAIL = 'isabelabonitalla@gmail.com';

export const links = {
  resume: '/resume.pdf',
  email: `mailto:${EMAIL}`,
  linkedin: 'https://www.linkedin.com/in/isabel-abonitalla',
  github: 'https://github.com/astrayama',
  devpost: 'https://devpost.com/isabiiil',
  creativeWorks: 'https://screenseiji.com/',
  upwork: 'https://www.upwork.com/freelancers/~01da5c274739c25969',
};

export const profile = {
  firstName: 'Isabel',
  lastName: 'Abonitalla',
  role: 'new-grad product manager who builds what she specs',
  status: 'open to PM + product engineer roles',
  degree: 'BS in Cloud Computing & Solutions',
  school: 'Purdue · Nov 2026',
};

// The binder's index tabs, in page order
export const binderTabs = [
  { id: 'me', label: 'me', tint: 'pink' },
  { id: 'work', label: 'work', tint: 'cyan' },
  { id: 'built', label: 'built', tint: 'lilac' },
  { id: 'wins', label: 'wins', tint: 'lemon' },
  { id: 'hi', label: 'hi!', tint: 'mint' },
] as const;
