import { test, expect } from '@playwright/test';

// Core Web Vitals calls 0.1 the edge of good. These pages measure an order of
// magnitude below it once the search slot is reserved, the reading faces are
// preloaded and the display faces never swap. A ratchet, not a target.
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

test('a knowledge page preloads the faces it actually uses', async ({
  page,
}) => {
  await page.goto('uk/knowledge/radio/waves/');
  const preloaded = await page
    .locator('link[rel="preload"][as="font"]')
    .evaluateAll((links) =>
      links.map((link) => (link as HTMLLinkElement).href.split('/').pop()!),
    );
  // Every face the reading pages render, in this locale's subset only.
  expect(preloaded).toHaveLength(4);
  for (const face of ['press-start-2p', 'manrope', 'jetbrains-mono', 'play'])
    expect(preloaded.some((file) => file.startsWith(face))).toBe(true);
  expect(preloaded.every((file) => !file.includes('latin'))).toBe(true);
});
