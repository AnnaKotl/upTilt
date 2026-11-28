import { test, expect } from '@playwright/test';

// Core Web Vitals calls 0.1 the edge of good. These pages measured far below
// it once the search slot was reserved and the reading faces preloaded; the
// budget guards that, it is not a target.
const budget = 0.06;

const pages = [
  ['uk/', 1440, 900],
  ['uk/', 393, 852],
  ['uk/knowledge/', 393, 852],
  ['uk/knowledge/radio/', 393, 852],
  ['uk/knowledge/radio/waves/', 393, 852],
  ['uk/knowledge/firmware/', 393, 852],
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

test('a knowledge page preloads the faces it actually uses', async ({
  page,
}) => {
  await page.goto('uk/knowledge/radio/waves/');
  const preloaded = await page
    .locator('link[rel="preload"][as="font"]')
    .evaluateAll((links) =>
      links.map((link) => (link as HTMLLinkElement).href.split('/').pop()!),
    );
  expect(preloaded).toHaveLength(3);
  for (const face of ['press-start-2p', 'manrope', 'jetbrains-mono'])
    expect(preloaded.some((file) => file.startsWith(face))).toBe(true);
  // Play is not used on a lesson; preloading it would cost a request.
  expect(preloaded.some((file) => file.startsWith('play'))).toBe(false);
});
