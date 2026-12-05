// Run with node scripts/og/render.mjs and an existing Playwright installation.
// OG_PLAYWRIGHT_MODULE and OG_CHROMIUM_EXECUTABLE can point to cached tools.
// Pass --single-process when the runner restricts Chromium subprocesses.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

import { skillCards } from '../../src/constants/index.js';
import { en } from '../../src/translations/en.js';
import { tr } from '../../src/translations/tr.js';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.OG_PLAYWRIGHT_MODULE || 'playwright');
const viewport = { width: 1200, height: 630 };
const thumbWidth = 400;
const safeMargin = 60;
const maxBytes = 300_000;
const accents = Object.fromEntries(skillCards.map(({ key, accent }) => [key, accent]));
const stages = ['product', 'design', 'frontend', 'growth', 'automation', 'video'];

const cards = {
  en: {
    subtitle: 'Product, Frontend, Growth & AI',
    role: 'Co-founder & Product Lead at StoA',
    labels: en.translation.techStack.pipeline,
  },
  tr: {
    subtitle: 'Ürün, Frontend, Büyüme ve Yapay Zeka',
    role: `StoA ${tr.translation.work.projects.stoa.role}`,
    labels: tr.translation.techStack.pipeline,
  },
};

const [template, siteCss] = await Promise.all([
  readFile(new URL('./template.html', import.meta.url), 'utf8'),
  readFile(new URL('../../src/index.css', import.meta.url), 'utf8'),
]);
const fontUrl = siteCss.match(/@import\s+url\(['"](https:\/\/fonts\.googleapis\.com\/[^'"]*family=Mona\+Sans[^'"]*)['"]\)/)?.[1];
if (!fontUrl) throw new Error('The Mona Sans stylesheet URL is missing from src/index.css.');

const browser = await chromium.launch({
  executablePath: process.env.OG_CHROMIUM_EXECUTABLE,
  args: process.argv.includes('--single-process')
    ? ['--single-process', '--no-zygote', '--disable-gpu', '--in-process-gpu']
    : [],
});
try {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  await page.setContent(template);

  const stylesheetLoaded = await page.evaluate((url) => new Promise((resolve) => {
    const link = document.createElement('link');
    const finish = (loaded) => {
      clearTimeout(timeout);
      if (!loaded) link.remove();
      resolve(loaded);
    };
    const timeout = setTimeout(() => finish(false), 5000);
    link.rel = 'stylesheet';
    link.href = url;
    link.onload = () => finish(true);
    link.onerror = () => finish(false);
    document.head.append(link);
  }), fontUrl);
  if (!stylesheetLoaded) console.warn('Mona Sans stylesheet unavailable. Rendering with the local font stack.');

  const cdp = await page.context().newCDPSession(page);
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument');

  const renders = [];
  for (const [locale, { subtitle, role, labels }] of Object.entries(cards)) {
    const colors = stages.map((stage) => accents[stage]);
    await page.evaluate(({ locale, subtitle, role, labels, colors }) => {
      document.documentElement.lang = locale;
      const main = document.querySelector('main');
      main.style.setProperty('--product', colors[0]);
      main.querySelector('.subline').textContent = subtitle;
      main.querySelector('.role').textContent = role;
      main.querySelector('.stages').replaceChildren(...labels.map((label, index) => {
        const item = document.createElement('li');
        item.style.setProperty('--stage', colors[index]);
        item.classList.toggle('highlight', index === 2);
        const text = document.createElement('span');
        text.textContent = label;
        item.append(text);
        return item;
      }));
    }, { locale, subtitle, role, labels, colors });

    const violations = await page.evaluate(async (margin) => {
      await document.fonts.ready;
      const textNodes = document.querySelectorAll('h1, header p, .stages span, footer');
      return Array.from(textNodes).filter((node) => {
        const range = document.createRange();
        range.selectNodeContents(node);
        const { top, right, bottom, left } = range.getBoundingClientRect();
        return left < margin || right > innerWidth - margin ||
          top < margin || bottom > innerHeight - margin;
      }).map((node) => node.textContent);
    }, safeMargin);
    if (violations.length) throw new Error(`${locale} text outside the safe margin: ${violations.join(', ')}`);

    const fontNames = [];
    for (const selector of ['h1', '.subline', '.overline']) {
      const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector });
      const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
      fontNames.push(fonts.map(({ postScriptName }) => postScriptName).join(', '));
    }

    const png = await page.screenshot({ type: 'png' });
    if (png.length >= maxBytes) throw new Error(`og-${locale}.png exceeds the PNG budget (${png.length} bytes).`);

    const thumbnail = await page.evaluate(async ({ data, width }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${data}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = Math.round(image.height * width / image.width);
      const pixels = canvas.getContext('2d');
      pixels.imageSmoothingQuality = 'high';
      pixels.drawImage(image, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/png').split(',')[1];
    }, { data: png.toString('base64'), width: thumbWidth });

    renders.push({ locale, png, thumbnail, fontNames });
  }

  const output = new URL('../../public/images/og/', import.meta.url);
  const shots = new URL('../../.shots/', import.meta.url);
  await Promise.all([mkdir(output, { recursive: true }), mkdir(shots, { recursive: true })]);
  for (const { locale, png, thumbnail, fontNames } of renders) {
    await Promise.all([
      writeFile(new URL(`og-${locale}.png`, output), png),
      writeFile(new URL(`og-${locale}-thumb.png`, shots), thumbnail, 'base64'),
    ]);
    console.log(`og-${locale}.png ${viewport.width}×${viewport.height}, ${png.length} bytes. ` +
      `Headline: ${fontNames[0]}; subtitle: ${fontNames[1]}; overline: ${fontNames[2]}.`);
  }
} finally {
  await browser.close();
}
