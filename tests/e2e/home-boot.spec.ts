import { expect, test } from '@playwright/test';

test('the first visit finishes the splash before the takeoff starts', async ({
  page,
}) => {
  await page.setViewportSize({ width: 393, height: 852 });
  await page.addInitScript(() => {
    document.addEventListener('animationstart', (event) => {
      if (event.animationName !== 'boot-out') return;
      const hero = document.querySelector('.hero-machine');
      if (hero && getComputedStyle(hero).visibility === 'hidden')
        performance.mark('isolated-splash');
    });
    document.addEventListener(
      'restart-intro',
      () => {
        const splash = document.querySelector('.boot-screen');
        if (splash && getComputedStyle(splash).display === 'none')
          performance.mark('uncovered-takeoff');
      },
      true,
    );
  });
  const marks = (name: string) =>
    page.evaluate((n) => performance.getEntriesByName(n).length, name);
  await page.goto('uk/');
  await expect.poll(() => marks('isolated-splash')).toBe(1);
  await expect.poll(() => marks('uncovered-takeoff')).toBe(1);
  await expect(page.locator('[data-language]')).toBeVisible();
  await page.reload();
  await expect.poll(() => marks('uncovered-takeoff')).toBe(1);
  expect(await marks('isolated-splash')).toBe(0);
});
