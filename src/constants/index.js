const cvPath = '/cv/Oguzhan_Uzunay_CV.pdf';
const contactEmail = 'oguzhan.uzunay.business@gmail.com';

const navLinks = [
  { key: 'work', link: '#work' },
  { key: 'experience', link: '#experience' },
  { key: 'skills', link: '#skills' },
];

const getWords = (t) => {
  const words = [
    { text: t('words.ideas'), imgPath: '/images/ideas.svg' },
    { text: t('words.products'), imgPath: '/images/concepts.svg' },
    { text: t('words.funnels'), imgPath: '/images/designs.svg' },
    { text: t('words.agents'), imgPath: '/images/code.svg' },
    { text: t('words.films'), imgPath: '/images/designs.svg' },
  ];

  return [...words, ...words];
};

const skillCards = [
  { key: 'product', accent: '#8b5cf6', wide: true },
  { key: 'frontend', accent: '#38bdf8' },
  { key: 'design', accent: '#f472b6' },
  { key: 'growth', accent: '#f59e0b' },
  { key: 'ai', accent: '#34d399', wide: true },
  { key: 'voice', accent: '#22d3ee' },
  { key: 'automation', accent: '#fb7185', wide: true },
  { key: 'video', accent: '#a78bfa', wide: true },
];

const toolboxIcons = {
  GitHub: 'github',
  Vercel: 'vercel',
  Cloudflare: 'cloudflare',
  Notion: 'notion',
  Confluence: 'confluence',
  n8n: 'n8n',
  Claude: 'claude',
  Codex: 'openai',
  Gemini: 'googlegemini',
  ElevenLabs: 'elevenlabs',
};

const counterItems = [
  { key: 'web', value: 5, suffix: '+', accent: '#38bdf8' },
  { key: 'companies', value: 2, suffix: '', accent: '#a78bfa' },
  { key: 'brands', value: 4, suffix: '', accent: '#f59e0b' },
  { key: 'products', value: 3, suffix: '', accent: '#34d399' },
];

const projects = [
  {
    key: 'stoa',
    accent: '#34d399',
    url: 'https://stoahr.com',
    imgPath: '/images/projects/stoahr.png',
    preview: { width: 1600, height: 520, x: 0, y: 0 },
  },
  {
    key: 'swipeToApply',
    accent: '#38bdf8',
    url: 'https://swipetoapply.com',
    imgPath: '/images/projects/swipetoapply.png',
    preview: { width: 700, height: 165, x: 190, y: 145 },
  },
  {
    key: 'futureAutonoms',
    accent: '#a78bfa',
    url: 'https://futureautonoms.com',
    imgPath: '/images/projects/futureautonoms.png',
    preview: { width: 1420, height: 335, x: 90, y: 0 },
  },
];

const abilities = [
  { key: 'outcomes', accent: '#a78bfa' },
  { key: 'releases', accent: '#34d399' },
  { key: 'interface', accent: '#38bdf8' },
];

const expCards = [
  {
    key: 'futureAutonoms',
    accent: '#a78bfa',
    startYear: 2026,
    current: true,
    logoPath: '/images/logo-future-autonoms.png',
  },
  {
    key: 'dizaynGroup',
    accent: '#639bff',
    startYear: 2024,
    logoPath: '/images/logo1.png',
  },
  {
    key: 'redQueen',
    accent: '#f26c7a',
    startYear: 2023,
    logoPath: '/images/logo2.png',
  },
  {
    key: 'insider',
    accent: '#c9c9d3',
    startYear: 2021,
    logoPath: '/images/logo3.png',
  },
  {
    key: 'modelErp',
    accent: '#ff8070',
    startYear: 2021,
    logoPath: '/images/logo-model-erp.png',
  },
];

const socialImgs = [
  {
    name: 'linkedin',
    imgPath: '/images/linkedin.png',
    url: 'https://www.linkedin.com/in/oguzhanuzunay/',
  },
  {
    name: 'instagram',
    imgPath: '/images/insta.png',
    url: 'https://www.instagram.com/oguzhanzny/',
  },
  {
    name: 'github',
    imgPath: '/images/tools/github.svg',
    url: 'https://github.com/oguzhanuzunay',
  },
  {
    name: 'email',
    imgPath: '/images/mail.svg',
    url: `mailto:${contactEmail}`,
  },
];

export {
  abilities,
  contactEmail,
  counterItems,
  cvPath,
  expCards,
  getWords,
  navLinks,
  projects,
  skillCards,
  socialImgs,
  toolboxIcons,
};
