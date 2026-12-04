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
    { text: t('words.code'), imgPath: '/images/code.svg' },
  ];

  return [...words, ...words];
};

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

const techStackIcons = [
  {
    key: 'product',
    modelPath: '/models/next-transformed.glb',
    scale: 1.5,
    rotation: [1.2, -Math.PI / 10, 0],
  },
  {
    key: 'growth',
    modelPath: '/models/three.js-transformed.glb',
    scale: 0.05,
    rotation: [0, 0, 0],
    meshColor: 'white',
  },
  {
    key: 'frontend',
    modelPath: '/models/react_logo-transformed.glb',
    scale: 1,
    rotation: [0, 0.3, 0],
  },
  {
    key: 'ai',
    modelPath: '/models/n8n-transformed.glb',
    scale: 1,
    rotation: [0, -Math.PI / 3, 5],
  },
  {
    key: 'delivery',
    modelPath: '/models/git-svg-transformed.glb',
    scale: 0.035,
    rotation: [0, 0, 0],
  },
];

const expCards = [
  { key: 'futureAutonoms', initials: 'FA' },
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
  { key: 'modelErp', initials: 'ME' },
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
  socialImgs,
  techStackIcons,
};
