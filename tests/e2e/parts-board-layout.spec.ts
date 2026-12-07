import { expect, test } from '@playwright/test';

test('the phone mat and its parts travel together to the last column', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('uk/#anatomy');
  const scroller = page.locator('.board-viewport');
  const last = scroller.locator('.board-part:visible').last();
  await expect(last).toBeEnabled();
  await scroller.evaluate((el) =>
    el.scrollTo({ left: el.scrollWidth, behavior: 'instant' }),
  );
  await expect(last).toBeInViewport();
  const bounds = await scroller.evaluate((el) => {
    const mat = el.querySelector('.parts-board')!;
    return {
      verticalTravel: el.scrollHeight - el.clientHeight,
      horizontalTravel: el.scrollLeft,
      rightEdge: Math.abs(
        mat.getBoundingClientRect().right - el.getBoundingClientRect().right,
      ),
      grid: getComputedStyle(mat, '::before').backgroundImage,
    };
  });
  expect(bounds.horizontalTravel).toBeGreaterThan(0);
  expect(bounds.verticalTravel).toBe(0);
  expect(bounds.rightEdge).toBeLessThanOrEqual(1);
  expect(bounds.grid).toContain('repeating-linear-gradient');
  await last.click();
  await expect(page.getByRole('dialog')).toBeVisible();
});
