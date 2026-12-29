import { test, expect } from '@playwright/test';

// Core Web Vitals calls 0.1 the edge of good. These pages measure an order of
// magnitude below it once the search slot is reserved, the reading faces are
// preloaded. A ratchet, not a target.
const budget = 0.035;

const pages = [
  ['uk/', 1440, 900],
  ['uk/', 393, 852],
  ['uk/knowledge/', 393, 852],
  ['uk/knowledge/radio/', 393, 852],
  ['uk/knowledge/radio/waves/', 393, 852],
  ['uk/knowledge/firmware/', 393, 852],
  ['uk/knowledge/search/', 393, 852],
] as const;

for (const [path, width, height] of pages) {
  test(`${path} at ${width} holds its layout still`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.addInitScript(() => {
      (window as Window & { __cls?: number }).__cls = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as (PerformanceEntry & {
          value: number;
          hadRecentInput: boolean;
        })[])
          if (!entry.hadRecentInput)
            (window as Window & { __cls?: number }).__cls! += entry.value;
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto(path);
    await page.waitForTimeout(3000);
    await page.evaluate(() => scrollTo({ top: 1200, behavior: 'instant' }));
    await page.waitForTimeout(1000);
    const cls = await page.evaluate(
      () => (window as Window & { __cls?: number }).__cls ?? 0,
    );
    expect(cls).toBeLessThan(budget);
  });
}

test('the hero and reading pages preload both scripts used above the fold', async ({
  page,
}) => {
  const latinChrome = ['press-start-2p-latin', 'jetbrains-mono-latin'];
  const ukrainianChrome = [...latinChrome, 'press-start-2p-cyrl'];
  for (const [path, faces] of [
    ['uk/', ukrainianChrome],
    [
      'uk/knowledge/radio/waves/',
      [
        ...ukrainianChrome,
        'manrope-cyrillic',
        'jetbrains-mono-cyrillic',
        'play-cyrl',
      ],
    ],
    [
      'en/knowledge/radio/waves/',
      [...latinChrome, 'manrope-latin', 'play-latin'],
    ],
  ] as const) {
    await page.goto(path);
    const preloaded = await page
      .locator('link[rel="preload"][as="font"]')
      .evaluateAll((links) =>
        links.map((link) => (link as HTMLLinkElement).href.split('/').pop()!),
      );
    expect(preloaded).toHaveLength(faces.length);
    for (const face of faces)
      expect(preloaded.some((file) => file.startsWith(face))).toBe(true);
  }
});

test('late display faces still render the hero, telemetry and reading headings', async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== 'chromium', 'Uses Chromium’s rendered font data.');
  await page.route(
    /(?:press-start-2p|play-(?:cyrl|latin))[^/]+\.woff2$/,
    async (route) => {
      // The old display policy kept the fallback after this delay.
      await new Promise((resolve) => setTimeout(resolve, 450));
      await route.continue();
    },
  );
  const session = await page.context().newCDPSession(page);
  await session.send('DOM.enable');
  await session.send('CSS.enable');
  async function renderedFaces(selector: string) {
    const { root } = await session.send('DOM.getDocument');
    const { nodeId } = await session.send('DOM.querySelector', {
      nodeId: root.nodeId,
      selector,
    });
    const { fonts } = await session.send('CSS.getPlatformFontsForNode', {
      nodeId,
    });
    return fonts
      .filter((font) => font.isCustomFont)
      .map((font) => font.familyName);
  }
  await page.goto('uk/');
  await page.evaluate(() => document.fonts.ready);
  expect(await renderedFaces('.hero-type [data-initial]')).toContain(
    'Press Start 2P',
  );
  expect(await renderedFaces('#start-heading')).toContain('Press Start 2P');
  await page
    .locator('#display')
    .evaluate((chapter) => chapter.scrollIntoView({ behavior: 'instant' }));
  expect(await renderedFaces('.hud-speed')).toContain('Press Start 2P');

  await page.goto('uk/knowledge/firmware/betaflight/');
  await page.evaluate(() => document.fonts.ready);
  expect(await renderedFaces('h1')).toContain('Press Start 2P');
  expect(await renderedFaces('.gallery-entry h3')).toContain('Play');
});
