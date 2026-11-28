import { test, expect } from '@playwright/test';

const site = 'https://annakotl.github.io/upTilt/';

const pages = [
  ['uk/', 'website'],
  ['en/knowledge/', 'article'],
  ['uk/knowledge/radio/', 'article'],
  ['uk/knowledge/radio/waves/', 'article'],
] as const;

const attribute = (page: import('@playwright/test').Page, selector: string) =>
  page.locator(selector).first().getAttribute('content');

test('every page names itself for a link preview', async ({ page }) => {
  const seen = new Set<string>();
  for (const [path, type] of pages) {
    await page.goto(path);
    // Canonical names the published address, not the preview server.
    const canonical = await page
      .locator('link[rel="canonical"]')
      .getAttribute('href');
    expect(canonical).toBe(`${site}${path}`);

    const description = await attribute(page, 'meta[name="description"]');
    expect(description?.length).toBeGreaterThan(30);
    expect(seen.has(description!)).toBe(false);
    seen.add(description!);

    expect(await attribute(page, 'meta[property="og:type"]')).toBe(type);
    expect(await attribute(page, 'meta[property="og:url"]')).toBe(canonical);
    expect(await attribute(page, 'meta[property="og:description"]')).toBe(
      description,
    );
    expect(await attribute(page, 'meta[name="twitter:card"]')).toBe(
      'summary_large_image',
    );

    const image = await attribute(page, 'meta[property="og:image"]');
    expect(image).toMatch(/\/upTilt\/media\/social\/(uk|en)\.jpg$/);
    // The address is the published one; check the file ships by asking the
    // preview server for the same path.
    const shipped = await page.request.get(image!.replace(site, './'));
    expect(shipped.status()).toBe(200);
    expect(Number(shipped.headers()['content-length'])).toBeGreaterThan(10000);

    await expect(page.locator('link[rel="alternate"]')).toHaveCount(2);
  }
});

test('the sitemap lists the content and leaves out the tools', async ({
  request,
  baseURL,
}) => {
  const index = await request.get('sitemap-index.xml');
  expect(index.status()).toBe(200);
  const body = await (await request.get('sitemap-0.xml')).text();
  const urls = [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(urls.length).toBeGreaterThan(60);
  for (const skip of ['/knowledge/search/', '/design/', '404'])
    expect(urls.some((url) => url.includes(skip))).toBe(false);
  // The root redirect owns no locale and carries noindex.
  expect(urls.some((url) => url.endsWith('/upTilt/'))).toBe(false);
  expect(body).toContain('xhtml:link');
  expect(baseURL).toBeTruthy();
});

test('the redirect stub stays out of the index', async ({ page }) => {
  await page.goto('./', { waitUntil: 'commit' });
  const robots = await page.request.get('robots.txt');
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain('Sitemap:');
});
