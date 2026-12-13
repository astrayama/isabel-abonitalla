export type Category = 'Featured' | 'VR' | 'Mobile' | 'AI/ML' | 'Business & Finance' | 'Entertainment' | 'Healthcare' | 'Social Impact';

export type Project = {
  title: string;
  categories: Category[];
  description: string;
  imageUrl: string;
  // Optional looping demo video shown in place of the image (imageUrl is its poster)
  videoUrl?: string;
  projectUrl: string;
  // Optional second link, e.g. the GitHub repo for a project whose projectUrl is a live site
  repoUrl?: string;
  // Optional case study page on this site, e.g. '/projects/screen-sage'
  caseStudyUrl?: string;
  stack: string[];
  // Optional App Store or other store link, shown beside projectUrl
  storeUrl?: string;
  // Product page on screenseiji.com
  productPageUrl?: string;
  // Versions shown as v1/v2/v3 links instead of projectUrl; a version without a url shows its note as a tooltip
  versions?: { label: string; url?: string; note?: string }[];
  // Isabel's part in the project and one real, checkable result. Leave unset rather than guess.
  role?: string;
  result?: string;
  // Position among the featured stickers; unset projects appear in the full list only
  featuredOrder?: number;
  // How the cover image fits its sticker frame
  previewFit?: 'cover' | 'contain';
};

export const projects: Project[] = [
  {
    title: 'Lumenwright',
    categories: ['Featured', 'VR', 'Entertainment'],
    description: 'A mixed reality game where your real focus and steadiness power hard-light constructs',
    imageUrl: '/images/projects/lumenwright.jpg',
    videoUrl: '/videos/lumenwright-devlog01.mp4',
    projectUrl: 'https://lumenwright-nu.vercel.app/',
    productPageUrl: 'https://www.screenseiji.com/apps/lumenwright',
    role: 'Solo: product, design and engineering',
    featuredOrder: 3,
    previewFit: 'contain',
    stack: ['TypeScript', 'WebXR', 'Immersive Web SDK', 'Three.js']
  },
  {
    title: 'Screen Sage',
    categories: ['Featured', 'Business & Finance'],
    description: 'One-person studio site selling tarot readings, apps and client websites from one front door',
    imageUrl: '/images/projects/screen-sage.jpg',
    projectUrl: 'https://www.screenseiji.com/',
    caseStudyUrl: '/projects/screen-sage',
    role: 'Solo: product, design, engineering and copy',
    result: 'Live at screenseiji.com, with Stripe checkout and a custom booking calendar',
    featuredOrder: 1,
    previewFit: 'cover',
    stack: ['Next', 'Vercel', 'Stripe', 'Google Analytics']
  },
  {
    title: 'Carta Luna',
    categories: ['Featured', 'VR', 'Entertainment'],
    description: 'Mixed-reality tarot for self-reflection, read on your real table',
    imageUrl: '/images/projects/carta-luna.png',
    projectUrl: 'https://cartaluna-mr.vercel.app/',
    productPageUrl: 'https://www.screenseiji.com/apps/cartaluna',
    repoUrl: 'https://github.com/astrayama/arcana-mr',
    role: 'Solo: product, design and engineering',
    featuredOrder: 4,
    previewFit: 'cover',
    stack: ['TypeScript', 'WebXR', 'Immersive Web SDK', 'Three.js']
  },
  {
    title: 'Pantheon',
    categories: ['Featured', 'AI/ML'],
    description: 'personalized orchestrator + hud for 6 ai agents',
    imageUrl: '/images/projects/pantheon.png',
    projectUrl: 'https://github.com/astrayama/pantheon',
    stack: ['n8n', 'Discord API', 'Next', 'TypeScript', 'Claude API']
  },
  {
    title: 'Arcana',
    categories: ['Mobile'],
    description: 'A tarot journal in iOS',
    imageUrl: '/images/projects/arcana.png',
    projectUrl: 'https://testflight.apple.com/join/FZTcG7YT',
    productPageUrl: 'https://www.screenseiji.com/apps/arcana',
    result: 'Public TestFlight beta since Oct 2026',
    role: 'Solo: product, design and engineering',
    featuredOrder: 5,
    previewFit: 'cover',
    stack: ['Swift']
  },
  {
    title: 'Yggdrasil',
    categories: ['Featured', 'AI/ML'],
    description: 'Journal insights and visualizations',
    imageUrl: '/images/projects/yggdrasil.jpg',
    projectUrl: 'https://yggdrasil-dev-168739896450.us-central1.run.app/',
    versions: [
      { label: 'v1', url: 'https://yggdrasil-journal.lovable.app/' },
      { label: 'v2', url: 'https://yggdrasil-dev-168739896450.us-central1.run.app/' },
      { label: 'v3', note: 'Coming to iOS and Android' },
    ],
    featuredOrder: 6,
    previewFit: 'contain',
    stack: ['Next', 'TypeScript', 'Google AI Studio', 'Supabase', 'Google Cloud Run']
  },
  {
    title: 'Anicca',
    categories: ['Featured', 'Mobile', 'Healthcare'],
    description: 'An iPhone mood and energy journal that maps each check-in to one of seven chakras',
    imageUrl: '/images/projects/anicca.jpg',
    projectUrl: 'https://apps.apple.com/us/app/anicca-chakra-tracker/id6832098125',
    productPageUrl: 'https://www.screenseiji.com/apps/anicca',
    role: 'Solo: designed, built and shipped',
    result: 'On the App Store since Nov 2026',
    featuredOrder: 2,
    stack: []
  },
  {
    title: 'Polvo Planner',
    categories: ['Business & Finance'],
    description: 'A pastry production planner for Toasty Polvo',
    imageUrl: '/images/projects/polvo.png',
    projectUrl: 'https://devpost.com/software/kapwa-codefest',
    stack: ['React', 'TypeScript', 'Tailwind CSS']
  },
  {
    title: 'ColorFit',
    categories: ['Featured', 'Entertainment'],
    description: 'Get an outfit recommendation based on your skin tone!',
    imageUrl: '/images/projects/colorfit.png',
    projectUrl: 'https://devpost.com/software/colorfit',
    previewFit: 'cover',
    stack: ['Python', 'OpenCV', 'Cohere', 'Flask', 'Next.js']
  },
  {
    title: 'meds.fyi',
    categories: ['Healthcare', 'Social Impact'],
    description: 'Healthcare Price Transparency platform for better medical cost visibility',
    imageUrl: '/images/projects/medsfyi.png',
    projectUrl: 'https://devpost.com/software/meds-fyi',
    stack: ['React', 'GCP', 'Firebase', 'SQL', 'Node.js']
  },
  {
    title: 'Carbon Footprint Ticker',
    categories: ['Social Impact'],
    description: 'Track your carbon footprint over time and compare with friends.',
    imageUrl: '/images/projects/carbon-ticker.png',
    projectUrl: 'https://devpost.com/software/carbon-footprint-ticker',
    stack: ['React', 'D3.js', 'Firebase']
  },
  {
    title: 'WEmotion',
    categories: ['Healthcare'],
    description: 'WE are here to help alexithymia patients resolve their emotional conflicts.',
    imageUrl: '/images/projects/wemotion.png',
    projectUrl: 'https://devpost.com/software/alexithymia',
    stack: ['React', 'Firebase', 'Chart.js']
  },
  {
    title: 'FoodLink',
    categories: ['Social Impact'],
    description: 'Build a community while saving the environment with crowdsourced food pantries!',
    imageUrl: '/images/projects/foodlink.png',
    projectUrl: 'https://devpost.com/software/foodlink',
    stack: ['HTML', 'CSS', 'Flask', 'Jinja', 'Google Places API', 'GCP']
  },
  {
    title: 'Tomo',
    categories: ['Mobile', 'Healthcare'],
    description: 'Your friend and personal guide empowering you on your journey towards self-growth!',
    imageUrl: '/images/projects/tomo.png',
    projectUrl: 'https://devpost.com/software/tomo',
    stack: ['React', 'Firebase']
  },
  {
    title: "Hero's Path",
    categories: ['Entertainment'],
    description: "I'll remember enough for both of us ❤",
    imageUrl: '/images/projects/heros-path.jpg',
    projectUrl: 'https://devpost.com/software/hero-s-path',
    stack: ['React', 'Google Maps API', 'Twilio']
  },
  {
    title: 'Magenta',
    categories: ['Featured', 'Entertainment', 'AI/ML'],
    description: 'A Manga Soundtrack Generator, a Manga Jam',
    imageUrl: '/images/projects/magenta.png',
    projectUrl: 'https://devpost.com/software/magenta-8473n2',
    stack: ['GCP', 'React', 'Node.js', 'TensorFlow']
  },
  {
    title: 'Trip Splitter',
    categories: ['Business & Finance'],
    description: 'Splitting multiple checks has never been easier!',
    imageUrl: '/images/projects/trip-splitter.png',
    projectUrl: 'https://devpost.com/software/trip-splitter',
    stack: ['React', 'Firebase']
  },
  {
    title: 'Sift',
    categories: ['Business & Finance'],
    description: 'Helping restaurant owners sift through the noise and gain constructive feedback.',
    imageUrl: '/images/projects/sift.png',
    projectUrl: 'https://devpost.com/software/sift-sachacks-iii-project',
    stack: ['Adobe XD', 'GCP', 'IBM Watson', 'Kaggle', 'Python']
  }
];

