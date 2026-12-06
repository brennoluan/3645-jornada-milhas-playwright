import { expect, test } from '@playwright/test';

test.describe('Página Inicial', () => {
  test('Deve conter os elementos principais', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Jornada Milhas');

    const tituloPassagens = page.getByTestId('titulo-passagens');
    const tituloPromocoes = page.getByTestId('titulo-promocoes');
    const tituloDepoimentos = page.getByTestId('titulo-depoimentos');

    await expect(tituloPassagens).toBeVisible();
    await expect(tituloPromocoes).toBeVisible();
    await expect(tituloDepoimentos).toBeVisible();
  });
});
