import { test, expect } from '@playwright/test';
import { topics } from '../../src/data/topics';
test('theme survives reload and a language switch preserves the page', async ({
  page,
}) => {
  await page.goto('uk/knowledge/anatomy/');
  await page.getByRole('switch').click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.getByRole('switch')).toHaveAttribute(
    'aria-checked',
    'true',
  );
  await page.getByRole('link', { name: 'Switch to English' }).click();
  await expect(page).toHaveURL(/\/upTilt\/en\/knowledge\/anatomy\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Drone anatomy',
  );
});
test('the design-study palette persists on the study page', async ({
  page,
}) => {
  await page.goto('en/design/');
  await page.getByRole('button', { name: 'copper', exact: true }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-palette', 'copper');
});
test('mobile keeps content usable without a WebGL canvas', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('uk/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page
    .locator('.book-nav')
    .getByRole('link', { name: 'База знань' })
    .click();
  await expect(page).toHaveURL(/\/uk\/knowledge\/$/);
  await page.screenshot({
    animations: 'disabled',
    path: test.info().outputPath('mobile.png'),
  });
  await page.getByRole('link', { name: /^Будова дрона/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Будова дрона',
  );
});
test('keyboard can reach the main content', async ({ page, browserName }) => {
  await page.goto('en/');
  // macOS WebKit defaults to Option-Tab for links when full keyboard access is off.
  await page.keyboard.press(
    browserName === 'webkit' && process.platform === 'darwin'
      ? 'Alt+Tab'
      : 'Tab',
  );
  await expect(
    page.getByRole('link', { name: 'Skip to content' }),
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test('knowledge pages never request the 3D scene', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await page.goto('en/knowledge/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(
    requests.some((url) =>
      /StudyScene|SceneGate|flight\.|three\.module/.test(url),
    ),
  ).toBe(false);
});
test('desktop can open and release the lazy 3D scene', async ({
  page,
  browserName,
}) => {
  test.skip(
    browserName !== 'chromium',
    'WebGL availability differs in automated WebKit; fallback is tested separately.',
  );
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const hydration = Promise.withResolvers<void>();
  await page.route(/\/SceneGate\.[^/]+\.js$/, async (route) => {
    await hydration.promise;
    await route.continue();
  });
  const load = page.getByRole('button', {
    name: 'Explore in 3D',
    exact: true,
  });
  try {
    await page.goto('en/design/');
    await load.scrollIntoViewIfNeeded();
    await expect(load).toBeDisabled();
  } finally {
    hydration.resolve();
  }
  await expect(page.locator('canvas')).toHaveCount(0);
  await load.click();
  await expect(page.locator('canvas')).toBeVisible();
  await page.screenshot({
    path: test.info().outputPath('desktop-3d.png'),
    fullPage: true,
  });
  await page
    .getByRole('button', { name: 'Simplified view', exact: true })
    .click();
  await expect(page.locator('canvas')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('unavailable WebGL retains the readable diagram', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      kind: string,
      ...args: unknown[]
    ) {
      if (kind === 'webgl2') {
        document.documentElement.dataset.webglProbe = 'blocked';
        return null;
      }
      return original.call(this, kind as '2d', ...(args as [])) as never;
    } as typeof original;
  });
  await page.goto('en/design/');
  const button = page.getByRole('button', {
    name: 'Explore in 3D',
    exact: true,
  });
  await button.scrollIntoViewIfNeeded();
  await button.click();
  await expect(page.locator('html')).toHaveAttribute(
    'data-webgl-probe',
    'blocked',
  );
  await expect(button).toBeEnabled();
  await expect(
    page.getByRole('img', { name: 'Schematic view of a quadcopter' }),
  ).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);
});

test('the hero book, part cards and library bookmark serve different routes', async ({
  page,
}) => {
  await page.goto('en/');
  const book = page
    .locator('.book-nav')
    .getByRole('link', { name: 'Knowledge base' });
  await expect(page.locator('[data-library]')).toBeHidden();
  await expect(book).toBeEnabled();
  await book.focus();
  await expect(page.locator('#book-branches a').first()).toBeVisible();
  await page.screenshot({
    animations: 'disabled',
    path: test.info().outputPath('hero.png'),
  });
  // Both the hero board and the library list every direction, whatever the count.
  await expect(page.locator('#book-branches a')).toHaveCount(topics.length);
  await expect(
    page.locator('#book-branches').getByRole('link', { name: 'Firmware' }),
  ).toHaveAttribute('href', /\/en\/knowledge\/firmware\/$/);
  await page.keyboard.press('Escape');
  await expect(book).toHaveAttribute('aria-expanded', 'false');
  await page.locator('#anatomy').scrollIntoViewIfNeeded();
  await expect(page.locator('[data-library]')).toBeVisible();
  await page.getByRole('button', { name: 'FPV camera', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('onboard view');
  await page.keyboard.press('Escape');
  await page.locator('[data-library]').click();
  await expect(page).toHaveURL(/knowledge\/$/);
});

test('knowledge search keeps the query when returning from a lesson', async ({
  page,
}) => {
  await page.goto('en/knowledge/');
  const search = page.getByRole('button', { name: 'Search', exact: true });
  await expect(search).toHaveAttribute('aria-expanded', 'false');
  const query = page.getByRole('searchbox');
  await expect(query).toBeHidden();
  const grid = page.locator('.library-list');
  const gridTop = () =>
    grid.evaluate((element) => element.getBoundingClientRect().top + scrollY);
  const closedTop = await gridTop();
  await search.focus();
  await page.keyboard.press('Enter');
  await expect(query).toBeFocused();
  expect(await gridTop()).toBe(closedTop);
  await query.fill('flight physics');
  const desktop = page.viewportSize()!;
  await page.setViewportSize({ width: 760, height: 850 });
  await expect(query).toBeInViewport();
  await expect(query).toHaveValue('flight physics');
  await query.press('Escape');
  await expect(
    page.locator('.edge-rail').getByRole('button', { name: 'Search' }),
  ).toBeFocused();
  await page.setViewportSize(desktop);
  await search.click();
  await expect(query).toHaveValue('flight physics');
  await expect(page.locator('.topic-row:visible')).toHaveCount(topics.length);
  await query.press('Enter');
  await expect(page).toHaveURL(/knowledge\/search\/\?q=flight\+physics/);
  await page
    .locator('.search-results')
    .getByRole('link', { name: /Flight physics/ })
    .first()
    .click();
  await expect(
    page.getByRole('heading', { name: 'Where does the missing thrust go?' }),
  ).toBeVisible();
  await page.goBack();
  await expect(page.locator('.search-query')).toContainText('flight physics');
  await search.click();
  await page.locator('.search-shade').click({ position: { x: 400, y: 180 } });
  await expect(query).toBeHidden();
  await search.click();
  await expect(query).toHaveValue('flight physics');
  await page.getByRole('button', { name: 'Clear search' }).click();
  await expect(query).toHaveValue('');
  await expect(query).toBeFocused();
  await query.press('Escape');
  await page.locator('.crumbs .plain-back').click();
  await expect(page).toHaveURL(/knowledge\/$/);
});

test('the tenth direction opens from the index and its lessons are searchable', async ({
  page,
}) => {
  await page.goto('uk/');
  const book = page.locator('.book-trigger');
  await book.hover();
  await expect(book).toHaveAttribute('aria-expanded', 'true');
  await book.focus();
  await page.locator('.core-port[href$="/testing/"]').click();
  await expect(page.locator('main h1')).toHaveText('Тестування й діагностика');
  await page
    .locator('.crumbs')
    .getByRole('link', { name: 'База знань', exact: true })
    .click();
  await page.getByRole('link', { name: /Тестування й діагностика/ }).click();
  await page.getByRole('link', { name: 'Як читати журнал за часом' }).click();
  await expect(page.locator('main h1')).toHaveText('Як читати журнал за часом');
  await page.locator('[data-language]').click();
  await expect(page.locator('main h1')).toHaveText(
    'Reading a log by timestamp',
  );
  await page.locator('.crumbs a[href$="/en/knowledge/"]').click();
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await page.getByRole('searchbox').fill('timestamp');
  await page.getByRole('button', { name: 'Submit search' }).click();
  await expect(
    page.locator('.search-results a[href*="/testing/reading-a-log/"]').first(),
  ).toBeVisible();
});

test('radio lessons keep their breadcrumb path when switching languages', async ({
  page,
}) => {
  await page.goto('uk/knowledge/');
  await page.getByRole('link', { name: /Радіозв’язок/ }).click();
  await page.getByRole('link', { name: 'Радіохвилі', exact: true }).click();
  await page
    .locator('[data-chapter]')
    .getByRole('link', { name: 'Довжина хвилі', exact: true })
    .click();
  await expect(
    page.getByRole('heading', { name: 'Довжина хвилі' }),
  ).toBeVisible();
  await page.locator('[data-language]').click();
  await expect(page.getByRole('heading', { name: 'Wavelength' })).toBeVisible();
  const trail = page.getByRole('navigation', { name: 'Breadcrumbs' });
  await trail.getByRole('link', { name: 'Radio waves', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Radio waves' }),
  ).toBeVisible();
});

test('switching languages keeps the selected part and section', async ({
  page,
}) => {
  await page.goto('uk/#anatomy');
  await page.getByRole('button', { name: 'Камера FPV' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await page.getByRole('link', { name: 'Switch to English' }).click();
  await expect(
    page.getByRole('button', { name: 'FPV camera', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#anatomy')).toBeInViewport();
  await page
    .getByRole('button', { name: /^Battery voltage · \d\.\d{2} V$/ })
    .click();
  await expect(page.getByRole('dialog')).toContainText('volts');
});

test('the detail card returns focus to its trigger', async ({ page }) => {
  await page.goto('en/#anatomy');
  await expect(page.locator('html')).not.toHaveAttribute(
    'data-boot',
    'pending',
  );
  const details = page.getByRole('button', { name: 'Frame', exact: true });
  await details.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(details).toBeFocused();
});

test('returning to the start skips flight poses and keeps the selected part', async ({
  page,
}) => {
  await page.goto('en/?part=camera');
  await page.locator('#anatomy').scrollIntoViewIfNeeded();
  await page.locator('[data-top]').click();
  await expect(page.locator('#main')).toBeFocused();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(
    page.getByRole('button', { name: 'FPV camera', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true');
});

test('reduced motion keeps the introduction static and navigation available', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('en/');
  await expect(page.locator('.season-bed')).toHaveCount(1);
  await expect(page.locator('.season-bed')).toBeHidden();
  const book = page
    .locator('.book-nav')
    .getByRole('link', { name: 'Knowledge base' });
  await book.click();
  await expect(page).toHaveURL(/\/en\/knowledge\/$/);
  await expect(page.getByRole('link', { name: /^Radio links/ })).toBeVisible();
});

test('firmware and simulator galleries keep previews on-page and open sources in a new tab', async ({
  page,
}) => {
  await page.context().route('https://app.betaflight.com/', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<title>Betaflight</title>',
    }),
  );
  await page.route('https://www.youtube-nocookie.com/**', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<title>Preview player</title>',
    }),
  );
  await page.goto('uk/knowledge/');
  await page.getByRole('link', { name: /^Прошивка/ }).click();
  await expect(
    page.getByRole('heading', { name: 'Прошивка', exact: true }),
  ).toBeVisible();
  await expect(page.locator('.gallery-entry')).toHaveCount(0);
  await page
    .locator('article a[href$="/firmware/betaflight/"]')
    .first()
    .click();
  await expect(
    page.getByRole('img', { name: /Betaflight App.*Firmware Flasher/ }),
  ).toBeVisible();
  const external = page.waitForEvent('popup');
  await page
    .getByRole('link', { name: 'Betaflight App · Відкрити вебзастосунок' })
    .click();
  const source = await external;
  await expect(source).toHaveURL('https://app.betaflight.com/');
  await source.close();
  await expect(page).toHaveURL(/\/uk\/knowledge\/firmware\/betaflight\/$/);

  await page.goto('uk/knowledge/simulators/');
  await expect(page.locator('[data-comparison]')).toHaveCount(0);
  await page.locator('article a[href$="/simulators/catalog/"]').first().click();
  await expect(page.locator('#rating-note')).toBeHidden();
  await page.getByRole('button', { name: 'Як читати оцінки й вимоги' }).click();
  await expect(page.locator('#rating-note')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#rating-note')).toBeHidden();
  await expect(page.locator('#liftoff figcaption')).toHaveCount(0);
  await expect(page.locator('#liftoff')).toContainText(/Steam · \d+% \(\d+\)/);
  await expect(
    page.getByRole('heading', { name: 'FPV Freerider' }),
  ).toBeVisible();
  await expect(page.locator('.gallery-frame iframe')).toHaveCount(0);
  await page.getByRole('combobox', { name: 'Мета' }).selectOption('freestyle');
  await page.locator('#uncrashed h3').click();
  await expect(page).toHaveURL(/catalog\/uncrashed\/$/);
  await page.getByRole('button', { name: /Відтворити тут.*Uncrashed/ }).click();
  await expect(page.locator('.gallery-frame iframe')).toHaveAttribute(
    'src',
    /youtube-nocookie\.com\/embed\/FUo5vAgkB3g/,
  );
  await page.goBack();
  await expect(page.getByRole('combobox', { name: 'Мета' })).toHaveValue(
    'freestyle',
  );
  await page.getByLabel('Операційна система').selectOption('Linux');
  await expect(page.locator('#uncrashed')).toBeHidden();
  await expect(page.locator('.gallery-frame iframe')).toHaveCount(0);
  await page
    .getByRole('combobox', { name: 'Доступ', exact: true })
    .selectOption('free');
  await expect(page.locator('.catalog-row:visible')).toHaveCount(1);
  await page
    .getByRole('combobox', { name: 'Мета', exact: true })
    .selectOption('indoor');
  await expect(page.locator('[data-none]')).toBeVisible();
  await page.getByRole('button', { name: 'Скинути фільтри' }).click();
  await expect(page.locator('.catalog-row:visible')).toHaveCount(7);
  await page.locator('.crumbs .plain-back').click();
  await page.getByRole('link', { name: 'Вправи в симуляторі' }).click();
  await expect(page.locator('#practice li')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Вісімка' })).toBeVisible();
});

test('Ukrainian search links to exact materials and keeps category context', async ({
  page,
}) => {
  await page.goto('uk/knowledge/radio/');
  await page.getByRole('button', { name: 'Пошук' }).click();
  const input = page.getByRole('searchbox');
  await input.fill('частоти');
  await input.press('Enter');
  await expect(page.locator('.search-results li').first()).toContainText(
    'Частота й період',
  );
  await expect(page.locator('.search-results mark').first()).toBeVisible();
  await page.goto('uk/knowledge/search/?q=OSD');
  await page
    .locator('.search-facets a')
    .filter({ hasText: 'FPV-окуляри' })
    .click();
  await expect(page).toHaveURL(/topic=video/);
  await page.locator('.search-results a').first().click();
  await expect(page).toHaveURL(/video\/osd\/$/);
  await page.goBack();
  await expect(page.locator('.search-facets [aria-current]')).toContainText(
    'FPV-окуляри',
  );
  await page.goto('uk/knowledge/search/?q=Liftoff');
  await page
    .locator('.search-results a')
    .filter({ hasText: 'Micro Drones' })
    .first()
    .click();
  await expect(page).toHaveURL(/catalog\/micro-drones\/$/);
  await expect(page.locator('h1')).toHaveText('Liftoff: Micro Drones');
  await page.goto('uk/knowledge/search/?q=wavelength');
  await expect(page.locator('.search-results li').first()).toContainText(
    'Довжина хвилі',
  );
  await page.goto('uk/knowledge/search/?q=авітллятсчяьмтьятмяьчтмьтмьямтьят');
  await expect(page.getByRole('status')).toContainText('Збігів немає');
});
test('start routes localise with the hero and keep the mobile path reachable', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('uk/#start');
  const start = page.locator('#start');
  await expect(start.locator('h2')).toHaveText('З чого почати');
  await page.locator('[data-language]').click();
  await expect(start.locator('h2')).toHaveText('Where to start');
  await start.locator('.search-toggle').click();
  const query = start.getByRole('searchbox');
  await query.fill('wavelength');
  await query.press('Enter');
  await expect(page.locator('.search-results li').first()).toBeVisible();
  await page.goBack();
  await expect(start).toBeInViewport();
  await start.getByRole('link', { name: /I fly in a simulator/ }).click();
  await expect(page).toHaveURL(/en\/knowledge\/fundamentals\/axes\/$/);
});
