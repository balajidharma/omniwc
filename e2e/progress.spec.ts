import { expect, test } from '@playwright/test';

const apps = [
  { name: 'react', url: 'http://localhost:4101' },
  { name: 'vue', url: 'http://localhost:4102' },
  { name: 'svelte', url: 'http://localhost:4103' },
  { name: 'next', url: 'http://localhost:4104' },
  { name: 'cdn', url: 'http://localhost:4105' },
];

for (const app of apps) {
  test.describe(`@omniwc/progress in ${app.name}`, () => {
    test('registers custom elements, renders Shadow DOM, and responds to controls', async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (err) => errors.push(err.message));
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
      });

      await page.goto(app.url, { waitUntil: 'networkidle' });

      // Verify custom elements are defined and have Shadow DOM
      const defined = await page.evaluate(() => ({
        route: Boolean(customElements.get('omni-progress-route')),
        linear: Boolean(customElements.get('omni-progress-linear')),
        circular: Boolean(customElements.get('omni-progress-circular')),
      }));
      expect(defined).toEqual({ route: true, linear: true, circular: true });

      const linear = page.locator('omni-progress-linear [role="progressbar"]');
      const circular = page.locator('omni-progress-circular [role="progressbar"]');
      await expect(linear).toHaveAttribute('aria-valuenow', '45');
      await expect(circular).toHaveAttribute('aria-valuenow', '45');

      // Start and stop route progress bar
      await page.getByTestId('route-start').click();
      const routeContainer = page.locator('omni-progress-route .container');
      await expect(routeContainer).toHaveAttribute('data-active', 'true');

      await page.getByTestId('route-done').click();
      await expect(routeContainer).toHaveAttribute('data-active', 'false');

      // Update reactive linear & circular values
      await page.getByTestId('set-value').click();
      await expect(linear).toHaveAttribute('aria-valuenow', '80');
      await expect(circular).toHaveAttribute('aria-valuenow', '80');

      expect(errors).toEqual([]);
    });
  });
}

test('next app navigates via App Router with ProgressProvider without hydration errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.goto('http://localhost:4104', { waitUntil: 'networkidle' });
  await page.getByTestId('nav-about').click();
  await expect(page).toHaveURL('http://localhost:4104/about');
  await expect(page.locator('h1')).toHaveText('About — Next.js');

  await page.getByTestId('nav-home').click();
  await expect(page).toHaveURL('http://localhost:4104/');
  expect(errors).toEqual([]);
});
