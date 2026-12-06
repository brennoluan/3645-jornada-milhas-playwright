import { test } from 'e2e/setup/fixtures';

test.describe('Pagina de cadastro', () => {
  test('Deve conseguir se cadastrar', async ({ paginaCadastro }) => {
    await paginaCadastro.visitar();
  });
});
