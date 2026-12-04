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

const skillModels = {
  product: {
    modelPath: '/models/skills/product.glb',
    scale: 3.85,
    rotation: [0, -Math.PI / 2, 0],
    credit: { title: 'compass', creator: 'Chase Lortie', url: 'https://poly.pizza/m/0_8Fl9uTtY2' },
  },
  frontend: {
    modelPath: '/models/react_logo-transformed.glb',
    scale: 0.5,
  },
  design: {
    modelPath: '/models/skills/design.glb',
    scale: 0.127,
    rotation: [0, -Math.PI / 2, 0],
    credit: { title: 'Paint palette', creator: 'jeremy', url: 'https://poly.pizza/m/94Eii6n3_fI' },
  },
  growth: {
    modelPath: '/models/skills/growth.glb',
    scale: 0.202,
    credit: { title: 'Rocketship', creator: 'jeremy', url: 'https://poly.pizza/m/ah8WSBbizA6' },
  },
  ai: {
    modelPath: '/models/skills/ai.glb',
    scale: 0.069,
    credit: { title: 'Robot', creator: 'jeremy', url: 'https://poly.pizza/m/avY4wqUiyaw' },
  },
  automation: {
    modelPath: '/models/n8n-transformed.glb',
    scale: 0.96,
    rotation: [Math.PI / 2, 0, 0],
  },
  voice: {
    modelPath: '/models/skills/voice.glb',
    scale: 0.18,
    rotation: [0, 0, 0.3],
    credit: { title: 'Microphone', creator: 'Poly by Google', url: 'https://poly.pizza/m/bD-LseANe2b' },
  },
  video: {
    modelPath: '/models/skills/video.glb',
    scale: 0.47,
    rotation: [0, Math.PI / 2, 0],
    credit: { title: 'Video Camera', creator: 'dook', url: 'https://poly.pizza/m/7IV9LlcdNB' },
  },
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
  skillModels,
  socialImgs,
};
