import { expect, test } from '@playwright/test';

test('knowledge entries appear in order and returning skips the sequence', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('uk/knowledge/');
  const delays = await page
    .locator('[data-topic-row]')
    .evaluateAll((rows) =>
      rows
        .slice(0, 3)
        .map((row) => parseFloat(getComputedStyle(row).animationDelay)),
    );
  expect(delays[0]).toBeLessThan(delays[1]);
  expect(delays[1]).toBeLessThan(delays[2]);

  await page.locator('.topic-row[href$="/radio/"]').click();
  const contents = page.locator('[data-chapter]');
  await expect(contents).toHaveAccessibleName('Зміст розділу');
  await expect(contents).not.toContainText('Зміст розділу');
  await expect(page.locator('.terrain')).toHaveCSS(
    'animation-name',
    'reading-in',
  );
  await contents.locator('a[href$="/waves/"]').click();
  await expect(page.locator('.lesson-body')).toHaveCSS(
    'animation-name',
    'reading-in',
  );
  await page.locator('.crumbs .plain-back').click();
  await expect(page).toHaveURL(/radio\/$/);
  await expect(page.locator('.lesson-body')).toHaveCSS(
    'animation-name',
    'none',
  );
  await page.goBack();
  await expect(page).toHaveURL(/waves\/$/);
  await expect(page.locator('.lesson-body')).toHaveCSS(
    'animation-name',
    'none',
  );
});

test('the graph draws on first view and reduced motion exposes the whole curve', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 460 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('en/knowledge/radio/');
  const curve = page.locator('[data-trace]');
  await expect(curve).toHaveCSS('animation-name', 'none');
  await curve.evaluate((el) =>
    el
      .closest('figure')!
      .scrollIntoView({ behavior: 'instant', block: 'center' }),
  );
  await expect(curve).toHaveCSS('animation-name', 'reading-trace');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(curve).toHaveCSS('animation-name', 'none');
  await expect(curve).toHaveCSS('clip-path', 'none');
  await expect(page.locator('[data-glossary]')).toHaveCSS('opacity', '1');
});