// Archived: hidden from the site but kept here. Move an entry back into `projects` to restore it.
export const archivedProjects: Project[] = [
  {
    title: 'Face Mask Detection using Machine Learning',
    categories: ['AI/ML', 'Healthcare', 'Social Impact'],
    description: 'Enforce face mask wearing using machine learning.',
    imageUrl: '/images/projects/mask-detection.jpg',
    projectUrl: 'https://devpost.com/software/mask-detection-with-ai',
    stack: ['Python', 'OpenCV', 'TensorFlow']
  },
  {
    title: 'Athena: Empathetic Playlists',
    categories: ['Entertainment'],
    description: 'Get song recommendations based on your emotions!',
    imageUrl: '/images/projects/athena.jpg',
    projectUrl: 'https://devpost.com/software/athena-empathetic-playlists',
    stack: ['React Native', 'Spotify API', 'Emotiv', 'Python']
  },
  {
    title: 'Safely',
    categories: ['Social Impact'],
    description: 'Safety App for Women by Women',
    imageUrl: '/images/projects/safely.png',
    projectUrl: 'https://devpost.com/software/safely-safety-app-with-women-in-mind-by-women',
    stack: ['React Native', 'Adobe XD', 'GCP']
  },
  {
    title: 'TrustBuilder',
    categories: ['Social Impact'],
    description: 'Transparency and accountability for nonprofits and politicians',
    imageUrl: '/images/projects/trustbuilder.png',
    projectUrl: 'https://devpost.com/software/trustbuilder',
    stack: ['React', 'Express.js', 'Node.js', 'Heroku', 'OAuth']
  }
];
