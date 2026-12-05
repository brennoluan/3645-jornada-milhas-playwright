import { expect, test } from '@playwright/test';

test.describe('Página Inicial', () => {
  test('Deve visitar a pagina inicial', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Jornada Milhas');

    const tituloPassagens = page.getByTestId('titulo-passagens');
    await expect(tituloPassagens).toBeVisible();
  });
});
