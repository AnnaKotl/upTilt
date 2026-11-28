import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { build } from 'vite';

// Link previews, 1200x630, one per locale. JPEG because Telegram and Viber do
// not read webp everywhere, and a messenger refetches this often. The quad comes from the same scene as the stills.
const result = await build({
  configFile: false,
  build: {
    write: false,
    lib: {
      entry: 'scripts/poster-scene.ts',
      formats: ['iife'],
      name: 'StudyPoster',
    },
  },
});
const bundle = (Array.isArray(result) ? result[0] : result).output.find(
  (item) => item.type === 'chunk',
);

const cards = [
  {
    locale: 'uk',
    title: 'First Person View',
    line: 'Будова дрона · фізика польоту · радіо · симулятори',
  },
  {
    locale: 'en',
    title: 'First Person View',
    line: 'Anatomy · flight physics · radio links · simulators',
  },
];

const browser = await chromium.launch({
  args: ['--enable-unsafe-swiftshader'],
});
try {
  const page = await browser.newPage();
  await page.setContent('<body></body>');
  await page.addScriptTag({ content: bundle.code });
  await mkdir('public/media/social', { recursive: true });
  for (const card of cards) {
    const data = await page.evaluate(async (card) => {
      const quad = window.StudyPoster.capture('whoop', false);
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 630;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#0d0f13';
      ctx.fillRect(0, 0, 1200, 630);
      const glow = ctx.createRadialGradient(820, 300, 40, 820, 300, 520);
      glow.addColorStop(0, 'rgba(237,170,128,.13)');
      glow.addColorStop(1, 'rgba(237,170,128,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 1200, 630);
      const image = new Image();
      await new Promise((done) => {
        image.onload = done;
        image.src = 'data:image/webp;base64,' + quad;
      });
      const scale = Math.min(640 / image.width, 430 / image.height);
      ctx.drawImage(
        image,
        790 - (image.width * scale) / 2,
        320 - (image.height * scale) / 2,
        image.width * scale,
        image.height * scale,
      );
      ctx.fillStyle = '#eaebed';
      ctx.font = '600 76px ui-sans-serif, system-ui, sans-serif';
      for (const [i, word] of card.title.split(' ').entries())
        ctx.fillText(word, 86, 236 + i * 84);
      ctx.fillStyle = '#a7abb2';
      ctx.font = '400 25px ui-monospace, monospace';
      ctx.fillText(card.line, 88, 520);
      ctx.fillStyle = '#edaa80';
      ctx.fillRect(86, 556, 92, 3);
      return canvas.toDataURL('image/jpeg', 0.92).split(',')[1];
    }, card);
    const file = `public/media/social/${card.locale}.jpg`;
    await writeFile(file, Buffer.from(data, 'base64'));
    console.log('wrote', file);
  }
} finally {
  await browser.close();
}
