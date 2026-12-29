import { expect, test } from '@playwright/test';

test('radio diagrams advance automatically and hold a focused label', async ({
  page,
}) => {
  await page.clock.install();
  await page.goto('uk/knowledge/radio/');
  const scene = page.locator('figure').first();
  const receiver = scene.locator('.drone');
  await expect(page.locator('figure button')).toHaveCount(0);
  await expect(scene.locator('.flow')).toHaveCSS(
    'animation-play-state',
    'running',
  );
  await page.clock.fastForward(6600);
  await expect(receiver).toHaveAccessibleName('Коптер · VTX');
  await receiver.focus();
  await expect(page.locator('#radio-note')).toContainText('Відеопередавач');
  await page.clock.fastForward(7000);
  await expect(scene).toHaveAccessibleName('Без перешкод');
  await receiver.blur();
  await page.mouse.move(0, 0);
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await expect(scene.locator('.flow').last()).toHaveCSS(
    'animation-play-state',
    'running',
  );
  await page.clock.fastForward(6600);
  await expect(scene).toHaveAccessibleName('Пагорб');
  const graph = page.locator('figure').last();
  await graph.evaluate((el) =>
    el.scrollIntoView({ block: 'center', behavior: 'instant' }),
  );
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
  await expect(graph.locator('b')).toHaveText('4 Гц', { timeout: 8500 });
  await graph.locator('svg').focus();
  await page.clock.fastForward(5500);
  await expect(graph.locator('.cycle')).toHaveAttribute('opacity', '1');
  await expect(graph.locator('[aria-hidden=false]')).toContainText('0,25 с');
});

test.describe('touch reading', () => {
  test.use({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  });
  test('a first tap names the equipment and a second opens the searchable term', async ({
    page,
  }) => {
    await page.goto('en/knowledge/radio/');
    await page.locator('[data-contents]').tap();
    const contents = page.getByRole('dialog');
    await contents
      .getByRole('button', { name: 'Subtopics · Radio waves' })
      .tap();
    await expect(
      contents.getByRole('link', { name: 'Wavelength' }),
    ).toBeVisible();
    await contents.getByRole('button', { name: 'Close' }).tap();
    const drone = page.getByRole('link', { name: 'Quad · RX' });
    await drone.tap();
    await expect(page.locator('#radio-note')).toContainText('Receiver');
    await drone.tap();
    await expect(page.locator('#term-RX')).toHaveAttribute('open', '');
    await page.goto('uk/knowledge/search/?q=VTX');
    await page.locator('.search-results a[href$="#term-VTX"]').first().click();
    await expect(page.locator('#term-VTX')).toHaveAttribute('open', '');
  });
});

test('colloquial searches open the right glossary entries with reduced motion', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [query, id] of [
    ['льотніка', 'FC'],
    ['пропів', 'propeller'],
    ['батка', 'battery'],
  ]) {
    await page.goto('uk/knowledge/search/?q=' + encodeURIComponent(query));
    const link = page.locator('.search-results a').first();
    await expect(link).toHaveAttribute('href', new RegExp('#term-' + id + '$'));
    await link.click();
    const entry = page.locator('#term-' + id);
    await expect(entry).toHaveAttribute('open', '');
    await expect(entry.locator('.term-chevron')).toHaveCSS(
      'transition-duration',
      '0s',
    );
    await entry.locator('summary').click();
    await expect(entry).not.toHaveAttribute('open');
  }
});

test('glossary keeps keyboard focus and reverses a pending close', async ({
  page,
}) => {
  await page.goto('uk/knowledge/radio/');
  const term = page.locator('#term-TX');
  const title = term.locator('summary');
  const chevron = title.locator('.term-chevron');
  await expect(chevron.locator('svg')).toBeVisible();
  await expect(chevron).toHaveCSS('transform', 'none');
  await title.press('Enter');
  await expect(term.locator('.term-body')).toHaveCSS('opacity', '1');
  await title.press('Space');
  await title.press('Enter');
  await expect(term.locator('.term-body')).toHaveCSS('opacity', '1');
  await expect(title).toBeFocused();
  await expect(chevron).toHaveCSS('transform', 'matrix(0, 1, -1, 0, 0, 0)');
  await title.press('Enter');
  await expect(term).not.toHaveAttribute('open');
  await expect(chevron).toHaveCSS('transform', 'none');
  await page.keyboard.press('Tab');
  await expect(page.locator('#term-RX summary')).toBeFocused();
});

test('the repository tab stays clear of the knowledge rail and off the phone dock', async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 320 });
  await page.goto('en/knowledge/radio/waves/');
  const tab = page.locator('[data-author]');
  await expect(tab).toHaveAttribute(
    'href',
    'https://github.com/AnnaKotl/upTilt',
  );
  await expect(tab).toBeInViewport();
  const rail = (await page.locator('.edge-rail').boundingBox())!;
  const box = (await tab.boundingBox())!;
  expect(box.width).toBe(rail.width);
  expect(box.y).toBeGreaterThan(rail.y + rail.height);
  await tab.click({ trial: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(tab).toBeHidden();
});

test('the whole scene holds its frame while the pointer explores individual paths', async ({
  page,
}) => {
  await page.clock.install();
  await page.goto('uk/knowledge/radio/surroundings/');
  const area = page.locator('.landscape');
  await expect(area.locator('.flow')).toHaveCSS(
    'animation-play-state',
    'running',
  );
  const box = (await area.boundingBox())!;
  const point = (x: number, y: number) =>
    page.mouse.move(
      box.x + (x * box.width) / 760,
      box.y + (y * box.height) / 328,
    );
  const note = page.locator('#radio-note b');
  await point(315, 40);
  await page.clock.fastForward(7000);
  await expect(page.locator('figure')).toHaveAccessibleName('Без перешкод');
  await point(205, 92);
  await expect(note).toHaveText('Радіохвиля');
  await point(383, 105);
  await expect(note).toHaveText('Команди пілота');
  await page.mouse.move(0, 0);
  await page.clock.fastForward(6600);
  await point(418, 155);
  await expect(note).toHaveText('Пагорб');
  await point(419, 76);
  await expect(note).toHaveText('Дифракція');
  await page.mouse.move(0, 0);
  await page.clock.fastForward(6600);
  await point(382, 150);
  await expect(note).toHaveText('Бетонна стіна');
});
