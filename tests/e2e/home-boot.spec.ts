import { expect, test } from '@playwright/test';

test('the splash finishes drawing while the hero and navigation are usable', async ({
  page,
}) => {
  await page.setViewportSize({ width: 393, height: 852 });
  // Sample on the actual state change, even if the test runner is busy.
  await page.addInitScript(() => {
    const observer = new MutationObserver(() => {
      if (document.documentElement.dataset.boot !== 'ready') return;
      const nav = document.querySelector<HTMLElement>('[data-language]')!;
      const splash = document.querySelector<HTMLElement>('.boot-screen')!;
      const rect = nav.getBoundingClientRect();
      const hit = document.elementFromPoint(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
      );
      performance.mark('splash-release', {
        detail: {
          hero: !!document.querySelector('[data-story].lifting'),
          drawing: splash
            .getAnimations()
            .some((a) => a.playState === 'running'),
          navigation: nav.contains(hit),
        },
      });
      observer.disconnect();
    });
    observer.observe(document, {
      subtree: true,
      attributes: true,
      attributeFilter: ['data-boot'],
    });
  });
  await page.goto('uk/');
  await expect
    .poll(() =>
      page.evaluate(() =>
        performance
          .getEntriesByName('splash-release')
          .map((entry) => (entry as PerformanceMark).detail),
      ),
    )
    .toEqual([{ hero: true, drawing: true, navigation: true }]);
  await expect(page.locator('.boot-screen')).toBeHidden();
  await page.reload();
  await expect(page.locator('[data-story]')).toHaveClass(/lifting/);
  expect(
    await page.evaluate(() => performance.getEntriesByName('splash-release')),
  ).toHaveLength(0);
});
