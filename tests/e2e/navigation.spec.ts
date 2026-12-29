import { expect, test } from '@playwright/test';

test('desktop bookmarks expand around the label on hover and keyboard focus', async ({
  page,
}) => {
  await page.goto('uk/knowledge/anatomy/');
  for (const control of await page
    .locator('.edge-rail .edge-tab:visible')
    .all()) {
    const label = control.locator('.action-label');
    const closed = (await control.boundingBox())!;
    await expect(label).toHaveCSS('opacity', '0');
    await control.hover();
    await expect(label).toHaveCSS('opacity', '1');
    const open = (await control.boundingBox())!;
    expect(open.width).toBeGreaterThan(closed.width);
    const text = (await label.boundingBox())!;
    expect(text.x + text.width).toBeLessThanOrEqual(open.x + open.width);
    await page.mouse.move(500, 10);
    await expect(label).toHaveCSS('opacity', '0');
    await expect
      .poll(async () => (await control.boundingBox())!.width)
      .toBe(closed.width);
  }
  await page.keyboard.press('Tab');
  await page.getByRole('switch').focus();
  await expect(page.locator('.theme-toggle .action-label')).toHaveCSS(
    'opacity',
    '1',
  );
});

test('desktop aircraft choices expose the entire expanded label', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('uk/');
  const picker = page.getByRole('button', { name: 'Вибрати коптер' });
  await picker.click();
  const choice = page.getByRole('button', { name: 'Карбонова рама · 7″' });
  await expect(choice).toBeInViewport({ ratio: 1 });
  await choice.hover();
  await expect(choice.locator('.action-label')).toHaveCSS('opacity', '1');
  await expect
    .poll(() =>
      choice.locator('.action-label > span').evaluate((label) => {
        const { right, top, height } = label.getBoundingClientRect();
        const edge = document.elementFromPoint(right - 2, top + height / 2);
        return label.contains(edge) && label.scrollWidth <= label.clientWidth;
      }),
    )
    .toBe(true);
  await page.mouse.move(550, 15);
  await picker.focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(choice).toBeFocused();
  await choice.click();
  await expect(picker).toHaveAttribute('aria-expanded', 'false');
  await expect(picker.locator('.action-label')).toContainText(
    'Карбонова рама · 7″',
  );
});

test.describe('touch navigation', () => {
  test.use({ hasTouch: true, reducedMotion: 'reduce' });
  for (const [width, height, dock] of [
    [320, 880, true],
    // Landscape phone keeps the rail: a dock would eat the scene's height.
    [844, 390, false],
    [820, 880, false],
  ] as const) {
    test(
      'keeps labels and aircraft choices reachable at width ' + width,
      async ({ page }) => {
        await page.setViewportSize({ width, height });
        await page.goto('uk/');
        const rail = page.locator('.edge-rail');
        const box = (await rail.boundingBox())!;
        if (dock) expect(box.y + box.height).toBeCloseTo(height, 0);
        else expect(box.width).toBeLessThan(80);
        for (const name of ['Мова', 'Тема', 'Коптер'])
          await expect(rail.getByText(name, { exact: true })).toBeInViewport();
        const library = rail.locator('[data-library]');
        // The dock carries the library from the start; the rail reveals it
        // past the hero, where there is room to discover it.
        if (dock) await expect(library).toBeVisible();
        else await expect(library).toBeHidden();
        const heroSearch = rail.locator('[data-search-toggle]');
        await expect(heroSearch).toBeHidden();
        const picker = rail.locator('[data-model-menu]');
        await picker.tap();
        const frame = rail.locator('[data-aircraft-option="seven"]');
        await expect(frame).toBeInViewport();
        await frame.tap();
        await expect(picker).toHaveAttribute('aria-expanded', 'false');
        await expect(frame).toHaveAttribute('aria-pressed', 'true');
        await rail.locator('[data-language]').tap();
        await expect(rail.getByText('Aircraft', { exact: true })).toBeVisible();
        await page
          .locator('#start')
          .evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
        await expect(library).toBeInViewport();
        if (!dock) {
          const heading = (await page.locator('#start-heading').boundingBox())!;
          expect(heading.x).toBeGreaterThan(box.x + box.width);
        }
        await expect(library.locator('.action-label')).toHaveCSS(
          'opacity',
          '1',
        );
        await expect(heroSearch).toBeHidden();
        await page
          .locator('#motion')
          .evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
        if (dock) await expect(heroSearch).toBeHidden();
        else {
          await expect(heroSearch).toBeVisible();
          const [bookBox, searchBox] = await Promise.all([
            library.boundingBox(),
            heroSearch.boundingBox(),
          ]);
          expect(searchBox!.y).toBeGreaterThan(bookBox!.y + bookBox!.height);
          await heroSearch.tap();
          await expect(rail.getByRole('searchbox')).toBeFocused();
          await page
            .locator('#start')
            .evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
          await expect(heroSearch).toBeHidden();
          await expect(heroSearch).toHaveAttribute('aria-expanded', 'false');
        }
        // Fixed on a phone now, so hidden is the meaningful assertion.
        await expect(page.locator('footer [data-author]')).toBeHidden();
        await library.tap();
        await expect(page).toHaveURL(/en\/knowledge\/$/);
        const search = page.getByRole('button', {
          name: 'Search',
          exact: true,
        });
        if (dock) {
          await expect(rail.locator('.edge-tab:visible')).toHaveCount(4);
          expect((await rail.boundingBox())!.height).toBeLessThanOrEqual(54);
          await expect(
            rail.getByRole('button', { name: 'Search' }),
          ).toBeInViewport();
        } else {
          await expect(rail.locator('[data-search-toggle]')).toBeHidden();
          await expect(
            page.locator('main').getByRole('button', { name: 'Search' }),
          ).toBeInViewport();
        }
        await expect(page.getByRole('searchbox')).toBeHidden();
        await search.tap();
        await expect(page.getByRole('searchbox')).toBeFocused();
        await page.keyboard.press('Escape');
        await expect(search).toHaveAttribute('aria-expanded', 'false');
        await expect(search).toBeFocused();
        if (dock) {
          await page.goto('en/knowledge/video/osd/');
          await expect(rail.locator('[data-library]')).toBeHidden();
          await expect(rail.locator('.edge-tab:visible')).toHaveCount(5);
          await rail.getByRole('button', { name: 'Contents' }).tap();
          const contents = page.getByRole('dialog');
          await expect(contents.locator('[aria-current]')).toHaveText(
            'Reading an OSD',
          );
          await contents.getByRole('button', { name: 'Close' }).tap();
          await expect(contents).not.toBeVisible();
          await page.locator('main a[href$="/en/knowledge/"]').first().tap();
          await expect(page).toHaveURL(/en\/knowledge\/$/);
        }
      },
    );
  }
});

