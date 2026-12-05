import { expect, test } from '@playwright/test';

test.describe('Página Inicial', () => {
  test('Deve visitar a pagina inicial', async ({ page }) => {
    await page.goto('http://localhost:4200');
    await expect(page).toHaveTitle('Jornada Milhas');

    const tituloPassagens = page.getByRole('heading', { name: 'Passagens' });
    await expect(tituloPassagens).toBeVisible();
  });
});
