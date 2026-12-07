import { test, expect } from '@playwright/test';

test('the rotor wake starts after takeoff and pauses outside the hero', async ({
  page,
}) => {
  await page.setViewportSize({ width: 393, height: 852 });
  await page.goto('en/?season=autumn');
  const story = page.locator('[data-story]');
  const wake = page.locator('.rotor-wake');
  const pieces = wake.locator('.wake-piece:visible');
  const states = () =>
    wake.evaluate((el) =>
      el
        .getAnimations({ subtree: true })
        .map((animation) => animation.playState),
    );
  await expect(pieces).toHaveCount(6);
  expect(await states()).toEqual([]);

  await expect(story).toHaveAttribute('data-airborne', 'true', {
    timeout: 10_000,
  });
  await expect.poll(states).toEqual(Array(6).fill('running'));
  await expect
    .poll(() =>
      pieces.first().evaluate((el) => Number(getComputedStyle(el).opacity)),
    )
    .toBeGreaterThan(0.3);

  await page.evaluate(() =>
    scrollTo({ top: innerHeight, behavior: 'instant' }),
  );
  await expect.poll(states).toEqual(Array(6).fill('paused'));
  const time = () =>
    pieces.first().evaluate((el) => el.getAnimations()[0].currentTime);
  const pausedAt = await time();
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await expect.poll(states).toEqual(Array(6).fill('running'));
  expect(Number(await time())).toBeGreaterThanOrEqual(Number(pausedAt));

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(states).toEqual([]);
});

test('portrait keeps airborne particles and restores the floor on rotation', async ({
  page,
}) => {
  await page.setViewportSize({ width: 393, height: 852 });
  await page.goto('uk/?season=spring');
  const story = page.locator('[data-story]');
  const field = page.locator('.season-air');
  await expect(field).toHaveAttribute('data-ground', '');
  await expect(field.locator('.season-bed')).toBeHidden();
  await expect(page.locator('.rest-shadow')).toBeHidden();
  const clock = (await story.getAttribute('data-takeoff'))!;
  await page.getByRole('switch').click();
  await page.locator('[data-language]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.evaluate(() =>
    scrollTo({ top: innerHeight, behavior: 'instant' }),
  );
  await expect(field).toHaveCSS('opacity', '0');
  await expect
    .poll(() =>
      field.locator('.season-bed').evaluate((bed) => {
        return bed.getAnimations({ subtree: true }).length;
      }),
    )
    .toBe(0);
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await expect(field).toHaveCSS('opacity', '1');
  await expect(story).toHaveAttribute('data-takeoff', clock);
  await expect(field.locator('.rotor-wake')).toBeVisible();
  await page.setViewportSize({ width: 820, height: 600 });
  await expect(field.locator('.season-bed')).toBeVisible();
  await expect(story).toHaveAttribute('data-takeoff', clock);
  await expect
    .poll(
      () =>
        page
          .locator('.season-piece:visible')
          .evaluateAll(
            (items) =>
              items.filter((i) => +getComputedStyle(i).opacity > 0.15).length,
          ),
      { timeout: 8000 },
    )
    .toBe(1);
});

test('replaying the tour resets the floor before the next gust', async ({
  page,
}) => {
  await page.setViewportSize({ width: 820, height: 660 });
  await page.goto('en/?season=summer');
  const field = page.locator('.season-air');
  const story = page.locator('[data-story]');
  await expect(field).toHaveAttribute('data-ground', '');
  const clock = await story.getAttribute('data-takeoff');
  await page.evaluate(() =>
    scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'instant',
    }),
  );
  await page.getByRole('button', { name: 'Replay the tour' }).click();
  await expect(field).toHaveCSS('opacity', '1');
  await expect(story).not.toHaveAttribute('data-takeoff', clock!);
  await expect
    .poll(() =>
      field.locator('.season-piece:visible').evaluateAll((pieces) => {
        return pieces.every((piece) => +getComputedStyle(piece).opacity > 0.7);
      }),
    )
    .toBe(true);
});

test('only one winter tip can drip and reduced motion stops the effect', async ({
  page,
}) => {
  await page.setViewportSize({ width: 820, height: 1180 });
  await page.goto('en/?season=winter');
  const ice = page.locator('.roof-ice');
  const animations = () =>
    ice.evaluate((el) => el.getAnimations({ subtree: true }).length);
  await expect(ice).toBeVisible();
  await expect.poll(animations).toBe(1);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(animations).toBe(0);
  await expect(page.locator('.season-bed')).toBeHidden();
  await expect(ice).toBeVisible();
});

test('losing WebGL repositions the floor under the poster without restarting the gust', async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== 'chromium', 'Requires the live WebGL scene.');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('en/?season=autumn');
  const field = page.locator('.season-air');
  const story = page.locator('[data-story]');
  const poster = story.locator('.hero-machine');
  await expect(field).toHaveAttribute('data-ground', '');
  await expect(field).toHaveAttribute('data-live-floor', '');
  const clock = await story.getAttribute('data-takeoff');
  const liftStart = () =>
    poster.evaluate(
      (el) =>
        el
          .getAnimations()
          .find(
            (animation) =>
              animation instanceof CSSAnimation &&
              animation.animationName === 'poster-lift',
          )?.startTime,
    );
  await expect.poll(liftStart).toEqual(expect.any(Number));
  const posterClock = await liftStart();
  await story.locator('canvas').evaluate((canvas: HTMLCanvasElement) => {
    const gl = canvas.getContext('webgl2');
    const loss = gl?.getExtension('WEBGL_lose_context');
    if (!loss) throw new Error('WebGL context loss is unavailable');
    loss.loseContext();
  });
  await expect(story.locator('canvas')).toHaveCount(0);
  await expect(field).not.toHaveAttribute('data-live-floor');
  await expect(field).toHaveAttribute('data-reframe', '');
  await expect(poster).toBeVisible();
  expect(await liftStart()).toBe(posterClock);
  await expect(story).toHaveAttribute('data-takeoff', clock!);
});
