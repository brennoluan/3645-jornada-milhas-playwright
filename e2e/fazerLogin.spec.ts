import test from '@playwright/test';
import PaginaLogin from './page-objects/PaginaLogin';

test.describe('Pagina de Login', () => {
  test('Deve conseguir fazer login com email e senha validos', async ({
    page,
  }) => {
    const paginaLogin = new PaginaLogin(page);
    await paginaLogin.visitar();
    await paginaLogin.fazerLogin('teste@teste.com', '123456');
    await paginaLogin.loginFeitoComSucesso();
  });
});
