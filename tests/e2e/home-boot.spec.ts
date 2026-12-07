import { expect, test } from '@playwright/test';

test('the splash fades while the hero and navigation are usable', async ({
  page,
}) => {
  await page.setViewportSize({ width: 393, height: 852 });
  // Sample on animation frames so a loaded test runner cannot miss the fade.
  await page.addInitScript(() => {
    function sample() {
      const { boot } = document.documentElement.dataset;
      if (boot !== 'ready') return;

      const nav = document.querySelector<HTMLElement>('[data-language]')!;
      const splash = document.querySelector<HTMLElement>('.boot-screen')!;
      const rect = nav.getBoundingClientRect();
      const hit = document.elementFromPoint(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
      );
      if (
        nav.contains(hit) &&
        document.querySelector('[data-story].lifting') &&
        splash
          .getAnimations()
          .some((animation) => animation.playState === 'running')
      ) {
        performance.mark('splash-and-hero-visible');
        return;
      }
      requestAnimationFrame(sample);
    }

    const observer = new MutationObserver(() => {
      if (document.documentElement.dataset.boot !== 'ready') return;
      observer.disconnect();
      requestAnimationFrame(sample);
    });
    observer.observe(document, {
      subtree: true,
      attributes: true,
      attributeFilter: ['data-boot'],
    });
  });
  const overlap = () =>
    page.evaluate(
      () => performance.getEntriesByName('splash-and-hero-visible').length,
    );
  await page.goto('uk/');
  await expect.poll(overlap).toBe(1);
  await expect(page.locator('.boot-screen')).toBeHidden();

  await page.reload();
  await expect(page.locator('[data-story]')).toHaveClass(/lifting/);
  await expect(page.locator('.boot-screen')).toBeHidden();
  expect(await overlap()).toBe(0);
});
