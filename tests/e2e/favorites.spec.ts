import { expect, test } from '@playwright/test';

test('pins share reading state across languages, the sidebar and the phone drawer', async ({
  page,
}) => {
  await page.goto('uk/knowledge/simulators/catalog/');
  await expect(page.locator('#liftoff + #micro-drones')).toHaveCount(1);
  await expect(page.locator('[data-references]')).toHaveCount(0);
  const actions = page.locator('article .lesson-actions');
  await expect(actions.locator('[data-mark] + [data-pin]')).toBeInViewport();
  const read = actions.locator('[data-mark]');
  await read.focus();
  await expect(read).toHaveAccessibleName('Позначити переглянутим');
  await read.press('Enter');
  await expect(read).toHaveAccessibleName('Позначити відкритим');
  await page.keyboard.press('Tab');
  await expect(actions.locator('[data-pin]')).toBeFocused();
  await expect(actions.locator('[data-pin]')).toHaveAttribute(
    'aria-pressed',
    'false',
  );
  await read.press('Enter');
  await page.locator('#liftoff h3').click();
  await page.locator('article [data-pin]').click();
  const mark = page.locator('[data-mark]');
  if ((await mark.getAttribute('aria-pressed')) !== 'true') await mark.click();
  await page.locator('[data-compare] a').click();
  await expect(page).toHaveURL(/catalog\/micro-drones\/$/);
  await expect(page.locator('[data-compare] a')).toHaveAttribute(
    'href',
    /catalog\/liftoff\/$/,
  );
  await page.locator('article [data-pin]').click();
  await page.goto('en/knowledge/');
  const nav = page.getByRole('navigation', { name: 'Favourites' });
  await expect(nav.locator('[data-favorite]')).toHaveCount(2);
  await expect(nav.locator('[data-count]')).toHaveText('2');
  const group = nav.getByRole('button', { name: 'Simulators', exact: true });
  await group.click();
  await expect(group).toHaveAttribute('aria-expanded', 'false');
  const body = nav.locator('#saved-simulators');
  await expect(body).toHaveJSProperty('inert', true);
  await expect(body).toHaveCSS('height', '0px');
  await expect(nav.locator('[data-count]')).toHaveText('2');
  await group.click();
  await expect(body).toHaveJSProperty('inert', false);
  await expect(nav.locator('[data-favorite]').first()).toHaveAttribute(
    'data-state',
    '2',
  );
  await expect(nav.getByRole('link').first()).toHaveAttribute(
    'href',
    /en\/knowledge\/simulators\/catalog\/liftoff\/$/,
  );
  await page.setViewportSize({ width: 375, height: 770 });
  const open = page.getByRole('button', { name: 'Favourites', exact: true });
  await open.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await nav.locator('[data-pin]').last().click();
  await expect(nav.locator('[data-favorite]')).toHaveCount(1);
  await expect(nav.locator('[data-total]')).toHaveText('1');
  await page.keyboard.press('Escape');
  await expect(open).toBeFocused();
  await open.click();
  await page.setViewportSize({ width: 1024, height: 768 });
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(nav).toBeInViewport();
  await nav.locator('[data-pin]').click();
  await expect(nav.locator('[data-empty]')).toBeVisible();
  await page.reload();
  await expect(nav).toBeHidden();
  await expect
    .poll(() =>
      page.evaluate(() =>
        localStorage.getItem('uptilt:reading:knowledge/simulators:liftoff'),
      ),
    )
    .toBe('2');
});

test('long mobile favourites keep hints, close and adjacent focus in view', async ({
  page,
}) => {
  await page.setViewportSize({ width: 760, height: 560 });
  await page.goto('uk/knowledge/');
  await page.evaluate(() => {
    for (const group of document.querySelectorAll<HTMLElement>(
      '[data-group]',
    )) {
      const entries = JSON.parse(group.querySelector('ul')!.dataset.items!);
      for (const [id] of entries)
        localStorage.setItem(
          'uptilt:favorite:' + group.dataset.group + ':' + id,
          '1',
        );
    }
  });
  await page.reload();
  await page.getByRole('button', { name: 'Обране', exact: true }).click();
  const drawer = page.getByRole('dialog');
  await drawer.locator('.chapter-state').last().click();
  await expect(drawer.getByRole('tooltip')).toBeInViewport();
  await expect(
    drawer.getByRole('button', { name: 'Закрити' }),
  ).toBeInViewport();
  const pins = drawer.locator('[data-favorite] [data-pin]');
  const count = await pins.count();
  await pins.last().press('Enter');
  await expect(pins).toHaveCount(count - 1);
  await expect(drawer.getByRole('link').last()).toBeFocused();
  await expect(drawer.getByRole('link').last()).toBeInViewport();
});
