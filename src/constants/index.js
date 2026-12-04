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

const skillDemoKeys = [
  'product',
  'frontend',
  'design',
  'growth',
  'ai',
  'automation',
  'voice',
  'video',
];

const counterItems = [
  { key: 'web', value: 5, suffix: '+' },
  { key: 'companies', value: 2, suffix: '' },
  { key: 'brands', value: 4, suffix: '' },
  { key: 'products', value: 3, suffix: '' },
];

const projects = [
  {
    key: 'stoa',
    url: 'https://stoahr.com',
    imgPath: '/images/projects/stoahr.png',
    preview: { width: 1600, height: 520, x: 0, y: 0 },
  },
  {
    key: 'swipeToApply',
    url: 'https://swipetoapply.com',
    imgPath: '/images/projects/swipetoapply.png',
    preview: { width: 700, height: 165, x: 190, y: 145 },
  },
  {
    key: 'futureAutonoms',
    url: 'https://futureautonoms.com',
    imgPath: '/images/projects/futureautonoms.png',
    preview: { width: 1600, height: 370, x: 0, y: 0 },
  },
];

const abilities = [
  { key: 'outcomes', imgPath: '/images/seo.png' },
  { key: 'releases', imgPath: '/images/time.png' },
  { key: 'interface', imgPath: '/images/chat.png' },
];

const expCards = [
  {
    key: 'futureAutonoms',
    imgPath: '/images/exp-future-autonoms.png',
    logoPath: '/images/logo-future-autonoms.png',
  },
  {
    key: 'dizaynGroup',
    imgPath: '/images/exp1.png',
    logoPath: '/images/logo1.png',
  },
  {
    key: 'redQueen',
    imgPath: '/images/exp2.png',
    logoPath: '/images/logo2.png',
  },
  {
    key: 'insider',
    imgPath: '/images/exp3.png',
    logoPath: '/images/logo3.png',
  },
  {
    key: 'modelErp',
    imgPath: '/images/exp-model-erp.png',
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
];

export {
  abilities,
  counterItems,
  expCards,
  getWords,
  navLinks,
  projects,
  skillDemoKeys,
  socialImgs,
};