test('the way back names itself at the end and the credit latches', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('uk/');
  const top = page.locator('[data-top]'),
    credit = page.locator('[data-author]');
  await expect(credit).toBeHidden();
  const collapsed = 44;
  await page.locator('#radio').evaluate((el) => el.scrollIntoView());
  await expect(credit).toBeVisible();
  await expect(credit).toContainText('Репозиторій');
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await expect(credit).toBeVisible();
  await page.evaluate(() =>
    scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'instant',
    }),
  );
  await expect(top).toHaveAttribute('data-open', '');
  expect((await top.boundingBox())!.width).toBeGreaterThan(collapsed + 40);
  await page.evaluate(() => scrollBy({ top: -800, behavior: 'instant' }));
  await expect(top).not.toHaveAttribute('data-open', '');
});

test('kinematics notation explains itself on hover and keyboard', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('uk/');
  await page.locator('#motion').evaluate((el) =>
    window.scrollTo({
      top: el.getBoundingClientRect().top + scrollY + innerHeight * 1.05,
      behavior: 'instant',
    }),
  );
  const terms = page.locator('.term-note');
  await expect(terms).toHaveCount(4);
  const box = (await terms.first().boundingBox())!;
  // The readout layer is click-through, so check a real pointer reaches it.
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await expect(page.getByRole('tooltip')).toContainText('діаметр кільця');
  await page.mouse.move(5, 5);
  await expect(page.getByRole('tooltip')).toHaveCount(0);
  await terms.nth(2).focus();
  await expect(page.getByRole('tooltip')).toContainText(
    /Зміна висоти|Вертикальна швидкість/,
  );
});

test.describe('portrait hero', () => {
  test.use({ hasTouch: true });
  for (const [width, height] of [
    [320, 568],
    [393, 852],
    [820, 1180],
  ] as const) {
    test(`opens directions below the quad at ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto('uk/');
      const story = page.locator('[data-story]');
      await expect(story).toHaveAttribute('data-airborne', 'true', {
        timeout: 20000,
      });
      // The title runs the same reveal as the desktop scene.
      await expect(page.locator('.hero-type h1')).toContainText('irst');
      const ports = page.locator('.core-port');
      await expect(ports).toHaveCount(10);
      const book = page.locator('.book-trigger');
      await expect(book).toHaveAttribute('aria-expanded', 'false');
      await book.tap();
      await expect(book).toHaveAttribute('aria-expanded', 'true');
      await expect(ports.first()).toBeVisible();
      // Touch emits pointerleave after a tap. The menu must remain open for reading.
      await page.waitForTimeout(800);
      await expect(ports.first()).toBeVisible();
      const geometry = await page.evaluate(() => {
        const box = (selector: string) =>
          (
            document.querySelector(selector) as HTMLElement
          ).getBoundingClientRect();
        const labels = Array.from(
          document.querySelectorAll('.core-port span'),
          (el) => el.getBoundingClientRect(),
        );
        const quad = box('.hero-machine');
        const ring = box('.core-branches');
        return {
          belowQuad: ring.top > quad.bottom,
          labelsOverlap: labels.some((a, i) =>
            labels
              .slice(i + 1)
              .some(
                (b) =>
                  a.left < b.right &&
                  b.left < a.right &&
                  a.top < b.bottom &&
                  b.top < a.bottom,
              ),
          ),
          chipInside: box('.book-chip').bottom <= window.innerHeight,
          offScreen: [...document.querySelectorAll('.core-port span')].filter(
            (node) => {
              const label = node.getBoundingClientRect();
              return label.left < 0 || label.right > window.innerWidth;
            },
          ).length,
          wide: document.documentElement.scrollWidth <= window.innerWidth,
        };
      });
      expect(geometry.belowQuad).toBe(true);
      expect(geometry.labelsOverlap).toBe(false);
      expect(geometry.chipInside).toBe(true);
      expect(geometry.offScreen).toBe(0);
      expect(geometry.wide).toBe(true);
      if (width === 393) {
        await book.tap();
        await expect(page).toHaveURL(/\/uk\/knowledge\/$/);
      } else {
        await ports.first().tap();
        await expect(page).toHaveURL(/\/uk\/knowledge\/\w+\/$/);
      }
    });
  }
});
