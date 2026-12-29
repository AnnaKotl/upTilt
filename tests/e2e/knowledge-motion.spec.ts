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

test('the anatomy tour runs under the pointer and holds a manual choice', async ({
  page,
}) => {
  await page.clock.install();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('uk/knowledge/anatomy/');
  const study = page.locator('[data-study]');
  const current = study.locator('button[aria-pressed="true"]');
  await study.hover();
  await expect(current).toHaveText('Плата');
  await page.clock.fastForward(5000);
  await expect(current).toHaveText('Мотори й пропелери');
  await study.getByRole('button', { name: 'Камера' }).click();
  await page.mouse.move(10, 10);
  await page.clock.fastForward(5000);
  await expect(current).toHaveText('Камера');
});

test('intro progress distinguishes a glossary jump, viewing the end and manual undo', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('uk/knowledge/anatomy/#glossary');
  const intro = page.locator('[data-id="intro"]');
  const mark = page.locator('[data-mark]');
  await expect(page.locator('#glossary')).toBeInViewport();
  await expect(mark).not.toBeInViewport();
  await expect(intro).toHaveAttribute('data-state', '1');
  await expect(page.locator('[data-id="frame"]')).toHaveAttribute(
    'data-state',
    '0',
  );
  await page.evaluate(async () => {
    const atTop = new Promise<void>((resolve) =>
      window.addEventListener('scroll', () => resolve(), { once: true }),
    );
    window.scrollTo({ top: 0, behavior: 'instant' });
    await atTop;
  });
  await expect(page.locator('h1')).toBeInViewport();
  await expect(mark).toBeInViewport();
  await page
    .locator('[data-reading-end]')
    .evaluate((end) =>
      end.scrollIntoView({ block: 'center', behavior: 'instant' }),
    );
  await expect(mark).toHaveAttribute('aria-pressed', 'true');
  await expect(intro).toHaveAttribute('data-state', '2');
  await expect(page.locator('[data-total]')).toHaveText('1');
  await mark.click();
  await expect(mark).toHaveAttribute('aria-pressed', 'false');
  await expect(intro).toHaveAttribute('data-state', '1');
  await page.goto('en/knowledge/anatomy/');
  await expect(intro).toHaveAttribute('data-state', '1');
});
