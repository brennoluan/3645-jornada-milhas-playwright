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

  test('Nao deve conseguir fazer login com email invalido', async ({
    page,
  }) => {
    const paginaLogin = new PaginaLogin(page);

    await paginaLogin.visitar();
    await paginaLogin.fazerLogin('teste@teste123.com', '123456');
    await paginaLogin.estaMostrandoMensagemDeErro(
      'Você não está autorizado a acessar este recurso',
    );
  });
});
